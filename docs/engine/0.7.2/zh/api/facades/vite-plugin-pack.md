# @forgeax/engine/vite-plugin-pack

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 8 个导出

Vite plugin: dev HMR, build-time Pack output, and explicit project/build DDC lifecycle roots for the forgeax engine asset package system.

```ts
import { ... } from '@forgeax/engine/vite-plugin-pack';
```

## 导出符号

### AssetHostRefreshPolicy

- **类型**: `type`
- **签名**: `type AssetHostRefreshPolicy = (server: AssetHostRefreshServer) => void`

### pluginPack

- **类型**: `function`
- **签名**: `(opts?: PluginPackOptions) => PluginPack`

### PluginPack

- **类型**: `type`
- **签名**: `type PluginPack = Plugin & { readonly readPluginDefinitions: () => Promise< readonly { readonly definition: PluginAssetDefinition; readonly sourcePath: string; readonly refs: readonly string[]; }[] >…`
- **说明**: Vite Pack producer plus the host-control seam used by dynamic game hosts.

### PluginPackDdcOptions

- **类型**: `interface`
- **签名**: `interface PluginPackDdcOptions { buildCacheRoot?; buildCacheSeedRoot?; projectDdcRoot?; identityRoot? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `buildCacheRoot` | 否 | `string \| undefined` |
| `buildCacheSeedRoot` | 否 | `string \| undefined` |
| `projectDdcRoot` | 否 | `string \| undefined` |
| `identityRoot` | 否 | `string \| undefined` |

### PluginPackOptions

- **类型**: `interface`
- **签名**: `interface PluginPackOptions { onProgress?; enginePackageRoot?; roots?; takeInitialSourceSnapshot?; producerReadiness?; importers?; cookers?; refresh?, … (+6) }`
- **说明**: Public plugin inputs; execution owners remain in engine-pack/import/ddc.

| 成员 | 必填 | 类型 |
|---|---|---|
| `onProgress` | 否 | `((event: PluginPackProgress) => void) \| undefined` |
| `enginePackageRoot` | 否 | `string \| undefined` |
| `roots` | 否 | `readonly string[] \| undefined` |
| `takeInitialSourceSnapshot` | 否 | `() => \| ScriptablePackSourceSnapshot \| undefined` |
| `producerReadiness` | 否 | `ProducerReadiness \| undefined` |
| `importers` | 否 | `readonly Importer[] \| undefined` |
| `cookers` | 否 | `readonly NativeCooker[] \| undefined` |
| `refresh` | 否 | `AssetHostRefreshPolicy \| undefined` |
| `watch` | 否 | `boolean` |
| `ignorePath` | 否 | `((path: string) => boolean) \| undefined` |
| `sourceIdentityFor` | 否 | `((sourcePath: string) => string) \| undefined` |
| `runtimeBinding` | 否 | `RuntimeAssetBinding` |
| `ddc` | 否 | `PluginPackDdcOptions` |
| `producerIdentity` | 否 | `string \| undefined` |

### PluginPackProgress

- **类型**: `type`
- **签名**: `type PluginPackProgress = { readonly generation: number } & ( | { readonly kind: 'stage'; readonly stage: 'inventory' | 'publish' | 'ready' | 'failed' | 'cancelled'; } | { readonly kind: 'source'; re…`
- **说明**: Observations only; observer failures never affect production.

### PluginPackSourceProgress

- **类型**: `interface`
- **签名**: `interface PluginPackSourceProgress { phase; sourcePath; completed; total; cache? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `'cache' \| 'cook' \| 'persist' \| 'ready' \| 'import'` |
| `sourcePath` | 是 | `string` |
| `completed` | 是 | `number` |
| `total` | 是 | `number` |
| `cache` | 否 | `'hit' \| 'miss'` |

### reloadAssetHost

- **类型**: `function`
- **签名**: `() => AssetHostRefreshPolicy`
