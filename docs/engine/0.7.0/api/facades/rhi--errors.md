# @forgeax/engine/rhi/errors

> ForgeAX Engine 0.7.0 · Tier: `game` · 23 exports

Pure-interface RHI surface for forgeax-engine — shape-aligned with @webgpu/types, op-set is wgpu superset capability-gated, opaque handles, math-free.

```ts
import { ... } from '@forgeax/engine/rhi/errors';
```

## Exports

### commandEncoderFinished

- **Kind**: `function`
- **Signature**: `(kind?: "command" | "render bundle") => RhiError`

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### limitExceeded

- **Kind**: `function`
- **Signature**: `(limitName?: string | undefined) => RhiError`

### LimitExceededDetail

- **Kind**: `interface`
- **Signature**: `interface LimitExceededDetail { maxStorageBufferBindingSize; requestedBytes }`
- **Summary**: Detail structure exclusive to the `limit-exceeded` path.

| Member | Required | Type |
|---|---|---|
| `maxStorageBufferBindingSize` | yes | `number` |
| `requestedBytes` | yes | `number` |

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### queueSubmitFailed

- **Kind**: `function`
- **Signature**: `(detailMessage?: string | undefined) => RhiError`

### queueWriteBufferOutOfBounds

- **Kind**: `function`
- **Signature**: `(args: { offset: number; byteLength: number; bufferSize: number; }) => RhiError`

### renderPassNotEnded

- **Kind**: `function`
- **Signature**: `() => RhiError`

### Result

- **Kind**: `type`
- **Signature**: `type Result = ResultOk<T> | ResultErr<E>`
- **Summary**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### ResultErr

- **Kind**: `interface`
- **Signature**: `interface ResultErr { ok; error; unwrap; unwrapOr }`
- **Summary**: Failure branch — plain field access (`.ok === false`, `.error: E`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `false` |
| `error` | yes | `E` |
| `unwrap` | yes | `() => never` |
| `unwrapOr` | yes | `(defaultValue: T) => T` |

### ResultOk

- **Kind**: `interface`
- **Signature**: `interface ResultOk { ok; value; unwrap; unwrapOr }`
- **Summary**: Success branch — plain field access (`.ok === true`, `.value: T`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `true` |
| `value` | yes | `T` |
| `unwrap` | yes | `() => T` |
| `unwrapOr` | yes | `(defaultValue: T) => T` |

### RhiAssetNotRegisteredDetail

- **Kind**: `interface`
- **Signature**: `interface RhiAssetNotRegisteredDetail { assetHandle }`
- **Summary**: Detail structure exclusive to the `asset-not-registered` path (D-S6).

| Member | Required | Type |
|---|---|---|
| `assetHandle` | yes | `number` |

### RhiError

- **Kind**: `class`
- **Signature**: `class RhiError { runtimeFailure(), invalidDescriptor(), alreadyDestroyed(), featureNotEnabled(), unavailable() }`
- **Summary**: Structured RHI error.

### RhiErrorCode

- **Kind**: `type`
- **Signature**: `type RhiErrorCode = | 'adapter-unavailable' | 'feature-not-enabled' | 'limit-exceeded' | 'shader-compile-failed' | 'rhi-not-available' | 'webgpu-runtime-error' | 'command-encoder-finished' | 'render-…`
- **Summary**: Closed RhiErrorCode union.

### RhiErrorDetail

- **Kind**: `type`
- **Signature**: `type RhiErrorDetail = | RhiPipelineLibraryLimitDetail | RhiShaderCompileDetail | RhiAssetNotRegisteredDetail | RhiWebgpuRuntimeDetail | LimitExceededDetail | RhiMultiLightDetail | RhiInstancingExceed…`

### RhiInstancingExceedsUniformCapDetail

- **Kind**: `interface`
- **Signature**: `interface RhiInstancingExceedsUniformCapDetail { requested; limit; scope }`
- **Summary**: Detail structure exclusive to the `'instancing-exceeds-uniform-cap'` path (feat-20260622-chunk-gpu-instancing-sprite-tilemap M2 / w10 + plan-strategy 2 D-2 + research N-1).

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `number` |
| `limit` | yes | `128` |
| `scope` | yes | `'sprite' \| 'tilemap-chunk'` |

### RhiMultiLightDetail

- **Kind**: `interface`
- **Signature**: `interface RhiMultiLightDetail { type; got }`
- **Summary**: Detail structure exclusive to the `'render-system-multi-light'` path.

| Member | Required | Type |
|---|---|---|
| `type` | yes | `'directional'` |
| `got` | yes | `number` |

### RhiPipelineLibraryLimitDetail

- **Kind**: `interface`
- **Signature**: `interface RhiPipelineLibraryLimitDetail { kind; operation; limit; requested; maximum }`
- **Summary**: Tagged union of `.detail` shapes carried by structured errors.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'pipeline-library-limit'` |
| `operation` | yes | `'export' \| 'input'` |
| `limit` | yes | `'outputBytes' \| 'temporaryBytes' \| 'entries'` |
| `requested` | yes | `number` |
| `maximum` | yes | `number` |

### RhiShaderCompileDetail

- **Kind**: `interface`
- **Signature**: `interface RhiShaderCompileDetail { compilerMessages }`
- **Summary**: Detail structure exclusive to the `shader-compile-failed` path.

| Member | Required | Type |
|---|---|---|
| `compilerMessages` | yes | `readonly GPUCompilationMessage[]` |

### RhiTextureFormatCapabilityUnavailableDetail

- **Kind**: `interface`
- **Signature**: `interface RhiTextureFormatCapabilityUnavailableDetail { stage; deviceGeneration; reason }`
- **Summary**: Detail for an incomplete device-owned texture-format profile probe.

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `string` |
| `deviceGeneration` | yes | `number` |
| `reason` | yes | `string` |

### RhiWebgpuRuntimeCause

- **Kind**: `interface`
- **Signature**: `interface RhiWebgpuRuntimeCause { code; message; name?; detail? }`
- **Summary**: Structured non-RHI causes carried by a `webgpu-runtime-error` wrapper.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `message` | yes | `string` |
| `name` | no | `string` |
| `detail` | no | `object` |

### RhiWebgpuRuntimeDetail

- **Kind**: `interface`
- **Signature**: `interface RhiWebgpuRuntimeDetail { error }`

| Member | Required | Type |
|---|---|---|
| `error` | yes | `RhiError \| RhiWebgpuRuntimeCause` |

### shaderCompileFailed

- **Kind**: `function`
- **Signature**: `(compilerMessages: readonly GPUCompilationMessage[]) => RhiError`
