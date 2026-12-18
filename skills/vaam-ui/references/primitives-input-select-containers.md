# Select containers

Pick one.

- **`SelectContent`** (the default): a dropdown under the trigger from 640px up;
  **below 640px an M3 modal bottom sheet** (bottom edge, full width, 28px top
  corners, scrim, max 85dvh and scrolling, a drag handle that dismisses past 56px
  or on a flick, 56px rows, the current value a filled row with 16px corners). With
  a `SelectSearch` it is M3's **docked search view** from 640px and a **full-screen
  search view** below. Chosen by CSS media query, so it server-renders correctly.
- **`SelectDropdown`**: the dropdown (or docked search view) at *every* width. The
  opt-out, for two or three options inline in a dense row.
- **`SelectModal`**: the sheet (or full-screen search) at every width. From 640px
  both cap at 640px and centre; the searchable one is full window height.

All three render **inline, not portalled**, a correctness fix: Headless UI's
portalled options land outside a drawer's focus trap and never become usable. So
they work inside a `Drawer`.

## Dropdown placement

The dropdown is `position: fixed`, placed under its trigger by Floating UI, so a
scrolling or clipping ancestor (a `Dialog` body, a drawer, a card with
`overflow-hidden`) no longer cuts it off. A container that clips *and* has a
`transform`, `filter`, `backdrop-filter`, `contain` or `will-change: transform`
still clips it: don't put a `Select` in one.

More: `references/primitives-input-select-containers-2.md`.
