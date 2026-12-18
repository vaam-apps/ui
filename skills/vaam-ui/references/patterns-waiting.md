# `RouteSkeleton` and `LiveRow`

## `RouteSkeleton`

The `<Suspense>` fallback for a route: a title bar, an optional filter row, and
table-row-shaped blocks.

```tsx
<Suspense fallback={<RouteSkeleton rows={8} />}>
  <PayoutsTable />
</Suspense>

<RouteSkeleton rows={4} withFilterBar={false} />
```

`rows` defaults to `6`, `withFilterBar` to `true`.

Boundaries passed `fallback={null}`, and a `<Suspense>` reveal is
`requestAnimationFrame`-gated, which a backgrounded tab never runs (proven on a
real build). So `null` was a permanently empty `<main>`. This can't make a hidden
tab paint, but it makes the wait *visible*, not indistinguishable from broken.

It is the one place that **announces** a wait. `Skeleton` is `aria-hidden` (a
dozen empty boxes read aloud is worse than silence), so a `<main>` of skeletons
is silent to a screen reader. This wraps itself in `role="status"` that says
"Loading" once. Add no pulse or live region of your own.

## `LiveRow`

A `TableRow` that washes when the record behind it changes state.

More: `references/patterns-waiting-2.md`.
