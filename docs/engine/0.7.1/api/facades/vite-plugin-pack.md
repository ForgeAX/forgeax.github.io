# @forgeax/engine/vite-plugin-pack

> ForgeAX Engine 0.7.1 · Tier: `game` · 8 exports

Vite plugin: dev HMR, build-time Pack output, and explicit project/build DDC lifecycle roots for the forgeax engine asset package system.

```ts
import { ... } from '@forgeax/engine/vite-plugin-pack';
```

## Exports

### AssetHostRefreshPolicy

- **Kind**: `type`
- **Signature**: `type AssetHostRefreshPolicy = (server: AssetHostRefreshServer) => void`

### pluginPack

- **Kind**: `function`
- **Signature**: `(opts?: PluginPackOptions) => PluginPack`

### PluginPack

- **Kind**: `type`
- **Signature**: `type PluginPack = Plugin & { readonly readPluginDefinitions: () => Promise< readonly { readonly definition: PluginAssetDefinition; readonly sourcePath: string; readonly refs: readonly string[]; }[] >…`
- **Summary**: Vite Pack producer plus the host-control seam used by dynamic game hosts.

### PluginPackDdcOptions

- **Kind**: `interface`
- **Signature**: `interface PluginPackDdcOptions { buildCacheRoot?; buildCacheSeedRoot?; projectDdcRoot?; identityRoot? }`

| Member | Required | Type |
|---|---|---|
| `buildCacheRoot` | no | `string \| undefined` |
| `buildCacheSeedRoot` | no | `string \| undefined` |
| `projectDdcRoot` | no | `string \| undefined` |
| `identityRoot` | no | `string \| undefined` |

### PluginPackOptions

- **Kind**: `interface`
- **Signature**: `interface PluginPackOptions { onProgress?; enginePackageRoot?; roots?; takeInitialSourceSnapshot?; producerReadiness?; importers?; cookers?; refresh?, … (+6) }`
- **Summary**: Public plugin inputs; execution owners remain in engine-pack/import/ddc.

| Member | Required | Type |
|---|---|---|
| `onProgress` | no | `((event: PluginPackProgress) => void) \| undefined` |
| `enginePackageRoot` | no | `string \| undefined` |
| `roots` | no | `readonly string[] \| undefined` |
| `takeInitialSourceSnapshot` | no | `() => \| ScriptablePackSourceSnapshot \| undefined` |
| `producerReadiness` | no | `ProducerReadiness \| undefined` |
| `importers` | no | `readonly Importer[] \| undefined` |
| `cookers` | no | `readonly NativeCooker[] \| undefined` |
| `refresh` | no | `AssetHostRefreshPolicy \| undefined` |
| `watch` | no | `boolean` |
| `ignorePath` | no | `((path: string) => boolean) \| undefined` |
| `sourceIdentityFor` | no | `((sourcePath: string) => string) \| undefined` |
| `runtimeBinding` | no | `RuntimeAssetBinding` |
| `ddc` | no | `PluginPackDdcOptions` |
| `producerIdentity` | no | `string \| undefined` |

### PluginPackProgress

- **Kind**: `type`
- **Signature**: `type PluginPackProgress = { readonly generation: number } & ( | { readonly kind: 'stage'; readonly stage: 'inventory' | 'publish' | 'ready' | 'failed' | 'cancelled'; } | { readonly kind: 'source'; re…`
- **Summary**: Observations only; observer failures never affect production.

### PluginPackSourceProgress

- **Kind**: `interface`
- **Signature**: `interface PluginPackSourceProgress { phase; sourcePath; completed; total; cache? }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `'cache' \| 'cook' \| 'persist' \| 'ready' \| 'import'` |
| `sourcePath` | yes | `string` |
| `completed` | yes | `number` |
| `total` | yes | `number` |
| `cache` | no | `'hit' \| 'miss'` |

### reloadAssetHost

- **Kind**: `function`
- **Signature**: `() => AssetHostRefreshPolicy`
