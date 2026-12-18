# `Dialog` examples and migration

```tsx
<Dialog>
  <DialogTrigger as={Button} variant="secondary" size="sm">
    Requeue payout
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>Requeue payout pay_01J8ZQ4M?</DialogTitle>
      <DialogDescription>
        The provider returned insufficient_float at 14:02 UTC. Requeuing submits the
        same amount to the same account; it does not create a second payout.
      </DialogDescription>
    </DialogHeader>

    <DetailList>
      <DetailRow label="Amount">
        <Money amount={4500000} currency="XAF" />
      </DetailRow>
      <DetailRow label="Provider">orange_cm</DetailRow>
    </DetailList>

    <DialogActions>
      <DialogClose as={Button} variant="ghost" size="sm">Cancel</DialogClose>
      <Button type="button" size="sm" onClick={requeue}>Requeue</Button>
    </DialogActions>
  </DialogContent>
</Dialog>
```

A form a phone should own: the same parts in `DialogFullScreen`, the submit button
pointing at the form with `form=`:

More: `references/primitives-overlay-dialog-examples-2.md`, `references/primitives-overlay-dialog-examples-3.md`.
