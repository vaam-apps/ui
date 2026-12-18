# Choosing a component

Ask first: which kind of thing am I building, and what does the system already
have an opinion about?

## Three surface registers

Picking the wrong one is the commonest taste error.

- **Diagnostic**: `Card`, `Table`, `DetailList`, drawers. A hairline on a
  surface step. You *read* these row by row. **Most of the library and most of
  your screens.**
- **Floating**: `Dialog`, `Drawer`, `Popover`, `Toaster`. A shadow, because they
  overlap an unknown ground.
- **Instrument**: `InstrumentPanel`, `Card` with `glow`. A tonal 28px container
  with two corner shapes, no border or shadow, or a `primary-container` halo.
  For data you *scan*: a row of metrics, a headline figure. A screen where every
  card glows has no glow.

They are a vocabulary, not a hierarchy: a panel for a list of records makes the
list harder to read.

## Colour is not yours to pick

The status system owns it (`references/status-system.md`). Never reach for a
Tailwind colour to say "failed". Instrument chrome carries no state and can't
be tinted: it is mixed from the seed's `primary-container` (and `primary`), the
one family reserved for chrome. The old multi-hue `--aurora-*` ramp is
deprecated (`references/pitfalls-motion-and-aurora.md`).

More: `references/components-2.md`.
