# Numbers and time

Continues `references/data-display.md`.

- `references/data-display-money-rules.md`: minor units, exponents
- `references/data-display-time.md`: `TimestampDisplay`

## `Money`, `formatMoney`, `currencyExponent`

```tsx
<Money amount={500_000} currency="XAF" />                    // XAF 500,000
<Money amount={1250} currency="USD" />                       // USD 12.50
<Money amount="9007199254740993" currency="USD" />           // exact past 2^53
<Money amount={-32_500} currency="XAF" tone="signed" />
<Money amount={1250} currency="USD" display="symbol" />      // $12.50
```

- `amount`: `MinorUnits` = `number | bigint | string`, an **integer count of the
  currency's smallest unit**.
- `currency`: ISO 4217 code.
- `tone`: `"none" | "signed"`. `signed` tints credits green and debits red. Off by
  default: where most rows point one way colouring all is noise, and colour alone
  doesn't carry sign. The minus always renders.
- `locale`: defaults to the runtime's. Pass one where output must be stable: a
  test, a server page that must match hydration, a figure compared to a
  statement.
- `display`: `"symbol" | "code" | "none"`, default `code`. Symbols are ambiguous
  (`$` names a dozen currencies) and reconciling needs the ISO code.
- `signDisplay`: `Intl.NumberFormatOptions["signDisplay"]`, e.g. `"always"` for a
  ledger delta.

`tabular-nums` is why this is a component, not `formatMoney` in a span: otherwise
a column doesn't line up at the decimal point. It renders
`<data value="500000 XAF">`, so a paste gets the exact integer.
