# Define a status system

```tsx
import { createStatusPill, defineStatusSystem } from "@vaam-apps/ui";

export const ORDER_STATUS = defineStatusSystem({
  charging: {
    family: "in-flight", silhouette: "circle", mark: "pie-2",
    hue: "progress", filled: false, attention: "quiet",
    label: "Charging", tooltip: "The rail is taking the payment.",
  },
  paid: {
    family: "terminal", silhouette: "circle", mark: "check",
    hue: "success", filled: true, attention: "quiet",
    label: "Paid", tooltip: "Settled and captured.",
  },
  disputed: {
    family: "unresolved", silhouette: "diamond", mark: "question",
    hue: "uncertain", filled: false, attention: "loud",
    label: "Disputed", tooltip: "The payer opened a chargeback.",
  },
});

export const OrderStatusPill = createStatusPill(ORDER_STATUS);
// <OrderStatusPill state="disputed" showLiteral />
```

`state` accepts exactly that machine's literals: a status from another
machine is a compile error. Call `createStatusPill` again for a second
machine. Rendering is shared, vocabularies stay apart.

`family` is metadata. Only `isTerminalStatus` reads it, to stop polling.
