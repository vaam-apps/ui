# Pitfalls (2)

Other M3 roles are custom properties only: `bg-[var(--md-sys-color-tertiary-container)]`
works, `bg-tertiary-container` does not.

## I upgraded and everything is indigo and rounder

That is the Material 3 Expressive release: seed colour, full-pill buttons, M3
corner and type scales. `text-body` is 14px and `text-prose` 16px now. Nothing
was renamed.

The next release enlarged four defaults: fields rest as stadiums, `Switch` is
M3's 52x32, drawers and sheets lose borders, and `StatusPill` / `StateChip`
default to `size="md"`. In a dense table pass `size="sm"`.

Part 2 of `references/pitfalls.md`.
