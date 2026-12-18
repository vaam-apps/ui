# Theme attribute and fonts

## Theme attribute (optional)

`dark` is daisyUI's `default: true` theme and the custom properties sit on
`:root` too, so a page with **no `data-theme`** is correctly dark. Set
`<html data-theme="light">` for light.

Upgrade caveat: a `data-theme="light"` left on `<html>` by daisyUI boilerplate
used to match nothing and now matches. Set `data-theme="dark"` if that is you.

To avoid a flash of the wrong theme on first paint, render `themeInitScript` in
`<head>` before any content:

```tsx
import { themeInitScript } from "@vaam-apps/ui";

<script
  // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed literal
  dangerouslySetInnerHTML={{ __html: themeInitScript }}
/>
```

It is one constant string with nothing interpolated. Keep it that way: building
it from variables is what a code scanner flags.

## Fonts (optional; the failure is quiet)

`theme.css` names four **stacks, not `@font-face` rules**; no font files ship:

- `--font-display`, `--font-sans`: Roboto Flex (M3's brand and plain faces)
- `--font-italic`: Roboto Flex on its slant axis, drawn by `italic`
- `--font-mono`: JetBrains Mono (ids, money, timestamps)

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,slnt,wdth,wght@8..144,-10..0,25..151,100..1000&family=JetBrains+Mono:wght@400;500&display=swap">
```

Skipping it is not a failure: the stacks fall back through `system-ui` and
`ui-monospace`, keeping every size and weight, minus the M3 look.
