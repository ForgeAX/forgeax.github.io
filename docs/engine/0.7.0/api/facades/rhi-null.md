# @forgeax/engine/rhi-null

> ForgeAX Engine 0.7.0 · Tier: `game` · 12 exports

Headless no-op RHI backend for structural unit tests — implements @forgeax/engine-rhi with zero GPU/DOM dependency.

```ts
import { ... } from '@forgeax/engine/rhi-null';
```

## Exports

### acquireCanvasContext

- **Kind**: `function`
- **Signature**: `(canvas?: RhiCanvasTarget | null | undefined) => Result<RhiCanvasContext, RhiErrorType>`
- **Summary**: Acquire a structural canvas context while retaining the supplied surface extent.

### createShaderModule

- **Kind**: `function`
- **Signature**: `(_device: RhiDevice, _desc: { label?: string | undefined; code: string; }) => Promise<Result<ShaderModule, RhiErrorType>>`
- **Summary**: Build a shader module for the headless backend.

### createShaderModuleImmediate

- **Kind**: `function`
- **Signature**: `(_device: RhiDevice, _desc: { label?: string | undefined; code: string; }) => Result<ShaderModule, RhiErrorType>`
- **Summary**: Synchronous companion used by Engine-owned static feature programs.

### rhi

- **Kind**: `const`
- **Signature**: `RhiInstance & { acquireCanvasContext: typeof acquireCanvasContext; createShaderModule: typeof createShaderModule; createShaderModuleImmediate: typeof createShaderModuleImmediate; }`
- **Summary**: The `rhi` singleton — RhiBackendPack-shaped entry for Channel 1 injection (`createRenderer(canvas, { rhi })`).

### RhiNullAdapter

- **Kind**: `class`
- **Signature**: `class RhiNullAdapter { requestDevice() }`
- **Summary**: Headless descriptor support, without hardware execution.

### RhiNullCanvasContext

- **Kind**: `class`
- **Signature**: `class RhiNullCanvasContext { configure(), unconfigure(), getConfiguration(), getCurrentTexture(), releaseCurrentTexture(), retire(), retryFailedRetirements() }`
- **Summary**: Structural canvas context backed by real RhiNullDevice texture handles.

### RhiNullCommandEncoder

- **Kind**: `class`
- **Signature**: `class RhiNullCommandEncoder { buildAccelerationStructures(), beginRenderPass(), beginComputePass(), encodeEmptyComputePass(), copyBufferToBuffer(), copyBufferToTexture(), copyTextureToBuffer(), copyTextureToTexture() }`
- **Summary**: Headless command encoder.

### RhiNullComputePassEncoder

- **Kind**: `class`
- **Signature**: `class RhiNullComputePassEncoder { setPipeline(), setBindGroup(), dispatchWorkgroups(), dispatchWorkgroupsIndirect(), end() }`
- **Summary**: Headless compute pass encoder.

### RhiNullDevice

- **Kind**: `class`
- **Signature**: `class RhiNullDevice { probeTextureFormatCapability(), createBuffer(), createTexture(), nativeDevice(), importTexture(), importExternalTexture(), destroyBuffer(), destroyQuerySet() }`
- **Summary**: Headless no-op RhiDevice.

### RhiNullDeviceOptions

- **Kind**: `interface`
- **Signature**: `interface RhiNullDeviceOptions { rayQuery? }`
- **Summary**: RhiNull device options.

| Member | Required | Type |
|---|---|---|
| `rayQuery` | no | `RhiRayQueryLimits \| undefined` |

### RhiNullQueue

- **Kind**: `class`
- **Signature**: `class RhiNullQueue { bind(), writeBuffer(), writeTexture(), copyExternalImageToTexture(), submit(), onSubmittedWorkDone(), holdCompletions(), onSubmittedWorkDoneUnheld() }`
- **Summary**: Headless no-op queue.

### RhiNullRenderPassEncoder

- **Kind**: `class`
- **Signature**: `class RhiNullRenderPassEncoder { setPipeline(), setVertexBuffer(), setIndexBuffer(), setBindGroup(), draw(), drawIndexed(), end(), setViewport() }`
- **Summary**: Headless render pass encoder.
