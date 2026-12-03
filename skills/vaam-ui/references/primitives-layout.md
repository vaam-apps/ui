# Layout, navigation and theming

The parts that decide where things sit on a screen: the surfaces a record
is read on, the table it is scanned in, the navigation around it, and the
theme it is painted in. Everything imports from `@vaam-apps/ui`.

Two of these components have a contract the caller has to hold up, and
both fail silently when it is not held: `SideNav` does not reserve its own
space, and `Table`'s sticky header does nothing without `maxHeight`. Those
two sections are the ones to read before writing a screen.

## `Card` / `CardHeader` / `CardBody`

The diagnostic surface: a hairline border on a `surface-2` step
(`bg-base-300`), no shadow. This is the default container for a section of a screen — a
provider's configuration, a delivery's detail, a group of related fields.

| Prop                        | Type                    | Notes                                                                      |
| --------------------------- | ----------------------- | -------------------------------------------------------------------------- |
| `Card` `glow`               | `boolean`               | A `primary-container` halo. The instrument register only. Default `false`. |
| `CardHeader` `title`        | `React.ReactNode`       | Rendered as a heading, truncated to one line.                              |
| `CardHeader` `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | Default `3`.                                                               |
| `CardHeader` `meta`         | `React.ReactNode`       | A mono line under the title — ids, priorities, counts.                     |
| `CardHeader` `action`       | `React.ReactNode`       | Right-aligned slot, usually buttons.                                       |

`headingLevel` is a prop rather than a constant because a heading level
belongs to the page's outline, not to the card. A card placed directly
under the screen's `<h1>` needs `headingLevel={2}`; leaving the default
`h3` there skips a level, which axe reports as `heading-order` and a
screen-reader user experiences as a missing section.

**`glow` carries no meaning.** It cannot be tinted per state and nothing
should be read into its presence — the hue vocabulary stays entirely with
the status system. It is for a surface whose job is to make one number
findable, and a screen where every card glows has no glow. The halo is
the same hue family as `InstrumentPanel`'s shapes and `Skeleton
instrument`'s drift, so the three read as one register; it used to be the
multi-hue aurora (`.aurora-glow`, now deprecated).

```tsx
import { Card, CardHeader, CardBody, DetailList, DetailRow } from "@vaam-apps/ui";

<Card>
  <CardHeader
    title="Orange CM — outbound SMS"
    meta="priority 100 · weight 3 · msisdn 237*"
    headingLevel={2}
    action={<Button variant="secondary" size="sm">Disable route</Button>}
  />
  <CardBody>
    <DetailList>
      <DetailRow label="Endpoint" value="api.orange.com/smsmessaging/v1" />
      <DetailRow label="Last success" value={<TimestampDisplay value={lastSuccess} />} />
    </DetailList>
  </CardBody>
</Card>
```

## `Table` / `TableHeader` / `TableBody` / `TableRow` / `TableHead` / `TableCell`

The list a person scans for the one row that is wrong. No zebra striping —
the status tints are the signal, and stripes plus tints are noise. Row
dividers are a hairline; hover is a surface step.

| Prop                                  | Type                                          | Notes                                                                                                  |
| ------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `Table` `maxHeight`                   | `string \| undefined`                         | e.g. `"24rem"`. **Required for a sticky header.**                                                      |
| `Table` `label`                       | `string \| undefined`                         | Names the scroll wrapper, used only while it is really scrollable.                                     |
| `TableRow` `selected`                 | `boolean`                                     | Surface step plus a 2px inset marker on the leading edge.                                              |
| `TableHead` / `TableCell` `align`     | `"start" \| "end"`                            | `"end"` for money and counts.                                                                          |
| `TableCell` `mono`                    | `boolean`                                     | Mono, `tabular-nums` — ids, amounts, anything compared column-wise.                                    |
| `TableHead` / `TableCell` `hideBelow` | `Breakpoint` (`"sm" \| "md" \| "lg" \| "xl"`) | Drops the column below that width. Put it on the `TableHead` **and** every `TableCell` in that column. |

### The sticky header needs `maxHeight`

`TableHeader` is `sticky top-0`, and `sticky` needs a scrollport. The
wrapper `Table` renders is already the nearest scroll container, but at
its default `height: auto` it never overflows, so it never scrolls — the
page does, and the header travels with it. Measured live by reading
`thead.getBoundingClientRect().top` before and after a 300px page scroll:
`72` → `-228`, a 1:1 delta, i.e. no stickiness at all. With
`maxHeight="20rem"` and the wrapper itself scrolled by 300px, the same
read was `16` before and `16` after.

Omitting `maxHeight` is a legitimate choice for a short table. It is only
a bug when you also expected the header to stay.

### `label`, and why it is usually absent

The component measures `scrollWidth`/`scrollHeight` against
`clientWidth`/`clientHeight` on mount and on resize, and only a wrapper
that is actually overflowing right now becomes keyboard-focusable. Pass
`label` when the table is genuinely expected to scroll — a bounded one, or
a wide one on a narrow screen. With `label`, that wrapper becomes a named
`region` landmark; without it, a scrollable wrapper is still focusable but
stays roleless, because an unnamed landmark is worse than no landmark.

```tsx
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from "@vaam-apps/ui";

<Table maxHeight="24rem" label="Delivery attempts">
  <TableHeader>
    <TableRow>
      <TableHead>Status</TableHead>
      <TableHead>Message</TableHead>
      <TableHead hideBelow="md">Provider</TableHead>
      <TableHead align="end">Cost</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {attempts.map((attempt) => (
      <TableRow key={attempt.id} selected={attempt.id === selectedId}>
        <TableCell>
          <DeliveryPill state={attempt.state} />
        </TableCell>
        <TableCell mono>{attempt.messageId}</TableCell>
        <TableCell hideBelow="md">{attempt.provider}</TableCell>
        <TableCell align="end">
          <Money amount={attempt.cost} currency="XAF" />
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
```

## `ValueTabs` / `ValueTabsList` / `ValueTabsTrigger` / `ValueTabsContent`

Underline tabs, addressed **by value rather than by index** — the panel a
tab shows does not change when someone reorders the list. There is no pill
or segmented variant; segmented controls are consumer furniture.

| Prop                               | Type                                     | Notes                                                                                           |
| ---------------------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `ValueTabs` `value`                | `string \| undefined`                    | Controlled.                                                                                     |
| `ValueTabs` `defaultValue`         | `string \| undefined`                    | Uncontrolled; falls back to the first trigger.                                                  |
| `ValueTabs` `onValueChange`        | `((value: string) => void) \| undefined` |                                                                                                 |
| `ValueTabsList` `className`        | `string`                                 | Lands on the tablist row — `gap-*`, `justify-*`, `border-b-*` belong here.                      |
| `ValueTabsList` `wrapperClassName` | `string`                                 | Lands on the horizontal scroller around the row.                                                |
| `ValueTabsTrigger` `value`         | `string`                                 | Read from the element tree, not inside the trigger.                                             |
| `ValueTabsContent` `value`         | `string`                                 | Kept for parity. **The real pairing is positional** — panels must be declared in trigger order. |

Note the explicit `| undefined` on the optional props. This package
compiles under `exactOptionalPropertyTypes`, where `value?: string` means
"you may omit the key", not "you may pass `undefined`" — so the ordinary
`const [tab, setTab] = useState<string>()` then `value={tab}` pattern
would be a type error without it.

```tsx
import {
  ValueTabs, ValueTabsList, ValueTabsTrigger, ValueTabsContent,
} from "@vaam-apps/ui";

<ValueTabs defaultValue="attempts">
  <ValueTabsList>
    <ValueTabsTrigger value="attempts">Attempts</ValueTabsTrigger>
    <ValueTabsTrigger value="payloads">Payloads</ValueTabsTrigger>
    <ValueTabsTrigger value="audit">Audit</ValueTabsTrigger>
  </ValueTabsList>
  <ValueTabsContent value="attempts">{attemptsTable}</ValueTabsContent>
  <ValueTabsContent value="payloads">{payloadInspector}</ValueTabsContent>
  <ValueTabsContent value="audit">{auditTrail}</ValueTabsContent>
</ValueTabs>
```

## `Pagination`

Previous/next paging with a position readout that does not lie.

| Prop                    | Type                        | Notes                                                                            |
| ----------------------- | --------------------------- | -------------------------------------------------------------------------------- |
| `onPrevious` / `onNext` | `(() => void) \| undefined` | Required keys, nullable values: `undefined` disables that direction.             |
| `position`              | `PaginationPosition`        | `{ kind: "offset", offset, pageSize, total }` or `{ kind: "cursor", count }`.    |
| `children`              | `React.ReactNode`           | Between the readout and the buttons — a page-size select, a "Newest first" note. |
| `label`                 | `string \| undefined`       | Default `"Pagination"`.                                                          |

The two `position` shapes are the point. `offset` renders `1–25 of 340`
and is only honest when the API really returns a total; `cursor` renders
`25 shown` and no page numbers, because a keyset-paged endpoint — which
most event-shaped endpoints are, since counting a large table per request
is the expensive part — has no honest page number to render. Inventing one
produces a "Page 3 of ?" that is wrong the moment a row is inserted.

The callbacks are required-but-nullable so a caller has to decide what the
boundary is, rather than getting a silently dead button by omission.

Pass `label` whenever a screen shows more than one pager — controls above
and below a table is the usual case. Two landmarks both called
"Pagination" is a real navigation defect: a screen-reader user listing
landmarks cannot tell which is which.

```tsx
import { Pagination } from "@vaam-apps/ui";

<Pagination
  position={{ kind: "cursor", count: attempts.length }}
  onPrevious={cursors.previous ? () => goTo(cursors.previous) : undefined}
  onNext={cursors.next ? () => goTo(cursors.next) : undefined}
  label="Delivery attempts, bottom"
/>
```

## `Separator`

A rule between two groups of content. `orientation` is `"horizontal"`
(default) or `"vertical"`; `decorative` defaults to `true`.

`decorative` is the whole API. `true` renders a `<div role="none">` — a
purely visual rule that assistive tech ignores, which is right when the
groups either side are already distinct (a card, a heading). `false`
renders a real `<hr>` with `aria-orientation`, for the case where the rule
is the *only* thing saying the content changed. It is an `<hr>` rather
than `role="separator"` on a `<div>` because the ARIA role is the
interactive, resizable-divider variant and wants `tabIndex` and
`aria-valuenow`; `<hr>` carries the static semantics natively.

## `SideNav` — three shapes, and the padding it cannot set for you

See [primitives-layout-sidenav-three-shapes.md](primitives-layout-sidenav-three-shapes.md).

## `ScreenStack` / `ScreenHeader`

See [primitives-layout-screenstack-screenheader.md](primitives-layout-screenstack-screenheader.md).

## `Badge`

See [primitives-layout-screenstack-screenheader.md](primitives-layout-screenstack-screenheader.md).

## `Progress` and `Spinner`

See [primitives-layout-screenstack-screenheader.md](primitives-layout-screenstack-screenheader.md).

## `Skeleton` / `SkeletonText`

See [primitives-layout-screenstack-screenheader.md](primitives-layout-screenstack-screenheader.md).

## Theming: `useTheme`, `ThemeSwitcher`, `setThemePreference`, `THEME_STORAGE_KEY`, `themeInitScript`

See [primitives-layout-screenstack-screenheader.md](primitives-layout-screenstack-screenheader.md).
