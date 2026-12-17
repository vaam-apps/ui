"use client";

import * as Dialog from "@radix-ui/react-dialog";
import {
  type ComponentPropsWithoutRef,
  createContext,
  type ElementRef,
  forwardRef,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

/**
 * The drawer engine: Radix Dialog for everything a modal needs (focus
 * trap, Escape, focus return, scroll lock, `aria-modal`, the title and
 * description wiring), plus the one thing Radix does not do — dragging a
 * sheet closed with a pointer.
 *
 * It replaces `vaul`, which is unmaintained. `vaul` was itself a layer over
 * this same Radix Dialog, so the dialog behaviour is the same code as
 * before; what is new here is the drag, written with pointer events, and
 * the entrance and exit keyframes, which now live in `theme.css` rather
 * than being injected into `<head>` at run time.
 *
 * The `data-vaul-*` attributes are kept on purpose. `select.tsx`,
 * `date-picker.tsx` and consumers' own selectors and tests read them
 * (`data-vaul-drawer`, `data-vaul-overlay`, `data-vaul-handle`,
 * `data-vaul-no-drag`), and renaming them would break those for no gain.
 *
 * Not carried over from `vaul`, because nothing here used it: snap points,
 * `shouldScaleBackground`, nested roots and the keyboard-resize logic.
 */

type AnyRef<T> = ((node: T | null) => void) | RefObject<T | null> | null | undefined;

function composeRefs<T>(...refs: AnyRef<T>[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref != null) (ref as { current: T | null }).current = node;
    }
  };
}

export type DrawerDirection = "top" | "bottom" | "left" | "right";

/** vaul's own numbers: close once a quarter of the sheet is dragged away,
 * or when released faster than 0.4px per millisecond. */
const CLOSE_THRESHOLD = 0.25;
const VELOCITY_THRESHOLD = 0.4;
/** How far a pointer travels before it counts as a drag, per pointer type. */
const START_THRESHOLD_TOUCH = 10;
const START_THRESHOLD_MOUSE = 2;

export interface DrawerRootProps {
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** Called once when the drawer closes, after `onOpenChange(false)`. */
  onClose?: (() => void) | undefined;
  /** `false` drops the dim and keeps an outside press from dismissing. The
   * focus trap and `aria-modal` stay, as they did under `vaul`. Default `true`. */
  modal?: boolean | undefined;
  /** `false` stops Escape, an outside press and a drag from closing it. Default `true`. */
  dismissible?: boolean | undefined;
  /** Which edge it slides in from: sets the entrance keyframes and the
   * drag axis. Default `"bottom"`. */
  direction?: DrawerDirection | undefined;
  /** Dragging starts only on a `data-vaul-handle` element. Default `false`. */
  handleOnly?: boolean | undefined;
  /** The share of the sheet that must be dragged away to close it. Default `0.25`. */
  closeThreshold?: number | undefined;
  /** Move focus into the drawer on open. Default `true`. */
  autoFocus?: boolean | undefined;
  children?: ReactNode | undefined;
}

interface DrawerContextValue {
  direction: DrawerDirection;
  modal: boolean;
  dismissible: boolean;
  handleOnly: boolean;
  autoFocus: boolean;
  closeThreshold: number;
  overlayRef: RefObject<HTMLElement | null>;
  requestClose: () => void;
}

const DrawerContext = createContext<DrawerContextValue | null>(null);

function useDrawerContext(part: string): DrawerContextValue {
  const context = useContext(DrawerContext);
  if (context === null) throw new Error(`${part} must be rendered inside a <Drawer>.`);
  return context;
}

function DrawerRoot({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onClose,
  modal = true,
  dismissible = true,
  direction = "bottom",
  handleOnly = false,
  closeThreshold = CLOSE_THRESHOLD,
  autoFocus = true,
  children,
}: DrawerRootProps) {
  const [inner, setInner] = useState(defaultOpen);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : inner;
  const overlayRef = useRef<HTMLElement | null>(null);

  const change = useCallback(
    (next: boolean) => {
      if (!next && !dismissible) return;
      if (!controlled) setInner(next);
      onOpenChange?.(next);
      if (!next) onClose?.();
    },
    [controlled, dismissible, onOpenChange, onClose],
  );

  const value = useMemo<DrawerContextValue>(
    () => ({
      direction,
      modal,
      dismissible,
      handleOnly,
      autoFocus,
      closeThreshold,
      overlayRef,
      requestClose: () => change(false),
    }),
    [direction, modal, dismissible, handleOnly, autoFocus, closeThreshold, change],
  );

  return (
    <DrawerContext.Provider value={value}>
      <Dialog.Root open={open} onOpenChange={change}>
        {children}
      </Dialog.Root>
    </DrawerContext.Provider>
  );
}

const DrawerOverlayPart = forwardRef<
  ElementRef<typeof Dialog.Overlay>,
  ComponentPropsWithoutRef<typeof Dialog.Overlay>
>((props, ref) => {
  const { modal, overlayRef } = useDrawerContext("DrawerOverlay");
  // An undimmed drawer has no scrim, as under vaul.
  if (!modal) return null;
  return (
    <Dialog.Overlay
      data-vaul-overlay=""
      {...props}
      ref={composeRefs(ref, overlayRef as RefObject<HTMLDivElement | null>)}
    />
  );
});
DrawerOverlayPart.displayName = "DrawerOverlayPart";

/** Whether `el` or an ancestor below `stop` is scrolled away from the top
 * (or the start), in which case a drag along the scroll axis is a scroll. */
function isScrolledAway(el: Element | null, stop: Element, vertical: boolean): boolean {
  for (let node: Element | null = el; node !== null && node !== stop; node = node.parentElement) {
    const scrollable = vertical
      ? node.scrollHeight > node.clientHeight
      : node.scrollWidth > node.clientWidth;
    if (scrollable && (vertical ? node.scrollTop : node.scrollLeft) !== 0) return true;
  }
  return false;
}

interface DragState {
  pointerId: number;
  /** Pointer position along the drag axis when it went down. */
  start: number;
  startTime: number;
  size: number;
  /** Signed translation applied so far, along the axis. */
  offset: number;
  moving: boolean;
  target: Element;
}

const DrawerContentPart = forwardRef<
  ElementRef<typeof Dialog.Content>,
  ComponentPropsWithoutRef<typeof Dialog.Content>
>(
  (
    {
      onPointerDownOutside,
      onFocusOutside,
      onEscapeKeyDown,
      onOpenAutoFocus,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      style,
      ...rest
    },
    ref,
  ) => {
    const {
      direction,
      modal,
      dismissible,
      handleOnly,
      autoFocus,
      closeThreshold,
      overlayRef,
      requestClose,
    } = useDrawerContext("DrawerContent");
    const contentRef = useRef<HTMLDivElement | null>(null);
    const drag = useRef<DragState | null>(null);

    const vertical = direction === "bottom" || direction === "top";
    // +1 when closing means moving along the positive axis.
    const sign = direction === "bottom" || direction === "right" ? 1 : -1;

    function translate(offset: number): string {
      return vertical ? `translate3d(0, ${offset}px, 0)` : `translate3d(${offset}px, 0, 0)`;
    }

    function endDrag(el: HTMLDivElement, state: DragState) {
      drag.current = null;
      el.style.transition = "";
      if (overlayRef.current) overlayRef.current.style.transition = "";
      if (state.target.hasPointerCapture?.(state.pointerId)) {
        state.target.releasePointerCapture(state.pointerId);
      }
    }

    function reset(el: HTMLDivElement) {
      el.style.transform = "";
      if (overlayRef.current) overlayRef.current.style.opacity = "";
    }

    function handleDown(event: ReactPointerEvent<HTMLDivElement>) {
      onPointerDown?.(event);
      const el = contentRef.current;
      if (el === null || !dismissible || event.defaultPrevented) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const target = event.target as Element;
      if (target.closest("[data-vaul-no-drag]") !== null || target.tagName === "SELECT") return;
      if (handleOnly && target.closest("[data-vaul-handle]") === null) return;
      const rect = el.getBoundingClientRect();
      drag.current = {
        pointerId: event.pointerId,
        start: vertical ? event.clientY : event.clientX,
        startTime: Date.now(),
        size: vertical ? rect.height : rect.width,
        offset: 0,
        moving: false,
        target,
      };
      target.setPointerCapture?.(event.pointerId);
    }

    function handleMove(event: ReactPointerEvent<HTMLDivElement>) {
      onPointerMove?.(event);
      const el = contentRef.current;
      const state = drag.current;
      if (el === null || state === null || event.pointerId !== state.pointerId) return;
      const delta = (vertical ? event.clientY : event.clientX) - state.start;
      if (!state.moving) {
        const threshold =
          event.pointerType === "touch" ? START_THRESHOLD_TOUCH : START_THRESHOLD_MOUSE;
        if (Math.abs(delta) <= threshold) return;
        // Along the scroll axis, a drag over scrolled content is a scroll.
        if (isScrolledAway(state.target, el, vertical)) {
          drag.current = null;
          return;
        }
        state.moving = true;
        el.style.transition = "none";
        if (overlayRef.current) overlayRef.current.style.transition = "none";
      }
      const closing = delta * sign;
      if (closing >= 0) {
        state.offset = closing * sign;
      } else {
        // Pulled the other way: it gives a little, then resists.
        const away = Math.abs(closing);
        state.offset = Math.min(-8 * (Math.log(away + 1) - 2), 0) * sign;
      }
      el.style.transform = translate(state.offset);
      if (overlayRef.current && state.size > 0) {
        const fraction = Math.min(Math.max(closing / state.size, 0), 1);
        overlayRef.current.style.opacity = String(1 - fraction);
      }
    }

    function handleUp(event: ReactPointerEvent<HTMLDivElement>) {
      onPointerUp?.(event);
      finish(event.pointerId);
    }

    function handleCancel(event: ReactPointerEvent<HTMLDivElement>) {
      onPointerCancel?.(event);
      finish(event.pointerId, true);
    }

    function finish(pointerId: number, cancelled = false) {
      const el = contentRef.current;
      const state = drag.current;
      if (el === null || state === null || pointerId !== state.pointerId) return;
      endDrag(el, state);
      if (!state.moving) return;
      const closing = state.offset * sign;
      const elapsed = Math.max(Date.now() - state.startTime, 1);
      const velocity = Math.abs(state.offset) / elapsed;
      const farEnough = state.size > 0 && closing >= state.size * closeThreshold;
      if (!cancelled && closing > 0 && (velocity > VELOCITY_THRESHOLD || farEnough)) {
        // The exit keyframes start from where the sheet was let go.
        el.style.setProperty("--drawer-drag-from", translate(state.offset));
        requestClose();
        // A parent that keeps it open gets the sheet back where it was.
        requestAnimationFrame(() => {
          if (contentRef.current?.getAttribute("data-state") === "open") reset(el);
        });
        return;
      }
      reset(el);
    }

    return (
      <Dialog.Content
        data-vaul-drawer=""
        data-vaul-drawer-direction={direction}
        data-vaul-animate="true"
        {...rest}
        ref={composeRefs(ref, contentRef)}
        style={style}
        onOpenAutoFocus={(event) => {
          onOpenAutoFocus?.(event);
          if (!autoFocus) event.preventDefault();
        }}
        onEscapeKeyDown={(event) => {
          onEscapeKeyDown?.(event);
          if (!dismissible) event.preventDefault();
        }}
        onPointerDownOutside={(event) => {
          onPointerDownOutside?.(event);
          if (!modal || !dismissible || event.defaultPrevented) event.preventDefault();
        }}
        onFocusOutside={(event) => {
          onFocusOutside?.(event);
          if (!modal) event.preventDefault();
        }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleCancel}
      />
    );
  },
);
DrawerContentPart.displayName = "DrawerContentPart";

/** The grab bar. It only marks the spot: the drag itself is read off the
 * content, so a pointer that starts here and leaves the bar still drags. */
const DrawerHandlePart = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  (props, ref) => {
    useDrawerContext("DrawerHandle");
    return <div data-vaul-handle="" aria-hidden="true" {...props} ref={ref} />;
  },
);
DrawerHandlePart.displayName = "DrawerHandlePart";

const DrawerTrigger = Dialog.Trigger;
const DrawerClose = Dialog.Close;
const DrawerPortal = Dialog.Portal;
const DrawerTitle = Dialog.Title;
const DrawerDescription = Dialog.Description;

/** The parts under the names `vaul` gave them, so call sites read the same. */
export const DrawerPrimitive = {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  Close: DrawerClose,
  Portal: DrawerPortal,
  Overlay: DrawerOverlayPart,
  Content: DrawerContentPart,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Handle: DrawerHandlePart,
};
