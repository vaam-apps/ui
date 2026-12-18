# The skill, and keeping it current

`skills/vaam-ui/` is installed into other repositories (vpay, vsms) by
`npx skills add vaam-apps/ui`. There it is the whole documentation: the
agent cannot see this source tree and none of these tests run.

**When you add, rename or change a public export, update the skill in
the same change.** A rename here becomes an instruction to import
something that does not exist, where nothing contradicts it. The same
holds for a changed default or a new setup step.

`src/lib/skill.test.ts` fails when a public export is not mentioned in
the skill, and when the skill names something no longer exported. It
caught four wrong names on day one. Exemptions are a short list with
reasons; a stale one fails too.

It cannot check whether the prose is still true. If you change what a
component means, read its skill entry before you finish.
