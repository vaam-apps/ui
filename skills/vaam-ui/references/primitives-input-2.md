# Input primitives (2)

There is **no success or warning button**: those hues belong to status, and a
borrowing button erodes the state language. There is **no tonal button**: M3 paints
it `secondary-container`, which Expressive rotates toward olive beside `success`.

- `variant`: `"primary" | "secondary" | "ghost" | "elevated" | "destructive"`,
  default `"primary"`
- `size`: `"sm" | "md" | "icon"`, default `"md"`

`elevated` is new with M3; a `ghost` label is `primary`-coloured now. Everything
else is `<button>`'s attributes, with the ref on the element. `ButtonVariant` and
`ButtonSize` are exported. **No `type` is set**, so a `Button` in a `<form>`
submits until you say `type="button"`.

The resting pill is **half the height**, as `rounded-(--btn-rest-radius)`, not
`rounded-full`: `rounded-full` is an infinite length and a radius springing from
infinity to 8px strobes round, square, round. Resizing with a height utility needs
a matching `rounded-[...]`; never `rounded-full` on a radius you animate.

`size="icon"` is **circular**, a library-wide convention: a circle acts on the
thing beside it, a rounded rectangle is a named action. It has no text, so it
needs `aria-label`.

There is no `asChild`. A link styled as a button uses the class string, keeping a
real anchor with middle-click and "copy link address":

Part 2 of `references/primitives-input.md`.
