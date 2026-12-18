# Dates: boundary rule, helpers and `Calendar` (2)

You need these only for something that uses Dates (a chart axis, a bare
`Calendar`). Application code holds the ISO string and passes it to the API.

## `Calendar`

The bare month grid for another shell: a filter panel, a sidebar, an always-visible
calendar. M3 date picker geometry: 40px round days in 48px cells, a 56px month row
with the arrows at its end, a range as a band between two filled ends, today as a
ring. Unlike the pickers it shows neighbouring months' days by default
(`showOutsideDays`). It is `react-day-picker` with every class from this system's
tokens; its own stylesheet is deliberately **not** imported, so no second theme can
drift from `theme.css`. `CalendarProps` is that library's props plus `className`.

**`selected` without `onSelect` is not a binding.** react-day-picker then manages
selection internally and treats `selected` as an initial value, so it looks
controlled and diverges on the first click. Pass both or neither. `Calendar` uses
Dates, so this is where `fromIsoDate` and `toIsoDate` earn their keep.

```tsx
import { Calendar, fromIsoDate, toIsoDate } from "@vaam-apps/ui";

<Calendar
  mode="single"
  selected={settledOn === undefined ? undefined : fromIsoDate(settledOn)}
  onSelect={(day) => setSettledOn(day === undefined ? undefined : toIsoDate(day))}
  defaultMonth={new Date(2026, 8, 1)}
/>
```

Part 2 of `references/primitives-input-calendar-datepicker-daterangepicker.md`.
