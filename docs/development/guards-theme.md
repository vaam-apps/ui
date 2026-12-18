# Theme guards

- **`theme-tokens.test.ts`** fails when a component uses a `bg-`,
  `text-` or `border-` token that `theme.css` does not declare. Tailwind
  emits nothing for an unknown token and says nothing; this made
  invisible transparent surfaces twice.
- **`contrast.test.ts`** measures every foreground on every surface,
  translucent fills composited. That caught two loud pills at 4.27:1 and
  4.36:1 that no story renders. It asserts the theme roster and three
  text tiers by name, because an earlier version stayed green with a
  whole theme deleted. It resolves `var()` chains as the cascade does.
- **`hct-neutrals.test.ts`** is the colour gate. It re-runs
  `scripts/generate-md3-colors.ts` and fails on a byte of drift in the
  generated regions (run `pnpm generate:colors`; never hand-edit). It
  rebuilds the Expressive scheme independently, checks each library
  token resolves to its role, and holds status hues to ΔE2000 floors: 13
  between any two and between `primary` and any, 30 between any hue and
  a surface or edge.
- **`cn.test.ts`** pins merge behaviour, including `tailwind-merge`
  deleting a custom font size it mistakes for a colour.
