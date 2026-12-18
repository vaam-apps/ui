# `MaskedValue`

A secret, masked by default with an explicit reveal.

```tsx
<MaskedValue value="whsec_9f2a4c7e1b8d3a5f" prefix={6} reveal={4} label="signing secret" />
<MaskedValue value="JBSWY3DPEHPK3PXP" reveal={0} label="TOTP secret" />
<MaskedValue value="+237677123456" reveal={3} revealable={false} label="payer number" />
```

- `value`: `string`, in the DOM only while revealed.
- `reveal`: `number`, default `4`. Trailing characters left visible; `0` masks all.
- `prefix`: `number`, default `0`. Leading characters left visible, for a prefixed
  credential (`whsec_`, `sk_live_`) whose prefix names the kind and isn't secret.
- `revealable`: `boolean`, default `true`. `false` is permanently masked, no toggle.
- `copyable`: `boolean`, default `true`. Copies the full value whether or not it
  is revealed: masking protects the screen, not the clipboard.
- `label`: `string`, default `"value"`. Names the value in the toggle's and copy
  button's accessible names.

**What shows:** `prefix` leading characters, `reveal` trailing characters, and a
**fixed run of eight dots** between, whatever length is hidden. The old rule
clamped the dot count to `[6, 12]`, which is the identity on that range, so a
secret with 6 to 12 hidden characters (the common API key) published its length
to anyone over a shoulder. With `reveal` covering the whole value there are no
dots.

More: `references/data-display-masked-value-2.md`.
