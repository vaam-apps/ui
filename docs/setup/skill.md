# The agent skill

To integrate this package into another repository, install the skill
first:

```sh
npx skills add vaam-apps/ui
```

It copies `skills/vaam-ui/` into the repository's agent directory: an
entry point plus references on setup, the status system, which component
to use, and pitfalls.

Two integration failures are silent: a missing `@source` renders
everything unstyled, and leaving daisyUI's built-in themes on overrides
half the palette. Neither gives an error to search for.

`src/lib/skill.test.ts` fails if the skill names an export that no longer
exists. The skill lives in other repositories, where no test here runs.
