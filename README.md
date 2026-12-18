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
screens a person uses to find out why one record out of a hundred
thousand did not do what it was supposed to.

- **Material 3 Expressive**, and only that: colour generated from one seed
  with Material's own colour science, M3's corner scale, type scale and
  spring motion, shipped as static CSS custom properties.
- **daisyUI** for styling, so component classes stay short and themeable.
- **Headless UI** for behaviour, so focus, keyboard and ARIA are not
  reimplemented per component.
- **A parameterised status system**, so one glyph vocabulary serves every
  state machine in an application instead of one badge component per
  enum.

Requires React 18.3+ or 19, Tailwind CSS v4, and daisyUI v5.

## Install

```sh
pnpm add @vaam-apps/ui
```

## Use it

Setup, the stylesheet and the theme attribute: [docs/setup.md](docs/setup.md).
To integrate it with an agent, install the skill first:

```sh
npx skills add vaam-apps/ui
```

## What is in it

A console screen is a stack of the same few parts. The figure names them.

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

### Primitives

`Button` · `Input` · `Textarea` · `Label` · `FormField` · `Select` ·
`RadioGroup` · `ChipSelect` · `Checkbox` · `Switch` · `Calendar` ·
`DatePicker` · `DateRangePicker` · `Dialog` · `ConfirmDialog` · `Drawer` ·
`Popover` · `DropdownMenu` · `CommandMenu` · `Tooltip` · `Toast` ·
`Table` · `Tabs` · `Pagination` · `Card` · `Badge` · `Separator` ·
`Skeleton` / `SkeletonText` · `Spinner` · `Progress` · `SideNav` ·
`InlineConfirm` · `ThemeSwitcher` / `useTheme`

### Data display

`Money` · `IdDisplay` · `PhoneDisplay` · `MaskedValue` · `CopyButton` ·
`TimestampDisplay` · `DetailRow` / `DetailList` · `StatTile` ·
`InstrumentPanel` · `Code`

### Patterns

`ScreenStack` / `ScreenHeader` · `InlineBanner` · `InlineEmptyState` ·
`StaleWriteBanner` · `RouteSkeleton` · `PayloadInspector` ·
`StateTimeline` · `LiveRow`

### Status

`StatusPill` · `createStatusPill` · `StateMark` · `StateChip` ·
`defineStatusSystem` · `HUE_CLASSES` · `isQuietHue`

Pick a status hue by who has the record. The table shows the eight hues.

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

## How it works

One seed colour, one stylesheet, four groups of components.

<p>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)"
          srcset="docs/brand/arch-narrow-dark.svg">
  <source media="(max-width: 600px) and (prefers-color-scheme: light)"
          srcset="docs/brand/arch-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)"
          srcset="docs/brand/arch-dark.svg">
  <img alt="Figure 1. A Material 3 colour seed, daisyUI and Headless UI feed one
       stylesheet, theme.css. On it sit four component groups: primitives,
       the status system, data display and patterns. Together they serve an
       operator console built with React, Tailwind CSS v4 and daisyUI v5."
       src="docs/brand/arch-light.svg" width="100%">
</picture>
</p>

- [Architecture](docs/architecture/README.md): the arc42 of the library.
- [Setup and theming](docs/setup.md) · [The status system](docs/status-system.md) ·
  [Money, dates and `cn()`](docs/formatting.md) ·
  [Design constraints](docs/design-constraints.md)
- [Development](docs/development.md) · [Releasing](docs/releasing.md)
- Every component, and the long-form docs from `src/docs/`: the Storybook at
  <https://vaam-apps.github.io/ui/>.

## Contributing · Licence

Read [docs/development.md](docs/development.md) before a change. Pre-1.0:
see [docs/releasing.md](docs/releasing.md) and `CHANGELOG.md`.

MIT. See [LICENSE](LICENSE).
