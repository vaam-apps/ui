# `SideNav`: the padding it can't set

Both rails are `position: fixed` and portalled to `document.body`: a `fixed` element's
containing block is any ancestor with `transform`, `filter`, `backdrop-filter`,
`contain` or `will-change: transform`, and this package's `Drawer` sets
`will-change: transform` on every drawer. Portalling makes re-anchoring impossible.

The cost integrators get wrong: **a portalled `fixed` rail can't reserve space, so the
content column's padding is yours.** Nothing errors; the rail sits on your first column,
or a last row hides under the bottom pill.

What to reserve: the vertical toolbar occupies the leftmost 80px (16 inset plus 64), so
`pl-24` leaves a 16px gutter. The bottom toolbar is 64px tall, 16px up: 80px, so `pb-24`
clears it. The bottom offset adds `env(safe-area-inset-bottom)`, 0 unless the page opts
into `viewport-fit=cover` (an iPhone home indicator adds about 34px); then use
`pb-[calc(6rem+env(safe-area-inset-bottom))]`. Below 640px there is no left rail, and
above 1279px (uncollapsed) the sidebar is in flow and needs no gutter.

**If your screen says `sm:pl-20`, change it to `sm:pl-24`**: it fit the old 52px rail,
and the M3 toolbar ends at exactly 80px.

More: `references/primitives-layout-sidenav-spacing-2.md`, `references/primitives-layout-sidenav-spacing-3.md`.
