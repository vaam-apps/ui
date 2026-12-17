// @vitest-environment jsdom
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
  MoreDetailDrawer,
  QuickDetailDrawer,
} from "./drawer";

/**
 * What a `Drawer` does, pinned from the outside: open and close, the
 * dialog semantics, focus, scroll lock, the data attributes consumers and
 * the Select/DatePicker handshake select on, and drag-to-close on the
 * handle. Written against vaul first, then kept green on Radix Dialog.
 */

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

beforeAll(() => {
  window.matchMedia ??= ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
  window.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  // jsdom has no layout; a drawer measures itself when a drag starts.
  Object.defineProperty(HTMLElement.prototype, "getBoundingClientRect", {
    configurable: true,
    value() {
      return {
        x: 0,
        y: 0,
        top: 0,
        left: 0,
        right: 400,
        bottom: 300,
        width: 400,
        height: 300,
        toJSON() {},
      };
    },
  });
  Object.defineProperty(HTMLElement.prototype, "offsetHeight", {
    configurable: true,
    get: () => 300,
  });
  Object.defineProperty(HTMLElement.prototype, "offsetWidth", {
    configurable: true,
    get: () => 400,
  });
  // jsdom reports an inline `translate3d(...)` verbatim; a drawer reads its
  // live offset back as a matrix, as a browser returns it.
  const realComputed = window.getComputedStyle.bind(window);
  window.getComputedStyle = ((el: Element, pseudo?: string | null) => {
    const style = realComputed(el, pseudo);
    const m = /translate3d\(\s*(-?[\d.]+)(?:px)?,\s*(-?[\d.]+)px/.exec(
      (el as HTMLElement).style?.transform ?? "",
    );
    if (m === null) return style;
    return new Proxy(style, {
      get(target, prop) {
        if (prop === "transform")
          return `matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ${m[1]}, ${m[2]}, 0, 1)`;
        const value = Reflect.get(target, prop);
        return typeof value === "function" ? value.bind(target) : value;
      },
    });
  }) as typeof window.getComputedStyle;
  HTMLElement.prototype.setPointerCapture ??= () => {};
  HTMLElement.prototype.releasePointerCapture ??= () => {};
  HTMLElement.prototype.hasPointerCapture ??= () => false;
});

let root: Root | undefined;
let host: HTMLElement | undefined;

function mount(node: React.ReactNode) {
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  act(() => root?.render(node));
}

afterEach(() => {
  act(() => root?.unmount());
  host?.remove();
  root = undefined;
  host = undefined;
  document.body.innerHTML = "";
  document.body.removeAttribute("style");
  document.body.removeAttribute("data-scroll-locked");
});

const dialog = () => document.querySelector<HTMLElement>('[role="dialog"]');
const wait = (ms: number) =>
  act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });
const flush = () => wait(650);
// Radix arms its outside-press listener a tick after mounting.
const settle = () => wait(60);

function key(target: Element, k: string) {
  act(() => {
    target.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));
  });
}

function Plain({ modal }: { modal?: boolean }) {
  return (
    <Drawer direction="right" modal={modal}>
      <DrawerTrigger data-testid="trigger">Open</DrawerTrigger>
      <DrawerContent data-testid="content" className="custom-class">
        <DrawerTitle>A title</DrawerTitle>
        <DrawerDescription>A description</DrawerDescription>
        <input data-testid="field" />
        <DrawerClose data-testid="close">Done</DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}

describe("Drawer (generic composition)", () => {
  it("is closed until the trigger is pressed, then is a titled, described modal dialog", async () => {
    mount(<Plain />);
    expect(dialog()).toBeNull();
    const trigger = document.querySelector<HTMLElement>('[data-testid="trigger"]');
    act(() => trigger?.click());
    const d = dialog();
    expect(d).not.toBeNull();
    const titleId = d?.getAttribute("aria-labelledby");
    expect(titleId).toBeTruthy();
    expect(document.getElementById(titleId as string)?.textContent).toBe("A title");
    const describedBy = d?.getAttribute("aria-describedby");
    expect(document.getElementById(describedBy as string)?.textContent).toBe("A description");
  });

  it("keeps the caller's class, and the drawer's own data attributes", () => {
    mount(<Plain />);
    act(() => document.querySelector<HTMLElement>('[data-testid="trigger"]')?.click());
    const d = dialog() as HTMLElement;
    expect(d.classList.contains("custom-class")).toBe(true);
    expect(d.classList.contains("fixed")).toBe(true);
    expect(d.hasAttribute("data-vaul-drawer")).toBe(true);
    expect(d.getAttribute("data-state")).toBe("open");
    expect(document.querySelector("[data-vaul-overlay]")).not.toBeNull();
  });

  it("closes on Escape and on its close control", async () => {
    mount(<Plain />);
    act(() => document.querySelector<HTMLElement>('[data-testid="trigger"]')?.click());
    key(dialog() as HTMLElement, "Escape");
    await flush();
    expect(dialog()).toBeNull();

    act(() => document.querySelector<HTMLElement>('[data-testid="trigger"]')?.click());
    act(() => document.querySelector<HTMLElement>('[data-testid="close"]')?.click());
    await flush();
    expect(dialog()).toBeNull();
  });

  it("gives focus back to the trigger on close", async () => {
    mount(<Plain />);
    const trigger = document.querySelector<HTMLElement>('[data-testid="trigger"]') as HTMLElement;
    trigger.focus();
    act(() => trigger.click());
    await settle();
    key(dialog() as HTMLElement, "Escape");
    await flush();
    expect(document.activeElement).toBe(trigger);
  });

  it("locks body scroll while open and releases it on close", async () => {
    mount(<Plain />);
    act(() => document.querySelector<HTMLElement>('[data-testid="trigger"]')?.click());
    expect(
      document.body.hasAttribute("data-scroll-locked") || document.body.style.overflow === "hidden",
    ).toBe(true);
    key(dialog() as HTMLElement, "Escape");
    await flush();
    expect(document.body.hasAttribute("data-scroll-locked")).toBe(false);
    expect(document.body.style.overflow).not.toBe("hidden");
  });

  it("closes when the overlay is pressed", async () => {
    mount(<Plain />);
    act(() => document.querySelector<HTMLElement>('[data-testid="trigger"]')?.click());
    await settle();
    const overlay = document.querySelector<HTMLElement>("[data-vaul-overlay]") as HTMLElement;
    act(() => {
      overlay.dispatchEvent(
        new PointerEvent("pointerdown", {
          bubbles: true,
          cancelable: true,
          button: 0,
          pointerType: "mouse",
        }),
      );
      overlay.dispatchEvent(
        new PointerEvent("pointerup", {
          bubbles: true,
          cancelable: true,
          button: 0,
          pointerType: "mouse",
        }),
      );
      overlay.click();
    });
    await flush();
    expect(dialog()).toBeNull();
  });
});

function Controlled({
  variant,
  initial = true,
  onChange,
}: {
  variant: "quick" | "more";
  initial?: boolean;
  onChange?: (open: boolean) => void;
}) {
  const [open, setOpen] = useState(initial);
  const Component = variant === "quick" ? QuickDetailDrawer : MoreDetailDrawer;
  return (
    <Component
      open={open}
      onOpenChange={(next) => {
        onChange?.(next);
        setOpen(next);
      }}
      title="Row details"
      footer={<button type="button">Save</button>}
    >
      <p>Body</p>
    </Component>
  );
}

describe("QuickDetailDrawer / MoreDetailDrawer", () => {
  it("More is dimmed: an overlay, a titled dialog with the sr-only fallback description", () => {
    mount(<Controlled variant="more" />);
    const d = dialog() as HTMLElement;
    expect(d).not.toBeNull();
    expect(document.getElementById(d.getAttribute("aria-labelledby") as string)?.textContent).toBe(
      "Row details",
    );
    expect(document.getElementById(d.getAttribute("aria-describedby") as string)?.textContent).toBe(
      "Details panel.",
    );
    expect(document.querySelector("[data-vaul-overlay]")).not.toBeNull();
    expect(d.className).toContain("max-h-[92vh]");
    expect(d.className).toContain("max-md:[--density:1]");
  });

  it("Quick is undimmed: no overlay, still a dialog", () => {
    mount(<Controlled variant="quick" />);
    expect(dialog()).not.toBeNull();
    expect(document.querySelector("[data-vaul-overlay]")).toBeNull();
    expect(dialog()?.className).toContain("md:max-w-[440px]");
  });

  it("focuses into the panel on open", async () => {
    mount(<Controlled variant="more" />);
    await settle();
    expect(dialog()?.contains(document.activeElement)).toBe(true);
  });

  it("reports closing through onOpenChange on Escape and on the Close button", async () => {
    const seen: boolean[] = [];
    mount(<Controlled variant="more" onChange={(o) => seen.push(o)} />);
    key(dialog() as HTMLElement, "Escape");
    await flush();
    expect(seen).toEqual([false]);
    expect(dialog()).toBeNull();

    act(() => root?.unmount());
    mount(<Controlled variant="more" onChange={(o) => seen.push(o)} />);
    act(() => document.querySelector<HTMLElement>('[aria-label="Close"]')?.click());
    await flush();
    expect(seen).toEqual([false, false]);
  });

  it("renders a drag handle (phone surface) with the handle attribute", () => {
    mount(<Controlled variant="more" />);
    const handle = document.querySelector<HTMLElement>("[data-vaul-handle]");
    expect(handle).not.toBeNull();
    expect(handle?.className).toContain("md:hidden!");
  });

  it("closes when the handle is dragged down past the threshold, and not for a short drag", async () => {
    const seen: boolean[] = [];
    mount(<Controlled variant="more" onChange={(o) => seen.push(o)} />);
    await wait(600); // a drawer ignores drags while it is still sliding in
    const handle = document.querySelector<HTMLElement>("[data-vaul-handle]") as HTMLElement;
    const pe = (type: string, y: number) =>
      new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        clientX: 100,
        clientY: y,
        pointerId: 1,
        pointerType: "touch",
        button: 0,
      });
    act(() => {
      handle.dispatchEvent(pe("pointerdown", 100));
      handle.dispatchEvent(pe("pointermove", 110));
      handle.dispatchEvent(pe("pointerup", 110));
    });
    await flush();
    expect(seen).toEqual([]);
    expect(dialog()).not.toBeNull();

    act(() => {
      handle.dispatchEvent(pe("pointerdown", 100));
      handle.dispatchEvent(pe("pointermove", 160));
      handle.dispatchEvent(pe("pointermove", 260));
    });
    await wait(5);
    act(() => {
      handle.dispatchEvent(pe("pointerup", 260));
    });
    await flush();
    expect(seen).toEqual([false]);
    expect(dialog()).toBeNull();
  });

  it("does not start a drag from the body (handleOnly)", async () => {
    const seen: boolean[] = [];
    mount(<Controlled variant="more" onChange={(o) => seen.push(o)} />);
    const body = dialog()?.querySelector("p") as HTMLElement;
    const pe = (type: string, y: number) =>
      new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        clientX: 100,
        clientY: y,
        pointerId: 1,
        pointerType: "touch",
        button: 0,
      });
    act(() => {
      body.dispatchEvent(pe("pointerdown", 100));
      body.dispatchEvent(pe("pointermove", 260));
      body.dispatchEvent(pe("pointerup", 260));
    });
    await flush();
    expect(seen).toEqual([]);
    expect(dialog()).not.toBeNull();
  });
});
