# @forgeax/engine/rhi-debug/vite

> ForgeAX Engine 0.7.1 · Tier: `game` · 34 exports

Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/rhi-debug/vite';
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

### createReplayProxyController

- **Kind**: `function`
- **Signature**: `(options?: ReplayProxyControllerOptions) => ReplayProxyController`

### dispatchReplayProxyRoute

- **Kind**: `function`
- **Signature**: `(controller: ReplayProxyController, pathname: string, contentType: string, body: Uint8Array) => Promise<ReplayProxyHttpResponse>`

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

### REPLAY_CLOSE_ROUTE

- **Kind**: `const`
- **Signature**: `"/__forgeax-debug/replay/close"`

### REPLAY_INSPECT_WORK_ROUTE

- **Kind**: `const`
- **Signature**: `"/__forgeax-debug/replay/inspect-work"`

### REPLAY_OPEN_ROUTE

- **Kind**: `const`
- **Signature**: `"/__forgeax-debug/replay/open"`

### REPLAY_PROXY_PREFIX

- **Kind**: `const`
- **Signature**: `"/__forgeax-debug/replay"`

### REPLAY_READ_RESOURCE_ROUTE

- **Kind**: `const`
- **Signature**: `"/__forgeax-debug/replay/read-resource"`

### ReplayProxyController

- **Kind**: `interface`
- **Signature**: `interface ReplayProxyController { open; inspectWork; readResource; close; dispose }`

| Member | Required | Type |
|---|---|---|
| `open` | yes | `(contentType: string, bytes: Uint8Array) => Promise<ReplayProxyHttpResponse>` |
| `inspectWork` | yes | `(payload: unknown) => Promise<ReplayProxyHttpResponse>` |
| `readResource` | yes | `(payload: unknown) => Promise<ReplayProxyHttpResponse>` |
| `close` | yes | `(payload: unknown) => Promise<ReplayProxyHttpResponse>` |
| `dispose` | yes | `() => Promise<void>` |

### ReplayProxyControllerOptions

- **Kind**: `interface`
- **Signature**: `interface ReplayProxyControllerOptions { rootDir?; openSession? }`

| Member | Required | Type |
|---|---|---|
| `rootDir` | no | `string` |
| `openSession` | no | `ReplayProxySessionOpener` |

### ReplayProxyHttpResponse

- **Kind**: `interface`
- **Signature**: `interface ReplayProxyHttpResponse { status; body }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `number` |
| `body` | yes | `unknown` |

### ReplayProxyProvider

- **Kind**: `type`
- **Signature**: `type ReplayProxyProvider = 'wgpu-native' | 'dawn'`

### ReplayProxySessionHandle

- **Kind**: `interface`
- **Signature**: `interface ReplayProxySessionHandle { provider; session; dispose? }`

| Member | Required | Type |
|---|---|---|
| `provider` | yes | `ReplayProxyProvider` |
| `session` | yes | `Pick<ReplaySession, 'inspectWork' \| 'readResource' \| 'dispose'>` |
| `dispose` | no | `() => Promise<unknown>` |

### ReplayProxySessionOpener

- **Kind**: `type`
- **Signature**: `type ReplayProxySessionOpener = ( tape: Tape, bytes?: Uint8Array, ) => Promise<Result<ReplayProxySessionHandle, RhiDebugError>>`

### RhiDebugPluginOptions

- **Kind**: `interface`
- **Signature**: `interface RhiDebugPluginOptions { rootDir?; replayProxy? }`

| Member | Required | Type |
|---|---|---|
| `rootDir` | no | `string` |
| `replayProxy` | no | `boolean` |

### RHITAPE_MIME

- **Kind**: `const`
- **Signature**: `"application/x-forgeax-rhitape"`

### selectCaptureProvider

- **Kind**: `function`
- **Signature**: `(providers: readonly CaptureProvider[]) => ProviderResult<CaptureProvider, CaptureProviderError>`

### serializeReplayBytes

- **Kind**: `function`
- **Signature**: `(value: unknown) => unknown`
- **Summary**: Recursively serialize any `Uint8Array` payload as a base64 string for JSON transport.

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
