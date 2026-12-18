# Traps

- **daisyUI emits into nested cascade layers.** An unlayered Tailwind
  utility outranks a nested sublayer: `rounded-field` in a base class
  beats `.btn-circle`, and `shadow-none` would beat `.instrument-glow`.
  If a daisyUI class seems ignored, this is why (twice).
- **`tailwind-merge` needs custom groups.** `src/lib/cn.ts` splits
  `daisy-btn-size` from `daisy-btn-shape`; before, `cn("btn-circle",
  "btn-sm")` deleted `btn-circle`. Custom font sizes are registered
  (`REGISTERED_FONT_SIZES`) or read as colours.
- **`position: fixed` breaks under an ancestor with** `transform`,
  `filter`, `backdrop-filter`, `contain` or `will-change: transform`.
  Every drawer sets `will-change: transform`, so `SideNav`'s floating
  rails portal to `document.body`. Assume a consumer wrapped you in a
  drawer.
- **jsdom has no layout or CSS.** It cannot see contrast, focus rings,
  clipping or hit targets: those live in `e2e/`. Do not assert geometry
  in jsdom.
- **A test asserting a class string is not a test.** One passed while
  `Button size="icon"` had a 12px radius on 32×32. Assert computed values.
- **`overflow-x: auto` turns computed `overflow-y` from `visible` to
  `auto`.** Several stray scrollbars trace to it.
- **A tag pushed with `GITHUB_TOKEN` triggers no workflow.** See
  [releasing](../releasing.md).
