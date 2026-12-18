# `Table` (3)

```tsx
<Table maxHeight="24rem" label="Delivery attempts">
  <TableHeader>
    <TableRow>
      <TableHead>Status</TableHead>
      <TableHead>Message</TableHead>
      <TableHead hideBelow="md">Provider</TableHead>
      <TableHead align="end">Cost</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {attempts.map((attempt) => (
      <TableRow key={attempt.id} selected={attempt.id === selectedId}>
        <TableCell><DeliveryPill state={attempt.state} /></TableCell>
        <TableCell mono>{attempt.messageId}</TableCell>
        <TableCell hideBelow="md">{attempt.provider}</TableCell>
        <TableCell align="end"><Money amount={attempt.cost} currency="XAF" /></TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
```

Part 3 of `references/primitives-layout-table.md`.
