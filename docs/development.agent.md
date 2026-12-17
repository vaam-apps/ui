# Development, for agents

For people: [development.md](development.md).

The working detail an agent needs in this repository: how the checks behave, the conventions, the traps and the gates. Moved from `AGENTS.md`.

## Running the commands

`pnpm lint` is the one people get wrong: per-file `biome check <path>` will
pass while the repo gate fails, because formatting and the
`suppressions/unused` rule are only meaningful across the tree. Always run
the bare script before claiming green.

`pnpm lint` also runs the org's Markdown gate (`.markdownlint-cli2.yaml`,
a copy of the config Super-linter applies) over **every** tracked `.md`
file. Super-linter checks only the files a pull request changes, so the
`vaam-ui` skill piled up 221 MD060 failures that no upstream check saw.
Every consumer that vendors the skill then found them in its own CI.
`markdownlint-cli2 --fix` does not repair MD060 (unaligned table pipes).
`npx --yes prettier@3 --prose-wrap preserve --write <file>` does, and it
is the style the config is written against.

`pnpm e2e` needs `storybook-static/` to exist (`pnpm build-storybook`) and
downloads Chromium on first use (`npx playwright install chromium`).

## The conventions that are actually load-bearing

**Doc comments explain *why*, and cite measurements.** This codebase's
comments are unusually long on purpose. They record the failure a decision
prevents and the numbers behind it. When you change such a code, update
the comment in the same edit; a comment that survives the reasoning it
describes is worse than none. Never invent a number — measure it or leave
it out.

**Colours are generated, not picked.** `scripts/generate-md3-colors.ts`
builds the M3 Expressive scheme (`Variant.EXPRESSIVE`, spec 2025, contrast
0) from one seed and writes every `--md-sys-color-*` role, the status
custom colours and the few derived tokens into `theme.css` between
`<md3:generated>` markers. Never hand-edit those regions: change the
generator, run `pnpm generate:colors`, and `hct-neutrals.test.ts` fails on
any byte of drift. Everything outside the regions is a hand-written
*mapping* onto the roles (`--surface-3: var(--md-sys-color-…)`), so the
tokens components use kept their names. The material package is a
devDependency, patched (`pnpm-workspace.yaml` says why); consumers get
static CSS.

**Colour means something, and the status system owns it.** `StatusHue` is
the vocabulary. Decorative chrome (the instrument register: the panel's
shapes, `Card glow`, `Skeleton instrument`) carries no state, cannot be
tinted per state, and is painted in `primary-container`/`primary` only.
The `--aurora-*` ramp it used to draw from is deprecated, unused, and
goes in the next major. Do not add a coloured
surface that a reader could mistake for a status. Only the seed's
`primary` family is chrome: Expressive rotates `secondary`/`tertiary`
toward the status greens at this seed, so where M3 draws a selection in
`secondary-container` or `tertiary-container`, use `primary-container`.

**Three surface registers**, described in full in
`src/components/data/instrument-panel.tsx`: *diagnostic* (a hairline on a
surface step — most of the library), *floating* (a shadow, because it
overlaps a ground it does not know), *instrument* (the panel's Expressive
shapes, `Card glow`, `Skeleton instrument`, all in `primary-container`;
you scan it rather than read it).

**`surface-3` is two things: the ladder's top step and the hover,
pressed and selected fill.** A panel painted `surface-3` (a `Dialog`, M3's
`SurfaceContainerHigh`) makes every such fill inside it vanish or invert —
a checked radio row matched the panel while the unchecked ones stood out.
Put `surface-raised` on such a panel (`theme.css` has the mechanism): it
steps every surface inside up one, onto `--surface-4`. Do not paint a new
`surface-3` panel without it.

**Four type voices** — display, sans, italic, mono — declared in
`theme.css`. Italic marks human prose written to the operator. The test is
in that file: *could this string be a template that only fills in a value
the system already has?* Then it is an emitted fact and stays upright.

**Compound components: the parts say what, the library decides how.**
`Select` is the model (`select.tsx`'s header has the whole argument): a
wrapper that owns the state, and every visible piece a nested, public
part — including the presentation (`SelectModal`, `SelectDropdown`) and
the chrome (`SelectClose`, `SelectModalHandle`, `SelectEmpty`), each with
a default so a caller rarely writes it. The parts are *semantic and
platform-neutral* in their props: nothing DOM-only in a part's contract
beyond `className` and the web's id-based labelling (`id`,
`aria-labelledby`) — the two things a native implementation would map to
its own style and label props rather than share — because the same parts
are meant to have a React Native
implementation later, where a window-size class read in JS replaces the
web's CSS breakpoints. Behind the parts the library is free to change
engines (a `SelectSearch` swaps Headless UI's `Listbox` for `Combobox`)
without a caller noticing. New components with more than one moving part
follow this shape; existing ones move to it when they are next reworked,
not in a sweep.

**Stories live beside their component** and every export must appear in
one — `src/lib/story-coverage.test.ts` makes it a build failure. The
predecessor gallery lived in another repo, claimed to render everything,
and had silently missed thirteen exports, three of them carrying live
bugs.

## Traps that have each cost real time

**daisyUI emits into nested cascade layers.** An unlayered Tailwind utility
outranks a nested sublayer, so `rounded-field` in a base class string beats
`.btn-circle`, and a `shadow-none` utility would beat `.instrument-glow`. When a
daisyUI component class appears not to apply, this is why. It has happened
twice.

**`tailwind-merge` needs custom groups.** `src/lib/cn.ts` splits
`daisy-btn-size` from `daisy-btn-shape`; before that, `cn("btn-circle",
"btn-sm")` silently deleted `btn-circle`. Custom font sizes are registered
there too (`REGISTERED_FONT_SIZES`), because tailwind-merge otherwise
mistakes them for colours. `src/lib/cn.test.ts` pins both.

**`position: fixed` is not relative to the viewport if any ancestor has
`transform`, `filter`, `backdrop-filter`, `contain` or
`will-change: transform`.** The drawer sets `will-change: transform` on every
drawer unconditionally (`theme.css`), so `SideNav`'s floating rails are portalled to
`document.body`. If you add anything `fixed`, assume a consumer wrapped you
in a drawer.

**jsdom has no layout and no CSS.** `src/lib/a11y.test.tsx` is real and
valuable, and it structurally cannot see contrast in situ, focus-ring
visibility, overflow clipping, or hit-target size. Those live in `e2e/`.
Do not "fix" a jsdom test by asserting geometry it cannot measure.

**A test that asserts a class string is not a test.** It is the specific
thing that passed while `Button size="icon"` rendered a 12px radius on a
32×32 box, and while the nav rail shipped 16×32px tap targets under a
comment claiming 40px. Assert computed values.

**`overflow-x: auto` forces computed `overflow-y` from `visible` to
`auto`.** Several stray scrollbars in this repo trace back to it.

**A tag pushed by a workflow using `GITHUB_TOKEN` triggers no other
workflow.** GitHub suppresses it; `workflow_dispatch` and
`repository_dispatch` are the only exceptions. `release-please.yml`
avoids the problem by minting a real GitHub App token and pushing the tag
with that instead — a genuine push event, so `release.yml`'s own
`push: tags:` trigger fires it without anything having to relay it. See
`release-please.yml`'s own header comment for the full reasoning and for
why the org standardised on an App token rather than a stored PAT.

## The gates, and what each exists for

Each was written after something passed while the thing it named was
broken. That is the point of the list.

| Gate                         | Exists because                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lib/contrast.test.ts`       | a palette picked by eye ships a status vocabulary nobody can read. Parses `theme.css`, resolves `var()` chains the way the cascade does, composites translucent fills. It once stayed green with the whole light theme deleted — it now asserts the theme roster and each text tier by name.                                                                                                                                              |
| `lib/hct-neutrals.test.ts`   | generated colours and the committed CSS can drift apart, and a seed can make `primary` read as a status. Byte-for-byte drift gate against the generator, an independent rebuild of the Expressive scheme, the library→role mapping, and CIEDE2000 floors: 13 between status hues and between `primary` and any of them, 30 between a status hue and any surface or edge. The CIEDE2000 code is checked against Sharma et al.'s test data. |
| `lib/a11y.test.tsx`          | axe over components mounted with `createRoot` + `act`. It **must** be a client render: Headless UI wires `aria-labelledby` in an effect, so `renderToStaticMarkup` reports violations that are not real.                                                                                                                                                                                                                                  |
| `lib/story-coverage.test.ts` | an export nobody ever mounts is a blind spot.                                                                                                                                                                                                                                                                                                                                                                                             |
| `lib/cn.test.ts`             | tailwind-merge deleting classes silently.                                                                                                                                                                                                                                                                                                                                                                                                 |
| `lib/theme-tokens.test.ts`   | Tailwind generates nothing for an unknown token and says nothing about it.                                                                                                                                                                                                                                                                                                                                                                |
| `*.render.test.tsx`          | a valid `classNames` key carrying a class string written against a DOM shape that does not exist.                                                                                                                                                                                                                                                                                                                                         |
| `side-nav.portal.test.tsx`   | the portal target and the landmark count, neither visible to a component-scoped audit.                                                                                                                                                                                                                                                                                                                                                    |
| `table.scroll.test.tsx`      | the scrollable branch jsdom can never reach, with `ResizeObserver` and `scrollWidth` stubbed.                                                                                                                                                                                                                                                                                                                                             |
| `e2e/`                       | contrast in situ, focus rings, clipping, hit targets.                                                                                                                                                                                                                                                                                                                                                                                     |

**Mutation-check new guards.** Break the thing, confirm the guard fails,
restore. A guard nobody has seen fail is a guard nobody should trust. This
has caught at least three tests here that asserted nothing.

## The skill, and keeping it current

`skills/vaam-ui/` is installed into **other repositories** — vpay, vsms —
by `npx skills add vaam-apps/ui`. Over there it is the whole
documentation: the agent reading it cannot see this source tree, and none
of the tests below run.

**Whenever you add, rename, or meaningfully change a public export,
update the skill in the same change.** Not afterwards, and not "when
someone notices" — a rename here becomes an instruction to import
something that does not exist, in a repo where nothing will contradict it.
The same applies to a changed default or a new required setup step: if a
consumer would do something different because of your change, the skill
has to say so.

You are not relied on to remember this. `src/lib/skill.test.ts` fails
when a public export is not mentioned anywhere in the skill, and fails
when the skill names something that is no longer exported — it caught
four wrong names the day it was written. Exemptions live in that file as
a short list with reasons, and a stale exemption fails too.

What the gate cannot check is whether the *prose* is still true. If you
change what a component means rather than what it is called, read the
skill's entry for it before you finish.
