# Checkbox, CheckboxField, Switch, SwitchField

Continues `references/primitives-input.md`. Radio and chips:
`references/primitives-input-radio-chip.md`.

**Which control.** A checkbox is a value a Save button will commit; a switch
promises the change *has already happened*. A switch beside Save tells the operator
two contradictory things. Use a switch only where the write fires on change and
the UI can report the result.

**Bare or `*Field`.** The bare control is for a row whose surface carries the
meaning (a select-all box in a table header). It needs `aria-label` or
`aria-labelledby`, since nothing visible names it. `*Field` renders a clickable
label and an optional one-line `description` beside the control: the settings row.
They differ from `FormField`, which stacks a label *above*: a checkbox's label
sits on the same line and must itself be a click target.

```ts
interface CheckboxProps {
  checked: boolean;
  onCheckedChange?: ((checked: boolean) => void) | undefined; // omit for display-only
  indeterminate?: boolean;
  disabled?: boolean | undefined;
  "aria-label"?: string | undefined;
  "aria-labelledby"?: string | undefined;
  className?: string | undefined;
}
```

`SwitchProps` is the same minus `indeterminate`, and `onCheckedChange` is
**required** there: `Checkbox` may omit it for a display-only box in a row whose
surface handles the click, and a switch has no such case.

More: `references/primitives-input-checkbox-checkboxfield-switch-2.md`.
