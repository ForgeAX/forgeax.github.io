# @forgeax/engine/render-graph

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 110 个导出

RHI-pure typed GPU work graph: resource access declaration, immutable compilation, execution, and retirement.

```ts
import { ... } from '@forgeax/engine/render-graph';
```

## 导出符号

### allocateRenderPassGeneration

- **类型**: `function`
- **签名**: `() => number`
- **说明**: Unique physical pass-owner identity for capture and timing receipts on this renderer realm.

### appendCompiledRenderGraphPassNames

- **类型**: `function`
- **签名**: `<Frame extends RenderGraphFrame>(graph: Pick<CompiledRenderGraph<Frame>, "inspect">, output: string[] | undefined, frame?: Frame) => void`
- **说明**: Append the physical graph's declaration order to the owning frame receipt.

### BoundRenderGraphRecording

- **类型**: `interface`
- **签名**: `interface BoundRenderGraphRecording { graphGeneration; nativeResources; getColorTargetDescriptor; getColorTargetView }`
- **说明**: The physical recording already owns its target addresses and execution generation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `graphGeneration` | 是 | `number` |
| `nativeResources` | 是 | `BoundRenderGraphResources` |
| `getColorTargetDescriptor` | 是 | `(name: string) => ResolvedColorTargetDescriptor \| undefined` |
| `getColorTargetView` | 是 | `(name: string) => TextureView \| undefined` |

### boundRenderGraphResources

- **类型**: `function`
- **签名**: `<Frame extends RenderGraphFrame>(graph: CompiledRenderGraph<Frame>) => BoundRenderGraphResources`
- **说明**: The authority used by the physical recorder and its native preparation consumers.

### BoundRenderGraphResources

- **类型**: `interface`
- **签名**: `interface BoundRenderGraphResources { isRetired; preparedResourcesCurrent; prepareResources }`
- **说明**: Fixed physical operands and the original native preparation recipes.

| 成员 | 必填 | 类型 |
|---|---|---|
| `isRetired` | 是 | `() => boolean` |
| `preparedResourcesCurrent` | 是 | `() => boolean` |
| `prepareResources` | 是 | `(current: () => boolean) => Generator<GraphPreparationStep, Result<void, RenderGraphErr…` |

### BufferRole

- **类型**: `type`
- **签名**: `type BufferRole = 'auto-storage-or-uniform' | 'uniform'`

### COLOR_VALUE_DOMAINS

- **类型**: `const`
- **签名**: `readonly ["linear-hdr", "linear-ldr", "display-encoded"]`

### ColorDomainConnection

- **类型**: `interface`
- **签名**: `interface ColorDomainConnection { source; destination; conversion? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `destination` | 是 | `string` |
| `conversion` | 否 | `ColorDomainConversion \| undefined` |

### ColorDomainConversion

- **类型**: `type`
- **签名**: `type ColorDomainConversion = | { readonly kind: 'encode-srgb' } | { readonly kind: 'decode-srgb' } | { readonly kind: 'tone-map' }`

### ColorDomainValidation

- **类型**: `type`
- **签名**: `type ColorDomainValidation = | { readonly ok: true } | { readonly ok: false; readonly error: RenderGraphError }`

### ColorTargetDescriptor

- **类型**: `interface`
- **签名**: `interface ColorTargetDescriptor { format; size; lifetime?; sample?; usage?; viewFormats?; domain? }`
- **说明**: Color target descriptor for addColorTarget (D-8).

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `TextureFormat` |
| `size` | 是 | `ColorTargetSize` |
| `lifetime` | 否 | `ResourceLifetime \| undefined` |
| `sample` | 否 | `number \| undefined` |
| `usage` | 否 | `number \| undefined` |
| `viewFormats` | 否 | `readonly TextureFormat[] \| undefined` |
| `domain` | 否 | `ColorValueDomain \| undefined` |

### ColorTargetHandle

- **类型**: `type`
- **签名**: `type ColorTargetHandle = string`
- **说明**: Opaque handle returned by addColorTarget.

### ColorTargetSize

- **类型**: `type`
- **签名**: `type ColorTargetSize = | 'swapchain' | 'half-swapchain' | { readonly w: number; readonly h: number }`
- **说明**: Three-state size for addColorTarget (D-8): - 'swapchain' — matches the output canvas size - 'half-swapchain' — 1/2 the output canvas size (bloom downscale) - { w, h } — fixed pixel dimensions (shadow 

### ColorValueDomain

- **类型**: `type`
- **签名**: `type ColorValueDomain = (typeof COLOR_VALUE_DOMAINS)[number]`

### CompiledRenderGraph

- **类型**: `interface`
- **签名**: `interface CompiledRenderGraph { prepareResources; preparedResourcesCurrent; execute; commitExecution; discardExecution; getColorTargetTexture; inspect; isRetired, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepareResources` | 是 | `(current: () => boolean) => Generator<GraphPreparationStep, Result<void, RenderGraphErr…` |
| `preparedResourcesCurrent` | 是 | `() => boolean` |
| `execute` | 是 | `(frame: FrameCtx, runPass?: RenderGraphPassRunner, instrumentation?: RenderGraph…) => Result<void, RenderGraphError>` |
| `commitExecution` | 是 | `() => void` |
| `discardExecution` | 是 | `() => void` |
| `getColorTargetTexture` | 是 | `(name: string) => Texture \| undefined` |
| `inspect` | 是 | `() => CompiledRenderGraphInfo` |
| `isRetired` | 是 | `() => boolean` |
| `createdTextureView` | 是 | `(resource: GraphTextureView) => TextureView \| undefined` |
| `retire` | 是 | `() => Promise<Result<void, RenderGraphError>>` |

### compiledRenderGraphAllocation

- **类型**: `function`
- **签名**: `(graph: Pick<CompiledRenderGraph<RenderGraphFrame>, "inspect">, visit?: AllocationVisitor) => RenderGraphResourceAllocationInspection | undefined`
- **说明**: Read physical allocations from their owner.

### compiledRenderGraphGeneration

- **类型**: `function`
- **签名**: `(graph: Pick<CompiledRenderGraph<RenderGraphFrame>, "inspect">) => number`
- **说明**: Read the immutable compiled generation without materializing allocation inspection.

### compiledRenderGraphHasPass

- **类型**: `function`
- **签名**: `(graph: { inspect(): { readonly passes: readonly { readonly name: string; }[]; }; }, name: string) => boolean`
- **说明**: Answer a pass-presence query without constructing the passes' dependency or lifetime inspection.

### CompiledRenderGraphInfo

- **类型**: `interface`
- **签名**: `interface CompiledRenderGraphInfo { passes; resources; generation; resourceAllocation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passes` | 是 | `readonly { readonly name: string; readonly kind: GraphPassKind; readonly executionIndex: number; re…` |
| `resources` | 是 | `readonly { readonly label: string; readonly kind: GraphResourceKind; readonly origin: GraphResource…` |
| `generation` | 是 | `number` |
| `resourceAllocation` | 否 | `RenderGraphResourceAllocationInspection \| undefined` |

### compiledRenderGraphPassCountByPrefix

- **类型**: `function`
- **签名**: `(graph: { inspect(): { readonly passes: readonly { readonly name: string; }[]; }; }, prefix: string) => number`
- **说明**: Count declarations without constructing allocation or pass inspection records.

### compiledRenderGraphPassDeclarations

- **类型**: `function`
- **签名**: `(graph: Pick<CompiledRenderGraph<RenderGraphFrame>, "inspect">) => CompiledRenderGraphInfo["passes"]`
- **说明**: Read frozen compile-time pass facts without materializing resource allocation inspection.

### compiledRenderGraphResourceDeclarations

- **类型**: `function`
- **签名**: `(graph: Pick<CompiledRenderGraph<RenderGraphFrame>, "inspect">, labels: string | readonly string[]) => CompiledRenderGraphInfo["resources"]`
- **说明**: Read declarations for explicit resource labels or one feature's label prefix at binding.

### CompiledResourceByteSizeUnknownReason

- **类型**: `type`
- **签名**: `type CompiledResourceByteSizeUnknownReason = | 'imported-owner' | 'format-or-layout-unknown' | 'not-allocated'`

### CompiledResourceDescriptor

- **类型**: `type`
- **签名**: `type CompiledResourceDescriptor = | { readonly kind: 'texture'; readonly format: TextureFormat; readonly domain?: ColorValueDomain | undefined; readonly size: GraphExtent; readonly width: number; rea…`
- **说明**: Detached physical allocation facts for one compiled graph resource.

### CompileOptions

- **类型**: `interface`
- **签名**: `interface CompileOptions { caps; device? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `caps` | 是 | `RhiCaps` |
| `device` | 否 | `RhiDevice \| undefined` |

### ComputeGraphPass

- **类型**: `type`
- **签名**: `type ComputeGraphPass = GraphPassPreparation & { readonly accesses: readonly GraphAccess[]; readonly executeIf?: ((frame: FrameCtx) => boolean) | undefined; readonly begin?: ((frame: FrameCtx) => Com…`

### ComputePassDescriptor

- **类型**: `interface`
- **签名**: `interface ComputePassDescriptor { reads; writes; storageBuffer?; begin?; onBeginError?; after?; encode }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reads` | 是 | `readonly string[]` |
| `writes` | 是 | `readonly string[]` |
| `storageBuffer` | 否 | `boolean \| undefined` |
| `begin` | 否 | `((frame: Ctx) => RhiComputePassDescriptor) \| undefined` |
| `onBeginError` | 否 | `((frame: Ctx, cause: unknown) => void) \| undefined` |
| `after` | 否 | `((frame: Ctx) => void) \| undefined` |
| `encode` | 是 | `(context: { readonly pass: RhiComputePassEncoder; readonly frame: Ctx; readonly …) => void` |

### CopyGraphPass

- **类型**: `type`
- **签名**: `type CopyGraphPass = GraphPassPreparation & { readonly accesses: readonly GraphAccess[]; readonly executeIf?: ((frame: FrameCtx) => boolean) | undefined; } & GraphPassEncoding< { readonly encoder: Rh…`

### createCurrentFrameObservationLease

- **类型**: `function`
- **签名**: `(descriptor: CurrentFrameObservationDescriptor, currentFrameId: number) => Result<CurrentFrameObservationLease, RenderGraphError>`
- **说明**: Validate and lease a producer's current-frame texture without naming any semantic, pipeline, backend policy, or graph resource key.

### CurrentFrameObservationDescriptor

- **类型**: `interface`
- **签名**: `interface CurrentFrameObservationDescriptor { texture; format; size; usage; frameId }`
- **说明**: Generic producer-owned metadata for one current-frame texture.

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `Texture` |
| `format` | 是 | `TextureFormat` |
| `size` | 是 | `ObservationSize` |
| `usage` | 是 | `number` |
| `frameId` | 是 | `number` |

### CurrentFrameObservationLease

- **类型**: `interface`
- **签名**: `interface CurrentFrameObservationLease { descriptor; lifetime; state; beginReadback; retire }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `descriptor` | 是 | `CurrentFrameObservationDescriptor` |
| `lifetime` | 是 | `CurrentFrameObservationLifetime` |
| `state` | 是 | `'active' \| 'retired'` |
| `beginReadback` | 是 | `() => Result<CurrentFrameObservationSource, RenderGraphError>` |
| `retire` | 是 | `() => void` |

### CurrentFrameObservationLifetime

- **类型**: `interface`
- **签名**: `interface CurrentFrameObservationLifetime { frameId; state }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `state` | 是 | `'active' \| 'retired'` |

### CurrentFrameObservationSource

- **类型**: `interface`
- **签名**: `interface CurrentFrameObservationSource { texture; descriptor; lifetime }`
- **说明**: The only resource information a downstream copy consumer receives.

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `Texture` |
| `descriptor` | 是 | `CurrentFrameObservationDescriptor` |
| `lifetime` | 是 | `CurrentFrameObservationLifetime` |

### encodeNativeRenderPass

- **类型**: `function`
- **签名**: `<F extends RenderGraphFrame>(frame: F, work: RenderGraphNativePass, executionIndex: number, instrumentation?: RenderGraphPassInstrumentation<F>, runPass?: RenderGraphPassRunner, pendingPasses?: Set<s…`
- **说明**: Issue one current physical command on the caller's encoder.

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### GraphAccelerationStructure

- **类型**: `interface`
- **签名**: `interface GraphAccelerationStructure { [graphAccelerationStructureBrand] }`
- **说明**: A host-owned top-level acceleration structure; import-only, never graph-allocated.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[graphAccelerationStructureBrand]` | 是 | `true` |

### GraphAccelerationStructureAccess

- **类型**: `type`
- **签名**: `type GraphAccelerationStructureAccess = | 'acceleration-structure-build' | 'acceleration-structure-read'`
- **说明**: `build` encodes BLAS/TLAS builds on the frame encoder (copy passes only); `read` binds the TLAS to a Ray Query shader.

### GraphAccess

- **类型**: `type`
- **签名**: `type GraphAccess = | { readonly resource: GraphBuffer; readonly usage: GraphBufferAccess } | { readonly resource: GraphTextureView; readonly usage: GraphTextureAccess } | { readonly resource: GraphAc…`

### GraphAccessInfo

- **类型**: `interface`
- **签名**: `interface GraphAccessInfo { resource; usage }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resource` | 是 | `string` |
| `usage` | 是 | `GraphAccessUsage` |

### GraphAccessUsage

- **类型**: `type`
- **签名**: `type GraphAccessUsage = GraphAccess['usage']`

### GraphBuffer

- **类型**: `interface`
- **签名**: `interface GraphBuffer { [graphBufferBrand] }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[graphBufferBrand]` | 是 | `true` |

### GraphBufferAccess

- **类型**: `type`
- **签名**: `type GraphBufferAccess = | 'uniform-read' | 'storage-read' | 'storage-write' | 'storage-read-write' | 'indirect-read' | 'vertex-read' | 'index-read' | 'copy-src' | 'copy-dst'`

### GraphBufferDescriptor

- **类型**: `interface`
- **签名**: `interface GraphBufferDescriptor { size; mappedAtCreation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `number` |
| `mappedAtCreation` | 否 | `boolean \| undefined` |

### GraphExtent

- **类型**: `type`
- **签名**: `type GraphExtent = | 'surface' | 'half-surface' | 'quarter-surface' | { readonly width: number; readonly height: number; readonly depthOrArrayLayers?: number | undefined; }`

### GraphPass

- **类型**: `type`
- **签名**: `type GraphPass = | { readonly kind: 'raster'; readonly descriptor: RasterGraphPass<FrameCtx> } | { readonly kind: 'compute'; readonly descriptor: ComputeGraphPass<FrameCtx> } | { readonly kind: 'copy…`

### GraphPassKind

- **类型**: `type`
- **签名**: `type GraphPassKind = GraphPass<RenderGraphFrame>['kind']`

### GraphPassPreparation

- **类型**: `interface`
- **签名**: `interface GraphPassPreparation { preparedResourcesCurrent?; prepareResources? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `preparedResourcesCurrent` | 否 | `() => boolean` |
| `prepareResources` | 否 | `( resources: GraphPreparationResources, current: () => boolean, ) => Generator<GraphPreparationStep>` |

### GraphPreparationResources

- **类型**: `interface`
- **签名**: `interface GraphPreparationResources { createdTextureView }`
- **说明**: Fixed graph-created views only; imports retain their producer's preparation contract.

| 成员 | 必填 | 类型 |
|---|---|---|
| `createdTextureView` | 是 | `(resource: GraphTextureView) => TextureView \| undefined` |

### GraphPreparationStep

- **类型**: `type`
- **签名**: `type GraphPreparationStep = void | Promise<void>`

### GraphResourceKind

- **类型**: `type`
- **签名**: `type GraphResourceKind = 'texture' | 'buffer' | 'acceleration-structure'`

### GraphResourceOrigin

- **类型**: `type`
- **签名**: `type GraphResourceOrigin = 'created' | 'imported'`

### GraphResourceResolver

- **类型**: `interface`
- **签名**: `interface GraphResourceResolver { buffer; bufferSource?; texture; textureView; textureViewSource?; textureViewExtent; accelerationStructure }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `buffer` | 是 | `(resource: GraphBuffer) => Result<Buffer, RenderGraphError>` |
| `bufferSource` | 否 | `(resource: GraphBuffer) => Result< { readonly buffer: Buffer; readonly descriptor: Imp…` |
| `texture` | 是 | `(resource: GraphTexture) => Result<Texture, RenderGraphError>` |
| `textureView` | 是 | `(resource: GraphTextureView) => Result<TextureView, RenderGraphError>` |
| `textureViewSource` | 否 | `(resource: GraphTextureView) => Result< { readonly texture: Texture; readonly view: Texture…` |
| `textureViewExtent` | 是 | `(resource: GraphTextureView) => Result<{ readonly width: number; readonly height: number },…` |
| `accelerationStructure` | 是 | `(resource: GraphAccelerationStructure) => Result<Tlas, RenderGraphError>` |

### GraphTexture

- **类型**: `interface`
- **签名**: `interface GraphTexture { [graphTextureBrand] }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[graphTextureBrand]` | 是 | `true` |

### GraphTextureAccess

- **类型**: `type`
- **签名**: `type GraphTextureAccess = | 'sampled-read' | 'storage-read' | 'storage-write' | 'storage-read-write' | 'sampled-storage-read-write' | 'sampled-storage-write' | 'color-attachment' | 'depth-stencil-rea…`

### GraphTextureDescriptor

- **类型**: `interface`
- **签名**: `interface GraphTextureDescriptor { format; size; lifetime?; usage?; mipLevelCount?; sampleCount?; dimension?; viewFormats?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `TextureFormat` |
| `size` | 是 | `GraphExtent` |
| `lifetime` | 否 | `'transient' \| 'persistent' \| 'pass-local' \| undefined` |
| `usage` | 否 | `number \| undefined` |
| `mipLevelCount` | 否 | `number \| undefined` |
| `sampleCount` | 否 | `number \| undefined` |
| `dimension` | 否 | `GPUTextureDimension \| undefined` |
| `viewFormats` | 否 | `readonly TextureFormat[] \| undefined` |
| `domain` | 否 | `ColorValueDomain \| undefined` |

### GraphTextureView

- **类型**: `interface`
- **签名**: `interface GraphTextureView { [graphTextureViewBrand] }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[graphTextureViewBrand]` | 是 | `true` |

### GraphTextureViewDescriptor

- **类型**: `interface`
- **签名**: `interface GraphTextureViewDescriptor { label?; format?; dimension?; aspect?; baseMipLevel?; mipLevelCount?; baseArrayLayer?; arrayLayerCount? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string \| undefined` |
| `format` | 否 | `TextureFormat \| undefined` |
| `dimension` | 否 | `GPUTextureViewDimension \| undefined` |
| `aspect` | 否 | `GPUTextureAspect \| undefined` |
| `baseMipLevel` | 否 | `number \| undefined` |
| `mipLevelCount` | 否 | `number \| undefined` |
| `baseArrayLayer` | 否 | `number \| undefined` |
| `arrayLayerCount` | 否 | `number \| undefined` |

### ImportedAccelerationStructureDescriptor

- **类型**: `interface`
- **签名**: `interface ImportedAccelerationStructureDescriptor { maxInstances }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxInstances` | 是 | `number` |

### ImportedBufferDescriptor

- **类型**: `interface`
- **签名**: `interface ImportedBufferDescriptor { usage }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `usage` | 是 | `number` |

### ImportedTextureDescriptor

- **类型**: `interface`
- **签名**: `interface ImportedTextureDescriptor { usage }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `usage` | 是 | `number` |

### ImportedTextureViewResolver

- **类型**: `type`
- **签名**: `type ImportedTextureViewResolver = (frame: FrameCtx) => TextureView`

### InternalizedGraph

- **类型**: `interface`
- **签名**: `interface InternalizedGraph { passes; resolvedBuffers; colorTargets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passes` | 是 | `readonly PassInfo[]` |
| `resolvedBuffers` | 是 | `readonly ResolvedBuffer[]` |
| `colorTargets` | 是 | `ReadonlyMap< string, { readonly texture: Texture; readonly view: TextureView } >` |

### InvalidFormatDetail

- **类型**: `interface`
- **签名**: `interface InvalidFormatDetail { resourceKey; format; expected }`
- **说明**: Detail variant for invalid-format errors.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resourceKey` | 是 | `string` |
| `format` | 是 | `string` |
| `expected` | 是 | `readonly string[]` |

### isColorValueDomain

- **类型**: `function`
- **签名**: `(value: unknown) => value is ColorValueDomain`

### NativeTextureImport

- **类型**: `interface`
- **签名**: `interface NativeTextureImport { prepare; current; resolvedExtent? }`
- **说明**: Explicit original owner for imports that can prepare without an execution frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepare` | 是 | `(current: () => boolean) => Generator<GraphPreparationStep, Texture>` |
| `current` | 是 | `() => Texture \| undefined` |
| `resolvedExtent` | 否 | `(texture: Texture) => { readonly width: number; readonly height: number; readonly…` |

### ObservationSize

- **类型**: `interface`
- **签名**: `interface ObservationSize { width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### observeCompiledRenderGraphAllocations

- **类型**: `function`
- **签名**: `(graph: Pick<CompiledRenderGraph<RenderGraphFrame>, "inspect">, observer: GraphAllocationObserver) => boolean`

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### PassDescriptor

- **类型**: `interface`
- **签名**: `interface PassDescriptor { reads; writes; execute?; compute?; storageBuffer?; colorConnections? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reads` | 是 | `readonly string[]` |
| `writes` | 是 | `readonly string[]` |
| `execute` | 否 | `((ctx: Ctx) => void) \| ((ctx: Ctx, resolve: ResolveContext) => void)` |
| `compute` | 否 | `boolean` |
| `storageBuffer` | 否 | `boolean` |
| `colorConnections` | 否 | `readonly ColorDomainConnection[] \| undefined` |

### PassInfo

- **类型**: `interface`
- **签名**: `interface PassInfo { name; reads; writes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `reads` | 是 | `readonly string[]` |
| `writes` | 是 | `readonly string[]` |

### RasterColorAttachment

- **类型**: `interface`
- **签名**: `interface RasterColorAttachment { view; resolveTarget?; clearValue?; loadOp; storeOp; depthSlice? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `GraphTextureView` |
| `resolveTarget` | 否 | `GraphTextureView \| undefined` |
| `clearValue` | 否 | `GPUColor \| ((frame: FrameCtx) => GPUColor) \| undefined` |
| `loadOp` | 是 | `GPULoadOp \| ((frame: FrameCtx) => GPULoadOp)` |
| `storeOp` | 是 | `GPUStoreOp \| 'auto'` |
| `depthSlice` | 否 | `number \| undefined` |

### RasterDepthStencilAttachment

- **类型**: `interface`
- **签名**: `interface RasterDepthStencilAttachment { view; depthClearValue?; depthLoadOp?; depthStoreOp?; depthReadOnly?; stencilClearValue?; stencilLoadOp?; stencilStoreOp?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `GraphTextureView` |
| `depthClearValue` | 否 | `number \| undefined` |
| `depthLoadOp` | 否 | `GPULoadOp \| ((frame: FrameCtx) => GPULoadOp) \| undefined` |
| `depthStoreOp` | 否 | `GPUStoreOp \| undefined` |
| `depthReadOnly` | 否 | `boolean \| undefined` |
| `stencilClearValue` | 否 | `number \| undefined` |
| `stencilLoadOp` | 否 | `GPULoadOp \| ((frame: FrameCtx) => GPULoadOp) \| undefined` |
| `stencilStoreOp` | 否 | `GPUStoreOp \| undefined` |
| `stencilReadOnly` | 否 | `boolean \| undefined` |

### RasterGraphPass

- **类型**: `type`
- **签名**: `type RasterGraphPass = GraphPassPreparation & { readonly accesses: readonly GraphAccess[]; readonly colorAttachments: readonly RasterColorAttachment<FrameCtx>[]; readonly depthStencilAttachment?: Ras…`

### RenderGraph

- **类型**: `class`
- **签名**: `class RenderGraph { setSwapChainSize(), getColorTargetView(), getColorTargetTexture(), getColorTargetDescriptor(), addColorTargetAlias(), addResource(), addColorTarget(), declarePass() }`

### RenderGraphBuilder

- **类型**: `class`
- **签名**: `class RenderGraphBuilder { publishConsumerRead(), consumerReads(), appendConsumerReads(), declare(), resourceAt(), viewAt(), procedure(), orderedView() }`

### renderGraphCompileCount

- **类型**: `function`
- **签名**: `() => number`
- **说明**: Realm-lifetime count of compiled or directly bound recordings (monotonic).

### RenderGraphCompileOptions

- **类型**: `interface`
- **签名**: `interface RenderGraphCompileOptions { device; surfaceSize; retainPassLocalTargets?; reuseResourcesFrom? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `device` | 是 | `RhiDevice` |
| `surfaceSize` | 是 | `{ readonly width: number; readonly height: number }` |
| `retainPassLocalTargets` | 否 | `boolean` |
| `reuseResourcesFrom` | 否 | `CompiledRenderGraph<RenderGraphFrame> \| undefined` |

### RenderGraphError

- **类型**: `class`
- **签名**: `class RenderGraphError { failure() }`
- **说明**: Structured RenderGraph error.

### RenderGraphErrorCode

- **类型**: `type`
- **签名**: `type RenderGraphErrorCode = keyof RenderGraphErrorDetailByCode`
- **说明**: Closed RenderGraphErrorCode union derived from the private detail map.

### RenderGraphErrorDetail

- **类型**: `type`
- **签名**: `type RenderGraphErrorDetail = RenderGraphErrorDetailByCode[RenderGraphErrorCode]`
- **说明**: Detail union projected from the private code-to-detail map.

### RenderGraphFrame

- **类型**: `interface`
- **签名**: `interface RenderGraphFrame { encoder; nativePassNames? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `encoder` | 是 | `RhiCommandEncoder` |
| `nativePassNames` | 否 | `string[] \| undefined` |

### RenderGraphGenerationAllocationEntry

- **类型**: `interface`
- **签名**: `interface RenderGraphGenerationAllocationEntry { generation; roles; retirement; allocation }`
- **说明**: One graph generation included in the renderer-wide replacement ledger.

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `roles` | 是 | `readonly ('active' \| 'candidate' \| 'retiring')[]` |
| `retirement` | 是 | `'active' \| 'pending' \| 'failed'` |
| `allocation` | 是 | `RenderGraphResourceAllocationInspection` |

### RenderGraphGenerationAllocationInspection

- **类型**: `interface`
- **签名**: `interface RenderGraphGenerationAllocationInspection { unit; physicalResidency; availability; unavailableGenerationCount; entries; liveBytes; pendingRetirementBytes; peakBytes, … (+2) }`
- **说明**: Renderer-wide logical allocation facts across graph generations.

| 成员 | 必填 | 类型 |
|---|---|---|
| `unit` | 是 | `'engine-allocation-bytes'` |
| `physicalResidency` | 是 | `'unknown'` |
| `availability` | 是 | `'complete' \| 'partial' \| 'unavailable'` |
| `unavailableGenerationCount` | 是 | `number` |
| `entries` | 是 | `readonly RenderGraphGenerationAllocationEntry[]` |
| `liveBytes` | 是 | `number` |
| `pendingRetirementBytes` | 是 | `number` |
| `peakBytes` | 是 | `number` |
| `failedRetirementCount` | 是 | `number` |
| `failedRetirementBytes` | 是 | `number` |

### RenderGraphNativeCommands

- **类型**: `type`
- **签名**: `type RenderGraphNativeCommands = ( frame: FrameCtx, resources: GraphResourceResolver, issue: RenderGraphNativeIssue, recording: number, ) => void`

### RenderGraphNativeIssue

- **类型**: `type`
- **签名**: `type RenderGraphNativeIssue = (recording: number, pass: RenderGraphNativePass) => void`
- **说明**: A native command is issued on the synchronous recording that supplied its number.

### RenderGraphNativePass

- **类型**: `type`
- **签名**: `type RenderGraphNativePass = { readonly profileName?: string; } & ( | { readonly kind: 'raster'; readonly name: string; readonly descriptor: RenderPassDescriptor; readonly encode: (pass: RhiRenderPas…`
- **说明**: Ordered import-only child work on the parent's device and encoder.

### RenderGraphPassExecution

- **类型**: `interface`
- **签名**: `interface RenderGraphPassExecution { name; profileName?; kind; executionIndex; logicalPassNames?; resolvedDepthStencilAttachmentView? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `profileName` | 否 | `string` |
| `kind` | 是 | `GraphPassKind` |
| `executionIndex` | 是 | `number` |
| `logicalPassNames` | 否 | `readonly string[] \| undefined` |
| `resolvedDepthStencilAttachmentView` | 否 | `TextureView \| undefined` |

### RenderGraphPassInstrumentation

- **类型**: `interface`
- **签名**: `interface RenderGraphPassInstrumentation { begin }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `begin` | 是 | `(pass: RenderGraphPassExecution, frame: FrameCtx) => RenderGraphPassInstrumentationScope \| undefined` |

### RenderGraphPassInstrumentationScope

- **类型**: `interface`
- **签名**: `interface RenderGraphPassInstrumentationScope { endPass?; renderPassDescriptor?; computePassDescriptor?; beforeCopy?; afterCopy? }`
- **说明**: The graph-neutral boundary for observing and decorating an actual pass.

| 成员 | 必填 | 类型 |
|---|---|---|
| `endPass` | 否 | `(() => void) \| undefined` |
| `renderPassDescriptor` | 否 | `(descriptor: RenderPassDescriptor) => RenderPassDescriptor` |
| `computePassDescriptor` | 否 | `(descriptor: ComputePassDescriptor) => ComputePassDescriptor` |
| `beforeCopy` | 否 | `(encoder: RhiCommandEncoder) => void` |
| `afterCopy` | 否 | `(encoder: RhiCommandEncoder) => void` |

### RenderGraphPassRunner

- **类型**: `type`
- **签名**: `type RenderGraphPassRunner = (( pass: RenderGraphPassExecution, encode: () => void, ) => void) & { readonly requiresPassBoundary?: ((passName: string) => boolean) | undefined; }`

### RenderGraphResourceAllocationInspection

- **类型**: `interface`
- **签名**: `interface RenderGraphResourceAllocationInspection { unit; physicalResidency; liveBytes; pendingRetirementBytes; peakBytes; successfulAllocationCount; successfulAllocationBytes; pendingRetirementCount, … (+5) }`
- **说明**: RenderGraph-owned logical allocation facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `unit` | 是 | `'engine-allocation-bytes'` |
| `physicalResidency` | 是 | `'unknown'` |
| `liveBytes` | 是 | `number` |
| `pendingRetirementBytes` | 是 | `number` |
| `peakBytes` | 是 | `number` |
| `successfulAllocationCount` | 是 | `number` |
| `successfulAllocationBytes` | 是 | `number` |
| `pendingRetirementCount` | 是 | `number` |
| `retiredBytes` | 是 | `number` |
| `failedAllocationRollbacks` | 是 | `number` |
| `failedAllocationRollbackBytes` | 是 | `number` |
| `unknownByteSizeCount` | 是 | `number` |
| `importedResourceCount` | 是 | `number` |

### renderOrderedViewBindCount

- **类型**: `function`
- **签名**: `() => number`

### RenderSurfaceFailureDetail

- **类型**: `interface`
- **签名**: `interface RenderSurfaceFailureDetail { lane; stage; target; format; domain; endpoint; capability }`
- **说明**: Shared detail for graph and render-surface recovery.

| 成员 | 必填 | 类型 |
|---|---|---|
| `lane` | 是 | `string` |
| `stage` | 是 | `string` |
| `target` | 是 | `string` |
| `format` | 是 | `string` |
| `domain` | 是 | `string` |
| `endpoint` | 是 | `string` |
| `capability` | 是 | `string` |

### ResolveContext

- **类型**: `interface`
- **签名**: `interface ResolveContext { resolve }`
- **说明**: Per-pass resolve context: maps color target names to compiled TextureViews.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolve` | 是 | `(name: string) => unknown` |

### ResolvedBuffer

- **类型**: `interface`
- **签名**: `interface ResolvedBuffer { key; resolvedBufferType }`
- **说明**: Resolved buffer binding for a registered `kind:'buffer'` resource.

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `resolvedBufferType` | 是 | `ResolvedBufferType` |

### ResolvedBufferType

- **类型**: `type`
- **签名**: `type ResolvedBufferType = 'read-only-storage' | 'uniform'`
- **说明**: RHI buffer binding type a buffer resource resolves to after compile.

### ResolvedColorTargetDescriptor

- **类型**: `interface`
- **签名**: `interface ResolvedColorTargetDescriptor { texture; format; size; usage; sample }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `Texture` |
| `format` | 是 | `TextureFormat` |
| `size` | 是 | `{ readonly width: number; readonly height: number; readonly depthOrArrayLayers?: number; }` |
| `usage` | 是 | `number` |
| `sample` | 是 | `number` |

### ResourceAllocFailedDetail

- **类型**: `interface`
- **签名**: `interface ResourceAllocFailedDetail { resourceKey; passName?; rhiCode? }`
- **说明**: Detail variant for resource-alloc-failed errors.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resourceKey` | 是 | `string` |
| `passName` | 否 | `string \| undefined` |
| `rhiCode` | 否 | `string \| undefined` |

### ResourceDescriptor

- **类型**: `interface`
- **签名**: `interface ResourceDescriptor { kind; lifetime; bufferRole? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `ResourceKind` |
| `lifetime` | 是 | `ResourceLifetime` |
| `bufferRole` | 否 | `BufferRole` |

### ResourceInfo

- **类型**: `interface`
- **签名**: `interface ResourceInfo { key; kind; lifetime }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `kind` | 是 | `ResourceKind` |
| `lifetime` | 是 | `ResourceLifetime` |

### ResourceKind

- **类型**: `type`
- **签名**: `type ResourceKind = 'texture' | 'buffer'`

### ResourceLifetime

- **类型**: `type`
- **签名**: `type ResourceLifetime = 'transient' | 'persistent'`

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

### sameGraphTexture

- **类型**: `function`
- **签名**: `(view: GraphTextureView, resource: GraphAccess["resource"]) => boolean`
- **说明**: Resource identity across typed views, including reinterpreted formats and subresources.

### SubgraphPass

- **类型**: `type`
- **签名**: `type SubgraphPass = GraphPassPreparation & { readonly accesses: readonly GraphAccess[]; readonly executeIf?: ((frame: FrameCtx) => boolean) | undefined; readonly profilePasses?: (() => readonly Nativ…`
- **说明**: An ordered, synchronous command domain.

### SurfaceFailureCode

- **类型**: `type`
- **签名**: `type SurfaceFailureCode = `surface-${SurfaceFailureKind}-failed``
- **说明**: Closed error codes derived from the surface failure kinds.

### SurfaceFailureKind

- **类型**: `type`
- **签名**: `type SurfaceFailureKind = | 'allocation' | 'attachment' | 'sampled-read' | 'view-domain' | 'raw-endpoint'`
- **说明**: Failure stages for the shared float/output surface contract.

### validateColorDomainConnection

- **类型**: `function`
- **签名**: `(source: unknown, destination: unknown, conversion?: ColorDomainConversion) => ColorDomainValidation`
