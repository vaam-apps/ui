# Map an in-flight state

Every state machine has a state that is running and unresolved:

```tsx
processing: {
  family: "in-flight", silhouette: "circle", mark: "pie-2",
  hue: "progress", filled: false, attention: "quiet",
  label: "Processing", tooltip: "The rail has the charge.",
},
```

- **`progress`, not `uncertain`.** In flight is normal. `uncertain`
  would flag every healthy row to an operator scanning for problems.
- **`progress`, not `neutral`.** An in-flight row must stay
  distinguishable from a settled one in a scan of 100,000 rows.
- **`progress`, not `parked`, while the rail is working.** When the next
  move belongs to a person (the payer approving, a reviewer), switch to
  `parked` and `ring`. Time advances `progress`; only someone else
  advances `parked`.
- **`attention: "quiet"`.** Hue makes the row identifiable; attention
  makes it demand a human. Use `loud` on a detail screen for one
  record, not down a column.
- **`filled: false` with a `pie-*` mark.** Fill answers "is it over?"
  in grayscale, so hue is not load-bearing.
