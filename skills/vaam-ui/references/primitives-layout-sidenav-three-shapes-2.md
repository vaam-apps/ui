# The three shapes

- **Below 640px**: M3 Expressive's horizontal floating toolbar along the bottom, 64px
  tall, 16px off the edge: four destinations plus an overflow menu. Four is a width
  measurement: the 64px current pill, four 48px targets, four 4px gaps and 16px
  padding make 288px, about 43px clear of each edge at 375px. A 64px column would be
  17% of that width, permanently, in the thumb's dead zone, so the toolbar turns
  rather than shrinks. Overflow rows are real anchors (middle-click and cmd-click
  work). With an `accountSlot` the last control is **More** and opens a bottom sheet.
- **640 to 1279px**: M3's vertical floating toolbar, 64px wide, 16px from the left,
  vertically centred. Labels come from a native `title` on hover and `sr-only` text. A
  CSS tooltip can't work: the rail is a scroll container and clips its bubble
  (measured at 1100px: painted from 32px to 115px inside a 40px clip box).
- **1280px and up**: the full sidebar, labels and group headers, in flow. With
  `collapsed`, the floating rail instead.

Part 2 of `references/primitives-layout-sidenav-three-shapes.md`.
