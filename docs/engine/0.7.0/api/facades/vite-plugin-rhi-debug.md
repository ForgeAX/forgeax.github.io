# @forgeax/engine/vite-plugin-rhi-debug

> ForgeAX Engine 0.7.0 · Tier: `game` · 20 exports

Vite serve-only raw .rhitape capture provider with strict validation and atomic persistence.

```ts
import { ... } from '@forgeax/engine/vite-plugin-rhi-debug';
```

## Exports

### CaptureProvider

- **Kind**: `interface`
- **Signature**: `interface CaptureProvider { id }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |

### CaptureProviderError

- **Kind**: `type`
- **Signature**: `type CaptureProviderError = | { readonly code: 'capture-target-unavailable'; readonly providerIds: readonly string[] } | { readonly code: 'capture-target-ambiguous'; readonly providerIds: readonly st…`

### CHUNK_DIGEST_HEADER

- **Kind**: `const`
- **Signature**: `"x-forgeax-chunk-digest"`

### createRawTapeProvider

- **Kind**: `function`
- **Signature**: `(options: RawTapeProviderOptions) => RawTapeProvider`

### MAX_CHUNK_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Largest accepted chunk body; bounds dev-server memory per request.

### RAW_TAPE_ROUTE

- **Kind**: `const`
- **Signature**: `"/__forgeax-debug/tape"`

### RawTapeArtifactRef

- **Kind**: `interface`
- **Signature**: `interface RawTapeArtifactRef { kind; digest; path; bytes }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'rhi-tape'` |
| `digest` | yes | `string` |
| `path` | yes | `string` |
| `bytes` | yes | `number` |

### RawTapeProvider

- **Kind**: `interface`
- **Signature**: `interface RawTapeProvider { accept; status; putChunk; commit }`

| Member | Required | Type |
|---|---|---|
| `accept` | yes | `(upload: RawTapeUpload) => Promise<ProviderResult<RawTapeArtifactRef, ViteProviderErro…` |
| `status` | yes | `(runId: string, size: number) => Promise< ProviderResult< { readonly size: number; readonly …` |
| `putChunk` | yes | `(upload: TapeChunkUpload) => Promise<ProviderResult<TapeChunk, ViteProviderError>>` |
| `commit` | yes | `(commit: TapeCommit) => Promise<ProviderResult<RawTapeArtifactRef, ViteProviderErro…` |

### RawTapeProviderOptions

- **Kind**: `interface`
- **Signature**: `interface RawTapeProviderOptions { rootDir; writeFile? }`

| Member | Required | Type |
|---|---|---|
| `rootDir` | yes | `string` |
| `writeFile` | no | `(path: string, bytes: Uint8Array) => Promise<void>` |

### RawTapeUpload

- **Kind**: `interface`
- **Signature**: `interface RawTapeUpload { runId; contentType; bytes }`

| Member | Required | Type |
|---|---|---|
| `runId` | yes | `string` |
| `contentType` | yes | `string` |
| `bytes` | yes | `Uint8Array` |

### RhiDebugPluginOptions

- **Kind**: `interface`
- **Signature**: `interface RhiDebugPluginOptions { rootDir? }`

| Member | Required | Type |
|---|---|---|
| `rootDir` | no | `string` |

### RHITAPE_MIME

- **Kind**: `const`
- **Signature**: `"application/x-forgeax-rhitape"`

### selectCaptureProvider

- **Kind**: `function`
- **Signature**: `(providers: readonly CaptureProvider[]) => ProviderResult<CaptureProvider, CaptureProviderError>`

### TAPE_CHUNKS_ROUTE

- **Kind**: `const`
- **Signature**: `"/__forgeax-debug/tape/chunks"`
- **Summary**: GET: held chunks for `runId`+`size`; PUT: one chunk at `offset` with its digest header.

### TAPE_COMMIT_ROUTE

- **Kind**: `const`
- **Signature**: `"/__forgeax-debug/tape/commit"`
- **Summary**: POST `{ size, chunks }`: verify coverage, validate the container, publish atomically.

### TapeChunk

- **Kind**: `interface`
- **Signature**: `interface TapeChunk { offset; length; digest }`

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `length` | yes | `number` |
| `digest` | yes | `string` |

### TapeChunkUpload

- **Kind**: `interface`
- **Signature**: `interface TapeChunkUpload { runId; size; offset; digest; bytes }`

| Member | Required | Type |
|---|---|---|
| `runId` | yes | `string` |
| `size` | yes | `number` |
| `offset` | yes | `number` |
| `digest` | yes | `string` |
| `bytes` | yes | `Uint8Array` |

### TapeCommit

- **Kind**: `interface`
- **Signature**: `interface TapeCommit { runId; size; chunks }`

| Member | Required | Type |
|---|---|---|
| `runId` | yes | `string` |
| `size` | yes | `number` |
| `chunks` | yes | `readonly TapeChunk[]` |

### vitePluginRhiDebug

- **Kind**: `function`
- **Signature**: `(options?: RhiDebugPluginOptions) => Plugin`

### ViteProviderError

- **Kind**: `type`
- **Signature**: `type ViteProviderError = | CaptureProviderError | { readonly code: | 'capture-run-id-invalid' | 'capture-mime-invalid' | 'capture-tape-invalid' | 'capture-upload-incomplete' | 'capture-chunk-invalid'…`
