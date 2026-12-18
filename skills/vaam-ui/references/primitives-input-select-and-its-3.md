# Select and its parts (3)

```tsx
import {
  FormField, Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@vaam-apps/ui";

const [provider, setProvider] = useState<string>();

<FormField label="Provider" htmlFor="route-provider">
  <Select value={provider} onValueChange={setProvider}>
    <SelectTrigger id="route-provider">
      <SelectValue placeholder="Any provider" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="orange_cm">Orange Cameroon</SelectItem>
      <SelectItem value="mtn_agg">MTN (aggregator)</SelectItem>
    </SelectContent>
  </Select>
</FormField>
```

Part 3 of `references/primitives-input-select-and-its.md`.
