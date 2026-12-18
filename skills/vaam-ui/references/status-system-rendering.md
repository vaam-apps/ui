# Rendering a status

- **`StatusPill`**: glyph and label, optionally the raw enum `literal` and a
  `detail` (error code, provider response). Its accessible name is built from
  its content, so `detail` is announced. `size` defaults to `"md"` (M3 chip, 32px
  loud, 14px label, 18px glyph). **Pass `size="sm"` in table rows**, or a column
  of loud pills makes those rows taller than quiet ones.
- **`StateChip`**: a state-toned chip for a word that is not a state machine.
  `size` defaults to `"md"` (28px); `"sm"` is for table cells.
- **`StateMark`**: the glyph alone, `aria-hidden`, when a nearby label says the
  word.

## Helpers

```ts
import { HUE_CLASSES, isQuietHue, isTerminalStatus } from "@vaam-apps/ui";
```

- **`isTerminalStatus(system, state)`**: is this state over? Takes the system
  *and* the key, not a `StatusMeta`. Reads `family`, so you can ask whether to
  keep polling, offer a retry or keep a row live without learning your own
  endings.
- **`isQuietHue(hue)`**: does this hue render with no fill? `neutral` and
  `success` are quiet: foreground only. You need it only when composing a hue
  onto a surface the library doesn't provide.
- **`HUE_CLASSES`**: the hue-to-class table (`fg`, `bg`, `border`). For a chart
  series or custom badge, take colours **from it**: a near-match reads as a
  distinction that isn't there.

If you write a `switch` over `StatusHue` to pick a colour, one of these is what
you wanted.
