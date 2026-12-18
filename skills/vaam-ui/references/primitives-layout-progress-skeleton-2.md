# `Progress`, `Spinner`, `Skeleton` (2)

- `animated`: `boolean`, default `true`. `false` is flat, for a placeholder inside
  something already moving.
- `instrument`: `boolean`, default `false`. Paints the drift in the seed's
  `primary-container` instead of the neutral tonal default.
- `SkeletonText` `lines`: `number`, default `3`.
- `SkeletonText` `lineClassName`: `string`. Match the real line-height.

**It animates itself: add no pulse.** It is not a shimmer (a fixed-period sweep reads as
progress, and twenty rows pulse like a metronome) but two oversized, very low-contrast
gradient fields drifting on coprime periods, with no edge, direction or shared phase. It
says "still waiting, not stuck" and nothing about how long. It goes still under
`prefers-reduced-motion` from the stylesheet.

**The drift is tonal by default, not hued**: `--color-base-content`, a brightness texture,
because most skeletons stand in for diagnostic content and colour is instrument-register
chrome. Set `instrument` only for a placeholder of content that will render inside
`InstrumentPanel` or `StatTile`; then the drift is the panel's hue (`primary-container`,
`primary` on alternate tiers) and the two read as one surface. (It used to paint the
deprecated `--skeleton-aurora-*` ramp.)

Part 2 of `references/primitives-layout-progress-skeleton.md`.
