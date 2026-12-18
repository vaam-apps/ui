# Releasing

Pre-1.0: minor versions may break. Pin exactly if that matters. See
`CHANGELOG.md`.

![Release flow: merge a conventional PR, merge the release PR, tag, publish.](releasing/flow.svg)

- **Version and changelog** are
  [release-please](https://github.com/googleapis/release-please),
  org-wide. Merging the standing release PR bumps `package.json`, writes
  `CHANGELOG.md` from commit subjects and tags it.
  `pr-title.yml` rejects non-conventional PR titles and re-parses the
  squash message with release-please's parser, since a body line it
  misreads is dropped silently (grammar: `ci/commit-message-parse/parse.mjs`).
- **Publishing is a tag** `vX.Y.Z` that matches `package.json`.
  `release.yml` publishes to npm by Trusted Publishing (OIDC), with no
  stored token, and refuses a mismatched tag or a non-tag ref.
  `release-please.yml` pushes the tag with a GitHub App token, because a
  `GITHUB_TOKEN` push triggers no workflow.
- **First publish only** is manual, since npm attaches a trusted
  publisher to an existing package:

```sh
npm login && pnpm install && pnpm publish --access public
```

Then add the trusted publisher on npmjs.com (repository `vaam-apps/ui`,
workflow `release.yml`). For agents: [releasing.agent.md](releasing.agent.md).
