# @forgeax/engine/rhi/errors

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 23 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/rhi/errors';
```

## 导出符号

### commandEncoderFinished

- **类型**: `function`
- **签名**: `(kind?: "command" | "render bundle") => RhiError`

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### limitExceeded

- **类型**: `function`
- **签名**: `(limitName?: string | undefined) => RhiError`

### LimitExceededDetail

- **类型**: `interface`
- **签名**: `interface LimitExceededDetail { maxStorageBufferBindingSize; requestedBytes }`
- **说明**: Detail structure exclusive to the `limit-exceeded` path.

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxStorageBufferBindingSize` | 是 | `number` |
| `requestedBytes` | 是 | `number` |

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### queueSubmitFailed

- **类型**: `function`
- **签名**: `(detailMessage?: string | undefined) => RhiError`

### queueWriteBufferOutOfBounds

- **类型**: `function`
- **签名**: `(args: { offset: number; byteLength: number; bufferSize: number; }) => RhiError`

### renderPassNotEnded

- **类型**: `function`
- **签名**: `() => RhiError`

### Result

- **类型**: `type`
- **签名**: `type Result = ResultOk<T> | ResultErr<E>`
- **说明**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### ResultErr

- **类型**: `interface`
- **签名**: `interface ResultErr { ok; error; unwrap; unwrapOr }`
- **说明**: Failure branch — plain field access (`.ok === false`, `.error: E`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `false` |
| `error` | 是 | `E` |
| `unwrap` | 是 | `() => never` |
| `unwrapOr` | 是 | `(defaultValue: T) => T` |

### ResultOk

- **类型**: `interface`
- **签名**: `interface ResultOk { ok; value; unwrap; unwrapOr }`
- **说明**: Success branch — plain field access (`.ok === true`, `.value: T`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `true` |
| `value` | 是 | `T` |
| `unwrap` | 是 | `() => T` |
| `unwrapOr` | 是 | `(defaultValue: T) => T` |

### RhiAssetNotRegisteredDetail

- **类型**: `interface`
- **签名**: `interface RhiAssetNotRegisteredDetail { assetHandle }`
- **说明**: Detail structure exclusive to the `asset-not-registered` path (D-S6).

| 成员 | 必填 | 类型 |
|---|---|---|
| `assetHandle` | 是 | `number` |

### RhiError

- **类型**: `class`
- **签名**: `class RhiError { runtimeFailure(), invalidDescriptor(), alreadyDestroyed(), featureNotEnabled(), unavailable() }`
- **说明**: Structured RHI error.

### RhiErrorCode

- **类型**: `type`
- **签名**: `type RhiErrorCode = | 'adapter-unavailable' | 'feature-not-enabled' | 'limit-exceeded' | 'shader-compile-failed' | 'rhi-not-available' | 'webgpu-runtime-error' | 'command-encoder-finished' | 'render-…`
- **说明**: Closed RhiErrorCode union.

### RhiErrorDetail

- **类型**: `type`
- **签名**: `type RhiErrorDetail = | RhiPipelineLibraryLimitDetail | RhiShaderCompileDetail | RhiAssetNotRegisteredDetail | RhiWebgpuRuntimeDetail | LimitExceededDetail | RhiMultiLightDetail | RhiInstancingExceed…`

### RhiInstancingExceedsUniformCapDetail

- **类型**: `interface`
- **签名**: `interface RhiInstancingExceedsUniformCapDetail { requested; limit; scope }`
- **说明**: Detail structure exclusive to the `'instancing-exceeds-uniform-cap'` path (feat-20260622-chunk-gpu-instancing-sprite-tilemap M2 / w10 + plan-strategy 2 D-2 + research N-1).

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `number` |
| `limit` | 是 | `128` |
| `scope` | 是 | `'sprite' \| 'tilemap-chunk'` |

### RhiMultiLightDetail

- **类型**: `interface`
- **签名**: `interface RhiMultiLightDetail { type; got }`
- **说明**: Detail structure exclusive to the `'render-system-multi-light'` path.

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'directional'` |
| `got` | 是 | `number` |

### RhiPipelineLibraryLimitDetail

- **类型**: `interface`
- **签名**: `interface RhiPipelineLibraryLimitDetail { kind; operation; limit; requested; maximum }`
- **说明**: Tagged union of `.detail` shapes carried by structured errors.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'pipeline-library-limit'` |
| `operation` | 是 | `'export' \| 'input'` |
| `limit` | 是 | `'outputBytes' \| 'temporaryBytes' \| 'entries'` |
| `requested` | 是 | `number` |
| `maximum` | 是 | `number` |

### RhiShaderCompileDetail

- **类型**: `interface`
- **签名**: `interface RhiShaderCompileDetail { compilerMessages }`
- **说明**: Detail structure exclusive to the `shader-compile-failed` path.

| 成员 | 必填 | 类型 |
|---|---|---|
| `compilerMessages` | 是 | `readonly GPUCompilationMessage[]` |

### RhiTextureFormatCapabilityUnavailableDetail

- **类型**: `interface`
- **签名**: `interface RhiTextureFormatCapabilityUnavailableDetail { stage; deviceGeneration; reason }`
- **说明**: Detail for an incomplete device-owned texture-format profile probe.

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `string` |
| `deviceGeneration` | 是 | `number` |
| `reason` | 是 | `string` |

### RhiWebgpuRuntimeCause

- **类型**: `interface`
- **签名**: `interface RhiWebgpuRuntimeCause { code; message; name?; detail? }`
- **说明**: Structured non-RHI causes carried by a `webgpu-runtime-error` wrapper.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `message` | 是 | `string` |
| `name` | 否 | `string` |
| `detail` | 否 | `object` |

### RhiWebgpuRuntimeDetail

- **类型**: `interface`
- **签名**: `interface RhiWebgpuRuntimeDetail { error }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `error` | 是 | `RhiError \| RhiWebgpuRuntimeCause` |

### shaderCompileFailed

- **类型**: `function`
- **签名**: `(compilerMessages: readonly GPUCompilationMessage[]) => RhiError`
