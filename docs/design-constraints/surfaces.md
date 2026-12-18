# Surfaces

Three registers. Borders are still the default.

- **Diagnostic**, where you *read*: tables and detail panes. A 1px
  border on a surface step. Most of the library.
- **Floating**: popover, dialog, toast. A shadow, because they overlap a
  ground they do not know. Drawers are M3 sheets: no border,
  `surface-container-low`, rounded where they meet the page.
- **Instrument**, where you *scan*: dashboards and metrics. Chrome in the
  seed's `primary-container`: `InstrumentPanel`'s shapes, `Card glow`,
  `Skeleton instrument`.

The third is a deliberate exception: a glow on every card is a glow on
none.

Empty states are inline status lines, not centred placards: see
`InlineEmptyState`.
