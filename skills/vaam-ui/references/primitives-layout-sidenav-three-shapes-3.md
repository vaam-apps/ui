# The rails are M3's floating toolbar

androidx's numbers (`FloatingToolbarTokens.kt`): 64px across, fully round, 8px
padding, 4px between items, 16px from the screen edge (plus bottom safe area). Each
item is a 48x48 target around a 40px round container with a 24px icon; the **current
page is a filled pill 64px long** on the toolbar's axis. No border, blur or **shadow**
(androidx ships level 0), so the fill alone separates it from what scrolls beneath.

- `"standard"` (default): a `surface-2` bar, muted icons, current page a filled
  `primary` pill. Quiet, but `surface-2` is also `Card` and `StatTile`'s fill, so over
  those its edge vanishes. If cards or tiles scroll under it, use `"vibrant"`.
- `"vibrant"`: M3's `primary-container` bar, `on-primary-container` icons, current
  page cut out in `surface-2`. Loud, its edge holds over every surface, though in dark
  it neighbours a filled `primary` `Button`.

The bottom toolbar hides while any `Select` is open below 640px (sheet, full-screen
search, or `SelectDropdown`); the vertical one hides while a `SelectModal` is open, at
any width. Neither bar is a hue: a tinted bar would read as a status, so use
`toolbarVariant="vibrant"` to make it pop, not a status colour.

Icons render at `size={24}` in rails (16 in the sidebar), so a `NavItem.icon` must
honour `size` (every Feather icon does). Footer items are no longer dimmed in rails; the
divider above them separates them.

Part 3 of `references/primitives-layout-sidenav-three-shapes.md`.
