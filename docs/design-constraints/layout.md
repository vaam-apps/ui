# Motion, text and themes

**A slot with a line budget clips; it never grows.** Nav labels, card
titles, select values, tile captions, option descriptions and toast
bodies end in an ellipsis. One taller card in a row reads as broken.
Values a reader must match (ids, phone numbers, amounts) are never
truncated: that is the line between `Code` and `IdDisplay`.

**Skeletons drift; they do not shimmer.** A sweep on a fixed period
reads as progress a placeholder cannot know, and a column of them beats
like a metronome. `Skeleton` runs soft ribbons on coprime periods (9s
and 13s), out of phase, and stops under `prefers-reduced-motion`.

**Two themes, dark by default.** Both come from one seed. Contrast is
the honest part: `src/lib/contrast.test.ts` measures every text tier
and status hue on every surface, and where Material's recipe fails, the
generator departs from it (light status foregrounds sit at tone 38, not
40). Light is opt-in: `data-theme="light"` or `ThemeSwitcher`.
