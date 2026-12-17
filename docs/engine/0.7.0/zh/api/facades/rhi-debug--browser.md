# @forgeax/engine/rhi-debug/browser

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 5 个导出

Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/rhi-debug/browser';
```

## 导出符号

### BrowserArtifactRef

- **类型**: `type`
- **签名**: `type BrowserArtifactRef = Pick<RawTapeArtifactRef, 'kind' | 'digest'> & Partial<RawTapeArtifactRef>`

### BrowserCaptureError

- **类型**: `type`
- **签名**: `type BrowserCaptureError = | { readonly code: 'browser-capture-transport-unavailable'; readonly expected: string; readonly hint: string; readonly detail: { readonly endpoint: string; readonly stage: …`

### BrowserCaptureOptions

- **类型**: `interface`
- **签名**: `interface BrowserCaptureOptions { endpoint?; runId?; signal?; chunkBytes?; chunkAttempts? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endpoint` | 否 | `string` |
| `runId` | 否 | `string` |
| `signal` | 否 | `AbortSignal` |
| `chunkBytes` | 否 | `number` |
| `chunkAttempts` | 否 | `number` |

### BrowserUploadStage

- **类型**: `type`
- **签名**: `type BrowserUploadStage = 'status' | 'chunk' | 'commit'`

### uploadTape

- **类型**: `function`
- **签名**: `(tape: Pick<TapeArtifact, "byteLength" | "chunks">, options?: BrowserCaptureOptions) => Promise<Result<BrowserArtifactRef, BrowserCaptureError>>`
- **说明**: Resumable chunked upload.
