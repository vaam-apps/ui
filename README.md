<!-- The page opens with inline HTML (the hero card), so there is no H1 line
     and the file starts with a picture. Both are intentional. -->
<!-- markdownlint-disable MD033 MD041 -->
<p>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)"
          srcset="docs/brand/hero-narrow-dark.svg">
  <source media="(max-width: 600px) and (prefers-color-scheme: light)"
          srcset="docs/brand/hero-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)"
          srcset="docs/brand/hero-dark.svg">
  <img alt="@vaam-apps/ui: a dark-first React component library for operator
       consoles, in Material 3 Expressive. Four component groups, eight
       status hues, two themes, MIT licence."
       src="docs/brand/hero-light.svg" width="100%">
</picture>
</p>

A dark-first React component library for **operator consoles**: the
screens where a person finds out why one record in a hundred thousand
went wrong. Material 3 Expressive, daisyUI for styling, Headless UI for
behaviour, and one status system for every state machine.

Needs React 18.3+ or 19, Tailwind CSS v4 and daisyUI v5.

```sh
pnpm add @vaam-apps/ui
npx skills add vaam-apps/ui   # the agent skill
```

<p>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)"
          srcset="docs/brand/flow-narrow-dark.svg">
  <source media="(max-width: 600px) and (prefers-color-scheme: light)"
          srcset="docs/brand/flow-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)"
          srcset="docs/brand/flow-dark.svg">
  <img alt="Figure 2. A wireframe of an operator console screen with eight
       numbered parts: the side navigation, the screen header, a stale-write
       banner, stat tiles, a table with status pills, a live row, a drawer
       with a detail list, and a state timeline with a payload inspector."
       src="docs/brand/flow-light.svg" width="100%">
</picture>
</p>

<p>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)"
          srcset="docs/brand/matrix-narrow-dark.svg">
  <source media="(max-width: 600px) and (prefers-color-scheme: light)"
          srcset="docs/brand/matrix-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)"
          srcset="docs/brand/matrix-dark.svg">
  <img alt="Table 1. The eight status hues. Neutral, progress and parked mean not
       finished. Success, danger and expired mean over. Warning and uncertain
       are neither. Neutral and success are quiet: a glyph with no box."
       src="docs/brand/matrix-light.svg" width="100%">
</picture>
</p>

- [Setup and theming](docs/setup.md) · [Components](docs/components.md)
- [The status system](docs/status-system.md) ·
  [Money, dates, `cn()`](docs/formatting.md) ·
  [Design constraints](docs/design-constraints.md)
- [Architecture](docs/architecture/README.md) ·
  [Development](docs/development.md) · [Releasing](docs/releasing.md)
- [Storybook](https://vaam-apps.github.io/ui/): every component.

MIT. See [LICENSE](LICENSE).
