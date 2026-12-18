# Running the commands

Per-file `biome check <path>` passes while the repo gate fails:
formatting and `suppressions/unused` only mean something across the
tree. Run the bare `pnpm lint` before claiming green.

`pnpm lint` also runs the org's Markdown gate
(`.markdownlint-cli2.yaml`) over **every** tracked `.md`. Super-linter
checks only changed files, so the `vaam-ui` skill once held 221 MD060
failures nobody saw, and every consumer found them in its own CI.
`markdownlint-cli2 --fix` does not repair MD060 (unaligned table pipes).
`npx --yes prettier@3 --prose-wrap preserve --write <file>` does.

`pnpm e2e` needs `storybook-static/` (`pnpm build-storybook`) and
downloads Chromium on first use (`npx playwright install chromium`).

CI also runs `scripts/check-page-length.mjs` (400 tokens a page) and
`scripts/context-budget.mjs --strict`.
