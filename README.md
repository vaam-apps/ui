# @vaam-apps/ui

A dark-first React component library for **operator consoles** — the
screens a person uses to find out why one record out of a hundred
thousand did not do what it was supposed to.

- **Material 3 Expressive**, and only that: colour generated from one seed
  with Material's own colour science, M3's corner scale, type scale and
  spring motion — shipped as static CSS custom properties.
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

## How it works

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

MIT.
