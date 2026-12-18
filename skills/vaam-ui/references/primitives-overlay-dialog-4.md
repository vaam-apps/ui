# `Dialog`: a modal for one focused decision (4)

`DialogTrigger` and `DialogClose` are polymorphic: `as={Button}`, not Radix's
`asChild`. Both set `type="button"` unless `as` is an intrinsic non-button tag
(`"a"`, `"div"`), so neither submits a surrounding `<form>`; pass `type="submit"`
yourself if you want that.

**Tall content solves itself.** `DialogHeader` and `DialogActions` are `sticky`,
and the close icon is a sibling of the scrollport, so it never scrolls away. Don't
add your own `overflow-y-auto`: on the panel it is the exact bug this layout avoids.

A `Select` inside a dialog works: its dropdown floats over the panel on the panel's
own material, told apart by border and shadow, and on a phone its sheet opens over
the dialog.

Part 4 of `references/primitives-overlay-dialog.md`.
