# The parts

- **`DialogHeader`**: holds the title and description, pinned to the top of the
  visible panel while a long body scrolls.
- **`DialogTitle`**: the headline and the accessible name. Always include it.
- **`DialogDescription`**: supporting text, what `aria-describedby` points at.
- **`DialogActions`**: the buttons, end-aligned, pinned to the bottom (in the
  full-screen bar below 640px). Put the dismissing one in as a `DialogClose` so the
  full-screen dialog knows to hide it. Write it as a direct part of the container:
  inside your own `relative` wrapper it never reaches the bar. The bar holds **one
  short confirming action**, as M3's does; three short labels fit at 320px but
  crowd. **Renamed from `DialogFooter` in 0.3.0**, same place and children.
- **`DialogClose`**, two ways:
  - **Bare** (no children, no `as`): the close icon. Every dialog already renders
    one (the corner ✕, or the bar's leading icon full-screen). As a **direct part**
    of the container (or in a fragment there) it *replaces* that icon, the way to
    change its `aria-label` (default "Close"). Anywhere else (in `DialogActions`, the
    header, your element) it is an extra ✕ where you put it and the corner one stays.
  - **With children or `as`**: closes on click and renders what you give it, e.g.
    `<DialogClose as={Button} variant="ghost">Cancel</DialogClose>`.

Part 3 of `references/primitives-overlay-dialog.md`.
