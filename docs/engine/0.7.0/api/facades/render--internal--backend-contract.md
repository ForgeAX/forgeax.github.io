# @forgeax/engine/render/internal/backend-contract

> ForgeAX Engine 0.7.0 · Tier: `game` · 5 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/internal/backend-contract';
```

## Exports

### EngineEnvironmentError

- **Kind**: `class`
- **Signature**: `class EngineEnvironmentError`

### EngineEnvironmentErrorDetail

- **Kind**: `interface`
- **Signature**: `interface EngineEnvironmentErrorDetail { webgpuError?; wgpuError? }`

| Member | Required | Type |
|---|---|---|
| `webgpuError` | no | `RhiError \| Error \| undefined` |
| `wgpuError` | no | `RhiError \| Error \| undefined` |

### loadRhiPack

- **Kind**: `function`
- **Signature**: `(mod: Record<string, unknown>, instrumentation?: RhiBackendPack["instrumentation"]) => RhiBackendPack`
- **Summary**: Project a backend module into the Render-owned injected pack contract.

### RhiBackendInstrumentation

- **Kind**: `interface`
- **Signature**: `interface RhiBackendInstrumentation { resolvePipelineReference?; isCaptureGenerationCurrent?; resolveSurfaceDevice?; beforeSubmit?; deviceLost?; onFrameBoundary?; onDeviceLost? }`
- **Summary**: Optional host hooks for recorder and device-lifecycle capabilities.

| Member | Required | Type |
|---|---|---|
| `resolvePipelineReference` | no | `( device: RhiDevice, pipeline: RenderPipeline, ) => RecordedPipelineReference \| undefined` |
| `isCaptureGenerationCurrent` | no | `(generation: number) => boolean` |
| `resolveSurfaceDevice` | no | `(device: RhiDevice) => Result<RhiDevice, RhiError>` |
| `beforeSubmit` | no | `(device: RhiDevice) => RhiError \| undefined` |
| `deviceLost` | no | `(device: RhiDevice) => RhiDevice['lost']` |
| `onFrameBoundary` | no | `() => void` |
| `onDeviceLost` | no | `() => void` |

### RhiBackendPack

- **Kind**: `interface`
- **Signature**: `interface RhiBackendPack { rhi; createShaderModule?; prepareShaderModule?; createShaderModuleImmediate?; translateErrorEventToRhiError?; disposeDevice?; _internal_getRawDevice?; instrumentation? }`
- **Summary**: Runtime-owned backend services injected into the render assembly.

| Member | Required | Type |
|---|---|---|
| `rhi` | yes | `RhiInstance & { readonly acquireCanvasContext: (canvas: RhiCanvasTarget) => Result<RhiCanvasContext…` |
| `createShaderModule` | no | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Promise<Result<Shader…` |
| `prepareShaderModule` | no | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Result< { readonly mo…` |
| `createShaderModuleImmediate` | no | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Result<ShaderModule, …` |
| `translateErrorEventToRhiError` | no | `(event: unknown) => { readonly ok: false; readonly error: RhiError; }` |
| `disposeDevice` | no | `(device: RhiDevice) => void` |
| `_internal_getRawDevice` | no | `(device: RhiDevice) => unknown \| undefined` |
| `instrumentation` | no | `RhiBackendInstrumentation` |
