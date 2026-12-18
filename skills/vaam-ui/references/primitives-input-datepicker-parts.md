# Date picker parts

Parts: `DatePickerTrigger`, `DatePickerValue`, `DatePickerClear`,
`DatePickerContent`, `DatePickerDropdown`, `DatePickerModal`, `DatePickerTitle`,
`DatePickerCancel`, `DatePickerConfirm`, `DatePickerClose`.

- **`DatePickerTrigger`**: the field-looking button. Takes `id` (a `FormField`'s
  `htmlFor`), `className`, `children`, `aria-label`. Named by its label (a
  `FormField` label, or `aria-label` outside one); the shown date joins its
  description ("Send on, button, 2026-09-11"). With no label it is named by its own
  text.
- **`DatePickerValue`**: the shown value, `YYYY-MM-DD` or `from → to`, in mono. An
  empty value shows its `placeholder`.
- **`DatePickerClear`**: empties the value at once, without opening or OK. Write it
  inside the trigger. It renders beside the button over the field's right end, only
  while there is a value and the picker is enabled. `aria-label` defaults to "Clear
  the date" or "Clear the dates". Omit it for a date that must always be set.

## Containers: pick one

Each takes `className` and, as `children`, chrome parts to relabel.

More: `references/primitives-input-datepicker-parts-2.md`, `references/primitives-input-datepicker-parts-3.md`.
