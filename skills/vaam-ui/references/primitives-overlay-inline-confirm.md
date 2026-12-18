# `InlineConfirm`: the confirmation that is not an overlay

Rendered in the caller's own subtree: no portal, focus scope, overlay or
transition. That is why it works inside a drawer where a nested `Dialog` does not.

```ts
interface InlineConfirmProps {
  title: ReactNode;              // the action being taken, not the record
  description?: ReactNode;
  children?: ReactNode;          // a field belonging to the confirmation, e.g. a Select
  confirmLabel: string;
  pendingLabel?: string | undefined;   // default: confirmLabel + "…"
  cancelLabel?: string;                // default "Cancel"
  onConfirm: () => void;
  onCancel: () => void;
  pending?: boolean;             // both buttons disabled, confirm shows pendingLabel
  confirmDisabled?: boolean;     // independent of pending, e.g. nothing picked yet
  destructive?: boolean;         // default true: danger button and accent border
  error?: ReactNode;             // an InlineBanner above the buttons
  className?: string;
}
```

The caller owns visibility: render it **instead of** the body it belongs to, not on
top. It covers a plain yes/no (`title`/`description`, no `children`) and a short
form in a confirmation step (`children` holds the field). Pass
`destructive={false}` for the second when nothing is destroyed.

More: `references/primitives-overlay-inline-confirm-2.md`.
