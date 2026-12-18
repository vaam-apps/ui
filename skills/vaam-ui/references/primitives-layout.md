# Layout, navigation and theming

Where things sit: the surfaces a record is read on, the table it is scanned in, the
navigation around it, the theme it is painted in. Import from `@vaam-apps/ui`.

Two components have a contract the caller must hold, and both fail silently:
`SideNav` doesn't reserve its own space, and `Table`'s sticky header does nothing
without `maxHeight`. Read those two before writing a screen.

- `references/primitives-layout-table.md`: `Table`
- `references/primitives-layout-tabs.md`: `ValueTabs`
- `references/primitives-layout-pagination-separator.md`: `Pagination`, `Separator`
- `references/primitives-layout-sidenav-three-shapes.md`: `SideNav`
- `references/primitives-layout-screenstack-screenheader.md`: `ScreenStack`,
  `ScreenHeader`, `Badge`
- `references/primitives-layout-progress-skeleton.md`: `Progress`, `Spinner`,
  `Skeleton`
- `references/primitives-layout-theming.md`: theme switching

## `Card`, `CardHeader`, `CardBody`

The diagnostic surface: a hairline on a `surface-2` step (`bg-base-300`), no shadow.
The default container for a section: a provider's configuration, a delivery's
detail, related fields.

More: `references/primitives-layout-2.md`, `references/primitives-layout-3.md`.
