# The status system

One glyph vocabulary for every state machine in an application. A status
system maps each state to a glyph, a hue, an attention level and copy.
The library owns the rendering; **the table is yours**, because what a
state means is domain knowledge.

![Who holds an unfinished record sets its hue and mark.](status-system/who-has-it.svg)

- [Define one](status-system/define.md): `defineStatusSystem` and `createStatusPill`.
- [Choose a hue](status-system/hues.md): eight hues, three easy mistakes.
- [Choose a mark](status-system/marks.md): nine marks, one question.
- [Map an in-flight state](status-system/in-flight.md): `progress`, `quiet`, `pie-*`.
- [What is deliberate](status-system/deliberate.md): redundancy, gates, no `info`.

Long form: the Storybook page "Status system". Back to the
[README](../README.md).
