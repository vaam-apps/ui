# ScreenStack / ScreenHeader, and more

Part of the `vaam-ui` skill: read [SKILL.md](../SKILL.md) first. It continues [primitives-layout.md](primitives-layout.md).

## `ScreenStack` / `ScreenHeader`

The page scaffold, so a screen does not rebuild it. `ScreenStack` is the
vertical rhythm every screen composes its sections into: a `gap-6` flex
column with `min-w-0`. That `min-w-0` is load-bearing — a flex item
defaults to `min-width: auto`, so one wide child (a table with a long id
column, a `<pre>` of an unwrapped payload) would push the whole screen
wider than the viewport instead of scrolling inside its own box. That is
the "the page scrolls sideways and nobody can see why" failure, fixed once
here instead of per section.

`ScreenHeader` takes `title` and an optional `description` and renders the
screen's one `<h1>` plus a clamped two-line description. The clamp is the
decision: the description is documented as one line, and a header that
silently grows to five pushes content off the fold on exactly the screens
whose author wrote the longest prose. The full text stays in the DOM.

```tsx
<ScreenStack>
  <ScreenHeader
    title="Routes"
    description="Which provider carries which traffic, and why that one won."
  />
  <Card>
    <CardHeader title="Catch-all" meta="priority 500 · weight 1" headingLevel={2} />
    <CardBody>{routeDetail}</CardBody>
  </Card>
</ScreenStack>
```

The `headingLevel={2}` above is not decoration: `ScreenHeader` has already
spent the `h1`.

## `Badge`

A non-status tag: app name, provider key, role, environment, sender id.
Mono, caption-sized. `variant` is `"neutral"` (default) or `"outline"`.

**Never use `Badge` for a state.** That is `StatusPill`'s job, and mixing
the two is how the status language erodes — a reader who has learned that
coloured chips mean states starts having to read every one of them.

```tsx
<Badge>orange-cm</Badge>
<Badge variant="outline">staging</Badge>
```

## `Progress` and `Spinner`

Two different honesty claims about a wait.

`Progress` is a determinate bar for a **bounded, countable** quantity —
attempts against a retry budget, rows processed, quota consumed.

| Prop        | Type        | Notes                                                                     |
| ----------- | ----------- | ------------------------------------------------------------------------- |
| `value`     | `number`    | Clamped into `[0, max]`.                                                  |
| `max`       | `number`    | Default `100`, so a percentage needs no ceremony.                         |
| `label`     | `string`    | Required. The accessible name, e.g. `"Retry budget used"`.                |
| `tone`      | `StatusHue` | Default `"neutral"`. Leave it unless the number's colour carries meaning. |
| `showValue` | `boolean`   | Renders `3 / 5` beside the bar.                                           |

A bar creeping toward a value it cannot reach is a lie, which is why
`Spinner` exists for the unbounded case: a button mid-submit, a poll with
no placeholder to draw. Its `size` is `"xs" | "sm" | "md" | "lg"` (default
`"sm"`), and `label` is optional — omitted, the spinner renders
`aria-hidden`, which is correct when a visible sibling already says what
is loading. Two announcements of one wait is worse than one.

```tsx
<Progress value={attempt} max={5} label="Delivery attempts used" showValue tone="warning" />
<Spinner size="xs" />
```

Where the shape of what is arriving is known, neither of these is the
answer — use `Skeleton`.

## `Skeleton` / `SkeletonText`

A placeholder for content whose shape is known but whose value has not
arrived. Match the real element's height exactly, so nothing shifts when
it lands.

| Prop                           | Type      | Notes                                                                                                                 |
| ------------------------------ | --------- | --------------------------------------------------------------------------------------------------------------------- |
| `animated`                     | `boolean` | Default `true`. `false` is the flat block, for a placeholder inside something already moving.                         |
| `instrument`                   | `boolean` | Default `false`. Paints the drift in the seed's `primary-container` instead of the neutral tonal default — see below. |
| `SkeletonText` `lines`         | `number`  | Default `3`.                                                                                                          |
| `SkeletonText` `lineClassName` | `string`  | Match the real text's line-height.                                                                                    |

**It animates itself — do not add a pulse.** What runs is not a shimmer:
a shimmer is a highlight sweeping on a fixed period, which reads as a
progress indicator and makes twenty rows pulse in unison like a metronome.
This is two oversized, very low-contrast gradient fields drifting past
each other on coprime periods, with no edge, no direction and no shared
phase. It says "still waiting, not stuck" and deliberately says nothing
about how much longer. It goes still under `prefers-reduced-motion`, from
the stylesheet — no call site has to decide that.

**The drift is tonal by default, not hued.** It paints with
`--color-base-content` — a brightness texture, no colour — because most
`Skeleton`s stand in for diagnostic-register content (table cells, form
fields) and colour is chrome reserved for the instrument register (see
`InstrumentPanel` in `data-display.md`). Set `instrument` only on a
placeholder standing in for content that will itself render inside
`InstrumentPanel`/`StatTile`; everywhere else, leave it off. With it, the
drift is the panel's own hue (`primary-container`, with `primary` on
alternate tiers), so the placeholder and the shapes behind it read as one
surface. It used to paint the multi-hue `--skeleton-aurora-*` ramp, which
is deprecated.

`SkeletonText`'s last line is short on purpose, which is why it is a
component rather than a loop: a stack of equal-width bars reads as a table
or a list, while real prose ends mid-line. The widths are a fixed cycle
rather than random, because a random width differs between server and
client and that is a hydration mismatch.

Skeletons are `aria-hidden` — a picture of absent content, and reading out
a dozen empty boxes is worse than silence. The *wait* still has to be
announced: `RouteSkeleton` carries the `role="status"` live region for the
screen-level case, and any other caller standing a skeleton in for real
content should do the same one level up.

```tsx
<Card>
  <CardHeader title="Provider" />
  <CardBody>
    <Skeleton className="h-8 w-48" />
    <SkeletonText lines={4} className="mt-4" />
  </CardBody>
</Card>
```

## Theming: `useTheme`, `ThemeSwitcher`, `setThemePreference`, `THEME_STORAGE_KEY`, `themeInitScript`

Five exports, one store. The preference is `"system" | "light" | "dark"`
and it is three states rather than two on purpose: `dark` carries
`prefersdark`, so the package already has an opinion about following the
OS. A plain two-way toggle has to start somewhere, and wherever it starts
is a decision the operator never made — "system" stops being expressible
the moment a consumer wires one up.

- **`ThemeSwitcher`** — the packaged control, a three-option radio group.
  Props: `aria-label` (default `"Theme"`), `className`, and `persist`
  (default `true`).
- **`useTheme(options?)`** — the headless half, for a settings row, a
  command-menu action or a keyboard shortcut. Returns `preference` (what
  the operator asked for — use it to decide which control is checked),
  `resolvedTheme` (`"light" | "dark"`, with `"system"` resolved against
  the OS query — use it to render "currently dark" copy), and
  `setPreference`.
- **`setThemePreference(next, options?)`** — the same setter outside
  React. `options.persist` (default `true`) gates only the storage write;
  the document re-themes either way. Pass `false` where a preference must
  not outlive the caller.
- **`THEME_STORAGE_KEY`** — `"vaam-ui:theme"`. Exported so a consumer's own
  settings UI can read or clear the same key without retyping it. Every
  read and write in this module is wrapped in `try`/`catch`: Safari
  private windows throw on `setItem`, and some webviews and org policies
  block storage entirely. Losing persistence for a session is acceptable;
  throwing out of a click handler is not.

Changes made in another tab arrive here: the store listens for `storage`
(which fires on every *other* tab sharing the origin, never the one that
made the write) and for the OS colour-scheme query.

### `themeInitScript` — the flash, and how to render it

React cannot run before the browser's first paint, so no component can
prevent one frame of the wrong theme. The server emits no `data-theme`, so
the browser paints the default (`dark`) first, and a visitor who chose
light sees a dark flash on every full page load. The fix has to be a
synchronous, blocking script in `<head>`, before any stylesheet that
paints a surface colour:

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

`suppressHydrationWarning` on `<html>` is required, not a defensive habit:
the script mutates `data-theme` on that exact element before React runs,
so the attribute React observes during hydration never matches the
server-rendered markup. It scopes to that one element's own attributes and
text — nothing nested inside it loses hydration checking.

**Inline the constant verbatim.** It is one literal string with nothing
interpolated into it, and it must stay that way: it is handed to
`dangerouslySetInnerHTML` and executed, so every interpolation into it is
a script-injection sink, and a code scanner flags it as code construction
from a non-literal value. It used to build itself from the storage key,
the attribute name and the media query; those are pinned by a test that
asserts the literal contains each constant's exact JSON form, so a rename
fails the build rather than silently shipping a script that reads the
wrong key.

The script never throws — on blocked storage it leaves the attribute unset
and falls through to the default theme.
