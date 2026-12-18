# Input primitives (3)

```tsx
import { Button, buttonVariants } from "@vaam-apps/ui";

<div className="flex items-center gap-2">
  <Button onClick={retryPayout}>Retry payout</Button>
  <Button variant="secondary" size="sm" onClick={copyReference}>Copy reference</Button>
  <Button variant="destructive" onClick={cancelPayout}>Cancel payout</Button>
  <Button size="icon" aria-label="Refresh this payout" onClick={refetch}>
    <RefreshCw size={14} strokeWidth={1.5} />
  </Button>
  <a href="/payouts/p_01J8" className={buttonVariants({ variant: "ghost", size: "sm" })}>
    Open in full
  </a>
</div>
```

Part 3 of `references/primitives-input.md`.
