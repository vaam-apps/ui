# Tooltip — one line of plain text, and more

Part of the `vaam-ui` skill: read [SKILL.md](../SKILL.md) first. It continues [primitives-overlay.md](primitives-overlay.md).

## `Tooltip` — one line of plain text

```ts
interface TooltipProps {
  label: string;                                  // plain text only
  position?: "top" | "bottom" | "left" | "right"; // default "top"
  className?: string;
  children: ReactNode;
}
```

No JS, no portal: this is daisyUI's CSS tooltip, drawn as a pseudo-element
from `content: attr(data-tip)`. That buys no second behaviour library and
costs two things.

- **The label must be a string.** No rich content, no links, no
  interactive tooltips anywhere. If you need one, that is a `Popover`.
- **Any scrolling ancestor clips the bubble.** A pseudo-element cannot
  escape an `overflow` boundary without a portal or CSS anchor
  positioning, and this component has neither. `Table`'s wrapper is such
  an ancestor, so a tooltip in a table cell hits this.

The component sets a native `title` with the same text on the same
element, so where the bubble is clipped the label degrades to the
browser's own tooltip rather than disappearing. That is a safety net, not
a plan: **inside a scroller, use a plain `title` attribute** and do not
design around the styled bubble. Where nothing clips it, both fire — the
styled one immediately, the native one after the browser's delay.

```tsx
<Tooltip label="Inferred from the MSISDN prefix — not authoritative." position="right">
  <span className="cursor-help text-body text-muted-foreground underline decoration-dotted">
    orange_cm
  </span>
</Tooltip>
```

It renders an `inline-block` wrapper `<div>` around `children`, so it does
not break a line, but it is a real element in your layout.

---

## Toasts — `toast`, `dismissToast`, `Toaster`

A function plus one mounted host. Call `toast(...)` or `dismissToast(...)`
from anywhere — an event handler, a mutation callback, a module with no
React in it — and render `<Toaster />` **once**, near the app root.

```ts
toast(item: {
  title: string;
  description?: string;
  variant?: "default" | "success" | "danger";
  durationMs?: number;    // default 4000; 0 means it never expires on its own
}): string                // the id

dismissToast(id: string): void
```

```tsx
// once, near the root
<Toaster />

// anywhere
const id = toast({
  title: "Payout requeued",
  description: "pay_01J8ZQ4M7X submitted to orange_cm.",
  variant: "success",
});

// and, if the write turns out to have failed after all
dismissToast(id);
toast({
  title: "Requeue failed",
  description: 'missing permission "payout:requeue"',
  variant: "danger",
  durationMs: 0,
});
```

What the host does, so you do not work around it:

- **The stack is capped at four, oldest dropped.** Before the cap, ten
  rapid calls stacked ten cards — 600px of viewport with no ceiling. Past
  four, nobody reads them anyway.
- The title clamps to two lines and the description to three, in a fixed
  `w-80` column pinned bottom-right. Anything that needs more room is not
  a toast; put it inline, in an `InlineBanner`.
- There is no enter/exit transition today — a card appears and vanishes in
  one frame, and survivors jump upward when one above them expires.
- The live region is the container and only the container
  (`aria-live="polite"`, `aria-atomic="false"`). Do not add `role="status"`
  to your own toast content: a nested live region shadows the one that can
  actually announce, and an atomic region re-reads the whole stack on
  every change ("Copied. Copied. Copied.").

---

## `InlineConfirm` — the confirmation that is not an overlay

Rendered in the caller's own DOM subtree. No portal, no focus scope, no
overlay, no open/close transition of its own — which is precisely why it
works inside a drawer where a nested `Dialog` does not.

```ts
interface InlineConfirmProps {
  title: ReactNode;              // the action being taken, not the record
  description?: ReactNode;
  children?: ReactNode;          // a field belonging to the confirmation, e.g. a Select
  confirmLabel: string;
  pendingLabel?: string | undefined;   // default: confirmLabel + "…"
  cancelLabel?: string;                // default "Cancel"
  onConfirm: () => void;
  onCancel: () => void;
  pending?: boolean;             // both buttons disabled, confirm shows pendingLabel
  confirmDisabled?: boolean;     // independent of pending — e.g. nothing picked yet
  destructive?: boolean;         // default true: danger button and accent border
  error?: ReactNode;             // rendered as an InlineBanner above the buttons
  className?: string;
}
```

The caller owns visibility: render it **instead of** the body it belongs
to, not layered on top. It covers both shapes the console needs — a plain
yes/no (`title`/`description`, no `children`) and a short form embedded in
a confirmation step (`children` holds the field). Pass
`destructive={false}` for the second kind when nothing is being destroyed.

```tsx
<InlineConfirm
  title="Register 237600000000 with a provider"
  description="The number starts receiving traffic as soon as the provider accepts it."
  destructive={false}
  confirmLabel="Register"
  pendingLabel="Registering…"
  confirmDisabled={provider === null}
  pending={pending}
  error={error}
  onConfirm={register}
  onCancel={() => setConfirming(false)}
>
  <Select value={provider} onChange={setProvider} …/>
</InlineConfirm>
```
