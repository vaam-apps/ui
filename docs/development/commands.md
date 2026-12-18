# Commands and Storybook

```sh
pnpm install
pnpm storybook   # the gallery, at :6006
pnpm test        # unit tests and the guards
pnpm typecheck
pnpm lint        # biome, then markdownlint
pnpm build       # dist/ and declarations: what npm receives
```

The gallery is published at <https://vaam-apps.github.io/ui/>, redeployed
from `main` on every push.

**Storybook is the visual-QA surface** and stories live beside their
components. The old gallery sat in a consuming app, drifted, and missed
thirteen exports, three of them carrying live bugs. A story in the same
directory at least shows up in the same diff.

Its a11y panel runs axe on each story. It caught `--subtle-foreground`
failing WCAG AA across 38 usages, by flagging fourteen calendar weekday
headers at once. A panel must be opened, so `src/lib/a11y.test.tsx`
also runs axe on every `pnpm test`.
