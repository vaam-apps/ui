# Pitfalls: layout

## My content sits under the nav rail

`SideNav`'s rails are `position: fixed`, portalled to `document.body`, so they
**cannot reserve space**. The content column's padding is yours: left where the
vertical rail floats, bottom where the phone toolbar does. Both are M3's floating
toolbar and end 80px from the edge, so use `sm:pl-24` and `pb-24`. `sm:pl-20`,
right for the old 52px rail, leaves content flush against the toolbar. With
`viewport-fit=cover` also add `env(safe-area-inset-bottom)` to `pb-*`.

## My own Menu pill collides with the bottom toolbar

Up to 0.3.0, `accountSlot` rendered only in the 1280px sidebar, so apps pinned
their own `fixed` button beside the phone toolbar for Sign out and theme. At
288px wide the toolbar covered it (26.5px at 375px, 54 of 58px at 320px). The
toolbar now carries the account block: pass `accountSlot` at every width and it
appears behind **More**, in a bottom sheet on a phone and a drawer from the
vertical rail. Delete your pill. See `references/primitives-layout-sidenav-account.md`.

## A `sticky` table header doesn't stick

`sticky` needs a scrollport and page scroll isn't one. Pass `maxHeight` to
`Table`. Unbounded, the header's top moves 1:1 with the page (72 to -228 over a
300px scroll).

More: `references/pitfalls-layout-2.md`.
