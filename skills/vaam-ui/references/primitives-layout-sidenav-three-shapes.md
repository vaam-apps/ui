# SideNav — three shapes, and the padding it cannot set for you

Part of the `vaam-ui` skill: read [SKILL.md](../SKILL.md) first. It continues [primitives-layout.md](primitives-layout.md).

## `SideNav` — three shapes, and the padding it cannot set for you

The console's primary navigation, built from data. It owns no routes: the
caller passes items and the current path, resolved by its own router.

```ts
interface NavItem { label: string; href: string; icon: ComponentType<{ size?: number }> }
interface NavGroup { label: string; items: NavItem[] }
```

| Prop             | Type                                                                                            | Notes                                                                                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `topItem`        | `NavItem`                                                                                       | Flat, ungrouped, always first — the dashboard row.                                                                                                                    |
| `groups`         | `NavGroup[]`                                                                                    | Section header plus rows. Headers show only in the sidebar.                                                                                                           |
| `footerItems`    | `NavItem[]`                                                                                     | De-emphasised utility rows. Administrivia, not content.                                                                                                               |
| `currentPath`    | `string`                                                                                        | A plain string — this package has no router dependency. Active means equal, or a path prefix followed by `/`.                                                         |
| `accountSlot`    | `React.ReactNode`                                                                               | Rendered as-is; never built here. In the sidebar under the footer rows; below 1280px (or `collapsed`), in the sheet the toolbar's **More** control opens — see below. |
| `smallScreen`    | `"floating" \| "off-canvas" \| undefined`                                                       | Default `"floating"`.                                                                                                                                                 |
| `collapsed`      | `boolean \| undefined`                                                                          | Turns the sidebar back into the rail.                                                                                                                                 |
| `toolbarVariant` | `"standard" \| "vibrant" \| undefined` (the two values are exported as `SideNavToolbarVariant`) | Default `"standard"`. Which M3 floating-toolbar colour scheme the rails wear; the sidebar ignores it.                                                                 |

### The three shapes

- **Below 640px** — M3 Expressive's horizontal floating toolbar along the
  bottom, 64px tall and 16px off the edge: four destinations and an
  overflow menu for the rest. Four is a width measurement, not a taste
  one: the current page's 64px pill, four 48px targets, four 4px gaps and
  16px of padding come to 288px, about 43px clear of each edge on a 375px
  phone. A 64px column down the side of that phone would be 17% of the
  width, permanently, in the thumb's dead zone — so the toolbar turns
  rather than shrinks. The overflow rows are real anchors, so
  middle-click and ⌘-click still work on them. With an `accountSlot`
  the last control is **More** instead, and opens a bottom sheet — see
  "`accountSlot` below 1280px" below.
- **640–1279px** — M3's vertical floating toolbar, 64px wide, 16px from
  the left edge, vertically centred. Labels come from a native `title` on
  hover, and from `sr-only` text for a screen reader. (A CSS tooltip
  cannot work here: the rail is a scroll container and clips its own
  bubble — measured at 1100px, the label painted from 32px to 115px
  inside a 40px-wide clip box, so no label ever appeared.)
- **1280px and up** — the full sidebar, with labels and group headers, in
  flow. With `collapsed`, this band uses the floating rail instead.

### The rails are M3's floating toolbar

Both rails are Material 3 Expressive's floating toolbar, with androidx's
own numbers (`FloatingToolbarTokens.kt`): 64px across, fully round, 8px
padding, 4px between items, 16px from the screen edge (plus the safe
area at the bottom). Every item is a 48×48 target around a 40px round
container with a 24px icon, and the **current page is a filled pill 64px
long** on the toolbar's own axis. No border, no blur and **no shadow**
— androidx ships it at elevation level 0, and so does this — so the
bar's fill is the only thing separating it from what scrolls under it.

`toolbarVariant` picks M3's two schemes:

- `"standard"` (default) — a `surface-2` bar, muted icons, the current
  page as a filled `primary` pill. Quiet — and its fill is `surface-2`,
  the same as `Card` and `StatTile` in both themes, so over those its
  edge disappears (same colour, no shadow). If your screen scrolls cards
  or stat tiles under the bar, use `"vibrant"`.
- `"vibrant"` — M3's `primary-container` bar with `on-primary-container`
  icons, the current page cut out in `surface-2`. Loud, and its edge holds
  over every surface — though in dark it is a near neighbour of a filled
  `primary` control (a primary `Button`), which Expressive draws within a
  few tones of it.

The bottom toolbar hides itself while any `Select` is open below 640px
(a sheet, a full-screen search view, or a `SelectDropdown`), so the popup
is never drawn under it whatever stacking context the `Select` sits in.
The vertical toolbar does the same while a `SelectModal` is open, at any
width.

Neither is a hue, on purpose — a tinted bar would read as a status. Do
not restyle the rails with a status colour to make them "pop"; use
`toolbarVariant="vibrant"`.

Icons are rendered at `size={24}` in the rails (16 in the sidebar), so a
`NavItem.icon` must honour its `size` prop — every Feather icon does.
Footer items are no longer dimmed in the rails; the divider above them is
what separates them now.

**Anything you pin beside the bottom toolbar must clear its width.**
With four slots and the overflow control it is 288px wide, centred — at
375px it starts 43.5px from the left, at 360px 36px. A
`fixed bottom-3 left-3` button of your own will touch or overlap it. If
that button exists to reach the account block — sign out, the theme, who
is signed in — delete it and pass that markup as `accountSlot`: the
toolbar carries it now (next section). Anything else goes above the
toolbar (`bottom-24`).

### `accountSlot` below 1280px — the More sheet

In the default `smallScreen="floating"` mode, `accountSlot` is reachable
at every width. Wherever a floating toolbar is the navigation — below
1280px, and at every width when `collapsed` — the toolbar ends in a
**More** control that opens an M3 modal sheet with the account block in
it, rendered as-is:

- **Phone bar (below 640px)** — a bottom sheet: the destinations that did
  not fit in the bar, the footer items, then `accountSlot`. The control
  appears whenever there is overflow **or** an `accountSlot`, so a nav
  with four or fewer destinations gains it too (the bar is then at most
  288px wide, like any bar with an overflow).
- **Vertical rail (640–1279px, or `collapsed`)** — a modal navigation
  drawer from the left edge, 360px wide and full height: every
  destination labelled under its group header, the footer items, then
  `accountSlot`. The control is the rail's last item, under the footer
  rows.
- **Sidebar (1280px and up)** — unchanged: `accountSlot` renders under
  the footer rows, in flow, and no More control is showing.

Both sheets are modal: focus moves onto the sheet when it opens and stays
inside it, Escape or a tap on the scrim closes it, and focus returns to
More. A `Select` inside `accountSlot` closes on its own without closing
the sheet. Following a destination with a plain click closes the sheet.

What this means for your app:

- **Do not build your own floating account chrome** — a "Menu" pill, a
  `fixed` avatar button, a drawer that exists only to reach Sign out below
  1280px. Pass the markup as `accountSlot` and delete the rest. Pass it at
  every width, not only when your own code thinks the sidebar is showing.
- **Without an `accountSlot` nothing changes.** The phone bar's overflow
  stays a dropdown menu of links named "More destinations", and the
  vertical rail gains no control. A `role="menu"` may only hold menu
  items, which is why the account block needs a sheet at all. `false`,
  `true` and `""` count as no `accountSlot`, so
  `accountSlot={signedIn && <Account />}` is safe.
- **Confirm with `InlineConfirm`, never a `Dialog`, inside the account
  block.** Below 1280px it renders in a modal drawer, so the drawer rule
  in `primitives-overlay.md` applies: a `ConfirmDialog` behind Sign out
  opens under the sheet's scrim, where a click or a tap cannot reach it
  (only the keyboard can). `Select`, `DatePicker` and `RadioGroup` work
  in the sheet.
- **The control's accessible name** is "More" when it opens the sheet and
  "More destinations" when it opens the menu. An end-to-end test that
  clicks "More destinations" on a page that passes `accountSlot` must
  click "More" instead, and expect a `dialog` rather than a `menu`.
- **`accountSlot` can be mounted twice at once.** While a sheet is open,
  the sidebar's copy stays in the DOM under `display: none`. Do not put a
  hard-coded `id` in it; use `useId`. The two copies do not share
  component state, and the sheet's copy mounts when the sheet opens and
  unmounts when it closes, so `useState` inside the slot starts over on
  every open. Keep anything that must survive (the theme, the session)
  in a store.
- **The hidden copy comes first in the DOM.** Below 1280px, and at every
  width when `collapsed`, the sidebar's copy is still there under
  `display: none`, before the sheet's. A test
  that finds the account block by its text (`cy.contains(email)`,
  `getByText(email)`) finds the hidden one first, or two with the sheet
  open. Scope the query to the sheet:
  `getByRole("dialog", { name: "More" })`.
- The sheet carries `data-side-nav-sheet="bottom"` or `"side"`, the
  account block's wrapper `data-side-nav-account`, and the control
  `data-side-nav-more` — stable hooks for tests, because like the rails
  they are portalled to `document.body`.

### Only the sidebar takes space out of the page

Both rails are `position: fixed` and portalled to `document.body`. That is
deliberate — a `fixed` element's containing block is any ancestor with a
`transform`, `filter`, `backdrop-filter`, `contain` or
`will-change: transform`, and this package's own `Drawer` is exactly that
(vaul stamps `will-change: transform` on every drawer unconditionally), so
a rail mounted inside one used to re-anchor to the drawer instead of the
viewport. Portalling makes that impossible.

The consequence is the thing integrators get wrong: **a portalled `fixed`
rail cannot reserve its own space, so the content column's padding is
yours to set.** Nothing errors when you forget. The screen just has a rail
sitting on top of its first column of text, or a last table row hidden
under the bottom pill.

What to reserve, from the toolbar's own geometry: the vertical toolbar
occupies the leftmost 80px (16px inset plus 64px wide), so a left pad of
96px (`pl-24`) leaves a 16px gutter. The bottom toolbar is 64px tall, 16px
off the bottom — 80px, so `pb-24` clears it with 16px to spare. The
bottom offset also adds `env(safe-area-inset-bottom)`: that is 0 unless
your page opts into `viewport-fit=cover`, and if it does (an iPhone with a
home indicator adds about 34px), use
`pb-[calc(6rem+env(safe-area-inset-bottom))]` instead. Below
640px there is no rail on the left at all, and above 1279px (uncollapsed)
the sidebar is in flow and needs no gutter.

**If your screen still says `sm:pl-20`, change it to `sm:pl-24`.** That
was right for the old 52px rail; the M3 toolbar ends at exactly 80px, so
`pl-20` now puts your content flush against it.

```tsx
import { SideNav, ScreenStack, ScreenHeader } from "@vaam-apps/ui";

<div className="flex min-h-dvh">
  <SideNav
    topItem={{ label: "Dashboard", href: "/", icon: LayoutDashboard }}
    groups={[
      { label: "Messaging", items: [
        { label: "Messages", href: "/messages", icon: MessageSquare },
        { label: "Routes", href: "/routes", icon: Waypoints },
      ] },
      { label: "Providers", items: [
        { label: "Providers", href: "/providers", icon: Server },
      ] },
    ]}
    footerItems={[{ label: "Settings", href: "/settings", icon: Settings }]}
    currentPath={pathname}
    accountSlot={<AccountRow />}
  />

  {/* The rails float over this column. These paddings are the caller's job. */}
  <main className="min-w-0 flex-1 overflow-y-auto p-6 pb-24 sm:pb-6 sm:pl-24 xl:pl-6">
    <ScreenStack>{children}</ScreenStack>
  </main>
</div>
```

If you pass `collapsed`, the sidebar never renders and the rail is the
navigation at every width from 640px up — so keep the left gutter at `xl`
too (`sm:pl-24` with no `xl:pl-6` override) for as long as the preference
is on. `collapsed` is a JS boolean rather than a breakpoint because it is
a preference the caller owns, persists, and usually puts a toggle beside.

`smallScreen="off-canvas"` is the opt-out: it mounts a full-label,
in-flow accordion tree below 1024px for a caller who already owns a drawer
and wants this component to fill it rather than float over it. In that
mode every band is in flow, `collapsed` is ignored, and no rail is
mounted at all.

One SSR note: everything except the floating rails is in the
server-rendered HTML — the sidebar, and the whole off-canvas tree. The
rails cannot be, because a portal needs a `document`, so they mount
after hydration.

### One `aria-label="Primary"` landmark at every width

All three shapes are `<nav aria-label="Primary">`, and exactly one is
exposed to assistive technology at any width. Up to and including 0.3.0
that was false below 1280px: the in-flow `<nav>` had no `display: none`
there, so it was an empty, zero-width second "Primary" landmark beside
the rail, and axe reported `landmark-unique`
([vaam-apps/ui#16](https://github.com/vaam-apps/ui/issues/16)). If your
app suppressed `landmark-unique` on a shell story or page because of
`SideNav`, remove the suppression once you are on the fixed version.

Do not pass `SideNav` a `className` that sets `display` (`flex`,
`block`). It is merged last and replaces the `hidden` that keeps the
in-flow `<nav>` out of the accessibility tree below 1280px, which brings
the second landmark back. Width, height and position classes are fine.
