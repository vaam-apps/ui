# `CopyButton` and `PhoneDisplay`

## `CopyButton`

The copy affordance, for somewhere the other components don't place it.

```tsx
<CopyButton value="+237677123456" label="Copy payer number" />
<span className="group inline-flex items-center gap-1.5">
  <Code>whsec_live</Code>
  <CopyButton value={secret} revealOnGroupHover />
</span>
```

- `value`: `string`, **the exact text copied**. Always the full machine-readable
  value, never what is displayed: a truncated id or spaced phone pasted into a
  query returns nothing.
- `label`: accessible name. Defaults to `Copy ${value}`, right for a short id and
  wrong for a paragraph.
- `revealOnGroupHover`: `boolean`. Hidden until the containing `.group` is hovered
  or the button focused, for dense tables. Keyboard users always reach it.
- `size`: `12 | 14 | 16` icon size, default `12`.

A checkmark replaces the icon for 1500ms. A refused write (insecure origin,
permissions policy) leaves the icon unchanged and logs the reason rather than
claiming a copy that didn't happen.

## `PhoneDisplay`

A phone number, never truncated: no prefix of one identifies it, so a half-shown
number is worse than useless in an investigation.

More: `references/data-display-copy-and-phone-2.md`.
