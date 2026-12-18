# The stylesheet

Import the token layer after Tailwind and the daisyUI plugin, and keep
the `@source` line:

```css
@import "tailwindcss";
@plugin "daisyui" {
  themes: false;
}
@import "@vaam-apps/ui/styles/theme.css";
@source "../node_modules/@vaam-apps/ui/dist";
```

**`themes: false` is required.** This package defines its themes under
daisyUI's own `dark` and `light` names. daisyUI's built-ins have higher
specificity (0,3,1) than a custom theme block (0,1,0), so they win on
`base-100`, `base-200`, `base-300` and `base-content` whatever the import
order. Page background, cards and text then come out as stock daisyUI.

**Keep `@source`.** Tailwind v4 does not scan `node_modules`. Without
the line every component renders unstyled, with no error. Adjust the
path to reach your own `node_modules`.

Next: [themes and fonts](themes-and-fonts.md).
