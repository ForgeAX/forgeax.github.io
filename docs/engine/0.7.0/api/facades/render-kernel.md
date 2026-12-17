# @forgeax/engine/render-kernel

> ForgeAX Engine 0.7.0 · Tier: `game` · 475 exports

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel';
```

## Exports

### AtmosphereSkyKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface AtmosphereSkyKernelFeatureHandle { feature; setSunDirection; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setSunDirection` | yes | `(dir: readonly [number, number, number]) => void` |
| `dispose` | yes | `() => void` |

### AtmosphereSkyKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface AtmosphereSkyKernelFeatureOptions { name?; stage?; hdrFormat?; sunDirection?; sunColor?; sunIntensity?; turbidity?; mieAnisotropy?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `sunDirection` | no | `readonly [number, number, number] \| undefined` |
| `sunColor` | no | `readonly [number, number, number] \| undefined` |
| `sunIntensity` | no | `number \| undefined` |
| `turbidity` | no | `number \| undefined` |
| `mieAnisotropy` | no | `number \| undefined` |
| `groundColor` | no | `readonly [number, number, number] \| undefined` |
| `exposureScale` | no | `number \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### BGL_SLOT_INSTANCES

- **Kind**: `const`
- **Signature**: `3`

### BGL_SLOT_MATERIAL

- **Kind**: `const`
- **Signature**: `1`

### BGL_SLOT_MESH_SCENE

- **Kind**: `const`
- **Signature**: `2`

### BGL_SLOT_VIEW

- **Kind**: `const`
- **Signature**: `0`

### BINDING_KIND_BUFFER

- **Kind**: `const`
- **Signature**: `3`

### BINDING_KIND_DYNAMIC_TEXTURE

- **Kind**: `const`
- **Signature**: `1`

### BINDING_KIND_SAMPLER

- **Kind**: `const`
- **Signature**: `4`

### BINDING_KIND_TEMP_TEXTURE

- **Kind**: `const`
- **Signature**: `2`

### BINDING_KIND_TEXTURE

- **Kind**: `const`
- **Signature**: `0`

### BINDING_KIND_UNIFORM_SLICE

- **Kind**: `const`
- **Signature**: `5`

### BINDING_TEX_ASPECT_ALL

- **Kind**: `const`
- **Signature**: `0`

### BINDING_TEX_ASPECT_DEPTH_ONLY

- **Kind**: `const`
- **Signature**: `1`

### BINDING_TEX_ASPECT_STENCIL_ONLY

- **Kind**: `const`
- **Signature**: `2`

### BINDING_TEX_CUBE_VIEW_FLAG

- **Kind**: `const`
- **Signature**: `2147483648`

### BINDING_TEX_SUBRESOURCE_FLAG

- **Kind**: `const`
- **Signature**: `number`

### BindingSetBuilder

- **Kind**: `class`
- **Signature**: `class BindingSetBuilder { push(), bindTexture(), bindTextureView(), bindDynamicTexture(), bindBuffer(), bindUniformSlice(), bindSampler(), finish() }`

### BindingSetId

- **Kind**: `type`
- **Signature**: `type BindingSetId = number & { readonly __kernelBrand: 'BindingSetId' }`

### bitsToF32

- **Kind**: `function`
- **Signature**: `(bits: number) => number`

### BoundedVolumetricLightKind

- **Kind**: `type`
- **Signature**: `type BoundedVolumetricLightKind = 'directional' | 'point' | 'spot'`

### BoundedVolumetricMediaFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface BoundedVolumetricMediaFeatureHandle { feature; featureName; setMedia; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `setMedia` | yes | `(media: readonly BoundedVolumetricMediumInput[] \| undefined) => boolean` |
| `dispose` | yes | `() => void` |

### BoundedVolumetricMediaFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface BoundedVolumetricMediaFeatureOptions { name?; stage?; hdrFormat?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### BoundedVolumetricMediumInput

- **Kind**: `interface`
- **Signature**: `interface BoundedVolumetricMediumInput { boundsMin; boundsMax; extinction; albedo; emission; anisotropy; maxDistance; lightKind, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `boundsMin` | yes | `readonly [number, number, number]` |
| `boundsMax` | yes | `readonly [number, number, number]` |
| `extinction` | yes | `readonly [number, number, number]` |
| `albedo` | yes | `readonly [number, number, number]` |
| `emission` | yes | `readonly [number, number, number]` |
| `anisotropy` | yes | `number` |
| `maxDistance` | yes | `number` |
| `lightKind` | yes | `BoundedVolumetricLightKind` |
| `lightPosition` | yes | `readonly [number, number, number]` |
| `lightDirection` | yes | `readonly [number, number, number]` |
| `lightColor` | yes | `readonly [number, number, number]` |
| `lightIntensity` | yes | `number` |
| `lightRange` | yes | `number` |
| `lightDecay` | yes | `number` |
| `lightOuterCos` | yes | `number` |
| `lightInnerCos` | yes | `number` |

### BrowserDynamicImageSource

- **Kind**: `type`
- **Signature**: `type BrowserDynamicImageSource = | HTMLCanvasElement | OffscreenCanvas | ImageBitmap | VideoFrame`

### BufferId

- **Kind**: `type`
- **Signature**: `type BufferId = number & { readonly __kernelBrand: 'BufferId' }`

### buildKernel4BglCustomShadowWgsl

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomSurfaceOptions & { readonly alphaTest?: boolean; readonly fsShadowWgsl?: string; }) => string`
- **Summary**: Composes a 4-BGL depth-only shadow shader reusing the exact `@group(1)` material uniform, custom textures/storage buffers, vertex deformation (`positionNode`), and optional fragment alpha-test (`alpha

### buildKernel4BglCustomSurfaceWgsl

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomSurfaceOptions) => string`
- **Summary**: Composes a custom 4-BGL surface WGSL program sharing the exact View/Scene/Instance bindings, 48-light Cook-Torrance GGX lighting, shadow PCF, HDR IBL, and fog of `WGSL_KERNEL_4BGL_PBR`.

### buildSmaaLookupData

- **Kind**: `function`
- **Signature**: `() => { readonly area: Uint8Array; readonly search: Uint8Array; }`

### CMD_ACQUIRE_TEMP_TEX

- **Kind**: `const`
- **Signature**: `1`

### CMD_BEGIN_COMPUTE_PASS

- **Kind**: `const`
- **Signature**: `32`

### CMD_BEGIN_RENDER_PASS

- **Kind**: `const`
- **Signature**: `16`

### CMD_COPY_BUFFER

- **Kind**: `const`
- **Signature**: `49`

### CMD_COPY_TEXTURE

- **Kind**: `const`
- **Signature**: `48`

### CMD_DEF_BINDING_SET

- **Kind**: `const`
- **Signature**: `2`

### CMD_DISPATCH

- **Kind**: `const`
- **Signature**: `33`

### CMD_DISPATCH_INDIRECT

- **Kind**: `const`
- **Signature**: `34`

### CMD_DRAW_FULLSCREEN

- **Kind**: `const`
- **Signature**: `18`

### CMD_DRAW_MESH

- **Kind**: `const`
- **Signature**: `19`

### CMD_DRAW_RENDERERS

- **Kind**: `const`
- **Signature**: `17`

### CMD_END_COMPUTE_PASS

- **Kind**: `const`
- **Signature**: `35`

### CMD_END_RENDER_PASS

- **Kind**: `const`
- **Signature**: `20`

### CMD_GENERATE_MIPS

- **Kind**: `const`
- **Signature**: `50`

### CMD_RASTER_NATIVE_UI

- **Kind**: `const`
- **Signature**: `52`

### CMD_REQUEST_READBACK

- **Kind**: `const`
- **Signature**: `51`

### CMD_RHI_DRAW

- **Kind**: `const`
- **Signature**: `68`

### CMD_RHI_DRAW_INDEXED

- **Kind**: `const`
- **Signature**: `69`

### CMD_RHI_DRAW_INDIRECT

- **Kind**: `const`
- **Signature**: `70`

### CMD_RHI_SET_BIND_GROUP

- **Kind**: `const`
- **Signature**: `65`

### CMD_RHI_SET_IB

- **Kind**: `const`
- **Signature**: `67`

### CMD_RHI_SET_PIPELINE

- **Kind**: `const`
- **Signature**: `64`

### CMD_RHI_SET_VB

- **Kind**: `const`
- **Signature**: `66`

### CMD_SET_SCISSOR

- **Kind**: `const`
- **Signature**: `22`

### CMD_SET_SHADER_PIPELINE

- **Kind**: `const`
- **Signature**: `71`

### CMD_SET_STENCIL_REF

- **Kind**: `const`
- **Signature**: `23`

### CMD_SET_VIEWPORT

- **Kind**: `const`
- **Signature**: `21`

### cmdHeader

- **Kind**: `function`
- **Signature**: `(opcode: number, wordLen: number) => number`

### COLOR_DOMAIN_DISPLAY_ENCODED

- **Kind**: `const`
- **Signature**: `2`

### COLOR_DOMAIN_LINEAR_HDR

- **Kind**: `const`
- **Signature**: `0`

### COLOR_DOMAIN_LINEAR_LDR

- **Kind**: `const`
- **Signature**: `1`

### CompiledKernelGraph

- **Kind**: `class`
- **Signature**: `class CompiledKernelGraph { inspect(), record(), execute(), bindFrameResources(), createFrameResourceView(), emitPass(), emitRasterPass(), resolveColorAttachments() }`

### CompiledKernelGraphInfo

- **Kind**: `interface`
- **Signature**: `interface CompiledKernelGraphInfo { surfaceSize; resources; passes; dependencies; installedFeatures }`

| Member | Required | Type |
|---|---|---|
| `surfaceSize` | yes | `{ readonly width: number; readonly height: number }` |
| `resources` | yes | `readonly KernelGraphResourceInfo[]` |
| `passes` | yes | `readonly KernelGraphPassInfo[]` |
| `dependencies` | yes | `readonly KernelGraphDependencyInfo[]` |
| `installedFeatures` | yes | `readonly { readonly name: string; readonly stage: KernelRenderFeatureStage; }[]` |

### compileKernelRenderPipeline

- **Kind**: `function`
- **Signature**: `<Frame>(pipeline: KernelRenderPipeline<Frame>, features: readonly KernelRenderFeature<Frame>[], options: KernelRenderGraphCompileOptions) => Result<CompiledKernelGraph<Frame>, KernelError>`
- **Summary**: Compiles a declarative `KernelRenderPipeline` with ordered user `KernelRenderFeature`s.

### computeInterleavedBounds

- **Kind**: `function`
- **Signature**: `(vertices: Float32Array, strideFloats: number) => { readonly min: [number, number, number]; readonly max: [number, number, number]; }`
- **Summary**: Computes axis-aligned local bounds from interleaved vertices of the given float stride.

### createAtmosphereSkyKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: AtmosphereSkyKernelFeatureOptions) => Result<AtmosphereSkyKernelFeatureHandle, KernelError>`
- **Summary**: Creates a procedural Rayleigh + Mie physical atmosphere sky `KernelRenderFeature` over `KernelRenderGraph`.

### createBoundedVolumetricMediaFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: BoundedVolumetricMediaFeatureOptions) => Result<BoundedVolumetricMediaFeatureHandle, KernelError>`
- **Summary**: Creates a unified Bounded World-Space Volumetric Media `KernelRenderFeature` over `KernelRenderGraph`.

### createDebugDrawKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: DebugDrawKernelFeatureOptions) => Result<DebugDrawKernelFeatureHandle, KernelError>`
- **Summary**: Creates a unified `DebugDrawKernelFeature` operating directly on `KernelRenderGraph` with shared `targets.sceneDepth` occlusion support and zero `packages/rhi` coupling.

### createGtaoGpuResources

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, outputFormat?: GPUTextureFormat, applyFormat?: GPUTextureFormat) => Result<GtaoGpuResources, KernelError>`

### createGtaoKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: GtaoKernelFeatureOptions) => Result<GtaoKernelFeatureHandle, KernelError>`
- **Summary**: Creates a self-contained Horizon-Based GTAO `KernelRenderFeature` (with optional temporal accumulation via `TemporalHistoryPool`) that modulates `targets.currentColor` at `before-post`.

### createKernelStandardPipeline

- **Kind**: `function`
- **Signature**: `(topology: KernelStandardGraphTopology) => KernelRenderPipeline<KernelStandardPipelineFrame>`
- **Summary**: Constructs a declarative Standard 3D PBR `KernelRenderPipeline` for the given immutable topology.

### createPipelineTargets

- **Kind**: `function`
- **Signature**: `(init: { readonly sceneColor: KernelGraphTextureHandle; readonly outputTarget: KernelGraphTextureHandle; readonly sceneDepth?: KernelGraphTextureHandle; readonly shadowMap?: KernelGraphTextureHandle;…`
- **Summary**: Creates a mutable target carrier supporting ping-pong `currentColor` handoff across features.

### createRenderKernel

- **Kind**: `function`
- **Signature**: `(options: CreateRenderKernelOptions) => Promise<Result<RenderKernel, KernelError>>`

### createRenderKernelHotPath

- **Kind**: `function`
- **Signature**: `(initialCapacity?: number, wasmBytes?: BufferSource) => Promise<Result<RenderKernelHotPath, KernelError>>`

### CreateRenderKernelOptions

- **Kind**: `interface`
- **Signature**: `interface CreateRenderKernelOptions { device; createShaderModuleImmediate?; backend?; wasmBytes?; wgpuWasmModule?; captureResolved? }`

| Member | Required | Type |
|---|---|---|
| `device` | yes | `RhiDevice` |
| `createShaderModuleImmediate` | no | `KernelCreateShaderModuleImmediate` |
| `backend` | no | `KernelBackendMode \| 'auto'` |
| `wasmBytes` | no | `BufferSource` |
| `wgpuWasmModule` | no | `WasmWgpuKernelModule` |
| `captureResolved` | no | `boolean` |

### createSmaaGpuResources

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, outputFormat?: GPUTextureFormat) => Result<SmaaGpuResources, KernelError>`
- **Summary**: Allocates persistent SMAA 1x Medium LUT textures (Area 80x80 RG8, Search 66x33 R8), linear clamp sampler, and the 3 stencil-aware fullscreen shader programs.

### createSmaaKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: SmaaKernelFeatureOptions) => Result<SmaaKernelFeatureHandle, KernelError>`
- **Summary**: Creates a self-contained SMAA 1x Medium `KernelRenderFeature` for `KernelStandardSceneRenderer`.

### createSsrKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: SsrKernelFeatureOptions) => Result<SsrKernelFeatureHandle, KernelError>`
- **Summary**: Creates a Screen-Space Reflections (`SsrKernelFeature`) running directly on `KernelRenderGraph` over G-Buffer normals/roughness and shared `sceneDepth`.

### createTaaKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelOwnedAssetApi, options?: TaaKernelFeatureOptions) => Result<TaaKernelFeatureHandle, KernelError>`
- **Summary**: Creates a Temporal Anti-Aliasing (`TaaKernelFeature`) running directly on `KernelRenderGraph` with `TemporalHistoryPool` ping-pong storage and YCoCg variance clipping.

### createVfxKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: VfxKernelFeatureOptions) => Result<VfxKernelFeatureHandle, KernelError>`
- **Summary**: Creates a GPU-simulated, depth-tested billboard VFX `KernelRenderFeature` over `KernelRenderGraph`.

### createVolumetricFogKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: VolumetricFogKernelFeatureOptions) => Result<VolumetricFogKernelFeatureHandle, KernelError>`
- **Summary**: Creates a Froxel 3D Compute Volumetric Fog `KernelRenderFeature` running on `KernelRenderGraph`.

### CULL_FLAG_COMPUTE_VISIBLE_BOUNDS

- **Kind**: `const`
- **Signature**: `number`

### CULL_FLAG_CULL_LIGHTS

- **Kind**: `const`
- **Signature**: `number`

### CULL_FLAG_INCLUDE_SHADOW_ONLY

- **Kind**: `const`
- **Signature**: `number`

### CullId

- **Kind**: `type`
- **Signature**: `type CullId = number & { readonly __kernelBrand: 'CullId' }`

### DebugDrawBatchSource

- **Kind**: `interface`
- **Signature**: `interface DebugDrawBatchSource { take }`
- **Summary**: Structural port satisfied by `@forgeax/engine-debug-draw`'s `DebugDrawSource`.

| Member | Required | Type |
|---|---|---|
| `take` | yes | `() => DebugDrawPackedBatch \| null` |

### DebugDrawKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface DebugDrawKernelFeatureHandle { feature; vertexCount; line; aabb; sphere; axes; uploadPackedBatch; uploadFloatVertices, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `vertexCount` | yes | `number` |
| `line` | yes | `(a: readonly [number, number, number], b: readonly [number, number, number], col…) => void` |
| `aabb` | yes | `(min: readonly [number, number, number], max: readonly [number, number, number],…) => void` |
| `sphere` | yes | `(center: readonly [number, number, number], radius: number, color: readonly [num…) => void` |
| `axes` | yes | `(origin: readonly [number, number, number], length: number) => void` |
| `uploadPackedBatch` | yes | `(bytes: Uint8Array, vertexCount: number) => void` |
| `uploadFloatVertices` | yes | `(vertices: Float32Array) => void` |
| `bindSource` | yes | `(source: DebugDrawBatchSource \| null) => void` |
| `clear` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### DebugDrawKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface DebugDrawKernelFeatureOptions { name?; stage?; hdrFormat?; maxVertices?; depthMode?; autoClear?; enabled?; source? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `maxVertices` | no | `number \| undefined` |
| `depthMode` | no | `'less-equal' \| 'always' \| undefined` |
| `autoClear` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |
| `source` | no | `DebugDrawBatchSource \| undefined` |

### DebugDrawPackedBatch

- **Kind**: `interface`
- **Signature**: `interface DebugDrawPackedBatch { bytes; vertexCount }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |
| `vertexCount` | yes | `number` |

### DELTA_FLAG_BASELINE

- **Kind**: `const`
- **Signature**: `number`

### DELTA_FLAG_CLEAR_SCENE

- **Kind**: `const`
- **Signature**: `number`

### DELTA_FLAG_TEMPORAL_RESET

- **Kind**: `const`
- **Signature**: `number`

### DRAW_FLAG_GPU_DRIVEN

- **Kind**: `const`
- **Signature**: `number`

### DRAW_FLAG_INSTANCING

- **Kind**: `const`
- **Signature**: `number`

### DRAW_FLAG_SHADOW_CASTER_ONLY

- **Kind**: `const`
- **Signature**: `number`

### DynamicTextureDesc

- **Kind**: `interface`
- **Signature**: `interface DynamicTextureDesc { width; height; format; mipmapped?; label? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `TextureFormatCode` |
| `mipmapped` | no | `boolean` |
| `label` | no | `string` |

### DynamicTextureId

- **Kind**: `type`
- **Signature**: `type DynamicTextureId = number & { readonly __kernelBrand: 'DynamicTextureId' }`

### DynamicTextureStats

- **Kind**: `interface`
- **Signature**: `interface DynamicTextureStats { width; height; revision; viewGeneration; inPlaceUpdates; reallocations }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `revision` | yes | `number` |
| `viewGeneration` | yes | `number` |
| `inPlaceUpdates` | yes | `number` |
| `reallocations` | yes | `number` |

### DynamicTextureUploadSource

- **Kind**: `type`
- **Signature**: `type DynamicTextureUploadSource = Uint8Array | BrowserDynamicImageSource`

### EnvironmentInput

- **Kind**: `interface`
- **Signature**: `interface EnvironmentInput { skylightColor; skylightIntensity; groundColor; fogMode; fogDensity; fogHeightFalloff; fogNear; fogFar, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `skylightColor` | yes | `readonly [number, number, number]` |
| `skylightIntensity` | yes | `number` |
| `groundColor` | yes | `readonly [number, number, number]` |
| `fogMode` | yes | `number` |
| `fogDensity` | yes | `number` |
| `fogHeightFalloff` | yes | `number` |
| `fogNear` | yes | `number` |
| `fogFar` | yes | `number` |
| `iblTextureId` | yes | `TextureId \| 0` |

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### f32ToBits

- **Kind**: `function`
- **Signature**: `(v: number) => number`

### float32ToHalf

- **Kind**: `function`
- **Signature**: `(val: number) => number`

### FrameRecorder

- **Kind**: `class`
- **Signature**: `class FrameRecorder { bindExternalCmds(), reset(), ensureWords(), ensureUniformBytes(), writeUniform(), acquireTempTexture(), beginBindingSet(), packDepthAttachmentFlags() }`
- **Summary**: Reusable zero-allocation imperative frame command recorder.

### FrameSubmitReceipt

- **Kind**: `interface`
- **Signature**: `interface FrameSubmitReceipt { frameId; sceneRevision; status; submittedPassCount; mergedPassCount; executedPasses?; submittedDrawCount; submittedIndirectCount, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `sceneRevision` | yes | `number` |
| `status` | yes | `'ready' \| 'pending-pipelines' \| 'failed'` |
| `submittedPassCount` | yes | `number` |
| `mergedPassCount` | yes | `number` |
| `executedPasses` | no | `number \| undefined` |
| `submittedDrawCount` | yes | `number` |
| `submittedIndirectCount` | yes | `number` |
| `pendingPipelineCount` | yes | `number` |
| `firstMissingObjectId` | yes | `RenderObjectId \| 0` |
| `firstMissingSubmesh` | yes | `number` |
| `poolTextureCount` | yes | `number` |
| `poolAllocations` | yes | `number` |
| `poolReuses` | yes | `number` |
| `resolvedPhysicalCommands` | yes | `Uint32Array` |
| `submittedBitmap` | yes | `Uint32Array` |

### GenerationalSlotTable

- **Kind**: `class`
- **Signature**: `class GenerationalSlotTable { insert(), get(), check(), remove(), clear() }`

### gpuTextureFormatToCode

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => TextureFormatCode`

### GtaoGpuResources

- **Kind**: `interface`
- **Signature**: `interface GtaoGpuResources { horizonShader; horizonMsaaShader; denoiseShader; applyShader; outputFormat; applyFormat; dispose }`

| Member | Required | Type |
|---|---|---|
| `horizonShader` | yes | `ShaderProgramId` |
| `horizonMsaaShader` | yes | `ShaderProgramId` |
| `denoiseShader` | yes | `ShaderProgramId` |
| `applyShader` | yes | `ShaderProgramId` |
| `outputFormat` | yes | `GPUTextureFormat` |
| `applyFormat` | yes | `GPUTextureFormat` |
| `dispose` | yes | `() => void` |

### GtaoKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface GtaoKernelFeatureHandle { feature; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | yes | `() => void` |

### GtaoKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface GtaoKernelFeatureOptions { name?; stage?; hdrFormat?; strength?; historyPool?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `strength` | no | `number \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### GtaoPassConfig

- **Kind**: `interface`
- **Signature**: `interface GtaoPassConfig { radius?; thickness?; intensity?; sliceCount?; stepsPerSide?; temporalBlend?; depthSensitivity?; scale? }`

| Member | Required | Type |
|---|---|---|
| `radius` | no | `number \| undefined` |
| `thickness` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `sliceCount` | no | `number \| undefined` |
| `stepsPerSide` | no | `number \| undefined` |
| `temporalBlend` | no | `number \| undefined` |
| `depthSensitivity` | no | `number \| undefined` |
| `scale` | no | `number \| undefined` |

### halfToFloat32

- **Kind**: `function`
- **Signature**: `(h: number) => number`

### haltonJitterNdc

- **Kind**: `function`
- **Signature**: `(frameIndex: number, width: number, height: number, out: [number, number], period?: number) => [number, number]`
- **Summary**: Computes Halton(2, 3) sub-pixel jitter offsets in NDC space (`[-1/w, +1/w]`, `[-1/h, +1/h]`) suitable for adding to projection matrix elements `[8]` and `[9]`.

### haltonSequence

- **Kind**: `function`
- **Signature**: `(index: number, base: number) => number`
- **Summary**: Standard Halton radical-inverse sequence in `(0, 1)`.

### HANDLE_GEN_MASK

- **Kind**: `const`
- **Signature**: `4095`

### HANDLE_SLOT_BITS

- **Kind**: `const`
- **Signature**: `20`

### HANDLE_SLOT_MASK

- **Kind**: `const`
- **Signature**: `number`

### HotPathCullBuffers

- **Kind**: `interface`
- **Signature**: `interface HotPathCullBuffers { localAabbs; worldMatrices; flags; layerMasks; cameraVp }`

| Member | Required | Type |
|---|---|---|
| `localAabbs` | yes | `Float32Array` |
| `worldMatrices` | yes | `Float32Array` |
| `flags` | yes | `Uint32Array` |
| `layerMasks` | yes | `Uint32Array` |
| `cameraVp` | yes | `Float32Array` |

### HotPathSortBuffers

- **Kind**: `interface`
- **Signature**: `interface HotPathSortBuffers { positions; layers; ties }`

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `Float32Array` |
| `layers` | yes | `Int32Array` |
| `ties` | yes | `Uint32Array` |

### HotPathWorldAabbCullBuffers

- **Kind**: `interface`
- **Signature**: `interface HotPathWorldAabbCullBuffers { worldAabbs; frustumPlanes }`

| Member | Required | Type |
|---|---|---|
| `worldAabbs` | yes | `Float32Array` |
| `frustumPlanes` | yes | `Float32Array` |

### installGtaoPasses

- **Kind**: `function`
- **Signature**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallGtaoPassesOptions<TFrame>) => Result<void, KernelError>`
- **Summary**: Installs the 2-pass horizon-based GTAO (`horizon` -> `bilateral + temporal denoise`) into any `KernelRenderGraphBuilderLike`, writing the denoised AO texture into `destination`.

### InstallGtaoPassesOptions

- **Kind**: `interface`
- **Signature**: `interface InstallGtaoPassesOptions { prefix; depthView; normalTexture?; fallbackTexture; destination; resources; config?; getProjection?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `prefix` | yes | `string` |
| `depthView` | yes | `KernelGraphTextureRef` |
| `normalTexture` | no | `KernelGraphTextureHandle \| undefined` |
| `fallbackTexture` | yes | `KernelGraphTextureHandle` |
| `destination` | yes | `KernelGraphTextureHandle` |
| `resources` | yes | `GtaoGpuResources` |
| `config` | no | `GtaoPassConfig \| undefined` |
| `getProjection` | no | `(frame: TFrame) => Float32Array \| undefined` |
| `getScreenSize` | yes | `(frame: TFrame) => readonly [number, number]` |
| `isMsaaDepth` | no | `(frame: TFrame) => boolean` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `historyKey` | no | `string \| undefined` |

### installSmaaPasses

- **Kind**: `function`
- **Signature**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSmaaPassesOptions) => Result<void, KernelError>`
- **Summary**: Installs the 3 SMAA 1x Medium passes (`edges` with stencil write -> `weights` with stencil test -> `blend`) into any `KernelRenderGraphBuilderLike`.

### InstallSmaaPassesOptions

- **Kind**: `interface`
- **Signature**: `interface InstallSmaaPassesOptions { prefix; source; destination; resources; scale? }`

| Member | Required | Type |
|---|---|---|
| `prefix` | yes | `string` |
| `source` | yes | `KernelGraphTextureHandle` |
| `destination` | yes | `KernelGraphTextureHandle` |
| `resources` | yes | `SmaaGpuResources` |
| `scale` | no | `number \| undefined` |

### IntegerPsoTable

- **Kind**: `class`
- **Signature**: `class IntegerPsoTable { get(), getOrAdmit(), setStatus(), clear() }`
- **Summary**: Zero-string integer PSO lookup table matching Rust `PsoTable` slot assignment order.

### INVALID_HANDLE

- **Kind**: `const`
- **Signature**: `0`

### invertProjectionMat4

- **Kind**: `function`
- **Signature**: `(proj: Float32Array | undefined, out: Float32Array) => void`
- **Summary**: Computes inverse of a column-major 4x4 projection matrix (standard perspective or ortho).

### isByteDynamicSource

- **Kind**: `function`
- **Signature**: `(source: DynamicTextureUploadSource) => source is Uint8Array`

### isCompressedTextureFormat

- **Kind**: `function`
- **Signature**: `(code: number) => boolean`

### isDepthTextureFormat

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => boolean`

### isTempTextureHandle

- **Kind**: `function`
- **Signature**: `(handle: number) => boolean`

### KERNEL_VERTEX_LAYOUT_DEBUG_LINES

- **Kind**: `const`
- **Signature**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VERTEX_LAYOUT_SKINNED

- **Kind**: `const`
- **Signature**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VERTEX_LAYOUT_STANDARD

- **Kind**: `const`
- **Signature**: `readonly GPUVertexBufferLayout[]`

### Kernel4BglCustomSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglCustomSurfaceOptions { skinned; extraVec4Count; customGroup1BindingsWgsl?; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl?; extraVaryings?; vsExtraVaryingsWgsl?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `skinned` | yes | `boolean` |
| `extraVec4Count` | yes | `number` |
| `customGroup1BindingsWgsl` | no | `string` |
| `extraGroup1BindingsWgsl` | no | `string` |
| `helperWgsl` | no | `string` |
| `vsDeformWgsl` | no | `string` |
| `extraVaryings` | no | `readonly Kernel4BglCustomVarying[]` |
| `vsExtraVaryingsWgsl` | no | `string` |
| `fsSurfaceWgsl` | yes | `string` |
| `unlit` | no | `boolean` |
| `passLocalPos` | no | `boolean` |
| `passVertexIndex` | no | `boolean` |
| `useMaterialEnvCube` | no | `boolean` |

### Kernel4BglCustomVarying

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglCustomVarying { name; type; interpolate? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `string` |
| `interpolate` | no | `string` |

### KernelAssetApi

- **Kind**: `interface`
- **Signature**: `interface KernelAssetApi { updateMaterialParams?; setSkinJoints?; registerExternalSurface; updateExternalSurface?; registerExternalPipeline }`

| Member | Required | Type |
|---|---|---|
| `updateMaterialParams` | no | `(id: MaterialId, paramBytes: Uint8Array) => Result<void, KernelError>` |
| `setSkinJoints` | no | `(slotOffset: number, jointMatrices: Float32Array) => Result<void, KernelError>` |
| `registerExternalSurface` | yes | `(texture: Texture, view: TextureView, width: number, height: number, format?: GP…) => SurfaceId` |
| `updateExternalSurface` | no | `(id: SurfaceId, texture: Texture, view: TextureView, width: number, height: numb…) => void` |
| `registerExternalPipeline` | yes | `(pipeline: RenderPipeline) => PipelineId` |

### KernelBackendKind

- **Kind**: `type`
- **Signature**: `type KernelBackendKind = 'rust-wasm-rhi' | 'rust-wgpu-wasm' | 'rust-wgpu-native'`

### KernelBackendMode

- **Kind**: `type`
- **Signature**: `type KernelBackendMode = 'wasm'`

### KernelBlendMode

- **Kind**: `type`
- **Signature**: `type KernelBlendMode = | 'none' | 'alpha' | 'premultiplied' | 'additive' | 'multiply' | 'subtractive'`

### KernelBufferDesc

- **Kind**: `interface`
- **Signature**: `interface KernelBufferDesc { size; usage; label? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `number` |
| `usage` | yes | `number` |
| `label` | no | `string` |

### KernelColorAttachmentDesc

- **Kind**: `interface`
- **Signature**: `interface KernelColorAttachmentDesc { texture; resolveTarget?; mipLevel?; arrayLayer?; loadOp?; storeOp?; isSurface?; clearColor? }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `TextureOrTempId` |
| `resolveTarget` | no | `TextureOrTempId` |
| `mipLevel` | no | `number` |
| `arrayLayer` | no | `number` |
| `loadOp` | no | `'clear' \| 'load'` |
| `storeOp` | no | `'store' \| 'discard'` |
| `isSurface` | no | `boolean` |
| `clearColor` | no | `readonly [number, number, number, number]` |

### KernelColorTargetDesc

- **Kind**: `interface`
- **Signature**: `interface KernelColorTargetDesc { format; blendMode?; blendState?; writeMask? }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `GPUTextureFormat` |
| `blendMode` | no | `KernelBlendMode` |
| `blendState` | no | `GPUBlendState` |
| `writeMask` | no | `number` |

### KernelCreateShaderModuleImmediate

- **Kind**: `type`
- **Signature**: `type KernelCreateShaderModuleImmediate = ( device: RhiDevice, desc: { label?: string | undefined; code: string }, ) => Result<ShaderModule, RhiError>`

### KernelCullParams

- **Kind**: `interface`
- **Signature**: `interface KernelCullParams { viewProj; cameraPos; layerMask?; flags?; lodBias? }`

| Member | Required | Type |
|---|---|---|
| `viewProj` | yes | `Float32Array` |
| `cameraPos` | yes | `readonly [number, number, number]` |
| `layerMask` | no | `number` |
| `flags` | no | `number` |
| `lodBias` | no | `number` |

### KernelCullSummary

- **Kind**: `interface`
- **Signature**: `interface KernelCullSummary { cullId; candidateCount; visibleOpaqueCount; visibleMaskedCount; visibleTransparentCount; visibleShadowCasterCount; visibleBoundsMin; visibleBoundsMax, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `cullId` | yes | `CullId` |
| `candidateCount` | yes | `number` |
| `visibleOpaqueCount` | yes | `number` |
| `visibleMaskedCount` | yes | `number` |
| `visibleTransparentCount` | yes | `number` |
| `visibleShadowCasterCount` | yes | `number` |
| `visibleBoundsMin` | yes | `readonly [number, number, number]` |
| `visibleBoundsMax` | yes | `readonly [number, number, number]` |
| `visibleLights` | yes | `readonly KernelVisibleLightSummary[]` |

### KernelCustomMaterialBinding

- **Kind**: `type`
- **Signature**: `type KernelCustomMaterialBinding = | { readonly binding: number; readonly kind: 'texture'; readonly textureId?: TextureId | undefined; readonly cubeView?: boolean | undefined; } | { readonly binding:…`

### KernelCustomMaterialLayoutEntry

- **Kind**: `interface`
- **Signature**: `interface KernelCustomMaterialLayoutEntry { binding; visibility; kind }`

| Member | Required | Type |
|---|---|---|
| `binding` | yes | `number` |
| `visibility` | yes | `'vertex' \| 'fragment' \| 'vertex-fragment'` |
| `kind` | yes | `\| 'uniform-buffer' \| 'read-only-storage-buffer' \| 'texture-2d' \| 'texture-cube' \| 'texture-2d-array…` |

### KernelDepthAttachmentDesc

- **Kind**: `interface`
- **Signature**: `interface KernelDepthAttachmentDesc { texture; mipLevel?; arrayLayer?; loadOp?; storeOp?; readOnly?; clearDepth?; stencilLoadOp?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `TextureOrTempId` |
| `mipLevel` | no | `number` |
| `arrayLayer` | no | `number` |
| `loadOp` | no | `'clear' \| 'load'` |
| `storeOp` | no | `'store' \| 'discard'` |
| `readOnly` | no | `boolean` |
| `clearDepth` | no | `number` |
| `stencilLoadOp` | no | `'clear' \| 'load'` |
| `stencilStoreOp` | no | `'store' \| 'discard'` |
| `stencilReadOnly` | no | `boolean` |
| `clearStencil` | no | `number` |

### KernelDepthStencilDesc

- **Kind**: `interface`
- **Signature**: `interface KernelDepthStencilDesc { format; depthWriteEnabled?; depthCompare?; depthBias?; depthBiasSlopeScale?; depthBiasClamp?; stencilFront?; stencilBack?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `GPUTextureFormat` |
| `depthWriteEnabled` | no | `boolean` |
| `depthCompare` | no | `GPUCompareFunction` |
| `depthBias` | no | `number` |
| `depthBiasSlopeScale` | no | `number` |
| `depthBiasClamp` | no | `number` |
| `stencilFront` | no | `KernelStencilFaceState` |
| `stencilBack` | no | `KernelStencilFaceState` |
| `stencilReadMask` | no | `number` |
| `stencilWriteMask` | no | `number` |

### KernelDirectClearDesc

- **Kind**: `interface`
- **Signature**: `interface KernelDirectClearDesc { colorTargets; depthTarget?; clearColor; clearDepth; clearValue; flush? }`

| Member | Required | Type |
|---|---|---|
| `colorTargets` | yes | `readonly TextureOrTempId[]` |
| `depthTarget` | no | `TextureId \| undefined` |
| `clearColor` | yes | `boolean` |
| `clearDepth` | yes | `boolean` |
| `clearValue` | yes | `readonly [number, number, number, number]` |
| `flush` | no | `boolean \| undefined` |

### KernelDirectCustomDrawDesc

- **Kind**: `interface`
- **Signature**: `interface KernelDirectCustomDrawDesc { colorTargets; depthTarget?; clearColorOp; clearDepthOp?; clearColor; viewport?; scissor?; shaderId, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `colorTargets` | yes | `readonly TextureOrTempId[]` |
| `depthTarget` | no | `TextureId \| undefined` |
| `clearColorOp` | yes | `'clear' \| 'load'` |
| `clearDepthOp` | no | `'clear' \| 'load' \| undefined` |
| `clearColor` | yes | `readonly [number, number, number, number]` |
| `viewport` | no | `readonly [number, number, number, number] \| undefined` |
| `scissor` | no | `readonly [number, number, number, number] \| undefined` |
| `shaderId` | yes | `ShaderProgramId` |
| `meshId` | yes | `MeshId` |
| `indexCount` | yes | `number` |
| `vertexCount` | yes | `number` |
| `isUint32Index` | yes | `boolean` |
| `firstIndex` | yes | `number` |
| `baseVertex` | yes | `number` |
| `firstVertex` | yes | `number` |
| `uniformSlot` | no | `number \| undefined` |
| `uniformBytes` | no | `Uint8Array \| undefined` |
| `textures` | yes | `readonly KernelDirectCustomDrawTexture[]` |
| `generateMips` | no | `boolean \| undefined` |
| `flush` | no | `boolean \| undefined` |

### KernelDirectCustomDrawTexture

- **Kind**: `interface`
- **Signature**: `interface KernelDirectCustomDrawTexture { slot; textureId; depthAspect?; cubeView?; samplerSlot?; samplerId? }`

| Member | Required | Type |
|---|---|---|
| `slot` | yes | `number` |
| `textureId` | yes | `TextureOrTempId` |
| `depthAspect` | no | `boolean \| undefined` |
| `cubeView` | no | `boolean \| undefined` |
| `samplerSlot` | no | `number \| undefined` |
| `samplerId` | no | `SamplerId \| undefined` |

### KernelDrawRenderersDesc

- **Kind**: `interface`
- **Signature**: `interface KernelDrawRenderersDesc { cullId; passTag; queueMin; queueMax; layerMask?; sortMode?; drawFlags?; viewUniformOffset?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `cullId` | yes | `CullId` |
| `passTag` | yes | `number` |
| `queueMin` | yes | `number` |
| `queueMax` | yes | `number` |
| `layerMask` | no | `number` |
| `sortMode` | no | `0 \| 1 \| 2 \| 3` |
| `drawFlags` | no | `number` |
| `viewUniformOffset` | no | `number` |
| `viewUniformLength` | no | `number` |
| `extraBindings` | no | `BindingSetId \| 0` |
| `overrideShader` | no | `ShaderProgramId \| 0` |
| `viewSlotMode` | no | `number` |
| `passAttachmentId` | no | `number` |

### kernelErr

- **Kind**: `function`
- **Signature**: `<T = never>(code: KernelErrorCode, owner: string, expected: string, hint: string, handle?: number) => Result<T, KernelError>`

### KernelError

- **Kind**: `class`
- **Signature**: `class KernelError`

### KernelErrorCode

- **Kind**: `type`
- **Signature**: `type KernelErrorCode = | 'kernel-disposed' | 'kernel-device-lost' | 'kernel-handle-invalid' | 'kernel-handle-stale-generation' | 'kernel-handle-already-destroyed' | 'kernel-protocol-version-mismatch'…`

### KernelGraphBufferHandle

- **Kind**: `interface`
- **Signature**: `interface KernelGraphBufferHandle { kind; id; name }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'graph-buffer'` |
| `id` | yes | `number` |
| `name` | yes | `string` |

### KernelGraphBufferUsage

- **Kind**: `type`
- **Signature**: `type KernelGraphBufferUsage = | 'uniform-read' | 'storage-read' | 'storage-read-write' | 'vertex-read' | 'index-read' | 'indirect-read' | 'copy-src' | 'copy-dst'`

### KernelGraphCache

- **Kind**: `class`
- **Signature**: `class KernelGraphCache { getOrCompile(), getOrCompileLazy(), stats(), invalidate() }`

### KernelGraphCacheStats

- **Kind**: `interface`
- **Signature**: `interface KernelGraphCacheStats { compilations; cacheHits; activeKey }`

| Member | Required | Type |
|---|---|---|
| `compilations` | yes | `number` |
| `cacheHits` | yes | `number` |
| `activeKey` | yes | `string \| undefined` |

### KernelGraphClearColor

- **Kind**: `type`
- **Signature**: `type KernelGraphClearColor = | readonly [number, number, number, number] | ((frame: Frame) => readonly [number, number, number, number])`

### KernelGraphColorAttachment

- **Kind**: `interface`
- **Signature**: `interface KernelGraphColorAttachment { target; resolveTarget?; mipLevel?; arrayLayer?; loadOp; storeOp?; clearColor? }`

| Member | Required | Type |
|---|---|---|
| `target` | yes | `KernelGraphTextureRef` |
| `resolveTarget` | no | `KernelGraphTextureRef` |
| `mipLevel` | no | `number \| ((frame: Frame) => number)` |
| `arrayLayer` | no | `number \| ((frame: Frame) => number)` |
| `loadOp` | yes | `KernelGraphLoadOp<Frame>` |
| `storeOp` | no | `KernelGraphColorStoreOp` |
| `clearColor` | no | `KernelGraphClearColor<Frame>` |

### KernelGraphColorStoreOp

- **Kind**: `type`
- **Signature**: `type KernelGraphColorStoreOp = 'store' | 'discard' | 'auto'`

### KernelGraphComputeEncoder

- **Kind**: `interface`
- **Signature**: `interface KernelGraphComputeEncoder { dispatch; dispatchIndirect }`
- **Summary**: Declarative compute pass encoder lowering directly into `FrameRecorder`.

| Member | Required | Type |
|---|---|---|
| `dispatch` | yes | `(shader: ShaderProgramId, bindings: BindingSetId \| 0, uniformOffset: number, uni…) => void` |
| `dispatchIndirect` | yes | `(shader: ShaderProgramId, bindings: BindingSetId \| 0, indirectBuffer: BufferId, …) => void` |

### KernelGraphComputePassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphComputePassDesc { textureReads?; textureWrites?; bufferReads?; bufferWrites?; when?; prepare?; encode }`

| Member | Required | Type |
|---|---|---|
| `textureReads` | no | `readonly KernelGraphTextureRef[]` |
| `textureWrites` | no | `readonly KernelGraphTextureRef[]` |
| `bufferReads` | no | `readonly KernelGraphBufferHandle[]` |
| `bufferWrites` | no | `readonly KernelGraphBufferHandle[]` |
| `when` | no | `(frame: Frame) => boolean` |
| `prepare` | no | `(frame: Frame, resources: KernelGraphFrameResources) => void` |
| `encode` | yes | `( pass: KernelGraphComputeEncoder, frame: Frame, resources: KernelGraphFrameResources, ) => void` |

### KernelGraphCopyBufferPassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphCopyBufferPassDesc { source; sourceOffset?; destination; destinationOffset?; byteLength; when? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `KernelGraphBufferHandle` |
| `sourceOffset` | no | `number` |
| `destination` | yes | `KernelGraphBufferHandle` |
| `destinationOffset` | no | `number` |
| `byteLength` | yes | `number` |
| `when` | no | `(frame: Frame) => boolean` |

### KernelGraphCopyTexturePassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphCopyTexturePassDesc { source; destination; width?; height?; depth?; when? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `KernelGraphTextureRef` |
| `destination` | yes | `KernelGraphTextureRef` |
| `width` | no | `number` |
| `height` | no | `number` |
| `depth` | no | `number` |
| `when` | no | `(frame: Frame) => boolean` |

### KernelGraphDependencyInfo

- **Kind**: `interface`
- **Signature**: `interface KernelGraphDependencyInfo { kind; resource; fromPass; toPass }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `KernelGraphDependencyKind` |
| `resource` | yes | `string` |
| `fromPass` | yes | `string` |
| `toPass` | yes | `string` |

### KernelGraphDependencyKind

- **Kind**: `type`
- **Signature**: `type KernelGraphDependencyKind = 'RAW' | 'WAR' | 'WAW'`

### KernelGraphDepthAttachment

- **Kind**: `interface`
- **Signature**: `interface KernelGraphDepthAttachment { target; loadOp?; storeOp?; readOnly?; clearDepth?; stencilLoadOp?; stencilStoreOp?; stencilReadOnly?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `target` | yes | `KernelGraphTextureRef` |
| `loadOp` | no | `KernelGraphLoadOp<Frame>` |
| `storeOp` | no | `'store' \| 'discard'` |
| `readOnly` | no | `boolean` |
| `clearDepth` | no | `number` |
| `stencilLoadOp` | no | `KernelGraphLoadOp<Frame>` |
| `stencilStoreOp` | no | `'store' \| 'discard'` |
| `stencilReadOnly` | no | `boolean` |
| `clearStencil` | no | `number` |

### KernelGraphExecuteOptions

- **Kind**: `interface`
- **Signature**: `interface KernelGraphExecuteOptions { frameId?; beforePasses? }`

| Member | Required | Type |
|---|---|---|
| `frameId` | no | `number` |
| `beforePasses` | no | `(frame: Frame, resources: KernelGraphFrameResources) => void` |

### KernelGraphFrameResources

- **Kind**: `interface`
- **Signature**: `interface KernelGraphFrameResources { texture; buffer; writeUniform; beginBindingSet; bindTexture }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `(ref: KernelGraphTextureRef) => TextureOrTempId` |
| `buffer` | yes | `(handle: KernelGraphBufferHandle) => BufferId` |
| `writeUniform` | yes | `(data: ArrayBufferView) => { readonly offset: number; readonly length: number }` |
| `beginBindingSet` | yes | `() => BindingSetBuilder` |
| `bindTexture` | yes | `(builder: BindingSetBuilder, slot: number, ref: KernelGraphTextureRef) => void` |

### KernelGraphLoadOp

- **Kind**: `type`
- **Signature**: `type KernelGraphLoadOp = 'clear' | 'load' | ((frame: Frame) => 'clear' | 'load')`

### KernelGraphNativeUiPassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphNativeUiPassDesc { backdrop; output }`
- **Summary**: Rasterizes native UI against the specified color before it is composited.

| Member | Required | Type |
|---|---|---|
| `backdrop` | yes | `KernelGraphTextureHandle` |
| `output` | yes | `KernelGraphTextureHandle` |

### KernelGraphPassInfo

- **Kind**: `interface`
- **Signature**: `interface KernelGraphPassInfo { name; kind; index; rasterBatch; autoDiscardedAttachments }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `kind` | yes | `KernelGraphPassKind` |
| `index` | yes | `number` |
| `rasterBatch` | yes | `number` |
| `autoDiscardedAttachments` | yes | `readonly string[]` |

### KernelGraphPassKind

- **Kind**: `type`
- **Signature**: `type KernelGraphPassKind = | 'raster' | 'compute' | 'copy-texture' | 'native-ui' | 'copy-buffer' | 'mipgen' | 'readback'`

### KernelGraphRasterEncoder

- **Kind**: `interface`
- **Signature**: `interface KernelGraphRasterEncoder { drawRenderers; drawFullscreen; drawMesh; setShaderPipeline; setPipeline; setBindGroup; setVertexBuffer; setIndexBuffer, … (+6) }`
- **Summary**: Declarative raster pass encoder lowering directly into `FrameRecorder` (zero JS heap allocs).

| Member | Required | Type |
|---|---|---|
| `drawRenderers` | yes | `(desc: KernelDrawRenderersDesc) => void` |
| `drawFullscreen` | yes | `(shader: ShaderProgramId, bindings?: BindingSetId \| 0, uniformOffset?: number, u…) => void` |
| `drawMesh` | yes | `(mesh: MeshId, material: MaterialId, transformUniformOffset: number, passTag?: n…) => void` |
| `setShaderPipeline` | yes | `(shader: ShaderProgramId, renderStateBits?: number, passAttachmentId?: number, v…) => void` |
| `setPipeline` | yes | `(pso: PipelineId) => void` |
| `setBindGroup` | yes | `(slot: number, bindingSet: BindingSetId, dynamicOffsets?: Uint32Array) => void` |
| `setVertexBuffer` | yes | `(slot: number, bufferOrMesh: BufferId \| MeshId, offsetBytes?: number) => void` |
| `setIndexBuffer` | yes | `(bufferOrMesh: BufferId \| MeshId, isUint32?: boolean, offsetBytes?: number) => void` |
| `draw` | yes | `(vertexCount: number, instanceCount?: number, firstVertex?: number, firstInstanc…) => void` |
| `drawIndexed` | yes | `(indexCount: number, instanceCount?: number, firstIndex?: number, baseVertex?: n…) => void` |
| `drawIndirect` | yes | `(indirectBuffer: BufferId, offsetBytes?: number) => void` |
| `setViewport` | yes | `(x: number, y: number, width: number, height: number, minDepth?: number, maxDept…) => void` |
| `setScissor` | yes | `(x: number, y: number, width: number, height: number) => void` |
| `setStencilReference` | yes | `(reference: number) => void` |

### KernelGraphRasterPassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphRasterPassDesc { colorAttachments; depthAttachment?; reads?; bufferReads?; when?; prepare?; encode }`

| Member | Required | Type |
|---|---|---|
| `colorAttachments` | yes | `readonly KernelGraphColorAttachment<Frame>[]` |
| `depthAttachment` | no | `KernelGraphDepthAttachment<Frame>` |
| `reads` | no | `readonly KernelGraphTextureRef[]` |
| `bufferReads` | no | `readonly KernelGraphBufferHandle[]` |
| `when` | no | `(frame: Frame) => boolean` |
| `prepare` | no | `(frame: Frame, resources: KernelGraphFrameResources) => void` |
| `encode` | yes | `( pass: KernelGraphRasterEncoder, frame: Frame, resources: KernelGraphFrameResources, ) => void` |

### KernelGraphReadbackPassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphReadbackPassDesc { source; ticketId; when? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `KernelGraphTextureRef` |
| `ticketId` | yes | `number \| ((frame: Frame) => number)` |
| `when` | no | `(frame: Frame) => boolean` |

### KernelGraphResourceInfo

- **Kind**: `interface`
- **Signature**: `interface KernelGraphResourceInfo { name; origin; format; width; height; sampleCount; mipLevelCount; arrayLayerCount, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `origin` | yes | `KernelGraphResourceOrigin` |
| `format` | yes | `GPUTextureFormat` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `sampleCount` | yes | `1 \| 4` |
| `mipLevelCount` | yes | `number` |
| `arrayLayerCount` | yes | `number` |
| `dimension` | no | `'2d' \| '3d'` |
| `derivedUsage` | yes | `number` |
| `firstPass` | yes | `number` |
| `lastPass` | yes | `number` |
| `estimatedBytes` | yes | `number` |

### KernelGraphResourceOrigin

- **Kind**: `type`
- **Signature**: `type KernelGraphResourceOrigin = 'transient' | 'imported' | 'surface'`

### KernelGraphTextureDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphTextureDesc { format; width?; height?; scale?; sampleCount?; mipLevelCount?; arrayLayerCount?; dimension?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `GPUTextureFormat` |
| `width` | no | `number` |
| `height` | no | `number` |
| `scale` | no | `number` |
| `sampleCount` | no | `1 \| 4` |
| `mipLevelCount` | no | `number` |
| `arrayLayerCount` | no | `number` |
| `dimension` | no | `'2d' \| '3d'` |
| `depth` | no | `number` |
| `colorDomain` | no | `number` |

### KernelGraphTextureHandle

- **Kind**: `interface`
- **Signature**: `interface KernelGraphTextureHandle { kind; id; name; origin; format }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'graph-texture'` |
| `id` | yes | `number` |
| `name` | yes | `string` |
| `origin` | yes | `KernelGraphResourceOrigin` |
| `format` | yes | `GPUTextureFormat` |

### KernelGraphTextureRef

- **Kind**: `type`
- **Signature**: `type KernelGraphTextureRef = KernelGraphTextureHandle | KernelGraphTextureViewHandle`

### KernelGraphTextureUsage

- **Kind**: `type`
- **Signature**: `type KernelGraphTextureUsage = | 'color-write' | 'depth-write' | 'depth-read' | 'sampled-read' | 'storage-write' | 'copy-src' | 'copy-dst'`

### KernelGraphTextureViewDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphTextureViewDesc { baseMipLevel?; mipLevelCount?; baseArrayLayer?; aspect? }`

| Member | Required | Type |
|---|---|---|
| `baseMipLevel` | no | `number` |
| `mipLevelCount` | no | `number` |
| `baseArrayLayer` | no | `number` |
| `aspect` | no | `'all' \| 'depth-only' \| 'stencil-only'` |

### KernelGraphTextureViewHandle

- **Kind**: `interface`
- **Signature**: `interface KernelGraphTextureViewHandle { kind; texture; baseMipLevel; mipLevelCount?; baseArrayLayer; aspect }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'graph-texture-view'` |
| `texture` | yes | `KernelGraphTextureHandle` |
| `baseMipLevel` | yes | `number` |
| `mipLevelCount` | no | `number` |
| `baseArrayLayer` | yes | `number` |
| `aspect` | yes | `'all' \| 'depth-only' \| 'stencil-only'` |

### kernelHandleGeneration

- **Kind**: `function`
- **Signature**: `(handle: number) => number`

### kernelHandleSlot

- **Kind**: `function`
- **Signature**: `(handle: number) => number`

### kernelMat4Invert

- **Kind**: `function`
- **Signature**: `(m: ArrayLike<number>, out: Float32Array) => Float32Array`
- **Summary**: Column-major 4x4 matrix inversion; a singular input writes identity to the first 16 elements.

### kernelMat4LookAt

- **Kind**: `function`
- **Signature**: `(eye: readonly [number, number, number], target: readonly [number, number, number], up: readonly [number, number, number], out: Float32Array) => Float32Array`
- **Summary**: Column-major right-handed look-at view matrix.

### kernelMat4Multiply

- **Kind**: `function`
- **Signature**: `(a: ArrayLike<number>, b: ArrayLike<number>, out: Float32Array) => Float32Array`
- **Summary**: Column-major 4x4 matrix multiply (`out = a * b`).

### kernelMat4Ortho

- **Kind**: `function`
- **Signature**: `(left: number, right: number, bottom: number, top: number, near: number, far: number, out: Float32Array) => Float32Array`
- **Summary**: Column-major WebGPU [0, 1] NDC orthographic projection matrix.

### kernelMat4Perspective

- **Kind**: `function`
- **Signature**: `(fovYRad: number, aspect: number, near: number, far: number, out: Float32Array) => Float32Array`
- **Summary**: Column-major WebGPU [0, 1] NDC perspective projection matrix.

### KernelMaterialDesc

- **Kind**: `interface`
- **Signature**: `interface KernelMaterialDesc { shaderProgramId; layoutFamilyId; renderStateBits; variantFlags?; queue?; baseColorTextureId?; normalTextureId?; metallicRoughnessTextureId?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `shaderProgramId` | yes | `ShaderProgramId` |
| `layoutFamilyId` | yes | `number` |
| `renderStateBits` | yes | `number` |
| `variantFlags` | no | `number` |
| `queue` | no | `number` |
| `baseColorTextureId` | no | `TextureId` |
| `normalTextureId` | no | `TextureId` |
| `metallicRoughnessTextureId` | no | `TextureId` |
| `emissiveTextureId` | no | `TextureId` |
| `occlusionTextureId` | no | `TextureId` |
| `samplerId` | no | `SamplerId` |
| `dynamicTextureIds` | no | `readonly DynamicTextureId[]` |
| `customBindings` | no | `readonly KernelCustomMaterialBinding[]` |
| `label` | no | `string` |

### KernelMeshDesc

- **Kind**: `interface`
- **Signature**: `interface KernelMeshDesc { vertexLayoutId; vertexCount; indexCount; isUint32Index?; topology?; submeshes?; label? }`

| Member | Required | Type |
|---|---|---|
| `vertexLayoutId` | yes | `number` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `isUint32Index` | no | `boolean` |
| `topology` | no | `number` |
| `submeshes` | no | `readonly KernelSubmeshDesc[]` |
| `label` | no | `string` |

### KernelOwnedAssetApi

- **Kind**: `interface`
- **Signature**: `interface KernelOwnedAssetApi { createMesh; updateMeshVertices?; updateMeshIndices?; updateMeshSubmeshes?; destroyMesh; createTexture; destroyTexture; createDynamicTexture, … (+11) }`
- **Summary**: Resources created and owned by the kernel, including native desktop devices.

| Member | Required | Type |
|---|---|---|
| `createMesh` | yes | `(desc: KernelMeshDesc, vertexBytes: Uint8Array, indexBytes?: Uint8Array) => Result<MeshId, KernelError>` |
| `updateMeshVertices` | no | `(id: MeshId, vertexBytes: Uint8Array) => Result<void, KernelError>` |
| `updateMeshIndices` | no | `(id: MeshId, indexBytes: Uint8Array, byteOffset?: number) => Result<void, KernelError>` |
| `updateMeshSubmeshes` | no | `(id: MeshId, submeshes: readonly KernelSubmeshDesc[]) => Result<void, KernelError>` |
| `destroyMesh` | yes | `(id: MeshId) => Result<void, KernelError>` |
| `createTexture` | yes | `(desc: KernelTextureDesc, initialBytes?: Uint8Array) => Result<TextureId, KernelError>` |
| `destroyTexture` | yes | `(id: TextureId) => Result<void, KernelError>` |
| `createDynamicTexture` | yes | `(desc: DynamicTextureDesc) => Result<DynamicTextureId, KernelError>` |
| `uploadDynamicTexture` | yes | `(id: DynamicTextureId, revision: number, width: number, height: number, source: …) => Result<boolean, KernelError>` |
| `destroyDynamicTexture` | yes | `(id: DynamicTextureId) => Result<void, KernelError>` |
| `createBuffer` | yes | `(desc: KernelBufferDesc, initialBytes?: Uint8Array) => Result<BufferId, KernelError>` |
| `writeBuffer` | yes | `(id: BufferId, offset: number, bytes: Uint8Array) => Result<void, KernelError>` |
| `destroyBuffer` | yes | `(id: BufferId) => Result<void, KernelError>` |
| `createSampler` | yes | `(desc: KernelSamplerDesc) => Result<SamplerId, KernelError>` |
| `destroySampler` | yes | `(id: SamplerId) => Result<void, KernelError>` |
| `registerShaderProgram` | yes | `(desc: KernelShaderProgramDesc) => Result<ShaderProgramId, KernelError>` |
| `destroyShaderProgram` | yes | `(id: ShaderProgramId) => Result<void, KernelError>` |
| `createMaterial` | yes | `(desc: KernelMaterialDesc, initialParamBytes: Uint8Array) => Result<MaterialId, KernelError>` |
| `destroyMaterial` | yes | `(id: MaterialId) => Result<void, KernelError>` |

### KernelPipelineTargets

- **Kind**: `interface`
- **Signature**: `interface KernelPipelineTargets { sceneColor; sceneDepth?; shadowMap?; ldrColor?; currentColor?; outputTarget; extras?; setCurrentColor?, … (+1) }`
- **Summary**: Named logical pipeline targets exposed to `KernelRenderFeature` authors.

| Member | Required | Type |
|---|---|---|
| `sceneColor` | yes | `KernelGraphTextureHandle` |
| `sceneDepth` | no | `KernelGraphTextureHandle` |
| `shadowMap` | no | `KernelGraphTextureHandle` |
| `ldrColor` | no | `KernelGraphTextureHandle` |
| `currentColor` | no | `KernelGraphTextureHandle` |
| `outputTarget` | yes | `KernelGraphTextureHandle` |
| `extras` | no | `Readonly<Record<string, KernelGraphTextureHandle>>` |
| `setCurrentColor` | no | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | no | `(name: string, handle: KernelGraphTextureHandle) => void` |

### KernelPrimitiveTopology

- **Kind**: `type`
- **Signature**: `type KernelPrimitiveTopology = | 'triangle-list' | 'triangle-strip' | 'line-list' | 'line-strip' | 'point-list'`

### KernelReadbackResult

- **Kind**: `interface`
- **Signature**: `interface KernelReadbackResult { width; height; format; pixels }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `GPUTextureFormat` |
| `pixels` | yes | `Uint8Array` |

### KernelRenderFeature

- **Kind**: `interface`
- **Signature**: `interface KernelRenderFeature { name; stage; dependencies?; enabled?; install }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `stage` | yes | `KernelRenderFeatureStage` |
| `dependencies` | no | `readonly string[]` |
| `enabled` | no | `boolean` |
| `install` | yes | `(builder: KernelRenderGraphBuilderLike<Frame>, targets: KernelPipelineTargets) => Result<void, KernelError>` |

### KernelRenderFeatureStage

- **Kind**: `type`
- **Signature**: `type KernelRenderFeatureStage = | 'before-shadow' | 'after-shadow' | 'environment' | 'before-scene' | 'before-opaque' | 'after-depth' | 'after-opaque' | 'before-medium' | 'before-transparent' | 'afte…`

### KernelRenderGraphBuilder

- **Kind**: `class`
- **Signature**: `class KernelRenderGraphBuilder { createTexture(), importTexture(), importSurface(), importBuffer(), view(), registerPassName(), addRasterPass(), addComputePass() }`

### KernelRenderGraphBuilderLike

- **Kind**: `interface`
- **Signature**: `interface KernelRenderGraphBuilderLike { createTexture; importTexture; importSurface; importBuffer; view; addRasterPass; addComputePass; addCopyTexturePass, … (+5) }`
- **Summary**: Structural interface implemented by `KernelRenderGraphBuilder<Frame>`.

| Member | Required | Type |
|---|---|---|
| `createTexture` | yes | `(name: string, desc: KernelGraphTextureDesc) => Result<KernelGraphTextureHandle, KernelError>` |
| `importTexture` | yes | `(name: string, desc: { readonly format: GPUTextureFormat; readonly width?: numbe…) => Result<KernelGraphTextureHandle, KernelError>` |
| `importSurface` | yes | `(name: string, desc: { readonly format: GPUTextureFormat }, resolve?: (frame: Fr…) => Result<KernelGraphTextureHandle, KernelError>` |
| `importBuffer` | yes | `(name: string, resolve: (frame: Frame) => BufferId) => Result<KernelGraphBufferHandle, KernelError>` |
| `view` | yes | `(texture: KernelGraphTextureHandle, desc: KernelGraphTextureViewDesc) => KernelGraphTextureViewHandle` |
| `addRasterPass` | yes | `(name: string, desc: KernelGraphRasterPassDesc<Frame>) => Result<void, KernelError>` |
| `addComputePass` | yes | `(name: string, desc: KernelGraphComputePassDesc<Frame>) => Result<void, KernelError>` |
| `addCopyTexturePass` | yes | `(name: string, desc: KernelGraphCopyTexturePassDesc<Frame>) => Result<void, KernelError>` |
| `addNativeUiPass` | yes | `(name: string, desc: KernelGraphNativeUiPassDesc) => Result<void, KernelError>` |
| `addCopyBufferPass` | yes | `(name: string, desc: KernelGraphCopyBufferPassDesc<Frame>) => Result<void, KernelError>` |
| `addMipGenPass` | yes | `(name: string, target: KernelGraphTextureHandle, when?: (frame: Frame) => boolean) => Result<void, KernelError>` |
| `addReadbackPass` | yes | `(name: string, desc: KernelGraphReadbackPassDesc<Frame>) => Result<void, KernelError>` |
| `installFeatures` | yes | `(stage: KernelRenderFeatureStage, features: readonly KernelRenderFeature<Frame>[…) => Result<void, KernelError>` |

### KernelRenderGraphCompileOptions

- **Kind**: `interface`
- **Signature**: `interface KernelRenderGraphCompileOptions { surfaceSize }`

| Member | Required | Type |
|---|---|---|
| `surfaceSize` | yes | `{ readonly width: number; readonly height: number }` |

### KernelRenderPassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelRenderPassDesc { labelId?; colorAttachments; depthAttachment? }`

| Member | Required | Type |
|---|---|---|
| `labelId` | no | `number` |
| `colorAttachments` | yes | `readonly KernelColorAttachmentDesc[]` |
| `depthAttachment` | no | `KernelDepthAttachmentDesc` |

### KernelRenderPipeline

- **Kind**: `interface`
- **Signature**: `interface KernelRenderPipeline { name; build }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `build` | yes | `(builder: KernelRenderGraphBuilderLike<Frame>, features: readonly KernelRenderFe…) => Result<void, KernelError>` |

### KernelResourceKey

- **Kind**: `type`
- **Signature**: `type KernelResourceKey = string | number`

### KernelSamplerDesc

- **Kind**: `interface`
- **Signature**: `interface KernelSamplerDesc { magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; compare?; maxAnisotropy?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `magFilter` | no | `GPUFilterMode` |
| `minFilter` | no | `GPUFilterMode` |
| `mipmapFilter` | no | `GPUMipmapFilterMode` |
| `addressModeU` | no | `GPUAddressMode` |
| `addressModeV` | no | `GPUAddressMode` |
| `addressModeW` | no | `GPUAddressMode` |
| `compare` | no | `GPUCompareFunction` |
| `maxAnisotropy` | no | `number` |
| `label` | no | `string` |

### KernelSceneMatrixPages

- **Kind**: `class`
- **Signature**: `class KernelSceneMatrixPages { add(), remove(), clear() }`
- **Summary**: Dense, bounded matrix pages.

### KernelSceneMatrixSlot

- **Kind**: `interface`
- **Signature**: `interface KernelSceneMatrixSlot { slot }`

| Member | Required | Type |
|---|---|---|
| `slot` | yes | `number` |

### KernelScenePublication

- **Kind**: `class`
- **Signature**: `class KernelScenePublication { begin(), lights(), reject(), retry(), accept(), clear() }`
- **Summary**: A receiver's last accepted FXK1 revision and quantized light table.

### KernelSceneSource

- **Kind**: `class`
- **Signature**: `class KernelSceneSource { scopeKey(), allocateObjectId(), releaseObjectId(), allocateSkinRange(), ensureMesh(), ensureTexture(), ensureMaterial(), ensureMaterialWithParams() }`
- **Summary**: Isolated scene partition bound to a shared `KernelStandardSceneRenderer`.

### KernelSceneSourceCommitOptions

- **Kind**: `interface`
- **Signature**: `interface KernelSceneSourceCommitOptions { elapsedSeconds?; deltaSeconds?; lights?; meta?; deferCommit? }`

| Member | Required | Type |
|---|---|---|
| `elapsedSeconds` | no | `number \| undefined` |
| `deltaSeconds` | no | `number \| undefined` |
| `lights` | no | `readonly KernelStandardLightInput[] \| undefined` |
| `meta` | no | `KernelSceneSourceSyncMeta \| undefined` |
| `deferCommit` | no | `boolean \| undefined` |

### KernelSceneSourceIncrementalInput

- **Kind**: `interface`
- **Signature**: `interface KernelSceneSourceIncrementalInput { upserts?; removedEntityIds?; dirtyTransformEntityIds?; dirtyTransformMatrices?; dirtyTransformCount?; lights?; elapsedSeconds?; deltaSeconds? }`

| Member | Required | Type |
|---|---|---|
| `upserts` | no | `readonly KernelStandardRenderObjectInput[] \| undefined` |
| `removedEntityIds` | no | `readonly number[] \| undefined` |
| `dirtyTransformEntityIds` | no | `ArrayLike<number> \| undefined` |
| `dirtyTransformMatrices` | no | `Float32Array \| undefined` |
| `dirtyTransformCount` | no | `number \| undefined` |
| `lights` | no | `readonly KernelStandardLightInput[] \| undefined` |
| `elapsedSeconds` | no | `number \| undefined` |
| `deltaSeconds` | no | `number \| undefined` |

### KernelSceneSourceSyncMeta

- **Kind**: `interface`
- **Signature**: `interface KernelSceneSourceSyncMeta { hasTransparent; skinnedObjectCount?; fallbackDraws?; shadowCastersChanged?; upserts?; dirtyTransforms?; removed? }`

| Member | Required | Type |
|---|---|---|
| `hasTransparent` | yes | `boolean` |
| `skinnedObjectCount` | no | `number \| undefined` |
| `fallbackDraws` | no | `readonly KernelUniformFallbackDraw[] \| undefined` |
| `shadowCastersChanged` | no | `boolean \| undefined` |
| `upserts` | no | `number \| undefined` |
| `dirtyTransforms` | no | `number \| undefined` |
| `removed` | no | `number \| undefined` |

### KernelShaderProgramDesc

- **Kind**: `interface`
- **Signature**: `interface KernelShaderProgramDesc { code; vertexEntryPoint?; fragmentEntryPoint?; computeEntryPoint?; layoutFamilyId; customMaterialLayout?; vertexBufferLayouts?; colorFormats?, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `vertexEntryPoint` | no | `string` |
| `fragmentEntryPoint` | no | `string` |
| `computeEntryPoint` | no | `string` |
| `layoutFamilyId` | yes | `number` |
| `customMaterialLayout` | no | `readonly KernelCustomMaterialLayoutEntry[]` |
| `vertexBufferLayouts` | no | `readonly GPUVertexBufferLayout[]` |
| `colorFormats` | no | `readonly GPUTextureFormat[]` |
| `colorTargets` | no | `readonly KernelColorTargetDesc[]` |
| `depthFormat` | no | `GPUTextureFormat` |
| `depthStencil` | no | `KernelDepthStencilDesc` |
| `sampleCount` | no | `1 \| 4` |
| `alphaToCoverage` | no | `boolean` |
| `blendMode` | no | `KernelBlendMode` |
| `blendState` | no | `GPUBlendState` |
| `cullMode` | no | `GPUCullMode` |
| `frontFace` | no | `GPUFrontFace` |
| `primitiveTopology` | no | `\| 'triangle-list' \| 'triangle-strip' \| 'line-list' \| 'line-strip' \| 'point-list'` |
| `label` | no | `string` |

### KernelStandardAoInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardAoInput { enabled; radius?; intensity?; samples? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `radius` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `samples` | no | `number \| undefined` |

### KernelStandardBloomInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardBloomInput { enabled; threshold?; intensity?; radius? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `threshold` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `radius` | no | `number \| undefined` |

### KernelStandardCameraInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardCameraInput { viewProj; view?; proj?; position; clearColor?; clearColorOp?; clearDepthOp?; exposure?, … (+17) }`

| Member | Required | Type |
|---|---|---|
| `viewProj` | yes | `Float32Array` |
| `view` | no | `Float32Array \| undefined` |
| `proj` | no | `Float32Array \| undefined` |
| `position` | yes | `readonly [number, number, number]` |
| `clearColor` | no | `readonly [number, number, number, number] \| undefined` |
| `clearColorOp` | no | `'clear' \| 'load' \| undefined` |
| `clearDepthOp` | no | `'clear' \| 'load' \| undefined` |
| `exposure` | no | `number \| undefined` |
| `tonemap` | no | `KernelTonemapMode \| undefined` |
| `cullMask` | no | `number \| undefined` |
| `viewport` | no | `readonly [number, number, number, number] \| undefined` |
| `scissor` | no | `readonly [number, number, number, number] \| undefined` |
| `clippingPlane` | no | `readonly [number, number, number, number] \| undefined` |
| `clippingPlane1` | no | `readonly [number, number, number, number] \| undefined` |
| `clipIntersection` | no | `boolean \| undefined` |
| `sampleCount` | no | `1 \| 4 \| undefined` |
| `ao` | no | `KernelStandardAoInput \| undefined` |
| `bloom` | no | `KernelStandardBloomInput \| undefined` |
| `fxaa` | no | `boolean \| undefined` |
| `vignette` | no | `KernelStandardVignetteInput \| undefined` |
| `outputEffects` | no | `KernelStandardOutputEffectsInput \| undefined` |
| `transparentQueueCount` | no | `number \| undefined` |
| `hasTransmission` | no | `boolean \| undefined` |
| `transmissionPreEnd` | no | `number \| undefined` |
| `transmissionBackEnd` | no | `number \| undefined` |

### KernelStandardCompositeFrameInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardCompositeFrameInput { hasTransparent?; skinnedObjectCount?; fallbackDraws? }`
- **Summary**: Frame input for multi-frontend composite frames where one or more `KernelSceneSource`s (e.g.

| Member | Required | Type |
|---|---|---|
| `hasTransparent` | no | `boolean \| undefined` |
| `skinnedObjectCount` | no | `number \| undefined` |
| `fallbackDraws` | no | `readonly KernelUniformFallbackDraw[] \| undefined` |

### KernelStandardCustomDraw

- **Kind**: `interface`
- **Signature**: `interface KernelStandardCustomDraw { shader; meshId; indexCount; vertexCount; isUint32Index; firstIndex; renderOrder?; baseVertex, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `shader` | yes | `ShaderProgramId` |
| `meshId` | yes | `MeshId` |
| `indexCount` | yes | `number` |
| `vertexCount` | yes | `number` |
| `isUint32Index` | yes | `boolean` |
| `firstIndex` | yes | `number` |
| `renderOrder` | no | `number \| undefined` |
| `baseVertex` | yes | `number` |
| `firstVertex` | yes | `number` |
| `instanceCount` | no | `number \| undefined` |
| `firstInstance` | no | `number \| undefined` |
| `instanceBufferId` | no | `BufferId \| undefined` |
| `renderStateBits` | no | `number \| undefined` |
| `vertexLayoutId` | no | `number \| undefined` |
| `uniformSlot` | no | `number \| undefined` |
| `uniformBytes` | no | `Uint8Array \| undefined` |
| `textures` | no | `readonly KernelStandardCustomDrawTexture[] \| undefined` |

### KernelStandardCustomDrawTexture

- **Kind**: `interface`
- **Signature**: `interface KernelStandardCustomDrawTexture { slot; textureId; samplerSlot?; samplerId?; depthAspect?; cubeView? }`
- **Summary**: Custom non-4BGL mesh draw executed inside the opaque or transparent pass (e.g., Three.js ShaderMaterial).

| Member | Required | Type |
|---|---|---|
| `slot` | yes | `number` |
| `textureId` | yes | `TextureOrTempId` |
| `samplerSlot` | no | `number \| undefined` |
| `samplerId` | no | `SamplerId \| undefined` |
| `depthAspect` | no | `boolean \| undefined` |
| `cubeView` | no | `boolean \| undefined` |

### KernelStandardCustomShaderOptions

- **Kind**: `interface`
- **Signature**: `interface KernelStandardCustomShaderOptions { vertexEntryPoint?; fragmentEntryPoint?; skinned?; blendMode?; blendState?; alphaToCoverage?; cullMode?; colorFormats?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `vertexEntryPoint` | no | `string \| undefined` |
| `fragmentEntryPoint` | no | `string \| undefined` |
| `skinned` | no | `boolean \| undefined` |
| `blendMode` | no | `\| 'alpha' \| 'premultiplied' \| 'additive' \| 'multiply' \| 'subtractive' \| undefined` |
| `blendState` | no | `GPUBlendState \| undefined` |
| `alphaToCoverage` | no | `boolean \| undefined` |
| `cullMode` | no | `'back' \| 'front' \| 'none' \| undefined` |
| `colorFormats` | no | `readonly GPUTextureFormat[] \| undefined` |
| `colorWrite` | no | `boolean \| undefined` |
| `depthStencil` | no | `KernelDepthStencilDesc \| undefined` |
| `primitiveTopology` | no | `KernelPrimitiveTopology \| undefined` |
| `customMaterialLayout` | no | `readonly KernelCustomMaterialLayoutEntry[] \| undefined` |
| `label` | no | `string \| undefined` |

### KernelStandardCustomShadowDraw

- **Kind**: `interface`
- **Signature**: `interface KernelStandardCustomShadowDraw { shader; meshId; indexCount; vertexCount; isUint32Index; firstIndex; baseVertex; firstVertex, … (+6) }`
- **Summary**: Custom non-4BGL mesh draw executed inside the shadow depth pass per cascade (e.g., instanced foliage).

| Member | Required | Type |
|---|---|---|
| `shader` | yes | `ShaderProgramId` |
| `meshId` | yes | `MeshId` |
| `indexCount` | yes | `number` |
| `vertexCount` | yes | `number` |
| `isUint32Index` | yes | `boolean` |
| `firstIndex` | yes | `number` |
| `baseVertex` | yes | `number` |
| `firstVertex` | yes | `number` |
| `instanceCount` | no | `number \| undefined` |
| `firstInstance` | no | `number \| undefined` |
| `instanceBufferId` | no | `BufferId \| undefined` |
| `worldMatrix` | yes | `ArrayLike<number>` |
| `params` | no | `readonly [number, number, number, number] \| undefined` |
| `textures` | no | `readonly KernelStandardCustomDrawTexture[] \| undefined` |

### KernelStandardExternalSceneFrameInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardExternalSceneFrameInput { hasTransparent; skinnedObjectCount?; fallbackDraws? }`
- **Summary**: Frame input for callers that already authored & committed `FXK1 SceneDelta` directly into the `RenderKernel` (e.g., `ThreeDirectSceneSink`), eliminating redundant object diffing.

| Member | Required | Type |
|---|---|---|
| `hasTransparent` | yes | `boolean` |
| `skinnedObjectCount` | no | `number \| undefined` |
| `fallbackDraws` | no | `readonly KernelUniformFallbackDraw[] \| undefined` |

### KernelStandardFogInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardFogInput { mode; color; density?; heightFalloff?; near?; far?; maxOpacity? }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `'none' \| 'exp' \| 'exp2' \| 'linear'` |
| `color` | yes | `readonly [number, number, number]` |
| `density` | no | `number \| undefined` |
| `heightFalloff` | no | `number \| undefined` |
| `near` | no | `number \| undefined` |
| `far` | no | `number \| undefined` |
| `maxOpacity` | no | `number \| undefined` |

### KernelStandardFrameInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardFrameInput { width; height; camera; elapsedSeconds?; deltaSeconds?; ambientColor?; skylight?; fog?, … (+28) }`

### KernelStandardGraphTopology

- **Kind**: `interface`
- **Signature**: `interface KernelStandardGraphTopology { hdrFormat; outputFormat; headless; hasExternalOutputTarget?; directTargetOutput?; outputColorFormats?; hasExternalDepthTarget?; hasBackgroundTexture?, … (+16) }`

| Member | Required | Type |
|---|---|---|
| `hdrFormat` | yes | `GPUTextureFormat` |
| `outputFormat` | yes | `GPUTextureFormat` |
| `headless` | yes | `boolean` |
| `hasExternalOutputTarget` | no | `boolean \| undefined` |
| `directTargetOutput` | no | `boolean \| undefined` |
| `outputColorFormats` | no | `readonly GPUTextureFormat[] \| undefined` |
| `hasExternalDepthTarget` | no | `boolean \| undefined` |
| `hasBackgroundTexture` | no | `boolean \| undefined` |
| `hasStencil` | no | `boolean \| undefined` |
| `hasTransmission` | no | `boolean \| undefined` |
| `supportsScene4Bgl` | yes | `boolean` |
| `hasShadowLight` | yes | `boolean` |
| `shadowAtlasDim` | yes | `number` |
| `shadowAtlasHeight` | no | `number \| undefined` |
| `hasSkybox` | yes | `boolean` |
| `hasTransparent` | yes | `boolean` |
| `sampleCount` | no | `1 \| 4 \| undefined` |
| `aoEnabled` | no | `boolean \| undefined` |
| `mrtGBuffer` | no | `boolean \| undefined` |
| `bloomEnabled` | yes | `boolean` |
| `fxaaEnabled` | yes | `boolean` |
| `hasDebugLines` | yes | `boolean` |
| `hasUiOverlay` | yes | `boolean` |
| `hasReadback` | yes | `boolean` |

### KernelStandardIncrementalFrameInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardIncrementalFrameInput { upserts?; removedEntityIds?; dirtyTransformEntityIds?; dirtyTransformMatrices?; dirtyTransformCount? }`
- **Summary**: Incremental frame delta input when the caller (e.g.

| Member | Required | Type |
|---|---|---|
| `upserts` | no | `readonly KernelStandardRenderObjectInput[] \| undefined` |
| `removedEntityIds` | no | `readonly number[] \| undefined` |
| `dirtyTransformEntityIds` | no | `ArrayLike<number> \| undefined` |
| `dirtyTransformMatrices` | no | `Float32Array \| undefined` |
| `dirtyTransformCount` | no | `number \| undefined` |

### KernelStandardLightInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardLightInput { id; kind; position?; direction?; rectHalfHeight?; color; intensity; range?, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |
| `kind` | yes | `'directional' \| 'point' \| 'spot' \| 'rect'` |
| `position` | no | `readonly [number, number, number] \| undefined` |
| `direction` | no | `readonly [number, number, number] \| undefined` |
| `rectHalfHeight` | no | `readonly [number, number, number, number] \| undefined` |
| `color` | yes | `readonly [number, number, number]` |
| `intensity` | yes | `number` |
| `range` | no | `number \| undefined` |
| `outerConeCos` | no | `number \| undefined` |
| `innerConeCos` | no | `number \| undefined` |
| `decay` | no | `number \| undefined` |
| `castShadow` | no | `boolean \| undefined` |
| `cascadeCount` | no | `number \| undefined` |
| `shadowNear` | no | `number \| undefined` |
| `shadowDistance` | no | `number \| undefined` |
| `shadowTarget` | no | `readonly [number, number, number] \| undefined` |
| `shadowViewProj` | no | `Float32Array \| undefined` |
| `shadowLayerMask` | no | `number \| undefined` |
| `shadowIntensity` | no | `number \| undefined` |

### KernelStandardMaterialCustomBinding

- **Kind**: `type`
- **Signature**: `type KernelStandardMaterialCustomBinding = | { readonly binding: number; readonly kind: 'texture'; readonly textureKey?: KernelResourceKey | undefined; readonly textureId?: TextureId | undefined; rea…`

### KernelStandardMaterialInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardMaterialInput { additive?; unlit?; fog?; vertexColors?; flatShading?; alphaHash?; alphaToCoverage?; premultipliedAlpha?, … (+14) }`

| Member | Required | Type |
|---|---|---|
| `additive` | no | `boolean \| undefined` |
| `unlit` | no | `boolean \| undefined` |
| `fog` | no | `boolean \| undefined` |
| `vertexColors` | no | `boolean \| undefined` |
| `flatShading` | no | `boolean \| undefined` |
| `alphaHash` | no | `boolean \| undefined` |
| `alphaToCoverage` | no | `boolean \| undefined` |
| `premultipliedAlpha` | no | `boolean \| undefined` |
| `noBlending` | no | `boolean \| undefined` |
| `depthWrite` | no | `boolean \| undefined` |
| `depthTest` | no | `boolean \| undefined` |
| `cullMode` | no | `'back' \| 'front' \| 'none' \| undefined` |
| `uvTransform` | no | `readonly [number, number, number, number, number, number] \| undefined` |
| `skinned` | no | `boolean \| undefined` |
| `primitiveTopology` | no | `KernelPrimitiveTopology \| undefined` |
| `samplerKey` | no | `KernelResourceKey \| undefined` |
| `flipYBaseColor` | no | `boolean \| undefined` |
| `customShaderKey` | no | `KernelResourceKey \| undefined` |
| `customShadowShaderKey` | no | `KernelResourceKey \| undefined` |
| `extraParams` | no | `Float32Array \| undefined` |
| `customBindings` | no | `readonly KernelStandardMaterialCustomBinding[] \| undefined` |
| `label` | no | `string \| undefined` |

### KernelStandardMeshInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardMeshInput { key; vertices; skinned?; vertexStrideFloats?; indices?; topology?; submeshes?; boundsMin?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `KernelResourceKey` |
| `vertices` | yes | `Float32Array` |
| `skinned` | no | `boolean \| undefined` |
| `vertexStrideFloats` | no | `number \| undefined` |
| `indices` | no | `Uint16Array \| Uint32Array \| undefined` |
| `topology` | no | `KernelPrimitiveTopology \| undefined` |
| `submeshes` | no | `readonly KernelStandardSubmeshInput[] \| undefined` |
| `boundsMin` | no | `readonly [number, number, number] \| undefined` |
| `boundsMax` | no | `readonly [number, number, number] \| undefined` |
| `label` | no | `string \| undefined` |

### KernelStandardOutputEffectsInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardOutputEffectsInput { temperature?; tint?; shadowTint?; saturation?; contrast?; vignetteIntensity?; vignetteRadius?; vignetteSoftness?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `temperature` | no | `number \| undefined` |
| `tint` | no | `number \| undefined` |
| `shadowTint` | no | `readonly [number, number, number] \| undefined` |
| `saturation` | no | `number \| undefined` |
| `contrast` | no | `number \| undefined` |
| `vignetteIntensity` | no | `number \| undefined` |
| `vignetteRadius` | no | `number \| undefined` |
| `vignetteSoftness` | no | `number \| undefined` |
| `vignetteColor` | no | `readonly [number, number, number] \| undefined` |
| `grainIntensity` | no | `number \| undefined` |
| `grainSize` | no | `number \| undefined` |
| `elapsedSeconds` | no | `number \| undefined` |

### KernelStandardPipelineFrame

- **Kind**: `interface`
- **Signature**: `interface KernelStandardPipelineFrame { width; height; camera; skybox; clearColor; viewUniformOffset; viewUniformLength; mainCullId, … (+64) }`
- **Summary**: Per-frame context passed to every built-in pass and installed `KernelRenderFeature`.

### KernelStandardPointShadowState

- **Kind**: `interface`
- **Signature**: `interface KernelStandardPointShadowState { lightIndex; baseSlot; position; near; far }`

| Member | Required | Type |
|---|---|---|
| `lightIndex` | yes | `number` |
| `baseSlot` | yes | `number` |
| `position` | yes | `readonly [number, number, number]` |
| `near` | yes | `number` |
| `far` | yes | `number` |

### KernelStandardRendererOptions

- **Kind**: `interface`
- **Signature**: `interface KernelStandardRendererOptions { shadowMapSize?; outputFormat?; hdrFormat?; headless?; defaultClearColor?; defaultAmbientColor?; uiOverlayAlphaMode?; retainForRecovery? }`

| Member | Required | Type |
|---|---|---|
| `shadowMapSize` | no | `number \| undefined` |
| `outputFormat` | no | `GPUTextureFormat \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `headless` | no | `boolean \| undefined` |
| `defaultClearColor` | no | `readonly [number, number, number, number] \| undefined` |
| `defaultAmbientColor` | no | `readonly [number, number, number] \| undefined` |
| `uiOverlayAlphaMode` | no | `'premultiplied' \| 'straight' \| undefined` |
| `retainForRecovery` | no | `boolean \| undefined` |

### KernelStandardRenderObjectInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardRenderObjectInput { worldMatrix; tint?; skinSlot?; skinKey?; skinInLocalSpace?; skinAffinePoint?; queue?; drawParams? }`

| Member | Required | Type |
|---|---|---|
| `worldMatrix` | yes | `Float32Array` |
| `tint` | no | `readonly [number, number, number, number] \| undefined` |
| `skinSlot` | no | `number \| undefined` |
| `skinKey` | no | `KernelResourceKey \| undefined` |
| `skinInLocalSpace` | no | `boolean \| undefined` |
| `skinAffinePoint` | no | `boolean \| undefined` |
| `queue` | no | `number \| undefined` |
| `drawParams` | no | `\| readonly [number, number, number, number, number, number, number, number] \| undefined` |

### KernelStandardSceneRenderer

- **Kind**: `class`
- **Signature**: `class KernelStandardSceneRenderer { create(), allocateRenderObjectId(), flushStagedSceneDelta(), createSceneSource(), getSceneSource(), listSceneSources(), allocateSkinRange(), releaseSkinRange() }`

### KernelStandardSceneStats

- **Kind**: `interface`
- **Signature**: `interface KernelStandardSceneStats { supportsScene4Bgl; graphCompilations; graphCacheHits; installedFeatureCount; objectCount; meshCount; materialCount; textureCount, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `supportsScene4Bgl` | yes | `boolean` |
| `graphCompilations` | yes | `number` |
| `graphCacheHits` | yes | `number` |
| `installedFeatureCount` | yes | `number` |
| `objectCount` | yes | `number` |
| `meshCount` | yes | `number` |
| `materialCount` | yes | `number` |
| `textureCount` | yes | `number` |
| `samplerCount` | yes | `number` |
| `framesSubmitted` | yes | `number` |
| `sceneRevision` | yes | `number` |
| `shadowCacheHits` | yes | `number` |
| `shadowCacheMisses` | yes | `number` |
| `lastDirtyTransformCount` | yes | `number` |
| `lastUpsertCount` | yes | `number` |
| `lastRemoveCount` | yes | `number` |

### KernelStandardShadowAtlasState

- **Kind**: `interface`
- **Signature**: `interface KernelStandardShadowAtlasState { textureId; cascadeCount; atlasDim; atlasWidth; atlasHeight; atlasCols; atlasRows; vps, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `textureId` | yes | `TextureId` |
| `cascadeCount` | yes | `number` |
| `atlasDim` | yes | `number` |
| `atlasWidth` | yes | `number` |
| `atlasHeight` | yes | `number` |
| `atlasCols` | yes | `number` |
| `atlasRows` | yes | `number` |
| `vps` | yes | `readonly Float32Array[]` |
| `pointShadow` | no | `KernelStandardPointShadowState \| undefined` |

### KernelStandardSkyboxInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardSkyboxInput { zenithColor; horizonColor; groundColor?; intensity? }`

| Member | Required | Type |
|---|---|---|
| `zenithColor` | yes | `readonly [number, number, number]` |
| `horizonColor` | yes | `readonly [number, number, number]` |
| `groundColor` | no | `readonly [number, number, number] \| undefined` |
| `intensity` | no | `number \| undefined` |

### KernelStandardSkylightInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardSkylightInput { skyColor; groundColor?; intensity?; direction? }`

| Member | Required | Type |
|---|---|---|
| `skyColor` | yes | `readonly [number, number, number]` |
| `groundColor` | no | `readonly [number, number, number] \| undefined` |
| `intensity` | no | `number \| undefined` |
| `direction` | no | `readonly [number, number, number] \| undefined` |

### KernelStandardSubmeshInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardSubmeshInput { firstIndex?; indexCount?; baseVertex?; firstVertex?; vertexCount? }`

| Member | Required | Type |
|---|---|---|
| `firstIndex` | no | `number \| undefined` |
| `indexCount` | no | `number \| undefined` |
| `baseVertex` | no | `number \| undefined` |
| `firstVertex` | no | `number \| undefined` |
| `vertexCount` | no | `number \| undefined` |

### KernelStandardTextureInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardTextureInput { key; width; height; rgbaBytes?; data?; format?; srgb?; mipLevelCount?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `KernelResourceKey` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `rgbaBytes` | no | `Uint8Array \| undefined` |
| `data` | no | `ArrayBufferView \| undefined` |
| `format` | no | `TextureFormatCode \| GPUTextureFormat \| undefined` |
| `srgb` | no | `boolean \| undefined` |
| `mipLevelCount` | no | `number \| undefined` |
| `arrayLayerCount` | no | `number \| undefined` |
| `generateMips` | no | `boolean \| undefined` |
| `label` | no | `string \| undefined` |

### KernelStandardVignetteInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardVignetteInput { enabled; intensity?; smoothness? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `intensity` | no | `number \| undefined` |
| `smoothness` | no | `number \| undefined` |

### KernelStandardWitnessFrameResult

- **Kind**: `interface`
- **Signature**: `interface KernelStandardWitnessFrameResult { receipt; image }`

| Member | Required | Type |
|---|---|---|
| `receipt` | yes | `FrameSubmitReceipt` |
| `image` | yes | `KernelReadbackResult` |

### KernelStencilFaceState

- **Kind**: `interface`
- **Signature**: `interface KernelStencilFaceState { compare?; failOp?; depthFailOp?; passOp? }`

| Member | Required | Type |
|---|---|---|
| `compare` | no | `GPUCompareFunction` |
| `failOp` | no | `GPUStencilOperation` |
| `depthFailOp` | no | `GPUStencilOperation` |
| `passOp` | no | `GPUStencilOperation` |

### KernelSubmeshDesc

- **Kind**: `interface`
- **Signature**: `interface KernelSubmeshDesc { firstIndex?; indexCount?; baseVertex?; firstVertex?; vertexCount? }`

| Member | Required | Type |
|---|---|---|
| `firstIndex` | no | `number` |
| `indexCount` | no | `number` |
| `baseVertex` | no | `number` |
| `firstVertex` | no | `number` |
| `vertexCount` | no | `number` |

### KernelSurfaceMaterialInput

- **Kind**: `interface`
- **Signature**: `interface KernelSurfaceMaterialInput { key; baseColor; roughness?; metallic?; emissive?; normalScale?; normalScaleY?; occlusionStrength?, … (+24) }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `KernelResourceKey` |
| `baseColor` | yes | `readonly [number, number, number, number]` |
| `roughness` | no | `number \| undefined` |
| `metallic` | no | `number \| undefined` |
| `emissive` | no | `readonly [number, number, number] \| undefined` |
| `normalScale` | no | `number \| undefined` |
| `normalScaleY` | no | `number \| undefined` |
| `occlusionStrength` | no | `number \| undefined` |
| `envMapIntensity` | no | `number \| undefined` |
| `clearcoat` | no | `number \| undefined` |
| `clearcoatRoughness` | no | `number \| undefined` |
| `sheen` | no | `number \| undefined` |
| `sheenColor` | no | `readonly [number, number, number] \| undefined` |
| `sheenRoughness` | no | `number \| undefined` |
| `ior` | no | `number \| undefined` |
| `transmission` | no | `number \| undefined` |
| `anisotropy` | no | `number \| undefined` |
| `anisotropyRotation` | no | `number \| undefined` |
| `specularIntensity` | no | `number \| undefined` |
| `alphaMode` | no | `'opaque' \| 'mask' \| 'blend' \| undefined` |
| `alphaCutoff` | no | `number \| undefined` |
| `queue` | no | `number \| undefined` |
| `transparent` | no | `boolean \| undefined` |
| `doubleSided` | no | `boolean \| undefined` |
| `baseColorTextureKey` | no | `KernelResourceKey \| undefined` |
| `normalTextureKey` | no | `KernelResourceKey \| undefined` |
| `metallicRoughnessTextureKey` | no | `KernelResourceKey \| undefined` |
| `emissiveTextureKey` | no | `KernelResourceKey \| undefined` |
| `occlusionTextureKey` | no | `KernelResourceKey \| undefined` |
| `customShaderKey` | no | `KernelResourceKey \| undefined` |
| `customShadowShaderKey` | no | `KernelResourceKey \| undefined` |
| `label` | no | `string \| undefined` |

### KernelTextureDesc

- **Kind**: `interface`
- **Signature**: `interface KernelTextureDesc { width; height; format; usage?; mipLevelCount?; arrayLayerCount?; sampleCount?; dimension?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `TextureFormatCode` |
| `usage` | no | `number` |
| `mipLevelCount` | no | `number` |
| `arrayLayerCount` | no | `number` |
| `sampleCount` | no | `1 \| 4` |
| `dimension` | no | `'2d' \| '3d'` |
| `label` | no | `string` |

### KernelTextureViewSubresource

- **Kind**: `interface`
- **Signature**: `interface KernelTextureViewSubresource { baseMipLevel?; mipLevelCount?; baseArrayLayer?; aspect?; dimension? }`

| Member | Required | Type |
|---|---|---|
| `baseMipLevel` | no | `number` |
| `mipLevelCount` | no | `number` |
| `baseArrayLayer` | no | `number` |
| `aspect` | no | `'all' \| 'depth-only' \| 'stencil-only'` |
| `dimension` | no | `'2d' \| 'cube'` |

### KernelTonemapMode

- **Kind**: `type`
- **Signature**: `type KernelTonemapMode = 'aces' | 'agx' | 'reinhard' | 'neutral' | 'none'`
- **Summary**: Closed output-transform tone curve vocabulary aligned with `@forgeax/engine-render`.

### KernelUniformFallbackDraw

- **Kind**: `interface`
- **Signature**: `interface KernelUniformFallbackDraw { layerMask?; entityOrder?; meshId; indexCount; vertexCount; isUint32Index; firstIndex; baseVertex, … (+35) }`
- **Summary**: Resolved draw item used on the WebGL2 / GLES uniform-buffer fallback path (when `supportsScene4Bgl == false`).

### KernelVisibleLightSummary

- **Kind**: `interface`
- **Signature**: `interface KernelVisibleLightSummary { lightId; kind; castShadow; cascadeCount; screenCoverage }`

| Member | Required | Type |
|---|---|---|
| `lightId` | yes | `LightId` |
| `kind` | yes | `0 \| 1 \| 2` |
| `castShadow` | yes | `boolean` |
| `cascadeCount` | yes | `number` |
| `screenCoverage` | yes | `number` |

### LAYOUT_FAMILY_SCENE_4BGL

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Explicit fixed 4-BGL scene layout family (`[view, material, scene-objects+lights, instance-rows]`).

### LIGHT_KIND_DIRECTIONAL

- **Kind**: `const`
- **Signature**: `0`

### LIGHT_KIND_POINT

- **Kind**: `const`
- **Signature**: `1`

### LIGHT_KIND_RECT

- **Kind**: `const`
- **Signature**: `3`

### LIGHT_KIND_SPOT

- **Kind**: `const`
- **Signature**: `2`

### LIGHT_RECORD_WORDS

- **Kind**: `const`
- **Signature**: `16`

### LightId

- **Kind**: `type`
- **Signature**: `type LightId = number & { readonly __kernelBrand: 'LightId' }`

### LightInput

- **Kind**: `interface`
- **Signature**: `interface LightInput { lightId; kind; castShadow; cascadeCount?; layerMask?; range?; position; intensity, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `lightId` | yes | `LightId` |
| `kind` | yes | `0 \| 1 \| 2` |
| `castShadow` | yes | `boolean` |
| `cascadeCount` | no | `number` |
| `layerMask` | no | `number` |
| `range` | no | `number` |
| `position` | yes | `readonly [number, number, number]` |
| `intensity` | yes | `number` |
| `direction` | yes | `readonly [number, number, number]` |
| `outerConeCos` | no | `number` |
| `color` | yes | `readonly [number, number, number]` |

### LOAD_OP_CLEAR

- **Kind**: `const`
- **Signature**: `0`

### LOAD_OP_LOAD

- **Kind**: `const`
- **Signature**: `1`

### loadRenderKernelWasm

- **Kind**: `function`
- **Signature**: `(wasmBytes?: BufferSource) => Promise<Result<WasmKernelModule, KernelError>>`
- **Summary**: Loads and initializes the lightweight pure-compute Rust WASM module (Node + Browser + Worker safe).

### makeTempTextureHandle

- **Kind**: `function`
- **Signature**: `(localId: number) => TempTextureId`

### MaterialId

- **Kind**: `type`
- **Signature**: `type MaterialId = number & { readonly __kernelBrand: 'MaterialId' }`

### MAX_BOUNDED_VOLUMETRIC_MEDIA

- **Kind**: `const`
- **Signature**: `4`

### MeshId

- **Kind**: `type`
- **Signature**: `type MeshId = number & { readonly __kernelBrand: 'MeshId' }`

### MutableKernelPipelineTargets

- **Kind**: `interface`
- **Signature**: `interface MutableKernelPipelineTargets { sceneColor; sceneDepth?; shadowMap?; ldrColor?; currentColor; outputTarget; extras; setCurrentColor, … (+1) }`
- **Summary**: Mutable pipeline target carrier constructed by pipeline builders for ping-pong handoff.

| Member | Required | Type |
|---|---|---|
| `sceneColor` | yes | `KernelGraphTextureHandle` |
| `sceneDepth` | no | `KernelGraphTextureHandle` |
| `shadowMap` | no | `KernelGraphTextureHandle` |
| `ldrColor` | no | `KernelGraphTextureHandle` |
| `currentColor` | yes | `KernelGraphTextureHandle` |
| `outputTarget` | yes | `KernelGraphTextureHandle` |
| `extras` | yes | `Record<string, KernelGraphTextureHandle>` |
| `setCurrentColor` | yes | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | yes | `(name: string, handle: KernelGraphTextureHandle) => void` |

### nextKernelGeneration

- **Kind**: `function`
- **Signature**: `(generation: number) => number`

### OBJ_FLAG_CAST_SHADOW

- **Kind**: `const`
- **Signature**: `number`

### OBJ_FLAG_FRUSTUM_CULLED

- **Kind**: `const`
- **Signature**: `number`

### OBJ_FLAG_GPU_DRIVEN

- **Kind**: `const`
- **Signature**: `number`

### OBJ_FLAG_MASKED

- **Kind**: `const`
- **Signature**: `number`

### OBJ_FLAG_RECEIVE_SHADOW

- **Kind**: `const`
- **Signature**: `number`

### OBJ_FLAG_TRANSPARENT

- **Kind**: `const`
- **Signature**: `number`

### OBJ_FLAG_VISIBLE

- **Kind**: `const`
- **Signature**: `number`

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### OP_REMOVE_OBJECTS

- **Kind**: `const`
- **Signature**: `2`

### OP_SET_DRAW_PARAMS

- **Kind**: `const`
- **Signature**: `5`

### OP_SET_ENVIRONMENT

- **Kind**: `const`
- **Signature**: `9`

### OP_SET_INSTANCES

- **Kind**: `const`
- **Signature**: `10`

### OP_SET_LIGHTS

- **Kind**: `const`
- **Signature**: `8`

### OP_SET_SKIN_JOINTS

- **Kind**: `const`
- **Signature**: `4`

### OP_SET_TRANSFORMS

- **Kind**: `const`
- **Signature**: `3`

### OP_UPDATE_MATERIAL_BINDINGS

- **Kind**: `const`
- **Signature**: `7`

### OP_UPDATE_MATERIAL_PARAMS

- **Kind**: `const`
- **Signature**: `6`

### OP_UPSERT_OBJECTS

- **Kind**: `const`
- **Signature**: `1`

### packKernelHandle

- **Kind**: `function`
- **Signature**: `(slot: number, generation: number) => number`

### packKernelMeshChannels

- **Kind**: `function`
- **Signature**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined) => { readonly vertices: Float32Array; readon…`

### packKernelMeshVertices

- **Kind**: `function`
- **Signature**: `(positions: ArrayLike<number>, normals?: ArrayLike<number> | undefined, uvs?: ArrayLike<number> | undefined, tangents?: ArrayLike<number> | undefined) => Float32Array`
- **Summary**: Packs separate position/normal/uv/tangent streams into 12-float (48B) standard kernel vertices.

### packKernelSkinnedMeshChannels

- **Kind**: `function`
- **Signature**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined, skinIndices?: DesktopVertexInput | undefined…`

### packPsoKeyInto

- **Kind**: `function`
- **Signature**: `(out: Uint32Array, offset: number, shaderProgramId: number, vertexLayoutId: number, passAttachmentId: number, passTag: number, layoutFamilyId: number, renderStateBits: number, variantFlags: number) =…`
- **Summary**: Packs the 128-bit integer PSO key identically to Rust `PsoKey::pack`: lo = (shaderProgramId:24 << 40) | (vertexLayoutId:16 << 24) | (passAttachmentId:16 << 8) | passTag:8 hi = (layoutFamilyId:16 << 48

### packTextureBindingSubresource

- **Kind**: `function`
- **Signature**: `(view?: KernelTextureViewSubresource) => number`

### parseKernelErrorCode

- **Kind**: `function`
- **Signature**: `(raw: unknown) => KernelErrorCode`

### PASS_TAG_CUSTOM

- **Kind**: `const`
- **Signature**: `16`

### PASS_TAG_DEPTH_PREPASS

- **Kind**: `const`
- **Signature**: `3`

### PASS_TAG_FORWARD_OPAQUE

- **Kind**: `const`
- **Signature**: `0`

### PASS_TAG_FORWARD_TRANSPARENT

- **Kind**: `const`
- **Signature**: `1`

### PASS_TAG_GBUFFER

- **Kind**: `const`
- **Signature**: `4`

### PASS_TAG_SHADOW_DEPTH

- **Kind**: `const`
- **Signature**: `2`

### PASS_TAG_VELOCITY

- **Kind**: `const`
- **Signature**: `5`

### PHYS_BEGIN_COMPUTE_PASS

- **Kind**: `const`
- **Signature**: `140`

### PHYS_BEGIN_RENDER_PASS

- **Kind**: `const`
- **Signature**: `131`

### PHYS_COPY_BUFFER

- **Kind**: `const`
- **Signature**: `145`

### PHYS_COPY_TEXTURE

- **Kind**: `const`
- **Signature**: `144`

### PHYS_DEF_BINDING_SET

- **Kind**: `const`
- **Signature**: `150`

### PHYS_DISPATCH

- **Kind**: `const`
- **Signature**: `141`

### PHYS_DISPATCH_INDIRECT

- **Kind**: `const`
- **Signature**: `142`

### PHYS_DRAW

- **Kind**: `const`
- **Signature**: `136`

### PHYS_DRAW_FULLSCREEN

- **Kind**: `const`
- **Signature**: `149`

### PHYS_DRAW_INDEXED

- **Kind**: `const`
- **Signature**: `137`

### PHYS_DRAW_INDIRECT

- **Kind**: `const`
- **Signature**: `138`

### PHYS_END_COMPUTE_PASS

- **Kind**: `const`
- **Signature**: `143`

### PHYS_END_RENDER_PASS

- **Kind**: `const`
- **Signature**: `139`

### PHYS_ENSURE_POOL_TEX

- **Kind**: `const`
- **Signature**: `129`

### PHYS_GENERATE_MIPS

- **Kind**: `const`
- **Signature**: `146`

### PHYS_RASTER_NATIVE_UI

- **Kind**: `const`
- **Signature**: `154`

### PHYS_REQUEST_READBACK

- **Kind**: `const`
- **Signature**: `147`

### PHYS_RETIRE_POOL_TEX

- **Kind**: `const`
- **Signature**: `130`

### PHYS_SET_BIND_GROUP

- **Kind**: `const`
- **Signature**: `133`

### PHYS_SET_IB

- **Kind**: `const`
- **Signature**: `135`

### PHYS_SET_PSO

- **Kind**: `const`
- **Signature**: `132`

### PHYS_SET_SCISSOR

- **Kind**: `const`
- **Signature**: `152`

### PHYS_SET_STENCIL_REF

- **Kind**: `const`
- **Signature**: `153`

### PHYS_SET_VB

- **Kind**: `const`
- **Signature**: `134`

### PHYS_SET_VIEWPORT

- **Kind**: `const`
- **Signature**: `151`

### PHYS_UPLOAD_GPU_SCENE

- **Kind**: `const`
- **Signature**: `148`

### PipelineId

- **Kind**: `type`
- **Signature**: `type PipelineId = number & { readonly __kernelBrand: 'PipelineId' }`

### PrefilteredEnvCubemapResult

- **Kind**: `interface`
- **Signature**: `interface PrefilteredEnvCubemapResult { faceSize; mipCount; data }`

| Member | Required | Type |
|---|---|---|
| `faceSize` | yes | `number` |
| `mipCount` | yes | `number` |
| `data` | yes | `Uint8Array` |

### prefilterEnvironmentCubemapRgb32f

- **Kind**: `function`
- **Signature**: `(baseRgb32f: Float32Array, faceSize: number) => PrefilteredEnvCubemapResult`
- **Summary**: Prefilters a base 6-face linear RGB Float32 cubemap (3 floats/texel, `+X, -X, +Y, -Y, +Z, -Z`) directly into a packed multi-mip RGBA16F PMREM cubemap without an intermediate FP16 round-trip.

### prefilterEnvironmentCubemapRgba16f

- **Kind**: `function`
- **Signature**: `(baseRgba16fBytes: Uint8Array | Uint16Array, faceSize: number) => PrefilteredEnvCubemapResult`
- **Summary**: Prefilters a base 6-face RGBA16F cubemap into a packed multi-mip PMREM cubemap: - mip 0 ..

### psoKeyBigInt

- **Kind**: `function`
- **Signature**: `(w0: number, w1: number, w2: number, w3: number) => bigint`

### PsoKeyWords

- **Kind**: `interface`
- **Signature**: `interface PsoKeyWords { w0; w1; w2; w3 }`

| Member | Required | Type |
|---|---|---|
| `w0` | yes | `number` |
| `w1` | yes | `number` |
| `w2` | yes | `number` |
| `w3` | yes | `number` |

### PsoStatus

- **Kind**: `type`
- **Signature**: `type PsoStatus = 'ready' | 'compiling' | 'failed'`

### PsoTableEntry

- **Kind**: `interface`
- **Signature**: `interface PsoTableEntry { slotId; status; w0; w1; w2; w3 }`

| Member | Required | Type |
|---|---|---|
| `slotId` | yes | `number` |
| `status` | yes | `PsoStatus` |
| `w0` | yes | `number` |
| `w1` | yes | `number` |
| `w2` | yes | `number` |
| `w3` | yes | `number` |

### RawWasmWgpuKernel

- **Kind**: `interface`
- **Signature**: `interface RawWasmWgpuKernel { free; set_capture_resolved; supports_scene_4bgl; gpu_memory_bytes; create_mesh; set_mesh_submeshes?; update_mesh_vertices?; destroy_mesh, … (+34) }`

### RENDER_STATE_ADDITIVE_BLEND

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_ALPHA_BLEND

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_CULL_BACK

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_CULL_FRONT

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_CULL_NONE

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_DEPTH_ALWAYS

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_DEPTH_GREATER_EQUAL

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_DEPTH_LESS

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_DEPTH_LESS_EQUAL

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_DEPTH_WRITE

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Render-state bitmask flags decoded by native wgpu PSO compilation.

### RenderKernel

- **Kind**: `interface`
- **Signature**: `interface RenderKernel { backendKind; mode; caps; device; assets; beginSceneDelta; commitSceneDelta; getPoolTexture, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `backendKind` | yes | `KernelBackendKind` |
| `mode` | yes | `KernelBackendMode` |
| `caps` | yes | `Readonly<RhiCaps>` |
| `device` | yes | `RhiDevice` |
| `assets` | yes | `KernelAssetApi` |
| `beginSceneDelta` | yes | `(minBytes?: number) => SceneDeltaWriter` |
| `commitSceneDelta` | yes | `(writer: SceneDeltaWriter) => Result<number, KernelError>` |
| `getPoolTexture` | yes | `(poolSlotId: number) => Texture \| undefined` |
| `dispose` | yes | `() => void` |

### RenderKernelExecutionTarget

- **Kind**: `interface`
- **Signature**: `interface RenderKernelExecutionTarget { backendKind; assets?; supportsScene4Bgl?; getWindowPhysicalSize?; beginSceneDelta?; commitSceneDelta?; beginFrame; cull, … (+11) }`
- **Summary**: Minimal cross-backend kernel execution surface shared by WebGPU/Dawn (`WasmRenderKernel`), Browser WebGL2 WASM closure (`WasmWgpuRenderKernel`), and Desktop Native (`NativeRenderKernel`).

| Member | Required | Type |
|---|---|---|
| `backendKind` | yes | `KernelBackendKind` |
| `assets` | no | `Partial<KernelAssetApi>` |
| `supportsScene4Bgl` | no | `boolean \| (() => boolean)` |
| `getWindowPhysicalSize` | no | `() => Result<readonly [number, number], KernelError>` |
| `beginSceneDelta` | no | `(minBytes?: number) => SceneDeltaWriter` |
| `commitSceneDelta` | no | `(writer: SceneDeltaWriter) => Result<number, KernelError>` |
| `beginFrame` | yes | `(frameId: number, surfaceWidth: number, surfaceHeight: number) => Result<FrameRecorder, KernelError>` |
| `cull` | yes | `(params: KernelCullParams) => Result<KernelCullSummary, KernelError>` |
| `submitFrame` | yes | `(recorder: FrameRecorder) => Result<FrameSubmitReceipt, KernelError>` |
| `preparePipelinedRecorder` | no | `(frameId: number, surfaceWidth: number, surfaceHeight: number) => FrameRecorder` |
| `submitPipelinedFrameAsync` | no | `(recorder: FrameRecorder, payload?: { readonly delta?: SceneDeltaWriter \| undefi…) => Result<number, KernelError>` |
| `readbackTicket` | no | `(ticketId: number) => Promise<Result<KernelReadbackResult, KernelError>>` |
| `readbackTicketSync` | no | `(ticketId: number) => Result<KernelReadbackResult, KernelError>` |
| `recoverDevice` | no | `() => Result<number, KernelError>` |
| `flush` | no | `() => Result<void, KernelError>` |
| `trimPoolTextures` | no | `() => Result<number, KernelError>` |
| `executeDirectCustomDraw` | no | `(desc: KernelDirectCustomDrawDesc) => Result<void, KernelError>` |
| `executeDirectClear` | no | `(desc: KernelDirectClearDesc) => Result<void, KernelError>` |
| `flushDeferredCommands` | no | `() => Result<void, KernelError>` |

### RenderKernelHotPath

- **Kind**: `interface`
- **Signature**: `interface RenderKernelHotPath { mode; ensureCapacity; borrowCullBuffers; runTransformAndCull; getComputedWorldAabbs; borrowWorldAabbCullBuffers; runCullWorldAabbs; borrowSortBuffers, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `KernelBackendMode` |
| `ensureCapacity` | yes | `(count: number) => void` |
| `borrowCullBuffers` | yes | `(count: number) => HotPathCullBuffers` |
| `runTransformAndCull` | yes | `(count: number, cameraLayerMask: number, shadowCasterOnly: boolean, writeWorldAa…) => Uint32Array` |
| `getComputedWorldAabbs` | yes | `(count: number) => Float32Array` |
| `borrowWorldAabbCullBuffers` | yes | `(count: number, cameraCount: number) => HotPathWorldAabbCullBuffers` |
| `runCullWorldAabbs` | yes | `(count: number, cameraCount: number) => { readonly bits: Uint32Array; readonly visibleCount: number…` |
| `borrowSortBuffers` | yes | `(count: number) => HotPathSortBuffers` |
| `runSortTransparent` | yes | `(count: number, eyeX: number, eyeY: number, eyeZ: number) => Uint32Array` |
| `dispose` | yes | `() => void` |

### RenderObjectId

- **Kind**: `type`
- **Signature**: `type RenderObjectId = number & { readonly __kernelBrand: 'RenderObjectId' }`

### Result

- **Kind**: `type`
- **Signature**: `type Result = ResultOk<T> | ResultErr<E>`
- **Summary**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### RhiPhysicalExecutor

- **Kind**: `class`
- **Signature**: `class RhiPhysicalExecutor { ensureSceneObjectsCapacity(), uploadSceneObjectsRange(), uploadSceneObjects(), uploadSceneLights(), uploadSkinJoints(), uploadInstanceRows(), updateMaterialParams(), registerExternalSurface() }`
- **Summary**: Owns physical `@forgeax/engine-rhi` handles indexed by kernel `u32` IDs and executes resolved `PHYS_*` streams from `WasmRenderKernel`.

### SamplerId

- **Kind**: `type`
- **Signature**: `type SamplerId = number & { readonly __kernelBrand: 'SamplerId' }`

### SCENE_DELTA_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `64`

### SCENE_DELTA_MAGIC

- **Kind**: `const`
- **Signature**: `1180191537`

### SCENE_DELTA_VERSION

- **Kind**: `const`
- **Signature**: `1`

### SceneDeltaWriter

- **Kind**: `class`
- **Signature**: `class SceneDeltaWriter { bindExternal(), reset(), ensureCapacity(), upsertObjects(), removeObjects(), setTransformRows(), setDrawParamRows(), setInstanceParams() }`
- **Summary**: Reusable zero-allocation FXK1 binary writer.

### SceneInstanceParams

- **Kind**: `interface`
- **Signature**: `interface SceneInstanceParams { rows; colors; instanceIndices?; objectParamY?; objectParamZ?; startIndex? }`
- **Summary**: Consecutive mesh instances sharing an optional RGB attribute and per-object TSL params.

| Member | Required | Type |
|---|---|---|
| `rows` | yes | `readonly { readonly objectId: RenderObjectId; readonly skinSlot: number }[]` |
| `colors` | yes | `ArrayLike<number> \| undefined` |
| `instanceIndices` | no | `boolean \| undefined` |
| `objectParamY` | no | `number \| undefined` |
| `objectParamZ` | no | `number \| undefined` |
| `startIndex` | no | `number \| undefined` |

### SceneTransformRow

- **Kind**: `interface`
- **Signature**: `interface SceneTransformRow { objectId; world; offset }`

| Member | Required | Type |
|---|---|---|
| `objectId` | yes | `RenderObjectId` |
| `world` | yes | `T` |
| `offset` | yes | `number` |

### ShaderProgramId

- **Kind**: `type`
- **Signature**: `type ShaderProgramId = number & { readonly __kernelBrand: 'ShaderProgramId' }`

### SlotLookupError

- **Kind**: `type`
- **Signature**: `type SlotLookupError = 'invalid' | 'stale' | 'destroyed' | 'capacity'`

### SMAA_AREA_HEIGHT

- **Kind**: `const`
- **Signature**: `80`

### SMAA_AREA_WIDTH

- **Kind**: `const`
- **Signature**: `80`

### SMAA_BLEND_PASS_WGSL

- **Kind**: `const`
- **Signature**: `"\n\nstruct SmaaVsOut {\n @builtin(position) position: vec4<f32>,\n @location(0) uv: vec2<f32>,\n};\n@vertex\nfn vs_main(@builtin(vertex_index) i: u32) -> SmaaVsOut {\n let p = vec2<f32>(f32((i << 1u…`
- **Summary**: Pass 3: SMAA 1x Medium neighborhood blending.

### SMAA_EDGES_WGSL

- **Kind**: `const`
- **Signature**: `"\n\nstruct SmaaVsOut {\n @builtin(position) position: vec4<f32>,\n @location(0) uv: vec2<f32>,\n};\n@vertex\nfn vs_main(@builtin(vertex_index) i: u32) -> SmaaVsOut {\n let p = vec2<f32>(f32((i << 1u…`
- **Summary**: Pass 1: SMAA 1x Medium color edge detection with discard-driven stencil mask write.

### SMAA_SEARCH_HEIGHT

- **Kind**: `const`
- **Signature**: `33`

### SMAA_SEARCH_WIDTH

- **Kind**: `const`
- **Signature**: `66`

### SMAA_WEIGHTS_WGSL

- **Kind**: `const`
- **Signature**: `"\n\nstruct SmaaVsOut {\n @builtin(position) position: vec4<f32>,\n @location(0) uv: vec2<f32>,\n};\n@vertex\nfn vs_main(@builtin(vertex_index) i: u32) -> SmaaVsOut {\n let p = vec2<f32>(f32((i << 1u…`
- **Summary**: Pass 2: SMAA 1x Medium blending weight calculation (stencil-masked to detected edge pixels).

### SmaaGpuResources

- **Kind**: `interface`
- **Signature**: `interface SmaaGpuResources { areaTexture; searchTexture; linearSampler; edgesShader; weightsShader; blendShader; outputFormat; dispose }`

| Member | Required | Type |
|---|---|---|
| `areaTexture` | yes | `TextureId` |
| `searchTexture` | yes | `TextureId` |
| `linearSampler` | yes | `SamplerId` |
| `edgesShader` | yes | `ShaderProgramId` |
| `weightsShader` | yes | `ShaderProgramId` |
| `blendShader` | yes | `ShaderProgramId` |
| `outputFormat` | yes | `GPUTextureFormat` |
| `dispose` | yes | `() => void` |

### SmaaKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface SmaaKernelFeatureHandle { feature; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | yes | `() => void` |

### SmaaKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface SmaaKernelFeatureOptions { name?; stage?; outputFormat?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `outputFormat` | no | `GPUTextureFormat \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### SORT_BACK_TO_FRONT

- **Kind**: `const`
- **Signature**: `2`

### SORT_FRONT_TO_BACK

- **Kind**: `const`
- **Signature**: `1`

### SORT_MATERIAL_PSO

- **Kind**: `const`
- **Signature**: `3`

### SORT_NONE

- **Kind**: `const`
- **Signature**: `0`

### SsrKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface SsrKernelFeatureHandle { feature; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | yes | `() => void` |

### SsrKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface SsrKernelFeatureOptions { name?; stage?; hdrFormat?; maxDistance?; maxRoughness?; thickness?; intensity?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `maxDistance` | no | `number \| undefined` |
| `maxRoughness` | no | `number \| undefined` |
| `thickness` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### STORE_OP_DISCARD

- **Kind**: `const`
- **Signature**: `1`

### STORE_OP_STORE

- **Kind**: `const`
- **Signature**: `0`

### SURFACE_SWAPCHAIN_HANDLE

- **Kind**: `const`
- **Signature**: `2147483647`
- **Summary**: Reserved TextureId targeting the attached native swapchain surface directly.

### SURFACE_SWAPCHAIN_TARGET

- **Kind**: `const`
- **Signature**: `TextureOrTempId`

### SurfaceId

- **Kind**: `type`
- **Signature**: `type SurfaceId = number & { readonly __kernelBrand: 'SurfaceId' }`

### TaaKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface TaaKernelFeatureHandle { feature; resetHistory; setBlendFactor; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `resetHistory` | yes | `() => void` |
| `setBlendFactor` | yes | `(blend: number) => void` |
| `dispose` | yes | `() => void` |

### TaaKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface TaaKernelFeatureOptions { name?; stage?; hdrFormat?; historyPool?; blendFactor?; varianceClipGamma?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `blendFactor` | no | `number \| undefined` |
| `varianceClipGamma` | no | `number \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### TEMP_TEXTURE_TAG_BIT

- **Kind**: `const`
- **Signature**: `2147483648`

### TemporalHistoryDesc

- **Kind**: `interface`
- **Signature**: `interface TemporalHistoryDesc { width; height; format; dimension?; depth?; mipLevelCount?; usage? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `TextureFormatCode \| GPUTextureFormat` |
| `dimension` | no | `'2d' \| '3d'` |
| `depth` | no | `number` |
| `mipLevelCount` | no | `number` |
| `usage` | no | `number` |

### TemporalHistoryPool

- **Kind**: `class`
- **Signature**: `class TemporalHistoryPool { acquire(), peek(), advanceFrame(), invalidate(), invalidateAll(), release(), dispose(), createPair() }`
- **Summary**: Shared double-buffered temporal history pool owned by `KernelStandardSceneRenderer` (or instantiated standalone over any `KernelOwnedAssetApi`).

### TemporalHistorySlot

- **Kind**: `interface`
- **Signature**: `interface TemporalHistorySlot { key; read; write; historyValid; width; height; depth; dimension, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `read` | yes | `TextureId` |
| `write` | yes | `TextureId` |
| `historyValid` | yes | `boolean` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `depth` | yes | `number` |
| `dimension` | yes | `'2d' \| '3d'` |
| `format` | yes | `TextureFormatCode` |
| `generation` | yes | `number` |

### TempTextureId

- **Kind**: `type`
- **Signature**: `type TempTextureId = number & { readonly __kernelBrand: 'TempTextureId' }`

### TEXTURE_FORMAT_ASTC_4X4_UNORM

- **Kind**: `const`
- **Signature**: `27`

### TEXTURE_FORMAT_ASTC_4X4_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `28`

### TEXTURE_FORMAT_ASTC_6X6_UNORM

- **Kind**: `const`
- **Signature**: `37`

### TEXTURE_FORMAT_ASTC_6X6_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `38`

### TEXTURE_FORMAT_BC1_RGBA_UNORM

- **Kind**: `const`
- **Signature**: `29`

### TEXTURE_FORMAT_BC1_RGBA_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `30`

### TEXTURE_FORMAT_BC2_RGBA_UNORM

- **Kind**: `const`
- **Signature**: `31`

### TEXTURE_FORMAT_BC2_RGBA_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `32`

### TEXTURE_FORMAT_BC3_RGBA_UNORM

- **Kind**: `const`
- **Signature**: `33`

### TEXTURE_FORMAT_BC3_RGBA_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `34`

### TEXTURE_FORMAT_BC4_R_UNORM

- **Kind**: `const`
- **Signature**: `21`

### TEXTURE_FORMAT_BC5_RG_UNORM

- **Kind**: `const`
- **Signature**: `20`

### TEXTURE_FORMAT_BC6H_RGB_UFLOAT

- **Kind**: `const`
- **Signature**: `22`

### TEXTURE_FORMAT_BC7_RGBA_UNORM

- **Kind**: `const`
- **Signature**: `18`

### TEXTURE_FORMAT_BC7_RGBA_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `19`

### TEXTURE_FORMAT_BGRA8_UNORM

- **Kind**: `const`
- **Signature**: `3`

### TEXTURE_FORMAT_BGRA8_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `4`

### TEXTURE_FORMAT_DEPTH24_PLUS

- **Kind**: `const`
- **Signature**: `14`

### TEXTURE_FORMAT_DEPTH24_PLUS_STENCIL8

- **Kind**: `const`
- **Signature**: `15`

### TEXTURE_FORMAT_DEPTH32_FLOAT

- **Kind**: `const`
- **Signature**: `6`

### TEXTURE_FORMAT_EAC_R11_UNORM

- **Kind**: `const`
- **Signature**: `25`

### TEXTURE_FORMAT_EAC_RG11_UNORM

- **Kind**: `const`
- **Signature**: `26`

### TEXTURE_FORMAT_ETC2_RGB8_UNORM

- **Kind**: `const`
- **Signature**: `35`

### TEXTURE_FORMAT_ETC2_RGB8_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `36`

### TEXTURE_FORMAT_ETC2_RGBA8_UNORM

- **Kind**: `const`
- **Signature**: `23`

### TEXTURE_FORMAT_ETC2_RGBA8_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `24`

### TEXTURE_FORMAT_R16_FLOAT

- **Kind**: `const`
- **Signature**: `10`

### TEXTURE_FORMAT_R32_FLOAT

- **Kind**: `const`
- **Signature**: `12`

### TEXTURE_FORMAT_R8_UNORM

- **Kind**: `const`
- **Signature**: `8`

### TEXTURE_FORMAT_RG11B10_UFLOAT

- **Kind**: `const`
- **Signature**: `7`

### TEXTURE_FORMAT_RG16_FLOAT

- **Kind**: `const`
- **Signature**: `11`

### TEXTURE_FORMAT_RG32_FLOAT

- **Kind**: `const`
- **Signature**: `17`

### TEXTURE_FORMAT_RG8_UNORM

- **Kind**: `const`
- **Signature**: `9`

### TEXTURE_FORMAT_RGB10A2_UNORM

- **Kind**: `const`
- **Signature**: `16`

### TEXTURE_FORMAT_RGBA16_FLOAT

- **Kind**: `const`
- **Signature**: `5`

### TEXTURE_FORMAT_RGBA32_FLOAT

- **Kind**: `const`
- **Signature**: `13`

### TEXTURE_FORMAT_RGBA8_UNORM

- **Kind**: `const`
- **Signature**: `1`

### TEXTURE_FORMAT_RGBA8_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `2`

### textureFormatBlockLayout

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => TextureFormatBlockLayout`

### TextureFormatBlockLayout

- **Kind**: `interface`
- **Signature**: `interface TextureFormatBlockLayout { blockWidth; blockHeight; bytesPerBlock }`

| Member | Required | Type |
|---|---|---|
| `blockWidth` | yes | `number` |
| `blockHeight` | yes | `number` |
| `bytesPerBlock` | yes | `number` |

### textureFormatBytesPerPixel

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => number`

### TextureFormatCode

- **Kind**: `type`
- **Signature**: `type TextureFormatCode = | typeof TEXTURE_FORMAT_RGBA8_UNORM | typeof TEXTURE_FORMAT_RGBA8_UNORM_SRGB | typeof TEXTURE_FORMAT_BGRA8_UNORM | typeof TEXTURE_FORMAT_BGRA8_UNORM_SRGB | typeof TEXTURE_FOR…`

### textureFormatCodeToGPUTextureFormat

- **Kind**: `function`
- **Signature**: `(code: number) => GPUTextureFormat`

### TextureId

- **Kind**: `type`
- **Signature**: `type TextureId = number & { readonly __kernelBrand: 'TextureId' }`

### TextureOrTempId

- **Kind**: `type`
- **Signature**: `type TextureOrTempId = TextureId | DynamicTextureId | TempTextureId | SurfaceId`

### UniformSliceHandle

- **Kind**: `type`
- **Signature**: `type UniformSliceHandle = number & { readonly __kernelBrand: 'UniformSliceHandle' }`

### unwrapRhiWgpuHandle

- **Kind**: `function`
- **Signature**: `(handle: unknown) => unknown`
- **Summary**: Extracts the underlying wasm-bindgen handle from an `@forgeax/engine-rhi-wgpu` wrapper if present.

### UPSERT_RECORD_WORDS

- **Kind**: `const`
- **Signature**: `14`

### UpsertObjectInput

- **Kind**: `interface`
- **Signature**: `interface UpsertObjectInput { objectId; meshId; submeshStart?; submeshCount?; materialId; layerMask?; objFlags?; skinSlot?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `objectId` | yes | `RenderObjectId` |
| `meshId` | yes | `MeshId` |
| `submeshStart` | no | `number` |
| `submeshCount` | no | `number` |
| `materialId` | yes | `MaterialId` |
| `layerMask` | no | `number` |
| `objFlags` | no | `number` |
| `skinSlot` | no | `number` |
| `queue` | no | `number` |
| `entityOrder` | no | `number` |
| `localBoundsMin` | yes | `readonly [number, number, number]` |
| `localBoundsMax` | yes | `readonly [number, number, number]` |

### VfxEmitterDesc

- **Kind**: `interface`
- **Signature**: `interface VfxEmitterDesc { position; velocity?; velocitySpread?; positionSpread?; color?; size?; endSizeScale?; lifetime?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `readonly [number, number, number]` |
| `velocity` | no | `readonly [number, number, number] \| undefined` |
| `velocitySpread` | no | `readonly [number, number, number] \| undefined` |
| `positionSpread` | no | `readonly [number, number, number] \| undefined` |
| `color` | no | `readonly [number, number, number, number] \| undefined` |
| `size` | no | `number \| undefined` |
| `endSizeScale` | no | `number \| undefined` |
| `lifetime` | no | `number \| undefined` |
| `ratePerSecond` | no | `number \| undefined` |
| `fadeAlpha` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### VfxKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface VfxKernelFeatureHandle { feature; maxParticles; emitterCount; spawn; addEmitter; updateEmitter; removeEmitter; setDeltaTime, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `maxParticles` | yes | `number` |
| `emitterCount` | yes | `number` |
| `spawn` | yes | `(desc: VfxParticleSpawnDesc) => void` |
| `addEmitter` | yes | `(desc: VfxEmitterDesc) => number` |
| `updateEmitter` | yes | `(id: number, patch: Partial<VfxEmitterDesc>) => boolean` |
| `removeEmitter` | yes | `(id: number) => boolean` |
| `setDeltaTime` | yes | `(dtSeconds: number) => void` |
| `clear` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### VfxKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface VfxKernelFeatureOptions { name?; stage?; hdrFormat?; maxParticles?; gravity?; drag?; blendMode?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `maxParticles` | no | `number \| undefined` |
| `gravity` | no | `readonly [number, number, number] \| undefined` |
| `drag` | no | `number \| undefined` |
| `blendMode` | no | `'alpha' \| 'additive' \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### VfxParticleSpawnDesc

- **Kind**: `interface`
- **Signature**: `interface VfxParticleSpawnDesc { position; velocity?; color?; size?; endSizeScale?; lifetime?; fadeAlpha? }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `readonly [number, number, number]` |
| `velocity` | no | `readonly [number, number, number] \| undefined` |
| `color` | no | `readonly [number, number, number, number] \| undefined` |
| `size` | no | `number \| undefined` |
| `endSizeScale` | no | `number \| undefined` |
| `lifetime` | no | `number \| undefined` |
| `fadeAlpha` | no | `boolean \| undefined` |

### VIEW_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `1392`

### VIEW_UNIFORM_SLOT_STRIDE

- **Kind**: `const`
- **Signature**: `1536`

### VolumetricFogKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface VolumetricFogKernelFeatureHandle { feature; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | yes | `() => void` |

### VolumetricFogKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface VolumetricFogKernelFeatureOptions { name?; stage?; hdrFormat?; froxelDims?; near?; far?; density?; heightFalloff?, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `froxelDims` | no | `readonly [number, number, number] \| undefined` |
| `near` | no | `number \| undefined` |
| `far` | no | `number \| undefined` |
| `density` | no | `number \| undefined` |
| `heightFalloff` | no | `number \| undefined` |
| `baseHeight` | no | `number \| undefined` |
| `albedo` | no | `readonly [number, number, number] \| undefined` |
| `anisotropy` | no | `number \| undefined` |
| `sunDirection` | no | `readonly [number, number, number] \| undefined` |
| `sunColor` | no | `readonly [number, number, number] \| undefined` |
| `sunIntensity` | no | `number \| undefined` |
| `temporalBlend` | no | `number \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### WasmHotPathAccel

- **Kind**: `class`
- **Signature**: `class WasmHotPathAccel { mem(), syncViews(), ensureCapacity(), borrowCullBuffers(), borrowWorldAabbCullBuffers(), runCullWorldAabbs(), runTransformAndCull(), getComputedWorldAabbs() }`

### WasmRenderKernel

- **Kind**: `class`
- **Signature**: `class WasmRenderKernel { mem(), createAssetApi(), commitSceneDelta(), syncSceneObjectsGpuToExecutor(), syncSceneLightsGpuToExecutor(), beginFrame(), cull(), submitFrame() }`

### WasmWgpuKernelModule

- **Kind**: `interface`
- **Signature**: `interface WasmWgpuKernelModule { WasmWgpuRenderKernel; kernelWasmMemory }`

| Member | Required | Type |
|---|---|---|
| `WasmWgpuRenderKernel` | yes | `new ( rawDevice: unknown, adapterName?: string \| null, backendName?: string \| null, ) => RawWasmWgp…` |
| `kernelWasmMemory` | yes | `() => WebAssembly.Memory` |

### WasmWgpuKernelOptions

- **Kind**: `interface`
- **Signature**: `interface WasmWgpuKernelOptions { captureResolved?; adapterName?; backendName? }`

| Member | Required | Type |
|---|---|---|
| `captureResolved` | no | `boolean \| undefined` |
| `adapterName` | no | `string \| undefined` |
| `backendName` | no | `string \| undefined` |

### WasmWgpuRenderKernel

- **Kind**: `class`
- **Signature**: `class WasmWgpuRenderKernel { mem(), setCaptureResolved(), supportsScene4Bgl(), gpuMemoryBytes(), createAssetApi(), commitSceneDelta(), beginFrame(), cull() }`

### WGSL_KERNEL_4BGL_DEPTH

- **Kind**: `const`
- **Signature**: `"\nstruct ViewUniform {\n view_proj: mat4x4<f32>,\n cascade_vp: array<mat4x4<f32>, 4>,\n cascade_splits: vec4<f32>,\n cascade_atlas_rect: array<vec4<f32>, 4>,\n camera_pos_exposure: vec4<f32>,\n sky_…`

### WGSL_KERNEL_4BGL_NORMAL

- **Kind**: `const`
- **Signature**: `"\nstruct ViewUniform {\n view_proj: mat4x4<f32>,\n cascade_vp: array<mat4x4<f32>, 4>,\n cascade_splits: vec4<f32>,\n cascade_atlas_rect: array<vec4<f32>, 4>,\n camera_pos_exposure: vec4<f32>,\n sky_…`

### WGSL_KERNEL_4BGL_PBR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_UNLIT_PRIMITIVE

- **Kind**: `const`
- **Signature**: `"\nstruct ViewUniform {\n view_proj: mat4x4<f32>,\n cascade_vp: array<mat4x4<f32>, 4>,\n cascade_splits: vec4<f32>,\n cascade_atlas_rect: array<vec4<f32>, 4>,\n camera_pos_exposure: vec4<f32>,\n sky_…`

### WGSL_KERNEL_BLOOM_BLUR_V

- **Kind**: `const`
- **Signature**: `"\nstruct BloomBlurUniform {\n`

### WGSL_KERNEL_BLOOM_COMPOSITE

- **Kind**: `const`
- **Signature**: `"\nstruct BloomUniform {\n`

### WGSL_KERNEL_BLOOM_EXTRACT_H

- **Kind**: `const`
- **Signature**: `"\nstruct BloomUniform {\n params: vec4<f32>,\n};\n@group(0) @binding(0) var t_src: texture_2d<f32>;\n@group(0) @binding(1) var s_src: sampler;\n@group(0) @binding(2) var<uniform> u_bloom: BloomUnifo…`

### WGSL_KERNEL_DEBUG_LINES

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_ENV_BACKGROUND

- **Kind**: `const`
- **Signature**: `"\n@group(0) @binding(0) var t_bg: texture_2d<f32>;\n@group(0) @binding(1) var s_bg: sampler;\n@group(0) @binding(2) var<uniform> u_bg: vec4<f32>;\nstruct VsOut {\n @builtin(position) pos: vec4<f32>,…`

### WGSL_KERNEL_FXAA

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SKYBOX

- **Kind**: `const`
- **Signature**: `"\nstruct SkyUniform {\n inv_view_proj: mat4x4<f32>,\n zenith_intensity: vec4<f32>,\n horizon_pad: vec4<f32>,\n ground_pad: vec4<f32>,\n};\n@group(0) @binding(0) var<uniform> u_sky: SkyUniform;\nstru…`

### WGSL_KERNEL_SSAO

- **Kind**: `const`
- **Signature**: `"\nstruct AoUniform {\n inv_proj: mat4x4<f32>,\n params: vec4<f32>,`

### WGSL_KERNEL_SSAO_MSAA

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_TONEMAP_OUTPUT

- **Kind**: `const`
- **Signature**: `"\nstruct OutputUniform {\n`
- **Summary**: Multi-curve Output Transform supporting ACES, AgX, Reinhard, Neutral, and None + optional Vignette.

### WGSL_KERNEL_UI_OVERLAY

- **Kind**: `const`
- **Signature**: `"\n@group(0) @binding(0) var t_ui: texture_2d<f32>;\n@group(0) @binding(1) var s_ui: sampler;\nstruct VsOut {\n @builtin(position) pos: vec4<f32>,\n @location(0) uv: vec2<f32>,\n};\n@vertex\nfn vs_ma…`

### WGSL_KERNEL_UI_OVERLAY_STRAIGHT

- **Kind**: `const`
- **Signature**: `"\n@group(0) @binding(0) var t_ui: texture_2d<f32>;\n@group(0) @binding(1) var s_ui: sampler;\nstruct VsOut {\n @builtin(position) pos: vec4<f32>,\n @location(0) uv: vec2<f32>,\n};\n@vertex\nfn vs_ma…`

### WGSL_KERNEL_UNIFORM_PBR

- **Kind**: `const`
- **Signature**: `string`
