# Migrating from 0.2.x

- Rename `DialogFooter` to `DialogActions`.
- Write Cancel as `<DialogClose as={Button} variant="ghost">`, not a `Button`
  whose `onClick` closes the dialog: that is how the full-screen dialog hides it. If
  Cancel also ran logic, keep it as `onClick` on the `DialogClose` (it runs, then
  closes) and don't *also* call your close handler, or it runs twice. A button that
  must stay in the full-screen bar ("I've saved it, close") stays a plain `Button`.
- The panel is M3's: 28px corners, `surface-3`, 560px wide (was 480px; `ConfirmDialog`
  was 384px), a 1px ring not a border, fading in without scaling. A `max-w-*` in
  `className` still wins: drop `max-w-[560px]` (now default) and decide for other
  widths whether you still want them.
- Type and spacing: `DialogTitle` is 20px (was 16px), 16px above the description
  (was 4px). With a mouse padding is 20px (was 24px), buttons 16px under the text.
- The parts take `className` and `children` only; other attributes on
  `DialogContent`, `DialogHeader` or `DialogFooter` are dropped.
- Consider `DialogFullScreen` for long, form-heavy dialogs.

Part 3 of `references/primitives-overlay-dialog-examples.md`.
