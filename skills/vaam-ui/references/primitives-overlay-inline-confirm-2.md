# `InlineConfirm`: the confirmation that is not an overlay (2)

```tsx
<InlineConfirm
  title="Register 237600000000 with a provider"
  description="The number starts receiving traffic as soon as the provider accepts it."
  destructive={false}
  confirmLabel="Register"
  pendingLabel="Registering…"
  confirmDisabled={provider === null}
  pending={pending}
  error={error}
  onConfirm={register}
  onCancel={() => setConfirming(false)}
>
  <Select value={provider} onChange={setProvider} …/>
</InlineConfirm>
```

Part 2 of `references/primitives-overlay-inline-confirm.md`.
