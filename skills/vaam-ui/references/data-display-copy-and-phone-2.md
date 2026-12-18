# `CopyButton` and `PhoneDisplay` (2)

```tsx
<PhoneDisplay
  value="+237677123456"
  format={(e164) =>
    e164.replace(/^(\+237)(\d)(\d\d)(\d\d)(\d\d)(\d\d)$/, "$1 $2 $3 $4 $5 $6")
  }
  tag="MTN"
  tagTitle="Carrier inferred from the number prefix. Portability means this is wrong for some subscribers."
/>
```

- `value`: `string`, E.164, the stored form and what gets copied.
- `format`: `(e164: string) => string | null`. Regrouping for reading. Omit it or
  return `null` for raw E.164.
- `tag`: `string`, a short mono tag (carrier, line type, region). An em dash when
  absent, so columns stay aligned.
- `tagTitle`: `string`, hover text saying where the tag came from and how far to
  trust it.

**There is no built-in grouping or country table.** Grouping is per-country and a
mis-grouped number reads as a *different* number. An app that knows its market
passes a formatter; everyone else gets raw E.164, always correct if plain. Copy
always copies raw E.164.

Part 2 of `references/data-display-copy-and-phone.md`.
