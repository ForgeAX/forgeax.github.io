# @forgeax/engine/rhi-debug/vite

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 34 个导出

Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/rhi-debug/vite';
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

### createReplayProxyController

- **类型**: `function`
- **签名**: `(options?: ReplayProxyControllerOptions) => ReplayProxyController`

### dispatchReplayProxyRoute

- **类型**: `function`
- **签名**: `(controller: ReplayProxyController, pathname: string, contentType: string, body: Uint8Array) => Promise<ReplayProxyHttpResponse>`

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

### REPLAY_CLOSE_ROUTE

- **类型**: `const`
- **签名**: `"/__forgeax-debug/replay/close"`

### REPLAY_INSPECT_WORK_ROUTE

- **类型**: `const`
- **签名**: `"/__forgeax-debug/replay/inspect-work"`

### REPLAY_OPEN_ROUTE

- **类型**: `const`
- **签名**: `"/__forgeax-debug/replay/open"`

### REPLAY_PROXY_PREFIX

- **类型**: `const`
- **签名**: `"/__forgeax-debug/replay"`

### REPLAY_READ_RESOURCE_ROUTE

- **类型**: `const`
- **签名**: `"/__forgeax-debug/replay/read-resource"`

### ReplayProxyController

- **类型**: `interface`
- **签名**: `interface ReplayProxyController { open; inspectWork; readResource; close; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `open` | 是 | `(contentType: string, bytes: Uint8Array) => Promise<ReplayProxyHttpResponse>` |
| `inspectWork` | 是 | `(payload: unknown) => Promise<ReplayProxyHttpResponse>` |
| `readResource` | 是 | `(payload: unknown) => Promise<ReplayProxyHttpResponse>` |
| `close` | 是 | `(payload: unknown) => Promise<ReplayProxyHttpResponse>` |
| `dispose` | 是 | `() => Promise<void>` |

### ReplayProxyControllerOptions

- **类型**: `interface`
- **签名**: `interface ReplayProxyControllerOptions { rootDir?; openSession? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rootDir` | 否 | `string` |
| `openSession` | 否 | `ReplayProxySessionOpener` |

### ReplayProxyHttpResponse

- **类型**: `interface`
- **签名**: `interface ReplayProxyHttpResponse { status; body }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `number` |
| `body` | 是 | `unknown` |

### ReplayProxyProvider

- **类型**: `type`
- **签名**: `type ReplayProxyProvider = 'wgpu-native' | 'dawn'`

### ReplayProxySessionHandle

- **类型**: `interface`
- **签名**: `interface ReplayProxySessionHandle { provider; session; dispose? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `provider` | 是 | `ReplayProxyProvider` |
| `session` | 是 | `Pick<ReplaySession, 'inspectWork' \| 'readResource' \| 'dispose'>` |
| `dispose` | 否 | `() => Promise<unknown>` |

### ReplayProxySessionOpener

- **类型**: `type`
- **签名**: `type ReplayProxySessionOpener = ( tape: Tape, bytes?: Uint8Array, ) => Promise<Result<ReplayProxySessionHandle, RhiDebugError>>`

### RhiDebugPluginOptions

- **类型**: `interface`
- **签名**: `interface RhiDebugPluginOptions { rootDir?; replayProxy? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rootDir` | 否 | `string` |
| `replayProxy` | 否 | `boolean` |

### RHITAPE_MIME

- **类型**: `const`
- **签名**: `"application/x-forgeax-rhitape"`

### selectCaptureProvider

- **类型**: `function`
- **签名**: `(providers: readonly CaptureProvider[]) => ProviderResult<CaptureProvider, CaptureProviderError>`

### serializeReplayBytes

- **类型**: `function`
- **签名**: `(value: unknown) => unknown`
- **说明**: Recursively serialize any `Uint8Array` payload as a base64 string for JSON transport.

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
