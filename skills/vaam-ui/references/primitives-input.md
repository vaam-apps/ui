# Input primitives

Everything here imports from `@vaam-apps/ui`. Behaviour is Headless UI's
(focus, keyboard, ARIA); appearance is daisyUI plus this theme's tokens.
Merge your own classes with `cn()` — see the pitfalls page for what plain
concatenation does.

The recurring decision on this page is **bare control or wrapper**. The
library ships both for most of these, and the wrapper is not sugar: it is
the only version that associates the label, the hint and the error with
the control. A bare control plus a hand-written `<p>` is valid HTML that
reaches nobody.

## Button

M3 Expressive's common buttons: `primary` (M3 *filled*, the seed's
indigo), `secondary` (*outlined*), `ghost` (*text*), `elevated`
(*elevated*: a `primary` label on `surface-container-low` with a level-1
shadow), plus `destructive` (filled, in M3's `error` role). All are round
(full pill) at rest and square off while pressed — the M3 press morph. There
is deliberately **no success or warning button** — those hues belong to the
status system, and a button that borrows one erodes the state language on
every screen where both appear — and **no tonal button**: M3 paints it
`secondary-container`, which Expressive rotates toward olive at this seed,
next to `success`.

| Prop      | Type                                                                 | Default     |
| --------- | -------------------------------------------------------------------- | ----------- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "elevated" \| "destructive"` | `"primary"` |
| `size`    | `"sm" \| "md" \| "icon"`                                             | `"md"`      |

`elevated` is new with the M3 release; the other four kept their names and
changed only how they look (a `ghost` label is `primary`-coloured now, M3's
text button).

The resting pill is **half the button's height**, written
`rounded-(--btn-rest-radius)`, not `rounded-full`. That is deliberate and
it is why the press morph animates: `rounded-full` is an infinite length,
and a radius springing from infinity to 8px strobes round → square →
round instead of morphing. If you resize a `Button` with a height utility
rather than `size`, pass a matching `rounded-[…]` too; and never put
`rounded-full` on anything whose radius you then animate.

Everything else is `<button>`'s own attributes, and the ref lands on the
element. `ButtonVariant` and `ButtonSize` are exported if you need to
thread one through your own component. Note that no `type` is set for
you, so a `Button` inside a `<form>` is a submit button until you say
`type="button"`.

`size="icon"` is **circular**, not square, and that is a convention the
whole library follows: a circle reads as "acts on the thing beside it", a
rounded rectangle as "this is a named action". An icon-only button has no
text, so it needs `aria-label` — nothing else will name it.

There is no `asChild`. A link that must look like a button reaches for
the class string directly, which keeps the anchor a real anchor and keeps
middle-click and "copy link address" working:

```tsx
import { Button, buttonVariants } from "@vaam-apps/ui";

<div className="flex items-center gap-2">
  <Button onClick={retryPayout}>Retry payout</Button>
  <Button variant="secondary" size="sm" onClick={copyReference}>
    Copy reference
  </Button>
  <Button variant="destructive" onClick={cancelPayout}>
    Cancel payout
  </Button>
  <Button size="icon" aria-label="Refresh this payout" onClick={refetch}>
    <RefreshCw size={14} strokeWidth={1.5} />
  </Button>
  <a href="/payouts/p_01J8" className={buttonVariants({ variant: "ghost", size: "sm" })}>
    Open in full
  </a>
</div>
```

## Input and Textarea

Thin wrappers over `<input>` and `<textarea>`: every native attribute
passes through, refs forward to the element, and both are `w-full` by
default. They add two things — this theme's type and field styling, and a
danger-tone border and text colour under `aria-invalid`.

That last point is why you should not set the error colour yourself. Wrap
the control in a `FormField` with an `error`, and the invalid styling
follows from the same attribute a screen reader is reading.

```tsx
<Input id="payout-msisdn" inputMode="tel" defaultValue="+237650000000" />
<Textarea id="payout-note" rows={3} placeholder="Why this payout was held" />
```

**Shape.** Every field-shaped control — `Input`, `Textarea`,
`SelectTrigger`, `DatePickerTrigger` — rests almost circular and pulls its
corners in while focused, on M3 Expressive's spatial spring:

| Control                                 | At rest                         | Focused (compact / comfortable) |
| --------------------------------------- | ------------------------------- | ------------------------------- |
| `Input`, `SelectTrigger`, date triggers | a stadium: 20px / 28px radius   | 12px / 16px                     |
| `Textarea`                              | 28px (`corner-extra-large`)     | 12px / 16px                     |

A trigger keeps the focused shape while its popup is open
(`aria-expanded`), because focus has moved into the popup. The focus ring
is the field's `outline` and follows the radius on its own. Inline padding
is 16px. Both radii are custom properties on the daisyUI classes
(`--field-radius-rest`, `--field-radius-focus`) — override those on a
subtree rather than passing `rounded-*`, or the morph has nothing to move
between. Reduced motion is honoured globally.

## Label

A standalone `<label>` for the cases `FormField` does not cover — a
control inside a table cell, a filter bar where the label sits elsewhere
in the layout. It takes `<label>`'s own props; `htmlFor` is what makes it
work, and a `Label` without one associates with nothing.

```tsx
<Label htmlFor="filter-provider">Provider</Label>
```

Inside a `FormField` you never write this yourself — the component
renders it for you from the `label` prop.

## FormField and FieldError

`FormField` is the labelled-control shape: label, optional hint, the
control, optional error. It exists because the same three elements were
hand-assembled at 80 call sites in the console this library was extracted
from, with the error paragraph inlined 35 times and several labels
carrying no `htmlFor` at all.

```tsx
interface FormFieldProps {
  label: ReactNode;
  htmlFor: string;              // required — see below
  hint?: ReactNode;             // rendered between the label and the control
  error?: string | undefined;   // undefined renders no error element at all
  control?: "field" | "group";  // default "field"
  className?: string | undefined;
  children: ReactNode;
}
```

**What it actually wires.** It clones its single child control and adds
`aria-describedby` pointing at whichever of the hint and error exist (in
that order, space-joined, merged with any `aria-describedby` the child
already had), plus `aria-invalid` when there is an error. So the operator
tabbing into a bad field hears the label, then the hint, then the message
— and the `Input` picks up its danger border from the same attribute.

**`htmlFor` is required on purpose.** A `Label` with no `htmlFor` breaks
click-to-focus and screen-reader association silently; making the prop
required turns that into a compile error instead.

**The cloning has real limits, and they fail quietly.**

- Only a single valid element child is cloned. Text, `null`, an array of
  children, **and a fragment** all fall through untouched — a fragment
  passes `isValidElement`, so `<FormField error>{<><Input /><Adornment /></>}</FormField>`
  renders an error nothing points at. Put the extra element inside a
  wrapping component that forwards its props, or wire the ids yourself.
- A control from outside this library only honours the cloned props if it
  forwards unknown props to a DOM node. `Input` and `Textarea` do.
  `Select`, `DatePicker` and `DateRangePicker` declare them explicitly and
  forward them — which they did not always do, and the failure was a hint
  rendered with an id that nothing referenced.
- **A hint cannot reach a `Select`.** Headless UI's `ListboxButton` builds
  its own `aria-describedby` from an internal description context and lets
  its own props win, so a value handed down is overwritten with
  `undefined` before it reaches the DOM. A searchable `Select`'s trigger
  (Headless UI's combobox button) does the same. `aria-invalid` threads
  fine.
  There is a test pinning exactly what each control emits, so this will
  announce itself if it ever changes. Until then: put anything a `Select`
  user must read into the label, not the hint.

**`control="group"`** is for `RadioGroup` and `ChipSelect`. HTML's `for`
only associates with labelable elements, so pointing it at a `<div>` or a
`<fieldset>` is invalid *and* dangling — which is what one migration
shipped, four labels pointing at ids no element carried. In group mode no
`for` is emitted; the label gets a derived id and the group points back at
it with `aria-labelledby`. See the `RadioGroup`/`ChipSelect` example
below for the pairing.

**Hints are a person's sentence, and render italic.** The line the
library draws: if the string could be a template filling in a value the
system already has — a count, a ratio, an id — it is an emitted fact and
stays sans ("4 of 9 attempts delivered"). If a person decided a
constraint and wrote it out ("Three to eleven characters."), it is a
hint.

`FieldError` is the same red caption rendered standalone, for a form-level
message above the submit button or an error attached to a group rather
than one input. It is `role="alert"`, so it announces when it appears;
inside a `FormField` it also carries the id the control's
`aria-describedby` names, which is what makes a pre-existing error
readable to someone tabbing back in later.

```tsx
import { FieldError, FormField, Input } from "@vaam-apps/ui";

<form onSubmit={submit}>
  <FormField
    label="Sender ID"
    htmlFor="sender-id"
    hint="Three to eleven characters."
    error={errors.senderId?.message}
  >
    <Input id="sender-id" {...form.register("senderId")} />
  </FormField>

  {submitError !== undefined && <FieldError>{submitError}</FieldError>}
  <Button type="submit">Submit for review</Button>
</form>
```

## Select and its parts

See [primitives-input-select-and-its.md](primitives-input-select-and-its.md).

## Checkbox / CheckboxField, Switch / SwitchField

See [primitives-input-checkbox-checkboxfield-switch.md](primitives-input-checkbox-checkboxfield-switch.md).

## RadioGroup and ChipSelect

See [primitives-input-checkbox-checkboxfield-switch.md](primitives-input-checkbox-checkboxfield-switch.md).

## Calendar, DatePicker, DateRangePicker, and the ISO helpers

See [primitives-input-calendar-datepicker-daterangepicker.md](primitives-input-calendar-datepicker-daterangepicker.md).
