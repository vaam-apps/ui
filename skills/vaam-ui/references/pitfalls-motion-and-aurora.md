# Pitfalls: motion and the aurora ramp

## Anything I animate ignores the motion preference

Use `useReducedMotion()`, not a `matchMedia` read in render: that is frozen at
mount and never sees the preference change.

## My hand-applied `.aurora-glow` or `.aurora-mesh` doesn't match the panel

`--aurora-*`, `--skeleton-aurora-*`, `.aurora-glow` and `.aurora-mesh` are
**deprecated**. They still render unchanged, but nothing in the package uses
them: the instrument register is one hue family, the seed's `primary-container`,
so a multi-hue aurora beside an `InstrumentPanel` reads as a second colour
scheme.

Use instead:

- `<Card glow>` or `.instrument-glow` (its shadow list is the per-theme
  `--instrument-glow` token), not `.aurora-glow`
- `<Skeleton instrument>`, not a gradient on `--skeleton-aurora-*`
- `<InstrumentPanel>`, not `.aurora-mesh`

They are removed in the next major.
