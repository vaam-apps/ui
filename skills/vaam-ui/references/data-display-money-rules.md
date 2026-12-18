# Money: minor units and exponents

**Minor units in, never a decimal.** `formatMoney(1250, "USD")` is twelve dollars
fifty; `formatMoney(12.5, "USD")` throws. So does a `number` past
`Number.MAX_SAFE_INTEGER`: past 2^53 it can't tell an exact value from one the
caller's arithmetic already rounded. Pass a `bigint` or digit string, unaffected
at any size. Scaling is string surgery, never division: `9007199254740993 / 100`
gives `...409.92` and loses the last cent.

**The exponent comes from Intl, not a table.** `currencyExponent(code, locale?)`
returns the decimal places, `2` for a currency Intl doesn't know. A zero-exponent
currency (XAF, XOF, JPY, CLP, VND) isn't shifted: `500_000` renders as `500,000`,
not `5,000.00`. Three-decimal currencies (KWD, BHD, TND) are what every
hand-written table forgets.

**Test authors:** Intl separates code from number with a no-break space
(U+00A0), so they can't split across a line. `formatMoney` passes it through, so
the output doesn't equal the string you'd type. Normalise in the assertion, not
the formatter.
