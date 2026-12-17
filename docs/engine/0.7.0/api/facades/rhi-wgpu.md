# @forgeax/engine/rhi-wgpu

> ForgeAX Engine 0.7.0 · Tier: `game` · 65 exports

TS-only thin shell implementation of @forgeax/engine-rhi — depends on @forgeax/engine-wgpu-wasm for the merged wgpu 30 + naga 30 wasm bindings; spec-aligned wasm-bindgen surface, math-free.

```ts
import { ... } from '@forgeax/engine/rhi-wgpu';
```

## Exports

### acquireCanvasContext

- **Kind**: `function`
- **Signature**: `(instance: RhiWgpuInstanceLike, canvas: RhiCanvasTarget) => Result<RhiCanvasContext, RhiError>`
- **Summary**: Entry 2 — `acquireCanvasContext` acquires a canvas rendering context through the wgpu-wasm surface path (M3 / w14).

### BindGroup

- **Kind**: `interface`
- **Signature**: `interface BindGroup { [RhiBindGroupBrand] }`
- **Summary**: GPU bind group opaque handle (instantiated layout).

| Member | Required | Type |
|---|---|---|
| `[RhiBindGroupBrand]` | yes | `void` |

### BindGroupDescriptor

- **Kind**: `type`
- **Signature**: `type BindGroupDescriptor = ExplicitUndefined< Omit<Pick<GPUBindGroupDescriptor, 'label' | 'layout' | 'entries'>, 'layout' | 'entries'> > & { layout: BindGroupLayout; entries: Iterable<BindGroupEntry>…`
- **Summary**: GPU bind group descriptor (Pick<GPUBindGroupDescriptor, 'label' | 'layout' | 'entries'>).

### BindGroupLayout

- **Kind**: `interface`
- **Signature**: `interface BindGroupLayout { [RhiBindGroupLayoutBrand] }`
- **Summary**: GPU bind group layout opaque handle (declares binding shapes).

| Member | Required | Type |
|---|---|---|
| `[RhiBindGroupLayoutBrand]` | yes | `void` |

### BindGroupLayoutDescriptor

- **Kind**: `type`
- **Signature**: `type BindGroupLayoutDescriptor = ExplicitUndefined< Omit<Pick<GPUBindGroupLayoutDescriptor, DescriptorField<'bindGroupLayout'>>, 'entries'> > & { entries: Iterable<BindGroupLayoutEntry>; }`
- **Summary**: GPU bind group layout descriptor.

### Buffer

- **Kind**: `interface`
- **Signature**: `interface Buffer { [RhiBufferBrand]; mapAsync; mapState }`
- **Summary**: GPU buffer opaque handle (vertex / index / uniform / storage / indirect).

| Member | Required | Type |
|---|---|---|
| `[RhiBufferBrand]` | yes | `void` |
| `mapAsync` | yes | `(mode: GPUMapModeFlags, offset?: number \| undefined, size?: number \| undefined) => Promise<Result<MappedBuffer, RhiError>>` |
| `mapState` | yes | `'unmapped' \| 'pending' \| 'mapped'` |

### BufferDescriptor

- **Kind**: `type`
- **Signature**: `type BufferDescriptor = ExplicitUndefined< Pick<GPUBufferDescriptor, DescriptorField<'buffer'>> >`
- **Summary**: GPU buffer descriptor.

### CanvasConfiguration

- **Kind**: `type`
- **Signature**: `type CanvasConfiguration = ExplicitUndefined< Omit<Pick<GPUCanvasConfiguration, DescriptorField<'canvas'>>, 'device'> > & { device: RhiDevice; }`
- **Summary**: Canvas configuration descriptor (Pick<GPUCanvasConfiguration, 7 fields>).

### CommandBuffer

- **Kind**: `interface`
- **Signature**: `interface CommandBuffer { [RhiCommandBufferBrand] }`
- **Summary**: GPU command buffer opaque handle (submitted to Queue).

| Member | Required | Type |
|---|---|---|
| `[RhiCommandBufferBrand]` | yes | `void` |

### CommandEncoder

- **Kind**: `interface`
- **Signature**: `interface CommandEncoder { [RhiCommandEncoderBrand] }`
- **Summary**: GPU command encoder opaque handle (single-use).

| Member | Required | Type |
|---|---|---|
| `[RhiCommandEncoderBrand]` | yes | `void` |

### CommandEncoderDescriptor

- **Kind**: `type`
- **Signature**: `type CommandEncoderDescriptor = ExplicitUndefined< Pick<GPUCommandEncoderDescriptor, DescriptorField<'commandEncoder'>> >`
- **Summary**: Command encoder descriptor (Pick<GPUCommandEncoderDescriptor, 'label'>).

### ComputePassDescriptor

- **Kind**: `type`
- **Signature**: `type ComputePassDescriptor = ExplicitUndefined< Omit<Pick<GPUComputePassDescriptor, 'label' | 'timestampWrites'>, 'timestampWrites'> > & { timestampWrites?: ComputePassTimestampWrites | undefined; }`
- **Summary**: Compute-pass descriptor with forgeax-owned timestamp query handles.

### ComputePassTimestampWrites

- **Kind**: `type`
- **Signature**: `type ComputePassTimestampWrites = RenderPassTimestampWrites`
- **Summary**: Timestamp writes attached to a compute pass descriptor.

### ComputePipeline

- **Kind**: `interface`
- **Signature**: `interface ComputePipeline { [RhiComputePipelineBrand] }`
- **Summary**: GPU compute pipeline opaque handle.

| Member | Required | Type |
|---|---|---|
| `[RhiComputePipelineBrand]` | yes | `void` |

### ComputePipelineDescriptor

- **Kind**: `type`
- **Signature**: `type ComputePipelineDescriptor = ExplicitUndefined< Omit<Pick<GPUComputePipelineDescriptor, DescriptorField<'computePipeline'>>, 'layout' | 'compute'> > & { layout: 'auto' | PipelineLayout; compute: …`
- **Summary**: GPU compute pipeline descriptor (Pick<GPUComputePipelineDescriptor, 'label' | 'layout' | 'compute'>).

### createShaderModule

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, desc: { label?: string | undefined; code: string; }) => Promise<Result<ShaderModule, RhiError>>`

### createShaderModuleImmediate

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, desc: { label?: string | undefined; code: string; }) => Result<ShaderModule, RhiError>`
- **Summary**: Internal render-path shader creation.

### disposeDevice

- **Kind**: `function`
- **Signature**: `(device: RhiDevice) => void`
- **Summary**: Release a raw browser or wasm device acquired for one Renderer generation.

### ensureReady

- **Kind**: `function`
- **Signature**: `(options?: EnsureRhiWgpuReadyOptions) => Promise<unknown>`
- **Summary**: Initializes once, shares the same Promise, and clears failed attempts for retry.

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### Fence

- **Kind**: `interface`
- **Signature**: `interface Fence { [RhiFenceBrand] }`
- **Summary**: GPU fence opaque handle (GPU/CPU sync barrier).

| Member | Required | Type |
|---|---|---|
| `[RhiFenceBrand]` | yes | `void` |

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### PipelineLayout

- **Kind**: `interface`
- **Signature**: `interface PipelineLayout { [RhiPipelineLayoutBrand] }`
- **Summary**: GPU pipeline layout opaque handle (aggregates BindGroupLayouts).

| Member | Required | Type |
|---|---|---|
| `[RhiPipelineLayoutBrand]` | yes | `void` |

### PipelineLayoutDescriptor

- **Kind**: `type`
- **Signature**: `type PipelineLayoutDescriptor = ExplicitUndefined< Omit<Pick<GPUPipelineLayoutDescriptor, DescriptorField<'pipelineLayout'>>, 'bindGroupLayouts'> > & { bindGroupLayouts: Iterable<BindGroupLayout>; }`
- **Summary**: GPU pipeline layout descriptor (Pick<GPUPipelineLayoutDescriptor, 'label' | 'bindGroupLayouts'>).

### QuerySet

- **Kind**: `interface`
- **Signature**: `interface QuerySet { [RhiQuerySetBrand] }`
- **Summary**: GPU query set opaque handle (occlusion / timestamp).

| Member | Required | Type |
|---|---|---|
| `[RhiQuerySetBrand]` | yes | `void` |

### QuerySetDescriptor

- **Kind**: `type`
- **Signature**: `type QuerySetDescriptor = ExplicitUndefined< Pick<GPUQuerySetDescriptor, DescriptorField<'querySet'>> >`
- **Summary**: GPU query set descriptor (Pick<GPUQuerySetDescriptor, 'label' | 'type' | 'count'>).

### RenderPassColorAttachment

- **Kind**: `type`
- **Signature**: `type RenderPassColorAttachment = ExplicitUndefined< Omit< Pick< GPURenderPassColorAttachment, 'view' | 'depthSlice' | 'resolveTarget' | 'clearValue' | 'loadOp' | 'storeOp' >, 'view' | 'resolveTarget'…`
- **Summary**: Render-pass color attachment (Pick<GPURenderPassColorAttachment, ...> with `view` field aligned to the forgeax `TextureView` opaque handle, per feat-20260510-rhi-resource-creation M2 view narrow Path 

### RenderPassDepthStencilAttachment

- **Kind**: `type`
- **Signature**: `type RenderPassDepthStencilAttachment = ExplicitUndefined< Omit< Pick< GPURenderPassDepthStencilAttachment, | 'view' | 'depthClearValue' | 'depthLoadOp' | 'depthStoreOp' | 'depthReadOnly' | 'stencilC…`
- **Summary**: Render-pass depth/stencil attachment (Pick<GPURenderPassDepthStencilAttachment, ...> with `view` field aligned to the forgeax `TextureView` opaque handle, per feat-20260510-rhi-resource-creation M2 vi

### RenderPassDescriptor

- **Kind**: `type`
- **Signature**: `type RenderPassDescriptor = ExplicitUndefined< Omit< Pick< GPURenderPassDescriptor, | 'label' | 'colorAttachments' | 'depthStencilAttachment' | 'occlusionQuerySet' | 'timestampWrites' | 'maxDrawCount…`
- **Summary**: Render-pass descriptor (Pick<GPURenderPassDescriptor, ...>).

### RenderPipeline

- **Kind**: `interface`
- **Signature**: `interface RenderPipeline { [RhiRenderPipelineBrand] }`
- **Summary**: GPU render pipeline opaque handle.

| Member | Required | Type |
|---|---|---|
| `[RhiRenderPipelineBrand]` | yes | `void` |

### RenderPipelineDescriptor

- **Kind**: `type`
- **Signature**: `type RenderPipelineDescriptor = ExplicitUndefined< Omit< Pick< GPURenderPipelineDescriptor, 'label' | 'layout' | 'vertex' | 'primitive' | 'depthStencil' | 'multisample' | 'fragment' >, 'layout' | 've…`
- **Summary**: GPU render pipeline descriptor with opaque forgeax layout and shader handles.

### requestAdapter

- **Kind**: `function`
- **Signature**: `(_opts?: RequestAdapterOptions | undefined, compatibleSurface?: RhiCanvasTarget | undefined) => Promise<Result<RhiAdapter, RhiError>>`
- **Summary**: Requests a wgpu adapter after initialization; GL enumeration uses the supplied canvas.

### RequestAdapterOptions

- **Kind**: `type`
- **Signature**: `type RequestAdapterOptions = ExplicitUndefined< Pick<GPURequestAdapterOptions, 'powerPreference' | 'forceFallbackAdapter' | 'featureLevel'> >`
- **Summary**: RhiAdapter request options.

### RequestDeviceOptions

- **Kind**: `type`
- **Signature**: `type RequestDeviceOptions = ExplicitUndefined< Pick<GPUDeviceDescriptor, 'label' | 'requiredFeatures' | 'requiredLimits'> >`
- **Summary**: RhiAdapter.requestDevice options.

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

### rhi

- **Kind**: `const`
- **Signature**: `RhiInstance & { acquireCanvasContext: (canvas: RhiCanvasTarget) => Result<RhiCanvasContext, RhiError>; createShaderModule: typeof createShaderModule; createShaderModuleImmediate: typeof createShaderM…`
- **Summary**: The `rhi` singleton entry — implements the

### RhiAdapter

- **Kind**: `interface`
- **Signature**: `interface RhiAdapter { info?; features; limits; requestDevice }`

| Member | Required | Type |
|---|---|---|
| `info` | no | `RhiAdapterInfo \| undefined` |
| `features` | yes | `ReadonlySet<GPUFeatureName>` |
| `limits` | yes | `Readonly<Record<string, number>>` |
| `requestDevice` | yes | `(opts?: RequestDeviceOptions \| undefined) => Promise<Result<RhiDevice, RhiError>>` |

### RhiAssetNotRegisteredDetail

- **Kind**: `interface`
- **Signature**: `interface RhiAssetNotRegisteredDetail { assetHandle }`
- **Summary**: Detail structure exclusive to the `asset-not-registered` path (D-S6).

| Member | Required | Type |
|---|---|---|
| `assetHandle` | yes | `number` |

### RhiCanvasContext

- **Kind**: `interface`
- **Signature**: `interface RhiCanvasContext { supportedTextureUsages?; supportedAlphaModes?; presentationProof?; configure; unconfigure; getConfiguration; getCurrentTexture }`

| Member | Required | Type |
|---|---|---|
| `supportedTextureUsages` | no | `number \| undefined` |
| `supportedAlphaModes` | no | `readonly GPUCanvasAlphaMode[] \| undefined` |
| `presentationProof` | no | `RhiCanvasSurfacePresentationProof` |
| `configure` | yes | `(desc: CanvasConfiguration) => Result<void, RhiError>` |
| `unconfigure` | yes | `() => void` |
| `getConfiguration` | yes | `() => CanvasConfiguration \| undefined` |
| `getCurrentTexture` | yes | `() => Result<Texture, RhiError>` |

### RhiCaps

- **Kind**: `interface`
- **Signature**: `interface RhiCaps { backendKind; compute; timestampQuery; timestampPeriodNanoseconds; indirectDrawing; nativeVertexOnlyRenderBundles?; textureCompressionBc; textureCompressionEtc2, … (+23) }`
- **Summary**: Hardware-probe layer: readonly boolean capability flags.

| Member | Required | Type |
|---|---|---|
| `backendKind` | yes | `'webgpu' \| 'wgpu-native' \| 'wgpu-webgl2' \| 'null'` |
| `compute` | yes | `boolean` |
| `timestampQuery` | yes | `boolean` |
| `timestampPeriodNanoseconds` | yes | `number \| null` |
| `indirectDrawing` | yes | `boolean` |
| `nativeVertexOnlyRenderBundles` | no | `boolean` |
| `textureCompressionBc` | yes | `boolean` |
| `textureCompressionEtc2` | yes | `boolean` |
| `textureCompressionAstc` | yes | `boolean` |
| `multiDrawIndirect` | yes | `boolean` |
| `pushConstants` | yes | `boolean` |
| `textureBindingArray` | yes | `boolean` |
| `samplerAliasing` | yes | `boolean` |
| `firstInstanceIndirect` | yes | `boolean` |
| `storageBuffer` | yes | `boolean` |
| `storageTexture` | yes | `boolean` |
| `depthTextureLoad` | yes | `boolean` |
| `rgba16floatRenderable` | yes | `boolean` |
| `rgba32floatRenderable` | no | `boolean` |
| `rgba16floatArrayRenderable` | no | `boolean` |
| `rgba32floatArrayRenderable` | no | `boolean` |
| `depth32floatSampled` | no | `boolean` |
| `rg16floatRenderable` | no | `boolean` |
| `rgba16floatStorage` | no | `boolean` |
| `rgba32floatStorage` | no | `boolean` |
| `rg11b10ufloatRenderable` | yes | `boolean` |
| `float32Filterable` | yes | `boolean` |
| `textureImport` | yes | `boolean` |
| `externalTexture` | yes | `boolean` |
| `maxColorAttachments` | yes | `number` |
| `rayQuery` | yes | `RhiRayQueryCaps` |

### RhiCommandEncoder

- **Kind**: `interface`
- **Signature**: `interface RhiCommandEncoder { beginRenderPass; beginComputePass; encodeEmptyComputePass; copyBufferToBuffer; copyBufferToBuffer; copyBufferToTexture; copyTextureToBuffer; copyTextureToTexture, … (+7) }`
- **Summary**: GPU command encoder - records render / compute passes + resource copies.

| Member | Required | Type |
|---|---|---|
| `beginRenderPass` | yes | `(desc: RenderPassDescriptor) => RhiRenderPassEncoder` |
| `beginComputePass` | yes | `(desc?: ComputePassDescriptor \| undefined) => RhiComputePassEncoder` |
| `encodeEmptyComputePass` | yes | `(desc: ComputePassDescriptor) => void` |
| `copyBufferToBuffer` | yes | `(source: Buffer, sourceOffset: number, destination: Buffer, destinationOffset: n…) => void` |
| `copyBufferToBuffer` | yes | `(source: Buffer, destination: Buffer, size?: number \| undefined) => void` |
| `copyBufferToTexture` | yes | `(source: TexelCopyBufferInfo, destination: TexelCopyTextureInfo, copySize: GPUEx…) => void` |
| `copyTextureToBuffer` | yes | `(source: TexelCopyTextureInfo, destination: TexelCopyBufferInfo, copySize: GPUEx…) => void` |
| `copyTextureToTexture` | yes | `(source: TexelCopyTextureInfo, destination: TexelCopyTextureInfo, copySize: GPUE…) => void` |
| `clearBuffer` | yes | `(buffer: Buffer, offset?: number \| undefined, size?: number \| undefined) => void` |
| `resolveQuerySet` | yes | `(querySet: QuerySet, firstQuery: number, queryCount: number, destination: Buffer…) => Result<void, RhiError>` |
| `pushDebugGroup` | yes | `(groupLabel: string) => void` |
| `popDebugGroup` | yes | `() => void` |
| `insertDebugMarker` | yes | `(markerLabel: string) => void` |
| `finish` | yes | `() => Result<CommandBuffer, RhiError>` |
| `buildAccelerationStructures` | yes | `(blas: readonly BlasBuildEntry[], tlas: readonly TlasBuildEntry[]) => Result<void, RhiError>` |

### RhiComputePassEncoder

- **Kind**: `interface`
- **Signature**: `interface RhiComputePassEncoder { setPipeline; setBindGroup; dispatchWorkgroups; dispatchWorkgroupsIndirect; end }`
- **Summary**: GPU compute pass encoder - records dispatch calls.

| Member | Required | Type |
|---|---|---|
| `setPipeline` | yes | `(pipeline: ComputePipeline) => void` |
| `setBindGroup` | yes | `(index: number, bindGroup: BindGroup, dynamicOffsets?: readonly number[] \| undef…) => void` |
| `dispatchWorkgroups` | yes | `(x: number, y?: number \| undefined, z?: number \| undefined) => void` |
| `dispatchWorkgroupsIndirect` | yes | `(indirectBuffer: Buffer, indirectOffset: number) => void` |
| `end` | yes | `() => void` |

### RhiDevice

- **Kind**: `interface`
- **Signature**: `interface RhiDevice { adapterInfo?; pipelineLibrary?; caps; features; limits; probeTextureFormatCapability; createBuffer; createTexture, … (+24) }`

| Member | Required | Type |
|---|---|---|
| `adapterInfo` | no | `RhiAdapterInfo \| undefined` |
| `pipelineLibrary` | no | `PipelineLibrary` |
| `caps` | yes | `RhiCaps` |
| `features` | yes | `RhiFeatures` |
| `limits` | yes | `RhiLimits` |
| `probeTextureFormatCapability` | yes | `() => Promise<Result<RhiTextureFormatCapabilityReceipt, RhiError>>` |
| `createBuffer` | yes | `(desc: BufferDescriptor) => Result<Buffer, RhiError>` |
| `createTexture` | yes | `(desc: TextureDescriptor) => Result<Texture, RhiError>` |
| `nativeDevice` | yes | `() => Result<GPUDevice, RhiError>` |
| `importTexture` | yes | `(texture: GPUTexture) => Promise<Result<Texture, RhiError>>` |
| `importExternalTexture` | yes | `(desc: ExternalTextureDescriptor) => Result<ExternalTexture, RhiError>` |
| `destroyBuffer` | yes | `(buf: Buffer) => Result<void, RhiError>` |
| `createBlas` | yes | `(desc: BlasDescriptor) => Result<Blas, RhiError>` |
| `createTlas` | yes | `(desc: TlasDescriptor) => Result<Tlas, RhiError>` |
| `destroyBlas` | yes | `(blas: Blas) => Result<void, RhiError>` |
| `destroyTlas` | yes | `(tlas: Tlas) => Result<void, RhiError>` |
| `destroyQuerySet` | yes | `(querySet: QuerySet) => Result<void, RhiError>` |
| `destroyTexture` | yes | `(tex: Texture) => Result<void, RhiError>` |
| `createTextureView` | yes | `(texture: Texture, desc: TextureViewDescriptor) => Result<TextureView, RhiError>` |
| `createSampler` | yes | `(desc?: SamplerDescriptor \| undefined) => Result<Sampler, RhiError>` |
| `createBindGroupLayout` | yes | `(desc: BindGroupLayoutDescriptor) => Result<BindGroupLayout, RhiError>` |
| `createBindGroup` | yes | `(desc: BindGroupDescriptor) => Result<BindGroup, RhiError>` |
| `createPipelineLayout` | yes | `(desc: PipelineLayoutDescriptor) => Result<PipelineLayout, RhiError>` |
| `createRenderPipeline` | yes | `(desc: RenderPipelineDescriptor) => Result<RenderPipeline, RhiError>` |
| `createRenderPipelineAsync` | no | `(desc: RenderPipelineDescriptor) => Result<RenderPipeline, RhiError> \| Promise<Result<RenderPip…` |
| `createComputePipeline` | yes | `(desc: ComputePipelineDescriptor) => Result<ComputePipeline, RhiError>` |
| `createComputePipelineAsync` | no | `(desc: ComputePipelineDescriptor) => Result<ComputePipeline, RhiError> \| Promise<Result<ComputeP…` |
| `createQuerySet` | yes | `(desc: QuerySetDescriptor) => Result<QuerySet, RhiError>` |
| `createRenderBundleEncoder` | yes | `(desc: RenderBundleEncoderDescriptor) => Result<RhiRenderBundleEncoder, RhiError>` |
| `createCommandEncoder` | yes | `(desc?: CommandEncoderDescriptor \| undefined) => Result<RhiCommandEncoder, RhiError>` |
| `queue` | yes | `RhiQueue` |
| `lost` | yes | `Promise<{ readonly reason: 'destroyed' \| 'unknown'; readonly message: string }>` |

### RhiError

- **Kind**: `class`
- **Signature**: `class RhiError { runtimeFailure(), invalidDescriptor(), alreadyDestroyed(), featureNotEnabled(), unavailable() }`
- **Summary**: Structured RHI error.

### RhiErrorClass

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

### RhiFeatures

- **Kind**: `interface`
- **Signature**: `interface RhiFeatures {  }`
- **Summary**: Enabled feature set, opaque iteration only via `has()`.

### RhiInstance

- **Kind**: `interface`
- **Signature**: `interface RhiInstance { requestAdapter }`
- **Summary**: RhiInstance — entry point for adapter discovery (K-6 strict two-step path).

| Member | Required | Type |
|---|---|---|
| `requestAdapter` | yes | `(opts?: RequestAdapterOptions \| undefined, compatibleSurface?: RhiCanvasTarget \|…) => Promise<Result<RhiAdapter, RhiError>>` |

### RhiLimits

- **Kind**: `type`
- **Signature**: `type RhiLimits = Readonly<GPUSupportedLimits>`
- **Summary**: Numeric-limits layer aligned with GPUSupportedLimits (incl Compatibility Mode follow-on fields).

### RhiQueue

- **Kind**: `interface`
- **Signature**: `interface RhiQueue { writeBuffer; writeTexture; copyExternalImageToTexture; submit; onSubmittedWorkDone; holdCompletions?; onSubmittedWorkDoneUnheld? }`
- **Summary**: GPU command queue - writeBuffer / submit + M5 writeTexture / copyExternalImageToTexture / onSubmittedWorkDone.

| Member | Required | Type |
|---|---|---|
| `writeBuffer` | yes | `(buffer: Buffer, bufferOffset: number, data: ArrayBufferView \| ArrayBuffer, data…) => Result<void, RhiError>` |
| `writeTexture` | yes | `(destination: TexelCopyTextureInfo, data: ArrayBufferView \| ArrayBuffer, dataLay…) => Result<void, RhiError>` |
| `copyExternalImageToTexture` | yes | `(source: Pick<GPUCopyExternalImageSourceInfo, 'source' \| 'origin' \| 'flipY'>, de…) => Result<void, RhiError>` |
| `submit` | yes | `(commandBuffers: readonly CommandBuffer[]) => Result<void, RhiError>` |
| `onSubmittedWorkDone` | yes | `() => Promise<undefined>` |
| `holdCompletions` | no | `() => () => void` |
| `onSubmittedWorkDoneUnheld` | no | `() => Promise<undefined>` |

### RhiRenderPassEncoder

- **Kind**: `interface`
- **Signature**: `interface RhiRenderPassEncoder { setPipeline; setVertexBuffer; setIndexBuffer; setBindGroup; setBindGroup; draw; drawIndexed; end, … (+12) }`
- **Summary**: GPU render pass encoder - records draw calls + state changes.

| Member | Required | Type |
|---|---|---|
| `setPipeline` | yes | `(pipeline: RenderPipeline) => void` |
| `setVertexBuffer` | yes | `(slot: number, buffer: Buffer, offset?: number \| undefined, size?: number \| unde…) => void` |
| `setIndexBuffer` | yes | `(buffer: Buffer, format: 'uint16' \| 'uint32', offset?: number \| undefined, size?…) => void` |
| `setBindGroup` | yes | `(index: number, bindGroup: BindGroup, dynamicOffsets?: readonly number[] \| undef…) => void` |
| `setBindGroup` | yes | `(index: number, bindGroup: BindGroup, dynamicOffsetsData: Uint32Array, dynamicOf…) => void` |
| `draw` | yes | `(vertexCount: number, instanceCount?: number \| undefined, firstVertex?: number \|…) => void` |
| `drawIndexed` | yes | `(indexCount: number, instanceCount?: number \| undefined, firstIndex?: number \| u…) => void` |
| `end` | yes | `() => void` |
| `setViewport` | yes | `(x: number, y: number, w: number, h: number, minDepth: number, maxDepth: number) => void` |
| `setScissorRect` | yes | `(x: number, y: number, w: number, h: number) => void` |
| `setBlendConstant` | yes | `(color: GPUColor) => void` |
| `setStencilReference` | yes | `(reference: number) => void` |
| `drawIndirect` | yes | `(indirectBuffer: Buffer, indirectOffset: number) => void` |
| `drawIndexedIndirect` | yes | `(indirectBuffer: Buffer, indirectOffset: number) => void` |
| `pushDebugGroup` | yes | `(groupLabel: string) => void` |
| `popDebugGroup` | yes | `() => void` |
| `insertDebugMarker` | yes | `(markerLabel: string) => void` |
| `executeBundles` | yes | `(bundles: Iterable<RenderBundle>) => Result<void, RhiError>` |
| `beginOcclusionQuery` | yes | `(queryIndex: number) => Result<void, RhiError>` |
| `endOcclusionQuery` | yes | `() => Result<void, RhiError>` |

### RhiShaderCompileDetail

- **Kind**: `interface`
- **Signature**: `interface RhiShaderCompileDetail { compilerMessages }`
- **Summary**: Detail structure exclusive to the `shader-compile-failed` path.

| Member | Required | Type |
|---|---|---|
| `compilerMessages` | yes | `readonly GPUCompilationMessage[]` |

### RhiSurface

- **Kind**: `interface`
- **Signature**: `interface RhiSurface { [RhiSurfaceBrand] }`
- **Summary**: RhiSurface — opaque abstraction over a canvas surface (HTMLCanvasElement / OffscreenCanvas).

| Member | Required | Type |
|---|---|---|
| `[RhiSurfaceBrand]` | yes | `void` |

### RhiWebgpuRuntimeDetail

- **Kind**: `interface`
- **Signature**: `interface RhiWebgpuRuntimeDetail { error }`

| Member | Required | Type |
|---|---|---|
| `error` | yes | `RhiError \| RhiWebgpuRuntimeCause` |

### Sampler

- **Kind**: `interface`
- **Signature**: `interface Sampler { [RhiSamplerBrand] }`
- **Summary**: GPU sampler opaque handle.

| Member | Required | Type |
|---|---|---|
| `[RhiSamplerBrand]` | yes | `void` |

### SamplerDescriptor

- **Kind**: `type`
- **Signature**: `type SamplerDescriptor = ExplicitUndefined< Pick<GPUSamplerDescriptor, DescriptorField<'sampler'>> >`
- **Summary**: GPU sampler descriptor.

### ShaderModule

- **Kind**: `interface`
- **Signature**: `interface ShaderModule { [RhiShaderModuleBrand] }`
- **Summary**: GPU shader module opaque handle (WGSL / SPIR-V compile artifact).

| Member | Required | Type |
|---|---|---|
| `[RhiShaderModuleBrand]` | yes | `void` |

### Texture

- **Kind**: `interface`
- **Signature**: `interface Texture { [RhiTextureBrand] }`
- **Summary**: GPU texture opaque handle (2D / 3D / cube / array).

| Member | Required | Type |
|---|---|---|
| `[RhiTextureBrand]` | yes | `void` |

### TextureDescriptor

- **Kind**: `type`
- **Signature**: `type TextureDescriptor = ExplicitUndefined< Pick<GPUTextureDescriptor, DescriptorField<'texture'>> >`
- **Summary**: GPU texture descriptor.

### TextureView

- **Kind**: `interface`
- **Signature**: `interface TextureView { [RhiTextureViewBrand] }`
- **Summary**: GPU texture view opaque handle.

| Member | Required | Type |
|---|---|---|
| `[RhiTextureViewBrand]` | yes | `void` |

### TextureViewDescriptor

- **Kind**: `type`
- **Signature**: `type TextureViewDescriptor = ExplicitUndefined< Pick<GPUTextureViewDescriptor, DescriptorField<'textureView'>> >`
- **Summary**: GPU texture view descriptor (Pick<GPUTextureViewDescriptor, 9 fields>).

### WgpuWasm

- **Kind**: `type`
- **Signature**: `type WgpuWasm = typeof wasm`
- **Summary**: The typed wasm namespace surface (camelCase per wasm-bindgen `js_name` rewrites).
