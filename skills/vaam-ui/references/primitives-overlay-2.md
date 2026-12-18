# Overlays (2)

- deciding something irreversible, and must stop: `ConfirmDialog`, not a toast
- confirming a row-level action: `InlineConfirm`, not `ConfirmDialog`
- confirming something **inside an open drawer**: `InlineConfirm`. A nested
  `Dialog` doesn't work
- reading one record's headline without leaving the list: `QuickDetailDrawer`
- working through a whole record (every field, an edit form, destructive actions):
  `MoreDetailDrawer`
- taking one focused action with a form: `Dialog`, not a drawer
- picking from a short list of row actions: `DropdownMenu`, not `Popover`
- reading extra anchored content, possibly interactive: `Popover`, not `Tooltip`
- reading a one-line gloss on a label: `Tooltip`, not `Popover`
- jumping somewhere by typing: `CommandMenu`, not `DropdownMenu`
- being told something already finished: `toast`, nothing modal

Two rules cut most wrong answers:

- **A modal is an interruption, and one that appears every time is dismissed
  unread.** `ConfirmDialog`'s source says to reserve it for actions that are
  expensive and hard to reverse and let `InlineConfirm` handle the rest.
- **Anything the operator must act on is never a toast.** A toast expires on a
  timer (4s default, four on screen at most), and a message that expires mid-read
  was never delivered. Toasts are for "copied", "requeued", "saved".

Part 2 of `references/primitives-overlay.md`.
