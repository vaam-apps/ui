# What is deliberate

- **Silhouette, mark and fill differ as well as hue.** Colour alone
  fails the ~8% of men with a colour-vision deficiency and fails in a
  monochrome screenshot. `warning` and `uncertain` are ΔE00 14.2 apart in
  light (15.3 dark), so in a 14px glyph the mark does much of the work.
- **`family` is presentation, never authorisation.** A UI that greys out
  "cancel" because its table says `terminal` goes wrong when the state
  machine changes. Propose the action; let the server refuse it.
- **`unresolved` is a first-class outcome.** With only success and
  failure, "we never learned" gets reported as whichever is convenient.
- **Every hue is legible** on all five surface steps, in both themes,
  measured on the generated tokens. Quiet glyphs: 5.01:1 to 13.46:1
  against the 3:1 needed. Loud pills: 4.80:1 to 10.57:1 against 4.5:1.
  Worst case: `danger`, loud, on light's top container step.
- **No two hues closer than ΔE00 13, and none close to the seed.**
  `hct-neutrals.test.ts` holds every pair, and `primary` against every
  hue. That is why the seed is indigo, not the house teal: teal lands
  ΔE00 5.5 from `progress` and 9.4 from `success`.
- **No `info` hue.** The seed's indigo is selection and focus only, and
  `theme.css` pins daisyUI's `--color-info` to neutral grey. Use
  `progress` or `parked`.
