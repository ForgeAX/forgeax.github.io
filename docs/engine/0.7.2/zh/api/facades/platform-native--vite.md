# @forgeax/engine/platform-native/vite

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 17 个导出

ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, Player storage, media decoding, bounded Worker pool, NativeBridge, zero node:* in runtime core).

```ts
import { ... } from '@forgeax/engine/platform-native/vite';
```

## 导出符号

### createDefaultEnginePackageAliases

- **类型**: `function`
- **签名**: `(engineRoot: string, overrides?: Readonly<Record<string, string>>) => Record<string, string>`

### createNativeV8BuildDefaults

- **类型**: `function`
- **签名**: `(options: NativeV8BuildDefaultsOptions) => { cssCodeSplit: boolean; modulePreload: boolean; reportCompressedSize: boolean; outDir: string; emptyOutDir: boolean; minify: boolean; cssMinify: boolean; t…`

### createNativeV8UiBundlePlugin

- **类型**: `function`
- **签名**: `(options: NativeV8UiBundlePluginOptions) => Promise<NativeV8VitePlugin>`

### createNativeV8UnicodeRegexPlugin

- **类型**: `function`
- **签名**: `() => NativeV8VitePlugin`

### createNativeV8WorkerPlugins

- **类型**: `function`
- **签名**: `(options: NativeV8ZeroNodePluginOptions) => NativeV8VitePlugin[]`

### createNativeV8ZeroNodePlugin

- **类型**: `function`
- **签名**: `(options: NativeV8ZeroNodePluginOptions) => NativeV8VitePlugin`

### DEFAULT_ZERO_WASM_STUBS

- **类型**: `const`
- **签名**: `readonly string[]`

### NativeV8BuildDefaultsOptions

- **类型**: `interface`
- **签名**: `interface NativeV8BuildDefaultsOptions { outDir; input; entryFileNames? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `outDir` | 是 | `string` |
| `input` | 是 | `string` |
| `entryFileNames` | 否 | `string` |

### NativeV8DynamicAssetRoot

- **类型**: `interface`
- **签名**: `interface NativeV8DynamicAssetRoot { dir; prefix; exts? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dir` | 是 | `string` |
| `prefix` | 是 | `string` |
| `exts` | 否 | `RegExp` |

### NativeV8UiBundlePluginOptions

- **类型**: `interface`
- **签名**: `interface NativeV8UiBundlePluginOptions { engineRoot; assetRoot; uiRoots?; dynamicAssetRoots?; indexGroups?; dedupeAssetRoots?; pluginName? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `engineRoot` | 是 | `string` |
| `assetRoot` | 是 | `string` |
| `uiRoots` | 否 | `readonly string[]` |
| `dynamicAssetRoots` | 否 | `readonly NativeV8DynamicAssetRoot[]` |
| `indexGroups` | 否 | `readonly NativeV8UiIndexGroup[]` |
| `dedupeAssetRoots` | 否 | `boolean` |
| `pluginName` | 否 | `string` |

### NativeV8UiIndexGroup

- **类型**: `interface`
- **签名**: `interface NativeV8UiIndexGroup { source; paths }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `paths` | 是 | `readonly string[]` |

### NativeV8ViteBundleItem

- **类型**: `interface`
- **签名**: `interface NativeV8ViteBundleItem { type; fileName; source? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'asset' \| 'chunk'` |
| `fileName` | 是 | `string` |
| `source` | 否 | `string \| Uint8Array` |

### NativeV8VitePlugin

- **类型**: `interface`
- **签名**: `interface NativeV8VitePlugin { name; enforce?; resolveId?; load?; transform?; generateBundle? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `enforce` | 否 | `'pre' \| 'post'` |
| `resolveId` | 否 | `(this: NativeV8VitePluginContext, source: string, importer?: string) => string \| null \| undefined` |
| `load` | 否 | `(id: string) => string \| null \| undefined` |
| `transform` | 否 | `(code: string, id: string) => { code: string; map: null } \| null` |
| `generateBundle` | 否 | `{ readonly order?: 'pre' \| 'post'; handler( this: NativeV8VitePluginContext, options: unknown, bund…` |

### NativeV8VitePluginContext

- **类型**: `interface`
- **签名**: `interface NativeV8VitePluginContext { error; emitFile }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `error` | 是 | `(message: string) => never` |
| `emitFile` | 是 | `(asset: { type: 'asset'; fileName: string; source: string \| Uint8Array }) => string` |

### NativeV8ZeroNodePluginOptions

- **类型**: `interface`
- **签名**: `interface NativeV8ZeroNodePluginOptions { engineRoot; packageAliases?; extraAliases?; wasmStubs? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `engineRoot` | 是 | `string` |
| `packageAliases` | 否 | `Readonly<Record<string, string>>` |
| `extraAliases` | 否 | `Readonly<Record<string, string>>` |
| `wasmStubs` | 否 | `readonly string[]` |

### resolveForgeaxEngineRoot

- **类型**: `function`
- **签名**: `(options: ResolveForgeaxEngineRootOptions) => string`

### ResolveForgeaxEngineRootOptions

- **类型**: `interface`
- **签名**: `interface ResolveForgeaxEngineRootOptions { candidateRoots?; sdkEngineLinkPath? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateRoots` | 否 | `readonly (string \| undefined)[]` |
| `sdkEngineLinkPath` | 否 | `string` |
