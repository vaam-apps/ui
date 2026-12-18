# Input primitives

Import from `@vaam-apps/ui`. Behaviour is Headless UI's (focus, keyboard, ARIA);
appearance is daisyUI plus this theme's tokens. Merge your classes with `cn()`.

The recurring decision is **bare control or wrapper**. The wrapper isn't sugar:
it alone associates label, hint and error with the control. A bare control plus a
hand-written `<p>` is valid HTML that reaches nobody.

- `references/primitives-input-fields.md`: `Input`, `Textarea`, `Label`
- `references/primitives-input-form-field.md`: `FormField`, `FieldError`
- `references/primitives-input-form-field-limits.md`: what `FormField` can't wire
- `references/primitives-input-select-and-its.md`: `Select`
- `references/primitives-input-checkbox-checkboxfield-switch.md`: checkbox, switch,
  radio, chips
- `references/primitives-input-calendar-datepicker-daterangepicker.md`: dates

## Button

M3 Expressive's common buttons: `primary` (M3 *filled*, the seed's indigo),
`secondary` (*outlined*), `ghost` (*text*), `elevated` (a `primary` label on
`surface-container-low`, level-1 shadow) and `destructive` (filled, M3's `error`).
All are full pills at rest and square off while pressed (the M3 press morph).

More: `references/primitives-input-2.md`, `references/primitives-input-3.md`.
