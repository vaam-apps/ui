# How money, dates and `cn()` work

The formatting helpers for money and dates, and the class-name helper. Moved from the README.

## Money

```tsx
import { formatMoney, Money } from "@vaam-apps/ui";

<Money amount={500_000} currency="XAF" />        // XAF 500,000
<Money amount="1250" currency="USD" />           // USD 12.50
formatMoney(1250, "KWD");                        // KWD 1.250
```

Amounts go in as an **integer count of minor units** — `number`,
`bigint`, or a digit string, so an `i64` from a backend survives the
trip. The decimal exponent comes from `Intl`, which knows every ISO 4217
currency including the three-decimal ones (`KWD`, `BHD`, `TND`) that
hand-written tables invariably forget. Scaling is string surgery, never
division, so a `bigint` or a digit string formats exactly at any size.

A `number` cannot make that promise past `Number.MAX_SAFE_INTEGER`, and
`formatMoney` throws rather than pretending otherwise. Not because every
such value has lost precision — `1e16` is exact — but because a `number`
no longer carries enough information to tell an exact value from one the
caller's arithmetic already rounded, and printing a figure that *looks*
exact is the one thing a money formatter must never do. A non-integer
throws too, rather than being silently rounded.

## Dates

`DatePicker` and `DateRangePicker` are M3's date pickers, built on
`react-day-picker` as compound components like `Select`. They exchange
**`YYYY-MM-DD` strings, not `Date` objects**. A `Date` is an
instant, and an instant rendered in another zone is a different calendar
day — which is how a filter for "today" quietly returns yesterday's rows
for anyone west of the server. `Date` is confined to the internals.

```tsx
const [range, setRange] = useState<IsoDateRange | undefined>();
<DateRangePicker value={range} onValueChange={setRange}>
  <DatePickerTrigger aria-label="Created between">
    <DatePickerValue placeholder="Any time" />
    <DatePickerClear />
  </DatePickerTrigger>
  <DatePickerContent />
</DateRangePicker>
```

`Calendar` is the bare, themed `DayPicker` if you need a different shell.

## `cn()`

`clsx` + `tailwind-merge`, extended so the later class wins for this
theme's own scales and for daisyUI's component modifiers:

```ts
cn("btn btn-primary", "btn-ghost");      // "btn btn-ghost"
cn("btn btn-primary", "btn-outline");    // both — orthogonal in daisyUI 5
cn("rounded-sm", "rounded-field");       // "rounded-field"
cn("text-caption", "text-danger-fg");    // both — size and colour
```

That last case is the one worth knowing about: stock `tailwind-merge`
classifies an unrecognised `text-*` value as a colour, so a custom font
size sitting beside a colour is silently deleted. The scale is registered
here so it is not.

## Related

- [Architecture](architecture/README.md) · [README](../README.md)
