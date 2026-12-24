# @forgeax/engine/plugin/tools

> ForgeAX Engine 0.7.2 · Tier: `game` · 6 exports

ForgeAX entry point for the DeepSeek Cordis plugin runtime.

```ts
import { ... } from '@forgeax/engine/plugin/tools';
```

## Exports

### createContextCapabilityResolver

- **Kind**: `function`
- **Signature**: `(ctx: Context) => ToolCapabilityResolver`
- **Summary**: Bridge one active Cordis realm into the realm-neutral ToolRuntime seam.

### createToolApiPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`

### registerAssetTools

- **Kind**: `function`
- **Signature**: `(ctx: Context) => () => Promise<void>`
- **Summary**: Asset descriptors and executor edges come from the same delivered contract projection.

### registerTools

- **Kind**: `function`
- **Signature**: `(ctx: Context, tools: readonly ToolContribution[], options?: ToolRegistrationOptions) => () => Promise<void>`
- **Summary**: Yield the disposer last in the same generator effect as resources used by these tools.

### TOOL_API_SERVICE

- **Kind**: `const`
- **Signature**: `"toolApi"`

### ToolRegistrationOptions

- **Kind**: `type`
- **Signature**: `type ToolRegistrationOptions = Partial< Pick<ToolApiProviderInput, 'sourceId' | 'providerId' | 'module' | 'realm'> >`
