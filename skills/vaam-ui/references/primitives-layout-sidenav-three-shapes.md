# `SideNav`: three shapes

Continues `references/primitives-layout.md`. Also:
`references/primitives-layout-sidenav-account.md` (the More sheet),
`references/primitives-layout-sidenav-spacing.md` (the padding it can't set, and an
example).

The console's primary navigation, built from data. It owns no routes: the caller
passes items and the current path.

```ts
interface NavItem { label: string; href: string; icon: ComponentType<{ size?: number }> }
interface NavGroup { label: string; items: NavItem[] }
```

- `topItem`: `NavItem`. Flat, ungrouped, always first: the dashboard row.
- `groups`: `NavGroup[]`. Section header plus rows; headers show only in the sidebar.
- `footerItems`: `NavItem[]`. De-emphasised utility rows: administrivia.
- `currentPath`: `string`. No router dependency. Active means equal, or a path prefix
  followed by `/`.
- `accountSlot`: `React.ReactNode`. Rendered as-is, never built here. In the sidebar
  under the footer rows; below 1280px (or `collapsed`) in the sheet that the toolbar's
  **More** opens.
- `smallScreen`: `"floating" | "off-canvas" | undefined`, default `"floating"`.
- `collapsed`: `boolean | undefined`. Turns the sidebar back into the rail.
- `toolbarVariant`: `"standard" | "vibrant" | undefined` (exported as
  `SideNavToolbarVariant`), default `"standard"`. The M3 colour scheme of the rails;
  the sidebar ignores it.

More: `references/primitives-layout-sidenav-three-shapes-2.md`, `references/primitives-layout-sidenav-three-shapes-3.md`, `references/primitives-layout-sidenav-three-shapes-4.md`.
