# Structure guards

- **`calendar.render.test.tsx`** renders the calendar and asserts classes
  land on the elements react-day-picker emits. Its sibling
  `calendar.test.ts` only checks `classNames` keys are real: necessary,
  not sufficient. A valid key with a class string written for a DOM shape
  that does not exist made the selection styling match nothing.
- **`story-coverage.test.ts`** fails when an exported component is in no
  story. Colocation shows the drift in a diff; this makes it a build
  failure, since "added a component, forgot the story" passes every other
  check. Exemptions are a short list with reasons, and a stale
  exemption fails too.
- **`skill.test.ts`** fails when the published skill omits a public
  export or names one that is gone. See
  [the agent skill](../development.agent/skill.md).
