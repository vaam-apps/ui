# Utilities

Two exports, each about a failure invisible in source: a class deleted on the
way out, and an animation that ignores the viewer.

- `cn()`: below and `references/utilities-cn-groups.md`
- `useReducedMotion()`: `references/utilities-reduced-motion.md`

## `cn()`

```ts
import { cn } from "@vaam-apps/ui";

cn(...inputs: ClassValue[]): string
```

`clsx` for conditionals, then a `tailwind-merge` taught this package's theme
scales and daisyUI modifiers. **It is the only correct way to put a class on
these components.**

Every component merges internally as `cn(base, className)`, so your class wins
*in call order*. Join strings yourself and both reach the DOM, and the winner
falls out of stylesheet order. daisyUI emits into nested cascade layers and an
*unlayered* Tailwind utility outranks a sublayer: an icon button's `rounded-field`
once beat `.btn-circle`, shipping a rounded square.

```tsx
// Wrong: px-3 and px-6 both reach the DOM; Tailwind's emission order picks.
<td className={`px-3 py-2 ${className ?? ""}`}>

// Right: px-3 is gone before the markup exists.
<td className={cn("px-3 py-2 text-right", className)}>
```

`clsx` alone joins without resolving. Conditionals go last, since the later class
wins:

```tsx
<TableRow
  className={cn(
    "cursor-pointer",
    payout.state === "failed" && "bg-state-danger-bg",
    selectedId === payout.id && "bg-surface-3",
  )}
>
```
