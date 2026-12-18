# `ConfirmDialog`: the yes/no worth interrupting for (2)

**The caller closes it, by design.** `onConfirm` returning doesn't close the
dialog, and `busy` is a prop, so a failed write leaves it open with context intact.
A self-closing confirm reports failure by toast, on a screen the operator was
already returned to, where errors go to be missed.

Part 2 of `references/primitives-overlay-confirm-dialog.md`.
