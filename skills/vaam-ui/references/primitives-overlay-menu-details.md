# Menu details and `CommandMenu`

## `DropdownMenuCheckboxItem`

Controlled by you: pass `checked`, handle `onClick`. The menu stays open on click,
which makes a column toggle usable.

```tsx
<DropdownMenuGroup>
  {columns.map((key) => (
    <DropdownMenuCheckboxItem
      key={key}
      checked={visible[key]}
      onClick={() => setVisible((v) => ({ ...v, [key]: !v[key] }))}
    >
      {key}
    </DropdownMenuCheckboxItem>
  ))}
</DropdownMenuGroup>
```

**Its checked state is in the accessible name, as an `sr-only` ", checked" after the
label, not `aria-checked`.** Headless UI's menu item sets `role` itself and wins, so
the element is `role="menuitem"` whatever you ask, and `aria-checked` isn't allowed
there: the earlier version was invalid ARIA that reached assistive tech as nothing.
Don't "fix" it back. A test should match by regex (`{ name: /^cost/i }`).

The menu's focus stays on its container and moves an `aria-activedescendant`, so
"which row is focused" is an attribute on the menu, not `document.activeElement`. A
long label truncates one level in, and the panel is `max-w-[min(20rem,calc(100vw-2rem))]`
so a sentence-length item can't outgrow the screen. `DropdownMenuLabel` is a plain
non-interactive `<div>`: Headless UI's heading throws outside a section.

More: `references/primitives-overlay-menu-details-2.md`.
