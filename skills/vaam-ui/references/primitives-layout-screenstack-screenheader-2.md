# `Badge`

A non-status tag: app name, provider key, role, environment, sender id. Mono,
caption-sized. `variant` is `"neutral"` (default) or `"outline"`.

**Never use `Badge` for a state.** That is `StatusPill`'s job, and mixing them erodes
the status language: a reader who learned coloured chips mean states must read every one.

```tsx
<Badge>orange-cm</Badge>
<Badge variant="outline">staging</Badge>
```

Part 2 of `references/primitives-layout-screenstack-screenheader.md`.
