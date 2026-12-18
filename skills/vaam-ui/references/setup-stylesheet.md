# The stylesheet

In your global CSS, in this order:

```css
@import "tailwindcss";
@plugin "daisyui" {
  themes: false;
}
@import "@vaam-apps/ui/styles/theme.css";
@source "../node_modules/@vaam-apps/ui/dist";
```

Adjust the `@source` path to reach your `node_modules`.

## `themes: false` is load-bearing

The package registers themes under daisyUI's own `dark` and `light` names.
daisyUI's built-ins emit at higher specificity (0,3,1) than a custom theme block
(0,1,0), so they win on `base-100`, `base-200`, `base-300` and `base-content`
whatever the import order. The page looks *almost* right, with stock daisyUI
greys instead of the indigo-tinted M3 surfaces. Measured once:
`--color-base-100` resolved to `oklch(25.33% .016 252.42)`.

## `@source` is load-bearing

Tailwind v4 generates only utilities it sees and does not scan `node_modules`.
Without it **every component renders unstyled**, with no error or warning.
