# 1. Introduction and goals

`@vaam-apps/ui` is a dark-first React component library for **operator
consoles**: the screens a person uses to find out why one record out of a
hundred thousand did not do what it was supposed to. It is built on Material 3
Expressive, daisyUI and Headless UI, and published to npm.

## Quality goals

| Goal       | What it means                                                             | Checked by                                                    |
| ---------- | ------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Accessible | Focus, keyboard and ARIA come from Headless UI; axe runs on each story    | `src/lib/a11y.test.tsx`, the Storybook a11y panel, `e2e/`     |
| Readable   | Text meets its contrast target on its ground, in both themes              | `src/lib/contrast.test.ts`, `e2e/contrast.spec.ts`            |
| True skill | The agent skill names only real exports, and mentions every public export | `src/lib/skill.test.ts`                                       |
| Rendered   | Layout, geometry and motion hold in a real browser                        | The Playwright specs in `e2e/`                                |
| Short      | No Markdown page over 2,400 words; the agent guide within 400             | `scripts/check-page-length.mjs`, `scripts/context-budget.mjs` |

## Stakeholders

- **Application developers** who build operator consoles with it.
- **Agents** that integrate it into another repository, through the
  `vaam-ui` skill.
- **Contributors** ([development.md](../development.md)).
