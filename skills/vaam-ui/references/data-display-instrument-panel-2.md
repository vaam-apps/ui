# `InstrumentPanel` (2)

- **Use it sparingly.** Every glowing panel means none glows. The default is a
  hairline on a surface step.
- **Tiles inside change register.** They drop their hairline for filled
  `surface-container-highest`, a 20px corner and 20px padding, and an
  `emphasized` one grows to display-small (36/44). Pure CSS
  (`in-[.instrument-panel]:`), so server components work. Put the emphasized tile
  first; a long figure wraps sooner in a narrow column.
- **No border, no shadow, no `overflow-visible`.** No border keeps it from being
  a big `Card`; no shadow from reading as floating; it clips its own shapes. A
  `bg-*` overrides the fill but the shapes mix from the default: leave it.
- **The shapes carry no meaning**: the seed's `primary-container`, static, not
  interactive, no per-state variant, no tint.
- **`text-subtle-foreground` is banned here.** Three grounds (container, halo,
  clover), each measured. On the clover subtle is **4.05:1 dark, 4.28:1 light**,
  under 4.5:1; muted is 5.95:1 and 4.71:1, status foregrounds 5.95:1 and 4.76:1
  or better. The caption already steps up to muted. Don't push it down or use
  subtle on anything else here.

Part 2 of `references/data-display-instrument-panel.md`.
