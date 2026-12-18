# Setup

```sh
pnpm add @vaam-apps/ui
```

Peers you must already have: `react` (^18.3 || ^19), `react-dom`, `tailwindcss`
^4.1, `daisyui` ^5.

Steps, in order:

1. `references/setup-stylesheet.md`: the five CSS lines, and the two silent
   failures.
2. `references/setup-theme-and-fonts.md`: `data-theme`, `themeInitScript`,
   fonts.
3. `references/setup-tokens.md`: reading the M3 custom properties.

## Verify before building a screen

Render one `Button` and one `StatusPill`. The page background should be a
near-black indigo, the button a light indigo stadium, the pill glyph coloured.
Both setup failures render a page that looks wrong, not an error, and are far
cheaper to find now.
