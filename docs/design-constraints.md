# Design constraints

The rules every component in this library follows. Moved from the README.

## Design constraints

Worth knowing before you fight them:

- **Three surface registers, and borders are still the default.**
  *Diagnostic* surfaces — tables, detail panes, the places you
  **read** — are a 1px border on a surface step, and that is most of the
  library. *Floating* layers (popover, dialog, toast) get a shadow,
  because they overlap a ground they do not know, and drawers are M3
  sheets: no border, `surface-container-low`, rounded where they meet the
  page. *Instrument*
  surfaces — dashboards and metrics, the places you **scan** — get chrome
  in the seed's `primary-container`: `InstrumentPanel`'s Expressive
  shapes, `Card glow`'s halo, `Skeleton instrument`'s drift. The third one
  is a deliberate exception, not a loosening: a glow on every card is a
  glow on none, and the rule still holds everywhere it was doing work.
- **There is no success or warning *button*, and no tonal one.** Those
  hues belong to status; a button is primary (M3 filled), secondary
  (outlined), ghost (text), elevated or destructive. M3's tonal button
  paints `secondary-container`, which Expressive rotates toward olive at
  this seed — its label measured ΔE00 12.98 from `success`. Mixing them is
  how a status language erodes.
- **Empty states are inline status lines, not centred placards** — see
  `InlineEmptyState`.
- **Hue means status; chrome is the primary family.** The instrument
  register — `InstrumentPanel`'s shapes, `Card glow`, `Skeleton
  instrument` — is painted in `primary-container` and `primary` alone,
  and carries no meaning at all. Nothing infers a state from it and no
  caller can express one through it, which is the only reason a coloured
  surface is safe in a system whose premise is that colour means
  something. The old `--aurora-*` ramp, bound to the status hues, is
  deprecated (with `.aurora-glow` and `.aurora-mesh`): nothing renders
  it, and it goes in the next major.
- **Two of the eight status hues are quiet.** `neutral` and `success`
  declare `transparent` for their own fill and border on purpose, so a
  screen where most rows succeeded is a column of glyphs and words rather
  than a wall of green boxes. A surface that needs a *box* for a quiet
  hue draws ordinary `border-edge`/`bg-surface-2` chrome and keeps only
  the hue's foreground — `isQuietHue` is the predicate, and painting the
  quiet tokens as unconditional chrome has now produced an invisible box
  four separate times.
- **A slot with a line budget clips; it never grows.** Nav labels, card
  titles, select values, tile captions, option descriptions and toast
  bodies all end in an ellipsis rather than wrapping, because a row of
  cards where one is taller reads as broken rather than as informative.
  Values a reader must be able to *match* — ids, phone numbers, amounts
  — are never truncated, which is the whole distinction `Code` and
  `IdDisplay` exist to draw.
- **Skeletons drift; they do not shimmer.** A shimmer sweeps on a fixed
  period, which reads as progress a placeholder cannot know about, and a
  column of them beats like a metronome. `Skeleton` runs a chaotic
  gradient instead — soft ribbons on coprime periods (9s and 13s),
  no sweep, no direction, out of phase with its neighbours — and stops
  entirely under `prefers-reduced-motion`.
- **Two themes, and dark is still the default.** Both are generated from
  the same seed, and the honest part is contrast, not colour:
  `src/lib/contrast.test.ts` measures every text tier and status hue on
  every surface, loud fills composited, and where Material's recipe would
  have failed it the generator departs from the recipe (the light status
  foregrounds sit at tone 38, not 40). `dark` keeps `default: true` and
  `prefersdark`, so a consumer who sets no `data-theme` still gets dark.
  Light is opt-in, via `data-theme="light"` or `ThemeSwitcher`.

## Related

- [Architecture](architecture/README.md) · [README](../README.md)
