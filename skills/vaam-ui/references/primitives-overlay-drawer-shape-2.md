# Drawer shape, limits and example (2)

```tsx
const [selected, setSelected] = useState<string | null>(null);
const [confirming, setConfirming] = useState(false);

<MoreDetailDrawer
  open={selected !== null}
  onOpenChange={(next) => {
    if (!next) { setSelected(null); setConfirming(false); }
  }}
  title="msg_01J8ZQ4M7X"
  description="Everything recorded for this message."
  footer={
    <Button type="button" size="sm" variant="destructive" onClick={() => setConfirming(true)}>
      Cancel message
    </Button>
  }
>
  {confirming ? (
    <InlineConfirm
      title="Cancel this message?"
      description="It has not been submitted to orange_cm yet. Cancelling is final."
      confirmLabel="Cancel message"
      onConfirm={cancelMessage}
      onCancel={() => setConfirming(false)}
    />
  ) : (
    <DetailList>…</DetailList>
  )}
</MoreDetailDrawer>
```

**Never open a `Dialog` from inside an open drawer.** Drawer content mounts a
trapped, document-level focus scope regardless of `modal`, and Headless UI's dialog
always portals to a sibling root, so the trap pulls focus out and the confirmation
never shows. That is why `InlineConfirm` exists: render it *instead of* the drawer's
body, and drop the `footer` (it brings its own action row).

Part 2 of `references/primitives-overlay-drawer-shape.md`.
