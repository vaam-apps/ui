# Colour and buttons

**Hue means status; chrome is the primary family.** The instrument
register uses `primary-container` and `primary` only and carries no
meaning. Nothing infers a state from it, which is why a coloured surface
is safe where colour means something. The `--aurora-*` ramp,
`.aurora-glow` and `.aurora-mesh` are deprecated and go in the next
major.

**No success or warning button, no tonal button.** Those hues belong to
status. Buttons are primary (M3 filled), secondary (outlined), ghost
(text), elevated or destructive. M3's tonal button paints
`secondary-container`, which Expressive rotates toward olive at this
seed: its label measured ΔE00 12.98 from `success`.

**Two hues are quiet.** `neutral` and `success` have `transparent` fill
and border, so a screen of mostly successes is a column of glyphs, not a
wall of green boxes. A surface that needs a box draws ordinary
`border-edge` and `bg-surface-2` chrome and keeps only the hue's
foreground. `isQuietHue` is the predicate. Painting the quiet tokens as
chrome has produced an invisible box four times.
