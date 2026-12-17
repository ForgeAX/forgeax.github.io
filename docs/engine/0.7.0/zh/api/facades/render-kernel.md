# @forgeax/engine/render-kernel

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 475 个导出

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel';
```

## 导出符号

### AtmosphereSkyKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface AtmosphereSkyKernelFeatureHandle { feature; setSunDirection; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setSunDirection` | 是 | `(dir: readonly [number, number, number]) => void` |
| `dispose` | 是 | `() => void` |

### AtmosphereSkyKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface AtmosphereSkyKernelFeatureOptions { name?; stage?; hdrFormat?; sunDirection?; sunColor?; sunIntensity?; turbidity?; mieAnisotropy?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `sunDirection` | 否 | `readonly [number, number, number] \| undefined` |
| `sunColor` | 否 | `readonly [number, number, number] \| undefined` |
| `sunIntensity` | 否 | `number \| undefined` |
| `turbidity` | 否 | `number \| undefined` |
| `mieAnisotropy` | 否 | `number \| undefined` |
| `groundColor` | 否 | `readonly [number, number, number] \| undefined` |
| `exposureScale` | 否 | `number \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### BGL_SLOT_INSTANCES

- **类型**: `const`
- **签名**: `3`

### BGL_SLOT_MATERIAL

- **类型**: `const`
- **签名**: `1`

### BGL_SLOT_MESH_SCENE

- **类型**: `const`
- **签名**: `2`

### BGL_SLOT_VIEW

- **类型**: `const`
- **签名**: `0`

### BINDING_KIND_BUFFER

- **类型**: `const`
- **签名**: `3`

### BINDING_KIND_DYNAMIC_TEXTURE

- **类型**: `const`
- **签名**: `1`

### BINDING_KIND_SAMPLER

- **类型**: `const`
- **签名**: `4`

### BINDING_KIND_TEMP_TEXTURE

- **类型**: `const`
- **签名**: `2`

### BINDING_KIND_TEXTURE

- **类型**: `const`
- **签名**: `0`

### BINDING_KIND_UNIFORM_SLICE

- **类型**: `const`
- **签名**: `5`

### BINDING_TEX_ASPECT_ALL

- **类型**: `const`
- **签名**: `0`

### BINDING_TEX_ASPECT_DEPTH_ONLY

- **类型**: `const`
- **签名**: `1`

### BINDING_TEX_ASPECT_STENCIL_ONLY

- **类型**: `const`
- **签名**: `2`

### BINDING_TEX_CUBE_VIEW_FLAG

- **类型**: `const`
- **签名**: `2147483648`

### BINDING_TEX_SUBRESOURCE_FLAG

- **类型**: `const`
- **签名**: `number`

### BindingSetBuilder

- **类型**: `class`
- **签名**: `class BindingSetBuilder { push(), bindTexture(), bindTextureView(), bindDynamicTexture(), bindBuffer(), bindUniformSlice(), bindSampler(), finish() }`

### BindingSetId

- **类型**: `type`
- **签名**: `type BindingSetId = number & { readonly __kernelBrand: 'BindingSetId' }`

### bitsToF32

- **类型**: `function`
- **签名**: `(bits: number) => number`

### BoundedVolumetricLightKind

- **类型**: `type`
- **签名**: `type BoundedVolumetricLightKind = 'directional' | 'point' | 'spot'`

### BoundedVolumetricMediaFeatureHandle

- **类型**: `interface`
- **签名**: `interface BoundedVolumetricMediaFeatureHandle { feature; featureName; setMedia; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `setMedia` | 是 | `(media: readonly BoundedVolumetricMediumInput[] \| undefined) => boolean` |
| `dispose` | 是 | `() => void` |

### BoundedVolumetricMediaFeatureOptions

- **类型**: `interface`
- **签名**: `interface BoundedVolumetricMediaFeatureOptions { name?; stage?; hdrFormat?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### BoundedVolumetricMediumInput

- **类型**: `interface`
- **签名**: `interface BoundedVolumetricMediumInput { boundsMin; boundsMax; extinction; albedo; emission; anisotropy; maxDistance; lightKind, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `boundsMin` | 是 | `readonly [number, number, number]` |
| `boundsMax` | 是 | `readonly [number, number, number]` |
| `extinction` | 是 | `readonly [number, number, number]` |
| `albedo` | 是 | `readonly [number, number, number]` |
| `emission` | 是 | `readonly [number, number, number]` |
| `anisotropy` | 是 | `number` |
| `maxDistance` | 是 | `number` |
| `lightKind` | 是 | `BoundedVolumetricLightKind` |
| `lightPosition` | 是 | `readonly [number, number, number]` |
| `lightDirection` | 是 | `readonly [number, number, number]` |
| `lightColor` | 是 | `readonly [number, number, number]` |
| `lightIntensity` | 是 | `number` |
| `lightRange` | 是 | `number` |
| `lightDecay` | 是 | `number` |
| `lightOuterCos` | 是 | `number` |
| `lightInnerCos` | 是 | `number` |

### BrowserDynamicImageSource

- **类型**: `type`
- **签名**: `type BrowserDynamicImageSource = | HTMLCanvasElement | OffscreenCanvas | ImageBitmap | VideoFrame`

### BufferId

- **类型**: `type`
- **签名**: `type BufferId = number & { readonly __kernelBrand: 'BufferId' }`

### buildKernel4BglCustomShadowWgsl

- **类型**: `function`
- **签名**: `(options: Kernel4BglCustomSurfaceOptions & { readonly alphaTest?: boolean; readonly fsShadowWgsl?: string; }) => string`
- **说明**: Composes a 4-BGL depth-only shadow shader reusing the exact `@group(1)` material uniform, custom textures/storage buffers, vertex deformation (`positionNode`), and optional fragment alpha-test (`alpha

### buildKernel4BglCustomSurfaceWgsl

- **类型**: `function`
- **签名**: `(options: Kernel4BglCustomSurfaceOptions) => string`
- **说明**: Composes a custom 4-BGL surface WGSL program sharing the exact View/Scene/Instance bindings, 48-light Cook-Torrance GGX lighting, shadow PCF, HDR IBL, and fog of `WGSL_KERNEL_4BGL_PBR`.

### buildSmaaLookupData

- **类型**: `function`
- **签名**: `() => { readonly area: Uint8Array; readonly search: Uint8Array; }`

### CMD_ACQUIRE_TEMP_TEX

- **类型**: `const`
- **签名**: `1`

### CMD_BEGIN_COMPUTE_PASS

- **类型**: `const`
- **签名**: `32`

### CMD_BEGIN_RENDER_PASS

- **类型**: `const`
- **签名**: `16`

### CMD_COPY_BUFFER

- **类型**: `const`
- **签名**: `49`

### CMD_COPY_TEXTURE

- **类型**: `const`
- **签名**: `48`

### CMD_DEF_BINDING_SET

- **类型**: `const`
- **签名**: `2`

### CMD_DISPATCH

- **类型**: `const`
- **签名**: `33`

### CMD_DISPATCH_INDIRECT

- **类型**: `const`
- **签名**: `34`

### CMD_DRAW_FULLSCREEN

- **类型**: `const`
- **签名**: `18`

### CMD_DRAW_MESH

- **类型**: `const`
- **签名**: `19`

### CMD_DRAW_RENDERERS

- **类型**: `const`
- **签名**: `17`

### CMD_END_COMPUTE_PASS

- **类型**: `const`
- **签名**: `35`

### CMD_END_RENDER_PASS

- **类型**: `const`
- **签名**: `20`

### CMD_GENERATE_MIPS

- **类型**: `const`
- **签名**: `50`

### CMD_RASTER_NATIVE_UI

- **类型**: `const`
- **签名**: `52`

### CMD_REQUEST_READBACK

- **类型**: `const`
- **签名**: `51`

### CMD_RHI_DRAW

- **类型**: `const`
- **签名**: `68`

### CMD_RHI_DRAW_INDEXED

- **类型**: `const`
- **签名**: `69`

### CMD_RHI_DRAW_INDIRECT

- **类型**: `const`
- **签名**: `70`

### CMD_RHI_SET_BIND_GROUP

- **类型**: `const`
- **签名**: `65`

### CMD_RHI_SET_IB

- **类型**: `const`
- **签名**: `67`

### CMD_RHI_SET_PIPELINE

- **类型**: `const`
- **签名**: `64`

### CMD_RHI_SET_VB

- **类型**: `const`
- **签名**: `66`

### CMD_SET_SCISSOR

- **类型**: `const`
- **签名**: `22`

### CMD_SET_SHADER_PIPELINE

- **类型**: `const`
- **签名**: `71`

### CMD_SET_STENCIL_REF

- **类型**: `const`
- **签名**: `23`

### CMD_SET_VIEWPORT

- **类型**: `const`
- **签名**: `21`

### cmdHeader

- **类型**: `function`
- **签名**: `(opcode: number, wordLen: number) => number`

### COLOR_DOMAIN_DISPLAY_ENCODED

- **类型**: `const`
- **签名**: `2`

### COLOR_DOMAIN_LINEAR_HDR

- **类型**: `const`
- **签名**: `0`

### COLOR_DOMAIN_LINEAR_LDR

- **类型**: `const`
- **签名**: `1`

### CompiledKernelGraph

- **类型**: `class`
- **签名**: `class CompiledKernelGraph { inspect(), record(), execute(), bindFrameResources(), createFrameResourceView(), emitPass(), emitRasterPass(), resolveColorAttachments() }`

### CompiledKernelGraphInfo

- **类型**: `interface`
- **签名**: `interface CompiledKernelGraphInfo { surfaceSize; resources; passes; dependencies; installedFeatures }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surfaceSize` | 是 | `{ readonly width: number; readonly height: number }` |
| `resources` | 是 | `readonly KernelGraphResourceInfo[]` |
| `passes` | 是 | `readonly KernelGraphPassInfo[]` |
| `dependencies` | 是 | `readonly KernelGraphDependencyInfo[]` |
| `installedFeatures` | 是 | `readonly { readonly name: string; readonly stage: KernelRenderFeatureStage; }[]` |

### compileKernelRenderPipeline

- **类型**: `function`
- **签名**: `<Frame>(pipeline: KernelRenderPipeline<Frame>, features: readonly KernelRenderFeature<Frame>[], options: KernelRenderGraphCompileOptions) => Result<CompiledKernelGraph<Frame>, KernelError>`
- **说明**: Compiles a declarative `KernelRenderPipeline` with ordered user `KernelRenderFeature`s.

### computeInterleavedBounds

- **类型**: `function`
- **签名**: `(vertices: Float32Array, strideFloats: number) => { readonly min: [number, number, number]; readonly max: [number, number, number]; }`
- **说明**: Computes axis-aligned local bounds from interleaved vertices of the given float stride.

### createAtmosphereSkyKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: AtmosphereSkyKernelFeatureOptions) => Result<AtmosphereSkyKernelFeatureHandle, KernelError>`
- **说明**: Creates a procedural Rayleigh + Mie physical atmosphere sky `KernelRenderFeature` over `KernelRenderGraph`.

### createBoundedVolumetricMediaFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: BoundedVolumetricMediaFeatureOptions) => Result<BoundedVolumetricMediaFeatureHandle, KernelError>`
- **说明**: Creates a unified Bounded World-Space Volumetric Media `KernelRenderFeature` over `KernelRenderGraph`.

### createDebugDrawKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: DebugDrawKernelFeatureOptions) => Result<DebugDrawKernelFeatureHandle, KernelError>`
- **说明**: Creates a unified `DebugDrawKernelFeature` operating directly on `KernelRenderGraph` with shared `targets.sceneDepth` occlusion support and zero `packages/rhi` coupling.

### createGtaoGpuResources

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, outputFormat?: GPUTextureFormat, applyFormat?: GPUTextureFormat) => Result<GtaoGpuResources, KernelError>`

### createGtaoKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: GtaoKernelFeatureOptions) => Result<GtaoKernelFeatureHandle, KernelError>`
- **说明**: Creates a self-contained Horizon-Based GTAO `KernelRenderFeature` (with optional temporal accumulation via `TemporalHistoryPool`) that modulates `targets.currentColor` at `before-post`.

### createKernelStandardPipeline

- **类型**: `function`
- **签名**: `(topology: KernelStandardGraphTopology) => KernelRenderPipeline<KernelStandardPipelineFrame>`
- **说明**: Constructs a declarative Standard 3D PBR `KernelRenderPipeline` for the given immutable topology.

### createPipelineTargets

- **类型**: `function`
- **签名**: `(init: { readonly sceneColor: KernelGraphTextureHandle; readonly outputTarget: KernelGraphTextureHandle; readonly sceneDepth?: KernelGraphTextureHandle; readonly shadowMap?: KernelGraphTextureHandle;…`
- **说明**: Creates a mutable target carrier supporting ping-pong `currentColor` handoff across features.

### createRenderKernel

- **类型**: `function`
- **签名**: `(options: CreateRenderKernelOptions) => Promise<Result<RenderKernel, KernelError>>`

### createRenderKernelHotPath

- **类型**: `function`
- **签名**: `(initialCapacity?: number, wasmBytes?: BufferSource) => Promise<Result<RenderKernelHotPath, KernelError>>`

### CreateRenderKernelOptions

- **类型**: `interface`
- **签名**: `interface CreateRenderKernelOptions { device; createShaderModuleImmediate?; backend?; wasmBytes?; wgpuWasmModule?; captureResolved? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `device` | 是 | `RhiDevice` |
| `createShaderModuleImmediate` | 否 | `KernelCreateShaderModuleImmediate` |
| `backend` | 否 | `KernelBackendMode \| 'auto'` |
| `wasmBytes` | 否 | `BufferSource` |
| `wgpuWasmModule` | 否 | `WasmWgpuKernelModule` |
| `captureResolved` | 否 | `boolean` |

### createSmaaGpuResources

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, outputFormat?: GPUTextureFormat) => Result<SmaaGpuResources, KernelError>`
- **说明**: Allocates persistent SMAA 1x Medium LUT textures (Area 80x80 RG8, Search 66x33 R8), linear clamp sampler, and the 3 stencil-aware fullscreen shader programs.

### createSmaaKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: SmaaKernelFeatureOptions) => Result<SmaaKernelFeatureHandle, KernelError>`
- **说明**: Creates a self-contained SMAA 1x Medium `KernelRenderFeature` for `KernelStandardSceneRenderer`.

### createSsrKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: SsrKernelFeatureOptions) => Result<SsrKernelFeatureHandle, KernelError>`
- **说明**: Creates a Screen-Space Reflections (`SsrKernelFeature`) running directly on `KernelRenderGraph` over G-Buffer normals/roughness and shared `sceneDepth`.

### createTaaKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelOwnedAssetApi, options?: TaaKernelFeatureOptions) => Result<TaaKernelFeatureHandle, KernelError>`
- **说明**: Creates a Temporal Anti-Aliasing (`TaaKernelFeature`) running directly on `KernelRenderGraph` with `TemporalHistoryPool` ping-pong storage and YCoCg variance clipping.

### createVfxKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: VfxKernelFeatureOptions) => Result<VfxKernelFeatureHandle, KernelError>`
- **说明**: Creates a GPU-simulated, depth-tested billboard VFX `KernelRenderFeature` over `KernelRenderGraph`.

### createVolumetricFogKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: VolumetricFogKernelFeatureOptions) => Result<VolumetricFogKernelFeatureHandle, KernelError>`
- **说明**: Creates a Froxel 3D Compute Volumetric Fog `KernelRenderFeature` running on `KernelRenderGraph`.

### CULL_FLAG_COMPUTE_VISIBLE_BOUNDS

- **类型**: `const`
- **签名**: `number`

### CULL_FLAG_CULL_LIGHTS

- **类型**: `const`
- **签名**: `number`

### CULL_FLAG_INCLUDE_SHADOW_ONLY

- **类型**: `const`
- **签名**: `number`

### CullId

- **类型**: `type`
- **签名**: `type CullId = number & { readonly __kernelBrand: 'CullId' }`

### DebugDrawBatchSource

- **类型**: `interface`
- **签名**: `interface DebugDrawBatchSource { take }`
- **说明**: Structural port satisfied by `@forgeax/engine-debug-draw`'s `DebugDrawSource`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `take` | 是 | `() => DebugDrawPackedBatch \| null` |

### DebugDrawKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface DebugDrawKernelFeatureHandle { feature; vertexCount; line; aabb; sphere; axes; uploadPackedBatch; uploadFloatVertices, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `vertexCount` | 是 | `number` |
| `line` | 是 | `(a: readonly [number, number, number], b: readonly [number, number, number], col…) => void` |
| `aabb` | 是 | `(min: readonly [number, number, number], max: readonly [number, number, number],…) => void` |
| `sphere` | 是 | `(center: readonly [number, number, number], radius: number, color: readonly [num…) => void` |
| `axes` | 是 | `(origin: readonly [number, number, number], length: number) => void` |
| `uploadPackedBatch` | 是 | `(bytes: Uint8Array, vertexCount: number) => void` |
| `uploadFloatVertices` | 是 | `(vertices: Float32Array) => void` |
| `bindSource` | 是 | `(source: DebugDrawBatchSource \| null) => void` |
| `clear` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### DebugDrawKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface DebugDrawKernelFeatureOptions { name?; stage?; hdrFormat?; maxVertices?; depthMode?; autoClear?; enabled?; source? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `maxVertices` | 否 | `number \| undefined` |
| `depthMode` | 否 | `'less-equal' \| 'always' \| undefined` |
| `autoClear` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |
| `source` | 否 | `DebugDrawBatchSource \| undefined` |

### DebugDrawPackedBatch

- **类型**: `interface`
- **签名**: `interface DebugDrawPackedBatch { bytes; vertexCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |
| `vertexCount` | 是 | `number` |

### DELTA_FLAG_BASELINE

- **类型**: `const`
- **签名**: `number`

### DELTA_FLAG_CLEAR_SCENE

- **类型**: `const`
- **签名**: `number`

### DELTA_FLAG_TEMPORAL_RESET

- **类型**: `const`
- **签名**: `number`

### DRAW_FLAG_GPU_DRIVEN

- **类型**: `const`
- **签名**: `number`

### DRAW_FLAG_INSTANCING

- **类型**: `const`
- **签名**: `number`

### DRAW_FLAG_SHADOW_CASTER_ONLY

- **类型**: `const`
- **签名**: `number`

### DynamicTextureDesc

- **类型**: `interface`
- **签名**: `interface DynamicTextureDesc { width; height; format; mipmapped?; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `TextureFormatCode` |
| `mipmapped` | 否 | `boolean` |
| `label` | 否 | `string` |

### DynamicTextureId

- **类型**: `type`
- **签名**: `type DynamicTextureId = number & { readonly __kernelBrand: 'DynamicTextureId' }`

### DynamicTextureStats

- **类型**: `interface`
- **签名**: `interface DynamicTextureStats { width; height; revision; viewGeneration; inPlaceUpdates; reallocations }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `revision` | 是 | `number` |
| `viewGeneration` | 是 | `number` |
| `inPlaceUpdates` | 是 | `number` |
| `reallocations` | 是 | `number` |

### DynamicTextureUploadSource

- **类型**: `type`
- **签名**: `type DynamicTextureUploadSource = Uint8Array | BrowserDynamicImageSource`

### EnvironmentInput

- **类型**: `interface`
- **签名**: `interface EnvironmentInput { skylightColor; skylightIntensity; groundColor; fogMode; fogDensity; fogHeightFalloff; fogNear; fogFar, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skylightColor` | 是 | `readonly [number, number, number]` |
| `skylightIntensity` | 是 | `number` |
| `groundColor` | 是 | `readonly [number, number, number]` |
| `fogMode` | 是 | `number` |
| `fogDensity` | 是 | `number` |
| `fogHeightFalloff` | 是 | `number` |
| `fogNear` | 是 | `number` |
| `fogFar` | 是 | `number` |
| `iblTextureId` | 是 | `TextureId \| 0` |

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### f32ToBits

- **类型**: `function`
- **签名**: `(v: number) => number`

### float32ToHalf

- **类型**: `function`
- **签名**: `(val: number) => number`

### FrameRecorder

- **类型**: `class`
- **签名**: `class FrameRecorder { bindExternalCmds(), reset(), ensureWords(), ensureUniformBytes(), writeUniform(), acquireTempTexture(), beginBindingSet(), packDepthAttachmentFlags() }`
- **说明**: Reusable zero-allocation imperative frame command recorder.

### FrameSubmitReceipt

- **类型**: `interface`
- **签名**: `interface FrameSubmitReceipt { frameId; sceneRevision; status; submittedPassCount; mergedPassCount; executedPasses?; submittedDrawCount; submittedIndirectCount, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `sceneRevision` | 是 | `number` |
| `status` | 是 | `'ready' \| 'pending-pipelines' \| 'failed'` |
| `submittedPassCount` | 是 | `number` |
| `mergedPassCount` | 是 | `number` |
| `executedPasses` | 否 | `number \| undefined` |
| `submittedDrawCount` | 是 | `number` |
| `submittedIndirectCount` | 是 | `number` |
| `pendingPipelineCount` | 是 | `number` |
| `firstMissingObjectId` | 是 | `RenderObjectId \| 0` |
| `firstMissingSubmesh` | 是 | `number` |
| `poolTextureCount` | 是 | `number` |
| `poolAllocations` | 是 | `number` |
| `poolReuses` | 是 | `number` |
| `resolvedPhysicalCommands` | 是 | `Uint32Array` |
| `submittedBitmap` | 是 | `Uint32Array` |

### GenerationalSlotTable

- **类型**: `class`
- **签名**: `class GenerationalSlotTable { insert(), get(), check(), remove(), clear() }`

### gpuTextureFormatToCode

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => TextureFormatCode`

### GtaoGpuResources

- **类型**: `interface`
- **签名**: `interface GtaoGpuResources { horizonShader; horizonMsaaShader; denoiseShader; applyShader; outputFormat; applyFormat; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `horizonShader` | 是 | `ShaderProgramId` |
| `horizonMsaaShader` | 是 | `ShaderProgramId` |
| `denoiseShader` | 是 | `ShaderProgramId` |
| `applyShader` | 是 | `ShaderProgramId` |
| `outputFormat` | 是 | `GPUTextureFormat` |
| `applyFormat` | 是 | `GPUTextureFormat` |
| `dispose` | 是 | `() => void` |

### GtaoKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface GtaoKernelFeatureHandle { feature; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | 是 | `() => void` |

### GtaoKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface GtaoKernelFeatureOptions { name?; stage?; hdrFormat?; strength?; historyPool?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `strength` | 否 | `number \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### GtaoPassConfig

- **类型**: `interface`
- **签名**: `interface GtaoPassConfig { radius?; thickness?; intensity?; sliceCount?; stepsPerSide?; temporalBlend?; depthSensitivity?; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 否 | `number \| undefined` |
| `thickness` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `sliceCount` | 否 | `number \| undefined` |
| `stepsPerSide` | 否 | `number \| undefined` |
| `temporalBlend` | 否 | `number \| undefined` |
| `depthSensitivity` | 否 | `number \| undefined` |
| `scale` | 否 | `number \| undefined` |

### halfToFloat32

- **类型**: `function`
- **签名**: `(h: number) => number`

### haltonJitterNdc

- **类型**: `function`
- **签名**: `(frameIndex: number, width: number, height: number, out: [number, number], period?: number) => [number, number]`
- **说明**: Computes Halton(2, 3) sub-pixel jitter offsets in NDC space (`[-1/w, +1/w]`, `[-1/h, +1/h]`) suitable for adding to projection matrix elements `[8]` and `[9]`.

### haltonSequence

- **类型**: `function`
- **签名**: `(index: number, base: number) => number`
- **说明**: Standard Halton radical-inverse sequence in `(0, 1)`.

### HANDLE_GEN_MASK

- **类型**: `const`
- **签名**: `4095`

### HANDLE_SLOT_BITS

- **类型**: `const`
- **签名**: `20`

### HANDLE_SLOT_MASK

- **类型**: `const`
- **签名**: `number`

### HotPathCullBuffers

- **类型**: `interface`
- **签名**: `interface HotPathCullBuffers { localAabbs; worldMatrices; flags; layerMasks; cameraVp }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `localAabbs` | 是 | `Float32Array` |
| `worldMatrices` | 是 | `Float32Array` |
| `flags` | 是 | `Uint32Array` |
| `layerMasks` | 是 | `Uint32Array` |
| `cameraVp` | 是 | `Float32Array` |

### HotPathSortBuffers

- **类型**: `interface`
- **签名**: `interface HotPathSortBuffers { positions; layers; ties }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float32Array` |
| `layers` | 是 | `Int32Array` |
| `ties` | 是 | `Uint32Array` |

### HotPathWorldAabbCullBuffers

- **类型**: `interface`
- **签名**: `interface HotPathWorldAabbCullBuffers { worldAabbs; frustumPlanes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldAabbs` | 是 | `Float32Array` |
| `frustumPlanes` | 是 | `Float32Array` |

### installGtaoPasses

- **类型**: `function`
- **签名**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallGtaoPassesOptions<TFrame>) => Result<void, KernelError>`
- **说明**: Installs the 2-pass horizon-based GTAO (`horizon` -> `bilateral + temporal denoise`) into any `KernelRenderGraphBuilderLike`, writing the denoised AO texture into `destination`.

### InstallGtaoPassesOptions

- **类型**: `interface`
- **签名**: `interface InstallGtaoPassesOptions { prefix; depthView; normalTexture?; fallbackTexture; destination; resources; config?; getProjection?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prefix` | 是 | `string` |
| `depthView` | 是 | `KernelGraphTextureRef` |
| `normalTexture` | 否 | `KernelGraphTextureHandle \| undefined` |
| `fallbackTexture` | 是 | `KernelGraphTextureHandle` |
| `destination` | 是 | `KernelGraphTextureHandle` |
| `resources` | 是 | `GtaoGpuResources` |
| `config` | 否 | `GtaoPassConfig \| undefined` |
| `getProjection` | 否 | `(frame: TFrame) => Float32Array \| undefined` |
| `getScreenSize` | 是 | `(frame: TFrame) => readonly [number, number]` |
| `isMsaaDepth` | 否 | `(frame: TFrame) => boolean` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `historyKey` | 否 | `string \| undefined` |

### installSmaaPasses

- **类型**: `function`
- **签名**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSmaaPassesOptions) => Result<void, KernelError>`
- **说明**: Installs the 3 SMAA 1x Medium passes (`edges` with stencil write -> `weights` with stencil test -> `blend`) into any `KernelRenderGraphBuilderLike`.

### InstallSmaaPassesOptions

- **类型**: `interface`
- **签名**: `interface InstallSmaaPassesOptions { prefix; source; destination; resources; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prefix` | 是 | `string` |
| `source` | 是 | `KernelGraphTextureHandle` |
| `destination` | 是 | `KernelGraphTextureHandle` |
| `resources` | 是 | `SmaaGpuResources` |
| `scale` | 否 | `number \| undefined` |

### IntegerPsoTable

- **类型**: `class`
- **签名**: `class IntegerPsoTable { get(), getOrAdmit(), setStatus(), clear() }`
- **说明**: Zero-string integer PSO lookup table matching Rust `PsoTable` slot assignment order.

### INVALID_HANDLE

- **类型**: `const`
- **签名**: `0`

### invertProjectionMat4

- **类型**: `function`
- **签名**: `(proj: Float32Array | undefined, out: Float32Array) => void`
- **说明**: Computes inverse of a column-major 4x4 projection matrix (standard perspective or ortho).

### isByteDynamicSource

- **类型**: `function`
- **签名**: `(source: DynamicTextureUploadSource) => source is Uint8Array`

### isCompressedTextureFormat

- **类型**: `function`
- **签名**: `(code: number) => boolean`

### isDepthTextureFormat

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => boolean`

### isTempTextureHandle

- **类型**: `function`
- **签名**: `(handle: number) => boolean`

### KERNEL_VERTEX_LAYOUT_DEBUG_LINES

- **类型**: `const`
- **签名**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VERTEX_LAYOUT_SKINNED

- **类型**: `const`
- **签名**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VERTEX_LAYOUT_STANDARD

- **类型**: `const`
- **签名**: `readonly GPUVertexBufferLayout[]`

### Kernel4BglCustomSurfaceOptions

- **类型**: `interface`
- **签名**: `interface Kernel4BglCustomSurfaceOptions { skinned; extraVec4Count; customGroup1BindingsWgsl?; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl?; extraVaryings?; vsExtraVaryingsWgsl?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skinned` | 是 | `boolean` |
| `extraVec4Count` | 是 | `number` |
| `customGroup1BindingsWgsl` | 否 | `string` |
| `extraGroup1BindingsWgsl` | 否 | `string` |
| `helperWgsl` | 否 | `string` |
| `vsDeformWgsl` | 否 | `string` |
| `extraVaryings` | 否 | `readonly Kernel4BglCustomVarying[]` |
| `vsExtraVaryingsWgsl` | 否 | `string` |
| `fsSurfaceWgsl` | 是 | `string` |
| `unlit` | 否 | `boolean` |
| `passLocalPos` | 否 | `boolean` |
| `passVertexIndex` | 否 | `boolean` |
| `useMaterialEnvCube` | 否 | `boolean` |

### Kernel4BglCustomVarying

- **类型**: `interface`
- **签名**: `interface Kernel4BglCustomVarying { name; type; interpolate? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `string` |
| `interpolate` | 否 | `string` |

### KernelAssetApi

- **类型**: `interface`
- **签名**: `interface KernelAssetApi { updateMaterialParams?; setSkinJoints?; registerExternalSurface; updateExternalSurface?; registerExternalPipeline }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `updateMaterialParams` | 否 | `(id: MaterialId, paramBytes: Uint8Array) => Result<void, KernelError>` |
| `setSkinJoints` | 否 | `(slotOffset: number, jointMatrices: Float32Array) => Result<void, KernelError>` |
| `registerExternalSurface` | 是 | `(texture: Texture, view: TextureView, width: number, height: number, format?: GP…) => SurfaceId` |
| `updateExternalSurface` | 否 | `(id: SurfaceId, texture: Texture, view: TextureView, width: number, height: numb…) => void` |
| `registerExternalPipeline` | 是 | `(pipeline: RenderPipeline) => PipelineId` |

### KernelBackendKind

- **类型**: `type`
- **签名**: `type KernelBackendKind = 'rust-wasm-rhi' | 'rust-wgpu-wasm' | 'rust-wgpu-native'`

### KernelBackendMode

- **类型**: `type`
- **签名**: `type KernelBackendMode = 'wasm'`

### KernelBlendMode

- **类型**: `type`
- **签名**: `type KernelBlendMode = | 'none' | 'alpha' | 'premultiplied' | 'additive' | 'multiply' | 'subtractive'`

### KernelBufferDesc

- **类型**: `interface`
- **签名**: `interface KernelBufferDesc { size; usage; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `number` |
| `usage` | 是 | `number` |
| `label` | 否 | `string` |

### KernelColorAttachmentDesc

- **类型**: `interface`
- **签名**: `interface KernelColorAttachmentDesc { texture; resolveTarget?; mipLevel?; arrayLayer?; loadOp?; storeOp?; isSurface?; clearColor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `TextureOrTempId` |
| `resolveTarget` | 否 | `TextureOrTempId` |
| `mipLevel` | 否 | `number` |
| `arrayLayer` | 否 | `number` |
| `loadOp` | 否 | `'clear' \| 'load'` |
| `storeOp` | 否 | `'store' \| 'discard'` |
| `isSurface` | 否 | `boolean` |
| `clearColor` | 否 | `readonly [number, number, number, number]` |

### KernelColorTargetDesc

- **类型**: `interface`
- **签名**: `interface KernelColorTargetDesc { format; blendMode?; blendState?; writeMask? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `GPUTextureFormat` |
| `blendMode` | 否 | `KernelBlendMode` |
| `blendState` | 否 | `GPUBlendState` |
| `writeMask` | 否 | `number` |

### KernelCreateShaderModuleImmediate

- **类型**: `type`
- **签名**: `type KernelCreateShaderModuleImmediate = ( device: RhiDevice, desc: { label?: string | undefined; code: string }, ) => Result<ShaderModule, RhiError>`

### KernelCullParams

- **类型**: `interface`
- **签名**: `interface KernelCullParams { viewProj; cameraPos; layerMask?; flags?; lodBias? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewProj` | 是 | `Float32Array` |
| `cameraPos` | 是 | `readonly [number, number, number]` |
| `layerMask` | 否 | `number` |
| `flags` | 否 | `number` |
| `lodBias` | 否 | `number` |

### KernelCullSummary

- **类型**: `interface`
- **签名**: `interface KernelCullSummary { cullId; candidateCount; visibleOpaqueCount; visibleMaskedCount; visibleTransparentCount; visibleShadowCasterCount; visibleBoundsMin; visibleBoundsMax, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cullId` | 是 | `CullId` |
| `candidateCount` | 是 | `number` |
| `visibleOpaqueCount` | 是 | `number` |
| `visibleMaskedCount` | 是 | `number` |
| `visibleTransparentCount` | 是 | `number` |
| `visibleShadowCasterCount` | 是 | `number` |
| `visibleBoundsMin` | 是 | `readonly [number, number, number]` |
| `visibleBoundsMax` | 是 | `readonly [number, number, number]` |
| `visibleLights` | 是 | `readonly KernelVisibleLightSummary[]` |

### KernelCustomMaterialBinding

- **类型**: `type`
- **签名**: `type KernelCustomMaterialBinding = | { readonly binding: number; readonly kind: 'texture'; readonly textureId?: TextureId | undefined; readonly cubeView?: boolean | undefined; } | { readonly binding:…`

### KernelCustomMaterialLayoutEntry

- **类型**: `interface`
- **签名**: `interface KernelCustomMaterialLayoutEntry { binding; visibility; kind }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `binding` | 是 | `number` |
| `visibility` | 是 | `'vertex' \| 'fragment' \| 'vertex-fragment'` |
| `kind` | 是 | `\| 'uniform-buffer' \| 'read-only-storage-buffer' \| 'texture-2d' \| 'texture-cube' \| 'texture-2d-array…` |

### KernelDepthAttachmentDesc

- **类型**: `interface`
- **签名**: `interface KernelDepthAttachmentDesc { texture; mipLevel?; arrayLayer?; loadOp?; storeOp?; readOnly?; clearDepth?; stencilLoadOp?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `TextureOrTempId` |
| `mipLevel` | 否 | `number` |
| `arrayLayer` | 否 | `number` |
| `loadOp` | 否 | `'clear' \| 'load'` |
| `storeOp` | 否 | `'store' \| 'discard'` |
| `readOnly` | 否 | `boolean` |
| `clearDepth` | 否 | `number` |
| `stencilLoadOp` | 否 | `'clear' \| 'load'` |
| `stencilStoreOp` | 否 | `'store' \| 'discard'` |
| `stencilReadOnly` | 否 | `boolean` |
| `clearStencil` | 否 | `number` |

### KernelDepthStencilDesc

- **类型**: `interface`
- **签名**: `interface KernelDepthStencilDesc { format; depthWriteEnabled?; depthCompare?; depthBias?; depthBiasSlopeScale?; depthBiasClamp?; stencilFront?; stencilBack?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `GPUTextureFormat` |
| `depthWriteEnabled` | 否 | `boolean` |
| `depthCompare` | 否 | `GPUCompareFunction` |
| `depthBias` | 否 | `number` |
| `depthBiasSlopeScale` | 否 | `number` |
| `depthBiasClamp` | 否 | `number` |
| `stencilFront` | 否 | `KernelStencilFaceState` |
| `stencilBack` | 否 | `KernelStencilFaceState` |
| `stencilReadMask` | 否 | `number` |
| `stencilWriteMask` | 否 | `number` |

### KernelDirectClearDesc

- **类型**: `interface`
- **签名**: `interface KernelDirectClearDesc { colorTargets; depthTarget?; clearColor; clearDepth; clearValue; flush? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `colorTargets` | 是 | `readonly TextureOrTempId[]` |
| `depthTarget` | 否 | `TextureId \| undefined` |
| `clearColor` | 是 | `boolean` |
| `clearDepth` | 是 | `boolean` |
| `clearValue` | 是 | `readonly [number, number, number, number]` |
| `flush` | 否 | `boolean \| undefined` |

### KernelDirectCustomDrawDesc

- **类型**: `interface`
- **签名**: `interface KernelDirectCustomDrawDesc { colorTargets; depthTarget?; clearColorOp; clearDepthOp?; clearColor; viewport?; scissor?; shaderId, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `colorTargets` | 是 | `readonly TextureOrTempId[]` |
| `depthTarget` | 否 | `TextureId \| undefined` |
| `clearColorOp` | 是 | `'clear' \| 'load'` |
| `clearDepthOp` | 否 | `'clear' \| 'load' \| undefined` |
| `clearColor` | 是 | `readonly [number, number, number, number]` |
| `viewport` | 否 | `readonly [number, number, number, number] \| undefined` |
| `scissor` | 否 | `readonly [number, number, number, number] \| undefined` |
| `shaderId` | 是 | `ShaderProgramId` |
| `meshId` | 是 | `MeshId` |
| `indexCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `isUint32Index` | 是 | `boolean` |
| `firstIndex` | 是 | `number` |
| `baseVertex` | 是 | `number` |
| `firstVertex` | 是 | `number` |
| `uniformSlot` | 否 | `number \| undefined` |
| `uniformBytes` | 否 | `Uint8Array \| undefined` |
| `textures` | 是 | `readonly KernelDirectCustomDrawTexture[]` |
| `generateMips` | 否 | `boolean \| undefined` |
| `flush` | 否 | `boolean \| undefined` |

### KernelDirectCustomDrawTexture

- **类型**: `interface`
- **签名**: `interface KernelDirectCustomDrawTexture { slot; textureId; depthAspect?; cubeView?; samplerSlot?; samplerId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slot` | 是 | `number` |
| `textureId` | 是 | `TextureOrTempId` |
| `depthAspect` | 否 | `boolean \| undefined` |
| `cubeView` | 否 | `boolean \| undefined` |
| `samplerSlot` | 否 | `number \| undefined` |
| `samplerId` | 否 | `SamplerId \| undefined` |

### KernelDrawRenderersDesc

- **类型**: `interface`
- **签名**: `interface KernelDrawRenderersDesc { cullId; passTag; queueMin; queueMax; layerMask?; sortMode?; drawFlags?; viewUniformOffset?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cullId` | 是 | `CullId` |
| `passTag` | 是 | `number` |
| `queueMin` | 是 | `number` |
| `queueMax` | 是 | `number` |
| `layerMask` | 否 | `number` |
| `sortMode` | 否 | `0 \| 1 \| 2 \| 3` |
| `drawFlags` | 否 | `number` |
| `viewUniformOffset` | 否 | `number` |
| `viewUniformLength` | 否 | `number` |
| `extraBindings` | 否 | `BindingSetId \| 0` |
| `overrideShader` | 否 | `ShaderProgramId \| 0` |
| `viewSlotMode` | 否 | `number` |
| `passAttachmentId` | 否 | `number` |

### kernelErr

- **类型**: `function`
- **签名**: `<T = never>(code: KernelErrorCode, owner: string, expected: string, hint: string, handle?: number) => Result<T, KernelError>`

### KernelError

- **类型**: `class`
- **签名**: `class KernelError`

### KernelErrorCode

- **类型**: `type`
- **签名**: `type KernelErrorCode = | 'kernel-disposed' | 'kernel-device-lost' | 'kernel-handle-invalid' | 'kernel-handle-stale-generation' | 'kernel-handle-already-destroyed' | 'kernel-protocol-version-mismatch'…`

### KernelGraphBufferHandle

- **类型**: `interface`
- **签名**: `interface KernelGraphBufferHandle { kind; id; name }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'graph-buffer'` |
| `id` | 是 | `number` |
| `name` | 是 | `string` |

### KernelGraphBufferUsage

- **类型**: `type`
- **签名**: `type KernelGraphBufferUsage = | 'uniform-read' | 'storage-read' | 'storage-read-write' | 'vertex-read' | 'index-read' | 'indirect-read' | 'copy-src' | 'copy-dst'`

### KernelGraphCache

- **类型**: `class`
- **签名**: `class KernelGraphCache { getOrCompile(), getOrCompileLazy(), stats(), invalidate() }`

### KernelGraphCacheStats

- **类型**: `interface`
- **签名**: `interface KernelGraphCacheStats { compilations; cacheHits; activeKey }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `compilations` | 是 | `number` |
| `cacheHits` | 是 | `number` |
| `activeKey` | 是 | `string \| undefined` |

### KernelGraphClearColor

- **类型**: `type`
- **签名**: `type KernelGraphClearColor = | readonly [number, number, number, number] | ((frame: Frame) => readonly [number, number, number, number])`

### KernelGraphColorAttachment

- **类型**: `interface`
- **签名**: `interface KernelGraphColorAttachment { target; resolveTarget?; mipLevel?; arrayLayer?; loadOp; storeOp?; clearColor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `KernelGraphTextureRef` |
| `resolveTarget` | 否 | `KernelGraphTextureRef` |
| `mipLevel` | 否 | `number \| ((frame: Frame) => number)` |
| `arrayLayer` | 否 | `number \| ((frame: Frame) => number)` |
| `loadOp` | 是 | `KernelGraphLoadOp<Frame>` |
| `storeOp` | 否 | `KernelGraphColorStoreOp` |
| `clearColor` | 否 | `KernelGraphClearColor<Frame>` |

### KernelGraphColorStoreOp

- **类型**: `type`
- **签名**: `type KernelGraphColorStoreOp = 'store' | 'discard' | 'auto'`

### KernelGraphComputeEncoder

- **类型**: `interface`
- **签名**: `interface KernelGraphComputeEncoder { dispatch; dispatchIndirect }`
- **说明**: Declarative compute pass encoder lowering directly into `FrameRecorder`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `dispatch` | 是 | `(shader: ShaderProgramId, bindings: BindingSetId \| 0, uniformOffset: number, uni…) => void` |
| `dispatchIndirect` | 是 | `(shader: ShaderProgramId, bindings: BindingSetId \| 0, indirectBuffer: BufferId, …) => void` |

### KernelGraphComputePassDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphComputePassDesc { textureReads?; textureWrites?; bufferReads?; bufferWrites?; when?; prepare?; encode }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textureReads` | 否 | `readonly KernelGraphTextureRef[]` |
| `textureWrites` | 否 | `readonly KernelGraphTextureRef[]` |
| `bufferReads` | 否 | `readonly KernelGraphBufferHandle[]` |
| `bufferWrites` | 否 | `readonly KernelGraphBufferHandle[]` |
| `when` | 否 | `(frame: Frame) => boolean` |
| `prepare` | 否 | `(frame: Frame, resources: KernelGraphFrameResources) => void` |
| `encode` | 是 | `( pass: KernelGraphComputeEncoder, frame: Frame, resources: KernelGraphFrameResources, ) => void` |

### KernelGraphCopyBufferPassDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphCopyBufferPassDesc { source; sourceOffset?; destination; destinationOffset?; byteLength; when? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `KernelGraphBufferHandle` |
| `sourceOffset` | 否 | `number` |
| `destination` | 是 | `KernelGraphBufferHandle` |
| `destinationOffset` | 否 | `number` |
| `byteLength` | 是 | `number` |
| `when` | 否 | `(frame: Frame) => boolean` |

### KernelGraphCopyTexturePassDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphCopyTexturePassDesc { source; destination; width?; height?; depth?; when? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `KernelGraphTextureRef` |
| `destination` | 是 | `KernelGraphTextureRef` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `depth` | 否 | `number` |
| `when` | 否 | `(frame: Frame) => boolean` |

### KernelGraphDependencyInfo

- **类型**: `interface`
- **签名**: `interface KernelGraphDependencyInfo { kind; resource; fromPass; toPass }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `KernelGraphDependencyKind` |
| `resource` | 是 | `string` |
| `fromPass` | 是 | `string` |
| `toPass` | 是 | `string` |

### KernelGraphDependencyKind

- **类型**: `type`
- **签名**: `type KernelGraphDependencyKind = 'RAW' | 'WAR' | 'WAW'`

### KernelGraphDepthAttachment

- **类型**: `interface`
- **签名**: `interface KernelGraphDepthAttachment { target; loadOp?; storeOp?; readOnly?; clearDepth?; stencilLoadOp?; stencilStoreOp?; stencilReadOnly?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `KernelGraphTextureRef` |
| `loadOp` | 否 | `KernelGraphLoadOp<Frame>` |
| `storeOp` | 否 | `'store' \| 'discard'` |
| `readOnly` | 否 | `boolean` |
| `clearDepth` | 否 | `number` |
| `stencilLoadOp` | 否 | `KernelGraphLoadOp<Frame>` |
| `stencilStoreOp` | 否 | `'store' \| 'discard'` |
| `stencilReadOnly` | 否 | `boolean` |
| `clearStencil` | 否 | `number` |

### KernelGraphExecuteOptions

- **类型**: `interface`
- **签名**: `interface KernelGraphExecuteOptions { frameId?; beforePasses? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 否 | `number` |
| `beforePasses` | 否 | `(frame: Frame, resources: KernelGraphFrameResources) => void` |

### KernelGraphFrameResources

- **类型**: `interface`
- **签名**: `interface KernelGraphFrameResources { texture; buffer; writeUniform; beginBindingSet; bindTexture }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `(ref: KernelGraphTextureRef) => TextureOrTempId` |
| `buffer` | 是 | `(handle: KernelGraphBufferHandle) => BufferId` |
| `writeUniform` | 是 | `(data: ArrayBufferView) => { readonly offset: number; readonly length: number }` |
| `beginBindingSet` | 是 | `() => BindingSetBuilder` |
| `bindTexture` | 是 | `(builder: BindingSetBuilder, slot: number, ref: KernelGraphTextureRef) => void` |

### KernelGraphLoadOp

- **类型**: `type`
- **签名**: `type KernelGraphLoadOp = 'clear' | 'load' | ((frame: Frame) => 'clear' | 'load')`

### KernelGraphNativeUiPassDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphNativeUiPassDesc { backdrop; output }`
- **说明**: Rasterizes native UI against the specified color before it is composited.

| 成员 | 必填 | 类型 |
|---|---|---|
| `backdrop` | 是 | `KernelGraphTextureHandle` |
| `output` | 是 | `KernelGraphTextureHandle` |

### KernelGraphPassInfo

- **类型**: `interface`
- **签名**: `interface KernelGraphPassInfo { name; kind; index; rasterBatch; autoDiscardedAttachments }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `kind` | 是 | `KernelGraphPassKind` |
| `index` | 是 | `number` |
| `rasterBatch` | 是 | `number` |
| `autoDiscardedAttachments` | 是 | `readonly string[]` |

### KernelGraphPassKind

- **类型**: `type`
- **签名**: `type KernelGraphPassKind = | 'raster' | 'compute' | 'copy-texture' | 'native-ui' | 'copy-buffer' | 'mipgen' | 'readback'`

### KernelGraphRasterEncoder

- **类型**: `interface`
- **签名**: `interface KernelGraphRasterEncoder { drawRenderers; drawFullscreen; drawMesh; setShaderPipeline; setPipeline; setBindGroup; setVertexBuffer; setIndexBuffer, … (+6) }`
- **说明**: Declarative raster pass encoder lowering directly into `FrameRecorder` (zero JS heap allocs).

| 成员 | 必填 | 类型 |
|---|---|---|
| `drawRenderers` | 是 | `(desc: KernelDrawRenderersDesc) => void` |
| `drawFullscreen` | 是 | `(shader: ShaderProgramId, bindings?: BindingSetId \| 0, uniformOffset?: number, u…) => void` |
| `drawMesh` | 是 | `(mesh: MeshId, material: MaterialId, transformUniformOffset: number, passTag?: n…) => void` |
| `setShaderPipeline` | 是 | `(shader: ShaderProgramId, renderStateBits?: number, passAttachmentId?: number, v…) => void` |
| `setPipeline` | 是 | `(pso: PipelineId) => void` |
| `setBindGroup` | 是 | `(slot: number, bindingSet: BindingSetId, dynamicOffsets?: Uint32Array) => void` |
| `setVertexBuffer` | 是 | `(slot: number, bufferOrMesh: BufferId \| MeshId, offsetBytes?: number) => void` |
| `setIndexBuffer` | 是 | `(bufferOrMesh: BufferId \| MeshId, isUint32?: boolean, offsetBytes?: number) => void` |
| `draw` | 是 | `(vertexCount: number, instanceCount?: number, firstVertex?: number, firstInstanc…) => void` |
| `drawIndexed` | 是 | `(indexCount: number, instanceCount?: number, firstIndex?: number, baseVertex?: n…) => void` |
| `drawIndirect` | 是 | `(indirectBuffer: BufferId, offsetBytes?: number) => void` |
| `setViewport` | 是 | `(x: number, y: number, width: number, height: number, minDepth?: number, maxDept…) => void` |
| `setScissor` | 是 | `(x: number, y: number, width: number, height: number) => void` |
| `setStencilReference` | 是 | `(reference: number) => void` |

### KernelGraphRasterPassDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphRasterPassDesc { colorAttachments; depthAttachment?; reads?; bufferReads?; when?; prepare?; encode }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `colorAttachments` | 是 | `readonly KernelGraphColorAttachment<Frame>[]` |
| `depthAttachment` | 否 | `KernelGraphDepthAttachment<Frame>` |
| `reads` | 否 | `readonly KernelGraphTextureRef[]` |
| `bufferReads` | 否 | `readonly KernelGraphBufferHandle[]` |
| `when` | 否 | `(frame: Frame) => boolean` |
| `prepare` | 否 | `(frame: Frame, resources: KernelGraphFrameResources) => void` |
| `encode` | 是 | `( pass: KernelGraphRasterEncoder, frame: Frame, resources: KernelGraphFrameResources, ) => void` |

### KernelGraphReadbackPassDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphReadbackPassDesc { source; ticketId; when? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `KernelGraphTextureRef` |
| `ticketId` | 是 | `number \| ((frame: Frame) => number)` |
| `when` | 否 | `(frame: Frame) => boolean` |

### KernelGraphResourceInfo

- **类型**: `interface`
- **签名**: `interface KernelGraphResourceInfo { name; origin; format; width; height; sampleCount; mipLevelCount; arrayLayerCount, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `origin` | 是 | `KernelGraphResourceOrigin` |
| `format` | 是 | `GPUTextureFormat` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `sampleCount` | 是 | `1 \| 4` |
| `mipLevelCount` | 是 | `number` |
| `arrayLayerCount` | 是 | `number` |
| `dimension` | 否 | `'2d' \| '3d'` |
| `derivedUsage` | 是 | `number` |
| `firstPass` | 是 | `number` |
| `lastPass` | 是 | `number` |
| `estimatedBytes` | 是 | `number` |

### KernelGraphResourceOrigin

- **类型**: `type`
- **签名**: `type KernelGraphResourceOrigin = 'transient' | 'imported' | 'surface'`

### KernelGraphTextureDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphTextureDesc { format; width?; height?; scale?; sampleCount?; mipLevelCount?; arrayLayerCount?; dimension?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `GPUTextureFormat` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `scale` | 否 | `number` |
| `sampleCount` | 否 | `1 \| 4` |
| `mipLevelCount` | 否 | `number` |
| `arrayLayerCount` | 否 | `number` |
| `dimension` | 否 | `'2d' \| '3d'` |
| `depth` | 否 | `number` |
| `colorDomain` | 否 | `number` |

### KernelGraphTextureHandle

- **类型**: `interface`
- **签名**: `interface KernelGraphTextureHandle { kind; id; name; origin; format }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'graph-texture'` |
| `id` | 是 | `number` |
| `name` | 是 | `string` |
| `origin` | 是 | `KernelGraphResourceOrigin` |
| `format` | 是 | `GPUTextureFormat` |

### KernelGraphTextureRef

- **类型**: `type`
- **签名**: `type KernelGraphTextureRef = KernelGraphTextureHandle | KernelGraphTextureViewHandle`

### KernelGraphTextureUsage

- **类型**: `type`
- **签名**: `type KernelGraphTextureUsage = | 'color-write' | 'depth-write' | 'depth-read' | 'sampled-read' | 'storage-write' | 'copy-src' | 'copy-dst'`

### KernelGraphTextureViewDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphTextureViewDesc { baseMipLevel?; mipLevelCount?; baseArrayLayer?; aspect? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseMipLevel` | 否 | `number` |
| `mipLevelCount` | 否 | `number` |
| `baseArrayLayer` | 否 | `number` |
| `aspect` | 否 | `'all' \| 'depth-only' \| 'stencil-only'` |

### KernelGraphTextureViewHandle

- **类型**: `interface`
- **签名**: `interface KernelGraphTextureViewHandle { kind; texture; baseMipLevel; mipLevelCount?; baseArrayLayer; aspect }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'graph-texture-view'` |
| `texture` | 是 | `KernelGraphTextureHandle` |
| `baseMipLevel` | 是 | `number` |
| `mipLevelCount` | 否 | `number` |
| `baseArrayLayer` | 是 | `number` |
| `aspect` | 是 | `'all' \| 'depth-only' \| 'stencil-only'` |

### kernelHandleGeneration

- **类型**: `function`
- **签名**: `(handle: number) => number`

### kernelHandleSlot

- **类型**: `function`
- **签名**: `(handle: number) => number`

### kernelMat4Invert

- **类型**: `function`
- **签名**: `(m: ArrayLike<number>, out: Float32Array) => Float32Array`
- **说明**: Column-major 4x4 matrix inversion; a singular input writes identity to the first 16 elements.

### kernelMat4LookAt

- **类型**: `function`
- **签名**: `(eye: readonly [number, number, number], target: readonly [number, number, number], up: readonly [number, number, number], out: Float32Array) => Float32Array`
- **说明**: Column-major right-handed look-at view matrix.

### kernelMat4Multiply

- **类型**: `function`
- **签名**: `(a: ArrayLike<number>, b: ArrayLike<number>, out: Float32Array) => Float32Array`
- **说明**: Column-major 4x4 matrix multiply (`out = a * b`).

### kernelMat4Ortho

- **类型**: `function`
- **签名**: `(left: number, right: number, bottom: number, top: number, near: number, far: number, out: Float32Array) => Float32Array`
- **说明**: Column-major WebGPU [0, 1] NDC orthographic projection matrix.

### kernelMat4Perspective

- **类型**: `function`
- **签名**: `(fovYRad: number, aspect: number, near: number, far: number, out: Float32Array) => Float32Array`
- **说明**: Column-major WebGPU [0, 1] NDC perspective projection matrix.

### KernelMaterialDesc

- **类型**: `interface`
- **签名**: `interface KernelMaterialDesc { shaderProgramId; layoutFamilyId; renderStateBits; variantFlags?; queue?; baseColorTextureId?; normalTextureId?; metallicRoughnessTextureId?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shaderProgramId` | 是 | `ShaderProgramId` |
| `layoutFamilyId` | 是 | `number` |
| `renderStateBits` | 是 | `number` |
| `variantFlags` | 否 | `number` |
| `queue` | 否 | `number` |
| `baseColorTextureId` | 否 | `TextureId` |
| `normalTextureId` | 否 | `TextureId` |
| `metallicRoughnessTextureId` | 否 | `TextureId` |
| `emissiveTextureId` | 否 | `TextureId` |
| `occlusionTextureId` | 否 | `TextureId` |
| `samplerId` | 否 | `SamplerId` |
| `dynamicTextureIds` | 否 | `readonly DynamicTextureId[]` |
| `customBindings` | 否 | `readonly KernelCustomMaterialBinding[]` |
| `label` | 否 | `string` |

### KernelMeshDesc

- **类型**: `interface`
- **签名**: `interface KernelMeshDesc { vertexLayoutId; vertexCount; indexCount; isUint32Index?; topology?; submeshes?; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexLayoutId` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `isUint32Index` | 否 | `boolean` |
| `topology` | 否 | `number` |
| `submeshes` | 否 | `readonly KernelSubmeshDesc[]` |
| `label` | 否 | `string` |

### KernelOwnedAssetApi

- **类型**: `interface`
- **签名**: `interface KernelOwnedAssetApi { createMesh; updateMeshVertices?; updateMeshIndices?; updateMeshSubmeshes?; destroyMesh; createTexture; destroyTexture; createDynamicTexture, … (+11) }`
- **说明**: Resources created and owned by the kernel, including native desktop devices.

| 成员 | 必填 | 类型 |
|---|---|---|
| `createMesh` | 是 | `(desc: KernelMeshDesc, vertexBytes: Uint8Array, indexBytes?: Uint8Array) => Result<MeshId, KernelError>` |
| `updateMeshVertices` | 否 | `(id: MeshId, vertexBytes: Uint8Array) => Result<void, KernelError>` |
| `updateMeshIndices` | 否 | `(id: MeshId, indexBytes: Uint8Array, byteOffset?: number) => Result<void, KernelError>` |
| `updateMeshSubmeshes` | 否 | `(id: MeshId, submeshes: readonly KernelSubmeshDesc[]) => Result<void, KernelError>` |
| `destroyMesh` | 是 | `(id: MeshId) => Result<void, KernelError>` |
| `createTexture` | 是 | `(desc: KernelTextureDesc, initialBytes?: Uint8Array) => Result<TextureId, KernelError>` |
| `destroyTexture` | 是 | `(id: TextureId) => Result<void, KernelError>` |
| `createDynamicTexture` | 是 | `(desc: DynamicTextureDesc) => Result<DynamicTextureId, KernelError>` |
| `uploadDynamicTexture` | 是 | `(id: DynamicTextureId, revision: number, width: number, height: number, source: …) => Result<boolean, KernelError>` |
| `destroyDynamicTexture` | 是 | `(id: DynamicTextureId) => Result<void, KernelError>` |
| `createBuffer` | 是 | `(desc: KernelBufferDesc, initialBytes?: Uint8Array) => Result<BufferId, KernelError>` |
| `writeBuffer` | 是 | `(id: BufferId, offset: number, bytes: Uint8Array) => Result<void, KernelError>` |
| `destroyBuffer` | 是 | `(id: BufferId) => Result<void, KernelError>` |
| `createSampler` | 是 | `(desc: KernelSamplerDesc) => Result<SamplerId, KernelError>` |
| `destroySampler` | 是 | `(id: SamplerId) => Result<void, KernelError>` |
| `registerShaderProgram` | 是 | `(desc: KernelShaderProgramDesc) => Result<ShaderProgramId, KernelError>` |
| `destroyShaderProgram` | 是 | `(id: ShaderProgramId) => Result<void, KernelError>` |
| `createMaterial` | 是 | `(desc: KernelMaterialDesc, initialParamBytes: Uint8Array) => Result<MaterialId, KernelError>` |
| `destroyMaterial` | 是 | `(id: MaterialId) => Result<void, KernelError>` |

### KernelPipelineTargets

- **类型**: `interface`
- **签名**: `interface KernelPipelineTargets { sceneColor; sceneDepth?; shadowMap?; ldrColor?; currentColor?; outputTarget; extras?; setCurrentColor?, … (+1) }`
- **说明**: Named logical pipeline targets exposed to `KernelRenderFeature` authors.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneColor` | 是 | `KernelGraphTextureHandle` |
| `sceneDepth` | 否 | `KernelGraphTextureHandle` |
| `shadowMap` | 否 | `KernelGraphTextureHandle` |
| `ldrColor` | 否 | `KernelGraphTextureHandle` |
| `currentColor` | 否 | `KernelGraphTextureHandle` |
| `outputTarget` | 是 | `KernelGraphTextureHandle` |
| `extras` | 否 | `Readonly<Record<string, KernelGraphTextureHandle>>` |
| `setCurrentColor` | 否 | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | 否 | `(name: string, handle: KernelGraphTextureHandle) => void` |

### KernelPrimitiveTopology

- **类型**: `type`
- **签名**: `type KernelPrimitiveTopology = | 'triangle-list' | 'triangle-strip' | 'line-list' | 'line-strip' | 'point-list'`

### KernelReadbackResult

- **类型**: `interface`
- **签名**: `interface KernelReadbackResult { width; height; format; pixels }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `GPUTextureFormat` |
| `pixels` | 是 | `Uint8Array` |

### KernelRenderFeature

- **类型**: `interface`
- **签名**: `interface KernelRenderFeature { name; stage; dependencies?; enabled?; install }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `stage` | 是 | `KernelRenderFeatureStage` |
| `dependencies` | 否 | `readonly string[]` |
| `enabled` | 否 | `boolean` |
| `install` | 是 | `(builder: KernelRenderGraphBuilderLike<Frame>, targets: KernelPipelineTargets) => Result<void, KernelError>` |

### KernelRenderFeatureStage

- **类型**: `type`
- **签名**: `type KernelRenderFeatureStage = | 'before-shadow' | 'after-shadow' | 'environment' | 'before-scene' | 'before-opaque' | 'after-depth' | 'after-opaque' | 'before-medium' | 'before-transparent' | 'afte…`

### KernelRenderGraphBuilder

- **类型**: `class`
- **签名**: `class KernelRenderGraphBuilder { createTexture(), importTexture(), importSurface(), importBuffer(), view(), registerPassName(), addRasterPass(), addComputePass() }`

### KernelRenderGraphBuilderLike

- **类型**: `interface`
- **签名**: `interface KernelRenderGraphBuilderLike { createTexture; importTexture; importSurface; importBuffer; view; addRasterPass; addComputePass; addCopyTexturePass, … (+5) }`
- **说明**: Structural interface implemented by `KernelRenderGraphBuilder<Frame>`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `createTexture` | 是 | `(name: string, desc: KernelGraphTextureDesc) => Result<KernelGraphTextureHandle, KernelError>` |
| `importTexture` | 是 | `(name: string, desc: { readonly format: GPUTextureFormat; readonly width?: numbe…) => Result<KernelGraphTextureHandle, KernelError>` |
| `importSurface` | 是 | `(name: string, desc: { readonly format: GPUTextureFormat }, resolve?: (frame: Fr…) => Result<KernelGraphTextureHandle, KernelError>` |
| `importBuffer` | 是 | `(name: string, resolve: (frame: Frame) => BufferId) => Result<KernelGraphBufferHandle, KernelError>` |
| `view` | 是 | `(texture: KernelGraphTextureHandle, desc: KernelGraphTextureViewDesc) => KernelGraphTextureViewHandle` |
| `addRasterPass` | 是 | `(name: string, desc: KernelGraphRasterPassDesc<Frame>) => Result<void, KernelError>` |
| `addComputePass` | 是 | `(name: string, desc: KernelGraphComputePassDesc<Frame>) => Result<void, KernelError>` |
| `addCopyTexturePass` | 是 | `(name: string, desc: KernelGraphCopyTexturePassDesc<Frame>) => Result<void, KernelError>` |
| `addNativeUiPass` | 是 | `(name: string, desc: KernelGraphNativeUiPassDesc) => Result<void, KernelError>` |
| `addCopyBufferPass` | 是 | `(name: string, desc: KernelGraphCopyBufferPassDesc<Frame>) => Result<void, KernelError>` |
| `addMipGenPass` | 是 | `(name: string, target: KernelGraphTextureHandle, when?: (frame: Frame) => boolean) => Result<void, KernelError>` |
| `addReadbackPass` | 是 | `(name: string, desc: KernelGraphReadbackPassDesc<Frame>) => Result<void, KernelError>` |
| `installFeatures` | 是 | `(stage: KernelRenderFeatureStage, features: readonly KernelRenderFeature<Frame>[…) => Result<void, KernelError>` |

### KernelRenderGraphCompileOptions

- **类型**: `interface`
- **签名**: `interface KernelRenderGraphCompileOptions { surfaceSize }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surfaceSize` | 是 | `{ readonly width: number; readonly height: number }` |

### KernelRenderPassDesc

- **类型**: `interface`
- **签名**: `interface KernelRenderPassDesc { labelId?; colorAttachments; depthAttachment? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `labelId` | 否 | `number` |
| `colorAttachments` | 是 | `readonly KernelColorAttachmentDesc[]` |
| `depthAttachment` | 否 | `KernelDepthAttachmentDesc` |

### KernelRenderPipeline

- **类型**: `interface`
- **签名**: `interface KernelRenderPipeline { name; build }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `build` | 是 | `(builder: KernelRenderGraphBuilderLike<Frame>, features: readonly KernelRenderFe…) => Result<void, KernelError>` |

### KernelResourceKey

- **类型**: `type`
- **签名**: `type KernelResourceKey = string | number`

### KernelSamplerDesc

- **类型**: `interface`
- **签名**: `interface KernelSamplerDesc { magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; compare?; maxAnisotropy?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `magFilter` | 否 | `GPUFilterMode` |
| `minFilter` | 否 | `GPUFilterMode` |
| `mipmapFilter` | 否 | `GPUMipmapFilterMode` |
| `addressModeU` | 否 | `GPUAddressMode` |
| `addressModeV` | 否 | `GPUAddressMode` |
| `addressModeW` | 否 | `GPUAddressMode` |
| `compare` | 否 | `GPUCompareFunction` |
| `maxAnisotropy` | 否 | `number` |
| `label` | 否 | `string` |

### KernelSceneMatrixPages

- **类型**: `class`
- **签名**: `class KernelSceneMatrixPages { add(), remove(), clear() }`
- **说明**: Dense, bounded matrix pages.

### KernelSceneMatrixSlot

- **类型**: `interface`
- **签名**: `interface KernelSceneMatrixSlot { slot }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slot` | 是 | `number` |

### KernelScenePublication

- **类型**: `class`
- **签名**: `class KernelScenePublication { begin(), lights(), reject(), retry(), accept(), clear() }`
- **说明**: A receiver's last accepted FXK1 revision and quantized light table.

### KernelSceneSource

- **类型**: `class`
- **签名**: `class KernelSceneSource { scopeKey(), allocateObjectId(), releaseObjectId(), allocateSkinRange(), ensureMesh(), ensureTexture(), ensureMaterial(), ensureMaterialWithParams() }`
- **说明**: Isolated scene partition bound to a shared `KernelStandardSceneRenderer`.

### KernelSceneSourceCommitOptions

- **类型**: `interface`
- **签名**: `interface KernelSceneSourceCommitOptions { elapsedSeconds?; deltaSeconds?; lights?; meta?; deferCommit? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `elapsedSeconds` | 否 | `number \| undefined` |
| `deltaSeconds` | 否 | `number \| undefined` |
| `lights` | 否 | `readonly KernelStandardLightInput[] \| undefined` |
| `meta` | 否 | `KernelSceneSourceSyncMeta \| undefined` |
| `deferCommit` | 否 | `boolean \| undefined` |

### KernelSceneSourceIncrementalInput

- **类型**: `interface`
- **签名**: `interface KernelSceneSourceIncrementalInput { upserts?; removedEntityIds?; dirtyTransformEntityIds?; dirtyTransformMatrices?; dirtyTransformCount?; lights?; elapsedSeconds?; deltaSeconds? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `upserts` | 否 | `readonly KernelStandardRenderObjectInput[] \| undefined` |
| `removedEntityIds` | 否 | `readonly number[] \| undefined` |
| `dirtyTransformEntityIds` | 否 | `ArrayLike<number> \| undefined` |
| `dirtyTransformMatrices` | 否 | `Float32Array \| undefined` |
| `dirtyTransformCount` | 否 | `number \| undefined` |
| `lights` | 否 | `readonly KernelStandardLightInput[] \| undefined` |
| `elapsedSeconds` | 否 | `number \| undefined` |
| `deltaSeconds` | 否 | `number \| undefined` |

### KernelSceneSourceSyncMeta

- **类型**: `interface`
- **签名**: `interface KernelSceneSourceSyncMeta { hasTransparent; skinnedObjectCount?; fallbackDraws?; shadowCastersChanged?; upserts?; dirtyTransforms?; removed? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasTransparent` | 是 | `boolean` |
| `skinnedObjectCount` | 否 | `number \| undefined` |
| `fallbackDraws` | 否 | `readonly KernelUniformFallbackDraw[] \| undefined` |
| `shadowCastersChanged` | 否 | `boolean \| undefined` |
| `upserts` | 否 | `number \| undefined` |
| `dirtyTransforms` | 否 | `number \| undefined` |
| `removed` | 否 | `number \| undefined` |

### KernelShaderProgramDesc

- **类型**: `interface`
- **签名**: `interface KernelShaderProgramDesc { code; vertexEntryPoint?; fragmentEntryPoint?; computeEntryPoint?; layoutFamilyId; customMaterialLayout?; vertexBufferLayouts?; colorFormats?, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `vertexEntryPoint` | 否 | `string` |
| `fragmentEntryPoint` | 否 | `string` |
| `computeEntryPoint` | 否 | `string` |
| `layoutFamilyId` | 是 | `number` |
| `customMaterialLayout` | 否 | `readonly KernelCustomMaterialLayoutEntry[]` |
| `vertexBufferLayouts` | 否 | `readonly GPUVertexBufferLayout[]` |
| `colorFormats` | 否 | `readonly GPUTextureFormat[]` |
| `colorTargets` | 否 | `readonly KernelColorTargetDesc[]` |
| `depthFormat` | 否 | `GPUTextureFormat` |
| `depthStencil` | 否 | `KernelDepthStencilDesc` |
| `sampleCount` | 否 | `1 \| 4` |
| `alphaToCoverage` | 否 | `boolean` |
| `blendMode` | 否 | `KernelBlendMode` |
| `blendState` | 否 | `GPUBlendState` |
| `cullMode` | 否 | `GPUCullMode` |
| `frontFace` | 否 | `GPUFrontFace` |
| `primitiveTopology` | 否 | `\| 'triangle-list' \| 'triangle-strip' \| 'line-list' \| 'line-strip' \| 'point-list'` |
| `label` | 否 | `string` |

### KernelStandardAoInput

- **类型**: `interface`
- **签名**: `interface KernelStandardAoInput { enabled; radius?; intensity?; samples? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `radius` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `samples` | 否 | `number \| undefined` |

### KernelStandardBloomInput

- **类型**: `interface`
- **签名**: `interface KernelStandardBloomInput { enabled; threshold?; intensity?; radius? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `threshold` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `radius` | 否 | `number \| undefined` |

### KernelStandardCameraInput

- **类型**: `interface`
- **签名**: `interface KernelStandardCameraInput { viewProj; view?; proj?; position; clearColor?; clearColorOp?; clearDepthOp?; exposure?, … (+17) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewProj` | 是 | `Float32Array` |
| `view` | 否 | `Float32Array \| undefined` |
| `proj` | 否 | `Float32Array \| undefined` |
| `position` | 是 | `readonly [number, number, number]` |
| `clearColor` | 否 | `readonly [number, number, number, number] \| undefined` |
| `clearColorOp` | 否 | `'clear' \| 'load' \| undefined` |
| `clearDepthOp` | 否 | `'clear' \| 'load' \| undefined` |
| `exposure` | 否 | `number \| undefined` |
| `tonemap` | 否 | `KernelTonemapMode \| undefined` |
| `cullMask` | 否 | `number \| undefined` |
| `viewport` | 否 | `readonly [number, number, number, number] \| undefined` |
| `scissor` | 否 | `readonly [number, number, number, number] \| undefined` |
| `clippingPlane` | 否 | `readonly [number, number, number, number] \| undefined` |
| `clippingPlane1` | 否 | `readonly [number, number, number, number] \| undefined` |
| `clipIntersection` | 否 | `boolean \| undefined` |
| `sampleCount` | 否 | `1 \| 4 \| undefined` |
| `ao` | 否 | `KernelStandardAoInput \| undefined` |
| `bloom` | 否 | `KernelStandardBloomInput \| undefined` |
| `fxaa` | 否 | `boolean \| undefined` |
| `vignette` | 否 | `KernelStandardVignetteInput \| undefined` |
| `outputEffects` | 否 | `KernelStandardOutputEffectsInput \| undefined` |
| `transparentQueueCount` | 否 | `number \| undefined` |
| `hasTransmission` | 否 | `boolean \| undefined` |
| `transmissionPreEnd` | 否 | `number \| undefined` |
| `transmissionBackEnd` | 否 | `number \| undefined` |

### KernelStandardCompositeFrameInput

- **类型**: `interface`
- **签名**: `interface KernelStandardCompositeFrameInput { hasTransparent?; skinnedObjectCount?; fallbackDraws? }`
- **说明**: Frame input for multi-frontend composite frames where one or more `KernelSceneSource`s (e.g.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasTransparent` | 否 | `boolean \| undefined` |
| `skinnedObjectCount` | 否 | `number \| undefined` |
| `fallbackDraws` | 否 | `readonly KernelUniformFallbackDraw[] \| undefined` |

### KernelStandardCustomDraw

- **类型**: `interface`
- **签名**: `interface KernelStandardCustomDraw { shader; meshId; indexCount; vertexCount; isUint32Index; firstIndex; renderOrder?; baseVertex, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shader` | 是 | `ShaderProgramId` |
| `meshId` | 是 | `MeshId` |
| `indexCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `isUint32Index` | 是 | `boolean` |
| `firstIndex` | 是 | `number` |
| `renderOrder` | 否 | `number \| undefined` |
| `baseVertex` | 是 | `number` |
| `firstVertex` | 是 | `number` |
| `instanceCount` | 否 | `number \| undefined` |
| `firstInstance` | 否 | `number \| undefined` |
| `instanceBufferId` | 否 | `BufferId \| undefined` |
| `renderStateBits` | 否 | `number \| undefined` |
| `vertexLayoutId` | 否 | `number \| undefined` |
| `uniformSlot` | 否 | `number \| undefined` |
| `uniformBytes` | 否 | `Uint8Array \| undefined` |
| `textures` | 否 | `readonly KernelStandardCustomDrawTexture[] \| undefined` |

### KernelStandardCustomDrawTexture

- **类型**: `interface`
- **签名**: `interface KernelStandardCustomDrawTexture { slot; textureId; samplerSlot?; samplerId?; depthAspect?; cubeView? }`
- **说明**: Custom non-4BGL mesh draw executed inside the opaque or transparent pass (e.g., Three.js ShaderMaterial).

| 成员 | 必填 | 类型 |
|---|---|---|
| `slot` | 是 | `number` |
| `textureId` | 是 | `TextureOrTempId` |
| `samplerSlot` | 否 | `number \| undefined` |
| `samplerId` | 否 | `SamplerId \| undefined` |
| `depthAspect` | 否 | `boolean \| undefined` |
| `cubeView` | 否 | `boolean \| undefined` |

### KernelStandardCustomShaderOptions

- **类型**: `interface`
- **签名**: `interface KernelStandardCustomShaderOptions { vertexEntryPoint?; fragmentEntryPoint?; skinned?; blendMode?; blendState?; alphaToCoverage?; cullMode?; colorFormats?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexEntryPoint` | 否 | `string \| undefined` |
| `fragmentEntryPoint` | 否 | `string \| undefined` |
| `skinned` | 否 | `boolean \| undefined` |
| `blendMode` | 否 | `\| 'alpha' \| 'premultiplied' \| 'additive' \| 'multiply' \| 'subtractive' \| undefined` |
| `blendState` | 否 | `GPUBlendState \| undefined` |
| `alphaToCoverage` | 否 | `boolean \| undefined` |
| `cullMode` | 否 | `'back' \| 'front' \| 'none' \| undefined` |
| `colorFormats` | 否 | `readonly GPUTextureFormat[] \| undefined` |
| `colorWrite` | 否 | `boolean \| undefined` |
| `depthStencil` | 否 | `KernelDepthStencilDesc \| undefined` |
| `primitiveTopology` | 否 | `KernelPrimitiveTopology \| undefined` |
| `customMaterialLayout` | 否 | `readonly KernelCustomMaterialLayoutEntry[] \| undefined` |
| `label` | 否 | `string \| undefined` |

### KernelStandardCustomShadowDraw

- **类型**: `interface`
- **签名**: `interface KernelStandardCustomShadowDraw { shader; meshId; indexCount; vertexCount; isUint32Index; firstIndex; baseVertex; firstVertex, … (+6) }`
- **说明**: Custom non-4BGL mesh draw executed inside the shadow depth pass per cascade (e.g., instanced foliage).

| 成员 | 必填 | 类型 |
|---|---|---|
| `shader` | 是 | `ShaderProgramId` |
| `meshId` | 是 | `MeshId` |
| `indexCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `isUint32Index` | 是 | `boolean` |
| `firstIndex` | 是 | `number` |
| `baseVertex` | 是 | `number` |
| `firstVertex` | 是 | `number` |
| `instanceCount` | 否 | `number \| undefined` |
| `firstInstance` | 否 | `number \| undefined` |
| `instanceBufferId` | 否 | `BufferId \| undefined` |
| `worldMatrix` | 是 | `ArrayLike<number>` |
| `params` | 否 | `readonly [number, number, number, number] \| undefined` |
| `textures` | 否 | `readonly KernelStandardCustomDrawTexture[] \| undefined` |

### KernelStandardExternalSceneFrameInput

- **类型**: `interface`
- **签名**: `interface KernelStandardExternalSceneFrameInput { hasTransparent; skinnedObjectCount?; fallbackDraws? }`
- **说明**: Frame input for callers that already authored & committed `FXK1 SceneDelta` directly into the `RenderKernel` (e.g., `ThreeDirectSceneSink`), eliminating redundant object diffing.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasTransparent` | 是 | `boolean` |
| `skinnedObjectCount` | 否 | `number \| undefined` |
| `fallbackDraws` | 否 | `readonly KernelUniformFallbackDraw[] \| undefined` |

### KernelStandardFogInput

- **类型**: `interface`
- **签名**: `interface KernelStandardFogInput { mode; color; density?; heightFalloff?; near?; far?; maxOpacity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `'none' \| 'exp' \| 'exp2' \| 'linear'` |
| `color` | 是 | `readonly [number, number, number]` |
| `density` | 否 | `number \| undefined` |
| `heightFalloff` | 否 | `number \| undefined` |
| `near` | 否 | `number \| undefined` |
| `far` | 否 | `number \| undefined` |
| `maxOpacity` | 否 | `number \| undefined` |

### KernelStandardFrameInput

- **类型**: `interface`
- **签名**: `interface KernelStandardFrameInput { width; height; camera; elapsedSeconds?; deltaSeconds?; ambientColor?; skylight?; fog?, … (+28) }`

### KernelStandardGraphTopology

- **类型**: `interface`
- **签名**: `interface KernelStandardGraphTopology { hdrFormat; outputFormat; headless; hasExternalOutputTarget?; directTargetOutput?; outputColorFormats?; hasExternalDepthTarget?; hasBackgroundTexture?, … (+16) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hdrFormat` | 是 | `GPUTextureFormat` |
| `outputFormat` | 是 | `GPUTextureFormat` |
| `headless` | 是 | `boolean` |
| `hasExternalOutputTarget` | 否 | `boolean \| undefined` |
| `directTargetOutput` | 否 | `boolean \| undefined` |
| `outputColorFormats` | 否 | `readonly GPUTextureFormat[] \| undefined` |
| `hasExternalDepthTarget` | 否 | `boolean \| undefined` |
| `hasBackgroundTexture` | 否 | `boolean \| undefined` |
| `hasStencil` | 否 | `boolean \| undefined` |
| `hasTransmission` | 否 | `boolean \| undefined` |
| `supportsScene4Bgl` | 是 | `boolean` |
| `hasShadowLight` | 是 | `boolean` |
| `shadowAtlasDim` | 是 | `number` |
| `shadowAtlasHeight` | 否 | `number \| undefined` |
| `hasSkybox` | 是 | `boolean` |
| `hasTransparent` | 是 | `boolean` |
| `sampleCount` | 否 | `1 \| 4 \| undefined` |
| `aoEnabled` | 否 | `boolean \| undefined` |
| `mrtGBuffer` | 否 | `boolean \| undefined` |
| `bloomEnabled` | 是 | `boolean` |
| `fxaaEnabled` | 是 | `boolean` |
| `hasDebugLines` | 是 | `boolean` |
| `hasUiOverlay` | 是 | `boolean` |
| `hasReadback` | 是 | `boolean` |

### KernelStandardIncrementalFrameInput

- **类型**: `interface`
- **签名**: `interface KernelStandardIncrementalFrameInput { upserts?; removedEntityIds?; dirtyTransformEntityIds?; dirtyTransformMatrices?; dirtyTransformCount? }`
- **说明**: Incremental frame delta input when the caller (e.g.

| 成员 | 必填 | 类型 |
|---|---|---|
| `upserts` | 否 | `readonly KernelStandardRenderObjectInput[] \| undefined` |
| `removedEntityIds` | 否 | `readonly number[] \| undefined` |
| `dirtyTransformEntityIds` | 否 | `ArrayLike<number> \| undefined` |
| `dirtyTransformMatrices` | 否 | `Float32Array \| undefined` |
| `dirtyTransformCount` | 否 | `number \| undefined` |

### KernelStandardLightInput

- **类型**: `interface`
- **签名**: `interface KernelStandardLightInput { id; kind; position?; direction?; rectHalfHeight?; color; intensity; range?, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |
| `kind` | 是 | `'directional' \| 'point' \| 'spot' \| 'rect'` |
| `position` | 否 | `readonly [number, number, number] \| undefined` |
| `direction` | 否 | `readonly [number, number, number] \| undefined` |
| `rectHalfHeight` | 否 | `readonly [number, number, number, number] \| undefined` |
| `color` | 是 | `readonly [number, number, number]` |
| `intensity` | 是 | `number` |
| `range` | 否 | `number \| undefined` |
| `outerConeCos` | 否 | `number \| undefined` |
| `innerConeCos` | 否 | `number \| undefined` |
| `decay` | 否 | `number \| undefined` |
| `castShadow` | 否 | `boolean \| undefined` |
| `cascadeCount` | 否 | `number \| undefined` |
| `shadowNear` | 否 | `number \| undefined` |
| `shadowDistance` | 否 | `number \| undefined` |
| `shadowTarget` | 否 | `readonly [number, number, number] \| undefined` |
| `shadowViewProj` | 否 | `Float32Array \| undefined` |
| `shadowLayerMask` | 否 | `number \| undefined` |
| `shadowIntensity` | 否 | `number \| undefined` |

### KernelStandardMaterialCustomBinding

- **类型**: `type`
- **签名**: `type KernelStandardMaterialCustomBinding = | { readonly binding: number; readonly kind: 'texture'; readonly textureKey?: KernelResourceKey | undefined; readonly textureId?: TextureId | undefined; rea…`

### KernelStandardMaterialInput

- **类型**: `interface`
- **签名**: `interface KernelStandardMaterialInput { additive?; unlit?; fog?; vertexColors?; flatShading?; alphaHash?; alphaToCoverage?; premultipliedAlpha?, … (+14) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `additive` | 否 | `boolean \| undefined` |
| `unlit` | 否 | `boolean \| undefined` |
| `fog` | 否 | `boolean \| undefined` |
| `vertexColors` | 否 | `boolean \| undefined` |
| `flatShading` | 否 | `boolean \| undefined` |
| `alphaHash` | 否 | `boolean \| undefined` |
| `alphaToCoverage` | 否 | `boolean \| undefined` |
| `premultipliedAlpha` | 否 | `boolean \| undefined` |
| `noBlending` | 否 | `boolean \| undefined` |
| `depthWrite` | 否 | `boolean \| undefined` |
| `depthTest` | 否 | `boolean \| undefined` |
| `cullMode` | 否 | `'back' \| 'front' \| 'none' \| undefined` |
| `uvTransform` | 否 | `readonly [number, number, number, number, number, number] \| undefined` |
| `skinned` | 否 | `boolean \| undefined` |
| `primitiveTopology` | 否 | `KernelPrimitiveTopology \| undefined` |
| `samplerKey` | 否 | `KernelResourceKey \| undefined` |
| `flipYBaseColor` | 否 | `boolean \| undefined` |
| `customShaderKey` | 否 | `KernelResourceKey \| undefined` |
| `customShadowShaderKey` | 否 | `KernelResourceKey \| undefined` |
| `extraParams` | 否 | `Float32Array \| undefined` |
| `customBindings` | 否 | `readonly KernelStandardMaterialCustomBinding[] \| undefined` |
| `label` | 否 | `string \| undefined` |

### KernelStandardMeshInput

- **类型**: `interface`
- **签名**: `interface KernelStandardMeshInput { key; vertices; skinned?; vertexStrideFloats?; indices?; topology?; submeshes?; boundsMin?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `KernelResourceKey` |
| `vertices` | 是 | `Float32Array` |
| `skinned` | 否 | `boolean \| undefined` |
| `vertexStrideFloats` | 否 | `number \| undefined` |
| `indices` | 否 | `Uint16Array \| Uint32Array \| undefined` |
| `topology` | 否 | `KernelPrimitiveTopology \| undefined` |
| `submeshes` | 否 | `readonly KernelStandardSubmeshInput[] \| undefined` |
| `boundsMin` | 否 | `readonly [number, number, number] \| undefined` |
| `boundsMax` | 否 | `readonly [number, number, number] \| undefined` |
| `label` | 否 | `string \| undefined` |

### KernelStandardOutputEffectsInput

- **类型**: `interface`
- **签名**: `interface KernelStandardOutputEffectsInput { temperature?; tint?; shadowTint?; saturation?; contrast?; vignetteIntensity?; vignetteRadius?; vignetteSoftness?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `temperature` | 否 | `number \| undefined` |
| `tint` | 否 | `number \| undefined` |
| `shadowTint` | 否 | `readonly [number, number, number] \| undefined` |
| `saturation` | 否 | `number \| undefined` |
| `contrast` | 否 | `number \| undefined` |
| `vignetteIntensity` | 否 | `number \| undefined` |
| `vignetteRadius` | 否 | `number \| undefined` |
| `vignetteSoftness` | 否 | `number \| undefined` |
| `vignetteColor` | 否 | `readonly [number, number, number] \| undefined` |
| `grainIntensity` | 否 | `number \| undefined` |
| `grainSize` | 否 | `number \| undefined` |
| `elapsedSeconds` | 否 | `number \| undefined` |

### KernelStandardPipelineFrame

- **类型**: `interface`
- **签名**: `interface KernelStandardPipelineFrame { width; height; camera; skybox; clearColor; viewUniformOffset; viewUniformLength; mainCullId, … (+64) }`
- **说明**: Per-frame context passed to every built-in pass and installed `KernelRenderFeature`.

### KernelStandardPointShadowState

- **类型**: `interface`
- **签名**: `interface KernelStandardPointShadowState { lightIndex; baseSlot; position; near; far }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lightIndex` | 是 | `number` |
| `baseSlot` | 是 | `number` |
| `position` | 是 | `readonly [number, number, number]` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |

### KernelStandardRendererOptions

- **类型**: `interface`
- **签名**: `interface KernelStandardRendererOptions { shadowMapSize?; outputFormat?; hdrFormat?; headless?; defaultClearColor?; defaultAmbientColor?; uiOverlayAlphaMode?; retainForRecovery? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shadowMapSize` | 否 | `number \| undefined` |
| `outputFormat` | 否 | `GPUTextureFormat \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `headless` | 否 | `boolean \| undefined` |
| `defaultClearColor` | 否 | `readonly [number, number, number, number] \| undefined` |
| `defaultAmbientColor` | 否 | `readonly [number, number, number] \| undefined` |
| `uiOverlayAlphaMode` | 否 | `'premultiplied' \| 'straight' \| undefined` |
| `retainForRecovery` | 否 | `boolean \| undefined` |

### KernelStandardRenderObjectInput

- **类型**: `interface`
- **签名**: `interface KernelStandardRenderObjectInput { worldMatrix; tint?; skinSlot?; skinKey?; skinInLocalSpace?; skinAffinePoint?; queue?; drawParams? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldMatrix` | 是 | `Float32Array` |
| `tint` | 否 | `readonly [number, number, number, number] \| undefined` |
| `skinSlot` | 否 | `number \| undefined` |
| `skinKey` | 否 | `KernelResourceKey \| undefined` |
| `skinInLocalSpace` | 否 | `boolean \| undefined` |
| `skinAffinePoint` | 否 | `boolean \| undefined` |
| `queue` | 否 | `number \| undefined` |
| `drawParams` | 否 | `\| readonly [number, number, number, number, number, number, number, number] \| undefined` |

### KernelStandardSceneRenderer

- **类型**: `class`
- **签名**: `class KernelStandardSceneRenderer { create(), allocateRenderObjectId(), flushStagedSceneDelta(), createSceneSource(), getSceneSource(), listSceneSources(), allocateSkinRange(), releaseSkinRange() }`

### KernelStandardSceneStats

- **类型**: `interface`
- **签名**: `interface KernelStandardSceneStats { supportsScene4Bgl; graphCompilations; graphCacheHits; installedFeatureCount; objectCount; meshCount; materialCount; textureCount, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `supportsScene4Bgl` | 是 | `boolean` |
| `graphCompilations` | 是 | `number` |
| `graphCacheHits` | 是 | `number` |
| `installedFeatureCount` | 是 | `number` |
| `objectCount` | 是 | `number` |
| `meshCount` | 是 | `number` |
| `materialCount` | 是 | `number` |
| `textureCount` | 是 | `number` |
| `samplerCount` | 是 | `number` |
| `framesSubmitted` | 是 | `number` |
| `sceneRevision` | 是 | `number` |
| `shadowCacheHits` | 是 | `number` |
| `shadowCacheMisses` | 是 | `number` |
| `lastDirtyTransformCount` | 是 | `number` |
| `lastUpsertCount` | 是 | `number` |
| `lastRemoveCount` | 是 | `number` |

### KernelStandardShadowAtlasState

- **类型**: `interface`
- **签名**: `interface KernelStandardShadowAtlasState { textureId; cascadeCount; atlasDim; atlasWidth; atlasHeight; atlasCols; atlasRows; vps, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textureId` | 是 | `TextureId` |
| `cascadeCount` | 是 | `number` |
| `atlasDim` | 是 | `number` |
| `atlasWidth` | 是 | `number` |
| `atlasHeight` | 是 | `number` |
| `atlasCols` | 是 | `number` |
| `atlasRows` | 是 | `number` |
| `vps` | 是 | `readonly Float32Array[]` |
| `pointShadow` | 否 | `KernelStandardPointShadowState \| undefined` |

### KernelStandardSkyboxInput

- **类型**: `interface`
- **签名**: `interface KernelStandardSkyboxInput { zenithColor; horizonColor; groundColor?; intensity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `zenithColor` | 是 | `readonly [number, number, number]` |
| `horizonColor` | 是 | `readonly [number, number, number]` |
| `groundColor` | 否 | `readonly [number, number, number] \| undefined` |
| `intensity` | 否 | `number \| undefined` |

### KernelStandardSkylightInput

- **类型**: `interface`
- **签名**: `interface KernelStandardSkylightInput { skyColor; groundColor?; intensity?; direction? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skyColor` | 是 | `readonly [number, number, number]` |
| `groundColor` | 否 | `readonly [number, number, number] \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `direction` | 否 | `readonly [number, number, number] \| undefined` |

### KernelStandardSubmeshInput

- **类型**: `interface`
- **签名**: `interface KernelStandardSubmeshInput { firstIndex?; indexCount?; baseVertex?; firstVertex?; vertexCount? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `firstIndex` | 否 | `number \| undefined` |
| `indexCount` | 否 | `number \| undefined` |
| `baseVertex` | 否 | `number \| undefined` |
| `firstVertex` | 否 | `number \| undefined` |
| `vertexCount` | 否 | `number \| undefined` |

### KernelStandardTextureInput

- **类型**: `interface`
- **签名**: `interface KernelStandardTextureInput { key; width; height; rgbaBytes?; data?; format?; srgb?; mipLevelCount?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `KernelResourceKey` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `rgbaBytes` | 否 | `Uint8Array \| undefined` |
| `data` | 否 | `ArrayBufferView \| undefined` |
| `format` | 否 | `TextureFormatCode \| GPUTextureFormat \| undefined` |
| `srgb` | 否 | `boolean \| undefined` |
| `mipLevelCount` | 否 | `number \| undefined` |
| `arrayLayerCount` | 否 | `number \| undefined` |
| `generateMips` | 否 | `boolean \| undefined` |
| `label` | 否 | `string \| undefined` |

### KernelStandardVignetteInput

- **类型**: `interface`
- **签名**: `interface KernelStandardVignetteInput { enabled; intensity?; smoothness? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `intensity` | 否 | `number \| undefined` |
| `smoothness` | 否 | `number \| undefined` |

### KernelStandardWitnessFrameResult

- **类型**: `interface`
- **签名**: `interface KernelStandardWitnessFrameResult { receipt; image }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `receipt` | 是 | `FrameSubmitReceipt` |
| `image` | 是 | `KernelReadbackResult` |

### KernelStencilFaceState

- **类型**: `interface`
- **签名**: `interface KernelStencilFaceState { compare?; failOp?; depthFailOp?; passOp? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `compare` | 否 | `GPUCompareFunction` |
| `failOp` | 否 | `GPUStencilOperation` |
| `depthFailOp` | 否 | `GPUStencilOperation` |
| `passOp` | 否 | `GPUStencilOperation` |

### KernelSubmeshDesc

- **类型**: `interface`
- **签名**: `interface KernelSubmeshDesc { firstIndex?; indexCount?; baseVertex?; firstVertex?; vertexCount? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `firstIndex` | 否 | `number` |
| `indexCount` | 否 | `number` |
| `baseVertex` | 否 | `number` |
| `firstVertex` | 否 | `number` |
| `vertexCount` | 否 | `number` |

### KernelSurfaceMaterialInput

- **类型**: `interface`
- **签名**: `interface KernelSurfaceMaterialInput { key; baseColor; roughness?; metallic?; emissive?; normalScale?; normalScaleY?; occlusionStrength?, … (+24) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `KernelResourceKey` |
| `baseColor` | 是 | `readonly [number, number, number, number]` |
| `roughness` | 否 | `number \| undefined` |
| `metallic` | 否 | `number \| undefined` |
| `emissive` | 否 | `readonly [number, number, number] \| undefined` |
| `normalScale` | 否 | `number \| undefined` |
| `normalScaleY` | 否 | `number \| undefined` |
| `occlusionStrength` | 否 | `number \| undefined` |
| `envMapIntensity` | 否 | `number \| undefined` |
| `clearcoat` | 否 | `number \| undefined` |
| `clearcoatRoughness` | 否 | `number \| undefined` |
| `sheen` | 否 | `number \| undefined` |
| `sheenColor` | 否 | `readonly [number, number, number] \| undefined` |
| `sheenRoughness` | 否 | `number \| undefined` |
| `ior` | 否 | `number \| undefined` |
| `transmission` | 否 | `number \| undefined` |
| `anisotropy` | 否 | `number \| undefined` |
| `anisotropyRotation` | 否 | `number \| undefined` |
| `specularIntensity` | 否 | `number \| undefined` |
| `alphaMode` | 否 | `'opaque' \| 'mask' \| 'blend' \| undefined` |
| `alphaCutoff` | 否 | `number \| undefined` |
| `queue` | 否 | `number \| undefined` |
| `transparent` | 否 | `boolean \| undefined` |
| `doubleSided` | 否 | `boolean \| undefined` |
| `baseColorTextureKey` | 否 | `KernelResourceKey \| undefined` |
| `normalTextureKey` | 否 | `KernelResourceKey \| undefined` |
| `metallicRoughnessTextureKey` | 否 | `KernelResourceKey \| undefined` |
| `emissiveTextureKey` | 否 | `KernelResourceKey \| undefined` |
| `occlusionTextureKey` | 否 | `KernelResourceKey \| undefined` |
| `customShaderKey` | 否 | `KernelResourceKey \| undefined` |
| `customShadowShaderKey` | 否 | `KernelResourceKey \| undefined` |
| `label` | 否 | `string \| undefined` |

### KernelTextureDesc

- **类型**: `interface`
- **签名**: `interface KernelTextureDesc { width; height; format; usage?; mipLevelCount?; arrayLayerCount?; sampleCount?; dimension?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `TextureFormatCode` |
| `usage` | 否 | `number` |
| `mipLevelCount` | 否 | `number` |
| `arrayLayerCount` | 否 | `number` |
| `sampleCount` | 否 | `1 \| 4` |
| `dimension` | 否 | `'2d' \| '3d'` |
| `label` | 否 | `string` |

### KernelTextureViewSubresource

- **类型**: `interface`
- **签名**: `interface KernelTextureViewSubresource { baseMipLevel?; mipLevelCount?; baseArrayLayer?; aspect?; dimension? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseMipLevel` | 否 | `number` |
| `mipLevelCount` | 否 | `number` |
| `baseArrayLayer` | 否 | `number` |
| `aspect` | 否 | `'all' \| 'depth-only' \| 'stencil-only'` |
| `dimension` | 否 | `'2d' \| 'cube'` |

### KernelTonemapMode

- **类型**: `type`
- **签名**: `type KernelTonemapMode = 'aces' | 'agx' | 'reinhard' | 'neutral' | 'none'`
- **说明**: Closed output-transform tone curve vocabulary aligned with `@forgeax/engine-render`.

### KernelUniformFallbackDraw

- **类型**: `interface`
- **签名**: `interface KernelUniformFallbackDraw { layerMask?; entityOrder?; meshId; indexCount; vertexCount; isUint32Index; firstIndex; baseVertex, … (+35) }`
- **说明**: Resolved draw item used on the WebGL2 / GLES uniform-buffer fallback path (when `supportsScene4Bgl == false`).

### KernelVisibleLightSummary

- **类型**: `interface`
- **签名**: `interface KernelVisibleLightSummary { lightId; kind; castShadow; cascadeCount; screenCoverage }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lightId` | 是 | `LightId` |
| `kind` | 是 | `0 \| 1 \| 2` |
| `castShadow` | 是 | `boolean` |
| `cascadeCount` | 是 | `number` |
| `screenCoverage` | 是 | `number` |

### LAYOUT_FAMILY_SCENE_4BGL

- **类型**: `const`
- **签名**: `2`
- **说明**: Explicit fixed 4-BGL scene layout family (`[view, material, scene-objects+lights, instance-rows]`).

### LIGHT_KIND_DIRECTIONAL

- **类型**: `const`
- **签名**: `0`

### LIGHT_KIND_POINT

- **类型**: `const`
- **签名**: `1`

### LIGHT_KIND_RECT

- **类型**: `const`
- **签名**: `3`

### LIGHT_KIND_SPOT

- **类型**: `const`
- **签名**: `2`

### LIGHT_RECORD_WORDS

- **类型**: `const`
- **签名**: `16`

### LightId

- **类型**: `type`
- **签名**: `type LightId = number & { readonly __kernelBrand: 'LightId' }`

### LightInput

- **类型**: `interface`
- **签名**: `interface LightInput { lightId; kind; castShadow; cascadeCount?; layerMask?; range?; position; intensity, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lightId` | 是 | `LightId` |
| `kind` | 是 | `0 \| 1 \| 2` |
| `castShadow` | 是 | `boolean` |
| `cascadeCount` | 否 | `number` |
| `layerMask` | 否 | `number` |
| `range` | 否 | `number` |
| `position` | 是 | `readonly [number, number, number]` |
| `intensity` | 是 | `number` |
| `direction` | 是 | `readonly [number, number, number]` |
| `outerConeCos` | 否 | `number` |
| `color` | 是 | `readonly [number, number, number]` |

### LOAD_OP_CLEAR

- **类型**: `const`
- **签名**: `0`

### LOAD_OP_LOAD

- **类型**: `const`
- **签名**: `1`

### loadRenderKernelWasm

- **类型**: `function`
- **签名**: `(wasmBytes?: BufferSource) => Promise<Result<WasmKernelModule, KernelError>>`
- **说明**: Loads and initializes the lightweight pure-compute Rust WASM module (Node + Browser + Worker safe).

### makeTempTextureHandle

- **类型**: `function`
- **签名**: `(localId: number) => TempTextureId`

### MaterialId

- **类型**: `type`
- **签名**: `type MaterialId = number & { readonly __kernelBrand: 'MaterialId' }`

### MAX_BOUNDED_VOLUMETRIC_MEDIA

- **类型**: `const`
- **签名**: `4`

### MeshId

- **类型**: `type`
- **签名**: `type MeshId = number & { readonly __kernelBrand: 'MeshId' }`

### MutableKernelPipelineTargets

- **类型**: `interface`
- **签名**: `interface MutableKernelPipelineTargets { sceneColor; sceneDepth?; shadowMap?; ldrColor?; currentColor; outputTarget; extras; setCurrentColor, … (+1) }`
- **说明**: Mutable pipeline target carrier constructed by pipeline builders for ping-pong handoff.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneColor` | 是 | `KernelGraphTextureHandle` |
| `sceneDepth` | 否 | `KernelGraphTextureHandle` |
| `shadowMap` | 否 | `KernelGraphTextureHandle` |
| `ldrColor` | 否 | `KernelGraphTextureHandle` |
| `currentColor` | 是 | `KernelGraphTextureHandle` |
| `outputTarget` | 是 | `KernelGraphTextureHandle` |
| `extras` | 是 | `Record<string, KernelGraphTextureHandle>` |
| `setCurrentColor` | 是 | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | 是 | `(name: string, handle: KernelGraphTextureHandle) => void` |

### nextKernelGeneration

- **类型**: `function`
- **签名**: `(generation: number) => number`

### OBJ_FLAG_CAST_SHADOW

- **类型**: `const`
- **签名**: `number`

### OBJ_FLAG_FRUSTUM_CULLED

- **类型**: `const`
- **签名**: `number`

### OBJ_FLAG_GPU_DRIVEN

- **类型**: `const`
- **签名**: `number`

### OBJ_FLAG_MASKED

- **类型**: `const`
- **签名**: `number`

### OBJ_FLAG_RECEIVE_SHADOW

- **类型**: `const`
- **签名**: `number`

### OBJ_FLAG_TRANSPARENT

- **类型**: `const`
- **签名**: `number`

### OBJ_FLAG_VISIBLE

- **类型**: `const`
- **签名**: `number`

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### OP_REMOVE_OBJECTS

- **类型**: `const`
- **签名**: `2`

### OP_SET_DRAW_PARAMS

- **类型**: `const`
- **签名**: `5`

### OP_SET_ENVIRONMENT

- **类型**: `const`
- **签名**: `9`

### OP_SET_INSTANCES

- **类型**: `const`
- **签名**: `10`

### OP_SET_LIGHTS

- **类型**: `const`
- **签名**: `8`

### OP_SET_SKIN_JOINTS

- **类型**: `const`
- **签名**: `4`

### OP_SET_TRANSFORMS

- **类型**: `const`
- **签名**: `3`

### OP_UPDATE_MATERIAL_BINDINGS

- **类型**: `const`
- **签名**: `7`

### OP_UPDATE_MATERIAL_PARAMS

- **类型**: `const`
- **签名**: `6`

### OP_UPSERT_OBJECTS

- **类型**: `const`
- **签名**: `1`

### packKernelHandle

- **类型**: `function`
- **签名**: `(slot: number, generation: number) => number`

### packKernelMeshChannels

- **类型**: `function`
- **签名**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined) => { readonly vertices: Float32Array; readon…`

### packKernelMeshVertices

- **类型**: `function`
- **签名**: `(positions: ArrayLike<number>, normals?: ArrayLike<number> | undefined, uvs?: ArrayLike<number> | undefined, tangents?: ArrayLike<number> | undefined) => Float32Array`
- **说明**: Packs separate position/normal/uv/tangent streams into 12-float (48B) standard kernel vertices.

### packKernelSkinnedMeshChannels

- **类型**: `function`
- **签名**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined, skinIndices?: DesktopVertexInput | undefined…`

### packPsoKeyInto

- **类型**: `function`
- **签名**: `(out: Uint32Array, offset: number, shaderProgramId: number, vertexLayoutId: number, passAttachmentId: number, passTag: number, layoutFamilyId: number, renderStateBits: number, variantFlags: number) =…`
- **说明**: Packs the 128-bit integer PSO key identically to Rust `PsoKey::pack`: lo = (shaderProgramId:24 << 40) | (vertexLayoutId:16 << 24) | (passAttachmentId:16 << 8) | passTag:8 hi = (layoutFamilyId:16 << 48

### packTextureBindingSubresource

- **类型**: `function`
- **签名**: `(view?: KernelTextureViewSubresource) => number`

### parseKernelErrorCode

- **类型**: `function`
- **签名**: `(raw: unknown) => KernelErrorCode`

### PASS_TAG_CUSTOM

- **类型**: `const`
- **签名**: `16`

### PASS_TAG_DEPTH_PREPASS

- **类型**: `const`
- **签名**: `3`

### PASS_TAG_FORWARD_OPAQUE

- **类型**: `const`
- **签名**: `0`

### PASS_TAG_FORWARD_TRANSPARENT

- **类型**: `const`
- **签名**: `1`

### PASS_TAG_GBUFFER

- **类型**: `const`
- **签名**: `4`

### PASS_TAG_SHADOW_DEPTH

- **类型**: `const`
- **签名**: `2`

### PASS_TAG_VELOCITY

- **类型**: `const`
- **签名**: `5`

### PHYS_BEGIN_COMPUTE_PASS

- **类型**: `const`
- **签名**: `140`

### PHYS_BEGIN_RENDER_PASS

- **类型**: `const`
- **签名**: `131`

### PHYS_COPY_BUFFER

- **类型**: `const`
- **签名**: `145`

### PHYS_COPY_TEXTURE

- **类型**: `const`
- **签名**: `144`

### PHYS_DEF_BINDING_SET

- **类型**: `const`
- **签名**: `150`

### PHYS_DISPATCH

- **类型**: `const`
- **签名**: `141`

### PHYS_DISPATCH_INDIRECT

- **类型**: `const`
- **签名**: `142`

### PHYS_DRAW

- **类型**: `const`
- **签名**: `136`

### PHYS_DRAW_FULLSCREEN

- **类型**: `const`
- **签名**: `149`

### PHYS_DRAW_INDEXED

- **类型**: `const`
- **签名**: `137`

### PHYS_DRAW_INDIRECT

- **类型**: `const`
- **签名**: `138`

### PHYS_END_COMPUTE_PASS

- **类型**: `const`
- **签名**: `143`

### PHYS_END_RENDER_PASS

- **类型**: `const`
- **签名**: `139`

### PHYS_ENSURE_POOL_TEX

- **类型**: `const`
- **签名**: `129`

### PHYS_GENERATE_MIPS

- **类型**: `const`
- **签名**: `146`

### PHYS_RASTER_NATIVE_UI

- **类型**: `const`
- **签名**: `154`

### PHYS_REQUEST_READBACK

- **类型**: `const`
- **签名**: `147`

### PHYS_RETIRE_POOL_TEX

- **类型**: `const`
- **签名**: `130`

### PHYS_SET_BIND_GROUP

- **类型**: `const`
- **签名**: `133`

### PHYS_SET_IB

- **类型**: `const`
- **签名**: `135`

### PHYS_SET_PSO

- **类型**: `const`
- **签名**: `132`

### PHYS_SET_SCISSOR

- **类型**: `const`
- **签名**: `152`

### PHYS_SET_STENCIL_REF

- **类型**: `const`
- **签名**: `153`

### PHYS_SET_VB

- **类型**: `const`
- **签名**: `134`

### PHYS_SET_VIEWPORT

- **类型**: `const`
- **签名**: `151`

### PHYS_UPLOAD_GPU_SCENE

- **类型**: `const`
- **签名**: `148`

### PipelineId

- **类型**: `type`
- **签名**: `type PipelineId = number & { readonly __kernelBrand: 'PipelineId' }`

### PrefilteredEnvCubemapResult

- **类型**: `interface`
- **签名**: `interface PrefilteredEnvCubemapResult { faceSize; mipCount; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faceSize` | 是 | `number` |
| `mipCount` | 是 | `number` |
| `data` | 是 | `Uint8Array` |

### prefilterEnvironmentCubemapRgb32f

- **类型**: `function`
- **签名**: `(baseRgb32f: Float32Array, faceSize: number) => PrefilteredEnvCubemapResult`
- **说明**: Prefilters a base 6-face linear RGB Float32 cubemap (3 floats/texel, `+X, -X, +Y, -Y, +Z, -Z`) directly into a packed multi-mip RGBA16F PMREM cubemap without an intermediate FP16 round-trip.

### prefilterEnvironmentCubemapRgba16f

- **类型**: `function`
- **签名**: `(baseRgba16fBytes: Uint8Array | Uint16Array, faceSize: number) => PrefilteredEnvCubemapResult`
- **说明**: Prefilters a base 6-face RGBA16F cubemap into a packed multi-mip PMREM cubemap: - mip 0 ..

### psoKeyBigInt

- **类型**: `function`
- **签名**: `(w0: number, w1: number, w2: number, w3: number) => bigint`

### PsoKeyWords

- **类型**: `interface`
- **签名**: `interface PsoKeyWords { w0; w1; w2; w3 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `w0` | 是 | `number` |
| `w1` | 是 | `number` |
| `w2` | 是 | `number` |
| `w3` | 是 | `number` |

### PsoStatus

- **类型**: `type`
- **签名**: `type PsoStatus = 'ready' | 'compiling' | 'failed'`

### PsoTableEntry

- **类型**: `interface`
- **签名**: `interface PsoTableEntry { slotId; status; w0; w1; w2; w3 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slotId` | 是 | `number` |
| `status` | 是 | `PsoStatus` |
| `w0` | 是 | `number` |
| `w1` | 是 | `number` |
| `w2` | 是 | `number` |
| `w3` | 是 | `number` |

### RawWasmWgpuKernel

- **类型**: `interface`
- **签名**: `interface RawWasmWgpuKernel { free; set_capture_resolved; supports_scene_4bgl; gpu_memory_bytes; create_mesh; set_mesh_submeshes?; update_mesh_vertices?; destroy_mesh, … (+34) }`

### RENDER_STATE_ADDITIVE_BLEND

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_ALPHA_BLEND

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_CULL_BACK

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_CULL_FRONT

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_CULL_NONE

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_DEPTH_ALWAYS

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_DEPTH_GREATER_EQUAL

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_DEPTH_LESS

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_DEPTH_LESS_EQUAL

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_DEPTH_WRITE

- **类型**: `const`
- **签名**: `number`
- **说明**: Render-state bitmask flags decoded by native wgpu PSO compilation.

### RenderKernel

- **类型**: `interface`
- **签名**: `interface RenderKernel { backendKind; mode; caps; device; assets; beginSceneDelta; commitSceneDelta; getPoolTexture, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `backendKind` | 是 | `KernelBackendKind` |
| `mode` | 是 | `KernelBackendMode` |
| `caps` | 是 | `Readonly<RhiCaps>` |
| `device` | 是 | `RhiDevice` |
| `assets` | 是 | `KernelAssetApi` |
| `beginSceneDelta` | 是 | `(minBytes?: number) => SceneDeltaWriter` |
| `commitSceneDelta` | 是 | `(writer: SceneDeltaWriter) => Result<number, KernelError>` |
| `getPoolTexture` | 是 | `(poolSlotId: number) => Texture \| undefined` |
| `dispose` | 是 | `() => void` |

### RenderKernelExecutionTarget

- **类型**: `interface`
- **签名**: `interface RenderKernelExecutionTarget { backendKind; assets?; supportsScene4Bgl?; getWindowPhysicalSize?; beginSceneDelta?; commitSceneDelta?; beginFrame; cull, … (+11) }`
- **说明**: Minimal cross-backend kernel execution surface shared by WebGPU/Dawn (`WasmRenderKernel`), Browser WebGL2 WASM closure (`WasmWgpuRenderKernel`), and Desktop Native (`NativeRenderKernel`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `backendKind` | 是 | `KernelBackendKind` |
| `assets` | 否 | `Partial<KernelAssetApi>` |
| `supportsScene4Bgl` | 否 | `boolean \| (() => boolean)` |
| `getWindowPhysicalSize` | 否 | `() => Result<readonly [number, number], KernelError>` |
| `beginSceneDelta` | 否 | `(minBytes?: number) => SceneDeltaWriter` |
| `commitSceneDelta` | 否 | `(writer: SceneDeltaWriter) => Result<number, KernelError>` |
| `beginFrame` | 是 | `(frameId: number, surfaceWidth: number, surfaceHeight: number) => Result<FrameRecorder, KernelError>` |
| `cull` | 是 | `(params: KernelCullParams) => Result<KernelCullSummary, KernelError>` |
| `submitFrame` | 是 | `(recorder: FrameRecorder) => Result<FrameSubmitReceipt, KernelError>` |
| `preparePipelinedRecorder` | 否 | `(frameId: number, surfaceWidth: number, surfaceHeight: number) => FrameRecorder` |
| `submitPipelinedFrameAsync` | 否 | `(recorder: FrameRecorder, payload?: { readonly delta?: SceneDeltaWriter \| undefi…) => Result<number, KernelError>` |
| `readbackTicket` | 否 | `(ticketId: number) => Promise<Result<KernelReadbackResult, KernelError>>` |
| `readbackTicketSync` | 否 | `(ticketId: number) => Result<KernelReadbackResult, KernelError>` |
| `recoverDevice` | 否 | `() => Result<number, KernelError>` |
| `flush` | 否 | `() => Result<void, KernelError>` |
| `trimPoolTextures` | 否 | `() => Result<number, KernelError>` |
| `executeDirectCustomDraw` | 否 | `(desc: KernelDirectCustomDrawDesc) => Result<void, KernelError>` |
| `executeDirectClear` | 否 | `(desc: KernelDirectClearDesc) => Result<void, KernelError>` |
| `flushDeferredCommands` | 否 | `() => Result<void, KernelError>` |

### RenderKernelHotPath

- **类型**: `interface`
- **签名**: `interface RenderKernelHotPath { mode; ensureCapacity; borrowCullBuffers; runTransformAndCull; getComputedWorldAabbs; borrowWorldAabbCullBuffers; runCullWorldAabbs; borrowSortBuffers, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `KernelBackendMode` |
| `ensureCapacity` | 是 | `(count: number) => void` |
| `borrowCullBuffers` | 是 | `(count: number) => HotPathCullBuffers` |
| `runTransformAndCull` | 是 | `(count: number, cameraLayerMask: number, shadowCasterOnly: boolean, writeWorldAa…) => Uint32Array` |
| `getComputedWorldAabbs` | 是 | `(count: number) => Float32Array` |
| `borrowWorldAabbCullBuffers` | 是 | `(count: number, cameraCount: number) => HotPathWorldAabbCullBuffers` |
| `runCullWorldAabbs` | 是 | `(count: number, cameraCount: number) => { readonly bits: Uint32Array; readonly visibleCount: number…` |
| `borrowSortBuffers` | 是 | `(count: number) => HotPathSortBuffers` |
| `runSortTransparent` | 是 | `(count: number, eyeX: number, eyeY: number, eyeZ: number) => Uint32Array` |
| `dispose` | 是 | `() => void` |

### RenderObjectId

- **类型**: `type`
- **签名**: `type RenderObjectId = number & { readonly __kernelBrand: 'RenderObjectId' }`

### Result

- **类型**: `type`
- **签名**: `type Result = ResultOk<T> | ResultErr<E>`
- **说明**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### RhiPhysicalExecutor

- **类型**: `class`
- **签名**: `class RhiPhysicalExecutor { ensureSceneObjectsCapacity(), uploadSceneObjectsRange(), uploadSceneObjects(), uploadSceneLights(), uploadSkinJoints(), uploadInstanceRows(), updateMaterialParams(), registerExternalSurface() }`
- **说明**: Owns physical `@forgeax/engine-rhi` handles indexed by kernel `u32` IDs and executes resolved `PHYS_*` streams from `WasmRenderKernel`.

### SamplerId

- **类型**: `type`
- **签名**: `type SamplerId = number & { readonly __kernelBrand: 'SamplerId' }`

### SCENE_DELTA_HEADER_BYTES

- **类型**: `const`
- **签名**: `64`

### SCENE_DELTA_MAGIC

- **类型**: `const`
- **签名**: `1180191537`

### SCENE_DELTA_VERSION

- **类型**: `const`
- **签名**: `1`

### SceneDeltaWriter

- **类型**: `class`
- **签名**: `class SceneDeltaWriter { bindExternal(), reset(), ensureCapacity(), upsertObjects(), removeObjects(), setTransformRows(), setDrawParamRows(), setInstanceParams() }`
- **说明**: Reusable zero-allocation FXK1 binary writer.

### SceneInstanceParams

- **类型**: `interface`
- **签名**: `interface SceneInstanceParams { rows; colors; instanceIndices?; objectParamY?; objectParamZ?; startIndex? }`
- **说明**: Consecutive mesh instances sharing an optional RGB attribute and per-object TSL params.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rows` | 是 | `readonly { readonly objectId: RenderObjectId; readonly skinSlot: number }[]` |
| `colors` | 是 | `ArrayLike<number> \| undefined` |
| `instanceIndices` | 否 | `boolean \| undefined` |
| `objectParamY` | 否 | `number \| undefined` |
| `objectParamZ` | 否 | `number \| undefined` |
| `startIndex` | 否 | `number \| undefined` |

### SceneTransformRow

- **类型**: `interface`
- **签名**: `interface SceneTransformRow { objectId; world; offset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `objectId` | 是 | `RenderObjectId` |
| `world` | 是 | `T` |
| `offset` | 是 | `number` |

### ShaderProgramId

- **类型**: `type`
- **签名**: `type ShaderProgramId = number & { readonly __kernelBrand: 'ShaderProgramId' }`

### SlotLookupError

- **类型**: `type`
- **签名**: `type SlotLookupError = 'invalid' | 'stale' | 'destroyed' | 'capacity'`

### SMAA_AREA_HEIGHT

- **类型**: `const`
- **签名**: `80`

### SMAA_AREA_WIDTH

- **类型**: `const`
- **签名**: `80`

### SMAA_BLEND_PASS_WGSL

- **类型**: `const`
- **签名**: `"\n\nstruct SmaaVsOut {\n @builtin(position) position: vec4<f32>,\n @location(0) uv: vec2<f32>,\n};\n@vertex\nfn vs_main(@builtin(vertex_index) i: u32) -> SmaaVsOut {\n let p = vec2<f32>(f32((i << 1u…`
- **说明**: Pass 3: SMAA 1x Medium neighborhood blending.

### SMAA_EDGES_WGSL

- **类型**: `const`
- **签名**: `"\n\nstruct SmaaVsOut {\n @builtin(position) position: vec4<f32>,\n @location(0) uv: vec2<f32>,\n};\n@vertex\nfn vs_main(@builtin(vertex_index) i: u32) -> SmaaVsOut {\n let p = vec2<f32>(f32((i << 1u…`
- **说明**: Pass 1: SMAA 1x Medium color edge detection with discard-driven stencil mask write.

### SMAA_SEARCH_HEIGHT

- **类型**: `const`
- **签名**: `33`

### SMAA_SEARCH_WIDTH

- **类型**: `const`
- **签名**: `66`

### SMAA_WEIGHTS_WGSL

- **类型**: `const`
- **签名**: `"\n\nstruct SmaaVsOut {\n @builtin(position) position: vec4<f32>,\n @location(0) uv: vec2<f32>,\n};\n@vertex\nfn vs_main(@builtin(vertex_index) i: u32) -> SmaaVsOut {\n let p = vec2<f32>(f32((i << 1u…`
- **说明**: Pass 2: SMAA 1x Medium blending weight calculation (stencil-masked to detected edge pixels).

### SmaaGpuResources

- **类型**: `interface`
- **签名**: `interface SmaaGpuResources { areaTexture; searchTexture; linearSampler; edgesShader; weightsShader; blendShader; outputFormat; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `areaTexture` | 是 | `TextureId` |
| `searchTexture` | 是 | `TextureId` |
| `linearSampler` | 是 | `SamplerId` |
| `edgesShader` | 是 | `ShaderProgramId` |
| `weightsShader` | 是 | `ShaderProgramId` |
| `blendShader` | 是 | `ShaderProgramId` |
| `outputFormat` | 是 | `GPUTextureFormat` |
| `dispose` | 是 | `() => void` |

### SmaaKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface SmaaKernelFeatureHandle { feature; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | 是 | `() => void` |

### SmaaKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface SmaaKernelFeatureOptions { name?; stage?; outputFormat?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `outputFormat` | 否 | `GPUTextureFormat \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### SORT_BACK_TO_FRONT

- **类型**: `const`
- **签名**: `2`

### SORT_FRONT_TO_BACK

- **类型**: `const`
- **签名**: `1`

### SORT_MATERIAL_PSO

- **类型**: `const`
- **签名**: `3`

### SORT_NONE

- **类型**: `const`
- **签名**: `0`

### SsrKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface SsrKernelFeatureHandle { feature; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | 是 | `() => void` |

### SsrKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface SsrKernelFeatureOptions { name?; stage?; hdrFormat?; maxDistance?; maxRoughness?; thickness?; intensity?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `maxDistance` | 否 | `number \| undefined` |
| `maxRoughness` | 否 | `number \| undefined` |
| `thickness` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### STORE_OP_DISCARD

- **类型**: `const`
- **签名**: `1`

### STORE_OP_STORE

- **类型**: `const`
- **签名**: `0`

### SURFACE_SWAPCHAIN_HANDLE

- **类型**: `const`
- **签名**: `2147483647`
- **说明**: Reserved TextureId targeting the attached native swapchain surface directly.

### SURFACE_SWAPCHAIN_TARGET

- **类型**: `const`
- **签名**: `TextureOrTempId`

### SurfaceId

- **类型**: `type`
- **签名**: `type SurfaceId = number & { readonly __kernelBrand: 'SurfaceId' }`

### TaaKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface TaaKernelFeatureHandle { feature; resetHistory; setBlendFactor; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `resetHistory` | 是 | `() => void` |
| `setBlendFactor` | 是 | `(blend: number) => void` |
| `dispose` | 是 | `() => void` |

### TaaKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface TaaKernelFeatureOptions { name?; stage?; hdrFormat?; historyPool?; blendFactor?; varianceClipGamma?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `blendFactor` | 否 | `number \| undefined` |
| `varianceClipGamma` | 否 | `number \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### TEMP_TEXTURE_TAG_BIT

- **类型**: `const`
- **签名**: `2147483648`

### TemporalHistoryDesc

- **类型**: `interface`
- **签名**: `interface TemporalHistoryDesc { width; height; format; dimension?; depth?; mipLevelCount?; usage? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `TextureFormatCode \| GPUTextureFormat` |
| `dimension` | 否 | `'2d' \| '3d'` |
| `depth` | 否 | `number` |
| `mipLevelCount` | 否 | `number` |
| `usage` | 否 | `number` |

### TemporalHistoryPool

- **类型**: `class`
- **签名**: `class TemporalHistoryPool { acquire(), peek(), advanceFrame(), invalidate(), invalidateAll(), release(), dispose(), createPair() }`
- **说明**: Shared double-buffered temporal history pool owned by `KernelStandardSceneRenderer` (or instantiated standalone over any `KernelOwnedAssetApi`).

### TemporalHistorySlot

- **类型**: `interface`
- **签名**: `interface TemporalHistorySlot { key; read; write; historyValid; width; height; depth; dimension, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `read` | 是 | `TextureId` |
| `write` | 是 | `TextureId` |
| `historyValid` | 是 | `boolean` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `depth` | 是 | `number` |
| `dimension` | 是 | `'2d' \| '3d'` |
| `format` | 是 | `TextureFormatCode` |
| `generation` | 是 | `number` |

### TempTextureId

- **类型**: `type`
- **签名**: `type TempTextureId = number & { readonly __kernelBrand: 'TempTextureId' }`

### TEXTURE_FORMAT_ASTC_4X4_UNORM

- **类型**: `const`
- **签名**: `27`

### TEXTURE_FORMAT_ASTC_4X4_UNORM_SRGB

- **类型**: `const`
- **签名**: `28`

### TEXTURE_FORMAT_ASTC_6X6_UNORM

- **类型**: `const`
- **签名**: `37`

### TEXTURE_FORMAT_ASTC_6X6_UNORM_SRGB

- **类型**: `const`
- **签名**: `38`

### TEXTURE_FORMAT_BC1_RGBA_UNORM

- **类型**: `const`
- **签名**: `29`

### TEXTURE_FORMAT_BC1_RGBA_UNORM_SRGB

- **类型**: `const`
- **签名**: `30`

### TEXTURE_FORMAT_BC2_RGBA_UNORM

- **类型**: `const`
- **签名**: `31`

### TEXTURE_FORMAT_BC2_RGBA_UNORM_SRGB

- **类型**: `const`
- **签名**: `32`

### TEXTURE_FORMAT_BC3_RGBA_UNORM

- **类型**: `const`
- **签名**: `33`

### TEXTURE_FORMAT_BC3_RGBA_UNORM_SRGB

- **类型**: `const`
- **签名**: `34`

### TEXTURE_FORMAT_BC4_R_UNORM

- **类型**: `const`
- **签名**: `21`

### TEXTURE_FORMAT_BC5_RG_UNORM

- **类型**: `const`
- **签名**: `20`

### TEXTURE_FORMAT_BC6H_RGB_UFLOAT

- **类型**: `const`
- **签名**: `22`

### TEXTURE_FORMAT_BC7_RGBA_UNORM

- **类型**: `const`
- **签名**: `18`

### TEXTURE_FORMAT_BC7_RGBA_UNORM_SRGB

- **类型**: `const`
- **签名**: `19`

### TEXTURE_FORMAT_BGRA8_UNORM

- **类型**: `const`
- **签名**: `3`

### TEXTURE_FORMAT_BGRA8_UNORM_SRGB

- **类型**: `const`
- **签名**: `4`

### TEXTURE_FORMAT_DEPTH24_PLUS

- **类型**: `const`
- **签名**: `14`

### TEXTURE_FORMAT_DEPTH24_PLUS_STENCIL8

- **类型**: `const`
- **签名**: `15`

### TEXTURE_FORMAT_DEPTH32_FLOAT

- **类型**: `const`
- **签名**: `6`

### TEXTURE_FORMAT_EAC_R11_UNORM

- **类型**: `const`
- **签名**: `25`

### TEXTURE_FORMAT_EAC_RG11_UNORM

- **类型**: `const`
- **签名**: `26`

### TEXTURE_FORMAT_ETC2_RGB8_UNORM

- **类型**: `const`
- **签名**: `35`

### TEXTURE_FORMAT_ETC2_RGB8_UNORM_SRGB

- **类型**: `const`
- **签名**: `36`

### TEXTURE_FORMAT_ETC2_RGBA8_UNORM

- **类型**: `const`
- **签名**: `23`

### TEXTURE_FORMAT_ETC2_RGBA8_UNORM_SRGB

- **类型**: `const`
- **签名**: `24`

### TEXTURE_FORMAT_R16_FLOAT

- **类型**: `const`
- **签名**: `10`

### TEXTURE_FORMAT_R32_FLOAT

- **类型**: `const`
- **签名**: `12`

### TEXTURE_FORMAT_R8_UNORM

- **类型**: `const`
- **签名**: `8`

### TEXTURE_FORMAT_RG11B10_UFLOAT

- **类型**: `const`
- **签名**: `7`

### TEXTURE_FORMAT_RG16_FLOAT

- **类型**: `const`
- **签名**: `11`

### TEXTURE_FORMAT_RG32_FLOAT

- **类型**: `const`
- **签名**: `17`

### TEXTURE_FORMAT_RG8_UNORM

- **类型**: `const`
- **签名**: `9`

### TEXTURE_FORMAT_RGB10A2_UNORM

- **类型**: `const`
- **签名**: `16`

### TEXTURE_FORMAT_RGBA16_FLOAT

- **类型**: `const`
- **签名**: `5`

### TEXTURE_FORMAT_RGBA32_FLOAT

- **类型**: `const`
- **签名**: `13`

### TEXTURE_FORMAT_RGBA8_UNORM

- **类型**: `const`
- **签名**: `1`

### TEXTURE_FORMAT_RGBA8_UNORM_SRGB

- **类型**: `const`
- **签名**: `2`

### textureFormatBlockLayout

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => TextureFormatBlockLayout`

### TextureFormatBlockLayout

- **类型**: `interface`
- **签名**: `interface TextureFormatBlockLayout { blockWidth; blockHeight; bytesPerBlock }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `blockWidth` | 是 | `number` |
| `blockHeight` | 是 | `number` |
| `bytesPerBlock` | 是 | `number` |

### textureFormatBytesPerPixel

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => number`

### TextureFormatCode

- **类型**: `type`
- **签名**: `type TextureFormatCode = | typeof TEXTURE_FORMAT_RGBA8_UNORM | typeof TEXTURE_FORMAT_RGBA8_UNORM_SRGB | typeof TEXTURE_FORMAT_BGRA8_UNORM | typeof TEXTURE_FORMAT_BGRA8_UNORM_SRGB | typeof TEXTURE_FOR…`

### textureFormatCodeToGPUTextureFormat

- **类型**: `function`
- **签名**: `(code: number) => GPUTextureFormat`

### TextureId

- **类型**: `type`
- **签名**: `type TextureId = number & { readonly __kernelBrand: 'TextureId' }`

### TextureOrTempId

- **类型**: `type`
- **签名**: `type TextureOrTempId = TextureId | DynamicTextureId | TempTextureId | SurfaceId`

### UniformSliceHandle

- **类型**: `type`
- **签名**: `type UniformSliceHandle = number & { readonly __kernelBrand: 'UniformSliceHandle' }`

### unwrapRhiWgpuHandle

- **类型**: `function`
- **签名**: `(handle: unknown) => unknown`
- **说明**: Extracts the underlying wasm-bindgen handle from an `@forgeax/engine-rhi-wgpu` wrapper if present.

### UPSERT_RECORD_WORDS

- **类型**: `const`
- **签名**: `14`

### UpsertObjectInput

- **类型**: `interface`
- **签名**: `interface UpsertObjectInput { objectId; meshId; submeshStart?; submeshCount?; materialId; layerMask?; objFlags?; skinSlot?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `objectId` | 是 | `RenderObjectId` |
| `meshId` | 是 | `MeshId` |
| `submeshStart` | 否 | `number` |
| `submeshCount` | 否 | `number` |
| `materialId` | 是 | `MaterialId` |
| `layerMask` | 否 | `number` |
| `objFlags` | 否 | `number` |
| `skinSlot` | 否 | `number` |
| `queue` | 否 | `number` |
| `entityOrder` | 否 | `number` |
| `localBoundsMin` | 是 | `readonly [number, number, number]` |
| `localBoundsMax` | 是 | `readonly [number, number, number]` |

### VfxEmitterDesc

- **类型**: `interface`
- **签名**: `interface VfxEmitterDesc { position; velocity?; velocitySpread?; positionSpread?; color?; size?; endSizeScale?; lifetime?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `readonly [number, number, number]` |
| `velocity` | 否 | `readonly [number, number, number] \| undefined` |
| `velocitySpread` | 否 | `readonly [number, number, number] \| undefined` |
| `positionSpread` | 否 | `readonly [number, number, number] \| undefined` |
| `color` | 否 | `readonly [number, number, number, number] \| undefined` |
| `size` | 否 | `number \| undefined` |
| `endSizeScale` | 否 | `number \| undefined` |
| `lifetime` | 否 | `number \| undefined` |
| `ratePerSecond` | 否 | `number \| undefined` |
| `fadeAlpha` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### VfxKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface VfxKernelFeatureHandle { feature; maxParticles; emitterCount; spawn; addEmitter; updateEmitter; removeEmitter; setDeltaTime, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `maxParticles` | 是 | `number` |
| `emitterCount` | 是 | `number` |
| `spawn` | 是 | `(desc: VfxParticleSpawnDesc) => void` |
| `addEmitter` | 是 | `(desc: VfxEmitterDesc) => number` |
| `updateEmitter` | 是 | `(id: number, patch: Partial<VfxEmitterDesc>) => boolean` |
| `removeEmitter` | 是 | `(id: number) => boolean` |
| `setDeltaTime` | 是 | `(dtSeconds: number) => void` |
| `clear` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### VfxKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface VfxKernelFeatureOptions { name?; stage?; hdrFormat?; maxParticles?; gravity?; drag?; blendMode?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `maxParticles` | 否 | `number \| undefined` |
| `gravity` | 否 | `readonly [number, number, number] \| undefined` |
| `drag` | 否 | `number \| undefined` |
| `blendMode` | 否 | `'alpha' \| 'additive' \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### VfxParticleSpawnDesc

- **类型**: `interface`
- **签名**: `interface VfxParticleSpawnDesc { position; velocity?; color?; size?; endSizeScale?; lifetime?; fadeAlpha? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `readonly [number, number, number]` |
| `velocity` | 否 | `readonly [number, number, number] \| undefined` |
| `color` | 否 | `readonly [number, number, number, number] \| undefined` |
| `size` | 否 | `number \| undefined` |
| `endSizeScale` | 否 | `number \| undefined` |
| `lifetime` | 否 | `number \| undefined` |
| `fadeAlpha` | 否 | `boolean \| undefined` |

### VIEW_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `1392`

### VIEW_UNIFORM_SLOT_STRIDE

- **类型**: `const`
- **签名**: `1536`

### VolumetricFogKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface VolumetricFogKernelFeatureHandle { feature; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | 是 | `() => void` |

### VolumetricFogKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface VolumetricFogKernelFeatureOptions { name?; stage?; hdrFormat?; froxelDims?; near?; far?; density?; heightFalloff?, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `froxelDims` | 否 | `readonly [number, number, number] \| undefined` |
| `near` | 否 | `number \| undefined` |
| `far` | 否 | `number \| undefined` |
| `density` | 否 | `number \| undefined` |
| `heightFalloff` | 否 | `number \| undefined` |
| `baseHeight` | 否 | `number \| undefined` |
| `albedo` | 否 | `readonly [number, number, number] \| undefined` |
| `anisotropy` | 否 | `number \| undefined` |
| `sunDirection` | 否 | `readonly [number, number, number] \| undefined` |
| `sunColor` | 否 | `readonly [number, number, number] \| undefined` |
| `sunIntensity` | 否 | `number \| undefined` |
| `temporalBlend` | 否 | `number \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### WasmHotPathAccel

- **类型**: `class`
- **签名**: `class WasmHotPathAccel { mem(), syncViews(), ensureCapacity(), borrowCullBuffers(), borrowWorldAabbCullBuffers(), runCullWorldAabbs(), runTransformAndCull(), getComputedWorldAabbs() }`

### WasmRenderKernel

- **类型**: `class`
- **签名**: `class WasmRenderKernel { mem(), createAssetApi(), commitSceneDelta(), syncSceneObjectsGpuToExecutor(), syncSceneLightsGpuToExecutor(), beginFrame(), cull(), submitFrame() }`

### WasmWgpuKernelModule

- **类型**: `interface`
- **签名**: `interface WasmWgpuKernelModule { WasmWgpuRenderKernel; kernelWasmMemory }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `WasmWgpuRenderKernel` | 是 | `new ( rawDevice: unknown, adapterName?: string \| null, backendName?: string \| null, ) => RawWasmWgp…` |
| `kernelWasmMemory` | 是 | `() => WebAssembly.Memory` |

### WasmWgpuKernelOptions

- **类型**: `interface`
- **签名**: `interface WasmWgpuKernelOptions { captureResolved?; adapterName?; backendName? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `captureResolved` | 否 | `boolean \| undefined` |
| `adapterName` | 否 | `string \| undefined` |
| `backendName` | 否 | `string \| undefined` |

### WasmWgpuRenderKernel

- **类型**: `class`
- **签名**: `class WasmWgpuRenderKernel { mem(), setCaptureResolved(), supportsScene4Bgl(), gpuMemoryBytes(), createAssetApi(), commitSceneDelta(), beginFrame(), cull() }`

### WGSL_KERNEL_4BGL_DEPTH

- **类型**: `const`
- **签名**: `"\nstruct ViewUniform {\n view_proj: mat4x4<f32>,\n cascade_vp: array<mat4x4<f32>, 4>,\n cascade_splits: vec4<f32>,\n cascade_atlas_rect: array<vec4<f32>, 4>,\n camera_pos_exposure: vec4<f32>,\n sky_…`

### WGSL_KERNEL_4BGL_NORMAL

- **类型**: `const`
- **签名**: `"\nstruct ViewUniform {\n view_proj: mat4x4<f32>,\n cascade_vp: array<mat4x4<f32>, 4>,\n cascade_splits: vec4<f32>,\n cascade_atlas_rect: array<vec4<f32>, 4>,\n camera_pos_exposure: vec4<f32>,\n sky_…`

### WGSL_KERNEL_4BGL_PBR

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_UNLIT_PRIMITIVE

- **类型**: `const`
- **签名**: `"\nstruct ViewUniform {\n view_proj: mat4x4<f32>,\n cascade_vp: array<mat4x4<f32>, 4>,\n cascade_splits: vec4<f32>,\n cascade_atlas_rect: array<vec4<f32>, 4>,\n camera_pos_exposure: vec4<f32>,\n sky_…`

### WGSL_KERNEL_BLOOM_BLUR_V

- **类型**: `const`
- **签名**: `"\nstruct BloomBlurUniform {\n`

### WGSL_KERNEL_BLOOM_COMPOSITE

- **类型**: `const`
- **签名**: `"\nstruct BloomUniform {\n`

### WGSL_KERNEL_BLOOM_EXTRACT_H

- **类型**: `const`
- **签名**: `"\nstruct BloomUniform {\n params: vec4<f32>,\n};\n@group(0) @binding(0) var t_src: texture_2d<f32>;\n@group(0) @binding(1) var s_src: sampler;\n@group(0) @binding(2) var<uniform> u_bloom: BloomUnifo…`

### WGSL_KERNEL_DEBUG_LINES

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_ENV_BACKGROUND

- **类型**: `const`
- **签名**: `"\n@group(0) @binding(0) var t_bg: texture_2d<f32>;\n@group(0) @binding(1) var s_bg: sampler;\n@group(0) @binding(2) var<uniform> u_bg: vec4<f32>;\nstruct VsOut {\n @builtin(position) pos: vec4<f32>,…`

### WGSL_KERNEL_FXAA

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_DEPTH

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SKYBOX

- **类型**: `const`
- **签名**: `"\nstruct SkyUniform {\n inv_view_proj: mat4x4<f32>,\n zenith_intensity: vec4<f32>,\n horizon_pad: vec4<f32>,\n ground_pad: vec4<f32>,\n};\n@group(0) @binding(0) var<uniform> u_sky: SkyUniform;\nstru…`

### WGSL_KERNEL_SSAO

- **类型**: `const`
- **签名**: `"\nstruct AoUniform {\n inv_proj: mat4x4<f32>,\n params: vec4<f32>,`

### WGSL_KERNEL_SSAO_MSAA

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_TONEMAP_OUTPUT

- **类型**: `const`
- **签名**: `"\nstruct OutputUniform {\n`
- **说明**: Multi-curve Output Transform supporting ACES, AgX, Reinhard, Neutral, and None + optional Vignette.

### WGSL_KERNEL_UI_OVERLAY

- **类型**: `const`
- **签名**: `"\n@group(0) @binding(0) var t_ui: texture_2d<f32>;\n@group(0) @binding(1) var s_ui: sampler;\nstruct VsOut {\n @builtin(position) pos: vec4<f32>,\n @location(0) uv: vec2<f32>,\n};\n@vertex\nfn vs_ma…`

### WGSL_KERNEL_UI_OVERLAY_STRAIGHT

- **类型**: `const`
- **签名**: `"\n@group(0) @binding(0) var t_ui: texture_2d<f32>;\n@group(0) @binding(1) var s_ui: sampler;\nstruct VsOut {\n @builtin(position) pos: vec4<f32>,\n @location(0) uv: vec2<f32>,\n};\n@vertex\nfn vs_ma…`

### WGSL_KERNEL_UNIFORM_PBR

- **类型**: `const`
- **签名**: `string`
