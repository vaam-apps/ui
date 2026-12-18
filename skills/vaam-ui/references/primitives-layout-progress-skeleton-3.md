# `Progress`, `Spinner`, `Skeleton` (3)

`SkeletonText`'s last line is short on purpose, which is why it is a component, not a
loop: equal-width bars read as a table or list, while prose ends mid-line. Widths are a
fixed cycle, not random, since random differs between server and client (a hydration
mismatch).

Skeletons are `aria-hidden`: a dozen empty boxes read aloud is worse than silence. The
*wait* must still be announced: `RouteSkeleton` carries the `role="status"` for the
screen-level case, and any caller standing a skeleton in for real content should do so one
level up.

```tsx
<Card>
  <CardHeader title="Provider" />
  <CardBody>
    <Skeleton className="h-8 w-48" />
    <SkeletonText lines={4} className="mt-4" />
  </CardBody>
</Card>
```

Part 3 of `references/primitives-layout-progress-skeleton.md`.
