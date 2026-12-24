# @forgeax/engine/pack/source-node

> ForgeAX Engine 0.7.2 · Tier: `game` · 20 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/source-node';
```

## Exports

### createLazyScriptablePackDefinition

- **Kind**: `function`
- **Signature**: `(input: { readonly sourcePath: string; readonly definition: AnyScriptablePackDefinition; readonly sourceClosure: readonly ScriptablePackSourceClosureEntry[]; readonly executors: ScriptablePackModuleE…`
- **Summary**: Metadata owns no worker; each execution owns one bounded, recyclable lease.

### createPersistentScriptablePackMetadataCache

- **Kind**: `function`
- **Signature**: `(options: { readonly filePath: string; readonly namespace: string; readonly maxEntries?: number; }) => PersistentScriptablePackMetadataCache`
- **Summary**: File-backed `ScriptablePackMetadataCache` keyed by canonical source closure and an explicit host namespace (e.g.

### createScriptablePackMetadataCache

- **Kind**: `function`
- **Signature**: `(maxEntries?: number) => ScriptablePackMetadataCache`
- **Summary**: Least-recently-used entries leave first; the owner clears the rest on disposal.

### createScriptablePackModuleExecutorPool

- **Kind**: `function`
- **Signature**: `(options?: ScriptablePackModuleExecutorPoolOptions) => ScriptablePackModuleExecutorPool`

### createScriptablePackSourceSnapshot

- **Kind**: `function`
- **Signature**: `(options?: { readonly metadataCache?: ScriptablePackMetadataCache | undefined; }) => ScriptablePackSourceSnapshot`
- **Summary**: The build owner retains one snapshot; a later build always starts a new one.

### inventoryScriptablePackSource

- **Kind**: `function`
- **Signature**: `(sourcePath: string, initialSourceText?: string, resolveImport?: (sourcePath: string, specifier: string) => Promise<string | undefined>, snapshot?: ScriptablePackSourceSnapshot) => Promise<readonly S…`
- **Summary**: A standalone inventory has a fresh snapshot; build owners may share one explicitly.

### loadScriptablePack

- **Kind**: `function`
- **Signature**: `(sourcePath: string, options?: LoadScriptablePackOptions) => Promise<ScriptablePackLoadResult>`
- **Summary**: Load a ScriptablePack source contract in an isolated module executor.

### LoadScriptablePackOptions

- **Kind**: `interface`
- **Signature**: `interface LoadScriptablePackOptions { packageBinding?; signal?; timeoutMs?; buildTimeoutMs?; executor?; metadataOnly?; sourceSnapshot? }`

| Member | Required | Type |
|---|---|---|
| `packageBinding` | no | `ScriptablePackPackageBinding` |
| `signal` | no | `AbortSignal` |
| `timeoutMs` | no | `number` |
| `buildTimeoutMs` | no | `number` |
| `executor` | no | `ScriptablePackModuleExecutor` |
| `metadataOnly` | no | `boolean` |
| `sourceSnapshot` | no | `ScriptablePackSourceSnapshot` |

### PersistentScriptablePackMetadataCache

- **Kind**: `interface`
- **Signature**: `interface PersistentScriptablePackMetadataCache { flush }`

| Member | Required | Type |
|---|---|---|
| `flush` | yes | `() => void` |

### SCRIPTABLE_PACK_BUILD_TIMEOUT_ENV

- **Kind**: `const`
- **Signature**: `"FORGEAX_SCRIPTABLE_PACK_BUILD_TIMEOUT_MS"`

### SCRIPTABLE_PACK_BUILD_TIMEOUT_MS

- **Kind**: `const`
- **Signature**: `120000`
- **Summary**: Trusted production and Workspace authoring may prepare complete geometry.

### SCRIPTABLE_PACK_MAX_BUILD_TIMEOUT_MS

- **Kind**: `const`
- **Signature**: `1800000`
- **Summary**: Upper bound for a host-raised build budget; a build stays finite.

### SCRIPTABLE_PACK_MODULE_TIMEOUT_MS

- **Kind**: `const`
- **Signature**: `120000`
- **Summary**: Module-initialization bound for Pack inventory and production.

### scriptablePackBuildTimeoutMs

- **Kind**: `function`
- **Signature**: `(env?: Readonly<Record<string, string | undefined>>) => number`
- **Summary**: The trusted build bound for this host.

### ScriptablePackMetadataCache

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackMetadataCache { get; set; clear }`
- **Summary**: Completed metadata shared across snapshots by one long-lived owner, such as a resident DevKit backend.

| Member | Required | Type |
|---|---|---|
| `get` | yes | `(closureKey: string) => Readonly<AnyScriptablePackDefinition> \| undefined` |
| `set` | yes | `(closureKey: string, definition: Readonly<AnyScriptablePackDefinition>) => void` |
| `clear` | yes | `() => void` |

### ScriptablePackModuleExecutor

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackModuleExecutor { load; dispose? }`

| Member | Required | Type |
|---|---|---|
| `load` | yes | `(sourcePath: string, sources?: Readonly<Record<string, string>>) => Promise<unknown>` |
| `dispose` | no | `(reason: 'complete' \| 'timeout' \| 'failure') => void \| Promise<void>` |

### ScriptablePackModuleExecutorPool

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackModuleExecutorPool { acquire; dispose }`

| Member | Required | Type |
|---|---|---|
| `acquire` | yes | `() => Promise<ScriptablePackModuleExecutor>` |
| `dispose` | yes | `() => Promise<void>` |

### ScriptablePackModuleExecutorPoolOptions

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackModuleExecutorPoolOptions { maxWorkers?; maxTasksPerWorker? }`

| Member | Required | Type |
|---|---|---|
| `maxWorkers` | no | `number` |
| `maxTasksPerWorker` | no | `number` |

### ScriptablePackPackageBinding

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackPackageBinding { name; root }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `root` | yes | `string` |

### ScriptablePackSourceSnapshot

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSourceSnapshot { inputs; paths; observeFile; observePaths; inventory; imports; readText; digest, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `inputs` | yes | `ReadonlyMap<string, string>` |
| `paths` | yes | `readonly string[]` |
| `observeFile` | yes | `(path: string) => Promise<boolean>` |
| `observePaths` | yes | `(subject: string, enumerate: () => Promise<readonly string[]>) => Promise<readonly string[]>` |
| `inventory` | yes | `(sourcePath: string, sourceText?: string, resolveImport?: ScriptablePackImportRe…) => Promise<readonly ScriptablePackSourceClosureEntry[]>` |
| `imports` | yes | `(path: string, options?: { readonly includeTypeOnly?: boolean }) => Promise<readonly string[]>` |
| `readText` | yes | `(path: string) => Promise<string>` |
| `digest` | yes | `(path: string) => Promise<string>` |
| `moduleSources` | yes | `(sourcePath: string) => Promise<{ readonly entry: string; readonly sources: Record<…` |
| `metadata` | yes | `(sourcePath: string, evaluate: () => Promise<MetadataResult>) => Promise<MetadataResult>` |
| `verify` | yes | `() => Promise<Result<void, PackAuthoringError>>` |
| `releaseResolvers` | yes | `() => void` |
