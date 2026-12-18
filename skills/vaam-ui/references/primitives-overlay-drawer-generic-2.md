# The generic `Drawer` composition (2)

**Pass `direction="right"` to keep the default placement.** `DrawerContent` is
CSS-positioned at the right (`inset-y-0 right-0`, `max-w-[560px]`), but the root's
`direction` defaults to `"bottom"` and selects the keyframes and drag axis. Unset, a
right-hand panel slides in vertically and drags on the wrong axis. (`drawer.tsx`'s
top-of-file comment wrongly says the default is `"right"`.)

Don't render `DrawerPortal` or `DrawerOverlay` yourself: `DrawerContent` renders
both, and a second portal is the bug.

**`SideNav` inside a drawer:** the drawer sets `will-change: transform`, which
makes a containing block for `fixed` descendants. The rails portal to
`document.body` so this can't reach them. If you hand-roll a floating element,
assume someone will wrap it in a drawer.

Part 2 of `references/primitives-overlay-drawer-generic.md`.
