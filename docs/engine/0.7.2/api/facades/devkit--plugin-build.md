# @forgeax/engine/devkit/plugin-build

> ForgeAX Engine 0.7.2 · Tier: `game` · 19 exports

ForgeAX external game project CLI and build orchestration.

```ts
import { ... } from '@forgeax/engine/devkit/plugin-build';
```

## Exports

### authoredRuntimePackImports

- **Kind**: `function`
- **Signature**: `(packs: readonly AuthoredRuntimePack[]) => readonly string[]`
- **Summary**: Keep the host and Task Worker bound to the same Engine module identities.

### DevKitAppOptions

- **Kind**: `type`
- **Signature**: `type DevKitAppOptions = Pick< CreateAppOptions, | 'configuration' | 'dynamicGeometryMeshBudgetBytes' | 'textureMipSkip' | 'assetBudgetBytes' | 'standardProfile' | 'time' > & { readonly execution?: { …`
- **Summary**: Serializable project options sampled after the native build root starts.

### DevKitDeliveryOptions

- **Kind**: `interface`
- **Signature**: `interface DevKitDeliveryOptions { bundles? }`
- **Summary**: Player packaging groups Pack artifacts into Asset Bundles.

| Member | Required | Type |
|---|---|---|
| `bundles` | no | `Readonly<Record<string, readonly string[]>>` |

### discoverPluginAssets

- **Kind**: `function`
- **Signature**: `(facts: Pick<ProjectFacts, "root" | "assetRoots">, scannedInventory?: ScanInventory, sourceSnapshot?: ScriptablePackSourceSnapshot, productCache?: ScriptablePackBuildProductCache, options?: Pick<Load…`
- **Summary**: Metadata inventories carry their snapshot; two-argument inventories retain their existing leases.

### executionWorkerEntries

- **Kind**: `function`
- **Signature**: `(runtimeImports?: readonly string[], delivery?: "browser" | "native", hostRoot?: string, workers?: ExecutionWorkersOptions, expectedRuntimeIdentity?: string) => Plugin`

### loadProjectCookers

- **Kind**: `function`
- **Signature**: `(facts: ProjectFacts, builtins: readonly NativeCooker[], resolution?: NodePluginResolution, options?: BuildSessionDeadlines & { readonly inventory?: PluginSourceInventory; readonly buildCacheRoot?: s…`
- **Summary**: Project code, native registry and each original cook function stay in one killable process.

### NativePresentMode

- **Kind**: `type`
- **Signature**: `type NativePresentMode = 'auto-vsync' | 'auto-no-vsync' | 'fifo' | 'immediate' | 'mailbox'`

### pluginProgramsBuild

- **Kind**: `function`
- **Signature**: `(options: PluginProgramBuildOptions) => Plugin & { prepare(): Promise<void>; refreshInPlace(nextInventory: PluginSourceInventory, changedPaths: readonly string[], beforeCapture?: (inventory: PluginSo…`

### pluginRuntimeProjection

- **Kind**: `function`
- **Signature**: `(projectRoot?: string, sourceInputs?: ReadonlyMap<string, string>) => Plugin & { updateSourceInputs(next: ReadonlyMap<string, string>): void; }`
- **Summary**: Shared projection for Node, browser and Worker module graphs.

### prepareAuthoredRuntimePacks

- **Kind**: `function`
- **Signature**: `(projectRoot: string, declarations: ReadonlyMap<string, ScanSourceDeclaration>, snapshot: ScriptablePackSourceSnapshot, target?: BuildOptions["target"]) => Promise<{ readonly packs: readonly Authored…`
- **Summary**: Prepare the named generator from the same immutable source scan as the built outputs.

### preparePackProgramSource

- **Kind**: `function`
- **Signature**: `(input: PackProgramSource) => Result<PackProgram, PackProgramError>`
- **Summary**: Producer-only TS conversion; JavaScript takes the compiler-free Pack path.

### prepareRuntimePackProgram

- **Kind**: `function`
- **Signature**: `(input: PackProgramSource) => Result<RuntimePackProgram, PackProgramError>`
- **Summary**: Preserve agent-created TS originals beside their executable JavaScript closure.

### ProjectCookers

- **Kind**: `interface`
- **Signature**: `interface ProjectCookers { appOptions; delivery; cookers; importers; watchFiles; producerIdentity?; runTool?; dispose }`

| Member | Required | Type |
|---|---|---|
| `appOptions` | yes | `DevKitAppOptions` |
| `delivery` | yes | `DevKitDeliveryOptions` |
| `cookers` | yes | `readonly NativeCooker[]` |
| `importers` | yes | `readonly Importer[]` |
| `watchFiles` | yes | `ReadonlySet<string>` |
| `producerIdentity` | no | `string` |
| `runTool` | no | `(id: string, args: unknown, options?: ToolRunOptions) => Promise<ToolTerminal<unknown>>` |
| `dispose` | yes | `() => Promise<void>` |

### publishedPluginInventory

- **Kind**: `function`
- **Signature**: `(projectRoot: string, bootstrap: PluginSourceInventory, pack: Pick<PluginPack, "readPluginDefinitions">) => Promise<PluginSourceInventory>`
- **Summary**: Merge the final producer projection, rejecting bootstrap definitions that changed while cooking.

### StartupUiOptions

- **Kind**: `interface`
- **Signature**: `interface StartupUiOptions { loading?; failure? }`

| Member | Required | Type |
|---|---|---|
| `loading` | no | `'default' \| 'none' \| StartupUiTemplate` |
| `failure` | no | `'default' \| 'none' \| StartupUiTemplate` |

### StartupUiScreen

- **Kind**: `interface`
- **Signature**: `interface StartupUiScreen { kind; root; document; subscribe; reload; copyDiagnostics }`
- **Summary**: Presentation observes readiness; only the Host can admit game input.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'loading' \| 'failure'` |
| `root` | yes | `HTMLElement` |
| `document` | yes | `Document` |
| `subscribe` | yes | `(listener: (state: StartupUiState) => void) => () => void` |
| `reload` | yes | `() => void` |
| `copyDiagnostics` | yes | `() => Promise<boolean>` |

### StartupUiState

- **Kind**: `interface`
- **Signature**: `interface StartupUiState { phase; progress; slow; message; diagnostics; recovery; copyStatus }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `\| 'loading' \| 'preparing' \| 'fading' \| 'entered' \| 'failed' \| 'disabled' \| 'destroyed'` |
| `progress` | yes | `LoadProgressView` |
| `slow` | yes | `boolean` |
| `message` | yes | `string` |
| `diagnostics` | yes | `string` |
| `recovery` | yes | `'idle' \| 'retrying' \| 'exhausted' \| 'failed'` |
| `copyStatus` | yes | `'idle' \| 'copied' \| 'failed'` |

### StartupUiTemplate

- **Kind**: `interface`
- **Signature**: `interface StartupUiTemplate { html; css?; script? }`
- **Summary**: Inline source is available before Engine modules or Pack assets load.

| Member | Required | Type |
|---|---|---|
| `html` | yes | `string` |
| `css` | no | `string` |
| `script` | no | `string` |

### withBuildGpuDevice

- **Kind**: `function`
- **Signature**: `<T>(use: (device: GPUDevice | undefined) => T | Promise<T>) => Promise<T>`
- **Summary**: Node build tools may opt into a transient, hardware-backed device.
