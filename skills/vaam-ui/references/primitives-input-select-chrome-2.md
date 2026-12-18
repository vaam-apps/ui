# Behaviour you get free

Escape, a tap on the dimmed page, the back arrow, a handle drag or picking an
option closes it and returns focus to the trigger. Inside a drawer these close the
`Select` alone; the next Escape closes the drawer. While a searchable popup is open
the rest of the page is inert and doesn't scroll (inside a `Dialog` or `Drawer`
too), restored on close, even when your `onValueChange` closes the dialog around it.
`SideNav`'s bottom toolbar hides while any `Select` is open below 640px, and its
vertical toolbar while a `SelectModal` is open.

## Known limit

The full-screen search view is `100dvh`, and neither iOS Safari nor Android Chrome
(by default) shrinks `dvh` for the keyboard, which overlays the page. The last
results can sit under the keyboard until it is dismissed.

Part 2 of `references/primitives-input-select-chrome.md`.
