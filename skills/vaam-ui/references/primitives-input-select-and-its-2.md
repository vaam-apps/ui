# The value and the trigger

- **`Select`** owns the value: `value`, `defaultValue`, `onValueChange` (all
  `string`), plus `disabled` and `aria-invalid`. Controlled when `value` is passed.
  Optional props carry an explicit `| undefined` because the package compiles under
  `exactOptionalPropertyTypes`, else `useState<string>()` into `value={v}` is a type
  error.
- **`SelectTrigger`** is the button: `id`, `className`, and `aria-label` for a
  select outside a `FormField` (the trigger only renders the selected value, so
  nothing else names it). Use `aria-label`, not `aria-labelledby`: that is accepted
  but Headless UI's label wiring overrides it, so the select is named by its
  current value or placeholder.
- **`SelectValue`** renders the selected item's *children* (the label), with a
  `placeholder` while nothing is selected. It finds the label by walking `Select`'s
  children, so write `SelectItem`s directly, not inside your own wrapper, when the
  label differs from the value. A rendered item's label is remembered, so the name
  stays when your own results (`filter={false}`) omit the chosen item; only a value
  no item ever showed falls back to the raw value.

Part 2 of `references/primitives-input-select-and-its.md`.
