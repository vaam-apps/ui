# `ConfirmDialog`: the yes/no worth interrupting for

A composition over `Dialog`.

```ts
interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description: ReactNode;             // say "this cannot be undone" if it cannot
  confirmLabel: string;               // names the action; never "OK"
  cancelLabel?: string;               // default "Cancel"
  tone?: "default" | "destructive";
  onConfirm: () => void;
  busy?: boolean;                     // both buttons disabled, confirm shows a Spinner
  children?: ReactNode;               // above the buttons: a failed attempt's message
}
```

```tsx
const [open, setOpen] = useState(false);
const [busy, setBusy] = useState(false);
const [error, setError] = useState<string | null>(null);

<ConfirmDialog
  open={open}
  onOpenChange={setOpen}
  tone="destructive"
  title="Delete this webhook endpoint?"
  description="The 3 attempts still queued against it are abandoned. This cannot be undone."
  confirmLabel="Delete endpoint"
  busy={busy}
  onConfirm={async () => {
    setBusy(true);
    const result = await deleteEndpoint(endpointId);
    setBusy(false);
    if (result.ok) setOpen(false);
    else setError(result.message);
  }}
>
  {error !== null && <p className="text-body text-state-danger-fg">{error}</p>}
</ConfirmDialog>
```

More: `references/primitives-overlay-confirm-dialog-2.md`.
