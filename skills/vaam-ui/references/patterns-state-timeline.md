# `StateTimeline`

A record's transition history: a node per state entered, the gap between them,
optional per-transition metadata and an optional payload inspector per node.

```tsx
<StateTimeline
  system={PAYOUT_STATUS}
  currentState="unknown"
  isTerminal={false}
  timezone="Africa/Douala"
  annotations={{
    unknown:
      "Sent, but no receipt ever arrived. It will not be resubmitted: a deliberate trade against paying twice.",
  }}
  transitions={[
    { toState: "accepted", at: "2026-09-11T09:00:00Z", actor: "api" },
    {
      toState: "submitted",
      at: "2026-09-11T09:00:01Z",
      providerKey: "orange_cm",
      attempt: 1,
      maxAttempts: 3,
    },
    { toState: "unknown", at: "2026-09-11T09:00:31Z", providerKey: "orange_cm" },
  ]}
/>
```

- `transitions`: `StateTransition<S>[]` of `{ toState, at, actor?, providerKey?,
  workerNode?, attempt?, maxAttempts?, payload? }`. `at` is ISO 8601, `payload`
  is `PayloadExchange[]`. Empty renders a skeleton.
- `system`: the `StatusSystem<S>` your `createStatusPill` uses, so timeline and
  pill never disagree.
- `currentState`: a state key, for the in-flight cap.
- `isTerminal`: `boolean`, **passed in, not derived** from `family`. Terminality
  is the server's fact.
- `timezone`: any IANA zone, default `"UTC"`.
- `annotations`: `Partial<Record<S, string>>`, notes under the node that entered
  that state.

More: `references/patterns-state-timeline-2.md`.
