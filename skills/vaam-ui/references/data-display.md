# Showing a value

Every one of these exists because the same value was being formatted two or
three different ways on two or three different screens. Consistency is the
deliverable: an operator comparing a row against a ledger should not have to
work out whether the two amounts are written the same way.

## Identifiers and literals

### `IdDisplay`

An opaque machine identifier — a CUID, a ULID, a provider's reference.

```tsx
<IdDisplay value="cs_a1b2c3d4e5f6g7h8i9j0k1l2" />                 // table: first 7 chars
<IdDisplay value="cs_a1b2c3d4e5f6g7h8i9j0k1l2" variant="full" />  // detail: whole value
<IdDisplay value="pi_3QaBcDeFgHiJkLmN" truncateTo={12} />
```

| Prop         | Type                | Notes                                                                                                                                                                                     |
| ------------ | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`      | `string`            | The full value. Always what gets copied.                                                                                                                                                  |
| `variant`    | `"table" \| "full"` | `table` (default) truncates and reveals the copy button on hover; `full` shows everything, `select-all`, copy always visible.                                                             |
| `truncateTo` | `number`            | Leading characters in `table`. Default `7` — enough to tell two 23-character CUIDs apart in a column without dominating it. An id family with a shared prefix (`ord_`, `pi_`) needs more. |

Two rules it enforces so no call site has to:

- **Never truncate in the middle.** `abc…xyz` makes two ids that differ only
  in the middle look identical, which is exactly the comparison a human
  scanning a column is making.
- **Never decorate.** A displayed `msg_abc…` gets pasted into a filter that
  wanted the bare value and returns nothing, or a 400. If a prefix is part
  of the id, it belongs in `value`.

Copy always copies the _full_ value in both variants. The truncated form is
for the eye only.

### `Code`

Inline monospace for a literal term that must be read in full — a config
key, a role key, a job kind, a field name.

```tsx
<p className="text-body text-muted-foreground">
  The route matched on <Code>prefix:+2376</Code> and chose{" "}
  <Code>orange_cm</Code>.
</p>
```

**Not `IdDisplay`**, and the distinction is load-bearing: `IdDisplay`
truncates, which is right for an opaque id you match by eye and wrong for
anything a person is meant to _read_. Renders a `<span>`, not a `<code>` —
several call sites sit inside a `<dd>` or a sentence where `<code>` would
add semantics the content does not have. Props: `children`, `className`.

### `CopyButton`

The copy affordance itself, if you need one somewhere the components above
do not put it.

```tsx
<CopyButton value="+237677123456" label="Copy payer number" />
<span className="group inline-flex items-center gap-1.5">
  <Code>whsec_live</Code>
  <CopyButton value={secret} revealOnGroupHover />
</span>
```

| Prop                 | Type             | Notes                                                                                                                                                                                             |
| -------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`              | `string`         | **The exact text put on the clipboard.** Always the full, machine-readable value — never what is displayed. A truncated id or a prettily-spaced phone number pasted into a query returns nothing. |
| `label`              | `string`         | Accessible name. Defaults to `Copy ${value}`, right for a short id and wrong for a paragraph.                                                                                                     |
| `revealOnGroupHover` | `boolean`        | Hide until the containing `.group` is hovered or this button is focused — for dense tables. Keyboard users always reach it: focus reveals it.                                                     |
| `size`               | `12 \| 14 \| 16` | Icon size. Default `12`.                                                                                                                                                                          |

A checkmark replaces the icon for 1500ms. A refused clipboard write — an
insecure origin, a permissions policy — leaves the icon unchanged and logs
the reason, rather than claiming a copy that did not happen.

### `PhoneDisplay`

A phone number, never truncated. Unlike an opaque id, no prefix of a phone
number identifies it, so a half-shown one is worse than useless in an
investigation.

```tsx
<PhoneDisplay
  value="+237677123456"
  format={(e164) =>
    e164.replace(/^(\+237)(\d)(\d\d)(\d\d)(\d\d)(\d\d)$/, "$1 $2 $3 $4 $5 $6")
  }
  tag="MTN"
  tagTitle="Carrier inferred from the number prefix. Portability means this is wrong for some subscribers."
/>
```

| Prop       | Type                               | Notes                                                                                                                      |
| ---------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `value`    | `string`                           | E.164. The stored form, and what gets copied.                                                                              |
| `format`   | `(e164: string) => string \| null` | Regrouping for reading. Omit it, or return `null`, and the raw E.164 renders.                                              |
| `tag`      | `string`                           | A short mono tag after the number — carrier, line type, region. Renders an em dash when absent, so a column stays aligned. |
| `tagTitle` | `string`                           | Hover text for the tag. Say where it came from and how much to trust it.                                                   |

**There is no built-in grouping and no country table on purpose.** Grouping
is a per-country convention and a mis-grouped number reads as a _different_
number, so an application that knows its market passes a formatter and
everyone else gets the raw E.164, which is always correct if less pretty.
Copy always copies the raw E.164, not the grouped form on screen.

### `MaskedValue` (and `maskSecret`)

A secret, masked by default with an explicit reveal.

```tsx
<MaskedValue value="whsec_9f2a4c7e1b8d3a5f" prefix={6} reveal={4} label="signing secret" />
<MaskedValue value="JBSWY3DPEHPK3PXP" reveal={0} label="TOTP secret" />
<MaskedValue value="+237677123456" reveal={3} revealable={false} label="payer number" />
```

| Prop         | Type      | Default   | Notes                                                                                                                                                       |
| ------------ | --------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`      | `string`  | —         | The full value. In the DOM only while revealed.                                                                                                             |
| `reveal`     | `number`  | `4`       | Trailing characters left visible. `0` masks everything.                                                                                                     |
| `prefix`     | `number`  | `0`       | Leading characters left visible — for a prefixed credential (`whsec_`, `sk_live_`) where the prefix says what kind of thing it is and is not itself secret. |
| `revealable` | `boolean` | `true`    | `false` gives a permanently masked value with no toggle.                                                                                                    |
| `copyable`   | `boolean` | `true`    | Copies the full value whether or not it is revealed — the point of masking is the screen, not the clipboard.                                                |
| `label`      | `string`  | `"value"` | Names the value in the toggle's and copy button's accessible names.                                                                                         |

**What is revealed:** the `prefix` leading characters, the `reveal` trailing
characters, and a **fixed-length run of eight dots** in between — the same
run no matter how many characters are actually hidden. That is the whole
point of the constant: the previous rule clamped the dot count to `[6, 12]`,
which is the identity function on exactly that range, so any secret with 6
to 12 hidden characters — the common case for an API key — published its own
exact length to anyone looking over a shoulder. When `reveal` covers the
whole value there are no dots at all.

**What this is not:** a security boundary. Whoever renders it already
received the value over the wire, and anyone with the session and dev tools
can read it. What masking buys is narrow and real — the value does not end
up in a screenshot, a recording, or the eyeline of the person behind the
operator. A value that must never reach the client is an API decision; no
component substitutes for it.

`maskSecret(value, prefix, reveal)` is the rule itself. It is deliberately
**not** exported from the package — it lives in `src/lib/mask-secret.ts` so
it can be unit-tested without `maskSecret`, one of the most generic names
available, landing on the published surface. Use the component.

## Numbers and time

See [data-display-numbers-and-time.md](data-display-numbers-and-time.md).

## Lists and panels

See [data-display-numbers-and-time.md](data-display-numbers-and-time.md).
