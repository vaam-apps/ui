# Toasts: `toast`, `dismissToast`, `Toaster` (2)

- **The stack caps at four, oldest dropped.** Ten rapid calls once stacked ten
  cards, 600px with no ceiling.
- The title clamps to two lines and the description to three, in a fixed `w-80`
  column bottom-right. More room means it isn't a toast: use an `InlineBanner`.
- There is no enter/exit transition: a card appears and vanishes in one frame, and
  survivors jump up when one above expires.
- The live region is the container and only the container (`aria-live="polite"`,
  `aria-atomic="false"`). Don't add `role="status"` to your toast content: a nested
  live region shadows the real one, and an atomic region re-reads the whole stack
  on every change ("Copied. Copied. Copied.").

Part 2 of `references/primitives-overlay-toasts.md`.
