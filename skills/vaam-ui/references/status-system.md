# The status system

The integration point your application declares. Everything else is components.

## Declare it once, as data

```ts
import { defineStatusSystem, createStatusPill } from "@vaam-apps/ui";

export const PAYMENT_STATUS = defineStatusSystem({
  pending: {
    family: "in-flight",
    silhouette: "circle",
    mark: "pie-1",
    hue: "progress",
    filled: false,
    attention: "quiet",
    label: "Pending",
    tooltip: "Sent to the provider. Waiting for them to confirm.",
  },
  failed: {
    family: "terminal",
    silhouette: "circle",
    mark: "cross",
    hue: "danger",
    filled: true,
    attention: "loud",
    label: "Failed",
    tooltip: "The provider rejected it. Nothing was moved.",
  },
});

export const PaymentPill = createStatusPill(PAYMENT_STATUS);
```

`defineStatusSystem` is identity at runtime, only for inference:
`createStatusPill(PAYMENT_STATUS)` accepts exactly those keys. **The table
belongs to the application**: what a state *means* is domain knowledge.

More: `references/status-system-fields.md` (fields, hues, attention),
`references/status-system-rendering.md` (pill, chip, mark, helpers).

## Three redundant channels, on purpose

Shape, fill and colour all carry the state, so a reader who can't see the hue
(colour-vision deficiency, a greyscale ticket screenshot) still gets the answer.
Don't simplify to all circles and let colour work alone.
