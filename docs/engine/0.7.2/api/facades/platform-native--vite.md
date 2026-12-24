# @forgeax/engine/platform-native/vite

> ForgeAX Engine 0.7.2 · Tier: `game` · 17 exports

ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, Player storage, media decoding, bounded Worker pool, NativeBridge, zero node:* in runtime core).

```ts
import { ... } from '@forgeax/engine/platform-native/vite';
```

## Exports

### createDefaultEnginePackageAliases

- **Kind**: `function`
- **Signature**: `(engineRoot: string, overrides?: Readonly<Record<string, string>>) => Record<string, string>`

### createNativeV8BuildDefaults

- **Kind**: `function`
- **Signature**: `(options: NativeV8BuildDefaultsOptions) => { cssCodeSplit: boolean; modulePreload: boolean; reportCompressedSize: boolean; outDir: string; emptyOutDir: boolean; minify: boolean; cssMinify: boolean; t…`

### createNativeV8UiBundlePlugin

- **Kind**: `function`
- **Signature**: `(options: NativeV8UiBundlePluginOptions) => Promise<NativeV8VitePlugin>`

### createNativeV8UnicodeRegexPlugin

- **Kind**: `function`
- **Signature**: `() => NativeV8VitePlugin`

### createNativeV8WorkerPlugins

- **Kind**: `function`
- **Signature**: `(options: NativeV8ZeroNodePluginOptions) => NativeV8VitePlugin[]`

### createNativeV8ZeroNodePlugin

- **Kind**: `function`
- **Signature**: `(options: NativeV8ZeroNodePluginOptions) => NativeV8VitePlugin`

### DEFAULT_ZERO_WASM_STUBS

- **Kind**: `const`
- **Signature**: `readonly string[]`

### NativeV8BuildDefaultsOptions

- **Kind**: `interface`
- **Signature**: `interface NativeV8BuildDefaultsOptions { outDir; input; entryFileNames? }`

| Member | Required | Type |
|---|---|---|
| `outDir` | yes | `string` |
| `input` | yes | `string` |
| `entryFileNames` | no | `string` |

### NativeV8DynamicAssetRoot

- **Kind**: `interface`
- **Signature**: `interface NativeV8DynamicAssetRoot { dir; prefix; exts? }`

| Member | Required | Type |
|---|---|---|
| `dir` | yes | `string` |
| `prefix` | yes | `string` |
| `exts` | no | `RegExp` |

### NativeV8UiBundlePluginOptions

- **Kind**: `interface`
- **Signature**: `interface NativeV8UiBundlePluginOptions { engineRoot; assetRoot; uiRoots?; dynamicAssetRoots?; indexGroups?; dedupeAssetRoots?; pluginName? }`

| Member | Required | Type |
|---|---|---|
| `engineRoot` | yes | `string` |
| `assetRoot` | yes | `string` |
| `uiRoots` | no | `readonly string[]` |
| `dynamicAssetRoots` | no | `readonly NativeV8DynamicAssetRoot[]` |
| `indexGroups` | no | `readonly NativeV8UiIndexGroup[]` |
| `dedupeAssetRoots` | no | `boolean` |
| `pluginName` | no | `string` |

### NativeV8UiIndexGroup

- **Kind**: `interface`
- **Signature**: `interface NativeV8UiIndexGroup { source; paths }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `paths` | yes | `readonly string[]` |

### NativeV8ViteBundleItem

- **Kind**: `interface`
- **Signature**: `interface NativeV8ViteBundleItem { type; fileName; source? }`

| Member | Required | Type |
|---|---|---|
| `type` | yes | `'asset' \| 'chunk'` |
| `fileName` | yes | `string` |
| `source` | no | `string \| Uint8Array` |

### NativeV8VitePlugin

- **Kind**: `interface`
- **Signature**: `interface NativeV8VitePlugin { name; enforce?; resolveId?; load?; transform?; generateBundle? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `enforce` | no | `'pre' \| 'post'` |
| `resolveId` | no | `(this: NativeV8VitePluginContext, source: string, importer?: string) => string \| null \| undefined` |
| `load` | no | `(id: string) => string \| null \| undefined` |
| `transform` | no | `(code: string, id: string) => { code: string; map: null } \| null` |
| `generateBundle` | no | `{ readonly order?: 'pre' \| 'post'; handler( this: NativeV8VitePluginContext, options: unknown, bund…` |

### NativeV8VitePluginContext

- **Kind**: `interface`
- **Signature**: `interface NativeV8VitePluginContext { error; emitFile }`

| Member | Required | Type |
|---|---|---|
| `error` | yes | `(message: string) => never` |
| `emitFile` | yes | `(asset: { type: 'asset'; fileName: string; source: string \| Uint8Array }) => string` |

### NativeV8ZeroNodePluginOptions

- **Kind**: `interface`
- **Signature**: `interface NativeV8ZeroNodePluginOptions { engineRoot; packageAliases?; extraAliases?; wasmStubs? }`

| Member | Required | Type |
|---|---|---|
| `engineRoot` | yes | `string` |
| `packageAliases` | no | `Readonly<Record<string, string>>` |
| `extraAliases` | no | `Readonly<Record<string, string>>` |
| `wasmStubs` | no | `readonly string[]` |

### resolveForgeaxEngineRoot

- **Kind**: `function`
- **Signature**: `(options: ResolveForgeaxEngineRootOptions) => string`

### ResolveForgeaxEngineRootOptions

- **Kind**: `interface`
- **Signature**: `interface ResolveForgeaxEngineRootOptions { candidateRoots?; sdkEngineLinkPath? }`

| Member | Required | Type |
|---|---|---|
| `candidateRoots` | no | `readonly (string \| undefined)[]` |
| `sdkEngineLinkPath` | no | `string` |
