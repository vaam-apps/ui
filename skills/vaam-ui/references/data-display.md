# Showing a value

Each of these exists because one value was formatted two or three ways on
different screens. Consistency is the deliverable: an operator comparing a row
to a ledger shouldn't wonder whether two amounts are written the same way.

- `references/data-display-copy-and-phone.md`: `CopyButton`, `PhoneDisplay`
- `references/data-display-masked-value.md`: `MaskedValue`
- `references/data-display-numbers-and-time.md`: money, time, counts
- `references/data-display-lists-and-panels.md`: detail lists, stat tiles,
  `InstrumentPanel`

## `IdDisplay`

An opaque machine identifier: a CUID, a ULID, a provider reference.

```tsx
<IdDisplay value="cs_a1b2c3d4e5f6g7h8i9j0k1l2" />                 // table: first 7 chars
<IdDisplay value="cs_a1b2c3d4e5f6g7h8i9j0k1l2" variant="full" />  // detail: whole value
<IdDisplay value="pi_3QaBcDeFgHiJkLmN" truncateTo={12} />
```

- `value`: `string`, the full value, always what gets copied.
- `variant`: `"table"` (default) truncates and shows the copy button on hover;
  `"full"` shows everything, `select-all`, copy always visible.
- `truncateTo`: `number`, leading characters in `table`. Default `7`, enough to
  tell two 23-character CUIDs apart. A shared prefix (`ord_`, `pi_`) needs more.

Rules it enforces:

More: `references/data-display-2.md`.
