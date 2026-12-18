# One `aria-label="Primary"` landmark at every width

All three shapes are `<nav aria-label="Primary">` and exactly one is exposed at a width.
Up to 0.3.0 the in-flow `<nav>` lacked `display: none` below 1280px, an empty second
"Primary" landmark beside the rail that axe reported as `landmark-unique`. If you
suppressed it for `SideNav`, remove the suppression.

Don't pass `SideNav` a `className` that sets `display` (`flex`, `block`): it merges last
and replaces the `hidden` keeping the in-flow `<nav>` out of the accessibility tree
below 1280px. Width, height and position are fine.

Part 3 of `references/primitives-layout-sidenav-spacing.md`.
