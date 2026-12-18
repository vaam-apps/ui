# Layout, navigation and theming (2)

- `Card` `glow`: `boolean`, default `false`. A `primary-container` halo, the
  instrument register only.
- `CardHeader` `title`: `React.ReactNode`, a heading truncated to one line.
- `CardHeader` `headingLevel`: `2 | 3 | 4 | 5 | 6`, default `3`.
- `CardHeader` `meta`: `React.ReactNode`, a mono line under the title (ids,
  priorities, counts).
- `CardHeader` `action`: `React.ReactNode`, right-aligned, usually buttons.

`headingLevel` is a prop because a level belongs to the page outline, not the card.
Directly under the screen's `<h1>` use `headingLevel={2}`; the default `h3` skips a
level, which axe reports as `heading-order` and a screen reader hears as a missing
section.

**`glow` carries no meaning.** It can't be tinted per state, and the hue vocabulary
stays with the status system. It is for a surface whose job is to make one number
findable, and a screen of glowing cards has no glow. The halo shares a hue family
with `InstrumentPanel`'s shapes and `Skeleton instrument`'s drift, so the three read
as one register (it was the multi-hue aurora, `.aurora-glow`, now deprecated).

Part 2 of `references/primitives-layout.md`.
