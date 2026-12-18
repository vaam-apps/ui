# `Table`

Parts: `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`.

The list scanned for the one wrong row. No zebra striping: status tints are the
signal, and stripes plus tints are noise. Row dividers are hairlines; hover is a
surface step.

- `Table` `maxHeight`: `string | undefined`, e.g. `"24rem"`. **Required for a sticky
  header.**
- `Table` `label`: `string | undefined`. Names the scroll wrapper, only while it
  really scrolls.
- `TableRow` `selected`: `boolean`. A surface step plus a 2px inset marker on the
  leading edge.
- `TableHead` / `TableCell` `align`: `"start" | "end"`; `"end"` for money and counts.
- `TableCell` `mono`: `boolean`. Mono, `tabular-nums`, for ids, amounts, anything
  compared down a column.
- `TableHead` / `TableCell` `hideBelow`: `Breakpoint` (`"sm" | "md" | "lg" | "xl"`).
  Drops the column below that width. Put it on the `TableHead` **and** every
  `TableCell` of that column.

More: `references/primitives-layout-table-2.md`, `references/primitives-layout-table-3.md`.
