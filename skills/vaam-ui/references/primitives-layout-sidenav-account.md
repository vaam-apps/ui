# `SideNav` `accountSlot` below 1280px: the More sheet

In the default `smallScreen="floating"`, `accountSlot` is reachable at every width.
Wherever a floating toolbar is the navigation (below 1280px, and always when
`collapsed`) it ends in a **More** control opening an M3 modal sheet with the account
block as-is:

- **Phone bar (below 640px)**: a bottom sheet: destinations that didn't fit, footer
  items, then `accountSlot`. The control appears with overflow **or** an
  `accountSlot`, so a nav of four or fewer destinations gains it too (the bar is then at
  most 288px).
- **Vertical rail (640 to 1279px, or `collapsed`)**: a modal navigation drawer from the
  left, 360px wide, full height: every destination labelled under its group header,
  footer items, then `accountSlot`. The control is the rail's last item.
- **Sidebar (1280px and up)**: unchanged; `accountSlot` renders under the footer rows,
  in flow, with no More control.

Both sheets are modal: focus moves in and stays, Escape or the scrim closes, focus
returns to More. A `Select` inside closes alone.
the sheet.

More: `references/primitives-layout-sidenav-account-2.md`.
