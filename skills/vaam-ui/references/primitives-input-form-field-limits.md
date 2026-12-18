# `FormField` cloning limits

They fail quietly.

- **One valid element child only.** Text, `null`, an array **and a fragment** pass
  through untouched. A fragment passes `isValidElement`, so
  `<FormField error>{<><Input /><Adornment /></>}</FormField>` renders an error
  nothing points at. Wrap the pair in a component that forwards its props, or wire
  the ids yourself.
- **A foreign control must forward unknown props to a DOM node.** `Input` and
  `Textarea` do. `Select`, `DatePicker` and `DateRangePicker` declare them
  explicitly and forward them. They once didn't: a hint rendered with an id
  nothing referenced.
- **A hint cannot reach a `Select`.** Headless UI's `ListboxButton` builds its own
  `aria-describedby` from an internal description context and lets it win, so the
  value handed down becomes `undefined` before the DOM. A searchable `Select`'s
  combobox button does the same. `aria-invalid` threads fine. A test pins what
  each control emits, so a change will announce itself. Until then, **put anything
  a `Select` user must read in the label, not the hint.**
