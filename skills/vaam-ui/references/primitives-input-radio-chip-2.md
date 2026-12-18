# `RadioGroup` and `ChipSelect` (2)

Selection is in the seed's colour (an M3 radio: a `primary` ring and dot on a
`surface-3` row), not a status hue: status answers "what did the system decide",
these "what did you pick". An earlier version used success tokens, and since
`success` is a quiet hue with `transparent` background and border, the chosen
option rendered with no fill or outline, less present than the unpicked. The focus
ring was invisible too.

`ChipSelect` labels are mono: the motivating case is OAuth scopes, where the label
*is* the token.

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
      { value: "marketing", label: "Marketing", description: "Requires prior consent." },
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

Part 2 of `references/primitives-input-radio-chip.md`.
