# @forgeax/engine/plugin

> ForgeAX Engine 0.7.2 · Tier: `game` · 25 exports

ForgeAX entry point for the DeepSeek Cordis plugin runtime.

```ts
import { ... } from '@forgeax/engine/plugin';
```

## Exports

### CoreContextServices

- **Kind**: `interface`
- **Signature**: `interface CoreContextServices {  }`
- **Summary**: Minimal Cordis service lifetime without tool-runtime or asset-program dependencies.

### createContextCapabilityResolver

- **Kind**: `function`
- **Signature**: `(ctx: Context) => ToolCapabilityResolver`
- **Summary**: Bridge one active Cordis realm into the realm-neutral ToolRuntime seam.

### createToolApiPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`

### disposePluginFiber

- **Kind**: `function`
- **Signature**: `(fiber: Fiber, timeoutMs?: number) => Promise<PluginCleanupResult>`
- **Summary**: Observe native cleanup; a timeout does not cancel or complete the underlying disposal.

### EngineContextServices

- **Kind**: `interface`
- **Signature**: `interface EngineContextServices { toolApi? }`

| Member | Required | Type |
|---|---|---|
| `toolApi` | no | `ToolApi` |

### inspectPluginFiber

- **Kind**: `function`
- **Signature**: `(fiber: Fiber) => PluginFiberInspection`

### joinPluginFiber

- **Kind**: `function`
- **Signature**: `(fiber: Fiber) => () => Promise<void>`
- **Summary**: Owner disposer for a mounted Fiber, safe to yield from an async generator effect.

### mountPluginAsset

- **Kind**: `function`
- **Signature**: `(ctx: Context, guid: GuidString, signal?: AbortSignal) => Promise<Result<Fiber, PluginAssetError>>`
- **Summary**: Creates a native Fiber; readiness is checked by the host after apply returns.

### PluginAssetError

- **Kind**: `type`
- **Signature**: `type PluginAssetError = { readonly expected: string; readonly hint: string; } & ( | { readonly code: 'plugin-asset-read-failed'; readonly detail: { readonly guid: string; readonly cause: unknown }; }…`

### pluginAssetOrigin

- **Kind**: `const`
- **Signature**: `typeof pluginAssetOrigin`

### PluginAssetOrigin

- **Kind**: `interface`
- **Signature**: `interface PluginAssetOrigin { guid; program; evidence; sessionId; contextId; sessionGeneration; target }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `GuidString` |
| `program` | yes | `string` |
| `evidence` | yes | `PluginAssetDefinition['evidence']` |
| `sessionId` | yes | `string` |
| `contextId` | yes | `string` |
| `sessionGeneration` | yes | `number` |
| `target` | yes | `PluginBuildTarget` |

### PluginAssetReader

- **Kind**: `interface`
- **Signature**: `interface PluginAssetReader { readPluginDefinition }`

| Member | Required | Type |
|---|---|---|
| `readPluginDefinition` | yes | `(guid: GuidString) => Promise<Result<PluginAssetDefinition, unknown>>` |

### PluginCleanupResult

- **Kind**: `interface`
- **Signature**: `interface PluginCleanupResult { cleanup; cause? }`

| Member | Required | Type |
|---|---|---|
| `cleanup` | yes | `'completed' \| 'timeout' \| 'failed'` |
| `cause` | no | `unknown` |

### PluginFiberInspection

- **Kind**: `interface`
- **Signature**: `interface PluginFiberInspection { uid; name; state; origin?; missingServices }`

| Member | Required | Type |
|---|---|---|
| `uid` | yes | `number \| null` |
| `name` | yes | `string` |
| `state` | yes | `(typeof states)[number]` |
| `origin` | no | `NonNullable<Context[typeof pluginAssetOrigin]>` |
| `missingServices` | yes | `readonly string[]` |

### PluginProgramEntry

- **Kind**: `interface`
- **Signature**: `interface PluginProgramEntry { load; exportSource? }`

| Member | Required | Type |
|---|---|---|
| `load` | yes | `() => Promise<unknown>` |
| `exportSource` | no | `() => Promise<PackProgram>` |

### PluginPrograms

- **Kind**: `interface`
- **Signature**: `interface PluginPrograms { sessionId; contextId; sessionGeneration; target; tools; definitions; programs; imports?, … (+1) }`
- **Summary**: An immutable program projection.

| Member | Required | Type |
|---|---|---|
| `sessionId` | yes | `string` |
| `contextId` | yes | `string` |
| `sessionGeneration` | yes | `number` |
| `target` | yes | `PluginBuildTarget` |
| `tools` | yes | `ReadonlyMap< GuidString, ToolCommandContract >` |
| `definitions` | yes | `ReadonlyMap<GuidString, PluginAssetDefinition['evidence']>` |
| `programs` | yes | `ReadonlyMap<string, PluginProgramEntry>` |
| `imports` | no | `Readonly< Record<string, PackProgramImport> >` |
| `programHost` | no | `PackProgramHost` |

### PluginStartupError

- **Kind**: `type`
- **Signature**: `type PluginStartupError = | PluginAssetError | { readonly code: 'plugin-startup-failed'; readonly expected: string; readonly hint: string; readonly detail: PluginCleanupResult & { readonly guid: stri…`

### PluginStartupOptions

- **Kind**: `interface`
- **Signature**: `interface PluginStartupOptions { timeoutMs?; cleanupTimeoutMs?; signal?; onFiber? }`

| Member | Required | Type |
|---|---|---|
| `timeoutMs` | no | `number \| null` |
| `cleanupTimeoutMs` | no | `number` |
| `signal` | no | `AbortSignal` |
| `onFiber` | no | `(fiber: Fiber) => void` |

### registerAssetTools

- **Kind**: `function`
- **Signature**: `(ctx: Context) => () => Promise<void>`
- **Summary**: Asset descriptors and executor edges come from the same delivered contract projection.

### registerTools

- **Kind**: `function`
- **Signature**: `(ctx: Context, tools: readonly ToolContribution[], options?: ToolRegistrationOptions) => () => Promise<void>`
- **Summary**: Yield the disposer last in the same generator effect as resources used by these tools.

### samePluginEvidence

- **Kind**: `function`
- **Signature**: `(left: PluginAssetDefinition["evidence"] | undefined, right: PluginAssetDefinition["evidence"]) => boolean`

### startNativePlugin

- **Kind**: `function`
- **Signature**: `(ctx: Context, plugin: Plugin, config?: unknown, options?: PluginStartupOptions) => Promise<Result<Fiber, PluginStartupError>>`

### startPluginAsset

- **Kind**: `function`
- **Signature**: `(ctx: Context, guid: string, options?: PluginStartupOptions) => Promise<Result<Fiber, PluginStartupError>>`
- **Summary**: A bounded host observation, outside every plugin apply callback.

### TOOL_API_SERVICE

- **Kind**: `const`
- **Signature**: `"toolApi"`

### ToolRegistrationOptions

- **Kind**: `type`
- **Signature**: `type ToolRegistrationOptions = Partial< Pick<ToolApiProviderInput, 'sourceId' | 'providerId' | 'module' | 'realm'> >`
