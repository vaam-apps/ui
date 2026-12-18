# `DatePicker` and `DateRangePicker`

A **compound component** shaped like `Select`: the root (`DatePicker` one date,
`DateRangePicker` a range) owns the value and every visible piece is a nested part
(`references/primitives-input-datepicker-parts.md`). The parts serve both roots.

```ts
interface DatePickerProps {
  value: IsoDate | undefined;
  onValueChange: (value: IsoDate | undefined) => void;
  min?: IsoDate | undefined;         // earliest selectable, inclusive
  max?: IsoDate | undefined;         // latest selectable, inclusive
  disabled?: boolean | undefined;
  "aria-describedby"?: string | undefined;
  "aria-invalid"?: boolean | undefined;
  children: ReactNode;
}
```

`DateRangePickerProps` is the same with `value: IsoDateRange | undefined`. A
half-finished range (`from` set, `to` open) is a value, not an error.
`aria-describedby` and `aria-invalid` are what `FormField` hands its child; the root
passes both to the trigger.

More: `references/primitives-input-datepicker-2.md`, `references/primitives-input-datepicker-3.md`.
