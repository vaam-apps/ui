# Showing a value (2)

- **Never truncate in the middle.** `abc...xyz` makes ids differing only in the
  middle look identical, the exact comparison a scanning human makes.
- **Never decorate.** A displayed `msg_abc...` pasted into a filter wanting the
  bare value returns nothing. A prefix that is part of the id belongs in `value`.

Copy always copies the *full* value. The truncated form is for the eye.

## `Code`

Inline monospace for a literal that must be read in full: a config key, role
key, job kind or field name.

```tsx
<p className="text-body text-muted-foreground">
  The route matched on <Code>prefix:+2376</Code> and chose <Code>orange_cm</Code>.
</p>
```

**Not `IdDisplay`**: that truncates, right for an id matched by eye and wrong for
anything meant to be *read*. It renders a `<span>`, not `<code>`, since call
sites sit inside a `<dd>` or sentence where `<code>` adds semantics the content
lacks. Props: `children`, `className`.

Part 2 of `references/data-display.md`.
