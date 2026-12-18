# `cn()`: the custom merge groups (2)

Those strings are verbatim from `FieldError`, `DetailList` and `CardHeader`, which
rendered at the browser default size from the start (2.6.0 checked: latent, not
a regression). Registering the scale fixes it:

```ts
cn("text-caption text-state-danger-fg"); // unchanged
cn("text-metric", "text-micro");         // "text-micro": sizes still collapse
```

daisyUI's radius tiers are registered too: `cn("rounded-sm", "rounded-field")`
gives `"rounded-field"`.

## Before you debug a merge

- **Groups are wider than they look.** `transition-colors` and
  `transition-opacity` are one group (both set `transition-property`).
  `CopyButton` uses bare `transition` because it animates both.
- **The configuration is closed.** If your app declares its own `--text-*`
  steps, they will be mistaken for colours; you need your own
  `extendTailwindMerge`.

Part 2 of `references/utilities-cn-groups.md`.
