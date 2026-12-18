# `PayloadInspector`

Raw request, response and callback bodies, verbatim, in a native `<details>`
accordion.

```tsx
<PayloadInspector
  defaultOpen={0}
  exchanges={[
    {
      direction: "request",
      method: "POST",
      url: "https://api.provider.example/v1/payouts",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ amount: 31842000, currency: "XAF" }, null, 2),
    },
    { direction: "response", status: 201, durationMs: 412, body: "{}" },
    {
      direction: "callback",
      status: 200,
      body: "{}",
      error: "Signature verified. Provider reported a terminal failure.",
    },
  ]}
/>
```

`PayloadExchange` is `{ direction: "request" | "response" | "callback"; method?:
string; url?: string; status?: number; durationMs?: number; headers?:
Record<string, string>; body?: string; error?: string }`. Each exchange gets
Body, Headers and (only when `error` is set) Error tabs. A status under 400 is
neutral chrome, 400 and over danger chrome.

- `exchanges`: `PayloadExchange[]`, in order, an append-only log.
- `defaultOpen`: `number`, the index to open. Default `0`; `-1` collapses all.
- `maxInlineBytes`: `number`. Longer bodies collapse behind "Load full payload
  (N KB)". Default `262144`.

**No syntax highlighting, on purpose.** A rainbow JSON block would be the
loudest thing on a diagnostic screen, where colour is reserved for state.
