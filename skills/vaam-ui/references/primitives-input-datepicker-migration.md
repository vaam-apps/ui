# Migrating the date picker from 0.2.x

The old `<DatePicker value onValueChange placeholder />` rendered everything. It is
gone, with no compatibility shim.

- **Nest the parts**: at least a `DatePickerTrigger` holding a `DatePickerValue`,
  and a `DatePickerContent`.
- **`placeholder`** moves to `<DatePickerValue placeholder>`. It no longer names the
  trigger (the old one repeated it in hidden text and announced an empty trigger
  twice). Outside a `FormField` give the trigger an `aria-label`.
- **`clearable`** (default `true`) becomes writing `<DatePickerClear />` in the
  trigger. **The default flipped:** no `DatePickerClear`, no clear button.
- **The clear button's name changed** from `Clear ${placeholder}` to "Clear the
  date" / "Clear the dates", or its own `aria-label`. Update tests that query it.
- **`className`** moves to `DatePickerTrigger`, or to the container for the panel.
- **`numberOfMonths`** on `DateRangePicker` is gone: two months docked, stacked
  full-screen.
- **A tap on a whole range starts a new one.** The old picker extended it from its
  start (a new start needed Clear), and its first tap was a one-day range; now it is
  a start with an open end until the second tap.
- **`onValueChange` fires on OK or Save only.** The old single picker committed on
  the first click and the old range on each click. Code that filtered live now
  filters once, on confirm.
- **Inside a `Drawer` it works.** The old calendar was portalled out, where no day
  was clickable.
