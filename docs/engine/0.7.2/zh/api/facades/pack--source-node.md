# @forgeax/engine/pack/source-node

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 20 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/source-node';
```

## 导出符号

### createLazyScriptablePackDefinition

- **类型**: `function`
- **签名**: `(input: { readonly sourcePath: string; readonly definition: AnyScriptablePackDefinition; readonly sourceClosure: readonly ScriptablePackSourceClosureEntry[]; readonly executors: ScriptablePackModuleE…`
- **说明**: Metadata owns no worker; each execution owns one bounded, recyclable lease.

### createPersistentScriptablePackMetadataCache

- **类型**: `function`
- **签名**: `(options: { readonly filePath: string; readonly namespace: string; readonly maxEntries?: number; }) => PersistentScriptablePackMetadataCache`
- **说明**: File-backed `ScriptablePackMetadataCache` keyed by canonical source closure and an explicit host namespace (e.g.

### createScriptablePackMetadataCache

- **类型**: `function`
- **签名**: `(maxEntries?: number) => ScriptablePackMetadataCache`
- **说明**: Least-recently-used entries leave first; the owner clears the rest on disposal.

### createScriptablePackModuleExecutorPool

- **类型**: `function`
- **签名**: `(options?: ScriptablePackModuleExecutorPoolOptions) => ScriptablePackModuleExecutorPool`

### createScriptablePackSourceSnapshot

- **类型**: `function`
- **签名**: `(options?: { readonly metadataCache?: ScriptablePackMetadataCache | undefined; }) => ScriptablePackSourceSnapshot`
- **说明**: The build owner retains one snapshot; a later build always starts a new one.

### inventoryScriptablePackSource

- **类型**: `function`
- **签名**: `(sourcePath: string, initialSourceText?: string, resolveImport?: (sourcePath: string, specifier: string) => Promise<string | undefined>, snapshot?: ScriptablePackSourceSnapshot) => Promise<readonly S…`
- **说明**: A standalone inventory has a fresh snapshot; build owners may share one explicitly.

### loadScriptablePack

- **类型**: `function`
- **签名**: `(sourcePath: string, options?: LoadScriptablePackOptions) => Promise<ScriptablePackLoadResult>`
- **说明**: Load a ScriptablePack source contract in an isolated module executor.

### LoadScriptablePackOptions

- **类型**: `interface`
- **签名**: `interface LoadScriptablePackOptions { packageBinding?; signal?; timeoutMs?; buildTimeoutMs?; executor?; metadataOnly?; sourceSnapshot? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageBinding` | 否 | `ScriptablePackPackageBinding` |
| `signal` | 否 | `AbortSignal` |
| `timeoutMs` | 否 | `number` |
| `buildTimeoutMs` | 否 | `number` |
| `executor` | 否 | `ScriptablePackModuleExecutor` |
| `metadataOnly` | 否 | `boolean` |
| `sourceSnapshot` | 否 | `ScriptablePackSourceSnapshot` |

### PersistentScriptablePackMetadataCache

- **类型**: `interface`
- **签名**: `interface PersistentScriptablePackMetadataCache { flush }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `flush` | 是 | `() => void` |

### SCRIPTABLE_PACK_BUILD_TIMEOUT_ENV

- **类型**: `const`
- **签名**: `"FORGEAX_SCRIPTABLE_PACK_BUILD_TIMEOUT_MS"`

### SCRIPTABLE_PACK_BUILD_TIMEOUT_MS

- **类型**: `const`
- **签名**: `120000`
- **说明**: Trusted production and Workspace authoring may prepare complete geometry.

### SCRIPTABLE_PACK_MAX_BUILD_TIMEOUT_MS

- **类型**: `const`
- **签名**: `1800000`
- **说明**: Upper bound for a host-raised build budget; a build stays finite.

### SCRIPTABLE_PACK_MODULE_TIMEOUT_MS

- **类型**: `const`
- **签名**: `120000`
- **说明**: Module-initialization bound for Pack inventory and production.

### scriptablePackBuildTimeoutMs

- **类型**: `function`
- **签名**: `(env?: Readonly<Record<string, string | undefined>>) => number`
- **说明**: The trusted build bound for this host.

### ScriptablePackMetadataCache

- **类型**: `interface`
- **签名**: `interface ScriptablePackMetadataCache { get; set; clear }`
- **说明**: Completed metadata shared across snapshots by one long-lived owner, such as a resident DevKit backend.

| 成员 | 必填 | 类型 |
|---|---|---|
| `get` | 是 | `(closureKey: string) => Readonly<AnyScriptablePackDefinition> \| undefined` |
| `set` | 是 | `(closureKey: string, definition: Readonly<AnyScriptablePackDefinition>) => void` |
| `clear` | 是 | `() => void` |

### ScriptablePackModuleExecutor

- **类型**: `interface`
- **签名**: `interface ScriptablePackModuleExecutor { load; dispose? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `load` | 是 | `(sourcePath: string, sources?: Readonly<Record<string, string>>) => Promise<unknown>` |
| `dispose` | 否 | `(reason: 'complete' \| 'timeout' \| 'failure') => void \| Promise<void>` |

### ScriptablePackModuleExecutorPool

- **类型**: `interface`
- **签名**: `interface ScriptablePackModuleExecutorPool { acquire; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `acquire` | 是 | `() => Promise<ScriptablePackModuleExecutor>` |
| `dispose` | 是 | `() => Promise<void>` |

### ScriptablePackModuleExecutorPoolOptions

- **类型**: `interface`
- **签名**: `interface ScriptablePackModuleExecutorPoolOptions { maxWorkers?; maxTasksPerWorker? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxWorkers` | 否 | `number` |
| `maxTasksPerWorker` | 否 | `number` |

### ScriptablePackPackageBinding

- **类型**: `interface`
- **签名**: `interface ScriptablePackPackageBinding { name; root }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `root` | 是 | `string` |

### ScriptablePackSourceSnapshot

- **类型**: `interface`
- **签名**: `interface ScriptablePackSourceSnapshot { inputs; paths; observeFile; observePaths; inventory; imports; readText; digest, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `inputs` | 是 | `ReadonlyMap<string, string>` |
| `paths` | 是 | `readonly string[]` |
| `observeFile` | 是 | `(path: string) => Promise<boolean>` |
| `observePaths` | 是 | `(subject: string, enumerate: () => Promise<readonly string[]>) => Promise<readonly string[]>` |
| `inventory` | 是 | `(sourcePath: string, sourceText?: string, resolveImport?: ScriptablePackImportRe…) => Promise<readonly ScriptablePackSourceClosureEntry[]>` |
| `imports` | 是 | `(path: string, options?: { readonly includeTypeOnly?: boolean }) => Promise<readonly string[]>` |
| `readText` | 是 | `(path: string) => Promise<string>` |
| `digest` | 是 | `(path: string) => Promise<string>` |
| `moduleSources` | 是 | `(sourcePath: string) => Promise<{ readonly entry: string; readonly sources: Record<…` |
| `metadata` | 是 | `(sourcePath: string, evaluate: () => Promise<MetadataResult>) => Promise<MetadataResult>` |
| `verify` | 是 | `() => Promise<Result<void, PackAuthoringError>>` |
| `releaseResolvers` | 是 | `() => void` |
