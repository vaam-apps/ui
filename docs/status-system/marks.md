# Choose a mark

`filled` is a separate channel: terminal marks sit on a filled
silhouette, in-flight and unresolved marks are stroked on an empty one.

| Mark               | Reach for it when                                    |
| ------------------ | ---------------------------------------------------- |
| `pie-1/2/3`        | This system is working and can say how far along     |
| `ring`             | The work left this system; the next event is outside |
| `clock`            | Only time passing changes anything                   |
| `pause`            | Stopped, nobody driving; will not resume alone       |
| `check`            | Over, it worked                                      |
| `cross`            | Over, it failed and stayed failed                    |
| `slash`            | Over on purpose: cancelled, rejected, skipped        |
| `bar`              | Over with no verdict: refunded, voided, superseded   |
| `question`         | Outcome never learned. Pair with `uncertain`         |

The four overlapping marks (`pie-*`, `ring`, `clock`, `pause`) split on
the same question as hue, and the axes agree: see the figure on the
[overview](../status-system.md). `ring` with `parked` is the pairing
most real state machines need and the easiest to miss, because
"submitted" sounds like progress this system is making.
