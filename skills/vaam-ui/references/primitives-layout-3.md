# Layout, navigation and theming (3)

```tsx
import { Card, CardHeader, CardBody, DetailList, DetailRow } from "@vaam-apps/ui";

<Card>
  <CardHeader
    title="Orange CM — outbound SMS"
    meta="priority 100 · weight 3 · msisdn 237*"
    headingLevel={2}
    action={<Button variant="secondary" size="sm">Disable route</Button>}
  />
  <CardBody>
    <DetailList>
      <DetailRow label="Endpoint">api.orange.com/smsmessaging/v1</DetailRow>
      <DetailRow label="Last success">
        <TimestampDisplay value={lastSuccess} />
      </DetailRow>
    </DetailList>
  </CardBody>
</Card>
```

Part 3 of `references/primitives-layout.md`.
