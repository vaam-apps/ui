# `TimestampDisplay`

```tsx
<TimestampDisplay value="2026-09-11T14:03:07Z" />
<TimestampDisplay value={payout.createdAt} timezone="Africa/Douala" />
```

- `value`: `string`, ISO 8601.
- `timezone`: `string`, any IANA zone, default `"UTC"`.

Relative under 24 hours (`just now`, `2m`, `47m`, `6h`; under a minute is `just
now`, never `0m`), absolute otherwise. A relative stamp keeps the absolute one in
its `title`. It renders absolute on the server and first client render so markup
matches, then upgrades after mount. One shared 30-second interval drives every
instance, so 200 rows run no 200 timers.

Absolute form: `2026-09-11 14:03:07 Z` for UTC, `2026-09-11 15:03:07 +01` for
Africa/Douala. Sortable, unambiguous, **with a space before the offset** so a
pasted screenshot stays readable. Offsets are read from the zone and instant, so
they stay right across DST (`-05` in January, `-04` in September for New York)
and half-hour zones (`+05:30`, `+05:45`, `-09:30`). Zero prints a bare Z.

`formatAbsolute(iso, timezone)` and `formatElapsed(ms)` (the gap under each
`StateTimeline` node) live in `src/lib/format-instant.ts` and are **not
exported**: they were public only for a test, and the names are too generic to sit
beside `formatMoney`. Gap shapes: `+412ms`, `+1.000s`, `+1m 30s`, `+1h 30m`. A
negative gap keeps its sign (`-5.000s`) because clamping would hide an ordering
bug; malformed data is an em dash.
