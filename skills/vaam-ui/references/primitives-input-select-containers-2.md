# Select containers (2)

- When the trigger scrolls out of its container, the dropdown fades and ignores
  the pointer until it returns; the keyboard still works, and Escape closes it.
- It matches the trigger's width, shrinks to the room below, and opens *above* only
  when it doesn't fit below and under 200px remains there. With too little room
  either side it keeps the better side, shorter.
- Near the window's right edge a docked search view aligns to the trigger's right.
- Placement is the library's: don't pass `top-*`, `left-*`, `inset-*` or `mt-*` in
  `className`, and a `max-h-*` replaces the cap that keeps it in the window.
- Don't put a `Select` inside something that re-anchors `position: fixed` children
  at phone width (a `transform`ed or `will-change`d ancestor not pinned to the
  bottom): the sheet anchors to it, not the screen.
- A width on `SelectContent`'s `className` (`w-64`) applies to the dropdown only;
  the phone sheet stays full-width unless you pass a `max-sm:` width.
- `SelectModal` inside a desktop side drawer lays out against the drawer's panel:
  at 1440px a 640px modal centred in `MoreDetailDrawer`'s 680px panel.

Part 2 of `references/primitives-input-select-containers.md`.
