# @forgeax/engine/rhi-null

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 12 个导出

Headless no-op RHI backend for structural unit tests — implements @forgeax/engine-rhi with zero GPU/DOM dependency.

```ts
import { ... } from '@forgeax/engine/rhi-null';
```

## 导出符号

### acquireCanvasContext

- **类型**: `function`
- **签名**: `(canvas?: RhiCanvasTarget | null | undefined) => Result<RhiCanvasContext, RhiErrorType>`
- **说明**: Acquire a structural canvas context while retaining the supplied surface extent.

### createShaderModule

- **类型**: `function`
- **签名**: `(_device: RhiDevice, _desc: { label?: string | undefined; code: string; }) => Promise<Result<ShaderModule, RhiErrorType>>`
- **说明**: Build a shader module for the headless backend.

### createShaderModuleImmediate

- **类型**: `function`
- **签名**: `(_device: RhiDevice, _desc: { label?: string | undefined; code: string; }) => Result<ShaderModule, RhiErrorType>`
- **说明**: Synchronous companion used by Engine-owned static feature programs.

### rhi

- **类型**: `const`
- **签名**: `RhiInstance & { acquireCanvasContext: typeof acquireCanvasContext; createShaderModule: typeof createShaderModule; createShaderModuleImmediate: typeof createShaderModuleImmediate; }`
- **说明**: The `rhi` singleton — RhiBackendPack-shaped entry for Channel 1 injection (`createRenderer(canvas, { rhi })`).

### RhiNullAdapter

- **类型**: `class`
- **签名**: `class RhiNullAdapter { requestDevice() }`
- **说明**: Headless descriptor support, without hardware execution.

### RhiNullCanvasContext

- **类型**: `class`
- **签名**: `class RhiNullCanvasContext { configure(), unconfigure(), getConfiguration(), getCurrentTexture(), releaseCurrentTexture(), retire(), retryFailedRetirements() }`
- **说明**: Structural canvas context backed by real RhiNullDevice texture handles.

### RhiNullCommandEncoder

- **类型**: `class`
- **签名**: `class RhiNullCommandEncoder { buildAccelerationStructures(), beginRenderPass(), beginComputePass(), encodeEmptyComputePass(), copyBufferToBuffer(), copyBufferToTexture(), copyTextureToBuffer(), copyTextureToTexture() }`
- **说明**: Headless command encoder.

### RhiNullComputePassEncoder

- **类型**: `class`
- **签名**: `class RhiNullComputePassEncoder { setPipeline(), setBindGroup(), dispatchWorkgroups(), dispatchWorkgroupsIndirect(), end() }`
- **说明**: Headless compute pass encoder.

### RhiNullDevice

- **类型**: `class`
- **签名**: `class RhiNullDevice { probeTextureFormatCapability(), createBuffer(), createTexture(), nativeDevice(), importTexture(), importExternalTexture(), destroyBuffer(), destroyQuerySet() }`
- **说明**: Headless no-op RhiDevice.

### RhiNullDeviceOptions

- **类型**: `interface`
- **签名**: `interface RhiNullDeviceOptions { rayQuery? }`
- **说明**: RhiNull device options.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rayQuery` | 否 | `RhiRayQueryLimits \| undefined` |

### RhiNullQueue

- **类型**: `class`
- **签名**: `class RhiNullQueue { bind(), writeBuffer(), writeTexture(), copyExternalImageToTexture(), submit(), onSubmittedWorkDone(), holdCompletions(), onSubmittedWorkDoneUnheld() }`
- **说明**: Headless no-op queue.

### RhiNullRenderPassEncoder

- **类型**: `class`
- **签名**: `class RhiNullRenderPassEncoder { setPipeline(), setVertexBuffer(), setIndexBuffer(), setBindGroup(), draw(), drawIndexed(), end(), setViewport() }`
- **说明**: Headless render pass encoder.
