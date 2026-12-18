# Gates

Each was written after something passed while the thing it names was
broken. Detail: [accessibility](../development/guards-a11y.md),
[theme](../development/guards-theme.md),
[structure](../development/guards-structure.md).

| Gate                         | Exists because                                      |
| ---------------------------- | --------------------------------------------------- |
| `lib/contrast.test.ts`       | a palette picked by eye ships unreadable statuses   |
| `lib/hct-neutrals.test.ts`   | generated colours and committed CSS drift apart     |
| `lib/a11y.test.tsx`          | a component nobody audits; must be a client render  |
| `lib/story-coverage.test.ts` | an export nobody mounts is a blind spot             |
| `lib/cn.test.ts`             | tailwind-merge deleting classes silently            |
| `lib/theme-tokens.test.ts`   | Tailwind says nothing about an unknown token        |
| `*.render.test.tsx`          | a `classNames` key with classes for a missing shape |
| `side-nav.portal.test.tsx`   | portal target and landmark count                    |
| `table.scroll.test.tsx`      | the scroll branch jsdom cannot reach                |
| `e2e/`                       | contrast in situ, focus, clipping, hit targets      |

**Mutation-check new guards.** Break the thing, confirm the guard fails,
restore. This caught three tests that asserted nothing.
