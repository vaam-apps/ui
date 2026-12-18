# The container: pick one

- **`DialogContent`**: M3's basic dialog at every width. Centred, 28px corners, 560px
  where there is room (screen less 16px a side on a phone), on `surface-3`. For
  anything short.
- **`DialogFullScreen`**: M3's full-screen dialog **below 640px**, the basic dialog
  from 640px. For a long or form-heavy dialog a phone should own. Below 640px a 64px
  top bar leads with a close icon and carries your `DialogActions`; a `DialogClose`
  among the actions is hidden (the icon is that action). Chosen by media query, so it
  server-renders.

`className` on either lands on the panel and is the only prop besides `children`
(the parts carry nothing DOM-only, so a native implementation can share them). The
panel is `max-h-[85vh]` (full height full-screen) and scrolls internally.

**Inside a dialog, surfaces step up one.** The panel is `surface-3`, also the hover
and selected fill, so inside it `surface-1` reads as `surface-2`, `surface-2` as
`surface-3`, and `surface-3` as `surface-4` (lighter in dark, darker in light, as far
as text contrast allows). A `RadioGroup`'s checked row, a table hover and a switch
track keep their meaning. Don't compensate with your own fills. (Full-screen on a
phone the panel is the page ground and nothing shifts.)

Part 2 of `references/primitives-overlay-dialog.md`.
