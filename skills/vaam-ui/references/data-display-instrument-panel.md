# `InstrumentPanel`

The **instrument register** as an M3 Expressive container: `surface-container`
fill, 28px corner, 24px padding, no border or shadow, with a 4-leaf clover over a
quieter 9-sided cookie in the top-right corner. For data you *scan*.

```tsx
<InstrumentPanel title="Settlement" caption="Last 24 hours, across all providers">
  <div className="grid gap-3 sm:grid-cols-3">
    <StatTile label="Paid" value="12,481" caption="98.2% of 12,710 terminal" emphasized />
    <StatTile label="Unresolved" value="37" tone="uncertain" caption="Outcome never learned" />
    <StatTile
      label="Spend"
      value={<Money amount={318_420_00} currency="XAF" display="none" />}
      caption="XAF, across all providers"
    />
  </div>
</InstrumentPanel>
```

`title` and `caption` are optional `React.ReactNode`s; the rest spreads onto the
`<div>` (`title` is omitted from DOM attributes: this slot is a node). Title is
title-large emphasized (22/28, 500), caption body-medium muted. `Card` with
`glow` is the same register at card scale.

More: `references/data-display-instrument-panel-2.md`.
