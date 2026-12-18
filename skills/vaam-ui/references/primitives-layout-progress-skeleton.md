# `Progress`, `Spinner`, `Skeleton`

Continues `references/primitives-layout.md`. Three honesty claims about a wait.

## `Progress` and `Spinner`

`Progress` is a determinate bar for a **bounded, countable** quantity: attempts against
a retry budget, rows processed, quota consumed.

- `value`: `number`, clamped into `[0, max]`.
- `max`: `number`, default `100`.
- `label`: `string`, required. The accessible name, e.g. `"Retry budget used"`.
- `tone`: `StatusHue`, default `"neutral"`. Leave it unless the colour carries meaning.
- `showValue`: `boolean`. Renders `3 / 5` beside the bar.

A bar creeping toward a value it can't reach is a lie, so `Spinner` covers the
unbounded case (a button mid-submit, a poll with no placeholder). `size` is `"xs" | "sm" |
"md" | "lg"` (default `"sm"`); `label` is optional. Omitted, it renders `aria-hidden`,
right when a visible sibling already says what loads: two announcements are worse.

```tsx
<Progress value={attempt} max={5} label="Delivery attempts used" showValue tone="warning" />
<Spinner size="xs" />
```

Where the shape of what's arriving is known, use `Skeleton` instead.

## `Skeleton` and `SkeletonText`

A placeholder for content whose shape is known and value isn't. Match the real
element's height exactly so nothing shifts when it lands.

More: `references/primitives-layout-progress-skeleton-2.md`, `references/primitives-layout-progress-skeleton-3.md`.
