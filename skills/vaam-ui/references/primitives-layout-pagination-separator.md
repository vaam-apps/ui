# `Pagination` and `Separator`

## `Pagination`

Previous/next paging with a position readout that doesn't lie.

- `onPrevious` / `onNext`: `(() => void) | undefined`. Required keys, nullable
  values: `undefined` disables that direction, so a caller must decide the boundary
  rather than get a silently dead button.
- `position`: `PaginationPosition`, `{ kind: "offset", offset, pageSize, total }` or
  `{ kind: "cursor", count }`.
- `children`: `React.ReactNode` between readout and buttons (a page-size select, a
  "Newest first" note).
- `label`: `string | undefined`, default `"Pagination"`.

The two shapes are the point. `offset` renders `1–25 of 340` and is honest only when
the API returns a total. `cursor` renders `25 shown` and no page numbers: a
keyset-paged endpoint (most event-shaped ones, since counting a large table per
request is the expensive part) has no honest page number, and inventing "Page 3 of ?"
is wrong the moment a row is inserted.

Pass `label` whenever a screen has more than one pager (above and below a table).
Two landmarks both named "Pagination" leave a screen-reader user unable to tell them
apart.

```tsx
<Pagination
  position={{ kind: "cursor", count: attempts.length }}
  onPrevious={cursors.previous ? () => goTo(cursors.previous) : undefined}
  onNext={cursors.next ? () => goTo(cursors.next) : undefined}
  label="Delivery attempts, bottom"
/>
```

More: `references/primitives-layout-pagination-separator-2.md`.
