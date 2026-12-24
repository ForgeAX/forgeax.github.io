# @forgeax/engine/devkit/plugin-build

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 19 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/devkit/plugin-build';
```

## 导出符号

### authoredRuntimePackImports

- **类型**: `function`
- **签名**: `(packs: readonly AuthoredRuntimePack[]) => readonly string[]`
- **说明**: Keep the host and Task Worker bound to the same Engine module identities.

### DevKitAppOptions

- **类型**: `type`
- **签名**: `type DevKitAppOptions = Pick< CreateAppOptions, | 'configuration' | 'dynamicGeometryMeshBudgetBytes' | 'textureMipSkip' | 'assetBudgetBytes' | 'standardProfile' | 'time' > & { readonly execution?: { …`
- **说明**: Serializable project options sampled after the native build root starts.

### DevKitDeliveryOptions

- **类型**: `interface`
- **签名**: `interface DevKitDeliveryOptions { bundles? }`
- **说明**: Player packaging groups Pack artifacts into Asset Bundles.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bundles` | 否 | `Readonly<Record<string, readonly string[]>>` |

### discoverPluginAssets

- **类型**: `function`
- **签名**: `(facts: Pick<ProjectFacts, "root" | "assetRoots">, scannedInventory?: ScanInventory, sourceSnapshot?: ScriptablePackSourceSnapshot, productCache?: ScriptablePackBuildProductCache, options?: Pick<Load…`
- **说明**: Metadata inventories carry their snapshot; two-argument inventories retain their existing leases.

### executionWorkerEntries

- **类型**: `function`
- **签名**: `(runtimeImports?: readonly string[], delivery?: "browser" | "native", hostRoot?: string, workers?: ExecutionWorkersOptions, expectedRuntimeIdentity?: string) => Plugin`

### loadProjectCookers

- **类型**: `function`
- **签名**: `(facts: ProjectFacts, builtins: readonly NativeCooker[], resolution?: NodePluginResolution, options?: BuildSessionDeadlines & { readonly inventory?: PluginSourceInventory; readonly buildCacheRoot?: s…`
- **说明**: Project code, native registry and each original cook function stay in one killable process.

### NativePresentMode

- **类型**: `type`
- **签名**: `type NativePresentMode = 'auto-vsync' | 'auto-no-vsync' | 'fifo' | 'immediate' | 'mailbox'`

### pluginProgramsBuild

- **类型**: `function`
- **签名**: `(options: PluginProgramBuildOptions) => Plugin & { prepare(): Promise<void>; refreshInPlace(nextInventory: PluginSourceInventory, changedPaths: readonly string[], beforeCapture?: (inventory: PluginSo…`

### pluginRuntimeProjection

- **类型**: `function`
- **签名**: `(projectRoot?: string, sourceInputs?: ReadonlyMap<string, string>) => Plugin & { updateSourceInputs(next: ReadonlyMap<string, string>): void; }`
- **说明**: Shared projection for Node, browser and Worker module graphs.

### prepareAuthoredRuntimePacks

- **类型**: `function`
- **签名**: `(projectRoot: string, declarations: ReadonlyMap<string, ScanSourceDeclaration>, snapshot: ScriptablePackSourceSnapshot, target?: BuildOptions["target"]) => Promise<{ readonly packs: readonly Authored…`
- **说明**: Prepare the named generator from the same immutable source scan as the built outputs.

### preparePackProgramSource

- **类型**: `function`
- **签名**: `(input: PackProgramSource) => Result<PackProgram, PackProgramError>`
- **说明**: Producer-only TS conversion; JavaScript takes the compiler-free Pack path.

### prepareRuntimePackProgram

- **类型**: `function`
- **签名**: `(input: PackProgramSource) => Result<RuntimePackProgram, PackProgramError>`
- **说明**: Preserve agent-created TS originals beside their executable JavaScript closure.

### ProjectCookers

- **类型**: `interface`
- **签名**: `interface ProjectCookers { appOptions; delivery; cookers; importers; watchFiles; producerIdentity?; runTool?; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `appOptions` | 是 | `DevKitAppOptions` |
| `delivery` | 是 | `DevKitDeliveryOptions` |
| `cookers` | 是 | `readonly NativeCooker[]` |
| `importers` | 是 | `readonly Importer[]` |
| `watchFiles` | 是 | `ReadonlySet<string>` |
| `producerIdentity` | 否 | `string` |
| `runTool` | 否 | `(id: string, args: unknown, options?: ToolRunOptions) => Promise<ToolTerminal<unknown>>` |
| `dispose` | 是 | `() => Promise<void>` |

### publishedPluginInventory

- **类型**: `function`
- **签名**: `(projectRoot: string, bootstrap: PluginSourceInventory, pack: Pick<PluginPack, "readPluginDefinitions">) => Promise<PluginSourceInventory>`
- **说明**: Merge the final producer projection, rejecting bootstrap definitions that changed while cooking.

### StartupUiOptions

- **类型**: `interface`
- **签名**: `interface StartupUiOptions { loading?; failure? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `loading` | 否 | `'default' \| 'none' \| StartupUiTemplate` |
| `failure` | 否 | `'default' \| 'none' \| StartupUiTemplate` |

### StartupUiScreen

- **类型**: `interface`
- **签名**: `interface StartupUiScreen { kind; root; document; subscribe; reload; copyDiagnostics }`
- **说明**: Presentation observes readiness; only the Host can admit game input.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'loading' \| 'failure'` |
| `root` | 是 | `HTMLElement` |
| `document` | 是 | `Document` |
| `subscribe` | 是 | `(listener: (state: StartupUiState) => void) => () => void` |
| `reload` | 是 | `() => void` |
| `copyDiagnostics` | 是 | `() => Promise<boolean>` |

### StartupUiState

- **类型**: `interface`
- **签名**: `interface StartupUiState { phase; progress; slow; message; diagnostics; recovery; copyStatus }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `\| 'loading' \| 'preparing' \| 'fading' \| 'entered' \| 'failed' \| 'disabled' \| 'destroyed'` |
| `progress` | 是 | `LoadProgressView` |
| `slow` | 是 | `boolean` |
| `message` | 是 | `string` |
| `diagnostics` | 是 | `string` |
| `recovery` | 是 | `'idle' \| 'retrying' \| 'exhausted' \| 'failed'` |
| `copyStatus` | 是 | `'idle' \| 'copied' \| 'failed'` |

### StartupUiTemplate

- **类型**: `interface`
- **签名**: `interface StartupUiTemplate { html; css?; script? }`
- **说明**: Inline source is available before Engine modules or Pack assets load.

| 成员 | 必填 | 类型 |
|---|---|---|
| `html` | 是 | `string` |
| `css` | 否 | `string` |
| `script` | 否 | `string` |

### withBuildGpuDevice

- **类型**: `function`
- **签名**: `<T>(use: (device: GPUDevice | undefined) => T | Promise<T>) => Promise<T>`
- **说明**: Node build tools may opt into a transient, hardware-backed device.
