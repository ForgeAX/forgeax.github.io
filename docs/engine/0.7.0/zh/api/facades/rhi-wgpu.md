# @forgeax/engine/rhi-wgpu

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 65 个导出

TS-only thin shell implementation of @forgeax/engine-rhi — depends on @forgeax/engine-wgpu-wasm for the merged wgpu 30 + naga 30 wasm bindings; spec-aligned wasm-bindgen surface, math-free.

```ts
import { ... } from '@forgeax/engine/rhi-wgpu';
```

## 导出符号

### acquireCanvasContext

- **类型**: `function`
- **签名**: `(instance: RhiWgpuInstanceLike, canvas: RhiCanvasTarget) => Result<RhiCanvasContext, RhiError>`
- **说明**: Entry 2 — `acquireCanvasContext` acquires a canvas rendering context through the wgpu-wasm surface path (M3 / w14).

### BindGroup

- **类型**: `interface`
- **签名**: `interface BindGroup { [RhiBindGroupBrand] }`
- **说明**: GPU bind group opaque handle (instantiated layout).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiBindGroupBrand]` | 是 | `void` |

### BindGroupDescriptor

- **类型**: `type`
- **签名**: `type BindGroupDescriptor = ExplicitUndefined< Omit<Pick<GPUBindGroupDescriptor, 'label' | 'layout' | 'entries'>, 'layout' | 'entries'> > & { layout: BindGroupLayout; entries: Iterable<BindGroupEntry>…`
- **说明**: GPU bind group descriptor (Pick<GPUBindGroupDescriptor, 'label' | 'layout' | 'entries'>).

### BindGroupLayout

- **类型**: `interface`
- **签名**: `interface BindGroupLayout { [RhiBindGroupLayoutBrand] }`
- **说明**: GPU bind group layout opaque handle (declares binding shapes).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiBindGroupLayoutBrand]` | 是 | `void` |

### BindGroupLayoutDescriptor

- **类型**: `type`
- **签名**: `type BindGroupLayoutDescriptor = ExplicitUndefined< Omit<Pick<GPUBindGroupLayoutDescriptor, DescriptorField<'bindGroupLayout'>>, 'entries'> > & { entries: Iterable<BindGroupLayoutEntry>; }`
- **说明**: GPU bind group layout descriptor.

### Buffer

- **类型**: `interface`
- **签名**: `interface Buffer { [RhiBufferBrand]; mapAsync; mapState }`
- **说明**: GPU buffer opaque handle (vertex / index / uniform / storage / indirect).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiBufferBrand]` | 是 | `void` |
| `mapAsync` | 是 | `(mode: GPUMapModeFlags, offset?: number \| undefined, size?: number \| undefined) => Promise<Result<MappedBuffer, RhiError>>` |
| `mapState` | 是 | `'unmapped' \| 'pending' \| 'mapped'` |

### BufferDescriptor

- **类型**: `type`
- **签名**: `type BufferDescriptor = ExplicitUndefined< Pick<GPUBufferDescriptor, DescriptorField<'buffer'>> >`
- **说明**: GPU buffer descriptor.

### CanvasConfiguration

- **类型**: `type`
- **签名**: `type CanvasConfiguration = ExplicitUndefined< Omit<Pick<GPUCanvasConfiguration, DescriptorField<'canvas'>>, 'device'> > & { device: RhiDevice; }`
- **说明**: Canvas configuration descriptor (Pick<GPUCanvasConfiguration, 7 fields>).

### CommandBuffer

- **类型**: `interface`
- **签名**: `interface CommandBuffer { [RhiCommandBufferBrand] }`
- **说明**: GPU command buffer opaque handle (submitted to Queue).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiCommandBufferBrand]` | 是 | `void` |

### CommandEncoder

- **类型**: `interface`
- **签名**: `interface CommandEncoder { [RhiCommandEncoderBrand] }`
- **说明**: GPU command encoder opaque handle (single-use).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiCommandEncoderBrand]` | 是 | `void` |

### CommandEncoderDescriptor

- **类型**: `type`
- **签名**: `type CommandEncoderDescriptor = ExplicitUndefined< Pick<GPUCommandEncoderDescriptor, DescriptorField<'commandEncoder'>> >`
- **说明**: Command encoder descriptor (Pick<GPUCommandEncoderDescriptor, 'label'>).

### ComputePassDescriptor

- **类型**: `type`
- **签名**: `type ComputePassDescriptor = ExplicitUndefined< Omit<Pick<GPUComputePassDescriptor, 'label' | 'timestampWrites'>, 'timestampWrites'> > & { timestampWrites?: ComputePassTimestampWrites | undefined; }`
- **说明**: Compute-pass descriptor with forgeax-owned timestamp query handles.

### ComputePassTimestampWrites

- **类型**: `type`
- **签名**: `type ComputePassTimestampWrites = RenderPassTimestampWrites`
- **说明**: Timestamp writes attached to a compute pass descriptor.

### ComputePipeline

- **类型**: `interface`
- **签名**: `interface ComputePipeline { [RhiComputePipelineBrand] }`
- **说明**: GPU compute pipeline opaque handle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiComputePipelineBrand]` | 是 | `void` |

### ComputePipelineDescriptor

- **类型**: `type`
- **签名**: `type ComputePipelineDescriptor = ExplicitUndefined< Omit<Pick<GPUComputePipelineDescriptor, DescriptorField<'computePipeline'>>, 'layout' | 'compute'> > & { layout: 'auto' | PipelineLayout; compute: …`
- **说明**: GPU compute pipeline descriptor (Pick<GPUComputePipelineDescriptor, 'label' | 'layout' | 'compute'>).

### createShaderModule

- **类型**: `function`
- **签名**: `(device: RhiDevice, desc: { label?: string | undefined; code: string; }) => Promise<Result<ShaderModule, RhiError>>`

### createShaderModuleImmediate

- **类型**: `function`
- **签名**: `(device: RhiDevice, desc: { label?: string | undefined; code: string; }) => Result<ShaderModule, RhiError>`
- **说明**: Internal render-path shader creation.

### disposeDevice

- **类型**: `function`
- **签名**: `(device: RhiDevice) => void`
- **说明**: Release a raw browser or wasm device acquired for one Renderer generation.

### ensureReady

- **类型**: `function`
- **签名**: `(options?: EnsureRhiWgpuReadyOptions) => Promise<unknown>`
- **说明**: Initializes once, shares the same Promise, and clears failed attempts for retry.

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### Fence

- **类型**: `interface`
- **签名**: `interface Fence { [RhiFenceBrand] }`
- **说明**: GPU fence opaque handle (GPU/CPU sync barrier).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiFenceBrand]` | 是 | `void` |

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### PipelineLayout

- **类型**: `interface`
- **签名**: `interface PipelineLayout { [RhiPipelineLayoutBrand] }`
- **说明**: GPU pipeline layout opaque handle (aggregates BindGroupLayouts).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiPipelineLayoutBrand]` | 是 | `void` |

### PipelineLayoutDescriptor

- **类型**: `type`
- **签名**: `type PipelineLayoutDescriptor = ExplicitUndefined< Omit<Pick<GPUPipelineLayoutDescriptor, DescriptorField<'pipelineLayout'>>, 'bindGroupLayouts'> > & { bindGroupLayouts: Iterable<BindGroupLayout>; }`
- **说明**: GPU pipeline layout descriptor (Pick<GPUPipelineLayoutDescriptor, 'label' | 'bindGroupLayouts'>).

### QuerySet

- **类型**: `interface`
- **签名**: `interface QuerySet { [RhiQuerySetBrand] }`
- **说明**: GPU query set opaque handle (occlusion / timestamp).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiQuerySetBrand]` | 是 | `void` |

### QuerySetDescriptor

- **类型**: `type`
- **签名**: `type QuerySetDescriptor = ExplicitUndefined< Pick<GPUQuerySetDescriptor, DescriptorField<'querySet'>> >`
- **说明**: GPU query set descriptor (Pick<GPUQuerySetDescriptor, 'label' | 'type' | 'count'>).

### RenderPassColorAttachment

- **类型**: `type`
- **签名**: `type RenderPassColorAttachment = ExplicitUndefined< Omit< Pick< GPURenderPassColorAttachment, 'view' | 'depthSlice' | 'resolveTarget' | 'clearValue' | 'loadOp' | 'storeOp' >, 'view' | 'resolveTarget'…`
- **说明**: Render-pass color attachment (Pick<GPURenderPassColorAttachment, ...> with `view` field aligned to the forgeax `TextureView` opaque handle, per feat-20260510-rhi-resource-creation M2 view narrow Path 

### RenderPassDepthStencilAttachment

- **类型**: `type`
- **签名**: `type RenderPassDepthStencilAttachment = ExplicitUndefined< Omit< Pick< GPURenderPassDepthStencilAttachment, | 'view' | 'depthClearValue' | 'depthLoadOp' | 'depthStoreOp' | 'depthReadOnly' | 'stencilC…`
- **说明**: Render-pass depth/stencil attachment (Pick<GPURenderPassDepthStencilAttachment, ...> with `view` field aligned to the forgeax `TextureView` opaque handle, per feat-20260510-rhi-resource-creation M2 vi

### RenderPassDescriptor

- **类型**: `type`
- **签名**: `type RenderPassDescriptor = ExplicitUndefined< Omit< Pick< GPURenderPassDescriptor, | 'label' | 'colorAttachments' | 'depthStencilAttachment' | 'occlusionQuerySet' | 'timestampWrites' | 'maxDrawCount…`
- **说明**: Render-pass descriptor (Pick<GPURenderPassDescriptor, ...>).

### RenderPipeline

- **类型**: `interface`
- **签名**: `interface RenderPipeline { [RhiRenderPipelineBrand] }`
- **说明**: GPU render pipeline opaque handle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiRenderPipelineBrand]` | 是 | `void` |

### RenderPipelineDescriptor

- **类型**: `type`
- **签名**: `type RenderPipelineDescriptor = ExplicitUndefined< Omit< Pick< GPURenderPipelineDescriptor, 'label' | 'layout' | 'vertex' | 'primitive' | 'depthStencil' | 'multisample' | 'fragment' >, 'layout' | 've…`
- **说明**: GPU render pipeline descriptor with opaque forgeax layout and shader handles.

### requestAdapter

- **类型**: `function`
- **签名**: `(_opts?: RequestAdapterOptions | undefined, compatibleSurface?: RhiCanvasTarget | undefined) => Promise<Result<RhiAdapter, RhiError>>`
- **说明**: Requests a wgpu adapter after initialization; GL enumeration uses the supplied canvas.

### RequestAdapterOptions

- **类型**: `type`
- **签名**: `type RequestAdapterOptions = ExplicitUndefined< Pick<GPURequestAdapterOptions, 'powerPreference' | 'forceFallbackAdapter' | 'featureLevel'> >`
- **说明**: RhiAdapter request options.

### RequestDeviceOptions

- **类型**: `type`
- **签名**: `type RequestDeviceOptions = ExplicitUndefined< Pick<GPUDeviceDescriptor, 'label' | 'requiredFeatures' | 'requiredLimits'> >`
- **说明**: RhiAdapter.requestDevice options.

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

### rhi

- **类型**: `const`
- **签名**: `RhiInstance & { acquireCanvasContext: (canvas: RhiCanvasTarget) => Result<RhiCanvasContext, RhiError>; createShaderModule: typeof createShaderModule; createShaderModuleImmediate: typeof createShaderM…`
- **说明**: The `rhi` singleton entry — implements the

### RhiAdapter

- **类型**: `interface`
- **签名**: `interface RhiAdapter { info?; features; limits; requestDevice }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `info` | 否 | `RhiAdapterInfo \| undefined` |
| `features` | 是 | `ReadonlySet<GPUFeatureName>` |
| `limits` | 是 | `Readonly<Record<string, number>>` |
| `requestDevice` | 是 | `(opts?: RequestDeviceOptions \| undefined) => Promise<Result<RhiDevice, RhiError>>` |

### RhiAssetNotRegisteredDetail

- **类型**: `interface`
- **签名**: `interface RhiAssetNotRegisteredDetail { assetHandle }`
- **说明**: Detail structure exclusive to the `asset-not-registered` path (D-S6).

| 成员 | 必填 | 类型 |
|---|---|---|
| `assetHandle` | 是 | `number` |

### RhiCanvasContext

- **类型**: `interface`
- **签名**: `interface RhiCanvasContext { supportedTextureUsages?; supportedAlphaModes?; presentationProof?; configure; unconfigure; getConfiguration; getCurrentTexture }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `supportedTextureUsages` | 否 | `number \| undefined` |
| `supportedAlphaModes` | 否 | `readonly GPUCanvasAlphaMode[] \| undefined` |
| `presentationProof` | 否 | `RhiCanvasSurfacePresentationProof` |
| `configure` | 是 | `(desc: CanvasConfiguration) => Result<void, RhiError>` |
| `unconfigure` | 是 | `() => void` |
| `getConfiguration` | 是 | `() => CanvasConfiguration \| undefined` |
| `getCurrentTexture` | 是 | `() => Result<Texture, RhiError>` |

### RhiCaps

- **类型**: `interface`
- **签名**: `interface RhiCaps { backendKind; compute; timestampQuery; timestampPeriodNanoseconds; indirectDrawing; nativeVertexOnlyRenderBundles?; textureCompressionBc; textureCompressionEtc2, … (+23) }`
- **说明**: Hardware-probe layer: readonly boolean capability flags.

| 成员 | 必填 | 类型 |
|---|---|---|
| `backendKind` | 是 | `'webgpu' \| 'wgpu-native' \| 'wgpu-webgl2' \| 'null'` |
| `compute` | 是 | `boolean` |
| `timestampQuery` | 是 | `boolean` |
| `timestampPeriodNanoseconds` | 是 | `number \| null` |
| `indirectDrawing` | 是 | `boolean` |
| `nativeVertexOnlyRenderBundles` | 否 | `boolean` |
| `textureCompressionBc` | 是 | `boolean` |
| `textureCompressionEtc2` | 是 | `boolean` |
| `textureCompressionAstc` | 是 | `boolean` |
| `multiDrawIndirect` | 是 | `boolean` |
| `pushConstants` | 是 | `boolean` |
| `textureBindingArray` | 是 | `boolean` |
| `samplerAliasing` | 是 | `boolean` |
| `firstInstanceIndirect` | 是 | `boolean` |
| `storageBuffer` | 是 | `boolean` |
| `storageTexture` | 是 | `boolean` |
| `depthTextureLoad` | 是 | `boolean` |
| `rgba16floatRenderable` | 是 | `boolean` |
| `rgba32floatRenderable` | 否 | `boolean` |
| `rgba16floatArrayRenderable` | 否 | `boolean` |
| `rgba32floatArrayRenderable` | 否 | `boolean` |
| `depth32floatSampled` | 否 | `boolean` |
| `rg16floatRenderable` | 否 | `boolean` |
| `rgba16floatStorage` | 否 | `boolean` |
| `rgba32floatStorage` | 否 | `boolean` |
| `rg11b10ufloatRenderable` | 是 | `boolean` |
| `float32Filterable` | 是 | `boolean` |
| `textureImport` | 是 | `boolean` |
| `externalTexture` | 是 | `boolean` |
| `maxColorAttachments` | 是 | `number` |
| `rayQuery` | 是 | `RhiRayQueryCaps` |

### RhiCommandEncoder

- **类型**: `interface`
- **签名**: `interface RhiCommandEncoder { beginRenderPass; beginComputePass; encodeEmptyComputePass; copyBufferToBuffer; copyBufferToBuffer; copyBufferToTexture; copyTextureToBuffer; copyTextureToTexture, … (+7) }`
- **说明**: GPU command encoder - records render / compute passes + resource copies.

| 成员 | 必填 | 类型 |
|---|---|---|
| `beginRenderPass` | 是 | `(desc: RenderPassDescriptor) => RhiRenderPassEncoder` |
| `beginComputePass` | 是 | `(desc?: ComputePassDescriptor \| undefined) => RhiComputePassEncoder` |
| `encodeEmptyComputePass` | 是 | `(desc: ComputePassDescriptor) => void` |
| `copyBufferToBuffer` | 是 | `(source: Buffer, sourceOffset: number, destination: Buffer, destinationOffset: n…) => void` |
| `copyBufferToBuffer` | 是 | `(source: Buffer, destination: Buffer, size?: number \| undefined) => void` |
| `copyBufferToTexture` | 是 | `(source: TexelCopyBufferInfo, destination: TexelCopyTextureInfo, copySize: GPUEx…) => void` |
| `copyTextureToBuffer` | 是 | `(source: TexelCopyTextureInfo, destination: TexelCopyBufferInfo, copySize: GPUEx…) => void` |
| `copyTextureToTexture` | 是 | `(source: TexelCopyTextureInfo, destination: TexelCopyTextureInfo, copySize: GPUE…) => void` |
| `clearBuffer` | 是 | `(buffer: Buffer, offset?: number \| undefined, size?: number \| undefined) => void` |
| `resolveQuerySet` | 是 | `(querySet: QuerySet, firstQuery: number, queryCount: number, destination: Buffer…) => Result<void, RhiError>` |
| `pushDebugGroup` | 是 | `(groupLabel: string) => void` |
| `popDebugGroup` | 是 | `() => void` |
| `insertDebugMarker` | 是 | `(markerLabel: string) => void` |
| `finish` | 是 | `() => Result<CommandBuffer, RhiError>` |
| `buildAccelerationStructures` | 是 | `(blas: readonly BlasBuildEntry[], tlas: readonly TlasBuildEntry[]) => Result<void, RhiError>` |

### RhiComputePassEncoder

- **类型**: `interface`
- **签名**: `interface RhiComputePassEncoder { setPipeline; setBindGroup; dispatchWorkgroups; dispatchWorkgroupsIndirect; end }`
- **说明**: GPU compute pass encoder - records dispatch calls.

| 成员 | 必填 | 类型 |
|---|---|---|
| `setPipeline` | 是 | `(pipeline: ComputePipeline) => void` |
| `setBindGroup` | 是 | `(index: number, bindGroup: BindGroup, dynamicOffsets?: readonly number[] \| undef…) => void` |
| `dispatchWorkgroups` | 是 | `(x: number, y?: number \| undefined, z?: number \| undefined) => void` |
| `dispatchWorkgroupsIndirect` | 是 | `(indirectBuffer: Buffer, indirectOffset: number) => void` |
| `end` | 是 | `() => void` |

### RhiDevice

- **类型**: `interface`
- **签名**: `interface RhiDevice { adapterInfo?; pipelineLibrary?; caps; features; limits; probeTextureFormatCapability; createBuffer; createTexture, … (+24) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `adapterInfo` | 否 | `RhiAdapterInfo \| undefined` |
| `pipelineLibrary` | 否 | `PipelineLibrary` |
| `caps` | 是 | `RhiCaps` |
| `features` | 是 | `RhiFeatures` |
| `limits` | 是 | `RhiLimits` |
| `probeTextureFormatCapability` | 是 | `() => Promise<Result<RhiTextureFormatCapabilityReceipt, RhiError>>` |
| `createBuffer` | 是 | `(desc: BufferDescriptor) => Result<Buffer, RhiError>` |
| `createTexture` | 是 | `(desc: TextureDescriptor) => Result<Texture, RhiError>` |
| `nativeDevice` | 是 | `() => Result<GPUDevice, RhiError>` |
| `importTexture` | 是 | `(texture: GPUTexture) => Promise<Result<Texture, RhiError>>` |
| `importExternalTexture` | 是 | `(desc: ExternalTextureDescriptor) => Result<ExternalTexture, RhiError>` |
| `destroyBuffer` | 是 | `(buf: Buffer) => Result<void, RhiError>` |
| `createBlas` | 是 | `(desc: BlasDescriptor) => Result<Blas, RhiError>` |
| `createTlas` | 是 | `(desc: TlasDescriptor) => Result<Tlas, RhiError>` |
| `destroyBlas` | 是 | `(blas: Blas) => Result<void, RhiError>` |
| `destroyTlas` | 是 | `(tlas: Tlas) => Result<void, RhiError>` |
| `destroyQuerySet` | 是 | `(querySet: QuerySet) => Result<void, RhiError>` |
| `destroyTexture` | 是 | `(tex: Texture) => Result<void, RhiError>` |
| `createTextureView` | 是 | `(texture: Texture, desc: TextureViewDescriptor) => Result<TextureView, RhiError>` |
| `createSampler` | 是 | `(desc?: SamplerDescriptor \| undefined) => Result<Sampler, RhiError>` |
| `createBindGroupLayout` | 是 | `(desc: BindGroupLayoutDescriptor) => Result<BindGroupLayout, RhiError>` |
| `createBindGroup` | 是 | `(desc: BindGroupDescriptor) => Result<BindGroup, RhiError>` |
| `createPipelineLayout` | 是 | `(desc: PipelineLayoutDescriptor) => Result<PipelineLayout, RhiError>` |
| `createRenderPipeline` | 是 | `(desc: RenderPipelineDescriptor) => Result<RenderPipeline, RhiError>` |
| `createRenderPipelineAsync` | 否 | `(desc: RenderPipelineDescriptor) => Result<RenderPipeline, RhiError> \| Promise<Result<RenderPip…` |
| `createComputePipeline` | 是 | `(desc: ComputePipelineDescriptor) => Result<ComputePipeline, RhiError>` |
| `createComputePipelineAsync` | 否 | `(desc: ComputePipelineDescriptor) => Result<ComputePipeline, RhiError> \| Promise<Result<ComputeP…` |
| `createQuerySet` | 是 | `(desc: QuerySetDescriptor) => Result<QuerySet, RhiError>` |
| `createRenderBundleEncoder` | 是 | `(desc: RenderBundleEncoderDescriptor) => Result<RhiRenderBundleEncoder, RhiError>` |
| `createCommandEncoder` | 是 | `(desc?: CommandEncoderDescriptor \| undefined) => Result<RhiCommandEncoder, RhiError>` |
| `queue` | 是 | `RhiQueue` |
| `lost` | 是 | `Promise<{ readonly reason: 'destroyed' \| 'unknown'; readonly message: string }>` |

### RhiError

- **类型**: `class`
- **签名**: `class RhiError { runtimeFailure(), invalidDescriptor(), alreadyDestroyed(), featureNotEnabled(), unavailable() }`
- **说明**: Structured RHI error.

### RhiErrorClass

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

### RhiFeatures

- **类型**: `interface`
- **签名**: `interface RhiFeatures {  }`
- **说明**: Enabled feature set, opaque iteration only via `has()`.

### RhiInstance

- **类型**: `interface`
- **签名**: `interface RhiInstance { requestAdapter }`
- **说明**: RhiInstance — entry point for adapter discovery (K-6 strict two-step path).

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestAdapter` | 是 | `(opts?: RequestAdapterOptions \| undefined, compatibleSurface?: RhiCanvasTarget \|…) => Promise<Result<RhiAdapter, RhiError>>` |

### RhiLimits

- **类型**: `type`
- **签名**: `type RhiLimits = Readonly<GPUSupportedLimits>`
- **说明**: Numeric-limits layer aligned with GPUSupportedLimits (incl Compatibility Mode follow-on fields).

### RhiQueue

- **类型**: `interface`
- **签名**: `interface RhiQueue { writeBuffer; writeTexture; copyExternalImageToTexture; submit; onSubmittedWorkDone; holdCompletions?; onSubmittedWorkDoneUnheld? }`
- **说明**: GPU command queue - writeBuffer / submit + M5 writeTexture / copyExternalImageToTexture / onSubmittedWorkDone.

| 成员 | 必填 | 类型 |
|---|---|---|
| `writeBuffer` | 是 | `(buffer: Buffer, bufferOffset: number, data: ArrayBufferView \| ArrayBuffer, data…) => Result<void, RhiError>` |
| `writeTexture` | 是 | `(destination: TexelCopyTextureInfo, data: ArrayBufferView \| ArrayBuffer, dataLay…) => Result<void, RhiError>` |
| `copyExternalImageToTexture` | 是 | `(source: Pick<GPUCopyExternalImageSourceInfo, 'source' \| 'origin' \| 'flipY'>, de…) => Result<void, RhiError>` |
| `submit` | 是 | `(commandBuffers: readonly CommandBuffer[]) => Result<void, RhiError>` |
| `onSubmittedWorkDone` | 是 | `() => Promise<undefined>` |
| `holdCompletions` | 否 | `() => () => void` |
| `onSubmittedWorkDoneUnheld` | 否 | `() => Promise<undefined>` |

### RhiRenderPassEncoder

- **类型**: `interface`
- **签名**: `interface RhiRenderPassEncoder { setPipeline; setVertexBuffer; setIndexBuffer; setBindGroup; setBindGroup; draw; drawIndexed; end, … (+12) }`
- **说明**: GPU render pass encoder - records draw calls + state changes.

| 成员 | 必填 | 类型 |
|---|---|---|
| `setPipeline` | 是 | `(pipeline: RenderPipeline) => void` |
| `setVertexBuffer` | 是 | `(slot: number, buffer: Buffer, offset?: number \| undefined, size?: number \| unde…) => void` |
| `setIndexBuffer` | 是 | `(buffer: Buffer, format: 'uint16' \| 'uint32', offset?: number \| undefined, size?…) => void` |
| `setBindGroup` | 是 | `(index: number, bindGroup: BindGroup, dynamicOffsets?: readonly number[] \| undef…) => void` |
| `setBindGroup` | 是 | `(index: number, bindGroup: BindGroup, dynamicOffsetsData: Uint32Array, dynamicOf…) => void` |
| `draw` | 是 | `(vertexCount: number, instanceCount?: number \| undefined, firstVertex?: number \|…) => void` |
| `drawIndexed` | 是 | `(indexCount: number, instanceCount?: number \| undefined, firstIndex?: number \| u…) => void` |
| `end` | 是 | `() => void` |
| `setViewport` | 是 | `(x: number, y: number, w: number, h: number, minDepth: number, maxDepth: number) => void` |
| `setScissorRect` | 是 | `(x: number, y: number, w: number, h: number) => void` |
| `setBlendConstant` | 是 | `(color: GPUColor) => void` |
| `setStencilReference` | 是 | `(reference: number) => void` |
| `drawIndirect` | 是 | `(indirectBuffer: Buffer, indirectOffset: number) => void` |
| `drawIndexedIndirect` | 是 | `(indirectBuffer: Buffer, indirectOffset: number) => void` |
| `pushDebugGroup` | 是 | `(groupLabel: string) => void` |
| `popDebugGroup` | 是 | `() => void` |
| `insertDebugMarker` | 是 | `(markerLabel: string) => void` |
| `executeBundles` | 是 | `(bundles: Iterable<RenderBundle>) => Result<void, RhiError>` |
| `beginOcclusionQuery` | 是 | `(queryIndex: number) => Result<void, RhiError>` |
| `endOcclusionQuery` | 是 | `() => Result<void, RhiError>` |

### RhiShaderCompileDetail

- **类型**: `interface`
- **签名**: `interface RhiShaderCompileDetail { compilerMessages }`
- **说明**: Detail structure exclusive to the `shader-compile-failed` path.

| 成员 | 必填 | 类型 |
|---|---|---|
| `compilerMessages` | 是 | `readonly GPUCompilationMessage[]` |

### RhiSurface

- **类型**: `interface`
- **签名**: `interface RhiSurface { [RhiSurfaceBrand] }`
- **说明**: RhiSurface — opaque abstraction over a canvas surface (HTMLCanvasElement / OffscreenCanvas).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiSurfaceBrand]` | 是 | `void` |

### RhiWebgpuRuntimeDetail

- **类型**: `interface`
- **签名**: `interface RhiWebgpuRuntimeDetail { error }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `error` | 是 | `RhiError \| RhiWebgpuRuntimeCause` |

### Sampler

- **类型**: `interface`
- **签名**: `interface Sampler { [RhiSamplerBrand] }`
- **说明**: GPU sampler opaque handle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiSamplerBrand]` | 是 | `void` |

### SamplerDescriptor

- **类型**: `type`
- **签名**: `type SamplerDescriptor = ExplicitUndefined< Pick<GPUSamplerDescriptor, DescriptorField<'sampler'>> >`
- **说明**: GPU sampler descriptor.

### ShaderModule

- **类型**: `interface`
- **签名**: `interface ShaderModule { [RhiShaderModuleBrand] }`
- **说明**: GPU shader module opaque handle (WGSL / SPIR-V compile artifact).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiShaderModuleBrand]` | 是 | `void` |

### Texture

- **类型**: `interface`
- **签名**: `interface Texture { [RhiTextureBrand] }`
- **说明**: GPU texture opaque handle (2D / 3D / cube / array).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiTextureBrand]` | 是 | `void` |

### TextureDescriptor

- **类型**: `type`
- **签名**: `type TextureDescriptor = ExplicitUndefined< Pick<GPUTextureDescriptor, DescriptorField<'texture'>> >`
- **说明**: GPU texture descriptor.

### TextureView

- **类型**: `interface`
- **签名**: `interface TextureView { [RhiTextureViewBrand] }`
- **说明**: GPU texture view opaque handle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiTextureViewBrand]` | 是 | `void` |

### TextureViewDescriptor

- **类型**: `type`
- **签名**: `type TextureViewDescriptor = ExplicitUndefined< Pick<GPUTextureViewDescriptor, DescriptorField<'textureView'>> >`
- **说明**: GPU texture view descriptor (Pick<GPUTextureViewDescriptor, 9 fields>).

### WgpuWasm

- **类型**: `type`
- **签名**: `type WgpuWasm = typeof wasm`
- **说明**: The typed wasm namespace surface (camelCase per wasm-bindgen `js_name` rewrites).
