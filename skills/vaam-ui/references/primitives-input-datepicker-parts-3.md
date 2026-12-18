# Date picker parts (3)

- `DatePickerTitle`: "Select date" or "Select dates". Always names the picker, but
  *shown* only with a header: a single date's modal and the full-screen range
  picker. Not the docked picker, nor a range's `DatePickerModal` from 640px.
- `DatePickerCancel`: "Cancel".
- `DatePickerConfirm`: "OK", or "Save" for a range.
- `DatePickerClose`: the full-screen range picker's close icon, which discards the
  pick. Named "Close". `aria-label` renames it; `children` with `aria-label`
  replaces the icon (a 48px icon button); `children` alone makes a text button.
  Only the full-screen picker has a bar, so elsewhere a written one isn't shown.

Part 3 of `references/primitives-input-datepicker-parts.md`.
