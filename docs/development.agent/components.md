# Components and stories

**Compound components: the parts say what, the library decides how.**
`Select` is the model (its header has the argument). A wrapper owns the
state, and every visible piece is a nested public part, presentation
(`SelectModal`, `SelectDropdown`) and chrome (`SelectClose`,
`SelectEmpty`) included, each with a default.

Parts are semantic and platform-neutral: nothing DOM-only beyond
`className` and id-based labelling (`id`, `aria-labelledby`), because
the same parts are meant to get a React Native implementation. Behind
them the library may change engines (`SelectSearch` swaps Headless UI's
`Listbox` for `Combobox`) unseen.

A new component with more than one moving part follows this shape.
Existing ones move when next reworked, not in a sweep.

**Doc comments explain why and cite measurements.** They record the
failure a decision prevents. Update the comment in the same edit as the
code. Never invent a number: measure it or leave it out.

**Stories live beside their component**, and every export must appear in
one: `src/lib/story-coverage.test.ts` fails the build otherwise.
