# Select options and search (2)

Props: `placeholder`; `aria-label` (default "Search" plus the select's name);
`clearLabel` (default "Clear search"); `onQueryChange(query)`, called as text
changes and with `""` on close if anything was typed (not on a popup nobody
searched, so a per-query fetch doesn't refetch on every open); and `filter`: pass
`filter={false}` when you filter or fetch yourself, so every item you render shows.
Adding or removing `SelectSearch` swaps the engine and remounts the trigger and
popup, so change it only while closed.

**`SelectEmpty`** shows when no option does. Every searchable popup says "No
match"; write one to say more ("No country matches", "Searching..."). It is plain
text: the popup keeps one polite `role="status"` mounted while open and puts the
text there, which screen readers reliably announce.

```tsx
<FormField label="Country" htmlFor="sender-country">
  <Select value={country} onValueChange={setCountry}>
    <SelectTrigger id="sender-country">
      <SelectValue placeholder="Choose a country" />
    </SelectTrigger>
    <SelectContent>
      <SelectSearch placeholder="Search countries" />
      {countries.map((c) => (
        <SelectItem key={c.code} value={c.code} textValue={`${c.name} ${c.code}`}>
          {c.name}
        </SelectItem>
      ))}
      <SelectEmpty>No country matches</SelectEmpty>
    </SelectContent>
  </Select>
</FormField>
```

Part 2 of `references/primitives-input-select-options-search.md`.
