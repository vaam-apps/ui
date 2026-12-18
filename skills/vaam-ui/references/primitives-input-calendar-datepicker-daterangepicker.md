# Dates: boundary rule, helpers and `Calendar`

Continues `references/primitives-input.md`.

- `references/primitives-input-datepicker.md`: `DatePicker`, `DateRangePicker`
- `references/primitives-input-datepicker-parts.md`: trigger, containers, chrome
- `references/primitives-input-datepicker-migration.md`: from 0.2.x

## The boundary rule

The pickers exchange **`YYYY-MM-DD` strings**, never date objects. The type is
`IsoDate` (an alias for `string`); a range is `IsoDateRange` (`{ from?: IsoDate;
to?: IsoDate }`, inclusive, an undefined end meaning open). A timestamp is an
*instant*, and an instant in another zone is a different calendar day: how a
"today" filter quietly returns yesterday's rows west of the server. Date objects
stay inside the pickers.

`toIsoDate` and `fromIsoDate` are the two crossings, and avoid UTC on purpose:

```ts
function toIsoDate(date: Date): IsoDate;
function fromIsoDate(iso: IsoDate): Date | undefined;
```

- `toIsoDate` reads the **local** year, month and day; formatting through UTC would
  shift the day for half the world.
- `fromIsoDate` parses to **local midnight** and returns `undefined` for any other
  shape. Not the built-in ISO parse, which is UTC midnight: in a negative-offset
  zone that is the previous day, so the wrong cell highlights.

More: `references/primitives-input-calendar-datepicker-daterangepicker-2.md`.
