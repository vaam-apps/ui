# Overlays

Everything that appears over a screen: dialogs, drawers, popovers, menus,
the command palette, tooltips and toasts. All import from
`@vaam-apps/ui`.

The hard part is not the props. It is that six of these can carry the
same content, and choosing the wrong one costs the operator something
specific — a lost place in a list, a confirmation they stopped reading
months ago, a message that expired while they were looking at a payload.

## Choosing one

| The operator is…                                                                | Use                 | Not                                             |
| ------------------------------------------------------------------------------- | ------------------- | ----------------------------------------------- |
| deciding something irreversible, and must stop                                  | `ConfirmDialog`     | a toast                                         |
| confirming a row-level action                                                   | `InlineConfirm`     | `ConfirmDialog`                                 |
| confirming something **inside an open drawer**                                  | `InlineConfirm`     | a nested `Dialog` — it does not work, see below |
| reading one record's headline without leaving the list                          | `QuickDetailDrawer` | `Dialog`                                        |
| working through a whole record — every field, an edit form, destructive actions | `MoreDetailDrawer`  | `Dialog`                                        |
| taking one focused action with a form in it                                     | `Dialog`            | a drawer                                        |
| picking from a short list of actions on a row                                   | `DropdownMenu`      | `Popover`                                       |
| reading a little extra anchored content, possibly interactive                   | `Popover`           | `Tooltip`                                       |
| reading a one-line gloss on a label                                             | `Tooltip`           | `Popover`                                       |
| jumping somewhere by typing                                                     | `CommandMenu`       | `DropdownMenu`                                  |
| being told something already finished                                           | `toast`             | anything modal                                  |

Two rules that cut most of the wrong answers:

- **A modal is an interruption, and an interruption that appears every
  time is one people learn to dismiss unread.** `ConfirmDialog`'s own
  source says so outright: reserve it for actions that are expensive and
  hard to reverse, and let `InlineConfirm` handle the rest.
- **Anything the operator must act on is never a toast.** A toast expires
  on a timer (4s by default, capped at four on screen); a message that
  expires while someone is reading a payload is a message that was never
  delivered. Toasts are for "copied", "requeued", "saved".

---

## `Dialog` — a modal for one focused decision

Parts: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogFullScreen`,
`DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogActions`,
`DialogClose`.

It is a **compound component**, like `Select`: `Dialog` owns the open
state, and everything visible is a part you nest inside it. You pick the
*presentation* by the container part; the other parts are the same in
both.

`Dialog` itself is a context provider, not a rendered element — it holds
the open state so that both shapes work: uncontrolled, driven by a
`DialogTrigger` rendered in place, or fully controlled from the screen's
own state.

```ts
interface DialogProps {
  open?: boolean | undefined;          // controlled
  defaultOpen?: boolean | undefined;   // uncontrolled
  onOpenChange?: ((open: boolean) => void) | undefined;
  children: ReactNode;
}
```

The `| undefined` on each is deliberate: this package compiles under
`exactOptionalPropertyTypes`, where a bare `open?: boolean` would reject
`open={maybeUndefined}`. Yours can pass it.

### The container — pick one

- **`DialogContent`** — M3's basic dialog at every width: centred, 28px
  corners, 560px wide where there is room (the screen less 16px each side
  on a phone), on `surface-3`. Use it for anything short: a confirmation,
  a few fields.
- **`DialogFullScreen`** — M3's full-screen dialog **below 640px**, the
  same basic dialog from 640px up. Use it for a long or form-heavy dialog
  a phone should give the whole screen. Below 640px: a 64px top bar leads
  with a close icon and carries your `DialogActions` trailing, and a
  `DialogClose` among the actions is hidden (the close icon is that
  action). Chosen by CSS media query, so it server-renders correctly.

`className` on either lands on the panel, and it is the only prop they
take besides `children` — the parts carry nothing DOM-only, so a native
implementation can share them. The panel is bounded at `max-h-[85vh]`
(full height when full-screen) and scrolls internally.

**Inside a dialog, surfaces step up one.** The panel is `surface-3`, which
is also this library's hover and selected fill — so everything inside it
reads `surface-1` as `surface-2`, `surface-2` as `surface-3`, and
`surface-3` as a `surface-4` half a step on (lighter in the dark theme,
darker in the light one — as far as text contrast allows). A `RadioGroup`'s checked
row, a table's hover, a switch track keep their meaning without you doing
anything. Do not compensate with your own fills. (Full-screen on a phone
the panel is the page's own ground, and nothing shifts.)

### The parts

- **`DialogHeader`** — holds `DialogTitle` and `DialogDescription`, pinned
  to the top of the visible panel while a long body scrolls.
- **`DialogTitle`** — the headline and the dialog's accessible name.
  Always include it.
- **`DialogDescription`** — the supporting text, what `aria-describedby`
  points at.
- **`DialogActions`** — the dialog's buttons, end-aligned, pinned to the
  bottom of the visible panel (in the full-screen bar below 640px). Put the
  dismissing one in as a `DialogClose`, so the full-screen dialog knows to
  hide it. Write it as a direct part of the container — inside your own
  `relative` (or otherwise positioned) wrapper it never reaches the bar.
  The bar holds **one short confirming action**, as M3's does. More fit —
  three short labels at 320px — but they crowd the bar, and a long label
  leaves little room for another. **Renamed from
  `DialogFooter` in 0.3.0** — same place, same children.
- **`DialogClose`** — closes the dialog, two ways:
  - **Bare** (`<DialogClose />`, no children, no `as`): the close icon.
    Every dialog renders one already — the ✕ in the top-right corner, or
    the bar's leading close icon when full-screen. Written as a **direct
    part** of `DialogContent`/`DialogFullScreen` (or inside a fragment
    there), it *replaces* that icon — the way to change its `aria-label`
    (default "Close"). Written anywhere else — inside `DialogActions`, the
    header, your own element — it is an extra ✕ icon button where you put
    it, and the corner icon stays.
  - **With children or `as`**: closes on click and renders what you give
    it, e.g. `<DialogClose as={Button} variant="ghost">Cancel</DialogClose>`.

`DialogTrigger` and `DialogClose` are polymorphic — `as={Button}` rather
than Radix's old `asChild`. Both set `type="button"` unless `as` is an
intrinsic tag that is not a button (`"a"`, `"div"`), so neither submits a
surrounding `<form>`; pass `type="submit"` yourself if you want that.

```tsx
<Dialog>
  <DialogTrigger as={Button} variant="secondary" size="sm">
    Requeue payout
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>Requeue payout pay_01J8ZQ4M?</DialogTitle>
      <DialogDescription>
        The provider returned insufficient_float at 14:02 UTC. Requeuing submits the
        same amount to the same account — it does not create a second payout.
      </DialogDescription>
    </DialogHeader>

    <DetailList>
      <DetailRow label="Amount" value={<Money amountMinor={4500000} currency="XAF" />} />
      <DetailRow label="Provider" value="orange_cm" />
    </DetailList>

    <DialogActions>
      <DialogClose as={Button} variant="ghost" size="sm">
        Cancel
      </DialogClose>
      <Button type="button" size="sm" onClick={requeue}>
        Requeue
      </Button>
    </DialogActions>
  </DialogContent>
</Dialog>
```

A form a phone should give the whole screen — the same parts inside
`DialogFullScreen`, the submit button pointing at the form with `form=`:

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogFullScreen>
    <DialogHeader>
      <DialogTitle>New webhook endpoint</DialogTitle>
      <DialogDescription>The signing secret is shown once, after creation.</DialogDescription>
    </DialogHeader>
    <form id="create-endpoint" onSubmit={create}>{/* FormFields */}</form>
    <DialogActions>
      <DialogClose as={Button} variant="ghost" size="sm">Cancel</DialogClose>
      <Button type="submit" form="create-endpoint" size="sm">Create</Button>
    </DialogActions>
  </DialogFullScreen>
</Dialog>
```

**Migrating from 0.2.x:**

- Rename `DialogFooter` to `DialogActions`.
- Write a Cancel button as `<DialogClose as={Button} variant="ghost">`
  rather than a `Button` whose `onClick` closes the dialog — that is how the
  full-screen dialog knows to hide it. If your Cancel also ran logic, keep
  it as `onClick` on the `DialogClose`: it runs, then the dialog closes; do
  not *also* call your close handler there, or it runs twice. A button that
  must stay visible in the full-screen bar ("I've saved it — close") stays
  a plain `Button`.
- The panel is now M3's: 28px corners, `surface-3`, 560px wide by default
  (was 480px; `ConfirmDialog` was 384px), a 1px ring instead of a border,
  and it fades in without scaling. A `max-w-*` you pass in `className`
  still wins over the default: drop `max-w-[560px]` (now the default), and
  decide for any other width (`max-w-[480px]`, `max-w-sm`) whether you
  still want it.
- Type and spacing change: `DialogTitle` is 20px (was 16px), 16px above
  the description (was 4px); with a mouse the padding is 20px (was 24px)
  and the buttons sit 16px under the text.
- The parts take `className` and `children` only; any other attribute you
  passed to `DialogContent`, `DialogHeader` or `DialogFooter` is dropped.
- Consider `DialogFullScreen` for your long, form-heavy dialogs.

**You do not have to solve tall content.** `DialogHeader` and
`DialogActions` are `sticky`, pinned to the visible panel while the body
scrolls between them, and the close icon is a sibling of the scrollport
rather than inside it, so it never travels out of view. Do not add your
own `overflow-y-auto`; putting it on the panel is the exact bug this
layout was built to avoid.

A `Select` inside a dialog works: its dropdown floats over the panel
rather than being clipped by it — on the panel's own material, told apart
by its border and shadow, the way a sheet opened over a sheet is the same
material as the one under it — and on a phone its sheet opens over the
dialog.

---

## `ConfirmDialog` — the yes/no worth interrupting someone over

A composition over `Dialog`, so nothing above needs repeating.

```ts
interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description: ReactNode;             // say "this cannot be undone" if it cannot
  confirmLabel: string;               // names the action; never "OK"
  cancelLabel?: string;               // default "Cancel"
  tone?: "default" | "destructive";
  onConfirm: () => void;
  busy?: boolean;                     // both buttons disabled, confirm shows a Spinner
  children?: ReactNode;               // rendered above the buttons — a failed attempt's message
}
```

```tsx
const [open, setOpen] = useState(false);
const [busy, setBusy] = useState(false);
const [error, setError] = useState<string | null>(null);

<ConfirmDialog
  open={open}
  onOpenChange={setOpen}
  tone="destructive"
  title="Delete this webhook endpoint?"
  description="The 3 attempts still queued against it are abandoned. This cannot be undone."
  confirmLabel="Delete endpoint"
  busy={busy}
  onConfirm={async () => {
    setBusy(true);
    const result = await deleteEndpoint(endpointId);
    setBusy(false);
    if (result.ok) setOpen(false);
    else setError(result.message);
  }}
>
  {error !== null && <p className="text-body text-state-danger-fg">{error}</p>}
</ConfirmDialog>
```

**The caller closes it, and that is the design.** `onConfirm` returning
does not close the dialog and `busy` is a prop rather than internal state,
so that a failed write leaves the dialog open with its context intact. A
self-closing confirm reports its failure through a toast, on a screen the
operator has already been returned to — which is where error messages go
to be missed.

---

## `Drawer` — a side panel that keeps the list

See [primitives-overlay-drawer-a-side.md](primitives-overlay-drawer-a-side.md).

## `Popover` — anchored content next to its trigger

See [primitives-overlay-drawer-a-side.md](primitives-overlay-drawer-a-side.md).

## `DropdownMenu` — the actions on a row

See [primitives-overlay-drawer-a-side.md](primitives-overlay-drawer-a-side.md).

## `CommandMenu` — type-to-find

See [primitives-overlay-drawer-a-side.md](primitives-overlay-drawer-a-side.md).

## `Tooltip` — one line of plain text

See [primitives-overlay-tooltip-one-line.md](primitives-overlay-tooltip-one-line.md).

## Toasts — `toast`, `dismissToast`, `Toaster`

See [primitives-overlay-tooltip-one-line.md](primitives-overlay-tooltip-one-line.md).

## `InlineConfirm` — the confirmation that is not an overlay

See [primitives-overlay-tooltip-one-line.md](primitives-overlay-tooltip-one-line.md).
