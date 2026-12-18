# Which reference

- Typing into something: `references/primitives-input.md`
- Opens over the page: `references/primitives-overlay.md`
- The page: tables, cards, tabs, nav, theming: `references/primitives-layout.md`
- A record's values (ids, money, phones, times, secrets):
  `references/data-display.md`
- Banner, empty state, live row, timeline: `references/patterns.md`
- A state machine: `references/status-system.md`
- Any `className`: `references/utilities.md`

## Two rules everywhere

**Merge classes with `cn()`**, not a template string or `clsx`. It resolves
conflicts in call order and knows this package's font sizes.

**Use tokens, not raw colours**: `bg-surface-*`, `border-edge*`,
`text-foreground`, `text-muted-foreground`, `text-subtle-foreground`. An unknown
token generates nothing and says nothing: a typo is a transparent surface.

Part 2 of `references/components.md`.
