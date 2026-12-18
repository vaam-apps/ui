# `Drawer`: a side panel that keeps the list (2)

- **`QuickDetailDrawer`**: a peek at one row. Narrow (`max-w-[440px]` at `md`+),
  **undimmed and non-modal**, so the list behind stays legible, scrollable and
  clickable. Local state owns `open` (usually the selected row id); losing it on
  refresh is expected. Read-mostly, one or two actions, nothing destructive.
- **`MoreDetailDrawer`**: the full record: every field, an edit form, destructive
  actions. Wide (`max-w-[680px]` at `md`+) and dimmed. **The caller owns a shallow
  `?panel=<recordId>` route** so it survives refresh and can be linked; the
  component owns the weight, never the routing.

Part 2 of `references/primitives-overlay-drawer-a-side.md`.
