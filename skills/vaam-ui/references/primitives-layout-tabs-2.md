# `ValueTabs` (2)

```tsx
<ValueTabs defaultValue="attempts">
  <ValueTabsList>
    <ValueTabsTrigger value="attempts">Attempts</ValueTabsTrigger>
    <ValueTabsTrigger value="payloads">Payloads</ValueTabsTrigger>
    <ValueTabsTrigger value="audit">Audit</ValueTabsTrigger>
  </ValueTabsList>
  <ValueTabsContent value="attempts">{attemptsTable}</ValueTabsContent>
  <ValueTabsContent value="payloads">{payloadInspector}</ValueTabsContent>
  <ValueTabsContent value="audit">{auditTrail}</ValueTabsContent>
</ValueTabs>
```

Part 2 of `references/primitives-layout-tabs.md`.
