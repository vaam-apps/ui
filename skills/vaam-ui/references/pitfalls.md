# Pitfalls

Every entry is a bug that shipped, here or in a consumer. The code looks right,
nothing errors, and the failure shows only in a render.

More: `references/pitfalls-styling.md`, `references/pitfalls-layout.md`,
`references/pitfalls-motion-and-aurora.md`.

## The page renders with no styling

`@source "../node_modules/@vaam-apps/ui/dist"` is missing. Tailwind v4 doesn't
scan `node_modules`. No error.

## The colours are *almost* right

daisyUI's built-in themes are on. Use `@plugin "daisyui" { themes: false; }`:
the built-ins outrank a custom theme on `base-100`, `base-200`, `base-300` and
`base-content`.

## A token renders as nothing

Tailwind emits nothing for an unknown token and says nothing, so `bg-surface-4`
or `text-subtle` gives a transparent surface or uncoloured text. Real names:

- surfaces: `bg-base-100`, `bg-base-200`, `bg-base-300`, `bg-surface-1` to
  `bg-surface-3`
- edges: `border-edge-subtle`, `border-edge`, `border-edge-strong`
- text: `text-foreground`, `text-muted-foreground`, `text-subtle-foreground`
- M3 roles with utilities: `bg-primary` / `text-primary-content` (daisyUI's),
  `bg-primary-container`, `text-on-primary-container`,
  `bg-surface-container-low`, `bg-surface-container-highest`, `text-on-surface`,
  `text-on-surface-variant`, `bg-inverse-surface`, `border-outline-variant`
- other: `bg-scrim`, `ring-ring`

More: `references/pitfalls-2.md`.
