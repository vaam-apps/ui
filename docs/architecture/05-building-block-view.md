# 5. Building block view

Four component groups, helpers and one stylesheet:

```text
src/components/primitives/  buttons, inputs, overlays, nav, table, calendar
src/components/status/      the status system: the spine
src/components/data/        ids, phones, money, timestamps, masked values
src/components/patterns/    banners, empty states, live rows, timelines
src/lib/                    cn(), money, formatting, hooks, and the gates
src/styles/theme.css        every token of both themes, custom classes
src/docs/                   long-form Storybook docs (.mdx)
skills/vaam-ui/             what an agent in another repo reads
e2e/                        Playwright specs: the real-browser gate
scripts/                    build and release helpers, not published
```

`src/index.ts` is the public surface, **curated, not generated**.
`src/lib` is exported selectively: some modules exist only to be
testable. `pnpm generate:colors` rewrites the colours in `theme.css`.

How each part works: [setup](../setup.md),
[status system](../status-system.md), [formatting](../formatting.md),
[design constraints](../design-constraints.md).
