# Screen patterns

Composed blocks, domain-free but opinionated about layout. Each was hand-rolled
in two or more routes before extraction.

- `references/patterns-stale-and-empty.md`: `StaleWriteBanner`, `InlineEmptyState`
- `references/patterns-waiting.md`: `RouteSkeleton`, `LiveRow`
- `references/patterns-payload-inspector.md`: `PayloadInspector`
- `references/patterns-state-timeline.md`: `StateTimeline`

## `InlineBanner`

A standing notice or error *around* content that is showing.

```tsx
<InlineBanner>Scoped to the last 30 days. Older payouts are in the archive.</InlineBanner>

<InlineBanner variant="danger">
  The provider rejected this payout: <Code>INSUFFICIENT_FLOAT</Code>. Nothing was moved.
</InlineBanner>
```

`variant`:

- `neutral` (default): a standing notice, a scope, a caveat
- `danger`: an error
- `warning`: recoverable, needs attention (a stale write)
- `success`: a positive confirmation (a verified audit chain)
- `uncertain`: degraded or unknown (a stalled feed, a volume spike)
- `plain`: a caption-only note with no border or fill

`success` draws the same neutral chrome as `neutral` (`border-edge`,
`bg-surface-2`) with only green text. That looks like a bug and isn't:
`--state-success-bg` and `-border` are `transparent` (success is a quiet hue),
and painting them left a bare green line among five bordered siblings. Don't
reach for the tokens.

Not `InlineEmptyState`, which says "nothing to show" inside a list.
