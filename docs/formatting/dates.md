# Dates

`DatePicker` and `DateRangePicker` are M3 date pickers on
`react-day-picker`, built as compound components like `Select`.

They exchange **`YYYY-MM-DD` strings, not `Date`**. A `Date` is an
instant; in another zone it is another calendar day, so a "today" filter
returns yesterday's rows for anyone west of the server. `Date` stays
inside.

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

`Calendar` is the bare, themed `DayPicker` for a different shell.
