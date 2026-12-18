# `StatTile`

One headline number with its label and context.

```tsx
<StatTile label="Delivered" value="12,481" caption="98.2% of 12,710 terminal" />
<StatTile label="Unresolved" value="37" tone="uncertain" caption="Outcome never learned" />
<StatTile
  label="Spend"
  value={<Money amount={318_420_00} currency="XAF" display="none" />}
  caption="XAF, across all providers"
  action={<StateChip tone="progress">live</StateChip>}
/>
```

- `label`: `React.ReactNode`, truncates to one line.
- `value`: `React.ReactNode`, the figure. **No formatting happens here**: a tile can't
  know a count from a currency or a rate. Pass a `Money` or formatted string.
  Never clamped: a truncated figure is wrong, so a long one wraps.
- `caption`: `React.ReactNode`, one line under the value: comparison, window,
  caveat. Clamped to two lines, since tiles stretch to the tallest in the row.
- `tone`: `StatusHue`, tints the value. Leave unset unless the number's own colour
  means something; a wall of coloured tiles hides the one that matters.
- `emphasized`: `boolean`. Singles a value out by weight (`font-medium`), not
  colour. Inside an `InstrumentPanel` it also grows to 36px. At most one per row.
- `action`: `React.ReactNode`, top-right slot: sparkline, `StateChip`, refresh.

More: `references/data-display-stat-tile-2.md`.
