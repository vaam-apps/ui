# `Dialog` examples and migration (2)

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogFullScreen>
    <DialogHeader>
      <DialogTitle>New webhook endpoint</DialogTitle>
      <DialogDescription>The signing secret is shown once, after creation.</DialogDescription>
    </DialogHeader>
    <form id="create-endpoint" onSubmit={create}>{/* FormFields */}</form>
    <DialogActions>
      <DialogClose as={Button} variant="ghost" size="sm">Cancel</DialogClose>
      <Button type="submit" form="create-endpoint" size="sm">Create</Button>
    </DialogActions>
  </DialogFullScreen>
</Dialog>
```

Part 2 of `references/primitives-overlay-dialog-examples.md`.
