# @forgeax/engine/rhi

> ForgeAX Engine 0.7.0 · Tier: `game` · 171 exports

Pure-interface RHI surface for forgeax-engine — shape-aligned with @webgpu/types, op-set is wgpu superset capability-gated, opaque handles, math-free.

```ts
import { ... } from '@forgeax/engine/rhi';
```

## Exports

### AccelerationStructureBindingLayout

- **Kind**: `type`
- **Signature**: `type AccelerationStructureBindingLayout = Readonly<Record<string, never>>`
- **Summary**: Bind-group-layout entry member for a TLAS binding (`acceleration_structure` in WGSL).

### AccelerationStructureBuildPreference

- **Kind**: `type`
- **Signature**: `type AccelerationStructureBuildPreference = 'fast-trace' | 'fast-build'`
- **Summary**: Builder optimisation target.

### AccelerationStructureUpdateMode

- **Kind**: `type`
- **Signature**: `type AccelerationStructureUpdateMode = 'rebuild' | 'refit'`
- **Summary**: Behaviour of a later `buildAccelerationStructures` on the same handle.

### AddressMode

- **Kind**: `type`
- **Signature**: `type AddressMode = GPUAddressMode`
- **Summary**: GPU address mode ('clamp-to-edge' / 'repeat' / 'mirror-repeat').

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

### BindGroupEntry

- **Kind**: `type`
- **Signature**: `type BindGroupEntry = Pick<GPUBindGroupEntry, 'binding'> & { resource: RhiBindingResource; }`
- **Summary**: BindGroup entry — one slot in a BindGroup, identified by `binding` (the shader binding number) and `resource` (the tagged-union `RhiBindingResource` — replaces the spec polymorphic `GPUBindingResource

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

### BindGroupLayoutEntry

- **Kind**: `type`
- **Signature**: `type BindGroupLayoutEntry = GPUBindGroupLayoutEntry & { accelerationStructure?: AccelerationStructureBindingLayout | undefined; }`
- **Summary**: Bind group layout entry: the spec `GPUBindGroupLayoutEntry` plus the native `accelerationStructure` binding type (a TLAS, WGSL `acceleration_structure`).

### Blas

- **Kind**: `interface`
- **Signature**: `interface Blas { [RhiBlasBrand] }`
- **Summary**: Bottom-level acceleration structure opaque handle (triangle geometry).

| Member | Required | Type |
|---|---|---|
| `[RhiBlasBrand]` | yes | `void` |

### BLAS_INPUT_BUFFER_USAGE

- **Kind**: `const`
- **Signature**: `1024`
- **Summary**: Buffer usage bit of a BLAS build input (vertex positions or indices).

### BlasBuildEntry

- **Kind**: `interface`
- **Signature**: `interface BlasBuildEntry { blas; geometries }`

| Member | Required | Type |
|---|---|---|
| `blas` | yes | `Blas` |
| `geometries` | yes | `readonly BlasTriangleGeometry[]` |

### BlasDescriptor

- **Kind**: `interface`
- **Signature**: `interface BlasDescriptor { label?; geometries; preference?; updateMode? }`

| Member | Required | Type |
|---|---|---|
| `label` | no | `string \| undefined` |
| `geometries` | yes | `readonly BlasTriangleGeometrySize[]` |
| `preference` | no | `AccelerationStructureBuildPreference \| undefined` |
| `updateMode` | no | `AccelerationStructureUpdateMode \| undefined` |

### BlasTriangleGeometry

- **Kind**: `interface`
- **Signature**: `interface BlasTriangleGeometry { vertexBuffer; firstVertex?; vertexStride; index? }`
- **Summary**: Build-time data of one geometry declared by `BlasDescriptor.geometries[i]`.

| Member | Required | Type |
|---|---|---|
| `vertexBuffer` | yes | `Buffer` |
| `firstVertex` | no | `number \| undefined` |
| `vertexStride` | yes | `number` |
| `index` | no | `\| { readonly buffer: Buffer; readonly firstIndex?: number \| undefined } \| undefined` |

### BlasTriangleGeometrySize

- **Kind**: `interface`
- **Signature**: `interface BlasTriangleGeometrySize { vertexFormat; vertexCount; opaque?; index? }`
- **Summary**: Size and opacity declaration of one triangle geometry, fixed at BLAS creation.

| Member | Required | Type |
|---|---|---|
| `vertexFormat` | yes | `BlasVertexFormat` |
| `vertexCount` | yes | `number` |
| `opaque` | no | `boolean \| undefined` |
| `index` | no | `{ readonly format: GPUIndexFormat; readonly count: number } \| undefined` |

### BlasVertexFormat

- **Kind**: `type`
- **Signature**: `type BlasVertexFormat = 'float32x3'`
- **Summary**: BLAS vertex positions.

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

### bufferWriteRange

- **Kind**: `function`
- **Signature**: `(data: ArrayBufferView | ArrayBuffer, dataOffset?: number, size?: number) => Result<{ readonly byteOffset: number; readonly byteLength: number; }, RhiError>`
- **Summary**: Source range in bytes, relative to the supplied view rather than its backing buffer.

### CanvasConfiguration

- **Kind**: `type`
- **Signature**: `type CanvasConfiguration = ExplicitUndefined< Omit<Pick<GPUCanvasConfiguration, DescriptorField<'canvas'>>, 'device'> > & { device: RhiDevice; }`
- **Summary**: Canvas configuration descriptor (Pick<GPUCanvasConfiguration, 7 fields>).

### checkPipelineLibraryAllocation

- **Kind**: `function`
- **Signature**: `(value: unknown, operation: "export" | "input", policy?: PipelineLibraryLimits) => void`
- **Summary**: Conservative JSON/clone estimate before materializing source or cloning.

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

### commandEncoderFinished

- **Kind**: `function`
- **Signature**: `(kind?: "command" | "render bundle") => RhiError`

### CompareFunction

- **Kind**: `type`
- **Signature**: `type CompareFunction = GPUCompareFunction`
- **Summary**: GPU compare function ('never' / 'less' / 'equal' / 'less-equal' / 'greater' / 'not-equal' / 'greater-equal' / 'always').

### comparisonSamplerDescriptor

- **Kind**: `function`
- **Signature**: `() => SamplerDescriptor`
- **Summary**: Build a SamplerDescriptor for a depth-comparison sampler used with texture_depth_2d or texture_depth_cube_array.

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

### createQueueCompletionHold

- **Kind**: `function`
- **Signature**: `() => QueueCompletionHold`

### createUnavailableR32FloatReceipt

- **Kind**: `function`
- **Signature**: `(options: CreateUnavailableR32FloatReceiptOptions) => RhiTextureFormatCapabilityReceipt`

### CreateUnavailableR32FloatReceiptOptions

- **Kind**: `interface`
- **Signature**: `interface CreateUnavailableR32FloatReceiptOptions { deviceGeneration; failedStage; detail; evidence? }`

| Member | Required | Type |
|---|---|---|
| `deviceGeneration` | yes | `number` |
| `failedStage` | yes | `RhiTextureFormatProbeStage` |
| `detail` | yes | `string` |
| `evidence` | no | `RhiTextureFormatProbeEvidence \| undefined` |

### cubeArrayDepthDescriptor

- **Kind**: `function`
- **Signature**: `(faceSize?: number, layers?: number, usage?: number) => TextureDescriptor`
- **Summary**: Build a TextureDescriptor for a cube-array depth texture suitable for point-light shadow atlas (texture_depth_cube_array).

### cubeArrayDepthFaceView

- **Kind**: `function`
- **Signature**: `(layerIndex: number, faceIndex: number) => TextureViewDescriptor`
- **Summary**: Build a TextureViewDescriptor to view a single cube layer + face as a 2D depth attachment during shadow-caster rendering.

### deriveRayQueryCaps

- **Kind**: `function`
- **Signature**: `(extension: boolean, hasFeature: boolean, limits: Readonly<Record<string, unknown>>) => RhiRayQueryCaps`
- **Summary**: Derive `caps.rayQuery` from a device's feature set and limits.

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### ExternalImageTextureDestination

- **Kind**: `type`
- **Signature**: `type ExternalImageTextureDestination = Omit< Pick< GPUCopyExternalImageDestInfo, 'texture' | 'mipLevel' | 'origin' | 'aspect' | 'colorSpace' | 'premultipliedAlpha' >, 'texture' > & { readonly texture…`
- **Summary**: RHI-owned destination for queue.copyExternalImageToTexture.

### ExternalTexture

- **Kind**: `interface`
- **Signature**: `interface ExternalTexture { [RhiExternalTextureBrand] }`
- **Summary**: Frame-scoped zero-copy video handle from `device.importExternalTexture`.

| Member | Required | Type |
|---|---|---|
| `[RhiExternalTextureBrand]` | yes | `void` |

### ExternalTextureDescriptor

- **Kind**: `interface`
- **Signature**: `interface ExternalTextureDescriptor { source; label? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `ExternalTextureSource` |
| `label` | no | `string \| undefined` |

### ExternalTextureSource

- **Kind**: `type`
- **Signature**: `type ExternalTextureSource = HTMLVideoElement | VideoFrame`
- **Summary**: Closed set of browser media sources that `importExternalTexture` admits.

### Fence

- **Kind**: `interface`
- **Signature**: `interface Fence { [RhiFenceBrand] }`
- **Summary**: GPU fence opaque handle (GPU/CPU sync barrier).

| Member | Required | Type |
|---|---|---|
| `[RhiFenceBrand]` | yes | `void` |

### FilterMode

- **Kind**: `type`
- **Signature**: `type FilterMode = GPUFilterMode`
- **Summary**: GPU filter mode ('nearest' / 'linear').

### inspectRhiDeviceFacts

- **Kind**: `function`
- **Signature**: `(caps: Readonly<RhiCaps>, limits: Readonly<Record<string, number>>) => { version: 1; compute: RhiCapabilityStatus; storageBuffer: RhiCapabilityStatus; indirectDraw: RhiCapabilityStatus; timestampQuer…`
- **Summary**: Descriptor-validation facts.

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

### MappedBuffer

- **Kind**: `interface`
- **Signature**: `interface MappedBuffer { [RhiMappedBufferBrand]; getMappedRange; unmap }`
- **Summary**: Brand on top of `Buffer` indicating the mapping is currently open; only the `MappedBuffer` exposes `getMappedRange` / `unmap` method forms so AI users cannot accidentally call them on an unmapped `Buf

| Member | Required | Type |
|---|---|---|
| `[RhiMappedBufferBrand]` | yes | `void` |
| `getMappedRange` | yes | `(offset?: number \| undefined, size?: number \| undefined) => Result<ArrayBuffer, RhiError>` |
| `unmap` | yes | `() => void` |

### multisampleRenderCapability

- **Kind**: `function`
- **Signature**: `(device: RhiDevice) => ProbeResult | undefined`

### MultisampleRenderCapability

- **Kind**: `interface`
- **Signature**: `interface MultisampleRenderCapability { sampleCount; colorFormat; depthFormat; deviceGeneration; evidence; resolvedCoverage }`
- **Summary**: The fixed Standard Forward attachment/resolve profile, qualified on this device.

| Member | Required | Type |
|---|---|---|
| `sampleCount` | yes | `4` |
| `colorFormat` | yes | `'rgba16float' \| 'rgba8unorm'` |
| `depthFormat` | yes | `'depth32float-stencil8'` |
| `deviceGeneration` | yes | `number` |
| `evidence` | yes | `'real'` |
| `resolvedCoverage` | yes | `readonly number[]` |

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### ownPipelineLibrary

- **Kind**: `function`
- **Signature**: `(manifest: PipelineLibraryManifest, policy?: PipelineLibraryLimits) => PipelineLibraryManifest`
- **Summary**: Snapshot recipes while retaining received immutable WGSL strings unchanged.

### PIPELINE_LIBRARY_LIMITS

- **Kind**: `const`
- **Signature**: `Readonly<{ outputBytes: number; temporaryBytes: number; entries: 65536; }>`
- **Summary**: Default finite policy shared by import, export and transport receipts.

### pipelineDescriptorState

- **Kind**: `function`
- **Signature**: `(kind: "render" | "compute", descriptor: Record<string, unknown>) => PipelineRecipeState`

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

### PipelineLibrary

- **Kind**: `interface`
- **Signature**: `interface PipelineLibrary { pendingRuntimeCompilation?; collect?; findRenderState?; selectRender?; selectCompute?; inspect; inspectRenderPipelineIdentity?; export, … (+1) }`
- **Summary**: One physical device owns its library; initialization awaits the startup prepare before drawing, and a background prepare may run after readiness.

| Member | Required | Type |
|---|---|---|
| `pendingRuntimeCompilation` | no | `() => Promise<Result<void, RhiError>> \| undefined` |
| `collect` | no | `() => { dispose(): void }` |
| `findRenderState` | no | `(dependencies: { readonly layout: PipelineLayout \| 'auto'; readonly vertex: Shad…) => PipelineRecipeState \| undefined` |
| `selectRender` | no | `(state: PipelineRecipeState, dependencies: { readonly layout: PipelineLayout \| '…) => \| Result<RenderPipeline \| undefined, RhiError> \| Promise<Re…` |
| `selectCompute` | no | `(state: PipelineRecipeState, dependencies: { readonly layout: PipelineLayout \| '…) => \| Result<ComputePipeline \| undefined, RhiError> \| Promise<R…` |
| `inspect` | yes | `(options?: { readonly runtimeRequests?: boolean }) => PipelineLibraryInspection` |
| `inspectRenderPipelineIdentity` | no | `(pipeline: RenderPipeline) => { readonly localIdentity: number; readonly identity: string…` |
| `export` | yes | `(limits?: PipelineLibraryLimits, options?: PipelineLibraryExportOptions) => Result<PipelineLibraryManifest, RhiError>` |
| `prepare` | yes | `(manifest: PipelineLibraryManifest, options?: PipelineLibraryPrepareOptions) => Promise<Result<PipelineLibraryInspection, RhiError>>` |

### PipelineLibraryCompute

- **Kind**: `type`
- **Signature**: `type PipelineLibraryCompute = Omit<GPUComputePipelineDescriptor, 'layout' | 'compute'> & { readonly layout: number | 'auto'; readonly compute: PipelineLibraryStage; }`

### PipelineLibraryExportOptions

- **Kind**: `interface`
- **Signature**: `interface PipelineLibraryExportOptions { requestedOnly? }`
- **Summary**: Selection for one export action; omission lists every compiled recipe.

| Member | Required | Type |
|---|---|---|
| `requestedOnly` | no | `boolean` |

### PipelineLibraryInspection

- **Kind**: `interface`
- **Signature**: `interface PipelineLibraryInspection { skippedRenderTargetRecipes?; state; shaders; renderPipelines; computePipelines; shaderHits; pipelineHits; synchronousCreations, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `skippedRenderTargetRecipes` | no | `number` |
| `state` | yes | `'active' \| 'disposed'` |
| `shaders` | yes | `number` |
| `renderPipelines` | yes | `number` |
| `computePipelines` | yes | `number` |
| `shaderHits` | yes | `number` |
| `pipelineHits` | yes | `number` |
| `synchronousCreations` | yes | `number` |
| `asynchronousCreations` | yes | `number` |
| `compilationCompleted` | yes | `number` |
| `compilationPending` | yes | `number` |
| `failures` | yes | `number` |
| `unrecordable` | yes | `number` |
| `overflow` | yes | `number` |
| `sourceBytes` | yes | `number` |
| `runtimeRequests` | no | `{ readonly libraryId: number; readonly capacity: number; readonly overwritten: number; readonly lat…` |
| `pending` | no | `{ readonly unidentified: number; readonly pipelines: readonly { readonly identity: string; readonly…` |
| `warmup` | yes | `{ readonly requested: number; readonly completed: number; readonly failed: number; readonly elapsed…` |
| `backgroundWarmup` | yes | `{ readonly requested: number; readonly completed: number; readonly failed: number; readonly elapsed…` |

### pipelineLibraryLimit

- **Kind**: `function`
- **Signature**: `(operation: "export" | "input", limit: keyof typeof PIPELINE_LIBRARY_LIMITS, requested: number, maximum: number) => void`

### pipelineLibraryLimits

- **Kind**: `function`
- **Signature**: `(input?: PipelineLibraryLimits) => { outputBytes: number; temporaryBytes: number; entries: number; }`

### PipelineLibraryLimits

- **Kind**: `interface`
- **Signature**: `interface PipelineLibraryLimits { outputBytes?; temporaryBytes?; entries? }`
- **Summary**: Limits for one input/export action, never a device resource capacity.

| Member | Required | Type |
|---|---|---|
| `outputBytes` | no | `number` |
| `temporaryBytes` | no | `number` |
| `entries` | no | `number` |

### PipelineLibraryManifest

- **Kind**: `interface`
- **Signature**: `interface PipelineLibraryManifest { version; backend; shaders; bindGroupLayouts; pipelineLayouts; renderPipelines; computePipelines; computeEntryModules? }`
- **Summary**: Preparation compiles recipes in manifest position order across both tables (render 0, compute 0, render 1, ...): a producer places the recipes it needs first at the front of each table.

| Member | Required | Type |
|---|---|---|
| `version` | yes | `1` |
| `backend` | yes | `'webgpu'` |
| `shaders` | yes | `readonly GPUShaderModuleDescriptor[]` |
| `bindGroupLayouts` | yes | `readonly GPUBindGroupLayoutDescriptor[]` |
| `pipelineLayouts` | yes | `readonly (readonly number[])[]` |
| `renderPipelines` | yes | `readonly PipelineLibraryRender[]` |
| `computePipelines` | yes | `readonly PipelineLibraryCompute[]` |
| `computeEntryModules` | no | `readonly { readonly module: number; readonly entryPoint: string; readonly specializedModule: number…` |

### PipelineLibraryPrepareOptions

- **Kind**: `interface`
- **Signature**: `interface PipelineLibraryPrepareOptions { renderTargetPolicy?; owner?; inputLimits?; sources?; concurrency?; background? }`

| Member | Required | Type |
|---|---|---|
| `renderTargetPolicy` | no | `'device-compatible'` |
| `owner` | no | `object` |
| `inputLimits` | no | `PipelineLibraryLimits` |
| `sources` | no | `readonly ShaderSource[]` |
| `concurrency` | no | `number` |
| `background` | no | `boolean` |

### PipelineLibraryRender

- **Kind**: `type`
- **Signature**: `type PipelineLibraryRender = Omit< GPURenderPipelineDescriptor, 'layout' | 'vertex' | 'fragment' > & { readonly layout: number | 'auto'; readonly vertex: PipelineLibraryStage & Pick<GPUVertexState, '…`

### PipelineLibraryStage

- **Kind**: `type`
- **Signature**: `type PipelineLibraryStage = Omit<GPUProgrammableStage, 'module'> & { readonly module: number; }`
- **Summary**: Portable creation recipes, never opaque handles or driver binaries.

### PipelineRecipeState

- **Kind**: `class`
- **Signature**: `class PipelineRecipeState { matches(), is() }`

### probeMultisampleRenderCapability

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, createModule: (descriptor: GPUShaderModuleDescriptor) => Result<ShaderModule, RhiError>, deviceGeneration: number) => Promise<ProbeResult>`
- **Summary**: Test attachment creation, depth testing, four-sample rasterization and HDR resolve together.

### probeR32FloatRenderCapability

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, createModule: (descriptor: GPUShaderModuleDescriptor) => Result<ShaderModule, RhiError>, deviceGeneration: number) => Promise<Result<RhiTextureFormatCapabilityReceipt, RhiError>>`
- **Summary**: Qualify the raster/copy/sample chain through opaque RHI handles on either backend.

### projectAdapterCapabilities

- **Kind**: `function`
- **Signature**: `(rawFeatures: ReadonlySet<GPUFeatureName> | null | undefined, rawLimits: Readonly<Record<string, unknown>> | null | undefined) => Pick<RhiAdapter, "features" | "limits">`
- **Summary**: Snapshot WebGPU-shaped adapter facts without retaining mutable native collections.

### projectAdapterInfo

- **Kind**: `function`
- **Signature**: `(rawAdapter: RawAdapterInfoSource | null | undefined) => RhiAdapterInfo | undefined`
- **Summary**: Snapshot WebGPU-shaped adapter identity without retaining live native adapter objects.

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

### QueueCompletionHold

- **Kind**: `interface`
- **Signature**: `interface QueueCompletionHold { deliver; hold }`
- **Summary**: Shared implementation of the optional `RhiQueue.holdCompletions` contract.

| Member | Required | Type |
|---|---|---|
| `deliver` | yes | `(completion: Promise<T>) => Promise<T>` |
| `hold` | yes | `() => () => void` |

### queueSubmitFailed

- **Kind**: `function`
- **Signature**: `(detailMessage?: string | undefined) => RhiError`

### queueWriteBufferOutOfBounds

- **Kind**: `function`
- **Signature**: `(args: { offset: number; byteLength: number; bufferSize: number; }) => RhiError`

### R32FLOAT_MIP_SAMPLED_RENDER_PROFILE

- **Kind**: `const`
- **Signature**: `"r32float-mip-sampled-render"`

### R32FLOAT_MIP_SAMPLED_STORAGE_PROFILE

- **Kind**: `const`
- **Signature**: `"r32float-mip-sampled-storage"`
- **Summary**: The only format profile currently admitted by the reflection fallback path.

### R32FLOAT_PROBE_STAGES

- **Kind**: `const`
- **Signature**: `readonly RhiTextureFormatProbeStage[]`

### R32FLOAT_RENDER_PROBE_STAGES

- **Kind**: `const`
- **Signature**: `("finish" | "submit" | "readback" | "texture-create" | "mip-view" | "pipeline-bind" | "completion" | "sampled-render-bind-group")[]`

### RawAdapterInfoSource

- **Kind**: `interface`
- **Signature**: `interface RawAdapterInfoSource { info?; isFallbackAdapter? }`
- **Summary**: Structural adapter metadata source accepted by `projectAdapterInfo`.

| Member | Required | Type |
|---|---|---|
| `info` | no | `\| { readonly vendor?: unknown; readonly architecture?: unknown; readonly device?: unknown; readonly…` |
| `isFallbackAdapter` | no | `unknown` |

### RAY_QUERY_BACKEND_UNSUPPORTED

- **Kind**: `const`
- **Signature**: `RhiRayQueryCaps`
- **Summary**: The unsupported value shared by every backend family without acceleration structures.

### RAY_QUERY_FEATURE

- **Kind**: `const`
- **Signature**: `"wgpu-ray-query"`
- **Summary**: Device feature name of wgpu's experimental Ray Query extension (`Features::EXPERIMENTAL_RAY_QUERY`).

### RAY_QUERY_WGSL_ENABLE

- **Kind**: `const`
- **Signature**: `"enable wgpu_ray_query;"`
- **Summary**: The WGSL directive a Ray Query module starts with.

### rayQueryUnsupported

- **Kind**: `function`
- **Signature**: `(operation: string, caps: RhiRayQueryCaps) => Result<never, RhiErrorType>`
- **Summary**: The error every non-Ray-Query backend returns from BLAS/TLAS operations.

### readBufferWriteRange

- **Kind**: `function`
- **Signature**: `(out: { byteOffset: number; byteLength: number; }, data: ArrayBufferView | ArrayBuffer, dataOffset?: number, size?: number) => Result<void, RhiError>`
- **Summary**: Publish a validated range into caller-owned storage.

### RenderBundle

- **Kind**: `interface`
- **Signature**: `interface RenderBundle { [RhiRenderBundleBrand] }`
- **Summary**: Immutable commands, reusable across compatible passes on the issuing device.

| Member | Required | Type |
|---|---|---|
| `[RhiRenderBundleBrand]` | yes | `void` |

### RenderBundleDescriptor

- **Kind**: `type`
- **Signature**: `type RenderBundleDescriptor = ExplicitUndefined<GPURenderBundleDescriptor>`

### RenderBundleEncoderDescriptor

- **Kind**: `type`
- **Signature**: `type RenderBundleEncoderDescriptor = ExplicitUndefined<GPURenderBundleEncoderDescriptor>`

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

### renderPassNotEnded

- **Kind**: `function`
- **Signature**: `() => RhiError`

### RenderPassTimestampWrites

- **Kind**: `type`
- **Signature**: `type RenderPassTimestampWrites = ExplicitUndefined< Omit<GPURenderPassTimestampWrites, 'querySet'> > & { querySet: QuerySet; }`
- **Summary**: Timestamp writes attached to a render pass descriptor.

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

### RenderPipelineFragmentState

- **Kind**: `type`
- **Signature**: `type RenderPipelineFragmentState = ExplicitUndefined< Omit<GPUFragmentState, 'module' | 'targets'> > & { module: ShaderModule; targets: NonNullable<GPUFragmentState['targets']>; }`
- **Summary**: GPU render pipeline fragment stage with an opaque forgeax shader module.

### RenderPipelineVertexState

- **Kind**: `type`
- **Signature**: `type RenderPipelineVertexState = ExplicitUndefined< Omit<GPUVertexState, 'module' | 'buffers'> > & { module: ShaderModule; buffers: NonNullable<GPUVertexState['buffers']>; }`
- **Summary**: GPU render pipeline vertex stage with an opaque forgeax shader module.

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

### RhiAdapter

- **Kind**: `interface`
- **Signature**: `interface RhiAdapter { info?; features; limits; requestDevice }`

| Member | Required | Type |
|---|---|---|
| `info` | no | `RhiAdapterInfo \| undefined` |
| `features` | yes | `ReadonlySet<GPUFeatureName>` |
| `limits` | yes | `Readonly<Record<string, number>>` |
| `requestDevice` | yes | `(opts?: RequestDeviceOptions \| undefined) => Promise<Result<RhiDevice, RhiError>>` |

### RhiAdapterInfo

- **Kind**: `interface`
- **Signature**: `interface RhiAdapterInfo { vendor; architecture; device; description; isFallbackAdapter }`
- **Summary**: Read-only GPU adapter identity projected from WebGPU `GPUAdapter.info` (or equivalent native/WASM backend metadata).

| Member | Required | Type |
|---|---|---|
| `vendor` | yes | `string` |
| `architecture` | yes | `string` |
| `device` | yes | `string` |
| `description` | yes | `string` |
| `isFallbackAdapter` | yes | `boolean` |

### RhiAssetNotRegisteredDetail

- **Kind**: `interface`
- **Signature**: `interface RhiAssetNotRegisteredDetail { assetHandle }`
- **Summary**: Detail structure exclusive to the `asset-not-registered` path (D-S6).

| Member | Required | Type |
|---|---|---|
| `assetHandle` | yes | `number` |

### RhiBindingResource

- **Kind**: `type`
- **Signature**: `type RhiBindingResource = | { readonly kind: 'sampler'; readonly value: Sampler } | { readonly kind: 'buffer'; readonly value: { readonly buffer: Buffer; readonly offset?: number; readonly size?: num…`
- **Summary**: Discriminated union over the 4 BindGroup entry resource kinds (the spec polymorphic `GPUBindingResource` collapsed to a tagged union — charter proposition 4 closed-union exhaustive switch + propositio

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

### RhiCanvasSurfaceDescriptorFacts

- **Kind**: `interface`
- **Signature**: `interface RhiCanvasSurfaceDescriptorFacts { format; usage; width; height; alphaMode; presentMode }`
- **Summary**: Configure-time proof that a storage surface can present through its endpoint.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `string` |
| `usage` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `alphaMode` | yes | `string` |
| `presentMode` | yes | `string` |

### RhiCanvasSurfacePresentationProof

- **Kind**: `interface`
- **Signature**: `interface RhiCanvasSurfacePresentationProof { descriptor; acquisition; validation; surfaceIdentity?; requested?; validated? }`

| Member | Required | Type |
|---|---|---|
| `descriptor` | yes | `boolean` |
| `acquisition` | yes | `boolean` |
| `validation` | yes | `boolean` |
| `surfaceIdentity` | no | `string` |
| `requested` | no | `RhiCanvasSurfaceDescriptorFacts` |
| `validated` | no | `RhiCanvasSurfaceDescriptorFacts` |

### RhiCanvasTarget

- **Kind**: `interface`
- **Signature**: `interface RhiCanvasTarget { width; height; getContext }`
- **Summary**: Same-realm display target.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `getContext` | yes | `(kind: string, options?: unknown) => unknown` |

### RhiCapabilityStatus

- **Kind**: `type`
- **Signature**: `type RhiCapabilityStatus = 'supported' | 'unsupported' | 'unvalidated'`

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

### RhiComputePipelineOps

- **Kind**: `interface`
- **Signature**: `interface RhiComputePipelineOps { getBindGroupLayout }`
- **Summary**: GPU compute pipeline operations.

| Member | Required | Type |
|---|---|---|
| `getBindGroupLayout` | yes | `(index: number) => BindGroupLayout` |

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

### RhiDeviceFacts

- **Kind**: `type`
- **Signature**: `type RhiDeviceFacts = ReturnType<typeof inspectRhiDeviceFacts>`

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

### RhiRayQueryCaps

- **Kind**: `type`
- **Signature**: `type RhiRayQueryCaps = | { readonly supported: false; readonly reason: RhiRayQueryUnsupportedReason } | ({ readonly supported: true } & RhiRayQueryLimits)`
- **Summary**: `caps.rayQuery`: unsupported with a closed reason, or supported with limits.

### RhiRayQueryLimits

- **Kind**: `interface`
- **Signature**: `interface RhiRayQueryLimits { maxBlasGeometryCount; maxBlasPrimitiveCount; maxTlasInstanceCount; maxAccelerationStructuresPerShaderStage }`
- **Summary**: Admitted acceleration-structure limits of a Ray Query device.

| Member | Required | Type |
|---|---|---|
| `maxBlasGeometryCount` | yes | `number` |
| `maxBlasPrimitiveCount` | yes | `number` |
| `maxTlasInstanceCount` | yes | `number` |
| `maxAccelerationStructuresPerShaderStage` | yes | `number` |

### RhiRayQueryUnsupportedReason

- **Kind**: `type`
- **Signature**: `type RhiRayQueryUnsupportedReason = 'backend-has-no-ray-query' | 'adapter-lacks-feature'`
- **Summary**: Why a device cannot run Ray Query.

### RhiRenderBundleEncoder

- **Kind**: `interface`
- **Signature**: `interface RhiRenderBundleEncoder { finish }`

| Member | Required | Type |
|---|---|---|
| `finish` | yes | `(desc?: RenderBundleDescriptor \| undefined) => Result<RenderBundle, RhiError>` |

### RhiRenderCommands

- **Kind**: `type`
- **Signature**: `type RhiRenderCommands = Pick< RhiRenderPassEncoder, | 'setPipeline' | 'setBindGroup' | 'setVertexBuffer' | 'setIndexBuffer' | 'draw' | 'drawIndexed' | 'drawIndirect' | 'drawIndexedIndirect' | 'pushD…`
- **Summary**: The spec command mixins shared by render passes and bundle encoders.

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

### RhiRenderPipelineOps

- **Kind**: `interface`
- **Signature**: `interface RhiRenderPipelineOps { getBindGroupLayout }`
- **Summary**: GPU render pipeline operations - returned by RhiDevice.createRenderPipeline.

| Member | Required | Type |
|---|---|---|
| `getBindGroupLayout` | yes | `(index: number) => BindGroupLayout` |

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

### RhiTextureFormatCapabilityReceipt

- **Kind**: `interface`
- **Signature**: `interface RhiTextureFormatCapabilityReceipt { profile; verdict; evidence; deviceGeneration; stages; sampleType; usages; readback?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `RhiTextureFormatProfile` |
| `verdict` | yes | `RhiTextureFormatProbeVerdict` |
| `evidence` | yes | `RhiTextureFormatProbeEvidence` |
| `deviceGeneration` | yes | `number` |
| `stages` | yes | `readonly RhiTextureFormatProbeStageReceipt[]` |
| `sampleType` | yes | `'unfilterable-float'` |
| `usages` | yes | `readonly [ 'texture-binding', 'storage-binding' \| 'render-attachment', 'copy-src', ]` |
| `readback` | no | `RhiTextureFormatReadback \| undefined` |
| `probeExecutions` | yes | `number` |

### RhiTextureFormatProbeEvidence

- **Kind**: `type`
- **Signature**: `type RhiTextureFormatProbeEvidence = 'real' | 'structural'`

### RhiTextureFormatProbeStage

- **Kind**: `type`
- **Signature**: `type RhiTextureFormatProbeStage = | 'texture-create' | 'mip-view' | 'sampled-storage-bind-group' | 'sampled-render-bind-group' | 'pipeline-bind' | 'finish' | 'submit' | 'completion' | 'readback'`

### RhiTextureFormatProbeStageReceipt

- **Kind**: `interface`
- **Signature**: `interface RhiTextureFormatProbeStageReceipt { stage; verdict; evidence; detail? }`

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `RhiTextureFormatProbeStage` |
| `verdict` | yes | `RhiTextureFormatProbeVerdict` |
| `evidence` | yes | `RhiTextureFormatProbeEvidence` |
| `detail` | no | `string \| undefined` |

### RhiTextureFormatProbeVerdict

- **Kind**: `type`
- **Signature**: `type RhiTextureFormatProbeVerdict = 'admitted' | 'unavailable' | 'structural-only'`

### RhiTextureFormatReadback

- **Kind**: `interface`
- **Signature**: `interface RhiTextureFormatReadback { byteLength; values }`

| Member | Required | Type |
|---|---|---|
| `byteLength` | yes | `number` |
| `values` | yes | `readonly number[]` |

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

### shaderCompileFailed

- **Kind**: `function`
- **Signature**: `(compilerMessages: readonly GPUCompilationMessage[]) => RhiError`

### ShaderModule

- **Kind**: `interface`
- **Signature**: `interface ShaderModule { [RhiShaderModuleBrand] }`
- **Summary**: GPU shader module opaque handle (WGSL / SPIR-V compile artifact).

| Member | Required | Type |
|---|---|---|
| `[RhiShaderModuleBrand]` | yes | `void` |

### TexelCopyBufferInfo

- **Kind**: `type`
- **Signature**: `type TexelCopyBufferInfo = Omit<GPUTexelCopyBufferInfo, 'buffer'> & { readonly buffer: Buffer; }`
- **Summary**: Buffer layout for encoder copies, using an opaque RHI handle.

### TexelCopyTextureInfo

- **Kind**: `type`
- **Signature**: `type TexelCopyTextureInfo = Omit<GPUTexelCopyTextureInfo, 'texture'> & { readonly texture: Texture; }`
- **Summary**: Texture subresource for queue writes and encoder copies, using an opaque RHI handle.

### Texture

- **Kind**: `interface`
- **Signature**: `interface Texture { [RhiTextureBrand] }`
- **Summary**: GPU texture opaque handle (2D / 3D / cube / array).

| Member | Required | Type |
|---|---|---|
| `[RhiTextureBrand]` | yes | `void` |

### TEXTURE_COPY_BYTES_PER_ROW_ALIGNMENT

- **Kind**: `const`
- **Signature**: `256`
- **Summary**: WebGPU buffer-to-texture row pitch alignment shared by upload and readback owners.

### textureCopyOrigin

- **Kind**: `function`
- **Signature**: `(origin: GPUOrigin2D | GPUOrigin3D | undefined) => { x: number; y: number; z: number; }`
- **Summary**: Normalize the WebGPU sequence/dictionary origin union at a copy boundary.

### TextureDescriptor

- **Kind**: `type`
- **Signature**: `type TextureDescriptor = ExplicitUndefined< Pick<GPUTextureDescriptor, DescriptorField<'texture'>> >`
- **Summary**: GPU texture descriptor.

### TextureFormat

- **Kind**: `type`
- **Signature**: `type TextureFormat = GPUTextureFormat`
- **Summary**: GPU texture format enum (e.g.

### textureReadbackLayout

- **Kind**: `function`
- **Signature**: `(width: number, height: number, block: TextureFormatBlock) => { rowBytes: number; rowsPerImage: number; bytesPerRow: number; byteLength: number; }`
- **Summary**: Buffer layout for one admitted texture slice copied by a command encoder.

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

### Tlas

- **Kind**: `interface`
- **Signature**: `interface Tlas { [RhiTlasBrand] }`
- **Summary**: Top-level acceleration structure opaque handle (BLAS instances).

| Member | Required | Type |
|---|---|---|
| `[RhiTlasBrand]` | yes | `void` |

### TlasBuildEntry

- **Kind**: `interface`
- **Signature**: `interface TlasBuildEntry { tlas; instances }`

| Member | Required | Type |
|---|---|---|
| `tlas` | yes | `Tlas` |
| `instances` | yes | `readonly TlasInstance[]` |

### TlasDescriptor

- **Kind**: `interface`
- **Signature**: `interface TlasDescriptor { label?; maxInstances; preference?; updateMode? }`

| Member | Required | Type |
|---|---|---|
| `label` | no | `string \| undefined` |
| `maxInstances` | yes | `number` |
| `preference` | no | `AccelerationStructureBuildPreference \| undefined` |
| `updateMode` | no | `AccelerationStructureUpdateMode \| undefined` |

### TlasInstance

- **Kind**: `interface`
- **Signature**: `interface TlasInstance { blas; transform; customIndex; mask }`
- **Summary**: One TLAS instance.

| Member | Required | Type |
|---|---|---|
| `blas` | yes | `Blas` |
| `transform` | yes | `ArrayLike<number>` |
| `customIndex` | yes | `number` |
| `mask` | yes | `number` |

### validateBlasBuild

- **Kind**: `function`
- **Signature**: `(desc: BlasDescriptor, entry: BlasBuildEntry, usageOf: (buffer: Buffer) => number) => Result<void, RhiErrorType>`
- **Summary**: Validate BLAS build data against the descriptor the handle was created with.

### validateBlasDescriptor

- **Kind**: `function`
- **Signature**: `(caps: RhiRayQueryCaps, desc: BlasDescriptor) => Result<void, RhiErrorType>`
- **Summary**: Structural BLAS creation contract shared by every backend.

### validateR32FloatReceipt

- **Kind**: `function`
- **Signature**: `(receipt: RhiTextureFormatCapabilityReceipt) => Result<RhiTextureFormatCapabilityReceipt, RhiError>`

### validateRayQueryBindGroupLayout

- **Kind**: `function`
- **Signature**: `(caps: RhiRayQueryCaps, desc: BindGroupLayoutDescriptor) => Result<void, RhiErrorType>`
- **Summary**: Gate a bind group layout: an `accelerationStructure` entry requires `caps.rayQuery.supported`.

### validateRayQueryBufferUsage

- **Kind**: `function`
- **Signature**: `(caps: RhiRayQueryCaps, usage: number) => Result<void, RhiErrorType>`
- **Summary**: Gate a buffer descriptor's usage: `BLAS_INPUT_BUFFER_USAGE` requires `caps.rayQuery.supported`.

### validateRayQueryShader

- **Kind**: `function`
- **Signature**: `(caps: RhiRayQueryCaps, code: string) => Result<void, RhiErrorType>`
- **Summary**: Gate a shader module: Ray Query WGSL requires `caps.rayQuery.supported`.

### validateTlasBuild

- **Kind**: `function`
- **Signature**: `(desc: TlasDescriptor, entry: TlasBuildEntry) => Result<void, RhiErrorType>`
- **Summary**: Validate one TLAS build entry against the TLAS creation descriptor.

### validateTlasDescriptor

- **Kind**: `function`
- **Signature**: `(caps: RhiRayQueryCaps, desc: TlasDescriptor) => Result<void, RhiErrorType>`
- **Summary**: Structural TLAS creation contract shared by every backend.

### wgslEnablesRayQuery

- **Kind**: `function`
- **Signature**: `(code: string) => boolean`
- **Summary**: Whether WGSL source enables the `wgpu_ray_query` extension.
