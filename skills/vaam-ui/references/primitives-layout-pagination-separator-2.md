# `Separator`

A rule between two groups. `orientation` is `"horizontal"` (default) or
`"vertical"`; `decorative` defaults to `true`.

`decorative` is the whole API. `true` renders `<div role="none">`, a visual rule
assistive tech ignores, right when the groups are already distinct (a card, a
heading). `false` renders a real `<hr>` with `aria-orientation`, for when the rule is
the *only* sign the content changed. It is `<hr>`, not `role="separator"` on a
`<div>`, because that role is the interactive resizable divider wanting `tabIndex`
and `aria-valuenow`; `<hr>` carries static semantics natively.

Part 2 of `references/primitives-layout-pagination-separator.md`.
