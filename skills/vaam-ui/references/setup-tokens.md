# Reading the M3 tokens

Everything is a custom property, readable from any stylesheet or inline style:

- **Colour**: `--md-sys-color-<role>` for every M3 role (`primary`,
  `on-primary`, `primary-container`, `surface`, `surface-container-low` to
  `-highest`, `on-surface`, `on-surface-variant`, `outline`, `outline-variant`,
  `inverse-surface`, `error`, `scrim`), dark and light, from seed `#4f46e5`.
  Status hues are custom colours: `--md-custom-color-<hue>`, `-on-<hue>`,
  `-<hue>-container`, `-on-<hue>-container`.
- **Shape**: `--md-sys-shape-corner-{none, extra-small (4px), small (8),
  medium (12), large (16), large-increased (20), extra-large (28),
  extra-large-increased (32), extra-extra-large (48), full}`. Tailwind's
  `rounded-xs` to `rounded-4xl` follow it.
- **Type**: `--md-sys-typescale-<role>-{font,size,line-height,tracking,weight}`
  for fifteen roles (`display-large` to `label-small`), plus
  `--md-sys-typescale-emphasized-<role>-weight`. Utilities: `text-body-medium`,
  `text-title-large`. The library's `text-body`, `text-caption`, `text-title`
  alias M3 roles.
- **Motion**: `--md-sys-motion-spring-{spatial,effects}-{fast,default,slow}`
  and `...-duration`, as `linear()` easings.

```css
.callout {
  background: var(--md-sys-color-primary-container);
  color: var(--md-sys-color-on-primary-container);
  border-radius: var(--md-sys-shape-corner-large);
}
```

More: `references/setup-tokens-2.md`.
