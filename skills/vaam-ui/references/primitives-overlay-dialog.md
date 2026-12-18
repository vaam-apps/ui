# `Dialog`: a modal for one focused decision

Parts: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogFullScreen`,
`DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogActions`, `DialogClose`.

A **compound component** like `Select`: `Dialog` owns the open state and everything
visible is a nested part. You pick the *presentation* by container; other parts are
shared. `Dialog` is a context provider, not a rendered element, so it works
uncontrolled (a `DialogTrigger` in place) or controlled from your state.

```ts
interface DialogProps {
  open?: boolean | undefined;          // controlled
  defaultOpen?: boolean | undefined;   // uncontrolled
  onOpenChange?: ((open: boolean) => void) | undefined;
  children: ReactNode;
}
```

The `| undefined` is deliberate: the package compiles under
`exactOptionalPropertyTypes`, where a bare `open?: boolean` rejects
`open={maybeUndefined}`.

More: `references/primitives-overlay-dialog-2.md`, `references/primitives-overlay-dialog-3.md`, `references/primitives-overlay-dialog-4.md`.
