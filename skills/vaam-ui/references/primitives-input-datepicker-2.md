# `DatePicker` and `DateRangePicker` (2)

**A pick is staged, then confirmed, at every width.** Tapping a day only moves the
pick. A range follows M3: the first tap sets the start, a tap on or after it sets
the end, and a tap before the start or on a whole range begins a new range.
`onValueChange` fires once, on OK (Save for a range). Cancel, Escape, a press
outside and the full-screen picker's close icon discard the pick. OK is disabled
until there is a date; a range needs only its start, and a lone start commits an
open-ended range (`{ from, to: undefined }`). Focus returns to the trigger.

**A press outside only closes the picker**, and is spent doing so: the page is
inert while open, so a button beside an open picker takes two presses. Inside a
`Dialog`, a `Drawer` or your own Radix dialog the same press, mouse or touch and
however long held, closes the picker and leaves the dialog open.

**`min` / `max` clamp navigation as well as selection**: arrows stop rather than
let the operator wander into an empty month, and out-of-bound days are disabled.

The trigger is a button, not an editable field: a text input that looks editable
and isn't is worse than a button that looks like a field. For typed entry use a
plain `<Input type="date">`.

Part 2 of `references/primitives-input-datepicker.md`.
