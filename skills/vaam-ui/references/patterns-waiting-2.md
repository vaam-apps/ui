# `RouteSkeleton` and `LiveRow` (2)

```tsx
<TableBody>
  {payouts.map((payout) => (
    <LiveRow
      key={payout.id}
      washTrigger={payout.version}
      washHue={PAYOUT_STATUS[payout.state].hue}
    >
      <TableCell><IdDisplay value={payout.id} /></TableCell>
      <TableCell><PayoutPill state={payout.state} /></TableCell>
      <TableCell align="end"><Money amount={payout.amount} currency={payout.currency} /></TableCell>
    </LiveRow>
  ))}
</TableBody>
```

- `washTrigger`: `string | number`, any value that changes to trigger a wash.
  Pass the row's `@version`, an exact key immune to clock skew; a timestamp
  against the wall clock is not.
- `washHue`: `StatusHue`, the destination state's hue. Default `neutral`.
- Everything `TableRow` takes, including `selected`.

Contract: an in-place status change never moves a row. A tint appears and
decays; nothing resizes. Equal `washTrigger` values do nothing.

Under reduced motion (read live through `useReducedMotion()`) the wash becomes a
**static 1200ms hold**. The signal survives and only the animation stops.

Part 2 of `references/patterns-waiting.md`.
