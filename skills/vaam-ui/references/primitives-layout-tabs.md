# `ValueTabs`

Parts: `ValueTabs`, `ValueTabsList`, `ValueTabsTrigger`, `ValueTabsContent`.

Underline tabs addressed **by value, not index**, so a tab's panel doesn't change
when the list is reordered. No pill or segmented variant: segmented controls are
consumer furniture.

- `ValueTabs` `value`: `string | undefined`, controlled.
- `ValueTabs` `defaultValue`: `string | undefined`, uncontrolled; falls back to the
  first trigger.
- `ValueTabs` `onValueChange`: `((value: string) => void) | undefined`.
- `ValueTabsList` `className`: lands on the tablist row (`gap-*`, `justify-*`,
  `border-b-*`).
- `ValueTabsList` `wrapperClassName`: lands on the horizontal scroller around it.
- `ValueTabsTrigger` `value`: `string`, read from the element tree, not inside the
  trigger.
- `ValueTabsContent` `value`: `string`, kept for parity. **The real pairing is
  positional**: declare panels in trigger order.

The explicit `| undefined` is because the package compiles under
`exactOptionalPropertyTypes`, where `value?: string` means "you may omit the key", so
`useState<string>()` into `value={tab}` would be a type error.

More: `references/primitives-layout-tabs-2.md`.
