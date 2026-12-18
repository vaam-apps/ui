# Money

```tsx
import { formatMoney, Money } from "@vaam-apps/ui";

<Money amount={500_000} currency="XAF" />   // XAF 500,000
<Money amount="1250" currency="USD" />      // USD 12.50
formatMoney(1250, "KWD");                   // KWD 1.250
```

Amounts are an **integer count of minor units**: `number`, `bigint` or a
digit string, so a backend `i64` survives. `Intl` supplies the decimal
exponent for every ISO 4217 currency, including the three-decimal ones
(`KWD`, `BHD`, `TND`). Scaling is string surgery, never division, so
`bigint` and digit strings are exact at any size.

`formatMoney` throws on a `number` above `Number.MAX_SAFE_INTEGER`: it
cannot tell an exact value from one already rounded, and a money
formatter must never print a figure that only looks exact. It throws on
a non-integer rather than rounding.
