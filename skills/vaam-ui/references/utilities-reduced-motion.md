# `useReducedMotion()`

```ts
import { useReducedMotion } from "@vaam-apps/ui";

useReducedMotion(): boolean
```

`true` when the visitor asked for reduced motion. It subscribes to
`matchMedia("(prefers-reduced-motion: reduce)")` through `useSyncExternalStore`,
not a one-shot read.

A bare `matchMedia(query).matches` in render is frozen at mount, so a preference
changed while the page is open (OS settings, or Storybook's reduced-motion
toolbar) never arrives. `LiveRow` had that bug.

Server-safe: the server snapshot is `false` (motion allowed). A reduced-motion
visitor gets one frame of animation before the post-hydration re-check: cosmetic
and one-time, so there is no blocking init script as there is for the theme. If
`matchMedia` is missing or blocked it fails open to `false`.

```tsx
function PayoutFlash({ washed }: { washed: boolean }) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        // Gate the *tint*, not the transition, or the fade-out has nothing to
        // interpolate and the colour blinks off.
        reducedMotion ? "transition-none" : "transition-colors ease-out",
        washed && "bg-state-success-fg/10",
      )}
    >
      …
    </div>
  );
}
```

The rule, here and in your surfaces: under reduced motion the **signal survives
and only the animation stops**. `LiveRow` turns its 240ms wash-and-decay into a
static 1200ms hold; `Skeleton` goes still. Removing the feedback is not what the
preference asks.
