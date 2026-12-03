# How setup and theming work

How to add `@vaam-apps/ui` to an app: the agent skill, the stylesheet setup and the Material 3 tokens. Moved from the README.

## For agents: `npx skills add vaam-apps/ui`

If you are integrating this package into another repository — vpay, vsms,
anything else — install the skill first:

```sh
npx skills add vaam-apps/ui
```

That drops `skills/vaam-ui/` into the consuming repo's agent directory: a
short entry point plus references on setup, the status system, which
component to reach for, and the pitfalls. It exists because the two ways
this package fails at integration time are both silent — a missing
`@source` renders every component unstyled, and leaving daisyUI's
built-in themes on quietly overrides half the palette — and neither
produces an error anybody can search for.

The skill is checked by `src/lib/skill.test.ts`, which resolves the
package's real export surface and fails if the skill names something that
is no longer exported. That matters more than it sounds: the skill is
copied *into other repositories*, where nothing in this test suite runs,
so a rename here would otherwise go on recommending the old name
indefinitely. It has already caught four.

## Setup

Two steps, and skipping the second is the most common way to end up with
an unstyled page.

**1. Import the token layer** into your global stylesheet, *after*
Tailwind and the daisyUI plugin:

```css
@import "tailwindcss";
@plugin "daisyui" {
  themes: false;
}
@import "@vaam-apps/ui/styles/theme.css";
@source "../node_modules/@vaam-apps/ui/dist";
```

**`themes: false` is load-bearing, not tidiness.** This package defines
its themes under daisyUI's own `dark` and `light` names, and daisyUI's
built-ins emit at a higher specificity than any custom theme block can:

```css
/* daisyUI's built-in — specificity (0,3,1) */
:is(:root:has(input.theme-controller[value=dark]:checked),[data-theme=dark]) { … }
/* a custom theme block — specificity (0,1,0) */
:where(:root),[data-theme=dark] { … }
```

The built-in therefore wins on every token it also defines — `base-100`,
`base-200`, `base-300`, `base-content` — regardless of import order, so
the page background, card surfaces and body text silently come out as
stock daisyUI rather than this theme. Turning the built-ins off leaves
nothing to collide with. Found by measuring a rendered page, not by
reading: `--color-base-100` resolved to `oklch(25.33% .016 252.42)` where
the theme declared its own surface.

**2. Keep the `@source` line.** Tailwind v4 generates only the utilities
it can see used, and it does not look inside `node_modules` on its own.
Without it every component renders with no styling at all — no error, no
warning, just a page that looks broken in a way that is miserable to
debug. Adjust the relative path to reach your own `node_modules`.

Two themes register, under daisyUI's own `dark` and `light` names. `dark`
carries `default: true` and `prefersdark`, so `<html data-theme="dark">` —
or no attribute at all — picks it up exactly as before. Light emits only
`[data-theme="light"]`: no `:root` rule and no `prefers-color-scheme`
query, so a dark-only application is unaffected by its presence.

One upgrade caveat: if your `<html>` already carries `data-theme="light"`
from daisyUI boilerplate, that attribute previously matched nothing and
now matches. Set `data-theme="dark"` explicitly if that is you.

**3. Load the faces, or accept the fallback.** `theme.css` names four
roles — `--font-display` and `--font-sans` (Roboto Flex, M3's *brand* and
*plain* faces and the vaam-apps house face), `--font-italic` (Roboto
Flex's slant) and `--font-mono` (JetBrains Mono) — as **stacks, not
`@font-face` rules**. This package ships no font files and still does
not. Load them however you already load fonts:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,slnt,wdth,wght@8..144,-10..0,25..151,100..1000&family=JetBrains+Mono:wght@400;500&display=swap">
```

Skipping this is not a failure — the stacks fall back through
`system-ui` / `ui-monospace` and every screen still works, a little less
like M3.

## Theming: Material 3 Expressive tokens

Every token is an M3 system token, and a consumer reads them like any
other custom property:

```css
.my-banner {
  background: var(--md-sys-color-primary-container);
  color: var(--md-sys-color-on-primary-container);
  border-radius: var(--md-sys-shape-corner-large);
  font: var(--md-sys-typescale-title-medium-weight) var(--md-sys-typescale-title-medium-size) /
    var(--md-sys-typescale-title-medium-line-height) var(--md-sys-typescale-title-medium-font);
  transition: transform var(--md-sys-motion-spring-spatial-fast-duration)
    var(--md-sys-motion-spring-spatial-fast);
}
```

- **Colour** — `--md-sys-color-<role>` for every M3 role (`primary`,
  `on-primary`, `primary-container`, … `surface-container-highest`,
  `outline`, `inverse-surface`, `scrim`), generated for dark and light
  with `Variant.EXPRESSIVE`, colour spec 2025, from the seed **`#4f46e5`**.
  The status hues are M3 custom colours: `--md-custom-color-<hue>`, `-on-`,
  `-container` and `on-<hue>-container`. Tailwind utilities exist for the
  roles components use (`bg-primary-container`, `text-on-surface-variant`,
  `bg-inverse-surface`, …).
- **Shape** — `--md-sys-shape-corner-{none, extra-small, small, medium,
  large, large-increased, extra-large, extra-large-increased,
  extra-extra-large, full}`. Tailwind's `rounded-xs` … `rounded-4xl` are
  that scale in order; daisyUI's `rounded-selector`/`-field`/`-box` are
  `small`/`extra-small`/`medium`.
- **Type** — `--md-sys-typescale-<role>-{font, size, line-height, tracking,
  weight}` for the fifteen roles, plus `--md-sys-typescale-emphasized-<role>-weight`.
  `text-body-medium`, `text-headline-small` and friends are utilities; the
  library's older steps (`text-body`, `text-title`, …) now resolve to M3
  roles.
- **Motion** — `--md-sys-motion-spring-{spatial,effects}-{fast,default,slow}`
  and their `-duration`s: M3 Expressive's springs, as `linear()` easings.

The library's own names — `bg-surface-1..3`, `border-edge*`,
`text-muted-foreground`, `text-subtle-foreground`, `--ring` — are mappings
onto those roles, so a consumer who overrides a `--md-sys-color-*` role
re-themes every component that reads it. To re-seed, generate a scheme
with `@material/material-color-utilities` (`scripts/generate-md3-colors.ts`
in this repository is the reference) and declare its roles on `:root` and
`[data-theme="light"]` after this stylesheet. The status hues are held to
contrast and separation gates in this repository; a consumer's own seed
is not, so check `primary` against `success` and `progress` before
shipping one.

## Related

- [Architecture](architecture/README.md) · [README](../README.md)
