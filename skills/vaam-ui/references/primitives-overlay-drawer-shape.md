# Drawer shape, limits and example

Both detail drawers are M3 sheets: **no outline, no dividers** (space separates
regions), filled `surface-container-low`, elevation level 1 (level 2 for the
undimmed quick drawer, which has no scrim). From 768px a side sheet with
`corner-large` (16px) on the leading edge only. Don't add a `border-*` through
`className` to get the old look: a sheet set off by a hairline is the "not M3" it
replaced.

Below 768px a phone bottom sheet: 28px top corners (`rounded-t-sheet`, the
`--radius-sheet` token, for sheets and dialogs only, not cards) and M3's 32x4 drag
handle (`on-surface-variant` at 40%) with 22px above and below. The old handle was a
5px bar 8px from the top, so the title row sits about 19px lower: mind a screenshot
test. Below 640px a `Select` inside opens as a second sheet over it (or, with a
`SelectSearch`, the full-screen search view over the whole screen). From 640 to
767px a `SelectContent` is still a dropdown (docked search view if searchable), and
a `SelectDropdown` is a dropdown at every width.

**Limit:** `modal={false}` on the root removes the dim and stops an outside press
closing it, but Radix's focus trap and `aria-modal="true"` stay. An undimmed quick
drawer is still keyboard-trapped and announced as modal. Known, not deliberate.

More: `references/primitives-overlay-drawer-shape-2.md`, `references/primitives-overlay-drawer-shape-3.md`.
