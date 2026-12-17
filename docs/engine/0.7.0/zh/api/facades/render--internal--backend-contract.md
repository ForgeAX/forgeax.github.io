# @forgeax/engine/render/internal/backend-contract

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 5 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/internal/backend-contract';
```

## 导出符号

### EngineEnvironmentError

- **类型**: `class`
- **签名**: `class EngineEnvironmentError`

### EngineEnvironmentErrorDetail

- **类型**: `interface`
- **签名**: `interface EngineEnvironmentErrorDetail { webgpuError?; wgpuError? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `webgpuError` | 否 | `RhiError \| Error \| undefined` |
| `wgpuError` | 否 | `RhiError \| Error \| undefined` |

### loadRhiPack

- **类型**: `function`
- **签名**: `(mod: Record<string, unknown>, instrumentation?: RhiBackendPack["instrumentation"]) => RhiBackendPack`
- **说明**: Project a backend module into the Render-owned injected pack contract.

### RhiBackendInstrumentation

- **类型**: `interface`
- **签名**: `interface RhiBackendInstrumentation { resolvePipelineReference?; isCaptureGenerationCurrent?; resolveSurfaceDevice?; beforeSubmit?; deviceLost?; onFrameBoundary?; onDeviceLost? }`
- **说明**: Optional host hooks for recorder and device-lifecycle capabilities.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolvePipelineReference` | 否 | `( device: RhiDevice, pipeline: RenderPipeline, ) => RecordedPipelineReference \| undefined` |
| `isCaptureGenerationCurrent` | 否 | `(generation: number) => boolean` |
| `resolveSurfaceDevice` | 否 | `(device: RhiDevice) => Result<RhiDevice, RhiError>` |
| `beforeSubmit` | 否 | `(device: RhiDevice) => RhiError \| undefined` |
| `deviceLost` | 否 | `(device: RhiDevice) => RhiDevice['lost']` |
| `onFrameBoundary` | 否 | `() => void` |
| `onDeviceLost` | 否 | `() => void` |

### RhiBackendPack

- **类型**: `interface`
- **签名**: `interface RhiBackendPack { rhi; createShaderModule?; prepareShaderModule?; createShaderModuleImmediate?; translateErrorEventToRhiError?; disposeDevice?; _internal_getRawDevice?; instrumentation? }`
- **说明**: Runtime-owned backend services injected into the render assembly.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rhi` | 是 | `RhiInstance & { readonly acquireCanvasContext: (canvas: RhiCanvasTarget) => Result<RhiCanvasContext…` |
| `createShaderModule` | 否 | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Promise<Result<Shader…` |
| `prepareShaderModule` | 否 | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Result< { readonly mo…` |
| `createShaderModuleImmediate` | 否 | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Result<ShaderModule, …` |
| `translateErrorEventToRhiError` | 否 | `(event: unknown) => { readonly ok: false; readonly error: RhiError; }` |
| `disposeDevice` | 否 | `(device: RhiDevice) => void` |
| `_internal_getRawDevice` | 否 | `(device: RhiDevice) => unknown \| undefined` |
| `instrumentation` | 否 | `RhiBackendInstrumentation` |
