# Date picker parts (2)

- **`DatePickerContent`** (default): M3's docked picker from 640px, a 360px panel
  under the trigger. Below 640px a single date opens M3's modal picker (360px wide,
  or the window less 32px; centred over a scrim; 28px corners; a 120px header
  showing the pick), and a range opens M3's full-screen range picker (a bar with a
  close icon and Save, a 128px header, one pinned weekday row over vertically
  stacked months: 12 either side of the range start or today, narrowed by
  `min`/`max`). Chosen by CSS media query, so it server-renders correctly.
- **`DatePickerDropdown`**: docked at every width. The opt-out for a dense row.
- **`DatePickerModal`**: the modal at every width, centred over a scrim on a wide
  window (a range shows two months). Below 640px it matches `DatePickerContent`.

A docked range shows two months side by side from 768px, stacked from 640 to 768px.

All three render **inline, not portalled**, so they work in a `Drawer`, where
Escape closes the picker, not the drawer. The docked panel is `position: fixed`,
placed by Floating UI like `SelectDropdown`, with the same caveat: a container that
clips *and* has `transform`, `filter`, `backdrop-filter`, `contain` or
`will-change: transform` still clips it. While open the page is inert and doesn't
scroll.

## Chrome

Public parts with defaults; write one in the container to relabel it.

Part 2 of `references/primitives-input-datepicker-parts.md`.
