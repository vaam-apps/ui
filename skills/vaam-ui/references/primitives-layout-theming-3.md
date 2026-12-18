# `themeInitScript`: the flash

React can't run before first paint, so no component prevents one frame of the wrong
theme. The server emits no `data-theme`, so a visitor who chose light sees a dark flash on
every full load. The fix is a synchronous blocking script in `<head>`, before any
stylesheet that paints a surface:

```tsx
// app/layout.tsx — the script goes first in <head>.
import { themeInitScript } from "@vaam-apps/ui";

<html lang="en" suppressHydrationWarning>
  <head>
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed literal
      dangerouslySetInnerHTML={{ __html: themeInitScript }}
    />
  </head>
  <body>{children}</body>
</html>
```

`suppressHydrationWarning` on `<html>` is required: the script mutates `data-theme` there
before React runs, so hydration never matches server markup. It covers only that element's
own attributes and text.

**Inline the constant verbatim.** It is one literal with nothing interpolated, and must
stay so: it executes through `dangerouslySetInnerHTML`, so every interpolation is a
script-injection sink that scanners flag. It once built itself from the storage key,
attribute and media query; a test now asserts the literal contains each constant's exact
JSON form, so a rename fails the build. The script never throws: blocked storage leaves
the attribute unset and the default theme applies.

Part 3 of `references/primitives-layout-theming.md`.
