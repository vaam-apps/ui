# `Popover` and `DropdownMenu` (2)

**`DropdownMenuItem` is a `<button>`; `DropdownMenuLinkItem` is an `<a>`.** They look
identical; the browser lets them do different things. A menu of *destinations* built
from buttons silently loses middle-click, cmd-click, "open in new tab" and "copy
link address", which no `onClick` can restore and nobody files a bug about. **Commands
get the button, places get the link.**

```tsx
<DropdownMenu>
  <DropdownMenuTrigger as={Button} variant="secondary" size="sm">Actions</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>This message</DropdownMenuLabel>
    <DropdownMenuItem onClick={() => replay(messageId)}>Replay</DropdownMenuItem>
    <DropdownMenuItem onClick={() => copy(messageId)}>Copy id</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuLinkItem href="/providers/orange_cm">Open provider</DropdownMenuLinkItem>
    <DropdownMenuLinkItem href={`/audit?message=${messageId}`} aria-current="page">
      Audit log
    </DropdownMenuLinkItem>
  </DropdownMenuContent>
</DropdownMenu>
```

More: `references/primitives-overlay-menu-details.md`.

Part 2 of `references/primitives-overlay-popover-menus.md`.
