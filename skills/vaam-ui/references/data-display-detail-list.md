# `DetailList` and `DetailRow`

One `dt`/`dd` pair per row, in a `<dl>` that owns the spacing.

```tsx
<DetailList>
  <DetailRow label="Payout">
    <IdDisplay value="po_7h3k9m2q4x8b1v6n0z5" />
  </DetailRow>
  <DetailRow label="Amount">
    <Money amount={318_420_00} currency="XAF" />
  </DetailRow>
  <DetailRow variant="stacked" label="Provider reference">
    a-very-long-provider-supplied-reference-that-would-rather-not-wrap
  </DetailRow>
  <DetailRow label="Settled">
    <TimestampDisplay value="2026-09-11T14:03:07Z" />
  </DetailRow>
</DetailList>
```

`variant`:

- `"inline"` (default): label left, value right, one line.
- `"stacked"`: label above, for a value too long to sit beside it.
- `"divided"`: label above, hairline beneath, last row unruled.

Both components take it. `DetailList` uses it only for spacing: `divided` rows
carry their own rhythm.

**Mixing variants in one list is safe, on purpose.** All three share one type
pairing (label `text-caption text-subtle-foreground`, value `text-body
text-foreground`), so the variant is invisible in the type. Before, `stacked`
rendered its label *larger* than its value and `inline` styled neither, so one
drawer showed values at two or three sizes. Pick the variant for the shape of the
value, not for how the text should look.
