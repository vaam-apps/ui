# AGENTS.md

`@vaam-apps/ui`: a dark-first Material 3 Expressive React library for
operator consoles. `CLAUDE.md` is a symlink to this file.

## Commands

```sh
pnpm install
pnpm lint            # biome + markdownlint, whole tree
pnpm typecheck       # src, .storybook and e2e
pnpm test
pnpm build
pnpm generate:colors # rewrite theme.css's generated colour regions
pnpm storybook       # :6006; pnpm build-storybook, then pnpm e2e
```

Run the bare `pnpm lint` before claiming green: per-file checks differ
([why](docs/development.agent/commands.md)).

## Where the detail is

- [Development, for agents](docs/development.agent.md): conventions,
  traps, gates, the skill.
- [Releasing, for agents](docs/releasing.agent.md).
- [Architecture](docs/architecture/README.md).

## Rules

- Don't run `pnpm format` across the tree in an unrelated change.
- Don't add a dependency without saying what it buys. `@storybook/addon-vitest`
  is not installable here: it peers on vitest ^3/^4, this repo has ^5.
- A changed default is breaking even when types are not. Say so in
  `CHANGELOG.md`, and **check whether `skills/vaam-ui/` needs the same
  sentence**: consumers read that.
- When a reviewer or gate contradicts you, reproduce it before arguing.
  Wrong conclusions here came from reasoning about CSS, not from a render.
