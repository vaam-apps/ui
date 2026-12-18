# I wrapped SideNav in a drawer and the rail jumped

`transform`, `filter`, `backdrop-filter`, `contain` and `will-change: transform`
each make a containing block for `fixed` descendants, and the drawer sets
`will-change: transform` on every drawer. The rails portal to `document.body` so
this can't happen. If you build a floating element yourself, assume a consumer
wraps you in a drawer.

Part 2 of `references/pitfalls-layout.md`.
