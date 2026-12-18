# `StaleWriteBanner` and `InlineEmptyState` (2)

- `message`: `React.ReactNode`, one line.
- `action`: optional `{ label: string; onClick: () => void }`, an underlined text
  button beside the message.
- `variant`: `"inline"` (default) sits in a table body or where the list would
  be; `"standalone"` centres one line plus one action, for a screen with nothing
  else to do. Still no illustration, no card.

The message stays upright sans, not italic: the component reports its own state,
like an empty cell. Italic marks someone addressing the operator, and means that
only because things like this are excluded.

Part 2 of `references/patterns-stale-and-empty.md`.
