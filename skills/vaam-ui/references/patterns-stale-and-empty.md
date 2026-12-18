# `StaleWriteBanner` and `InlineEmptyState`

## `StaleWriteBanner`

The banner for a `412 Precondition Failed` save: someone else changed the row
since it loaded.

```tsx
{isStaleWrite(error) && <StaleWriteBanner onReload={() => refetch()} />}

<StaleWriteBanner
  message="This payout was released by another operator while you were editing it."
  onReload={reload}
/>
```

`onReload: () => void` is required. `message` defaults to *"Someone else changed
this row since it loaded. Reload to see their edit."*

It renders through `InlineBanner` at `warning`, **not `danger`**: nothing was lost
or broken. The write was refused so the other operator's edit survives, which is
the mechanism working, and reloading resolves it. Its Reload button is
`type="button"`, because both original call sites sat inside a `<form>` where the
default `submit` would have submitted the stale edit.

## `InlineEmptyState`

"There is nothing here" as a status line, not a centred placard.

```tsx
<TableRow>
  <TableCell colSpan={6}>
    <InlineEmptyState message="No payouts match these filters." />
  </TableCell>
</TableRow>

<InlineEmptyState
  message="No routes configured."
  action={{ label: "Seed a catch-all", onClick: seedCatchAll }}
/>
```

More: `references/patterns-stale-and-empty-2.md`.
