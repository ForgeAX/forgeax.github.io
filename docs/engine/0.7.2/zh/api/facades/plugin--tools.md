# @forgeax/engine/plugin/tools

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 6 个导出

ForgeAX entry point for the DeepSeek Cordis plugin runtime.

```ts
import { ... } from '@forgeax/engine/plugin/tools';
```

## 导出符号

### createContextCapabilityResolver

- **类型**: `function`
- **签名**: `(ctx: Context) => ToolCapabilityResolver`
- **说明**: Bridge one active Cordis realm into the realm-neutral ToolRuntime seam.

### createToolApiPlugin

- **类型**: `function`
- **签名**: `() => Plugin`

### registerAssetTools

- **类型**: `function`
- **签名**: `(ctx: Context) => () => Promise<void>`
- **说明**: Asset descriptors and executor edges come from the same delivered contract projection.

### registerTools

- **类型**: `function`
- **签名**: `(ctx: Context, tools: readonly ToolContribution[], options?: ToolRegistrationOptions) => () => Promise<void>`
- **说明**: Yield the disposer last in the same generator effect as resources used by these tools.

### TOOL_API_SERVICE

- **类型**: `const`
- **签名**: `"toolApi"`

### ToolRegistrationOptions

- **类型**: `type`
- **签名**: `type ToolRegistrationOptions = Partial< Pick<ToolApiProviderInput, 'sourceId' | 'providerId' | 'module' | 'realm'> >`
