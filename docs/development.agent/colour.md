# Colour and surfaces

**Colours are generated.** `scripts/generate-md3-colors.ts` builds the
Expressive scheme from one seed and writes every
`--md-sys-color-*` role, the status colours and a few derived tokens into
`theme.css` between `<md3:generated>` markers. Never hand-edit them:
change the generator, run `pnpm generate:colors`. Outside the markers,
hand-written mappings (`--surface-3: var(--md-sys-color-…)`) keep token
names stable. The material package is a patched devDependency
(`pnpm-workspace.yaml` says why); consumers get static CSS.

**The status system owns colour.** Decorative chrome carries no state
and uses `primary-container` and `primary` only. Add no coloured surface
a reader could mistake for a status. Expressive rotates `secondary` and
`tertiary` toward the status greens at this seed, so where M3 uses them
for a selection, use `primary-container`.

**Three registers:** see [surfaces](../design-constraints/surfaces.md).

**`surface-3` is two things:** the ladder's top step and the hover,
pressed and selected fill. On a `surface-3` panel such as `Dialog`,
those fills vanish or invert. Put `surface-raised` on the panel: it
steps every surface inside up to `--surface-4`. Never paint a new
`surface-3` panel without it.

**Four type voices** (display, sans, italic, mono) live in `theme.css`.
Italic marks human prose written to the operator. Test: could this string
be a template that only fills in a value the system has? Then it is an
emitted fact and stays upright.
