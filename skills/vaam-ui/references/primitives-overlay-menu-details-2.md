# `CommandMenu`: type-to-find

Parts: `CommandMenu`, `CommandMenuInput`, `CommandMenuList`, `CommandMenuGroup`,
`CommandMenuItem`, `CommandMenuEmpty`.

Built on cmdk (filtering, keyboard, ARIA). It is **not itself an overlay**: it
renders in place. Nothing binds cmd-K or opens it, and nothing composes it into a
`Dialog`: the shortcut, container and palette shape are yours to wire and check.

From cmdk: `shouldFilter`, `filter`, `loop`, `value`/`onValueChange` on `CommandMenu`;
`value`, `keywords`, `onSelect`, `disabled` on `CommandMenuItem`; `heading` on
`CommandMenuGroup`. `CommandMenuList` caps at `max-h-80` and scrolls.

```tsx
<CommandMenu loop>
  <CommandMenuInput placeholder="Search messages, routes, providers…" />
  <CommandMenuList>
    <CommandMenuEmpty>No results.</CommandMenuEmpty>
    <CommandMenuGroup heading="Go to">
      <CommandMenuItem onSelect={() => router.push("/messages")}>Messages</CommandMenuItem>
      <CommandMenuItem
        keywords={["orange", "mtn", "provider"]}
        onSelect={() => router.push("/providers")}
      >
        Providers
      </CommandMenuItem>
    </CommandMenuGroup>
  </CommandMenuList>
</CommandMenu>
```

Part 2 of `references/primitives-overlay-menu-details.md`.
