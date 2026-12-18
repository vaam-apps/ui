# `FormField` and `FieldError`

`FormField` is the labelled-control shape: label, optional hint, control, optional
error. The same three elements were hand-assembled at 80 call sites, with the error
paragraph inlined 35 times and labels missing `htmlFor`.

```tsx
interface FormFieldProps {
  label: ReactNode;
  htmlFor: string;              // required
  hint?: ReactNode;             // between label and control
  error?: string | undefined;   // undefined renders no error element
  control?: "field" | "group";  // default "field"
  className?: string | undefined;
  children: ReactNode;
}
```

**What it wires.** It clones its single child and adds `aria-describedby` to
whichever of hint and error exist (hint first, space-joined, merged with the
child's own), plus `aria-invalid` on error. Tabbing into a bad field announces the
label, hint, then message, and `Input` takes its danger border from the same
attribute.

**`htmlFor` is required on purpose**: without it click-to-focus and screen-reader
association break silently; required makes that a compile error.

More: `references/primitives-input-form-field-2.md`.
