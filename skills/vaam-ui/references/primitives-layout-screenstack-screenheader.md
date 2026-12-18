# `ScreenStack`, `ScreenHeader`, `Badge`

Continues `references/primitives-layout.md`.

## `ScreenStack` and `ScreenHeader`

The page scaffold. `ScreenStack` is the vertical rhythm sections compose into: a
`gap-6` flex column with `min-w-0`. That `min-w-0` is load-bearing: a flex item
defaults to `min-width: auto`, so one wide child (a table with a long id column, a
`<pre>` of an unwrapped payload) pushes the screen wider than the viewport instead of
scrolling in its own box. That is "the page scrolls sideways and nobody can see why",
fixed once here.

`ScreenHeader` takes `title` and an optional `description` and renders the screen's one
`<h1>` plus a description clamped to two lines. The clamp is the decision: documented as
one line, a header that grows to five pushes content off the fold on the screens whose
author wrote the longest prose. The full text stays in the DOM.

```tsx
<ScreenStack>
  <ScreenHeader
    title="Routes"
    description="Which provider carries which traffic, and why that one won."
  />
  <Card>
    <CardHeader title="Catch-all" meta="priority 500 · weight 1" headingLevel={2} />
    <CardBody>{routeDetail}</CardBody>
  </Card>
</ScreenStack>
```

`headingLevel={2}` there is not decoration: `ScreenHeader` already spent the `h1`.

More: `references/primitives-layout-screenstack-screenheader-2.md`.
