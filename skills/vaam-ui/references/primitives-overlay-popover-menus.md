# `Popover` and `DropdownMenu`

## `Popover`: anchored content next to its trigger

Parts: `Popover`, `PopoverTrigger`, `PopoverContent`.

For a little more than a label: a filter form, a short explanation with a link, a
compact preview. Anything the reader might click belongs here, not in a `Tooltip`,
which can't hold interactive content.

`PopoverTrigger` is polymorphic (`as={Button}`). `PopoverContent` defaults to
`anchor="bottom start"` and accepts Headless UI's full anchor value (`"top end"`, an
object with `gap`/`offset`). It is anchored, so **portalled**: unlike `Tooltip`, a
scrolling ancestor can't clip it.

```tsx
<Popover>
  <PopoverTrigger as={Button} type="button" variant="ghost" size="sm">
    Provider response
  </PopoverTrigger>
  <PopoverContent anchor="bottom end" className="max-w-[22rem]">
    <p className="text-body text-muted-foreground">
      orange_cm replied 409 insufficient_float at 14:02:11 UTC. The float was topped up
      at 14:40, so a requeue should now clear.
    </p>
  </PopoverContent>
</Popover>
```

## `DropdownMenu`: the actions on a row

Parts: `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`,
`DropdownMenuItem`, `DropdownMenuLinkItem`, `DropdownMenuCheckboxItem`,
`DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator`.

More: `references/primitives-overlay-popover-menus-2.md`.
