# `MaskedValue` (2)

**Not a security boundary.** Whoever renders it already received the value, and
anyone with the session and dev tools can read it. Masking keeps it out of a
screenshot, a recording and the eyeline behind the operator. A value that must
never reach the client is an API decision.

`maskSecret(value, prefix, reveal)` is the rule. It is deliberately **not**
exported (it lives in `src/lib/mask-secret.ts` for unit testing, keeping one of
the most generic names off the published surface). Use the component.

Part 2 of `references/data-display-masked-value.md`.
