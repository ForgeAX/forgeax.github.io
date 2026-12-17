# @forgeax/engine/render-kernel

> ForgeAX Engine 0.7.1 · Tier: `game` · 1403 exports

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel';
```

## Exports

### AccelerationStructureBindingLayout

- **Kind**: `type`
- **Signature**: `type AccelerationStructureBindingLayout = Readonly<Record<string, never>>`

### AccelerationStructureBuildPreference

- **Kind**: `type`
- **Signature**: `type AccelerationStructureBuildPreference = 'fast-trace' | 'fast-build'`

### AccelerationStructureUpdateMode

- **Kind**: `type`
- **Signature**: `type AccelerationStructureUpdateMode = 'rebuild' | 'refit'`

### addForwardDirectionalShadowRouteAPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: ForwardDirectionalShadowRouteAPassInput) => Result<KernelGraphTextureHandle, KernelError>`
- **Summary**: Installs the authoritative Route A `forward-directional-shadow` pass into `builder`.

### AddKernelDeferredGtaoOptions

- **Kind**: `interface`
- **Signature**: `interface AddKernelDeferredGtaoOptions { mainDepth; normalPacked?; sceneTemporal?; destination; hzb; width; height; compactGbuffer?, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `mainDepth` | yes | `KernelGraphTextureHandle` |
| `normalPacked` | no | `KernelGraphTextureHandle \| undefined` |
| `sceneTemporal` | no | `KernelGraphTextureHandle \| undefined` |
| `destination` | yes | `KernelGraphTextureHandle` |
| `hzb` | yes | `KernelDepthPyramidGraphOutput` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `compactGbuffer` | no | `boolean \| undefined` |
| `spatialFilter` | no | `boolean \| undefined` |
| `temporalFilter` | no | `boolean \| undefined` |
| `downsample` | no | `boolean \| undefined` |
| `useNormals` | no | `boolean \| undefined` |
| `useCompute` | no | `boolean \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `shaders` | yes | `KernelHdrpAoShaders` |
| `onHistoryAdvance` | no | `((frames: number) => void) \| undefined` |

### addKernelDeferredGtaoPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelDeferredGtaoOptions) => Result<void, KernelError>`
- **Summary**: Installs Deferred / Pre-Opaque HDRP Screen GTAO (`gtao-calc-compute` or raster `gtao-calc` -> optional `gtao-spatial` -> optional `gtao-temporal` with motion-vector reprojection -> `gtao-resolve`) ont

### AddKernelDeferredSsaoOptions

- **Kind**: `interface`
- **Signature**: `interface AddKernelDeferredSsaoOptions { mainDepth; normalPacked; destination; hzb; width; height; compactGbuffer?; shaders }`

| Member | Required | Type |
|---|---|---|
| `mainDepth` | yes | `KernelGraphTextureHandle` |
| `normalPacked` | yes | `KernelGraphTextureHandle` |
| `destination` | yes | `KernelGraphTextureHandle` |
| `hzb` | yes | `KernelDepthPyramidGraphOutput` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `compactGbuffer` | no | `boolean \| undefined` |
| `shaders` | yes | `KernelHdrpAoShaders` |

### addKernelDeferredSsaoPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelDeferredSsaoOptions) => Result<void, KernelError>`
- **Summary**: Installs multi-mip Deferred HDRP Screen SSAO (`ssao-setup-half` -> `ssao-setup-quarter` -> `ssao-quarter` -> `ssao-half` -> `ssao-calc` consuming GBuffer `normalPacked`, `mainDepth`, and shared `hzb` 

### AddKernelDeferredSsrOptions

- **Kind**: `interface`
- **Signature**: `interface AddKernelDeferredSsrOptions { hdrColor; mainDepth; normalPacked; compactMaterial?; reflectionFallback; specularResponse; sceneTemporal; hzb, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `hdrColor` | yes | `KernelGraphTextureHandle` |
| `mainDepth` | yes | `KernelGraphTextureHandle` |
| `normalPacked` | yes | `KernelGraphTextureHandle` |
| `compactMaterial` | no | `KernelGraphTextureHandle \| undefined` |
| `reflectionFallback` | yes | `KernelGraphTextureHandle` |
| `specularResponse` | yes | `KernelGraphTextureHandle` |
| `sceneTemporal` | yes | `KernelGraphTextureHandle` |
| `hzb` | yes | `KernelDepthPyramidGraphOutput` |
| `hdrFormat` | yes | `GPUTextureFormat` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `traceScale` | no | `number \| undefined` |
| `execution` | no | `'compute' \| 'fragment' \| undefined` |
| `hitColorHalf` | no | `KernelGraphTextureHandle \| undefined` |
| `externalSceneColorHistory` | no | `KernelGraphTextureHandle \| undefined` |
| `historySource` | no | `KernelGraphTextureHandle \| undefined` |
| `deferHistoryCapture` | no | `boolean \| undefined` |
| `targets` | no | `MutableKernelPipelineTargets \| undefined` |
| `historyPool` | yes | `TemporalHistoryPool` |
| `shaders` | yes | `KernelDeferredSsrShaders` |
| `onOutput` | no | `((output: KernelDeferredSsrGraphOutput) => void) \| undefined` |

### addKernelDeferredSsrPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelDeferredSsrOptions) => Result<void, KernelError>`
- **Summary**: Installs the full deferred HZB SSR pipeline onto `KernelRenderGraph` (compute OR WebGL2 `PORTABLE_FRAGMENT` fallback), supporting compact `standard-gbuffer/4` (`gbuffer-b` at `@binding(14)` and `@bind

### AddKernelDepthPyramidOptions

- **Kind**: `interface`
- **Signature**: `interface AddKernelDepthPyramidOptions { label?; reduction?; depth; depthSampleCount?; width?; height?; paddedView?; mipLevelLimit?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `label` | no | `string \| undefined` |
| `reduction` | no | `KernelDepthPyramidReduction \| undefined` |
| `depth` | yes | `KernelGraphTextureHandle` |
| `depthSampleCount` | no | `1 \| 4 \| undefined` |
| `width` | no | `number \| undefined` |
| `height` | no | `number \| undefined` |
| `paddedView` | no | `boolean \| undefined` |
| `mipLevelLimit` | no | `number \| undefined` |
| `multisampled` | no | `KernelDepthPyramidMsaaMode \| undefined` |
| `supportsCompute` | yes | `boolean` |
| `supportsStorageTexture` | no | `boolean \| undefined` |
| `shaders` | yes | `KernelDepthPyramidShaders` |
| `targets` | no | `MutableKernelPipelineTargets \| undefined` |

### addKernelDepthPyramidPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelDepthPyramidOptions) => Result<KernelDepthPyramidGraphOutput, KernelError>`
- **Summary**: Installs a single per-view `r32float` conservative HZB pyramid (`hzb-seed` + `hzb-reduce-1..N`) into `KernelRenderGraph`, backed by `TransientTexturePool`.

### AddKernelForwardSsaoOptions

- **Kind**: `interface`
- **Signature**: `interface AddKernelForwardSsaoOptions { targets; mainDepth; hdrFormat; isMsaaDepth; shaders; destination?; hzb?; width?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `targets` | yes | `MutableKernelPipelineTargets` |
| `mainDepth` | yes | `KernelGraphTextureHandle` |
| `hdrFormat` | yes | `GPUTextureFormat` |
| `isMsaaDepth` | yes | `boolean` |
| `shaders` | yes | `KernelHdrpAoShaders` |
| `destination` | no | `KernelGraphTextureHandle \| undefined` |
| `hzb` | no | `KernelDepthPyramidGraphOutput \| undefined` |
| `width` | no | `number \| undefined` |
| `height` | no | `number \| undefined` |

### addKernelForwardSsaoPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelForwardSsaoOptions) => Result<void, KernelError>`
- **Summary**: Retired post-opaque Forward SSAO compatibility guard (`E-P0-6`).

### AddKernelPreOpaqueScreenSsaoOptions

- **Kind**: `interface`
- **Signature**: `interface AddKernelPreOpaqueScreenSsaoOptions { mainDepth; hzb; destination; width; height; shaders; targets? }`

| Member | Required | Type |
|---|---|---|
| `mainDepth` | yes | `KernelGraphTextureHandle` |
| `hzb` | yes | `KernelDepthPyramidGraphOutput` |
| `destination` | yes | `KernelGraphTextureHandle` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `shaders` | yes | `KernelHdrpAoShaders` |
| `targets` | no | `MutableKernelPipelineTargets \| undefined` |

### addKernelPreOpaqueScreenSsaoPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelPreOpaqueScreenSsaoOptions) => Result<void, KernelError>`
- **Summary**: Installs pre-opaque single-channel Forward Screen SSAO (`ssao-calc`, `fs_ssao_full_depth`) reading single-sample/resolved `mainDepth` + shared HZB mip 0 and writing `r8unorm` visibility into `destinat

### AddKernelSsrHistoryCaptureOptions

- **Kind**: `interface`
- **Signature**: `interface AddKernelSsrHistoryCaptureOptions { label?; source; destination; downsampleShader; sampler? }`

| Member | Required | Type |
|---|---|---|
| `label` | no | `string \| undefined` |
| `source` | yes | `KernelGraphTextureHandle` |
| `destination` | yes | `KernelGraphTextureHandle` |
| `downsampleShader` | yes | `ShaderProgramId` |
| `sampler` | no | `SamplerId \| undefined` |

### addKernelSsrSceneColorHistoryCapturePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelSsrHistoryCaptureOptions) => Result<void, KernelError>`
- **Summary**: Downsamples a settled post-opaque / post-scene linear HDR color target into a half-res `hdrFormat` history texture for next-frame Deferred SSR or Forward Inline SSR (`#5615`).

### addStandardOitCompositePass

- **Kind**: `function`
- **Signature**: `<Frame = KernelStandardPipelineFrame>(builder: KernelRenderGraphBuilderLike<Frame>, input: StandardOitCompositePassInput<Frame>) => Result<void, KernelError>`
- **Summary**: Adds the `standard-oit-composite` raster pass consuming resolved `oit-accum` + `oit-weight` targets produced by `standard-oit-accumulate` and blending premultiplied-over onto `targetColor`.

### admitStaticShadowAtlas

- **Kind**: `function`
- **Signature**: `(atlasWidth: number, atlasHeight: number, bytesPerPixel?: number, budgetBytes?: number) => { readonly admitted: boolean; readonly bytes: number; }`
- **Summary**: Budget admission for a persistent static shadow depth atlas.

### allocateOitTargets

- **Kind**: `function`
- **Signature**: `<Frame = KernelStandardPipelineFrame>(builder: KernelRenderGraphBuilderLike<Frame>, options?: OitGraphTargetOptions) => Result<OitGraphTargets, KernelError>`
- **Summary**: Allocates the authoritative 2-target WBOIT pair (`oit-accum`, `oit-weight`) on a render graph, plus 4x MSAA accumulation attachments resolving into the 1x pair when `sampleCount === 4`.

### applyTsrJitterToCamera

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput, frameIndex: number, renderWidth: number, renderHeight: number, renderScale: number, usePrimePeriod?: boolean, out?: TsrCameraJitterScratch) => KernelStandardCamera…`
- **Summary**: Applies subpixel Halton(2,3) jitter to a camera's projection & viewProj matrices (preserving `unjitteredViewProj` and `jitterNdc` for TAA, TSR & Lumen HWRT reprojection).

### ATMOSPHERE_BACKGROUND_PASS_NAME

- **Kind**: `const`
- **Signature**: `"atmosphere-background"`

### ATMOSPHERE_BACKGROUND_PRE_OPAQUE_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"atmosphere-background-pre-opaque"`

### ATMOSPHERE_CLOUD_SOURCES_EXTRAS_KEY

- **Kind**: `const`
- **Signature**: `"atmosphereCloudSources"`

### ATMOSPHERE_COMPOSITION_PASS_NAME

- **Kind**: `const`
- **Signature**: `"atmosphere-opaque-composition"`

### ATMOSPHERE_EXTRAS_KEY

- **Kind**: `const`
- **Signature**: `"atmosphere"`

### ATMOSPHERE_LUT_AERIAL_FAST_KEY

- **Kind**: `const`
- **Signature**: `"atmo-lut-aerial-fast"`

### ATMOSPHERE_LUT_AERIAL_PERSPECTIVE_KEY

- **Kind**: `const`
- **Signature**: `"atmo-lut-aerial-perspective"`

### ATMOSPHERE_LUT_AERIAL_TRANSMITTANCE_KEY

- **Kind**: `const`
- **Signature**: `"atmo-lut-aerial-transmittance"`

### ATMOSPHERE_LUT_DISTANT_KEY

- **Kind**: `const`
- **Signature**: `"atmo-lut-distant"`

### ATMOSPHERE_LUT_MULTISCATTER_KEY

- **Kind**: `const`
- **Signature**: `"atmo-lut-multiscatter"`

### ATMOSPHERE_LUT_PACKED_AERIAL_FAST_KEY

- **Kind**: `const`
- **Signature**: `"atmo-lut-packed-aerial-fast"`

### ATMOSPHERE_LUT_PACKED_AERIAL_KEY

- **Kind**: `const`
- **Signature**: `"atmo-lut-packed-aerial"`

### ATMOSPHERE_LUT_PACKED_MEDIUM_KEY

- **Kind**: `const`
- **Signature**: `"atmo-lut-packed-medium"`

### ATMOSPHERE_LUT_SKY_VIEW_KEY

- **Kind**: `const`
- **Signature**: `"atmo-lut-sky-view"`

### ATMOSPHERE_LUT_TRANSMITTANCE_KEY

- **Kind**: `const`
- **Signature**: `"atmo-lut-transmittance"`

### ATMOSPHERE_OPAQUE_FOG_HANDLED_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"opaque-fog-handled"`

### ATMOSPHERE_SKY_FEATURE_NAME

- **Kind**: `const`
- **Signature**: `"kernel.atmosphere-sky"`

### AtmosphereSkyIblBinding

- **Kind**: `interface`
- **Signature**: `interface AtmosphereSkyIblBinding { textureId; mipCount }`

| Member | Required | Type |
|---|---|---|
| `textureId` | yes | `TextureId` |
| `mipCount` | yes | `number` |

### AtmosphereSkyKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface AtmosphereSkyKernelFeatureHandle { feature; aerialFeature?; iblFeature?; setSunDirection; setParams; getSnapshot?; syncIbl?; setCloudShadowSource, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `aerialFeature` | no | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `iblFeature` | no | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `setSunDirection` | yes | `(dir: readonly [number, number, number]) => void` |
| `setParams` | yes | `(params: AtmosphereSkyRuntimeParams) => void` |
| `getSnapshot` | no | `() => AtmosphereSkyRuntimeParams` |
| `syncIbl` | no | `(active: boolean, signature: string \| undefined) => { readonly binding: AtmosphereSkyIblBinding \| undefined; re…` |
| `setCloudShadowSource` | yes | `(source: KernelStandardCloudShadowSource \| undefined) => void` |
| `dispose` | yes | `() => void` |

### AtmosphereSkyKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface AtmosphereSkyKernelFeatureOptions { name?; stage?; aerialStage?; hdrFormat?; supportsCompute?; ownsOpaqueFog?; sunDirection?; sunColor?, … (+24) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `aerialStage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `ownsOpaqueFog` | no | `boolean \| undefined` |
| `sunDirection` | no | `readonly [number, number, number] \| undefined` |
| `sunColor` | no | `readonly [number, number, number] \| undefined` |
| `sunIntensity` | no | `number \| undefined` |
| `skyLuminanceFactor` | no | `readonly [number, number, number] \| undefined` |
| `turbidity` | no | `number \| undefined` |
| `mieAnisotropy` | no | `number \| undefined` |
| `groundColor` | no | `readonly [number, number, number] \| undefined` |
| `exposureScale` | no | `number \| undefined` |
| `sunAngularRadius` | no | `number \| undefined` |
| `physical` | no | `boolean \| undefined` |
| `planetRadius` | no | `number \| undefined` |
| `atmosphereHeight` | no | `number \| undefined` |
| `rayleighScattering` | no | `readonly [number, number, number] \| undefined` |
| `rayleighScaleHeight` | no | `number \| undefined` |
| `mieScattering` | no | `number \| undefined` |
| `mieAbsorption` | no | `number \| undefined` |
| `mieScaleHeight` | no | `number \| undefined` |
| `absorption` | no | `readonly [number, number, number] \| undefined` |
| `absorptionPeakHeight` | no | `number \| undefined` |
| `absorptionHalfWidth` | no | `number \| undefined` |
| `multipleScattering` | no | `number \| undefined` |
| `aerialPerspectiveDistanceScale` | no | `number \| undefined` |
| `aerialPerspectiveStartDepth` | no | `number \| undefined` |
| `aerialPerspectiveQuality` | no | `'rgb' \| 'fast' \| undefined` |
| `backgroundOnly` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### AtmosphereSkyRuntimeParams

- **Kind**: `type`
- **Signature**: `type AtmosphereSkyRuntimeParams = Partial< Omit<AtmosphereSkyKernelFeatureOptions, 'name' | 'stage' | 'hdrFormat' | 'enabled'> >`

### AUTO_EXPOSURE_CANDIDATE_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"auto-exposure-candidate"`

### AUTO_EXPOSURE_HISTOGRAM_BYTES

- **Kind**: `const`
- **Signature**: `number`

### AUTO_EXPOSURE_PARAMS_BYTES

- **Kind**: `const`
- **Signature**: `48`

### AUTO_EXPOSURE_STATE_BUFFER_BYTES

- **Kind**: `const`
- **Signature**: `256`

### AutoExposureCapabilityWarning

- **Kind**: `interface`
- **Signature**: `interface AutoExposureCapabilityWarning { code; capability; fallback; message }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'auto-exposure-capability-unavailable'` |
| `capability` | yes | `'rgba32float-renderable'` |
| `fallback` | yes | `'neutral-candidate'` |
| `message` | yes | `string` |

### AutoExposureExecutionPath

- **Kind**: `type`
- **Signature**: `type AutoExposureExecutionPath = 'compute' | 'raster' | 'degraded'`

### AutoExposureInspection

- **Kind**: `interface`
- **Signature**: `interface AutoExposureInspection { mode; actualState; executionPath; compensationEv; rangeEv; rates; historyGeneration; warning? }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `KernelStandardAutoExposureMode` |
| `actualState` | yes | `'manual' \| 'preparing' \| 'gpu-resident' \| 'degraded'` |
| `executionPath` | yes | `AutoExposureExecutionPath` |
| `compensationEv` | yes | `number` |
| `rangeEv` | yes | `readonly [number, number]` |
| `rates` | yes | `readonly [number, number]` |
| `historyGeneration` | yes | `number` |
| `warning` | no | `AutoExposureCapabilityWarning \| undefined` |

### AutoExposureKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface AutoExposureKernelFeatureHandle { feature; halfResFeature?; setParams; setViewport?; resetHistory; getCandidateBufferId; getReadStateBuffer; inspect, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `halfResFeature` | no | `undefined` |
| `setParams` | yes | `(params: { readonly mode?: KernelStandardAutoExposureMode \| undefined; readonly …) => void` |
| `setViewport` | no | `(width: number, height: number) => boolean` |
| `resetHistory` | yes | `() => void` |
| `getCandidateBufferId` | yes | `() => BufferId` |
| `getReadStateBuffer` | yes | `() => BufferId` |
| `inspect` | yes | `() => AutoExposureInspection` |
| `dispose` | yes | `() => void` |

### AutoExposureKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface AutoExposureKernelFeatureOptions { name?; stage?; hdrFormat?; supportsCompute?; storageBuffersPerShaderStage?; rgba32floatRenderable?; onWarning?; mode?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `storageBuffersPerShaderStage` | no | `number \| undefined` |
| `rgba32floatRenderable` | no | `boolean \| undefined` |
| `onWarning` | no | `((warning: AutoExposureCapabilityWarning) => void) \| undefined` |
| `mode` | no | `KernelStandardAutoExposureMode \| undefined` |
| `compensationEv` | no | `number \| undefined` |
| `rangeEv` | no | `readonly [number, number] \| undefined` |
| `rates` | no | `readonly [number, number] \| undefined` |
| `fallback` | no | `number \| undefined` |

### BakedFieldGBufferMode

- **Kind**: `type`
- **Signature**: `type BakedFieldGBufferMode = 'float' | 'packed-full' | 'packed-compact'`

### BakedFieldKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface BakedFieldKernelFeatureHandle { feature; supportsCompute; isSupported; setVolume; setResolution; setEnabled; resetExecutedPasses; getLastExecutedPasses, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `supportsCompute` | yes | `boolean` |
| `isSupported` | yes | `() => boolean` |
| `setVolume` | yes | `(volume: BakedFieldVolumeUpload \| undefined) => Result<{ readonly bytes: number }, KernelError>` |
| `setResolution` | yes | `(resolution: BakedFieldResolution) => void` |
| `setEnabled` | yes | `(enabled: boolean) => void` |
| `resetExecutedPasses` | yes | `() => void` |
| `getLastExecutedPasses` | yes | `() => readonly string[]` |
| `dispose` | yes | `() => void` |

### BakedFieldKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface BakedFieldKernelFeatureOptions { name?; stage?; hdrFormat?; supportsCompute?; compactGBuffer? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `compactGBuffer` | no | `boolean \| undefined` |

### BakedFieldResolution

- **Kind**: `type`
- **Signature**: `type BakedFieldResolution = 'full' | 'half'`

### BakedFieldVolumeUpload

- **Kind**: `interface`
- **Signature**: `interface BakedFieldVolumeUpload { guid; digest; origin; spacing; dimensions; probeCount; irradianceBlocks; moments, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `digest` | yes | `string` |
| `origin` | yes | `readonly [number, number, number]` |
| `spacing` | yes | `number` |
| `dimensions` | yes | `readonly [number, number, number]` |
| `probeCount` | yes | `number` |
| `irradianceBlocks` | yes | `Float32Array` |
| `moments` | yes | `Float32Array` |
| `meta` | yes | `Uint32Array` |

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

### BINDING_KIND_SCENE_BOUNDS

- **Kind**: `const`
- **Signature**: `9`

### BINDING_KIND_SCENE_INSTANCE_ROWS

- **Kind**: `const`
- **Signature**: `10`

### BINDING_KIND_SCENE_OCCLUSION_ARGS

- **Kind**: `const`
- **Signature**: `11`

### BINDING_KIND_SCENE_RETEST_ARGS

- **Kind**: `const`
- **Signature**: `14`

### BINDING_KIND_SCENE_RETEST_ROWS

- **Kind**: `const`
- **Signature**: `15`

### BINDING_KIND_SCENE_RT_INSTANCES

- **Kind**: `const`
- **Signature**: `7`

### BINDING_KIND_SCENE_RT_TRIANGLES

- **Kind**: `const`
- **Signature**: `8`

### BINDING_KIND_SCENE_SLOT_DRAW

- **Kind**: `const`
- **Signature**: `12`

### BINDING_KIND_SCENE_TLAS

- **Kind**: `const`
- **Signature**: `6`

### BINDING_KIND_SCENE_VISIBLE_ROWS

- **Kind**: `const`
- **Signature**: `13`

### BINDING_KIND_TEMP_TEXTURE

- **Kind**: `const`
- **Signature**: `2`

### BINDING_KIND_TEXTURE

- **Kind**: `const`
- **Signature**: `0`

### BINDING_KIND_UNIFORM_SLICE

- **Kind**: `const`
- **Signature**: `5`

### BINDING_TEX_ASPECT_2D_ARRAY

- **Kind**: `const`
- **Signature**: `3`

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
- **Signature**: `class BindingSetBuilder { push(), bindTexture(), bindTextureView(), bindSceneShadowArrays(), bindScenePlanarReflection(), bindDynamicTexture(), bindBuffer(), bindUniformSlice() }`

### BindingSetId

- **Kind**: `type`
- **Signature**: `type BindingSetId = number & { readonly __kernelBrand: 'BindingSetId' }`

### bitsToF32

- **Kind**: `function`
- **Signature**: `(bits: number) => number`

### BLAS_INPUT_BUFFER_USAGE

- **Kind**: `value`
- **Signature**: `any`

### BlasBuildEntry

- **Kind**: `interface`
- **Signature**: `interface BlasBuildEntry { blas; geometries }`

| Member | Required | Type |
|---|---|---|
| `blas` | yes | `TBlas` |
| `geometries` | yes | `readonly BlasTriangleGeometry<TBuffer>[]` |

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

| Member | Required | Type |
|---|---|---|
| `vertexBuffer` | yes | `TBuffer` |
| `firstVertex` | no | `number \| undefined` |
| `vertexStride` | yes | `number` |
| `index` | no | `\| { readonly buffer: TBuffer; readonly firstIndex?: number \| undefined } \| undefined` |

### BlasTriangleGeometrySize

- **Kind**: `interface`
- **Signature**: `interface BlasTriangleGeometrySize { vertexFormat; vertexCount; opaque?; index? }`

| Member | Required | Type |
|---|---|---|
| `vertexFormat` | yes | `BlasVertexFormat` |
| `vertexCount` | yes | `number` |
| `opaque` | no | `boolean \| undefined` |
| `index` | no | `{ readonly format: GPUIndexFormat; readonly count: number } \| undefined` |

### BlasVertexFormat

- **Kind**: `type`
- **Signature**: `type BlasVertexFormat = 'float32x3'`

### BLOOM_LEVEL_COUNT

- **Kind**: `const`
- **Signature**: `5`

### BLOOM_MIP_SCALES

- **Kind**: `const`
- **Signature**: `readonly [0.5, 0.25, 0.125, 0.0625, 0.03125]`

### BLOOM_PREFILTER_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `8`

### BLOOM_PREFILTER_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Sources embedded by the Shader build and consumed directly by runtime pipelines.

### BLOOM_QUALITY_HIGH

- **Kind**: `const`
- **Signature**: `5`

### BLOOM_QUALITY_LOW

- **Kind**: `const`
- **Signature**: `3`

### BLOOM_QUALITY_MEDIUM

- **Kind**: `const`
- **Signature**: `4`

### BloomBlurUboBank

- **Kind**: `interface`
- **Signature**: `interface BloomBlurUboBank { horizF32; horizBytes; vertF32; vertBytes; f32; bytes }`

| Member | Required | Type |
|---|---|---|
| `horizF32` | yes | `readonly Float32Array[]` |
| `horizBytes` | yes | `readonly Uint8Array[]` |
| `vertF32` | yes | `readonly Float32Array[]` |
| `vertBytes` | yes | `readonly Uint8Array[]` |
| `f32` | yes | `readonly Float32Array[]` |
| `bytes` | yes | `readonly Uint8Array[]` |

### bloomDownsamplePassName

- **Kind**: `function`
- **Signature**: `(level: number) => string`
- **Summary**: Authoritative raster Bloom downsample pass name for level `1..levelCount-1`.

### BloomLevelDimension

- **Kind**: `interface`
- **Signature**: `interface BloomLevelDimension { width; height }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |

### BloomPrefilterInputExtent

- **Kind**: `interface`
- **Signature**: `interface BloomPrefilterInputExtent { width; height; invWidth; invHeight; isHalfRes }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `invWidth` | yes | `number` |
| `invHeight` | yes | `number` |
| `isHalfRes` | yes | `boolean` |

### BloomPrefilterPackOptions

- **Kind**: `interface`
- **Signature**: `interface BloomPrefilterPackOptions { threshold; smoothWidth?; outputWidth; outputHeight; hasPostSceneColorHalf; packed; quality?; karisAverage? }`

| Member | Required | Type |
|---|---|---|
| `threshold` | yes | `number` |
| `smoothWidth` | no | `number \| undefined` |
| `outputWidth` | yes | `number` |
| `outputHeight` | yes | `number` |
| `hasPostSceneColorHalf` | yes | `boolean` |
| `packed` | yes | `boolean` |
| `quality` | no | `number \| undefined` |
| `karisAverage` | no | `boolean \| undefined` |

### BloomQualityLevel

- **Kind**: `type`
- **Signature**: `type BloomQualityLevel = | typeof BLOOM_QUALITY_LOW | typeof BLOOM_QUALITY_MEDIUM | typeof BLOOM_QUALITY_HIGH`

### bloomUpsamplePassName

- **Kind**: `function`
- **Signature**: `(level: number) => string`
- **Summary**: Authoritative Bloom vertical blur/upsample pass name for level `levelCount-1..0`.

### BrowserDynamicImageSource

- **Kind**: `type`
- **Signature**: `type BrowserDynamicImageSource = | HTMLCanvasElement | OffscreenCanvas | ImageBitmap | VideoFrame`

### BufferId

- **Kind**: `type`
- **Signature**: `type BufferId = number & { readonly __kernelBrand: 'BufferId' }`

### buildBakedFieldCompositeWgsl

- **Kind**: `function`
- **Signature**: `(mode: BakedFieldGBufferMode) => string`

### buildBakedFieldGatherWgsl

- **Kind**: `function`
- **Signature**: `(mode: BakedFieldGBufferMode) => string`

### buildBakedFieldUpsampleWgsl

- **Kind**: `function`
- **Signature**: `(mode: BakedFieldGBufferMode) => string`

### buildBloomDownsampleComputeShader

- **Kind**: `function`
- **Signature**: `(quality?: number) => string`
- **Summary**: Build the single-dispatch compute downsample shader matching the active `bloomQuality` tier.

### buildCompactVsOutStructWgsl

- **Kind**: `function`
- **Signature**: `(cfg?: CompactVsOutConfig) => string`

### buildCompressedSkinningVertexWgsl

- **Kind**: `function`
- **Signature**: `(jointArrayIdent?: string) => string`

### buildForwardDepthPrepassCustomWgsl

- **Kind**: `function`
- **Signature**: `(custom?: ForwardScreenShadowReceiverCustomOptions) => string`

### buildForwardDirectionalShadowRouteALayouts

- **Kind**: `function`
- **Signature**: `(options?: ForwardDirectionalShadowRouteAWgslOptions) => ForwardDirectionalShadowRouteABindGroupLayouts`
- **Summary**: Explicit `KernelBindGroupLayoutEntry` arrays matching `7122a08ab8~1:forward-directional-shadow.wgsl`.

### buildForwardDirectionalShadowRouteAWgsl

- **Kind**: `function`
- **Signature**: `(options?: ForwardDirectionalShadowRouteAWgslOptions) => string`
- **Summary**: Builds standalone authoritative Route A `#5368` projection WGSL matching `7122a08ab8~1:forward-directional-shadow.wgsl`.

### buildForwardScreenShadowReceiverWgsl

- **Kind**: `function`
- **Signature**: `(custom?: ForwardScreenShadowReceiverCustomOptions) => string`

### buildGtaoApplyWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildGtaoDenoiseWgsl

- **Kind**: `function`
- **Signature**: `(axis: "horizontal" | "vertical") => string`
- **Summary**: Builds the UE 5.8.1 / Jimenez 2016 separable 5-tap plane-aware bilateral spatial filter shader.

### buildGtaoHorizonWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildHzbPyramidPlan

- **Kind**: `function`
- **Signature**: `(width: number, height: number) => HzbPyramidPlan`
- **Summary**: Derive the complete WebGPU floor-halved HZB mip pyramid plan and exact byte budget without allocating GPU resources.

### buildKernel4BglCustomDeferredGbufferWgsl

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomSurfaceOptions, compact?: boolean) => string`

### buildKernel4BglCustomGBufferWgsl

- **Kind**: `function`
- **Signature**: `(rawOptions: Kernel4BglCustomSurfaceOptions) => string`
- **Summary**: Composes a 4-BGL G-Buffer MRT WGSL program (`normal`, `diffuse`, `metal_rough`, `roughness`) reusing the exact `@group(1)` bindings, vertex deformation (`positionNode`), and fragment TSL surface evalu

### buildKernel4BglCustomShadowCasterWgsl

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomShadowCasterOptions) => string`

### buildKernel4BglCustomShadowWgsl

- **Kind**: `function`
- **Signature**: `(rawOptions: Kernel4BglCustomSurfaceOptions & { readonly alphaTest?: boolean; readonly fsShadowWgsl?: string; }) => string`
- **Summary**: Composes a 4-BGL depth-only shadow shader reusing the exact `@group(1)` material uniform, custom textures/storage buffers, vertex deformation (`positionNode`), and optional fragment alpha-test (`alpha

### buildKernel4BglCustomSurfaceWgsl

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomSurfaceOptions) => string`
- **Summary**: Composes a custom 4-BGL surface WGSL program sharing the exact View/Scene/Instance bindings, 48-light Cook-Torrance GGX lighting, shadow PCF, HDR IBL, and fog of `WGSL_KERNEL_4BGL_PBR`.

### buildKernelDepthPyramidPlan

- **Kind**: `function`
- **Signature**: `(width: number, height: number, options?: { readonly paddedView?: boolean; readonly mipLevelLimit?: number; }) => KernelDepthPyramidPlan`
- **Summary**: Derives the HZB pyramid extent and mip chain for a view of `width x height`.

### buildPreOpaqueAtmosphereBackgroundWgsl

- **Kind**: `function`
- **Signature**: `(source?: string) => string`
- **Summary**: Removes the post-opaque depth-discard guard from `ATMOSPHERE_BACKGROUND_WGSL` to recover the pure pre-opaque `atmosphere-background.wgsl` shader (runs before `main`/`g-buffer` with `loadOp: 'clear'` a

### buildSmaaLookupData

- **Kind**: `function`
- **Signature**: `() => { readonly area: Uint8Array; readonly search: Uint8Array; }`

### buildSsgiApplyWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildSsgiTemporalWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildSsgiTraceWgsl

- **Kind**: `function`
- **Signature**: `(options: BuildSsgiTraceWgslOptions) => string`

### BuildSsgiTraceWgslOptions

- **Kind**: `interface`
- **Signature**: `interface BuildSsgiTraceWgslOptions { msaaDepth; hasHzb }`

| Member | Required | Type |
|---|---|---|
| `msaaDepth` | yes | `boolean` |
| `hasHzb` | yes | `boolean` |

### buildStandardMaterial4BglWgsl

- **Kind**: `function`
- **Signature**: `(input: StandardMaterialShaderBuildInput) => BuiltStandardMaterial4BglProgram`

### buildStandardMaterialCompanionPrograms

- **Kind**: `function`
- **Signature**: `(input: StandardMaterialShaderBuildInput) => ReadonlyMap<StandardMaterialShaderPass, BuiltStandardMaterial4BglProgram>`

### buildTangentFrame32VertexDecodeWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildTier1CustomMaterialLayout

- **Kind**: `function`
- **Signature**: `(activeSlots: readonly number[], maxSampledTexturesPerStage?: number, reservedStageTextures?: number) => readonly KernelCustomMaterialLayoutEntry[]`

### BuiltStandardMaterial4BglProgram

- **Kind**: `interface`
- **Signature**: `interface BuiltStandardMaterial4BglProgram { wgsl; tier; pass; programKey; layoutFamilyId; customMaterialLayout; kernelCustomMaterialLayout; activeSlots, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `wgsl` | yes | `string` |
| `tier` | yes | `0 \| 1` |
| `pass` | yes | `StandardMaterialShaderPass` |
| `programKey` | yes | `StandardMaterialProgramKey` |
| `layoutFamilyId` | yes | `number` |
| `customMaterialLayout` | yes | `readonly ExtendedCustomMaterialLayoutEntry[]` |
| `kernelCustomMaterialLayout` | yes | `readonly ExtendedCustomMaterialLayoutEntry[]` |
| `activeSlots` | yes | `readonly number[]` |
| `extraVec4Count` | yes | `number` |
| `totalUboFloats` | yes | `number` |
| `fragmentTextureCount` | yes | `number` |
| `fragmentSamplerCount` | yes | `number` |
| `vertexEntryPoint` | yes | `string` |
| `fragmentEntryPoint` | yes | `string` |
| `requiresMaskedPrepass` | yes | `boolean` |
| `companionPasses` | yes | `readonly StandardMaterialShaderPass[]` |
| `vertexBufferLayouts` | yes | `readonly GPUVertexBufferLayout[]` |

### CameraPostEffectPassInput

- **Kind**: `interface`
- **Signature**: `interface CameraPostEffectPassInput { shaderKey; code; usesDepth; paramBytes }`

| Member | Required | Type |
|---|---|---|
| `shaderKey` | yes | `string` |
| `code` | yes | `string` |
| `usesDepth` | yes | `boolean` |
| `paramBytes` | yes | `Uint8Array` |

### CameraPostEffectsKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface CameraPostEffectsKernelFeatureHandle { feature; setEffects; hasActiveEffects; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setEffects` | yes | `(effects: readonly CameraPostEffectPassInput[]) => boolean` |
| `hasActiveEffects` | yes | `() => boolean` |
| `dispose` | yes | `() => void` |

### CameraPostEffectsKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface CameraPostEffectsKernelFeatureOptions { name?; stage?; hdrFormat?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### CANONICAL_VERTEX_LAYOUT_SIGNATURES

- **Kind**: `const`
- **Signature**: `readonly (readonly [number, string])[]`

### CanonicalMaterialTextureSlotName

- **Kind**: `type`
- **Signature**: `type CanonicalMaterialTextureSlotName = (typeof STANDARD_MATERIAL_TEXTURE_SLOTS)[number]`

### canonicalStandardMaterialSlotName

- **Kind**: `function`
- **Signature**: `(slotIndex: number) => CanonicalMaterialTextureSlotName`

### CAPSULE_SHADOW_MAX_FRAME_CAPSULES

- **Kind**: `const`
- **Signature**: `1024`

### CAPSULE_SHADOW_MAX_PER_TILE

- **Kind**: `const`
- **Signature**: `32`

### CAPSULE_SHADOW_ROUTE_B_CAPSULES_FORMAT

- **Kind**: `const`
- **Signature**: `GPUTextureFormat`

### CAPSULE_SHADOW_ROUTE_B_TILES_FORMAT

- **Kind**: `const`
- **Signature**: `GPUTextureFormat`

### CAPSULE_SHADOW_TEXTURE_WIDTH

- **Kind**: `const`
- **Signature**: `256`
- **Summary**: Row width (in texels) of the Route B `capsules` (`rgba32float`) and `capsuleTiles` (`rgba32uint`) textures.

### CAPSULE_SHADOW_TILE_COUNT_BITS

- **Kind**: `const`
- **Signature**: `6`

### CAPSULE_SHADOW_TILE_INDEX_CAPACITY

- **Kind**: `const`
- **Signature**: `65536`

### CAPSULE_SHADOW_TILE_SIZE

- **Kind**: `const`
- **Signature**: `16`

### CAPSULE_SHADOW_WORLD_STRIDE

- **Kind**: `const`
- **Signature**: `8`

### CapsuleShadowBinningStats

- **Kind**: `interface`
- **Signature**: `interface CapsuleShadowBinningStats { capsuleCount; droppedCapsules; tileCount; tileOverflow }`

| Member | Required | Type |
|---|---|---|
| `capsuleCount` | yes | `number` |
| `droppedCapsules` | yes | `number` |
| `tileCount` | yes | `number` |
| `tileOverflow` | yes | `number` |

### CapsuleShadowBinResult

- **Kind**: `interface`
- **Signature**: `interface CapsuleShadowBinResult { sortedCapsules; tilesU32; tileWords; tilesX; tilesY; toLightX; toLightY; toLightZ, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `sortedCapsules` | yes | `Float32Array` |
| `tilesU32` | yes | `Uint32Array` |
| `tileWords` | yes | `number` |
| `tilesX` | yes | `number` |
| `tilesY` | yes | `number` |
| `toLightX` | yes | `number` |
| `toLightY` | yes | `number` |
| `toLightZ` | yes | `number` |
| `coneHalfAngle` | yes | `number` |
| `stats` | yes | `CapsuleShadowBinningStats` |

### CapsuleShadowKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface CapsuleShadowKernelFeatureHandle { feature; setParams; getRuntimeInput; getLastStats; setEnabled; trim; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setParams` | yes | `(params: CapsuleShadowRuntimeInput) => void` |
| `getRuntimeInput` | yes | `() => CapsuleShadowRuntimeInput` |
| `getLastStats` | yes | `() => CapsuleShadowBinningStats` |
| `setEnabled` | yes | `(enabled: boolean) => void` |
| `trim` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### CapsuleShadowKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface CapsuleShadowKernelFeatureOptions { name?; stage?; hdrFormat?; enabled?; useUniformFallback?; supportsMsaaDepth?; routeBConsumed? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `enabled` | no | `boolean \| undefined` |
| `useUniformFallback` | no | `boolean \| undefined` |
| `supportsMsaaDepth` | no | `boolean \| undefined` |
| `routeBConsumed` | no | `boolean \| undefined` |

### CapsuleShadowRouteBPackResult

- **Kind**: `interface`
- **Signature**: `interface CapsuleShadowRouteBPackResult { width; capsuleRows; tileRows; capsuleFloats; tileWordsU32; capsuleBytes; tileBytes; coneHalfAngle, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `capsuleRows` | yes | `number` |
| `tileRows` | yes | `number` |
| `capsuleFloats` | yes | `Float32Array` |
| `tileWordsU32` | yes | `Uint32Array` |
| `capsuleBytes` | yes | `Uint8Array` |
| `tileBytes` | yes | `Uint8Array` |
| `coneHalfAngle` | yes | `number` |
| `tilesX` | yes | `number` |
| `tilesY` | yes | `number` |
| `stats` | yes | `CapsuleShadowBinningStats` |

### CapsuleShadowRouteBPrepared

- **Kind**: `interface`
- **Signature**: `interface CapsuleShadowRouteBPrepared { active; capsulesTextureId; capsuleTilesTextureId; width; capsuleHeight; tileHeight; coneHalfAngle; tilesX, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `capsulesTextureId` | yes | `TextureId` |
| `capsuleTilesTextureId` | yes | `TextureId` |
| `width` | yes | `number` |
| `capsuleHeight` | yes | `number` |
| `tileHeight` | yes | `number` |
| `coneHalfAngle` | yes | `number` |
| `tilesX` | yes | `number` |
| `tilesY` | yes | `number` |
| `stats` | yes | `CapsuleShadowBinningStats` |

### CapsuleShadowRouteBProducer

- **Kind**: `interface`
- **Signature**: `interface CapsuleShadowRouteBProducer { prepareRouteBTextures; isRouteBActive; setRouteBConsumed; isRouteBConsumed }`

| Member | Required | Type |
|---|---|---|
| `prepareRouteBTextures` | yes | `(frame: KernelStandardPipelineFrame, width: number, height: number) => Result<CapsuleShadowRouteBPrepared, KernelError>` |
| `isRouteBActive` | yes | `() => boolean` |
| `setRouteBConsumed` | yes | `(consumed: boolean) => void` |
| `isRouteBConsumed` | yes | `() => boolean` |

### CapsuleShadowRouteBTextureExtent

- **Kind**: `interface`
- **Signature**: `interface CapsuleShadowRouteBTextureExtent { width; height }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |

### CapsuleShadowRuntimeInput

- **Kind**: `interface`
- **Signature**: `interface CapsuleShadowRuntimeInput { active; capsules; capsuleCount; lightDirection; lightAngularRadius?; ambientFloor? }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `capsules` | yes | `Float32Array` |
| `capsuleCount` | yes | `number` |
| `lightDirection` | yes | `readonly [number, number, number]` |
| `lightAngularRadius` | no | `number \| undefined` |
| `ambientFloor` | no | `number \| undefined` |

### CapsuleShadowTileBinner

- **Kind**: `class`
- **Signature**: `class CapsuleShadowTileBinner { ensureTileWords(), trimToBaseline(), bin() }`
- **Summary**: Zero-allocation steady-state capsule shadow sorter & 16x16 screen-tile binner.

### capsuleTileTableWords

- **Kind**: `function`
- **Signature**: `(width: number, height: number) => number`
- **Summary**: Tile table words for a lighting target: headers plus the shared index pool.

### ChangedShadowBoundsTracker

- **Kind**: `class`
- **Signature**: `class ChangedShadowBoundsTracker { reset(), markUnbounded(), recordBox(), recordTransformedBox(), mergeFrom(), intersectsFrustum() }`
- **Summary**: Zero-allocation accumulator for world-space AABBs of shadow casters that moved, were inserted, updated, or removed since the last shadow evaluation.

### classifyMaterialEarlyPassRouting

- **Kind**: `function`
- **Signature**: `(input: MaterialEarlyPassRoutingInput) => MaterialEarlyPassRoutingResult`

### classifyOitMaterial

- **Kind**: `function`
- **Signature**: `(material: OitMaterialEligibilityInput) => OitTransparentDrawEligibility`
- **Summary**: Classifies a high-level material / draw input for Weighted Blended OIT eligibility.

### classifyOitTransparentDraw

- **Kind**: `function`
- **Signature**: `(input: OitTransparentDrawInput) => OitTransparentDrawEligibility`
- **Summary**: Classifies one transparent draw for Weighted Blended OIT accumulation, ported verbatim from `9f09ae2490~1:packages/render/src/oit/eligibility.ts`.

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

### CMD_DRAW_OCCLUSION_RETEST

- **Kind**: `const`
- **Signature**: `24`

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

### collectExtendedMapSlotsFromMaterialInput

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput) => readonly CanonicalMaterialTextureSlotName[]`

### COLOR_DOMAIN_DISPLAY_ENCODED

- **Kind**: `const`
- **Signature**: `2`

### COLOR_DOMAIN_LINEAR_HDR

- **Kind**: `const`
- **Signature**: `0`

### COLOR_DOMAIN_LINEAR_LDR

- **Kind**: `const`
- **Signature**: `1`

### commitTemporalViewHistory

- **Kind**: `function`
- **Signature**: `(snapshot: TemporalViewHistorySnapshot, current: TemporalViewEvaluationInput, unjitteredViewProj: ArrayLike<number>) => void`

### CompactVsOutConfig

- **Kind**: `interface`
- **Signature**: `interface CompactVsOutConfig { structName?; includeWorldPos?; includeTangent?; includeVertexColor?; includeLocalPos?; extraUvPairs?; includeVelocityClipDelta? }`

| Member | Required | Type |
|---|---|---|
| `structName` | no | `string \| undefined` |
| `includeWorldPos` | no | `boolean \| undefined` |
| `includeTangent` | no | `boolean \| undefined` |
| `includeVertexColor` | no | `boolean \| undefined` |
| `includeLocalPos` | no | `boolean \| undefined` |
| `extraUvPairs` | no | `0 \| 1 \| 2 \| 3 \| undefined` |
| `includeVelocityClipDelta` | no | `boolean \| undefined` |

### comparisonSamplerDescriptor

- **Kind**: `value`
- **Signature**: `any`

### CompiledKernelGraph

- **Kind**: `class`
- **Signature**: `class CompiledKernelGraph { inspect(), getExecutedPassNames(), getLastMergedPassCount(), record(), execute(), allocateRetainedRasterDescs(), createRetainedRasterPassDesc(), updateRetainedRasterPassDesc() }`

### CompiledKernelGraphInfo

- **Kind**: `interface`
- **Signature**: `interface CompiledKernelGraphInfo { surfaceSize; resources; passes; rasterBatches; dependencies; installedFeatures }`

| Member | Required | Type |
|---|---|---|
| `surfaceSize` | yes | `{ readonly width: number; readonly height: number }` |
| `resources` | yes | `readonly KernelGraphResourceInfo[]` |
| `passes` | yes | `readonly KernelGraphPassInfo[]` |
| `rasterBatches` | yes | `readonly KernelGraphRasterBatchInfo[]` |
| `dependencies` | yes | `readonly KernelGraphDependencyInfo[]` |
| `installedFeatures` | yes | `readonly { readonly name: string; readonly stage: KernelRenderFeatureStage; }[]` |

### CompiledSurfaceModule

- **Kind**: `interface`
- **Signature**: `interface CompiledSurfaceModule { cacheKey; wgsl; uniformByteLength; dynamicUniformIndices }`

| Member | Required | Type |
|---|---|---|
| `cacheKey` | yes | `string` |
| `wgsl` | yes | `string` |
| `uniformByteLength` | yes | `number` |
| `dynamicUniformIndices` | yes | `readonly number[]` |

### compileKernelRenderPipeline

- **Kind**: `function`
- **Signature**: `<Frame>(pipeline: KernelRenderPipeline<Frame>, features: readonly KernelRenderFeature<Frame>[], options: KernelRenderGraphCompileOptions) => Result<CompiledKernelGraph<Frame>, KernelError>`
- **Summary**: Compiles a declarative `KernelRenderPipeline` with ordered user `KernelRenderFeature`s.

### compileSurfaceWgslModule

- **Kind**: `function`
- **Signature**: `(hostWgsl: string, desc: SurfaceShaderDescriptor) => CompiledSurfaceModule`
- **Summary**: Links a frontend-provided `eval_surface()` WGSL snippet into the canonical `packages/shader/src/surface-host.wgsl` template with zero custom IR.

### computeBloomStageWeights

- **Kind**: `function`
- **Signature**: `(level: number, levelCount: number, radius: number, packed: boolean) => { readonly weight: number; readonly coarserWeight: number; }`

### computeCapsuleConeHalfAngle

- **Kind**: `function`
- **Signature**: `(angularRadiusRadians: number) => number`
- **Summary**: Light-source cone half-angle: five times the authored angular radius, clamped.

### computeCapsuleReach

- **Kind**: `function`
- **Signature**: `(length: number, radius: number, lightSin: number) => number`
- **Summary**: Shadow reach of an occluder of length `length` and radius `radius`: its ground shadow ends within `(L + 2r) / sin(elevation)`.

### computeCapsuleShadowTextureExtent

- **Kind**: `function`
- **Signature**: `(enabled: boolean) => CapsuleShadowRouteBTextureExtent`
- **Summary**: 2D `rgba32float` extent for Route B `forward-capsules` (2 texels per capsule, 256 texels per row).

### computeCapsuleShadowTileTextureExtent

- **Kind**: `function`
- **Signature**: `(targetWidth: number, targetHeight: number, enabled: boolean) => CapsuleShadowRouteBTextureExtent`
- **Summary**: 2D `rgba32uint` extent for Route B `forward-capsule-tiles` (4 u32 words per texel, 256 texels per row).

### computeCompactVsOutVaryingCount

- **Kind**: `function`
- **Signature**: `(cfg?: CompactVsOutConfig) => number`

### computeEnvPmremMipCount

- **Kind**: `function`
- **Signature**: `(faceSize: number) => { readonly faceSize: number; readonly mipCount: number; }`
- **Summary**: Computes the exact power-of-two base face size and PMREM mip count (`>= 4`).

### computeFallbackTargetCascades

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput, light: KernelStandardLightInput, dx: number, dy: number, dz: number, cascadeCount: number, cascadeVps: readonly Float32Array[], cascadeCamPositions: readonly [numb…`

### computeForwardShadowFarDepth

- **Kind**: `function`
- **Signature**: `(clipSplits: ArrayLike<number>, cascadeCount: number) => number`
- **Summary**: Reverse-Z viewport `minDepth` for directional depth-bounds culling (`max(0, clipSplits[cascadeCount - 1] - 1e-5)`).

### computeHzbPyramidBytes

- **Kind**: `function`
- **Signature**: `(width: number, height: number) => number`
- **Summary**: Exact GPU byte footprint of one `r32float` HZB mip pyramid of size `width x height`.

### computeInterleavedBounds

- **Kind**: `function`
- **Signature**: `(vertices: Float32Array, strideFloats: number) => { readonly min: [number, number, number]; readonly max: [number, number, number]; }`
- **Summary**: Computes axis-aligned local bounds from interleaved vertices of the given float stride.

### computeMaterialRenderStateBits

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, transparent: boolean, additive: boolean, masked: boolean) => number`

### computeMorphLocalAabb

- **Kind**: `function`
- **Signature**: `(baseAabb: ArrayLike<number>, targets: readonly Pick<MorphGeometryTargetInput, "position">[], weights: ArrayLike<number>, targetCount?: number, outAabb?: Float32Array) => Float32Array`
- **Summary**: Computes a conservative local-space AABB enclosing every weighted morph target delta, including negative weights, rounded outward to IEEE-754 float32 bounds.

### computePointShadowBounds

- **Kind**: `function`
- **Signature**: `(position: readonly [number, number, number], range: number, worldToClip: Float32Array, width: number, height: number) => ForwardShadowProjectionRect | undefined`

### computePointShadowFaceMatricesReverseZ

- **Kind**: `function`
- **Signature**: `(position: readonly [number, number, number], near: number, far: number, outFaceVps: readonly Float32Array[], viewScratch?: Float32Array<ArrayBuffer>, projScratch?: Float32Array<ArrayBuffer>) => void`
- **Summary**: Computes the 6 Reverse-Z (`[near, far] -> [1.0, 0.0]`) cube-face shadow view-projection matrices (`[+X, -X, +Y, -Y, +Z, -Z]`) for an omnidirectional PointLight, reflecting clip X to match WebGPU cubem

### computePreViewTranslationF64

- **Kind**: `function`
- **Signature**: `(cameraPosition: readonly [number, number, number]) => readonly [number, number, number]`

### computePssmSplits

- **Kind**: `function`
- **Signature**: `(near: number, far: number, lambda: number, cascadeCount: number, outSplits: Float32Array) => void`

### computeReverseZClipDepth

- **Kind**: `function`
- **Signature**: `(projection: ArrayLike<number>, distance: number) => number`
- **Summary**: Reverse-Z NDC clip depth for positive view distance `distance`.

### computeSoftParticleFadeReverseZ

- **Kind**: `function`
- **Signature**: `(particleNdcZ: number, sceneNdcZ: number, fadeDistance: number) => number`
- **Summary**: Reverse-Z soft-particle fade factor matching `packages/vfx/src/shaders/billboard.wgsl`.

### computeSpotShadowBounds

- **Kind**: `function`
- **Signature**: `(spotVolumeMat: Float32Array, corners: Float64Array, width: number, height: number) => ForwardShadowProjectionRect | undefined`

### computeSpotShadowMatrixReverseZ

- **Kind**: `function`
- **Signature**: `(position: readonly [number, number, number], direction: readonly [number, number, number], outerConeCos: number, near: number, far: number, outVp: Float32Array, viewScratch?: Float32Array<ArrayBuffe…`
- **Summary**: Computes a Reverse-Z (`[near, far] -> [1.0, 0.0]`) perspective view-projection matrix for a SpotLight shadow layer into `outVp` without allocating when scratch buffers are provided.

### computeStereoEyeRects

- **Kind**: `function`
- **Signature**: `(width: number, height: number, layout: 0 | 1) => { readonly first: StereoEyeRect; readonly second: StereoEyeRect; }`
- **Summary**: Computes exact integer eye viewport/scissor rects covering the full output surface with zero overlap and zero 1px center seam on odd widths or heights.

### computeTexelSnappedCascades

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput, light: KernelStandardLightInput, dx: number, dy: number, dz: number, tileDim: number, cascadeCount: number, cascadeVps: readonly Float32Array[], cascadeCullVps: re…`
- **Summary**: Computes texel/page-snapped cascade shadow VP matrices in Reverse-Z WebGPU `[1, 0]` depth.

### computeTsrJitter

- **Kind**: `function`
- **Signature**: `(frameIndex: number, renderWidth: number, renderHeight: number, renderScale: number, outNdc: [number, number], outPixels?: [number, number], usePrimePeriod?: boolean) => void`
- **Summary**: Computes Halton(2, 3) subpixel jitter in input pixels `[-0.5, +0.5]` and NDC `[-1/W, +1/W]`.

### COPY_TEX_TO_BUFFER_FLAG

- **Kind**: `const`
- **Signature**: `2147483648`

### createAtmosphereSkyKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi & Partial<KernelOwnedAssetApi>, options?: AtmosphereSkyKernelFeatureOptions) => Result<AtmosphereSkyKernelFeatureHandle, KernelError>`
- **Summary**: Creates a Single-Authority Physical Atmosphere Sky `KernelRenderFeature` over `KernelRenderGraph`, executing `@forgeax/engine-shader` atmosphere LUTs, background sky, aerial perspective + height fog c

### createAutoExposureKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelOwnedAssetApi, options?: AutoExposureKernelFeatureOptions) => Result<AutoExposureKernelFeatureHandle, KernelError>`

### createBakedFieldKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: BakedFieldKernelFeatureOptions) => Result<BakedFieldKernelFeatureHandle, KernelError>`

### createBloomBlurUboBank

- **Kind**: `function`
- **Signature**: `() => BloomBlurUboBank`

### createCameraPostEffectsKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelOwnedAssetApi, options?: CameraPostEffectsKernelFeatureOptions) => Result<CameraPostEffectsKernelFeatureHandle, KernelError>`

### createCapsuleShadowKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: CapsuleShadowKernelFeatureOptions) => Result<CapsuleShadowKernelFeatureHandle, KernelError>`

### createCsmRetainedState

- **Kind**: `function`
- **Signature**: `() => CsmRetainedState`

### createCustomFullscreenFeature

- **Kind**: `function`
- **Signature**: `<TGraph extends SrpGraphSink = SrpGraphSink>(options: CustomFullscreenPassOptions<TGraph>) => SrpRenderFeature<TGraph>`
- **Summary**: Creates a standard pluggable fullscreen WGSL SRP RenderFeature.

### createDebugDrawKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: DebugDrawKernelFeatureOptions) => Result<DebugDrawKernelFeatureHandle, KernelError>`
- **Summary**: Creates a unified `DebugDrawKernelFeature` operating directly on `KernelRenderGraph` with shared `targets.sceneDepth` occlusion support and zero `packages/rhi` coupling.

### createDefaultMaterialSamplerDesc

- **Kind**: `function`
- **Signature**: `(maxAnisotropy?: number) => KernelSamplerDesc`

### createDeferredPipeline

- **Kind**: `function`
- **Signature**: `<TGraph extends SrpGraphSink = SrpGraphSink>(options?: DeferredPipelineOptions<TGraph>) => SrpPipelineComposer<TGraph>`
- **Summary**: Deferred G-Buffer SRP Pipeline composer.

### createDepthOfFieldKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelOwnedAssetApi, options?: DepthOfFieldKernelFeatureOptions) => Result<DepthOfFieldKernelFeatureHandle, KernelError>`
- **Summary**: Constructs the physical multi-pass Depth of Field `KernelRenderFeature`.

### createDepthPyramidKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: DepthPyramidKernelFeatureOptions) => Result<DepthPyramidKernelFeatureHandle, KernelError>`

### createDesktopForwardPipeline

- **Kind**: `function`
- **Signature**: `<TGraph extends SrpGraphSink = SrpGraphSink>(options?: DesktopForwardOptions<TGraph>) => SrpPipelineComposer<TGraph>`
- **Summary**: Desktop Forward HDR SRP Pipeline composer.

### createEditorAssistanceKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi & KernelOwnedAssetApi, options?: EditorAssistanceKernelFeatureOptions) => Result<EditorAssistanceKernelFeatureHandle, KernelError>`
- **Summary**: Creates an Editor Assistance Overlay `KernelRenderFeature` over `KernelRenderGraph`.

### createForwardDirectionalShadowRouteAShaders

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: ForwardDirectionalShadowRouteAWgslOptions & { readonly depthFormat?: GPUTextureFormat | undefined; }) => Result<ForwardDirectionalShadowRouteAShaders, KernelError>`
- **Summary**: Registers Route A `#5368` directional + lazy punctual shaders with Reverse-Z depth-bounds culling and per-channel `writeMask`.

### createFroxelVolumetricFogFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: FroxelVolumetricFogFeatureOptions) => Result<FroxelVolumetricFogFeatureHandle, KernelError>`
- **Summary**: Creates the single canonical 4-pass Froxel Volumetric Fog `KernelRenderFeature`.

### createGtaoGpuResources

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, outputFormat?: GPUTextureFormat, applyFormat?: GPUTextureFormat, supportsMsaaDepth?: boolean) => Result<GtaoGpuResources, KernelError>`

### createGtaoKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: GtaoKernelFeatureOptions) => Result<GtaoKernelFeatureHandle, KernelError>`
- **Summary**: Creates a GTAO `KernelRenderFeature` bridging into unified pre-lighting / pre-opaque HDRP GTAO.

### createKernelDeferredSsrShaders

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, hdrFormat: GPUTextureFormat, supportsCompute: boolean, supportsStorageTexture?: boolean) => Result<KernelDeferredSsrShaders, KernelError>`
- **Summary**: Registers the authoritative deferred HZB SSR shader programs from `@forgeax/engine-shader`.

### createKernelDepthPyramidShaders

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, supportsCompute: boolean, supportsStorageTexture?: boolean, supportsMsaaDepth?: boolean) => Result<KernelDepthPyramidShaders, KernelError>`
- **Summary**: Registers the shared per-view HZB depth pyramid shader programs from `@forgeax/engine-shader`.

### createKernelHdrpAoShaders

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, _hdrFormat: GPUTextureFormat, supportsCompute: boolean, supportsStorageTexture?: boolean) => Result<KernelHdrpAoShaders, KernelError>`
- **Summary**: Registers the authoritative HDRP SSAO & GTAO shader programs from `@forgeax/engine-shader`.

### createKernelStandardPipeline

- **Kind**: `function`
- **Signature**: `(topology: KernelStandardGraphTopology, deps?: KernelStandardPipelineRuntimeDeps) => KernelRenderPipeline<KernelStandardPipelineFrame>`
- **Summary**: Constructs a declarative Standard 3D PBR `KernelRenderPipeline` for the given immutable topology.

### createKernelViewHzb

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelDepthPyramidOptions) => ReadKernelViewHzb`
- **Summary**: Binds ONE lazy memoized depth pyramid to a specific opaque depth version.

### createKernelViewHzbRegistry

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, base: KernelViewHzbRegistryBaseOptions) => KernelViewHzbRegistry`
- **Summary**: Per-view HZB registry enforcing single-authority memoization per `(depth, reduction)`: all consumers of the same depth version share ONE `hzb` furthest pyramid, and `hzb-closest` is allocated ONLY whe

### createLightShaftsKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi & KernelOwnedAssetApi, options?: LightShaftsKernelFeatureOptions) => Result<LightShaftsKernelFeatureHandle, KernelError>`
- **Summary**: Creates the canonical 4-pass Screen-Space Sun Light Shafts `KernelRenderFeature` over `KernelRenderGraph`.

### createLumenHwrtKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options: LumenHwrtKernelFeatureOptions) => Result<LumenHwrtKernelFeatureHandle, KernelError>`

### createMobile1PassForwardPipeline

- **Kind**: `function`
- **Signature**: `<TGraph extends SrpGraphSink = SrpGraphSink>(options?: Mobile1PassForwardOptions<TGraph>) => SrpPipelineComposer<TGraph>`
- **Summary**: Mobile 1-Pass Forward LDR SRP Pipeline composer.

### createMorphGeometryKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: MorphGeometryKernelFeatureOptions) => Result<MorphGeometryKernelFeatureHandle, KernelError>`

### createOcclusionCullKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, pyramid: DepthPyramidKernelFeatureHandle, options?: OcclusionCullKernelFeatureOptions) => Result<OcclusionCullKernelFeatureHandle, KernelError>`
- **Summary**: Creates the occlusion test over `pyramid`, which must be built only from frames that set `occlusionCandidates`.

### createOitAccumulateColorAttachments

- **Kind**: `function`
- **Signature**: `<Frame = KernelStandardPipelineFrame>(targets: OitGraphTargets) => readonly [KernelGraphColorAttachment<Frame>, KernelGraphColorAttachment<Frame>]`
- **Summary**: Builds the 2-MRT `colorAttachments` array for `standard-oit-accumulate` with frozen clear values (`[0, 0, 0, 1]` on `oit-accum`, `[0, 0, 0, 0]` on `oit-weight`) and 4x MSAA resolve.

### createOitAccumulateColorTargets

- **Kind**: `function`
- **Signature**: `(r16floatRenderable?: boolean) => readonly [KernelColorTargetDesc, KernelColorTargetDesc]`
- **Summary**: Returns the 2-MRT `colorTargets` descriptor for `standard-oit-accumulate` pipelines, sharing `OIT_SHARED_BLEND_STATE` identically across `oit-accum` and `oit-weight`.

### createOitAccumulateDepthStencil

- **Kind**: `function`
- **Signature**: `(depthFormat?: OitDepthFormat) => KernelDepthStencilDesc`
- **Summary**: Returns the read-only Reverse-Z depth-stencil state for `standard-oit-accumulate` pipelines.

### createOitCompositeKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: OitCompositeKernelFeatureOptions) => Result<OitCompositeKernelFeatureHandle, KernelError>`
- **Summary**: Creates the Weighted Blended OIT composite `KernelRenderFeature` over `KernelRenderGraph`.

### createOptInFeature

- **Kind**: `function`
- **Signature**: `<TGraph extends SrpGraphSink = SrpGraphSink>(id: string, order: number, isActive: (ctx: Readonly<SrpFrameContext<TGraph>>) => boolean, setup: (ctx: SrpFrameContext<TGraph>) => void, dispose?: () => v…`
- **Summary**: Helper for opt-in built-in features (Sky, GTAO, SSR, Fog, TSR, Bloom, Water, Cloud).

### createOutlineKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: OutlineKernelFeatureOptions) => Result<OutlineKernelFeatureHandle, KernelError>`

### createPipelineTargets

- **Kind**: `function`
- **Signature**: `(init: { readonly sceneColor: KernelGraphTextureHandle; readonly outputTarget: KernelGraphTextureHandle; readonly hdrFormat?: GPUTextureFormat | undefined; readonly sceneDepth?: KernelGraphTextureHan…`
- **Summary**: Creates a mutable target carrier supporting ping-pong `currentColor` handoff across features.

### createPlanarMipDownsampleShader

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, format?: GPUTextureFormat, label?: string) => Result<ShaderProgramId, KernelError>`
- **Summary**: Registers the pure-raster bilinear downsample shader used for planar reflection mip chains.

### createPlanarReflectionKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: PlanarReflectionKernelFeatureOptions) => Result<PlanarReflectionKernelFeatureHandle, KernelError>`
- **Summary**: Creates a Planar Reflection `KernelRenderFeature` over `KernelRenderGraph`.

### createPointsLinesKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: { readonly hdrFormat?: GPUTextureFormat | undefined; }) => Result<PointsLinesKernelFeatureHandle, KernelError>`

### createProjectedDecalKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: ProjectedDecalKernelFeatureOptions) => Result<ProjectedDecalKernelFeatureHandle, KernelError>`

### createSceneVelocityKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: SceneVelocityKernelFeatureOptions) => Result<SceneVelocityKernelFeatureHandle, KernelError>`

### createSharedHzbKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: Omit<DepthPyramidKernelFeatureOptions, "mode">) => Result<DepthPyramidKernelFeatureHandle, KernelError>`
- **Summary**: Convenience constructor for a feature that publishes the single shared per-view padded HZB via `depth-pyramid.ts`, reusing `targets.extras.hzb` whenever already constructed.

### createSmaaGpuResources

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, outputFormat?: GPUTextureFormat, linearLdrFormat?: GPUTextureFormat, options?: SmaaGpuResourcesOptions) => Result<SmaaGpuResources, KernelError>`
- **Summary**: Allocates persistent SMAA 1x Medium LUT textures (Area 80x80 RG8, Search 66x33 R8), linear clamp sampler, and stencil-aware fullscreen shader programs.

### createSmaaKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: SmaaKernelFeatureOptions) => Result<SmaaKernelFeatureHandle, KernelError>`
- **Summary**: Creates a self-contained SMAA 1x Medium `KernelRenderFeature` for `KernelStandardSceneRenderer`.

### createSsgiGpuResources

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, aoFormat?: GPUTextureFormat, giFormat?: GPUTextureFormat, hdrFormat?: GPUTextureFormat) => Result<SsgiGpuResources, KernelError>`
- **Summary**: Creates reusable SSGI GPU shaders and sampler owned by a renderer or post-process controller.

### createSsgiKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: SsgiKernelFeatureOptions) => Result<SsgiKernelFeatureHandle, KernelError>`
- **Summary**: Creates a first-class SSGI `KernelRenderFeature` (`kernel.ssgi`) for `KernelStandardSceneRenderer`: - Automatically consumes shared `targets.extras.hzb` when present (graceful raw-depth fallback) - Pu

### createSsrKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: SsrKernelFeatureOptions) => Result<SsrKernelFeatureHandle, KernelError>`
- **Summary**: Creates an HZB-accelerated Screen-Space Reflections (`SsrKernelFeature`).

### createStereoCompositeKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: StereoCompositeKernelFeatureOptions) => Result<StereoCompositeKernelFeatureHandle, KernelError>`
- **Summary**: Creates a Stereo Output Composite `KernelRenderFeature` over `KernelRenderGraph`.

### createSubsurfaceScatterKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: SubsurfaceScatterKernelFeatureOptions) => Result<SubsurfaceScatterKernelFeatureHandle, KernelError>`
- **Summary**: Creates a Burley Normalized Screen-Space Subsurface Scattering `KernelRenderFeature` over `KernelRenderGraph`, reading separated diffuse irradiance, G-Buffer profile/normal/albedo/material, and scene 

### createTaaKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelOwnedAssetApi, options?: TaaKernelFeatureOptions) => Result<TaaKernelFeatureHandle, KernelError>`
- **Summary**: Creates a Temporal Anti-Aliasing (`TaaKernelFeature`) running directly on `KernelRenderGraph` with `TemporalHistoryPool` ping-pong storage and YCoCg variance clipping.

### createTemporalViewHistorySnapshot

- **Kind**: `function`
- **Signature**: `() => TemporalViewHistorySnapshot`

### createTexelSnappedCsmScratch

- **Kind**: `function`
- **Signature**: `() => TexelSnappedCsmScratch`

### createTsrCameraJitterScratch

- **Kind**: `function`
- **Signature**: `() => TsrCameraJitterScratch`

### createTsrKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelOwnedAssetApi, options?: TsrKernelFeatureOptions) => Result<TsrKernelFeatureHandle, KernelError>`

### createUnavailableR32FloatReceipt

- **Kind**: `value`
- **Signature**: `any`

### createVfxKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: VfxKernelFeatureOptions) => Result<VfxKernelFeatureHandle, KernelError>`
- **Summary**: Creates a depth-tested billboard VFX `KernelRenderFeature` over `KernelRenderGraph`.

### createWaterAdvancedKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: WaterAdvancedKernelFeatureOptions) => Result<WaterAdvancedKernelFeatureHandle, KernelError>`
- **Summary**: Creates the Underwater View, Meniscus & Analytic Wave-Hessian Caustics `KernelRenderFeature` on `KernelRenderGraph`, compiling `WATER_UNDERWATER_WGSL` directly from `@forgeax/engine-shader`.

### createWebGpuFlags

- **Kind**: `value`
- **Signature**: `any`

### CsmRetainedState

- **Kind**: `interface`
- **Signature**: `interface CsmRetainedState { validCount; lightDirX; lightDirY; lightDirZ; tileDim; matrices; worldUnitsPerTexel; lightDepthSpan }`

| Member | Required | Type |
|---|---|---|
| `validCount` | yes | `number` |
| `lightDirX` | yes | `number` |
| `lightDirY` | yes | `number` |
| `lightDirZ` | yes | `number` |
| `tileDim` | yes | `number` |
| `matrices` | yes | `readonly Float32Array[]` |
| `worldUnitsPerTexel` | yes | `Float32Array` |
| `lightDepthSpan` | yes | `Float32Array` |

### CsmSliceSphere

- **Kind**: `interface`
- **Signature**: `interface CsmSliceSphere { cx; cy; cz; radius }`

| Member | Required | Type |
|---|---|---|
| `cx` | yes | `number` |
| `cy` | yes | `number` |
| `cz` | yes | `number` |
| `radius` | yes | `number` |

### cubeArrayDepthDescriptor

- **Kind**: `value`
- **Signature**: `any`

### cubeArrayDepthFaceView

- **Kind**: `value`
- **Signature**: `any`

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

### CustomFullscreenPassOptions

- **Kind**: `interface`
- **Signature**: `interface CustomFullscreenPassOptions { id; order?; wgsl; reads; writes; isEnabled?; onExecute? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `order` | no | `number \| undefined` |
| `wgsl` | yes | `string` |
| `reads` | yes | `readonly string[]` |
| `writes` | yes | `readonly string[]` |
| `isEnabled` | no | `((ctx: Readonly<SrpFrameContext<TGraph>>) => boolean) \| undefined` |
| `onExecute` | no | `((ctx: SrpFrameContext<TGraph>, wgsl: string) => void) \| undefined` |

### DebugDrawBatchSource

- **Kind**: `interface`
- **Signature**: `interface DebugDrawBatchSource { hasPending?; take }`
- **Summary**: Structural port satisfied by `@forgeax/engine-render/debug-draw`'s `DebugDrawSource`.

| Member | Required | Type |
|---|---|---|
| `hasPending` | no | `() => boolean` |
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

### decodeKernelJournal

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => { readonly ok: true; readonly journal: KernelJournal; } | { readonly ok: false; readonly reason: string; }`

### decodeTangentFrame32Word

- **Kind**: `function`
- **Signature**: `(word: number, out: Float32Array | number[], offset?: number) => void`

### DeduplicatedSlotSamplersPlan

- **Kind**: `interface`
- **Signature**: `interface DeduplicatedSlotSamplersPlan { uniqueSamplers; samplerIndexBySlot }`

| Member | Required | Type |
|---|---|---|
| `uniqueSamplers` | yes | `readonly KernelSamplerDesc[]` |
| `samplerIndexBySlot` | yes | `ReadonlyMap<string, number>` |

### deduplicateMaterialSlotSamplers

- **Kind**: `function`
- **Signature**: `(entries: readonly MaterialSlotSamplerEntry[]) => DeduplicatedSlotSamplersPlan`

### DEFAULT_MATERIAL_SAMPLER_MAX_ANISOTROPY

- **Kind**: `const`
- **Signature**: `4`

### DEFAULT_STATIC_SHADOW_BUDGET_BYTES

- **Kind**: `const`
- **Signature**: `number`

### DEFAULT_STATIC_SHADOW_SETTLE_FRAMES

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: UE5 `ComputeWholeSceneShadowCacheModes` settle hysteresis (PR #4979): hold single merged pass for 8 frames after any shadow VP movement before rebuilding a split static shadow layer.

### DeferredPipelineOptions

- **Kind**: `interface`
- **Signature**: `interface DeferredPipelineOptions { hasDynamicShadows?; hasTransparent?; features? }`

| Member | Required | Type |
|---|---|---|
| `hasDynamicShadows` | no | `(ctx: Readonly<SrpFrameContext<TGraph>>) => boolean` |
| `hasTransparent` | no | `(ctx: Readonly<SrpFrameContext<TGraph>>) => boolean` |
| `features` | no | `readonly SrpRenderFeature<TGraph>[]` |

### DELTA_FLAG_BASELINE

- **Kind**: `const`
- **Signature**: `number`

### DELTA_FLAG_CLEAR_SCENE

- **Kind**: `const`
- **Signature**: `number`

### DELTA_FLAG_TEMPORAL_RESET

- **Kind**: `const`
- **Signature**: `number`

### DEPTH_PYRAMID_EMPTY_DEPTH

- **Kind**: `const`
- **Signature**: `3.402823e+38`
- **Summary**: Empty-depth sentinel matching `depth-pyramid-sample.wgsl` (`DEPTH_PYRAMID_EMPTY_DEPTH`).

### DEPTH_PYRAMID_FORMAT

- **Kind**: `const`
- **Signature**: `"r32float"`
- **Summary**: Storage/sampled texture format used by every per-view HZB depth pyramid.

### DEPTH_PYRAMID_MAX_LEVELS

- **Kind**: `const`
- **Signature**: `14`
- **Summary**: Levels a pyramid can have: enough to reduce a 16384-texel side to one texel.

### DEPTH_PYRAMID_SEED_MSAA_BINDING

- **Kind**: `const`
- **Signature**: `3`
- **Summary**: Authoritative `@binding(3)` slot for `texture_depth_multisampled_2d` in MSAA HZB compute seed.

### DepthOfFieldBlurSide

- **Kind**: `type`
- **Signature**: `type DepthOfFieldBlurSide = 'both' | 'near' | 'far'`

### DepthOfFieldKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface DepthOfFieldKernelFeatureHandle { feature; featureName; configureTopology; inspect; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `configureTopology` | yes | `(next: { readonly blurSide: DepthOfFieldBlurSide; readonly isMsaaDepth: boolean;…) => boolean` |
| `inspect` | yes | `(enabled: boolean) => DepthOfFieldKernelInspection` |
| `dispose` | yes | `() => void` |

### DepthOfFieldKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface DepthOfFieldKernelFeatureOptions { name?; stage?; hdrFormat?; blurSide?; isMsaaDepth?; outputWidth?; outputHeight?; supportsCompute?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `blurSide` | no | `DepthOfFieldBlurSide \| undefined` |
| `isMsaaDepth` | no | `boolean \| undefined` |
| `outputWidth` | no | `number \| undefined` |
| `outputHeight` | no | `number \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `supportsStorageTexture` | no | `boolean \| undefined` |
| `supportsMsaaDepth` | no | `boolean \| undefined` |
| `rg16floatRenderable` | no | `boolean \| undefined` |
| `rgba16floatRenderable` | no | `boolean \| undefined` |

### DepthOfFieldKernelInspection

- **Kind**: `interface`
- **Signature**: `interface DepthOfFieldKernelInspection { enabled; status; blurSide; passCount; outputExtent; workExtent; passNames }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `status` | yes | `'active' \| 'off'` |
| `blurSide` | yes | `DepthOfFieldBlurSide` |
| `passCount` | yes | `number` |
| `outputExtent` | yes | `{ readonly width: number; readonly height: number }` |
| `workExtent` | yes | `{ readonly width: number; readonly height: number }` |
| `passNames` | yes | `readonly string[]` |

### DepthPyramidFeatureMode

- **Kind**: `type`
- **Signature**: `type DepthPyramidFeatureMode = 'occlusion-ndc' | 'shared-hzb'`

### DepthPyramidInspection

- **Kind**: `interface`
- **Signature**: `interface DepthPyramidInspection { texture; levels; bytes; builds; resizes; viewProj }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `TextureId \| undefined` |
| `levels` | yes | `readonly DepthPyramidLevel[]` |
| `bytes` | yes | `number` |
| `builds` | yes | `number` |
| `resizes` | yes | `number` |
| `viewProj` | yes | `Float32Array \| undefined` |

### DepthPyramidKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface DepthPyramidKernelFeatureHandle { feature; inspect; texture; viewProjection; sharedOutput?; retire; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `inspect` | yes | `() => DepthPyramidInspection` |
| `texture` | yes | `() => TextureId \| undefined` |
| `viewProjection` | yes | `() => Float32Array` |
| `sharedOutput` | no | `() => KernelDepthPyramidGraphOutput \| undefined` |
| `retire` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### DepthPyramidKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface DepthPyramidKernelFeatureOptions { name?; stage?; mode?; coarsestSide?; supportsMsaaDepth?; supportsCompute?; supportsStorageTexture?; shaders?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `mode` | no | `DepthPyramidFeatureMode \| undefined` |
| `coarsestSide` | no | `number \| undefined` |
| `supportsMsaaDepth` | no | `boolean \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `supportsStorageTexture` | no | `boolean \| undefined` |
| `shaders` | no | `KernelDepthPyramidShaders \| undefined` |
| `paddedView` | no | `boolean \| undefined` |
| `mipLevelLimit` | no | `number \| undefined` |
| `reduction` | no | `KernelDepthPyramidReduction \| undefined` |
| `when` | no | `((frame: KernelStandardPipelineFrame) => boolean) \| undefined` |

### DepthPyramidLevel

- **Kind**: `interface`
- **Signature**: `interface DepthPyramidLevel { width; height }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |

### depthPyramidLevelSizes

- **Kind**: `function`
- **Signature**: `(width: number, height: number, coarsestSide?: number) => readonly (readonly [number, number])[]`
- **Summary**: Level sizes for a scene depth of the given size, finest first.

### deriveBloomLevelDimensions

- **Kind**: `function`
- **Signature**: `(outputWidth: number, outputHeight: number, quality?: number) => readonly BloomLevelDimension[]`
- **Summary**: Derive the bounded ceil-halving Bloom pyramid dimensions starting from half-res D0.

### deriveFroxelExtent

- **Kind**: `function`
- **Signature**: `(surface: { readonly width: number; readonly height: number; }, depth?: number, tileSize?: number) => FroxelVolumetricExtent`
- **Summary**: Matches historical `deriveVolumetricFogExtent` in `packages/render/src/volume/resources.ts`.

### deriveFroxelResolvedExtent

- **Kind**: `function`
- **Signature**: `(surface: { readonly width: number; readonly height: number; }, froxelTileSize?: number) => FroxelVolumetricExtent`
- **Summary**: Matches historical `deriveVolumetricFogResolvedExtent` in `packages/render/src/volume/resources.ts`.

### deriveRayQueryCaps

- **Kind**: `value`
- **Signature**: `any`

### deriveStandardMaterialProgramKey

- **Kind**: `function`
- **Signature**: `(input: StandardMaterialShaderBuildInput) => StandardMaterialProgramKey`

### deriveTemporalViewEvaluationInput

- **Kind**: `function`
- **Signature**: `(frame: KernelStandardPipelineFrame, width: number, height: number, viewIdOverride?: string) => TemporalViewEvaluationInput`

### DesktopForwardOptions

- **Kind**: `interface`
- **Signature**: `interface DesktopForwardOptions { enablePrepass?; hasDynamicShadows?; hasTransparent?; features? }`

| Member | Required | Type |
|---|---|---|
| `enablePrepass` | no | `boolean` |
| `hasDynamicShadows` | no | `(ctx: Readonly<SrpFrameContext<TGraph>>) => boolean` |
| `hasTransparent` | no | `(ctx: Readonly<SrpFrameContext<TGraph>>) => boolean` |
| `features` | no | `readonly SrpRenderFeature<TGraph>[]` |

### destroyKernelDepthPyramidShaders

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, shaders: KernelDepthPyramidShaders) => void`
- **Summary**: Destroys every non-zero shader program owned by a `KernelDepthPyramidShaders` set.

### DIRECT_LIGHT_SLOT_BYTES

- **Kind**: `const`
- **Signature**: `number`

### DIRECT_LIGHT_SLOT_FLOATS

- **Kind**: `const`
- **Signature**: `28`

### directionalCascadeDue

- **Kind**: `function`
- **Signature**: `(cascade: number, frame: number) => boolean`
- **Summary**: Cascade 0 plus at most one far cascade is due on a content-miss frame: period = 2^c, firing when `frame % period === period / 2`.

### DRAW_FLAG_DYNAMIC_ONLY

- **Kind**: `const`
- **Signature**: `number`

### DRAW_FLAG_GPU_DRIVEN

- **Kind**: `const`
- **Signature**: `number`

### DRAW_FLAG_INSTANCING

- **Kind**: `const`
- **Signature**: `number`

### DRAW_FLAG_OCCLUSION_CANDIDATES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: The list's instance-row slots are published as the frame's occlusion candidates.

### DRAW_FLAG_OCCLUSION_INDIRECT

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: With `DRAW_FLAG_OCCLUSION_CANDIDATES`: the list's indexed single-object draws are drawn indirectly, with instance counts and rows that a GPU pass must fill in the same frame.

### DRAW_FLAG_SEEDED_DEPTH

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Depth buffer is already prepass-seeded: disables depth writes for depth-writing materials and promotes EZPMM (`RENDER_STATE_SEEDED_EQUAL`) materials to `RENDER_STATE_DEPTH_EQUAL`.

### DRAW_FLAG_SHADOW_CASTER_ONLY

- **Kind**: `const`
- **Signature**: `number`

### DRAW_FLAG_SORT_BY_QUEUE

- **Kind**: `const`
- **Signature**: `number`

### DRAW_FLAG_STATIC_ONLY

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

### EditorAssistanceKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface EditorAssistanceKernelFeatureHandle { feature; featureName; setGeometry; clear; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `setGeometry` | yes | `(occluded: Float32Array, always: Float32Array) => void` |
| `clear` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### EditorAssistanceKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface EditorAssistanceKernelFeatureOptions { name?; stage?; outputFormat?; maxVertices?; supportsMsaaDepth?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `outputFormat` | no | `GPUTextureFormat \| undefined` |
| `maxVertices` | no | `number \| undefined` |
| `supportsMsaaDepth` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### encodeKernelShadingModelCode

- **Kind**: `function`
- **Signature**: `(model: KernelShadingModel | undefined) => number`

### encodeSubsurfaceCompactProfile

- **Kind**: `function`
- **Signature**: `(rgb: readonly [number, number, number]) => number`
- **Summary**: Encodes a RGB millimetre mean-free-path triplet `[r, g, b]` into a 24-bit compact profile entry.

### encodeTangentFrame32Word

- **Kind**: `function`
- **Signature**: `(nxIn: number, nyIn: number, nzIn: number, txIn: number, tyIn: number, tzIn: number, handedness?: number) => number`

### ensureKernelModuleReady

- **Kind**: `function`
- **Signature**: `(options?: EnsureKernelModuleReadyOptions) => Promise<unknown>`
- **Summary**: The initialized WASM module that contains the kernel.

### EnsureKernelModuleReadyOptions

- **Kind**: `interface`
- **Signature**: `interface EnsureKernelModuleReadyOptions { initFn? }`

| Member | Required | Type |
|---|---|---|
| `initFn` | no | `() => Promise<unknown>` |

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

### evaluateTemporalViewResetReason

- **Kind**: `function`
- **Signature**: `(current: TemporalViewEvaluationInput, previous: TemporalViewHistorySnapshot | undefined) => TemporalViewResetReason | undefined`

### EXTENDED_LIGHTING_REQUIRED_SAMPLED_TEXTURES

- **Kind**: `const`
- **Signature**: `28`
- **Summary**: Required sampled-texture limit for the extended lighting scene layout.

### ExtendedCustomMaterialLayoutEntry

- **Kind**: `interface`
- **Signature**: `interface ExtendedCustomMaterialLayoutEntry { slotName?; slotIndex? }`

| Member | Required | Type |
|---|---|---|
| `slotName` | no | `CanonicalMaterialTextureSlotName \| undefined` |
| `slotIndex` | no | `number \| undefined` |

### ExtendedSlotUvRecordInput

- **Kind**: `interface`
- **Signature**: `interface ExtendedSlotUvRecordInput { texCoord?; flipY?; offset?; scale?; uvScale?; rotation?; scroll? }`

| Member | Required | Type |
|---|---|---|
| `texCoord` | no | `number \| undefined` |
| `flipY` | no | `boolean \| undefined` |
| `offset` | no | `readonly [number, number] \| undefined` |
| `scale` | no | `readonly [number, number] \| undefined` |
| `uvScale` | no | `readonly [number, number] \| undefined` |
| `rotation` | no | `number \| undefined` |
| `scroll` | no | `readonly [number, number] \| undefined` |

### ExtendedTextureSlotName

- **Kind**: `type`
- **Signature**: `type ExtendedTextureSlotName = CanonicalMaterialTextureSlotName`

### extractFrustumPlanes

- **Kind**: `function`
- **Signature**: `(vp: ArrayLike<number>, out24: Float32Array, dropNearPlane?: boolean) => void`
- **Summary**: Extracts 6 normalized Gribb-Hartmann frustum planes (`[nx, ny, nz, d]` x 6) from a column-major WebGPU (`z in [0, 1]`) view-projection matrix into `out24`.

### extractNormalizedFrustumPlanes

- **Kind**: `function`
- **Signature**: `(m: ArrayLike<number>, out: Float32Array) => Float32Array`
- **Summary**: Extracts 6 normalized Gribb-Hartmann frustum planes (WebGPU [0, 1] depth) from column-major VP.

### extractProjectionNearFar

- **Kind**: `function`
- **Signature**: `(camera: { readonly near?: number | undefined; readonly far?: number | undefined; readonly proj?: ArrayLike<number> | undefined; }) => { readonly near: number; readonly far: number; readonly isOrtho:…`
- **Summary**: Extracts finite, infinite-Reverse-Z-safe `[near, far, isOrtho]` camera projection parameters for `depth-pyramid-sample.wgsl:linearizeViewDepth` (`DTL-P0-6`).

### extractPsoKeyVertexLayoutId

- **Kind**: `function`
- **Signature**: `(w0: number) => number`

### extractReverseZShadowFrustumPlanes

- **Kind**: `function`
- **Signature**: `(vp: ArrayLike<number>, out24: Float32Array, clampNear?: boolean) => Float32Array`
- **Summary**: Extracts normalized frustum planes (`[nx, ny, nz, d]` x 6) from a Reverse-Z WebGPU (`[1, 0]`) shadow view-projection matrix.

### f32ToBits

- **Kind**: `function`
- **Signature**: `(v: number) => number`

### FEATURE_OUTLINE

- **Kind**: `const`
- **Signature**: `"kernel.outline"`

### FEATURE_POINTS_LINES

- **Kind**: `const`
- **Signature**: `"kernel.points-lines"`

### FEATURE_SCENE_VELOCITY

- **Kind**: `const`
- **Signature**: `"kernel.scene-velocity"`

### FEATURE_SSGI

- **Kind**: `const`
- **Signature**: `"kernel.ssgi"`

### findSubsurfaceScatterFeature

- **Kind**: `function`
- **Signature**: `<Frame>(features: readonly KernelRenderFeature<Frame>[], name?: string) => KernelRenderFeature<Frame> | undefined`
- **Summary**: Finds the active subsurface-scatter feature in a pipeline feature list so Deferred lane builders can install it immediately after Deferred Lighting + GI and before `tsr-measure-opaque` / Deferred SSR 

### fingerprintSurfaceDescriptor

- **Kind**: `function`
- **Signature**: `(desc: SurfaceShaderDescriptor) => string`
- **Summary**: Deterministic FNV-1a 32-bit fingerprint for lightweight disk/memory shader caching.

### Float32SlabTable

- **Kind**: `class`
- **Signature**: `class Float32SlabTable { ensureSlotCapacity(), alloc(), ensureSlot(), free(), isAlive(), isDirty(), markDirty(), clearDirty() }`

### float32ToHalf

- **Kind**: `function`
- **Signature**: `(val: number) => number`

### FORWARD_AO_ONLY_HZB_MIPS

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Forward AO-only HZB budget: mip 0 only (shared by `ssao-calc` and Route A `inlineAo`).

### FORWARD_DIRECTIONAL_SHADOW_PASS

- **Kind**: `const`
- **Signature**: `"forward-directional-shadow"`

### FORWARD_INLINE_SSR_HZB_MIPS

- **Kind**: `const`
- **Signature**: `6`
- **Summary**: Forward Inline SSR HZB budget: 6 mips (`traceSsrRay` reads up to mip 5).

### FORWARD_SCREEN_AO_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"forwardScreenAo"`
- **Summary**: Targets extra key publishing pre-opaque single-channel Forward AO (`r8unorm`).

### FORWARD_SCREEN_SHADOW_CASCADE_COUNT

- **Kind**: `const`
- **Signature**: `4`

### FORWARD_SCREEN_SHADOW_MATRIX_FLOATS

- **Kind**: `const`
- **Signature**: `number`

### FORWARD_SCREEN_SHADOW_SPOT_COUNT

- **Kind**: `const`
- **Signature**: `4`

### FORWARD_SCREEN_SKYLIGHT_UBO_BYTES

- **Kind**: `const`
- **Signature**: `number`

### FORWARD_SCREEN_SKYLIGHT_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `20`

### FORWARD_SHADOW_AO_SOURCE

- **Kind**: `const`
- **Signature**: `{ readonly off: 0; readonly inlineSsao: 1; readonly precomputedAo: 2; }`

### FORWARD_SHADOW_COLOR_ENTRY

- **Kind**: `const`
- **Signature**: `"fs_forward_sun_shadow"`

### FORWARD_SHADOW_PROJ_UBO_BYTES

- **Kind**: `const`
- **Signature**: `number`

### FORWARD_SHADOW_PROJ_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `140`

### ForwardDirectionalShadowRouteABindGroupLayouts

- **Kind**: `interface`
- **Signature**: `interface ForwardDirectionalShadowRouteABindGroupLayouts { group0; group1 }`

| Member | Required | Type |
|---|---|---|
| `group0` | yes | `readonly KernelBindGroupLayoutEntry[]` |
| `group1` | yes | `readonly KernelBindGroupLayoutEntry[]` |

### ForwardDirectionalShadowRouteAPassInput

- **Kind**: `interface`
- **Signature**: `interface ForwardDirectionalShadowRouteAPassInput { admission; depth; directionalShadowMap?; spotShadowMap?; pointShadowMap?; aoTexture?; hzbTexture?; shadowSampler, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `admission` | yes | `Extract<ForwardShadowAdmission, { mode: 'screen' }>` |
| `depth` | yes | `KernelGraphTextureHandle` |
| `directionalShadowMap` | no | `KernelGraphTextureHandle \| undefined` |
| `spotShadowMap` | no | `KernelGraphTextureHandle \| undefined` |
| `pointShadowMap` | no | `KernelGraphTextureHandle \| undefined` |
| `aoTexture` | no | `KernelGraphTextureHandle \| undefined` |
| `hzbTexture` | no | `KernelGraphTextureHandle \| undefined` |
| `shadowSampler` | yes | `SamplerId` |
| `shaders` | yes | `ForwardDirectionalShadowRouteAShaders` |
| `lightsBuffer` | no | `BufferId \| undefined` |
| `prepareViewUniforms` | yes | `( frame: KernelStandardPipelineFrame, packer: ScreenToShadowPacker, ) => { readonly viewBytes: Uint…` |
| `targets` | no | `KernelPipelineTargets \| undefined` |
| `hasStencil` | no | `boolean \| undefined` |

### ForwardDirectionalShadowRouteAShaders

- **Kind**: `interface`
- **Signature**: `interface ForwardDirectionalShadowRouteAShaders { directionalR8Bounded; directionalR8Fullscreen; directionalRgbaBounded; directionalRgbaFullscreen; projectionDepthSampler; layoutFlags; fallbackDepth2dArray; fallbackDepthCubeArray?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `directionalR8Bounded` | yes | `ShaderProgramId` |
| `directionalR8Fullscreen` | yes | `ShaderProgramId` |
| `directionalRgbaBounded` | yes | `ShaderProgramId` |
| `directionalRgbaFullscreen` | yes | `ShaderProgramId` |
| `projectionDepthSampler` | yes | `SamplerId` |
| `layoutFlags` | yes | `RouteALayoutFlags` |
| `fallbackDepth2dArray` | yes | `TextureId` |
| `fallbackDepthCubeArray` | no | `TextureId \| undefined` |
| `fallbackLightsBuffer` | no | `BufferId \| undefined` |
| `uploadPunctualLights` | no | `(bytes: Uint8Array) => BufferId \| undefined` |
| `getPunctualShader` | yes | `(vertexEntry: 'vs_punctual' \| 'vs_point_volume' \| 'vs_spot_volume', fragmentEntr…) => ShaderProgramId` |
| `dispose` | yes | `() => void` |

### ForwardDirectionalShadowRouteAWgslOptions

- **Kind**: `interface`
- **Signature**: `interface ForwardDirectionalShadowRouteAWgslOptions { point?; spot?; punctual?; shadowParams? }`

| Member | Required | Type |
|---|---|---|
| `point` | no | `boolean \| undefined` |
| `spot` | no | `boolean \| undefined` |
| `punctual` | no | `boolean \| undefined` |
| `shadowParams` | no | `boolean \| undefined` |

### ForwardOtherScreenInputs

- **Kind**: `interface`
- **Signature**: `interface ForwardOtherScreenInputs { forwardCapsuleShadows?; projectedDecalCount?; deferredSsrAdmitted?; sceneDataBindingCount? }`

| Member | Required | Type |
|---|---|---|
| `forwardCapsuleShadows` | no | `boolean \| undefined` |
| `projectedDecalCount` | no | `number \| undefined` |
| `deferredSsrAdmitted` | no | `boolean \| undefined` |
| `sceneDataBindingCount` | no | `number \| undefined` |

### ForwardProjectedLight

- **Kind**: `interface`
- **Signature**: `interface ForwardProjectedLight { slot; entity?; kind; channel; fade? }`

| Member | Required | Type |
|---|---|---|
| `slot` | yes | `number` |
| `entity` | no | `number \| undefined` |
| `kind` | yes | `'point' \| 'spot'` |
| `channel` | yes | `number` |
| `fade` | no | `number \| undefined` |

### ForwardPunctualPlanResult

- **Kind**: `interface`
- **Signature**: `interface ForwardPunctualPlanResult { kind; lights; channelsBySlot; channelCount; point; spot; hadShadowedLocal }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'projected'` |
| `lights` | yes | `readonly ForwardShadowLightPlanItem[]` |
| `channelsBySlot` | yes | `Uint8Array` |
| `channelCount` | yes | `number` |
| `point` | yes | `boolean` |
| `spot` | yes | `boolean` |
| `hadShadowedLocal` | yes | `boolean` |

### ForwardPunctualShadowPlan

- **Kind**: `type`
- **Signature**: `type ForwardPunctualShadowPlan = | ForwardPunctualPlanResult | { readonly kind: 'raw'; readonly reason: 'channel-overflow' | 'shadow-family' }`

### ForwardScreenShadowConfig

- **Kind**: `interface`
- **Signature**: `interface ForwardScreenShadowConfig { enabled; format; directional; contact; ambientOcclusion; aoRadius; aoBias; aoIntensity, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `format` | yes | `'r8unorm' \| 'rgba8unorm'` |
| `directional` | yes | `boolean` |
| `contact` | yes | `boolean` |
| `ambientOcclusion` | yes | `boolean` |
| `aoRadius` | yes | `number` |
| `aoBias` | yes | `number` |
| `aoIntensity` | yes | `number` |
| `aoStrength` | yes | `number` |
| `gatherSpot` | yes | `boolean` |
| `viewFade` | yes | `boolean` |
| `pointShadowsPublished` | yes | `boolean` |
| `neutral` | yes | `boolean` |
| `spotMode` | yes | `false \| 'uniform' \| 'compact'` |
| `plan` | yes | `ForwardPunctualPlanResult` |

### ForwardScreenShadowReceiverCustomOptions

- **Kind**: `interface`
- **Signature**: `interface ForwardScreenShadowReceiverCustomOptions { skinned?; extraVec4Count?; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl?; fsSurfaceWgsl? }`

| Member | Required | Type |
|---|---|---|
| `skinned` | no | `boolean \| undefined` |
| `extraVec4Count` | no | `number \| undefined` |
| `extraGroup1BindingsWgsl` | no | `string \| undefined` |
| `helperWgsl` | no | `string \| undefined` |
| `vsDeformWgsl` | no | `string \| undefined` |
| `fsSurfaceWgsl` | no | `string \| undefined` |

### ForwardShadowAdmission

- **Kind**: `type`
- **Signature**: `type ForwardShadowAdmission = | { readonly mode: 'screen'; readonly format: 'r8unorm' | 'rgba8unorm'; readonly directional?: false; readonly contact?: true; readonly ambientOcclusion?: true; readonly…`

### ForwardShadowAdmissionInput

- **Kind**: `interface`
- **Signature**: `interface ForwardShadowAdmissionInput { renderPath; directOutput?; forwardPrepass?; width; height; display?; clearOnly?; opaqueLane?, … (+24) }`

| Member | Required | Type |
|---|---|---|
| `renderPath` | yes | `'forward' \| 'deferred'` |
| `directOutput` | no | `boolean \| undefined` |
| `forwardPrepass` | no | `boolean \| undefined` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `display` | no | `boolean \| undefined` |
| `clearOnly` | no | `boolean \| undefined` |
| `opaqueLane` | no | `'forward' \| 'deferred' \| undefined` |
| `storageBuffer` | yes | `boolean` |
| `sampleCount` | yes | `1 \| 4` |
| `resolvedDepthReady` | no | `boolean \| undefined` |
| `programAvailable` | no | `boolean \| undefined` |
| `coverage` | yes | `boolean` |
| `materialSceneDepth` | no | `boolean \| undefined` |
| `unfoggedOpaque` | no | `boolean \| undefined` |
| `water` | no | `boolean \| undefined` |
| `transmissionActiveCount` | no | `number \| undefined` |
| `directionalShadow` | yes | `boolean` |
| `forwardContactShadows` | no | `boolean \| undefined` |
| `customShadowViewProjection` | no | `boolean \| undefined` |
| `shadowBiasMode` | no | `number \| undefined` |
| `hasTerrainReceivers` | no | `boolean \| undefined` |
| `pointCount` | yes | `number` |
| `spotCount` | yes | `number` |
| `ambientOcclusion` | no | `boolean \| undefined` |
| `aoAvailable` | no | `boolean \| undefined` |
| `inlineSsr` | no | `boolean \| undefined` |
| `gatherSpot` | no | `boolean \| undefined` |
| `viewFade` | no | `boolean \| undefined` |
| `clusteredLightingAvailable` | no | `boolean \| undefined` |
| `hasUniformShadowParams` | no | `boolean \| undefined` |
| `punctualPlan` | no | `ForwardPunctualShadowPlan \| undefined` |

### ForwardShadowAoSource

- **Kind**: `type`
- **Signature**: `type ForwardShadowAoSource = (typeof FORWARD_SHADOW_AO_SOURCE)[keyof typeof FORWARD_SHADOW_AO_SOURCE]`

### ForwardShadowInspection

- **Kind**: `type`
- **Signature**: `type ForwardShadowInspection = | Extract<ForwardShadowAdmission, { mode: 'raw' }> | (Extract<ForwardShadowAdmission, { mode: 'screen' }> & { readonly projectedLights: number; readonly punctual?: NonN…`

### ForwardShadowLightPlanItem

- **Kind**: `interface`
- **Signature**: `interface ForwardShadowLightPlanItem { slot; entity?; kind; channel; fade; shadowFilter; shadowIntensity; spotSlot, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `slot` | yes | `number` |
| `entity` | no | `number \| undefined` |
| `kind` | yes | `'point' \| 'spot'` |
| `channel` | yes | `number` |
| `fade` | yes | `number` |
| `shadowFilter` | yes | `number` |
| `shadowIntensity` | yes | `number` |
| `spotSlot` | yes | `number` |
| `spotAtlasTile` | yes | `number` |
| `pointBaseSlot` | yes | `number` |
| `pointAtlasLayer` | yes | `number` |

### ForwardShadowProjectionRect

- **Kind**: `interface`
- **Signature**: `interface ForwardShadowProjectionRect { x; y; width; height; depth; volume? }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `depth` | yes | `number` |
| `volume` | no | `'front' \| 'back' \| undefined` |

### FrameRecorder

- **Kind**: `class`
- **Signature**: `class FrameRecorder { bindExternalCmds(), reset(), ensureWords(), ensureUniformBytes(), writeUniform(), acquireTempTexture(), beginBindingSet(), packDepthAttachmentFlags() }`
- **Summary**: Reusable zero-allocation imperative frame command recorder.

### FrameResourceSlots

- **Kind**: `interface`
- **Signature**: `interface FrameResourceSlots { sceneColor?; sceneDepth?; gbufferAlbedo?; gbufferNormal?; gbufferMaterial?; shadowAtlas?; motionVectors?; historyColor?, … (+1) }`
- **Summary**: Canonical per-frame transient/persistent texture resource slots shared across RenderFeatures.

| Member | Required | Type |
|---|---|---|
| `sceneColor` | no | `number` |
| `sceneDepth` | no | `number` |
| `gbufferAlbedo` | no | `number` |
| `gbufferNormal` | no | `number` |
| `gbufferMaterial` | no | `number` |
| `shadowAtlas` | no | `number` |
| `motionVectors` | no | `number` |
| `historyColor` | no | `number` |
| `uiTarget` | no | `number` |

### FrameSubmitReceipt

- **Kind**: `interface`
- **Signature**: `interface FrameSubmitReceipt { frameId; sceneRevision; status; submittedPassCount; mergedPassCount; executedPasses?; submittedDrawCount; submittedSceneDrawCount?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `sceneRevision` | yes | `number` |
| `status` | yes | `'ready' \| 'pending-pipelines' \| 'failed'` |
| `submittedPassCount` | yes | `number` |
| `mergedPassCount` | yes | `number` |
| `executedPasses` | no | `number \| undefined` |
| `submittedDrawCount` | yes | `number` |
| `submittedSceneDrawCount` | no | `number \| undefined` |
| `submittedTriangleCount` | no | `number \| undefined` |
| `submittedIndirectCount` | yes | `number` |
| `pendingPipelineCount` | yes | `number` |
| `firstMissingObjectId` | yes | `RenderObjectId \| 0` |
| `firstMissingSubmesh` | yes | `number` |
| `poolTextureCount` | yes | `number` |
| `poolAllocations` | yes | `number` |
| `poolReuses` | yes | `number` |
| `resolvedPhysicalCommands` | yes | `Uint32Array` |
| `submittedBitmap` | yes | `Uint32Array` |

### FroxelVolumetricExtent

- **Kind**: `interface`
- **Signature**: `interface FroxelVolumetricExtent { width; height; depth }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `depth` | yes | `number` |

### FroxelVolumetricFogFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface FroxelVolumetricFogFeatureHandle { feature; featureName; setMedia; setGlobalFog; setLightFunctionAtlas; setQuality; configureExtent; resetHistory, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `setMedia` | yes | `(media: readonly FroxelVolumetricMediumInput[] \| undefined) => boolean` |
| `setGlobalFog` | yes | `(options: FroxelVolumetricGlobalOptions \| undefined) => boolean` |
| `setLightFunctionAtlas` | yes | `(bindings: FroxelVolumetricLightFunctionBindings \| undefined) => void` |
| `setQuality` | yes | `(quality: FroxelVolumetricQuality) => boolean` |
| `configureExtent` | yes | `(surfaceWidth: number, surfaceHeight: number, logicalDepth?: number) => boolean` |
| `resetHistory` | yes | `() => void` |
| `trimHistory` | yes | `() => void` |
| `inspect` | yes | `(graph?: CompiledKernelGraphInfo \| undefined, bufferSlots?: number) => FroxelVolumetricFogInspection` |
| `dispose` | yes | `() => void` |

### FroxelVolumetricFogFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface FroxelVolumetricFogFeatureOptions { name?; stage?; hdrFormat?; quality?; logicalDepth?; froxelTileSize?; compositeNeighbors?; supportsCompute?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `quality` | no | `FroxelVolumetricQuality \| undefined` |
| `logicalDepth` | no | `number \| undefined` |
| `froxelTileSize` | no | `number \| undefined` |
| `compositeNeighbors` | no | `2 \| 4 \| 8 \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `enabled` | no | `boolean \| undefined` |
| `initialMedia` | no | `readonly FroxelVolumetricMediumInput[] \| undefined` |

### FroxelVolumetricFogInspection

- **Kind**: `interface`
- **Signature**: `interface FroxelVolumetricFogInspection { enabled; ownerCount; passCount; froxelExtent; resolvedExtent; quality; compositeNeighbors; frustumCulled, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `ownerCount` | yes | `number` |
| `passCount` | yes | `number` |
| `froxelExtent` | yes | `FroxelVolumetricExtent` |
| `resolvedExtent` | yes | `FroxelVolumetricExtent` |
| `quality` | yes | `FroxelVolumetricQuality` |
| `compositeNeighbors` | yes | `2 \| 4 \| 8` |
| `frustumCulled` | yes | `boolean` |
| `scissorRect` | yes | `readonly [number, number, number, number] \| undefined` |
| `historyValid` | yes | `boolean` |
| `resourceFacts` | yes | `FroxelVolumetricResourceFacts` |

### FroxelVolumetricGlobalOptions

- **Kind**: `interface`
- **Signature**: `interface FroxelVolumetricGlobalOptions { density?; near?; far?; heightFalloff?; baseHeight?; albedo?; emission?; anisotropy?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `density` | no | `number \| undefined` |
| `near` | no | `number \| undefined` |
| `far` | no | `number \| undefined` |
| `heightFalloff` | no | `number \| undefined` |
| `baseHeight` | no | `number \| undefined` |
| `albedo` | no | `readonly [number, number, number] \| undefined` |
| `emission` | no | `readonly [number, number, number] \| undefined` |
| `anisotropy` | no | `number \| undefined` |
| `sunDirection` | no | `readonly [number, number, number] \| undefined` |
| `sunColor` | no | `readonly [number, number, number] \| undefined` |
| `sunIntensity` | no | `number \| undefined` |
| `castShadow` | no | `boolean \| undefined` |
| `lightFunctionIndex` | no | `number \| undefined` |

### FroxelVolumetricLightFunctionBindings

- **Kind**: `interface`
- **Signature**: `interface FroxelVolumetricLightFunctionBindings { atlasTextureId?; uvSpan; formatFlags; primaryDirLfIndex; infoBytes?; revision }`

| Member | Required | Type |
|---|---|---|
| `atlasTextureId` | no | `TextureId \| undefined` |
| `uvSpan` | yes | `number` |
| `formatFlags` | yes | `number` |
| `primaryDirLfIndex` | yes | `number` |
| `infoBytes` | no | `Uint8Array \| undefined` |
| `revision` | yes | `number` |

### FroxelVolumetricLightKind

- **Kind**: `type`
- **Signature**: `type FroxelVolumetricLightKind = 'directional' | 'point' | 'spot' | 'point-spot'`

### FroxelVolumetricMediumInput

- **Kind**: `interface`
- **Signature**: `interface FroxelVolumetricMediumInput { boundsMin?; boundsMax?; extinction; albedo; emission?; anisotropy; maxDistance; samplingMode?, … (+19) }`

| Member | Required | Type |
|---|---|---|
| `boundsMin` | no | `readonly [number, number, number] \| undefined` |
| `boundsMax` | no | `readonly [number, number, number] \| undefined` |
| `extinction` | yes | `readonly [number, number, number]` |
| `albedo` | yes | `readonly [number, number, number]` |
| `emission` | no | `readonly [number, number, number] \| undefined` |
| `anisotropy` | yes | `number` |
| `maxDistance` | yes | `number` |
| `samplingMode` | no | `0 \| 1 \| 2 \| 3 \| undefined` |
| `densityTextureId` | no | `TextureId \| undefined` |
| `densityLogicalDepth` | no | `number \| undefined` |
| `lightKind` | yes | `FroxelVolumetricLightKind` |
| `lightPosition` | no | `readonly [number, number, number] \| undefined` |
| `lightDirection` | no | `readonly [number, number, number] \| undefined` |
| `lightColor` | no | `readonly [number, number, number] \| undefined` |
| `lightIntensity` | no | `number \| undefined` |
| `lightRange` | no | `number \| undefined` |
| `lightDecay` | no | `number \| undefined` |
| `lightOuterCos` | no | `number \| undefined` |
| `lightInnerCos` | no | `number \| undefined` |
| `castShadow` | no | `boolean \| undefined` |
| `pointLight` | no | `FroxelVolumetricPunctualLight \| undefined` |
| `spotLight` | no | `FroxelVolumetricPunctualLight \| undefined` |
| `lightFunctionIndex` | no | `number \| undefined` |
| `heightFalloff` | no | `number \| undefined` |
| `baseHeight` | no | `number \| undefined` |
| `worldTimeSeconds` | no | `number \| undefined` |
| `revision` | no | `number \| undefined` |

### FroxelVolumetricPunctualLight

- **Kind**: `interface`
- **Signature**: `interface FroxelVolumetricPunctualLight { position; direction?; color; intensity; range; decay; innerCos?; outerCos?, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `readonly [number, number, number]` |
| `direction` | no | `readonly [number, number, number] \| undefined` |
| `color` | yes | `readonly [number, number, number]` |
| `intensity` | yes | `number` |
| `range` | yes | `number` |
| `decay` | yes | `number` |
| `innerCos` | no | `number \| undefined` |
| `outerCos` | no | `number \| undefined` |
| `shadowTile` | no | `number \| undefined` |
| `shadowAtlasSlot` | no | `number \| undefined` |
| `shadowBias` | no | `number \| undefined` |
| `shadowIntensity` | no | `number \| undefined` |
| `pcfWidth` | no | `number \| undefined` |
| `lightViewProj` | no | `Float32Array \| readonly number[] \| undefined` |
| `hasProjector` | no | `boolean \| undefined` |
| `projectorTextureId` | no | `TextureId \| undefined` |
| `lightFunctionIndex` | no | `number \| undefined` |

### FroxelVolumetricQuality

- **Kind**: `type`
- **Signature**: `type FroxelVolumetricQuality = 'low' | 'medium' | 'high'`

### FroxelVolumetricResourceFacts

- **Kind**: `interface`
- **Signature**: `interface FroxelVolumetricResourceFacts { generation; liveResourceCount; currentBytes; historyBytes; scratchBytes; bufferBytes; totalBytes; physicalResourceCount, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `liveResourceCount` | yes | `number` |
| `currentBytes` | yes | `number` |
| `historyBytes` | yes | `number` |
| `scratchBytes` | yes | `number` |
| `bufferBytes` | yes | `number` |
| `totalBytes` | yes | `number` |
| `physicalResourceCount` | yes | `number` |
| `sampleCount` | yes | `number` |
| `resolvedPixelCount` | yes | `number` |

### GenerationalSlotTable

- **Kind**: `class`
- **Signature**: `class GenerationalSlotTable { insert(), get(), check(), remove(), clear() }`

### getCachedBufferI32View

- **Kind**: `function`
- **Signature**: `(f: Float32Array) => Int32Array`

### getCachedBufferU32View

- **Kind**: `function`
- **Signature**: `(f: Float32Array) => Uint32Array`

### getKernelRenderGraphCompileCount

- **Kind**: `function`
- **Signature**: `() => number`
- **Summary**: Total number of `KernelRenderGraphBuilder.compile()` invocations in this process.

### getRegisteredSceneVelocitySource

- **Kind**: `function`
- **Signature**: `(targets: KernelPipelineTargets) => RegisteredSceneVelocitySource | undefined`

### GPU_BUF_COPY_DST

- **Kind**: `const`
- **Signature**: `8`

### GPU_BUF_COPY_SRC

- **Kind**: `const`
- **Signature**: `4`

### GPU_BUF_INDEX

- **Kind**: `const`
- **Signature**: `16`

### GPU_BUF_INDIRECT

- **Kind**: `const`
- **Signature**: `256`

### GPU_BUF_STORAGE

- **Kind**: `const`
- **Signature**: `128`

### GPU_BUF_UNIFORM

- **Kind**: `const`
- **Signature**: `64`

### GPU_BUF_VERTEX

- **Kind**: `const`
- **Signature**: `32`

### GpuDrivenIndirectBatchTable

- **Kind**: `class`
- **Signature**: `class GpuDrivenIndirectBatchTable { beginFrame(), cancelFrame(), ensureBuffer(), record(), uploadBeforeSubmit(), trim(), dispose() }`
- **Summary**: Zero-allocation persistent indirect draw argument table (`DrawIndexedIndirectArgs`, 20 B/slot).

### GpuIndirectBatchDevice

- **Kind**: `interface`
- **Signature**: `interface GpuIndirectBatchDevice { createBuffer; queue }`

| Member | Required | Type |
|---|---|---|
| `createBuffer` | yes | `(descriptor: GPUBufferDescriptor) => GPUBuffer` |
| `queue` | yes | `{ writeBuffer( buffer: GPUBuffer, bufferOffset: number, data: Uint8Array, dataOffset?: number, size…` |

### gpuTextureFormatToCode

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => TextureFormatCode`

### GTAO_HORIZON_UNIFORM_FLOATS

- **Kind**: `const`
- **Signature**: `40`

### GtaoDynamicConfig

- **Kind**: `type`
- **Signature**: `type GtaoDynamicConfig = Pick< GtaoKernelFeatureOptions, | 'radius' | 'thickness' | 'intensity' | 'fadeDistance' | 'fadeRadius' | 'sliceCount' | 'stepsPerSide' | 'temporalBlend' | 'depthSensitivity' …`

### GtaoGpuResources

- **Kind**: `interface`
- **Signature**: `interface GtaoGpuResources { horizonShader; horizonMsaaShader; denoiseHShader; denoiseShader; applyShader; applyMsaaShader; outputFormat; applyFormat, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `horizonShader` | yes | `ShaderProgramId` |
| `horizonMsaaShader` | yes | `ShaderProgramId` |
| `denoiseHShader` | yes | `ShaderProgramId` |
| `denoiseShader` | yes | `ShaderProgramId` |
| `applyShader` | yes | `ShaderProgramId` |
| `applyMsaaShader` | yes | `ShaderProgramId` |
| `outputFormat` | yes | `GPUTextureFormat` |
| `applyFormat` | yes | `GPUTextureFormat` |
| `dispose` | yes | `() => void` |

### GtaoKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface GtaoKernelFeatureHandle { feature; isRetiredPostTransparent?; setParams; setConfig?; toHdrpDeferredAoConfig?; toForwardAoConfig?; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `isRetiredPostTransparent` | no | `boolean \| undefined` |
| `setParams` | yes | `(params: GtaoRuntimeParams) => void` |
| `setConfig` | no | `(next: GtaoDynamicConfig) => void` |
| `toHdrpDeferredAoConfig` | no | `() => NonNullable<KernelStandardFrameInput['deferredAo']>` |
| `toForwardAoConfig` | no | `() => NonNullable<KernelStandardPipelineFrame['forwardAoConfig']>` |
| `dispose` | yes | `() => void` |

### GtaoKernelFeatureMode

- **Kind**: `type`
- **Signature**: `type GtaoKernelFeatureMode = 'bridge' | 'hdrp-prelighting' | 'legacy-after-opaque'`

### GtaoKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface GtaoKernelFeatureOptions { name?; stage?; mode?; hdrFormat?; strength?; multiBounce?; historyPool?; supportsMsaaDepth?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `mode` | no | `GtaoKernelFeatureMode \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `strength` | no | `number \| undefined` |
| `multiBounce` | no | `boolean \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `supportsMsaaDepth` | no | `boolean \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `compactGbuffer` | no | `boolean \| undefined` |
| `hdrpAoShaders` | no | `KernelHdrpAoShaders \| undefined` |
| `hzbShaders` | no | `KernelDepthPyramidShaders \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### GtaoNormalEncoding

- **Kind**: `type`
- **Signature**: `type GtaoNormalEncoding = 'view' | 'view-packed' | 'world'`

### gtaoNormalEncodingCode

- **Kind**: `function`
- **Signature**: `(encoding: GtaoNormalEncoding | undefined) => number`

### GtaoPassConfig

- **Kind**: `interface`
- **Signature**: `interface GtaoPassConfig { radius?; thickness?; intensity?; fadeDistance?; fadeRadius?; sliceCount?; stepsPerSide?; temporalBlend?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `radius` | no | `number \| undefined` |
| `thickness` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `fadeDistance` | no | `number \| undefined` |
| `fadeRadius` | no | `number \| undefined` |
| `sliceCount` | no | `number \| undefined` |
| `stepsPerSide` | no | `number \| undefined` |
| `temporalBlend` | no | `number \| undefined` |
| `depthSensitivity` | no | `number \| undefined` |
| `spatialFilter` | no | `boolean \| undefined` |
| `scale` | no | `number \| undefined` |
| `normalEncoding` | no | `GtaoNormalEncoding \| undefined` |
| `useGBufferNormal` | no | `boolean \| undefined` |

### GtaoRuntimeParams

- **Kind**: `interface`
- **Signature**: `interface GtaoRuntimeParams { radius?; thickness?; intensity?; strength?; temporalBlend?; spatialFilter?; sliceCount?; stepsPerSide?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `radius` | no | `number \| undefined` |
| `thickness` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `strength` | no | `number \| undefined` |
| `temporalBlend` | no | `number \| undefined` |
| `spatialFilter` | no | `boolean \| undefined` |
| `sliceCount` | no | `number \| undefined` |
| `stepsPerSide` | no | `number \| undefined` |
| `useGBufferNormal` | no | `boolean \| undefined` |

### halfToFloat32

- **Kind**: `function`
- **Signature**: `(h: number) => number`

### haltonJitterNdc

- **Kind**: `function`
- **Signature**: `(frameIndex: number, width: number, height: number, out: [number, number], period?: number) => [number, number]`
- **Summary**: Computes Halton(2, 3) sub-pixel jitter offsets in WebGPU NDC space (`[-1/w, +1/w]`, `[-1/h, +1/h]`, with `+Y` up inverse of pixel `+Y` down) for clip-space X/Y translation (`out[0] * wRow`, `out[1] * 

### haltonSequence

- **Kind**: `function`
- **Signature**: `(index: number, base: number) => number`
- **Summary**: Standard Halton radical-inverse sequence in `(0, 1)`.

### HANDLE_GEN_MASK

- **Kind**: `const`
- **Signature**: `number`

### HANDLE_SLOT_BITS

- **Kind**: `const`
- **Signature**: `20`

### HANDLE_SLOT_MASK

- **Kind**: `const`
- **Signature**: `number`

### hashVertexLayoutSignature

- **Kind**: `function`
- **Signature**: `(signature: string) => bigint`

### hasOtherForwardScreenInput

- **Kind**: `function`
- **Signature**: `(input: ForwardOtherScreenInputs) => boolean`
- **Summary**: The projected receiver reserves the existing Forward screen texture carrier (`@binding(29)`).

### hasPreOpaqueAtmosphereBackground

- **Kind**: `function`
- **Signature**: `<Frame>(features: readonly KernelRenderFeature<Frame>[], name?: string) => boolean`
- **Summary**: Returns `true` when an active `kernel.atmosphere-sky` feature is configured to draw `atmosphere-background` pre-opaque (`stage === 'before-opaque'`), so `standard-graph.ts` preserves the painted sky v

### HDRP_SCREEN_SSAO_FULL_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative pre-opaque depth-only HDRP Screen SSAO (`vs_ssao`, `fs_ssao_full_depth`), derived directly from `@forgeax/engine-shader` `HDRP_SCREEN_SSAO_FULL_NORMAL_WGSL`.

### HostWebGl2Canvas

- **Kind**: `interface`
- **Signature**: `interface HostWebGl2Canvas { width; height; getContext; addEventListener? }`
- **Summary**: A host canvas that is not a DOM canvas, such as a mini-game canvas.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `getContext` | yes | `(kind: 'webgl2', attributes?: unknown) => unknown` |
| `addEventListener` | no | `unknown` |

### HZB_PYRAMID_FORMAT

- **Kind**: `const`
- **Signature**: `"r32float"`
- **Summary**: Reverse-Z HZB pyramid storage format (`r32float`, 4 bytes/texel).

### HzbCullCounters

- **Kind**: `interface`
- **Signature**: `interface HzbCullCounters { earlyVisible; earlyCulled; lateDisoccluded; lateOccluded }`

| Member | Required | Type |
|---|---|---|
| `earlyVisible` | yes | `number` |
| `earlyCulled` | yes | `number` |
| `lateDisoccluded` | yes | `number` |
| `lateOccluded` | yes | `number` |

### HzbMipReadback

- **Kind**: `interface`
- **Signature**: `interface HzbMipReadback { mipLevel; width; height; data }`

| Member | Required | Type |
|---|---|---|
| `mipLevel` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `data` | yes | `Float32Array` |

### HzbPyramidLevelDesc

- **Kind**: `interface`
- **Signature**: `interface HzbPyramidLevelDesc { level; width; height }`

| Member | Required | Type |
|---|---|---|
| `level` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |

### HzbPyramidPlan

- **Kind**: `interface`
- **Signature**: `interface HzbPyramidPlan { width; height; format; mipCount; levels; totalBytes }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `typeof HZB_PYRAMID_FORMAT` |
| `mipCount` | yes | `number` |
| `levels` | yes | `readonly HzbPyramidLevelDesc[]` |
| `totalBytes` | yes | `number` |

### importKernelForwardInlineSsrHistory

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, historyPool: TemporalHistoryPool, hdrFormat: GPUTextureFormat, key?: string) => Result<KernelForwardInlineSsrHistoryHandles, Kerne…`

### inspectForwardShadow

- **Kind**: `function`
- **Signature**: `(admission: ForwardShadowAdmission, plan?: ForwardPunctualShadowPlan | undefined) => ForwardShadowInspection`

### inspectKernelVolumeGraphResources

- **Kind**: `function`
- **Signature**: `(graph: CompiledKernelGraphInfo | undefined, options: { readonly froxelExtent: FroxelVolumetricExtent; readonly resolvedExtent: FroxelVolumetricExtent; readonly generation?: number | undefined; reado…`
- **Summary**: Inspects REAL compiled `KernelRenderGraph` allocations for the 4 canonical volume resources.

### inspectRhiDeviceFacts

- **Kind**: `value`
- **Signature**: `any`

### installDeferredSubsurfaceScatterFeature

- **Kind**: `function`
- **Signature**: `<Frame>(builder: KernelRenderGraphBuilderLike<Frame>, features: readonly KernelRenderFeature<Frame>[], targets: KernelPipelineTargets, name?: string) => Result<boolean, KernelError>`
- **Summary**: Installs the Deferred subsurface scattering feature immediately after Deferred Lighting + GI and before `tsr-measure-opaque` and Deferred SSR.

### installGtaoPasses

- **Kind**: `function`
- **Signature**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallGtaoPassesOptions<TFrame>) => Result<void, KernelError>`
- **Summary**: Installs the 2-pass horizon-based GTAO (`horizon` -> `bilateral + temporal denoise`) into any `KernelRenderGraphBuilderLike`, writing the denoised AO texture into `destination`.

### InstallGtaoPassesOptions

- **Kind**: `interface`
- **Signature**: `interface InstallGtaoPassesOptions { prefix; depthView; normalTexture?; fallbackTexture; destination; resources; config?; getProjection?, … (+7) }`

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
| `getView` | no | `(frame: TFrame) => Float32Array \| undefined` |
| `getScreenSize` | yes | `(frame: TFrame) => readonly [number, number]` |
| `isMsaaDepth` | no | `(frame: TFrame) => boolean` |
| `isTemporalJitterActive` | no | `(frame: TFrame) => boolean` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `historyKey` | no | `string \| undefined` |
| `onRawAo` | no | `(handle: KernelGraphTextureHandle) => void` |

### installPlanarMipPasses

- **Kind**: `function`
- **Signature**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallPlanarMipPassesOptions) => Result<number, KernelError>`
- **Summary**: Emits sequential pure-raster bilinear downsample passes (`level - 1 -> level`) for a mipmapped planar reflection capture texture.

### InstallPlanarMipPassesOptions

- **Kind**: `interface`
- **Signature**: `interface InstallPlanarMipPassesOptions { prefix?; target; mipLevelCount; shaderId; samplerId }`

| Member | Required | Type |
|---|---|---|
| `prefix` | no | `string \| undefined` |
| `target` | yes | `KernelGraphTextureHandle` |
| `mipLevelCount` | yes | `number` |
| `shaderId` | yes | `ShaderProgramId` |
| `samplerId` | yes | `SamplerId` |

### InstallSmaaBlendOptions

- **Kind**: `interface`
- **Signature**: `interface InstallSmaaBlendOptions { prefix; source; weights; destination; shader }`

| Member | Required | Type |
|---|---|---|
| `prefix` | yes | `string` |
| `source` | yes | `KernelGraphTextureHandle` |
| `weights` | yes | `KernelGraphTextureHandle` |
| `destination` | yes | `KernelGraphTextureHandle` |
| `shader` | yes | `ShaderProgramId` |

### installSmaaBlendPass

- **Kind**: `function`
- **Signature**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSmaaBlendOptions) => Result<void, KernelError>`
- **Summary**: Installs the standalone SMAA neighborhood blend pass from a precomputed weights texture.

### installSmaaPasses

- **Kind**: `function`
- **Signature**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSmaaPassesOptions) => Result<void, KernelError>`
- **Summary**: Installs the 3 SMAA 1x Medium passes (`edges` with stencil write -> `weights` with stencil test -> `blend`) into any `KernelRenderGraphBuilderLike`.

### InstallSmaaPassesOptions

- **Kind**: `interface`
- **Signature**: `interface InstallSmaaPassesOptions { prefix; source; edgeSource?; destination; resources; blendShaderOverride?; scale? }`

| Member | Required | Type |
|---|---|---|
| `prefix` | yes | `string` |
| `source` | yes | `KernelGraphTextureHandle` |
| `edgeSource` | no | `KernelGraphTextureHandle \| undefined` |
| `destination` | yes | `KernelGraphTextureHandle` |
| `resources` | yes | `SmaaGpuResources` |
| `blendShaderOverride` | no | `ShaderProgramId \| undefined` |
| `scale` | no | `number \| undefined` |

### InstallSmaaWeightsOptions

- **Kind**: `interface`
- **Signature**: `interface InstallSmaaWeightsOptions { prefix; edgeSource; resources; scale? }`

| Member | Required | Type |
|---|---|---|
| `prefix` | yes | `string` |
| `edgeSource` | yes | `KernelGraphTextureHandle` |
| `resources` | yes | `SmaaGpuResources` |
| `scale` | no | `number \| undefined` |

### installSmaaWeightsPasses

- **Kind**: `function`
- **Signature**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSmaaWeightsOptions) => Result<KernelGraphTextureHandle, KernelError>`
- **Summary**: Installs ONLY the SMAA edge-detection and blend-weight calculation passes (`smaa-edges` + `smaa-weights`) and returns the `rgba8unorm` weights texture handle for downstream consumers such as `standard

### installSsgiPasses

- **Kind**: `function`
- **Signature**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSsgiPassesOptions<TFrame>) => Result<void, KernelError>`
- **Summary**: Installs the single-authority SSILVB SSGI passes into any `KernelRenderGraphBuilderLike`, writing `@location(0)` AO into `destinationAo` and `@location(1)` 1-bounce GI into `destinationGi`.

### InstallSsgiPassesOptions

- **Kind**: `interface`
- **Signature**: `interface InstallSsgiPassesOptions { prefix; beauty; depthView; normalTexture?; hzbTexture?; velocityTexture?; fallbackTexture; destinationAo, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `prefix` | yes | `string` |
| `beauty` | yes | `KernelGraphTextureHandle` |
| `depthView` | yes | `KernelGraphTextureRef` |
| `normalTexture` | no | `KernelGraphTextureHandle \| undefined` |
| `hzbTexture` | no | `KernelGraphTextureHandle \| undefined` |
| `velocityTexture` | no | `KernelGraphTextureHandle \| undefined` |
| `fallbackTexture` | yes | `KernelGraphTextureHandle` |
| `destinationAo` | yes | `KernelGraphTextureHandle` |
| `destinationGi` | yes | `KernelGraphTextureHandle` |
| `resources` | yes | `SsgiGpuResources` |
| `config` | no | `SsgiPassConfig \| undefined` |
| `getConfig` | no | `((frame: TFrame) => SsgiPassConfig \| undefined) \| undefined` |
| `getProjection` | yes | `(frame: TFrame) => Float32Array \| undefined` |
| `getView` | yes | `(frame: TFrame) => Float32Array \| undefined` |
| `getViewProj` | no | `((frame: TFrame) => Float32Array \| undefined) \| undefined` |
| `getScreenSize` | yes | `(frame: TFrame) => readonly [number, number]` |
| `getNormalEncoding` | no | `((frame: TFrame) => GtaoNormalEncoding \| undefined) \| undefined` |
| `isMsaaDepth` | no | `((frame: TFrame) => boolean) \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `historyKey` | no | `string \| undefined` |

### INSTANCES_FLAG_HAS_COLORS

- **Kind**: `const`
- **Signature**: `number`

### INSTANCES_FLAG_MATRICES_ARE_WORLD_SPACE

- **Kind**: `const`
- **Signature**: `number`

### INSTANCES_FLAG_WRITE_INSTANCE_INDEX

- **Kind**: `const`
- **Signature**: `number`

### IntegerPsoTable

- **Kind**: `class`
- **Signature**: `class IntegerPsoTable { get(), getOrAdmit(), setStatus(), clear() }`
- **Summary**: Zero-string integer PSO lookup table matching Rust `PsoTable` slot assignment order.

### INVALID_HANDLE

- **Kind**: `const`
- **Signature**: `0`

### INVALID_SLAB_SLOT

- **Kind**: `const`
- **Signature**: `4294967295`

### invertKernelProjectionMat4

- **Kind**: `function`
- **Signature**: `(proj: Float32Array | undefined, out: Float32Array) => void`
- **Summary**: Computes the inverse of a column-major 4x4 projection matrix (finite/infinite Reverse-Z, Standard-Z, asymmetric/jittered perspective, or orthographic) into `out` (`DTL-P0-6`).

### invertProjectionMat4

- **Kind**: `function`
- **Signature**: `(proj: Float32Array | undefined, out: Float32Array) => void`
- **Summary**: Computes inverse of a column-major 4x4 projection matrix (finite/infinite Reverse-Z, jittered perspective, or ortho).

### isByteDynamicSource

- **Kind**: `function`
- **Signature**: `(source: DynamicTextureUploadSource) => source is Uint8Array`

### isCameraReflected

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput) => boolean`

### isCompressedTextureFormat

- **Kind**: `function`
- **Signature**: `(code: number) => boolean`

### isDepthTextureFormat

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => boolean`

### isForwardShadowColorEntry

- **Kind**: `function`
- **Signature**: `(entry: string | null | undefined) => boolean`

### isKernelJournal

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => boolean`
- **Summary**: Whether `bytes` is an encoded kernel journal rather than an RHI Debug tape.

### isOddMipScratchLevel

- **Kind**: `function`
- **Signature**: `(mipLevel: number) => boolean`
- **Summary**: True for odd mip levels that must render to a scratch texture on WebGL2 / non-compute raster paths.

### isOitEligibleMaterial

- **Kind**: `function`
- **Signature**: `(material: OitMaterialEligibilityInput) => boolean`
- **Summary**: Returns `true` when the material is eligible for `standard-oit-accumulate`.

### isReverseZProjection

- **Kind**: `function`
- **Signature**: `(proj: Float32Array | undefined) => boolean`
- **Summary**: Detects whether a column-major WebGPU [0, 1] projection matrix uses Reverse-Z (near=1, far=0).

### isTempTextureHandle

- **Kind**: `function`
- **Signature**: `(handle: number) => boolean`

### KERNEL_CLUSTER_FALLBACK_LIGHT_TEXELS

- **Kind**: `const`
- **Signature**: `5`
- **Summary**: Five rgba32uint texels (20 u32 words = 80 bytes) per light in the WebGL2 fallback texture.

### KERNEL_CLUSTER_FALLBACK_LIGHT_WORDS

- **Kind**: `const`
- **Signature**: `number`

### KERNEL_CLUSTER_GRID_STRIDE_U32

- **Kind**: `const`
- **Signature**: `2`

### KERNEL_CLUSTER_HEADER_WORDS

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: First 16 u32 words of `s_cluster_data` hold grid, depth, viewport, and section offsets.

### KERNEL_CLUSTER_LIGHT_INDEX_CAPACITY

- **Kind**: `const`
- **Signature**: `1048576`

### KERNEL_CLUSTER_MAX_LIGHTS

- **Kind**: `const`
- **Signature**: `1024`
- **Summary**: Maximum local lights admitted into the clustered lighting table.

### KERNEL_CLUSTER_TEXTURE_WIDTH

- **Kind**: `const`
- **Signature**: `1024`

### KERNEL_DEFAULT_CLUSTER_GRID

- **Kind**: `const`
- **Signature**: `KernelClusterGridSize`

### KERNEL_INFINITE_REVERSE_Z_FAR

- **Kind**: `const`
- **Signature**: `10000000000000000`
- **Summary**: Finite far-plane surrogate for infinite Reverse-Z perspective projections (`far = Infinity`).

### KERNEL_REVERSE_Z_LINEAR_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Infinite Reverse-Z safe depth linearizer (`DTL-P0-6`): `near / max(d + (1 - d) * (near / far), 1e-7)`.

### KERNEL_SHADING_MODELS

- **Kind**: `const`
- **Signature**: `readonly KernelShadingModel[]`

### KERNEL_TRANSFORM_SLAB_CHUNK_SLOTS

- **Kind**: `const`
- **Signature**: `2048`
- **Summary**: Fixed slot count per transform slab chunk (`2048 * 64 B = 128 KiB`, never relocated).

### KERNEL_VERTEX_LAYOUT_DEBUG_LINES

- **Kind**: `const`
- **Signature**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VERTEX_LAYOUT_SKINNED

- **Kind**: `const`
- **Signature**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VERTEX_LAYOUT_STANDARD

- **Kind**: `const`
- **Signature**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VIEW_FLAG_IS_ORTHO

- **Kind**: `const`
- **Signature**: `32768`

### Kernel4BglCustomShadowCasterOptions

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglCustomShadowCasterOptions { skinned; extraVec4Count; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl? }`

| Member | Required | Type |
|---|---|---|
| `skinned` | yes | `boolean` |
| `extraVec4Count` | yes | `number` |
| `extraGroup1BindingsWgsl` | no | `string` |
| `helperWgsl` | no | `string` |
| `vsDeformWgsl` | no | `string` |

### Kernel4BglCustomSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglCustomSurfaceOptions { skinned; extraVec4Count; customGroup1BindingsWgsl?; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl?; vsClipOverrideWgsl?; extraVaryings?, … (+24) }`

| Member | Required | Type |
|---|---|---|
| `skinned` | yes | `boolean` |
| `extraVec4Count` | yes | `number` |
| `customGroup1BindingsWgsl` | no | `string` |
| `extraGroup1BindingsWgsl` | no | `string` |
| `helperWgsl` | no | `string` |
| `vsDeformWgsl` | no | `string` |
| `vsClipOverrideWgsl` | no | `string` |
| `extraVaryings` | no | `readonly Kernel4BglCustomVarying[]` |
| `vsExtraVaryingsWgsl` | no | `string` |
| `fsSurfaceWgsl` | yes | `string` |
| `fsSpecularOverrideWgsl` | no | `string` |
| `fsDirectLightingPreLoopWgsl` | no | `string` |
| `fsDirectLightingDeltaWgsl` | no | `string` |
| `fsIndirectLightingWgsl` | no | `string` |
| `fsFinishLightingWgsl` | no | `string` |
| `unlit` | no | `boolean` |
| `passLocalPos` | no | `boolean` |
| `passVertexIndex` | no | `boolean` |
| `useMaterialEnvCube` | no | `boolean` |
| `customObjectParamsXY` | no | `boolean` |
| `lightsOverrideExtraSlot` | no | `number \| undefined` |
| `skipStdSamples` | no | `\| { readonly albedo?: boolean \| undefined; readonly normal?: boolean \| undefined; readonly mr?: boo…` |
| `fsWritesFragDepth` | no | `boolean \| undefined` |
| `vertexEntryPoint` | no | `string \| undefined` |
| `fragmentEntryPoint` | no | `string \| undefined` |
| `forwardExtras` | no | `boolean \| undefined` |
| `pointShadow` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `forwardScreenMode` | no | `KernelForwardScreenMode \| undefined` |
| `unfoggedOpaque` | no | `boolean \| undefined` |
| `opaqueNoDiscard` | no | `boolean \| undefined` |
| `noTransparentAerial` | no | `boolean \| undefined` |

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
- **Signature**: `interface KernelAssetApi { sceneLighting?; sceneCulling?; getShaderProgramCode?; setForwardScreenSkylight?; setForwardScreenSkySh?; setForwardScreenPrefilter?; setReflectionProbes?; setSceneShadowArrays?, … (+19) }`

| Member | Required | Type |
|---|---|---|
| `sceneLighting` | no | `KernelSceneLighting` |
| `sceneCulling` | no | `KernelSceneCulling` |
| `getShaderProgramCode` | no | `(id: ShaderProgramId) => string \| undefined` |
| `setForwardScreenSkylight` | no | `(bytes: Uint8Array) => void` |
| `setForwardScreenSkySh` | no | `(bytes: Uint8Array) => void` |
| `setForwardScreenPrefilter` | no | `(texId: TextureId \| undefined) => void` |
| `setReflectionProbes` | no | `(ids: { readonly pmremArray: TextureId; readonly table: BufferId } \| undefined) => void` |
| `setSceneShadowArrays` | no | `(csmTexId: TextureId \| 0, spotTexId: TextureId \| 0, pointTexId: TextureId \| 0) => void` |
| `setSceneShadowMap` | no | `(texId: TextureId \| 0) => void` |
| `setSceneLtcTextures` | no | `(lambertTexId: TextureId \| 0, ggxTexId: TextureId \| 0) => void` |
| `setScenePlanarReflection` | no | `(reflectionTexId: TextureId \| 0, uniformBufId: BufferId \| 0) => void` |
| `uploadVisibleSurfaceData` | no | `(visibleSurfaceRows: Uint32Array, prevObjectsBytes: Uint8Array, temporalViewByte…) => void` |
| `uploadOcclusionCullingData` | no | `(objectBoundsBytes: Uint8Array, byteLength: number, twoPhase?: { readonly width:…) => void` |
| `getSceneRowToObjectId` | no | `() => ArrayLike<number>` |
| `getHzbController` | no | `() => KernelHzbController \| undefined` |
| `resetVisibleSurfaceHzb` | no | `() => void` |
| `discardReadbackTicket` | no | `(ticketId: number) => void` |
| `updateMaterialParams` | no | `(id: MaterialId, paramBytes: Uint8Array) => Result<void, KernelError>` |
| `setSkinJoints` | no | `(slotOffset: number, jointMatrices: Float32Array) => Result<void, KernelError>` |
| `unregisterBorrowedTexture` | no | `(id: TextureId) => void` |
| `setMeshExternalVertexBuffer` | no | `(id: MeshId, bufferId: BufferId \| undefined) => Result<void, KernelError>` |
| `writeTextureRegion` | no | `(id: TextureId, data: ArrayBuffer \| ArrayBufferView, layout: { readonly offset?:…) => Result<void, KernelError>` |
| `readBuffer` | no | `(id: BufferId, size: number) => Promise<Uint8Array \| undefined>` |
| `nativeGpuDevice` | no | `() => GPUDevice \| undefined` |
| `importGpuTexture` | no | `(texture: GPUTexture) => Result<TextureId, KernelError>` |
| `setExternalTexture` | no | `(externalId: number, external: GPUExternalTexture \| undefined) => Result<void, KernelError>` |
| `copyExternalImageToTexture` | no | `(id: TextureId, source: KernelExternalImageSource, width: number, height: number…) => Result<void, KernelError>` |

### KernelBackendKind

- **Kind**: `type`
- **Signature**: `type KernelBackendKind = 'rust-wasm-rhi' | 'rust-wgpu-wasm' | 'rust-wgpu-native'`

### KernelBackendMode

- **Kind**: `type`
- **Signature**: `type KernelBackendMode = 'wasm'`

### KernelBindGroupLayoutEntry

- **Kind**: `interface`
- **Signature**: `interface KernelBindGroupLayoutEntry { binding; visibility?; buffer?; sampler?; texture?; storageTexture? }`
- **Summary**: One declared layout entry, in `GPUBindGroupLayoutEntry` shape.

| Member | Required | Type |
|---|---|---|
| `binding` | yes | `number` |
| `visibility` | no | `number` |
| `buffer` | no | `{ readonly type?: GPUBufferBindingType; readonly hasDynamicOffset?: boolean; readonly minBindingSiz…` |
| `sampler` | no | `{ readonly type?: GPUSamplerBindingType }` |
| `texture` | no | `{ readonly sampleType?: GPUTextureSampleType; readonly viewDimension?: GPUTextureViewDimension; rea…` |
| `storageTexture` | no | `{ readonly access?: GPUStorageTextureAccess; readonly format: GPUTextureFormat; readonly viewDimens…` |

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

### KernelClusterFallbackTextureMeta

- **Kind**: `interface`
- **Signature**: `interface KernelClusterFallbackTextureMeta { width; height; gridWordOffset; indexWordOffset; dirWordOffset; dirCount; near; far, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `gridWordOffset` | yes | `number` |
| `indexWordOffset` | yes | `number` |
| `dirWordOffset` | yes | `number` |
| `dirCount` | yes | `number` |
| `near` | yes | `number` |
| `far` | yes | `number` |
| `logFarOverNear` | yes | `number` |
| `viewportWidth` | yes | `number` |
| `viewportHeight` | yes | `number` |
| `gridX` | yes | `number` |
| `gridY` | yes | `number` |
| `gridZ` | yes | `number` |
| `active` | yes | `boolean` |

### KernelClusterGridSize

- **Kind**: `interface`
- **Signature**: `interface KernelClusterGridSize { x; y; z }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `z` | yes | `number` |

### KernelClusterLightingBuilder

- **Kind**: `class`
- **Signature**: `class KernelClusterLightingBuilder { getStats(), getStorageWords(), getFallbackTextureMeta(), getFallbackTextureBytes(), ensureScratch(), ensureIndexList(), ensureStorageWords(), ensureFallbackTexRows() }`
- **Summary**: Reusable zero-steady-state-allocation clustered lighting builder owned by `KernelStandardSceneRenderer`.

### KernelClusterLightingStats

- **Kind**: `interface`
- **Signature**: `interface KernelClusterLightingStats { active; grid; requestedLocalLights; admittedLocalLights; droppedLocalLights; directionalCount; occupied; indexCount, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `grid` | yes | `KernelClusterGridSize` |
| `requestedLocalLights` | yes | `number` |
| `admittedLocalLights` | yes | `number` |
| `droppedLocalLights` | yes | `number` |
| `directionalCount` | yes | `number` |
| `occupied` | yes | `number` |
| `indexCount` | yes | `number` |
| `clusterEntryCapK` | yes | `number \| null` |
| `droppedClusterEntries` | yes | `number` |
| `clusterGridBytes` | yes | `number` |
| `lightIndexListBytes` | yes | `number` |
| `lightDataBytes` | yes | `number` |
| `lightBoundsBytes` | yes | `number` |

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

### KernelCustomDeferredGbufferQueue

- **Kind**: `interface`
- **Signature**: `interface KernelCustomDeferredGbufferQueue { queue; temporal?; screenShadowShaderId?; skinned? }`

| Member | Required | Type |
|---|---|---|
| `queue` | yes | `number` |
| `temporal` | no | `KernelCustomDeferredGbufferShaders \| undefined` |
| `screenShadowShaderId` | no | `ShaderProgramId \| undefined` |
| `skinned` | no | `boolean \| undefined` |

### KernelCustomDeferredGbufferShaders

- **Kind**: `interface`
- **Signature**: `interface KernelCustomDeferredGbufferShaders { shaderId; fullSssShaderId?; compactShaderId? }`
- **Summary**: G-buffer shaders of one custom queue, one per layout of the pass.

| Member | Required | Type |
|---|---|---|
| `shaderId` | yes | `ShaderProgramId` |
| `fullSssShaderId` | no | `ShaderProgramId \| undefined` |
| `compactShaderId` | no | `ShaderProgramId \| undefined` |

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
| `kind` | yes | `\| 'uniform-buffer' \| 'read-only-storage-buffer' \| 'texture-2d' \| 'texture-3d' \| 'texture-cube' \| 't…` |

### KernelDeferredSsrGraphOutput

- **Kind**: `interface`
- **Signature**: `interface KernelDeferredSsrGraphOutput { secondaryReactivity; secondaryReactivitySurface; hitReactivity; resolved; sceneColorHistoryWrite; execution }`

| Member | Required | Type |
|---|---|---|
| `secondaryReactivity` | yes | `KernelGraphTextureHandle` |
| `secondaryReactivitySurface` | yes | `KernelDeferredSsrSecondaryReactivitySurface` |
| `hitReactivity` | yes | `KernelGraphTextureHandle` |
| `resolved` | yes | `KernelGraphTextureHandle` |
| `sceneColorHistoryWrite` | yes | `KernelGraphTextureHandle \| undefined` |
| `execution` | yes | `'compute' \| 'fragment'` |

### KernelDeferredSsrSecondaryReactivitySurface

- **Kind**: `interface`
- **Signature**: `interface KernelDeferredSsrSecondaryReactivitySurface { width; height; format }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `'rgba8unorm' \| 'r32float'` |

### KernelDeferredSsrShaders

- **Kind**: `interface`
- **Signature**: `interface KernelDeferredSsrShaders { hitColorDownsample; traceCompute; traceComputeCompact?; traceFragment?; traceFragmentCompact?; temporalCompute; temporalComputeCompact?; temporalFragment?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `hitColorDownsample` | yes | `ShaderProgramId` |
| `traceCompute` | yes | `ShaderProgramId` |
| `traceComputeCompact` | no | `ShaderProgramId \| undefined` |
| `traceFragment` | no | `ShaderProgramId \| undefined` |
| `traceFragmentCompact` | no | `ShaderProgramId \| undefined` |
| `temporalCompute` | yes | `ShaderProgramId` |
| `temporalComputeCompact` | no | `ShaderProgramId \| undefined` |
| `temporalFragment` | no | `ShaderProgramId \| undefined` |
| `temporalFragmentCompact` | no | `ShaderProgramId \| undefined` |
| `reflectionMipCompute` | yes | `ShaderProgramId` |
| `reflectionMipFragment` | no | `ShaderProgramId \| undefined` |
| `composeAdditive` | yes | `ShaderProgramId` |
| `composeAdditiveCompact` | no | `ShaderProgramId \| undefined` |
| `composeFragment` | no | `ShaderProgramId \| undefined` |
| `composeFragmentCompact` | no | `ShaderProgramId \| undefined` |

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

### KernelDepthPyramidExtent

- **Kind**: `interface`
- **Signature**: `interface KernelDepthPyramidExtent { width; height }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |

### KernelDepthPyramidGraphOutput

- **Kind**: `interface`
- **Signature**: `interface KernelDepthPyramidGraphOutput { texture; pyramidView; levelViews; plan; reduction?; execution? }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `KernelGraphTextureHandle` |
| `pyramidView` | yes | `KernelGraphTextureViewHandle` |
| `levelViews` | yes | `readonly KernelGraphTextureViewHandle[]` |
| `plan` | yes | `KernelDepthPyramidPlan` |
| `reduction` | no | `KernelDepthPyramidReduction \| undefined` |
| `execution` | no | `'compute' \| 'fragment' \| undefined` |

### KernelDepthPyramidLevelPlan

- **Kind**: `interface`
- **Signature**: `interface KernelDepthPyramidLevelPlan { level }`

| Member | Required | Type |
|---|---|---|
| `level` | yes | `number` |

### KernelDepthPyramidMsaaMode

- **Kind**: `type`
- **Signature**: `type KernelDepthPyramidMsaaMode = boolean | 'nearest' | 'all-samples'`

### KernelDepthPyramidPlan

- **Kind**: `interface`
- **Signature**: `interface KernelDepthPyramidPlan { extent; mipLevelCount; levels; paddedView }`

| Member | Required | Type |
|---|---|---|
| `extent` | yes | `KernelDepthPyramidExtent` |
| `mipLevelCount` | yes | `number` |
| `levels` | yes | `readonly KernelDepthPyramidLevelPlan[]` |
| `paddedView` | yes | `boolean` |

### KernelDepthPyramidReduction

- **Kind**: `type`
- **Signature**: `type KernelDepthPyramidReduction = 'furthest' | 'closest'`

### KernelDepthPyramidShaders

- **Kind**: `interface`
- **Signature**: `interface KernelDepthPyramidShaders { seedFurthestCompute; seedFurthestMsaaCompute; seedFurthestMsaaAllSamplesCompute?; seedClosestCompute?; reduceFurthestCompute; reduceClosestCompute?; reduceFurthestBatchCompute?; seedFurthestFragment, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `seedFurthestCompute` | yes | `ShaderProgramId` |
| `seedFurthestMsaaCompute` | yes | `ShaderProgramId` |
| `seedFurthestMsaaAllSamplesCompute` | no | `ShaderProgramId \| undefined` |
| `seedClosestCompute` | no | `ShaderProgramId \| undefined` |
| `reduceFurthestCompute` | yes | `ShaderProgramId` |
| `reduceClosestCompute` | no | `ShaderProgramId \| undefined` |
| `reduceFurthestBatchCompute` | no | `ShaderProgramId \| undefined` |
| `seedFurthestFragment` | yes | `ShaderProgramId` |
| `seedFurthestPaddedFragment` | yes | `ShaderProgramId` |
| `seedClosestFragment` | no | `ShaderProgramId \| undefined` |
| `seedClosestPaddedFragment` | no | `ShaderProgramId \| undefined` |
| `reduceFurthestFragment` | yes | `ShaderProgramId` |
| `reduceClosestFragment` | no | `ShaderProgramId \| undefined` |
| `dispose` | no | `() => void` |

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

### KernelExtendedTextureSlotInput

- **Kind**: `interface`
- **Signature**: `interface KernelExtendedTextureSlotInput { textureKey?; textureId?; samplerKey?; samplerId?; sampler?; uvChannel?; offset?; scale?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `textureKey` | no | `KernelResourceKey \| undefined` |
| `textureId` | no | `TextureId \| undefined` |
| `samplerKey` | no | `KernelResourceKey \| undefined` |
| `samplerId` | no | `SamplerId \| undefined` |
| `sampler` | no | `KernelSamplerDesc \| undefined` |
| `uvChannel` | no | `number \| undefined` |
| `offset` | no | `readonly [number, number] \| undefined` |
| `scale` | no | `readonly [number, number] \| undefined` |
| `uvScale` | no | `readonly [number, number] \| undefined` |
| `rotation` | no | `number \| undefined` |
| `scroll` | no | `readonly [number, number] \| undefined` |
| `flipY` | no | `boolean \| undefined` |
| `channel` | no | `number \| undefined` |

### KernelExternalImageSource

- **Kind**: `type`
- **Signature**: `type KernelExternalImageSource = | HTMLVideoElement | VideoFrame | HTMLCanvasElement | OffscreenCanvas | ImageBitmap | HTMLImageElement | ImageData`
- **Summary**: A browser object whose pixels a kernel that owns a browser device can copy into a texture.

### KernelForwardInlineSsrHistoryHandles

- **Kind**: `interface`
- **Signature**: `interface KernelForwardInlineSsrHistoryHandles { read; write; isHistoryValid }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `KernelGraphTextureHandle` |
| `write` | yes | `KernelGraphTextureHandle` |
| `isHistoryValid` | yes | `() => boolean` |

### KernelGpuDeviceObserver

- **Kind**: `interface`
- **Signature**: `interface KernelGpuDeviceObserver { deviceCreated; frameSubmitted?; deviceRetired?; journalBudgetBytes?; journalCreated? }`
- **Summary**: Observes the WebGPU device of a kernel that owns it; RHI Debug's recorder is one.

| Member | Required | Type |
|---|---|---|
| `deviceCreated` | yes | `(device: GPUDevice) => void \| Promise<void>` |
| `frameSubmitted` | no | `() => void` |
| `deviceRetired` | no | `(reason: string) => void` |
| `journalBudgetBytes` | no | `number \| undefined` |
| `journalCreated` | no | `(read: () => \| { readonly ok: true; readonly bytes: Uint8Array } \| { readonly ok…) => void` |

### KernelGraphAtmosphereBundle

- **Kind**: `interface`
- **Signature**: `interface KernelGraphAtmosphereBundle { supportsCompute; transmittance; multipleScattering; skyView; distantSkyLight; aerialPerspective?; aerialTransmittance?; aerialFast?, … (+8) }`
- **Summary**: Pre-opaque atmosphere LUT bundle published on `targets.extras['atmosphere']`.

| Member | Required | Type |
|---|---|---|
| `supportsCompute` | yes | `boolean` |
| `transmittance` | yes | `KernelGraphTextureHandle` |
| `multipleScattering` | yes | `KernelGraphTextureHandle` |
| `skyView` | yes | `KernelGraphTextureHandle` |
| `distantSkyLight` | yes | `KernelGraphTextureHandle` |
| `aerialPerspective` | no | `KernelGraphTextureHandle \| undefined` |
| `aerialTransmittance` | no | `KernelGraphTextureHandle \| undefined` |
| `aerialFast` | no | `KernelGraphTextureHandle \| undefined` |
| `packedMedium` | no | `KernelGraphTextureHandle \| undefined` |
| `packedAerial` | no | `KernelGraphTextureHandle \| undefined` |
| `packedAerialFast` | no | `KernelGraphTextureHandle \| undefined` |
| `cloudSources` | yes | `KernelGraphAtmosphereCloudSources` |
| `isBackgroundOnly` | yes | `() => boolean` |
| `isFastAerialPerspective` | yes | `() => boolean` |
| `hasAerialPerspective` | yes | `() => boolean` |
| `packViewUniform` | yes | `( out: Float32Array, frame: KernelStandardPipelineFrame, options?: { readonly ownsOpaqueFog?: boole…` |

### KernelGraphAtmosphereCloudSources

- **Kind**: `interface`
- **Signature**: `interface KernelGraphAtmosphereCloudSources { transmittance; multipleScattering?; distantSkyLight?; getAtmosphereGeometry? }`
- **Summary**: Atmosphere LUT handles consumed by volumetric clouds (`targets.extras['atmosphereCloudSources']`).

| Member | Required | Type |
|---|---|---|
| `transmittance` | yes | `KernelGraphTextureHandle` |
| `multipleScattering` | no | `KernelGraphTextureHandle \| undefined` |
| `distantSkyLight` | no | `KernelGraphTextureHandle \| undefined` |
| `getAtmosphereGeometry` | no | `\| (() => { readonly planetRadiusMeters: number; readonly atmosphereHeightMeters: number; }) \| undef…` |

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

### KernelGraphColorAttachmentInfo

- **Kind**: `interface`
- **Signature**: `interface KernelGraphColorAttachmentInfo { target; resolveTarget?; resolveOmitted; loadOp; storeOp; requestedStoreOp }`

| Member | Required | Type |
|---|---|---|
| `target` | yes | `string` |
| `resolveTarget` | no | `string \| undefined` |
| `resolveOmitted` | yes | `boolean` |
| `loadOp` | yes | `'clear' \| 'load' \| 'dynamic'` |
| `storeOp` | yes | `'store' \| 'discard'` |
| `requestedStoreOp` | yes | `KernelGraphColorStoreOp` |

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

### KernelGraphCopyTextureOrigin

- **Kind**: `interface`
- **Signature**: `interface KernelGraphCopyTextureOrigin { srcX; srcY; dstX?; dstY? }`

| Member | Required | Type |
|---|---|---|
| `srcX` | yes | `number` |
| `srcY` | yes | `number` |
| `dstX` | no | `number \| undefined` |
| `dstY` | no | `number \| undefined` |

### KernelGraphCopyTexturePassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphCopyTexturePassDesc { source; destination; width?; height?; depth?; origin?; when? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `KernelGraphTextureRef` |
| `destination` | yes | `KernelGraphTextureRef` |
| `width` | no | `number \| ((frame: Frame) => number)` |
| `height` | no | `number \| ((frame: Frame) => number)` |
| `depth` | no | `number \| ((frame: Frame) => number)` |
| `origin` | no | `(frame: Frame) => KernelGraphCopyTextureOrigin \| undefined` |
| `when` | no | `(frame: Frame) => boolean` |

### KernelGraphCopyTextureToBufferPassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphCopyTextureToBufferPassDesc { source; destination; width?; height?; bytesPerRow; when? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `KernelGraphTextureRef` |
| `destination` | yes | `KernelGraphBufferHandle` |
| `width` | no | `number \| ((frame: Frame) => number)` |
| `height` | no | `number \| ((frame: Frame) => number)` |
| `bytesPerRow` | yes | `number \| ((frame: Frame) => number)` |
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

### KernelGraphDepthAttachmentInfo

- **Kind**: `interface`
- **Signature**: `interface KernelGraphDepthAttachmentInfo { target; loadOp; storeOp; readOnly; stencilLoadOp?; stencilStoreOp?; stencilReadOnly }`

| Member | Required | Type |
|---|---|---|
| `target` | yes | `string` |
| `loadOp` | yes | `'clear' \| 'load' \| 'dynamic'` |
| `storeOp` | yes | `'store' \| 'discard'` |
| `readOnly` | yes | `boolean` |
| `stencilLoadOp` | no | `'clear' \| 'load' \| 'dynamic' \| undefined` |
| `stencilStoreOp` | no | `'store' \| 'discard' \| undefined` |
| `stencilReadOnly` | yes | `boolean` |

### KernelGraphExecuteOptions

- **Kind**: `interface`
- **Signature**: `interface KernelGraphExecuteOptions { frameId?; beforePasses? }`

| Member | Required | Type |
|---|---|---|
| `frameId` | no | `number` |
| `beforePasses` | no | `(frame: Frame, resources: KernelGraphFrameResources) => void` |

### KernelGraphFrameResources

- **Kind**: `interface`
- **Signature**: `interface KernelGraphFrameResources { texture; buffer; writeUniform; beginBindingSet; bindTexture; bindSceneTlas; bindSceneRtInstances; bindSceneRtTriangles, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `(ref: KernelGraphTextureRef) => TextureOrTempId` |
| `buffer` | yes | `(handle: KernelGraphBufferHandle) => BufferId` |
| `writeUniform` | yes | `(data: ArrayBufferView) => { readonly offset: number; readonly length: number }` |
| `beginBindingSet` | yes | `() => BindingSetBuilder` |
| `bindTexture` | yes | `(builder: BindingSetBuilder, slot: number, ref: KernelGraphTextureRef) => void` |
| `bindSceneTlas` | yes | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneRtInstances` | yes | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneRtTriangles` | yes | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneBounds` | yes | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneInstanceRows` | yes | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneOcclusionDraws` | yes | `(builder: BindingSetBuilder, argsSlot: number, slotDrawSlot: number, visibleRows…) => void` |
| `bindSceneOcclusionArguments` | yes | `(builder: BindingSetBuilder, firstSlot: number, retestSlot: number) => void` |
| `bindSceneOcclusionRetest` | yes | `(builder: BindingSetBuilder, argsSlot: number, slotDrawSlot: number, rowsSlot: n…) => void` |

### KernelGraphImportedTextureDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphImportedTextureDesc { format; width?; height?; depth?; dimension?; sampleCount?; arrayLayerCount?; mipLevelCount? }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `GPUTextureFormat` |
| `width` | no | `number \| undefined` |
| `height` | no | `number \| undefined` |
| `depth` | no | `number \| undefined` |
| `dimension` | no | `'2d' \| '3d' \| undefined` |
| `sampleCount` | no | `1 \| 4 \| undefined` |
| `arrayLayerCount` | no | `number \| undefined` |
| `mipLevelCount` | no | `number \| undefined` |

### KernelGraphLoadOp

- **Kind**: `type`
- **Signature**: `type KernelGraphLoadOp = 'clear' | 'load' | ((frame: Frame) => 'clear' | 'load')`

### KernelGraphNativeUiPassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphNativeUiPassDesc { backdrop; output; background?; when? }`
- **Summary**: Rasterizes native UI against the specified color before it is composited.

| Member | Required | Type |
|---|---|---|
| `backdrop` | yes | `KernelGraphTextureHandle` |
| `output` | yes | `KernelGraphTextureHandle` |
| `background` | no | `KernelGraphTextureHandle \| undefined` |
| `when` | no | `() => boolean` |

### KernelGraphPassInfo

- **Kind**: `interface`
- **Signature**: `interface KernelGraphPassInfo { name; kind; index; rasterBatch; rasterBatchNames?; autoDiscardedAttachments; colorAttachments?; depthAttachment? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `kind` | yes | `KernelGraphPassKind` |
| `index` | yes | `number` |
| `rasterBatch` | yes | `number` |
| `rasterBatchNames` | no | `readonly string[] \| undefined` |
| `autoDiscardedAttachments` | yes | `readonly string[]` |
| `colorAttachments` | no | `readonly KernelGraphColorAttachmentInfo[] \| undefined` |
| `depthAttachment` | no | `KernelGraphDepthAttachmentInfo \| undefined` |

### KernelGraphPassKind

- **Kind**: `type`
- **Signature**: `type KernelGraphPassKind = | 'raster' | 'compute' | 'copy-texture' | 'copy-texture-to-buffer' | 'native-ui' | 'copy-buffer' | 'mipgen' | 'readback'`

### KernelGraphRasterBatchInfo

- **Kind**: `interface`
- **Signature**: `interface KernelGraphRasterBatchInfo { batchId; first; last; name; names; colorAttachments; depthAttachment? }`

| Member | Required | Type |
|---|---|---|
| `batchId` | yes | `number` |
| `first` | yes | `number` |
| `last` | yes | `number` |
| `name` | yes | `string` |
| `names` | yes | `readonly string[]` |
| `colorAttachments` | yes | `readonly KernelGraphColorAttachmentInfo[]` |
| `depthAttachment` | no | `KernelGraphDepthAttachmentInfo \| undefined` |

### KernelGraphRasterEncoder

- **Kind**: `interface`
- **Signature**: `interface KernelGraphRasterEncoder { drawRenderers; drawFullscreen; drawMesh; setShaderPipeline; setPipeline; setBindGroup; setVertexBuffer; setIndexBuffer, … (+8) }`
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
| `setIndexBuffer` | yes | `(bufferOrMesh: BufferId \| MeshId, isUint32?: boolean, offsetBytes?: number, rawB…) => void` |
| `draw` | yes | `(vertexCount: number, instanceCount?: number, firstVertex?: number, firstInstanc…) => void` |
| `drawIndexed` | yes | `(indexCount: number, instanceCount?: number, firstIndex?: number, baseVertex?: n…) => void` |
| `drawIndirect` | yes | `(indirectBuffer: BufferId, offsetBytes?: number) => void` |
| `drawIndexedIndirect` | yes | `(indirectBuffer: BufferId, offsetBytes?: number) => void` |
| `setViewport` | yes | `(x: number, y: number, width: number, height: number, minDepth?: number, maxDept…) => void` |
| `setScissor` | yes | `(x: number, y: number, width: number, height: number) => void` |
| `setStencilReference` | yes | `(reference: number) => void` |
| `drawOcclusionRetest` | yes | `() => void` |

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
- **Signature**: `interface KernelGraphReadbackPassDesc { source; ticketId; mipLevel?; arrayLayer?; when? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `KernelGraphTextureRef` |
| `ticketId` | yes | `number \| ((frame: Frame) => number)` |
| `mipLevel` | no | `number \| ((frame: Frame) => number)` |
| `arrayLayer` | no | `number \| ((frame: Frame) => number)` |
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
- **Signature**: `interface KernelGraphTextureDesc { format; width?; height?; scale?; sampleCount?; mipLevelCount?; fullMipChain?; arrayLayerCount?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `GPUTextureFormat` |
| `width` | no | `number` |
| `height` | no | `number` |
| `scale` | no | `number` |
| `sampleCount` | no | `1 \| 4` |
| `mipLevelCount` | no | `number` |
| `fullMipChain` | no | `boolean \| undefined` |
| `arrayLayerCount` | no | `number` |
| `dimension` | no | `'2d' \| '3d'` |
| `depth` | no | `number` |
| `colorDomain` | no | `number` |
| `usage` | no | `number` |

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

### KernelHdrpAoShaders

- **Kind**: `interface`
- **Signature**: `interface KernelHdrpAoShaders { screenSsaoFullNormal; screenSsaoFullNormalCompact?; screenSsaoFullDepth?; screenSsaoSetup; screenSsaoSetupCompact?; screenSsaoSetupCoarse; screenSsaoCoarse; screenSsaoCoarseUpsample, … (+22) }`

| Member | Required | Type |
|---|---|---|
| `screenSsaoFullNormal` | yes | `ShaderProgramId` |
| `screenSsaoFullNormalCompact` | no | `ShaderProgramId \| undefined` |
| `screenSsaoFullDepth` | no | `ShaderProgramId \| undefined` |
| `screenSsaoSetup` | yes | `ShaderProgramId` |
| `screenSsaoSetupCompact` | no | `ShaderProgramId \| undefined` |
| `screenSsaoSetupCoarse` | yes | `ShaderProgramId` |
| `screenSsaoCoarse` | yes | `ShaderProgramId` |
| `screenSsaoCoarseUpsample` | yes | `ShaderProgramId` |
| `screenSsaoFullNormalUpsample` | yes | `ShaderProgramId` |
| `screenSsaoFullNormalUpsampleCompact` | no | `ShaderProgramId \| undefined` |
| `screenGtaoDepthRaster` | yes | `ShaderProgramId` |
| `screenGtaoDepthCompute` | yes | `ShaderProgramId` |
| `screenGtaoNormalRaster` | yes | `ShaderProgramId` |
| `screenGtaoNormalRasterCompact` | no | `ShaderProgramId \| undefined` |
| `screenGtaoNormalCompute` | yes | `ShaderProgramId` |
| `screenGtaoNormalComputeCompact` | no | `ShaderProgramId \| undefined` |
| `screenGtaoSpatial` | yes | `ShaderProgramId` |
| `screenGtaoTemporal` | yes | `ShaderProgramId` |
| `screenGtaoTemporalSceneData` | yes | `ShaderProgramId` |
| `screenGtaoTemporalVelocity` | no | `ShaderProgramId \| undefined` |
| `screenGtaoResolve` | yes | `ShaderProgramId` |
| `forwardDepthCalc` | yes | `ShaderProgramId` |
| `forwardDepthCalcMsaa` | yes | `ShaderProgramId` |
| `forwardDepthBlur` | yes | `ShaderProgramId` |
| `forwardDepthBlurMsaa` | yes | `ShaderProgramId` |
| `forwardModulate` | yes | `ShaderProgramId` |
| `kernelBytes` | yes | `Uint8Array` |
| `noiseTexture` | yes | `TextureId` |
| `noiseSampler` | yes | `SamplerId` |
| `dispose` | yes | `() => void` |

### KernelHzbController

- **Kind**: `interface`
- **Signature**: `interface KernelHzbController { getPrevHzbInfo; readPrevHzbMip; readCullCounters; getPyramidMemoryBytes; isHistoryValid }`

| Member | Required | Type |
|---|---|---|
| `getPrevHzbInfo` | yes | `() => KernelHzbInfo \| undefined` |
| `readPrevHzbMip` | yes | `(mipLevel: number) => Promise<HzbMipReadback \| undefined>` |
| `readCullCounters` | yes | `() => Promise<HzbCullCounters \| undefined>` |
| `getPyramidMemoryBytes` | yes | `() => number` |
| `isHistoryValid` | yes | `() => boolean` |

### KernelHzbInfo

- **Kind**: `interface`
- **Signature**: `interface KernelHzbInfo { width; height; mipCount }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `mipCount` | yes | `number` |

### KernelHzbMipBudgetInput

- **Kind**: `interface`
- **Signature**: `interface KernelHzbMipBudgetInput { renderPath?; ambientOcclusion?; aoMethod?; aoQualityPermutation?; inlineSsr?; deferredSsr?; occlusionCulling?; volumetricFog? }`

| Member | Required | Type |
|---|---|---|
| `renderPath` | no | `'forward' \| 'deferred' \| undefined` |
| `ambientOcclusion` | no | `boolean \| undefined` |
| `aoMethod` | no | `'ssao' \| 'gtao' \| undefined` |
| `aoQualityPermutation` | no | `number \| undefined` |
| `inlineSsr` | no | `boolean \| undefined` |
| `deferredSsr` | no | `boolean \| undefined` |
| `occlusionCulling` | no | `boolean \| undefined` |
| `volumetricFog` | no | `boolean \| undefined` |

### KernelJournal

- **Kind**: `interface`
- **Signature**: `interface KernelJournal { surface; calls }`

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `{ readonly width: number; readonly height: number; readonly format: string }` |
| `calls` | yes | `readonly KernelJournalCall[]` |

### kernelLightWalkOpen

- **Kind**: `function`
- **Signature**: `(index: string, light: string, position: string) => string`
- **Summary**: Opens the loop over the lights that can reach `position`, declaring `index` and `light`.

### kernelMat4Invert

- **Kind**: `function`
- **Signature**: `(m: ArrayLike<number>, out: Float32Array) => Float32Array`
- **Summary**: Column-major 4x4 matrix inversion; a singular input writes identity to the first 16 elements.

### kernelMat4LookAt

- **Kind**: `function`
- **Signature**: `{ (eye: readonly [number, number, number], target: readonly [number, number, number], up: readonly [number, number, number], out: Float32Array): Float32Array; (out: Float32Array, eye: readonly [numbe…`
- **Summary**: Column-major right-handed look-at view matrix.

### kernelMat4Multiply

- **Kind**: `function`
- **Signature**: `{ (a: ArrayLike<number>, b: ArrayLike<number>, out: Float32Array): Float32Array; (out: Float32Array, a: ArrayLike<number>, b: ArrayLike<number>): Float32Array; }`

### kernelMat4Ortho

- **Kind**: `function`
- **Signature**: `(left: number, right: number, bottom: number, top: number, near: number, far: number, out: Float32Array) => Float32Array`
- **Summary**: Column-major WebGPU Standard-Z [0, 1] NDC orthographic projection matrix (for shadow maps).

### kernelMat4OrthoReverseZ

- **Kind**: `function`
- **Signature**: `(left: number, right: number, bottom: number, top: number, near: number, far: number, out: Float32Array) => Float32Array`
- **Summary**: Column-major WebGPU Reverse-Z [1, 0] NDC orthographic projection matrix (near -> 1, far -> 0).

### kernelMat4Perspective

- **Kind**: `function`
- **Signature**: `{ (fovYRad: number, aspect: number, near: number, far: number, out: Float32Array): Float32Array; (out: Float32Array, fovYRad: number, aspect: number, near: number, far: number): Float32Array; }`
- **Summary**: Column-major WebGPU Reverse-Z [1, 0] NDC perspective projection matrix (near -> 1, far -> 0).

### kernelMat4PerspectiveStandard

- **Kind**: `function`
- **Signature**: `(fovYRad: number, aspect: number, near: number, far: number, out: Float32Array) => Float32Array`
- **Summary**: Column-major WebGPU Standard-Z [0, 1] NDC perspective projection matrix (for shadow maps).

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
- **Signature**: `interface KernelMeshDesc { vertexLayoutId; vertexCount; indexCount; isUint32Index?; topology?; submeshes?; vertexStreams?; label? }`

| Member | Required | Type |
|---|---|---|
| `vertexLayoutId` | yes | `number` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `isUint32Index` | no | `boolean` |
| `topology` | no | `number` |
| `submeshes` | no | `readonly KernelSubmeshDesc[]` |
| `vertexStreams` | no | `readonly KernelMeshVertexStreamDesc[]` |
| `label` | no | `string` |

### KernelMeshVertexStreamDesc

- **Kind**: `interface`
- **Signature**: `interface KernelMeshVertexStreamDesc { offset; size; arrayStride; attributes }`

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `size` | yes | `number` |
| `arrayStride` | yes | `number` |
| `attributes` | yes | `readonly GPUVertexAttribute[]` |

### KernelOwnedAssetApi

- **Kind**: `interface`
- **Signature**: `interface KernelOwnedAssetApi { supportsSplitVertexStreams?; createMesh; updateMeshVertices?; updateMeshIndices?; updateMeshSubmeshes?; destroyMesh; nativeEnvPrefilter?; createTexture, … (+14) }`
- **Summary**: Resources created and owned by the kernel, including native desktop devices.

| Member | Required | Type |
|---|---|---|
| `supportsSplitVertexStreams` | no | `boolean` |
| `createMesh` | yes | `(desc: KernelMeshDesc, vertexBytes: Uint8Array, indexBytes?: Uint8Array) => Result<MeshId, KernelError>` |
| `updateMeshVertices` | no | `(id: MeshId, vertexBytes: Uint8Array) => Result<void, KernelError>` |
| `updateMeshIndices` | no | `(id: MeshId, indexBytes: Uint8Array, byteOffset?: number) => Result<void, KernelError>` |
| `updateMeshSubmeshes` | no | `(id: MeshId, submeshes: readonly KernelSubmeshDesc[]) => Result<void, KernelError>` |
| `destroyMesh` | yes | `(id: MeshId) => Result<void, KernelError>` |
| `nativeEnvPrefilter` | no | `boolean` |
| `createTexture` | yes | `(desc: KernelTextureDesc, initialBytes?: Uint8Array) => Result<TextureId, KernelError>` |
| `uploadTextureExternalImage` | no | `(id: TextureId, source: unknown, options: { readonly width: number; readonly hei…) => Result<void, KernelError>` |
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
- **Signature**: `interface KernelPipelineTargets { sceneColor; sceneDepth?; resolvedDepth?; shadowMap?; shadowMapArrayLayers?; ldrColor?; currentColor?; outputTarget, … (+10) }`
- **Summary**: Named logical pipeline targets exposed to `KernelRenderFeature` authors.

| Member | Required | Type |
|---|---|---|
| `sceneColor` | yes | `KernelGraphTextureHandle` |
| `sceneDepth` | no | `KernelGraphTextureHandle` |
| `resolvedDepth` | no | `KernelGraphTextureHandle` |
| `shadowMap` | no | `KernelGraphTextureHandle` |
| `shadowMapArrayLayers` | no | `number \| undefined` |
| `ldrColor` | no | `KernelGraphTextureHandle` |
| `currentColor` | no | `KernelGraphTextureHandle` |
| `outputTarget` | yes | `KernelGraphTextureHandle` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `sceneScale` | no | `number` |
| `sceneExtent` | no | `{ readonly width: number; readonly height: number }` |
| `hasTransparent` | no | `boolean \| undefined` |
| `extras` | no | `Readonly<Record<string, KernelGraphTextureHandle>>` |
| `extraBuffers` | no | `Readonly<Record<string, KernelGraphBufferHandle>>` |
| `extraBufferResolvers` | no | `Readonly<Record<string, () => BufferId>>` |
| `setCurrentColor` | no | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | no | `(name: string, handle: KernelGraphTextureHandle) => void` |
| `setExtraBuffer` | no | `(name: string, handle: KernelGraphBufferHandle, resolveId?: () => BufferId) => void` |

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
- **Signature**: `interface KernelRenderFeature { name; stage; dependencies?; before?; after?; enabled?; consumesUnblittedSceneColor?; needsOutputDepth?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `stage` | yes | `KernelRenderFeatureStage` |
| `dependencies` | no | `readonly string[]` |
| `before` | no | `readonly string[]` |
| `after` | no | `readonly string[]` |
| `enabled` | no | `boolean` |
| `consumesUnblittedSceneColor` | no | `boolean \| undefined` |
| `needsOutputDepth` | no | `boolean \| undefined` |
| `samplesSceneColorOnly` | no | `boolean \| undefined` |
| `replacesTonemap` | no | `boolean` |
| `install` | yes | `(builder: KernelRenderGraphBuilderLike<Frame>, targets: KernelPipelineTargets) => Result<void, KernelError>` |

### KernelRenderFeatureStage

- **Kind**: `type`
- **Signature**: `type KernelRenderFeatureStage = | 'before-shadow' | 'after-shadow' | 'environment' | 'before-scene' | 'before-opaque' | 'after-depth' | 'after-opaque-visible' | 'after-opaque' | 'before-medium' | 'be…`

### KernelRenderGraphBuilder

- **Kind**: `class`
- **Signature**: `class KernelRenderGraphBuilder { createTexture(), importTexture(), importSurface(), importBuffer(), view(), registerPassName(), addRasterPass(), addComputePass() }`

### KernelRenderGraphBuilderLike

- **Kind**: `interface`
- **Signature**: `interface KernelRenderGraphBuilderLike { createTexture; importTexture; importSurface; importBuffer; view; addRasterPass; addComputePass; addCopyTexturePass, … (+6) }`
- **Summary**: Structural interface implemented by `KernelRenderGraphBuilder<Frame>`.

| Member | Required | Type |
|---|---|---|
| `createTexture` | yes | `(name: string, desc: KernelGraphTextureDesc) => Result<KernelGraphTextureHandle, KernelError>` |
| `importTexture` | yes | `(name: string, desc: KernelGraphImportedTextureDesc, resolve: (frame: Frame) => …) => Result<KernelGraphTextureHandle, KernelError>` |
| `importSurface` | yes | `(name: string, desc: { readonly format: GPUTextureFormat }, resolve?: (frame: Fr…) => Result<KernelGraphTextureHandle, KernelError>` |
| `importBuffer` | yes | `(name: string, resolve: (frame: Frame) => BufferId) => Result<KernelGraphBufferHandle, KernelError>` |
| `view` | yes | `(texture: KernelGraphTextureHandle, desc: KernelGraphTextureViewDesc) => KernelGraphTextureViewHandle` |
| `addRasterPass` | yes | `(name: string, desc: KernelGraphRasterPassDesc<Frame>) => Result<void, KernelError>` |
| `addComputePass` | yes | `(name: string, desc: KernelGraphComputePassDesc<Frame>) => Result<void, KernelError>` |
| `addCopyTexturePass` | yes | `(name: string, desc: KernelGraphCopyTexturePassDesc<Frame>) => Result<void, KernelError>` |
| `addNativeUiPass` | yes | `(name: string, desc: KernelGraphNativeUiPassDesc) => Result<void, KernelError>` |
| `addCopyBufferPass` | yes | `(name: string, desc: KernelGraphCopyBufferPassDesc<Frame>) => Result<void, KernelError>` |
| `addCopyTextureToBufferPass` | no | `(name: string, desc: KernelGraphCopyTextureToBufferPassDesc<Frame>) => Result<void, KernelError>` |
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
- **Signature**: `interface KernelSamplerDesc { magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; compare?; maxAnisotropy?, … (+3) }`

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
| `lodMinClamp` | no | `number` |
| `lodMaxClamp` | no | `number` |
| `label` | no | `string` |

### KernelSceneCulling

- **Kind**: `interface`
- **Signature**: `interface KernelSceneCulling { setBoundsEnabled; boundsBytes; supportsIndirectDraws; setIndirectDrawsEnabled; indirectDrawsBytes }`
- **Summary**: Scene data the executor keeps on the device only while a culling consumer asks for it.

| Member | Required | Type |
|---|---|---|
| `setBoundsEnabled` | yes | `(enabled: boolean) => void` |
| `boundsBytes` | yes | `() => number` |
| `supportsIndirectDraws` | yes | `() => boolean` |
| `setIndirectDrawsEnabled` | yes | `(enabled: boolean) => void` |
| `indirectDrawsBytes` | yes | `() => number` |

### KernelSceneLighting

- **Kind**: `interface`
- **Signature**: `interface KernelSceneLighting { setProjectionSource; setLightModifiers; setLightFunctionAtlas; setCloudShadowMap; setReflectionProbes?; writeTextureLayer }`

| Member | Required | Type |
|---|---|---|
| `setProjectionSource` | yes | `(wgsl: string) => void` |
| `setLightModifiers` | yes | `(ids: KernelSceneLightModifierIds \| undefined) => void` |
| `setLightFunctionAtlas` | yes | `(ids: { readonly atlas: TextureId; readonly info: BufferId } \| undefined) => void` |
| `setCloudShadowMap` | yes | `(id: TextureId \| undefined) => void` |
| `setReflectionProbes` | no | `(ids: { readonly pmremArray: TextureId; readonly table: BufferId } \| undefined) => void` |
| `writeTextureLayer` | yes | `(id: TextureId, mipLevel: number, layer: number, bytes: Uint8Array) => Result<void, KernelError>` |

### KernelSceneLightModifierIds

- **Kind**: `interface`
- **Signature**: `interface KernelSceneLightModifierIds { ies; cookie; sampler; info }`
- **Summary**: Kernel resources bound as the scene's IES and cookie arrays and per-light modifier rows.

| Member | Required | Type |
|---|---|---|
| `ies` | yes | `TextureId \| undefined` |
| `cookie` | yes | `TextureId \| undefined` |
| `sampler` | yes | `SamplerId` |
| `info` | yes | `BufferId` |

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
- **Signature**: `class KernelScenePublication { hasSortConfigChange(), begin(), lights(), reject(), retry(), accept(), clear() }`
- **Summary**: A receiver's last accepted FXK1 revision, quantized light table, and sticky transparent sort config.

### KernelSceneSource

- **Kind**: `class`
- **Signature**: `class KernelSceneSource { getObjectId(), getEntityIdForObjectId(), rebindMaterials(), scopeKey(), getObjectByObjectId(), allocateObjectId(), releaseObjectId(), allocateSkinRange() }`
- **Summary**: Isolated scene partition bound to a shared `KernelStandardSceneRenderer`.

### KernelSceneSourceCommitOptions

- **Kind**: `interface`
- **Signature**: `interface KernelSceneSourceCommitOptions { elapsedSeconds?; deltaSeconds?; sortConfigBits?; lights?; meta?; deferCommit? }`

| Member | Required | Type |
|---|---|---|
| `elapsedSeconds` | no | `number \| undefined` |
| `deltaSeconds` | no | `number \| undefined` |
| `sortConfigBits` | no | `number \| undefined` |
| `lights` | no | `readonly KernelStandardLightInput[] \| undefined` |
| `meta` | no | `KernelSceneSourceSyncMeta \| undefined` |
| `deferCommit` | no | `boolean \| undefined` |

### KernelSceneSourceIncrementalInput

- **Kind**: `interface`
- **Signature**: `interface KernelSceneSourceIncrementalInput { upserts?; removedEntityIds?; dirtyTransformEntityIds?; dirtyTransformMatrices?; dirtyTransformCount?; lights?; elapsedSeconds?; deltaSeconds?, … (+1) }`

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
| `sortConfigBits` | no | `number \| undefined` |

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
- **Signature**: `interface KernelShaderProgramDesc { code; vertexEntryPoint?; fragmentEntryPoint?; computeEntryPoint?; layoutFamilyId; customMaterialLayout?; bindGroupLayouts?; vertexBufferLayouts?, … (+15) }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `vertexEntryPoint` | no | `string` |
| `fragmentEntryPoint` | no | `string` |
| `computeEntryPoint` | no | `string` |
| `layoutFamilyId` | yes | `number` |
| `customMaterialLayout` | no | `readonly KernelCustomMaterialLayoutEntry[]` |
| `bindGroupLayouts` | no | `readonly (readonly KernelBindGroupLayoutEntry[])[]` |
| `vertexBufferLayouts` | no | `readonly GPUVertexBufferLayout[]` |
| `maxVertexStreamCount` | no | `number` |
| `vertexStreamMask` | no | `number` |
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
| `prewarmDepthOnly` | no | `boolean` |
| `label` | no | `string` |

### KernelShadingModel

- **Kind**: `type`
- **Signature**: `type KernelShadingModel = | 'default-lit' | 'clear-coat' | 'unlit' | 'lambert' | 'phong' | 'toon' | 'matcap' | 'standard' | 'physical' | 'thin-translucent' | 'subsurface' | 'preintegrated-skin' | 'su…`

### KernelShadowCacheController

- **Kind**: `class`
- **Signature**: `class KernelShadowCacheController { invalidate(), reset(), masksCover(), recordSlotDecision(), evaluate(), inspect() }`
- **Summary**: Per-slot CSM cadence + static/dynamic shadow cache + changed-bounds controller.

### KernelStandardAoInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardAoInput { enabled; radius?; thickness?; intensity?; samples? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `radius` | no | `number \| undefined` |
| `thickness` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `samples` | no | `number \| undefined` |

### KernelStandardAtmosphereAerialInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardAtmosphereAerialInput { sunDirection; sunColor; sunIntensity; mieAnisotropy; planetRadius; atmosphereHeight; rayleighScattering; rayleighScaleHeight, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `sunDirection` | yes | `readonly [number, number, number]` |
| `sunColor` | yes | `readonly [number, number, number]` |
| `sunIntensity` | yes | `number` |
| `mieAnisotropy` | yes | `number` |
| `planetRadius` | yes | `number` |
| `atmosphereHeight` | yes | `number` |
| `rayleighScattering` | yes | `readonly [number, number, number]` |
| `rayleighScaleHeight` | yes | `number` |
| `mieScattering` | yes | `number` |
| `mieAbsorption` | yes | `number` |
| `mieScaleHeight` | yes | `number` |
| `absorption` | yes | `readonly [number, number, number]` |
| `absorptionPeakHeight` | yes | `number` |
| `absorptionHalfWidth` | yes | `number` |
| `multipleScattering` | yes | `number` |
| `exposureScale` | yes | `number` |
| `aerialPerspectiveDistanceScale` | yes | `number` |
| `fastMode` | no | `boolean \| undefined` |

### KernelStandardAutoExposureInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardAutoExposureInput { mode; fallback?; compensationEv?; rangeEv?; rates? }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `KernelStandardAutoExposureMode` |
| `fallback` | no | `number \| undefined` |
| `compensationEv` | no | `number \| undefined` |
| `rangeEv` | no | `readonly [number, number] \| undefined` |
| `rates` | no | `readonly [number, number] \| undefined` |

### KernelStandardAutoExposureMode

- **Kind**: `type`
- **Signature**: `type KernelStandardAutoExposureMode = 'manual' | 'auto' | 'ue-eye-adaptation'`

### KernelStandardBloomInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardBloomInput { enabled; threshold?; intensity?; radius?; quality?; smoothWidth? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `threshold` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `radius` | no | `number \| undefined` |
| `quality` | no | `3 \| 4 \| 5 \| undefined` |
| `smoothWidth` | no | `number \| undefined` |

### KernelStandardCameraInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardCameraInput { viewProj; view?; proj?; position; unjitteredViewProj?; jitterNdc?; near?; far?, … (+57) }`

### KernelStandardCloudShadow

- **Kind**: `interface`
- **Signature**: `interface KernelStandardCloudShadow { texture; origin; right; up; directionToLight; extentMeters; depthMeters; strength }`
- **Summary**: The cloud layer's Beer shadow map as surfaces read it: an orthographic projection from a plane above the layer, looking along the light.

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `TextureId` |
| `origin` | yes | `readonly [number, number, number]` |
| `right` | yes | `readonly [number, number, number]` |
| `up` | yes | `readonly [number, number, number]` |
| `directionToLight` | yes | `readonly [number, number, number]` |
| `extentMeters` | yes | `number` |
| `depthMeters` | yes | `number` |
| `strength` | yes | `number` |

### KernelStandardCloudShadowSource

- **Kind**: `type`
- **Signature**: `type KernelStandardCloudShadowSource = ( cameraPosition: readonly [number, number, number], ) => KernelStandardCloudShadow | undefined`
- **Summary**: Gives the cloud shadow a view reads, for that view's camera position; undefined for none.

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
- **Signature**: `interface KernelStandardCustomShaderOptions { vertexEntryPoint?; fragmentEntryPoint?; skinned?; sampleCount?; blendMode?; blendState?; alphaToCoverage?; cullMode?, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `vertexEntryPoint` | no | `string \| undefined` |
| `fragmentEntryPoint` | no | `string \| undefined` |
| `skinned` | no | `boolean \| undefined` |
| `sampleCount` | no | `1 \| 4 \| undefined` |
| `blendMode` | no | `\| 'alpha' \| 'premultiplied' \| 'additive' \| 'multiply' \| 'subtractive' \| undefined` |
| `blendState` | no | `GPUBlendState \| undefined` |
| `alphaToCoverage` | no | `boolean \| undefined` |
| `cullMode` | no | `'back' \| 'front' \| 'none' \| undefined` |
| `colorFormats` | no | `readonly GPUTextureFormat[] \| undefined` |
| `colorWrite` | no | `boolean \| undefined` |
| `depthStencil` | no | `KernelDepthStencilDesc \| undefined` |
| `primitiveTopology` | no | `KernelPrimitiveTopology \| undefined` |
| `layoutFamilyId` | no | `number \| undefined` |
| `vertexBufferLayouts` | no | `readonly GPUVertexBufferLayout[] \| undefined` |
| `prewarmDepthOnly` | no | `boolean \| undefined` |
| `lazy` | no | `boolean \| undefined` |
| `temporalVariant` | no | `\| { readonly key: KernelResourceKey; readonly build: () => { readonly code: string; readonly option…` |
| `customMaterialLayout` | no | `readonly KernelCustomMaterialLayoutEntry[] \| undefined` |
| `uniformFallbackSurface` | no | `KernelUniformFallbackSurfaceSpec \| undefined` |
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

### KernelStandardDepthOfFieldInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardDepthOfFieldInput { blurSide; quality; focusDistance; fStop; sensorHeight; focalLength; maxRadiusPixels; near, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `blurSide` | yes | `'both' \| 'near' \| 'far'` |
| `quality` | yes | `'low' \| 'medium' \| 'high'` |
| `focusDistance` | yes | `number` |
| `fStop` | yes | `number` |
| `sensorHeight` | yes | `number` |
| `focalLength` | yes | `number` |
| `maxRadiusPixels` | yes | `number` |
| `near` | yes | `number` |
| `far` | yes | `number` |
| `uboBytes` | yes | `Uint8Array` |

### KernelStandardExternalSceneFrameInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardExternalSceneFrameInput { hasTransparent; skinnedObjectCount?; fallbackDraws? }`
- **Summary**: Frame input for callers that already authored & committed `FXK1 SceneDelta` directly into the `RenderKernel` (e.g., `ThreeDirectSceneSink`), eliminating redundant object diffing.

| Member | Required | Type |
|---|---|---|
| `hasTransparent` | yes | `boolean` |
| `skinnedObjectCount` | no | `number \| undefined` |
| `fallbackDraws` | no | `readonly KernelUniformFallbackDraw[] \| undefined` |

### KernelStandardExtraReadback

- **Kind**: `interface`
- **Signature**: `interface KernelStandardExtraReadback { textureId; ticketId; format; mipLevel?; arrayLayer? }`

| Member | Required | Type |
|---|---|---|
| `textureId` | yes | `TextureId` |
| `ticketId` | yes | `number` |
| `format` | yes | `GPUTextureFormat` |
| `mipLevel` | no | `number \| undefined` |
| `arrayLayer` | no | `number \| undefined` |

### KernelStandardFogInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardFogInput { mode; color; density?; heightFalloff?; near?; far?; maxOpacity?; skyOpacity? }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `'none' \| 'exp' \| 'exp2' \| 'linear'` |
| `color` | yes | `readonly [number, number, number]` |
| `density` | no | `number \| undefined` |
| `heightFalloff` | no | `number \| undefined` |
| `near` | no | `number \| undefined` |
| `far` | no | `number \| undefined` |
| `maxOpacity` | no | `number \| undefined` |
| `skyOpacity` | no | `number \| undefined` |

### KernelStandardFrameInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardFrameInput { width; height; camera; elapsedSeconds?; deltaSeconds?; ambientColor?; skylight?; fog?, … (+78) }`

### KernelStandardGraphTopology

- **Kind**: `interface`
- **Signature**: `interface KernelStandardGraphTopology { hdrFormat; outputFormat; headless; compositeOnly?; supportsCompute?; forwardPrepass?; prepassMode?; msaaTemporal?, … (+99) }`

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

### KernelStandardLensEffectsInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardLensEffectsInput { chromaticAberration?; chromaticAberrationStartOffset?; vignetteIntensity?; vignetteRadius?; vignetteSoftness?; vignetteColor?; grainIntensity?; grainSize?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `chromaticAberration` | no | `number \| undefined` |
| `chromaticAberrationStartOffset` | no | `number \| undefined` |
| `vignetteIntensity` | no | `number \| undefined` |
| `vignetteRadius` | no | `number \| undefined` |
| `vignetteSoftness` | no | `number \| undefined` |
| `vignetteColor` | no | `readonly [number, number, number] \| undefined` |
| `grainIntensity` | no | `number \| undefined` |
| `grainSize` | no | `number \| undefined` |
| `frameIndex` | no | `number \| undefined` |

### KernelStandardLensFlareInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardLensFlareInput { intensity; threshold; bokehSize; tint; ghostTints; ghostScales; portable? }`

| Member | Required | Type |
|---|---|---|
| `intensity` | yes | `number` |
| `threshold` | yes | `number` |
| `bokehSize` | yes | `number` |
| `tint` | yes | `readonly [number, number, number]` |
| `ghostTints` | yes | `readonly number[]` |
| `ghostScales` | yes | `readonly number[]` |
| `portable` | no | `boolean \| undefined` |

### KernelStandardLightInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardLightInput { id; kind; position?; direction?; rectHalfHeight?; color; intensity; range?, … (+30) }`

### KernelStandardLightProbeInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardLightProbeInput { position; radius; irradiance }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `readonly [number, number, number]` |
| `radius` | yes | `number` |
| `irradiance` | yes | `Float32Array \| readonly number[]` |

### KernelStandardMaterialCustomBinding

- **Kind**: `type`
- **Signature**: `type KernelStandardMaterialCustomBinding = | { readonly binding: number; readonly kind: 'texture'; readonly textureKey?: KernelResourceKey | undefined; readonly textureId?: TextureId | undefined; rea…`

### KernelStandardMaterialInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardMaterialInput { preserveFragmentDiscard?; additive?; blendMode?; unlit?; fog?; toneMapped?; vertexColors?; interleavedVertexColors?, … (+33) }`

### KernelStandardMeshInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardMeshInput { key; vertices; skinned?; vertexStrideFloats?; splitVertexData?; vertexStreams?; indices?; topology?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `KernelResourceKey` |
| `vertices` | yes | `Float32Array` |
| `skinned` | no | `boolean \| undefined` |
| `vertexStrideFloats` | no | `number \| undefined` |
| `splitVertexData` | no | `Float32Array \| undefined` |
| `vertexStreams` | no | `readonly KernelMeshVertexStreamDesc[] \| undefined` |
| `indices` | no | `Uint16Array \| Uint32Array \| undefined` |
| `topology` | no | `KernelPrimitiveTopology \| undefined` |
| `submeshes` | no | `readonly KernelStandardSubmeshInput[] \| undefined` |
| `boundsMin` | no | `readonly [number, number, number] \| undefined` |
| `boundsMax` | no | `readonly [number, number, number] \| undefined` |
| `label` | no | `string \| undefined` |

### KernelStandardMotionBlurInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardMotionBlurInput { shutterAngle; maxRadiusPixels; sampleCount; targetFps; deltaSeconds; prevViewProj?; movingObjects? }`

| Member | Required | Type |
|---|---|---|
| `shutterAngle` | yes | `number` |
| `maxRadiusPixels` | yes | `number` |
| `sampleCount` | yes | `number` |
| `targetFps` | yes | `number` |
| `deltaSeconds` | yes | `number` |
| `prevViewProj` | no | `Float32Array \| undefined` |
| `movingObjects` | no | `readonly KernelStandardMotionBlurObjectVelocity[] \| undefined` |

### KernelStandardMotionBlurObjectVelocity

- **Kind**: `interface`
- **Signature**: `interface KernelStandardMotionBlurObjectVelocity { boundsUv; velUv; depthRange }`

| Member | Required | Type |
|---|---|---|
| `boundsUv` | yes | `readonly [number, number, number, number]` |
| `velUv` | yes | `readonly [number, number]` |
| `depthRange` | yes | `readonly [number, number]` |

### KernelStandardOutputEffectsInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardOutputEffectsInput { temperature?; tint?; shadowTint?; saturation?; contrast?; vignetteIntensity?; vignetteRadius?; vignetteSoftness?, … (+9) }`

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
| `barrelDistortion` | no | `\| { readonly strength: number; readonly centerX: number; readonly centerY: number; readonly aspect:…` |
| `colorLutStrength` | no | `number \| undefined` |
| `colorLutSize` | no | `number \| undefined` |
| `straightAlphaOutput` | no | `boolean \| undefined` |
| `propagateAlpha` | no | `boolean \| undefined` |

### KernelStandardPipelineFrame

- **Kind**: `interface`
- **Signature**: `interface KernelStandardPipelineFrame { width; height; camera; skybox; fog?; clearColor; viewUniformOffset; viewUniformLength, … (+194) }`
- **Summary**: Per-frame context passed to every built-in pass and installed `KernelRenderFeature`.

### KernelStandardPipelineRuntimeDeps

- **Kind**: `interface`
- **Signature**: `interface KernelStandardPipelineRuntimeDeps { historyPool?; depthPyramidShaders?; deferredSsrShaders?; hdrpAoShaders?; onGtaoHistoryAdvance? }`

| Member | Required | Type |
|---|---|---|
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `depthPyramidShaders` | no | `KernelDepthPyramidShaders \| undefined` |
| `deferredSsrShaders` | no | `KernelDeferredSsrShaders \| undefined` |
| `hdrpAoShaders` | no | `KernelHdrpAoShaders \| undefined` |
| `onGtaoHistoryAdvance` | no | `((frames: number) => void) \| undefined` |

### KernelStandardPlanarCaptureInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardPlanarCaptureInput { width; height; outputTextureId; outputFormat; camera; clearColor?; clearColorOp?; clearDepthOp?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `outputTextureId` | yes | `TextureId` |
| `outputFormat` | yes | `GPUTextureFormat` |
| `camera` | yes | `KernelStandardCameraInput` |
| `clearColor` | no | `readonly [number, number, number, number] \| undefined` |
| `clearColorOp` | no | `'clear' \| 'load' \| undefined` |
| `clearDepthOp` | no | `'clear' \| 'load' \| undefined` |
| `generateMipmaps` | no | `boolean \| undefined` |
| `hasTransparent` | no | `boolean \| undefined` |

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

### KernelStandardPrepassMode

- **Kind**: `type`
- **Signature**: `type KernelStandardPrepassMode = | 'none' | 'single-sample' | 'msaa-native' | 'msaa-center-only'`

### KernelStandardRendererOptions

- **Kind**: `interface`
- **Signature**: `interface KernelStandardRendererOptions { shadowMapSize?; outputFormat?; hdrFormat?; headless?; defaultClearColor?; defaultAmbientColor?; uiOverlayAlphaMode?; retainForRecovery?, … (+4) }`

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
| `specularAaWgsl` | no | `string \| undefined` |
| `environmentMultiScatteringWgsl` | no | `string \| undefined` |
| `forwardPositionOnlyDepth` | no | `boolean \| undefined` |
| `staticShadowBudgetBytes` | no | `number \| undefined` |

### KernelStandardRenderObjectInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardRenderObjectInput { worldMatrix; tint?; skinSlot?; skinKey?; skinInLocalSpace?; skinAffinePoint?; queue?; drawParams?, … (+2) }`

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
| `lightingChannels` | no | `number \| undefined` |
| `lodFade` | no | `number \| undefined` |

### KernelStandardSceneRenderer

- **Kind**: `class`
- **Signature**: `class KernelStandardSceneRenderer { create(), setPlanarReflectionBinding(), allocateRenderObjectId(), flushStagedSceneDelta(), createSceneSource(), getSceneSource(), listSceneSources(), allocateSkinRange() }`

### KernelStandardSceneStats

- **Kind**: `interface`
- **Signature**: `interface KernelStandardSceneStats { supportsScene4Bgl; graphCompilations; graphCacheHits; installedFeatureCount; objectCount; meshCount; materialCount; textureCount, … (+12) }`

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
| `customShaderCount` | no | `number` |
| `framesSubmitted` | yes | `number` |
| `sceneRevision` | yes | `number` |
| `shadowCacheHits` | yes | `number` |
| `shadowCacheMisses` | yes | `number` |
| `shadowStaticLayerHits` | no | `number` |
| `shadowStaticLayerRebuilds` | no | `number` |
| `shadowSkippedSlots` | no | `number` |
| `lastDirtyTransformCount` | yes | `number` |
| `lastUpsertCount` | yes | `number` |
| `lastRemoveCount` | yes | `number` |

### KernelStandardShadowAtlasState

- **Kind**: `interface`
- **Signature**: `interface KernelStandardShadowAtlasState { textureId; cascadeCount; atlasDim; atlasWidth; atlasHeight; atlasCols; atlasRows; vps, … (+11) }`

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
| `spotShadows` | no | `readonly KernelStandardSpotShadowState[] \| undefined` |
| `pointShadow` | no | `KernelStandardPointShadowState \| undefined` |
| `pointShadows` | no | `readonly KernelStandardPointShadowState[] \| undefined` |
| `csmTextureId` | no | `TextureId \| undefined` |
| `spotTextureId` | no | `TextureId \| undefined` |
| `pointTextureId` | no | `TextureId \| undefined` |
| `csmArrayLayers` | no | `number \| undefined` |
| `spotArrayLayers` | no | `number \| undefined` |
| `pointCubeArrayLayers` | no | `number \| undefined` |
| `spotVps` | no | `readonly Float32Array[] \| undefined` |
| `pointVps` | no | `readonly Float32Array[] \| undefined` |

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
- **Signature**: `interface KernelStandardSkylightInput { skyColor; groundColor?; intensity?; direction?; irradianceOnly? }`

| Member | Required | Type |
|---|---|---|
| `skyColor` | yes | `readonly [number, number, number]` |
| `groundColor` | no | `readonly [number, number, number] \| undefined` |
| `intensity` | no | `number \| undefined` |
| `direction` | no | `readonly [number, number, number] \| undefined` |
| `irradianceOnly` | no | `boolean \| undefined` |

### KernelStandardSnapshotCopy

- **Kind**: `interface`
- **Signature**: `interface KernelStandardSnapshotCopy { dstTextureId; srcX; srcY; dstX?; dstY?; width; height }`

| Member | Required | Type |
|---|---|---|
| `dstTextureId` | yes | `TextureId` |
| `srcX` | yes | `number` |
| `srcY` | yes | `number` |
| `dstX` | no | `number \| undefined` |
| `dstY` | no | `number \| undefined` |
| `width` | yes | `number` |
| `height` | yes | `number` |

### KernelStandardSpotShadowState

- **Kind**: `interface`
- **Signature**: `interface KernelStandardSpotShadowState { lightIndex; localSlot; atlasSlot }`

| Member | Required | Type |
|---|---|---|
| `lightIndex` | yes | `number` |
| `localSlot` | yes | `number` |
| `atlasSlot` | yes | `number` |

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
- **Signature**: `interface KernelStandardTextureInput { key; width; height; rgbaBytes?; data?; format?; srgb?; mipLevelCount?, … (+7) }`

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
| `dimension` | no | `'2d' \| '3d' \| undefined` |
| `textureBindingViewDimension` | no | `'cube' \| undefined` |
| `generateMips` | no | `boolean \| undefined` |
| `prefilterEnvCubemap` | no | `boolean \| undefined` |
| `prefilterBlurSigma` | no | `number \| undefined` |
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

### KernelSubmitFault

- **Kind**: `interface`
- **Signature**: `interface KernelSubmitFault { code?; hint? }`
- **Summary**: Why an injected fault rejects a frame submit; see `RendererOptions.deviceFaults`.

| Member | Required | Type |
|---|---|---|
| `code` | no | `string \| undefined` |
| `hint` | no | `string \| undefined` |

### KernelSurfaceMaterialInput

- **Kind**: `interface`
- **Signature**: `interface KernelSurfaceMaterialInput { shadingModel?; clearcoatEnabled?; clearcoatNormalScale?; iridescence?; iridescenceIor?; iridescenceThicknessMin?; iridescenceThicknessMax?; anisotropyStrength?, … (+119) }`

### KernelTextureDesc

- **Kind**: `interface`
- **Signature**: `interface KernelTextureDesc { width; height; format; usage?; mipLevelCount?; arrayLayerCount?; sampleCount?; dimension?, … (+5) }`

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
| `textureBindingViewDimension` | no | `'cube'` |
| `updateTextureId` | no | `TextureId` |
| `prefilterEnvCubemap` | no | `boolean` |
| `prefilterBlurSigma` | no | `number` |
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
| `dimension` | no | `'2d' \| '2d-array' \| 'cube' \| 'cube-array'` |

### KernelTonemapMode

- **Kind**: `type`
- **Signature**: `type KernelTonemapMode = | 'aces' | 'agx' | 'reinhard' | 'reinhard-extended' | 'neutral' | 'none' | 'linear' | 'cineon' | 'ue-filmic'`
- **Summary**: Closed output-transform tone curve vocabulary aligned with `@forgeax/engine-render`.

### KernelTransformSlab

- **Kind**: `class`
- **Signature**: `class KernelTransformSlab { allocate(), rebindObjectId(), free(), writeToDelta(), clear() }`
- **Summary**: Chunked, non-relocating contiguous `Float32Array` transform slab (`128 KiB` per chunk).

### KernelTransformSlabSlot

- **Kind**: `interface`
- **Signature**: `interface KernelTransformSlabSlot { chunkIndex; slotIndex; view; objectId; freed }`

| Member | Required | Type |
|---|---|---|
| `chunkIndex` | yes | `number` |
| `slotIndex` | yes | `number` |
| `view` | yes | `Float32Array` |
| `objectId` | yes | `number` |
| `freed` | yes | `boolean` |

### KernelTypedShadowArrayCache

- **Kind**: `class`
- **Signature**: `class KernelTypedShadowArrayCache { invalidateAll(), markPointCubeArrayAllocated() }`
- **Summary**: Combined per-layer cache state for CSM `2d-array`, Spot `2d-array`, and lazy Point `cube-array`.

### KernelUniformFallbackDraw

- **Kind**: `interface`
- **Signature**: `interface KernelUniformFallbackDraw { layerMask?; lightingChannels?; entityOrder?; meshId; indexCount; vertexCount; isUint32Index; firstIndex, … (+80) }`
- **Summary**: Resolved draw item used on the WebGL2 / GLES uniform-buffer fallback path (when `supportsScene4Bgl == false`).

### KernelUniformFallbackSurfaceSpec

- **Kind**: `interface`
- **Signature**: `interface KernelUniformFallbackSurfaceSpec { key; extraVec4Count; helperWgsl; fsSurfaceWgsl; vsDeformWgsl?; vsExtraVaryingsWgsl?; extraVaryings?; fsFinishLightingWgsl?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `extraVec4Count` | yes | `number` |
| `helperWgsl` | yes | `string` |
| `fsSurfaceWgsl` | yes | `string` |
| `vsDeformWgsl` | no | `string \| undefined` |
| `vsExtraVaryingsWgsl` | no | `string \| undefined` |
| `extraVaryings` | no | `readonly { readonly name: string; readonly type: string }[] \| undefined` |
| `fsFinishLightingWgsl` | no | `string \| undefined` |
| `unlit` | no | `boolean \| undefined` |
| `customTextures` | no | `readonly KernelUniformFallbackSurfaceTexture[] \| undefined` |

### KernelUniformFallbackSurfaceTexture

- **Kind**: `interface`
- **Signature**: `interface KernelUniformFallbackSurfaceTexture { name; wgslType?; sampleType?; cubeView? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `wgslType` | no | `string \| undefined` |
| `sampleType` | no | `'float' \| 'unfilterable-float' \| undefined` |
| `cubeView` | no | `boolean \| undefined` |

### KernelVertexBufferLayoutDesc

- **Kind**: `type`
- **Signature**: `type KernelVertexBufferLayoutDesc = GPUVertexBufferLayout`

### KernelViewHzbRegistry

- **Kind**: `interface`
- **Signature**: `interface KernelViewHzbRegistry { furthest; closest; has }`

| Member | Required | Type |
|---|---|---|
| `furthest` | yes | `(depth: KernelGraphTextureHandle, overrides?: Partial< Pick< AddKernelDepthPyram…) => Result<KernelDepthPyramidGraphOutput, KernelError>` |
| `closest` | yes | `(depth: KernelGraphTextureHandle, overrides?: Partial< Pick<AddKernelDepthPyrami…) => Result<KernelDepthPyramidGraphOutput, KernelError>` |
| `has` | yes | `(depth: KernelGraphTextureHandle, reduction?: KernelDepthPyramidReduction) => boolean` |

### KernelViewHzbRegistryBaseOptions

- **Kind**: `interface`
- **Signature**: `interface KernelViewHzbRegistryBaseOptions { width?; height?; paddedView?; mipLevelLimit?; supportsCompute; supportsStorageTexture?; shaders; targets? }`

| Member | Required | Type |
|---|---|---|
| `width` | no | `number \| undefined` |
| `height` | no | `number \| undefined` |
| `paddedView` | no | `boolean \| undefined` |
| `mipLevelLimit` | no | `number \| undefined` |
| `supportsCompute` | yes | `boolean` |
| `supportsStorageTexture` | no | `boolean \| undefined` |
| `shaders` | yes | `KernelDepthPyramidShaders` |
| `targets` | no | `MutableKernelPipelineTargets \| undefined` |

### KernelViewUniform

- **Kind**: `class`
- **Signature**: `class KernelViewUniform { begin(), cascade(), cascadeSplits(), atlas(), atlasGrid(), skylight(), lights(), fog() }`
- **Summary**: CPU writer for the shared prefix of both ViewUniform shader layouts.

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

### KernelVisibleSurfaceData

- **Kind**: `interface`
- **Signature**: `interface KernelVisibleSurfaceData { visibleSurfaceRows; prevObjectsBytes; temporalViewBytes; candidateByObjectId; resetHzb? }`

| Member | Required | Type |
|---|---|---|
| `visibleSurfaceRows` | yes | `Uint32Array` |
| `prevObjectsBytes` | yes | `Uint8Array` |
| `temporalViewBytes` | yes | `Uint8Array` |
| `candidateByObjectId` | yes | `ReadonlyMap<number, number>` |
| `resetHzb` | no | `boolean \| undefined` |

### LAYOUT_FAMILY_DEFERRED_LIGHTING

- **Kind**: `const`
- **Signature**: `3`
- **Summary**: Explicit 4-BGL deferred lighting layout family (`[view, deferred-gbuffer, scene-objects+lights, instance-rows]`).

### LAYOUT_FAMILY_DEFERRED_VISIBLE_SURFACE

- **Kind**: `const`
- **Signature**: `13`
- **Summary**: Explicit 4-BGL deferred visible-surface layout (`[view, material, scene, instances+prevObjects+temporalView+visibleSurfaceRows]`).

### LAYOUT_FAMILY_DEPTH_POSITION_ONLY

- **Kind**: `const`
- **Signature**: `11`
- **Summary**: Explicit 4-BGL position-only depth prepass layout (`[view, material-ubo, objects-only, instances]` — zero texture views).

### LAYOUT_FAMILY_FORWARD_SCREEN_SHADOW

- **Kind**: `const`
- **Signature**: `10`
- **Summary**: Explicit 4-BGL forward screen-shadow receiver layout (`[view+screenShadow+skylight+cookie, material, scene+prefilter, instances]`).

### LAYOUT_FAMILY_FORWARD_SHADOW_PROJECT

- **Kind**: `const`
- **Signature**: `12`
- **Summary**: Explicit 2-BGL forward shadow projection layout (`[view+lights+shadowAtlas+projUniform, sceneDepth]`).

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
- **Signature**: `24`

### LIGHT_SHAFTS_BLUR_PASS

- **Kind**: `const`
- **Signature**: `"standard-light-shafts-blur"`

### LIGHT_SHAFTS_COMPOSITE_PASS

- **Kind**: `const`
- **Signature**: `"standard-light-shafts"`

### LIGHT_SHAFTS_FINE_PASS

- **Kind**: `const`
- **Signature**: `"standard-light-shafts-fine"`

### LIGHT_SHAFTS_MASK_PASS

- **Kind**: `const`
- **Signature**: `"standard-light-shafts-mask"`

### LIGHT_SHAFTS_PARAMS_BYTES

- **Kind**: `const`
- **Signature**: `64`

### LIGHT_SHAFTS_PASS_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["standard-light-shafts-mask", "standard-light-shafts-fine", "standard-light-shafts-blur", "standard-light-shafts"]`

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

### LightShaftsFrameInput

- **Kind**: `interface`
- **Signature**: `interface LightShaftsFrameInput { viewProjection; cameraWorld; lightDirection; lightIntensity; near; far; width; height, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `viewProjection` | yes | `ArrayLike<number>` |
| `cameraWorld` | yes | `ArrayLike<number>` |
| `lightDirection` | yes | `ArrayLike<number>` |
| `lightIntensity` | yes | `number` |
| `near` | yes | `number` |
| `far` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `temporalFrameIndex` | yes | `number` |

### LightShaftsKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface LightShaftsKernelFeatureHandle { feature; featureName; setParams; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `setParams` | yes | `(params: LightShaftsRuntimeParams) => void` |
| `dispose` | yes | `() => void` |

### LightShaftsKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface LightShaftsKernelFeatureOptions { name?; stage?; hdrFormat?; supportsMsaaDepth?; internalWidth?; internalHeight?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `supportsMsaaDepth` | no | `boolean \| undefined` |
| `internalWidth` | no | `number \| undefined` |
| `internalHeight` | no | `number \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### lightShaftsMaskSize

- **Kind**: `function`
- **Signature**: `(internal: { readonly width: number; readonly height: number; }) => { readonly width: number; readonly height: number; }`
- **Summary**: Mask and both radial passes run at ceil-half of the internal render extent.

### LightShaftsParamsSnapshot

- **Kind**: `interface`
- **Signature**: `interface LightShaftsParamsSnapshot { intensity; threshold; maxBrightness; falloffRadius; occlusionDepthRange; samples; tint }`

| Member | Required | Type |
|---|---|---|
| `intensity` | yes | `number` |
| `threshold` | yes | `number` |
| `maxBrightness` | yes | `number` |
| `falloffRadius` | yes | `number` |
| `occlusionDepthRange` | yes | `number` |
| `samples` | yes | `number` |
| `tint` | yes | `readonly [number, number, number]` |

### LightShaftsRuntimeParams

- **Kind**: `interface`
- **Signature**: `interface LightShaftsRuntimeParams { active; towardSun?; lightIntensity?; intensity?; threshold?; maxBrightness?; falloffRadius?; occlusionDepthRange?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `towardSun` | no | `readonly [number, number, number] \| undefined` |
| `lightIntensity` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `threshold` | no | `number \| undefined` |
| `maxBrightness` | no | `number \| undefined` |
| `falloffRadius` | no | `number \| undefined` |
| `occlusionDepthRange` | no | `number \| undefined` |
| `samples` | no | `number \| undefined` |
| `tint` | no | `readonly [number, number, number] \| undefined` |
| `near` | no | `number \| undefined` |
| `far` | no | `number \| undefined` |
| `temporalFrameIndex` | no | `number \| undefined` |

### LimitExceededDetail

- **Kind**: `value`
- **Signature**: `any`

### linearizeReverseZDepth

- **Kind**: `function`
- **Signature**: `(depth: number, near: number, far: number, isOrtho?: number) => number`
- **Summary**: Infinite-Reverse-Z-safe linear view-depth conversion matching `depth-pyramid-sample.wgsl:linearizeViewDepth`.

### linearizeVfxReverseZDepth

- **Kind**: `function`
- **Signature**: `(rawDepth: number, near: number, far?: number) => number`
- **Summary**: Infinite-Reverse-Z-safe linear depth helper for soft-particle evaluation.

### LOAD_OP_CLEAR

- **Kind**: `const`
- **Signature**: `0`

### LOAD_OP_LOAD

- **Kind**: `const`
- **Signature**: `1`

### LOCAL_TRS_FLOATS

- **Kind**: `const`
- **Signature**: `12`
- **Summary**: 48 B local TRS row = 12 f32/u32 lanes: [px,py,pz,pad, rx,ry,rz,rw, sx,sy,sz,flags].

### LumenHwrtGiMode

- **Kind**: `type`
- **Signature**: `type LumenHwrtGiMode = 'off' | 'irradiance-field' | 'screen-probe'`

### LumenHwrtKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface LumenHwrtKernelFeatureHandle { feature; setParams; resetHistory; getRcStatsBufferId; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setParams` | yes | `(params: LumenHwrtRuntimeParams) => void` |
| `resetHistory` | yes | `() => void` |
| `getRcStatsBufferId` | yes | `() => BufferId` |
| `dispose` | yes | `() => void` |

### LumenHwrtKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface LumenHwrtKernelFeatureOptions { name?; stage?; hdrFormat?; historyPool }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `historyPool` | yes | `TemporalHistoryPool` |

### LumenHwrtRuntimeParams

- **Kind**: `interface`
- **Signature**: `interface LumenHwrtRuntimeParams { giEnabled?; mode?; hardwareRayQuery?; reflectionsEnabled?; giIntensity?; reflectionsIntensity?; raysPerProbe?; maxDistance?, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `giEnabled` | no | `boolean \| undefined` |
| `mode` | no | `LumenHwrtGiMode \| undefined` |
| `hardwareRayQuery` | no | `boolean \| undefined` |
| `reflectionsEnabled` | no | `boolean \| undefined` |
| `giIntensity` | no | `number \| undefined` |
| `reflectionsIntensity` | no | `number \| undefined` |
| `raysPerProbe` | no | `1 \| 2 \| 3 \| 4 \| undefined` |
| `maxDistance` | no | `number \| undefined` |
| `maxReflectionRoughness` | no | `number \| undefined` |
| `temporalAlpha` | no | `number \| undefined` |
| `bounceFill` | no | `number \| undefined` |
| `aoRadius` | no | `number \| undefined` |
| `aoIntensity` | no | `number \| undefined` |
| `skyColor` | no | `readonly [number, number, number] \| undefined` |
| `skyIntensity` | no | `number \| undefined` |
| `rcMaxProbes` | no | `number \| undefined` |
| `rcTraceBudget` | no | `number \| undefined` |

### makeTempTextureHandle

- **Kind**: `function`
- **Signature**: `(localId: number) => TempTextureId`

### mapClipToShadowUv

- **Kind**: `function`
- **Signature**: `(matrix: Float32Array, offset?: number) => void`
- **Summary**: Transforms column-major clip-space rows x,y into shadow UV space `[0, 1]` (Y-down).

### MAT4_FLOATS

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: 64 B column-major mat4x4<f32> = 16 f32 lanes.

### MaterialEarlyPassPrepassVariant

- **Kind**: `type`
- **Signature**: `type MaterialEarlyPassPrepassVariant = | 'none' | 'position-only-12b' | 'masked-20b' | 'masked-alpha-hash'`

### MaterialEarlyPassRoutingInput

- **Kind**: `interface`
- **Signature**: `interface MaterialEarlyPassRoutingInput { alphaMode?; transparent?; alphaHash?; hasLocalClippingPlanes?; hasLodTransition? }`

| Member | Required | Type |
|---|---|---|
| `alphaMode` | no | `'opaque' \| 'mask' \| 'blend' \| undefined` |
| `transparent` | no | `boolean \| undefined` |
| `alphaHash` | no | `boolean \| undefined` |
| `hasLocalClippingPlanes` | no | `boolean \| undefined` |
| `hasLodTransition` | no | `boolean \| undefined` |

### MaterialEarlyPassRoutingResult

- **Kind**: `interface`
- **Signature**: `interface MaterialEarlyPassRoutingResult { prepassVariant; shadowVariant; ezpmmEligible }`

| Member | Required | Type |
|---|---|---|
| `prepassVariant` | yes | `MaterialEarlyPassPrepassVariant` |
| `shadowVariant` | yes | `MaterialEarlyPassPrepassVariant` |
| `ezpmmEligible` | yes | `boolean` |

### MaterialId

- **Kind**: `type`
- **Signature**: `type MaterialId = number & { readonly __kernelBrand: 'MaterialId' }`

### MaterialResourceBudgetError

- **Kind**: `class`
- **Signature**: `class MaterialResourceBudgetError`

### MaterialSlotSamplerEntry

- **Kind**: `interface`
- **Signature**: `interface MaterialSlotSamplerEntry { slot; sampler }`

| Member | Required | Type |
|---|---|---|
| `slot` | yes | `string` |
| `sampler` | yes | `KernelSamplerDesc` |

### MAX_CSM_ARRAY_LAYERS

- **Kind**: `const`
- **Signature**: `4`

### MAX_FROXEL_VOLUMETRIC_OWNERS

- **Kind**: `const`
- **Signature**: `11`
- **Summary**: Matches `MAX_VOLUMETRIC_FOG_OWNERS` (`16 - 5 = 11` sampled texture slots).

### MAX_GBUFFER_OCCLUSION_DRAWS

- **Kind**: `const`
- **Signature**: `4096`
- **Summary**: Maximum indirect draws handled by two-phase G-buffer HZB occlusion culling.

### MAX_POINT_SHADOW_CUBES

- **Kind**: `const`
- **Signature**: `4`

### MAX_POINT_SHADOW_FACES

- **Kind**: `const`
- **Signature**: `number`

### MAX_SCENE_REFLECTION_PROBES

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: Maximum simultaneous reflection probes packed into the scene probe table uniform buffer.

### MAX_SPOT_SHADOW_LAYERS_4BGL

- **Kind**: `const`
- **Signature**: `8`

### MAX_SPOT_SHADOW_LAYERS_COMPAT

- **Kind**: `const`
- **Signature**: `4`

### MAX_WATER_ADVANCED_BODIES

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Bodies one frame can resolve; further bodies are reported by the owner that publishes them.

### MAX_WATER_ADVANCED_WAVES

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Waves of a body the pass evaluates: the largest of those its surface is drawn with.

### MeshId

- **Kind**: `type`
- **Signature**: `type MeshId = number & { readonly __kernelBrand: 'MeshId' }`

### MIN_SHADOW_ARRAY_LAYERS

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Minimum array layer count so wgpu GLES never downgrades `2d-array` views to `2d`.

### Mobile1PassForwardOptions

- **Kind**: `interface`
- **Signature**: `interface Mobile1PassForwardOptions { hasDynamicShadows?; fusedNativeUiBg?; features? }`

| Member | Required | Type |
|---|---|---|
| `hasDynamicShadows` | no | `(ctx: Readonly<SrpFrameContext<TGraph>>) => boolean` |
| `fusedNativeUiBg` | no | `boolean` |
| `features` | no | `readonly SrpRenderFeature<TGraph>[]` |

### MORPH_CHANNEL_NORMAL

- **Kind**: `const`
- **Signature**: `2`

### MORPH_CHANNEL_POSITION

- **Kind**: `const`
- **Signature**: `1`

### MORPH_CHANNEL_TANGENT

- **Kind**: `const`
- **Signature**: `4`

### MorphGeometryChannel

- **Kind**: `interface`
- **Signature**: `interface MorphGeometryChannel { key; bit; offset; components }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `'position' \| 'normal' \| 'tangent'` |
| `bit` | yes | `number` |
| `offset` | yes | `number` |
| `components` | yes | `3 \| 4` |

### MorphGeometryEntityResult

- **Kind**: `interface`
- **Signature**: `interface MorphGeometryEntityResult { outputBuffer; boundsMin; boundsMax; dirty; boundsChanged; usedCompute }`

| Member | Required | Type |
|---|---|---|
| `outputBuffer` | yes | `BufferId` |
| `boundsMin` | yes | `readonly [number, number, number]` |
| `boundsMax` | yes | `readonly [number, number, number]` |
| `dirty` | yes | `boolean` |
| `boundsChanged` | yes | `boolean` |
| `usedCompute` | yes | `boolean` |

### MorphGeometryKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface MorphGeometryKernelFeatureHandle { feature; stats; activeCount; sourceCount; pendingCount; resolveEntity; removeEntity; advanceEpoch, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `stats` | yes | `Readonly<MorphGeometryStats>` |
| `activeCount` | yes | `number` |
| `sourceCount` | yes | `number` |
| `pendingCount` | yes | `number` |
| `resolveEntity` | yes | `(entityKey: number, sourceKey: string, getSourceDesc: () => MorphGeometrySourceD…) => MorphGeometryEntityResult \| undefined` |
| `removeEntity` | yes | `(entityKey: number) => void` |
| `advanceEpoch` | yes | `() => void` |
| `trim` | yes | `() => void` |
| `resetForRecovery` | yes | `() => void` |
| `setEnabled` | yes | `(enabled: boolean) => void` |
| `dispose` | yes | `() => void` |

### MorphGeometryKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface MorphGeometryKernelFeatureOptions { name?; stage?; supportsCompute?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### MorphGeometrySourceDesc

- **Kind**: `interface`
- **Signature**: `interface MorphGeometrySourceDesc { vertexCount; strideWords; baseVertices; baseAabb; channels; targets }`

| Member | Required | Type |
|---|---|---|
| `vertexCount` | yes | `number` |
| `strideWords` | yes | `number` |
| `baseVertices` | yes | `Float32Array` |
| `baseAabb` | yes | `readonly [number, number, number, number, number, number]` |
| `channels` | yes | `readonly MorphGeometryChannel[]` |
| `targets` | yes | `readonly MorphGeometryTargetInput[]` |

### MorphGeometryStats

- **Kind**: `interface`
- **Signature**: `interface MorphGeometryStats { weightUploads; sourceUploads; outputsCreated; dispatches; cpuDeformations; retiredEntries }`

| Member | Required | Type |
|---|---|---|
| `weightUploads` | yes | `number` |
| `sourceUploads` | yes | `number` |
| `outputsCreated` | yes | `number` |
| `dispatches` | yes | `number` |
| `cpuDeformations` | yes | `number` |
| `retiredEntries` | yes | `number` |

### MorphGeometryTargetInput

- **Kind**: `interface`
- **Signature**: `interface MorphGeometryTargetInput { position?; normal?; tangent? }`

| Member | Required | Type |
|---|---|---|
| `position` | no | `Float32Array \| undefined` |
| `normal` | no | `Float32Array \| undefined` |
| `tangent` | no | `Float32Array \| undefined` |

### MultisampleProbeDevice

- **Kind**: `type`
- **Signature**: `type MultisampleProbeDevice = | GPUDevice | { readonly caps?: { readonly backendKind?: string; readonly rgba16floatRenderable?: boolean }; readonly features?: ReadonlySet<string>; }`

### multisampleRenderCapability

- **Kind**: `function`
- **Signature**: `(device: MultisampleProbeDevice) => ProbeResult | undefined`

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

### MutableKernelPipelineTargets

- **Kind**: `interface`
- **Signature**: `interface MutableKernelPipelineTargets { sceneColor; sceneDepth?; resolvedDepth?; shadowMap?; ldrColor?; currentColor; outputTarget; hdrFormat?, … (+8) }`
- **Summary**: Mutable pipeline target carrier constructed by pipeline builders for ping-pong handoff.

| Member | Required | Type |
|---|---|---|
| `sceneColor` | yes | `KernelGraphTextureHandle` |
| `sceneDepth` | no | `KernelGraphTextureHandle` |
| `resolvedDepth` | no | `KernelGraphTextureHandle` |
| `shadowMap` | no | `KernelGraphTextureHandle` |
| `ldrColor` | no | `KernelGraphTextureHandle` |
| `currentColor` | yes | `KernelGraphTextureHandle` |
| `outputTarget` | yes | `KernelGraphTextureHandle` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `sceneScale` | no | `number` |
| `sceneExtent` | no | `{ readonly width: number; readonly height: number }` |
| `extras` | yes | `Record<string, KernelGraphTextureHandle>` |
| `extraBuffers` | yes | `Record<string, KernelGraphBufferHandle>` |
| `extraBufferResolvers` | yes | `Record<string, () => BufferId>` |
| `setCurrentColor` | yes | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | yes | `(name: string, handle: KernelGraphTextureHandle) => void` |
| `setExtraBuffer` | yes | `(name: string, handle: KernelGraphBufferHandle, resolveId?: () => BufferId) => void` |

### needsForwardInDeferred

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput) => boolean`

### nextKernelGeneration

- **Kind**: `function`
- **Signature**: `(generation: number) => number`

### nextPowerOfTwo

- **Kind**: `function`
- **Signature**: `(value: number) => number`
- **Summary**: Rounds a positive integer up to the next power of two.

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

### OBJ_FLAG_STATIC

- **Kind**: `const`
- **Signature**: `number`

### OBJ_FLAG_TRANSPARENT

- **Kind**: `const`
- **Signature**: `number`

### OBJ_FLAG_VISIBLE

- **Kind**: `const`
- **Signature**: `number`

### OCCLUSION_BOUNDS_FLAG_BYPASS_OCCLUSION

- **Kind**: `const`
- **Signature**: `number`

### OCCLUSION_BOUNDS_FLAG_FRUSTUM_CULLED

- **Kind**: `const`
- **Signature**: `number`

### OCCLUSION_BOUNDS_FLAG_VALID

- **Kind**: `const`
- **Signature**: `number`

### OCCLUSION_BOUNDS_ROW_BYTES

- **Kind**: `const`
- **Signature**: `number`

### OCCLUSION_BOUNDS_ROW_FLOATS

- **Kind**: `const`
- **Signature**: `28`
- **Summary**: 112 bytes/row matching `PrevObjectTemporalGpu` in `gpu-driven-occlusion-cull.wgsl`.

### OCCLUSION_STATISTICS_WIDTH

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Texels of the statistics texture: candidates, rejected by the first test, culled, tests ran.

### OCCLUSION_VERDICT_BASE

- **Kind**: `const`
- **Signature**: `200`
- **Summary**: The verdict texture's alpha byte of a tested slot is `OCCLUSION_VERDICT_BASE` plus one of these: which exit of the test decided the row.

### OCCLUSION_VERDICT_REASONS

- **Kind**: `const`
- **Signature**: `readonly [undefined, "hidden", "nearer-than-pyramid", "crosses-near-plane", "wider-than-coarsest-level", "no-bounds-row"]`

### OCCLUSION_VERDICT_WIDTH

- **Kind**: `const`
- **Signature**: `256`
- **Summary**: Texels per verdict row.

### OCCLUSION_VISIBLE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: The test itself.

### OcclusionBoundsRowSource

- **Kind**: `interface`
- **Signature**: `interface OcclusionBoundsRowSource { world; worldOffset; boundsMin; boundsMax; frustumCulled; bypassOcclusion? }`

| Member | Required | Type |
|---|---|---|
| `world` | yes | `Float32Array` |
| `worldOffset` | yes | `number` |
| `boundsMin` | yes | `readonly [number, number, number]` |
| `boundsMax` | yes | `readonly [number, number, number]` |
| `frustumCulled` | yes | `boolean` |
| `bypassOcclusion` | no | `boolean \| undefined` |

### OcclusionCullInspection

- **Kind**: `interface`
- **Signature**: `interface OcclusionCullInspection { verdictTexture; width; height; draws; bytes; tests; retests }`

| Member | Required | Type |
|---|---|---|
| `verdictTexture` | yes | `TextureId` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `draws` | yes | `boolean` |
| `bytes` | yes | `number` |
| `tests` | yes | `number` |
| `retests` | yes | `number` |

### OcclusionCullKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface OcclusionCullKernelFeatureHandle { feature; retestFeature; statisticsTexture; requestStatistics; inspect; compactedThisFrame; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `retestFeature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `statisticsTexture` | yes | `TextureId \| undefined` |
| `requestStatistics` | yes | `() => void` |
| `inspect` | yes | `() => OcclusionCullInspection` |
| `compactedThisFrame` | yes | `() => boolean` |
| `dispose` | yes | `() => void` |

### OcclusionCullKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface OcclusionCullKernelFeatureOptions { name?; stage?; capacity?; draw? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `capacity` | no | `number \| undefined` |
| `draw` | no | `boolean \| undefined` |

### OIT_ACCUM_CLEAR

- **Kind**: `const`
- **Signature**: `readonly [number, number, number, number]`

### OIT_ACCUM_FORMAT

- **Kind**: `const`
- **Signature**: `"rgba16float"`
- **Summary**: Frozen authoritative Target 0 (`oit-accum`) format and clear color `[0, 0, 0, 1]`.

### OIT_ACCUM_TARGET_NAME

- **Kind**: `const`
- **Signature**: `"oit-accum"`
- **Summary**: Logical render-graph target names produced by `standard-oit-accumulate`.

### OIT_ACCUMULATE_PASS_NAME

- **Kind**: `const`
- **Signature**: `"standard-oit-accumulate"`

### OIT_ACCUMULATE_WGSL_HELPER

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative WGSL accumulation snippet wrapping `packages/shader/src/oit.wgsl` (`OIT_WEIGHT_*`, `OIT_STORAGE_SCALE`, `struct OitOutput`, `oitDepthWeight`, `oitLinearizeReverseZDepth`, `oitAccumulateV

### OIT_COMPOSITE_BLEND_STATE

- **Kind**: `const`
- **Signature**: `GPUBlendState`
- **Summary**: Premultiplied-over blend state used by `standard-oit-composite` when blending `OIT_COMPOSITE_WGSL` onto the HDR scene color attachment (`loadOp: 'load'`).

### OIT_COMPOSITE_PASS_NAME

- **Kind**: `const`
- **Signature**: `"standard-oit-composite"`

### OIT_COMPOSITE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative premultiplied-over WBOIT composite WGSL built directly from `packages/shader/src/oit-composite.wgsl` and `packages/shader/src/oit.wgsl`.

### OIT_FRAGMENT_ENTRY

- **Kind**: `const`
- **Signature**: `"fs_oit"`
- **Summary**: Authoritative OIT accumulation fragment entrypoints.

### OIT_PREMULTIPLIED_FRAGMENT_ENTRY

- **Kind**: `const`
- **Signature**: `"fs_oit_premultiplied"`

### OIT_SHARED_BLEND_STATE

- **Kind**: `const`
- **Signature**: `GPUBlendState`
- **Summary**: Single shared blend state applied identically across BOTH WBOIT MRTs (`oit-accum` & `oit-weight`).

### OIT_TRANSPARENT_INELIGIBLE_REASONS

- **Kind**: `const`
- **Signature**: `readonly OitTransparentIneligibleReason[]`

### OIT_WEIGHT_CLEAR

- **Kind**: `const`
- **Signature**: `readonly [number, number, number, number]`

### OIT_WEIGHT_TARGET_NAME

- **Kind**: `const`
- **Signature**: `"oit-weight"`

### OitCompositeKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface OitCompositeKernelFeatureHandle { feature; featureName; compositeShader; weightFormat; hdrFormat; setState; getState; clear, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `compositeShader` | yes | `ShaderProgramId` |
| `weightFormat` | yes | `OitWeightFormat` |
| `hdrFormat` | yes | `GPUTextureFormat` |
| `setState` | yes | `(state: OitCompositeState) => void` |
| `getState` | yes | `() => OitCompositeState` |
| `clear` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### OitCompositeKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface OitCompositeKernelFeatureOptions { name?; stage?; hdrFormat?; r16floatRenderable?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `r16floatRenderable` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### OitCompositeState

- **Kind**: `interface`
- **Signature**: `interface OitCompositeState { enabled; eligibleCount; r16floatRenderable?; hdrFormat? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `eligibleCount` | yes | `number` |
| `r16floatRenderable` | no | `boolean \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |

### OitDepthFormat

- **Kind**: `type`
- **Signature**: `type OitDepthFormat = 'depth32float' | 'depth32float-stencil8'`
- **Summary**: Supported Reverse-Z scene depth formats paired with `standard-oit-accumulate`.

### OitGraphTargetOptions

- **Kind**: `interface`
- **Signature**: `interface OitGraphTargetOptions { prefix?; r16floatRenderable?; sampleCount?; width?; height?; scale? }`

| Member | Required | Type |
|---|---|---|
| `prefix` | no | `string \| undefined` |
| `r16floatRenderable` | no | `boolean \| undefined` |
| `sampleCount` | no | `1 \| 4 \| undefined` |
| `width` | no | `number \| undefined` |
| `height` | no | `number \| undefined` |
| `scale` | no | `number \| undefined` |

### OitGraphTargets

- **Kind**: `interface`
- **Signature**: `interface OitGraphTargets { accum; weight; accumAttachment; weightAttachment; accumResolveTarget?; weightResolveTarget?; weightFormat; sampleCount }`

| Member | Required | Type |
|---|---|---|
| `accum` | yes | `KernelGraphTextureHandle` |
| `weight` | yes | `KernelGraphTextureHandle` |
| `accumAttachment` | yes | `KernelGraphTextureHandle` |
| `weightAttachment` | yes | `KernelGraphTextureHandle` |
| `accumResolveTarget` | no | `KernelGraphTextureHandle \| undefined` |
| `weightResolveTarget` | no | `KernelGraphTextureHandle \| undefined` |
| `weightFormat` | yes | `OitWeightFormat` |
| `sampleCount` | yes | `1 \| 4` |

### OitMaterialEligibilityInput

- **Kind**: `interface`
- **Signature**: `interface OitMaterialEligibilityInput { transparent?; alphaMode?; baseColor?; blendMode?; blendState?; renderState?; additive?; noBlending?, … (+15) }`
- **Summary**: Structural material descriptor accepted by `classifyOitMaterial` and `isOitEligibleMaterial` (compatible with `KernelStandardMaterialInput`, `KernelUniformFallbackDraw`, and ECS materials).

| Member | Required | Type |
|---|---|---|
| `transparent` | no | `boolean \| undefined` |
| `alphaMode` | no | `'opaque' \| 'mask' \| 'blend' \| undefined` |
| `baseColor` | no | `readonly [number, number, number, number] \| undefined` |
| `blendMode` | no | `\| 'none' \| 'alpha' \| 'premultiplied' \| 'additive' \| 'multiply' \| 'subtractive' \| 'custom' \| undefin…` |
| `blendState` | no | `GPUBlendState \| undefined` |
| `renderState` | no | `MaterialRenderState \| undefined` |
| `additive` | no | `boolean \| undefined` |
| `noBlending` | no | `boolean \| undefined` |
| `premultipliedAlpha` | no | `boolean \| undefined` |
| `depthWrite` | no | `boolean \| undefined` |
| `depthWriteEnabled` | no | `boolean \| undefined` |
| `transmission` | no | `number \| undefined` |
| `refraction` | no | `boolean \| undefined` |
| `decal` | no | `boolean \| undefined` |
| `domain` | no | `string \| undefined` |
| `alphaToCoverage` | no | `boolean \| undefined` |
| `customShaderKey` | no | `unknown` |
| `materialShaderId` | no | `string \| undefined` |
| `fragmentEntry` | no | `string \| undefined` |
| `skinned` | no | `boolean \| undefined` |
| `supportsSkinnedOit` | no | `boolean \| undefined` |
| `unlit` | no | `boolean \| undefined` |
| `primitiveTopology` | no | `string \| undefined` |

### OitTransparentDrawEligibility

- **Kind**: `type`
- **Signature**: `type OitTransparentDrawEligibility = | { readonly eligible: true; readonly premultiplied: boolean } | { readonly eligible: false; readonly reason: OitTransparentIneligibleReason }`

### OitTransparentDrawInput

- **Kind**: `interface`
- **Signature**: `interface OitTransparentDrawInput { materialShaderId?; skinned?; supportsSkinnedOit?; renderState?; fragmentEntry?; transmission?; refraction?; decal?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `materialShaderId` | no | `string \| undefined` |
| `skinned` | no | `boolean \| undefined` |
| `supportsSkinnedOit` | no | `boolean \| undefined` |
| `renderState` | no | `MaterialRenderState \| undefined` |
| `fragmentEntry` | no | `string \| undefined` |
| `transmission` | no | `number \| undefined` |
| `refraction` | no | `boolean \| undefined` |
| `decal` | no | `boolean \| undefined` |
| `domain` | no | `string \| undefined` |

### OitTransparentIneligibleReason

- **Kind**: `type`
- **Signature**: `type OitTransparentIneligibleReason = | 'blend-not-eligible' | 'depth-write-enabled' | 'program-without-oit-output'`
- **Summary**: Why a transparent draw under a `weighted-blended` view stays in `standard-transparent`.

### OitWeightFormat

- **Kind**: `type`
- **Signature**: `type OitWeightFormat = 'r16float' | 'rgba16float'`
- **Summary**: Frozen authoritative Target 1 (`oit-weight`) format options and clear color `[0, 0, 0, 0]`.

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### OP_REMOVE_OBJECTS

- **Kind**: `const`
- **Signature**: `2`

### OP_SET_CLUSTER_DATA

- **Kind**: `const`
- **Signature**: `11`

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

### OrmReuseCandidate

- **Kind**: `interface`
- **Signature**: `interface OrmReuseCandidate { metallicRoughnessTexture?; occlusionTexture?; metallicRoughnessUvKey?; occlusionUvKey?; metallicRoughnessSamplerKey?; occlusionSamplerKey? }`

| Member | Required | Type |
|---|---|---|
| `metallicRoughnessTexture` | no | `unknown` |
| `occlusionTexture` | no | `unknown` |
| `metallicRoughnessUvKey` | no | `string \| undefined` |
| `occlusionUvKey` | no | `string \| undefined` |
| `metallicRoughnessSamplerKey` | no | `string \| undefined` |
| `occlusionSamplerKey` | no | `string \| undefined` |

### OutlineKernelDrawItem

- **Kind**: `interface`
- **Signature**: `interface OutlineKernelDrawItem { vertexBuf; vertexCount; indexBuf; indexCount; isUint32; model; alpha; alphaCutoff, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `vertexBuf` | yes | `BufferId` |
| `vertexCount` | yes | `number` |
| `indexBuf` | yes | `BufferId \| undefined` |
| `indexCount` | yes | `number` |
| `isUint32` | yes | `boolean` |
| `model` | yes | `Float32Array` |
| `alpha` | yes | `number` |
| `alphaCutoff` | yes | `number` |
| `baseColorTex` | yes | `TextureId \| undefined` |

### OutlineKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface OutlineKernelFeatureHandle { feature; update; isActive; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `update` | yes | `(input: OutlineKernelFrameInput \| undefined) => boolean` |
| `isActive` | yes | `() => boolean` |
| `dispose` | yes | `() => void` |

### OutlineKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface OutlineKernelFeatureOptions { name?; stage?; supportsMsaaDepth?; hdrFormat?; linearLdrFormat?; rgba16floatRenderable?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `supportsMsaaDepth` | no | `boolean \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `linearLdrFormat` | no | `GPUTextureFormat \| undefined` |
| `rgba16floatRenderable` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### OutlineKernelFrameInput

- **Kind**: `interface`
- **Signature**: `interface OutlineKernelFrameInput { distanceField; firstStep; premultipliedScene?; paramsBytes; draws; focusDraws?; accentDraws?; largeDraws? }`

| Member | Required | Type |
|---|---|---|
| `distanceField` | yes | `boolean` |
| `firstStep` | yes | `number` |
| `premultipliedScene` | no | `boolean \| undefined` |
| `paramsBytes` | yes | `Uint8Array` |
| `draws` | yes | `readonly OutlineKernelDrawItem[]` |
| `focusDraws` | no | `readonly OutlineKernelDrawItem[] \| undefined` |
| `accentDraws` | no | `readonly OutlineKernelDrawItem[] \| undefined` |
| `largeDraws` | no | `readonly OutlineKernelDrawItem[] \| undefined` |

### packAtmosphereViewUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, frame: KernelStandardPipelineFrame, state: AtmosphereMutableState, invVpScratch: Float32Array, sunDirScratch: [number, number, number], captureOriginZero?: boolean, cloudShadow?: …`

### packBakedFieldUniform

- **Kind**: `function`
- **Signature**: `(volume: Pick<BakedFieldVolumeUpload, "origin" | "spacing" | "dimensions" | "probeCount">) => Uint8Array`

### packBloomPrefilterUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, options: BloomPrefilterPackOptions) => void`
- **Summary**: Zero-allocation 32-byte uniform packer for `WGSL_KERNEL_BLOOM_PREFILTER`.

### packCapsuleShadowRouteBTextures

- **Kind**: `function`
- **Signature**: `(binned: CapsuleShadowBinResult, capsuleStaging?: Float32Array, tileStaging?: Uint32Array) => CapsuleShadowRouteBPackResult`
- **Summary**: Packs a `CapsuleShadowBinResult` into row-major `rgba32float` capsule texels (2 texels/capsule: `(start.xyz, radius)` and `(end.xyz, reach)`) and `rgba32uint` 16x16 tile-table texels (4 u32 words/texe

### packDepthPositionStream12B

- **Kind**: `function`
- **Signature**: `(positions3F32: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### PackedSplitMeshResult

- **Kind**: `interface`
- **Signature**: `interface PackedSplitMeshResult { bytes; vertexCount; vertexLayoutId; streams }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |
| `vertexCount` | yes | `number` |
| `vertexLayoutId` | yes | `number` |
| `streams` | yes | `readonly KernelMeshVertexStreamDesc[]` |

### packExtendedSlotUvRecord

- **Kind**: `function`
- **Signature**: `(out: Float32Array, floatOffset: number, record: ExtendedSlotUvRecordInput | undefined) => void`
- **Summary**: Packs a 12-float (48 B) per-slot UV coordinate record matching `TEXTURE_COORDINATES_WGSL`: - `[0..3]` `uv_transform`: `(offset.x, offset.y, scale.x, scale.y)` - `[4..7]` `uv_metadata`: `(texCoord [0..

### packFiveStreamSkinned36B

- **Kind**: `function`
- **Signature**: `(interleaved80B: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packFiveStreamStatic24B

- **Kind**: `function`
- **Signature**: `(interleaved48B: Float32Array, vertexCount: number, colorsRgbaF32?: Float32Array) => PackedSplitMeshResult`

### packForwardScreenSkylightUbo

- **Kind**: `function`
- **Signature**: `(outF32: Float32Array, outU32: Uint32Array, cfg: ForwardScreenShadowConfig) => void`

### packGtaoHorizonUniforms

- **Kind**: `function`
- **Signature**: `(input: PackGtaoHorizonUniformsInput, out: Float32Array) => Float32Array`
- **Summary**: Single-authority packer for `GtaoUniforms` (40 floats = 160 bytes).

### PackGtaoHorizonUniformsInput

- **Kind**: `interface`
- **Signature**: `interface PackGtaoHorizonUniformsInput { proj?; view?; width; height; radius?; thickness?; intensity?; fadeDistance?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `proj` | no | `Float32Array \| undefined` |
| `view` | no | `Float32Array \| undefined` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `radius` | no | `number \| undefined` |
| `thickness` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `fadeDistance` | no | `number \| undefined` |
| `fadeRadius` | no | `number \| undefined` |
| `frameIndex` | no | `number \| undefined` |
| `useGBufferNormal` | yes | `boolean` |
| `sliceCount` | no | `number \| undefined` |
| `stepsPerSide` | no | `number \| undefined` |
| `normalEncodingCode` | no | `number \| undefined` |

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

### packLightShaftsParams

- **Kind**: `function`
- **Signature**: `(shafts: LightShaftsParamsSnapshot, frame: LightShaftsFrameInput, out: Float32Array) => Float32Array`
- **Summary**: Pack the one 64-byte parameter block shared by mask, fine blur, coarse blur and composite.

### packMaskedDepthStream20B

- **Kind**: `function`
- **Signature**: `(positions3F32: Float32Array, uvs2F32: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packPsoKeyInto

- **Kind**: `function`
- **Signature**: `(out: Uint32Array, offset: number, shaderProgramId: number, vertexLayoutId: number, passAttachmentId: number, passTag: number, layoutFamilyId: number, renderStateBits: number, variantFlags: number) =…`
- **Summary**: Packs the 128-bit integer PSO key identically to Rust `PsoKey::pack`: lo = (shaderProgramId:32 << 32) | (vertexLayoutId:8 << 24) | (passAttachmentId:16 << 8) | passTag:8 hi = (layoutFamilyId:16 << 48)

### packRenderStateStencilRef

- **Kind**: `function`
- **Signature**: `(stencilRef: number) => number`
- **Summary**: Packs a per-material stencil reference (`0..255`) into `renderStateBits` planner metadata.

### packScreenToShadowUbo

- **Kind**: `function`
- **Signature**: `(outF32: Float32Array, input: ScreenToShadowPackInput) => Float32Array`
- **Summary**: Packs the exact 880-byte (`220` float) authoritative `ScreenToShadow` UBO: - `0..63`: `cascade[4]` - `64..127`: `spot[4]` (indexed by `spot.shadowAtlasTile` `0..3`) - `128..191`: `spotVolume[4]` (inde

### packSkinnedDepthStream24B

- **Kind**: `function`
- **Signature**: `(interleaved80B: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packSsgiTraceUniforms

- **Kind**: `function`
- **Signature**: `(input: SsgiTraceUniformInput, out: Float32Array, offset?: number) => Float32Array`
- **Summary**: Packs the 48-float (`192 B`) SSGI trace uniform block into `out[offset..offset+47]` with zero heap allocations.

### packSsrViewUbo

- **Kind**: `function`
- **Signature**: `(outF32: Float32Array, frame: KernelStandardPipelineFrame, invVpScratch: Float32Array, prevVp: Float32Array, prevCamPos: Float32Array, hasPrevCamera: boolean, sceneColorHistoryValid: boolean, viewW: …`
- **Summary**: Packs the 352-byte SSR View UBO with infinite-Reverse-Z-safe projection bounds (`DTL-P0-6`).

### packSubsurfaceDiffusionParams

- **Kind**: `function`
- **Signature**: `(frame: KernelStandardPipelineFrame, params: SubsurfaceScatterRuntimeParams, viewParams: Float32Array, compactProfilesU32: Uint32Array, sceneExtent?: SubsurfaceScatterExtent | undefined, sceneScale?:…`
- **Summary**: Packs the 96-byte `DiffusionParams` uniform buffer using render-domain `sceneExtent` (so projected `scale.xy` stays invariant under DRS/TSR `renderScale < 1`).

### packTextureBindingSubresource

- **Kind**: `function`
- **Signature**: `(view?: KernelTextureViewSubresource) => number`

### packTier1UvTransformSlot

- **Kind**: `function`
- **Signature**: `(out: Float32Array, floatOffset: number, matrix2x2?: readonly [number, number, number, number], offsetXy?: readonly [number, number], scrollRateXy?: readonly [number, number], texCoordIndex?: number,…`

### packTransparentSortConfigBits

- **Kind**: `function`
- **Signature**: `(mode: 0 | 1 | 2 | 3, yzAlpha?: number, renderOrderFirst?: boolean) => number`
- **Summary**: Packs `(mode, yzAlpha, renderOrderFirst)` into the FXK1 `SceneDelta` `sortConfigBits` word.

### packViewUnprojectParams

- **Kind**: `function`
- **Signature**: `(proj: Float32Array | undefined, out: Float32Array, offset?: number) => Float32Array`
- **Summary**: Precomputes UE-style `InvDeviceZToWorldZTransform` + `ScreenToViewSpace` coefficients from a column-major 4x4 projection matrix in float64 precision, writing 8 floats (2 `vec4<f32>`) into `out[offset.

### packWaveETier1MaterialParams

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, plan: ResolvedMaterialGroup1Plan, out?: Float32Array) => Float32Array`

### parseKernelErrorCode

- **Kind**: `function`
- **Signature**: `(raw: unknown) => KernelErrorCode`

### partitionOitTransparentDraws

- **Kind**: `function`
- **Signature**: `<T>(draws: readonly T[], getMaterial: (draw: T) => OitMaterialEligibilityInput) => { readonly oitDraws: readonly T[]; readonly sortedTransparentDraws: readonly T[]; }`
- **Summary**: Partitions transparent draws into WBOIT-eligible (`standard-oit-accumulate`) and ineligible (`standard-transparent`) buckets in deterministic input order.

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

### PersistentFrustumCullCache

- **Kind**: `class`
- **Signature**: `class PersistentFrustumCullCache { ensureCapacity(), invalidateRow(), invalidateAll(), reset(), isRowVisible(), update() }`
- **Summary**: Incremental persistent CPU frustum cull cache (adapted for RenderKernel).

### PersistentFrustumCullStats

- **Kind**: `interface`
- **Signature**: `interface PersistentFrustumCullStats { totalRows; visibleRows; testedRows; reusedCamera }`

| Member | Required | Type |
|---|---|---|
| `totalRows` | yes | `number` |
| `visibleRows` | yes | `number` |
| `testedRows` | yes | `number` |
| `reusedCamera` | yes | `boolean` |

### PersistentObjectBoundsTable

- **Kind**: `class`
- **Signature**: `class PersistentObjectBoundsTable { ensureRowCapacity(), ensurePrevWorldCapacity(), ensurePendingWorldCapacity(), removeObject(), prepare(), commitFrame(), discardPreparedFrame(), resetHistory() }`
- **Summary**: Zero-allocation persistent per-object bounds + previous-frame world matrix table for general GPU-driven 2-phase HZB occlusion culling (boundsMode = 1).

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

### PLANAR_MIP_DOWNSAMPLE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Pure raster bilinear 2x mip-chain downsample shader for planar reflection captures.

### PLANAR_REFLECTION_INLINE_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"planar-reflection-inline"`
- **Summary**: Extras signal set when Group 2 slots 26..27 handle inline planar reflection shading.

### PlanarReflectionKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface PlanarReflectionKernelFeatureHandle { feature; featureName; setReflection; setInlineBinding; isInlineBindingActive; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `setReflection` | yes | `(params: PlanarReflectionRuntimeParams \| undefined) => void` |
| `setInlineBinding` | yes | `(active: boolean) => void` |
| `isInlineBindingActive` | yes | `() => boolean` |
| `dispose` | yes | `() => void` |

### PlanarReflectionKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface PlanarReflectionKernelFeatureOptions { name?; stage?; hdrFormat?; maxRoughness?; intensity?; supportsMsaaDepth?; inlineBinding?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `maxRoughness` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `supportsMsaaDepth` | no | `boolean \| undefined` |
| `inlineBinding` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### PlanarReflectionRuntimeParams

- **Kind**: `interface`
- **Signature**: `interface PlanarReflectionRuntimeParams { textureId; reflectedViewProj; planeNormal; planeDistance; distortion; distanceFadeStartM; distanceFadeEndM; angleFadeStartDegrees, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `textureId` | yes | `TextureId \| undefined` |
| `reflectedViewProj` | yes | `Float32Array` |
| `planeNormal` | yes | `readonly [number, number, number]` |
| `planeDistance` | yes | `number` |
| `distortion` | yes | `number` |
| `distanceFadeStartM` | yes | `number` |
| `distanceFadeEndM` | yes | `number` |
| `angleFadeStartDegrees` | yes | `number` |
| `angleFadeEndDegrees` | yes | `number` |
| `mipLevelCount` | no | `number \| undefined` |
| `fog` | no | `KernelStandardFogInput \| undefined` |
| `exposure` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `maxRoughness` | no | `number \| undefined` |

### planForwardPunctualShadows

- **Kind**: `function`
- **Signature**: `(params: { readonly lights: readonly KernelStandardLightInput[]; readonly camera: KernelStandardCameraInput; readonly width: number; readonly height: number; readonly directional: boolean; readonly a…`

### POINT_SHADOW_CUBE_FACES

- **Kind**: `const`
- **Signature**: `readonly { readonly direction: readonly [number, number, number]; readonly up: readonly [number, number, number]; }[]`
- **Summary**: WebGPU cubemap face basis `[+X, -X, +Y, -Y, +Z, -Z]` matching `9f09ae2490~1:capture/cube-views.ts`.

### POINT_SHADOW_FACES_PER_CUBE

- **Kind**: `const`
- **Signature**: `6`

### PointsLinesBlendMode

- **Kind**: `type`
- **Signature**: `type PointsLinesBlendMode = 'opaque' | 'alpha' | 'additive'`

### PointsLinesKernelDrawItem

- **Kind**: `interface`
- **Signature**: `interface PointsLinesKernelDrawItem { kind; vertexBuf; indexBuf; indexCount; model; sizeOrWidth; worldUnits; pointShape, … (+14) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'points' \| 'lines'` |
| `vertexBuf` | yes | `BufferId` |
| `indexBuf` | yes | `BufferId` |
| `indexCount` | yes | `number` |
| `model` | yes | `Float32Array` |
| `sizeOrWidth` | yes | `number` |
| `worldUnits` | yes | `boolean` |
| `pointShape` | yes | `number` |
| `pointMinPixelSize` | yes | `number` |
| `dashSize` | yes | `number` |
| `gapSize` | yes | `number` |
| `dashOffset` | yes | `number` |
| `roundCap` | yes | `boolean` |
| `baseColor` | yes | `readonly [number, number, number, number]` |
| `alphaCutoff` | yes | `number` |
| `blendMode` | yes | `PointsLinesBlendMode` |
| `depthWrite` | yes | `boolean` |
| `baseColorTex` | yes | `TextureId \| undefined` |
| `sampler` | yes | `SamplerId \| undefined` |
| `uvTransform` | no | `readonly [number, number, number, number] \| undefined` |
| `uvMetadata` | no | `readonly [number, number, number, number] \| undefined` |
| `uvRotation` | no | `readonly [number, number, number, number] \| undefined` |

### PointsLinesKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface PointsLinesKernelFeatureHandle { feature; setDraws; isActive; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setDraws` | yes | `(draws: readonly PointsLinesKernelDrawItem[]) => boolean` |
| `isActive` | yes | `() => boolean` |
| `dispose` | yes | `() => void` |

### POST_SCENE_COLOR_HALF_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"post-scene-color-half"`
- **Summary**: Canonical targets extra key for external post-scene half-res linear HDR color.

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

### PREPASS_CENTER_DEPTH_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"prepassCenterDepth"`

### PREPASS_DEPTH_PRIMED_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"prepassDepthPrimed"`

### PREPASS_DISABLED_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"prepassDisabled"`

### probeFloatTextureCapabilities

- **Kind**: `function`
- **Signature**: `(device: Pick<GPUDevice, "createTexture"> & Partial<Pick<GPUDevice, "pushErrorScope" | "popErrorScope">>) => Promise<VerifiedFloatTextureCapabilities>`
- **Summary**: Probe texture validation serially so each error scope owns exactly one descriptor.

### probeMultisampleRenderCapability

- **Kind**: `function`
- **Signature**: `(device: MultisampleProbeDevice, createModule: (descriptor: GPUShaderModuleDescriptor) => Result<GPUShaderModule, RhiError>, deviceGeneration: number) => Promise<ProbeResult>`
- **Summary**: Test attachment creation, depth testing, four-sample rasterization and HDR resolve together.

### probeOptionalFloatFormats

- **Kind**: `function`
- **Signature**: `(device: SynchronousProbeDevice, features: Pick<ReadonlySet<GPUFeatureName>, "has">) => { rg11b10ufloatRenderable: boolean; float32Filterable: boolean; }`
- **Summary**: Feature-gated probes used by both native WebGPU and wgpu's translated binding.

### probeSynchronousFloatTextureCapabilities

- **Kind**: `function`
- **Signature**: `(device: SynchronousProbeDevice) => VerifiedFloatTextureCapabilities`
- **Summary**: Synchronous GL bindings report failures at creation; only the four base usages are qualified.

### projectAdapterCapabilities

- **Kind**: `value`
- **Signature**: `any`

### projectAdapterInfo

- **Kind**: `value`
- **Signature**: `any`

### PROJECTED_DECAL_APPLY_PASS

- **Kind**: `const`
- **Signature**: `"decal-apply"`

### PROJECTED_DECAL_COLOR_FORMAT

- **Kind**: `const`
- **Signature**: `GPUTextureFormat`

### PROJECTED_DECAL_MAX

- **Kind**: `const`
- **Signature**: `64`

### PROJECTED_DECAL_NORMAL_FORMAT

- **Kind**: `const`
- **Signature**: `GPUTextureFormat`

### PROJECTED_DECAL_PARAM_STRIDE

- **Kind**: `const`
- **Signature**: `512`

### PROJECTED_DECAL_PARAM_WORDS

- **Kind**: `const`
- **Signature**: `number`

### PROJECTED_DECAL_PROJECT_PASS

- **Kind**: `const`
- **Signature**: `"decal-project"`

### PROJECTED_DECAL_ROUGHNESS_FORMAT

- **Kind**: `const`
- **Signature**: `GPUTextureFormat`

### ProjectedDecalChannelHandles

- **Kind**: `interface`
- **Signature**: `interface ProjectedDecalChannelHandles { color; normal; roughness }`

| Member | Required | Type |
|---|---|---|
| `color` | yes | `KernelGraphTextureHandle` |
| `normal` | yes | `KernelGraphTextureHandle` |
| `roughness` | yes | `KernelGraphTextureHandle` |

### ProjectedDecalDrawInput

- **Kind**: `interface`
- **Signature**: `interface ProjectedDecalDrawInput { transform; inverse; baseColor; colorOpacity; normalOpacity; roughnessOpacity; opacity; roughness, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `transform` | yes | `Float32Array` |
| `inverse` | yes | `Float32Array` |
| `baseColor` | yes | `readonly [number, number, number, number]` |
| `colorOpacity` | yes | `number` |
| `normalOpacity` | yes | `number` |
| `roughnessOpacity` | yes | `number` |
| `opacity` | yes | `number` |
| `roughness` | yes | `number` |
| `normalScale` | yes | `readonly [number, number]` |
| `normalThreshold` | yes | `number` |
| `hasNormalTexture` | yes | `boolean` |
| `roughnessChannel` | yes | `number` |
| `alphaCutoff` | yes | `number` |
| `colorTextureId` | no | `TextureId \| undefined` |
| `normalTextureId` | no | `TextureId \| undefined` |
| `roughnessTextureId` | no | `TextureId \| undefined` |
| `colorUv` | no | `ProjectedDecalUvTransform \| undefined` |
| `normalUv` | no | `ProjectedDecalUvTransform \| undefined` |
| `roughnessUv` | no | `ProjectedDecalUvTransform \| undefined` |

### ProjectedDecalKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface ProjectedDecalKernelFeatureHandle { feature; supported; setDecals; setEnabled; setRouteBPreOpaque; isRouteBPreOpaque; getActiveCount; getDecalChannelFormats, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `supported` | yes | `boolean` |
| `setDecals` | yes | `(decals: readonly ProjectedDecalDrawInput[]) => void` |
| `setEnabled` | yes | `(enabled: boolean) => void` |
| `setRouteBPreOpaque` | yes | `(active: boolean) => void` |
| `isRouteBPreOpaque` | yes | `() => boolean` |
| `getActiveCount` | yes | `() => number` |
| `getDecalChannelFormats` | yes | `() => { readonly color: GPUTextureFormat; readonly normal: GPUTex…` |
| `installPreOpaqueChannels` | yes | `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: Pr…) => Result<ProjectedDecalChannelHandles \| undefined, KernelErro…` |
| `dispose` | yes | `() => void` |

### ProjectedDecalKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface ProjectedDecalKernelFeatureOptions { name?; stage?; hdrFormat?; enabled?; rgba16floatRenderable?; routeBPreOpaque? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `enabled` | no | `boolean \| undefined` |
| `rgba16floatRenderable` | no | `boolean \| undefined` |
| `routeBPreOpaque` | no | `boolean \| undefined` |

### ProjectedDecalPreOpaqueOptions

- **Kind**: `interface`
- **Signature**: `interface ProjectedDecalPreOpaqueOptions { depth; scale?; width?; height?; targets? }`

| Member | Required | Type |
|---|---|---|
| `depth` | yes | `KernelGraphTextureHandle` |
| `scale` | no | `number \| undefined` |
| `width` | no | `number \| undefined` |
| `height` | no | `number \| undefined` |
| `targets` | no | `KernelPipelineTargets \| undefined` |

### ProjectedDecalUvTransform

- **Kind**: `interface`
- **Signature**: `interface ProjectedDecalUvTransform { scale?; offset?; rotation?; physicalUvScale? }`

| Member | Required | Type |
|---|---|---|
| `scale` | no | `readonly [number, number] \| undefined` |
| `offset` | no | `readonly [number, number] \| undefined` |
| `rotation` | no | `number \| undefined` |
| `physicalUvScale` | no | `readonly [number, number] \| undefined` |

### projectLightShaftSun

- **Kind**: `function`
- **Signature**: `(viewProjection: ArrayLike<number>, cameraWorld: ArrayLike<number>, direction: ArrayLike<number>, out: { [index: number]: number; }, offset?: number) => void`
- **Summary**: Project a directional light (outgoing `direction`, so the sun lies along `-direction`) through a column-major view-projection as a point at infinity.

### projectReverseZViewDepth

- **Kind**: `function`
- **Signature**: `(distance: number, near: number, far: number, isOrtho?: number) => number`
- **Summary**: Inverse of `linearizeReverseZDepth`, matching `depth-pyramid-sample.wgsl:projectViewDepth`.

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

### publishGraphAtmosphereExtras

- **Kind**: `function`
- **Signature**: `(targets: KernelPipelineTargets, bundle: KernelGraphAtmosphereBundle) => void`
- **Summary**: Publishes all pre-opaque atmosphere LUT handles, `atmosphereCloudSources`, and the structured `atmosphere` bundle onto `targets.extras` for clouds, opaque solar transmittance, `addOpaqueFogPasses`, vo

### publishKernelDepthPyramidPlan

- **Kind**: `function`
- **Signature**: `(targets: KernelPipelineTargets | undefined, plan: KernelDepthPyramidPlan, reduction?: KernelDepthPyramidReduction) => void`
- **Summary**: Publishes the authoritative `KernelDepthPyramidPlan` onto `targets.extras['hzbPlan']` (or `'hzb-closest-plan'`).

### R32FLOAT_MIP_SAMPLED_RENDER_PROFILE

- **Kind**: `value`
- **Signature**: `any`

### R32FLOAT_MIP_SAMPLED_STORAGE_PROFILE

- **Kind**: `value`
- **Signature**: `any`

### R32FLOAT_PROBE_STAGES

- **Kind**: `value`
- **Signature**: `any`

### R32FLOAT_RENDER_PROBE_STAGES

- **Kind**: `value`
- **Signature**: `any`

### RawAdapterInfoSource

- **Kind**: `value`
- **Signature**: `any`

### RawWasmWgpuKernel

- **Kind**: `interface`
- **Signature**: `interface RawWasmWgpuKernel { free; surface_format?; hdr_color_targets?; set_surface_display_p3?; resize_surface?; set_host_surface_texture?; set_capture_resolved; supports_compute?, … (+111) }`

### RAY_QUERY_BACKEND_UNSUPPORTED

- **Kind**: `value`
- **Signature**: `any`

### RAY_QUERY_FEATURE

- **Kind**: `value`
- **Signature**: `any`

### RAY_QUERY_WGSL_ENABLE

- **Kind**: `const`
- **Signature**: `"enable wgpu_ray_query;"`

### rayQueryUnsupported

- **Kind**: `function`
- **Signature**: `(operation: string, caps: RhiRayQueryCaps) => Result<never, RhiError>`

### readGraphAtmosphereBundle

- **Kind**: `function`
- **Signature**: `(targets: KernelPipelineTargets) => KernelGraphAtmosphereBundle | undefined`
- **Summary**: Reads the pre-opaque `KernelGraphAtmosphereBundle` published on `targets.extras['atmosphere']`.

### readGraphAtmosphereCloudSources

- **Kind**: `function`
- **Signature**: `(targets: KernelPipelineTargets) => KernelGraphAtmosphereCloudSources | undefined`
- **Summary**: Reads `atmosphereCloudSources` from `targets.extras['atmosphereCloudSources']`, falling back to `targets.extras['atmosphere']` or individual `atmo-lut-*` keys.

### readKernelDepthPyramidPlan

- **Kind**: `function`
- **Signature**: `(targets: KernelPipelineTargets | undefined, reduction?: KernelDepthPyramidReduction) => KernelDepthPyramidPlan | undefined`
- **Summary**: Reads the published `KernelDepthPyramidPlan` from `targets.extras['hzbPlan']` (or `'hzb-closest-plan'`).

### ReadKernelViewHzb

- **Kind**: `type`
- **Signature**: `type ReadKernelViewHzb = () => Result<KernelDepthPyramidGraphOutput, KernelError>`
- **Summary**: Lazy memoized per-view HZB accessor matching `9f09ae2490~1:standard-view-hzb.ts:ReadViewHzb`.

### reduceReverseZHzbLevelCpu

- **Kind**: `function`
- **Signature**: `(src: Float32Array, srcW: number, srcH: number, dstW: number, dstH: number) => Float32Array`
- **Summary**: Pure CPU reference for exact conservative NPOT Reverse-Z min-depth HZB reduction matching `hzb-occlusion-downsample.wgsl`.

### reexecuteKernelJournal

- **Kind**: `function`
- **Signature**: `(mod: WasmWgpuKernelModule, journal: KernelJournal, hooks: { deviceCreated(device: GPUDevice): void | Promise<void>; beforeFinalFrame(): void | Promise<void>; afterFinalFrame(): void | Promise<void>;…`
- **Summary**: Re-executes a journal on a fresh headless WebGPU kernel of `mod`.

### REFLECTION_PROBE_TABLE_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `800`
- **Summary**: Byte size of `ReflectionProbeTableUniform`: 16-byte header + 16 * 48-byte probe entries + 16-byte pad.

### RegisteredSceneVelocitySource

- **Kind**: `interface`
- **Signature**: `interface RegisteredSceneVelocitySource { getVelocityViewBytes; isHistoryValid }`

| Member | Required | Type |
|---|---|---|
| `getVelocityViewBytes` | yes | `() => Uint8Array` |
| `isHistoryValid` | yes | `() => boolean` |

### registerOitCompositeShader

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: RegisterOitCompositeShaderOptions) => Result<ShaderProgramId, KernelError>`
- **Summary**: Registers the WBOIT composite shader program (`OIT_COMPOSITE_WGSL` + `OIT_COMPOSITE_BLEND_STATE`).

### RegisterOitCompositeShaderOptions

- **Kind**: `interface`
- **Signature**: `interface RegisterOitCompositeShaderOptions { hdrFormat?; sampleCount?; label? }`

| Member | Required | Type |
|---|---|---|
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `sampleCount` | no | `1 \| 4 \| undefined` |
| `label` | no | `string \| undefined` |

### RENDER_STATE_ADDITIVE_BLEND

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_ALPHA_BLEND

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_ALPHA_TO_COVERAGE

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

### RENDER_STATE_DEPTH_COMPARE_HI

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_DEPTH_EQUAL

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_DEPTH_GREATER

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

### RENDER_STATE_FRONT_FACE_CW

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Flips triangle winding to clockwise (`frontFace: 'cw'`) for mirrored/reflected transforms.

### RENDER_STATE_HAS_STENCIL_REF

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Planner metadata flag indicating bits 16..23 carry a per-material stencil reference (`0..255`).

### RENDER_STATE_MULTIPLICATIVE_BLEND

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_PREMULTIPLIED_BLEND

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_SEEDED_EQUAL

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Planner metadata flag on MaterialMeta for EZPMM seeded-depth `Equal` promotion.

### RENDER_STATE_STENCIL_REF_MASK

- **Kind**: `const`
- **Signature**: `number`

### RENDER_STATE_STENCIL_REF_SHIFT

- **Kind**: `const`
- **Signature**: `16`

### RenderKernelExecutionTarget

- **Kind**: `interface`
- **Signature**: `interface RenderKernelExecutionTarget { backendKind; assets?; supportsCompute?; supportsScene4Bgl?; supportsForwardExtras?; supportsExtendedLighting?; supportsDepth32FloatStencil8?; supportsRg11b10ufloatRenderable?, … (+41) }`
- **Summary**: Minimal cross-backend kernel execution surface shared by WebGPU/Dawn and Browser WebGL2 WASM closure (`WasmWgpuRenderKernel`), and Desktop Native (`NativeRenderKernel`).

### RenderObjectId

- **Kind**: `type`
- **Signature**: `type RenderObjectId = number & { readonly __kernelBrand: 'RenderObjectId' }`

### resolveBloomPrefilterInput

- **Kind**: `function`
- **Signature**: `(outputWidth: number, outputHeight: number, hasPostSceneColorHalf: boolean) => BloomPrefilterInputExtent`
- **Summary**: Compute input extent and texel size for `bloom-prefilter`.

### resolveBloomQualityLevel

- **Kind**: `function`
- **Signature**: `(quality: number | undefined) => BloomQualityLevel`
- **Summary**: Clamp/map authored `Camera.bloomQuality` into the closed `[3, 4, 5]` mip-count contract.

### resolveClusterCameraNearFar

- **Kind**: `function`
- **Signature**: `(camera: Pick<KernelStandardCameraInput, "near" | "far" | "proj" | "projection">) => readonly [number, number]`
- **Summary**: Extract camera near/far planes supporting both UE5 Reverse-Z and Standard-Z, perspective and ortho.

### resolveCompanionPassList

- **Kind**: `function`
- **Signature**: `(input: StandardMaterialShaderBuildInput, key: StandardMaterialProgramKey, hasDeformVertex: boolean, hasFinishSurface: boolean) => { readonly requiresMaskedPrepass: boolean; readonly companionPasses:…`

### ResolvedMaterialGroup1Plan

- **Kind**: `interface`
- **Signature**: `interface ResolvedMaterialGroup1Plan { tierIndex; activeSlots; customMaterialLayout; kernelCustomMaterialLayout; samplerBindingBySlot; samplerIdentBySlot; textureBindingBySlot; uvRecordIndexBySlot, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `tierIndex` | yes | `0 \| 1` |
| `activeSlots` | yes | `readonly number[]` |
| `customMaterialLayout` | yes | `readonly ExtendedCustomMaterialLayoutEntry[]` |
| `kernelCustomMaterialLayout` | yes | `readonly ExtendedCustomMaterialLayoutEntry[]` |
| `samplerBindingBySlot` | yes | `ReadonlyMap<number, number>` |
| `samplerIdentBySlot` | yes | `ReadonlyMap<number, string>` |
| `textureBindingBySlot` | yes | `ReadonlyMap<number, number>` |
| `uvRecordIndexBySlot` | yes | `ReadonlyMap<number, number>` |
| `uniqueSamplers` | yes | `readonly KernelSamplerDesc[]` |
| `fragmentTextureCount` | yes | `number` |
| `fragmentSamplerCount` | yes | `number` |
| `vertexTextureCount` | yes | `number` |
| `totalUboFloats` | yes | `number` |

### resolveDofSceneExtent

- **Kind**: `function`
- **Signature**: `(surfaceWidth: number, surfaceHeight: number, renderScale: number | undefined) => { readonly width: number; readonly height: number; }`

### resolveForwardShadowAdmission

- **Kind**: `function`
- **Signature**: `(input: ForwardShadowAdmissionInput) => ForwardShadowAdmission`
- **Summary**: Authoritative Route A (`forward-directional-shadow`) admission gate matching `9f09ae2490~1:packages/render/src/pipeline/forward-shadow-admission.ts`.

### resolveKernelViewHzbMipLimit

- **Kind**: `function`
- **Signature**: `(input: KernelHzbMipBudgetInput) => number | undefined`
- **Summary**: Resolves the explicit `mipLevelLimit` budget for the single shared per-view HZB: - Deferred SSR / Occlusion Culling / Volumetric Fog: `undefined` (full chain) - Forward Inline SSR: `6` - Deferred GTAO

### resolveMaterialGroup1Plan

- **Kind**: `function`
- **Signature**: `(input: StandardMaterialShaderBuildInput, key: StandardMaterialProgramKey) => ResolvedMaterialGroup1Plan`

### resolveOitWeightFormat

- **Kind**: `function`
- **Signature**: `(r16floatRenderable?: boolean) => OitWeightFormat`
- **Summary**: Resolves the authoritative `oit-weight` render target format: `r16float` when renderable, falling back cleanly to `rgba16float` when `!r16floatRenderable`.

### resolvePassLayoutFamilyId

- **Kind**: `function`
- **Signature**: `(stage: StandardMaterialShaderPass) => number`

### resolveRenderScaledExtent

- **Kind**: `function`
- **Signature**: `(surfaceWidth: number, surfaceHeight: number, renderScale: number | undefined) => { readonly width: number; readonly height: number; }`
- **Summary**: Derives the aligned DRS internal resolution matching `packages/render/src/pipeline/render-extent.ts` (`AXIS_ALIGNMENT = 8`), so scene color, depth, velocity, DoF, jitter, and TSR share one exact latti

### resolveStandardMaterialSlotIndex

- **Kind**: `function`
- **Signature**: `(slot: string | number) => number | undefined`

### resolveStandardMaterialTextureTier

- **Kind**: `function`
- **Signature**: `(textureMask: number, reusesOcclusionFromMR?: boolean) => StandardMaterialTierResolution`

### resolveTypedShadowArrayShapes

- **Kind**: `function`
- **Signature**: `(req: TypedShadowArrayShapeRequest) => TypedShadowArrayShapes`
- **Summary**: Resolves exact array layer counts for CSM `2d-array`, Spot `2d-array`, and lazy Point `cube-array`.

### resolveWaveETier1CustomBindings

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, plan: ResolvedMaterialGroup1Plan, fallbackTextures: { readonly defaultWhiteTexture: TextureId; readonly defaultFlatNormalTexture: TextureId; readonly defaultLutTe…`

### Result

- **Kind**: `type`
- **Signature**: `type Result = ResultOk<T> | ResultErr<E>`
- **Summary**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### RhiAdapterInfo

- **Kind**: `value`
- **Signature**: `any`

### RhiAssetNotRegisteredDetail

- **Kind**: `value`
- **Signature**: `any`

### RhiCanvasSurfaceDescriptorFacts

- **Kind**: `value`
- **Signature**: `any`

### RhiCanvasSurfacePresentationProof

- **Kind**: `value`
- **Signature**: `any`

### RhiCanvasTarget

- **Kind**: `value`
- **Signature**: `any`

### RhiCapabilityStatus

- **Kind**: `value`
- **Signature**: `any`

### RhiCaps

- **Kind**: `value`
- **Signature**: `any`

### RhiDeviceFacts

- **Kind**: `value`
- **Signature**: `any`

### RhiError

- **Kind**: `value`
- **Signature**: `any`

### RhiErrorCode

- **Kind**: `value`
- **Signature**: `any`

### RhiErrorDetail

- **Kind**: `value`
- **Signature**: `any`

### RhiFeatures

- **Kind**: `value`
- **Signature**: `any`

### RhiLimits

- **Kind**: `value`
- **Signature**: `any`

### RhiMultiLightDetail

- **Kind**: `value`
- **Signature**: `any`

### RhiRayQueryCaps

- **Kind**: `value`
- **Signature**: `any`

### RhiRayQueryLimits

- **Kind**: `value`
- **Signature**: `any`

### RhiRayQueryUnsupportedReason

- **Kind**: `value`
- **Signature**: `any`

### RhiShaderCompileDetail

- **Kind**: `value`
- **Signature**: `any`

### RhiTextureFormatCapabilityReceipt

- **Kind**: `value`
- **Signature**: `any`

### RhiTextureFormatCapabilityUnavailableDetail

- **Kind**: `value`
- **Signature**: `any`

### RhiTextureFormatProbeEvidence

- **Kind**: `value`
- **Signature**: `any`

### RhiTextureFormatProbeStage

- **Kind**: `value`
- **Signature**: `any`

### RhiTextureFormatProbeStageReceipt

- **Kind**: `value`
- **Signature**: `any`

### RhiTextureFormatProbeVerdict

- **Kind**: `value`
- **Signature**: `any`

### RhiTextureFormatProfile

- **Kind**: `value`
- **Signature**: `any`

### RhiWebgpuRuntimeCause

- **Kind**: `value`
- **Signature**: `any`

### RhiWebgpuRuntimeDetail

- **Kind**: `value`
- **Signature**: `any`

### SamplerId

- **Kind**: `type`
- **Signature**: `type SamplerId = number & { readonly __kernelBrand: 'SamplerId' }`

### sanitizeDofDepthRange

- **Kind**: `function`
- **Signature**: `(near: number, far: number) => readonly [number, number]`
- **Summary**: Sanitizes camera `[near, far]` for Reverse-Z `linearDepth()` in `depth-of-field.wgsl` (including infinite Reverse-Z projections where `far` is `Infinity`, `<= near`, or so large that `Math.fround(near

### SCENE_COVERAGE_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"sceneCoverage"`

### SCENE_DELTA_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `64`

### SCENE_DELTA_MAGIC

- **Kind**: `const`
- **Signature**: `1180191537`

### SCENE_DELTA_VERSION

- **Kind**: `const`
- **Signature**: `2`

### SCENE_EXTRA_SLOT_BACKDROP

- **Kind**: `const`
- **Signature**: `2`

### SCENE_EXTRA_SLOT_ENV

- **Kind**: `const`
- **Signature**: `1`

### SCENE_EXTRA_SLOT_HZB

- **Kind**: `const`
- **Signature**: `3`

### SCENE_EXTRA_SLOT_PLANAR_REFLECTION

- **Kind**: `const`
- **Signature**: `8`

### SCENE_EXTRA_SLOT_SHADOW_CSM

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Canonical `extraBindings` texture slot assignments for `LAYOUT_FAMILY_SCENE_4BGL` Group 2 overrides.

### SCENE_EXTRA_SLOT_SHADOW_POINT

- **Kind**: `const`
- **Signature**: `7`

### SCENE_EXTRA_SLOT_SHADOW_SPOT

- **Kind**: `const`
- **Signature**: `6`

### SCENE_EXTRA_SLOT_SSAO_MASK

- **Kind**: `const`
- **Signature**: `5`

### SCENE_EXTRA_SLOT_SSR_HISTORY

- **Kind**: `const`
- **Signature**: `4`

### SCENE_SECONDARY_REACTIVITY_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"secondaryReactivity"`

### SCENE_TEMPORAL_MSAA_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"msaaTemporal"`

### SCENE_VELOCITY_DEPTH_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"sceneVelocityDepth"`

### SCENE_VELOCITY_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"sceneVelocity"`

### SCENE_VELOCITY_VIEW_BYTES

- **Kind**: `const`
- **Signature**: `1408`
- **Summary**: Matches `struct View` in `packages/shader/src/common.wgsl` (without optional light-function tail).

### SceneDeltaWriter

- **Kind**: `class`
- **Signature**: `class SceneDeltaWriter { bindExternal(), reset(), ensureCapacity(), upsertObjects(), removeObjects(), setTransformRows(), setDrawParamRows(), setInstanceParams() }`
- **Summary**: Reusable zero-allocation FXK1 binary writer.

### SceneInstancedBatchInput

- **Kind**: `interface`
- **Signature**: `interface SceneInstancedBatchInput { objectId; instanceCount; paramY?; paramZ?; flags?; matrices?; colors? }`
- **Summary**: Packed per-object GPU instanced batch payload (`OP_SET_INSTANCES = 0x0A`).

| Member | Required | Type |
|---|---|---|
| `objectId` | yes | `RenderObjectId` |
| `instanceCount` | yes | `number` |
| `paramY` | no | `number \| undefined` |
| `paramZ` | no | `number \| undefined` |
| `flags` | no | `number \| undefined` |
| `matrices` | no | `ArrayLike<number> \| undefined` |
| `colors` | no | `ArrayLike<number> \| undefined` |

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

### SceneSlabSet

- **Kind**: `class`
- **Signature**: `class SceneSlabSet { ensureMetaCapacity(), allocTransformSlot(), freeTransformSlot(), bindSlotObject(), setParent(), setLocalTrs(), computeSlotDepth(), bucketSortTopoOrder() }`
- **Summary**: Unified 4-table SceneSlabSet matching Rust `kernel-core::slab::SceneSlabs`.

### SceneTransformRow

- **Kind**: `interface`
- **Signature**: `interface SceneTransformRow { objectId; world; offset }`

| Member | Required | Type |
|---|---|---|
| `objectId` | yes | `RenderObjectId` |
| `world` | yes | `T` |
| `offset` | yes | `number` |

### SceneVelocityDrawItem

- **Kind**: `interface`
- **Signature**: `interface SceneVelocityDrawItem { meshId?; vertexBuf?; vertexCount; indexBuf; indexCount; firstIndex?; isUint32; currModel, … (+21) }`

| Member | Required | Type |
|---|---|---|
| `meshId` | no | `MeshId \| undefined` |
| `vertexBuf` | no | `BufferId \| undefined` |
| `vertexCount` | yes | `number` |
| `indexBuf` | yes | `BufferId \| undefined` |
| `indexCount` | yes | `number` |
| `firstIndex` | no | `number \| undefined` |
| `isUint32` | yes | `boolean` |
| `currModel` | yes | `Float32Array` |
| `prevModel` | yes | `Float32Array` |
| `writeVelocity` | yes | `boolean` |
| `motionValid` | yes | `boolean` |
| `reactive` | yes | `number` |
| `instanceCount` | no | `number \| undefined` |
| `useIndirect` | no | `boolean \| undefined` |
| `instanceBuf` | no | `BufferId \| undefined` |
| `currJointsBuf` | no | `BufferId \| undefined` |
| `prevJointsBuf` | no | `BufferId \| undefined` |
| `jointCount` | no | `number \| undefined` |
| `alphaCutoff` | no | `number \| undefined` |
| `alphaTextureId` | no | `TextureId \| undefined` |
| `alphaMaskTextureId` | no | `TextureId \| undefined` |
| `alphaTextureChannel` | no | `number \| undefined` |
| `alphaSamplerId` | no | `SamplerId \| undefined` |
| `baseColorAlpha` | no | `number \| undefined` |
| `uvTransform` | no | `readonly [number, number, number, number, number, number] \| undefined` |
| `flipY` | no | `boolean \| undefined` |
| `cullMode` | no | `GPUCullMode \| undefined` |
| `maskedVertexBuf` | no | `BufferId \| undefined` |
| `renderLayers` | no | `number \| undefined` |

### SceneVelocityKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface SceneVelocityKernelFeatureHandle { feature; setDraws; setActive; isActive; setEmitCoverage; hasReactiveDraws; resetHistory; getVelocityViewBytes, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setDraws` | yes | `(draws: readonly SceneVelocityDrawItem[], useIndirect?: boolean) => void` |
| `setActive` | yes | `(active: boolean) => boolean` |
| `isActive` | yes | `() => boolean` |
| `setEmitCoverage` | yes | `(emit: boolean) => boolean` |
| `hasReactiveDraws` | yes | `() => boolean` |
| `resetHistory` | yes | `() => void` |
| `getVelocityViewBytes` | yes | `() => Uint8Array` |
| `isHistoryValid` | yes | `() => boolean` |
| `dispose` | yes | `() => void` |

### SceneVelocityKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface SceneVelocityKernelFeatureOptions { supportsCompute? }`

| Member | Required | Type |
|---|---|---|
| `supportsCompute` | no | `boolean \| undefined` |

### SCREEN_TO_SHADOW_UBO_BYTES

- **Kind**: `const`
- **Signature**: `number`

### SCREEN_TO_SHADOW_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Exact 880-byte authoritative `ScreenToShadow` UBO (`(4 + 4 + 4) * 16 + 28 = 220` floats).

### ScreenToShadowCascadeInput

- **Kind**: `interface`
- **Signature**: `interface ScreenToShadowCascadeInput { lightViewProj; splitPlanes; cascadeCount; cascadeBlend }`

| Member | Required | Type |
|---|---|---|
| `lightViewProj` | yes | `readonly Float32Array[]` |
| `splitPlanes` | yes | `ArrayLike<number>` |
| `cascadeCount` | yes | `number` |
| `cascadeBlend` | yes | `number` |

### ScreenToShadowPacker

- **Kind**: `class`
- **Signature**: `class ScreenToShadowPacker { update(), farDepth() }`
- **Summary**: Zero-allocation per-view packer for the 880-byte `ScreenToShadow` UBO and spot volume bounds.

### ScreenToShadowPackInput

- **Kind**: `interface`
- **Signature**: `interface ScreenToShadowPackInput { projection; worldToClip; clipToWorld?; cascades?; spots?; sunSize; spotSize; spotFades?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `projection` | yes | `ArrayLike<number>` |
| `worldToClip` | yes | `Float32Array` |
| `clipToWorld` | no | `Float32Array \| undefined` |
| `cascades` | no | `ScreenToShadowCascadeInput \| undefined` |
| `spots` | no | `readonly ScreenToShadowSpotInput[] \| undefined` |
| `sunSize` | yes | `number` |
| `spotSize` | yes | `number` |
| `spotFades` | no | `\| readonly { readonly shadowAtlasTile: number; readonly fade: number }[] \| undefined` |
| `pointFades` | no | `\| readonly { readonly shadowAtlasLayer: number; readonly fade: number }[] \| undefined` |
| `hasDirectional` | yes | `boolean` |
| `hasContact` | yes | `boolean` |
| `temporalFrameIndex` | yes | `number` |
| `aoSource` | yes | `ForwardShadowAoSource` |

### ScreenToShadowSpotInput

- **Kind**: `interface`
- **Signature**: `interface ScreenToShadowSpotInput { shadowAtlasTile; lightViewProj; authoredShadowMatrix? }`

| Member | Required | Type |
|---|---|---|
| `shadowAtlasTile` | yes | `number` |
| `lightViewProj` | yes | `Float32Array` |
| `authoredShadowMatrix` | no | `boolean \| undefined` |

### selectDirectionalDepthCompare

- **Kind**: `function`
- **Signature**: `(drawFullscreen: boolean) => "always" | "less-equal"`

### selectDirectionalWriteMask

- **Kind**: `function`
- **Signature**: `(format: "r8unorm" | "rgba8unorm") => number`

### selectPunctualCullMode

- **Kind**: `function`
- **Signature**: `(volume: "front" | "back" | undefined, reflected: boolean) => "front" | "back" | "none"`

### selectPunctualDepthCompare

- **Kind**: `function`
- **Signature**: `(volume: "front" | "back" | undefined) => "always" | "greater-equal"`

### selectPunctualWriteMask

- **Kind**: `function`
- **Signature**: `(channel: number) => number`

### ShaderProgramId

- **Kind**: `type`
- **Signature**: `type ShaderProgramId = number & { readonly __kernelBrand: 'ShaderProgramId' }`

### ShadowCacheEvaluateInput

- **Kind**: `interface`
- **Signature**: `interface ShadowCacheEvaluateInput { hasShadowLight; shadowLightIdx; dirCascadeCount; slotCount; atlasWidth; atlasHeight; atlasValid; atlasRenderedOnce, … (+15) }`

| Member | Required | Type |
|---|---|---|
| `hasShadowLight` | yes | `boolean` |
| `shadowLightIdx` | yes | `number` |
| `dirCascadeCount` | yes | `number` |
| `slotCount` | yes | `number` |
| `atlasWidth` | yes | `number` |
| `atlasHeight` | yes | `number` |
| `atlasValid` | yes | `boolean` |
| `atlasRenderedOnce` | yes | `boolean` |
| `staticAtlasValid` | yes | `boolean` |
| `cascadeVps` | yes | `readonly Float32Array[]` |
| `cascadeLayerMasks` | yes | `Uint32Array` |
| `externalRev` | yes | `number \| undefined` |
| `internalRev` | yes | `number` |
| `skipShadowRender` | yes | `boolean` |
| `allowStaticCache` | yes | `boolean` |
| `staggerCascades` | yes | `boolean` |
| `hasFeatureShadowDraws` | yes | `boolean` |
| `staticCasterCount` | yes | `number` |
| `dynamicCasterCount` | yes | `number` |
| `staticChanges` | yes | `ChangedShadowBoundsTracker` |
| `dynamicChanges` | yes | `ChangedShadowBoundsTracker` |
| `staticBudgetBytes` | yes | `number` |
| `staticSettleFrames` | no | `number \| undefined` |

### ShadowCacheEvaluation

- **Kind**: `interface`
- **Signature**: `interface ShadowCacheEvaluation { dirtySlotMask; staticDirtySlotMask; useStaticLayer; renderShadowPass; clearFullAtlas; clearFullStaticAtlas; staticAtlasBytes; slotReasons }`

| Member | Required | Type |
|---|---|---|
| `dirtySlotMask` | yes | `number` |
| `staticDirtySlotMask` | yes | `number` |
| `useStaticLayer` | yes | `boolean` |
| `renderShadowPass` | yes | `boolean` |
| `clearFullAtlas` | yes | `boolean` |
| `clearFullStaticAtlas` | yes | `boolean` |
| `staticAtlasBytes` | yes | `number` |
| `slotReasons` | yes | `readonly (ShadowViewInvalidationReason \| undefined)[]` |

### ShadowCacheInspection

- **Kind**: `interface`
- **Signature**: `interface ShadowCacheInspection { totalDecisions; totalHits; totalRebuilds; staticLayerHits; staticLayerRebuilds; skippedSlots; useStaticLayer; staticAtlasBytes, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `totalDecisions` | yes | `number` |
| `totalHits` | yes | `number` |
| `totalRebuilds` | yes | `number` |
| `staticLayerHits` | yes | `number` |
| `staticLayerRebuilds` | yes | `number` |
| `skippedSlots` | yes | `number` |
| `useStaticLayer` | yes | `boolean` |
| `staticAtlasBytes` | yes | `number` |
| `staticBudgetBytes` | yes | `number` |
| `cadenceFrame` | yes | `number` |
| `slots` | yes | `readonly { readonly slot: number; readonly cache: 'hit' \| 'miss'; readonly invalidationReason?: Sha…` |

### ShadowSlotStatistics

- **Kind**: `interface`
- **Signature**: `interface ShadowSlotStatistics { decisions; hits; rebuilds; invalidations }`

| Member | Required | Type |
|---|---|---|
| `decisions` | yes | `number` |
| `hits` | yes | `number` |
| `rebuilds` | yes | `number` |
| `invalidations` | yes | `Readonly<Partial<Record<ShadowViewInvalidationReason, number>>>` |

### shadowViewFade

- **Kind**: `function`
- **Signature**: `(radiusPx: number, kind: "point" | "spot") => number`
- **Summary**: UE view-size fade for punctual shadows (`resolution <= 32 -> 0`, `>= 64 -> 1`, quartic root transition).

### ShadowViewInvalidationReason

- **Kind**: `type`
- **Signature**: `type ShadowViewInvalidationReason = | 'first-publication' | 'configuration-changed' | 'source-changed' | 'content-changed' | 'view-changed' | 'feature-draws' | 'uncached'`

### SHARED_VIEW_HZB_CLOSEST_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"hzb-closest"`
- **Summary**: Targets extra key for the optional per-view closest HZB texture.

### SHARED_VIEW_HZB_CLOSEST_PLAN_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"hzb-closest-plan"`
- **Summary**: Targets extra key for the authoritative `KernelDepthPyramidPlan` paired with `hzb-closest`.

### SHARED_VIEW_HZB_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"hzb"`
- **Summary**: Targets extra key for the shared per-view furthest HZB texture.

### SHARED_VIEW_HZB_PLAN_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"hzbPlan"`
- **Summary**: Targets extra key for the authoritative `KernelDepthPyramidPlan` paired with `hzb`.

### SLAB_CHUNK_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Universal chunked NativeSlab pool for O(N) high-frequency numeric tables.

### SlabTransformFlushTarget

- **Kind**: `interface`
- **Signature**: `interface SlabTransformFlushTarget { setTransforms }`

| Member | Required | Type |
|---|---|---|
| `setTransforms` | yes | `(objectIds: Uint32Array, matrices: Float32Array, count: number) => void` |

### SlotLookupError

- **Kind**: `type`
- **Signature**: `type SlotLookupError = 'invalid' | 'stale' | 'destroyed' | 'capacity'`

### SMAA_AREA_HEIGHT

- **Kind**: `const`
- **Signature**: `80`

### SMAA_AREA_WIDTH

- **Kind**: `const`
- **Signature**: `80`

### SMAA_BLEND_ENCODE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SMAA_BLEND_PASS

- **Kind**: `const`
- **Signature**: `"smaa-blend"`

### SMAA_BLEND_PASS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SMAA_DEFER_BLEND_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"smaa-defer-blend"`
- **Summary**: Extras signal set by `standard-graph.ts` when `standard-output-v2` owns `smaa-blend`.

### SMAA_EDGES_PASS

- **Kind**: `const`
- **Signature**: `"smaa-edges"`

### SMAA_EDGES_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority SMAA 1x Medium edge, weight, and neighborhood-blend WGSL passes.

### SMAA_FORCE_INLINE_BLEND_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"smaa-force-inline-blend"`
- **Summary**: Extras signal set by `standard-output-v2` when barrel-distortion or LDR readback requires inline `smaa-blend`.

### SMAA_SEARCH_HEIGHT

- **Kind**: `const`
- **Signature**: `33`

### SMAA_SEARCH_WIDTH

- **Kind**: `const`
- **Signature**: `66`

### SMAA_WEIGHTS_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"smaa-weights"`
- **Summary**: Frozen cross-stream extras key published by SMAA on the linear-LDR seam for `fs_smaa_encode`.

### SMAA_WEIGHTS_PASS

- **Kind**: `const`
- **Signature**: `"smaa-weights"`

### SMAA_WEIGHTS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SmaaGpuResources

- **Kind**: `interface`
- **Signature**: `interface SmaaGpuResources { areaTexture; searchTexture; linearSampler; edgesShader; weightsShader; blendShader; linearBlendShader; encodeBlendShader, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `areaTexture` | yes | `TextureId` |
| `searchTexture` | yes | `TextureId` |
| `linearSampler` | yes | `SamplerId` |
| `edgesShader` | yes | `ShaderProgramId` |
| `weightsShader` | yes | `ShaderProgramId` |
| `blendShader` | yes | `ShaderProgramId` |
| `linearBlendShader` | yes | `ShaderProgramId` |
| `encodeBlendShader` | yes | `ShaderProgramId` |
| `outputFormat` | yes | `GPUTextureFormat` |
| `linearLdrFormat` | yes | `GPUTextureFormat` |
| `ensureBlendShader` | yes | `() => Result<ShaderProgramId, KernelError>` |
| `ensureLinearBlendShader` | yes | `() => Result<ShaderProgramId, KernelError>` |
| `ensureEncodeBlendShader` | yes | `() => Result<ShaderProgramId, KernelError>` |
| `dispose` | yes | `() => void` |

### SmaaGpuResourcesOptions

- **Kind**: `interface`
- **Signature**: `interface SmaaGpuResourcesOptions { deferBlend? }`

| Member | Required | Type |
|---|---|---|
| `deferBlend` | no | `boolean \| undefined` |

### SmaaKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface SmaaKernelFeatureHandle { feature; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | yes | `() => void` |

### SmaaKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface SmaaKernelFeatureOptions { name?; stage?; outputFormat?; linearLdrFormat?; rgba16floatRenderable?; deferBlendToStandardOutput?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `outputFormat` | no | `GPUTextureFormat \| undefined` |
| `linearLdrFormat` | no | `GPUTextureFormat \| undefined` |
| `rgba16floatRenderable` | no | `boolean \| undefined` |
| `deferBlendToStandardOutput` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### SORT_BACK_TO_FRONT

- **Kind**: `const`
- **Signature**: `2`

### SORT_CONFIG_ENTITY_ORDER_FIRST

- **Kind**: `const`
- **Signature**: `number`

### SORT_FRONT_TO_BACK

- **Kind**: `const`
- **Signature**: `1`

### SORT_MATERIAL_PSO

- **Kind**: `const`
- **Signature**: `3`

### SORT_NONE

- **Kind**: `const`
- **Signature**: `0`

### SRP_ORDER

- **Kind**: `const`
- **Signature**: `{ readonly SHADOW: 100; readonly PREPASS: 150; readonly OPAQUE: 200; readonly SKY: 250; readonly LIGHTING: 300; readonly TRANSPARENT: 400; readonly VOLUMETRIC: 450; readonly POST: 600; readonly TONEM…`

### SrpFrameContext

- **Kind**: `interface`
- **Signature**: `interface SrpFrameContext { pipelineKind; width; height; frameIndex; elapsedSeconds; resources; graph }`

| Member | Required | Type |
|---|---|---|
| `pipelineKind` | yes | `SrpPipelineKind` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `frameIndex` | yes | `number` |
| `elapsedSeconds` | yes | `number` |
| `resources` | yes | `FrameResourceSlots` |
| `graph` | yes | `TGraph` |

### SrpGraphSink

- **Kind**: `interface`
- **Signature**: `interface SrpGraphSink { addPass }`

| Member | Required | Type |
|---|---|---|
| `addPass` | yes | `(pass: SrpPassRecord) => void` |

### SrpPassRecord

- **Kind**: `interface`
- **Signature**: `interface SrpPassRecord { id; featureId; reads; writes; execute? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `featureId` | yes | `string` |
| `reads` | yes | `readonly string[]` |
| `writes` | yes | `readonly string[]` |
| `execute` | no | `(() => void) \| undefined` |

### SrpPipelineComposer

- **Kind**: `class`
- **Signature**: `class SrpPipelineComposer { register(), unregister(), listFeatures(), recordFrame(), dispose() }`
- **Summary**: Composes an ordered, immutable SRP pipeline from independent features.

### SrpPipelineKind

- **Kind**: `type`
- **Signature**: `type SrpPipelineKind = 'mobile-1pass-forward' | 'desktop-forward' | 'deferred'`
- **Summary**: Unity-SRP-style pluggable RenderPipeline & RenderFeature contract.

### SrpRenderFeature

- **Kind**: `interface`
- **Signature**: `interface SrpRenderFeature { id; order; isEnabled?; setup; dispose? }`
- **Summary**: Pluggable SRP feature contract (Sky, GTAO, SSR, Fog, TSR, Bloom, Water, Cloud, NativeUI, or Three.js PostProcessing).

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `order` | yes | `number` |
| `isEnabled` | no | `((ctx: Readonly<SrpFrameContext<TGraph>>) => boolean) \| undefined` |
| `setup` | yes | `(ctx: SrpFrameContext<TGraph>) => void` |
| `dispose` | no | `(() => void) \| undefined` |

### SSGI_AO_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"ssgiAo"`

### SSGI_GI_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"ssgiGi"`

### SSGI_TEMPORAL_UNIFORM_FLOATS

- **Kind**: `const`
- **Signature**: `40`

### SSGI_TRACE_UNIFORM_FLOATS

- **Kind**: `const`
- **Signature**: `48`

### SsgiGpuResources

- **Kind**: `interface`
- **Signature**: `interface SsgiGpuResources { sampler; traceSingleShader; traceMsaaShader; traceSingleHzbShader; traceMsaaHzbShader; temporalSingleShader; temporalMsaaShader; applyShader, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `sampler` | yes | `SamplerId` |
| `traceSingleShader` | yes | `ShaderProgramId` |
| `traceMsaaShader` | yes | `ShaderProgramId` |
| `traceSingleHzbShader` | yes | `ShaderProgramId` |
| `traceMsaaHzbShader` | yes | `ShaderProgramId` |
| `temporalSingleShader` | yes | `ShaderProgramId` |
| `temporalMsaaShader` | yes | `ShaderProgramId` |
| `applyShader` | yes | `ShaderProgramId` |
| `aoFormat` | yes | `GPUTextureFormat` |
| `giFormat` | yes | `GPUTextureFormat` |
| `hdrFormat` | yes | `GPUTextureFormat` |
| `dispose` | yes | `() => void` |

### SsgiHzbMode

- **Kind**: `type`
- **Signature**: `type SsgiHzbMode = 'off' | 'linear-view' | 'device-depth'`

### SsgiKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface SsgiKernelFeatureHandle { feature; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | yes | `() => void` |

### SsgiKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface SsgiKernelFeatureOptions { name?; stage?; aoFormat?; giFormat?; hdrFormat?; aoStrength?; giStrength?; multiBounce?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `aoFormat` | no | `GPUTextureFormat \| undefined` |
| `giFormat` | no | `GPUTextureFormat \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `aoStrength` | no | `number \| undefined` |
| `giStrength` | no | `number \| undefined` |
| `multiBounce` | no | `boolean \| undefined` |
| `applyMode` | no | `'ao-and-gi' \| 'outputs-only' \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### SsgiPassConfig

- **Kind**: `interface`
- **Signature**: `interface SsgiPassConfig { sliceCount?; stepCount?; radius?; expFactor?; thickness?; backfaceLighting?; aoIntensity?; giIntensity?, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `sliceCount` | no | `number \| undefined` |
| `stepCount` | no | `number \| undefined` |
| `radius` | no | `number \| undefined` |
| `expFactor` | no | `number \| undefined` |
| `thickness` | no | `number \| undefined` |
| `backfaceLighting` | no | `number \| undefined` |
| `aoIntensity` | no | `number \| undefined` |
| `giIntensity` | no | `number \| undefined` |
| `useScreenSpaceSampling` | no | `boolean \| undefined` |
| `useLinearThickness` | no | `boolean \| undefined` |
| `useTemporalFiltering` | no | `boolean \| undefined` |
| `temporalBlend` | no | `number \| undefined` |
| `varianceGamma` | no | `number \| undefined` |
| `scale` | no | `number \| undefined` |
| `normalEncoding` | no | `GtaoNormalEncoding \| undefined` |
| `hzbMode` | no | `SsgiHzbMode \| undefined` |
| `hzbMaxMip` | no | `number \| undefined` |
| `hzbMipBias` | no | `number \| undefined` |
| `maxLumaClamp` | no | `number \| undefined` |
| `cameraFovDeg` | no | `number \| undefined` |
| `cameraFar` | no | `number \| undefined` |

### SsgiTraceUniformInput

- **Kind**: `interface`
- **Signature**: `interface SsgiTraceUniformInput { proj?; view?; width; height; config?; normalEncodingOverride?; useGBufferNormal; useHzb, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `proj` | no | `Float32Array \| undefined` |
| `view` | no | `Float32Array \| undefined` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `config` | no | `SsgiPassConfig \| undefined` |
| `normalEncodingOverride` | no | `GtaoNormalEncoding \| undefined` |
| `useGBufferNormal` | yes | `boolean` |
| `useHzb` | yes | `boolean` |
| `frameIndex` | no | `number \| undefined` |
| `temporalDirection` | no | `number \| undefined` |
| `temporalOffset` | no | `number \| undefined` |

### SSR_COMPACT_COMPOSE_MATERIAL_BINDING

- **Kind**: `const`
- **Signature**: `7`
- **Summary**: Compact GBuffer B (`dielectricSpecular`) binding slot in `ssr-compose`.

### SSR_COMPACT_TRACE_MATERIAL_BINDING

- **Kind**: `const`
- **Signature**: `14`
- **Summary**: Compact GBuffer B (`dielectricSpecular`) binding slot in `ssr-trace`.

### SSR_COMPOSE_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Compact GBuffer native SSR compose WGSL (`fs_ssr_compose_compact`, `@binding(7)`).

### SSR_COMPOSE_FRAGMENT_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Compact GBuffer portable fragment SSR compose WGSL (`fs_ssr_compose_fragment_compact`, `@binding(6)` + `@binding(7)`).

### SSR_COMPOSE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Portable WebGL2 / fragment SSR compose WGSL (`vs_ssr_compose_fragment` / `fs_ssr_compose_fragment`, `@binding(6)`).

### SSR_FRAGMENT_COMPOSE_MIP_COUNT_BINDING

- **Kind**: `const`
- **Signature**: `6`
- **Summary**: Portable fragment `reflectionMipCount: uniform vec4<u32>` binding slot in `ssr-compose`.

### SSR_REFLECTION_MIP_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Portable WebGL2 / fragment SSR reflection mip WGSL (`ssr_reflection_mip_fragment`).

### SSR_SECONDARY_REACTIVITY_ALIAS_KEY

- **Kind**: `const`
- **Signature**: `"ssrSecondaryReactivity"`
- **Summary**: Alias targets extra key for SSR secondary reactivity consumed by Wave C TSR/TAA.

### SSR_SECONDARY_REACTIVITY_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"secondary-reactivity"`
- **Summary**: Canonical targets extra key for SSR secondary reactivity consumed by Wave C TSR/TAA.

### SSR_TEMPORAL_COMPACT_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Compact GBuffer compute SSR temporal WGSL (`standardSceneNormalLayout = 2u`).

### SSR_TEMPORAL_FRAGMENT_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Compact GBuffer portable fragment SSR temporal WGSL (`ssr_temporal_fragment`, 3 MRTs).

### SSR_TEMPORAL_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Portable WebGL2 / fragment SSR temporal WGSL (`ssr_temporal_fragment`, 3 MRTs).

### SSR_TRACE_COMPACT_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Compact GBuffer (`standard-gbuffer/4`) compute SSR trace WGSL (`ssr_trace_compact`, `@binding(14)`).

### SSR_TRACE_FRAGMENT_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Compact GBuffer portable fragment SSR trace WGSL (`ssr_trace_fragment_compact`, `@binding(14)`).

### SSR_TRACE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Portable WebGL2 / fragment SSR trace WGSL (`ssr_fullscreen` / `ssr_trace_fragment`, 2 MRTs).

### SsrKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface SsrKernelFeatureHandle { feature; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | yes | `() => void` |

### SsrKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface SsrKernelFeatureOptions { name?; stage?; mode?; hdrFormat?; maxDistance?; maxRoughness?; thickness?; intensity?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `mode` | no | `'inline-bridge' \| 'post-opaque' \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `maxDistance` | no | `number \| undefined` |
| `maxRoughness` | no | `number \| undefined` |
| `thickness` | no | `number \| undefined` |
| `intensity` | no | `number \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `supportsMsaaDepth` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### STANDARD_GBUFFER_COMPACT_PIPELINE_CONSTANTS

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly 64003: 2; }>`
- **Summary**: Compact Default GBuffer (`standard-gbuffer/4`) `@id(64003) standardSceneNormalLayout = 2u`.

### STANDARD_GBUFFER_V2_PIPELINE_CONSTANTS

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly 64003: 1; }>`
- **Summary**: Full GBuffer (`standard-gbuffer/2`) `@id(64003) standardSceneNormalLayout = 1u`.

### STANDARD_MATERIAL_CORE_TIER0_MASK

- **Kind**: `const`
- **Signature**: `31`

### STANDARD_MATERIAL_TEXTURE_SLOTS

- **Kind**: `const`
- **Signature**: `readonly ["baseColorTexture", "normalTexture", "metallicRoughnessTexture", "emissiveTexture", "occlusionTexture", "metallicTexture", "roughnessTexture", "alphaTexture", "bumpTexture", "displacementTe…`

### STANDARD_UV_TRANSFORM_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `48`

### STANDARD_UV_TRANSFORM_STRIDE_FLOATS

- **Kind**: `const`
- **Signature**: `12`

### STANDARD_VERTEX_LOCATIONS

- **Kind**: `const`
- **Signature**: `{ readonly position: 0; readonly normal: 1; readonly uv0: 2; readonly tangent: 3; readonly skinIndex: 4; readonly skinWeight: 5; readonly uv1: 6; readonly uv2: 7; readonly uv3: 8; readonly uv4: 9; re…`

### standardAoHzbLevels

- **Kind**: `function`
- **Signature**: `(input: { readonly renderPath?: "forward" | "deferred" | undefined; readonly aoMethod?: "ssao" | "gtao" | undefined; readonly aoQualityPermutation?: number | undefined; }) => number`
- **Summary**: Authoritative AO HZB mip level count matching `9f09ae2490~1:standard-view-hzb.ts:standardAoHzbLevels`.

### StandardMaterialProgramKey

- **Kind**: `interface`
- **Signature**: `interface StandardMaterialProgramKey { pass?; shadingModel; tier; tierIndex?; textureMask; lobeFlags; layerBits; featureBits?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `pass` | no | `string \| undefined` |
| `shadingModel` | yes | `KernelShadingModel` |
| `tier` | yes | `StandardMaterialTier` |
| `tierIndex` | no | `0 \| 1 \| undefined` |
| `textureMask` | yes | `number` |
| `lobeFlags` | yes | `number` |
| `layerBits` | yes | `number` |
| `featureBits` | no | `number \| undefined` |
| `alphaMode` | yes | `'opaque' \| 'mask' \| 'hash' \| 'blend'` |
| `skinned` | yes | `boolean` |
| `hasVertexColor` | yes | `boolean` |
| `tangentFrame32` | yes | `boolean` |
| `uvPairCount` | yes | `1 \| 2 \| 3 \| 4` |
| `maxUvChannel` | no | `number \| undefined` |
| `localClipPlaneCount` | yes | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` |

### StandardMaterialShaderBuildInput

- **Kind**: `interface`
- **Signature**: `interface StandardMaterialShaderBuildInput { pass?; shadingModel?; extendedMapSlots?; extendedMaps?; textureMask?; explicitTextureMaskOnly?; slotSamplers?; standardReusesOcclusionFromMR?, … (+47) }`

### StandardMaterialShaderPass

- **Kind**: `type`
- **Signature**: `type StandardMaterialShaderPass = | 'forward' | 'forward-screen-shadow' | 'deferred-gbuffer-full' | 'deferred-gbuffer-compact' | 'depth-prepass' | 'shadow-caster' | 'velocity'`

### StandardMaterialTextureSlot

- **Kind**: `const`
- **Signature**: `{ readonly baseColor: 0; readonly normal: 1; readonly metallicRoughness: 2; readonly emissive: 3; readonly occlusion: 4; readonly metallic: 5; readonly roughness: 6; readonly alpha: 7; readonly bump:…`

### StandardMaterialTextureSlotId

- **Kind**: `type`
- **Signature**: `type StandardMaterialTextureSlotId = (typeof StandardMaterialTextureSlot)[keyof typeof StandardMaterialTextureSlot]`

### StandardMaterialTier

- **Kind**: `type`
- **Signature**: `type StandardMaterialTier = 'tier0' | 'tier1'`

### StandardMaterialTierResolution

- **Kind**: `interface`
- **Signature**: `interface StandardMaterialTierResolution { tier; effectiveTextureMask; activeMaterialSlots; reusesOcclusionFromMetallicRoughness; uvTransformTailBytes }`

| Member | Required | Type |
|---|---|---|
| `tier` | yes | `StandardMaterialTier` |
| `effectiveTextureMask` | yes | `number` |
| `activeMaterialSlots` | yes | `readonly number[]` |
| `reusesOcclusionFromMetallicRoughness` | yes | `boolean` |
| `uvTransformTailBytes` | yes | `number` |

### StandardOitCompositePassInput

- **Kind**: `interface`
- **Signature**: `interface StandardOitCompositePassInput { passName?; accum; weight; targetColor; resolveColor?; compositeShader; when? }`

| Member | Required | Type |
|---|---|---|
| `passName` | no | `string \| undefined` |
| `accum` | yes | `KernelGraphTextureHandle` |
| `weight` | yes | `KernelGraphTextureHandle` |
| `targetColor` | yes | `KernelGraphTextureHandle` |
| `resolveColor` | no | `KernelGraphTextureHandle \| undefined` |
| `compositeShader` | yes | `ShaderProgramId \| ((frame: Frame) => ShaderProgramId \| undefined)` |
| `when` | no | `((frame: Frame) => boolean) \| undefined` |

### standardReusesOcclusionFromMR

- **Kind**: `function`
- **Signature**: `(candidate: OrmReuseCandidate) => boolean`

### StereoCompositeKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface StereoCompositeKernelFeatureHandle { feature; featureName; setParams; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `setParams` | yes | `(params: StereoCompositeRuntimeParams) => void` |
| `dispose` | yes | `() => void` |

### StereoCompositeKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface StereoCompositeKernelFeatureOptions { name?; stage?; outputFormat?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `outputFormat` | no | `GPUTextureFormat \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### StereoCompositeRuntimeParams

- **Kind**: `interface`
- **Signature**: `interface StereoCompositeRuntimeParams { active; leftEyeTextureId; rightEyeTextureId?; layout; swapEyes }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `leftEyeTextureId` | yes | `TextureId \| undefined` |
| `rightEyeTextureId` | no | `TextureId \| undefined` |
| `layout` | yes | `0 \| 1 \| 2` |
| `swapEyes` | yes | `boolean` |

### StereoEyeRect

- **Kind**: `interface`
- **Signature**: `interface StereoEyeRect { x; y; width; height }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |

### STORE_OP_DISCARD

- **Kind**: `const`
- **Signature**: `1`

### STORE_OP_STORE

- **Kind**: `const`
- **Signature**: `0`

### SUBSURFACE_COMPOSE_PASS_NAME

- **Kind**: `const`
- **Signature**: `"subsurface-compose"`

### SUBSURFACE_GBUFFER_COMPACT_PIPELINE_CONSTANTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<number, number>>`

### SUBSURFACE_GBUFFER_LAYOUT_OVERRIDE_ID

- **Kind**: `const`
- **Signature**: `64003`
- **Summary**: WGSL pipeline overridable constant ID for `standardSceneNormalLayout` (`1 = full v2`, `2 = compact v4`).

### SUBSURFACE_GBUFFER_V2_PIPELINE_CONSTANTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<number, number>>`

### SUBSURFACE_SCATTER_FEATURE_NAME

- **Kind**: `const`
- **Signature**: `"kernel.subsurface-scatter"`

### SubsurfaceScatterExtent

- **Kind**: `interface`
- **Signature**: `interface SubsurfaceScatterExtent { width; height }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |

### SubsurfaceScatterKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface SubsurfaceScatterKernelFeatureHandle { name; feature; featureName; setParams; dispose }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `setParams` | yes | `(params: SubsurfaceScatterRuntimeParams) => void` |
| `dispose` | yes | `() => void` |

### SubsurfaceScatterKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface SubsurfaceScatterKernelFeatureOptions { name?; stage?; hdrFormat?; compactGbuffer?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `compactGbuffer` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### SubsurfaceScatterRuntimeParams

- **Kind**: `interface`
- **Signature**: `interface SubsurfaceScatterRuntimeParams { active; quality?; compactProfiles?; radiusPx?; strength?; profileRgb?; depthThreshold? }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `quality` | no | `'low' \| 'high' \| undefined` |
| `compactProfiles` | no | `readonly number[] \| undefined` |
| `radiusPx` | no | `number \| undefined` |
| `strength` | no | `number \| undefined` |
| `profileRgb` | no | `readonly [number, number, number] \| undefined` |
| `depthThreshold` | no | `number \| undefined` |

### supportsTsrCapabilities

- **Kind**: `function`
- **Signature**: `(caps: TsrCapabilityInput) => boolean`
- **Summary**: True when the device supports either compute TSR or raster fallback TSR.

### supportsTsrRaster

- **Kind**: `function`
- **Signature**: `(caps: TsrRasterCapabilityInput) => boolean`
- **Summary**: Authoritative raster capability pre-check (`9f09ae2490~1:tsr/capabilities.ts`).

### SURFACE_EVAL_HOOK_MARKER

- **Kind**: `const`
- **Signature**: `"const FORGEAX_SURFACE_EVAL_HOOK_SENTINEL: u32 = 0u;"`
- **Summary**: Unified 3-BindGroup + `eval_surface()` Shader & Material Contract.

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

### SurfaceShaderDescriptor

- **Kind**: `interface`
- **Signature**: `interface SurfaceShaderDescriptor { key; evalSurfaceWgsl; evalVertexOffsetWgsl?; uniforms; textures; unlit?; toneMapped? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `evalSurfaceWgsl` | yes | `string` |
| `evalVertexOffsetWgsl` | no | `string` |
| `uniforms` | yes | `readonly SurfaceUniformBinding[]` |
| `textures` | yes | `readonly SurfaceTextureBinding[]` |
| `unlit` | no | `boolean` |
| `toneMapped` | no | `boolean` |

### SurfaceTextureBinding

- **Kind**: `interface`
- **Signature**: `interface SurfaceTextureBinding { name; textureBinding; samplerBinding; dimension? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `textureBinding` | yes | `number` |
| `samplerBinding` | yes | `number` |
| `dimension` | no | `'2d' \| '2d-array' \| 'cube' \| '3d'` |

### SurfaceUniformBinding

- **Kind**: `interface`
- **Signature**: `interface SurfaceUniformBinding { name; kind; byteOffset; dynamic? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `kind` | yes | `SurfaceUniformKind` |
| `byteOffset` | yes | `number` |
| `dynamic` | no | `boolean` |

### SurfaceUniformKind

- **Kind**: `type`
- **Signature**: `type SurfaceUniformKind = 'f32' | 'vec2' | 'vec3' | 'vec4' | 'mat4'`

### TaaKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface TaaKernelFeatureHandle { feature; resetHistory; setBlendFactor; setSceneVelocityProvider; getLastResetReason; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `resetHistory` | yes | `() => void` |
| `setBlendFactor` | yes | `(blend: number) => void` |
| `setSceneVelocityProvider` | yes | `(provider: (() => TaaSceneVelocitySource \| undefined) \| undefined) => void` |
| `getLastResetReason` | yes | `() => TemporalViewResetReason \| undefined` |
| `dispose` | yes | `() => void` |

### TaaKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface TaaKernelFeatureOptions { name?; stage?; hdrFormat?; historyPool?; blendFactor?; varianceClipGamma?; enabled?; sceneVelocityProvider? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `blendFactor` | no | `number \| undefined` |
| `varianceClipGamma` | no | `number \| undefined` |
| `enabled` | no | `boolean \| undefined` |
| `sceneVelocityProvider` | no | `(() => TaaSceneVelocitySource \| undefined) \| undefined` |

### TaaSceneVelocitySource

- **Kind**: `interface`
- **Signature**: `interface TaaSceneVelocitySource { getVelocityViewBytes; isHistoryValid }`

| Member | Required | Type |
|---|---|---|
| `getVelocityViewBytes` | yes | `() => Uint8Array` |
| `isHistoryValid` | yes | `() => boolean` |

### TEMP_TEXTURE_TAG_BIT

- **Kind**: `const`
- **Signature**: `2147483648`

### TemporalHistoryDesc

- **Kind**: `interface`
- **Signature**: `interface TemporalHistoryDesc { width; height; format; dimension?; depth?; mipLevelCount?; usage?; labelPrefix?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `TextureFormatCode \| GPUTextureFormat` |
| `dimension` | no | `'2d' \| '3d'` |
| `depth` | no | `number` |
| `mipLevelCount` | no | `number` |
| `usage` | no | `number` |
| `labelPrefix` | no | `string \| undefined` |
| `exactLabel` | no | `string \| undefined` |
| `seedZeros` | no | `boolean \| undefined` |

### TemporalHistoryPool

- **Kind**: `class`
- **Signature**: `class TemporalHistoryPool { scopedKey(), acquire(), peek(), advanceFrame(), invalidate(), invalidateView(), invalidateAll(), release() }`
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

### temporalMaterialTextureMipBias

- **Kind**: `function`
- **Signature**: `(renderScale: number) => number`
- **Summary**: Automatic view material texture mip bias (`9f09ae2490~1:temporal/view.ts:53-58`, UE 5.8.1 SceneVisibility.cpp:5336-5351 with Offset=-0.3, Min=-2, Quantization=1024): `-0.296875` at 100%, `-1.296875` a

### TemporalViewEvaluationInput

- **Kind**: `interface`
- **Signature**: `interface TemporalViewEvaluationInput { viewId; historyVersion; projection; near; far; width; height; discontinuity? }`

| Member | Required | Type |
|---|---|---|
| `viewId` | yes | `string` |
| `historyVersion` | yes | `number` |
| `projection` | yes | `'perspective' \| 'orthographic'` |
| `near` | yes | `number` |
| `far` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `discontinuity` | no | `boolean \| undefined` |

### TemporalViewHistorySnapshot

- **Kind**: `interface`
- **Signature**: `interface TemporalViewHistorySnapshot { viewId; historyVersion; projection; near; far; width; height; prevUnjitteredViewProj, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `viewId` | yes | `string` |
| `historyVersion` | yes | `number` |
| `projection` | yes | `'perspective' \| 'orthographic'` |
| `near` | yes | `number` |
| `far` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `prevUnjitteredViewProj` | yes | `Float32Array` |
| `hasSubmitted` | yes | `boolean` |

### TemporalViewResetReason

- **Kind**: `type`
- **Signature**: `type TemporalViewResetReason = | 'first-frame' | 'camera-switch' | 'history-version-changed' | 'projection-kind-changed' | 'projection-range-changed' | 'extent-changed' | 'discontinuity'`
- **Summary**: Authoritative temporal view history reset reasons matching `temporal/temporal-view.ts`.

### TempTextureId

- **Kind**: `type`
- **Signature**: `type TempTextureId = number & { readonly __kernelBrand: 'TempTextureId' }`

### TexelSnappedCsmScratch

- **Kind**: `interface`
- **Signature**: `interface TexelSnappedCsmScratch { invView; lightView; ortho; candidateVp; splits; sliceSphere; fullSphere }`

| Member | Required | Type |
|---|---|---|
| `invView` | yes | `Float32Array` |
| `lightView` | yes | `Float32Array` |
| `ortho` | yes | `Float32Array` |
| `candidateVp` | yes | `Float32Array` |
| `splits` | yes | `Float32Array` |
| `sliceSphere` | yes | `CsmSliceSphere` |
| `fullSphere` | yes | `CsmSliceSphere` |

### TEXTURE_COPY_BYTES_PER_ROW_ALIGNMENT

- **Kind**: `value`
- **Signature**: `any`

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

### TEXTURE_FORMAT_DEPTH32_FLOAT_STENCIL8

- **Kind**: `const`
- **Signature**: `39`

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

### TEXTURE_FORMAT_R32_UINT

- **Kind**: `const`
- **Signature**: `40`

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

### TEXTURE_FORMAT_RG32_UINT

- **Kind**: `const`
- **Signature**: `41`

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

### TEXTURE_FORMAT_RGBA32_UINT

- **Kind**: `const`
- **Signature**: `42`

### TEXTURE_FORMAT_RGBA8_UNORM

- **Kind**: `const`
- **Signature**: `1`

### TEXTURE_FORMAT_RGBA8_UNORM_SRGB

- **Kind**: `const`
- **Signature**: `2`

### textureCopyOrigin

- **Kind**: `value`
- **Signature**: `any`

### TextureFormat

- **Kind**: `type`
- **Signature**: `type TextureFormat = GPUTextureFormat`
- **Summary**: GPU texture format enum (e.g.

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

### textureReadbackLayout

- **Kind**: `value`
- **Signature**: `any`

### TlasBuildEntry

- **Kind**: `interface`
- **Signature**: `interface TlasBuildEntry { tlas; instances }`

| Member | Required | Type |
|---|---|---|
| `tlas` | yes | `TTlas` |
| `instances` | yes | `readonly TlasInstance<TBlas>[]` |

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

| Member | Required | Type |
|---|---|---|
| `blas` | yes | `TBlas` |
| `transform` | yes | `ArrayLike<number>` |
| `customIndex` | yes | `number` |
| `mask` | yes | `number` |

### toForwardAoConfig

- **Kind**: `function`
- **Signature**: `(config: GtaoKernelFeatureOptions) => NonNullable<KernelStandardPipelineFrame["forwardAoConfig"]>`
- **Summary**: Translates a `GtaoKernelFeatureOptions` config into pre-opaque Forward AO settings.

### toHdrpDeferredAoConfig

- **Kind**: `function`
- **Signature**: `(config: GtaoKernelFeatureOptions) => NonNullable<KernelStandardFrameInput["deferredAo"]>`
- **Summary**: Translates a `GtaoKernelFeatureOptions` config into unified pre-lighting HDRP Deferred GTAO settings.

### TRANSPARENT_SORT_MODE_DISTANCE

- **Kind**: `const`
- **Signature**: `3`

### TRANSPARENT_SORT_MODE_LAYER_Y

- **Kind**: `const`
- **Signature**: `1`

### TRANSPARENT_SORT_MODE_LAYER_YZ

- **Kind**: `const`
- **Signature**: `2`

### TRANSPARENT_SORT_MODE_LAYER_Z

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Transparent sort mode constants matching Rust `kernel-core::draw_list` and pre-deletion `TransparentSortConfig`.

### TSR_OPAQUE_GUIDE_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"tsrOpaqueGuide"`

### TSR_RASTER_ATTACHMENT_BYTES_PER_SAMPLE

- **Kind**: `const`
- **Signature**: `32`

### TsrCameraJitterScratch

- **Kind**: `interface`
- **Signature**: `interface TsrCameraJitterScratch { unjitteredViewProj; jitteredViewProj; jitteredProj; jitterNdc; cameraOut }`
- **Summary**: Reusable zero-allocation scratch state for `applyTsrJitterToCamera`.

| Member | Required | Type |
|---|---|---|
| `unjitteredViewProj` | yes | `Float32Array` |
| `jitteredViewProj` | yes | `Float32Array` |
| `jitteredProj` | yes | `Float32Array` |
| `jitterNdc` | yes | `[number, number]` |
| `cameraOut` | yes | `Record<string, unknown>` |

### TsrCapabilityInput

- **Kind**: `interface`
- **Signature**: `interface TsrCapabilityInput { compute?; storageTexture? }`

| Member | Required | Type |
|---|---|---|
| `compute` | no | `boolean \| undefined` |
| `storageTexture` | no | `boolean \| undefined` |

### tsrHalton

- **Kind**: `function`
- **Signature**: `(index: number, base: number) => number`

### tsrJitterSampleCount

- **Kind**: `function`
- **Signature**: `(renderScale: number) => number`
- **Summary**: Matches `packages/render/src/temporal/view.ts::temporalJitterSampleCount('tsr', scale)`.

### TsrKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface TsrKernelFeatureHandle { opaqueFeature; feature; setRenderScale; getRenderScale; setExposureHint; setEyeAdaptationSource; setSceneVelocityProvider; setEmitHalfOutput, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `opaqueFeature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setRenderScale` | yes | `(scale: number) => void` |
| `getRenderScale` | yes | `() => number` |
| `setExposureHint` | yes | `(exposure: number) => void` |
| `setEyeAdaptationSource` | yes | `(source: (() => BufferId \| undefined) \| undefined) => void` |
| `setSceneVelocityProvider` | yes | `(provider: (() => TaaSceneVelocitySource \| undefined) \| undefined) => void` |
| `setEmitHalfOutput` | yes | `(emit: boolean) => boolean` |
| `setActiveViewKey` | yes | `(viewKey: string) => void` |
| `inspectResurrection` | yes | `() => TsrResurrectionInspection` |
| `getLastResetReason` | yes | `() => TemporalViewResetReason \| undefined` |
| `resetHistory` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### TsrKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface TsrKernelFeatureOptions { name?; stage?; hdrFormat?; historyPool?; renderScale?; historySamples?; varianceGamma?; exposureHint?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `historyPool` | no | `TemporalHistoryPool \| undefined` |
| `renderScale` | no | `number \| undefined` |
| `historySamples` | no | `number \| undefined` |
| `varianceGamma` | no | `number \| undefined` |
| `exposureHint` | no | `number \| undefined` |
| `resurrection` | no | `boolean \| undefined` |
| `resurrectionInterval` | no | `number \| undefined` |
| `eyeAdaptationSource` | no | `(() => BufferId \| undefined) \| undefined` |
| `sceneVelocityProvider` | no | `(() => TaaSceneVelocitySource \| undefined) \| undefined` |
| `emitHalfOutput` | no | `boolean \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `rgba16floatRenderable` | no | `boolean \| undefined` |
| `maxColorAttachments` | no | `number \| undefined` |
| `maxColorAttachmentBytesPerSample` | no | `number \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### TsrRasterCapabilityInput

- **Kind**: `interface`
- **Signature**: `interface TsrRasterCapabilityInput { rgba16floatRenderable?; maxColorAttachments?; maxColorAttachmentBytesPerSample? }`

| Member | Required | Type |
|---|---|---|
| `rgba16floatRenderable` | no | `boolean \| undefined` |
| `maxColorAttachments` | no | `number \| undefined` |
| `maxColorAttachmentBytesPerSample` | no | `number \| undefined` |

### TsrResurrectionInspection

- **Kind**: `interface`
- **Signature**: `interface TsrResurrectionInspection { enabled; snapshots; bytes; captures }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `snapshots` | yes | `number` |
| `bytes` | yes | `number` |
| `captures` | yes | `number` |

### TypedShadowArrayShapeRequest

- **Kind**: `interface`
- **Signature**: `interface TypedShadowArrayShapeRequest { cascadeCount; spotCount; pointCount; supportsScene4Bgl; supportsCubeArrayDepth }`

| Member | Required | Type |
|---|---|---|
| `cascadeCount` | yes | `number` |
| `spotCount` | yes | `number` |
| `pointCount` | yes | `number` |
| `supportsScene4Bgl` | yes | `boolean` |
| `supportsCubeArrayDepth` | yes | `boolean` |

### TypedShadowArrayShapes

- **Kind**: `interface`
- **Signature**: `interface TypedShadowArrayShapes { activeCsmLayers; csmArrayLayers; activeSpotLayers; spotArrayLayers; activePointCubes; activePointFaces; pointCubeArrayLayers }`

| Member | Required | Type |
|---|---|---|
| `activeCsmLayers` | yes | `number` |
| `csmArrayLayers` | yes | `number` |
| `activeSpotLayers` | yes | `number` |
| `spotArrayLayers` | yes | `number` |
| `activePointCubes` | yes | `number` |
| `activePointFaces` | yes | `number` |
| `pointCubeArrayLayers` | yes | `number` |

### TypedShadowLayerEvalInput

- **Kind**: `interface`
- **Signature**: `interface TypedShadowLayerEvalInput { activeLayers; allocatedLayers; layerDim; vps; layerMasks; changes; forceRebuildAll? }`

| Member | Required | Type |
|---|---|---|
| `activeLayers` | yes | `number` |
| `allocatedLayers` | yes | `number` |
| `layerDim` | yes | `number` |
| `vps` | yes | `readonly Float32Array[]` |
| `layerMasks` | yes | `Uint32Array` |
| `changes` | yes | `ChangedShadowBoundsTracker` |
| `forceRebuildAll` | no | `boolean \| undefined` |

### TypedShadowLayerEvalResult

- **Kind**: `interface`
- **Signature**: `interface TypedShadowLayerEvalResult { dirtyLayerMask; dirtyCount; reallocated; activeLayers; allocatedLayers }`

| Member | Required | Type |
|---|---|---|
| `dirtyLayerMask` | yes | `number` |
| `dirtyCount` | yes | `number` |
| `reallocated` | yes | `boolean` |
| `activeLayers` | yes | `number` |
| `allocatedLayers` | yes | `number` |

### TypedShadowLayerTracker

- **Kind**: `class`
- **Signature**: `class TypedShadowLayerTracker { invalidateAll(), evaluate(), isLayerDirty() }`
- **Summary**: Zero-allocation per-layer dirty tracker for one typed shadow depth array (CSM `2d-array`, Spot `2d-array`, or Point `cube-array`).

### uniformKindByteSize

- **Kind**: `function`
- **Signature**: `(kind: SurfaceUniformKind) => number`

### UniformPbrOitVariantKind

- **Kind**: `type`
- **Signature**: `type UniformPbrOitVariantKind = | 'oit' | 'oit-premul' | 'skinned-oit' | 'instanced-oit' | 'unlit-oit'`

### UniformPbrVariantKind

- **Kind**: `type`
- **Signature**: `type UniformPbrVariantKind = | 'opaque' | 'transparent' | 'instanced' | 'opaque-skinned' | 'transparent-skinned' | 'line-list' | 'line-strip' | 'points' | 'forward-screen' | 'forward-screen-skinned' …`

### UniformSliceHandle

- **Kind**: `type`
- **Signature**: `type UniformSliceHandle = number & { readonly __kernelBrand: 'UniformSliceHandle' }`

### UNVERIFIED_FLOAT_TEXTURE_CAPABILITIES

- **Kind**: `const`
- **Signature**: `VerifiedFloatTextureCapabilities`

### updateBloomBlurParams

- **Kind**: `function`
- **Signature**: `(bank: BloomBlurUboBank, radius: number, packed: boolean, quality?: number) => void`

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

### usesTsrCompute

- **Kind**: `function`
- **Signature**: `(caps: { readonly compute?: boolean | undefined; readonly storageTexture?: boolean | undefined; }) => boolean`
- **Summary**: True when the device supports compute + storage-texture TSR.

### validateBlasBuild

- **Kind**: `function`
- **Signature**: `<TBuffer = GPUBuffer, TBlas = object>(desc: BlasDescriptor, entry: BlasBuildEntry<TBlas, TBuffer>, usageOf: (buffer: TBuffer) => number) => Result<void, RhiError>`

### validateBlasDescriptor

- **Kind**: `function`
- **Signature**: `(caps: RhiRayQueryCaps, desc: BlasDescriptor) => Result<void, RhiError>`

### validateKernelVertexInputLayout

- **Kind**: `function`
- **Signature**: `(wgslCode: string, vertexEntryPoint: string, layouts: readonly KernelVertexBufferLayoutDesc[], limits?: VertexInputValidationLimits) => Result<void, KernelError>`

### validateR32FloatReceipt

- **Kind**: `value`
- **Signature**: `any`

### validateRayQueryBindGroupLayout

- **Kind**: `function`
- **Signature**: `(caps: RhiRayQueryCaps, desc: { readonly entries: readonly { readonly binding: number; readonly accelerationStructure?: unknown; }[]; }) => Result<void, RhiError>`

### validateRayQueryBufferUsage

- **Kind**: `function`
- **Signature**: `(caps: RhiRayQueryCaps, usage: number) => Result<void, RhiError>`

### validateRayQueryShader

- **Kind**: `function`
- **Signature**: `(caps: RhiRayQueryCaps, code: string) => Result<void, RhiError>`

### validateTlasBuild

- **Kind**: `function`
- **Signature**: `<TTlas = object, TBlas = object>(desc: TlasDescriptor, entry: TlasBuildEntry<TTlas, TBlas>) => Result<void, RhiError>`

### validateTlasDescriptor

- **Kind**: `function`
- **Signature**: `(caps: RhiRayQueryCaps, desc: TlasDescriptor) => Result<void, RhiError>`

### VerifiedFloatTextureCapabilities

- **Kind**: `interface`
- **Signature**: `interface VerifiedFloatTextureCapabilities { rgba16floatRenderable; rgba32floatRenderable; rgba16floatStorage; rgba32floatStorage; rgba16floatArrayRenderable?; rgba32floatArrayRenderable?; depth32floatSampled?; rg16floatRenderable? }`
- **Summary**: Float texture usages verified against the owning WebGPU device.

| Member | Required | Type |
|---|---|---|
| `rgba16floatRenderable` | yes | `boolean` |
| `rgba32floatRenderable` | yes | `boolean` |
| `rgba16floatStorage` | yes | `boolean` |
| `rgba32floatStorage` | yes | `boolean` |
| `rgba16floatArrayRenderable` | no | `boolean` |
| `rgba32floatArrayRenderable` | no | `boolean` |
| `depth32floatSampled` | no | `boolean` |
| `rg16floatRenderable` | no | `boolean` |

### VERTEX_LAYOUT_ID_DEPTH_MASKED_20

- **Kind**: `const`
- **Signature**: `8`

### VERTEX_LAYOUT_ID_DEPTH_POS_12

- **Kind**: `const`
- **Signature**: `7`

### VERTEX_LAYOUT_ID_DYNAMIC_FIRST

- **Kind**: `const`
- **Signature**: `10`

### VERTEX_LAYOUT_ID_LEGACY_SKINNED_80

- **Kind**: `const`
- **Signature**: `2`

### VERTEX_LAYOUT_ID_LEGACY_STATIC_48

- **Kind**: `const`
- **Signature**: `1`

### VERTEX_LAYOUT_ID_SKINNED_DEPTH_24

- **Kind**: `const`
- **Signature**: `9`

### VERTEX_LAYOUT_ID_SKINNED_PACKED_36

- **Kind**: `const`
- **Signature**: `5`

### VERTEX_LAYOUT_ID_SKINNED_PACKED_U16_40

- **Kind**: `const`
- **Signature**: `6`

### VERTEX_LAYOUT_ID_STATIC_PACKED_24

- **Kind**: `const`
- **Signature**: `3`

### VERTEX_LAYOUT_ID_STATIC_PACKED_COLOR_40

- **Kind**: `const`
- **Signature**: `4`

### VertexInputValidationLimits

- **Kind**: `interface`
- **Signature**: `interface VertexInputValidationLimits { maxVertexBuffers?; maxVertexAttributes? }`

| Member | Required | Type |
|---|---|---|
| `maxVertexBuffers` | no | `number \| undefined` |
| `maxVertexAttributes` | no | `number \| undefined` |

### VertexLayoutProjectionTable

- **Kind**: `class`
- **Signature**: `class VertexLayoutProjectionTable { projectOrRegister(), idForSignature(), signatureForId() }`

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
- **Signature**: `interface VfxKernelFeatureHandle { feature; maxParticles; emitterCount; simulationMode; unsupportedDiagnostic; spawn; addEmitter; updateEmitter, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `maxParticles` | yes | `number` |
| `emitterCount` | yes | `number` |
| `simulationMode` | yes | `VfxSimulationMode` |
| `unsupportedDiagnostic` | yes | `VfxUnsupportedDiagnostic \| undefined` |
| `spawn` | yes | `(desc: VfxParticleSpawnDesc) => void` |
| `addEmitter` | yes | `(desc: VfxEmitterDesc) => number` |
| `updateEmitter` | yes | `(id: number, patch: Partial<VfxEmitterDesc>) => boolean` |
| `removeEmitter` | yes | `(id: number) => boolean` |
| `setDeltaTime` | yes | `(dtSeconds: number) => void` |
| `clear` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### VfxKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface VfxKernelFeatureOptions { name?; stage?; hdrFormat?; maxParticles?; gravity?; drag?; blendMode?; supportsCompute?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `maxParticles` | no | `number \| undefined` |
| `gravity` | no | `readonly [number, number, number] \| undefined` |
| `drag` | no | `number \| undefined` |
| `blendMode` | no | `'alpha' \| 'additive' \| undefined` |
| `supportsCompute` | no | `boolean \| undefined` |
| `cpuFallback` | no | `boolean \| undefined` |
| `depthFormat` | no | `GPUTextureFormat \| undefined` |
| `sampleCount` | no | `1 \| 4 \| undefined` |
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

### VfxSimulationMode

- **Kind**: `type`
- **Signature**: `type VfxSimulationMode = 'gpu-compute' | 'cpu-vertex' | 'unsupported'`

### VfxUnsupportedDiagnostic

- **Kind**: `interface`
- **Signature**: `interface VfxUnsupportedDiagnostic { code; capability; feature; reason }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'kernel-capability-unsupported'` |
| `capability` | yes | `'compute'` |
| `feature` | yes | `string` |
| `reason` | yes | `string` |

### VIEW_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `2048`

### VIEW_UNIFORM_CLIP_PLANES_EXT_FLOAT_OFFSET

- **Kind**: `const`
- **Signature**: `480`

### VIEW_UNIFORM_FLOATS

- **Kind**: `const`
- **Signature**: `512`

### VIEW_UNIFORM_FRAME_TIME_VIEWPORT_FLOAT_OFFSET

- **Kind**: `const`
- **Signature**: `500`

### VIEW_UNIFORM_SLOT_STRIDE

- **Kind**: `const`
- **Signature**: `2048`

### VIEW_UNIFORM_SUBSURFACE_PROFILE_META_U32_OFFSET

- **Kind**: `const`
- **Signature**: `508`

### VIEW_UNIFORM_SURFACE_MIP_BIAS_VEC_FLOAT_OFFSET

- **Kind**: `const`
- **Signature**: `496`

### VIEW_UNIFORM_TRANSLATED_WORLD_ORIGIN_FLOAT_OFFSET

- **Kind**: `const`
- **Signature**: `504`

### VISIBLE_SURFACE_PREV_OBJ_BYTES

- **Kind**: `const`
- **Signature**: `number`

### VISIBLE_SURFACE_PREV_OBJ_FLOATS

- **Kind**: `const`
- **Signature**: `28`
- **Summary**: 112 bytes/candidate: prev_world (64B) + bounds_min (16B) + bounds_max (16B) + temporal_meta (16B).

### VISIBLE_SURFACE_TEMPORAL_VIEW_BYTES

- **Kind**: `const`
- **Signature**: `number`

### VISIBLE_SURFACE_TEMPORAL_VIEW_FLOATS

- **Kind**: `const`
- **Signature**: `36`
- **Summary**: 144 bytes: curr_vp (64B) + prev_vp (64B) + temporal_projection (16B).

### VOLUME_FROXEL_PACKING_Z

- **Kind**: `const`
- **Signature**: `4`

### VOLUME_MEMBER_FLOATS

- **Kind**: `const`
- **Signature**: `number`

### VOLUME_SET_BYTES

- **Kind**: `const`
- **Signature**: `number`

### VOLUME_SET_FLOATS

- **Kind**: `const`
- **Signature**: `number`

### VOLUME_VIEW_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `356`

### WasmWgpuDeviceLostInfo

- **Kind**: `interface`
- **Signature**: `interface WasmWgpuDeviceLostInfo { reason; message }`
- **Summary**: Why an owning kernel's device stopped working.

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `string` |
| `message` | yes | `string` |

### WasmWgpuKernelCanvas

- **Kind**: `type`
- **Signature**: `type WasmWgpuKernelCanvas = HTMLCanvasElement | OffscreenCanvas | HostWebGl2Canvas`
- **Summary**: What a device-owning kernel can present to itself.

### WasmWgpuKernelModule

- **Kind**: `interface`
- **Signature**: `interface WasmWgpuKernelModule { kernelWasmMemory; createWasmWgpuKernelForCanvas? }`

| Member | Required | Type |
|---|---|---|
| `kernelWasmMemory` | yes | `() => WebAssembly.Memory` |
| `createWasmWgpuKernelForCanvas` | no | `( canvas: WasmWgpuKernelCanvas \| null, backend: 'webgpu' \| 'webgl2', onDeviceLost: (reason: string,…` |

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
- **Signature**: `class WasmWgpuRenderKernel { setPreViewTranslation(), setObjectWorldOriginF64(), removeObjectWorldOriginF64(), onDeviceError(), createForCanvas(), createCaptureTwin(), bindHostSurface(), watchWebGl2ContextLoss() }`

### WATER_ADVANCED_WAVE_FLOATS

- **Kind**: `const`
- **Signature**: `5`
- **Summary**: Numbers per wave in `WaterAdvancedBody.waves`.

### WATER_UNDERWATER_SHADER_AUTHORITY

- **Kind**: `const`
- **Signature**: `"forgeax_material::water_underwater"`
- **Summary**: Canonical WGSL module path in `@forgeax/engine-shader` serving as underwater post-process authority.

### WaterAdvancedBody

- **Kind**: `interface`
- **Signature**: `interface WaterAdvancedBody { level; waveAmplitude; boundsMinXZ; boundsMaxXZ; waves?; waveCount?; flowXZ?; immersionDepthM? }`

| Member | Required | Type |
|---|---|---|
| `level` | yes | `number` |
| `waveAmplitude` | yes | `number` |
| `boundsMinXZ` | yes | `readonly [number, number]` |
| `boundsMaxXZ` | yes | `readonly [number, number]` |
| `waves` | no | `ArrayLike<number> \| undefined` |
| `waveCount` | no | `number \| undefined` |
| `flowXZ` | no | `readonly [number, number] \| undefined` |
| `immersionDepthM` | no | `number \| undefined` |

### WaterAdvancedKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface WaterAdvancedKernelFeatureHandle { feature; featureName; setParams; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `setParams` | yes | `(params: WaterAdvancedRuntimeParams) => void` |
| `dispose` | yes | `() => void` |

### WaterAdvancedKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface WaterAdvancedKernelFeatureOptions { name?; passName?; stage?; hdrFormat?; supportsMsaaDepth?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `passName` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `supportsMsaaDepth` | no | `boolean \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### WaterAdvancedRuntimeParams

- **Kind**: `interface`
- **Signature**: `interface WaterAdvancedRuntimeParams { active; bodies; absorptionRgb?; scatterColor?; ambientColor?; fogPerM?; bandColor?; blendWeight?, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `bodies` | yes | `readonly WaterAdvancedBody[]` |
| `absorptionRgb` | no | `readonly [number, number, number] \| undefined` |
| `scatterColor` | no | `readonly [number, number, number] \| undefined` |
| `ambientColor` | no | `readonly [number, number, number] \| undefined` |
| `fogPerM` | no | `number \| undefined` |
| `bandColor` | no | `readonly [number, number, number] \| undefined` |
| `blendWeight` | no | `number \| undefined` |
| `wetRadiusM` | no | `number \| undefined` |
| `wetHardness` | no | `number \| undefined` |
| `nearPlaneM` | no | `number \| undefined` |
| `wetAlphaM` | no | `number \| undefined` |
| `causticsIntensity` | no | `number \| undefined` |
| `foamIntensity` | no | `number \| undefined` |
| `meniscusBand` | no | `number \| undefined` |
| `phaseG` | no | `number \| undefined` |
| `maximumDistanceM` | no | `number \| undefined` |
| `sunDirection` | no | `readonly [number, number, number] \| undefined` |
| `aboveWaterSurfaceHandled` | no | `boolean \| undefined` |

### WAVE_E_TIER1_SCALAR_FLOATS

- **Kind**: `const`
- **Signature**: `40`

### WGSL_DECAL_PROJECT_DEFERRED_COMPACT

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred compact `standard-gbuffer/4` (`r32uint`) `decal-project` (`fs_main`).

### WGSL_DECAL_PROJECT_DEFERRED_FULL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred full `standard-gbuffer/2` (`rg32uint`) `decal-project` (`fs_main`).

### WGSL_DECAL_PROJECT_DEPTH

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Pre-opaque Forward Route B `decal-project` (`fs_depth`), reconstructing position + normal from `sceneDepth`.

### WGSL_FORWARD_DEPTH_POSITION_ONLY

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_DEPTH_PREPASS_MASKED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_DEPTH_PREPASS_MASKED_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_DIRECTIONAL_SHADOW_ROUTE_A

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_SCREEN_SHADOW_RECEIVER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_SHADOW_PROJECTION

- **Kind**: `const`
- **Signature**: `string`

### WGSL_GBUFFER_HZB_DOWNSAMPLE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_GBUFFER_HZB_MIP0

- **Kind**: `const`
- **Signature**: `string`

### WGSL_GBUFFER_OCCLUSION_CULL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_NORMAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_UNLIT_PRIMITIVE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_BLOOM_BLUR_H

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_BLOOM_BLUR_V

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_BLOOM_EXTRACT_H

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_BLOOM_PREFILTER

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative Karis-weighted 13-tap Bloom prefilter with `bloomSmoothWidth` soft-knee threshold and `rg11b10ufloat` round-to-nearest-even (`bloomAttachmentColor`).

### WGSL_KERNEL_DEBUG_LINES

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_NO_PRIM_ID

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_UNTEXTURED_NO_PRIM_ID

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_UNTEXTURED_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_ENV_BACKGROUND

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_ENV_BACKGROUND_CUBE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FXAA

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_TILE_CLEAR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SKYBOX

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_TONEMAP_OUTPUT

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Multi-curve Output Transform composed directly from `@forgeax/engine-shader` `standard-output-v2.wgsl`.

### WGSL_KERNEL_UI_LAYER_OVERLAY

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UI_OVERLAY

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UI_OVERLAY_STRAIGHT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR

- **Kind**: `const`
- **Signature**: `string`

### wgslEnablesRayQuery

- **Kind**: `function`
- **Signature**: `(code: string) => boolean`

### writeScreenAoCameraMatrices

- **Kind**: `function`
- **Signature**: `(out: Float32Array, frame: KernelStandardPipelineFrame, width: number, height: number, invProjScratch: Float32Array, hzbMipLevelCount?: number) => void`
- **Summary**: Packs `ScreenSsaoUniform` camera matrices (`view`, `projection`, `inverseProjection`) and `sourceExtent` (`[width, height, hzbMipCount, 0]`) safely for finite and infinite Reverse-Z.
