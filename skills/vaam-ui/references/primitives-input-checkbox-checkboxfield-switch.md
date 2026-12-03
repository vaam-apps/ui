# Checkbox / CheckboxField, Switch / SwitchField, and more

Part of the `vaam-ui` skill: read [SKILL.md](../SKILL.md) first. It continues [primitives-input.md](primitives-input.md).

## Checkbox / CheckboxField, Switch / SwitchField

**Which control.** A checkbox is a value a Save button will commit; a
switch promises the change *has already happened*. Pairing a switch with a
Save button tells the operator two contradictory things and leaves them
unsure whether the toggle landed. Use a switch only where the write fires
on change and the UI can report the result.

**Bare or `*Field`.** The bare control is for a row whose surface already
carries the meaning — a select-all box in a table header, a toggle in a
column. It then needs `aria-label` or `aria-labelledby`, because nothing
visible names it. The `*Field` version renders a clickable label (and an
optional one-line `description`) beside the control, which is the settings
row. These are separate from `FormField`, which stacks a label *above* a
control: a checkbox's label belongs on the same line and must itself be a
click target.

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

`SwitchProps` is the same minus `indeterminate`, and there
`onCheckedChange` is **required**: `Checkbox` allows it to be omitted for
a display-only box inside a row whose whole surface handles the click,
and a switch has no equivalent case.

**`Switch` is M3's size**: a 52×32 track with a 2px outline, a handle
that is 16px off, 24px on and 28px while held. It was a 36×20 track before
the M3 Expressive polish release, so a row that budgeted for the old size
is 12px taller and the switch 16px wider. There is no smaller size.

`CheckboxFieldProps` / `SwitchFieldProps` drop the two aria props and add
`label: ReactNode` and `description?: ReactNode`. Descriptions clamp to two
lines: a settings list whose rows are all 44px except the one with a
paragraph in it reads as broken rather than as informative.

`indeterminate` renders a dash and reports `aria-checked="mixed"` — the
parent-row state where the children disagree. `checked` is still what a
click toggles from.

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

{/* Bare, inside a table header cell — the column already says what it is. */}
<Checkbox
  checked={allSelected}
  indeterminate={someSelected && !allSelected}
  onCheckedChange={toggleAll}
  aria-label="Select every message on this page"
/>
```

## RadioGroup and ChipSelect

Two controls over a **small, fixed vocabulary**, shown in full rather than
hidden behind a trigger. `RadioGroup` picks one; `ChipSelect` picks any
number. Both render inline with no portal and no transition, so neither
can hit the focus-trap failure that made `Select` unusable inside a
drawer — for a bounded vocabulary in a drawer, these are the *safer*
control, not merely the friendlier one.

```ts
interface RadioGroupProps<T extends string> {
  value: T | undefined;
  onValueChange: (value: T) => void;
  options: readonly RadioGroupOption<T>[];   // { value, label, description? }
  disabled?: boolean | undefined;
  "aria-label"?: string | undefined;
  "aria-labelledby"?: string | undefined;
  className?: string | undefined;
}

interface ChipSelectProps<T extends string> {
  value: readonly T[];
  onValueChange: (value: T[]) => void;
  options: readonly ChipOption<T>[];         // { value, label, description? }
  disabled?: boolean | undefined;
  "aria-label"?: string | undefined;
  "aria-labelledby"?: string | undefined;
  className?: string | undefined;
}
```

Both option types take a **`description`**, and both wire it as a real
description rather than as text inside the option. That matters: the label
and the description both render inside the `role="radio"` element, so
content-based naming used to concatenate them — the option was named
"ApproveThe provider accepted it.", and the whole sentence was re-read on
every arrow press. axe reports nothing, because the radio has a role and a
non-empty name; it is just the wrong text. The fix is a Headless UI field
per option, which registers the description through context while keeping
the whole card clickable. Write the description as a description; do not
fold it into the label.

Selection is spelled in the seed's colour — an M3 radio (a `primary` ring
and dot) on a `surface-3` row — not with a status hue. Status hues answer "what did the
system decide"; these answer "what did you pick". An earlier version used
the success tokens, and since `success` is a quiet hue whose background
and border are declared `transparent`, the chosen option rendered with no
fill and no outline, reading as *less* present than the ones nobody had
picked. The keyboard focus ring was invisible for the same reason.

`ChipSelect` renders its labels in the mono face — the motivating case is
OAuth scopes, where the label *is* the literal token the API expects.

```tsx
import { ChipSelect, FormField, RadioGroup, groupLabelId } from "@vaam-apps/ui";

<FormField
  label="Message class"
  htmlFor="message-class"
  hint="Governs which senders may deliver this message."
  control="group"
>
  <ChipSelect
    aria-labelledby={groupLabelId("message-class")}
    value={classes}
    onValueChange={setClasses}
    options={[
      { value: "otp", label: "OTP" },
      { value: "transactional", label: "Transactional" },
      {
        value: "marketing",
        label: "Marketing",
        description: "Requires the recipient's prior consent.",
      },
    ]}
  />
</FormField>

<RadioGroup
  aria-label="Registration decision"
  value={decision}
  onValueChange={setDecision}
  options={[
    { value: "approved", label: "Approve", description: "The provider accepted it." },
    { value: "rejected", label: "Reject", description: "Needs a reason." },
  ]}
/>
```
