# @forgeax/engine/rhi-debug/browser

> ForgeAX Engine 0.7.0 · Tier: `game` · 5 exports

Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/rhi-debug/browser';
```

## Exports

### BrowserArtifactRef

- **Kind**: `type`
- **Signature**: `type BrowserArtifactRef = Pick<RawTapeArtifactRef, 'kind' | 'digest'> & Partial<RawTapeArtifactRef>`

### BrowserCaptureError

- **Kind**: `type`
- **Signature**: `type BrowserCaptureError = | { readonly code: 'browser-capture-transport-unavailable'; readonly expected: string; readonly hint: string; readonly detail: { readonly endpoint: string; readonly stage: …`

### BrowserCaptureOptions

- **Kind**: `interface`
- **Signature**: `interface BrowserCaptureOptions { endpoint?; runId?; signal?; chunkBytes?; chunkAttempts? }`

| Member | Required | Type |
|---|---|---|
| `endpoint` | no | `string` |
| `runId` | no | `string` |
| `signal` | no | `AbortSignal` |
| `chunkBytes` | no | `number` |
| `chunkAttempts` | no | `number` |

### BrowserUploadStage

- **Kind**: `type`
- **Signature**: `type BrowserUploadStage = 'status' | 'chunk' | 'commit'`

### uploadTape

- **Kind**: `function`
- **Signature**: `(tape: Pick<TapeArtifact, "byteLength" | "chunks">, options?: BrowserCaptureOptions) => Promise<Result<BrowserArtifactRef, BrowserCaptureError>>`
- **Summary**: Resumable chunked upload.
