# 5. Building block view

The library has four groups of components, a small set of helpers and one
stylesheet. Moved from the agent guide:

```text
src/components/primitives/  buttons, inputs, overlays, nav, table, calendar
src/components/status/      the status system — see below, it is the spine
src/components/data/        display of values: ids, phones, money, timestamps
src/components/patterns/    compositions: banners, empty states, live rows
src/lib/                    cn(), money, formatting, hooks, AND the gates
src/styles/theme.css        every token, both themes, all the custom classes
src/docs/                   long-form Storybook docs (.mdx)
e2e/                        Playwright specs — the real-browser gate
scripts/                    build and release helpers (not published)
```

`src/index.ts` is the public surface and is **curated, not generated**.
`src/lib` is exported selectively — several modules there exist so that
something is testable without widening the API.

| Block         | Path                         | What it does                                                            |
| ------------- | ---------------------------- | ----------------------------------------------------------------------- |
| Primitives    | `src/components/primitives/` | Buttons, inputs, overlays, navigation, tables, the calendar             |
| Status system | `src/components/status/`     | `defineStatusSystem` and the components it parameterises                |
| Data display  | `src/components/data/`       | Ids, phones, money, timestamps, masked values                           |
| Patterns      | `src/components/patterns/`   | Banners, empty states, live rows, timelines                             |
| Tokens        | `src/styles/theme.css`       | Every token of both themes; `pnpm generate:colors` rewrites its colours |
| The skill     | `skills/vaam-ui/`            | What an agent in another repository reads instead of this source        |

How each part works: [setup](../setup.md), [the status system](../status-system.md),
[money, dates and `cn()`](../formatting.md), [design constraints](../design-constraints.md).
