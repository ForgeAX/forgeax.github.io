# @forgeax/engine/rhi

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 171 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/rhi';
```

## 导出符号

### AccelerationStructureBindingLayout

- **类型**: `type`
- **签名**: `type AccelerationStructureBindingLayout = Readonly<Record<string, never>>`
- **说明**: Bind-group-layout entry member for a TLAS binding (`acceleration_structure` in WGSL).

### AccelerationStructureBuildPreference

- **类型**: `type`
- **签名**: `type AccelerationStructureBuildPreference = 'fast-trace' | 'fast-build'`
- **说明**: Builder optimisation target.

### AccelerationStructureUpdateMode

- **类型**: `type`
- **签名**: `type AccelerationStructureUpdateMode = 'rebuild' | 'refit'`
- **说明**: Behaviour of a later `buildAccelerationStructures` on the same handle.

### AddressMode

- **类型**: `type`
- **签名**: `type AddressMode = GPUAddressMode`
- **说明**: GPU address mode ('clamp-to-edge' / 'repeat' / 'mirror-repeat').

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

### BindGroupEntry

- **类型**: `type`
- **签名**: `type BindGroupEntry = Pick<GPUBindGroupEntry, 'binding'> & { resource: RhiBindingResource; }`
- **说明**: BindGroup entry — one slot in a BindGroup, identified by `binding` (the shader binding number) and `resource` (the tagged-union `RhiBindingResource` — replaces the spec polymorphic `GPUBindingResource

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

### BindGroupLayoutEntry

- **类型**: `type`
- **签名**: `type BindGroupLayoutEntry = GPUBindGroupLayoutEntry & { accelerationStructure?: AccelerationStructureBindingLayout | undefined; }`
- **说明**: Bind group layout entry: the spec `GPUBindGroupLayoutEntry` plus the native `accelerationStructure` binding type (a TLAS, WGSL `acceleration_structure`).

### Blas

- **类型**: `interface`
- **签名**: `interface Blas { [RhiBlasBrand] }`
- **说明**: Bottom-level acceleration structure opaque handle (triangle geometry).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiBlasBrand]` | 是 | `void` |

### BLAS_INPUT_BUFFER_USAGE

- **类型**: `const`
- **签名**: `1024`
- **说明**: Buffer usage bit of a BLAS build input (vertex positions or indices).

### BlasBuildEntry

- **类型**: `interface`
- **签名**: `interface BlasBuildEntry { blas; geometries }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `blas` | 是 | `Blas` |
| `geometries` | 是 | `readonly BlasTriangleGeometry[]` |

### BlasDescriptor

- **类型**: `interface`
- **签名**: `interface BlasDescriptor { label?; geometries; preference?; updateMode? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string \| undefined` |
| `geometries` | 是 | `readonly BlasTriangleGeometrySize[]` |
| `preference` | 否 | `AccelerationStructureBuildPreference \| undefined` |
| `updateMode` | 否 | `AccelerationStructureUpdateMode \| undefined` |

### BlasTriangleGeometry

- **类型**: `interface`
- **签名**: `interface BlasTriangleGeometry { vertexBuffer; firstVertex?; vertexStride; index? }`
- **说明**: Build-time data of one geometry declared by `BlasDescriptor.geometries[i]`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexBuffer` | 是 | `Buffer` |
| `firstVertex` | 否 | `number \| undefined` |
| `vertexStride` | 是 | `number` |
| `index` | 否 | `\| { readonly buffer: Buffer; readonly firstIndex?: number \| undefined } \| undefined` |

### BlasTriangleGeometrySize

- **类型**: `interface`
- **签名**: `interface BlasTriangleGeometrySize { vertexFormat; vertexCount; opaque?; index? }`
- **说明**: Size and opacity declaration of one triangle geometry, fixed at BLAS creation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexFormat` | 是 | `BlasVertexFormat` |
| `vertexCount` | 是 | `number` |
| `opaque` | 否 | `boolean \| undefined` |
| `index` | 否 | `{ readonly format: GPUIndexFormat; readonly count: number } \| undefined` |

### BlasVertexFormat

- **类型**: `type`
- **签名**: `type BlasVertexFormat = 'float32x3'`
- **说明**: BLAS vertex positions.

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

### bufferWriteRange

- **类型**: `function`
- **签名**: `(data: ArrayBufferView | ArrayBuffer, dataOffset?: number, size?: number) => Result<{ readonly byteOffset: number; readonly byteLength: number; }, RhiError>`
- **说明**: Source range in bytes, relative to the supplied view rather than its backing buffer.

### CanvasConfiguration

- **类型**: `type`
- **签名**: `type CanvasConfiguration = ExplicitUndefined< Omit<Pick<GPUCanvasConfiguration, DescriptorField<'canvas'>>, 'device'> > & { device: RhiDevice; }`
- **说明**: Canvas configuration descriptor (Pick<GPUCanvasConfiguration, 7 fields>).

### checkPipelineLibraryAllocation

- **类型**: `function`
- **签名**: `(value: unknown, operation: "export" | "input", policy?: PipelineLibraryLimits) => void`
- **说明**: Conservative JSON/clone estimate before materializing source or cloning.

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

### commandEncoderFinished

- **类型**: `function`
- **签名**: `(kind?: "command" | "render bundle") => RhiError`

### CompareFunction

- **类型**: `type`
- **签名**: `type CompareFunction = GPUCompareFunction`
- **说明**: GPU compare function ('never' / 'less' / 'equal' / 'less-equal' / 'greater' / 'not-equal' / 'greater-equal' / 'always').

### comparisonSamplerDescriptor

- **类型**: `function`
- **签名**: `() => SamplerDescriptor`
- **说明**: Build a SamplerDescriptor for a depth-comparison sampler used with texture_depth_2d or texture_depth_cube_array.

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

### createQueueCompletionHold

- **类型**: `function`
- **签名**: `() => QueueCompletionHold`

### createUnavailableR32FloatReceipt

- **类型**: `function`
- **签名**: `(options: CreateUnavailableR32FloatReceiptOptions) => RhiTextureFormatCapabilityReceipt`

### CreateUnavailableR32FloatReceiptOptions

- **类型**: `interface`
- **签名**: `interface CreateUnavailableR32FloatReceiptOptions { deviceGeneration; failedStage; detail; evidence? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `deviceGeneration` | 是 | `number` |
| `failedStage` | 是 | `RhiTextureFormatProbeStage` |
| `detail` | 是 | `string` |
| `evidence` | 否 | `RhiTextureFormatProbeEvidence \| undefined` |

### cubeArrayDepthDescriptor

- **类型**: `function`
- **签名**: `(faceSize?: number, layers?: number, usage?: number) => TextureDescriptor`
- **说明**: Build a TextureDescriptor for a cube-array depth texture suitable for point-light shadow atlas (texture_depth_cube_array).

### cubeArrayDepthFaceView

- **类型**: `function`
- **签名**: `(layerIndex: number, faceIndex: number) => TextureViewDescriptor`
- **说明**: Build a TextureViewDescriptor to view a single cube layer + face as a 2D depth attachment during shadow-caster rendering.

### deriveRayQueryCaps

- **类型**: `function`
- **签名**: `(extension: boolean, hasFeature: boolean, limits: Readonly<Record<string, unknown>>) => RhiRayQueryCaps`
- **说明**: Derive `caps.rayQuery` from a device's feature set and limits.

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### ExternalImageTextureDestination

- **类型**: `type`
- **签名**: `type ExternalImageTextureDestination = Omit< Pick< GPUCopyExternalImageDestInfo, 'texture' | 'mipLevel' | 'origin' | 'aspect' | 'colorSpace' | 'premultipliedAlpha' >, 'texture' > & { readonly texture…`
- **说明**: RHI-owned destination for queue.copyExternalImageToTexture.

### ExternalTexture

- **类型**: `interface`
- **签名**: `interface ExternalTexture { [RhiExternalTextureBrand] }`
- **说明**: Frame-scoped zero-copy video handle from `device.importExternalTexture`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiExternalTextureBrand]` | 是 | `void` |

### ExternalTextureDescriptor

- **类型**: `interface`
- **签名**: `interface ExternalTextureDescriptor { source; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `ExternalTextureSource` |
| `label` | 否 | `string \| undefined` |

### ExternalTextureSource

- **类型**: `type`
- **签名**: `type ExternalTextureSource = HTMLVideoElement | VideoFrame`
- **说明**: Closed set of browser media sources that `importExternalTexture` admits.

### Fence

- **类型**: `interface`
- **签名**: `interface Fence { [RhiFenceBrand] }`
- **说明**: GPU fence opaque handle (GPU/CPU sync barrier).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiFenceBrand]` | 是 | `void` |

### FilterMode

- **类型**: `type`
- **签名**: `type FilterMode = GPUFilterMode`
- **说明**: GPU filter mode ('nearest' / 'linear').

### inspectRhiDeviceFacts

- **类型**: `function`
- **签名**: `(caps: Readonly<RhiCaps>, limits: Readonly<Record<string, number>>) => { version: 1; compute: RhiCapabilityStatus; storageBuffer: RhiCapabilityStatus; indirectDraw: RhiCapabilityStatus; timestampQuer…`
- **说明**: Descriptor-validation facts.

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

### MappedBuffer

- **类型**: `interface`
- **签名**: `interface MappedBuffer { [RhiMappedBufferBrand]; getMappedRange; unmap }`
- **说明**: Brand on top of `Buffer` indicating the mapping is currently open; only the `MappedBuffer` exposes `getMappedRange` / `unmap` method forms so AI users cannot accidentally call them on an unmapped `Buf

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiMappedBufferBrand]` | 是 | `void` |
| `getMappedRange` | 是 | `(offset?: number \| undefined, size?: number \| undefined) => Result<ArrayBuffer, RhiError>` |
| `unmap` | 是 | `() => void` |

### multisampleRenderCapability

- **类型**: `function`
- **签名**: `(device: RhiDevice) => ProbeResult | undefined`

### MultisampleRenderCapability

- **类型**: `interface`
- **签名**: `interface MultisampleRenderCapability { sampleCount; colorFormat; depthFormat; deviceGeneration; evidence; resolvedCoverage }`
- **说明**: The fixed Standard Forward attachment/resolve profile, qualified on this device.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sampleCount` | 是 | `4` |
| `colorFormat` | 是 | `'rgba16float' \| 'rgba8unorm'` |
| `depthFormat` | 是 | `'depth32float-stencil8'` |
| `deviceGeneration` | 是 | `number` |
| `evidence` | 是 | `'real'` |
| `resolvedCoverage` | 是 | `readonly number[]` |

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### ownPipelineLibrary

- **类型**: `function`
- **签名**: `(manifest: PipelineLibraryManifest, policy?: PipelineLibraryLimits) => PipelineLibraryManifest`
- **说明**: Snapshot recipes while retaining received immutable WGSL strings unchanged.

### PIPELINE_LIBRARY_LIMITS

- **类型**: `const`
- **签名**: `Readonly<{ outputBytes: number; temporaryBytes: number; entries: 65536; }>`
- **说明**: Default finite policy shared by import, export and transport receipts.

### pipelineDescriptorState

- **类型**: `function`
- **签名**: `(kind: "render" | "compute", descriptor: Record<string, unknown>) => PipelineRecipeState`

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

### PipelineLibrary

- **类型**: `interface`
- **签名**: `interface PipelineLibrary { pendingRuntimeCompilation?; collect?; findRenderState?; selectRender?; selectCompute?; inspect; inspectRenderPipelineIdentity?; export, … (+1) }`
- **说明**: One physical device owns its library; initialization awaits the startup prepare before drawing, and a background prepare may run after readiness.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pendingRuntimeCompilation` | 否 | `() => Promise<Result<void, RhiError>> \| undefined` |
| `collect` | 否 | `() => { dispose(): void }` |
| `findRenderState` | 否 | `(dependencies: { readonly layout: PipelineLayout \| 'auto'; readonly vertex: Shad…) => PipelineRecipeState \| undefined` |
| `selectRender` | 否 | `(state: PipelineRecipeState, dependencies: { readonly layout: PipelineLayout \| '…) => \| Result<RenderPipeline \| undefined, RhiError> \| Promise<Re…` |
| `selectCompute` | 否 | `(state: PipelineRecipeState, dependencies: { readonly layout: PipelineLayout \| '…) => \| Result<ComputePipeline \| undefined, RhiError> \| Promise<R…` |
| `inspect` | 是 | `(options?: { readonly runtimeRequests?: boolean }) => PipelineLibraryInspection` |
| `inspectRenderPipelineIdentity` | 否 | `(pipeline: RenderPipeline) => { readonly localIdentity: number; readonly identity: string…` |
| `export` | 是 | `(limits?: PipelineLibraryLimits, options?: PipelineLibraryExportOptions) => Result<PipelineLibraryManifest, RhiError>` |
| `prepare` | 是 | `(manifest: PipelineLibraryManifest, options?: PipelineLibraryPrepareOptions) => Promise<Result<PipelineLibraryInspection, RhiError>>` |

### PipelineLibraryCompute

- **类型**: `type`
- **签名**: `type PipelineLibraryCompute = Omit<GPUComputePipelineDescriptor, 'layout' | 'compute'> & { readonly layout: number | 'auto'; readonly compute: PipelineLibraryStage; }`

### PipelineLibraryExportOptions

- **类型**: `interface`
- **签名**: `interface PipelineLibraryExportOptions { requestedOnly? }`
- **说明**: Selection for one export action; omission lists every compiled recipe.

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestedOnly` | 否 | `boolean` |

### PipelineLibraryInspection

- **类型**: `interface`
- **签名**: `interface PipelineLibraryInspection { skippedRenderTargetRecipes?; state; shaders; renderPipelines; computePipelines; shaderHits; pipelineHits; synchronousCreations, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skippedRenderTargetRecipes` | 否 | `number` |
| `state` | 是 | `'active' \| 'disposed'` |
| `shaders` | 是 | `number` |
| `renderPipelines` | 是 | `number` |
| `computePipelines` | 是 | `number` |
| `shaderHits` | 是 | `number` |
| `pipelineHits` | 是 | `number` |
| `synchronousCreations` | 是 | `number` |
| `asynchronousCreations` | 是 | `number` |
| `compilationCompleted` | 是 | `number` |
| `compilationPending` | 是 | `number` |
| `failures` | 是 | `number` |
| `unrecordable` | 是 | `number` |
| `overflow` | 是 | `number` |
| `sourceBytes` | 是 | `number` |
| `runtimeRequests` | 否 | `{ readonly libraryId: number; readonly capacity: number; readonly overwritten: number; readonly lat…` |
| `pending` | 否 | `{ readonly unidentified: number; readonly pipelines: readonly { readonly identity: string; readonly…` |
| `warmup` | 是 | `{ readonly requested: number; readonly completed: number; readonly failed: number; readonly elapsed…` |
| `backgroundWarmup` | 是 | `{ readonly requested: number; readonly completed: number; readonly failed: number; readonly elapsed…` |

### pipelineLibraryLimit

- **类型**: `function`
- **签名**: `(operation: "export" | "input", limit: keyof typeof PIPELINE_LIBRARY_LIMITS, requested: number, maximum: number) => void`

### pipelineLibraryLimits

- **类型**: `function`
- **签名**: `(input?: PipelineLibraryLimits) => { outputBytes: number; temporaryBytes: number; entries: number; }`

### PipelineLibraryLimits

- **类型**: `interface`
- **签名**: `interface PipelineLibraryLimits { outputBytes?; temporaryBytes?; entries? }`
- **说明**: Limits for one input/export action, never a device resource capacity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `outputBytes` | 否 | `number` |
| `temporaryBytes` | 否 | `number` |
| `entries` | 否 | `number` |

### PipelineLibraryManifest

- **类型**: `interface`
- **签名**: `interface PipelineLibraryManifest { version; backend; shaders; bindGroupLayouts; pipelineLayouts; renderPipelines; computePipelines; computeEntryModules? }`
- **说明**: Preparation compiles recipes in manifest position order across both tables (render 0, compute 0, render 1, ...): a producer places the recipes it needs first at the front of each table.

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `1` |
| `backend` | 是 | `'webgpu'` |
| `shaders` | 是 | `readonly GPUShaderModuleDescriptor[]` |
| `bindGroupLayouts` | 是 | `readonly GPUBindGroupLayoutDescriptor[]` |
| `pipelineLayouts` | 是 | `readonly (readonly number[])[]` |
| `renderPipelines` | 是 | `readonly PipelineLibraryRender[]` |
| `computePipelines` | 是 | `readonly PipelineLibraryCompute[]` |
| `computeEntryModules` | 否 | `readonly { readonly module: number; readonly entryPoint: string; readonly specializedModule: number…` |

### PipelineLibraryPrepareOptions

- **类型**: `interface`
- **签名**: `interface PipelineLibraryPrepareOptions { renderTargetPolicy?; owner?; inputLimits?; sources?; concurrency?; background? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderTargetPolicy` | 否 | `'device-compatible'` |
| `owner` | 否 | `object` |
| `inputLimits` | 否 | `PipelineLibraryLimits` |
| `sources` | 否 | `readonly ShaderSource[]` |
| `concurrency` | 否 | `number` |
| `background` | 否 | `boolean` |

### PipelineLibraryRender

- **类型**: `type`
- **签名**: `type PipelineLibraryRender = Omit< GPURenderPipelineDescriptor, 'layout' | 'vertex' | 'fragment' > & { readonly layout: number | 'auto'; readonly vertex: PipelineLibraryStage & Pick<GPUVertexState, '…`

### PipelineLibraryStage

- **类型**: `type`
- **签名**: `type PipelineLibraryStage = Omit<GPUProgrammableStage, 'module'> & { readonly module: number; }`
- **说明**: Portable creation recipes, never opaque handles or driver binaries.

### PipelineRecipeState

- **类型**: `class`
- **签名**: `class PipelineRecipeState { matches(), is() }`

### probeMultisampleRenderCapability

- **类型**: `function`
- **签名**: `(device: RhiDevice, createModule: (descriptor: GPUShaderModuleDescriptor) => Result<ShaderModule, RhiError>, deviceGeneration: number) => Promise<ProbeResult>`
- **说明**: Test attachment creation, depth testing, four-sample rasterization and HDR resolve together.

### probeR32FloatRenderCapability

- **类型**: `function`
- **签名**: `(device: RhiDevice, createModule: (descriptor: GPUShaderModuleDescriptor) => Result<ShaderModule, RhiError>, deviceGeneration: number) => Promise<Result<RhiTextureFormatCapabilityReceipt, RhiError>>`
- **说明**: Qualify the raster/copy/sample chain through opaque RHI handles on either backend.

### projectAdapterCapabilities

- **类型**: `function`
- **签名**: `(rawFeatures: ReadonlySet<GPUFeatureName> | null | undefined, rawLimits: Readonly<Record<string, unknown>> | null | undefined) => Pick<RhiAdapter, "features" | "limits">`
- **说明**: Snapshot WebGPU-shaped adapter facts without retaining mutable native collections.

### projectAdapterInfo

- **类型**: `function`
- **签名**: `(rawAdapter: RawAdapterInfoSource | null | undefined) => RhiAdapterInfo | undefined`
- **说明**: Snapshot WebGPU-shaped adapter identity without retaining live native adapter objects.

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

### QueueCompletionHold

- **类型**: `interface`
- **签名**: `interface QueueCompletionHold { deliver; hold }`
- **说明**: Shared implementation of the optional `RhiQueue.holdCompletions` contract.

| 成员 | 必填 | 类型 |
|---|---|---|
| `deliver` | 是 | `(completion: Promise<T>) => Promise<T>` |
| `hold` | 是 | `() => () => void` |

### queueSubmitFailed

- **类型**: `function`
- **签名**: `(detailMessage?: string | undefined) => RhiError`

### queueWriteBufferOutOfBounds

- **类型**: `function`
- **签名**: `(args: { offset: number; byteLength: number; bufferSize: number; }) => RhiError`

### R32FLOAT_MIP_SAMPLED_RENDER_PROFILE

- **类型**: `const`
- **签名**: `"r32float-mip-sampled-render"`

### R32FLOAT_MIP_SAMPLED_STORAGE_PROFILE

- **类型**: `const`
- **签名**: `"r32float-mip-sampled-storage"`
- **说明**: The only format profile currently admitted by the reflection fallback path.

### R32FLOAT_PROBE_STAGES

- **类型**: `const`
- **签名**: `readonly RhiTextureFormatProbeStage[]`

### R32FLOAT_RENDER_PROBE_STAGES

- **类型**: `const`
- **签名**: `("finish" | "submit" | "readback" | "texture-create" | "mip-view" | "pipeline-bind" | "completion" | "sampled-render-bind-group")[]`

### RawAdapterInfoSource

- **类型**: `interface`
- **签名**: `interface RawAdapterInfoSource { info?; isFallbackAdapter? }`
- **说明**: Structural adapter metadata source accepted by `projectAdapterInfo`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `info` | 否 | `\| { readonly vendor?: unknown; readonly architecture?: unknown; readonly device?: unknown; readonly…` |
| `isFallbackAdapter` | 否 | `unknown` |

### RAY_QUERY_BACKEND_UNSUPPORTED

- **类型**: `const`
- **签名**: `RhiRayQueryCaps`
- **说明**: The unsupported value shared by every backend family without acceleration structures.

### RAY_QUERY_FEATURE

- **类型**: `const`
- **签名**: `"wgpu-ray-query"`
- **说明**: Device feature name of wgpu's experimental Ray Query extension (`Features::EXPERIMENTAL_RAY_QUERY`).

### RAY_QUERY_WGSL_ENABLE

- **类型**: `const`
- **签名**: `"enable wgpu_ray_query;"`
- **说明**: The WGSL directive a Ray Query module starts with.

### rayQueryUnsupported

- **类型**: `function`
- **签名**: `(operation: string, caps: RhiRayQueryCaps) => Result<never, RhiErrorType>`
- **说明**: The error every non-Ray-Query backend returns from BLAS/TLAS operations.

### readBufferWriteRange

- **类型**: `function`
- **签名**: `(out: { byteOffset: number; byteLength: number; }, data: ArrayBufferView | ArrayBuffer, dataOffset?: number, size?: number) => Result<void, RhiError>`
- **说明**: Publish a validated range into caller-owned storage.

### RenderBundle

- **类型**: `interface`
- **签名**: `interface RenderBundle { [RhiRenderBundleBrand] }`
- **说明**: Immutable commands, reusable across compatible passes on the issuing device.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiRenderBundleBrand]` | 是 | `void` |

### RenderBundleDescriptor

- **类型**: `type`
- **签名**: `type RenderBundleDescriptor = ExplicitUndefined<GPURenderBundleDescriptor>`

### RenderBundleEncoderDescriptor

- **类型**: `type`
- **签名**: `type RenderBundleEncoderDescriptor = ExplicitUndefined<GPURenderBundleEncoderDescriptor>`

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

### renderPassNotEnded

- **类型**: `function`
- **签名**: `() => RhiError`

### RenderPassTimestampWrites

- **类型**: `type`
- **签名**: `type RenderPassTimestampWrites = ExplicitUndefined< Omit<GPURenderPassTimestampWrites, 'querySet'> > & { querySet: QuerySet; }`
- **说明**: Timestamp writes attached to a render pass descriptor.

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

### RenderPipelineFragmentState

- **类型**: `type`
- **签名**: `type RenderPipelineFragmentState = ExplicitUndefined< Omit<GPUFragmentState, 'module' | 'targets'> > & { module: ShaderModule; targets: NonNullable<GPUFragmentState['targets']>; }`
- **说明**: GPU render pipeline fragment stage with an opaque forgeax shader module.

### RenderPipelineVertexState

- **类型**: `type`
- **签名**: `type RenderPipelineVertexState = ExplicitUndefined< Omit<GPUVertexState, 'module' | 'buffers'> > & { module: ShaderModule; buffers: NonNullable<GPUVertexState['buffers']>; }`
- **说明**: GPU render pipeline vertex stage with an opaque forgeax shader module.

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

### RhiAdapter

- **类型**: `interface`
- **签名**: `interface RhiAdapter { info?; features; limits; requestDevice }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `info` | 否 | `RhiAdapterInfo \| undefined` |
| `features` | 是 | `ReadonlySet<GPUFeatureName>` |
| `limits` | 是 | `Readonly<Record<string, number>>` |
| `requestDevice` | 是 | `(opts?: RequestDeviceOptions \| undefined) => Promise<Result<RhiDevice, RhiError>>` |

### RhiAdapterInfo

- **类型**: `interface`
- **签名**: `interface RhiAdapterInfo { vendor; architecture; device; description; isFallbackAdapter }`
- **说明**: Read-only GPU adapter identity projected from WebGPU `GPUAdapter.info` (or equivalent native/WASM backend metadata).

| 成员 | 必填 | 类型 |
|---|---|---|
| `vendor` | 是 | `string` |
| `architecture` | 是 | `string` |
| `device` | 是 | `string` |
| `description` | 是 | `string` |
| `isFallbackAdapter` | 是 | `boolean` |

### RhiAssetNotRegisteredDetail

- **类型**: `interface`
- **签名**: `interface RhiAssetNotRegisteredDetail { assetHandle }`
- **说明**: Detail structure exclusive to the `asset-not-registered` path (D-S6).

| 成员 | 必填 | 类型 |
|---|---|---|
| `assetHandle` | 是 | `number` |

### RhiBindingResource

- **类型**: `type`
- **签名**: `type RhiBindingResource = | { readonly kind: 'sampler'; readonly value: Sampler } | { readonly kind: 'buffer'; readonly value: { readonly buffer: Buffer; readonly offset?: number; readonly size?: num…`
- **说明**: Discriminated union over the 4 BindGroup entry resource kinds (the spec polymorphic `GPUBindingResource` collapsed to a tagged union — charter proposition 4 closed-union exhaustive switch + propositio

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

### RhiCanvasSurfaceDescriptorFacts

- **类型**: `interface`
- **签名**: `interface RhiCanvasSurfaceDescriptorFacts { format; usage; width; height; alphaMode; presentMode }`
- **说明**: Configure-time proof that a storage surface can present through its endpoint.

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `string` |
| `usage` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `alphaMode` | 是 | `string` |
| `presentMode` | 是 | `string` |

### RhiCanvasSurfacePresentationProof

- **类型**: `interface`
- **签名**: `interface RhiCanvasSurfacePresentationProof { descriptor; acquisition; validation; surfaceIdentity?; requested?; validated? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `descriptor` | 是 | `boolean` |
| `acquisition` | 是 | `boolean` |
| `validation` | 是 | `boolean` |
| `surfaceIdentity` | 否 | `string` |
| `requested` | 否 | `RhiCanvasSurfaceDescriptorFacts` |
| `validated` | 否 | `RhiCanvasSurfaceDescriptorFacts` |

### RhiCanvasTarget

- **类型**: `interface`
- **签名**: `interface RhiCanvasTarget { width; height; getContext }`
- **说明**: Same-realm display target.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `getContext` | 是 | `(kind: string, options?: unknown) => unknown` |

### RhiCapabilityStatus

- **类型**: `type`
- **签名**: `type RhiCapabilityStatus = 'supported' | 'unsupported' | 'unvalidated'`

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

### RhiComputePipelineOps

- **类型**: `interface`
- **签名**: `interface RhiComputePipelineOps { getBindGroupLayout }`
- **说明**: GPU compute pipeline operations.

| 成员 | 必填 | 类型 |
|---|---|---|
| `getBindGroupLayout` | 是 | `(index: number) => BindGroupLayout` |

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

### RhiDeviceFacts

- **类型**: `type`
- **签名**: `type RhiDeviceFacts = ReturnType<typeof inspectRhiDeviceFacts>`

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

### RhiRayQueryCaps

- **类型**: `type`
- **签名**: `type RhiRayQueryCaps = | { readonly supported: false; readonly reason: RhiRayQueryUnsupportedReason } | ({ readonly supported: true } & RhiRayQueryLimits)`
- **说明**: `caps.rayQuery`: unsupported with a closed reason, or supported with limits.

### RhiRayQueryLimits

- **类型**: `interface`
- **签名**: `interface RhiRayQueryLimits { maxBlasGeometryCount; maxBlasPrimitiveCount; maxTlasInstanceCount; maxAccelerationStructuresPerShaderStage }`
- **说明**: Admitted acceleration-structure limits of a Ray Query device.

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxBlasGeometryCount` | 是 | `number` |
| `maxBlasPrimitiveCount` | 是 | `number` |
| `maxTlasInstanceCount` | 是 | `number` |
| `maxAccelerationStructuresPerShaderStage` | 是 | `number` |

### RhiRayQueryUnsupportedReason

- **类型**: `type`
- **签名**: `type RhiRayQueryUnsupportedReason = 'backend-has-no-ray-query' | 'adapter-lacks-feature'`
- **说明**: Why a device cannot run Ray Query.

### RhiRenderBundleEncoder

- **类型**: `interface`
- **签名**: `interface RhiRenderBundleEncoder { finish }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `finish` | 是 | `(desc?: RenderBundleDescriptor \| undefined) => Result<RenderBundle, RhiError>` |

### RhiRenderCommands

- **类型**: `type`
- **签名**: `type RhiRenderCommands = Pick< RhiRenderPassEncoder, | 'setPipeline' | 'setBindGroup' | 'setVertexBuffer' | 'setIndexBuffer' | 'draw' | 'drawIndexed' | 'drawIndirect' | 'drawIndexedIndirect' | 'pushD…`
- **说明**: The spec command mixins shared by render passes and bundle encoders.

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

### RhiRenderPipelineOps

- **类型**: `interface`
- **签名**: `interface RhiRenderPipelineOps { getBindGroupLayout }`
- **说明**: GPU render pipeline operations - returned by RhiDevice.createRenderPipeline.

| 成员 | 必填 | 类型 |
|---|---|---|
| `getBindGroupLayout` | 是 | `(index: number) => BindGroupLayout` |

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

### RhiTextureFormatCapabilityReceipt

- **类型**: `interface`
- **签名**: `interface RhiTextureFormatCapabilityReceipt { profile; verdict; evidence; deviceGeneration; stages; sampleType; usages; readback?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `RhiTextureFormatProfile` |
| `verdict` | 是 | `RhiTextureFormatProbeVerdict` |
| `evidence` | 是 | `RhiTextureFormatProbeEvidence` |
| `deviceGeneration` | 是 | `number` |
| `stages` | 是 | `readonly RhiTextureFormatProbeStageReceipt[]` |
| `sampleType` | 是 | `'unfilterable-float'` |
| `usages` | 是 | `readonly [ 'texture-binding', 'storage-binding' \| 'render-attachment', 'copy-src', ]` |
| `readback` | 否 | `RhiTextureFormatReadback \| undefined` |
| `probeExecutions` | 是 | `number` |

### RhiTextureFormatProbeEvidence

- **类型**: `type`
- **签名**: `type RhiTextureFormatProbeEvidence = 'real' | 'structural'`

### RhiTextureFormatProbeStage

- **类型**: `type`
- **签名**: `type RhiTextureFormatProbeStage = | 'texture-create' | 'mip-view' | 'sampled-storage-bind-group' | 'sampled-render-bind-group' | 'pipeline-bind' | 'finish' | 'submit' | 'completion' | 'readback'`

### RhiTextureFormatProbeStageReceipt

- **类型**: `interface`
- **签名**: `interface RhiTextureFormatProbeStageReceipt { stage; verdict; evidence; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `RhiTextureFormatProbeStage` |
| `verdict` | 是 | `RhiTextureFormatProbeVerdict` |
| `evidence` | 是 | `RhiTextureFormatProbeEvidence` |
| `detail` | 否 | `string \| undefined` |

### RhiTextureFormatProbeVerdict

- **类型**: `type`
- **签名**: `type RhiTextureFormatProbeVerdict = 'admitted' | 'unavailable' | 'structural-only'`

### RhiTextureFormatReadback

- **类型**: `interface`
- **签名**: `interface RhiTextureFormatReadback { byteLength; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `byteLength` | 是 | `number` |
| `values` | 是 | `readonly number[]` |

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

### shaderCompileFailed

- **类型**: `function`
- **签名**: `(compilerMessages: readonly GPUCompilationMessage[]) => RhiError`

### ShaderModule

- **类型**: `interface`
- **签名**: `interface ShaderModule { [RhiShaderModuleBrand] }`
- **说明**: GPU shader module opaque handle (WGSL / SPIR-V compile artifact).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiShaderModuleBrand]` | 是 | `void` |

### TexelCopyBufferInfo

- **类型**: `type`
- **签名**: `type TexelCopyBufferInfo = Omit<GPUTexelCopyBufferInfo, 'buffer'> & { readonly buffer: Buffer; }`
- **说明**: Buffer layout for encoder copies, using an opaque RHI handle.

### TexelCopyTextureInfo

- **类型**: `type`
- **签名**: `type TexelCopyTextureInfo = Omit<GPUTexelCopyTextureInfo, 'texture'> & { readonly texture: Texture; }`
- **说明**: Texture subresource for queue writes and encoder copies, using an opaque RHI handle.

### Texture

- **类型**: `interface`
- **签名**: `interface Texture { [RhiTextureBrand] }`
- **说明**: GPU texture opaque handle (2D / 3D / cube / array).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiTextureBrand]` | 是 | `void` |

### TEXTURE_COPY_BYTES_PER_ROW_ALIGNMENT

- **类型**: `const`
- **签名**: `256`
- **说明**: WebGPU buffer-to-texture row pitch alignment shared by upload and readback owners.

### textureCopyOrigin

- **类型**: `function`
- **签名**: `(origin: GPUOrigin2D | GPUOrigin3D | undefined) => { x: number; y: number; z: number; }`
- **说明**: Normalize the WebGPU sequence/dictionary origin union at a copy boundary.

### TextureDescriptor

- **类型**: `type`
- **签名**: `type TextureDescriptor = ExplicitUndefined< Pick<GPUTextureDescriptor, DescriptorField<'texture'>> >`
- **说明**: GPU texture descriptor.

### TextureFormat

- **类型**: `type`
- **签名**: `type TextureFormat = GPUTextureFormat`
- **说明**: GPU texture format enum (e.g.

### textureReadbackLayout

- **类型**: `function`
- **签名**: `(width: number, height: number, block: TextureFormatBlock) => { rowBytes: number; rowsPerImage: number; bytesPerRow: number; byteLength: number; }`
- **说明**: Buffer layout for one admitted texture slice copied by a command encoder.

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

### Tlas

- **类型**: `interface`
- **签名**: `interface Tlas { [RhiTlasBrand] }`
- **说明**: Top-level acceleration structure opaque handle (BLAS instances).

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RhiTlasBrand]` | 是 | `void` |

### TlasBuildEntry

- **类型**: `interface`
- **签名**: `interface TlasBuildEntry { tlas; instances }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tlas` | 是 | `Tlas` |
| `instances` | 是 | `readonly TlasInstance[]` |

### TlasDescriptor

- **类型**: `interface`
- **签名**: `interface TlasDescriptor { label?; maxInstances; preference?; updateMode? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string \| undefined` |
| `maxInstances` | 是 | `number` |
| `preference` | 否 | `AccelerationStructureBuildPreference \| undefined` |
| `updateMode` | 否 | `AccelerationStructureUpdateMode \| undefined` |

### TlasInstance

- **类型**: `interface`
- **签名**: `interface TlasInstance { blas; transform; customIndex; mask }`
- **说明**: One TLAS instance.

| 成员 | 必填 | 类型 |
|---|---|---|
| `blas` | 是 | `Blas` |
| `transform` | 是 | `ArrayLike<number>` |
| `customIndex` | 是 | `number` |
| `mask` | 是 | `number` |

### validateBlasBuild

- **类型**: `function`
- **签名**: `(desc: BlasDescriptor, entry: BlasBuildEntry, usageOf: (buffer: Buffer) => number) => Result<void, RhiErrorType>`
- **说明**: Validate BLAS build data against the descriptor the handle was created with.

### validateBlasDescriptor

- **类型**: `function`
- **签名**: `(caps: RhiRayQueryCaps, desc: BlasDescriptor) => Result<void, RhiErrorType>`
- **说明**: Structural BLAS creation contract shared by every backend.

### validateR32FloatReceipt

- **类型**: `function`
- **签名**: `(receipt: RhiTextureFormatCapabilityReceipt) => Result<RhiTextureFormatCapabilityReceipt, RhiError>`

### validateRayQueryBindGroupLayout

- **类型**: `function`
- **签名**: `(caps: RhiRayQueryCaps, desc: BindGroupLayoutDescriptor) => Result<void, RhiErrorType>`
- **说明**: Gate a bind group layout: an `accelerationStructure` entry requires `caps.rayQuery.supported`.

### validateRayQueryBufferUsage

- **类型**: `function`
- **签名**: `(caps: RhiRayQueryCaps, usage: number) => Result<void, RhiErrorType>`
- **说明**: Gate a buffer descriptor's usage: `BLAS_INPUT_BUFFER_USAGE` requires `caps.rayQuery.supported`.

### validateRayQueryShader

- **类型**: `function`
- **签名**: `(caps: RhiRayQueryCaps, code: string) => Result<void, RhiErrorType>`
- **说明**: Gate a shader module: Ray Query WGSL requires `caps.rayQuery.supported`.

### validateTlasBuild

- **类型**: `function`
- **签名**: `(desc: TlasDescriptor, entry: TlasBuildEntry) => Result<void, RhiErrorType>`
- **说明**: Validate one TLAS build entry against the TLAS creation descriptor.

### validateTlasDescriptor

- **类型**: `function`
- **签名**: `(caps: RhiRayQueryCaps, desc: TlasDescriptor) => Result<void, RhiErrorType>`
- **说明**: Structural TLAS creation contract shared by every backend.

### wgslEnablesRayQuery

- **类型**: `function`
- **签名**: `(code: string) => boolean`
- **说明**: Whether WGSL source enables the `wgpu_ray_query` extension.
