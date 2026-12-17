# @forgeax/engine/render-graph

> ForgeAX Engine 0.7.0 · Tier: `game` · 110 exports

RHI-pure typed GPU work graph: resource access declaration, immutable compilation, execution, and retirement.

```ts
import { ... } from '@forgeax/engine/render-graph';
```

## Exports

### allocateRenderPassGeneration

- **Kind**: `function`
- **Signature**: `() => number`
- **Summary**: Unique physical pass-owner identity for capture and timing receipts on this renderer realm.

### appendCompiledRenderGraphPassNames

- **Kind**: `function`
- **Signature**: `<Frame extends RenderGraphFrame>(graph: Pick<CompiledRenderGraph<Frame>, "inspect">, output: string[] | undefined, frame?: Frame) => void`
- **Summary**: Append the physical graph's declaration order to the owning frame receipt.

### BoundRenderGraphRecording

- **Kind**: `interface`
- **Signature**: `interface BoundRenderGraphRecording { graphGeneration; nativeResources; getColorTargetDescriptor; getColorTargetView }`
- **Summary**: The physical recording already owns its target addresses and execution generation.

| Member | Required | Type |
|---|---|---|
| `graphGeneration` | yes | `number` |
| `nativeResources` | yes | `BoundRenderGraphResources` |
| `getColorTargetDescriptor` | yes | `(name: string) => ResolvedColorTargetDescriptor \| undefined` |
| `getColorTargetView` | yes | `(name: string) => TextureView \| undefined` |

### boundRenderGraphResources

- **Kind**: `function`
- **Signature**: `<Frame extends RenderGraphFrame>(graph: CompiledRenderGraph<Frame>) => BoundRenderGraphResources`
- **Summary**: The authority used by the physical recorder and its native preparation consumers.

### BoundRenderGraphResources

- **Kind**: `interface`
- **Signature**: `interface BoundRenderGraphResources { isRetired; preparedResourcesCurrent; prepareResources }`
- **Summary**: Fixed physical operands and the original native preparation recipes.

| Member | Required | Type |
|---|---|---|
| `isRetired` | yes | `() => boolean` |
| `preparedResourcesCurrent` | yes | `() => boolean` |
| `prepareResources` | yes | `(current: () => boolean) => Generator<GraphPreparationStep, Result<void, RenderGraphErr…` |

### BufferRole

- **Kind**: `type`
- **Signature**: `type BufferRole = 'auto-storage-or-uniform' | 'uniform'`

### COLOR_VALUE_DOMAINS

- **Kind**: `const`
- **Signature**: `readonly ["linear-hdr", "linear-ldr", "display-encoded"]`

### ColorDomainConnection

- **Kind**: `interface`
- **Signature**: `interface ColorDomainConnection { source; destination; conversion? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `destination` | yes | `string` |
| `conversion` | no | `ColorDomainConversion \| undefined` |

### ColorDomainConversion

- **Kind**: `type`
- **Signature**: `type ColorDomainConversion = | { readonly kind: 'encode-srgb' } | { readonly kind: 'decode-srgb' } | { readonly kind: 'tone-map' }`

### ColorDomainValidation

- **Kind**: `type`
- **Signature**: `type ColorDomainValidation = | { readonly ok: true } | { readonly ok: false; readonly error: RenderGraphError }`

### ColorTargetDescriptor

- **Kind**: `interface`
- **Signature**: `interface ColorTargetDescriptor { format; size; lifetime?; sample?; usage?; viewFormats?; domain? }`
- **Summary**: Color target descriptor for addColorTarget (D-8).

| Member | Required | Type |
|---|---|---|
| `format` | yes | `TextureFormat` |
| `size` | yes | `ColorTargetSize` |
| `lifetime` | no | `ResourceLifetime \| undefined` |
| `sample` | no | `number \| undefined` |
| `usage` | no | `number \| undefined` |
| `viewFormats` | no | `readonly TextureFormat[] \| undefined` |
| `domain` | no | `ColorValueDomain \| undefined` |

### ColorTargetHandle

- **Kind**: `type`
- **Signature**: `type ColorTargetHandle = string`
- **Summary**: Opaque handle returned by addColorTarget.

### ColorTargetSize

- **Kind**: `type`
- **Signature**: `type ColorTargetSize = | 'swapchain' | 'half-swapchain' | { readonly w: number; readonly h: number }`
- **Summary**: Three-state size for addColorTarget (D-8): - 'swapchain' — matches the output canvas size - 'half-swapchain' — 1/2 the output canvas size (bloom downscale) - { w, h } — fixed pixel dimensions (shadow 

### ColorValueDomain

- **Kind**: `type`
- **Signature**: `type ColorValueDomain = (typeof COLOR_VALUE_DOMAINS)[number]`

### CompiledRenderGraph

- **Kind**: `interface`
- **Signature**: `interface CompiledRenderGraph { prepareResources; preparedResourcesCurrent; execute; commitExecution; discardExecution; getColorTargetTexture; inspect; isRetired, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `prepareResources` | yes | `(current: () => boolean) => Generator<GraphPreparationStep, Result<void, RenderGraphErr…` |
| `preparedResourcesCurrent` | yes | `() => boolean` |
| `execute` | yes | `(frame: FrameCtx, runPass?: RenderGraphPassRunner, instrumentation?: RenderGraph…) => Result<void, RenderGraphError>` |
| `commitExecution` | yes | `() => void` |
| `discardExecution` | yes | `() => void` |
| `getColorTargetTexture` | yes | `(name: string) => Texture \| undefined` |
| `inspect` | yes | `() => CompiledRenderGraphInfo` |
| `isRetired` | yes | `() => boolean` |
| `createdTextureView` | yes | `(resource: GraphTextureView) => TextureView \| undefined` |
| `retire` | yes | `() => Promise<Result<void, RenderGraphError>>` |

### compiledRenderGraphAllocation

- **Kind**: `function`
- **Signature**: `(graph: Pick<CompiledRenderGraph<RenderGraphFrame>, "inspect">, visit?: AllocationVisitor) => RenderGraphResourceAllocationInspection | undefined`
- **Summary**: Read physical allocations from their owner.

### compiledRenderGraphGeneration

- **Kind**: `function`
- **Signature**: `(graph: Pick<CompiledRenderGraph<RenderGraphFrame>, "inspect">) => number`
- **Summary**: Read the immutable compiled generation without materializing allocation inspection.

### compiledRenderGraphHasPass

- **Kind**: `function`
- **Signature**: `(graph: { inspect(): { readonly passes: readonly { readonly name: string; }[]; }; }, name: string) => boolean`
- **Summary**: Answer a pass-presence query without constructing the passes' dependency or lifetime inspection.

### CompiledRenderGraphInfo

- **Kind**: `interface`
- **Signature**: `interface CompiledRenderGraphInfo { passes; resources; generation; resourceAllocation? }`

| Member | Required | Type |
|---|---|---|
| `passes` | yes | `readonly { readonly name: string; readonly kind: GraphPassKind; readonly executionIndex: number; re…` |
| `resources` | yes | `readonly { readonly label: string; readonly kind: GraphResourceKind; readonly origin: GraphResource…` |
| `generation` | yes | `number` |
| `resourceAllocation` | no | `RenderGraphResourceAllocationInspection \| undefined` |

### compiledRenderGraphPassCountByPrefix

- **Kind**: `function`
- **Signature**: `(graph: { inspect(): { readonly passes: readonly { readonly name: string; }[]; }; }, prefix: string) => number`
- **Summary**: Count declarations without constructing allocation or pass inspection records.

### compiledRenderGraphPassDeclarations

- **Kind**: `function`
- **Signature**: `(graph: Pick<CompiledRenderGraph<RenderGraphFrame>, "inspect">) => CompiledRenderGraphInfo["passes"]`
- **Summary**: Read frozen compile-time pass facts without materializing resource allocation inspection.

### compiledRenderGraphResourceDeclarations

- **Kind**: `function`
- **Signature**: `(graph: Pick<CompiledRenderGraph<RenderGraphFrame>, "inspect">, labels: string | readonly string[]) => CompiledRenderGraphInfo["resources"]`
- **Summary**: Read declarations for explicit resource labels or one feature's label prefix at binding.

### CompiledResourceByteSizeUnknownReason

- **Kind**: `type`
- **Signature**: `type CompiledResourceByteSizeUnknownReason = | 'imported-owner' | 'format-or-layout-unknown' | 'not-allocated'`

### CompiledResourceDescriptor

- **Kind**: `type`
- **Signature**: `type CompiledResourceDescriptor = | { readonly kind: 'texture'; readonly format: TextureFormat; readonly domain?: ColorValueDomain | undefined; readonly size: GraphExtent; readonly width: number; rea…`
- **Summary**: Detached physical allocation facts for one compiled graph resource.

### CompileOptions

- **Kind**: `interface`
- **Signature**: `interface CompileOptions { caps; device? }`

| Member | Required | Type |
|---|---|---|
| `caps` | yes | `RhiCaps` |
| `device` | no | `RhiDevice \| undefined` |

### ComputeGraphPass

- **Kind**: `type`
- **Signature**: `type ComputeGraphPass = GraphPassPreparation & { readonly accesses: readonly GraphAccess[]; readonly executeIf?: ((frame: FrameCtx) => boolean) | undefined; readonly begin?: ((frame: FrameCtx) => Com…`

### ComputePassDescriptor

- **Kind**: `interface`
- **Signature**: `interface ComputePassDescriptor { reads; writes; storageBuffer?; begin?; onBeginError?; after?; encode }`

| Member | Required | Type |
|---|---|---|
| `reads` | yes | `readonly string[]` |
| `writes` | yes | `readonly string[]` |
| `storageBuffer` | no | `boolean \| undefined` |
| `begin` | no | `((frame: Ctx) => RhiComputePassDescriptor) \| undefined` |
| `onBeginError` | no | `((frame: Ctx, cause: unknown) => void) \| undefined` |
| `after` | no | `((frame: Ctx) => void) \| undefined` |
| `encode` | yes | `(context: { readonly pass: RhiComputePassEncoder; readonly frame: Ctx; readonly …) => void` |

### CopyGraphPass

- **Kind**: `type`
- **Signature**: `type CopyGraphPass = GraphPassPreparation & { readonly accesses: readonly GraphAccess[]; readonly executeIf?: ((frame: FrameCtx) => boolean) | undefined; } & GraphPassEncoding< { readonly encoder: Rh…`

### createCurrentFrameObservationLease

- **Kind**: `function`
- **Signature**: `(descriptor: CurrentFrameObservationDescriptor, currentFrameId: number) => Result<CurrentFrameObservationLease, RenderGraphError>`
- **Summary**: Validate and lease a producer's current-frame texture without naming any semantic, pipeline, backend policy, or graph resource key.

### CurrentFrameObservationDescriptor

- **Kind**: `interface`
- **Signature**: `interface CurrentFrameObservationDescriptor { texture; format; size; usage; frameId }`
- **Summary**: Generic producer-owned metadata for one current-frame texture.

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `Texture` |
| `format` | yes | `TextureFormat` |
| `size` | yes | `ObservationSize` |
| `usage` | yes | `number` |
| `frameId` | yes | `number` |

### CurrentFrameObservationLease

- **Kind**: `interface`
- **Signature**: `interface CurrentFrameObservationLease { descriptor; lifetime; state; beginReadback; retire }`

| Member | Required | Type |
|---|---|---|
| `descriptor` | yes | `CurrentFrameObservationDescriptor` |
| `lifetime` | yes | `CurrentFrameObservationLifetime` |
| `state` | yes | `'active' \| 'retired'` |
| `beginReadback` | yes | `() => Result<CurrentFrameObservationSource, RenderGraphError>` |
| `retire` | yes | `() => void` |

### CurrentFrameObservationLifetime

- **Kind**: `interface`
- **Signature**: `interface CurrentFrameObservationLifetime { frameId; state }`

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `state` | yes | `'active' \| 'retired'` |

### CurrentFrameObservationSource

- **Kind**: `interface`
- **Signature**: `interface CurrentFrameObservationSource { texture; descriptor; lifetime }`
- **Summary**: The only resource information a downstream copy consumer receives.

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `Texture` |
| `descriptor` | yes | `CurrentFrameObservationDescriptor` |
| `lifetime` | yes | `CurrentFrameObservationLifetime` |

### encodeNativeRenderPass

- **Kind**: `function`
- **Signature**: `<F extends RenderGraphFrame>(frame: F, work: RenderGraphNativePass, executionIndex: number, instrumentation?: RenderGraphPassInstrumentation<F>, runPass?: RenderGraphPassRunner, pendingPasses?: Set<s…`
- **Summary**: Issue one current physical command on the caller's encoder.

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### GraphAccelerationStructure

- **Kind**: `interface`
- **Signature**: `interface GraphAccelerationStructure { [graphAccelerationStructureBrand] }`
- **Summary**: A host-owned top-level acceleration structure; import-only, never graph-allocated.

| Member | Required | Type |
|---|---|---|
| `[graphAccelerationStructureBrand]` | yes | `true` |

### GraphAccelerationStructureAccess

- **Kind**: `type`
- **Signature**: `type GraphAccelerationStructureAccess = | 'acceleration-structure-build' | 'acceleration-structure-read'`
- **Summary**: `build` encodes BLAS/TLAS builds on the frame encoder (copy passes only); `read` binds the TLAS to a Ray Query shader.

### GraphAccess

- **Kind**: `type`
- **Signature**: `type GraphAccess = | { readonly resource: GraphBuffer; readonly usage: GraphBufferAccess } | { readonly resource: GraphTextureView; readonly usage: GraphTextureAccess } | { readonly resource: GraphAc…`

### GraphAccessInfo

- **Kind**: `interface`
- **Signature**: `interface GraphAccessInfo { resource; usage }`

| Member | Required | Type |
|---|---|---|
| `resource` | yes | `string` |
| `usage` | yes | `GraphAccessUsage` |

### GraphAccessUsage

- **Kind**: `type`
- **Signature**: `type GraphAccessUsage = GraphAccess['usage']`

### GraphBuffer

- **Kind**: `interface`
- **Signature**: `interface GraphBuffer { [graphBufferBrand] }`

| Member | Required | Type |
|---|---|---|
| `[graphBufferBrand]` | yes | `true` |

### GraphBufferAccess

- **Kind**: `type`
- **Signature**: `type GraphBufferAccess = | 'uniform-read' | 'storage-read' | 'storage-write' | 'storage-read-write' | 'indirect-read' | 'vertex-read' | 'index-read' | 'copy-src' | 'copy-dst'`

### GraphBufferDescriptor

- **Kind**: `interface`
- **Signature**: `interface GraphBufferDescriptor { size; mappedAtCreation? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `number` |
| `mappedAtCreation` | no | `boolean \| undefined` |

### GraphExtent

- **Kind**: `type`
- **Signature**: `type GraphExtent = | 'surface' | 'half-surface' | 'quarter-surface' | { readonly width: number; readonly height: number; readonly depthOrArrayLayers?: number | undefined; }`

### GraphPass

- **Kind**: `type`
- **Signature**: `type GraphPass = | { readonly kind: 'raster'; readonly descriptor: RasterGraphPass<FrameCtx> } | { readonly kind: 'compute'; readonly descriptor: ComputeGraphPass<FrameCtx> } | { readonly kind: 'copy…`

### GraphPassKind

- **Kind**: `type`
- **Signature**: `type GraphPassKind = GraphPass<RenderGraphFrame>['kind']`

### GraphPassPreparation

- **Kind**: `interface`
- **Signature**: `interface GraphPassPreparation { preparedResourcesCurrent?; prepareResources? }`

| Member | Required | Type |
|---|---|---|
| `preparedResourcesCurrent` | no | `() => boolean` |
| `prepareResources` | no | `( resources: GraphPreparationResources, current: () => boolean, ) => Generator<GraphPreparationStep>` |

### GraphPreparationResources

- **Kind**: `interface`
- **Signature**: `interface GraphPreparationResources { createdTextureView }`
- **Summary**: Fixed graph-created views only; imports retain their producer's preparation contract.

| Member | Required | Type |
|---|---|---|
| `createdTextureView` | yes | `(resource: GraphTextureView) => TextureView \| undefined` |

### GraphPreparationStep

- **Kind**: `type`
- **Signature**: `type GraphPreparationStep = void | Promise<void>`

### GraphResourceKind

- **Kind**: `type`
- **Signature**: `type GraphResourceKind = 'texture' | 'buffer' | 'acceleration-structure'`

### GraphResourceOrigin

- **Kind**: `type`
- **Signature**: `type GraphResourceOrigin = 'created' | 'imported'`

### GraphResourceResolver

- **Kind**: `interface`
- **Signature**: `interface GraphResourceResolver { buffer; bufferSource?; texture; textureView; textureViewSource?; textureViewExtent; accelerationStructure }`

| Member | Required | Type |
|---|---|---|
| `buffer` | yes | `(resource: GraphBuffer) => Result<Buffer, RenderGraphError>` |
| `bufferSource` | no | `(resource: GraphBuffer) => Result< { readonly buffer: Buffer; readonly descriptor: Imp…` |
| `texture` | yes | `(resource: GraphTexture) => Result<Texture, RenderGraphError>` |
| `textureView` | yes | `(resource: GraphTextureView) => Result<TextureView, RenderGraphError>` |
| `textureViewSource` | no | `(resource: GraphTextureView) => Result< { readonly texture: Texture; readonly view: Texture…` |
| `textureViewExtent` | yes | `(resource: GraphTextureView) => Result<{ readonly width: number; readonly height: number },…` |
| `accelerationStructure` | yes | `(resource: GraphAccelerationStructure) => Result<Tlas, RenderGraphError>` |

### GraphTexture

- **Kind**: `interface`
- **Signature**: `interface GraphTexture { [graphTextureBrand] }`

| Member | Required | Type |
|---|---|---|
| `[graphTextureBrand]` | yes | `true` |

### GraphTextureAccess

- **Kind**: `type`
- **Signature**: `type GraphTextureAccess = | 'sampled-read' | 'storage-read' | 'storage-write' | 'storage-read-write' | 'sampled-storage-read-write' | 'sampled-storage-write' | 'color-attachment' | 'depth-stencil-rea…`

### GraphTextureDescriptor

- **Kind**: `interface`
- **Signature**: `interface GraphTextureDescriptor { format; size; lifetime?; usage?; mipLevelCount?; sampleCount?; dimension?; viewFormats?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `TextureFormat` |
| `size` | yes | `GraphExtent` |
| `lifetime` | no | `'transient' \| 'persistent' \| 'pass-local' \| undefined` |
| `usage` | no | `number \| undefined` |
| `mipLevelCount` | no | `number \| undefined` |
| `sampleCount` | no | `number \| undefined` |
| `dimension` | no | `GPUTextureDimension \| undefined` |
| `viewFormats` | no | `readonly TextureFormat[] \| undefined` |
| `domain` | no | `ColorValueDomain \| undefined` |

### GraphTextureView

- **Kind**: `interface`
- **Signature**: `interface GraphTextureView { [graphTextureViewBrand] }`

| Member | Required | Type |
|---|---|---|
| `[graphTextureViewBrand]` | yes | `true` |

### GraphTextureViewDescriptor

- **Kind**: `interface`
- **Signature**: `interface GraphTextureViewDescriptor { label?; format?; dimension?; aspect?; baseMipLevel?; mipLevelCount?; baseArrayLayer?; arrayLayerCount? }`

| Member | Required | Type |
|---|---|---|
| `label` | no | `string \| undefined` |
| `format` | no | `TextureFormat \| undefined` |
| `dimension` | no | `GPUTextureViewDimension \| undefined` |
| `aspect` | no | `GPUTextureAspect \| undefined` |
| `baseMipLevel` | no | `number \| undefined` |
| `mipLevelCount` | no | `number \| undefined` |
| `baseArrayLayer` | no | `number \| undefined` |
| `arrayLayerCount` | no | `number \| undefined` |

### ImportedAccelerationStructureDescriptor

- **Kind**: `interface`
- **Signature**: `interface ImportedAccelerationStructureDescriptor { maxInstances }`

| Member | Required | Type |
|---|---|---|
| `maxInstances` | yes | `number` |

### ImportedBufferDescriptor

- **Kind**: `interface`
- **Signature**: `interface ImportedBufferDescriptor { usage }`

| Member | Required | Type |
|---|---|---|
| `usage` | yes | `number` |

### ImportedTextureDescriptor

- **Kind**: `interface`
- **Signature**: `interface ImportedTextureDescriptor { usage }`

| Member | Required | Type |
|---|---|---|
| `usage` | yes | `number` |

### ImportedTextureViewResolver

- **Kind**: `type`
- **Signature**: `type ImportedTextureViewResolver = (frame: FrameCtx) => TextureView`

### InternalizedGraph

- **Kind**: `interface`
- **Signature**: `interface InternalizedGraph { passes; resolvedBuffers; colorTargets }`

| Member | Required | Type |
|---|---|---|
| `passes` | yes | `readonly PassInfo[]` |
| `resolvedBuffers` | yes | `readonly ResolvedBuffer[]` |
| `colorTargets` | yes | `ReadonlyMap< string, { readonly texture: Texture; readonly view: TextureView } >` |

### InvalidFormatDetail

- **Kind**: `interface`
- **Signature**: `interface InvalidFormatDetail { resourceKey; format; expected }`
- **Summary**: Detail variant for invalid-format errors.

| Member | Required | Type |
|---|---|---|
| `resourceKey` | yes | `string` |
| `format` | yes | `string` |
| `expected` | yes | `readonly string[]` |

### isColorValueDomain

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ColorValueDomain`

### NativeTextureImport

- **Kind**: `interface`
- **Signature**: `interface NativeTextureImport { prepare; current; resolvedExtent? }`
- **Summary**: Explicit original owner for imports that can prepare without an execution frame.

| Member | Required | Type |
|---|---|---|
| `prepare` | yes | `(current: () => boolean) => Generator<GraphPreparationStep, Texture>` |
| `current` | yes | `() => Texture \| undefined` |
| `resolvedExtent` | no | `(texture: Texture) => { readonly width: number; readonly height: number; readonly…` |

### ObservationSize

- **Kind**: `interface`
- **Signature**: `interface ObservationSize { width; height }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |

### observeCompiledRenderGraphAllocations

- **Kind**: `function`
- **Signature**: `(graph: Pick<CompiledRenderGraph<RenderGraphFrame>, "inspect">, observer: GraphAllocationObserver) => boolean`

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### PassDescriptor

- **Kind**: `interface`
- **Signature**: `interface PassDescriptor { reads; writes; execute?; compute?; storageBuffer?; colorConnections? }`

| Member | Required | Type |
|---|---|---|
| `reads` | yes | `readonly string[]` |
| `writes` | yes | `readonly string[]` |
| `execute` | no | `((ctx: Ctx) => void) \| ((ctx: Ctx, resolve: ResolveContext) => void)` |
| `compute` | no | `boolean` |
| `storageBuffer` | no | `boolean` |
| `colorConnections` | no | `readonly ColorDomainConnection[] \| undefined` |

### PassInfo

- **Kind**: `interface`
- **Signature**: `interface PassInfo { name; reads; writes }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `reads` | yes | `readonly string[]` |
| `writes` | yes | `readonly string[]` |

### RasterColorAttachment

- **Kind**: `interface`
- **Signature**: `interface RasterColorAttachment { view; resolveTarget?; clearValue?; loadOp; storeOp; depthSlice? }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `GraphTextureView` |
| `resolveTarget` | no | `GraphTextureView \| undefined` |
| `clearValue` | no | `GPUColor \| ((frame: FrameCtx) => GPUColor) \| undefined` |
| `loadOp` | yes | `GPULoadOp \| ((frame: FrameCtx) => GPULoadOp)` |
| `storeOp` | yes | `GPUStoreOp \| 'auto'` |
| `depthSlice` | no | `number \| undefined` |

### RasterDepthStencilAttachment

- **Kind**: `interface`
- **Signature**: `interface RasterDepthStencilAttachment { view; depthClearValue?; depthLoadOp?; depthStoreOp?; depthReadOnly?; stencilClearValue?; stencilLoadOp?; stencilStoreOp?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `GraphTextureView` |
| `depthClearValue` | no | `number \| undefined` |
| `depthLoadOp` | no | `GPULoadOp \| ((frame: FrameCtx) => GPULoadOp) \| undefined` |
| `depthStoreOp` | no | `GPUStoreOp \| undefined` |
| `depthReadOnly` | no | `boolean \| undefined` |
| `stencilClearValue` | no | `number \| undefined` |
| `stencilLoadOp` | no | `GPULoadOp \| ((frame: FrameCtx) => GPULoadOp) \| undefined` |
| `stencilStoreOp` | no | `GPUStoreOp \| undefined` |
| `stencilReadOnly` | no | `boolean \| undefined` |

### RasterGraphPass

- **Kind**: `type`
- **Signature**: `type RasterGraphPass = GraphPassPreparation & { readonly accesses: readonly GraphAccess[]; readonly colorAttachments: readonly RasterColorAttachment<FrameCtx>[]; readonly depthStencilAttachment?: Ras…`

### RenderGraph

- **Kind**: `class`
- **Signature**: `class RenderGraph { setSwapChainSize(), getColorTargetView(), getColorTargetTexture(), getColorTargetDescriptor(), addColorTargetAlias(), addResource(), addColorTarget(), declarePass() }`

### RenderGraphBuilder

- **Kind**: `class`
- **Signature**: `class RenderGraphBuilder { publishConsumerRead(), consumerReads(), appendConsumerReads(), declare(), resourceAt(), viewAt(), procedure(), orderedView() }`

### renderGraphCompileCount

- **Kind**: `function`
- **Signature**: `() => number`
- **Summary**: Realm-lifetime count of compiled or directly bound recordings (monotonic).

### RenderGraphCompileOptions

- **Kind**: `interface`
- **Signature**: `interface RenderGraphCompileOptions { device; surfaceSize; retainPassLocalTargets?; reuseResourcesFrom? }`

| Member | Required | Type |
|---|---|---|
| `device` | yes | `RhiDevice` |
| `surfaceSize` | yes | `{ readonly width: number; readonly height: number }` |
| `retainPassLocalTargets` | no | `boolean` |
| `reuseResourcesFrom` | no | `CompiledRenderGraph<RenderGraphFrame> \| undefined` |

### RenderGraphError

- **Kind**: `class`
- **Signature**: `class RenderGraphError { failure() }`
- **Summary**: Structured RenderGraph error.

### RenderGraphErrorCode

- **Kind**: `type`
- **Signature**: `type RenderGraphErrorCode = keyof RenderGraphErrorDetailByCode`
- **Summary**: Closed RenderGraphErrorCode union derived from the private detail map.

### RenderGraphErrorDetail

- **Kind**: `type`
- **Signature**: `type RenderGraphErrorDetail = RenderGraphErrorDetailByCode[RenderGraphErrorCode]`
- **Summary**: Detail union projected from the private code-to-detail map.

### RenderGraphFrame

- **Kind**: `interface`
- **Signature**: `interface RenderGraphFrame { encoder; nativePassNames? }`

| Member | Required | Type |
|---|---|---|
| `encoder` | yes | `RhiCommandEncoder` |
| `nativePassNames` | no | `string[] \| undefined` |

### RenderGraphGenerationAllocationEntry

- **Kind**: `interface`
- **Signature**: `interface RenderGraphGenerationAllocationEntry { generation; roles; retirement; allocation }`
- **Summary**: One graph generation included in the renderer-wide replacement ledger.

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `roles` | yes | `readonly ('active' \| 'candidate' \| 'retiring')[]` |
| `retirement` | yes | `'active' \| 'pending' \| 'failed'` |
| `allocation` | yes | `RenderGraphResourceAllocationInspection` |

### RenderGraphGenerationAllocationInspection

- **Kind**: `interface`
- **Signature**: `interface RenderGraphGenerationAllocationInspection { unit; physicalResidency; availability; unavailableGenerationCount; entries; liveBytes; pendingRetirementBytes; peakBytes, … (+2) }`
- **Summary**: Renderer-wide logical allocation facts across graph generations.

| Member | Required | Type |
|---|---|---|
| `unit` | yes | `'engine-allocation-bytes'` |
| `physicalResidency` | yes | `'unknown'` |
| `availability` | yes | `'complete' \| 'partial' \| 'unavailable'` |
| `unavailableGenerationCount` | yes | `number` |
| `entries` | yes | `readonly RenderGraphGenerationAllocationEntry[]` |
| `liveBytes` | yes | `number` |
| `pendingRetirementBytes` | yes | `number` |
| `peakBytes` | yes | `number` |
| `failedRetirementCount` | yes | `number` |
| `failedRetirementBytes` | yes | `number` |

### RenderGraphNativeCommands

- **Kind**: `type`
- **Signature**: `type RenderGraphNativeCommands = ( frame: FrameCtx, resources: GraphResourceResolver, issue: RenderGraphNativeIssue, recording: number, ) => void`

### RenderGraphNativeIssue

- **Kind**: `type`
- **Signature**: `type RenderGraphNativeIssue = (recording: number, pass: RenderGraphNativePass) => void`
- **Summary**: A native command is issued on the synchronous recording that supplied its number.

### RenderGraphNativePass

- **Kind**: `type`
- **Signature**: `type RenderGraphNativePass = { readonly profileName?: string; } & ( | { readonly kind: 'raster'; readonly name: string; readonly descriptor: RenderPassDescriptor; readonly encode: (pass: RhiRenderPas…`
- **Summary**: Ordered import-only child work on the parent's device and encoder.

### RenderGraphPassExecution

- **Kind**: `interface`
- **Signature**: `interface RenderGraphPassExecution { name; profileName?; kind; executionIndex; logicalPassNames?; resolvedDepthStencilAttachmentView? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `profileName` | no | `string` |
| `kind` | yes | `GraphPassKind` |
| `executionIndex` | yes | `number` |
| `logicalPassNames` | no | `readonly string[] \| undefined` |
| `resolvedDepthStencilAttachmentView` | no | `TextureView \| undefined` |

### RenderGraphPassInstrumentation

- **Kind**: `interface`
- **Signature**: `interface RenderGraphPassInstrumentation { begin }`

| Member | Required | Type |
|---|---|---|
| `begin` | yes | `(pass: RenderGraphPassExecution, frame: FrameCtx) => RenderGraphPassInstrumentationScope \| undefined` |

### RenderGraphPassInstrumentationScope

- **Kind**: `interface`
- **Signature**: `interface RenderGraphPassInstrumentationScope { endPass?; renderPassDescriptor?; computePassDescriptor?; beforeCopy?; afterCopy? }`
- **Summary**: The graph-neutral boundary for observing and decorating an actual pass.

| Member | Required | Type |
|---|---|---|
| `endPass` | no | `(() => void) \| undefined` |
| `renderPassDescriptor` | no | `(descriptor: RenderPassDescriptor) => RenderPassDescriptor` |
| `computePassDescriptor` | no | `(descriptor: ComputePassDescriptor) => ComputePassDescriptor` |
| `beforeCopy` | no | `(encoder: RhiCommandEncoder) => void` |
| `afterCopy` | no | `(encoder: RhiCommandEncoder) => void` |

### RenderGraphPassRunner

- **Kind**: `type`
- **Signature**: `type RenderGraphPassRunner = (( pass: RenderGraphPassExecution, encode: () => void, ) => void) & { readonly requiresPassBoundary?: ((passName: string) => boolean) | undefined; }`

### RenderGraphResourceAllocationInspection

- **Kind**: `interface`
- **Signature**: `interface RenderGraphResourceAllocationInspection { unit; physicalResidency; liveBytes; pendingRetirementBytes; peakBytes; successfulAllocationCount; successfulAllocationBytes; pendingRetirementCount, … (+5) }`
- **Summary**: RenderGraph-owned logical allocation facts.

| Member | Required | Type |
|---|---|---|
| `unit` | yes | `'engine-allocation-bytes'` |
| `physicalResidency` | yes | `'unknown'` |
| `liveBytes` | yes | `number` |
| `pendingRetirementBytes` | yes | `number` |
| `peakBytes` | yes | `number` |
| `successfulAllocationCount` | yes | `number` |
| `successfulAllocationBytes` | yes | `number` |
| `pendingRetirementCount` | yes | `number` |
| `retiredBytes` | yes | `number` |
| `failedAllocationRollbacks` | yes | `number` |
| `failedAllocationRollbackBytes` | yes | `number` |
| `unknownByteSizeCount` | yes | `number` |
| `importedResourceCount` | yes | `number` |

### renderOrderedViewBindCount

- **Kind**: `function`
- **Signature**: `() => number`

### RenderSurfaceFailureDetail

- **Kind**: `interface`
- **Signature**: `interface RenderSurfaceFailureDetail { lane; stage; target; format; domain; endpoint; capability }`
- **Summary**: Shared detail for graph and render-surface recovery.

| Member | Required | Type |
|---|---|---|
| `lane` | yes | `string` |
| `stage` | yes | `string` |
| `target` | yes | `string` |
| `format` | yes | `string` |
| `domain` | yes | `string` |
| `endpoint` | yes | `string` |
| `capability` | yes | `string` |

### ResolveContext

- **Kind**: `interface`
- **Signature**: `interface ResolveContext { resolve }`
- **Summary**: Per-pass resolve context: maps color target names to compiled TextureViews.

| Member | Required | Type |
|---|---|---|
| `resolve` | yes | `(name: string) => unknown` |

### ResolvedBuffer

- **Kind**: `interface`
- **Signature**: `interface ResolvedBuffer { key; resolvedBufferType }`
- **Summary**: Resolved buffer binding for a registered `kind:'buffer'` resource.

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `resolvedBufferType` | yes | `ResolvedBufferType` |

### ResolvedBufferType

- **Kind**: `type`
- **Signature**: `type ResolvedBufferType = 'read-only-storage' | 'uniform'`
- **Summary**: RHI buffer binding type a buffer resource resolves to after compile.

### ResolvedColorTargetDescriptor

- **Kind**: `interface`
- **Signature**: `interface ResolvedColorTargetDescriptor { texture; format; size; usage; sample }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `Texture` |
| `format` | yes | `TextureFormat` |
| `size` | yes | `{ readonly width: number; readonly height: number; readonly depthOrArrayLayers?: number; }` |
| `usage` | yes | `number` |
| `sample` | yes | `number` |

### ResourceAllocFailedDetail

- **Kind**: `interface`
- **Signature**: `interface ResourceAllocFailedDetail { resourceKey; passName?; rhiCode? }`
- **Summary**: Detail variant for resource-alloc-failed errors.

| Member | Required | Type |
|---|---|---|
| `resourceKey` | yes | `string` |
| `passName` | no | `string \| undefined` |
| `rhiCode` | no | `string \| undefined` |

### ResourceDescriptor

- **Kind**: `interface`
- **Signature**: `interface ResourceDescriptor { kind; lifetime; bufferRole? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `ResourceKind` |
| `lifetime` | yes | `ResourceLifetime` |
| `bufferRole` | no | `BufferRole` |

### ResourceInfo

- **Kind**: `interface`
- **Signature**: `interface ResourceInfo { key; kind; lifetime }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `kind` | yes | `ResourceKind` |
| `lifetime` | yes | `ResourceLifetime` |

### ResourceKind

- **Kind**: `type`
- **Signature**: `type ResourceKind = 'texture' | 'buffer'`

### ResourceLifetime

- **Kind**: `type`
- **Signature**: `type ResourceLifetime = 'transient' | 'persistent'`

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

### sameGraphTexture

- **Kind**: `function`
- **Signature**: `(view: GraphTextureView, resource: GraphAccess["resource"]) => boolean`
- **Summary**: Resource identity across typed views, including reinterpreted formats and subresources.

### SubgraphPass

- **Kind**: `type`
- **Signature**: `type SubgraphPass = GraphPassPreparation & { readonly accesses: readonly GraphAccess[]; readonly executeIf?: ((frame: FrameCtx) => boolean) | undefined; readonly profilePasses?: (() => readonly Nativ…`
- **Summary**: An ordered, synchronous command domain.

### SurfaceFailureCode

- **Kind**: `type`
- **Signature**: `type SurfaceFailureCode = `surface-${SurfaceFailureKind}-failed``
- **Summary**: Closed error codes derived from the surface failure kinds.

### SurfaceFailureKind

- **Kind**: `type`
- **Signature**: `type SurfaceFailureKind = | 'allocation' | 'attachment' | 'sampled-read' | 'view-domain' | 'raw-endpoint'`
- **Summary**: Failure stages for the shared float/output surface contract.

### validateColorDomainConnection

- **Kind**: `function`
- **Signature**: `(source: unknown, destination: unknown, conversion?: ColorDomainConversion) => ColorDomainValidation`
