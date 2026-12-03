# Drawer — a side panel that keeps the list, and more

Part of the `vaam-ui` skill: read [SKILL.md](../SKILL.md) first. It continues [primitives-overlay.md](primitives-overlay.md).

## `Drawer` — a side panel that keeps the list

Generic parts: `Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerTitle`,
`DrawerDescription`, `DrawerClose`. Opinionated compositions:
`QuickDetailDrawer`, `MoreDetailDrawer`.

A drawer beats a dialog whenever the operator's place in a list is part of
the context — which, in a console, is most of the time. Reach for `Dialog`
when the decision is the whole task, and a drawer when the record is.

### The two opinionated ones

Both take the same props, and each has already made a decision for you:

```ts
interface DetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;                    // the drawer's accessible name — required
  description?: ReactNode;             // omitted, an sr-only fallback is still rendered
  children: ReactNode;                 // the scrollable body
  footer?: ReactNode;                  // a sticky action row
  className?: string;
}
```

- **`QuickDetailDrawer`** — a peek at one row. Narrow (`max-w-[440px]` at
  `md`+), **undimmed and non-modal**, so the list behind it stays legible,
  scrollable and clickable. Local state owns `open` (usually "which row id
  is selected"); losing it on refresh is expected, since reopening is one
  click. Read-mostly, one or two actions, nothing destructive.
- **`MoreDetailDrawer`** — the full record: every field, an edit form,
  destructive actions. Wide (`max-w-[680px]` at `md`+) and dimmed. The
  **caller is expected to own a shallow `?panel=<recordId>` route** so the
  panel survives a refresh and can be linked to; the component owns the
  weight, never the routing.

Both are M3 sheets: **no outline and no dividers** (regions are
separated by space), filled `surface-container-low`, at elevation level 1
(level 2 for the undimmed quick drawer, which has no scrim to set it off).
From 768px up they are a side sheet with 16px (`corner-large`) on the
leading edge only. Do not add a `border-*` through `className` to get the
old look back — a sheet set off by a hairline is the "not M3" this
replaced.

Below 768px both are a phone bottom sheet with M3's own shape: 28px top
corners (`rounded-t-sheet`, the `--radius-sheet` token — M3's corner for
sheets and dialogs only; do not put it on a card) and M3's 32×4 drag handle
(`on-surface-variant` at 40%), with 22px above it and 22px below. That handle used to be a 5px bar 8px from
the top, so the title row now sits about 19px lower than it did — worth
knowing if a screenshot test pins it. Below 640px a `Select` inside one
opens as a second sheet over it with the same corner and handle — or, if
it has a `SelectSearch`, as the full-screen search view over the whole
screen, not just the drawer. Between 640 and 767px the drawer is a sheet
but a `SelectContent` is still a dropdown (a docked search view if
searchable), and a `SelectDropdown` is a dropdown at every width.

One limitation to know before you pick the quick one for a background
task: `modal={false}` in vaul 1.1.2 removes the dim and the pointer
blocking, but Radix's focus trap and `aria-modal="true"` underneath it are
unconditional. So an undimmed quick drawer is still keyboard-trapped and
still announced as modal. That is the library's limitation, verified in
vaul's own source, not a gap left open on purpose.

```tsx
const [selected, setSelected] = useState<string | null>(null);
const [confirming, setConfirming] = useState(false);

<MoreDetailDrawer
  open={selected !== null}
  onOpenChange={(next) => {
    if (!next) { setSelected(null); setConfirming(false); }
  }}
  title="msg_01J8ZQ4M7X"
  description="Everything recorded for this message."
  footer={
    <Button type="button" size="sm" variant="destructive" onClick={() => setConfirming(true)}>
      Cancel message
    </Button>
  }
>
  {confirming ? (
    <InlineConfirm
      title="Cancel this message?"
      description="It has not been submitted to orange_cm yet. Cancelling is final."
      confirmLabel="Cancel message"
      onConfirm={cancelMessage}
      onCancel={() => setConfirming(false)}
    />
  ) : (
    <DetailList>…</DetailList>
  )}
</MoreDetailDrawer>
```

**Never open a `Dialog` from inside an open drawer.** vaul's content
mounts a trapped, document-level focus scope regardless of `modal`, and
Headless UI's dialog always portals to its own sibling root — so the trap
pulls focus straight back out of the portal and the confirmation never
becomes visible. That failure is exactly why `InlineConfirm` exists.
Render it *instead of* the drawer's body (and drop the drawer's `footer`,
since `InlineConfirm` brings its own action row).

That includes `SideNav`'s `accountSlot`: below 1280px it renders in the
toolbar's More sheet, which is a vaul drawer. A `ConfirmDialog` opened
from Sign out there was measured opening under the sheet's scrim, where a
click or a tap cannot reach its buttons (`primitives-layout.md`,
"`accountSlot` below 1280px — the More sheet").

### The generic composition

For a one-off drawer with no quick-vs-more distinction to encode.
`DrawerContent` is the same M3 side sheet as the two above: right edge,
`surface-container-low`, no border, 16px corners on the leading edge.
`DrawerTrigger` and `DrawerClose` are Radix-shaped here, not Headless
UI-shaped: they take **`asChild`**, not `as`.

```tsx
<Drawer direction="right">
  <DrawerTrigger asChild>
    <Button type="button" size="sm" variant="secondary">Open filters</Button>
  </DrawerTrigger>
  <DrawerContent className="p-5">
    <DrawerTitle>Filter deliveries</DrawerTitle>
    <DrawerDescription className="mt-1">
      Applies to the current provider only.
    </DrawerDescription>
    <div className="mt-auto flex justify-end pt-4">
      <DrawerClose asChild>
        <Button type="button" size="sm" variant="ghost">Close</Button>
      </DrawerClose>
    </div>
  </DrawerContent>
</Drawer>
```

`DrawerTitle` and `DrawerDescription` are not decoration — vaul renders
Radix's dialog content underneath, which warns in dev without a title, and
without a description `aria-describedby` points at nothing.

**Pass `direction="right"` if you keep `DrawerContent`'s default
placement.** `DrawerContent` is CSS-positioned at the right edge
(`inset-y-0 right-0`, `max-w-[560px]`), but vaul's `direction` prop
defaults to `"bottom"` and is what selects the open/close keyframes and
the drag axis. Left unset, a right-hand panel slides in vertically and
drags on the wrong axis. (This is a real mismatch: `drawer.tsx`'s
top-of-file comment claims the direction defaults to `"right"`, and vaul's
own types and the same file's later comment both say `"bottom"`.)

Do not render `DrawerPortal` or `DrawerOverlay` yourself — `DrawerContent`
renders both, and a second portal is the bug you get for trying.

**If you ever put `SideNav` inside a drawer:** vaul stamps
`will-change: transform` on the drawer, and that establishes a containing
block for `fixed` descendants. The nav's rails are portalled to
`document.body` precisely so this cannot reach them; if you hand-roll a
floating element, assume someone will wrap it in a drawer.

---

## `Popover` — anchored content next to its trigger

Parts: `Popover`, `PopoverTrigger`, `PopoverContent`.

Use it for a little more than a label: a filter form, a short explanation
with a link in it, a compact preview. Anything the reader might want to
click belongs here rather than in a `Tooltip`, which cannot hold
interactive content at all.

`PopoverTrigger` is polymorphic (`as={Button}`). `PopoverContent` defaults
to `anchor="bottom start"` and accepts Headless UI's full anchor value
(`"top end"`, an object with `gap`/`offset`, and so on). Because it is
anchored, the panel is **portalled** — which means, unlike `Tooltip`, a
scrolling ancestor cannot clip it.

```tsx
<Popover>
  <PopoverTrigger as={Button} type="button" variant="ghost" size="sm">
    Provider response
  </PopoverTrigger>
  <PopoverContent anchor="bottom end" className="max-w-[22rem]">
    <p className="text-body text-muted-foreground">
      orange_cm replied 409 insufficient_float at 14:02:11 UTC. The float was topped up
      at 14:40, so a requeue should now clear.
    </p>
  </PopoverContent>
</Popover>
```

---

## `DropdownMenu` — the actions on a row

Parts: `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`,
`DropdownMenuItem`, `DropdownMenuLinkItem`, `DropdownMenuCheckboxItem`,
`DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator`.

**`DropdownMenuItem` is a `<button>`; `DropdownMenuLinkItem` is an `<a>`.**
They render identically on purpose — the difference is only in what the
browser will let them do. A menu of *destinations* built from buttons
silently loses middle-click, ⌘-click, "open in new tab" and "copy link
address": four things people do with navigation without thinking, none of
which an `onClick` can be made to do, and none of which anyone files a bug
about. They just stop using the menu. **Commands get the button, places
get the link.**

```tsx
<DropdownMenu>
  <DropdownMenuTrigger as={Button} variant="secondary" size="sm">
    Actions
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>This message</DropdownMenuLabel>
    <DropdownMenuItem onClick={() => replay(messageId)}>Replay</DropdownMenuItem>
    <DropdownMenuItem onClick={() => copy(messageId)}>Copy id</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuLinkItem href={`/providers/orange_cm`}>
      Open provider
    </DropdownMenuLinkItem>
    <DropdownMenuLinkItem href={`/audit?message=${messageId}`} aria-current="page">
      Audit log
    </DropdownMenuLinkItem>
  </DropdownMenuContent>
</DropdownMenu>
```

`DropdownMenuCheckboxItem` is controlled by you — pass `checked`, handle
`onClick`. The menu stays open on click, which is what makes a column
toggle usable.

```tsx
<DropdownMenuGroup>
  {columns.map((key) => (
    <DropdownMenuCheckboxItem
      key={key}
      checked={visible[key]}
      onClick={() => setVisible((v) => ({ ...v, [key]: !v[key] }))}
    >
      {key}
    </DropdownMenuCheckboxItem>
  ))}
</DropdownMenuGroup>
```

**Its checked state lives in the accessible name, as an `sr-only`
", checked" after the label — not in `aria-checked`.** Headless UI's menu
item builds `role` into its own props and wins, so the element renders as
`role="menuitem"` no matter what is asked for; `aria-checked` is not
permitted on that role, so the earlier version was invalid ARIA that
reached assistive tech as nothing while reading in the source as handled.
Do not re-derive this and do not "fix" it back. It means a test should
match the row by regex (`{ name: /^cost/i }`), not by exact string.

Two more things worth knowing about the underlying menu: focus stays on
the menu container and moves an `aria-activedescendant` pointer, so
"which row is focused" is an attribute on the menu rather than
`document.activeElement`; and a long label is truncated one level in, with
the panel itself bounded at `max-w-[min(20rem,calc(100vw-2rem))]` so a
sentence-length item cannot make a menu wider than the screen edge leaves
room for.

`DropdownMenuLabel` is a plain non-interactive `<div>` — it deliberately
does not use Headless UI's heading, which throws unless it is inside a
section.

---

## `CommandMenu` — type-to-find

Parts: `CommandMenu`, `CommandMenuInput`, `CommandMenuList`,
`CommandMenuGroup`, `CommandMenuItem`, `CommandMenuEmpty`.

Built on cmdk, which owns the filtering, the keyboard navigation and the
ARIA. Note it is **not itself an overlay**: it renders in place, inside
whatever container you give it. Nothing here binds ⌘K and nothing here
opens it — the shortcut and the container are the application's decision.
Nothing in this package composes it into a `Dialog` either, so the ⌘K
palette shape is yours to wire and yours to check.

Useful props come straight from cmdk: `shouldFilter`, `filter`, `loop`,
`value`/`onValueChange` on `CommandMenu`; `value`, `keywords`, `onSelect`,
`disabled` on `CommandMenuItem`; `heading` on `CommandMenuGroup`.
`CommandMenuList` caps itself at `max-h-80` and scrolls.

```tsx
<CommandMenu loop>
  <CommandMenuInput placeholder="Search messages, routes, providers…" />
  <CommandMenuList>
    <CommandMenuEmpty>No results.</CommandMenuEmpty>
    <CommandMenuGroup heading="Go to">
      <CommandMenuItem onSelect={() => router.push("/messages")}>Messages</CommandMenuItem>
      <CommandMenuItem onSelect={() => router.push("/routes")}>Routes</CommandMenuItem>
      <CommandMenuItem
        keywords={["orange", "mtn", "provider"]}
        onSelect={() => router.push("/providers")}
      >
        Providers
      </CommandMenuItem>
    </CommandMenuGroup>
  </CommandMenuList>
</CommandMenu>
```

---
