# Releasing, for agents

For people: [releasing.md](releasing.md).

A conventional-commit PR title is the only input. `release-please.yml`
keeps a standing release PR from `main`; merging it bumps
`package.json`, writes `CHANGELOG.md` and tags. `release.yml` publishes
the tag to npm by OIDC. Mechanics and past silent failures:
`vaam-apps/.github`, `docs/releasing.md`. Reference setup: `vaam-apps/vsms`.

Costs of the move from changesets:

- `CHANGELOG.md` is now the commit **subject** only. release-please
  hardcodes an empty body, so reasoning in a commit body or PR
  description never reaches it. Write it anyway; it lives in git history
  and the PR.
- A bare `fix: …` now ships. Changesets refused a release with no
  hand-written entry.
- When a change needs explaining to consumers (a changed default), say so
  in `CHANGELOG.md` by hand and check `skills/vaam-ui/` too.
