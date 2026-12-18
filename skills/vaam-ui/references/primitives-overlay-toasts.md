# Toasts: `toast`, `dismissToast`, `Toaster`

A function plus one mounted host. Call `toast(...)` or `dismissToast(...)` from
anywhere (a handler, a mutation callback, a module with no React) and render
`<Toaster />` **once**, near the app root.

```ts
toast(item: {
  title: string;
  description?: string;
  variant?: "default" | "success" | "danger";
  durationMs?: number;    // default 4000; 0 never expires on its own
}): string                // the id

dismissToast(id: string): void
```

```tsx
// once, near the root
<Toaster />

// anywhere
const id = toast({
  title: "Payout requeued",
  description: "pay_01J8ZQ4M7X submitted to orange_cm.",
  variant: "success",
});

// if the write failed after all
dismissToast(id);
toast({
  title: "Requeue failed",
  description: 'missing permission "payout:requeue"',
  variant: "danger",
  durationMs: 0,
});
```

What the host does, so you don't work around it:

More: `references/primitives-overlay-toasts-2.md`.
