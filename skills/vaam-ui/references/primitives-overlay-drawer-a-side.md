# `Drawer`: a side panel that keeps the list

Continues `references/primitives-overlay.md`.

Generic parts: `Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerTitle`,
`DrawerDescription`, `DrawerClose`. Compositions: `QuickDetailDrawer`,
`MoreDetailDrawer`.

A drawer beats a dialog whenever the operator's place in a list is part of the
context, most of the time in a console. Use `Dialog` when the decision is the whole
task; a drawer when the record is.

- `references/primitives-overlay-drawer-shape.md`: sheet shape, limits, example
- `references/primitives-overlay-drawer-generic.md`: the generic composition

## The two opinionated ones

Same props; each has decided something for you.

```ts
interface DetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;                    // the drawer's accessible name, required
  description?: ReactNode;             // omitted: an sr-only fallback still renders
  children: ReactNode;                 // the scrollable body
  footer?: ReactNode;                  // a sticky action row
  className?: string;
}
```

More: `references/primitives-overlay-drawer-a-side-2.md`.
