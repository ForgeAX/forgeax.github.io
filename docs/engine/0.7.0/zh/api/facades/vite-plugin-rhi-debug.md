# @forgeax/engine/vite-plugin-rhi-debug

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 20 个导出

Vite serve-only raw .rhitape capture provider with strict validation and atomic persistence.

```ts
import { ... } from '@forgeax/engine/vite-plugin-rhi-debug';
```

## 导出符号

### CaptureProvider

- **类型**: `interface`
- **签名**: `interface CaptureProvider { id }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |

### CaptureProviderError

- **类型**: `type`
- **签名**: `type CaptureProviderError = | { readonly code: 'capture-target-unavailable'; readonly providerIds: readonly string[] } | { readonly code: 'capture-target-ambiguous'; readonly providerIds: readonly st…`

### CHUNK_DIGEST_HEADER

- **类型**: `const`
- **签名**: `"x-forgeax-chunk-digest"`

### createRawTapeProvider

- **类型**: `function`
- **签名**: `(options: RawTapeProviderOptions) => RawTapeProvider`

### MAX_CHUNK_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Largest accepted chunk body; bounds dev-server memory per request.

### RAW_TAPE_ROUTE

- **类型**: `const`
- **签名**: `"/__forgeax-debug/tape"`

### RawTapeArtifactRef

- **类型**: `interface`
- **签名**: `interface RawTapeArtifactRef { kind; digest; path; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'rhi-tape'` |
| `digest` | 是 | `string` |
| `path` | 是 | `string` |
| `bytes` | 是 | `number` |

### RawTapeProvider

- **类型**: `interface`
- **签名**: `interface RawTapeProvider { accept; status; putChunk; commit }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `accept` | 是 | `(upload: RawTapeUpload) => Promise<ProviderResult<RawTapeArtifactRef, ViteProviderErro…` |
| `status` | 是 | `(runId: string, size: number) => Promise< ProviderResult< { readonly size: number; readonly …` |
| `putChunk` | 是 | `(upload: TapeChunkUpload) => Promise<ProviderResult<TapeChunk, ViteProviderError>>` |
| `commit` | 是 | `(commit: TapeCommit) => Promise<ProviderResult<RawTapeArtifactRef, ViteProviderErro…` |

### RawTapeProviderOptions

- **类型**: `interface`
- **签名**: `interface RawTapeProviderOptions { rootDir; writeFile? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rootDir` | 是 | `string` |
| `writeFile` | 否 | `(path: string, bytes: Uint8Array) => Promise<void>` |

### RawTapeUpload

- **类型**: `interface`
- **签名**: `interface RawTapeUpload { runId; contentType; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 是 | `string` |
| `contentType` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |

### RhiDebugPluginOptions

- **类型**: `interface`
- **签名**: `interface RhiDebugPluginOptions { rootDir? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rootDir` | 否 | `string` |

### RHITAPE_MIME

- **类型**: `const`
- **签名**: `"application/x-forgeax-rhitape"`

### selectCaptureProvider

- **类型**: `function`
- **签名**: `(providers: readonly CaptureProvider[]) => ProviderResult<CaptureProvider, CaptureProviderError>`

### TAPE_CHUNKS_ROUTE

- **类型**: `const`
- **签名**: `"/__forgeax-debug/tape/chunks"`
- **说明**: GET: held chunks for `runId`+`size`; PUT: one chunk at `offset` with its digest header.

### TAPE_COMMIT_ROUTE

- **类型**: `const`
- **签名**: `"/__forgeax-debug/tape/commit"`
- **说明**: POST `{ size, chunks }`: verify coverage, validate the container, publish atomically.

### TapeChunk

- **类型**: `interface`
- **签名**: `interface TapeChunk { offset; length; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `length` | 是 | `number` |
| `digest` | 是 | `string` |

### TapeChunkUpload

- **类型**: `interface`
- **签名**: `interface TapeChunkUpload { runId; size; offset; digest; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 是 | `string` |
| `size` | 是 | `number` |
| `offset` | 是 | `number` |
| `digest` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |

### TapeCommit

- **类型**: `interface`
- **签名**: `interface TapeCommit { runId; size; chunks }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 是 | `string` |
| `size` | 是 | `number` |
| `chunks` | 是 | `readonly TapeChunk[]` |

### vitePluginRhiDebug

- **类型**: `function`
- **签名**: `(options?: RhiDebugPluginOptions) => Plugin`

### ViteProviderError

- **类型**: `type`
- **签名**: `type ViteProviderError = | CaptureProviderError | { readonly code: | 'capture-run-id-invalid' | 'capture-mime-invalid' | 'capture-tape-invalid' | 'capture-upload-incomplete' | 'capture-chunk-invalid'…`
