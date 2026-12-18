# Checkbox, CheckboxField, Switch, SwitchField (2)

**`Switch` is M3's size**: a 52x32 track with a 2px outline, a handle 16px off,
24px on, 28px held. It was 36x20 before the M3 polish release, so a row budgeted
for it is 12px taller and the switch 16px wider. No smaller size.

`CheckboxFieldProps` and `SwitchFieldProps` drop the two aria props and add
`label: ReactNode` and `description?: ReactNode`. Descriptions clamp to two lines:
a list of 44px rows with one paragraph row reads as broken.

`indeterminate` renders a dash and `aria-checked="mixed"`, the parent state where
children disagree. `checked` is still what a click toggles from.

```tsx
<CheckboxField
  checked={maskRecipient}
  onCheckedChange={setMaskRecipient}
  label="Mask the recipient in webhook payloads"
  description="The masked form is baked in when the attempt row is written, not at delivery."
/>

<SwitchField
  checked={livePolling}
  onCheckedChange={setLivePolling}
  label="Live updates"
  description="Poll for new rows while this screen is open."
/>

{/* Bare, in a table header cell: the column says what it is. */}
<Checkbox
  checked={allSelected}
  indeterminate={someSelected && !allSelected}
  onCheckedChange={toggleAll}
  aria-label="Select every message on this page"
/>
```

Part 2 of `references/primitives-input-checkbox-checkboxfield-switch.md`.
