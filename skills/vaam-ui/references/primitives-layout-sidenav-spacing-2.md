# `SideNav`: the padding it can't set (2)

```tsx
import { SideNav, ScreenStack, ScreenHeader } from "@vaam-apps/ui";

<div className="flex min-h-dvh">
  <SideNav
    topItem={{ label: "Dashboard", href: "/", icon: LayoutDashboard }}
    groups={[
      { label: "Messaging", items: [
        { label: "Messages", href: "/messages", icon: MessageSquare },
        { label: "Routes", href: "/routes", icon: Waypoints },
      ] },
    ]}
    footerItems={[{ label: "Settings", href: "/settings", icon: Settings }]}
    currentPath={pathname}
    accountSlot={<AccountRow />}
  />

  {/* The rails float over this column. These paddings are the caller's job. */}
  <main className="min-w-0 flex-1 overflow-y-auto p-6 pb-24 sm:pb-6 sm:pl-24 xl:pl-6">
    <ScreenStack>{children}</ScreenStack>
  </main>
</div>
```

With `collapsed` the sidebar never renders and the rail is the navigation from 640px up,
so keep the left gutter at `xl` too (`sm:pl-24`, no `xl:pl-6`) while it is on.
`collapsed` is a JS boolean because it is a preference the caller owns and persists.

`smallScreen="off-canvas"` is the opt-out: a full-label in-flow accordion tree below
1024px, for a caller who owns a drawer. Every band is in flow, `collapsed` is ignored,
no rail mounts. SSR: everything except the floating rails is in server HTML; rails need a
`document`, so they mount after hydration.

Part 2 of `references/primitives-layout-sidenav-spacing.md`.
