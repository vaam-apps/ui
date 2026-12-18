# Label

A standalone `<label>` where `FormField` doesn't fit: a control in a table cell,
or a filter bar where the label sits elsewhere. `htmlFor` makes it work; a `Label`
without one associates with nothing.

```tsx
<Label htmlFor="filter-provider">Provider</Label>
```

Inside a `FormField` you never write it: the `label` prop renders it.

Part 2 of `references/primitives-input-fields.md`.
