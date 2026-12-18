# `cn()`: the custom merge groups

Stock `tailwind-merge` knows Tailwind's default theme only. Both gaps dropped a
class that parses and looks right.

## Size and shape are two groups

`btn-square`, `btn-circle`, `btn-wide` and `btn-block` once shared a group with
`btn-xs` to `btn-xl`, so the shape was deleted and `Button size="icon"` never
rendered a circle.

```ts
cn("btn-circle", "btn-sm");     // "btn-circle btn-sm" (was "btn-sm")
cn("btn-square", "btn-circle"); // "btn-circle"
cn("btn-sm", "btn-lg");         // "btn-lg"
```

Colour and style are split too, counter-intuitively: daisyUI 5's `.btn-outline`
*reads* the `--btn-color` that `.btn-primary` sets, so `btn-primary btn-outline`
means a primary outline button.

```ts
cn("btn btn-primary", "btn-outline"); // kept
cn("btn btn-primary", "btn-ghost");   // "btn btn-ghost": two colours
```

## Font sizes are registered

The `--text-*` steps (`micro`, `caption`, `body`, `prose`, `title-sm`, `title`,
`metric`, `metric-lg`) are unknown to stock `tailwind-merge`, which classified
`text-caption` as a *colour* and dropped it:

```ts
twMerge("text-caption text-state-danger-fg"); // "text-state-danger-fg"
twMerge("text-body text-foreground");         // "text-foreground"
```

More: `references/utilities-cn-groups-2.md`.
