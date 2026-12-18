# The sticky header needs `maxHeight`

`TableHeader` is `sticky top-0`, and `sticky` needs a scrollport. The wrapper is
already the nearest scroll container, but at `height: auto` it never overflows, so
the page scrolls and the header travels with it. Measured by
`thead.getBoundingClientRect().top` across a 300px page scroll: `72` to `-228`, a
1:1 delta. With `maxHeight="20rem"` and the wrapper scrolled 300px: `16` before and
after. Omitting `maxHeight` is fine for a short table, and a bug only if you expected
a sticky header.

## `label`, and why it is usually absent

The component compares `scrollWidth`/`scrollHeight` to `clientWidth`/`clientHeight`
on mount and resize, and only a wrapper overflowing right now becomes
keyboard-focusable. Pass `label` when the table is expected to scroll (bounded, or
wide on a narrow screen): that wrapper becomes a named `region`. Without it a
scrollable wrapper is still focusable but roleless, since an unnamed landmark is
worse than none.

Part 2 of `references/primitives-layout-table.md`.
