# @forgeax/engine/plugin

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 25 个导出

ForgeAX entry point for the DeepSeek Cordis plugin runtime.

```ts
import { ... } from '@forgeax/engine/plugin';
```

## 导出符号

### CoreContextServices

- **类型**: `interface`
- **签名**: `interface CoreContextServices {  }`
- **说明**: Minimal Cordis service lifetime without tool-runtime or asset-program dependencies.

### createContextCapabilityResolver

- **类型**: `function`
- **签名**: `(ctx: Context) => ToolCapabilityResolver`
- **说明**: Bridge one active Cordis realm into the realm-neutral ToolRuntime seam.

### createToolApiPlugin

- **类型**: `function`
- **签名**: `() => Plugin`

### disposePluginFiber

- **类型**: `function`
- **签名**: `(fiber: Fiber, timeoutMs?: number) => Promise<PluginCleanupResult>`
- **说明**: Observe native cleanup; a timeout does not cancel or complete the underlying disposal.

### EngineContextServices

- **类型**: `interface`
- **签名**: `interface EngineContextServices { toolApi? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `toolApi` | 否 | `ToolApi` |

### inspectPluginFiber

- **类型**: `function`
- **签名**: `(fiber: Fiber) => PluginFiberInspection`

### joinPluginFiber

- **类型**: `function`
- **签名**: `(fiber: Fiber) => () => Promise<void>`
- **说明**: Owner disposer for a mounted Fiber, safe to yield from an async generator effect.

### mountPluginAsset

- **类型**: `function`
- **签名**: `(ctx: Context, guid: GuidString, signal?: AbortSignal) => Promise<Result<Fiber, PluginAssetError>>`
- **说明**: Creates a native Fiber; readiness is checked by the host after apply returns.

### PluginAssetError

- **类型**: `type`
- **签名**: `type PluginAssetError = { readonly expected: string; readonly hint: string; } & ( | { readonly code: 'plugin-asset-read-failed'; readonly detail: { readonly guid: string; readonly cause: unknown }; }…`

### pluginAssetOrigin

- **类型**: `const`
- **签名**: `typeof pluginAssetOrigin`

### PluginAssetOrigin

- **类型**: `interface`
- **签名**: `interface PluginAssetOrigin { guid; program; evidence; sessionId; contextId; sessionGeneration; target }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `GuidString` |
| `program` | 是 | `string` |
| `evidence` | 是 | `PluginAssetDefinition['evidence']` |
| `sessionId` | 是 | `string` |
| `contextId` | 是 | `string` |
| `sessionGeneration` | 是 | `number` |
| `target` | 是 | `PluginBuildTarget` |

### PluginAssetReader

- **类型**: `interface`
- **签名**: `interface PluginAssetReader { readPluginDefinition }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `readPluginDefinition` | 是 | `(guid: GuidString) => Promise<Result<PluginAssetDefinition, unknown>>` |

### PluginCleanupResult

- **类型**: `interface`
- **签名**: `interface PluginCleanupResult { cleanup; cause? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cleanup` | 是 | `'completed' \| 'timeout' \| 'failed'` |
| `cause` | 否 | `unknown` |

### PluginFiberInspection

- **类型**: `interface`
- **签名**: `interface PluginFiberInspection { uid; name; state; origin?; missingServices }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uid` | 是 | `number \| null` |
| `name` | 是 | `string` |
| `state` | 是 | `(typeof states)[number]` |
| `origin` | 否 | `NonNullable<Context[typeof pluginAssetOrigin]>` |
| `missingServices` | 是 | `readonly string[]` |

### PluginProgramEntry

- **类型**: `interface`
- **签名**: `interface PluginProgramEntry { load; exportSource? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `load` | 是 | `() => Promise<unknown>` |
| `exportSource` | 否 | `() => Promise<PackProgram>` |

### PluginPrograms

- **类型**: `interface`
- **签名**: `interface PluginPrograms { sessionId; contextId; sessionGeneration; target; tools; definitions; programs; imports?, … (+1) }`
- **说明**: An immutable program projection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sessionId` | 是 | `string` |
| `contextId` | 是 | `string` |
| `sessionGeneration` | 是 | `number` |
| `target` | 是 | `PluginBuildTarget` |
| `tools` | 是 | `ReadonlyMap< GuidString, ToolCommandContract >` |
| `definitions` | 是 | `ReadonlyMap<GuidString, PluginAssetDefinition['evidence']>` |
| `programs` | 是 | `ReadonlyMap<string, PluginProgramEntry>` |
| `imports` | 否 | `Readonly< Record<string, PackProgramImport> >` |
| `programHost` | 否 | `PackProgramHost` |

### PluginStartupError

- **类型**: `type`
- **签名**: `type PluginStartupError = | PluginAssetError | { readonly code: 'plugin-startup-failed'; readonly expected: string; readonly hint: string; readonly detail: PluginCleanupResult & { readonly guid: stri…`

### PluginStartupOptions

- **类型**: `interface`
- **签名**: `interface PluginStartupOptions { timeoutMs?; cleanupTimeoutMs?; signal?; onFiber? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `timeoutMs` | 否 | `number \| null` |
| `cleanupTimeoutMs` | 否 | `number` |
| `signal` | 否 | `AbortSignal` |
| `onFiber` | 否 | `(fiber: Fiber) => void` |

### registerAssetTools

- **类型**: `function`
- **签名**: `(ctx: Context) => () => Promise<void>`
- **说明**: Asset descriptors and executor edges come from the same delivered contract projection.

### registerTools

- **类型**: `function`
- **签名**: `(ctx: Context, tools: readonly ToolContribution[], options?: ToolRegistrationOptions) => () => Promise<void>`
- **说明**: Yield the disposer last in the same generator effect as resources used by these tools.

### samePluginEvidence

- **类型**: `function`
- **签名**: `(left: PluginAssetDefinition["evidence"] | undefined, right: PluginAssetDefinition["evidence"]) => boolean`

### startNativePlugin

- **类型**: `function`
- **签名**: `(ctx: Context, plugin: Plugin, config?: unknown, options?: PluginStartupOptions) => Promise<Result<Fiber, PluginStartupError>>`

### startPluginAsset

- **类型**: `function`
- **签名**: `(ctx: Context, guid: string, options?: PluginStartupOptions) => Promise<Result<Fiber, PluginStartupError>>`
- **说明**: A bounded host observation, outside every plugin apply callback.

### TOOL_API_SERVICE

- **类型**: `const`
- **签名**: `"toolApi"`

### ToolRegistrationOptions

- **类型**: `type`
- **签名**: `type ToolRegistrationOptions = Partial< Pick<ToolApiProviderInput, 'sourceId' | 'providerId' | 'module' | 'realm'> >`
