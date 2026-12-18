# `Input`, `Textarea`, `Label`

## Input and Textarea

Thin wrappers over `<input>` and `<textarea>`: native attributes pass through,
refs forward, both `w-full`. They add this theme's field styling and a danger
border and text colour under `aria-invalid`. So don't set the error colour
yourself: wrap in a `FormField` with an `error` and the styling follows the
attribute a screen reader reads.

```tsx
<Input id="payout-msisdn" inputMode="tel" defaultValue="+237650000000" />
<Textarea id="payout-note" rows={3} placeholder="Why this payout was held" />
```

**Shape.** Every field-shaped control (`Input`, `Textarea`, `SelectTrigger`,
`DatePickerTrigger`) rests almost circular and pulls its corners in while focused,
on M3's spatial spring:

- `Input`, `SelectTrigger`, date triggers: a stadium at rest (20px compact, 28px
  comfortable); 12px / 16px focused.
- `Textarea`: 28px (`corner-extra-large`) at rest; 12px / 16px focused.

A trigger keeps the focused shape while its popup is open (`aria-expanded`),
because focus moved into the popup. The focus ring is the field's `outline` and
follows the radius. Inline padding is 16px. Override the custom properties
`--field-radius-rest` and `--field-radius-focus` on a subtree rather than passing
`rounded-*`, or the morph has nothing to move between. Reduced motion is honoured
globally.

More: `references/primitives-input-fields-2.md`.
