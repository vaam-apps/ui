# Tokens

Every token is a Material 3 system token, read like any custom property:

```css
.my-banner {
  background: var(--md-sys-color-primary-container);
  color: var(--md-sys-color-on-primary-container);
  border-radius: var(--md-sys-shape-corner-large);
}
```

- **Colour**: `--md-sys-color-<role>` for every M3 role, dark and light,
  `Variant.EXPRESSIVE`, spec 2025, seed `#4f46e5`. Status hues are custom
  colours: `--md-custom-color-<hue>`, plus `-on-`, `-container`,
  `on-<hue>-container`.
- **Shape**: `--md-sys-shape-corner-{none … full}`. `rounded-xs` to
  `rounded-4xl` follow that scale.
- **Type**: `--md-sys-typescale-<role>-{font, size, line-height,
  tracking, weight}` for 15 roles. `text-body-medium` and the like are
  utilities.
- **Motion**: `--md-sys-motion-spring-{spatial,effects}-{fast,default,slow}`
  and their `-duration`.

The library's own names (`bg-surface-1..3`, `border-edge*`,
`text-muted-foreground`, `--ring`) map onto these roles. Override a
`--md-sys-color-*` role and every component that reads it follows.

## Re-seed

Generate a scheme with `@material/material-color-utilities`
(`scripts/generate-md3-colors.ts` is the reference). Declare its roles on
`:root` and `[data-theme="light"]` after this stylesheet.

This repository gates the status hues on contrast and separation. Your
seed is not gated: check `primary` against `success` and `progress`.
