# `Tooltip`: one line of plain text

Continues `references/primitives-overlay.md`.

```ts
interface TooltipProps {
  label: string;                                  // plain text only
  position?: "top" | "bottom" | "left" | "right"; // default "top"
  className?: string;
  children: ReactNode;
}
```

No JS, no portal: daisyUI's CSS tooltip, a pseudo-element from
`content: attr(data-tip)`. That avoids a second behaviour library and costs two
things:

- **The label must be a string.** No rich content, links or interactivity. For
  that, use a `Popover`.
- **Any scrolling ancestor clips the bubble.** A pseudo-element can't escape an
  `overflow` boundary without a portal or anchor positioning. `Table`'s wrapper is
  one, so a tooltip in a cell hits this.

It sets a native `title` with the same text, so where the bubble is clipped the
label degrades to the browser's tooltip. That is a safety net, not a plan:
**inside a scroller use a plain `title`** and don't design around the bubble. Where
nothing clips it both fire, the styled one at once and the native one after the
browser's delay.

```tsx
<Tooltip label="Inferred from the MSISDN prefix — not authoritative." position="right">
  <span className="cursor-help text-body text-muted-foreground underline decoration-dotted">
    orange_cm
  </span>
</Tooltip>
```

It renders an `inline-block` wrapper `<div>` around `children`: no line break, but a
real element in your layout.

More: `references/primitives-overlay-toasts.md`,
`references/primitives-overlay-inline-confirm.md`.
