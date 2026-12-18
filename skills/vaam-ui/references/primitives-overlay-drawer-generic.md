# The generic `Drawer` composition

For a one-off drawer with no quick-vs-more distinction. `DrawerContent` is the same
M3 side sheet: right edge, `surface-container-low`, no border, 16px leading corners.
`DrawerTrigger` and `DrawerClose` are Radix-shaped: they take **`asChild`**, not
`as`.

```tsx
<Drawer direction="right">
  <DrawerTrigger asChild>
    <Button type="button" size="sm" variant="secondary">Open filters</Button>
  </DrawerTrigger>
  <DrawerContent className="p-5">
    <DrawerTitle>Filter deliveries</DrawerTitle>
    <DrawerDescription className="mt-1">Applies to the current provider only.</DrawerDescription>
    <div className="mt-auto flex justify-end pt-4">
      <DrawerClose asChild>
        <Button type="button" size="sm" variant="ghost">Close</Button>
      </DrawerClose>
    </div>
  </DrawerContent>
</Drawer>
```

`DrawerTitle` and `DrawerDescription` are not decoration: the content is Radix's
dialog, which warns in dev without a title, and without a description
`aria-describedby` points at nothing.

More: `references/primitives-overlay-drawer-generic-2.md`.
