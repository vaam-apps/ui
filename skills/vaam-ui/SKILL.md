---
name: vaam-ui
description: Build operator-console screens with @vaam-apps/ui, the dark-first Material 3 Expressive React library. Use to install it, wire Tailwind v4 + daisyUI, read M3 tokens, declare a status system, pick a component, or debug an unstyled or wrongly coloured screen.
---

# @vaam-apps/ui

Dark-first React components for operator consoles. Peers: `react` ^18.3 || ^19,
`tailwindcss` ^4.1, `daisyui` ^5. Tokens are M3 custom properties (`--md-sys-color-*`).

**Colour means state; the status system owns it.** Declare a state once as data and
let `StatusPill`, `StateChip` and `StateMark` render it.

Two silent setup failures (`references/setup-stylesheet.md`): daisyUI `themes: false` and
`@source` on the package's `dist`. Without `@source`, nothing is styled.

## Router

- `references/setup.md`: install, stylesheet, fonts, theme
- `references/components.md`: choosing; the three surface registers
- `references/status-system.md`: `defineStatusSystem`, `StatusPill`
- `references/primitives-input.md`: fields, selects, dates
- `references/primitives-overlay.md`: dialogs, drawers, menus, toasts
- `references/primitives-layout.md`: cards, tables, `SideNav`, theming
- `references/data-display.md`: ids, money, time, `StatTile`
- `references/patterns.md`: banners, empty states, timelines
- `references/utilities.md`: `cn()`, `useReducedMotion`
- `references/pitfalls.md`: every entry is a bug that shipped

## Rules

- Merge classes with `cn()`; use tokens, never raw colours.
- `SideNav` rails are `fixed`: the content padding is yours.
