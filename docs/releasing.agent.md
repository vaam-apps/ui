# Releasing, for agents

For people: [releasing.md](releasing.md).

The working detail of a release. Moved from `AGENTS.md`.

## Releasing

Versions are [release-please](https://github.com/googleapis/release-please),
org-wide (`vaam-apps/vsms` is the reference implementation; the mechanics
and the ways it has already failed silently elsewhere in the org are in
`vaam-apps/.github`'s `docs/releasing.md`). A conventional-commit PR title
is the only input: `release-please.yml` maintains a standing release PR
from every one on `main`, and merging it bumps `package.json`, writes a
generated `CHANGELOG.md` entry, and creates the tag. Publishing is
unchanged — npm Trusted Publishing (OIDC) from that tag, in
`release.yml`, still with no npm token in this repository.

**This replaced changesets, and the changeover cost something worth
naming rather than burying.** `CHANGELOG.md` used to be hand-written
prose — `changelog: false`, on the reasoning that a generator would
overwrite the kind of entry that records *why* a decision was made, not
just that a commit landed — and a release refused outright when nobody
had written one. release-please generates the changelog from commit
*subjects* instead, and only the subject: read straight from
`release-please`'s own `DefaultChangelogNotes.buildNotes` (every commit
maps to `{ body: '', subject: commit.bareMessage, ... }`, a hardcoded
empty body), a commit's body text never reaches `CHANGELOG.md` at all —
so a change worth a long doc comment or a rich PR description is still
worth writing one, but it will not surface there any more, only in git
history and the PR itself. That refusal-when-undescribed guarantee is
also gone outright: a release with a bare `fix: …` subject and nothing
else now ships silently, where the old mechanism would have failed the
release for it. Weighed against `AGENTS.md`'s own repeated insistence
elsewhere on measured, explained decisions, and accepted anyway — see
the pull request that made this change for the full reasoning.
