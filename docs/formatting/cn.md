# `cn()`

`clsx` plus `tailwind-merge`, extended so the later class wins for this
theme's scales and daisyUI's modifiers:

```ts
cn("btn btn-primary", "btn-ghost");     // "btn btn-ghost"
cn("btn btn-primary", "btn-outline");   // both: orthogonal in daisyUI 5
cn("rounded-sm", "rounded-field");      // "rounded-field"
cn("text-caption", "text-danger-fg");   // both: size and colour
```

Stock `tailwind-merge` reads an unknown `text-*` value as a colour and
deletes a custom font size beside a colour. The scale is registered here
so it survives.
