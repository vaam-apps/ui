# How development works

The component gallery, the commands and the checks of this repository. Moved from the README. For agents: [development.agent.md](development.agent.md).

## The component gallery

Every component is published as a Storybook at
**<https://vaam-apps.github.io/ui/>**, redeployed from `main` on every
push. The a11y panel runs axe on each story.

## Development

```sh
pnpm install
pnpm storybook        # the component gallery, at :6006
pnpm test             # unit tests + the invariant guards
pnpm typecheck
pnpm lint             # biome, format and lint together
pnpm build            # what npm receives: dist/ + declarations
```

**Storybook is the visual-QA surface**, and stories live beside the
components they demonstrate. That colocation is deliberate: this package
previously had its gallery in a consuming application, where it drifted —
it claimed to render every export and had silently missed thirteen of
them, including the three that turned out to be carrying live rendering
bugs. A story in the same directory as its component at least shows up in
the same diff.

The `@storybook/addon-a11y` panel runs axe on every story. It is not
decoration: it is what caught `--subtle-foreground` failing WCAG AA on
every surface in the system, across 38 usages, by flagging fourteen
calendar weekday headers at once.

It is no longer the only thing running axe, because a panel reports and
a panel has to be opened. `src/lib/a11y.test.tsx` runs axe over every
component mounted for real, on every `pnpm test`.

A few guards are worth knowing about before you trip one:

- **`src/lib/theme-tokens.test.ts`** scans the components for
  `bg-`/`text-`/`border-` tokens this stylesheet owns and fails if one is
  not declared. Tailwind generates nothing for an unknown token and says
  nothing about it, which has produced invisible transparent surfaces
  here twice.
- **`src/components/primitives/calendar.render.test.tsx`** renders the
  calendar and asserts the classes land on the elements react-day-picker
  actually emits. Its sibling `calendar.test.ts` only checks that the
  `classNames` keys are real — necessary, and not sufficient: a valid key
  carrying a class string written against a DOM shape that does not exist
  is exactly how the selection styling silently matched nothing.
- **`src/lib/cn.test.ts`** pins the merge behaviour, including the case
  where `tailwind-merge` deletes a custom font size because it mistakes
  it for a colour.
- **`src/components/primitives/form-field.render.test.tsx`** pins what
  each control *actually* emits when `FormField` wires it to its hint and
  error. `tsc` cannot check it (`cloneElement` on an `isValidElement<P>`
  cast type-checks whatever you claim) and axe cannot see it (an
  unassociated `<p>` is valid HTML), so the first version of that feature
  shipped with a doc comment asserting it worked for controls where it
  did not. One row of that test pins a *limitation* rather than a
  feature: Headless UI's `ListboxButton` owns `aria-describedby`, so a
  `FormField` hint cannot reach a `Select`. If an upgrade changes that,
  the test fails and says so.
- **`src/lib/a11y.test.tsx`** mounts each component with `createRoot`
  inside `act` and runs axe on it. It must be a *client* render: Headless
  UI wires `aria-labelledby` in an effect, so the obvious
  `renderToStaticMarkup` version reported violations across most of the
  library that a browser showed were not real. Two self-check cases
  assert axe is still live, and `color-contrast` is disabled explicitly
  rather than silently returning nothing — jsdom has no CSS, and that
  half is `contrast.test.ts`'s job.

  What it cannot see is worth knowing before trusting it: no contrast, no
  "is the focus ring visible", no "is this clipped by an ancestor's
  overflow", no hit-target size. Three of the bugs found this cycle were
  in that set. It is a floor, not a substitute for looking.
- **`src/lib/contrast.test.ts`** parses this stylesheet and measures every
  foreground against every surface, including translucent state fills
  composited over the surface beneath them — the case that caught two
  loud pills at 4.27:1 and 4.36:1 that no story renders. It asserts the
  theme *roster* and the three text tiers by name, because an earlier
  version stayed green with an entire theme deleted and silently skipped
  any foreground that was not a hex literal. It resolves `var()` chains
  the way the cascade does, because the palette is a mapping now:
  `--color-base-100` is `var(--md-sys-color-surface)`.
- **`src/lib/hct-neutrals.test.ts`** is the colour gate. It re-runs
  `scripts/generate-md3-colors.ts` and fails if `theme.css`'s generated
  regions differ by a byte (run `pnpm generate:colors`, never edit them by
  hand), rebuilds the M3 Expressive scheme independently and checks every
  `--md-sys-color-*` role, checks each library token resolves to the role
  it is mapped onto, and holds the status hues to ΔE2000 floors: 13
  between any two of them and between `primary` and any of them, 30
  between any of them and a surface or edge.
- **`src/components/primitives/side-nav.portal.test.tsx`** pins that the
  floating rail portals to `document.body` even inside a transformed
  ancestor, and that exactly one `nav[aria-label="Primary"]` exists in
  the document. The a11y gate above cannot make the second check: it
  audits the component's own host node, and the portal escapes it.
- **`src/lib/story-coverage.test.ts`** fails when an exported component
  is mentioned by no story. Colocation makes the drift visible in a
  diff; this makes it a build failure, because "added a component,
  forgot the story" is one file and passes every other check. Exemptions
  live in that file as a short list with reasons, and a stale exemption
  fails too.

## Related

- [Architecture](architecture/README.md) · [README](../README.md)
