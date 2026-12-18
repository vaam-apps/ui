# `RadioGroup` and `ChipSelect`

Two controls over a **small, fixed vocabulary**, shown in full. `RadioGroup` picks
one, `ChipSelect` any number. Both render inline with no portal or transition, so
they can't hit the focus-trap failure that made `Select` unusable in a drawer: for
a bounded vocabulary in a drawer they are the *safer* control.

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
// ChipSelectProps<T>: value: readonly T[]; onValueChange: (value: T[]) => void;
// options: readonly ChipOption<T>[]; the rest as above.
```

Both option types take a **`description`**, wired as a real description, not text
inside the option. The label and description once both rendered inside the
`role="radio"` element, so naming concatenated them ("ApproveThe provider accepted
it.") and re-read the sentence on every arrow press. axe saw nothing: a role and a
non-empty name. The fix is a Headless UI field per option, registering the
description through context while the whole card stays clickable. Write a
description as a description; don't fold it into the label.

More: `references/primitives-input-radio-chip-2.md`.
