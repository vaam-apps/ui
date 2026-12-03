# AGENTS.md

Working notes for `@vaam-apps/ui` — a dark-first, Material 3 Expressive
React component library for operator consoles. `CLAUDE.md` is a symlink to this file; there is one
document, not two that drift.

This is not a summary of the README. It is the set of things that are
**not** derivable from reading the source in the order you would naturally
read it — the traps, the conventions, and the reasons behind decisions
that look arbitrary until they bite.

## Commands

Run the project's own scripts. There is no hidden wrapper.

```sh
pnpm install
pnpm lint          # biome check . + markdownlint-cli2 — the whole tree
pnpm typecheck     # tsc --noEmit    — covers src, .storybook AND e2e
pnpm test          # vitest run
pnpm build         # tsc -p tsconfig.build.json + copy styles + fix specifiers
pnpm generate:colors   # rewrite theme.css's generated M3 colour regions
pnpm storybook     # dev server on :6006
pnpm build-storybook
pnpm e2e           # playwright, against the built storybook-static/
```

Before you claim green, run the bare `pnpm lint`: how it differs from a
per-file check is in [docs/development.agent.md](docs/development.agent.md).

## Where the detail is

- [docs/development.agent.md](docs/development.agent.md): the load-bearing
  conventions, the traps, the gates, and keeping the skill current.
- [docs/releasing.agent.md](docs/releasing.agent.md): releasing.
- [docs/architecture/](docs/architecture/README.md): the layout and the arc42.

## Working here

- Don't run `pnpm format` across the tree as part of an unrelated change;
  it buries the diff.
- Don't add a dependency without saying what it buys. The list is short on
  purpose (note `@storybook/addon-vitest` is *not* installable here — it
  peers on vitest ^3/^4 against this repo's ^5).
- Behaviour changes to defaults are breaking for consumers even when the
  types are unchanged. Say so in `CHANGELOG.md` explicitly; several
  entries exist purely to do that — **and check whether
  `skills/vaam-ui/` needs the same sentence**, since that is what the
  consuming repositories actually read.
- When a reviewer or a gate contradicts you, reproduce it before arguing.
  More wrong conclusions here have come from reasoning about CSS than from
  looking at a render.
