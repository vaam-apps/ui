# `FormField` and `FieldError` (2)

**`control="group"`** is for `RadioGroup` and `ChipSelect`. `for` associates only
with labelable elements, so pointing it at a `<div>` or `<fieldset>` is invalid and
dangling (one migration shipped four labels pointing at ids nothing carried). In
group mode no `for` is emitted: the label gets a derived id and the group points
back with `aria-labelledby`.

**Hints are a person's sentence, rendered italic.** If the string could be a
template filling in a value the system has (a count, a ratio, an id), it is an
emitted fact and stays sans ("4 of 9 attempts delivered"). If a person decided a
constraint and wrote it out ("Three to eleven characters."), it is a hint.

`FieldError` is the same red caption standalone, for a form-level message or a
group's error. It is `role="alert"`. Inside a `FormField` it carries the id that
`aria-describedby` names, so a pre-existing error is readable to someone tabbing
back.

```tsx
import { FieldError, FormField, Input } from "@vaam-apps/ui";

<form onSubmit={submit}>
  <FormField
    label="Sender ID"
    htmlFor="sender-id"
    hint="Three to eleven characters."
    error={errors.senderId?.message}
  >
    <Input id="sender-id" {...form.register("senderId")} />
  </FormField>

  {submitError !== undefined && <FieldError>{submitError}</FieldError>}
  <Button type="submit">Submit for review</Button>
</form>
```

Part 2 of `references/primitives-input-form-field.md`.
