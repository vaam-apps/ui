# `DatePicker` and `DateRangePicker` (3)

```tsx
import {
  DatePicker, DatePickerClear, DatePickerContent, DatePickerTrigger,
  DatePickerValue, DateRangePicker, FormField, type IsoDate, type IsoDateRange,
} from "@vaam-apps/ui";

const [settledOn, setSettledOn] = useState<IsoDate | undefined>();
const [attemptWindow, setAttemptWindow] = useState<IsoDateRange | undefined>({
  from: "2026-09-03",
  to: "2026-09-14",
});

<FormField label="Settlement date" htmlFor="settled-on">
  <DatePicker value={settledOn} onValueChange={setSettledOn} min="2026-09-01" max="2026-09-30">
    <DatePickerTrigger id="settled-on">
      <DatePickerValue placeholder="A day in September" />
      <DatePickerClear />
    </DatePickerTrigger>
    <DatePickerContent />
  </DatePicker>
</FormField>

<DateRangePicker value={attemptWindow} onValueChange={setAttemptWindow}>
  <DatePickerTrigger aria-label="Attempt window">
    <DatePickerValue placeholder="Any time" />
    <DatePickerClear />
  </DatePickerTrigger>
  <DatePickerContent />
</DateRangePicker>
```

Part 3 of `references/primitives-input-datepicker.md`.
