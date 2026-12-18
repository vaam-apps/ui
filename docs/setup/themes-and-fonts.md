# Themes and fonts

## Two themes

`dark` carries `default: true` and `prefersdark`, so
`<html data-theme="dark">` or no attribute gives dark. `light` emits only
`[data-theme="light"]`: no `:root` rule, no `prefers-color-scheme`
query, so a dark-only app is unaffected.

Upgrade caveat: if your `<html>` already has `data-theme="light"` from
daisyUI boilerplate, it used to match nothing and now matches. Set
`data-theme="dark"` if that is you. `ThemeSwitcher` switches at run time.

## Fonts

`theme.css` names four stacks, not `@font-face` rules. No font files
ship.

- `--font-display`, `--font-sans`: Roboto Flex
- `--font-italic`: Roboto Flex slant
- `--font-mono`: JetBrains Mono

Load them your usual way, for example:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,slnt,wdth,wght@8..144,-10..0,25..151,100..1000&family=JetBrains+Mono:wght@400;500&display=swap">
```

Skipping this is safe: the stacks fall back to `system-ui` and
`ui-monospace`.
