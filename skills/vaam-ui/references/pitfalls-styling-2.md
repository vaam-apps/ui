# Pitfalls: styling (2)

A caption *under* a `Card glow` sits on its halo. In Chromium
`text-muted-foreground` clears 4.5:1 from 4px below in dark and 8px in light;
`text-subtle-foreground` only from 16px. Keep it muted and at least `gap-2` away.

## A tooltip is invisible or cut in half

`Tooltip`'s bubble is a CSS pseudo-element, so **any scrolling ancestor clips
it**. Escaping needs a portal or anchor positioning, which it lacks. Inside a
scroller use a native `title`. `Tooltip` sets one as a fallback, so the label is
degraded, not lost.

Part 2 of `references/pitfalls-styling.md`.
