# @forgeax/engine/render-kernel

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 1403 个导出

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel';
```

## 导出符号

### AccelerationStructureBindingLayout

- **类型**: `type`
- **签名**: `type AccelerationStructureBindingLayout = Readonly<Record<string, never>>`

### AccelerationStructureBuildPreference

- **类型**: `type`
- **签名**: `type AccelerationStructureBuildPreference = 'fast-trace' | 'fast-build'`

### AccelerationStructureUpdateMode

- **类型**: `type`
- **签名**: `type AccelerationStructureUpdateMode = 'rebuild' | 'refit'`

### addForwardDirectionalShadowRouteAPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: ForwardDirectionalShadowRouteAPassInput) => Result<KernelGraphTextureHandle, KernelError>`
- **说明**: Installs the authoritative Route A `forward-directional-shadow` pass into `builder`.

### AddKernelDeferredGtaoOptions

- **类型**: `interface`
- **签名**: `interface AddKernelDeferredGtaoOptions { mainDepth; normalPacked?; sceneTemporal?; destination; hzb; width; height; compactGbuffer?, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mainDepth` | 是 | `KernelGraphTextureHandle` |
| `normalPacked` | 否 | `KernelGraphTextureHandle \| undefined` |
| `sceneTemporal` | 否 | `KernelGraphTextureHandle \| undefined` |
| `destination` | 是 | `KernelGraphTextureHandle` |
| `hzb` | 是 | `KernelDepthPyramidGraphOutput` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `compactGbuffer` | 否 | `boolean \| undefined` |
| `spatialFilter` | 否 | `boolean \| undefined` |
| `temporalFilter` | 否 | `boolean \| undefined` |
| `downsample` | 否 | `boolean \| undefined` |
| `useNormals` | 否 | `boolean \| undefined` |
| `useCompute` | 否 | `boolean \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `shaders` | 是 | `KernelHdrpAoShaders` |
| `onHistoryAdvance` | 否 | `((frames: number) => void) \| undefined` |

### addKernelDeferredGtaoPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelDeferredGtaoOptions) => Result<void, KernelError>`
- **说明**: Installs Deferred / Pre-Opaque HDRP Screen GTAO (`gtao-calc-compute` or raster `gtao-calc` -> optional `gtao-spatial` -> optional `gtao-temporal` with motion-vector reprojection -> `gtao-resolve`) ont

### AddKernelDeferredSsaoOptions

- **类型**: `interface`
- **签名**: `interface AddKernelDeferredSsaoOptions { mainDepth; normalPacked; destination; hzb; width; height; compactGbuffer?; shaders }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mainDepth` | 是 | `KernelGraphTextureHandle` |
| `normalPacked` | 是 | `KernelGraphTextureHandle` |
| `destination` | 是 | `KernelGraphTextureHandle` |
| `hzb` | 是 | `KernelDepthPyramidGraphOutput` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `compactGbuffer` | 否 | `boolean \| undefined` |
| `shaders` | 是 | `KernelHdrpAoShaders` |

### addKernelDeferredSsaoPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelDeferredSsaoOptions) => Result<void, KernelError>`
- **说明**: Installs multi-mip Deferred HDRP Screen SSAO (`ssao-setup-half` -> `ssao-setup-quarter` -> `ssao-quarter` -> `ssao-half` -> `ssao-calc` consuming GBuffer `normalPacked`, `mainDepth`, and shared `hzb` 

### AddKernelDeferredSsrOptions

- **类型**: `interface`
- **签名**: `interface AddKernelDeferredSsrOptions { hdrColor; mainDepth; normalPacked; compactMaterial?; reflectionFallback; specularResponse; sceneTemporal; hzb, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hdrColor` | 是 | `KernelGraphTextureHandle` |
| `mainDepth` | 是 | `KernelGraphTextureHandle` |
| `normalPacked` | 是 | `KernelGraphTextureHandle` |
| `compactMaterial` | 否 | `KernelGraphTextureHandle \| undefined` |
| `reflectionFallback` | 是 | `KernelGraphTextureHandle` |
| `specularResponse` | 是 | `KernelGraphTextureHandle` |
| `sceneTemporal` | 是 | `KernelGraphTextureHandle` |
| `hzb` | 是 | `KernelDepthPyramidGraphOutput` |
| `hdrFormat` | 是 | `GPUTextureFormat` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `traceScale` | 否 | `number \| undefined` |
| `execution` | 否 | `'compute' \| 'fragment' \| undefined` |
| `hitColorHalf` | 否 | `KernelGraphTextureHandle \| undefined` |
| `externalSceneColorHistory` | 否 | `KernelGraphTextureHandle \| undefined` |
| `historySource` | 否 | `KernelGraphTextureHandle \| undefined` |
| `deferHistoryCapture` | 否 | `boolean \| undefined` |
| `targets` | 否 | `MutableKernelPipelineTargets \| undefined` |
| `historyPool` | 是 | `TemporalHistoryPool` |
| `shaders` | 是 | `KernelDeferredSsrShaders` |
| `onOutput` | 否 | `((output: KernelDeferredSsrGraphOutput) => void) \| undefined` |

### addKernelDeferredSsrPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelDeferredSsrOptions) => Result<void, KernelError>`
- **说明**: Installs the full deferred HZB SSR pipeline onto `KernelRenderGraph` (compute OR WebGL2 `PORTABLE_FRAGMENT` fallback), supporting compact `standard-gbuffer/4` (`gbuffer-b` at `@binding(14)` and `@bind

### AddKernelDepthPyramidOptions

- **类型**: `interface`
- **签名**: `interface AddKernelDepthPyramidOptions { label?; reduction?; depth; depthSampleCount?; width?; height?; paddedView?; mipLevelLimit?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string \| undefined` |
| `reduction` | 否 | `KernelDepthPyramidReduction \| undefined` |
| `depth` | 是 | `KernelGraphTextureHandle` |
| `depthSampleCount` | 否 | `1 \| 4 \| undefined` |
| `width` | 否 | `number \| undefined` |
| `height` | 否 | `number \| undefined` |
| `paddedView` | 否 | `boolean \| undefined` |
| `mipLevelLimit` | 否 | `number \| undefined` |
| `multisampled` | 否 | `KernelDepthPyramidMsaaMode \| undefined` |
| `supportsCompute` | 是 | `boolean` |
| `supportsStorageTexture` | 否 | `boolean \| undefined` |
| `shaders` | 是 | `KernelDepthPyramidShaders` |
| `targets` | 否 | `MutableKernelPipelineTargets \| undefined` |

### addKernelDepthPyramidPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelDepthPyramidOptions) => Result<KernelDepthPyramidGraphOutput, KernelError>`
- **说明**: Installs a single per-view `r32float` conservative HZB pyramid (`hzb-seed` + `hzb-reduce-1..N`) into `KernelRenderGraph`, backed by `TransientTexturePool`.

### AddKernelForwardSsaoOptions

- **类型**: `interface`
- **签名**: `interface AddKernelForwardSsaoOptions { targets; mainDepth; hdrFormat; isMsaaDepth; shaders; destination?; hzb?; width?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `targets` | 是 | `MutableKernelPipelineTargets` |
| `mainDepth` | 是 | `KernelGraphTextureHandle` |
| `hdrFormat` | 是 | `GPUTextureFormat` |
| `isMsaaDepth` | 是 | `boolean` |
| `shaders` | 是 | `KernelHdrpAoShaders` |
| `destination` | 否 | `KernelGraphTextureHandle \| undefined` |
| `hzb` | 否 | `KernelDepthPyramidGraphOutput \| undefined` |
| `width` | 否 | `number \| undefined` |
| `height` | 否 | `number \| undefined` |

### addKernelForwardSsaoPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelForwardSsaoOptions) => Result<void, KernelError>`
- **说明**: Retired post-opaque Forward SSAO compatibility guard (`E-P0-6`).

### AddKernelPreOpaqueScreenSsaoOptions

- **类型**: `interface`
- **签名**: `interface AddKernelPreOpaqueScreenSsaoOptions { mainDepth; hzb; destination; width; height; shaders; targets? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mainDepth` | 是 | `KernelGraphTextureHandle` |
| `hzb` | 是 | `KernelDepthPyramidGraphOutput` |
| `destination` | 是 | `KernelGraphTextureHandle` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `shaders` | 是 | `KernelHdrpAoShaders` |
| `targets` | 否 | `MutableKernelPipelineTargets \| undefined` |

### addKernelPreOpaqueScreenSsaoPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelPreOpaqueScreenSsaoOptions) => Result<void, KernelError>`
- **说明**: Installs pre-opaque single-channel Forward Screen SSAO (`ssao-calc`, `fs_ssao_full_depth`) reading single-sample/resolved `mainDepth` + shared HZB mip 0 and writing `r8unorm` visibility into `destinat

### AddKernelSsrHistoryCaptureOptions

- **类型**: `interface`
- **签名**: `interface AddKernelSsrHistoryCaptureOptions { label?; source; destination; downsampleShader; sampler? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string \| undefined` |
| `source` | 是 | `KernelGraphTextureHandle` |
| `destination` | 是 | `KernelGraphTextureHandle` |
| `downsampleShader` | 是 | `ShaderProgramId` |
| `sampler` | 否 | `SamplerId \| undefined` |

### addKernelSsrSceneColorHistoryCapturePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelSsrHistoryCaptureOptions) => Result<void, KernelError>`
- **说明**: Downsamples a settled post-opaque / post-scene linear HDR color target into a half-res `hdrFormat` history texture for next-frame Deferred SSR or Forward Inline SSR (`#5615`).

### addStandardOitCompositePass

- **类型**: `function`
- **签名**: `<Frame = KernelStandardPipelineFrame>(builder: KernelRenderGraphBuilderLike<Frame>, input: StandardOitCompositePassInput<Frame>) => Result<void, KernelError>`
- **说明**: Adds the `standard-oit-composite` raster pass consuming resolved `oit-accum` + `oit-weight` targets produced by `standard-oit-accumulate` and blending premultiplied-over onto `targetColor`.

### admitStaticShadowAtlas

- **类型**: `function`
- **签名**: `(atlasWidth: number, atlasHeight: number, bytesPerPixel?: number, budgetBytes?: number) => { readonly admitted: boolean; readonly bytes: number; }`
- **说明**: Budget admission for a persistent static shadow depth atlas.

### allocateOitTargets

- **类型**: `function`
- **签名**: `<Frame = KernelStandardPipelineFrame>(builder: KernelRenderGraphBuilderLike<Frame>, options?: OitGraphTargetOptions) => Result<OitGraphTargets, KernelError>`
- **说明**: Allocates the authoritative 2-target WBOIT pair (`oit-accum`, `oit-weight`) on a render graph, plus 4x MSAA accumulation attachments resolving into the 1x pair when `sampleCount === 4`.

### applyTsrJitterToCamera

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput, frameIndex: number, renderWidth: number, renderHeight: number, renderScale: number, usePrimePeriod?: boolean, out?: TsrCameraJitterScratch) => KernelStandardCamera…`
- **说明**: Applies subpixel Halton(2,3) jitter to a camera's projection & viewProj matrices (preserving `unjitteredViewProj` and `jitterNdc` for TAA, TSR & Lumen HWRT reprojection).

### ATMOSPHERE_BACKGROUND_PASS_NAME

- **类型**: `const`
- **签名**: `"atmosphere-background"`

### ATMOSPHERE_BACKGROUND_PRE_OPAQUE_EXTRA_KEY

- **类型**: `const`
- **签名**: `"atmosphere-background-pre-opaque"`

### ATMOSPHERE_CLOUD_SOURCES_EXTRAS_KEY

- **类型**: `const`
- **签名**: `"atmosphereCloudSources"`

### ATMOSPHERE_COMPOSITION_PASS_NAME

- **类型**: `const`
- **签名**: `"atmosphere-opaque-composition"`

### ATMOSPHERE_EXTRAS_KEY

- **类型**: `const`
- **签名**: `"atmosphere"`

### ATMOSPHERE_LUT_AERIAL_FAST_KEY

- **类型**: `const`
- **签名**: `"atmo-lut-aerial-fast"`

### ATMOSPHERE_LUT_AERIAL_PERSPECTIVE_KEY

- **类型**: `const`
- **签名**: `"atmo-lut-aerial-perspective"`

### ATMOSPHERE_LUT_AERIAL_TRANSMITTANCE_KEY

- **类型**: `const`
- **签名**: `"atmo-lut-aerial-transmittance"`

### ATMOSPHERE_LUT_DISTANT_KEY

- **类型**: `const`
- **签名**: `"atmo-lut-distant"`

### ATMOSPHERE_LUT_MULTISCATTER_KEY

- **类型**: `const`
- **签名**: `"atmo-lut-multiscatter"`

### ATMOSPHERE_LUT_PACKED_AERIAL_FAST_KEY

- **类型**: `const`
- **签名**: `"atmo-lut-packed-aerial-fast"`

### ATMOSPHERE_LUT_PACKED_AERIAL_KEY

- **类型**: `const`
- **签名**: `"atmo-lut-packed-aerial"`

### ATMOSPHERE_LUT_PACKED_MEDIUM_KEY

- **类型**: `const`
- **签名**: `"atmo-lut-packed-medium"`

### ATMOSPHERE_LUT_SKY_VIEW_KEY

- **类型**: `const`
- **签名**: `"atmo-lut-sky-view"`

### ATMOSPHERE_LUT_TRANSMITTANCE_KEY

- **类型**: `const`
- **签名**: `"atmo-lut-transmittance"`

### ATMOSPHERE_OPAQUE_FOG_HANDLED_EXTRA_KEY

- **类型**: `const`
- **签名**: `"opaque-fog-handled"`

### ATMOSPHERE_SKY_FEATURE_NAME

- **类型**: `const`
- **签名**: `"kernel.atmosphere-sky"`

### AtmosphereSkyIblBinding

- **类型**: `interface`
- **签名**: `interface AtmosphereSkyIblBinding { textureId; mipCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textureId` | 是 | `TextureId` |
| `mipCount` | 是 | `number` |

### AtmosphereSkyKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface AtmosphereSkyKernelFeatureHandle { feature; aerialFeature?; iblFeature?; setSunDirection; setParams; getSnapshot?; syncIbl?; setCloudShadowSource, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `aerialFeature` | 否 | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `iblFeature` | 否 | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `setSunDirection` | 是 | `(dir: readonly [number, number, number]) => void` |
| `setParams` | 是 | `(params: AtmosphereSkyRuntimeParams) => void` |
| `getSnapshot` | 否 | `() => AtmosphereSkyRuntimeParams` |
| `syncIbl` | 否 | `(active: boolean, signature: string \| undefined) => { readonly binding: AtmosphereSkyIblBinding \| undefined; re…` |
| `setCloudShadowSource` | 是 | `(source: KernelStandardCloudShadowSource \| undefined) => void` |
| `dispose` | 是 | `() => void` |

### AtmosphereSkyKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface AtmosphereSkyKernelFeatureOptions { name?; stage?; aerialStage?; hdrFormat?; supportsCompute?; ownsOpaqueFog?; sunDirection?; sunColor?, … (+24) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `aerialStage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `ownsOpaqueFog` | 否 | `boolean \| undefined` |
| `sunDirection` | 否 | `readonly [number, number, number] \| undefined` |
| `sunColor` | 否 | `readonly [number, number, number] \| undefined` |
| `sunIntensity` | 否 | `number \| undefined` |
| `skyLuminanceFactor` | 否 | `readonly [number, number, number] \| undefined` |
| `turbidity` | 否 | `number \| undefined` |
| `mieAnisotropy` | 否 | `number \| undefined` |
| `groundColor` | 否 | `readonly [number, number, number] \| undefined` |
| `exposureScale` | 否 | `number \| undefined` |
| `sunAngularRadius` | 否 | `number \| undefined` |
| `physical` | 否 | `boolean \| undefined` |
| `planetRadius` | 否 | `number \| undefined` |
| `atmosphereHeight` | 否 | `number \| undefined` |
| `rayleighScattering` | 否 | `readonly [number, number, number] \| undefined` |
| `rayleighScaleHeight` | 否 | `number \| undefined` |
| `mieScattering` | 否 | `number \| undefined` |
| `mieAbsorption` | 否 | `number \| undefined` |
| `mieScaleHeight` | 否 | `number \| undefined` |
| `absorption` | 否 | `readonly [number, number, number] \| undefined` |
| `absorptionPeakHeight` | 否 | `number \| undefined` |
| `absorptionHalfWidth` | 否 | `number \| undefined` |
| `multipleScattering` | 否 | `number \| undefined` |
| `aerialPerspectiveDistanceScale` | 否 | `number \| undefined` |
| `aerialPerspectiveStartDepth` | 否 | `number \| undefined` |
| `aerialPerspectiveQuality` | 否 | `'rgb' \| 'fast' \| undefined` |
| `backgroundOnly` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### AtmosphereSkyRuntimeParams

- **类型**: `type`
- **签名**: `type AtmosphereSkyRuntimeParams = Partial< Omit<AtmosphereSkyKernelFeatureOptions, 'name' | 'stage' | 'hdrFormat' | 'enabled'> >`

### AUTO_EXPOSURE_CANDIDATE_EXTRA_KEY

- **类型**: `const`
- **签名**: `"auto-exposure-candidate"`

### AUTO_EXPOSURE_HISTOGRAM_BYTES

- **类型**: `const`
- **签名**: `number`

### AUTO_EXPOSURE_PARAMS_BYTES

- **类型**: `const`
- **签名**: `48`

### AUTO_EXPOSURE_STATE_BUFFER_BYTES

- **类型**: `const`
- **签名**: `256`

### AutoExposureCapabilityWarning

- **类型**: `interface`
- **签名**: `interface AutoExposureCapabilityWarning { code; capability; fallback; message }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'auto-exposure-capability-unavailable'` |
| `capability` | 是 | `'rgba32float-renderable'` |
| `fallback` | 是 | `'neutral-candidate'` |
| `message` | 是 | `string` |

### AutoExposureExecutionPath

- **类型**: `type`
- **签名**: `type AutoExposureExecutionPath = 'compute' | 'raster' | 'degraded'`

### AutoExposureInspection

- **类型**: `interface`
- **签名**: `interface AutoExposureInspection { mode; actualState; executionPath; compensationEv; rangeEv; rates; historyGeneration; warning? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `KernelStandardAutoExposureMode` |
| `actualState` | 是 | `'manual' \| 'preparing' \| 'gpu-resident' \| 'degraded'` |
| `executionPath` | 是 | `AutoExposureExecutionPath` |
| `compensationEv` | 是 | `number` |
| `rangeEv` | 是 | `readonly [number, number]` |
| `rates` | 是 | `readonly [number, number]` |
| `historyGeneration` | 是 | `number` |
| `warning` | 否 | `AutoExposureCapabilityWarning \| undefined` |

### AutoExposureKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface AutoExposureKernelFeatureHandle { feature; halfResFeature?; setParams; setViewport?; resetHistory; getCandidateBufferId; getReadStateBuffer; inspect, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `halfResFeature` | 否 | `undefined` |
| `setParams` | 是 | `(params: { readonly mode?: KernelStandardAutoExposureMode \| undefined; readonly …) => void` |
| `setViewport` | 否 | `(width: number, height: number) => boolean` |
| `resetHistory` | 是 | `() => void` |
| `getCandidateBufferId` | 是 | `() => BufferId` |
| `getReadStateBuffer` | 是 | `() => BufferId` |
| `inspect` | 是 | `() => AutoExposureInspection` |
| `dispose` | 是 | `() => void` |

### AutoExposureKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface AutoExposureKernelFeatureOptions { name?; stage?; hdrFormat?; supportsCompute?; storageBuffersPerShaderStage?; rgba32floatRenderable?; onWarning?; mode?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `storageBuffersPerShaderStage` | 否 | `number \| undefined` |
| `rgba32floatRenderable` | 否 | `boolean \| undefined` |
| `onWarning` | 否 | `((warning: AutoExposureCapabilityWarning) => void) \| undefined` |
| `mode` | 否 | `KernelStandardAutoExposureMode \| undefined` |
| `compensationEv` | 否 | `number \| undefined` |
| `rangeEv` | 否 | `readonly [number, number] \| undefined` |
| `rates` | 否 | `readonly [number, number] \| undefined` |
| `fallback` | 否 | `number \| undefined` |

### BakedFieldGBufferMode

- **类型**: `type`
- **签名**: `type BakedFieldGBufferMode = 'float' | 'packed-full' | 'packed-compact'`

### BakedFieldKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface BakedFieldKernelFeatureHandle { feature; supportsCompute; isSupported; setVolume; setResolution; setEnabled; resetExecutedPasses; getLastExecutedPasses, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `supportsCompute` | 是 | `boolean` |
| `isSupported` | 是 | `() => boolean` |
| `setVolume` | 是 | `(volume: BakedFieldVolumeUpload \| undefined) => Result<{ readonly bytes: number }, KernelError>` |
| `setResolution` | 是 | `(resolution: BakedFieldResolution) => void` |
| `setEnabled` | 是 | `(enabled: boolean) => void` |
| `resetExecutedPasses` | 是 | `() => void` |
| `getLastExecutedPasses` | 是 | `() => readonly string[]` |
| `dispose` | 是 | `() => void` |

### BakedFieldKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface BakedFieldKernelFeatureOptions { name?; stage?; hdrFormat?; supportsCompute?; compactGBuffer? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `compactGBuffer` | 否 | `boolean \| undefined` |

### BakedFieldResolution

- **类型**: `type`
- **签名**: `type BakedFieldResolution = 'full' | 'half'`

### BakedFieldVolumeUpload

- **类型**: `interface`
- **签名**: `interface BakedFieldVolumeUpload { guid; digest; origin; spacing; dimensions; probeCount; irradianceBlocks; moments, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `digest` | 是 | `string` |
| `origin` | 是 | `readonly [number, number, number]` |
| `spacing` | 是 | `number` |
| `dimensions` | 是 | `readonly [number, number, number]` |
| `probeCount` | 是 | `number` |
| `irradianceBlocks` | 是 | `Float32Array` |
| `moments` | 是 | `Float32Array` |
| `meta` | 是 | `Uint32Array` |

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

### BINDING_KIND_SCENE_BOUNDS

- **类型**: `const`
- **签名**: `9`

### BINDING_KIND_SCENE_INSTANCE_ROWS

- **类型**: `const`
- **签名**: `10`

### BINDING_KIND_SCENE_OCCLUSION_ARGS

- **类型**: `const`
- **签名**: `11`

### BINDING_KIND_SCENE_RETEST_ARGS

- **类型**: `const`
- **签名**: `14`

### BINDING_KIND_SCENE_RETEST_ROWS

- **类型**: `const`
- **签名**: `15`

### BINDING_KIND_SCENE_RT_INSTANCES

- **类型**: `const`
- **签名**: `7`

### BINDING_KIND_SCENE_RT_TRIANGLES

- **类型**: `const`
- **签名**: `8`

### BINDING_KIND_SCENE_SLOT_DRAW

- **类型**: `const`
- **签名**: `12`

### BINDING_KIND_SCENE_TLAS

- **类型**: `const`
- **签名**: `6`

### BINDING_KIND_SCENE_VISIBLE_ROWS

- **类型**: `const`
- **签名**: `13`

### BINDING_KIND_TEMP_TEXTURE

- **类型**: `const`
- **签名**: `2`

### BINDING_KIND_TEXTURE

- **类型**: `const`
- **签名**: `0`

### BINDING_KIND_UNIFORM_SLICE

- **类型**: `const`
- **签名**: `5`

### BINDING_TEX_ASPECT_2D_ARRAY

- **类型**: `const`
- **签名**: `3`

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
- **签名**: `class BindingSetBuilder { push(), bindTexture(), bindTextureView(), bindSceneShadowArrays(), bindScenePlanarReflection(), bindDynamicTexture(), bindBuffer(), bindUniformSlice() }`

### BindingSetId

- **类型**: `type`
- **签名**: `type BindingSetId = number & { readonly __kernelBrand: 'BindingSetId' }`

### bitsToF32

- **类型**: `function`
- **签名**: `(bits: number) => number`

### BLAS_INPUT_BUFFER_USAGE

- **类型**: `value`
- **签名**: `any`

### BlasBuildEntry

- **类型**: `interface`
- **签名**: `interface BlasBuildEntry { blas; geometries }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `blas` | 是 | `TBlas` |
| `geometries` | 是 | `readonly BlasTriangleGeometry<TBuffer>[]` |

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

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexBuffer` | 是 | `TBuffer` |
| `firstVertex` | 否 | `number \| undefined` |
| `vertexStride` | 是 | `number` |
| `index` | 否 | `\| { readonly buffer: TBuffer; readonly firstIndex?: number \| undefined } \| undefined` |

### BlasTriangleGeometrySize

- **类型**: `interface`
- **签名**: `interface BlasTriangleGeometrySize { vertexFormat; vertexCount; opaque?; index? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexFormat` | 是 | `BlasVertexFormat` |
| `vertexCount` | 是 | `number` |
| `opaque` | 否 | `boolean \| undefined` |
| `index` | 否 | `{ readonly format: GPUIndexFormat; readonly count: number } \| undefined` |

### BlasVertexFormat

- **类型**: `type`
- **签名**: `type BlasVertexFormat = 'float32x3'`

### BLOOM_LEVEL_COUNT

- **类型**: `const`
- **签名**: `5`

### BLOOM_MIP_SCALES

- **类型**: `const`
- **签名**: `readonly [0.5, 0.25, 0.125, 0.0625, 0.03125]`

### BLOOM_PREFILTER_UBO_FLOATS

- **类型**: `const`
- **签名**: `8`

### BLOOM_PREFILTER_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Sources embedded by the Shader build and consumed directly by runtime pipelines.

### BLOOM_QUALITY_HIGH

- **类型**: `const`
- **签名**: `5`

### BLOOM_QUALITY_LOW

- **类型**: `const`
- **签名**: `3`

### BLOOM_QUALITY_MEDIUM

- **类型**: `const`
- **签名**: `4`

### BloomBlurUboBank

- **类型**: `interface`
- **签名**: `interface BloomBlurUboBank { horizF32; horizBytes; vertF32; vertBytes; f32; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `horizF32` | 是 | `readonly Float32Array[]` |
| `horizBytes` | 是 | `readonly Uint8Array[]` |
| `vertF32` | 是 | `readonly Float32Array[]` |
| `vertBytes` | 是 | `readonly Uint8Array[]` |
| `f32` | 是 | `readonly Float32Array[]` |
| `bytes` | 是 | `readonly Uint8Array[]` |

### bloomDownsamplePassName

- **类型**: `function`
- **签名**: `(level: number) => string`
- **说明**: Authoritative raster Bloom downsample pass name for level `1..levelCount-1`.

### BloomLevelDimension

- **类型**: `interface`
- **签名**: `interface BloomLevelDimension { width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### BloomPrefilterInputExtent

- **类型**: `interface`
- **签名**: `interface BloomPrefilterInputExtent { width; height; invWidth; invHeight; isHalfRes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `invWidth` | 是 | `number` |
| `invHeight` | 是 | `number` |
| `isHalfRes` | 是 | `boolean` |

### BloomPrefilterPackOptions

- **类型**: `interface`
- **签名**: `interface BloomPrefilterPackOptions { threshold; smoothWidth?; outputWidth; outputHeight; hasPostSceneColorHalf; packed; quality?; karisAverage? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `threshold` | 是 | `number` |
| `smoothWidth` | 否 | `number \| undefined` |
| `outputWidth` | 是 | `number` |
| `outputHeight` | 是 | `number` |
| `hasPostSceneColorHalf` | 是 | `boolean` |
| `packed` | 是 | `boolean` |
| `quality` | 否 | `number \| undefined` |
| `karisAverage` | 否 | `boolean \| undefined` |

### BloomQualityLevel

- **类型**: `type`
- **签名**: `type BloomQualityLevel = | typeof BLOOM_QUALITY_LOW | typeof BLOOM_QUALITY_MEDIUM | typeof BLOOM_QUALITY_HIGH`

### bloomUpsamplePassName

- **类型**: `function`
- **签名**: `(level: number) => string`
- **说明**: Authoritative Bloom vertical blur/upsample pass name for level `levelCount-1..0`.

### BrowserDynamicImageSource

- **类型**: `type`
- **签名**: `type BrowserDynamicImageSource = | HTMLCanvasElement | OffscreenCanvas | ImageBitmap | VideoFrame`

### BufferId

- **类型**: `type`
- **签名**: `type BufferId = number & { readonly __kernelBrand: 'BufferId' }`

### buildBakedFieldCompositeWgsl

- **类型**: `function`
- **签名**: `(mode: BakedFieldGBufferMode) => string`

### buildBakedFieldGatherWgsl

- **类型**: `function`
- **签名**: `(mode: BakedFieldGBufferMode) => string`

### buildBakedFieldUpsampleWgsl

- **类型**: `function`
- **签名**: `(mode: BakedFieldGBufferMode) => string`

### buildBloomDownsampleComputeShader

- **类型**: `function`
- **签名**: `(quality?: number) => string`
- **说明**: Build the single-dispatch compute downsample shader matching the active `bloomQuality` tier.

### buildCompactVsOutStructWgsl

- **类型**: `function`
- **签名**: `(cfg?: CompactVsOutConfig) => string`

### buildCompressedSkinningVertexWgsl

- **类型**: `function`
- **签名**: `(jointArrayIdent?: string) => string`

### buildForwardDepthPrepassCustomWgsl

- **类型**: `function`
- **签名**: `(custom?: ForwardScreenShadowReceiverCustomOptions) => string`

### buildForwardDirectionalShadowRouteALayouts

- **类型**: `function`
- **签名**: `(options?: ForwardDirectionalShadowRouteAWgslOptions) => ForwardDirectionalShadowRouteABindGroupLayouts`
- **说明**: Explicit `KernelBindGroupLayoutEntry` arrays matching `7122a08ab8~1:forward-directional-shadow.wgsl`.

### buildForwardDirectionalShadowRouteAWgsl

- **类型**: `function`
- **签名**: `(options?: ForwardDirectionalShadowRouteAWgslOptions) => string`
- **说明**: Builds standalone authoritative Route A `#5368` projection WGSL matching `7122a08ab8~1:forward-directional-shadow.wgsl`.

### buildForwardScreenShadowReceiverWgsl

- **类型**: `function`
- **签名**: `(custom?: ForwardScreenShadowReceiverCustomOptions) => string`

### buildGtaoApplyWgsl

- **类型**: `function`
- **签名**: `(msaaDepth: boolean) => string`

### buildGtaoDenoiseWgsl

- **类型**: `function`
- **签名**: `(axis: "horizontal" | "vertical") => string`
- **说明**: Builds the UE 5.8.1 / Jimenez 2016 separable 5-tap plane-aware bilateral spatial filter shader.

### buildGtaoHorizonWgsl

- **类型**: `function`
- **签名**: `(msaaDepth: boolean) => string`

### buildHzbPyramidPlan

- **类型**: `function`
- **签名**: `(width: number, height: number) => HzbPyramidPlan`
- **说明**: Derive the complete WebGPU floor-halved HZB mip pyramid plan and exact byte budget without allocating GPU resources.

### buildKernel4BglCustomDeferredGbufferWgsl

- **类型**: `function`
- **签名**: `(options: Kernel4BglCustomSurfaceOptions, compact?: boolean) => string`

### buildKernel4BglCustomGBufferWgsl

- **类型**: `function`
- **签名**: `(rawOptions: Kernel4BglCustomSurfaceOptions) => string`
- **说明**: Composes a 4-BGL G-Buffer MRT WGSL program (`normal`, `diffuse`, `metal_rough`, `roughness`) reusing the exact `@group(1)` bindings, vertex deformation (`positionNode`), and fragment TSL surface evalu

### buildKernel4BglCustomShadowCasterWgsl

- **类型**: `function`
- **签名**: `(options: Kernel4BglCustomShadowCasterOptions) => string`

### buildKernel4BglCustomShadowWgsl

- **类型**: `function`
- **签名**: `(rawOptions: Kernel4BglCustomSurfaceOptions & { readonly alphaTest?: boolean; readonly fsShadowWgsl?: string; }) => string`
- **说明**: Composes a 4-BGL depth-only shadow shader reusing the exact `@group(1)` material uniform, custom textures/storage buffers, vertex deformation (`positionNode`), and optional fragment alpha-test (`alpha

### buildKernel4BglCustomSurfaceWgsl

- **类型**: `function`
- **签名**: `(options: Kernel4BglCustomSurfaceOptions) => string`
- **说明**: Composes a custom 4-BGL surface WGSL program sharing the exact View/Scene/Instance bindings, 48-light Cook-Torrance GGX lighting, shadow PCF, HDR IBL, and fog of `WGSL_KERNEL_4BGL_PBR`.

### buildKernelDepthPyramidPlan

- **类型**: `function`
- **签名**: `(width: number, height: number, options?: { readonly paddedView?: boolean; readonly mipLevelLimit?: number; }) => KernelDepthPyramidPlan`
- **说明**: Derives the HZB pyramid extent and mip chain for a view of `width x height`.

### buildPreOpaqueAtmosphereBackgroundWgsl

- **类型**: `function`
- **签名**: `(source?: string) => string`
- **说明**: Removes the post-opaque depth-discard guard from `ATMOSPHERE_BACKGROUND_WGSL` to recover the pure pre-opaque `atmosphere-background.wgsl` shader (runs before `main`/`g-buffer` with `loadOp: 'clear'` a

### buildSmaaLookupData

- **类型**: `function`
- **签名**: `() => { readonly area: Uint8Array; readonly search: Uint8Array; }`

### buildSsgiApplyWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildSsgiTemporalWgsl

- **类型**: `function`
- **签名**: `(msaaDepth: boolean) => string`

### buildSsgiTraceWgsl

- **类型**: `function`
- **签名**: `(options: BuildSsgiTraceWgslOptions) => string`

### BuildSsgiTraceWgslOptions

- **类型**: `interface`
- **签名**: `interface BuildSsgiTraceWgslOptions { msaaDepth; hasHzb }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `msaaDepth` | 是 | `boolean` |
| `hasHzb` | 是 | `boolean` |

### buildStandardMaterial4BglWgsl

- **类型**: `function`
- **签名**: `(input: StandardMaterialShaderBuildInput) => BuiltStandardMaterial4BglProgram`

### buildStandardMaterialCompanionPrograms

- **类型**: `function`
- **签名**: `(input: StandardMaterialShaderBuildInput) => ReadonlyMap<StandardMaterialShaderPass, BuiltStandardMaterial4BglProgram>`

### buildTangentFrame32VertexDecodeWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildTier1CustomMaterialLayout

- **类型**: `function`
- **签名**: `(activeSlots: readonly number[], maxSampledTexturesPerStage?: number, reservedStageTextures?: number) => readonly KernelCustomMaterialLayoutEntry[]`

### BuiltStandardMaterial4BglProgram

- **类型**: `interface`
- **签名**: `interface BuiltStandardMaterial4BglProgram { wgsl; tier; pass; programKey; layoutFamilyId; customMaterialLayout; kernelCustomMaterialLayout; activeSlots, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wgsl` | 是 | `string` |
| `tier` | 是 | `0 \| 1` |
| `pass` | 是 | `StandardMaterialShaderPass` |
| `programKey` | 是 | `StandardMaterialProgramKey` |
| `layoutFamilyId` | 是 | `number` |
| `customMaterialLayout` | 是 | `readonly ExtendedCustomMaterialLayoutEntry[]` |
| `kernelCustomMaterialLayout` | 是 | `readonly ExtendedCustomMaterialLayoutEntry[]` |
| `activeSlots` | 是 | `readonly number[]` |
| `extraVec4Count` | 是 | `number` |
| `totalUboFloats` | 是 | `number` |
| `fragmentTextureCount` | 是 | `number` |
| `fragmentSamplerCount` | 是 | `number` |
| `vertexEntryPoint` | 是 | `string` |
| `fragmentEntryPoint` | 是 | `string` |
| `requiresMaskedPrepass` | 是 | `boolean` |
| `companionPasses` | 是 | `readonly StandardMaterialShaderPass[]` |
| `vertexBufferLayouts` | 是 | `readonly GPUVertexBufferLayout[]` |

### CameraPostEffectPassInput

- **类型**: `interface`
- **签名**: `interface CameraPostEffectPassInput { shaderKey; code; usesDepth; paramBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shaderKey` | 是 | `string` |
| `code` | 是 | `string` |
| `usesDepth` | 是 | `boolean` |
| `paramBytes` | 是 | `Uint8Array` |

### CameraPostEffectsKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface CameraPostEffectsKernelFeatureHandle { feature; setEffects; hasActiveEffects; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setEffects` | 是 | `(effects: readonly CameraPostEffectPassInput[]) => boolean` |
| `hasActiveEffects` | 是 | `() => boolean` |
| `dispose` | 是 | `() => void` |

### CameraPostEffectsKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface CameraPostEffectsKernelFeatureOptions { name?; stage?; hdrFormat?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### CANONICAL_VERTEX_LAYOUT_SIGNATURES

- **类型**: `const`
- **签名**: `readonly (readonly [number, string])[]`

### CanonicalMaterialTextureSlotName

- **类型**: `type`
- **签名**: `type CanonicalMaterialTextureSlotName = (typeof STANDARD_MATERIAL_TEXTURE_SLOTS)[number]`

### canonicalStandardMaterialSlotName

- **类型**: `function`
- **签名**: `(slotIndex: number) => CanonicalMaterialTextureSlotName`

### CAPSULE_SHADOW_MAX_FRAME_CAPSULES

- **类型**: `const`
- **签名**: `1024`

### CAPSULE_SHADOW_MAX_PER_TILE

- **类型**: `const`
- **签名**: `32`

### CAPSULE_SHADOW_ROUTE_B_CAPSULES_FORMAT

- **类型**: `const`
- **签名**: `GPUTextureFormat`

### CAPSULE_SHADOW_ROUTE_B_TILES_FORMAT

- **类型**: `const`
- **签名**: `GPUTextureFormat`

### CAPSULE_SHADOW_TEXTURE_WIDTH

- **类型**: `const`
- **签名**: `256`
- **说明**: Row width (in texels) of the Route B `capsules` (`rgba32float`) and `capsuleTiles` (`rgba32uint`) textures.

### CAPSULE_SHADOW_TILE_COUNT_BITS

- **类型**: `const`
- **签名**: `6`

### CAPSULE_SHADOW_TILE_INDEX_CAPACITY

- **类型**: `const`
- **签名**: `65536`

### CAPSULE_SHADOW_TILE_SIZE

- **类型**: `const`
- **签名**: `16`

### CAPSULE_SHADOW_WORLD_STRIDE

- **类型**: `const`
- **签名**: `8`

### CapsuleShadowBinningStats

- **类型**: `interface`
- **签名**: `interface CapsuleShadowBinningStats { capsuleCount; droppedCapsules; tileCount; tileOverflow }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `capsuleCount` | 是 | `number` |
| `droppedCapsules` | 是 | `number` |
| `tileCount` | 是 | `number` |
| `tileOverflow` | 是 | `number` |

### CapsuleShadowBinResult

- **类型**: `interface`
- **签名**: `interface CapsuleShadowBinResult { sortedCapsules; tilesU32; tileWords; tilesX; tilesY; toLightX; toLightY; toLightZ, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sortedCapsules` | 是 | `Float32Array` |
| `tilesU32` | 是 | `Uint32Array` |
| `tileWords` | 是 | `number` |
| `tilesX` | 是 | `number` |
| `tilesY` | 是 | `number` |
| `toLightX` | 是 | `number` |
| `toLightY` | 是 | `number` |
| `toLightZ` | 是 | `number` |
| `coneHalfAngle` | 是 | `number` |
| `stats` | 是 | `CapsuleShadowBinningStats` |

### CapsuleShadowKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface CapsuleShadowKernelFeatureHandle { feature; setParams; getRuntimeInput; getLastStats; setEnabled; trim; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setParams` | 是 | `(params: CapsuleShadowRuntimeInput) => void` |
| `getRuntimeInput` | 是 | `() => CapsuleShadowRuntimeInput` |
| `getLastStats` | 是 | `() => CapsuleShadowBinningStats` |
| `setEnabled` | 是 | `(enabled: boolean) => void` |
| `trim` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### CapsuleShadowKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface CapsuleShadowKernelFeatureOptions { name?; stage?; hdrFormat?; enabled?; useUniformFallback?; supportsMsaaDepth?; routeBConsumed? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |
| `useUniformFallback` | 否 | `boolean \| undefined` |
| `supportsMsaaDepth` | 否 | `boolean \| undefined` |
| `routeBConsumed` | 否 | `boolean \| undefined` |

### CapsuleShadowRouteBPackResult

- **类型**: `interface`
- **签名**: `interface CapsuleShadowRouteBPackResult { width; capsuleRows; tileRows; capsuleFloats; tileWordsU32; capsuleBytes; tileBytes; coneHalfAngle, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `capsuleRows` | 是 | `number` |
| `tileRows` | 是 | `number` |
| `capsuleFloats` | 是 | `Float32Array` |
| `tileWordsU32` | 是 | `Uint32Array` |
| `capsuleBytes` | 是 | `Uint8Array` |
| `tileBytes` | 是 | `Uint8Array` |
| `coneHalfAngle` | 是 | `number` |
| `tilesX` | 是 | `number` |
| `tilesY` | 是 | `number` |
| `stats` | 是 | `CapsuleShadowBinningStats` |

### CapsuleShadowRouteBPrepared

- **类型**: `interface`
- **签名**: `interface CapsuleShadowRouteBPrepared { active; capsulesTextureId; capsuleTilesTextureId; width; capsuleHeight; tileHeight; coneHalfAngle; tilesX, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `capsulesTextureId` | 是 | `TextureId` |
| `capsuleTilesTextureId` | 是 | `TextureId` |
| `width` | 是 | `number` |
| `capsuleHeight` | 是 | `number` |
| `tileHeight` | 是 | `number` |
| `coneHalfAngle` | 是 | `number` |
| `tilesX` | 是 | `number` |
| `tilesY` | 是 | `number` |
| `stats` | 是 | `CapsuleShadowBinningStats` |

### CapsuleShadowRouteBProducer

- **类型**: `interface`
- **签名**: `interface CapsuleShadowRouteBProducer { prepareRouteBTextures; isRouteBActive; setRouteBConsumed; isRouteBConsumed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepareRouteBTextures` | 是 | `(frame: KernelStandardPipelineFrame, width: number, height: number) => Result<CapsuleShadowRouteBPrepared, KernelError>` |
| `isRouteBActive` | 是 | `() => boolean` |
| `setRouteBConsumed` | 是 | `(consumed: boolean) => void` |
| `isRouteBConsumed` | 是 | `() => boolean` |

### CapsuleShadowRouteBTextureExtent

- **类型**: `interface`
- **签名**: `interface CapsuleShadowRouteBTextureExtent { width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### CapsuleShadowRuntimeInput

- **类型**: `interface`
- **签名**: `interface CapsuleShadowRuntimeInput { active; capsules; capsuleCount; lightDirection; lightAngularRadius?; ambientFloor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `capsules` | 是 | `Float32Array` |
| `capsuleCount` | 是 | `number` |
| `lightDirection` | 是 | `readonly [number, number, number]` |
| `lightAngularRadius` | 否 | `number \| undefined` |
| `ambientFloor` | 否 | `number \| undefined` |

### CapsuleShadowTileBinner

- **类型**: `class`
- **签名**: `class CapsuleShadowTileBinner { ensureTileWords(), trimToBaseline(), bin() }`
- **说明**: Zero-allocation steady-state capsule shadow sorter & 16x16 screen-tile binner.

### capsuleTileTableWords

- **类型**: `function`
- **签名**: `(width: number, height: number) => number`
- **说明**: Tile table words for a lighting target: headers plus the shared index pool.

### ChangedShadowBoundsTracker

- **类型**: `class`
- **签名**: `class ChangedShadowBoundsTracker { reset(), markUnbounded(), recordBox(), recordTransformedBox(), mergeFrom(), intersectsFrustum() }`
- **说明**: Zero-allocation accumulator for world-space AABBs of shadow casters that moved, were inserted, updated, or removed since the last shadow evaluation.

### classifyMaterialEarlyPassRouting

- **类型**: `function`
- **签名**: `(input: MaterialEarlyPassRoutingInput) => MaterialEarlyPassRoutingResult`

### classifyOitMaterial

- **类型**: `function`
- **签名**: `(material: OitMaterialEligibilityInput) => OitTransparentDrawEligibility`
- **说明**: Classifies a high-level material / draw input for Weighted Blended OIT eligibility.

### classifyOitTransparentDraw

- **类型**: `function`
- **签名**: `(input: OitTransparentDrawInput) => OitTransparentDrawEligibility`
- **说明**: Classifies one transparent draw for Weighted Blended OIT accumulation, ported verbatim from `9f09ae2490~1:packages/render/src/oit/eligibility.ts`.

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

### CMD_DRAW_OCCLUSION_RETEST

- **类型**: `const`
- **签名**: `24`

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

### collectExtendedMapSlotsFromMaterialInput

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput) => readonly CanonicalMaterialTextureSlotName[]`

### COLOR_DOMAIN_DISPLAY_ENCODED

- **类型**: `const`
- **签名**: `2`

### COLOR_DOMAIN_LINEAR_HDR

- **类型**: `const`
- **签名**: `0`

### COLOR_DOMAIN_LINEAR_LDR

- **类型**: `const`
- **签名**: `1`

### commitTemporalViewHistory

- **类型**: `function`
- **签名**: `(snapshot: TemporalViewHistorySnapshot, current: TemporalViewEvaluationInput, unjitteredViewProj: ArrayLike<number>) => void`

### CompactVsOutConfig

- **类型**: `interface`
- **签名**: `interface CompactVsOutConfig { structName?; includeWorldPos?; includeTangent?; includeVertexColor?; includeLocalPos?; extraUvPairs?; includeVelocityClipDelta? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `structName` | 否 | `string \| undefined` |
| `includeWorldPos` | 否 | `boolean \| undefined` |
| `includeTangent` | 否 | `boolean \| undefined` |
| `includeVertexColor` | 否 | `boolean \| undefined` |
| `includeLocalPos` | 否 | `boolean \| undefined` |
| `extraUvPairs` | 否 | `0 \| 1 \| 2 \| 3 \| undefined` |
| `includeVelocityClipDelta` | 否 | `boolean \| undefined` |

### comparisonSamplerDescriptor

- **类型**: `value`
- **签名**: `any`

### CompiledKernelGraph

- **类型**: `class`
- **签名**: `class CompiledKernelGraph { inspect(), getExecutedPassNames(), getLastMergedPassCount(), record(), execute(), allocateRetainedRasterDescs(), createRetainedRasterPassDesc(), updateRetainedRasterPassDesc() }`

### CompiledKernelGraphInfo

- **类型**: `interface`
- **签名**: `interface CompiledKernelGraphInfo { surfaceSize; resources; passes; rasterBatches; dependencies; installedFeatures }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surfaceSize` | 是 | `{ readonly width: number; readonly height: number }` |
| `resources` | 是 | `readonly KernelGraphResourceInfo[]` |
| `passes` | 是 | `readonly KernelGraphPassInfo[]` |
| `rasterBatches` | 是 | `readonly KernelGraphRasterBatchInfo[]` |
| `dependencies` | 是 | `readonly KernelGraphDependencyInfo[]` |
| `installedFeatures` | 是 | `readonly { readonly name: string; readonly stage: KernelRenderFeatureStage; }[]` |

### CompiledSurfaceModule

- **类型**: `interface`
- **签名**: `interface CompiledSurfaceModule { cacheKey; wgsl; uniformByteLength; dynamicUniformIndices }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cacheKey` | 是 | `string` |
| `wgsl` | 是 | `string` |
| `uniformByteLength` | 是 | `number` |
| `dynamicUniformIndices` | 是 | `readonly number[]` |

### compileKernelRenderPipeline

- **类型**: `function`
- **签名**: `<Frame>(pipeline: KernelRenderPipeline<Frame>, features: readonly KernelRenderFeature<Frame>[], options: KernelRenderGraphCompileOptions) => Result<CompiledKernelGraph<Frame>, KernelError>`
- **说明**: Compiles a declarative `KernelRenderPipeline` with ordered user `KernelRenderFeature`s.

### compileSurfaceWgslModule

- **类型**: `function`
- **签名**: `(hostWgsl: string, desc: SurfaceShaderDescriptor) => CompiledSurfaceModule`
- **说明**: Links a frontend-provided `eval_surface()` WGSL snippet into the canonical `packages/shader/src/surface-host.wgsl` template with zero custom IR.

### computeBloomStageWeights

- **类型**: `function`
- **签名**: `(level: number, levelCount: number, radius: number, packed: boolean) => { readonly weight: number; readonly coarserWeight: number; }`

### computeCapsuleConeHalfAngle

- **类型**: `function`
- **签名**: `(angularRadiusRadians: number) => number`
- **说明**: Light-source cone half-angle: five times the authored angular radius, clamped.

### computeCapsuleReach

- **类型**: `function`
- **签名**: `(length: number, radius: number, lightSin: number) => number`
- **说明**: Shadow reach of an occluder of length `length` and radius `radius`: its ground shadow ends within `(L + 2r) / sin(elevation)`.

### computeCapsuleShadowTextureExtent

- **类型**: `function`
- **签名**: `(enabled: boolean) => CapsuleShadowRouteBTextureExtent`
- **说明**: 2D `rgba32float` extent for Route B `forward-capsules` (2 texels per capsule, 256 texels per row).

### computeCapsuleShadowTileTextureExtent

- **类型**: `function`
- **签名**: `(targetWidth: number, targetHeight: number, enabled: boolean) => CapsuleShadowRouteBTextureExtent`
- **说明**: 2D `rgba32uint` extent for Route B `forward-capsule-tiles` (4 u32 words per texel, 256 texels per row).

### computeCompactVsOutVaryingCount

- **类型**: `function`
- **签名**: `(cfg?: CompactVsOutConfig) => number`

### computeEnvPmremMipCount

- **类型**: `function`
- **签名**: `(faceSize: number) => { readonly faceSize: number; readonly mipCount: number; }`
- **说明**: Computes the exact power-of-two base face size and PMREM mip count (`>= 4`).

### computeFallbackTargetCascades

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput, light: KernelStandardLightInput, dx: number, dy: number, dz: number, cascadeCount: number, cascadeVps: readonly Float32Array[], cascadeCamPositions: readonly [numb…`

### computeForwardShadowFarDepth

- **类型**: `function`
- **签名**: `(clipSplits: ArrayLike<number>, cascadeCount: number) => number`
- **说明**: Reverse-Z viewport `minDepth` for directional depth-bounds culling (`max(0, clipSplits[cascadeCount - 1] - 1e-5)`).

### computeHzbPyramidBytes

- **类型**: `function`
- **签名**: `(width: number, height: number) => number`
- **说明**: Exact GPU byte footprint of one `r32float` HZB mip pyramid of size `width x height`.

### computeInterleavedBounds

- **类型**: `function`
- **签名**: `(vertices: Float32Array, strideFloats: number) => { readonly min: [number, number, number]; readonly max: [number, number, number]; }`
- **说明**: Computes axis-aligned local bounds from interleaved vertices of the given float stride.

### computeMaterialRenderStateBits

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, transparent: boolean, additive: boolean, masked: boolean) => number`

### computeMorphLocalAabb

- **类型**: `function`
- **签名**: `(baseAabb: ArrayLike<number>, targets: readonly Pick<MorphGeometryTargetInput, "position">[], weights: ArrayLike<number>, targetCount?: number, outAabb?: Float32Array) => Float32Array`
- **说明**: Computes a conservative local-space AABB enclosing every weighted morph target delta, including negative weights, rounded outward to IEEE-754 float32 bounds.

### computePointShadowBounds

- **类型**: `function`
- **签名**: `(position: readonly [number, number, number], range: number, worldToClip: Float32Array, width: number, height: number) => ForwardShadowProjectionRect | undefined`

### computePointShadowFaceMatricesReverseZ

- **类型**: `function`
- **签名**: `(position: readonly [number, number, number], near: number, far: number, outFaceVps: readonly Float32Array[], viewScratch?: Float32Array<ArrayBuffer>, projScratch?: Float32Array<ArrayBuffer>) => void`
- **说明**: Computes the 6 Reverse-Z (`[near, far] -> [1.0, 0.0]`) cube-face shadow view-projection matrices (`[+X, -X, +Y, -Y, +Z, -Z]`) for an omnidirectional PointLight, reflecting clip X to match WebGPU cubem

### computePreViewTranslationF64

- **类型**: `function`
- **签名**: `(cameraPosition: readonly [number, number, number]) => readonly [number, number, number]`

### computePssmSplits

- **类型**: `function`
- **签名**: `(near: number, far: number, lambda: number, cascadeCount: number, outSplits: Float32Array) => void`

### computeReverseZClipDepth

- **类型**: `function`
- **签名**: `(projection: ArrayLike<number>, distance: number) => number`
- **说明**: Reverse-Z NDC clip depth for positive view distance `distance`.

### computeSoftParticleFadeReverseZ

- **类型**: `function`
- **签名**: `(particleNdcZ: number, sceneNdcZ: number, fadeDistance: number) => number`
- **说明**: Reverse-Z soft-particle fade factor matching `packages/vfx/src/shaders/billboard.wgsl`.

### computeSpotShadowBounds

- **类型**: `function`
- **签名**: `(spotVolumeMat: Float32Array, corners: Float64Array, width: number, height: number) => ForwardShadowProjectionRect | undefined`

### computeSpotShadowMatrixReverseZ

- **类型**: `function`
- **签名**: `(position: readonly [number, number, number], direction: readonly [number, number, number], outerConeCos: number, near: number, far: number, outVp: Float32Array, viewScratch?: Float32Array<ArrayBuffe…`
- **说明**: Computes a Reverse-Z (`[near, far] -> [1.0, 0.0]`) perspective view-projection matrix for a SpotLight shadow layer into `outVp` without allocating when scratch buffers are provided.

### computeStereoEyeRects

- **类型**: `function`
- **签名**: `(width: number, height: number, layout: 0 | 1) => { readonly first: StereoEyeRect; readonly second: StereoEyeRect; }`
- **说明**: Computes exact integer eye viewport/scissor rects covering the full output surface with zero overlap and zero 1px center seam on odd widths or heights.

### computeTexelSnappedCascades

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput, light: KernelStandardLightInput, dx: number, dy: number, dz: number, tileDim: number, cascadeCount: number, cascadeVps: readonly Float32Array[], cascadeCullVps: re…`
- **说明**: Computes texel/page-snapped cascade shadow VP matrices in Reverse-Z WebGPU `[1, 0]` depth.

### computeTsrJitter

- **类型**: `function`
- **签名**: `(frameIndex: number, renderWidth: number, renderHeight: number, renderScale: number, outNdc: [number, number], outPixels?: [number, number], usePrimePeriod?: boolean) => void`
- **说明**: Computes Halton(2, 3) subpixel jitter in input pixels `[-0.5, +0.5]` and NDC `[-1/W, +1/W]`.

### COPY_TEX_TO_BUFFER_FLAG

- **类型**: `const`
- **签名**: `2147483648`

### createAtmosphereSkyKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi & Partial<KernelOwnedAssetApi>, options?: AtmosphereSkyKernelFeatureOptions) => Result<AtmosphereSkyKernelFeatureHandle, KernelError>`
- **说明**: Creates a Single-Authority Physical Atmosphere Sky `KernelRenderFeature` over `KernelRenderGraph`, executing `@forgeax/engine-shader` atmosphere LUTs, background sky, aerial perspective + height fog c

### createAutoExposureKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelOwnedAssetApi, options?: AutoExposureKernelFeatureOptions) => Result<AutoExposureKernelFeatureHandle, KernelError>`

### createBakedFieldKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: BakedFieldKernelFeatureOptions) => Result<BakedFieldKernelFeatureHandle, KernelError>`

### createBloomBlurUboBank

- **类型**: `function`
- **签名**: `() => BloomBlurUboBank`

### createCameraPostEffectsKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelOwnedAssetApi, options?: CameraPostEffectsKernelFeatureOptions) => Result<CameraPostEffectsKernelFeatureHandle, KernelError>`

### createCapsuleShadowKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: CapsuleShadowKernelFeatureOptions) => Result<CapsuleShadowKernelFeatureHandle, KernelError>`

### createCsmRetainedState

- **类型**: `function`
- **签名**: `() => CsmRetainedState`

### createCustomFullscreenFeature

- **类型**: `function`
- **签名**: `<TGraph extends SrpGraphSink = SrpGraphSink>(options: CustomFullscreenPassOptions<TGraph>) => SrpRenderFeature<TGraph>`
- **说明**: Creates a standard pluggable fullscreen WGSL SRP RenderFeature.

### createDebugDrawKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: DebugDrawKernelFeatureOptions) => Result<DebugDrawKernelFeatureHandle, KernelError>`
- **说明**: Creates a unified `DebugDrawKernelFeature` operating directly on `KernelRenderGraph` with shared `targets.sceneDepth` occlusion support and zero `packages/rhi` coupling.

### createDefaultMaterialSamplerDesc

- **类型**: `function`
- **签名**: `(maxAnisotropy?: number) => KernelSamplerDesc`

### createDeferredPipeline

- **类型**: `function`
- **签名**: `<TGraph extends SrpGraphSink = SrpGraphSink>(options?: DeferredPipelineOptions<TGraph>) => SrpPipelineComposer<TGraph>`
- **说明**: Deferred G-Buffer SRP Pipeline composer.

### createDepthOfFieldKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelOwnedAssetApi, options?: DepthOfFieldKernelFeatureOptions) => Result<DepthOfFieldKernelFeatureHandle, KernelError>`
- **说明**: Constructs the physical multi-pass Depth of Field `KernelRenderFeature`.

### createDepthPyramidKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: DepthPyramidKernelFeatureOptions) => Result<DepthPyramidKernelFeatureHandle, KernelError>`

### createDesktopForwardPipeline

- **类型**: `function`
- **签名**: `<TGraph extends SrpGraphSink = SrpGraphSink>(options?: DesktopForwardOptions<TGraph>) => SrpPipelineComposer<TGraph>`
- **说明**: Desktop Forward HDR SRP Pipeline composer.

### createEditorAssistanceKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi & KernelOwnedAssetApi, options?: EditorAssistanceKernelFeatureOptions) => Result<EditorAssistanceKernelFeatureHandle, KernelError>`
- **说明**: Creates an Editor Assistance Overlay `KernelRenderFeature` over `KernelRenderGraph`.

### createForwardDirectionalShadowRouteAShaders

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: ForwardDirectionalShadowRouteAWgslOptions & { readonly depthFormat?: GPUTextureFormat | undefined; }) => Result<ForwardDirectionalShadowRouteAShaders, KernelError>`
- **说明**: Registers Route A `#5368` directional + lazy punctual shaders with Reverse-Z depth-bounds culling and per-channel `writeMask`.

### createFroxelVolumetricFogFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: FroxelVolumetricFogFeatureOptions) => Result<FroxelVolumetricFogFeatureHandle, KernelError>`
- **说明**: Creates the single canonical 4-pass Froxel Volumetric Fog `KernelRenderFeature`.

### createGtaoGpuResources

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, outputFormat?: GPUTextureFormat, applyFormat?: GPUTextureFormat, supportsMsaaDepth?: boolean) => Result<GtaoGpuResources, KernelError>`

### createGtaoKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: GtaoKernelFeatureOptions) => Result<GtaoKernelFeatureHandle, KernelError>`
- **说明**: Creates a GTAO `KernelRenderFeature` bridging into unified pre-lighting / pre-opaque HDRP GTAO.

### createKernelDeferredSsrShaders

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, hdrFormat: GPUTextureFormat, supportsCompute: boolean, supportsStorageTexture?: boolean) => Result<KernelDeferredSsrShaders, KernelError>`
- **说明**: Registers the authoritative deferred HZB SSR shader programs from `@forgeax/engine-shader`.

### createKernelDepthPyramidShaders

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, supportsCompute: boolean, supportsStorageTexture?: boolean, supportsMsaaDepth?: boolean) => Result<KernelDepthPyramidShaders, KernelError>`
- **说明**: Registers the shared per-view HZB depth pyramid shader programs from `@forgeax/engine-shader`.

### createKernelHdrpAoShaders

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, _hdrFormat: GPUTextureFormat, supportsCompute: boolean, supportsStorageTexture?: boolean) => Result<KernelHdrpAoShaders, KernelError>`
- **说明**: Registers the authoritative HDRP SSAO & GTAO shader programs from `@forgeax/engine-shader`.

### createKernelStandardPipeline

- **类型**: `function`
- **签名**: `(topology: KernelStandardGraphTopology, deps?: KernelStandardPipelineRuntimeDeps) => KernelRenderPipeline<KernelStandardPipelineFrame>`
- **说明**: Constructs a declarative Standard 3D PBR `KernelRenderPipeline` for the given immutable topology.

### createKernelViewHzb

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: AddKernelDepthPyramidOptions) => ReadKernelViewHzb`
- **说明**: Binds ONE lazy memoized depth pyramid to a specific opaque depth version.

### createKernelViewHzbRegistry

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, base: KernelViewHzbRegistryBaseOptions) => KernelViewHzbRegistry`
- **说明**: Per-view HZB registry enforcing single-authority memoization per `(depth, reduction)`: all consumers of the same depth version share ONE `hzb` furthest pyramid, and `hzb-closest` is allocated ONLY whe

### createLightShaftsKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi & KernelOwnedAssetApi, options?: LightShaftsKernelFeatureOptions) => Result<LightShaftsKernelFeatureHandle, KernelError>`
- **说明**: Creates the canonical 4-pass Screen-Space Sun Light Shafts `KernelRenderFeature` over `KernelRenderGraph`.

### createLumenHwrtKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options: LumenHwrtKernelFeatureOptions) => Result<LumenHwrtKernelFeatureHandle, KernelError>`

### createMobile1PassForwardPipeline

- **类型**: `function`
- **签名**: `<TGraph extends SrpGraphSink = SrpGraphSink>(options?: Mobile1PassForwardOptions<TGraph>) => SrpPipelineComposer<TGraph>`
- **说明**: Mobile 1-Pass Forward LDR SRP Pipeline composer.

### createMorphGeometryKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: MorphGeometryKernelFeatureOptions) => Result<MorphGeometryKernelFeatureHandle, KernelError>`

### createOcclusionCullKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, pyramid: DepthPyramidKernelFeatureHandle, options?: OcclusionCullKernelFeatureOptions) => Result<OcclusionCullKernelFeatureHandle, KernelError>`
- **说明**: Creates the occlusion test over `pyramid`, which must be built only from frames that set `occlusionCandidates`.

### createOitAccumulateColorAttachments

- **类型**: `function`
- **签名**: `<Frame = KernelStandardPipelineFrame>(targets: OitGraphTargets) => readonly [KernelGraphColorAttachment<Frame>, KernelGraphColorAttachment<Frame>]`
- **说明**: Builds the 2-MRT `colorAttachments` array for `standard-oit-accumulate` with frozen clear values (`[0, 0, 0, 1]` on `oit-accum`, `[0, 0, 0, 0]` on `oit-weight`) and 4x MSAA resolve.

### createOitAccumulateColorTargets

- **类型**: `function`
- **签名**: `(r16floatRenderable?: boolean) => readonly [KernelColorTargetDesc, KernelColorTargetDesc]`
- **说明**: Returns the 2-MRT `colorTargets` descriptor for `standard-oit-accumulate` pipelines, sharing `OIT_SHARED_BLEND_STATE` identically across `oit-accum` and `oit-weight`.

### createOitAccumulateDepthStencil

- **类型**: `function`
- **签名**: `(depthFormat?: OitDepthFormat) => KernelDepthStencilDesc`
- **说明**: Returns the read-only Reverse-Z depth-stencil state for `standard-oit-accumulate` pipelines.

### createOitCompositeKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: OitCompositeKernelFeatureOptions) => Result<OitCompositeKernelFeatureHandle, KernelError>`
- **说明**: Creates the Weighted Blended OIT composite `KernelRenderFeature` over `KernelRenderGraph`.

### createOptInFeature

- **类型**: `function`
- **签名**: `<TGraph extends SrpGraphSink = SrpGraphSink>(id: string, order: number, isActive: (ctx: Readonly<SrpFrameContext<TGraph>>) => boolean, setup: (ctx: SrpFrameContext<TGraph>) => void, dispose?: () => v…`
- **说明**: Helper for opt-in built-in features (Sky, GTAO, SSR, Fog, TSR, Bloom, Water, Cloud).

### createOutlineKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: OutlineKernelFeatureOptions) => Result<OutlineKernelFeatureHandle, KernelError>`

### createPipelineTargets

- **类型**: `function`
- **签名**: `(init: { readonly sceneColor: KernelGraphTextureHandle; readonly outputTarget: KernelGraphTextureHandle; readonly hdrFormat?: GPUTextureFormat | undefined; readonly sceneDepth?: KernelGraphTextureHan…`
- **说明**: Creates a mutable target carrier supporting ping-pong `currentColor` handoff across features.

### createPlanarMipDownsampleShader

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, format?: GPUTextureFormat, label?: string) => Result<ShaderProgramId, KernelError>`
- **说明**: Registers the pure-raster bilinear downsample shader used for planar reflection mip chains.

### createPlanarReflectionKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: PlanarReflectionKernelFeatureOptions) => Result<PlanarReflectionKernelFeatureHandle, KernelError>`
- **说明**: Creates a Planar Reflection `KernelRenderFeature` over `KernelRenderGraph`.

### createPointsLinesKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: { readonly hdrFormat?: GPUTextureFormat | undefined; }) => Result<PointsLinesKernelFeatureHandle, KernelError>`

### createProjectedDecalKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: ProjectedDecalKernelFeatureOptions) => Result<ProjectedDecalKernelFeatureHandle, KernelError>`

### createSceneVelocityKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: SceneVelocityKernelFeatureOptions) => Result<SceneVelocityKernelFeatureHandle, KernelError>`

### createSharedHzbKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: Omit<DepthPyramidKernelFeatureOptions, "mode">) => Result<DepthPyramidKernelFeatureHandle, KernelError>`
- **说明**: Convenience constructor for a feature that publishes the single shared per-view padded HZB via `depth-pyramid.ts`, reusing `targets.extras.hzb` whenever already constructed.

### createSmaaGpuResources

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, outputFormat?: GPUTextureFormat, linearLdrFormat?: GPUTextureFormat, options?: SmaaGpuResourcesOptions) => Result<SmaaGpuResources, KernelError>`
- **说明**: Allocates persistent SMAA 1x Medium LUT textures (Area 80x80 RG8, Search 66x33 R8), linear clamp sampler, and stencil-aware fullscreen shader programs.

### createSmaaKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: SmaaKernelFeatureOptions) => Result<SmaaKernelFeatureHandle, KernelError>`
- **说明**: Creates a self-contained SMAA 1x Medium `KernelRenderFeature` for `KernelStandardSceneRenderer`.

### createSsgiGpuResources

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, aoFormat?: GPUTextureFormat, giFormat?: GPUTextureFormat, hdrFormat?: GPUTextureFormat) => Result<SsgiGpuResources, KernelError>`
- **说明**: Creates reusable SSGI GPU shaders and sampler owned by a renderer or post-process controller.

### createSsgiKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: SsgiKernelFeatureOptions) => Result<SsgiKernelFeatureHandle, KernelError>`
- **说明**: Creates a first-class SSGI `KernelRenderFeature` (`kernel.ssgi`) for `KernelStandardSceneRenderer`: - Automatically consumes shared `targets.extras.hzb` when present (graceful raw-depth fallback) - Pu

### createSsrKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: SsrKernelFeatureOptions) => Result<SsrKernelFeatureHandle, KernelError>`
- **说明**: Creates an HZB-accelerated Screen-Space Reflections (`SsrKernelFeature`).

### createStereoCompositeKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: StereoCompositeKernelFeatureOptions) => Result<StereoCompositeKernelFeatureHandle, KernelError>`
- **说明**: Creates a Stereo Output Composite `KernelRenderFeature` over `KernelRenderGraph`.

### createSubsurfaceScatterKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: SubsurfaceScatterKernelFeatureOptions) => Result<SubsurfaceScatterKernelFeatureHandle, KernelError>`
- **说明**: Creates a Burley Normalized Screen-Space Subsurface Scattering `KernelRenderFeature` over `KernelRenderGraph`, reading separated diffuse irradiance, G-Buffer profile/normal/albedo/material, and scene 

### createTaaKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelOwnedAssetApi, options?: TaaKernelFeatureOptions) => Result<TaaKernelFeatureHandle, KernelError>`
- **说明**: Creates a Temporal Anti-Aliasing (`TaaKernelFeature`) running directly on `KernelRenderGraph` with `TemporalHistoryPool` ping-pong storage and YCoCg variance clipping.

### createTemporalViewHistorySnapshot

- **类型**: `function`
- **签名**: `() => TemporalViewHistorySnapshot`

### createTexelSnappedCsmScratch

- **类型**: `function`
- **签名**: `() => TexelSnappedCsmScratch`

### createTsrCameraJitterScratch

- **类型**: `function`
- **签名**: `() => TsrCameraJitterScratch`

### createTsrKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelOwnedAssetApi, options?: TsrKernelFeatureOptions) => Result<TsrKernelFeatureHandle, KernelError>`

### createUnavailableR32FloatReceipt

- **类型**: `value`
- **签名**: `any`

### createVfxKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: VfxKernelFeatureOptions) => Result<VfxKernelFeatureHandle, KernelError>`
- **说明**: Creates a depth-tested billboard VFX `KernelRenderFeature` over `KernelRenderGraph`.

### createWaterAdvancedKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: WaterAdvancedKernelFeatureOptions) => Result<WaterAdvancedKernelFeatureHandle, KernelError>`
- **说明**: Creates the Underwater View, Meniscus & Analytic Wave-Hessian Caustics `KernelRenderFeature` on `KernelRenderGraph`, compiling `WATER_UNDERWATER_WGSL` directly from `@forgeax/engine-shader`.

### createWebGpuFlags

- **类型**: `value`
- **签名**: `any`

### CsmRetainedState

- **类型**: `interface`
- **签名**: `interface CsmRetainedState { validCount; lightDirX; lightDirY; lightDirZ; tileDim; matrices; worldUnitsPerTexel; lightDepthSpan }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `validCount` | 是 | `number` |
| `lightDirX` | 是 | `number` |
| `lightDirY` | 是 | `number` |
| `lightDirZ` | 是 | `number` |
| `tileDim` | 是 | `number` |
| `matrices` | 是 | `readonly Float32Array[]` |
| `worldUnitsPerTexel` | 是 | `Float32Array` |
| `lightDepthSpan` | 是 | `Float32Array` |

### CsmSliceSphere

- **类型**: `interface`
- **签名**: `interface CsmSliceSphere { cx; cy; cz; radius }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cx` | 是 | `number` |
| `cy` | 是 | `number` |
| `cz` | 是 | `number` |
| `radius` | 是 | `number` |

### cubeArrayDepthDescriptor

- **类型**: `value`
- **签名**: `any`

### cubeArrayDepthFaceView

- **类型**: `value`
- **签名**: `any`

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

### CustomFullscreenPassOptions

- **类型**: `interface`
- **签名**: `interface CustomFullscreenPassOptions { id; order?; wgsl; reads; writes; isEnabled?; onExecute? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `order` | 否 | `number \| undefined` |
| `wgsl` | 是 | `string` |
| `reads` | 是 | `readonly string[]` |
| `writes` | 是 | `readonly string[]` |
| `isEnabled` | 否 | `((ctx: Readonly<SrpFrameContext<TGraph>>) => boolean) \| undefined` |
| `onExecute` | 否 | `((ctx: SrpFrameContext<TGraph>, wgsl: string) => void) \| undefined` |

### DebugDrawBatchSource

- **类型**: `interface`
- **签名**: `interface DebugDrawBatchSource { hasPending?; take }`
- **说明**: Structural port satisfied by `@forgeax/engine-render/debug-draw`'s `DebugDrawSource`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasPending` | 否 | `() => boolean` |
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

### decodeKernelJournal

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => { readonly ok: true; readonly journal: KernelJournal; } | { readonly ok: false; readonly reason: string; }`

### decodeTangentFrame32Word

- **类型**: `function`
- **签名**: `(word: number, out: Float32Array | number[], offset?: number) => void`

### DeduplicatedSlotSamplersPlan

- **类型**: `interface`
- **签名**: `interface DeduplicatedSlotSamplersPlan { uniqueSamplers; samplerIndexBySlot }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uniqueSamplers` | 是 | `readonly KernelSamplerDesc[]` |
| `samplerIndexBySlot` | 是 | `ReadonlyMap<string, number>` |

### deduplicateMaterialSlotSamplers

- **类型**: `function`
- **签名**: `(entries: readonly MaterialSlotSamplerEntry[]) => DeduplicatedSlotSamplersPlan`

### DEFAULT_MATERIAL_SAMPLER_MAX_ANISOTROPY

- **类型**: `const`
- **签名**: `4`

### DEFAULT_STATIC_SHADOW_BUDGET_BYTES

- **类型**: `const`
- **签名**: `number`

### DEFAULT_STATIC_SHADOW_SETTLE_FRAMES

- **类型**: `const`
- **签名**: `8`
- **说明**: UE5 `ComputeWholeSceneShadowCacheModes` settle hysteresis (PR #4979): hold single merged pass for 8 frames after any shadow VP movement before rebuilding a split static shadow layer.

### DeferredPipelineOptions

- **类型**: `interface`
- **签名**: `interface DeferredPipelineOptions { hasDynamicShadows?; hasTransparent?; features? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasDynamicShadows` | 否 | `(ctx: Readonly<SrpFrameContext<TGraph>>) => boolean` |
| `hasTransparent` | 否 | `(ctx: Readonly<SrpFrameContext<TGraph>>) => boolean` |
| `features` | 否 | `readonly SrpRenderFeature<TGraph>[]` |

### DELTA_FLAG_BASELINE

- **类型**: `const`
- **签名**: `number`

### DELTA_FLAG_CLEAR_SCENE

- **类型**: `const`
- **签名**: `number`

### DELTA_FLAG_TEMPORAL_RESET

- **类型**: `const`
- **签名**: `number`

### DEPTH_PYRAMID_EMPTY_DEPTH

- **类型**: `const`
- **签名**: `3.402823e+38`
- **说明**: Empty-depth sentinel matching `depth-pyramid-sample.wgsl` (`DEPTH_PYRAMID_EMPTY_DEPTH`).

### DEPTH_PYRAMID_FORMAT

- **类型**: `const`
- **签名**: `"r32float"`
- **说明**: Storage/sampled texture format used by every per-view HZB depth pyramid.

### DEPTH_PYRAMID_MAX_LEVELS

- **类型**: `const`
- **签名**: `14`
- **说明**: Levels a pyramid can have: enough to reduce a 16384-texel side to one texel.

### DEPTH_PYRAMID_SEED_MSAA_BINDING

- **类型**: `const`
- **签名**: `3`
- **说明**: Authoritative `@binding(3)` slot for `texture_depth_multisampled_2d` in MSAA HZB compute seed.

### DepthOfFieldBlurSide

- **类型**: `type`
- **签名**: `type DepthOfFieldBlurSide = 'both' | 'near' | 'far'`

### DepthOfFieldKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface DepthOfFieldKernelFeatureHandle { feature; featureName; configureTopology; inspect; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `configureTopology` | 是 | `(next: { readonly blurSide: DepthOfFieldBlurSide; readonly isMsaaDepth: boolean;…) => boolean` |
| `inspect` | 是 | `(enabled: boolean) => DepthOfFieldKernelInspection` |
| `dispose` | 是 | `() => void` |

### DepthOfFieldKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface DepthOfFieldKernelFeatureOptions { name?; stage?; hdrFormat?; blurSide?; isMsaaDepth?; outputWidth?; outputHeight?; supportsCompute?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `blurSide` | 否 | `DepthOfFieldBlurSide \| undefined` |
| `isMsaaDepth` | 否 | `boolean \| undefined` |
| `outputWidth` | 否 | `number \| undefined` |
| `outputHeight` | 否 | `number \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `supportsStorageTexture` | 否 | `boolean \| undefined` |
| `supportsMsaaDepth` | 否 | `boolean \| undefined` |
| `rg16floatRenderable` | 否 | `boolean \| undefined` |
| `rgba16floatRenderable` | 否 | `boolean \| undefined` |

### DepthOfFieldKernelInspection

- **类型**: `interface`
- **签名**: `interface DepthOfFieldKernelInspection { enabled; status; blurSide; passCount; outputExtent; workExtent; passNames }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `status` | 是 | `'active' \| 'off'` |
| `blurSide` | 是 | `DepthOfFieldBlurSide` |
| `passCount` | 是 | `number` |
| `outputExtent` | 是 | `{ readonly width: number; readonly height: number }` |
| `workExtent` | 是 | `{ readonly width: number; readonly height: number }` |
| `passNames` | 是 | `readonly string[]` |

### DepthPyramidFeatureMode

- **类型**: `type`
- **签名**: `type DepthPyramidFeatureMode = 'occlusion-ndc' | 'shared-hzb'`

### DepthPyramidInspection

- **类型**: `interface`
- **签名**: `interface DepthPyramidInspection { texture; levels; bytes; builds; resizes; viewProj }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `TextureId \| undefined` |
| `levels` | 是 | `readonly DepthPyramidLevel[]` |
| `bytes` | 是 | `number` |
| `builds` | 是 | `number` |
| `resizes` | 是 | `number` |
| `viewProj` | 是 | `Float32Array \| undefined` |

### DepthPyramidKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface DepthPyramidKernelFeatureHandle { feature; inspect; texture; viewProjection; sharedOutput?; retire; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `inspect` | 是 | `() => DepthPyramidInspection` |
| `texture` | 是 | `() => TextureId \| undefined` |
| `viewProjection` | 是 | `() => Float32Array` |
| `sharedOutput` | 否 | `() => KernelDepthPyramidGraphOutput \| undefined` |
| `retire` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### DepthPyramidKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface DepthPyramidKernelFeatureOptions { name?; stage?; mode?; coarsestSide?; supportsMsaaDepth?; supportsCompute?; supportsStorageTexture?; shaders?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `mode` | 否 | `DepthPyramidFeatureMode \| undefined` |
| `coarsestSide` | 否 | `number \| undefined` |
| `supportsMsaaDepth` | 否 | `boolean \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `supportsStorageTexture` | 否 | `boolean \| undefined` |
| `shaders` | 否 | `KernelDepthPyramidShaders \| undefined` |
| `paddedView` | 否 | `boolean \| undefined` |
| `mipLevelLimit` | 否 | `number \| undefined` |
| `reduction` | 否 | `KernelDepthPyramidReduction \| undefined` |
| `when` | 否 | `((frame: KernelStandardPipelineFrame) => boolean) \| undefined` |

### DepthPyramidLevel

- **类型**: `interface`
- **签名**: `interface DepthPyramidLevel { width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### depthPyramidLevelSizes

- **类型**: `function`
- **签名**: `(width: number, height: number, coarsestSide?: number) => readonly (readonly [number, number])[]`
- **说明**: Level sizes for a scene depth of the given size, finest first.

### deriveBloomLevelDimensions

- **类型**: `function`
- **签名**: `(outputWidth: number, outputHeight: number, quality?: number) => readonly BloomLevelDimension[]`
- **说明**: Derive the bounded ceil-halving Bloom pyramid dimensions starting from half-res D0.

### deriveFroxelExtent

- **类型**: `function`
- **签名**: `(surface: { readonly width: number; readonly height: number; }, depth?: number, tileSize?: number) => FroxelVolumetricExtent`
- **说明**: Matches historical `deriveVolumetricFogExtent` in `packages/render/src/volume/resources.ts`.

### deriveFroxelResolvedExtent

- **类型**: `function`
- **签名**: `(surface: { readonly width: number; readonly height: number; }, froxelTileSize?: number) => FroxelVolumetricExtent`
- **说明**: Matches historical `deriveVolumetricFogResolvedExtent` in `packages/render/src/volume/resources.ts`.

### deriveRayQueryCaps

- **类型**: `value`
- **签名**: `any`

### deriveStandardMaterialProgramKey

- **类型**: `function`
- **签名**: `(input: StandardMaterialShaderBuildInput) => StandardMaterialProgramKey`

### deriveTemporalViewEvaluationInput

- **类型**: `function`
- **签名**: `(frame: KernelStandardPipelineFrame, width: number, height: number, viewIdOverride?: string) => TemporalViewEvaluationInput`

### DesktopForwardOptions

- **类型**: `interface`
- **签名**: `interface DesktopForwardOptions { enablePrepass?; hasDynamicShadows?; hasTransparent?; features? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enablePrepass` | 否 | `boolean` |
| `hasDynamicShadows` | 否 | `(ctx: Readonly<SrpFrameContext<TGraph>>) => boolean` |
| `hasTransparent` | 否 | `(ctx: Readonly<SrpFrameContext<TGraph>>) => boolean` |
| `features` | 否 | `readonly SrpRenderFeature<TGraph>[]` |

### destroyKernelDepthPyramidShaders

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, shaders: KernelDepthPyramidShaders) => void`
- **说明**: Destroys every non-zero shader program owned by a `KernelDepthPyramidShaders` set.

### DIRECT_LIGHT_SLOT_BYTES

- **类型**: `const`
- **签名**: `number`

### DIRECT_LIGHT_SLOT_FLOATS

- **类型**: `const`
- **签名**: `28`

### directionalCascadeDue

- **类型**: `function`
- **签名**: `(cascade: number, frame: number) => boolean`
- **说明**: Cascade 0 plus at most one far cascade is due on a content-miss frame: period = 2^c, firing when `frame % period === period / 2`.

### DRAW_FLAG_DYNAMIC_ONLY

- **类型**: `const`
- **签名**: `number`

### DRAW_FLAG_GPU_DRIVEN

- **类型**: `const`
- **签名**: `number`

### DRAW_FLAG_INSTANCING

- **类型**: `const`
- **签名**: `number`

### DRAW_FLAG_OCCLUSION_CANDIDATES

- **类型**: `const`
- **签名**: `number`
- **说明**: The list's instance-row slots are published as the frame's occlusion candidates.

### DRAW_FLAG_OCCLUSION_INDIRECT

- **类型**: `const`
- **签名**: `number`
- **说明**: With `DRAW_FLAG_OCCLUSION_CANDIDATES`: the list's indexed single-object draws are drawn indirectly, with instance counts and rows that a GPU pass must fill in the same frame.

### DRAW_FLAG_SEEDED_DEPTH

- **类型**: `const`
- **签名**: `number`
- **说明**: Depth buffer is already prepass-seeded: disables depth writes for depth-writing materials and promotes EZPMM (`RENDER_STATE_SEEDED_EQUAL`) materials to `RENDER_STATE_DEPTH_EQUAL`.

### DRAW_FLAG_SHADOW_CASTER_ONLY

- **类型**: `const`
- **签名**: `number`

### DRAW_FLAG_SORT_BY_QUEUE

- **类型**: `const`
- **签名**: `number`

### DRAW_FLAG_STATIC_ONLY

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

### EditorAssistanceKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface EditorAssistanceKernelFeatureHandle { feature; featureName; setGeometry; clear; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `setGeometry` | 是 | `(occluded: Float32Array, always: Float32Array) => void` |
| `clear` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### EditorAssistanceKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface EditorAssistanceKernelFeatureOptions { name?; stage?; outputFormat?; maxVertices?; supportsMsaaDepth?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `outputFormat` | 否 | `GPUTextureFormat \| undefined` |
| `maxVertices` | 否 | `number \| undefined` |
| `supportsMsaaDepth` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### encodeKernelShadingModelCode

- **类型**: `function`
- **签名**: `(model: KernelShadingModel | undefined) => number`

### encodeSubsurfaceCompactProfile

- **类型**: `function`
- **签名**: `(rgb: readonly [number, number, number]) => number`
- **说明**: Encodes a RGB millimetre mean-free-path triplet `[r, g, b]` into a 24-bit compact profile entry.

### encodeTangentFrame32Word

- **类型**: `function`
- **签名**: `(nxIn: number, nyIn: number, nzIn: number, txIn: number, tyIn: number, tzIn: number, handedness?: number) => number`

### ensureKernelModuleReady

- **类型**: `function`
- **签名**: `(options?: EnsureKernelModuleReadyOptions) => Promise<unknown>`
- **说明**: The initialized WASM module that contains the kernel.

### EnsureKernelModuleReadyOptions

- **类型**: `interface`
- **签名**: `interface EnsureKernelModuleReadyOptions { initFn? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `initFn` | 否 | `() => Promise<unknown>` |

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

### evaluateTemporalViewResetReason

- **类型**: `function`
- **签名**: `(current: TemporalViewEvaluationInput, previous: TemporalViewHistorySnapshot | undefined) => TemporalViewResetReason | undefined`

### EXTENDED_LIGHTING_REQUIRED_SAMPLED_TEXTURES

- **类型**: `const`
- **签名**: `28`
- **说明**: Required sampled-texture limit for the extended lighting scene layout.

### ExtendedCustomMaterialLayoutEntry

- **类型**: `interface`
- **签名**: `interface ExtendedCustomMaterialLayoutEntry { slotName?; slotIndex? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slotName` | 否 | `CanonicalMaterialTextureSlotName \| undefined` |
| `slotIndex` | 否 | `number \| undefined` |

### ExtendedSlotUvRecordInput

- **类型**: `interface`
- **签名**: `interface ExtendedSlotUvRecordInput { texCoord?; flipY?; offset?; scale?; uvScale?; rotation?; scroll? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texCoord` | 否 | `number \| undefined` |
| `flipY` | 否 | `boolean \| undefined` |
| `offset` | 否 | `readonly [number, number] \| undefined` |
| `scale` | 否 | `readonly [number, number] \| undefined` |
| `uvScale` | 否 | `readonly [number, number] \| undefined` |
| `rotation` | 否 | `number \| undefined` |
| `scroll` | 否 | `readonly [number, number] \| undefined` |

### ExtendedTextureSlotName

- **类型**: `type`
- **签名**: `type ExtendedTextureSlotName = CanonicalMaterialTextureSlotName`

### extractFrustumPlanes

- **类型**: `function`
- **签名**: `(vp: ArrayLike<number>, out24: Float32Array, dropNearPlane?: boolean) => void`
- **说明**: Extracts 6 normalized Gribb-Hartmann frustum planes (`[nx, ny, nz, d]` x 6) from a column-major WebGPU (`z in [0, 1]`) view-projection matrix into `out24`.

### extractNormalizedFrustumPlanes

- **类型**: `function`
- **签名**: `(m: ArrayLike<number>, out: Float32Array) => Float32Array`
- **说明**: Extracts 6 normalized Gribb-Hartmann frustum planes (WebGPU [0, 1] depth) from column-major VP.

### extractProjectionNearFar

- **类型**: `function`
- **签名**: `(camera: { readonly near?: number | undefined; readonly far?: number | undefined; readonly proj?: ArrayLike<number> | undefined; }) => { readonly near: number; readonly far: number; readonly isOrtho:…`
- **说明**: Extracts finite, infinite-Reverse-Z-safe `[near, far, isOrtho]` camera projection parameters for `depth-pyramid-sample.wgsl:linearizeViewDepth` (`DTL-P0-6`).

### extractPsoKeyVertexLayoutId

- **类型**: `function`
- **签名**: `(w0: number) => number`

### extractReverseZShadowFrustumPlanes

- **类型**: `function`
- **签名**: `(vp: ArrayLike<number>, out24: Float32Array, clampNear?: boolean) => Float32Array`
- **说明**: Extracts normalized frustum planes (`[nx, ny, nz, d]` x 6) from a Reverse-Z WebGPU (`[1, 0]`) shadow view-projection matrix.

### f32ToBits

- **类型**: `function`
- **签名**: `(v: number) => number`

### FEATURE_OUTLINE

- **类型**: `const`
- **签名**: `"kernel.outline"`

### FEATURE_POINTS_LINES

- **类型**: `const`
- **签名**: `"kernel.points-lines"`

### FEATURE_SCENE_VELOCITY

- **类型**: `const`
- **签名**: `"kernel.scene-velocity"`

### FEATURE_SSGI

- **类型**: `const`
- **签名**: `"kernel.ssgi"`

### findSubsurfaceScatterFeature

- **类型**: `function`
- **签名**: `<Frame>(features: readonly KernelRenderFeature<Frame>[], name?: string) => KernelRenderFeature<Frame> | undefined`
- **说明**: Finds the active subsurface-scatter feature in a pipeline feature list so Deferred lane builders can install it immediately after Deferred Lighting + GI and before `tsr-measure-opaque` / Deferred SSR 

### fingerprintSurfaceDescriptor

- **类型**: `function`
- **签名**: `(desc: SurfaceShaderDescriptor) => string`
- **说明**: Deterministic FNV-1a 32-bit fingerprint for lightweight disk/memory shader caching.

### Float32SlabTable

- **类型**: `class`
- **签名**: `class Float32SlabTable { ensureSlotCapacity(), alloc(), ensureSlot(), free(), isAlive(), isDirty(), markDirty(), clearDirty() }`

### float32ToHalf

- **类型**: `function`
- **签名**: `(val: number) => number`

### FORWARD_AO_ONLY_HZB_MIPS

- **类型**: `const`
- **签名**: `1`
- **说明**: Forward AO-only HZB budget: mip 0 only (shared by `ssao-calc` and Route A `inlineAo`).

### FORWARD_DIRECTIONAL_SHADOW_PASS

- **类型**: `const`
- **签名**: `"forward-directional-shadow"`

### FORWARD_INLINE_SSR_HZB_MIPS

- **类型**: `const`
- **签名**: `6`
- **说明**: Forward Inline SSR HZB budget: 6 mips (`traceSsrRay` reads up to mip 5).

### FORWARD_SCREEN_AO_EXTRA_KEY

- **类型**: `const`
- **签名**: `"forwardScreenAo"`
- **说明**: Targets extra key publishing pre-opaque single-channel Forward AO (`r8unorm`).

### FORWARD_SCREEN_SHADOW_CASCADE_COUNT

- **类型**: `const`
- **签名**: `4`

### FORWARD_SCREEN_SHADOW_MATRIX_FLOATS

- **类型**: `const`
- **签名**: `number`

### FORWARD_SCREEN_SHADOW_SPOT_COUNT

- **类型**: `const`
- **签名**: `4`

### FORWARD_SCREEN_SKYLIGHT_UBO_BYTES

- **类型**: `const`
- **签名**: `number`

### FORWARD_SCREEN_SKYLIGHT_UBO_FLOATS

- **类型**: `const`
- **签名**: `20`

### FORWARD_SHADOW_AO_SOURCE

- **类型**: `const`
- **签名**: `{ readonly off: 0; readonly inlineSsao: 1; readonly precomputedAo: 2; }`

### FORWARD_SHADOW_COLOR_ENTRY

- **类型**: `const`
- **签名**: `"fs_forward_sun_shadow"`

### FORWARD_SHADOW_PROJ_UBO_BYTES

- **类型**: `const`
- **签名**: `number`

### FORWARD_SHADOW_PROJ_UBO_FLOATS

- **类型**: `const`
- **签名**: `140`

### ForwardDirectionalShadowRouteABindGroupLayouts

- **类型**: `interface`
- **签名**: `interface ForwardDirectionalShadowRouteABindGroupLayouts { group0; group1 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `group0` | 是 | `readonly KernelBindGroupLayoutEntry[]` |
| `group1` | 是 | `readonly KernelBindGroupLayoutEntry[]` |

### ForwardDirectionalShadowRouteAPassInput

- **类型**: `interface`
- **签名**: `interface ForwardDirectionalShadowRouteAPassInput { admission; depth; directionalShadowMap?; spotShadowMap?; pointShadowMap?; aoTexture?; hzbTexture?; shadowSampler, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `admission` | 是 | `Extract<ForwardShadowAdmission, { mode: 'screen' }>` |
| `depth` | 是 | `KernelGraphTextureHandle` |
| `directionalShadowMap` | 否 | `KernelGraphTextureHandle \| undefined` |
| `spotShadowMap` | 否 | `KernelGraphTextureHandle \| undefined` |
| `pointShadowMap` | 否 | `KernelGraphTextureHandle \| undefined` |
| `aoTexture` | 否 | `KernelGraphTextureHandle \| undefined` |
| `hzbTexture` | 否 | `KernelGraphTextureHandle \| undefined` |
| `shadowSampler` | 是 | `SamplerId` |
| `shaders` | 是 | `ForwardDirectionalShadowRouteAShaders` |
| `lightsBuffer` | 否 | `BufferId \| undefined` |
| `prepareViewUniforms` | 是 | `( frame: KernelStandardPipelineFrame, packer: ScreenToShadowPacker, ) => { readonly viewBytes: Uint…` |
| `targets` | 否 | `KernelPipelineTargets \| undefined` |
| `hasStencil` | 否 | `boolean \| undefined` |

### ForwardDirectionalShadowRouteAShaders

- **类型**: `interface`
- **签名**: `interface ForwardDirectionalShadowRouteAShaders { directionalR8Bounded; directionalR8Fullscreen; directionalRgbaBounded; directionalRgbaFullscreen; projectionDepthSampler; layoutFlags; fallbackDepth2dArray; fallbackDepthCubeArray?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `directionalR8Bounded` | 是 | `ShaderProgramId` |
| `directionalR8Fullscreen` | 是 | `ShaderProgramId` |
| `directionalRgbaBounded` | 是 | `ShaderProgramId` |
| `directionalRgbaFullscreen` | 是 | `ShaderProgramId` |
| `projectionDepthSampler` | 是 | `SamplerId` |
| `layoutFlags` | 是 | `RouteALayoutFlags` |
| `fallbackDepth2dArray` | 是 | `TextureId` |
| `fallbackDepthCubeArray` | 否 | `TextureId \| undefined` |
| `fallbackLightsBuffer` | 否 | `BufferId \| undefined` |
| `uploadPunctualLights` | 否 | `(bytes: Uint8Array) => BufferId \| undefined` |
| `getPunctualShader` | 是 | `(vertexEntry: 'vs_punctual' \| 'vs_point_volume' \| 'vs_spot_volume', fragmentEntr…) => ShaderProgramId` |
| `dispose` | 是 | `() => void` |

### ForwardDirectionalShadowRouteAWgslOptions

- **类型**: `interface`
- **签名**: `interface ForwardDirectionalShadowRouteAWgslOptions { point?; spot?; punctual?; shadowParams? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 否 | `boolean \| undefined` |
| `spot` | 否 | `boolean \| undefined` |
| `punctual` | 否 | `boolean \| undefined` |
| `shadowParams` | 否 | `boolean \| undefined` |

### ForwardOtherScreenInputs

- **类型**: `interface`
- **签名**: `interface ForwardOtherScreenInputs { forwardCapsuleShadows?; projectedDecalCount?; deferredSsrAdmitted?; sceneDataBindingCount? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `forwardCapsuleShadows` | 否 | `boolean \| undefined` |
| `projectedDecalCount` | 否 | `number \| undefined` |
| `deferredSsrAdmitted` | 否 | `boolean \| undefined` |
| `sceneDataBindingCount` | 否 | `number \| undefined` |

### ForwardProjectedLight

- **类型**: `interface`
- **签名**: `interface ForwardProjectedLight { slot; entity?; kind; channel; fade? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slot` | 是 | `number` |
| `entity` | 否 | `number \| undefined` |
| `kind` | 是 | `'point' \| 'spot'` |
| `channel` | 是 | `number` |
| `fade` | 否 | `number \| undefined` |

### ForwardPunctualPlanResult

- **类型**: `interface`
- **签名**: `interface ForwardPunctualPlanResult { kind; lights; channelsBySlot; channelCount; point; spot; hadShadowedLocal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'projected'` |
| `lights` | 是 | `readonly ForwardShadowLightPlanItem[]` |
| `channelsBySlot` | 是 | `Uint8Array` |
| `channelCount` | 是 | `number` |
| `point` | 是 | `boolean` |
| `spot` | 是 | `boolean` |
| `hadShadowedLocal` | 是 | `boolean` |

### ForwardPunctualShadowPlan

- **类型**: `type`
- **签名**: `type ForwardPunctualShadowPlan = | ForwardPunctualPlanResult | { readonly kind: 'raw'; readonly reason: 'channel-overflow' | 'shadow-family' }`

### ForwardScreenShadowConfig

- **类型**: `interface`
- **签名**: `interface ForwardScreenShadowConfig { enabled; format; directional; contact; ambientOcclusion; aoRadius; aoBias; aoIntensity, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `format` | 是 | `'r8unorm' \| 'rgba8unorm'` |
| `directional` | 是 | `boolean` |
| `contact` | 是 | `boolean` |
| `ambientOcclusion` | 是 | `boolean` |
| `aoRadius` | 是 | `number` |
| `aoBias` | 是 | `number` |
| `aoIntensity` | 是 | `number` |
| `aoStrength` | 是 | `number` |
| `gatherSpot` | 是 | `boolean` |
| `viewFade` | 是 | `boolean` |
| `pointShadowsPublished` | 是 | `boolean` |
| `neutral` | 是 | `boolean` |
| `spotMode` | 是 | `false \| 'uniform' \| 'compact'` |
| `plan` | 是 | `ForwardPunctualPlanResult` |

### ForwardScreenShadowReceiverCustomOptions

- **类型**: `interface`
- **签名**: `interface ForwardScreenShadowReceiverCustomOptions { skinned?; extraVec4Count?; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl?; fsSurfaceWgsl? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skinned` | 否 | `boolean \| undefined` |
| `extraVec4Count` | 否 | `number \| undefined` |
| `extraGroup1BindingsWgsl` | 否 | `string \| undefined` |
| `helperWgsl` | 否 | `string \| undefined` |
| `vsDeformWgsl` | 否 | `string \| undefined` |
| `fsSurfaceWgsl` | 否 | `string \| undefined` |

### ForwardShadowAdmission

- **类型**: `type`
- **签名**: `type ForwardShadowAdmission = | { readonly mode: 'screen'; readonly format: 'r8unorm' | 'rgba8unorm'; readonly directional?: false; readonly contact?: true; readonly ambientOcclusion?: true; readonly…`

### ForwardShadowAdmissionInput

- **类型**: `interface`
- **签名**: `interface ForwardShadowAdmissionInput { renderPath; directOutput?; forwardPrepass?; width; height; display?; clearOnly?; opaqueLane?, … (+24) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderPath` | 是 | `'forward' \| 'deferred'` |
| `directOutput` | 否 | `boolean \| undefined` |
| `forwardPrepass` | 否 | `boolean \| undefined` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `display` | 否 | `boolean \| undefined` |
| `clearOnly` | 否 | `boolean \| undefined` |
| `opaqueLane` | 否 | `'forward' \| 'deferred' \| undefined` |
| `storageBuffer` | 是 | `boolean` |
| `sampleCount` | 是 | `1 \| 4` |
| `resolvedDepthReady` | 否 | `boolean \| undefined` |
| `programAvailable` | 否 | `boolean \| undefined` |
| `coverage` | 是 | `boolean` |
| `materialSceneDepth` | 否 | `boolean \| undefined` |
| `unfoggedOpaque` | 否 | `boolean \| undefined` |
| `water` | 否 | `boolean \| undefined` |
| `transmissionActiveCount` | 否 | `number \| undefined` |
| `directionalShadow` | 是 | `boolean` |
| `forwardContactShadows` | 否 | `boolean \| undefined` |
| `customShadowViewProjection` | 否 | `boolean \| undefined` |
| `shadowBiasMode` | 否 | `number \| undefined` |
| `hasTerrainReceivers` | 否 | `boolean \| undefined` |
| `pointCount` | 是 | `number` |
| `spotCount` | 是 | `number` |
| `ambientOcclusion` | 否 | `boolean \| undefined` |
| `aoAvailable` | 否 | `boolean \| undefined` |
| `inlineSsr` | 否 | `boolean \| undefined` |
| `gatherSpot` | 否 | `boolean \| undefined` |
| `viewFade` | 否 | `boolean \| undefined` |
| `clusteredLightingAvailable` | 否 | `boolean \| undefined` |
| `hasUniformShadowParams` | 否 | `boolean \| undefined` |
| `punctualPlan` | 否 | `ForwardPunctualShadowPlan \| undefined` |

### ForwardShadowAoSource

- **类型**: `type`
- **签名**: `type ForwardShadowAoSource = (typeof FORWARD_SHADOW_AO_SOURCE)[keyof typeof FORWARD_SHADOW_AO_SOURCE]`

### ForwardShadowInspection

- **类型**: `type`
- **签名**: `type ForwardShadowInspection = | Extract<ForwardShadowAdmission, { mode: 'raw' }> | (Extract<ForwardShadowAdmission, { mode: 'screen' }> & { readonly projectedLights: number; readonly punctual?: NonN…`

### ForwardShadowLightPlanItem

- **类型**: `interface`
- **签名**: `interface ForwardShadowLightPlanItem { slot; entity?; kind; channel; fade; shadowFilter; shadowIntensity; spotSlot, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slot` | 是 | `number` |
| `entity` | 否 | `number \| undefined` |
| `kind` | 是 | `'point' \| 'spot'` |
| `channel` | 是 | `number` |
| `fade` | 是 | `number` |
| `shadowFilter` | 是 | `number` |
| `shadowIntensity` | 是 | `number` |
| `spotSlot` | 是 | `number` |
| `spotAtlasTile` | 是 | `number` |
| `pointBaseSlot` | 是 | `number` |
| `pointAtlasLayer` | 是 | `number` |

### ForwardShadowProjectionRect

- **类型**: `interface`
- **签名**: `interface ForwardShadowProjectionRect { x; y; width; height; depth; volume? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `depth` | 是 | `number` |
| `volume` | 否 | `'front' \| 'back' \| undefined` |

### FrameRecorder

- **类型**: `class`
- **签名**: `class FrameRecorder { bindExternalCmds(), reset(), ensureWords(), ensureUniformBytes(), writeUniform(), acquireTempTexture(), beginBindingSet(), packDepthAttachmentFlags() }`
- **说明**: Reusable zero-allocation imperative frame command recorder.

### FrameResourceSlots

- **类型**: `interface`
- **签名**: `interface FrameResourceSlots { sceneColor?; sceneDepth?; gbufferAlbedo?; gbufferNormal?; gbufferMaterial?; shadowAtlas?; motionVectors?; historyColor?, … (+1) }`
- **说明**: Canonical per-frame transient/persistent texture resource slots shared across RenderFeatures.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneColor` | 否 | `number` |
| `sceneDepth` | 否 | `number` |
| `gbufferAlbedo` | 否 | `number` |
| `gbufferNormal` | 否 | `number` |
| `gbufferMaterial` | 否 | `number` |
| `shadowAtlas` | 否 | `number` |
| `motionVectors` | 否 | `number` |
| `historyColor` | 否 | `number` |
| `uiTarget` | 否 | `number` |

### FrameSubmitReceipt

- **类型**: `interface`
- **签名**: `interface FrameSubmitReceipt { frameId; sceneRevision; status; submittedPassCount; mergedPassCount; executedPasses?; submittedDrawCount; submittedSceneDrawCount?, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `sceneRevision` | 是 | `number` |
| `status` | 是 | `'ready' \| 'pending-pipelines' \| 'failed'` |
| `submittedPassCount` | 是 | `number` |
| `mergedPassCount` | 是 | `number` |
| `executedPasses` | 否 | `number \| undefined` |
| `submittedDrawCount` | 是 | `number` |
| `submittedSceneDrawCount` | 否 | `number \| undefined` |
| `submittedTriangleCount` | 否 | `number \| undefined` |
| `submittedIndirectCount` | 是 | `number` |
| `pendingPipelineCount` | 是 | `number` |
| `firstMissingObjectId` | 是 | `RenderObjectId \| 0` |
| `firstMissingSubmesh` | 是 | `number` |
| `poolTextureCount` | 是 | `number` |
| `poolAllocations` | 是 | `number` |
| `poolReuses` | 是 | `number` |
| `resolvedPhysicalCommands` | 是 | `Uint32Array` |
| `submittedBitmap` | 是 | `Uint32Array` |

### FroxelVolumetricExtent

- **类型**: `interface`
- **签名**: `interface FroxelVolumetricExtent { width; height; depth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `depth` | 是 | `number` |

### FroxelVolumetricFogFeatureHandle

- **类型**: `interface`
- **签名**: `interface FroxelVolumetricFogFeatureHandle { feature; featureName; setMedia; setGlobalFog; setLightFunctionAtlas; setQuality; configureExtent; resetHistory, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `setMedia` | 是 | `(media: readonly FroxelVolumetricMediumInput[] \| undefined) => boolean` |
| `setGlobalFog` | 是 | `(options: FroxelVolumetricGlobalOptions \| undefined) => boolean` |
| `setLightFunctionAtlas` | 是 | `(bindings: FroxelVolumetricLightFunctionBindings \| undefined) => void` |
| `setQuality` | 是 | `(quality: FroxelVolumetricQuality) => boolean` |
| `configureExtent` | 是 | `(surfaceWidth: number, surfaceHeight: number, logicalDepth?: number) => boolean` |
| `resetHistory` | 是 | `() => void` |
| `trimHistory` | 是 | `() => void` |
| `inspect` | 是 | `(graph?: CompiledKernelGraphInfo \| undefined, bufferSlots?: number) => FroxelVolumetricFogInspection` |
| `dispose` | 是 | `() => void` |

### FroxelVolumetricFogFeatureOptions

- **类型**: `interface`
- **签名**: `interface FroxelVolumetricFogFeatureOptions { name?; stage?; hdrFormat?; quality?; logicalDepth?; froxelTileSize?; compositeNeighbors?; supportsCompute?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `quality` | 否 | `FroxelVolumetricQuality \| undefined` |
| `logicalDepth` | 否 | `number \| undefined` |
| `froxelTileSize` | 否 | `number \| undefined` |
| `compositeNeighbors` | 否 | `2 \| 4 \| 8 \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |
| `initialMedia` | 否 | `readonly FroxelVolumetricMediumInput[] \| undefined` |

### FroxelVolumetricFogInspection

- **类型**: `interface`
- **签名**: `interface FroxelVolumetricFogInspection { enabled; ownerCount; passCount; froxelExtent; resolvedExtent; quality; compositeNeighbors; frustumCulled, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `ownerCount` | 是 | `number` |
| `passCount` | 是 | `number` |
| `froxelExtent` | 是 | `FroxelVolumetricExtent` |
| `resolvedExtent` | 是 | `FroxelVolumetricExtent` |
| `quality` | 是 | `FroxelVolumetricQuality` |
| `compositeNeighbors` | 是 | `2 \| 4 \| 8` |
| `frustumCulled` | 是 | `boolean` |
| `scissorRect` | 是 | `readonly [number, number, number, number] \| undefined` |
| `historyValid` | 是 | `boolean` |
| `resourceFacts` | 是 | `FroxelVolumetricResourceFacts` |

### FroxelVolumetricGlobalOptions

- **类型**: `interface`
- **签名**: `interface FroxelVolumetricGlobalOptions { density?; near?; far?; heightFalloff?; baseHeight?; albedo?; emission?; anisotropy?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `density` | 否 | `number \| undefined` |
| `near` | 否 | `number \| undefined` |
| `far` | 否 | `number \| undefined` |
| `heightFalloff` | 否 | `number \| undefined` |
| `baseHeight` | 否 | `number \| undefined` |
| `albedo` | 否 | `readonly [number, number, number] \| undefined` |
| `emission` | 否 | `readonly [number, number, number] \| undefined` |
| `anisotropy` | 否 | `number \| undefined` |
| `sunDirection` | 否 | `readonly [number, number, number] \| undefined` |
| `sunColor` | 否 | `readonly [number, number, number] \| undefined` |
| `sunIntensity` | 否 | `number \| undefined` |
| `castShadow` | 否 | `boolean \| undefined` |
| `lightFunctionIndex` | 否 | `number \| undefined` |

### FroxelVolumetricLightFunctionBindings

- **类型**: `interface`
- **签名**: `interface FroxelVolumetricLightFunctionBindings { atlasTextureId?; uvSpan; formatFlags; primaryDirLfIndex; infoBytes?; revision }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `atlasTextureId` | 否 | `TextureId \| undefined` |
| `uvSpan` | 是 | `number` |
| `formatFlags` | 是 | `number` |
| `primaryDirLfIndex` | 是 | `number` |
| `infoBytes` | 否 | `Uint8Array \| undefined` |
| `revision` | 是 | `number` |

### FroxelVolumetricLightKind

- **类型**: `type`
- **签名**: `type FroxelVolumetricLightKind = 'directional' | 'point' | 'spot' | 'point-spot'`

### FroxelVolumetricMediumInput

- **类型**: `interface`
- **签名**: `interface FroxelVolumetricMediumInput { boundsMin?; boundsMax?; extinction; albedo; emission?; anisotropy; maxDistance; samplingMode?, … (+19) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `boundsMin` | 否 | `readonly [number, number, number] \| undefined` |
| `boundsMax` | 否 | `readonly [number, number, number] \| undefined` |
| `extinction` | 是 | `readonly [number, number, number]` |
| `albedo` | 是 | `readonly [number, number, number]` |
| `emission` | 否 | `readonly [number, number, number] \| undefined` |
| `anisotropy` | 是 | `number` |
| `maxDistance` | 是 | `number` |
| `samplingMode` | 否 | `0 \| 1 \| 2 \| 3 \| undefined` |
| `densityTextureId` | 否 | `TextureId \| undefined` |
| `densityLogicalDepth` | 否 | `number \| undefined` |
| `lightKind` | 是 | `FroxelVolumetricLightKind` |
| `lightPosition` | 否 | `readonly [number, number, number] \| undefined` |
| `lightDirection` | 否 | `readonly [number, number, number] \| undefined` |
| `lightColor` | 否 | `readonly [number, number, number] \| undefined` |
| `lightIntensity` | 否 | `number \| undefined` |
| `lightRange` | 否 | `number \| undefined` |
| `lightDecay` | 否 | `number \| undefined` |
| `lightOuterCos` | 否 | `number \| undefined` |
| `lightInnerCos` | 否 | `number \| undefined` |
| `castShadow` | 否 | `boolean \| undefined` |
| `pointLight` | 否 | `FroxelVolumetricPunctualLight \| undefined` |
| `spotLight` | 否 | `FroxelVolumetricPunctualLight \| undefined` |
| `lightFunctionIndex` | 否 | `number \| undefined` |
| `heightFalloff` | 否 | `number \| undefined` |
| `baseHeight` | 否 | `number \| undefined` |
| `worldTimeSeconds` | 否 | `number \| undefined` |
| `revision` | 否 | `number \| undefined` |

### FroxelVolumetricPunctualLight

- **类型**: `interface`
- **签名**: `interface FroxelVolumetricPunctualLight { position; direction?; color; intensity; range; decay; innerCos?; outerCos?, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `readonly [number, number, number]` |
| `direction` | 否 | `readonly [number, number, number] \| undefined` |
| `color` | 是 | `readonly [number, number, number]` |
| `intensity` | 是 | `number` |
| `range` | 是 | `number` |
| `decay` | 是 | `number` |
| `innerCos` | 否 | `number \| undefined` |
| `outerCos` | 否 | `number \| undefined` |
| `shadowTile` | 否 | `number \| undefined` |
| `shadowAtlasSlot` | 否 | `number \| undefined` |
| `shadowBias` | 否 | `number \| undefined` |
| `shadowIntensity` | 否 | `number \| undefined` |
| `pcfWidth` | 否 | `number \| undefined` |
| `lightViewProj` | 否 | `Float32Array \| readonly number[] \| undefined` |
| `hasProjector` | 否 | `boolean \| undefined` |
| `projectorTextureId` | 否 | `TextureId \| undefined` |
| `lightFunctionIndex` | 否 | `number \| undefined` |

### FroxelVolumetricQuality

- **类型**: `type`
- **签名**: `type FroxelVolumetricQuality = 'low' | 'medium' | 'high'`

### FroxelVolumetricResourceFacts

- **类型**: `interface`
- **签名**: `interface FroxelVolumetricResourceFacts { generation; liveResourceCount; currentBytes; historyBytes; scratchBytes; bufferBytes; totalBytes; physicalResourceCount, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `liveResourceCount` | 是 | `number` |
| `currentBytes` | 是 | `number` |
| `historyBytes` | 是 | `number` |
| `scratchBytes` | 是 | `number` |
| `bufferBytes` | 是 | `number` |
| `totalBytes` | 是 | `number` |
| `physicalResourceCount` | 是 | `number` |
| `sampleCount` | 是 | `number` |
| `resolvedPixelCount` | 是 | `number` |

### GenerationalSlotTable

- **类型**: `class`
- **签名**: `class GenerationalSlotTable { insert(), get(), check(), remove(), clear() }`

### getCachedBufferI32View

- **类型**: `function`
- **签名**: `(f: Float32Array) => Int32Array`

### getCachedBufferU32View

- **类型**: `function`
- **签名**: `(f: Float32Array) => Uint32Array`

### getKernelRenderGraphCompileCount

- **类型**: `function`
- **签名**: `() => number`
- **说明**: Total number of `KernelRenderGraphBuilder.compile()` invocations in this process.

### getRegisteredSceneVelocitySource

- **类型**: `function`
- **签名**: `(targets: KernelPipelineTargets) => RegisteredSceneVelocitySource | undefined`

### GPU_BUF_COPY_DST

- **类型**: `const`
- **签名**: `8`

### GPU_BUF_COPY_SRC

- **类型**: `const`
- **签名**: `4`

### GPU_BUF_INDEX

- **类型**: `const`
- **签名**: `16`

### GPU_BUF_INDIRECT

- **类型**: `const`
- **签名**: `256`

### GPU_BUF_STORAGE

- **类型**: `const`
- **签名**: `128`

### GPU_BUF_UNIFORM

- **类型**: `const`
- **签名**: `64`

### GPU_BUF_VERTEX

- **类型**: `const`
- **签名**: `32`

### GpuDrivenIndirectBatchTable

- **类型**: `class`
- **签名**: `class GpuDrivenIndirectBatchTable { beginFrame(), cancelFrame(), ensureBuffer(), record(), uploadBeforeSubmit(), trim(), dispose() }`
- **说明**: Zero-allocation persistent indirect draw argument table (`DrawIndexedIndirectArgs`, 20 B/slot).

### GpuIndirectBatchDevice

- **类型**: `interface`
- **签名**: `interface GpuIndirectBatchDevice { createBuffer; queue }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `createBuffer` | 是 | `(descriptor: GPUBufferDescriptor) => GPUBuffer` |
| `queue` | 是 | `{ writeBuffer( buffer: GPUBuffer, bufferOffset: number, data: Uint8Array, dataOffset?: number, size…` |

### gpuTextureFormatToCode

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => TextureFormatCode`

### GTAO_HORIZON_UNIFORM_FLOATS

- **类型**: `const`
- **签名**: `40`

### GtaoDynamicConfig

- **类型**: `type`
- **签名**: `type GtaoDynamicConfig = Pick< GtaoKernelFeatureOptions, | 'radius' | 'thickness' | 'intensity' | 'fadeDistance' | 'fadeRadius' | 'sliceCount' | 'stepsPerSide' | 'temporalBlend' | 'depthSensitivity' …`

### GtaoGpuResources

- **类型**: `interface`
- **签名**: `interface GtaoGpuResources { horizonShader; horizonMsaaShader; denoiseHShader; denoiseShader; applyShader; applyMsaaShader; outputFormat; applyFormat, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `horizonShader` | 是 | `ShaderProgramId` |
| `horizonMsaaShader` | 是 | `ShaderProgramId` |
| `denoiseHShader` | 是 | `ShaderProgramId` |
| `denoiseShader` | 是 | `ShaderProgramId` |
| `applyShader` | 是 | `ShaderProgramId` |
| `applyMsaaShader` | 是 | `ShaderProgramId` |
| `outputFormat` | 是 | `GPUTextureFormat` |
| `applyFormat` | 是 | `GPUTextureFormat` |
| `dispose` | 是 | `() => void` |

### GtaoKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface GtaoKernelFeatureHandle { feature; isRetiredPostTransparent?; setParams; setConfig?; toHdrpDeferredAoConfig?; toForwardAoConfig?; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `isRetiredPostTransparent` | 否 | `boolean \| undefined` |
| `setParams` | 是 | `(params: GtaoRuntimeParams) => void` |
| `setConfig` | 否 | `(next: GtaoDynamicConfig) => void` |
| `toHdrpDeferredAoConfig` | 否 | `() => NonNullable<KernelStandardFrameInput['deferredAo']>` |
| `toForwardAoConfig` | 否 | `() => NonNullable<KernelStandardPipelineFrame['forwardAoConfig']>` |
| `dispose` | 是 | `() => void` |

### GtaoKernelFeatureMode

- **类型**: `type`
- **签名**: `type GtaoKernelFeatureMode = 'bridge' | 'hdrp-prelighting' | 'legacy-after-opaque'`

### GtaoKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface GtaoKernelFeatureOptions { name?; stage?; mode?; hdrFormat?; strength?; multiBounce?; historyPool?; supportsMsaaDepth?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `mode` | 否 | `GtaoKernelFeatureMode \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `strength` | 否 | `number \| undefined` |
| `multiBounce` | 否 | `boolean \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `supportsMsaaDepth` | 否 | `boolean \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `compactGbuffer` | 否 | `boolean \| undefined` |
| `hdrpAoShaders` | 否 | `KernelHdrpAoShaders \| undefined` |
| `hzbShaders` | 否 | `KernelDepthPyramidShaders \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### GtaoNormalEncoding

- **类型**: `type`
- **签名**: `type GtaoNormalEncoding = 'view' | 'view-packed' | 'world'`

### gtaoNormalEncodingCode

- **类型**: `function`
- **签名**: `(encoding: GtaoNormalEncoding | undefined) => number`

### GtaoPassConfig

- **类型**: `interface`
- **签名**: `interface GtaoPassConfig { radius?; thickness?; intensity?; fadeDistance?; fadeRadius?; sliceCount?; stepsPerSide?; temporalBlend?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 否 | `number \| undefined` |
| `thickness` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `fadeDistance` | 否 | `number \| undefined` |
| `fadeRadius` | 否 | `number \| undefined` |
| `sliceCount` | 否 | `number \| undefined` |
| `stepsPerSide` | 否 | `number \| undefined` |
| `temporalBlend` | 否 | `number \| undefined` |
| `depthSensitivity` | 否 | `number \| undefined` |
| `spatialFilter` | 否 | `boolean \| undefined` |
| `scale` | 否 | `number \| undefined` |
| `normalEncoding` | 否 | `GtaoNormalEncoding \| undefined` |
| `useGBufferNormal` | 否 | `boolean \| undefined` |

### GtaoRuntimeParams

- **类型**: `interface`
- **签名**: `interface GtaoRuntimeParams { radius?; thickness?; intensity?; strength?; temporalBlend?; spatialFilter?; sliceCount?; stepsPerSide?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 否 | `number \| undefined` |
| `thickness` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `strength` | 否 | `number \| undefined` |
| `temporalBlend` | 否 | `number \| undefined` |
| `spatialFilter` | 否 | `boolean \| undefined` |
| `sliceCount` | 否 | `number \| undefined` |
| `stepsPerSide` | 否 | `number \| undefined` |
| `useGBufferNormal` | 否 | `boolean \| undefined` |

### halfToFloat32

- **类型**: `function`
- **签名**: `(h: number) => number`

### haltonJitterNdc

- **类型**: `function`
- **签名**: `(frameIndex: number, width: number, height: number, out: [number, number], period?: number) => [number, number]`
- **说明**: Computes Halton(2, 3) sub-pixel jitter offsets in WebGPU NDC space (`[-1/w, +1/w]`, `[-1/h, +1/h]`, with `+Y` up inverse of pixel `+Y` down) for clip-space X/Y translation (`out[0] * wRow`, `out[1] * 

### haltonSequence

- **类型**: `function`
- **签名**: `(index: number, base: number) => number`
- **说明**: Standard Halton radical-inverse sequence in `(0, 1)`.

### HANDLE_GEN_MASK

- **类型**: `const`
- **签名**: `number`

### HANDLE_SLOT_BITS

- **类型**: `const`
- **签名**: `20`

### HANDLE_SLOT_MASK

- **类型**: `const`
- **签名**: `number`

### hashVertexLayoutSignature

- **类型**: `function`
- **签名**: `(signature: string) => bigint`

### hasOtherForwardScreenInput

- **类型**: `function`
- **签名**: `(input: ForwardOtherScreenInputs) => boolean`
- **说明**: The projected receiver reserves the existing Forward screen texture carrier (`@binding(29)`).

### hasPreOpaqueAtmosphereBackground

- **类型**: `function`
- **签名**: `<Frame>(features: readonly KernelRenderFeature<Frame>[], name?: string) => boolean`
- **说明**: Returns `true` when an active `kernel.atmosphere-sky` feature is configured to draw `atmosphere-background` pre-opaque (`stage === 'before-opaque'`), so `standard-graph.ts` preserves the painted sky v

### HDRP_SCREEN_SSAO_FULL_DEPTH_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative pre-opaque depth-only HDRP Screen SSAO (`vs_ssao`, `fs_ssao_full_depth`), derived directly from `@forgeax/engine-shader` `HDRP_SCREEN_SSAO_FULL_NORMAL_WGSL`.

### HostWebGl2Canvas

- **类型**: `interface`
- **签名**: `interface HostWebGl2Canvas { width; height; getContext; addEventListener? }`
- **说明**: A host canvas that is not a DOM canvas, such as a mini-game canvas.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `getContext` | 是 | `(kind: 'webgl2', attributes?: unknown) => unknown` |
| `addEventListener` | 否 | `unknown` |

### HZB_PYRAMID_FORMAT

- **类型**: `const`
- **签名**: `"r32float"`
- **说明**: Reverse-Z HZB pyramid storage format (`r32float`, 4 bytes/texel).

### HzbCullCounters

- **类型**: `interface`
- **签名**: `interface HzbCullCounters { earlyVisible; earlyCulled; lateDisoccluded; lateOccluded }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `earlyVisible` | 是 | `number` |
| `earlyCulled` | 是 | `number` |
| `lateDisoccluded` | 是 | `number` |
| `lateOccluded` | 是 | `number` |

### HzbMipReadback

- **类型**: `interface`
- **签名**: `interface HzbMipReadback { mipLevel; width; height; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mipLevel` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `data` | 是 | `Float32Array` |

### HzbPyramidLevelDesc

- **类型**: `interface`
- **签名**: `interface HzbPyramidLevelDesc { level; width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### HzbPyramidPlan

- **类型**: `interface`
- **签名**: `interface HzbPyramidPlan { width; height; format; mipCount; levels; totalBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `typeof HZB_PYRAMID_FORMAT` |
| `mipCount` | 是 | `number` |
| `levels` | 是 | `readonly HzbPyramidLevelDesc[]` |
| `totalBytes` | 是 | `number` |

### importKernelForwardInlineSsrHistory

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, historyPool: TemporalHistoryPool, hdrFormat: GPUTextureFormat, key?: string) => Result<KernelForwardInlineSsrHistoryHandles, Kerne…`

### inspectForwardShadow

- **类型**: `function`
- **签名**: `(admission: ForwardShadowAdmission, plan?: ForwardPunctualShadowPlan | undefined) => ForwardShadowInspection`

### inspectKernelVolumeGraphResources

- **类型**: `function`
- **签名**: `(graph: CompiledKernelGraphInfo | undefined, options: { readonly froxelExtent: FroxelVolumetricExtent; readonly resolvedExtent: FroxelVolumetricExtent; readonly generation?: number | undefined; reado…`
- **说明**: Inspects REAL compiled `KernelRenderGraph` allocations for the 4 canonical volume resources.

### inspectRhiDeviceFacts

- **类型**: `value`
- **签名**: `any`

### installDeferredSubsurfaceScatterFeature

- **类型**: `function`
- **签名**: `<Frame>(builder: KernelRenderGraphBuilderLike<Frame>, features: readonly KernelRenderFeature<Frame>[], targets: KernelPipelineTargets, name?: string) => Result<boolean, KernelError>`
- **说明**: Installs the Deferred subsurface scattering feature immediately after Deferred Lighting + GI and before `tsr-measure-opaque` and Deferred SSR.

### installGtaoPasses

- **类型**: `function`
- **签名**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallGtaoPassesOptions<TFrame>) => Result<void, KernelError>`
- **说明**: Installs the 2-pass horizon-based GTAO (`horizon` -> `bilateral + temporal denoise`) into any `KernelRenderGraphBuilderLike`, writing the denoised AO texture into `destination`.

### InstallGtaoPassesOptions

- **类型**: `interface`
- **签名**: `interface InstallGtaoPassesOptions { prefix; depthView; normalTexture?; fallbackTexture; destination; resources; config?; getProjection?, … (+7) }`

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
| `getView` | 否 | `(frame: TFrame) => Float32Array \| undefined` |
| `getScreenSize` | 是 | `(frame: TFrame) => readonly [number, number]` |
| `isMsaaDepth` | 否 | `(frame: TFrame) => boolean` |
| `isTemporalJitterActive` | 否 | `(frame: TFrame) => boolean` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `historyKey` | 否 | `string \| undefined` |
| `onRawAo` | 否 | `(handle: KernelGraphTextureHandle) => void` |

### installPlanarMipPasses

- **类型**: `function`
- **签名**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallPlanarMipPassesOptions) => Result<number, KernelError>`
- **说明**: Emits sequential pure-raster bilinear downsample passes (`level - 1 -> level`) for a mipmapped planar reflection capture texture.

### InstallPlanarMipPassesOptions

- **类型**: `interface`
- **签名**: `interface InstallPlanarMipPassesOptions { prefix?; target; mipLevelCount; shaderId; samplerId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prefix` | 否 | `string \| undefined` |
| `target` | 是 | `KernelGraphTextureHandle` |
| `mipLevelCount` | 是 | `number` |
| `shaderId` | 是 | `ShaderProgramId` |
| `samplerId` | 是 | `SamplerId` |

### InstallSmaaBlendOptions

- **类型**: `interface`
- **签名**: `interface InstallSmaaBlendOptions { prefix; source; weights; destination; shader }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prefix` | 是 | `string` |
| `source` | 是 | `KernelGraphTextureHandle` |
| `weights` | 是 | `KernelGraphTextureHandle` |
| `destination` | 是 | `KernelGraphTextureHandle` |
| `shader` | 是 | `ShaderProgramId` |

### installSmaaBlendPass

- **类型**: `function`
- **签名**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSmaaBlendOptions) => Result<void, KernelError>`
- **说明**: Installs the standalone SMAA neighborhood blend pass from a precomputed weights texture.

### installSmaaPasses

- **类型**: `function`
- **签名**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSmaaPassesOptions) => Result<void, KernelError>`
- **说明**: Installs the 3 SMAA 1x Medium passes (`edges` with stencil write -> `weights` with stencil test -> `blend`) into any `KernelRenderGraphBuilderLike`.

### InstallSmaaPassesOptions

- **类型**: `interface`
- **签名**: `interface InstallSmaaPassesOptions { prefix; source; edgeSource?; destination; resources; blendShaderOverride?; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prefix` | 是 | `string` |
| `source` | 是 | `KernelGraphTextureHandle` |
| `edgeSource` | 否 | `KernelGraphTextureHandle \| undefined` |
| `destination` | 是 | `KernelGraphTextureHandle` |
| `resources` | 是 | `SmaaGpuResources` |
| `blendShaderOverride` | 否 | `ShaderProgramId \| undefined` |
| `scale` | 否 | `number \| undefined` |

### InstallSmaaWeightsOptions

- **类型**: `interface`
- **签名**: `interface InstallSmaaWeightsOptions { prefix; edgeSource; resources; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prefix` | 是 | `string` |
| `edgeSource` | 是 | `KernelGraphTextureHandle` |
| `resources` | 是 | `SmaaGpuResources` |
| `scale` | 否 | `number \| undefined` |

### installSmaaWeightsPasses

- **类型**: `function`
- **签名**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSmaaWeightsOptions) => Result<KernelGraphTextureHandle, KernelError>`
- **说明**: Installs ONLY the SMAA edge-detection and blend-weight calculation passes (`smaa-edges` + `smaa-weights`) and returns the `rgba8unorm` weights texture handle for downstream consumers such as `standard

### installSsgiPasses

- **类型**: `function`
- **签名**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSsgiPassesOptions<TFrame>) => Result<void, KernelError>`
- **说明**: Installs the single-authority SSILVB SSGI passes into any `KernelRenderGraphBuilderLike`, writing `@location(0)` AO into `destinationAo` and `@location(1)` 1-bounce GI into `destinationGi`.

### InstallSsgiPassesOptions

- **类型**: `interface`
- **签名**: `interface InstallSsgiPassesOptions { prefix; beauty; depthView; normalTexture?; hzbTexture?; velocityTexture?; fallbackTexture; destinationAo, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prefix` | 是 | `string` |
| `beauty` | 是 | `KernelGraphTextureHandle` |
| `depthView` | 是 | `KernelGraphTextureRef` |
| `normalTexture` | 否 | `KernelGraphTextureHandle \| undefined` |
| `hzbTexture` | 否 | `KernelGraphTextureHandle \| undefined` |
| `velocityTexture` | 否 | `KernelGraphTextureHandle \| undefined` |
| `fallbackTexture` | 是 | `KernelGraphTextureHandle` |
| `destinationAo` | 是 | `KernelGraphTextureHandle` |
| `destinationGi` | 是 | `KernelGraphTextureHandle` |
| `resources` | 是 | `SsgiGpuResources` |
| `config` | 否 | `SsgiPassConfig \| undefined` |
| `getConfig` | 否 | `((frame: TFrame) => SsgiPassConfig \| undefined) \| undefined` |
| `getProjection` | 是 | `(frame: TFrame) => Float32Array \| undefined` |
| `getView` | 是 | `(frame: TFrame) => Float32Array \| undefined` |
| `getViewProj` | 否 | `((frame: TFrame) => Float32Array \| undefined) \| undefined` |
| `getScreenSize` | 是 | `(frame: TFrame) => readonly [number, number]` |
| `getNormalEncoding` | 否 | `((frame: TFrame) => GtaoNormalEncoding \| undefined) \| undefined` |
| `isMsaaDepth` | 否 | `((frame: TFrame) => boolean) \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `historyKey` | 否 | `string \| undefined` |

### INSTANCES_FLAG_HAS_COLORS

- **类型**: `const`
- **签名**: `number`

### INSTANCES_FLAG_MATRICES_ARE_WORLD_SPACE

- **类型**: `const`
- **签名**: `number`

### INSTANCES_FLAG_WRITE_INSTANCE_INDEX

- **类型**: `const`
- **签名**: `number`

### IntegerPsoTable

- **类型**: `class`
- **签名**: `class IntegerPsoTable { get(), getOrAdmit(), setStatus(), clear() }`
- **说明**: Zero-string integer PSO lookup table matching Rust `PsoTable` slot assignment order.

### INVALID_HANDLE

- **类型**: `const`
- **签名**: `0`

### INVALID_SLAB_SLOT

- **类型**: `const`
- **签名**: `4294967295`

### invertKernelProjectionMat4

- **类型**: `function`
- **签名**: `(proj: Float32Array | undefined, out: Float32Array) => void`
- **说明**: Computes the inverse of a column-major 4x4 projection matrix (finite/infinite Reverse-Z, Standard-Z, asymmetric/jittered perspective, or orthographic) into `out` (`DTL-P0-6`).

### invertProjectionMat4

- **类型**: `function`
- **签名**: `(proj: Float32Array | undefined, out: Float32Array) => void`
- **说明**: Computes inverse of a column-major 4x4 projection matrix (finite/infinite Reverse-Z, jittered perspective, or ortho).

### isByteDynamicSource

- **类型**: `function`
- **签名**: `(source: DynamicTextureUploadSource) => source is Uint8Array`

### isCameraReflected

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput) => boolean`

### isCompressedTextureFormat

- **类型**: `function`
- **签名**: `(code: number) => boolean`

### isDepthTextureFormat

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => boolean`

### isForwardShadowColorEntry

- **类型**: `function`
- **签名**: `(entry: string | null | undefined) => boolean`

### isKernelJournal

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => boolean`
- **说明**: Whether `bytes` is an encoded kernel journal rather than an RHI Debug tape.

### isOddMipScratchLevel

- **类型**: `function`
- **签名**: `(mipLevel: number) => boolean`
- **说明**: True for odd mip levels that must render to a scratch texture on WebGL2 / non-compute raster paths.

### isOitEligibleMaterial

- **类型**: `function`
- **签名**: `(material: OitMaterialEligibilityInput) => boolean`
- **说明**: Returns `true` when the material is eligible for `standard-oit-accumulate`.

### isReverseZProjection

- **类型**: `function`
- **签名**: `(proj: Float32Array | undefined) => boolean`
- **说明**: Detects whether a column-major WebGPU [0, 1] projection matrix uses Reverse-Z (near=1, far=0).

### isTempTextureHandle

- **类型**: `function`
- **签名**: `(handle: number) => boolean`

### KERNEL_CLUSTER_FALLBACK_LIGHT_TEXELS

- **类型**: `const`
- **签名**: `5`
- **说明**: Five rgba32uint texels (20 u32 words = 80 bytes) per light in the WebGL2 fallback texture.

### KERNEL_CLUSTER_FALLBACK_LIGHT_WORDS

- **类型**: `const`
- **签名**: `number`

### KERNEL_CLUSTER_GRID_STRIDE_U32

- **类型**: `const`
- **签名**: `2`

### KERNEL_CLUSTER_HEADER_WORDS

- **类型**: `const`
- **签名**: `16`
- **说明**: First 16 u32 words of `s_cluster_data` hold grid, depth, viewport, and section offsets.

### KERNEL_CLUSTER_LIGHT_INDEX_CAPACITY

- **类型**: `const`
- **签名**: `1048576`

### KERNEL_CLUSTER_MAX_LIGHTS

- **类型**: `const`
- **签名**: `1024`
- **说明**: Maximum local lights admitted into the clustered lighting table.

### KERNEL_CLUSTER_TEXTURE_WIDTH

- **类型**: `const`
- **签名**: `1024`

### KERNEL_DEFAULT_CLUSTER_GRID

- **类型**: `const`
- **签名**: `KernelClusterGridSize`

### KERNEL_INFINITE_REVERSE_Z_FAR

- **类型**: `const`
- **签名**: `10000000000000000`
- **说明**: Finite far-plane surrogate for infinite Reverse-Z perspective projections (`far = Infinity`).

### KERNEL_REVERSE_Z_LINEAR_DEPTH_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Infinite Reverse-Z safe depth linearizer (`DTL-P0-6`): `near / max(d + (1 - d) * (near / far), 1e-7)`.

### KERNEL_SHADING_MODELS

- **类型**: `const`
- **签名**: `readonly KernelShadingModel[]`

### KERNEL_TRANSFORM_SLAB_CHUNK_SLOTS

- **类型**: `const`
- **签名**: `2048`
- **说明**: Fixed slot count per transform slab chunk (`2048 * 64 B = 128 KiB`, never relocated).

### KERNEL_VERTEX_LAYOUT_DEBUG_LINES

- **类型**: `const`
- **签名**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VERTEX_LAYOUT_SKINNED

- **类型**: `const`
- **签名**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VERTEX_LAYOUT_STANDARD

- **类型**: `const`
- **签名**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VIEW_FLAG_IS_ORTHO

- **类型**: `const`
- **签名**: `32768`

### Kernel4BglCustomShadowCasterOptions

- **类型**: `interface`
- **签名**: `interface Kernel4BglCustomShadowCasterOptions { skinned; extraVec4Count; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skinned` | 是 | `boolean` |
| `extraVec4Count` | 是 | `number` |
| `extraGroup1BindingsWgsl` | 否 | `string` |
| `helperWgsl` | 否 | `string` |
| `vsDeformWgsl` | 否 | `string` |

### Kernel4BglCustomSurfaceOptions

- **类型**: `interface`
- **签名**: `interface Kernel4BglCustomSurfaceOptions { skinned; extraVec4Count; customGroup1BindingsWgsl?; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl?; vsClipOverrideWgsl?; extraVaryings?, … (+24) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skinned` | 是 | `boolean` |
| `extraVec4Count` | 是 | `number` |
| `customGroup1BindingsWgsl` | 否 | `string` |
| `extraGroup1BindingsWgsl` | 否 | `string` |
| `helperWgsl` | 否 | `string` |
| `vsDeformWgsl` | 否 | `string` |
| `vsClipOverrideWgsl` | 否 | `string` |
| `extraVaryings` | 否 | `readonly Kernel4BglCustomVarying[]` |
| `vsExtraVaryingsWgsl` | 否 | `string` |
| `fsSurfaceWgsl` | 是 | `string` |
| `fsSpecularOverrideWgsl` | 否 | `string` |
| `fsDirectLightingPreLoopWgsl` | 否 | `string` |
| `fsDirectLightingDeltaWgsl` | 否 | `string` |
| `fsIndirectLightingWgsl` | 否 | `string` |
| `fsFinishLightingWgsl` | 否 | `string` |
| `unlit` | 否 | `boolean` |
| `passLocalPos` | 否 | `boolean` |
| `passVertexIndex` | 否 | `boolean` |
| `useMaterialEnvCube` | 否 | `boolean` |
| `customObjectParamsXY` | 否 | `boolean` |
| `lightsOverrideExtraSlot` | 否 | `number \| undefined` |
| `skipStdSamples` | 否 | `\| { readonly albedo?: boolean \| undefined; readonly normal?: boolean \| undefined; readonly mr?: boo…` |
| `fsWritesFragDepth` | 否 | `boolean \| undefined` |
| `vertexEntryPoint` | 否 | `string \| undefined` |
| `fragmentEntryPoint` | 否 | `string \| undefined` |
| `forwardExtras` | 否 | `boolean \| undefined` |
| `pointShadow` | 否 | `boolean \| undefined` |
| `ltcManualBilinear` | 否 | `boolean \| undefined` |
| `forwardScreenMode` | 否 | `KernelForwardScreenMode \| undefined` |
| `unfoggedOpaque` | 否 | `boolean \| undefined` |
| `opaqueNoDiscard` | 否 | `boolean \| undefined` |
| `noTransparentAerial` | 否 | `boolean \| undefined` |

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
- **签名**: `interface KernelAssetApi { sceneLighting?; sceneCulling?; getShaderProgramCode?; setForwardScreenSkylight?; setForwardScreenSkySh?; setForwardScreenPrefilter?; setReflectionProbes?; setSceneShadowArrays?, … (+19) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneLighting` | 否 | `KernelSceneLighting` |
| `sceneCulling` | 否 | `KernelSceneCulling` |
| `getShaderProgramCode` | 否 | `(id: ShaderProgramId) => string \| undefined` |
| `setForwardScreenSkylight` | 否 | `(bytes: Uint8Array) => void` |
| `setForwardScreenSkySh` | 否 | `(bytes: Uint8Array) => void` |
| `setForwardScreenPrefilter` | 否 | `(texId: TextureId \| undefined) => void` |
| `setReflectionProbes` | 否 | `(ids: { readonly pmremArray: TextureId; readonly table: BufferId } \| undefined) => void` |
| `setSceneShadowArrays` | 否 | `(csmTexId: TextureId \| 0, spotTexId: TextureId \| 0, pointTexId: TextureId \| 0) => void` |
| `setSceneShadowMap` | 否 | `(texId: TextureId \| 0) => void` |
| `setSceneLtcTextures` | 否 | `(lambertTexId: TextureId \| 0, ggxTexId: TextureId \| 0) => void` |
| `setScenePlanarReflection` | 否 | `(reflectionTexId: TextureId \| 0, uniformBufId: BufferId \| 0) => void` |
| `uploadVisibleSurfaceData` | 否 | `(visibleSurfaceRows: Uint32Array, prevObjectsBytes: Uint8Array, temporalViewByte…) => void` |
| `uploadOcclusionCullingData` | 否 | `(objectBoundsBytes: Uint8Array, byteLength: number, twoPhase?: { readonly width:…) => void` |
| `getSceneRowToObjectId` | 否 | `() => ArrayLike<number>` |
| `getHzbController` | 否 | `() => KernelHzbController \| undefined` |
| `resetVisibleSurfaceHzb` | 否 | `() => void` |
| `discardReadbackTicket` | 否 | `(ticketId: number) => void` |
| `updateMaterialParams` | 否 | `(id: MaterialId, paramBytes: Uint8Array) => Result<void, KernelError>` |
| `setSkinJoints` | 否 | `(slotOffset: number, jointMatrices: Float32Array) => Result<void, KernelError>` |
| `unregisterBorrowedTexture` | 否 | `(id: TextureId) => void` |
| `setMeshExternalVertexBuffer` | 否 | `(id: MeshId, bufferId: BufferId \| undefined) => Result<void, KernelError>` |
| `writeTextureRegion` | 否 | `(id: TextureId, data: ArrayBuffer \| ArrayBufferView, layout: { readonly offset?:…) => Result<void, KernelError>` |
| `readBuffer` | 否 | `(id: BufferId, size: number) => Promise<Uint8Array \| undefined>` |
| `nativeGpuDevice` | 否 | `() => GPUDevice \| undefined` |
| `importGpuTexture` | 否 | `(texture: GPUTexture) => Result<TextureId, KernelError>` |
| `setExternalTexture` | 否 | `(externalId: number, external: GPUExternalTexture \| undefined) => Result<void, KernelError>` |
| `copyExternalImageToTexture` | 否 | `(id: TextureId, source: KernelExternalImageSource, width: number, height: number…) => Result<void, KernelError>` |

### KernelBackendKind

- **类型**: `type`
- **签名**: `type KernelBackendKind = 'rust-wasm-rhi' | 'rust-wgpu-wasm' | 'rust-wgpu-native'`

### KernelBackendMode

- **类型**: `type`
- **签名**: `type KernelBackendMode = 'wasm'`

### KernelBindGroupLayoutEntry

- **类型**: `interface`
- **签名**: `interface KernelBindGroupLayoutEntry { binding; visibility?; buffer?; sampler?; texture?; storageTexture? }`
- **说明**: One declared layout entry, in `GPUBindGroupLayoutEntry` shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `binding` | 是 | `number` |
| `visibility` | 否 | `number` |
| `buffer` | 否 | `{ readonly type?: GPUBufferBindingType; readonly hasDynamicOffset?: boolean; readonly minBindingSiz…` |
| `sampler` | 否 | `{ readonly type?: GPUSamplerBindingType }` |
| `texture` | 否 | `{ readonly sampleType?: GPUTextureSampleType; readonly viewDimension?: GPUTextureViewDimension; rea…` |
| `storageTexture` | 否 | `{ readonly access?: GPUStorageTextureAccess; readonly format: GPUTextureFormat; readonly viewDimens…` |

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

### KernelClusterFallbackTextureMeta

- **类型**: `interface`
- **签名**: `interface KernelClusterFallbackTextureMeta { width; height; gridWordOffset; indexWordOffset; dirWordOffset; dirCount; near; far, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `gridWordOffset` | 是 | `number` |
| `indexWordOffset` | 是 | `number` |
| `dirWordOffset` | 是 | `number` |
| `dirCount` | 是 | `number` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |
| `logFarOverNear` | 是 | `number` |
| `viewportWidth` | 是 | `number` |
| `viewportHeight` | 是 | `number` |
| `gridX` | 是 | `number` |
| `gridY` | 是 | `number` |
| `gridZ` | 是 | `number` |
| `active` | 是 | `boolean` |

### KernelClusterGridSize

- **类型**: `interface`
- **签名**: `interface KernelClusterGridSize { x; y; z }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `z` | 是 | `number` |

### KernelClusterLightingBuilder

- **类型**: `class`
- **签名**: `class KernelClusterLightingBuilder { getStats(), getStorageWords(), getFallbackTextureMeta(), getFallbackTextureBytes(), ensureScratch(), ensureIndexList(), ensureStorageWords(), ensureFallbackTexRows() }`
- **说明**: Reusable zero-steady-state-allocation clustered lighting builder owned by `KernelStandardSceneRenderer`.

### KernelClusterLightingStats

- **类型**: `interface`
- **签名**: `interface KernelClusterLightingStats { active; grid; requestedLocalLights; admittedLocalLights; droppedLocalLights; directionalCount; occupied; indexCount, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `grid` | 是 | `KernelClusterGridSize` |
| `requestedLocalLights` | 是 | `number` |
| `admittedLocalLights` | 是 | `number` |
| `droppedLocalLights` | 是 | `number` |
| `directionalCount` | 是 | `number` |
| `occupied` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `clusterEntryCapK` | 是 | `number \| null` |
| `droppedClusterEntries` | 是 | `number` |
| `clusterGridBytes` | 是 | `number` |
| `lightIndexListBytes` | 是 | `number` |
| `lightDataBytes` | 是 | `number` |
| `lightBoundsBytes` | 是 | `number` |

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

### KernelCustomDeferredGbufferQueue

- **类型**: `interface`
- **签名**: `interface KernelCustomDeferredGbufferQueue { queue; temporal?; screenShadowShaderId?; skinned? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `queue` | 是 | `number` |
| `temporal` | 否 | `KernelCustomDeferredGbufferShaders \| undefined` |
| `screenShadowShaderId` | 否 | `ShaderProgramId \| undefined` |
| `skinned` | 否 | `boolean \| undefined` |

### KernelCustomDeferredGbufferShaders

- **类型**: `interface`
- **签名**: `interface KernelCustomDeferredGbufferShaders { shaderId; fullSssShaderId?; compactShaderId? }`
- **说明**: G-buffer shaders of one custom queue, one per layout of the pass.

| 成员 | 必填 | 类型 |
|---|---|---|
| `shaderId` | 是 | `ShaderProgramId` |
| `fullSssShaderId` | 否 | `ShaderProgramId \| undefined` |
| `compactShaderId` | 否 | `ShaderProgramId \| undefined` |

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
| `kind` | 是 | `\| 'uniform-buffer' \| 'read-only-storage-buffer' \| 'texture-2d' \| 'texture-3d' \| 'texture-cube' \| 't…` |

### KernelDeferredSsrGraphOutput

- **类型**: `interface`
- **签名**: `interface KernelDeferredSsrGraphOutput { secondaryReactivity; secondaryReactivitySurface; hitReactivity; resolved; sceneColorHistoryWrite; execution }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `secondaryReactivity` | 是 | `KernelGraphTextureHandle` |
| `secondaryReactivitySurface` | 是 | `KernelDeferredSsrSecondaryReactivitySurface` |
| `hitReactivity` | 是 | `KernelGraphTextureHandle` |
| `resolved` | 是 | `KernelGraphTextureHandle` |
| `sceneColorHistoryWrite` | 是 | `KernelGraphTextureHandle \| undefined` |
| `execution` | 是 | `'compute' \| 'fragment'` |

### KernelDeferredSsrSecondaryReactivitySurface

- **类型**: `interface`
- **签名**: `interface KernelDeferredSsrSecondaryReactivitySurface { width; height; format }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `'rgba8unorm' \| 'r32float'` |

### KernelDeferredSsrShaders

- **类型**: `interface`
- **签名**: `interface KernelDeferredSsrShaders { hitColorDownsample; traceCompute; traceComputeCompact?; traceFragment?; traceFragmentCompact?; temporalCompute; temporalComputeCompact?; temporalFragment?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hitColorDownsample` | 是 | `ShaderProgramId` |
| `traceCompute` | 是 | `ShaderProgramId` |
| `traceComputeCompact` | 否 | `ShaderProgramId \| undefined` |
| `traceFragment` | 否 | `ShaderProgramId \| undefined` |
| `traceFragmentCompact` | 否 | `ShaderProgramId \| undefined` |
| `temporalCompute` | 是 | `ShaderProgramId` |
| `temporalComputeCompact` | 否 | `ShaderProgramId \| undefined` |
| `temporalFragment` | 否 | `ShaderProgramId \| undefined` |
| `temporalFragmentCompact` | 否 | `ShaderProgramId \| undefined` |
| `reflectionMipCompute` | 是 | `ShaderProgramId` |
| `reflectionMipFragment` | 否 | `ShaderProgramId \| undefined` |
| `composeAdditive` | 是 | `ShaderProgramId` |
| `composeAdditiveCompact` | 否 | `ShaderProgramId \| undefined` |
| `composeFragment` | 否 | `ShaderProgramId \| undefined` |
| `composeFragmentCompact` | 否 | `ShaderProgramId \| undefined` |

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

### KernelDepthPyramidExtent

- **类型**: `interface`
- **签名**: `interface KernelDepthPyramidExtent { width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### KernelDepthPyramidGraphOutput

- **类型**: `interface`
- **签名**: `interface KernelDepthPyramidGraphOutput { texture; pyramidView; levelViews; plan; reduction?; execution? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `KernelGraphTextureHandle` |
| `pyramidView` | 是 | `KernelGraphTextureViewHandle` |
| `levelViews` | 是 | `readonly KernelGraphTextureViewHandle[]` |
| `plan` | 是 | `KernelDepthPyramidPlan` |
| `reduction` | 否 | `KernelDepthPyramidReduction \| undefined` |
| `execution` | 否 | `'compute' \| 'fragment' \| undefined` |

### KernelDepthPyramidLevelPlan

- **类型**: `interface`
- **签名**: `interface KernelDepthPyramidLevelPlan { level }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `number` |

### KernelDepthPyramidMsaaMode

- **类型**: `type`
- **签名**: `type KernelDepthPyramidMsaaMode = boolean | 'nearest' | 'all-samples'`

### KernelDepthPyramidPlan

- **类型**: `interface`
- **签名**: `interface KernelDepthPyramidPlan { extent; mipLevelCount; levels; paddedView }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `extent` | 是 | `KernelDepthPyramidExtent` |
| `mipLevelCount` | 是 | `number` |
| `levels` | 是 | `readonly KernelDepthPyramidLevelPlan[]` |
| `paddedView` | 是 | `boolean` |

### KernelDepthPyramidReduction

- **类型**: `type`
- **签名**: `type KernelDepthPyramidReduction = 'furthest' | 'closest'`

### KernelDepthPyramidShaders

- **类型**: `interface`
- **签名**: `interface KernelDepthPyramidShaders { seedFurthestCompute; seedFurthestMsaaCompute; seedFurthestMsaaAllSamplesCompute?; seedClosestCompute?; reduceFurthestCompute; reduceClosestCompute?; reduceFurthestBatchCompute?; seedFurthestFragment, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `seedFurthestCompute` | 是 | `ShaderProgramId` |
| `seedFurthestMsaaCompute` | 是 | `ShaderProgramId` |
| `seedFurthestMsaaAllSamplesCompute` | 否 | `ShaderProgramId \| undefined` |
| `seedClosestCompute` | 否 | `ShaderProgramId \| undefined` |
| `reduceFurthestCompute` | 是 | `ShaderProgramId` |
| `reduceClosestCompute` | 否 | `ShaderProgramId \| undefined` |
| `reduceFurthestBatchCompute` | 否 | `ShaderProgramId \| undefined` |
| `seedFurthestFragment` | 是 | `ShaderProgramId` |
| `seedFurthestPaddedFragment` | 是 | `ShaderProgramId` |
| `seedClosestFragment` | 否 | `ShaderProgramId \| undefined` |
| `seedClosestPaddedFragment` | 否 | `ShaderProgramId \| undefined` |
| `reduceFurthestFragment` | 是 | `ShaderProgramId` |
| `reduceClosestFragment` | 否 | `ShaderProgramId \| undefined` |
| `dispose` | 否 | `() => void` |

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

### KernelExtendedTextureSlotInput

- **类型**: `interface`
- **签名**: `interface KernelExtendedTextureSlotInput { textureKey?; textureId?; samplerKey?; samplerId?; sampler?; uvChannel?; offset?; scale?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textureKey` | 否 | `KernelResourceKey \| undefined` |
| `textureId` | 否 | `TextureId \| undefined` |
| `samplerKey` | 否 | `KernelResourceKey \| undefined` |
| `samplerId` | 否 | `SamplerId \| undefined` |
| `sampler` | 否 | `KernelSamplerDesc \| undefined` |
| `uvChannel` | 否 | `number \| undefined` |
| `offset` | 否 | `readonly [number, number] \| undefined` |
| `scale` | 否 | `readonly [number, number] \| undefined` |
| `uvScale` | 否 | `readonly [number, number] \| undefined` |
| `rotation` | 否 | `number \| undefined` |
| `scroll` | 否 | `readonly [number, number] \| undefined` |
| `flipY` | 否 | `boolean \| undefined` |
| `channel` | 否 | `number \| undefined` |

### KernelExternalImageSource

- **类型**: `type`
- **签名**: `type KernelExternalImageSource = | HTMLVideoElement | VideoFrame | HTMLCanvasElement | OffscreenCanvas | ImageBitmap | HTMLImageElement | ImageData`
- **说明**: A browser object whose pixels a kernel that owns a browser device can copy into a texture.

### KernelForwardInlineSsrHistoryHandles

- **类型**: `interface`
- **签名**: `interface KernelForwardInlineSsrHistoryHandles { read; write; isHistoryValid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `KernelGraphTextureHandle` |
| `write` | 是 | `KernelGraphTextureHandle` |
| `isHistoryValid` | 是 | `() => boolean` |

### KernelGpuDeviceObserver

- **类型**: `interface`
- **签名**: `interface KernelGpuDeviceObserver { deviceCreated; frameSubmitted?; deviceRetired?; journalBudgetBytes?; journalCreated? }`
- **说明**: Observes the WebGPU device of a kernel that owns it; RHI Debug's recorder is one.

| 成员 | 必填 | 类型 |
|---|---|---|
| `deviceCreated` | 是 | `(device: GPUDevice) => void \| Promise<void>` |
| `frameSubmitted` | 否 | `() => void` |
| `deviceRetired` | 否 | `(reason: string) => void` |
| `journalBudgetBytes` | 否 | `number \| undefined` |
| `journalCreated` | 否 | `(read: () => \| { readonly ok: true; readonly bytes: Uint8Array } \| { readonly ok…) => void` |

### KernelGraphAtmosphereBundle

- **类型**: `interface`
- **签名**: `interface KernelGraphAtmosphereBundle { supportsCompute; transmittance; multipleScattering; skyView; distantSkyLight; aerialPerspective?; aerialTransmittance?; aerialFast?, … (+8) }`
- **说明**: Pre-opaque atmosphere LUT bundle published on `targets.extras['atmosphere']`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `supportsCompute` | 是 | `boolean` |
| `transmittance` | 是 | `KernelGraphTextureHandle` |
| `multipleScattering` | 是 | `KernelGraphTextureHandle` |
| `skyView` | 是 | `KernelGraphTextureHandle` |
| `distantSkyLight` | 是 | `KernelGraphTextureHandle` |
| `aerialPerspective` | 否 | `KernelGraphTextureHandle \| undefined` |
| `aerialTransmittance` | 否 | `KernelGraphTextureHandle \| undefined` |
| `aerialFast` | 否 | `KernelGraphTextureHandle \| undefined` |
| `packedMedium` | 否 | `KernelGraphTextureHandle \| undefined` |
| `packedAerial` | 否 | `KernelGraphTextureHandle \| undefined` |
| `packedAerialFast` | 否 | `KernelGraphTextureHandle \| undefined` |
| `cloudSources` | 是 | `KernelGraphAtmosphereCloudSources` |
| `isBackgroundOnly` | 是 | `() => boolean` |
| `isFastAerialPerspective` | 是 | `() => boolean` |
| `hasAerialPerspective` | 是 | `() => boolean` |
| `packViewUniform` | 是 | `( out: Float32Array, frame: KernelStandardPipelineFrame, options?: { readonly ownsOpaqueFog?: boole…` |

### KernelGraphAtmosphereCloudSources

- **类型**: `interface`
- **签名**: `interface KernelGraphAtmosphereCloudSources { transmittance; multipleScattering?; distantSkyLight?; getAtmosphereGeometry? }`
- **说明**: Atmosphere LUT handles consumed by volumetric clouds (`targets.extras['atmosphereCloudSources']`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `transmittance` | 是 | `KernelGraphTextureHandle` |
| `multipleScattering` | 否 | `KernelGraphTextureHandle \| undefined` |
| `distantSkyLight` | 否 | `KernelGraphTextureHandle \| undefined` |
| `getAtmosphereGeometry` | 否 | `\| (() => { readonly planetRadiusMeters: number; readonly atmosphereHeightMeters: number; }) \| undef…` |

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

### KernelGraphColorAttachmentInfo

- **类型**: `interface`
- **签名**: `interface KernelGraphColorAttachmentInfo { target; resolveTarget?; resolveOmitted; loadOp; storeOp; requestedStoreOp }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `string` |
| `resolveTarget` | 否 | `string \| undefined` |
| `resolveOmitted` | 是 | `boolean` |
| `loadOp` | 是 | `'clear' \| 'load' \| 'dynamic'` |
| `storeOp` | 是 | `'store' \| 'discard'` |
| `requestedStoreOp` | 是 | `KernelGraphColorStoreOp` |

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

### KernelGraphCopyTextureOrigin

- **类型**: `interface`
- **签名**: `interface KernelGraphCopyTextureOrigin { srcX; srcY; dstX?; dstY? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `srcX` | 是 | `number` |
| `srcY` | 是 | `number` |
| `dstX` | 否 | `number \| undefined` |
| `dstY` | 否 | `number \| undefined` |

### KernelGraphCopyTexturePassDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphCopyTexturePassDesc { source; destination; width?; height?; depth?; origin?; when? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `KernelGraphTextureRef` |
| `destination` | 是 | `KernelGraphTextureRef` |
| `width` | 否 | `number \| ((frame: Frame) => number)` |
| `height` | 否 | `number \| ((frame: Frame) => number)` |
| `depth` | 否 | `number \| ((frame: Frame) => number)` |
| `origin` | 否 | `(frame: Frame) => KernelGraphCopyTextureOrigin \| undefined` |
| `when` | 否 | `(frame: Frame) => boolean` |

### KernelGraphCopyTextureToBufferPassDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphCopyTextureToBufferPassDesc { source; destination; width?; height?; bytesPerRow; when? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `KernelGraphTextureRef` |
| `destination` | 是 | `KernelGraphBufferHandle` |
| `width` | 否 | `number \| ((frame: Frame) => number)` |
| `height` | 否 | `number \| ((frame: Frame) => number)` |
| `bytesPerRow` | 是 | `number \| ((frame: Frame) => number)` |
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

### KernelGraphDepthAttachmentInfo

- **类型**: `interface`
- **签名**: `interface KernelGraphDepthAttachmentInfo { target; loadOp; storeOp; readOnly; stencilLoadOp?; stencilStoreOp?; stencilReadOnly }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `string` |
| `loadOp` | 是 | `'clear' \| 'load' \| 'dynamic'` |
| `storeOp` | 是 | `'store' \| 'discard'` |
| `readOnly` | 是 | `boolean` |
| `stencilLoadOp` | 否 | `'clear' \| 'load' \| 'dynamic' \| undefined` |
| `stencilStoreOp` | 否 | `'store' \| 'discard' \| undefined` |
| `stencilReadOnly` | 是 | `boolean` |

### KernelGraphExecuteOptions

- **类型**: `interface`
- **签名**: `interface KernelGraphExecuteOptions { frameId?; beforePasses? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 否 | `number` |
| `beforePasses` | 否 | `(frame: Frame, resources: KernelGraphFrameResources) => void` |

### KernelGraphFrameResources

- **类型**: `interface`
- **签名**: `interface KernelGraphFrameResources { texture; buffer; writeUniform; beginBindingSet; bindTexture; bindSceneTlas; bindSceneRtInstances; bindSceneRtTriangles, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `(ref: KernelGraphTextureRef) => TextureOrTempId` |
| `buffer` | 是 | `(handle: KernelGraphBufferHandle) => BufferId` |
| `writeUniform` | 是 | `(data: ArrayBufferView) => { readonly offset: number; readonly length: number }` |
| `beginBindingSet` | 是 | `() => BindingSetBuilder` |
| `bindTexture` | 是 | `(builder: BindingSetBuilder, slot: number, ref: KernelGraphTextureRef) => void` |
| `bindSceneTlas` | 是 | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneRtInstances` | 是 | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneRtTriangles` | 是 | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneBounds` | 是 | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneInstanceRows` | 是 | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneOcclusionDraws` | 是 | `(builder: BindingSetBuilder, argsSlot: number, slotDrawSlot: number, visibleRows…) => void` |
| `bindSceneOcclusionArguments` | 是 | `(builder: BindingSetBuilder, firstSlot: number, retestSlot: number) => void` |
| `bindSceneOcclusionRetest` | 是 | `(builder: BindingSetBuilder, argsSlot: number, slotDrawSlot: number, rowsSlot: n…) => void` |

### KernelGraphImportedTextureDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphImportedTextureDesc { format; width?; height?; depth?; dimension?; sampleCount?; arrayLayerCount?; mipLevelCount? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `GPUTextureFormat` |
| `width` | 否 | `number \| undefined` |
| `height` | 否 | `number \| undefined` |
| `depth` | 否 | `number \| undefined` |
| `dimension` | 否 | `'2d' \| '3d' \| undefined` |
| `sampleCount` | 否 | `1 \| 4 \| undefined` |
| `arrayLayerCount` | 否 | `number \| undefined` |
| `mipLevelCount` | 否 | `number \| undefined` |

### KernelGraphLoadOp

- **类型**: `type`
- **签名**: `type KernelGraphLoadOp = 'clear' | 'load' | ((frame: Frame) => 'clear' | 'load')`

### KernelGraphNativeUiPassDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphNativeUiPassDesc { backdrop; output; background?; when? }`
- **说明**: Rasterizes native UI against the specified color before it is composited.

| 成员 | 必填 | 类型 |
|---|---|---|
| `backdrop` | 是 | `KernelGraphTextureHandle` |
| `output` | 是 | `KernelGraphTextureHandle` |
| `background` | 否 | `KernelGraphTextureHandle \| undefined` |
| `when` | 否 | `() => boolean` |

### KernelGraphPassInfo

- **类型**: `interface`
- **签名**: `interface KernelGraphPassInfo { name; kind; index; rasterBatch; rasterBatchNames?; autoDiscardedAttachments; colorAttachments?; depthAttachment? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `kind` | 是 | `KernelGraphPassKind` |
| `index` | 是 | `number` |
| `rasterBatch` | 是 | `number` |
| `rasterBatchNames` | 否 | `readonly string[] \| undefined` |
| `autoDiscardedAttachments` | 是 | `readonly string[]` |
| `colorAttachments` | 否 | `readonly KernelGraphColorAttachmentInfo[] \| undefined` |
| `depthAttachment` | 否 | `KernelGraphDepthAttachmentInfo \| undefined` |

### KernelGraphPassKind

- **类型**: `type`
- **签名**: `type KernelGraphPassKind = | 'raster' | 'compute' | 'copy-texture' | 'copy-texture-to-buffer' | 'native-ui' | 'copy-buffer' | 'mipgen' | 'readback'`

### KernelGraphRasterBatchInfo

- **类型**: `interface`
- **签名**: `interface KernelGraphRasterBatchInfo { batchId; first; last; name; names; colorAttachments; depthAttachment? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `batchId` | 是 | `number` |
| `first` | 是 | `number` |
| `last` | 是 | `number` |
| `name` | 是 | `string` |
| `names` | 是 | `readonly string[]` |
| `colorAttachments` | 是 | `readonly KernelGraphColorAttachmentInfo[]` |
| `depthAttachment` | 否 | `KernelGraphDepthAttachmentInfo \| undefined` |

### KernelGraphRasterEncoder

- **类型**: `interface`
- **签名**: `interface KernelGraphRasterEncoder { drawRenderers; drawFullscreen; drawMesh; setShaderPipeline; setPipeline; setBindGroup; setVertexBuffer; setIndexBuffer, … (+8) }`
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
| `setIndexBuffer` | 是 | `(bufferOrMesh: BufferId \| MeshId, isUint32?: boolean, offsetBytes?: number, rawB…) => void` |
| `draw` | 是 | `(vertexCount: number, instanceCount?: number, firstVertex?: number, firstInstanc…) => void` |
| `drawIndexed` | 是 | `(indexCount: number, instanceCount?: number, firstIndex?: number, baseVertex?: n…) => void` |
| `drawIndirect` | 是 | `(indirectBuffer: BufferId, offsetBytes?: number) => void` |
| `drawIndexedIndirect` | 是 | `(indirectBuffer: BufferId, offsetBytes?: number) => void` |
| `setViewport` | 是 | `(x: number, y: number, width: number, height: number, minDepth?: number, maxDept…) => void` |
| `setScissor` | 是 | `(x: number, y: number, width: number, height: number) => void` |
| `setStencilReference` | 是 | `(reference: number) => void` |
| `drawOcclusionRetest` | 是 | `() => void` |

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
- **签名**: `interface KernelGraphReadbackPassDesc { source; ticketId; mipLevel?; arrayLayer?; when? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `KernelGraphTextureRef` |
| `ticketId` | 是 | `number \| ((frame: Frame) => number)` |
| `mipLevel` | 否 | `number \| ((frame: Frame) => number)` |
| `arrayLayer` | 否 | `number \| ((frame: Frame) => number)` |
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
- **签名**: `interface KernelGraphTextureDesc { format; width?; height?; scale?; sampleCount?; mipLevelCount?; fullMipChain?; arrayLayerCount?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `GPUTextureFormat` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `scale` | 否 | `number` |
| `sampleCount` | 否 | `1 \| 4` |
| `mipLevelCount` | 否 | `number` |
| `fullMipChain` | 否 | `boolean \| undefined` |
| `arrayLayerCount` | 否 | `number` |
| `dimension` | 否 | `'2d' \| '3d'` |
| `depth` | 否 | `number` |
| `colorDomain` | 否 | `number` |
| `usage` | 否 | `number` |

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

### KernelHdrpAoShaders

- **类型**: `interface`
- **签名**: `interface KernelHdrpAoShaders { screenSsaoFullNormal; screenSsaoFullNormalCompact?; screenSsaoFullDepth?; screenSsaoSetup; screenSsaoSetupCompact?; screenSsaoSetupCoarse; screenSsaoCoarse; screenSsaoCoarseUpsample, … (+22) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `screenSsaoFullNormal` | 是 | `ShaderProgramId` |
| `screenSsaoFullNormalCompact` | 否 | `ShaderProgramId \| undefined` |
| `screenSsaoFullDepth` | 否 | `ShaderProgramId \| undefined` |
| `screenSsaoSetup` | 是 | `ShaderProgramId` |
| `screenSsaoSetupCompact` | 否 | `ShaderProgramId \| undefined` |
| `screenSsaoSetupCoarse` | 是 | `ShaderProgramId` |
| `screenSsaoCoarse` | 是 | `ShaderProgramId` |
| `screenSsaoCoarseUpsample` | 是 | `ShaderProgramId` |
| `screenSsaoFullNormalUpsample` | 是 | `ShaderProgramId` |
| `screenSsaoFullNormalUpsampleCompact` | 否 | `ShaderProgramId \| undefined` |
| `screenGtaoDepthRaster` | 是 | `ShaderProgramId` |
| `screenGtaoDepthCompute` | 是 | `ShaderProgramId` |
| `screenGtaoNormalRaster` | 是 | `ShaderProgramId` |
| `screenGtaoNormalRasterCompact` | 否 | `ShaderProgramId \| undefined` |
| `screenGtaoNormalCompute` | 是 | `ShaderProgramId` |
| `screenGtaoNormalComputeCompact` | 否 | `ShaderProgramId \| undefined` |
| `screenGtaoSpatial` | 是 | `ShaderProgramId` |
| `screenGtaoTemporal` | 是 | `ShaderProgramId` |
| `screenGtaoTemporalSceneData` | 是 | `ShaderProgramId` |
| `screenGtaoTemporalVelocity` | 否 | `ShaderProgramId \| undefined` |
| `screenGtaoResolve` | 是 | `ShaderProgramId` |
| `forwardDepthCalc` | 是 | `ShaderProgramId` |
| `forwardDepthCalcMsaa` | 是 | `ShaderProgramId` |
| `forwardDepthBlur` | 是 | `ShaderProgramId` |
| `forwardDepthBlurMsaa` | 是 | `ShaderProgramId` |
| `forwardModulate` | 是 | `ShaderProgramId` |
| `kernelBytes` | 是 | `Uint8Array` |
| `noiseTexture` | 是 | `TextureId` |
| `noiseSampler` | 是 | `SamplerId` |
| `dispose` | 是 | `() => void` |

### KernelHzbController

- **类型**: `interface`
- **签名**: `interface KernelHzbController { getPrevHzbInfo; readPrevHzbMip; readCullCounters; getPyramidMemoryBytes; isHistoryValid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `getPrevHzbInfo` | 是 | `() => KernelHzbInfo \| undefined` |
| `readPrevHzbMip` | 是 | `(mipLevel: number) => Promise<HzbMipReadback \| undefined>` |
| `readCullCounters` | 是 | `() => Promise<HzbCullCounters \| undefined>` |
| `getPyramidMemoryBytes` | 是 | `() => number` |
| `isHistoryValid` | 是 | `() => boolean` |

### KernelHzbInfo

- **类型**: `interface`
- **签名**: `interface KernelHzbInfo { width; height; mipCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `mipCount` | 是 | `number` |

### KernelHzbMipBudgetInput

- **类型**: `interface`
- **签名**: `interface KernelHzbMipBudgetInput { renderPath?; ambientOcclusion?; aoMethod?; aoQualityPermutation?; inlineSsr?; deferredSsr?; occlusionCulling?; volumetricFog? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderPath` | 否 | `'forward' \| 'deferred' \| undefined` |
| `ambientOcclusion` | 否 | `boolean \| undefined` |
| `aoMethod` | 否 | `'ssao' \| 'gtao' \| undefined` |
| `aoQualityPermutation` | 否 | `number \| undefined` |
| `inlineSsr` | 否 | `boolean \| undefined` |
| `deferredSsr` | 否 | `boolean \| undefined` |
| `occlusionCulling` | 否 | `boolean \| undefined` |
| `volumetricFog` | 否 | `boolean \| undefined` |

### KernelJournal

- **类型**: `interface`
- **签名**: `interface KernelJournal { surface; calls }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `{ readonly width: number; readonly height: number; readonly format: string }` |
| `calls` | 是 | `readonly KernelJournalCall[]` |

### kernelLightWalkOpen

- **类型**: `function`
- **签名**: `(index: string, light: string, position: string) => string`
- **说明**: Opens the loop over the lights that can reach `position`, declaring `index` and `light`.

### kernelMat4Invert

- **类型**: `function`
- **签名**: `(m: ArrayLike<number>, out: Float32Array) => Float32Array`
- **说明**: Column-major 4x4 matrix inversion; a singular input writes identity to the first 16 elements.

### kernelMat4LookAt

- **类型**: `function`
- **签名**: `{ (eye: readonly [number, number, number], target: readonly [number, number, number], up: readonly [number, number, number], out: Float32Array): Float32Array; (out: Float32Array, eye: readonly [numbe…`
- **说明**: Column-major right-handed look-at view matrix.

### kernelMat4Multiply

- **类型**: `function`
- **签名**: `{ (a: ArrayLike<number>, b: ArrayLike<number>, out: Float32Array): Float32Array; (out: Float32Array, a: ArrayLike<number>, b: ArrayLike<number>): Float32Array; }`

### kernelMat4Ortho

- **类型**: `function`
- **签名**: `(left: number, right: number, bottom: number, top: number, near: number, far: number, out: Float32Array) => Float32Array`
- **说明**: Column-major WebGPU Standard-Z [0, 1] NDC orthographic projection matrix (for shadow maps).

### kernelMat4OrthoReverseZ

- **类型**: `function`
- **签名**: `(left: number, right: number, bottom: number, top: number, near: number, far: number, out: Float32Array) => Float32Array`
- **说明**: Column-major WebGPU Reverse-Z [1, 0] NDC orthographic projection matrix (near -> 1, far -> 0).

### kernelMat4Perspective

- **类型**: `function`
- **签名**: `{ (fovYRad: number, aspect: number, near: number, far: number, out: Float32Array): Float32Array; (out: Float32Array, fovYRad: number, aspect: number, near: number, far: number): Float32Array; }`
- **说明**: Column-major WebGPU Reverse-Z [1, 0] NDC perspective projection matrix (near -> 1, far -> 0).

### kernelMat4PerspectiveStandard

- **类型**: `function`
- **签名**: `(fovYRad: number, aspect: number, near: number, far: number, out: Float32Array) => Float32Array`
- **说明**: Column-major WebGPU Standard-Z [0, 1] NDC perspective projection matrix (for shadow maps).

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
- **签名**: `interface KernelMeshDesc { vertexLayoutId; vertexCount; indexCount; isUint32Index?; topology?; submeshes?; vertexStreams?; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexLayoutId` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `isUint32Index` | 否 | `boolean` |
| `topology` | 否 | `number` |
| `submeshes` | 否 | `readonly KernelSubmeshDesc[]` |
| `vertexStreams` | 否 | `readonly KernelMeshVertexStreamDesc[]` |
| `label` | 否 | `string` |

### KernelMeshVertexStreamDesc

- **类型**: `interface`
- **签名**: `interface KernelMeshVertexStreamDesc { offset; size; arrayStride; attributes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `size` | 是 | `number` |
| `arrayStride` | 是 | `number` |
| `attributes` | 是 | `readonly GPUVertexAttribute[]` |

### KernelOwnedAssetApi

- **类型**: `interface`
- **签名**: `interface KernelOwnedAssetApi { supportsSplitVertexStreams?; createMesh; updateMeshVertices?; updateMeshIndices?; updateMeshSubmeshes?; destroyMesh; nativeEnvPrefilter?; createTexture, … (+14) }`
- **说明**: Resources created and owned by the kernel, including native desktop devices.

| 成员 | 必填 | 类型 |
|---|---|---|
| `supportsSplitVertexStreams` | 否 | `boolean` |
| `createMesh` | 是 | `(desc: KernelMeshDesc, vertexBytes: Uint8Array, indexBytes?: Uint8Array) => Result<MeshId, KernelError>` |
| `updateMeshVertices` | 否 | `(id: MeshId, vertexBytes: Uint8Array) => Result<void, KernelError>` |
| `updateMeshIndices` | 否 | `(id: MeshId, indexBytes: Uint8Array, byteOffset?: number) => Result<void, KernelError>` |
| `updateMeshSubmeshes` | 否 | `(id: MeshId, submeshes: readonly KernelSubmeshDesc[]) => Result<void, KernelError>` |
| `destroyMesh` | 是 | `(id: MeshId) => Result<void, KernelError>` |
| `nativeEnvPrefilter` | 否 | `boolean` |
| `createTexture` | 是 | `(desc: KernelTextureDesc, initialBytes?: Uint8Array) => Result<TextureId, KernelError>` |
| `uploadTextureExternalImage` | 否 | `(id: TextureId, source: unknown, options: { readonly width: number; readonly hei…) => Result<void, KernelError>` |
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
- **签名**: `interface KernelPipelineTargets { sceneColor; sceneDepth?; resolvedDepth?; shadowMap?; shadowMapArrayLayers?; ldrColor?; currentColor?; outputTarget, … (+10) }`
- **说明**: Named logical pipeline targets exposed to `KernelRenderFeature` authors.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneColor` | 是 | `KernelGraphTextureHandle` |
| `sceneDepth` | 否 | `KernelGraphTextureHandle` |
| `resolvedDepth` | 否 | `KernelGraphTextureHandle` |
| `shadowMap` | 否 | `KernelGraphTextureHandle` |
| `shadowMapArrayLayers` | 否 | `number \| undefined` |
| `ldrColor` | 否 | `KernelGraphTextureHandle` |
| `currentColor` | 否 | `KernelGraphTextureHandle` |
| `outputTarget` | 是 | `KernelGraphTextureHandle` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `sceneScale` | 否 | `number` |
| `sceneExtent` | 否 | `{ readonly width: number; readonly height: number }` |
| `hasTransparent` | 否 | `boolean \| undefined` |
| `extras` | 否 | `Readonly<Record<string, KernelGraphTextureHandle>>` |
| `extraBuffers` | 否 | `Readonly<Record<string, KernelGraphBufferHandle>>` |
| `extraBufferResolvers` | 否 | `Readonly<Record<string, () => BufferId>>` |
| `setCurrentColor` | 否 | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | 否 | `(name: string, handle: KernelGraphTextureHandle) => void` |
| `setExtraBuffer` | 否 | `(name: string, handle: KernelGraphBufferHandle, resolveId?: () => BufferId) => void` |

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
- **签名**: `interface KernelRenderFeature { name; stage; dependencies?; before?; after?; enabled?; consumesUnblittedSceneColor?; needsOutputDepth?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `stage` | 是 | `KernelRenderFeatureStage` |
| `dependencies` | 否 | `readonly string[]` |
| `before` | 否 | `readonly string[]` |
| `after` | 否 | `readonly string[]` |
| `enabled` | 否 | `boolean` |
| `consumesUnblittedSceneColor` | 否 | `boolean \| undefined` |
| `needsOutputDepth` | 否 | `boolean \| undefined` |
| `samplesSceneColorOnly` | 否 | `boolean \| undefined` |
| `replacesTonemap` | 否 | `boolean` |
| `install` | 是 | `(builder: KernelRenderGraphBuilderLike<Frame>, targets: KernelPipelineTargets) => Result<void, KernelError>` |

### KernelRenderFeatureStage

- **类型**: `type`
- **签名**: `type KernelRenderFeatureStage = | 'before-shadow' | 'after-shadow' | 'environment' | 'before-scene' | 'before-opaque' | 'after-depth' | 'after-opaque-visible' | 'after-opaque' | 'before-medium' | 'be…`

### KernelRenderGraphBuilder

- **类型**: `class`
- **签名**: `class KernelRenderGraphBuilder { createTexture(), importTexture(), importSurface(), importBuffer(), view(), registerPassName(), addRasterPass(), addComputePass() }`

### KernelRenderGraphBuilderLike

- **类型**: `interface`
- **签名**: `interface KernelRenderGraphBuilderLike { createTexture; importTexture; importSurface; importBuffer; view; addRasterPass; addComputePass; addCopyTexturePass, … (+6) }`
- **说明**: Structural interface implemented by `KernelRenderGraphBuilder<Frame>`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `createTexture` | 是 | `(name: string, desc: KernelGraphTextureDesc) => Result<KernelGraphTextureHandle, KernelError>` |
| `importTexture` | 是 | `(name: string, desc: KernelGraphImportedTextureDesc, resolve: (frame: Frame) => …) => Result<KernelGraphTextureHandle, KernelError>` |
| `importSurface` | 是 | `(name: string, desc: { readonly format: GPUTextureFormat }, resolve?: (frame: Fr…) => Result<KernelGraphTextureHandle, KernelError>` |
| `importBuffer` | 是 | `(name: string, resolve: (frame: Frame) => BufferId) => Result<KernelGraphBufferHandle, KernelError>` |
| `view` | 是 | `(texture: KernelGraphTextureHandle, desc: KernelGraphTextureViewDesc) => KernelGraphTextureViewHandle` |
| `addRasterPass` | 是 | `(name: string, desc: KernelGraphRasterPassDesc<Frame>) => Result<void, KernelError>` |
| `addComputePass` | 是 | `(name: string, desc: KernelGraphComputePassDesc<Frame>) => Result<void, KernelError>` |
| `addCopyTexturePass` | 是 | `(name: string, desc: KernelGraphCopyTexturePassDesc<Frame>) => Result<void, KernelError>` |
| `addNativeUiPass` | 是 | `(name: string, desc: KernelGraphNativeUiPassDesc) => Result<void, KernelError>` |
| `addCopyBufferPass` | 是 | `(name: string, desc: KernelGraphCopyBufferPassDesc<Frame>) => Result<void, KernelError>` |
| `addCopyTextureToBufferPass` | 否 | `(name: string, desc: KernelGraphCopyTextureToBufferPassDesc<Frame>) => Result<void, KernelError>` |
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
- **签名**: `interface KernelSamplerDesc { magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; compare?; maxAnisotropy?, … (+3) }`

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
| `lodMinClamp` | 否 | `number` |
| `lodMaxClamp` | 否 | `number` |
| `label` | 否 | `string` |

### KernelSceneCulling

- **类型**: `interface`
- **签名**: `interface KernelSceneCulling { setBoundsEnabled; boundsBytes; supportsIndirectDraws; setIndirectDrawsEnabled; indirectDrawsBytes }`
- **说明**: Scene data the executor keeps on the device only while a culling consumer asks for it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `setBoundsEnabled` | 是 | `(enabled: boolean) => void` |
| `boundsBytes` | 是 | `() => number` |
| `supportsIndirectDraws` | 是 | `() => boolean` |
| `setIndirectDrawsEnabled` | 是 | `(enabled: boolean) => void` |
| `indirectDrawsBytes` | 是 | `() => number` |

### KernelSceneLighting

- **类型**: `interface`
- **签名**: `interface KernelSceneLighting { setProjectionSource; setLightModifiers; setLightFunctionAtlas; setCloudShadowMap; setReflectionProbes?; writeTextureLayer }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `setProjectionSource` | 是 | `(wgsl: string) => void` |
| `setLightModifiers` | 是 | `(ids: KernelSceneLightModifierIds \| undefined) => void` |
| `setLightFunctionAtlas` | 是 | `(ids: { readonly atlas: TextureId; readonly info: BufferId } \| undefined) => void` |
| `setCloudShadowMap` | 是 | `(id: TextureId \| undefined) => void` |
| `setReflectionProbes` | 否 | `(ids: { readonly pmremArray: TextureId; readonly table: BufferId } \| undefined) => void` |
| `writeTextureLayer` | 是 | `(id: TextureId, mipLevel: number, layer: number, bytes: Uint8Array) => Result<void, KernelError>` |

### KernelSceneLightModifierIds

- **类型**: `interface`
- **签名**: `interface KernelSceneLightModifierIds { ies; cookie; sampler; info }`
- **说明**: Kernel resources bound as the scene's IES and cookie arrays and per-light modifier rows.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ies` | 是 | `TextureId \| undefined` |
| `cookie` | 是 | `TextureId \| undefined` |
| `sampler` | 是 | `SamplerId` |
| `info` | 是 | `BufferId` |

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
- **签名**: `class KernelScenePublication { hasSortConfigChange(), begin(), lights(), reject(), retry(), accept(), clear() }`
- **说明**: A receiver's last accepted FXK1 revision, quantized light table, and sticky transparent sort config.

### KernelSceneSource

- **类型**: `class`
- **签名**: `class KernelSceneSource { getObjectId(), getEntityIdForObjectId(), rebindMaterials(), scopeKey(), getObjectByObjectId(), allocateObjectId(), releaseObjectId(), allocateSkinRange() }`
- **说明**: Isolated scene partition bound to a shared `KernelStandardSceneRenderer`.

### KernelSceneSourceCommitOptions

- **类型**: `interface`
- **签名**: `interface KernelSceneSourceCommitOptions { elapsedSeconds?; deltaSeconds?; sortConfigBits?; lights?; meta?; deferCommit? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `elapsedSeconds` | 否 | `number \| undefined` |
| `deltaSeconds` | 否 | `number \| undefined` |
| `sortConfigBits` | 否 | `number \| undefined` |
| `lights` | 否 | `readonly KernelStandardLightInput[] \| undefined` |
| `meta` | 否 | `KernelSceneSourceSyncMeta \| undefined` |
| `deferCommit` | 否 | `boolean \| undefined` |

### KernelSceneSourceIncrementalInput

- **类型**: `interface`
- **签名**: `interface KernelSceneSourceIncrementalInput { upserts?; removedEntityIds?; dirtyTransformEntityIds?; dirtyTransformMatrices?; dirtyTransformCount?; lights?; elapsedSeconds?; deltaSeconds?, … (+1) }`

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
| `sortConfigBits` | 否 | `number \| undefined` |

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
- **签名**: `interface KernelShaderProgramDesc { code; vertexEntryPoint?; fragmentEntryPoint?; computeEntryPoint?; layoutFamilyId; customMaterialLayout?; bindGroupLayouts?; vertexBufferLayouts?, … (+15) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `vertexEntryPoint` | 否 | `string` |
| `fragmentEntryPoint` | 否 | `string` |
| `computeEntryPoint` | 否 | `string` |
| `layoutFamilyId` | 是 | `number` |
| `customMaterialLayout` | 否 | `readonly KernelCustomMaterialLayoutEntry[]` |
| `bindGroupLayouts` | 否 | `readonly (readonly KernelBindGroupLayoutEntry[])[]` |
| `vertexBufferLayouts` | 否 | `readonly GPUVertexBufferLayout[]` |
| `maxVertexStreamCount` | 否 | `number` |
| `vertexStreamMask` | 否 | `number` |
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
| `prewarmDepthOnly` | 否 | `boolean` |
| `label` | 否 | `string` |

### KernelShadingModel

- **类型**: `type`
- **签名**: `type KernelShadingModel = | 'default-lit' | 'clear-coat' | 'unlit' | 'lambert' | 'phong' | 'toon' | 'matcap' | 'standard' | 'physical' | 'thin-translucent' | 'subsurface' | 'preintegrated-skin' | 'su…`

### KernelShadowCacheController

- **类型**: `class`
- **签名**: `class KernelShadowCacheController { invalidate(), reset(), masksCover(), recordSlotDecision(), evaluate(), inspect() }`
- **说明**: Per-slot CSM cadence + static/dynamic shadow cache + changed-bounds controller.

### KernelStandardAoInput

- **类型**: `interface`
- **签名**: `interface KernelStandardAoInput { enabled; radius?; thickness?; intensity?; samples? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `radius` | 否 | `number \| undefined` |
| `thickness` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `samples` | 否 | `number \| undefined` |

### KernelStandardAtmosphereAerialInput

- **类型**: `interface`
- **签名**: `interface KernelStandardAtmosphereAerialInput { sunDirection; sunColor; sunIntensity; mieAnisotropy; planetRadius; atmosphereHeight; rayleighScattering; rayleighScaleHeight, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sunDirection` | 是 | `readonly [number, number, number]` |
| `sunColor` | 是 | `readonly [number, number, number]` |
| `sunIntensity` | 是 | `number` |
| `mieAnisotropy` | 是 | `number` |
| `planetRadius` | 是 | `number` |
| `atmosphereHeight` | 是 | `number` |
| `rayleighScattering` | 是 | `readonly [number, number, number]` |
| `rayleighScaleHeight` | 是 | `number` |
| `mieScattering` | 是 | `number` |
| `mieAbsorption` | 是 | `number` |
| `mieScaleHeight` | 是 | `number` |
| `absorption` | 是 | `readonly [number, number, number]` |
| `absorptionPeakHeight` | 是 | `number` |
| `absorptionHalfWidth` | 是 | `number` |
| `multipleScattering` | 是 | `number` |
| `exposureScale` | 是 | `number` |
| `aerialPerspectiveDistanceScale` | 是 | `number` |
| `fastMode` | 否 | `boolean \| undefined` |

### KernelStandardAutoExposureInput

- **类型**: `interface`
- **签名**: `interface KernelStandardAutoExposureInput { mode; fallback?; compensationEv?; rangeEv?; rates? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `KernelStandardAutoExposureMode` |
| `fallback` | 否 | `number \| undefined` |
| `compensationEv` | 否 | `number \| undefined` |
| `rangeEv` | 否 | `readonly [number, number] \| undefined` |
| `rates` | 否 | `readonly [number, number] \| undefined` |

### KernelStandardAutoExposureMode

- **类型**: `type`
- **签名**: `type KernelStandardAutoExposureMode = 'manual' | 'auto' | 'ue-eye-adaptation'`

### KernelStandardBloomInput

- **类型**: `interface`
- **签名**: `interface KernelStandardBloomInput { enabled; threshold?; intensity?; radius?; quality?; smoothWidth? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `threshold` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `radius` | 否 | `number \| undefined` |
| `quality` | 否 | `3 \| 4 \| 5 \| undefined` |
| `smoothWidth` | 否 | `number \| undefined` |

### KernelStandardCameraInput

- **类型**: `interface`
- **签名**: `interface KernelStandardCameraInput { viewProj; view?; proj?; position; unjitteredViewProj?; jitterNdc?; near?; far?, … (+57) }`

### KernelStandardCloudShadow

- **类型**: `interface`
- **签名**: `interface KernelStandardCloudShadow { texture; origin; right; up; directionToLight; extentMeters; depthMeters; strength }`
- **说明**: The cloud layer's Beer shadow map as surfaces read it: an orthographic projection from a plane above the layer, looking along the light.

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `TextureId` |
| `origin` | 是 | `readonly [number, number, number]` |
| `right` | 是 | `readonly [number, number, number]` |
| `up` | 是 | `readonly [number, number, number]` |
| `directionToLight` | 是 | `readonly [number, number, number]` |
| `extentMeters` | 是 | `number` |
| `depthMeters` | 是 | `number` |
| `strength` | 是 | `number` |

### KernelStandardCloudShadowSource

- **类型**: `type`
- **签名**: `type KernelStandardCloudShadowSource = ( cameraPosition: readonly [number, number, number], ) => KernelStandardCloudShadow | undefined`
- **说明**: Gives the cloud shadow a view reads, for that view's camera position; undefined for none.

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
- **签名**: `interface KernelStandardCustomShaderOptions { vertexEntryPoint?; fragmentEntryPoint?; skinned?; sampleCount?; blendMode?; blendState?; alphaToCoverage?; cullMode?, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexEntryPoint` | 否 | `string \| undefined` |
| `fragmentEntryPoint` | 否 | `string \| undefined` |
| `skinned` | 否 | `boolean \| undefined` |
| `sampleCount` | 否 | `1 \| 4 \| undefined` |
| `blendMode` | 否 | `\| 'alpha' \| 'premultiplied' \| 'additive' \| 'multiply' \| 'subtractive' \| undefined` |
| `blendState` | 否 | `GPUBlendState \| undefined` |
| `alphaToCoverage` | 否 | `boolean \| undefined` |
| `cullMode` | 否 | `'back' \| 'front' \| 'none' \| undefined` |
| `colorFormats` | 否 | `readonly GPUTextureFormat[] \| undefined` |
| `colorWrite` | 否 | `boolean \| undefined` |
| `depthStencil` | 否 | `KernelDepthStencilDesc \| undefined` |
| `primitiveTopology` | 否 | `KernelPrimitiveTopology \| undefined` |
| `layoutFamilyId` | 否 | `number \| undefined` |
| `vertexBufferLayouts` | 否 | `readonly GPUVertexBufferLayout[] \| undefined` |
| `prewarmDepthOnly` | 否 | `boolean \| undefined` |
| `lazy` | 否 | `boolean \| undefined` |
| `temporalVariant` | 否 | `\| { readonly key: KernelResourceKey; readonly build: () => { readonly code: string; readonly option…` |
| `customMaterialLayout` | 否 | `readonly KernelCustomMaterialLayoutEntry[] \| undefined` |
| `uniformFallbackSurface` | 否 | `KernelUniformFallbackSurfaceSpec \| undefined` |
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

### KernelStandardDepthOfFieldInput

- **类型**: `interface`
- **签名**: `interface KernelStandardDepthOfFieldInput { blurSide; quality; focusDistance; fStop; sensorHeight; focalLength; maxRadiusPixels; near, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `blurSide` | 是 | `'both' \| 'near' \| 'far'` |
| `quality` | 是 | `'low' \| 'medium' \| 'high'` |
| `focusDistance` | 是 | `number` |
| `fStop` | 是 | `number` |
| `sensorHeight` | 是 | `number` |
| `focalLength` | 是 | `number` |
| `maxRadiusPixels` | 是 | `number` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |
| `uboBytes` | 是 | `Uint8Array` |

### KernelStandardExternalSceneFrameInput

- **类型**: `interface`
- **签名**: `interface KernelStandardExternalSceneFrameInput { hasTransparent; skinnedObjectCount?; fallbackDraws? }`
- **说明**: Frame input for callers that already authored & committed `FXK1 SceneDelta` directly into the `RenderKernel` (e.g., `ThreeDirectSceneSink`), eliminating redundant object diffing.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasTransparent` | 是 | `boolean` |
| `skinnedObjectCount` | 否 | `number \| undefined` |
| `fallbackDraws` | 否 | `readonly KernelUniformFallbackDraw[] \| undefined` |

### KernelStandardExtraReadback

- **类型**: `interface`
- **签名**: `interface KernelStandardExtraReadback { textureId; ticketId; format; mipLevel?; arrayLayer? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textureId` | 是 | `TextureId` |
| `ticketId` | 是 | `number` |
| `format` | 是 | `GPUTextureFormat` |
| `mipLevel` | 否 | `number \| undefined` |
| `arrayLayer` | 否 | `number \| undefined` |

### KernelStandardFogInput

- **类型**: `interface`
- **签名**: `interface KernelStandardFogInput { mode; color; density?; heightFalloff?; near?; far?; maxOpacity?; skyOpacity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `'none' \| 'exp' \| 'exp2' \| 'linear'` |
| `color` | 是 | `readonly [number, number, number]` |
| `density` | 否 | `number \| undefined` |
| `heightFalloff` | 否 | `number \| undefined` |
| `near` | 否 | `number \| undefined` |
| `far` | 否 | `number \| undefined` |
| `maxOpacity` | 否 | `number \| undefined` |
| `skyOpacity` | 否 | `number \| undefined` |

### KernelStandardFrameInput

- **类型**: `interface`
- **签名**: `interface KernelStandardFrameInput { width; height; camera; elapsedSeconds?; deltaSeconds?; ambientColor?; skylight?; fog?, … (+78) }`

### KernelStandardGraphTopology

- **类型**: `interface`
- **签名**: `interface KernelStandardGraphTopology { hdrFormat; outputFormat; headless; compositeOnly?; supportsCompute?; forwardPrepass?; prepassMode?; msaaTemporal?, … (+99) }`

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

### KernelStandardLensEffectsInput

- **类型**: `interface`
- **签名**: `interface KernelStandardLensEffectsInput { chromaticAberration?; chromaticAberrationStartOffset?; vignetteIntensity?; vignetteRadius?; vignetteSoftness?; vignetteColor?; grainIntensity?; grainSize?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `chromaticAberration` | 否 | `number \| undefined` |
| `chromaticAberrationStartOffset` | 否 | `number \| undefined` |
| `vignetteIntensity` | 否 | `number \| undefined` |
| `vignetteRadius` | 否 | `number \| undefined` |
| `vignetteSoftness` | 否 | `number \| undefined` |
| `vignetteColor` | 否 | `readonly [number, number, number] \| undefined` |
| `grainIntensity` | 否 | `number \| undefined` |
| `grainSize` | 否 | `number \| undefined` |
| `frameIndex` | 否 | `number \| undefined` |

### KernelStandardLensFlareInput

- **类型**: `interface`
- **签名**: `interface KernelStandardLensFlareInput { intensity; threshold; bokehSize; tint; ghostTints; ghostScales; portable? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `intensity` | 是 | `number` |
| `threshold` | 是 | `number` |
| `bokehSize` | 是 | `number` |
| `tint` | 是 | `readonly [number, number, number]` |
| `ghostTints` | 是 | `readonly number[]` |
| `ghostScales` | 是 | `readonly number[]` |
| `portable` | 否 | `boolean \| undefined` |

### KernelStandardLightInput

- **类型**: `interface`
- **签名**: `interface KernelStandardLightInput { id; kind; position?; direction?; rectHalfHeight?; color; intensity; range?, … (+30) }`

### KernelStandardLightProbeInput

- **类型**: `interface`
- **签名**: `interface KernelStandardLightProbeInput { position; radius; irradiance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `readonly [number, number, number]` |
| `radius` | 是 | `number` |
| `irradiance` | 是 | `Float32Array \| readonly number[]` |

### KernelStandardMaterialCustomBinding

- **类型**: `type`
- **签名**: `type KernelStandardMaterialCustomBinding = | { readonly binding: number; readonly kind: 'texture'; readonly textureKey?: KernelResourceKey | undefined; readonly textureId?: TextureId | undefined; rea…`

### KernelStandardMaterialInput

- **类型**: `interface`
- **签名**: `interface KernelStandardMaterialInput { preserveFragmentDiscard?; additive?; blendMode?; unlit?; fog?; toneMapped?; vertexColors?; interleavedVertexColors?, … (+33) }`

### KernelStandardMeshInput

- **类型**: `interface`
- **签名**: `interface KernelStandardMeshInput { key; vertices; skinned?; vertexStrideFloats?; splitVertexData?; vertexStreams?; indices?; topology?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `KernelResourceKey` |
| `vertices` | 是 | `Float32Array` |
| `skinned` | 否 | `boolean \| undefined` |
| `vertexStrideFloats` | 否 | `number \| undefined` |
| `splitVertexData` | 否 | `Float32Array \| undefined` |
| `vertexStreams` | 否 | `readonly KernelMeshVertexStreamDesc[] \| undefined` |
| `indices` | 否 | `Uint16Array \| Uint32Array \| undefined` |
| `topology` | 否 | `KernelPrimitiveTopology \| undefined` |
| `submeshes` | 否 | `readonly KernelStandardSubmeshInput[] \| undefined` |
| `boundsMin` | 否 | `readonly [number, number, number] \| undefined` |
| `boundsMax` | 否 | `readonly [number, number, number] \| undefined` |
| `label` | 否 | `string \| undefined` |

### KernelStandardMotionBlurInput

- **类型**: `interface`
- **签名**: `interface KernelStandardMotionBlurInput { shutterAngle; maxRadiusPixels; sampleCount; targetFps; deltaSeconds; prevViewProj?; movingObjects? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shutterAngle` | 是 | `number` |
| `maxRadiusPixels` | 是 | `number` |
| `sampleCount` | 是 | `number` |
| `targetFps` | 是 | `number` |
| `deltaSeconds` | 是 | `number` |
| `prevViewProj` | 否 | `Float32Array \| undefined` |
| `movingObjects` | 否 | `readonly KernelStandardMotionBlurObjectVelocity[] \| undefined` |

### KernelStandardMotionBlurObjectVelocity

- **类型**: `interface`
- **签名**: `interface KernelStandardMotionBlurObjectVelocity { boundsUv; velUv; depthRange }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `boundsUv` | 是 | `readonly [number, number, number, number]` |
| `velUv` | 是 | `readonly [number, number]` |
| `depthRange` | 是 | `readonly [number, number]` |

### KernelStandardOutputEffectsInput

- **类型**: `interface`
- **签名**: `interface KernelStandardOutputEffectsInput { temperature?; tint?; shadowTint?; saturation?; contrast?; vignetteIntensity?; vignetteRadius?; vignetteSoftness?, … (+9) }`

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
| `barrelDistortion` | 否 | `\| { readonly strength: number; readonly centerX: number; readonly centerY: number; readonly aspect:…` |
| `colorLutStrength` | 否 | `number \| undefined` |
| `colorLutSize` | 否 | `number \| undefined` |
| `straightAlphaOutput` | 否 | `boolean \| undefined` |
| `propagateAlpha` | 否 | `boolean \| undefined` |

### KernelStandardPipelineFrame

- **类型**: `interface`
- **签名**: `interface KernelStandardPipelineFrame { width; height; camera; skybox; fog?; clearColor; viewUniformOffset; viewUniformLength, … (+194) }`
- **说明**: Per-frame context passed to every built-in pass and installed `KernelRenderFeature`.

### KernelStandardPipelineRuntimeDeps

- **类型**: `interface`
- **签名**: `interface KernelStandardPipelineRuntimeDeps { historyPool?; depthPyramidShaders?; deferredSsrShaders?; hdrpAoShaders?; onGtaoHistoryAdvance? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `depthPyramidShaders` | 否 | `KernelDepthPyramidShaders \| undefined` |
| `deferredSsrShaders` | 否 | `KernelDeferredSsrShaders \| undefined` |
| `hdrpAoShaders` | 否 | `KernelHdrpAoShaders \| undefined` |
| `onGtaoHistoryAdvance` | 否 | `((frames: number) => void) \| undefined` |

### KernelStandardPlanarCaptureInput

- **类型**: `interface`
- **签名**: `interface KernelStandardPlanarCaptureInput { width; height; outputTextureId; outputFormat; camera; clearColor?; clearColorOp?; clearDepthOp?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `outputTextureId` | 是 | `TextureId` |
| `outputFormat` | 是 | `GPUTextureFormat` |
| `camera` | 是 | `KernelStandardCameraInput` |
| `clearColor` | 否 | `readonly [number, number, number, number] \| undefined` |
| `clearColorOp` | 否 | `'clear' \| 'load' \| undefined` |
| `clearDepthOp` | 否 | `'clear' \| 'load' \| undefined` |
| `generateMipmaps` | 否 | `boolean \| undefined` |
| `hasTransparent` | 否 | `boolean \| undefined` |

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

### KernelStandardPrepassMode

- **类型**: `type`
- **签名**: `type KernelStandardPrepassMode = | 'none' | 'single-sample' | 'msaa-native' | 'msaa-center-only'`

### KernelStandardRendererOptions

- **类型**: `interface`
- **签名**: `interface KernelStandardRendererOptions { shadowMapSize?; outputFormat?; hdrFormat?; headless?; defaultClearColor?; defaultAmbientColor?; uiOverlayAlphaMode?; retainForRecovery?, … (+4) }`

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
| `specularAaWgsl` | 否 | `string \| undefined` |
| `environmentMultiScatteringWgsl` | 否 | `string \| undefined` |
| `forwardPositionOnlyDepth` | 否 | `boolean \| undefined` |
| `staticShadowBudgetBytes` | 否 | `number \| undefined` |

### KernelStandardRenderObjectInput

- **类型**: `interface`
- **签名**: `interface KernelStandardRenderObjectInput { worldMatrix; tint?; skinSlot?; skinKey?; skinInLocalSpace?; skinAffinePoint?; queue?; drawParams?, … (+2) }`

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
| `lightingChannels` | 否 | `number \| undefined` |
| `lodFade` | 否 | `number \| undefined` |

### KernelStandardSceneRenderer

- **类型**: `class`
- **签名**: `class KernelStandardSceneRenderer { create(), setPlanarReflectionBinding(), allocateRenderObjectId(), flushStagedSceneDelta(), createSceneSource(), getSceneSource(), listSceneSources(), allocateSkinRange() }`

### KernelStandardSceneStats

- **类型**: `interface`
- **签名**: `interface KernelStandardSceneStats { supportsScene4Bgl; graphCompilations; graphCacheHits; installedFeatureCount; objectCount; meshCount; materialCount; textureCount, … (+12) }`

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
| `customShaderCount` | 否 | `number` |
| `framesSubmitted` | 是 | `number` |
| `sceneRevision` | 是 | `number` |
| `shadowCacheHits` | 是 | `number` |
| `shadowCacheMisses` | 是 | `number` |
| `shadowStaticLayerHits` | 否 | `number` |
| `shadowStaticLayerRebuilds` | 否 | `number` |
| `shadowSkippedSlots` | 否 | `number` |
| `lastDirtyTransformCount` | 是 | `number` |
| `lastUpsertCount` | 是 | `number` |
| `lastRemoveCount` | 是 | `number` |

### KernelStandardShadowAtlasState

- **类型**: `interface`
- **签名**: `interface KernelStandardShadowAtlasState { textureId; cascadeCount; atlasDim; atlasWidth; atlasHeight; atlasCols; atlasRows; vps, … (+11) }`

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
| `spotShadows` | 否 | `readonly KernelStandardSpotShadowState[] \| undefined` |
| `pointShadow` | 否 | `KernelStandardPointShadowState \| undefined` |
| `pointShadows` | 否 | `readonly KernelStandardPointShadowState[] \| undefined` |
| `csmTextureId` | 否 | `TextureId \| undefined` |
| `spotTextureId` | 否 | `TextureId \| undefined` |
| `pointTextureId` | 否 | `TextureId \| undefined` |
| `csmArrayLayers` | 否 | `number \| undefined` |
| `spotArrayLayers` | 否 | `number \| undefined` |
| `pointCubeArrayLayers` | 否 | `number \| undefined` |
| `spotVps` | 否 | `readonly Float32Array[] \| undefined` |
| `pointVps` | 否 | `readonly Float32Array[] \| undefined` |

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
- **签名**: `interface KernelStandardSkylightInput { skyColor; groundColor?; intensity?; direction?; irradianceOnly? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skyColor` | 是 | `readonly [number, number, number]` |
| `groundColor` | 否 | `readonly [number, number, number] \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `direction` | 否 | `readonly [number, number, number] \| undefined` |
| `irradianceOnly` | 否 | `boolean \| undefined` |

### KernelStandardSnapshotCopy

- **类型**: `interface`
- **签名**: `interface KernelStandardSnapshotCopy { dstTextureId; srcX; srcY; dstX?; dstY?; width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dstTextureId` | 是 | `TextureId` |
| `srcX` | 是 | `number` |
| `srcY` | 是 | `number` |
| `dstX` | 否 | `number \| undefined` |
| `dstY` | 否 | `number \| undefined` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### KernelStandardSpotShadowState

- **类型**: `interface`
- **签名**: `interface KernelStandardSpotShadowState { lightIndex; localSlot; atlasSlot }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lightIndex` | 是 | `number` |
| `localSlot` | 是 | `number` |
| `atlasSlot` | 是 | `number` |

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
- **签名**: `interface KernelStandardTextureInput { key; width; height; rgbaBytes?; data?; format?; srgb?; mipLevelCount?, … (+7) }`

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
| `dimension` | 否 | `'2d' \| '3d' \| undefined` |
| `textureBindingViewDimension` | 否 | `'cube' \| undefined` |
| `generateMips` | 否 | `boolean \| undefined` |
| `prefilterEnvCubemap` | 否 | `boolean \| undefined` |
| `prefilterBlurSigma` | 否 | `number \| undefined` |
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

### KernelSubmitFault

- **类型**: `interface`
- **签名**: `interface KernelSubmitFault { code?; hint? }`
- **说明**: Why an injected fault rejects a frame submit; see `RendererOptions.deviceFaults`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 否 | `string \| undefined` |
| `hint` | 否 | `string \| undefined` |

### KernelSurfaceMaterialInput

- **类型**: `interface`
- **签名**: `interface KernelSurfaceMaterialInput { shadingModel?; clearcoatEnabled?; clearcoatNormalScale?; iridescence?; iridescenceIor?; iridescenceThicknessMin?; iridescenceThicknessMax?; anisotropyStrength?, … (+119) }`

### KernelTextureDesc

- **类型**: `interface`
- **签名**: `interface KernelTextureDesc { width; height; format; usage?; mipLevelCount?; arrayLayerCount?; sampleCount?; dimension?, … (+5) }`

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
| `textureBindingViewDimension` | 否 | `'cube'` |
| `updateTextureId` | 否 | `TextureId` |
| `prefilterEnvCubemap` | 否 | `boolean` |
| `prefilterBlurSigma` | 否 | `number` |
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
| `dimension` | 否 | `'2d' \| '2d-array' \| 'cube' \| 'cube-array'` |

### KernelTonemapMode

- **类型**: `type`
- **签名**: `type KernelTonemapMode = | 'aces' | 'agx' | 'reinhard' | 'reinhard-extended' | 'neutral' | 'none' | 'linear' | 'cineon' | 'ue-filmic'`
- **说明**: Closed output-transform tone curve vocabulary aligned with `@forgeax/engine-render`.

### KernelTransformSlab

- **类型**: `class`
- **签名**: `class KernelTransformSlab { allocate(), rebindObjectId(), free(), writeToDelta(), clear() }`
- **说明**: Chunked, non-relocating contiguous `Float32Array` transform slab (`128 KiB` per chunk).

### KernelTransformSlabSlot

- **类型**: `interface`
- **签名**: `interface KernelTransformSlabSlot { chunkIndex; slotIndex; view; objectId; freed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `chunkIndex` | 是 | `number` |
| `slotIndex` | 是 | `number` |
| `view` | 是 | `Float32Array` |
| `objectId` | 是 | `number` |
| `freed` | 是 | `boolean` |

### KernelTypedShadowArrayCache

- **类型**: `class`
- **签名**: `class KernelTypedShadowArrayCache { invalidateAll(), markPointCubeArrayAllocated() }`
- **说明**: Combined per-layer cache state for CSM `2d-array`, Spot `2d-array`, and lazy Point `cube-array`.

### KernelUniformFallbackDraw

- **类型**: `interface`
- **签名**: `interface KernelUniformFallbackDraw { layerMask?; lightingChannels?; entityOrder?; meshId; indexCount; vertexCount; isUint32Index; firstIndex, … (+80) }`
- **说明**: Resolved draw item used on the WebGL2 / GLES uniform-buffer fallback path (when `supportsScene4Bgl == false`).

### KernelUniformFallbackSurfaceSpec

- **类型**: `interface`
- **签名**: `interface KernelUniformFallbackSurfaceSpec { key; extraVec4Count; helperWgsl; fsSurfaceWgsl; vsDeformWgsl?; vsExtraVaryingsWgsl?; extraVaryings?; fsFinishLightingWgsl?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `extraVec4Count` | 是 | `number` |
| `helperWgsl` | 是 | `string` |
| `fsSurfaceWgsl` | 是 | `string` |
| `vsDeformWgsl` | 否 | `string \| undefined` |
| `vsExtraVaryingsWgsl` | 否 | `string \| undefined` |
| `extraVaryings` | 否 | `readonly { readonly name: string; readonly type: string }[] \| undefined` |
| `fsFinishLightingWgsl` | 否 | `string \| undefined` |
| `unlit` | 否 | `boolean \| undefined` |
| `customTextures` | 否 | `readonly KernelUniformFallbackSurfaceTexture[] \| undefined` |

### KernelUniformFallbackSurfaceTexture

- **类型**: `interface`
- **签名**: `interface KernelUniformFallbackSurfaceTexture { name; wgslType?; sampleType?; cubeView? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `wgslType` | 否 | `string \| undefined` |
| `sampleType` | 否 | `'float' \| 'unfilterable-float' \| undefined` |
| `cubeView` | 否 | `boolean \| undefined` |

### KernelVertexBufferLayoutDesc

- **类型**: `type`
- **签名**: `type KernelVertexBufferLayoutDesc = GPUVertexBufferLayout`

### KernelViewHzbRegistry

- **类型**: `interface`
- **签名**: `interface KernelViewHzbRegistry { furthest; closest; has }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `furthest` | 是 | `(depth: KernelGraphTextureHandle, overrides?: Partial< Pick< AddKernelDepthPyram…) => Result<KernelDepthPyramidGraphOutput, KernelError>` |
| `closest` | 是 | `(depth: KernelGraphTextureHandle, overrides?: Partial< Pick<AddKernelDepthPyrami…) => Result<KernelDepthPyramidGraphOutput, KernelError>` |
| `has` | 是 | `(depth: KernelGraphTextureHandle, reduction?: KernelDepthPyramidReduction) => boolean` |

### KernelViewHzbRegistryBaseOptions

- **类型**: `interface`
- **签名**: `interface KernelViewHzbRegistryBaseOptions { width?; height?; paddedView?; mipLevelLimit?; supportsCompute; supportsStorageTexture?; shaders; targets? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 否 | `number \| undefined` |
| `height` | 否 | `number \| undefined` |
| `paddedView` | 否 | `boolean \| undefined` |
| `mipLevelLimit` | 否 | `number \| undefined` |
| `supportsCompute` | 是 | `boolean` |
| `supportsStorageTexture` | 否 | `boolean \| undefined` |
| `shaders` | 是 | `KernelDepthPyramidShaders` |
| `targets` | 否 | `MutableKernelPipelineTargets \| undefined` |

### KernelViewUniform

- **类型**: `class`
- **签名**: `class KernelViewUniform { begin(), cascade(), cascadeSplits(), atlas(), atlasGrid(), skylight(), lights(), fog() }`
- **说明**: CPU writer for the shared prefix of both ViewUniform shader layouts.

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

### KernelVisibleSurfaceData

- **类型**: `interface`
- **签名**: `interface KernelVisibleSurfaceData { visibleSurfaceRows; prevObjectsBytes; temporalViewBytes; candidateByObjectId; resetHzb? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `visibleSurfaceRows` | 是 | `Uint32Array` |
| `prevObjectsBytes` | 是 | `Uint8Array` |
| `temporalViewBytes` | 是 | `Uint8Array` |
| `candidateByObjectId` | 是 | `ReadonlyMap<number, number>` |
| `resetHzb` | 否 | `boolean \| undefined` |

### LAYOUT_FAMILY_DEFERRED_LIGHTING

- **类型**: `const`
- **签名**: `3`
- **说明**: Explicit 4-BGL deferred lighting layout family (`[view, deferred-gbuffer, scene-objects+lights, instance-rows]`).

### LAYOUT_FAMILY_DEFERRED_VISIBLE_SURFACE

- **类型**: `const`
- **签名**: `13`
- **说明**: Explicit 4-BGL deferred visible-surface layout (`[view, material, scene, instances+prevObjects+temporalView+visibleSurfaceRows]`).

### LAYOUT_FAMILY_DEPTH_POSITION_ONLY

- **类型**: `const`
- **签名**: `11`
- **说明**: Explicit 4-BGL position-only depth prepass layout (`[view, material-ubo, objects-only, instances]` — zero texture views).

### LAYOUT_FAMILY_FORWARD_SCREEN_SHADOW

- **类型**: `const`
- **签名**: `10`
- **说明**: Explicit 4-BGL forward screen-shadow receiver layout (`[view+screenShadow+skylight+cookie, material, scene+prefilter, instances]`).

### LAYOUT_FAMILY_FORWARD_SHADOW_PROJECT

- **类型**: `const`
- **签名**: `12`
- **说明**: Explicit 2-BGL forward shadow projection layout (`[view+lights+shadowAtlas+projUniform, sceneDepth]`).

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
- **签名**: `24`

### LIGHT_SHAFTS_BLUR_PASS

- **类型**: `const`
- **签名**: `"standard-light-shafts-blur"`

### LIGHT_SHAFTS_COMPOSITE_PASS

- **类型**: `const`
- **签名**: `"standard-light-shafts"`

### LIGHT_SHAFTS_FINE_PASS

- **类型**: `const`
- **签名**: `"standard-light-shafts-fine"`

### LIGHT_SHAFTS_MASK_PASS

- **类型**: `const`
- **签名**: `"standard-light-shafts-mask"`

### LIGHT_SHAFTS_PARAMS_BYTES

- **类型**: `const`
- **签名**: `64`

### LIGHT_SHAFTS_PASS_NAMES

- **类型**: `const`
- **签名**: `readonly ["standard-light-shafts-mask", "standard-light-shafts-fine", "standard-light-shafts-blur", "standard-light-shafts"]`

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

### LightShaftsFrameInput

- **类型**: `interface`
- **签名**: `interface LightShaftsFrameInput { viewProjection; cameraWorld; lightDirection; lightIntensity; near; far; width; height, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewProjection` | 是 | `ArrayLike<number>` |
| `cameraWorld` | 是 | `ArrayLike<number>` |
| `lightDirection` | 是 | `ArrayLike<number>` |
| `lightIntensity` | 是 | `number` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `temporalFrameIndex` | 是 | `number` |

### LightShaftsKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface LightShaftsKernelFeatureHandle { feature; featureName; setParams; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `setParams` | 是 | `(params: LightShaftsRuntimeParams) => void` |
| `dispose` | 是 | `() => void` |

### LightShaftsKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface LightShaftsKernelFeatureOptions { name?; stage?; hdrFormat?; supportsMsaaDepth?; internalWidth?; internalHeight?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `supportsMsaaDepth` | 否 | `boolean \| undefined` |
| `internalWidth` | 否 | `number \| undefined` |
| `internalHeight` | 否 | `number \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### lightShaftsMaskSize

- **类型**: `function`
- **签名**: `(internal: { readonly width: number; readonly height: number; }) => { readonly width: number; readonly height: number; }`
- **说明**: Mask and both radial passes run at ceil-half of the internal render extent.

### LightShaftsParamsSnapshot

- **类型**: `interface`
- **签名**: `interface LightShaftsParamsSnapshot { intensity; threshold; maxBrightness; falloffRadius; occlusionDepthRange; samples; tint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `intensity` | 是 | `number` |
| `threshold` | 是 | `number` |
| `maxBrightness` | 是 | `number` |
| `falloffRadius` | 是 | `number` |
| `occlusionDepthRange` | 是 | `number` |
| `samples` | 是 | `number` |
| `tint` | 是 | `readonly [number, number, number]` |

### LightShaftsRuntimeParams

- **类型**: `interface`
- **签名**: `interface LightShaftsRuntimeParams { active; towardSun?; lightIntensity?; intensity?; threshold?; maxBrightness?; falloffRadius?; occlusionDepthRange?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `towardSun` | 否 | `readonly [number, number, number] \| undefined` |
| `lightIntensity` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `threshold` | 否 | `number \| undefined` |
| `maxBrightness` | 否 | `number \| undefined` |
| `falloffRadius` | 否 | `number \| undefined` |
| `occlusionDepthRange` | 否 | `number \| undefined` |
| `samples` | 否 | `number \| undefined` |
| `tint` | 否 | `readonly [number, number, number] \| undefined` |
| `near` | 否 | `number \| undefined` |
| `far` | 否 | `number \| undefined` |
| `temporalFrameIndex` | 否 | `number \| undefined` |

### LimitExceededDetail

- **类型**: `value`
- **签名**: `any`

### linearizeReverseZDepth

- **类型**: `function`
- **签名**: `(depth: number, near: number, far: number, isOrtho?: number) => number`
- **说明**: Infinite-Reverse-Z-safe linear view-depth conversion matching `depth-pyramid-sample.wgsl:linearizeViewDepth`.

### linearizeVfxReverseZDepth

- **类型**: `function`
- **签名**: `(rawDepth: number, near: number, far?: number) => number`
- **说明**: Infinite-Reverse-Z-safe linear depth helper for soft-particle evaluation.

### LOAD_OP_CLEAR

- **类型**: `const`
- **签名**: `0`

### LOAD_OP_LOAD

- **类型**: `const`
- **签名**: `1`

### LOCAL_TRS_FLOATS

- **类型**: `const`
- **签名**: `12`
- **说明**: 48 B local TRS row = 12 f32/u32 lanes: [px,py,pz,pad, rx,ry,rz,rw, sx,sy,sz,flags].

### LumenHwrtGiMode

- **类型**: `type`
- **签名**: `type LumenHwrtGiMode = 'off' | 'irradiance-field' | 'screen-probe'`

### LumenHwrtKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface LumenHwrtKernelFeatureHandle { feature; setParams; resetHistory; getRcStatsBufferId; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setParams` | 是 | `(params: LumenHwrtRuntimeParams) => void` |
| `resetHistory` | 是 | `() => void` |
| `getRcStatsBufferId` | 是 | `() => BufferId` |
| `dispose` | 是 | `() => void` |

### LumenHwrtKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface LumenHwrtKernelFeatureOptions { name?; stage?; hdrFormat?; historyPool }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `historyPool` | 是 | `TemporalHistoryPool` |

### LumenHwrtRuntimeParams

- **类型**: `interface`
- **签名**: `interface LumenHwrtRuntimeParams { giEnabled?; mode?; hardwareRayQuery?; reflectionsEnabled?; giIntensity?; reflectionsIntensity?; raysPerProbe?; maxDistance?, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `giEnabled` | 否 | `boolean \| undefined` |
| `mode` | 否 | `LumenHwrtGiMode \| undefined` |
| `hardwareRayQuery` | 否 | `boolean \| undefined` |
| `reflectionsEnabled` | 否 | `boolean \| undefined` |
| `giIntensity` | 否 | `number \| undefined` |
| `reflectionsIntensity` | 否 | `number \| undefined` |
| `raysPerProbe` | 否 | `1 \| 2 \| 3 \| 4 \| undefined` |
| `maxDistance` | 否 | `number \| undefined` |
| `maxReflectionRoughness` | 否 | `number \| undefined` |
| `temporalAlpha` | 否 | `number \| undefined` |
| `bounceFill` | 否 | `number \| undefined` |
| `aoRadius` | 否 | `number \| undefined` |
| `aoIntensity` | 否 | `number \| undefined` |
| `skyColor` | 否 | `readonly [number, number, number] \| undefined` |
| `skyIntensity` | 否 | `number \| undefined` |
| `rcMaxProbes` | 否 | `number \| undefined` |
| `rcTraceBudget` | 否 | `number \| undefined` |

### makeTempTextureHandle

- **类型**: `function`
- **签名**: `(localId: number) => TempTextureId`

### mapClipToShadowUv

- **类型**: `function`
- **签名**: `(matrix: Float32Array, offset?: number) => void`
- **说明**: Transforms column-major clip-space rows x,y into shadow UV space `[0, 1]` (Y-down).

### MAT4_FLOATS

- **类型**: `const`
- **签名**: `16`
- **说明**: 64 B column-major mat4x4<f32> = 16 f32 lanes.

### MaterialEarlyPassPrepassVariant

- **类型**: `type`
- **签名**: `type MaterialEarlyPassPrepassVariant = | 'none' | 'position-only-12b' | 'masked-20b' | 'masked-alpha-hash'`

### MaterialEarlyPassRoutingInput

- **类型**: `interface`
- **签名**: `interface MaterialEarlyPassRoutingInput { alphaMode?; transparent?; alphaHash?; hasLocalClippingPlanes?; hasLodTransition? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `alphaMode` | 否 | `'opaque' \| 'mask' \| 'blend' \| undefined` |
| `transparent` | 否 | `boolean \| undefined` |
| `alphaHash` | 否 | `boolean \| undefined` |
| `hasLocalClippingPlanes` | 否 | `boolean \| undefined` |
| `hasLodTransition` | 否 | `boolean \| undefined` |

### MaterialEarlyPassRoutingResult

- **类型**: `interface`
- **签名**: `interface MaterialEarlyPassRoutingResult { prepassVariant; shadowVariant; ezpmmEligible }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepassVariant` | 是 | `MaterialEarlyPassPrepassVariant` |
| `shadowVariant` | 是 | `MaterialEarlyPassPrepassVariant` |
| `ezpmmEligible` | 是 | `boolean` |

### MaterialId

- **类型**: `type`
- **签名**: `type MaterialId = number & { readonly __kernelBrand: 'MaterialId' }`

### MaterialResourceBudgetError

- **类型**: `class`
- **签名**: `class MaterialResourceBudgetError`

### MaterialSlotSamplerEntry

- **类型**: `interface`
- **签名**: `interface MaterialSlotSamplerEntry { slot; sampler }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slot` | 是 | `string` |
| `sampler` | 是 | `KernelSamplerDesc` |

### MAX_CSM_ARRAY_LAYERS

- **类型**: `const`
- **签名**: `4`

### MAX_FROXEL_VOLUMETRIC_OWNERS

- **类型**: `const`
- **签名**: `11`
- **说明**: Matches `MAX_VOLUMETRIC_FOG_OWNERS` (`16 - 5 = 11` sampled texture slots).

### MAX_GBUFFER_OCCLUSION_DRAWS

- **类型**: `const`
- **签名**: `4096`
- **说明**: Maximum indirect draws handled by two-phase G-buffer HZB occlusion culling.

### MAX_POINT_SHADOW_CUBES

- **类型**: `const`
- **签名**: `4`

### MAX_POINT_SHADOW_FACES

- **类型**: `const`
- **签名**: `number`

### MAX_SCENE_REFLECTION_PROBES

- **类型**: `const`
- **签名**: `16`
- **说明**: Maximum simultaneous reflection probes packed into the scene probe table uniform buffer.

### MAX_SPOT_SHADOW_LAYERS_4BGL

- **类型**: `const`
- **签名**: `8`

### MAX_SPOT_SHADOW_LAYERS_COMPAT

- **类型**: `const`
- **签名**: `4`

### MAX_WATER_ADVANCED_BODIES

- **类型**: `const`
- **签名**: `8`
- **说明**: Bodies one frame can resolve; further bodies are reported by the owner that publishes them.

### MAX_WATER_ADVANCED_WAVES

- **类型**: `const`
- **签名**: `4`
- **说明**: Waves of a body the pass evaluates: the largest of those its surface is drawn with.

### MeshId

- **类型**: `type`
- **签名**: `type MeshId = number & { readonly __kernelBrand: 'MeshId' }`

### MIN_SHADOW_ARRAY_LAYERS

- **类型**: `const`
- **签名**: `2`
- **说明**: Minimum array layer count so wgpu GLES never downgrades `2d-array` views to `2d`.

### Mobile1PassForwardOptions

- **类型**: `interface`
- **签名**: `interface Mobile1PassForwardOptions { hasDynamicShadows?; fusedNativeUiBg?; features? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasDynamicShadows` | 否 | `(ctx: Readonly<SrpFrameContext<TGraph>>) => boolean` |
| `fusedNativeUiBg` | 否 | `boolean` |
| `features` | 否 | `readonly SrpRenderFeature<TGraph>[]` |

### MORPH_CHANNEL_NORMAL

- **类型**: `const`
- **签名**: `2`

### MORPH_CHANNEL_POSITION

- **类型**: `const`
- **签名**: `1`

### MORPH_CHANNEL_TANGENT

- **类型**: `const`
- **签名**: `4`

### MorphGeometryChannel

- **类型**: `interface`
- **签名**: `interface MorphGeometryChannel { key; bit; offset; components }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `'position' \| 'normal' \| 'tangent'` |
| `bit` | 是 | `number` |
| `offset` | 是 | `number` |
| `components` | 是 | `3 \| 4` |

### MorphGeometryEntityResult

- **类型**: `interface`
- **签名**: `interface MorphGeometryEntityResult { outputBuffer; boundsMin; boundsMax; dirty; boundsChanged; usedCompute }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `outputBuffer` | 是 | `BufferId` |
| `boundsMin` | 是 | `readonly [number, number, number]` |
| `boundsMax` | 是 | `readonly [number, number, number]` |
| `dirty` | 是 | `boolean` |
| `boundsChanged` | 是 | `boolean` |
| `usedCompute` | 是 | `boolean` |

### MorphGeometryKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface MorphGeometryKernelFeatureHandle { feature; stats; activeCount; sourceCount; pendingCount; resolveEntity; removeEntity; advanceEpoch, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `stats` | 是 | `Readonly<MorphGeometryStats>` |
| `activeCount` | 是 | `number` |
| `sourceCount` | 是 | `number` |
| `pendingCount` | 是 | `number` |
| `resolveEntity` | 是 | `(entityKey: number, sourceKey: string, getSourceDesc: () => MorphGeometrySourceD…) => MorphGeometryEntityResult \| undefined` |
| `removeEntity` | 是 | `(entityKey: number) => void` |
| `advanceEpoch` | 是 | `() => void` |
| `trim` | 是 | `() => void` |
| `resetForRecovery` | 是 | `() => void` |
| `setEnabled` | 是 | `(enabled: boolean) => void` |
| `dispose` | 是 | `() => void` |

### MorphGeometryKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface MorphGeometryKernelFeatureOptions { name?; stage?; supportsCompute?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### MorphGeometrySourceDesc

- **类型**: `interface`
- **签名**: `interface MorphGeometrySourceDesc { vertexCount; strideWords; baseVertices; baseAabb; channels; targets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexCount` | 是 | `number` |
| `strideWords` | 是 | `number` |
| `baseVertices` | 是 | `Float32Array` |
| `baseAabb` | 是 | `readonly [number, number, number, number, number, number]` |
| `channels` | 是 | `readonly MorphGeometryChannel[]` |
| `targets` | 是 | `readonly MorphGeometryTargetInput[]` |

### MorphGeometryStats

- **类型**: `interface`
- **签名**: `interface MorphGeometryStats { weightUploads; sourceUploads; outputsCreated; dispatches; cpuDeformations; retiredEntries }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `weightUploads` | 是 | `number` |
| `sourceUploads` | 是 | `number` |
| `outputsCreated` | 是 | `number` |
| `dispatches` | 是 | `number` |
| `cpuDeformations` | 是 | `number` |
| `retiredEntries` | 是 | `number` |

### MorphGeometryTargetInput

- **类型**: `interface`
- **签名**: `interface MorphGeometryTargetInput { position?; normal?; tangent? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `Float32Array \| undefined` |
| `normal` | 否 | `Float32Array \| undefined` |
| `tangent` | 否 | `Float32Array \| undefined` |

### MultisampleProbeDevice

- **类型**: `type`
- **签名**: `type MultisampleProbeDevice = | GPUDevice | { readonly caps?: { readonly backendKind?: string; readonly rgba16floatRenderable?: boolean }; readonly features?: ReadonlySet<string>; }`

### multisampleRenderCapability

- **类型**: `function`
- **签名**: `(device: MultisampleProbeDevice) => ProbeResult | undefined`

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

### MutableKernelPipelineTargets

- **类型**: `interface`
- **签名**: `interface MutableKernelPipelineTargets { sceneColor; sceneDepth?; resolvedDepth?; shadowMap?; ldrColor?; currentColor; outputTarget; hdrFormat?, … (+8) }`
- **说明**: Mutable pipeline target carrier constructed by pipeline builders for ping-pong handoff.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneColor` | 是 | `KernelGraphTextureHandle` |
| `sceneDepth` | 否 | `KernelGraphTextureHandle` |
| `resolvedDepth` | 否 | `KernelGraphTextureHandle` |
| `shadowMap` | 否 | `KernelGraphTextureHandle` |
| `ldrColor` | 否 | `KernelGraphTextureHandle` |
| `currentColor` | 是 | `KernelGraphTextureHandle` |
| `outputTarget` | 是 | `KernelGraphTextureHandle` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `sceneScale` | 否 | `number` |
| `sceneExtent` | 否 | `{ readonly width: number; readonly height: number }` |
| `extras` | 是 | `Record<string, KernelGraphTextureHandle>` |
| `extraBuffers` | 是 | `Record<string, KernelGraphBufferHandle>` |
| `extraBufferResolvers` | 是 | `Record<string, () => BufferId>` |
| `setCurrentColor` | 是 | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | 是 | `(name: string, handle: KernelGraphTextureHandle) => void` |
| `setExtraBuffer` | 是 | `(name: string, handle: KernelGraphBufferHandle, resolveId?: () => BufferId) => void` |

### needsForwardInDeferred

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput) => boolean`

### nextKernelGeneration

- **类型**: `function`
- **签名**: `(generation: number) => number`

### nextPowerOfTwo

- **类型**: `function`
- **签名**: `(value: number) => number`
- **说明**: Rounds a positive integer up to the next power of two.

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

### OBJ_FLAG_STATIC

- **类型**: `const`
- **签名**: `number`

### OBJ_FLAG_TRANSPARENT

- **类型**: `const`
- **签名**: `number`

### OBJ_FLAG_VISIBLE

- **类型**: `const`
- **签名**: `number`

### OCCLUSION_BOUNDS_FLAG_BYPASS_OCCLUSION

- **类型**: `const`
- **签名**: `number`

### OCCLUSION_BOUNDS_FLAG_FRUSTUM_CULLED

- **类型**: `const`
- **签名**: `number`

### OCCLUSION_BOUNDS_FLAG_VALID

- **类型**: `const`
- **签名**: `number`

### OCCLUSION_BOUNDS_ROW_BYTES

- **类型**: `const`
- **签名**: `number`

### OCCLUSION_BOUNDS_ROW_FLOATS

- **类型**: `const`
- **签名**: `28`
- **说明**: 112 bytes/row matching `PrevObjectTemporalGpu` in `gpu-driven-occlusion-cull.wgsl`.

### OCCLUSION_STATISTICS_WIDTH

- **类型**: `const`
- **签名**: `4`
- **说明**: Texels of the statistics texture: candidates, rejected by the first test, culled, tests ran.

### OCCLUSION_VERDICT_BASE

- **类型**: `const`
- **签名**: `200`
- **说明**: The verdict texture's alpha byte of a tested slot is `OCCLUSION_VERDICT_BASE` plus one of these: which exit of the test decided the row.

### OCCLUSION_VERDICT_REASONS

- **类型**: `const`
- **签名**: `readonly [undefined, "hidden", "nearer-than-pyramid", "crosses-near-plane", "wider-than-coarsest-level", "no-bounds-row"]`

### OCCLUSION_VERDICT_WIDTH

- **类型**: `const`
- **签名**: `256`
- **说明**: Texels per verdict row.

### OCCLUSION_VISIBLE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: The test itself.

### OcclusionBoundsRowSource

- **类型**: `interface`
- **签名**: `interface OcclusionBoundsRowSource { world; worldOffset; boundsMin; boundsMax; frustumCulled; bypassOcclusion? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `Float32Array` |
| `worldOffset` | 是 | `number` |
| `boundsMin` | 是 | `readonly [number, number, number]` |
| `boundsMax` | 是 | `readonly [number, number, number]` |
| `frustumCulled` | 是 | `boolean` |
| `bypassOcclusion` | 否 | `boolean \| undefined` |

### OcclusionCullInspection

- **类型**: `interface`
- **签名**: `interface OcclusionCullInspection { verdictTexture; width; height; draws; bytes; tests; retests }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `verdictTexture` | 是 | `TextureId` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `draws` | 是 | `boolean` |
| `bytes` | 是 | `number` |
| `tests` | 是 | `number` |
| `retests` | 是 | `number` |

### OcclusionCullKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface OcclusionCullKernelFeatureHandle { feature; retestFeature; statisticsTexture; requestStatistics; inspect; compactedThisFrame; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `retestFeature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `statisticsTexture` | 是 | `TextureId \| undefined` |
| `requestStatistics` | 是 | `() => void` |
| `inspect` | 是 | `() => OcclusionCullInspection` |
| `compactedThisFrame` | 是 | `() => boolean` |
| `dispose` | 是 | `() => void` |

### OcclusionCullKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface OcclusionCullKernelFeatureOptions { name?; stage?; capacity?; draw? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `capacity` | 否 | `number \| undefined` |
| `draw` | 否 | `boolean \| undefined` |

### OIT_ACCUM_CLEAR

- **类型**: `const`
- **签名**: `readonly [number, number, number, number]`

### OIT_ACCUM_FORMAT

- **类型**: `const`
- **签名**: `"rgba16float"`
- **说明**: Frozen authoritative Target 0 (`oit-accum`) format and clear color `[0, 0, 0, 1]`.

### OIT_ACCUM_TARGET_NAME

- **类型**: `const`
- **签名**: `"oit-accum"`
- **说明**: Logical render-graph target names produced by `standard-oit-accumulate`.

### OIT_ACCUMULATE_PASS_NAME

- **类型**: `const`
- **签名**: `"standard-oit-accumulate"`

### OIT_ACCUMULATE_WGSL_HELPER

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative WGSL accumulation snippet wrapping `packages/shader/src/oit.wgsl` (`OIT_WEIGHT_*`, `OIT_STORAGE_SCALE`, `struct OitOutput`, `oitDepthWeight`, `oitLinearizeReverseZDepth`, `oitAccumulateV

### OIT_COMPOSITE_BLEND_STATE

- **类型**: `const`
- **签名**: `GPUBlendState`
- **说明**: Premultiplied-over blend state used by `standard-oit-composite` when blending `OIT_COMPOSITE_WGSL` onto the HDR scene color attachment (`loadOp: 'load'`).

### OIT_COMPOSITE_PASS_NAME

- **类型**: `const`
- **签名**: `"standard-oit-composite"`

### OIT_COMPOSITE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative premultiplied-over WBOIT composite WGSL built directly from `packages/shader/src/oit-composite.wgsl` and `packages/shader/src/oit.wgsl`.

### OIT_FRAGMENT_ENTRY

- **类型**: `const`
- **签名**: `"fs_oit"`
- **说明**: Authoritative OIT accumulation fragment entrypoints.

### OIT_PREMULTIPLIED_FRAGMENT_ENTRY

- **类型**: `const`
- **签名**: `"fs_oit_premultiplied"`

### OIT_SHARED_BLEND_STATE

- **类型**: `const`
- **签名**: `GPUBlendState`
- **说明**: Single shared blend state applied identically across BOTH WBOIT MRTs (`oit-accum` & `oit-weight`).

### OIT_TRANSPARENT_INELIGIBLE_REASONS

- **类型**: `const`
- **签名**: `readonly OitTransparentIneligibleReason[]`

### OIT_WEIGHT_CLEAR

- **类型**: `const`
- **签名**: `readonly [number, number, number, number]`

### OIT_WEIGHT_TARGET_NAME

- **类型**: `const`
- **签名**: `"oit-weight"`

### OitCompositeKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface OitCompositeKernelFeatureHandle { feature; featureName; compositeShader; weightFormat; hdrFormat; setState; getState; clear, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `compositeShader` | 是 | `ShaderProgramId` |
| `weightFormat` | 是 | `OitWeightFormat` |
| `hdrFormat` | 是 | `GPUTextureFormat` |
| `setState` | 是 | `(state: OitCompositeState) => void` |
| `getState` | 是 | `() => OitCompositeState` |
| `clear` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### OitCompositeKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface OitCompositeKernelFeatureOptions { name?; stage?; hdrFormat?; r16floatRenderable?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `r16floatRenderable` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### OitCompositeState

- **类型**: `interface`
- **签名**: `interface OitCompositeState { enabled; eligibleCount; r16floatRenderable?; hdrFormat? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `eligibleCount` | 是 | `number` |
| `r16floatRenderable` | 否 | `boolean \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |

### OitDepthFormat

- **类型**: `type`
- **签名**: `type OitDepthFormat = 'depth32float' | 'depth32float-stencil8'`
- **说明**: Supported Reverse-Z scene depth formats paired with `standard-oit-accumulate`.

### OitGraphTargetOptions

- **类型**: `interface`
- **签名**: `interface OitGraphTargetOptions { prefix?; r16floatRenderable?; sampleCount?; width?; height?; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prefix` | 否 | `string \| undefined` |
| `r16floatRenderable` | 否 | `boolean \| undefined` |
| `sampleCount` | 否 | `1 \| 4 \| undefined` |
| `width` | 否 | `number \| undefined` |
| `height` | 否 | `number \| undefined` |
| `scale` | 否 | `number \| undefined` |

### OitGraphTargets

- **类型**: `interface`
- **签名**: `interface OitGraphTargets { accum; weight; accumAttachment; weightAttachment; accumResolveTarget?; weightResolveTarget?; weightFormat; sampleCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `accum` | 是 | `KernelGraphTextureHandle` |
| `weight` | 是 | `KernelGraphTextureHandle` |
| `accumAttachment` | 是 | `KernelGraphTextureHandle` |
| `weightAttachment` | 是 | `KernelGraphTextureHandle` |
| `accumResolveTarget` | 否 | `KernelGraphTextureHandle \| undefined` |
| `weightResolveTarget` | 否 | `KernelGraphTextureHandle \| undefined` |
| `weightFormat` | 是 | `OitWeightFormat` |
| `sampleCount` | 是 | `1 \| 4` |

### OitMaterialEligibilityInput

- **类型**: `interface`
- **签名**: `interface OitMaterialEligibilityInput { transparent?; alphaMode?; baseColor?; blendMode?; blendState?; renderState?; additive?; noBlending?, … (+15) }`
- **说明**: Structural material descriptor accepted by `classifyOitMaterial` and `isOitEligibleMaterial` (compatible with `KernelStandardMaterialInput`, `KernelUniformFallbackDraw`, and ECS materials).

| 成员 | 必填 | 类型 |
|---|---|---|
| `transparent` | 否 | `boolean \| undefined` |
| `alphaMode` | 否 | `'opaque' \| 'mask' \| 'blend' \| undefined` |
| `baseColor` | 否 | `readonly [number, number, number, number] \| undefined` |
| `blendMode` | 否 | `\| 'none' \| 'alpha' \| 'premultiplied' \| 'additive' \| 'multiply' \| 'subtractive' \| 'custom' \| undefin…` |
| `blendState` | 否 | `GPUBlendState \| undefined` |
| `renderState` | 否 | `MaterialRenderState \| undefined` |
| `additive` | 否 | `boolean \| undefined` |
| `noBlending` | 否 | `boolean \| undefined` |
| `premultipliedAlpha` | 否 | `boolean \| undefined` |
| `depthWrite` | 否 | `boolean \| undefined` |
| `depthWriteEnabled` | 否 | `boolean \| undefined` |
| `transmission` | 否 | `number \| undefined` |
| `refraction` | 否 | `boolean \| undefined` |
| `decal` | 否 | `boolean \| undefined` |
| `domain` | 否 | `string \| undefined` |
| `alphaToCoverage` | 否 | `boolean \| undefined` |
| `customShaderKey` | 否 | `unknown` |
| `materialShaderId` | 否 | `string \| undefined` |
| `fragmentEntry` | 否 | `string \| undefined` |
| `skinned` | 否 | `boolean \| undefined` |
| `supportsSkinnedOit` | 否 | `boolean \| undefined` |
| `unlit` | 否 | `boolean \| undefined` |
| `primitiveTopology` | 否 | `string \| undefined` |

### OitTransparentDrawEligibility

- **类型**: `type`
- **签名**: `type OitTransparentDrawEligibility = | { readonly eligible: true; readonly premultiplied: boolean } | { readonly eligible: false; readonly reason: OitTransparentIneligibleReason }`

### OitTransparentDrawInput

- **类型**: `interface`
- **签名**: `interface OitTransparentDrawInput { materialShaderId?; skinned?; supportsSkinnedOit?; renderState?; fragmentEntry?; transmission?; refraction?; decal?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialShaderId` | 否 | `string \| undefined` |
| `skinned` | 否 | `boolean \| undefined` |
| `supportsSkinnedOit` | 否 | `boolean \| undefined` |
| `renderState` | 否 | `MaterialRenderState \| undefined` |
| `fragmentEntry` | 否 | `string \| undefined` |
| `transmission` | 否 | `number \| undefined` |
| `refraction` | 否 | `boolean \| undefined` |
| `decal` | 否 | `boolean \| undefined` |
| `domain` | 否 | `string \| undefined` |

### OitTransparentIneligibleReason

- **类型**: `type`
- **签名**: `type OitTransparentIneligibleReason = | 'blend-not-eligible' | 'depth-write-enabled' | 'program-without-oit-output'`
- **说明**: Why a transparent draw under a `weighted-blended` view stays in `standard-transparent`.

### OitWeightFormat

- **类型**: `type`
- **签名**: `type OitWeightFormat = 'r16float' | 'rgba16float'`
- **说明**: Frozen authoritative Target 1 (`oit-weight`) format options and clear color `[0, 0, 0, 0]`.

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### OP_REMOVE_OBJECTS

- **类型**: `const`
- **签名**: `2`

### OP_SET_CLUSTER_DATA

- **类型**: `const`
- **签名**: `11`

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

### OrmReuseCandidate

- **类型**: `interface`
- **签名**: `interface OrmReuseCandidate { metallicRoughnessTexture?; occlusionTexture?; metallicRoughnessUvKey?; occlusionUvKey?; metallicRoughnessSamplerKey?; occlusionSamplerKey? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `metallicRoughnessTexture` | 否 | `unknown` |
| `occlusionTexture` | 否 | `unknown` |
| `metallicRoughnessUvKey` | 否 | `string \| undefined` |
| `occlusionUvKey` | 否 | `string \| undefined` |
| `metallicRoughnessSamplerKey` | 否 | `string \| undefined` |
| `occlusionSamplerKey` | 否 | `string \| undefined` |

### OutlineKernelDrawItem

- **类型**: `interface`
- **签名**: `interface OutlineKernelDrawItem { vertexBuf; vertexCount; indexBuf; indexCount; isUint32; model; alpha; alphaCutoff, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexBuf` | 是 | `BufferId` |
| `vertexCount` | 是 | `number` |
| `indexBuf` | 是 | `BufferId \| undefined` |
| `indexCount` | 是 | `number` |
| `isUint32` | 是 | `boolean` |
| `model` | 是 | `Float32Array` |
| `alpha` | 是 | `number` |
| `alphaCutoff` | 是 | `number` |
| `baseColorTex` | 是 | `TextureId \| undefined` |

### OutlineKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface OutlineKernelFeatureHandle { feature; update; isActive; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `update` | 是 | `(input: OutlineKernelFrameInput \| undefined) => boolean` |
| `isActive` | 是 | `() => boolean` |
| `dispose` | 是 | `() => void` |

### OutlineKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface OutlineKernelFeatureOptions { name?; stage?; supportsMsaaDepth?; hdrFormat?; linearLdrFormat?; rgba16floatRenderable?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `supportsMsaaDepth` | 否 | `boolean \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `linearLdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `rgba16floatRenderable` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### OutlineKernelFrameInput

- **类型**: `interface`
- **签名**: `interface OutlineKernelFrameInput { distanceField; firstStep; premultipliedScene?; paramsBytes; draws; focusDraws?; accentDraws?; largeDraws? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `distanceField` | 是 | `boolean` |
| `firstStep` | 是 | `number` |
| `premultipliedScene` | 否 | `boolean \| undefined` |
| `paramsBytes` | 是 | `Uint8Array` |
| `draws` | 是 | `readonly OutlineKernelDrawItem[]` |
| `focusDraws` | 否 | `readonly OutlineKernelDrawItem[] \| undefined` |
| `accentDraws` | 否 | `readonly OutlineKernelDrawItem[] \| undefined` |
| `largeDraws` | 否 | `readonly OutlineKernelDrawItem[] \| undefined` |

### packAtmosphereViewUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, frame: KernelStandardPipelineFrame, state: AtmosphereMutableState, invVpScratch: Float32Array, sunDirScratch: [number, number, number], captureOriginZero?: boolean, cloudShadow?: …`

### packBakedFieldUniform

- **类型**: `function`
- **签名**: `(volume: Pick<BakedFieldVolumeUpload, "origin" | "spacing" | "dimensions" | "probeCount">) => Uint8Array`

### packBloomPrefilterUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, options: BloomPrefilterPackOptions) => void`
- **说明**: Zero-allocation 32-byte uniform packer for `WGSL_KERNEL_BLOOM_PREFILTER`.

### packCapsuleShadowRouteBTextures

- **类型**: `function`
- **签名**: `(binned: CapsuleShadowBinResult, capsuleStaging?: Float32Array, tileStaging?: Uint32Array) => CapsuleShadowRouteBPackResult`
- **说明**: Packs a `CapsuleShadowBinResult` into row-major `rgba32float` capsule texels (2 texels/capsule: `(start.xyz, radius)` and `(end.xyz, reach)`) and `rgba32uint` 16x16 tile-table texels (4 u32 words/texe

### packDepthPositionStream12B

- **类型**: `function`
- **签名**: `(positions3F32: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### PackedSplitMeshResult

- **类型**: `interface`
- **签名**: `interface PackedSplitMeshResult { bytes; vertexCount; vertexLayoutId; streams }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |
| `vertexCount` | 是 | `number` |
| `vertexLayoutId` | 是 | `number` |
| `streams` | 是 | `readonly KernelMeshVertexStreamDesc[]` |

### packExtendedSlotUvRecord

- **类型**: `function`
- **签名**: `(out: Float32Array, floatOffset: number, record: ExtendedSlotUvRecordInput | undefined) => void`
- **说明**: Packs a 12-float (48 B) per-slot UV coordinate record matching `TEXTURE_COORDINATES_WGSL`: - `[0..3]` `uv_transform`: `(offset.x, offset.y, scale.x, scale.y)` - `[4..7]` `uv_metadata`: `(texCoord [0..

### packFiveStreamSkinned36B

- **类型**: `function`
- **签名**: `(interleaved80B: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packFiveStreamStatic24B

- **类型**: `function`
- **签名**: `(interleaved48B: Float32Array, vertexCount: number, colorsRgbaF32?: Float32Array) => PackedSplitMeshResult`

### packForwardScreenSkylightUbo

- **类型**: `function`
- **签名**: `(outF32: Float32Array, outU32: Uint32Array, cfg: ForwardScreenShadowConfig) => void`

### packGtaoHorizonUniforms

- **类型**: `function`
- **签名**: `(input: PackGtaoHorizonUniformsInput, out: Float32Array) => Float32Array`
- **说明**: Single-authority packer for `GtaoUniforms` (40 floats = 160 bytes).

### PackGtaoHorizonUniformsInput

- **类型**: `interface`
- **签名**: `interface PackGtaoHorizonUniformsInput { proj?; view?; width; height; radius?; thickness?; intensity?; fadeDistance?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `proj` | 否 | `Float32Array \| undefined` |
| `view` | 否 | `Float32Array \| undefined` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `radius` | 否 | `number \| undefined` |
| `thickness` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `fadeDistance` | 否 | `number \| undefined` |
| `fadeRadius` | 否 | `number \| undefined` |
| `frameIndex` | 否 | `number \| undefined` |
| `useGBufferNormal` | 是 | `boolean` |
| `sliceCount` | 否 | `number \| undefined` |
| `stepsPerSide` | 否 | `number \| undefined` |
| `normalEncodingCode` | 否 | `number \| undefined` |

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

### packLightShaftsParams

- **类型**: `function`
- **签名**: `(shafts: LightShaftsParamsSnapshot, frame: LightShaftsFrameInput, out: Float32Array) => Float32Array`
- **说明**: Pack the one 64-byte parameter block shared by mask, fine blur, coarse blur and composite.

### packMaskedDepthStream20B

- **类型**: `function`
- **签名**: `(positions3F32: Float32Array, uvs2F32: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packPsoKeyInto

- **类型**: `function`
- **签名**: `(out: Uint32Array, offset: number, shaderProgramId: number, vertexLayoutId: number, passAttachmentId: number, passTag: number, layoutFamilyId: number, renderStateBits: number, variantFlags: number) =…`
- **说明**: Packs the 128-bit integer PSO key identically to Rust `PsoKey::pack`: lo = (shaderProgramId:32 << 32) | (vertexLayoutId:8 << 24) | (passAttachmentId:16 << 8) | passTag:8 hi = (layoutFamilyId:16 << 48)

### packRenderStateStencilRef

- **类型**: `function`
- **签名**: `(stencilRef: number) => number`
- **说明**: Packs a per-material stencil reference (`0..255`) into `renderStateBits` planner metadata.

### packScreenToShadowUbo

- **类型**: `function`
- **签名**: `(outF32: Float32Array, input: ScreenToShadowPackInput) => Float32Array`
- **说明**: Packs the exact 880-byte (`220` float) authoritative `ScreenToShadow` UBO: - `0..63`: `cascade[4]` - `64..127`: `spot[4]` (indexed by `spot.shadowAtlasTile` `0..3`) - `128..191`: `spotVolume[4]` (inde

### packSkinnedDepthStream24B

- **类型**: `function`
- **签名**: `(interleaved80B: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packSsgiTraceUniforms

- **类型**: `function`
- **签名**: `(input: SsgiTraceUniformInput, out: Float32Array, offset?: number) => Float32Array`
- **说明**: Packs the 48-float (`192 B`) SSGI trace uniform block into `out[offset..offset+47]` with zero heap allocations.

### packSsrViewUbo

- **类型**: `function`
- **签名**: `(outF32: Float32Array, frame: KernelStandardPipelineFrame, invVpScratch: Float32Array, prevVp: Float32Array, prevCamPos: Float32Array, hasPrevCamera: boolean, sceneColorHistoryValid: boolean, viewW: …`
- **说明**: Packs the 352-byte SSR View UBO with infinite-Reverse-Z-safe projection bounds (`DTL-P0-6`).

### packSubsurfaceDiffusionParams

- **类型**: `function`
- **签名**: `(frame: KernelStandardPipelineFrame, params: SubsurfaceScatterRuntimeParams, viewParams: Float32Array, compactProfilesU32: Uint32Array, sceneExtent?: SubsurfaceScatterExtent | undefined, sceneScale?:…`
- **说明**: Packs the 96-byte `DiffusionParams` uniform buffer using render-domain `sceneExtent` (so projected `scale.xy` stays invariant under DRS/TSR `renderScale < 1`).

### packTextureBindingSubresource

- **类型**: `function`
- **签名**: `(view?: KernelTextureViewSubresource) => number`

### packTier1UvTransformSlot

- **类型**: `function`
- **签名**: `(out: Float32Array, floatOffset: number, matrix2x2?: readonly [number, number, number, number], offsetXy?: readonly [number, number], scrollRateXy?: readonly [number, number], texCoordIndex?: number,…`

### packTransparentSortConfigBits

- **类型**: `function`
- **签名**: `(mode: 0 | 1 | 2 | 3, yzAlpha?: number, renderOrderFirst?: boolean) => number`
- **说明**: Packs `(mode, yzAlpha, renderOrderFirst)` into the FXK1 `SceneDelta` `sortConfigBits` word.

### packViewUnprojectParams

- **类型**: `function`
- **签名**: `(proj: Float32Array | undefined, out: Float32Array, offset?: number) => Float32Array`
- **说明**: Precomputes UE-style `InvDeviceZToWorldZTransform` + `ScreenToViewSpace` coefficients from a column-major 4x4 projection matrix in float64 precision, writing 8 floats (2 `vec4<f32>`) into `out[offset.

### packWaveETier1MaterialParams

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, plan: ResolvedMaterialGroup1Plan, out?: Float32Array) => Float32Array`

### parseKernelErrorCode

- **类型**: `function`
- **签名**: `(raw: unknown) => KernelErrorCode`

### partitionOitTransparentDraws

- **类型**: `function`
- **签名**: `<T>(draws: readonly T[], getMaterial: (draw: T) => OitMaterialEligibilityInput) => { readonly oitDraws: readonly T[]; readonly sortedTransparentDraws: readonly T[]; }`
- **说明**: Partitions transparent draws into WBOIT-eligible (`standard-oit-accumulate`) and ineligible (`standard-transparent`) buckets in deterministic input order.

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

### PersistentFrustumCullCache

- **类型**: `class`
- **签名**: `class PersistentFrustumCullCache { ensureCapacity(), invalidateRow(), invalidateAll(), reset(), isRowVisible(), update() }`
- **说明**: Incremental persistent CPU frustum cull cache (adapted for RenderKernel).

### PersistentFrustumCullStats

- **类型**: `interface`
- **签名**: `interface PersistentFrustumCullStats { totalRows; visibleRows; testedRows; reusedCamera }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `totalRows` | 是 | `number` |
| `visibleRows` | 是 | `number` |
| `testedRows` | 是 | `number` |
| `reusedCamera` | 是 | `boolean` |

### PersistentObjectBoundsTable

- **类型**: `class`
- **签名**: `class PersistentObjectBoundsTable { ensureRowCapacity(), ensurePrevWorldCapacity(), ensurePendingWorldCapacity(), removeObject(), prepare(), commitFrame(), discardPreparedFrame(), resetHistory() }`
- **说明**: Zero-allocation persistent per-object bounds + previous-frame world matrix table for general GPU-driven 2-phase HZB occlusion culling (boundsMode = 1).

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

### PLANAR_MIP_DOWNSAMPLE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Pure raster bilinear 2x mip-chain downsample shader for planar reflection captures.

### PLANAR_REFLECTION_INLINE_EXTRA_KEY

- **类型**: `const`
- **签名**: `"planar-reflection-inline"`
- **说明**: Extras signal set when Group 2 slots 26..27 handle inline planar reflection shading.

### PlanarReflectionKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface PlanarReflectionKernelFeatureHandle { feature; featureName; setReflection; setInlineBinding; isInlineBindingActive; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `setReflection` | 是 | `(params: PlanarReflectionRuntimeParams \| undefined) => void` |
| `setInlineBinding` | 是 | `(active: boolean) => void` |
| `isInlineBindingActive` | 是 | `() => boolean` |
| `dispose` | 是 | `() => void` |

### PlanarReflectionKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface PlanarReflectionKernelFeatureOptions { name?; stage?; hdrFormat?; maxRoughness?; intensity?; supportsMsaaDepth?; inlineBinding?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `maxRoughness` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `supportsMsaaDepth` | 否 | `boolean \| undefined` |
| `inlineBinding` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### PlanarReflectionRuntimeParams

- **类型**: `interface`
- **签名**: `interface PlanarReflectionRuntimeParams { textureId; reflectedViewProj; planeNormal; planeDistance; distortion; distanceFadeStartM; distanceFadeEndM; angleFadeStartDegrees, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textureId` | 是 | `TextureId \| undefined` |
| `reflectedViewProj` | 是 | `Float32Array` |
| `planeNormal` | 是 | `readonly [number, number, number]` |
| `planeDistance` | 是 | `number` |
| `distortion` | 是 | `number` |
| `distanceFadeStartM` | 是 | `number` |
| `distanceFadeEndM` | 是 | `number` |
| `angleFadeStartDegrees` | 是 | `number` |
| `angleFadeEndDegrees` | 是 | `number` |
| `mipLevelCount` | 否 | `number \| undefined` |
| `fog` | 否 | `KernelStandardFogInput \| undefined` |
| `exposure` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `maxRoughness` | 否 | `number \| undefined` |

### planForwardPunctualShadows

- **类型**: `function`
- **签名**: `(params: { readonly lights: readonly KernelStandardLightInput[]; readonly camera: KernelStandardCameraInput; readonly width: number; readonly height: number; readonly directional: boolean; readonly a…`

### POINT_SHADOW_CUBE_FACES

- **类型**: `const`
- **签名**: `readonly { readonly direction: readonly [number, number, number]; readonly up: readonly [number, number, number]; }[]`
- **说明**: WebGPU cubemap face basis `[+X, -X, +Y, -Y, +Z, -Z]` matching `9f09ae2490~1:capture/cube-views.ts`.

### POINT_SHADOW_FACES_PER_CUBE

- **类型**: `const`
- **签名**: `6`

### PointsLinesBlendMode

- **类型**: `type`
- **签名**: `type PointsLinesBlendMode = 'opaque' | 'alpha' | 'additive'`

### PointsLinesKernelDrawItem

- **类型**: `interface`
- **签名**: `interface PointsLinesKernelDrawItem { kind; vertexBuf; indexBuf; indexCount; model; sizeOrWidth; worldUnits; pointShape, … (+14) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'points' \| 'lines'` |
| `vertexBuf` | 是 | `BufferId` |
| `indexBuf` | 是 | `BufferId` |
| `indexCount` | 是 | `number` |
| `model` | 是 | `Float32Array` |
| `sizeOrWidth` | 是 | `number` |
| `worldUnits` | 是 | `boolean` |
| `pointShape` | 是 | `number` |
| `pointMinPixelSize` | 是 | `number` |
| `dashSize` | 是 | `number` |
| `gapSize` | 是 | `number` |
| `dashOffset` | 是 | `number` |
| `roundCap` | 是 | `boolean` |
| `baseColor` | 是 | `readonly [number, number, number, number]` |
| `alphaCutoff` | 是 | `number` |
| `blendMode` | 是 | `PointsLinesBlendMode` |
| `depthWrite` | 是 | `boolean` |
| `baseColorTex` | 是 | `TextureId \| undefined` |
| `sampler` | 是 | `SamplerId \| undefined` |
| `uvTransform` | 否 | `readonly [number, number, number, number] \| undefined` |
| `uvMetadata` | 否 | `readonly [number, number, number, number] \| undefined` |
| `uvRotation` | 否 | `readonly [number, number, number, number] \| undefined` |

### PointsLinesKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface PointsLinesKernelFeatureHandle { feature; setDraws; isActive; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setDraws` | 是 | `(draws: readonly PointsLinesKernelDrawItem[]) => boolean` |
| `isActive` | 是 | `() => boolean` |
| `dispose` | 是 | `() => void` |

### POST_SCENE_COLOR_HALF_EXTRA_KEY

- **类型**: `const`
- **签名**: `"post-scene-color-half"`
- **说明**: Canonical targets extra key for external post-scene half-res linear HDR color.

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

### PREPASS_CENTER_DEPTH_EXTRA_KEY

- **类型**: `const`
- **签名**: `"prepassCenterDepth"`

### PREPASS_DEPTH_PRIMED_EXTRA_KEY

- **类型**: `const`
- **签名**: `"prepassDepthPrimed"`

### PREPASS_DISABLED_EXTRA_KEY

- **类型**: `const`
- **签名**: `"prepassDisabled"`

### probeFloatTextureCapabilities

- **类型**: `function`
- **签名**: `(device: Pick<GPUDevice, "createTexture"> & Partial<Pick<GPUDevice, "pushErrorScope" | "popErrorScope">>) => Promise<VerifiedFloatTextureCapabilities>`
- **说明**: Probe texture validation serially so each error scope owns exactly one descriptor.

### probeMultisampleRenderCapability

- **类型**: `function`
- **签名**: `(device: MultisampleProbeDevice, createModule: (descriptor: GPUShaderModuleDescriptor) => Result<GPUShaderModule, RhiError>, deviceGeneration: number) => Promise<ProbeResult>`
- **说明**: Test attachment creation, depth testing, four-sample rasterization and HDR resolve together.

### probeOptionalFloatFormats

- **类型**: `function`
- **签名**: `(device: SynchronousProbeDevice, features: Pick<ReadonlySet<GPUFeatureName>, "has">) => { rg11b10ufloatRenderable: boolean; float32Filterable: boolean; }`
- **说明**: Feature-gated probes used by both native WebGPU and wgpu's translated binding.

### probeSynchronousFloatTextureCapabilities

- **类型**: `function`
- **签名**: `(device: SynchronousProbeDevice) => VerifiedFloatTextureCapabilities`
- **说明**: Synchronous GL bindings report failures at creation; only the four base usages are qualified.

### projectAdapterCapabilities

- **类型**: `value`
- **签名**: `any`

### projectAdapterInfo

- **类型**: `value`
- **签名**: `any`

### PROJECTED_DECAL_APPLY_PASS

- **类型**: `const`
- **签名**: `"decal-apply"`

### PROJECTED_DECAL_COLOR_FORMAT

- **类型**: `const`
- **签名**: `GPUTextureFormat`

### PROJECTED_DECAL_MAX

- **类型**: `const`
- **签名**: `64`

### PROJECTED_DECAL_NORMAL_FORMAT

- **类型**: `const`
- **签名**: `GPUTextureFormat`

### PROJECTED_DECAL_PARAM_STRIDE

- **类型**: `const`
- **签名**: `512`

### PROJECTED_DECAL_PARAM_WORDS

- **类型**: `const`
- **签名**: `number`

### PROJECTED_DECAL_PROJECT_PASS

- **类型**: `const`
- **签名**: `"decal-project"`

### PROJECTED_DECAL_ROUGHNESS_FORMAT

- **类型**: `const`
- **签名**: `GPUTextureFormat`

### ProjectedDecalChannelHandles

- **类型**: `interface`
- **签名**: `interface ProjectedDecalChannelHandles { color; normal; roughness }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `color` | 是 | `KernelGraphTextureHandle` |
| `normal` | 是 | `KernelGraphTextureHandle` |
| `roughness` | 是 | `KernelGraphTextureHandle` |

### ProjectedDecalDrawInput

- **类型**: `interface`
- **签名**: `interface ProjectedDecalDrawInput { transform; inverse; baseColor; colorOpacity; normalOpacity; roughnessOpacity; opacity; roughness, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `transform` | 是 | `Float32Array` |
| `inverse` | 是 | `Float32Array` |
| `baseColor` | 是 | `readonly [number, number, number, number]` |
| `colorOpacity` | 是 | `number` |
| `normalOpacity` | 是 | `number` |
| `roughnessOpacity` | 是 | `number` |
| `opacity` | 是 | `number` |
| `roughness` | 是 | `number` |
| `normalScale` | 是 | `readonly [number, number]` |
| `normalThreshold` | 是 | `number` |
| `hasNormalTexture` | 是 | `boolean` |
| `roughnessChannel` | 是 | `number` |
| `alphaCutoff` | 是 | `number` |
| `colorTextureId` | 否 | `TextureId \| undefined` |
| `normalTextureId` | 否 | `TextureId \| undefined` |
| `roughnessTextureId` | 否 | `TextureId \| undefined` |
| `colorUv` | 否 | `ProjectedDecalUvTransform \| undefined` |
| `normalUv` | 否 | `ProjectedDecalUvTransform \| undefined` |
| `roughnessUv` | 否 | `ProjectedDecalUvTransform \| undefined` |

### ProjectedDecalKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface ProjectedDecalKernelFeatureHandle { feature; supported; setDecals; setEnabled; setRouteBPreOpaque; isRouteBPreOpaque; getActiveCount; getDecalChannelFormats, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `supported` | 是 | `boolean` |
| `setDecals` | 是 | `(decals: readonly ProjectedDecalDrawInput[]) => void` |
| `setEnabled` | 是 | `(enabled: boolean) => void` |
| `setRouteBPreOpaque` | 是 | `(active: boolean) => void` |
| `isRouteBPreOpaque` | 是 | `() => boolean` |
| `getActiveCount` | 是 | `() => number` |
| `getDecalChannelFormats` | 是 | `() => { readonly color: GPUTextureFormat; readonly normal: GPUTex…` |
| `installPreOpaqueChannels` | 是 | `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, options: Pr…) => Result<ProjectedDecalChannelHandles \| undefined, KernelErro…` |
| `dispose` | 是 | `() => void` |

### ProjectedDecalKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface ProjectedDecalKernelFeatureOptions { name?; stage?; hdrFormat?; enabled?; rgba16floatRenderable?; routeBPreOpaque? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |
| `rgba16floatRenderable` | 否 | `boolean \| undefined` |
| `routeBPreOpaque` | 否 | `boolean \| undefined` |

### ProjectedDecalPreOpaqueOptions

- **类型**: `interface`
- **签名**: `interface ProjectedDecalPreOpaqueOptions { depth; scale?; width?; height?; targets? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `depth` | 是 | `KernelGraphTextureHandle` |
| `scale` | 否 | `number \| undefined` |
| `width` | 否 | `number \| undefined` |
| `height` | 否 | `number \| undefined` |
| `targets` | 否 | `KernelPipelineTargets \| undefined` |

### ProjectedDecalUvTransform

- **类型**: `interface`
- **签名**: `interface ProjectedDecalUvTransform { scale?; offset?; rotation?; physicalUvScale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scale` | 否 | `readonly [number, number] \| undefined` |
| `offset` | 否 | `readonly [number, number] \| undefined` |
| `rotation` | 否 | `number \| undefined` |
| `physicalUvScale` | 否 | `readonly [number, number] \| undefined` |

### projectLightShaftSun

- **类型**: `function`
- **签名**: `(viewProjection: ArrayLike<number>, cameraWorld: ArrayLike<number>, direction: ArrayLike<number>, out: { [index: number]: number; }, offset?: number) => void`
- **说明**: Project a directional light (outgoing `direction`, so the sun lies along `-direction`) through a column-major view-projection as a point at infinity.

### projectReverseZViewDepth

- **类型**: `function`
- **签名**: `(distance: number, near: number, far: number, isOrtho?: number) => number`
- **说明**: Inverse of `linearizeReverseZDepth`, matching `depth-pyramid-sample.wgsl:projectViewDepth`.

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

### publishGraphAtmosphereExtras

- **类型**: `function`
- **签名**: `(targets: KernelPipelineTargets, bundle: KernelGraphAtmosphereBundle) => void`
- **说明**: Publishes all pre-opaque atmosphere LUT handles, `atmosphereCloudSources`, and the structured `atmosphere` bundle onto `targets.extras` for clouds, opaque solar transmittance, `addOpaqueFogPasses`, vo

### publishKernelDepthPyramidPlan

- **类型**: `function`
- **签名**: `(targets: KernelPipelineTargets | undefined, plan: KernelDepthPyramidPlan, reduction?: KernelDepthPyramidReduction) => void`
- **说明**: Publishes the authoritative `KernelDepthPyramidPlan` onto `targets.extras['hzbPlan']` (or `'hzb-closest-plan'`).

### R32FLOAT_MIP_SAMPLED_RENDER_PROFILE

- **类型**: `value`
- **签名**: `any`

### R32FLOAT_MIP_SAMPLED_STORAGE_PROFILE

- **类型**: `value`
- **签名**: `any`

### R32FLOAT_PROBE_STAGES

- **类型**: `value`
- **签名**: `any`

### R32FLOAT_RENDER_PROBE_STAGES

- **类型**: `value`
- **签名**: `any`

### RawAdapterInfoSource

- **类型**: `value`
- **签名**: `any`

### RawWasmWgpuKernel

- **类型**: `interface`
- **签名**: `interface RawWasmWgpuKernel { free; surface_format?; hdr_color_targets?; set_surface_display_p3?; resize_surface?; set_host_surface_texture?; set_capture_resolved; supports_compute?, … (+111) }`

### RAY_QUERY_BACKEND_UNSUPPORTED

- **类型**: `value`
- **签名**: `any`

### RAY_QUERY_FEATURE

- **类型**: `value`
- **签名**: `any`

### RAY_QUERY_WGSL_ENABLE

- **类型**: `const`
- **签名**: `"enable wgpu_ray_query;"`

### rayQueryUnsupported

- **类型**: `function`
- **签名**: `(operation: string, caps: RhiRayQueryCaps) => Result<never, RhiError>`

### readGraphAtmosphereBundle

- **类型**: `function`
- **签名**: `(targets: KernelPipelineTargets) => KernelGraphAtmosphereBundle | undefined`
- **说明**: Reads the pre-opaque `KernelGraphAtmosphereBundle` published on `targets.extras['atmosphere']`.

### readGraphAtmosphereCloudSources

- **类型**: `function`
- **签名**: `(targets: KernelPipelineTargets) => KernelGraphAtmosphereCloudSources | undefined`
- **说明**: Reads `atmosphereCloudSources` from `targets.extras['atmosphereCloudSources']`, falling back to `targets.extras['atmosphere']` or individual `atmo-lut-*` keys.

### readKernelDepthPyramidPlan

- **类型**: `function`
- **签名**: `(targets: KernelPipelineTargets | undefined, reduction?: KernelDepthPyramidReduction) => KernelDepthPyramidPlan | undefined`
- **说明**: Reads the published `KernelDepthPyramidPlan` from `targets.extras['hzbPlan']` (or `'hzb-closest-plan'`).

### ReadKernelViewHzb

- **类型**: `type`
- **签名**: `type ReadKernelViewHzb = () => Result<KernelDepthPyramidGraphOutput, KernelError>`
- **说明**: Lazy memoized per-view HZB accessor matching `9f09ae2490~1:standard-view-hzb.ts:ReadViewHzb`.

### reduceReverseZHzbLevelCpu

- **类型**: `function`
- **签名**: `(src: Float32Array, srcW: number, srcH: number, dstW: number, dstH: number) => Float32Array`
- **说明**: Pure CPU reference for exact conservative NPOT Reverse-Z min-depth HZB reduction matching `hzb-occlusion-downsample.wgsl`.

### reexecuteKernelJournal

- **类型**: `function`
- **签名**: `(mod: WasmWgpuKernelModule, journal: KernelJournal, hooks: { deviceCreated(device: GPUDevice): void | Promise<void>; beforeFinalFrame(): void | Promise<void>; afterFinalFrame(): void | Promise<void>;…`
- **说明**: Re-executes a journal on a fresh headless WebGPU kernel of `mod`.

### REFLECTION_PROBE_TABLE_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `800`
- **说明**: Byte size of `ReflectionProbeTableUniform`: 16-byte header + 16 * 48-byte probe entries + 16-byte pad.

### RegisteredSceneVelocitySource

- **类型**: `interface`
- **签名**: `interface RegisteredSceneVelocitySource { getVelocityViewBytes; isHistoryValid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `getVelocityViewBytes` | 是 | `() => Uint8Array` |
| `isHistoryValid` | 是 | `() => boolean` |

### registerOitCompositeShader

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: RegisterOitCompositeShaderOptions) => Result<ShaderProgramId, KernelError>`
- **说明**: Registers the WBOIT composite shader program (`OIT_COMPOSITE_WGSL` + `OIT_COMPOSITE_BLEND_STATE`).

### RegisterOitCompositeShaderOptions

- **类型**: `interface`
- **签名**: `interface RegisterOitCompositeShaderOptions { hdrFormat?; sampleCount?; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `sampleCount` | 否 | `1 \| 4 \| undefined` |
| `label` | 否 | `string \| undefined` |

### RENDER_STATE_ADDITIVE_BLEND

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_ALPHA_BLEND

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_ALPHA_TO_COVERAGE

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

### RENDER_STATE_DEPTH_COMPARE_HI

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_DEPTH_EQUAL

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_DEPTH_GREATER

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

### RENDER_STATE_FRONT_FACE_CW

- **类型**: `const`
- **签名**: `number`
- **说明**: Flips triangle winding to clockwise (`frontFace: 'cw'`) for mirrored/reflected transforms.

### RENDER_STATE_HAS_STENCIL_REF

- **类型**: `const`
- **签名**: `number`
- **说明**: Planner metadata flag indicating bits 16..23 carry a per-material stencil reference (`0..255`).

### RENDER_STATE_MULTIPLICATIVE_BLEND

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_PREMULTIPLIED_BLEND

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_SEEDED_EQUAL

- **类型**: `const`
- **签名**: `number`
- **说明**: Planner metadata flag on MaterialMeta for EZPMM seeded-depth `Equal` promotion.

### RENDER_STATE_STENCIL_REF_MASK

- **类型**: `const`
- **签名**: `number`

### RENDER_STATE_STENCIL_REF_SHIFT

- **类型**: `const`
- **签名**: `16`

### RenderKernelExecutionTarget

- **类型**: `interface`
- **签名**: `interface RenderKernelExecutionTarget { backendKind; assets?; supportsCompute?; supportsScene4Bgl?; supportsForwardExtras?; supportsExtendedLighting?; supportsDepth32FloatStencil8?; supportsRg11b10ufloatRenderable?, … (+41) }`
- **说明**: Minimal cross-backend kernel execution surface shared by WebGPU/Dawn and Browser WebGL2 WASM closure (`WasmWgpuRenderKernel`), and Desktop Native (`NativeRenderKernel`).

### RenderObjectId

- **类型**: `type`
- **签名**: `type RenderObjectId = number & { readonly __kernelBrand: 'RenderObjectId' }`

### resolveBloomPrefilterInput

- **类型**: `function`
- **签名**: `(outputWidth: number, outputHeight: number, hasPostSceneColorHalf: boolean) => BloomPrefilterInputExtent`
- **说明**: Compute input extent and texel size for `bloom-prefilter`.

### resolveBloomQualityLevel

- **类型**: `function`
- **签名**: `(quality: number | undefined) => BloomQualityLevel`
- **说明**: Clamp/map authored `Camera.bloomQuality` into the closed `[3, 4, 5]` mip-count contract.

### resolveClusterCameraNearFar

- **类型**: `function`
- **签名**: `(camera: Pick<KernelStandardCameraInput, "near" | "far" | "proj" | "projection">) => readonly [number, number]`
- **说明**: Extract camera near/far planes supporting both UE5 Reverse-Z and Standard-Z, perspective and ortho.

### resolveCompanionPassList

- **类型**: `function`
- **签名**: `(input: StandardMaterialShaderBuildInput, key: StandardMaterialProgramKey, hasDeformVertex: boolean, hasFinishSurface: boolean) => { readonly requiresMaskedPrepass: boolean; readonly companionPasses:…`

### ResolvedMaterialGroup1Plan

- **类型**: `interface`
- **签名**: `interface ResolvedMaterialGroup1Plan { tierIndex; activeSlots; customMaterialLayout; kernelCustomMaterialLayout; samplerBindingBySlot; samplerIdentBySlot; textureBindingBySlot; uvRecordIndexBySlot, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tierIndex` | 是 | `0 \| 1` |
| `activeSlots` | 是 | `readonly number[]` |
| `customMaterialLayout` | 是 | `readonly ExtendedCustomMaterialLayoutEntry[]` |
| `kernelCustomMaterialLayout` | 是 | `readonly ExtendedCustomMaterialLayoutEntry[]` |
| `samplerBindingBySlot` | 是 | `ReadonlyMap<number, number>` |
| `samplerIdentBySlot` | 是 | `ReadonlyMap<number, string>` |
| `textureBindingBySlot` | 是 | `ReadonlyMap<number, number>` |
| `uvRecordIndexBySlot` | 是 | `ReadonlyMap<number, number>` |
| `uniqueSamplers` | 是 | `readonly KernelSamplerDesc[]` |
| `fragmentTextureCount` | 是 | `number` |
| `fragmentSamplerCount` | 是 | `number` |
| `vertexTextureCount` | 是 | `number` |
| `totalUboFloats` | 是 | `number` |

### resolveDofSceneExtent

- **类型**: `function`
- **签名**: `(surfaceWidth: number, surfaceHeight: number, renderScale: number | undefined) => { readonly width: number; readonly height: number; }`

### resolveForwardShadowAdmission

- **类型**: `function`
- **签名**: `(input: ForwardShadowAdmissionInput) => ForwardShadowAdmission`
- **说明**: Authoritative Route A (`forward-directional-shadow`) admission gate matching `9f09ae2490~1:packages/render/src/pipeline/forward-shadow-admission.ts`.

### resolveKernelViewHzbMipLimit

- **类型**: `function`
- **签名**: `(input: KernelHzbMipBudgetInput) => number | undefined`
- **说明**: Resolves the explicit `mipLevelLimit` budget for the single shared per-view HZB: - Deferred SSR / Occlusion Culling / Volumetric Fog: `undefined` (full chain) - Forward Inline SSR: `6` - Deferred GTAO

### resolveMaterialGroup1Plan

- **类型**: `function`
- **签名**: `(input: StandardMaterialShaderBuildInput, key: StandardMaterialProgramKey) => ResolvedMaterialGroup1Plan`

### resolveOitWeightFormat

- **类型**: `function`
- **签名**: `(r16floatRenderable?: boolean) => OitWeightFormat`
- **说明**: Resolves the authoritative `oit-weight` render target format: `r16float` when renderable, falling back cleanly to `rgba16float` when `!r16floatRenderable`.

### resolvePassLayoutFamilyId

- **类型**: `function`
- **签名**: `(stage: StandardMaterialShaderPass) => number`

### resolveRenderScaledExtent

- **类型**: `function`
- **签名**: `(surfaceWidth: number, surfaceHeight: number, renderScale: number | undefined) => { readonly width: number; readonly height: number; }`
- **说明**: Derives the aligned DRS internal resolution matching `packages/render/src/pipeline/render-extent.ts` (`AXIS_ALIGNMENT = 8`), so scene color, depth, velocity, DoF, jitter, and TSR share one exact latti

### resolveStandardMaterialSlotIndex

- **类型**: `function`
- **签名**: `(slot: string | number) => number | undefined`

### resolveStandardMaterialTextureTier

- **类型**: `function`
- **签名**: `(textureMask: number, reusesOcclusionFromMR?: boolean) => StandardMaterialTierResolution`

### resolveTypedShadowArrayShapes

- **类型**: `function`
- **签名**: `(req: TypedShadowArrayShapeRequest) => TypedShadowArrayShapes`
- **说明**: Resolves exact array layer counts for CSM `2d-array`, Spot `2d-array`, and lazy Point `cube-array`.

### resolveWaveETier1CustomBindings

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, plan: ResolvedMaterialGroup1Plan, fallbackTextures: { readonly defaultWhiteTexture: TextureId; readonly defaultFlatNormalTexture: TextureId; readonly defaultLutTe…`

### Result

- **类型**: `type`
- **签名**: `type Result = ResultOk<T> | ResultErr<E>`
- **说明**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### RhiAdapterInfo

- **类型**: `value`
- **签名**: `any`

### RhiAssetNotRegisteredDetail

- **类型**: `value`
- **签名**: `any`

### RhiCanvasSurfaceDescriptorFacts

- **类型**: `value`
- **签名**: `any`

### RhiCanvasSurfacePresentationProof

- **类型**: `value`
- **签名**: `any`

### RhiCanvasTarget

- **类型**: `value`
- **签名**: `any`

### RhiCapabilityStatus

- **类型**: `value`
- **签名**: `any`

### RhiCaps

- **类型**: `value`
- **签名**: `any`

### RhiDeviceFacts

- **类型**: `value`
- **签名**: `any`

### RhiError

- **类型**: `value`
- **签名**: `any`

### RhiErrorCode

- **类型**: `value`
- **签名**: `any`

### RhiErrorDetail

- **类型**: `value`
- **签名**: `any`

### RhiFeatures

- **类型**: `value`
- **签名**: `any`

### RhiLimits

- **类型**: `value`
- **签名**: `any`

### RhiMultiLightDetail

- **类型**: `value`
- **签名**: `any`

### RhiRayQueryCaps

- **类型**: `value`
- **签名**: `any`

### RhiRayQueryLimits

- **类型**: `value`
- **签名**: `any`

### RhiRayQueryUnsupportedReason

- **类型**: `value`
- **签名**: `any`

### RhiShaderCompileDetail

- **类型**: `value`
- **签名**: `any`

### RhiTextureFormatCapabilityReceipt

- **类型**: `value`
- **签名**: `any`

### RhiTextureFormatCapabilityUnavailableDetail

- **类型**: `value`
- **签名**: `any`

### RhiTextureFormatProbeEvidence

- **类型**: `value`
- **签名**: `any`

### RhiTextureFormatProbeStage

- **类型**: `value`
- **签名**: `any`

### RhiTextureFormatProbeStageReceipt

- **类型**: `value`
- **签名**: `any`

### RhiTextureFormatProbeVerdict

- **类型**: `value`
- **签名**: `any`

### RhiTextureFormatProfile

- **类型**: `value`
- **签名**: `any`

### RhiWebgpuRuntimeCause

- **类型**: `value`
- **签名**: `any`

### RhiWebgpuRuntimeDetail

- **类型**: `value`
- **签名**: `any`

### SamplerId

- **类型**: `type`
- **签名**: `type SamplerId = number & { readonly __kernelBrand: 'SamplerId' }`

### sanitizeDofDepthRange

- **类型**: `function`
- **签名**: `(near: number, far: number) => readonly [number, number]`
- **说明**: Sanitizes camera `[near, far]` for Reverse-Z `linearDepth()` in `depth-of-field.wgsl` (including infinite Reverse-Z projections where `far` is `Infinity`, `<= near`, or so large that `Math.fround(near

### SCENE_COVERAGE_EXTRA_KEY

- **类型**: `const`
- **签名**: `"sceneCoverage"`

### SCENE_DELTA_HEADER_BYTES

- **类型**: `const`
- **签名**: `64`

### SCENE_DELTA_MAGIC

- **类型**: `const`
- **签名**: `1180191537`

### SCENE_DELTA_VERSION

- **类型**: `const`
- **签名**: `2`

### SCENE_EXTRA_SLOT_BACKDROP

- **类型**: `const`
- **签名**: `2`

### SCENE_EXTRA_SLOT_ENV

- **类型**: `const`
- **签名**: `1`

### SCENE_EXTRA_SLOT_HZB

- **类型**: `const`
- **签名**: `3`

### SCENE_EXTRA_SLOT_PLANAR_REFLECTION

- **类型**: `const`
- **签名**: `8`

### SCENE_EXTRA_SLOT_SHADOW_CSM

- **类型**: `const`
- **签名**: `0`
- **说明**: Canonical `extraBindings` texture slot assignments for `LAYOUT_FAMILY_SCENE_4BGL` Group 2 overrides.

### SCENE_EXTRA_SLOT_SHADOW_POINT

- **类型**: `const`
- **签名**: `7`

### SCENE_EXTRA_SLOT_SHADOW_SPOT

- **类型**: `const`
- **签名**: `6`

### SCENE_EXTRA_SLOT_SSAO_MASK

- **类型**: `const`
- **签名**: `5`

### SCENE_EXTRA_SLOT_SSR_HISTORY

- **类型**: `const`
- **签名**: `4`

### SCENE_SECONDARY_REACTIVITY_EXTRA_KEY

- **类型**: `const`
- **签名**: `"secondaryReactivity"`

### SCENE_TEMPORAL_MSAA_EXTRA_KEY

- **类型**: `const`
- **签名**: `"msaaTemporal"`

### SCENE_VELOCITY_DEPTH_EXTRA_KEY

- **类型**: `const`
- **签名**: `"sceneVelocityDepth"`

### SCENE_VELOCITY_EXTRA_KEY

- **类型**: `const`
- **签名**: `"sceneVelocity"`

### SCENE_VELOCITY_VIEW_BYTES

- **类型**: `const`
- **签名**: `1408`
- **说明**: Matches `struct View` in `packages/shader/src/common.wgsl` (without optional light-function tail).

### SceneDeltaWriter

- **类型**: `class`
- **签名**: `class SceneDeltaWriter { bindExternal(), reset(), ensureCapacity(), upsertObjects(), removeObjects(), setTransformRows(), setDrawParamRows(), setInstanceParams() }`
- **说明**: Reusable zero-allocation FXK1 binary writer.

### SceneInstancedBatchInput

- **类型**: `interface`
- **签名**: `interface SceneInstancedBatchInput { objectId; instanceCount; paramY?; paramZ?; flags?; matrices?; colors? }`
- **说明**: Packed per-object GPU instanced batch payload (`OP_SET_INSTANCES = 0x0A`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `objectId` | 是 | `RenderObjectId` |
| `instanceCount` | 是 | `number` |
| `paramY` | 否 | `number \| undefined` |
| `paramZ` | 否 | `number \| undefined` |
| `flags` | 否 | `number \| undefined` |
| `matrices` | 否 | `ArrayLike<number> \| undefined` |
| `colors` | 否 | `ArrayLike<number> \| undefined` |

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

### SceneSlabSet

- **类型**: `class`
- **签名**: `class SceneSlabSet { ensureMetaCapacity(), allocTransformSlot(), freeTransformSlot(), bindSlotObject(), setParent(), setLocalTrs(), computeSlotDepth(), bucketSortTopoOrder() }`
- **说明**: Unified 4-table SceneSlabSet matching Rust `kernel-core::slab::SceneSlabs`.

### SceneTransformRow

- **类型**: `interface`
- **签名**: `interface SceneTransformRow { objectId; world; offset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `objectId` | 是 | `RenderObjectId` |
| `world` | 是 | `T` |
| `offset` | 是 | `number` |

### SceneVelocityDrawItem

- **类型**: `interface`
- **签名**: `interface SceneVelocityDrawItem { meshId?; vertexBuf?; vertexCount; indexBuf; indexCount; firstIndex?; isUint32; currModel, … (+21) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshId` | 否 | `MeshId \| undefined` |
| `vertexBuf` | 否 | `BufferId \| undefined` |
| `vertexCount` | 是 | `number` |
| `indexBuf` | 是 | `BufferId \| undefined` |
| `indexCount` | 是 | `number` |
| `firstIndex` | 否 | `number \| undefined` |
| `isUint32` | 是 | `boolean` |
| `currModel` | 是 | `Float32Array` |
| `prevModel` | 是 | `Float32Array` |
| `writeVelocity` | 是 | `boolean` |
| `motionValid` | 是 | `boolean` |
| `reactive` | 是 | `number` |
| `instanceCount` | 否 | `number \| undefined` |
| `useIndirect` | 否 | `boolean \| undefined` |
| `instanceBuf` | 否 | `BufferId \| undefined` |
| `currJointsBuf` | 否 | `BufferId \| undefined` |
| `prevJointsBuf` | 否 | `BufferId \| undefined` |
| `jointCount` | 否 | `number \| undefined` |
| `alphaCutoff` | 否 | `number \| undefined` |
| `alphaTextureId` | 否 | `TextureId \| undefined` |
| `alphaMaskTextureId` | 否 | `TextureId \| undefined` |
| `alphaTextureChannel` | 否 | `number \| undefined` |
| `alphaSamplerId` | 否 | `SamplerId \| undefined` |
| `baseColorAlpha` | 否 | `number \| undefined` |
| `uvTransform` | 否 | `readonly [number, number, number, number, number, number] \| undefined` |
| `flipY` | 否 | `boolean \| undefined` |
| `cullMode` | 否 | `GPUCullMode \| undefined` |
| `maskedVertexBuf` | 否 | `BufferId \| undefined` |
| `renderLayers` | 否 | `number \| undefined` |

### SceneVelocityKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface SceneVelocityKernelFeatureHandle { feature; setDraws; setActive; isActive; setEmitCoverage; hasReactiveDraws; resetHistory; getVelocityViewBytes, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setDraws` | 是 | `(draws: readonly SceneVelocityDrawItem[], useIndirect?: boolean) => void` |
| `setActive` | 是 | `(active: boolean) => boolean` |
| `isActive` | 是 | `() => boolean` |
| `setEmitCoverage` | 是 | `(emit: boolean) => boolean` |
| `hasReactiveDraws` | 是 | `() => boolean` |
| `resetHistory` | 是 | `() => void` |
| `getVelocityViewBytes` | 是 | `() => Uint8Array` |
| `isHistoryValid` | 是 | `() => boolean` |
| `dispose` | 是 | `() => void` |

### SceneVelocityKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface SceneVelocityKernelFeatureOptions { supportsCompute? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `supportsCompute` | 否 | `boolean \| undefined` |

### SCREEN_TO_SHADOW_UBO_BYTES

- **类型**: `const`
- **签名**: `number`

### SCREEN_TO_SHADOW_UBO_FLOATS

- **类型**: `const`
- **签名**: `number`
- **说明**: Exact 880-byte authoritative `ScreenToShadow` UBO (`(4 + 4 + 4) * 16 + 28 = 220` floats).

### ScreenToShadowCascadeInput

- **类型**: `interface`
- **签名**: `interface ScreenToShadowCascadeInput { lightViewProj; splitPlanes; cascadeCount; cascadeBlend }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lightViewProj` | 是 | `readonly Float32Array[]` |
| `splitPlanes` | 是 | `ArrayLike<number>` |
| `cascadeCount` | 是 | `number` |
| `cascadeBlend` | 是 | `number` |

### ScreenToShadowPacker

- **类型**: `class`
- **签名**: `class ScreenToShadowPacker { update(), farDepth() }`
- **说明**: Zero-allocation per-view packer for the 880-byte `ScreenToShadow` UBO and spot volume bounds.

### ScreenToShadowPackInput

- **类型**: `interface`
- **签名**: `interface ScreenToShadowPackInput { projection; worldToClip; clipToWorld?; cascades?; spots?; sunSize; spotSize; spotFades?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `projection` | 是 | `ArrayLike<number>` |
| `worldToClip` | 是 | `Float32Array` |
| `clipToWorld` | 否 | `Float32Array \| undefined` |
| `cascades` | 否 | `ScreenToShadowCascadeInput \| undefined` |
| `spots` | 否 | `readonly ScreenToShadowSpotInput[] \| undefined` |
| `sunSize` | 是 | `number` |
| `spotSize` | 是 | `number` |
| `spotFades` | 否 | `\| readonly { readonly shadowAtlasTile: number; readonly fade: number }[] \| undefined` |
| `pointFades` | 否 | `\| readonly { readonly shadowAtlasLayer: number; readonly fade: number }[] \| undefined` |
| `hasDirectional` | 是 | `boolean` |
| `hasContact` | 是 | `boolean` |
| `temporalFrameIndex` | 是 | `number` |
| `aoSource` | 是 | `ForwardShadowAoSource` |

### ScreenToShadowSpotInput

- **类型**: `interface`
- **签名**: `interface ScreenToShadowSpotInput { shadowAtlasTile; lightViewProj; authoredShadowMatrix? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shadowAtlasTile` | 是 | `number` |
| `lightViewProj` | 是 | `Float32Array` |
| `authoredShadowMatrix` | 否 | `boolean \| undefined` |

### selectDirectionalDepthCompare

- **类型**: `function`
- **签名**: `(drawFullscreen: boolean) => "always" | "less-equal"`

### selectDirectionalWriteMask

- **类型**: `function`
- **签名**: `(format: "r8unorm" | "rgba8unorm") => number`

### selectPunctualCullMode

- **类型**: `function`
- **签名**: `(volume: "front" | "back" | undefined, reflected: boolean) => "front" | "back" | "none"`

### selectPunctualDepthCompare

- **类型**: `function`
- **签名**: `(volume: "front" | "back" | undefined) => "always" | "greater-equal"`

### selectPunctualWriteMask

- **类型**: `function`
- **签名**: `(channel: number) => number`

### ShaderProgramId

- **类型**: `type`
- **签名**: `type ShaderProgramId = number & { readonly __kernelBrand: 'ShaderProgramId' }`

### ShadowCacheEvaluateInput

- **类型**: `interface`
- **签名**: `interface ShadowCacheEvaluateInput { hasShadowLight; shadowLightIdx; dirCascadeCount; slotCount; atlasWidth; atlasHeight; atlasValid; atlasRenderedOnce, … (+15) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasShadowLight` | 是 | `boolean` |
| `shadowLightIdx` | 是 | `number` |
| `dirCascadeCount` | 是 | `number` |
| `slotCount` | 是 | `number` |
| `atlasWidth` | 是 | `number` |
| `atlasHeight` | 是 | `number` |
| `atlasValid` | 是 | `boolean` |
| `atlasRenderedOnce` | 是 | `boolean` |
| `staticAtlasValid` | 是 | `boolean` |
| `cascadeVps` | 是 | `readonly Float32Array[]` |
| `cascadeLayerMasks` | 是 | `Uint32Array` |
| `externalRev` | 是 | `number \| undefined` |
| `internalRev` | 是 | `number` |
| `skipShadowRender` | 是 | `boolean` |
| `allowStaticCache` | 是 | `boolean` |
| `staggerCascades` | 是 | `boolean` |
| `hasFeatureShadowDraws` | 是 | `boolean` |
| `staticCasterCount` | 是 | `number` |
| `dynamicCasterCount` | 是 | `number` |
| `staticChanges` | 是 | `ChangedShadowBoundsTracker` |
| `dynamicChanges` | 是 | `ChangedShadowBoundsTracker` |
| `staticBudgetBytes` | 是 | `number` |
| `staticSettleFrames` | 否 | `number \| undefined` |

### ShadowCacheEvaluation

- **类型**: `interface`
- **签名**: `interface ShadowCacheEvaluation { dirtySlotMask; staticDirtySlotMask; useStaticLayer; renderShadowPass; clearFullAtlas; clearFullStaticAtlas; staticAtlasBytes; slotReasons }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dirtySlotMask` | 是 | `number` |
| `staticDirtySlotMask` | 是 | `number` |
| `useStaticLayer` | 是 | `boolean` |
| `renderShadowPass` | 是 | `boolean` |
| `clearFullAtlas` | 是 | `boolean` |
| `clearFullStaticAtlas` | 是 | `boolean` |
| `staticAtlasBytes` | 是 | `number` |
| `slotReasons` | 是 | `readonly (ShadowViewInvalidationReason \| undefined)[]` |

### ShadowCacheInspection

- **类型**: `interface`
- **签名**: `interface ShadowCacheInspection { totalDecisions; totalHits; totalRebuilds; staticLayerHits; staticLayerRebuilds; skippedSlots; useStaticLayer; staticAtlasBytes, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `totalDecisions` | 是 | `number` |
| `totalHits` | 是 | `number` |
| `totalRebuilds` | 是 | `number` |
| `staticLayerHits` | 是 | `number` |
| `staticLayerRebuilds` | 是 | `number` |
| `skippedSlots` | 是 | `number` |
| `useStaticLayer` | 是 | `boolean` |
| `staticAtlasBytes` | 是 | `number` |
| `staticBudgetBytes` | 是 | `number` |
| `cadenceFrame` | 是 | `number` |
| `slots` | 是 | `readonly { readonly slot: number; readonly cache: 'hit' \| 'miss'; readonly invalidationReason?: Sha…` |

### ShadowSlotStatistics

- **类型**: `interface`
- **签名**: `interface ShadowSlotStatistics { decisions; hits; rebuilds; invalidations }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `decisions` | 是 | `number` |
| `hits` | 是 | `number` |
| `rebuilds` | 是 | `number` |
| `invalidations` | 是 | `Readonly<Partial<Record<ShadowViewInvalidationReason, number>>>` |

### shadowViewFade

- **类型**: `function`
- **签名**: `(radiusPx: number, kind: "point" | "spot") => number`
- **说明**: UE view-size fade for punctual shadows (`resolution <= 32 -> 0`, `>= 64 -> 1`, quartic root transition).

### ShadowViewInvalidationReason

- **类型**: `type`
- **签名**: `type ShadowViewInvalidationReason = | 'first-publication' | 'configuration-changed' | 'source-changed' | 'content-changed' | 'view-changed' | 'feature-draws' | 'uncached'`

### SHARED_VIEW_HZB_CLOSEST_EXTRA_KEY

- **类型**: `const`
- **签名**: `"hzb-closest"`
- **说明**: Targets extra key for the optional per-view closest HZB texture.

### SHARED_VIEW_HZB_CLOSEST_PLAN_EXTRA_KEY

- **类型**: `const`
- **签名**: `"hzb-closest-plan"`
- **说明**: Targets extra key for the authoritative `KernelDepthPyramidPlan` paired with `hzb-closest`.

### SHARED_VIEW_HZB_EXTRA_KEY

- **类型**: `const`
- **签名**: `"hzb"`
- **说明**: Targets extra key for the shared per-view furthest HZB texture.

### SHARED_VIEW_HZB_PLAN_EXTRA_KEY

- **类型**: `const`
- **签名**: `"hzbPlan"`
- **说明**: Targets extra key for the authoritative `KernelDepthPyramidPlan` paired with `hzb`.

### SLAB_CHUNK_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Universal chunked NativeSlab pool for O(N) high-frequency numeric tables.

### SlabTransformFlushTarget

- **类型**: `interface`
- **签名**: `interface SlabTransformFlushTarget { setTransforms }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `setTransforms` | 是 | `(objectIds: Uint32Array, matrices: Float32Array, count: number) => void` |

### SlotLookupError

- **类型**: `type`
- **签名**: `type SlotLookupError = 'invalid' | 'stale' | 'destroyed' | 'capacity'`

### SMAA_AREA_HEIGHT

- **类型**: `const`
- **签名**: `80`

### SMAA_AREA_WIDTH

- **类型**: `const`
- **签名**: `80`

### SMAA_BLEND_ENCODE_WGSL

- **类型**: `const`
- **签名**: `string`

### SMAA_BLEND_PASS

- **类型**: `const`
- **签名**: `"smaa-blend"`

### SMAA_BLEND_PASS_WGSL

- **类型**: `const`
- **签名**: `string`

### SMAA_DEFER_BLEND_EXTRA_KEY

- **类型**: `const`
- **签名**: `"smaa-defer-blend"`
- **说明**: Extras signal set by `standard-graph.ts` when `standard-output-v2` owns `smaa-blend`.

### SMAA_EDGES_PASS

- **类型**: `const`
- **签名**: `"smaa-edges"`

### SMAA_EDGES_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority SMAA 1x Medium edge, weight, and neighborhood-blend WGSL passes.

### SMAA_FORCE_INLINE_BLEND_EXTRA_KEY

- **类型**: `const`
- **签名**: `"smaa-force-inline-blend"`
- **说明**: Extras signal set by `standard-output-v2` when barrel-distortion or LDR readback requires inline `smaa-blend`.

### SMAA_SEARCH_HEIGHT

- **类型**: `const`
- **签名**: `33`

### SMAA_SEARCH_WIDTH

- **类型**: `const`
- **签名**: `66`

### SMAA_WEIGHTS_EXTRA_KEY

- **类型**: `const`
- **签名**: `"smaa-weights"`
- **说明**: Frozen cross-stream extras key published by SMAA on the linear-LDR seam for `fs_smaa_encode`.

### SMAA_WEIGHTS_PASS

- **类型**: `const`
- **签名**: `"smaa-weights"`

### SMAA_WEIGHTS_WGSL

- **类型**: `const`
- **签名**: `string`

### SmaaGpuResources

- **类型**: `interface`
- **签名**: `interface SmaaGpuResources { areaTexture; searchTexture; linearSampler; edgesShader; weightsShader; blendShader; linearBlendShader; encodeBlendShader, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `areaTexture` | 是 | `TextureId` |
| `searchTexture` | 是 | `TextureId` |
| `linearSampler` | 是 | `SamplerId` |
| `edgesShader` | 是 | `ShaderProgramId` |
| `weightsShader` | 是 | `ShaderProgramId` |
| `blendShader` | 是 | `ShaderProgramId` |
| `linearBlendShader` | 是 | `ShaderProgramId` |
| `encodeBlendShader` | 是 | `ShaderProgramId` |
| `outputFormat` | 是 | `GPUTextureFormat` |
| `linearLdrFormat` | 是 | `GPUTextureFormat` |
| `ensureBlendShader` | 是 | `() => Result<ShaderProgramId, KernelError>` |
| `ensureLinearBlendShader` | 是 | `() => Result<ShaderProgramId, KernelError>` |
| `ensureEncodeBlendShader` | 是 | `() => Result<ShaderProgramId, KernelError>` |
| `dispose` | 是 | `() => void` |

### SmaaGpuResourcesOptions

- **类型**: `interface`
- **签名**: `interface SmaaGpuResourcesOptions { deferBlend? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `deferBlend` | 否 | `boolean \| undefined` |

### SmaaKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface SmaaKernelFeatureHandle { feature; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | 是 | `() => void` |

### SmaaKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface SmaaKernelFeatureOptions { name?; stage?; outputFormat?; linearLdrFormat?; rgba16floatRenderable?; deferBlendToStandardOutput?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `outputFormat` | 否 | `GPUTextureFormat \| undefined` |
| `linearLdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `rgba16floatRenderable` | 否 | `boolean \| undefined` |
| `deferBlendToStandardOutput` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### SORT_BACK_TO_FRONT

- **类型**: `const`
- **签名**: `2`

### SORT_CONFIG_ENTITY_ORDER_FIRST

- **类型**: `const`
- **签名**: `number`

### SORT_FRONT_TO_BACK

- **类型**: `const`
- **签名**: `1`

### SORT_MATERIAL_PSO

- **类型**: `const`
- **签名**: `3`

### SORT_NONE

- **类型**: `const`
- **签名**: `0`

### SRP_ORDER

- **类型**: `const`
- **签名**: `{ readonly SHADOW: 100; readonly PREPASS: 150; readonly OPAQUE: 200; readonly SKY: 250; readonly LIGHTING: 300; readonly TRANSPARENT: 400; readonly VOLUMETRIC: 450; readonly POST: 600; readonly TONEM…`

### SrpFrameContext

- **类型**: `interface`
- **签名**: `interface SrpFrameContext { pipelineKind; width; height; frameIndex; elapsedSeconds; resources; graph }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pipelineKind` | 是 | `SrpPipelineKind` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `frameIndex` | 是 | `number` |
| `elapsedSeconds` | 是 | `number` |
| `resources` | 是 | `FrameResourceSlots` |
| `graph` | 是 | `TGraph` |

### SrpGraphSink

- **类型**: `interface`
- **签名**: `interface SrpGraphSink { addPass }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `addPass` | 是 | `(pass: SrpPassRecord) => void` |

### SrpPassRecord

- **类型**: `interface`
- **签名**: `interface SrpPassRecord { id; featureId; reads; writes; execute? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `featureId` | 是 | `string` |
| `reads` | 是 | `readonly string[]` |
| `writes` | 是 | `readonly string[]` |
| `execute` | 否 | `(() => void) \| undefined` |

### SrpPipelineComposer

- **类型**: `class`
- **签名**: `class SrpPipelineComposer { register(), unregister(), listFeatures(), recordFrame(), dispose() }`
- **说明**: Composes an ordered, immutable SRP pipeline from independent features.

### SrpPipelineKind

- **类型**: `type`
- **签名**: `type SrpPipelineKind = 'mobile-1pass-forward' | 'desktop-forward' | 'deferred'`
- **说明**: Unity-SRP-style pluggable RenderPipeline & RenderFeature contract.

### SrpRenderFeature

- **类型**: `interface`
- **签名**: `interface SrpRenderFeature { id; order; isEnabled?; setup; dispose? }`
- **说明**: Pluggable SRP feature contract (Sky, GTAO, SSR, Fog, TSR, Bloom, Water, Cloud, NativeUI, or Three.js PostProcessing).

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `order` | 是 | `number` |
| `isEnabled` | 否 | `((ctx: Readonly<SrpFrameContext<TGraph>>) => boolean) \| undefined` |
| `setup` | 是 | `(ctx: SrpFrameContext<TGraph>) => void` |
| `dispose` | 否 | `(() => void) \| undefined` |

### SSGI_AO_EXTRA_KEY

- **类型**: `const`
- **签名**: `"ssgiAo"`

### SSGI_GI_EXTRA_KEY

- **类型**: `const`
- **签名**: `"ssgiGi"`

### SSGI_TEMPORAL_UNIFORM_FLOATS

- **类型**: `const`
- **签名**: `40`

### SSGI_TRACE_UNIFORM_FLOATS

- **类型**: `const`
- **签名**: `48`

### SsgiGpuResources

- **类型**: `interface`
- **签名**: `interface SsgiGpuResources { sampler; traceSingleShader; traceMsaaShader; traceSingleHzbShader; traceMsaaHzbShader; temporalSingleShader; temporalMsaaShader; applyShader, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sampler` | 是 | `SamplerId` |
| `traceSingleShader` | 是 | `ShaderProgramId` |
| `traceMsaaShader` | 是 | `ShaderProgramId` |
| `traceSingleHzbShader` | 是 | `ShaderProgramId` |
| `traceMsaaHzbShader` | 是 | `ShaderProgramId` |
| `temporalSingleShader` | 是 | `ShaderProgramId` |
| `temporalMsaaShader` | 是 | `ShaderProgramId` |
| `applyShader` | 是 | `ShaderProgramId` |
| `aoFormat` | 是 | `GPUTextureFormat` |
| `giFormat` | 是 | `GPUTextureFormat` |
| `hdrFormat` | 是 | `GPUTextureFormat` |
| `dispose` | 是 | `() => void` |

### SsgiHzbMode

- **类型**: `type`
- **签名**: `type SsgiHzbMode = 'off' | 'linear-view' | 'device-depth'`

### SsgiKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface SsgiKernelFeatureHandle { feature; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | 是 | `() => void` |

### SsgiKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface SsgiKernelFeatureOptions { name?; stage?; aoFormat?; giFormat?; hdrFormat?; aoStrength?; giStrength?; multiBounce?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `aoFormat` | 否 | `GPUTextureFormat \| undefined` |
| `giFormat` | 否 | `GPUTextureFormat \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `aoStrength` | 否 | `number \| undefined` |
| `giStrength` | 否 | `number \| undefined` |
| `multiBounce` | 否 | `boolean \| undefined` |
| `applyMode` | 否 | `'ao-and-gi' \| 'outputs-only' \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### SsgiPassConfig

- **类型**: `interface`
- **签名**: `interface SsgiPassConfig { sliceCount?; stepCount?; radius?; expFactor?; thickness?; backfaceLighting?; aoIntensity?; giIntensity?, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sliceCount` | 否 | `number \| undefined` |
| `stepCount` | 否 | `number \| undefined` |
| `radius` | 否 | `number \| undefined` |
| `expFactor` | 否 | `number \| undefined` |
| `thickness` | 否 | `number \| undefined` |
| `backfaceLighting` | 否 | `number \| undefined` |
| `aoIntensity` | 否 | `number \| undefined` |
| `giIntensity` | 否 | `number \| undefined` |
| `useScreenSpaceSampling` | 否 | `boolean \| undefined` |
| `useLinearThickness` | 否 | `boolean \| undefined` |
| `useTemporalFiltering` | 否 | `boolean \| undefined` |
| `temporalBlend` | 否 | `number \| undefined` |
| `varianceGamma` | 否 | `number \| undefined` |
| `scale` | 否 | `number \| undefined` |
| `normalEncoding` | 否 | `GtaoNormalEncoding \| undefined` |
| `hzbMode` | 否 | `SsgiHzbMode \| undefined` |
| `hzbMaxMip` | 否 | `number \| undefined` |
| `hzbMipBias` | 否 | `number \| undefined` |
| `maxLumaClamp` | 否 | `number \| undefined` |
| `cameraFovDeg` | 否 | `number \| undefined` |
| `cameraFar` | 否 | `number \| undefined` |

### SsgiTraceUniformInput

- **类型**: `interface`
- **签名**: `interface SsgiTraceUniformInput { proj?; view?; width; height; config?; normalEncodingOverride?; useGBufferNormal; useHzb, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `proj` | 否 | `Float32Array \| undefined` |
| `view` | 否 | `Float32Array \| undefined` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `config` | 否 | `SsgiPassConfig \| undefined` |
| `normalEncodingOverride` | 否 | `GtaoNormalEncoding \| undefined` |
| `useGBufferNormal` | 是 | `boolean` |
| `useHzb` | 是 | `boolean` |
| `frameIndex` | 否 | `number \| undefined` |
| `temporalDirection` | 否 | `number \| undefined` |
| `temporalOffset` | 否 | `number \| undefined` |

### SSR_COMPACT_COMPOSE_MATERIAL_BINDING

- **类型**: `const`
- **签名**: `7`
- **说明**: Compact GBuffer B (`dielectricSpecular`) binding slot in `ssr-compose`.

### SSR_COMPACT_TRACE_MATERIAL_BINDING

- **类型**: `const`
- **签名**: `14`
- **说明**: Compact GBuffer B (`dielectricSpecular`) binding slot in `ssr-trace`.

### SSR_COMPOSE_COMPACT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Compact GBuffer native SSR compose WGSL (`fs_ssr_compose_compact`, `@binding(7)`).

### SSR_COMPOSE_FRAGMENT_COMPACT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Compact GBuffer portable fragment SSR compose WGSL (`fs_ssr_compose_fragment_compact`, `@binding(6)` + `@binding(7)`).

### SSR_COMPOSE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Portable WebGL2 / fragment SSR compose WGSL (`vs_ssr_compose_fragment` / `fs_ssr_compose_fragment`, `@binding(6)`).

### SSR_FRAGMENT_COMPOSE_MIP_COUNT_BINDING

- **类型**: `const`
- **签名**: `6`
- **说明**: Portable fragment `reflectionMipCount: uniform vec4<u32>` binding slot in `ssr-compose`.

### SSR_REFLECTION_MIP_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Portable WebGL2 / fragment SSR reflection mip WGSL (`ssr_reflection_mip_fragment`).

### SSR_SECONDARY_REACTIVITY_ALIAS_KEY

- **类型**: `const`
- **签名**: `"ssrSecondaryReactivity"`
- **说明**: Alias targets extra key for SSR secondary reactivity consumed by Wave C TSR/TAA.

### SSR_SECONDARY_REACTIVITY_EXTRA_KEY

- **类型**: `const`
- **签名**: `"secondary-reactivity"`
- **说明**: Canonical targets extra key for SSR secondary reactivity consumed by Wave C TSR/TAA.

### SSR_TEMPORAL_COMPACT_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Compact GBuffer compute SSR temporal WGSL (`standardSceneNormalLayout = 2u`).

### SSR_TEMPORAL_FRAGMENT_COMPACT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Compact GBuffer portable fragment SSR temporal WGSL (`ssr_temporal_fragment`, 3 MRTs).

### SSR_TEMPORAL_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Portable WebGL2 / fragment SSR temporal WGSL (`ssr_temporal_fragment`, 3 MRTs).

### SSR_TRACE_COMPACT_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Compact GBuffer (`standard-gbuffer/4`) compute SSR trace WGSL (`ssr_trace_compact`, `@binding(14)`).

### SSR_TRACE_FRAGMENT_COMPACT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Compact GBuffer portable fragment SSR trace WGSL (`ssr_trace_fragment_compact`, `@binding(14)`).

### SSR_TRACE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Portable WebGL2 / fragment SSR trace WGSL (`ssr_fullscreen` / `ssr_trace_fragment`, 2 MRTs).

### SsrKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface SsrKernelFeatureHandle { feature; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `dispose` | 是 | `() => void` |

### SsrKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface SsrKernelFeatureOptions { name?; stage?; mode?; hdrFormat?; maxDistance?; maxRoughness?; thickness?; intensity?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `mode` | 否 | `'inline-bridge' \| 'post-opaque' \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `maxDistance` | 否 | `number \| undefined` |
| `maxRoughness` | 否 | `number \| undefined` |
| `thickness` | 否 | `number \| undefined` |
| `intensity` | 否 | `number \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `supportsMsaaDepth` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### STANDARD_GBUFFER_COMPACT_PIPELINE_CONSTANTS

- **类型**: `const`
- **签名**: `Readonly<{ readonly 64003: 2; }>`
- **说明**: Compact Default GBuffer (`standard-gbuffer/4`) `@id(64003) standardSceneNormalLayout = 2u`.

### STANDARD_GBUFFER_V2_PIPELINE_CONSTANTS

- **类型**: `const`
- **签名**: `Readonly<{ readonly 64003: 1; }>`
- **说明**: Full GBuffer (`standard-gbuffer/2`) `@id(64003) standardSceneNormalLayout = 1u`.

### STANDARD_MATERIAL_CORE_TIER0_MASK

- **类型**: `const`
- **签名**: `31`

### STANDARD_MATERIAL_TEXTURE_SLOTS

- **类型**: `const`
- **签名**: `readonly ["baseColorTexture", "normalTexture", "metallicRoughnessTexture", "emissiveTexture", "occlusionTexture", "metallicTexture", "roughnessTexture", "alphaTexture", "bumpTexture", "displacementTe…`

### STANDARD_UV_TRANSFORM_STRIDE_BYTES

- **类型**: `const`
- **签名**: `48`

### STANDARD_UV_TRANSFORM_STRIDE_FLOATS

- **类型**: `const`
- **签名**: `12`

### STANDARD_VERTEX_LOCATIONS

- **类型**: `const`
- **签名**: `{ readonly position: 0; readonly normal: 1; readonly uv0: 2; readonly tangent: 3; readonly skinIndex: 4; readonly skinWeight: 5; readonly uv1: 6; readonly uv2: 7; readonly uv3: 8; readonly uv4: 9; re…`

### standardAoHzbLevels

- **类型**: `function`
- **签名**: `(input: { readonly renderPath?: "forward" | "deferred" | undefined; readonly aoMethod?: "ssao" | "gtao" | undefined; readonly aoQualityPermutation?: number | undefined; }) => number`
- **说明**: Authoritative AO HZB mip level count matching `9f09ae2490~1:standard-view-hzb.ts:standardAoHzbLevels`.

### StandardMaterialProgramKey

- **类型**: `interface`
- **签名**: `interface StandardMaterialProgramKey { pass?; shadingModel; tier; tierIndex?; textureMask; lobeFlags; layerBits; featureBits?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 否 | `string \| undefined` |
| `shadingModel` | 是 | `KernelShadingModel` |
| `tier` | 是 | `StandardMaterialTier` |
| `tierIndex` | 否 | `0 \| 1 \| undefined` |
| `textureMask` | 是 | `number` |
| `lobeFlags` | 是 | `number` |
| `layerBits` | 是 | `number` |
| `featureBits` | 否 | `number \| undefined` |
| `alphaMode` | 是 | `'opaque' \| 'mask' \| 'hash' \| 'blend'` |
| `skinned` | 是 | `boolean` |
| `hasVertexColor` | 是 | `boolean` |
| `tangentFrame32` | 是 | `boolean` |
| `uvPairCount` | 是 | `1 \| 2 \| 3 \| 4` |
| `maxUvChannel` | 否 | `number \| undefined` |
| `localClipPlaneCount` | 是 | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` |

### StandardMaterialShaderBuildInput

- **类型**: `interface`
- **签名**: `interface StandardMaterialShaderBuildInput { pass?; shadingModel?; extendedMapSlots?; extendedMaps?; textureMask?; explicitTextureMaskOnly?; slotSamplers?; standardReusesOcclusionFromMR?, … (+47) }`

### StandardMaterialShaderPass

- **类型**: `type`
- **签名**: `type StandardMaterialShaderPass = | 'forward' | 'forward-screen-shadow' | 'deferred-gbuffer-full' | 'deferred-gbuffer-compact' | 'depth-prepass' | 'shadow-caster' | 'velocity'`

### StandardMaterialTextureSlot

- **类型**: `const`
- **签名**: `{ readonly baseColor: 0; readonly normal: 1; readonly metallicRoughness: 2; readonly emissive: 3; readonly occlusion: 4; readonly metallic: 5; readonly roughness: 6; readonly alpha: 7; readonly bump:…`

### StandardMaterialTextureSlotId

- **类型**: `type`
- **签名**: `type StandardMaterialTextureSlotId = (typeof StandardMaterialTextureSlot)[keyof typeof StandardMaterialTextureSlot]`

### StandardMaterialTier

- **类型**: `type`
- **签名**: `type StandardMaterialTier = 'tier0' | 'tier1'`

### StandardMaterialTierResolution

- **类型**: `interface`
- **签名**: `interface StandardMaterialTierResolution { tier; effectiveTextureMask; activeMaterialSlots; reusesOcclusionFromMetallicRoughness; uvTransformTailBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tier` | 是 | `StandardMaterialTier` |
| `effectiveTextureMask` | 是 | `number` |
| `activeMaterialSlots` | 是 | `readonly number[]` |
| `reusesOcclusionFromMetallicRoughness` | 是 | `boolean` |
| `uvTransformTailBytes` | 是 | `number` |

### StandardOitCompositePassInput

- **类型**: `interface`
- **签名**: `interface StandardOitCompositePassInput { passName?; accum; weight; targetColor; resolveColor?; compositeShader; when? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passName` | 否 | `string \| undefined` |
| `accum` | 是 | `KernelGraphTextureHandle` |
| `weight` | 是 | `KernelGraphTextureHandle` |
| `targetColor` | 是 | `KernelGraphTextureHandle` |
| `resolveColor` | 否 | `KernelGraphTextureHandle \| undefined` |
| `compositeShader` | 是 | `ShaderProgramId \| ((frame: Frame) => ShaderProgramId \| undefined)` |
| `when` | 否 | `((frame: Frame) => boolean) \| undefined` |

### standardReusesOcclusionFromMR

- **类型**: `function`
- **签名**: `(candidate: OrmReuseCandidate) => boolean`

### StereoCompositeKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface StereoCompositeKernelFeatureHandle { feature; featureName; setParams; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `setParams` | 是 | `(params: StereoCompositeRuntimeParams) => void` |
| `dispose` | 是 | `() => void` |

### StereoCompositeKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface StereoCompositeKernelFeatureOptions { name?; stage?; outputFormat?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `outputFormat` | 否 | `GPUTextureFormat \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### StereoCompositeRuntimeParams

- **类型**: `interface`
- **签名**: `interface StereoCompositeRuntimeParams { active; leftEyeTextureId; rightEyeTextureId?; layout; swapEyes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `leftEyeTextureId` | 是 | `TextureId \| undefined` |
| `rightEyeTextureId` | 否 | `TextureId \| undefined` |
| `layout` | 是 | `0 \| 1 \| 2` |
| `swapEyes` | 是 | `boolean` |

### StereoEyeRect

- **类型**: `interface`
- **签名**: `interface StereoEyeRect { x; y; width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### STORE_OP_DISCARD

- **类型**: `const`
- **签名**: `1`

### STORE_OP_STORE

- **类型**: `const`
- **签名**: `0`

### SUBSURFACE_COMPOSE_PASS_NAME

- **类型**: `const`
- **签名**: `"subsurface-compose"`

### SUBSURFACE_GBUFFER_COMPACT_PIPELINE_CONSTANTS

- **类型**: `const`
- **签名**: `Readonly<Record<number, number>>`

### SUBSURFACE_GBUFFER_LAYOUT_OVERRIDE_ID

- **类型**: `const`
- **签名**: `64003`
- **说明**: WGSL pipeline overridable constant ID for `standardSceneNormalLayout` (`1 = full v2`, `2 = compact v4`).

### SUBSURFACE_GBUFFER_V2_PIPELINE_CONSTANTS

- **类型**: `const`
- **签名**: `Readonly<Record<number, number>>`

### SUBSURFACE_SCATTER_FEATURE_NAME

- **类型**: `const`
- **签名**: `"kernel.subsurface-scatter"`

### SubsurfaceScatterExtent

- **类型**: `interface`
- **签名**: `interface SubsurfaceScatterExtent { width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### SubsurfaceScatterKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface SubsurfaceScatterKernelFeatureHandle { name; feature; featureName; setParams; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `setParams` | 是 | `(params: SubsurfaceScatterRuntimeParams) => void` |
| `dispose` | 是 | `() => void` |

### SubsurfaceScatterKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface SubsurfaceScatterKernelFeatureOptions { name?; stage?; hdrFormat?; compactGbuffer?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `compactGbuffer` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### SubsurfaceScatterRuntimeParams

- **类型**: `interface`
- **签名**: `interface SubsurfaceScatterRuntimeParams { active; quality?; compactProfiles?; radiusPx?; strength?; profileRgb?; depthThreshold? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `quality` | 否 | `'low' \| 'high' \| undefined` |
| `compactProfiles` | 否 | `readonly number[] \| undefined` |
| `radiusPx` | 否 | `number \| undefined` |
| `strength` | 否 | `number \| undefined` |
| `profileRgb` | 否 | `readonly [number, number, number] \| undefined` |
| `depthThreshold` | 否 | `number \| undefined` |

### supportsTsrCapabilities

- **类型**: `function`
- **签名**: `(caps: TsrCapabilityInput) => boolean`
- **说明**: True when the device supports either compute TSR or raster fallback TSR.

### supportsTsrRaster

- **类型**: `function`
- **签名**: `(caps: TsrRasterCapabilityInput) => boolean`
- **说明**: Authoritative raster capability pre-check (`9f09ae2490~1:tsr/capabilities.ts`).

### SURFACE_EVAL_HOOK_MARKER

- **类型**: `const`
- **签名**: `"const FORGEAX_SURFACE_EVAL_HOOK_SENTINEL: u32 = 0u;"`
- **说明**: Unified 3-BindGroup + `eval_surface()` Shader & Material Contract.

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

### SurfaceShaderDescriptor

- **类型**: `interface`
- **签名**: `interface SurfaceShaderDescriptor { key; evalSurfaceWgsl; evalVertexOffsetWgsl?; uniforms; textures; unlit?; toneMapped? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `evalSurfaceWgsl` | 是 | `string` |
| `evalVertexOffsetWgsl` | 否 | `string` |
| `uniforms` | 是 | `readonly SurfaceUniformBinding[]` |
| `textures` | 是 | `readonly SurfaceTextureBinding[]` |
| `unlit` | 否 | `boolean` |
| `toneMapped` | 否 | `boolean` |

### SurfaceTextureBinding

- **类型**: `interface`
- **签名**: `interface SurfaceTextureBinding { name; textureBinding; samplerBinding; dimension? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `textureBinding` | 是 | `number` |
| `samplerBinding` | 是 | `number` |
| `dimension` | 否 | `'2d' \| '2d-array' \| 'cube' \| '3d'` |

### SurfaceUniformBinding

- **类型**: `interface`
- **签名**: `interface SurfaceUniformBinding { name; kind; byteOffset; dynamic? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `kind` | 是 | `SurfaceUniformKind` |
| `byteOffset` | 是 | `number` |
| `dynamic` | 否 | `boolean` |

### SurfaceUniformKind

- **类型**: `type`
- **签名**: `type SurfaceUniformKind = 'f32' | 'vec2' | 'vec3' | 'vec4' | 'mat4'`

### TaaKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface TaaKernelFeatureHandle { feature; resetHistory; setBlendFactor; setSceneVelocityProvider; getLastResetReason; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `resetHistory` | 是 | `() => void` |
| `setBlendFactor` | 是 | `(blend: number) => void` |
| `setSceneVelocityProvider` | 是 | `(provider: (() => TaaSceneVelocitySource \| undefined) \| undefined) => void` |
| `getLastResetReason` | 是 | `() => TemporalViewResetReason \| undefined` |
| `dispose` | 是 | `() => void` |

### TaaKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface TaaKernelFeatureOptions { name?; stage?; hdrFormat?; historyPool?; blendFactor?; varianceClipGamma?; enabled?; sceneVelocityProvider? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `blendFactor` | 否 | `number \| undefined` |
| `varianceClipGamma` | 否 | `number \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |
| `sceneVelocityProvider` | 否 | `(() => TaaSceneVelocitySource \| undefined) \| undefined` |

### TaaSceneVelocitySource

- **类型**: `interface`
- **签名**: `interface TaaSceneVelocitySource { getVelocityViewBytes; isHistoryValid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `getVelocityViewBytes` | 是 | `() => Uint8Array` |
| `isHistoryValid` | 是 | `() => boolean` |

### TEMP_TEXTURE_TAG_BIT

- **类型**: `const`
- **签名**: `2147483648`

### TemporalHistoryDesc

- **类型**: `interface`
- **签名**: `interface TemporalHistoryDesc { width; height; format; dimension?; depth?; mipLevelCount?; usage?; labelPrefix?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `TextureFormatCode \| GPUTextureFormat` |
| `dimension` | 否 | `'2d' \| '3d'` |
| `depth` | 否 | `number` |
| `mipLevelCount` | 否 | `number` |
| `usage` | 否 | `number` |
| `labelPrefix` | 否 | `string \| undefined` |
| `exactLabel` | 否 | `string \| undefined` |
| `seedZeros` | 否 | `boolean \| undefined` |

### TemporalHistoryPool

- **类型**: `class`
- **签名**: `class TemporalHistoryPool { scopedKey(), acquire(), peek(), advanceFrame(), invalidate(), invalidateView(), invalidateAll(), release() }`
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

### temporalMaterialTextureMipBias

- **类型**: `function`
- **签名**: `(renderScale: number) => number`
- **说明**: Automatic view material texture mip bias (`9f09ae2490~1:temporal/view.ts:53-58`, UE 5.8.1 SceneVisibility.cpp:5336-5351 with Offset=-0.3, Min=-2, Quantization=1024): `-0.296875` at 100%, `-1.296875` a

### TemporalViewEvaluationInput

- **类型**: `interface`
- **签名**: `interface TemporalViewEvaluationInput { viewId; historyVersion; projection; near; far; width; height; discontinuity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 是 | `string` |
| `historyVersion` | 是 | `number` |
| `projection` | 是 | `'perspective' \| 'orthographic'` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `discontinuity` | 否 | `boolean \| undefined` |

### TemporalViewHistorySnapshot

- **类型**: `interface`
- **签名**: `interface TemporalViewHistorySnapshot { viewId; historyVersion; projection; near; far; width; height; prevUnjitteredViewProj, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 是 | `string` |
| `historyVersion` | 是 | `number` |
| `projection` | 是 | `'perspective' \| 'orthographic'` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `prevUnjitteredViewProj` | 是 | `Float32Array` |
| `hasSubmitted` | 是 | `boolean` |

### TemporalViewResetReason

- **类型**: `type`
- **签名**: `type TemporalViewResetReason = | 'first-frame' | 'camera-switch' | 'history-version-changed' | 'projection-kind-changed' | 'projection-range-changed' | 'extent-changed' | 'discontinuity'`
- **说明**: Authoritative temporal view history reset reasons matching `temporal/temporal-view.ts`.

### TempTextureId

- **类型**: `type`
- **签名**: `type TempTextureId = number & { readonly __kernelBrand: 'TempTextureId' }`

### TexelSnappedCsmScratch

- **类型**: `interface`
- **签名**: `interface TexelSnappedCsmScratch { invView; lightView; ortho; candidateVp; splits; sliceSphere; fullSphere }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `invView` | 是 | `Float32Array` |
| `lightView` | 是 | `Float32Array` |
| `ortho` | 是 | `Float32Array` |
| `candidateVp` | 是 | `Float32Array` |
| `splits` | 是 | `Float32Array` |
| `sliceSphere` | 是 | `CsmSliceSphere` |
| `fullSphere` | 是 | `CsmSliceSphere` |

### TEXTURE_COPY_BYTES_PER_ROW_ALIGNMENT

- **类型**: `value`
- **签名**: `any`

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

### TEXTURE_FORMAT_DEPTH32_FLOAT_STENCIL8

- **类型**: `const`
- **签名**: `39`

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

### TEXTURE_FORMAT_R32_UINT

- **类型**: `const`
- **签名**: `40`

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

### TEXTURE_FORMAT_RG32_UINT

- **类型**: `const`
- **签名**: `41`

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

### TEXTURE_FORMAT_RGBA32_UINT

- **类型**: `const`
- **签名**: `42`

### TEXTURE_FORMAT_RGBA8_UNORM

- **类型**: `const`
- **签名**: `1`

### TEXTURE_FORMAT_RGBA8_UNORM_SRGB

- **类型**: `const`
- **签名**: `2`

### textureCopyOrigin

- **类型**: `value`
- **签名**: `any`

### TextureFormat

- **类型**: `type`
- **签名**: `type TextureFormat = GPUTextureFormat`
- **说明**: GPU texture format enum (e.g.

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

### textureReadbackLayout

- **类型**: `value`
- **签名**: `any`

### TlasBuildEntry

- **类型**: `interface`
- **签名**: `interface TlasBuildEntry { tlas; instances }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tlas` | 是 | `TTlas` |
| `instances` | 是 | `readonly TlasInstance<TBlas>[]` |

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

| 成员 | 必填 | 类型 |
|---|---|---|
| `blas` | 是 | `TBlas` |
| `transform` | 是 | `ArrayLike<number>` |
| `customIndex` | 是 | `number` |
| `mask` | 是 | `number` |

### toForwardAoConfig

- **类型**: `function`
- **签名**: `(config: GtaoKernelFeatureOptions) => NonNullable<KernelStandardPipelineFrame["forwardAoConfig"]>`
- **说明**: Translates a `GtaoKernelFeatureOptions` config into pre-opaque Forward AO settings.

### toHdrpDeferredAoConfig

- **类型**: `function`
- **签名**: `(config: GtaoKernelFeatureOptions) => NonNullable<KernelStandardFrameInput["deferredAo"]>`
- **说明**: Translates a `GtaoKernelFeatureOptions` config into unified pre-lighting HDRP Deferred GTAO settings.

### TRANSPARENT_SORT_MODE_DISTANCE

- **类型**: `const`
- **签名**: `3`

### TRANSPARENT_SORT_MODE_LAYER_Y

- **类型**: `const`
- **签名**: `1`

### TRANSPARENT_SORT_MODE_LAYER_YZ

- **类型**: `const`
- **签名**: `2`

### TRANSPARENT_SORT_MODE_LAYER_Z

- **类型**: `const`
- **签名**: `0`
- **说明**: Transparent sort mode constants matching Rust `kernel-core::draw_list` and pre-deletion `TransparentSortConfig`.

### TSR_OPAQUE_GUIDE_EXTRA_KEY

- **类型**: `const`
- **签名**: `"tsrOpaqueGuide"`

### TSR_RASTER_ATTACHMENT_BYTES_PER_SAMPLE

- **类型**: `const`
- **签名**: `32`

### TsrCameraJitterScratch

- **类型**: `interface`
- **签名**: `interface TsrCameraJitterScratch { unjitteredViewProj; jitteredViewProj; jitteredProj; jitterNdc; cameraOut }`
- **说明**: Reusable zero-allocation scratch state for `applyTsrJitterToCamera`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `unjitteredViewProj` | 是 | `Float32Array` |
| `jitteredViewProj` | 是 | `Float32Array` |
| `jitteredProj` | 是 | `Float32Array` |
| `jitterNdc` | 是 | `[number, number]` |
| `cameraOut` | 是 | `Record<string, unknown>` |

### TsrCapabilityInput

- **类型**: `interface`
- **签名**: `interface TsrCapabilityInput { compute?; storageTexture? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `compute` | 否 | `boolean \| undefined` |
| `storageTexture` | 否 | `boolean \| undefined` |

### tsrHalton

- **类型**: `function`
- **签名**: `(index: number, base: number) => number`

### tsrJitterSampleCount

- **类型**: `function`
- **签名**: `(renderScale: number) => number`
- **说明**: Matches `packages/render/src/temporal/view.ts::temporalJitterSampleCount('tsr', scale)`.

### TsrKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface TsrKernelFeatureHandle { opaqueFeature; feature; setRenderScale; getRenderScale; setExposureHint; setEyeAdaptationSource; setSceneVelocityProvider; setEmitHalfOutput, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `opaqueFeature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setRenderScale` | 是 | `(scale: number) => void` |
| `getRenderScale` | 是 | `() => number` |
| `setExposureHint` | 是 | `(exposure: number) => void` |
| `setEyeAdaptationSource` | 是 | `(source: (() => BufferId \| undefined) \| undefined) => void` |
| `setSceneVelocityProvider` | 是 | `(provider: (() => TaaSceneVelocitySource \| undefined) \| undefined) => void` |
| `setEmitHalfOutput` | 是 | `(emit: boolean) => boolean` |
| `setActiveViewKey` | 是 | `(viewKey: string) => void` |
| `inspectResurrection` | 是 | `() => TsrResurrectionInspection` |
| `getLastResetReason` | 是 | `() => TemporalViewResetReason \| undefined` |
| `resetHistory` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### TsrKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface TsrKernelFeatureOptions { name?; stage?; hdrFormat?; historyPool?; renderScale?; historySamples?; varianceGamma?; exposureHint?, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `historyPool` | 否 | `TemporalHistoryPool \| undefined` |
| `renderScale` | 否 | `number \| undefined` |
| `historySamples` | 否 | `number \| undefined` |
| `varianceGamma` | 否 | `number \| undefined` |
| `exposureHint` | 否 | `number \| undefined` |
| `resurrection` | 否 | `boolean \| undefined` |
| `resurrectionInterval` | 否 | `number \| undefined` |
| `eyeAdaptationSource` | 否 | `(() => BufferId \| undefined) \| undefined` |
| `sceneVelocityProvider` | 否 | `(() => TaaSceneVelocitySource \| undefined) \| undefined` |
| `emitHalfOutput` | 否 | `boolean \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `rgba16floatRenderable` | 否 | `boolean \| undefined` |
| `maxColorAttachments` | 否 | `number \| undefined` |
| `maxColorAttachmentBytesPerSample` | 否 | `number \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### TsrRasterCapabilityInput

- **类型**: `interface`
- **签名**: `interface TsrRasterCapabilityInput { rgba16floatRenderable?; maxColorAttachments?; maxColorAttachmentBytesPerSample? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rgba16floatRenderable` | 否 | `boolean \| undefined` |
| `maxColorAttachments` | 否 | `number \| undefined` |
| `maxColorAttachmentBytesPerSample` | 否 | `number \| undefined` |

### TsrResurrectionInspection

- **类型**: `interface`
- **签名**: `interface TsrResurrectionInspection { enabled; snapshots; bytes; captures }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `snapshots` | 是 | `number` |
| `bytes` | 是 | `number` |
| `captures` | 是 | `number` |

### TypedShadowArrayShapeRequest

- **类型**: `interface`
- **签名**: `interface TypedShadowArrayShapeRequest { cascadeCount; spotCount; pointCount; supportsScene4Bgl; supportsCubeArrayDepth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cascadeCount` | 是 | `number` |
| `spotCount` | 是 | `number` |
| `pointCount` | 是 | `number` |
| `supportsScene4Bgl` | 是 | `boolean` |
| `supportsCubeArrayDepth` | 是 | `boolean` |

### TypedShadowArrayShapes

- **类型**: `interface`
- **签名**: `interface TypedShadowArrayShapes { activeCsmLayers; csmArrayLayers; activeSpotLayers; spotArrayLayers; activePointCubes; activePointFaces; pointCubeArrayLayers }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `activeCsmLayers` | 是 | `number` |
| `csmArrayLayers` | 是 | `number` |
| `activeSpotLayers` | 是 | `number` |
| `spotArrayLayers` | 是 | `number` |
| `activePointCubes` | 是 | `number` |
| `activePointFaces` | 是 | `number` |
| `pointCubeArrayLayers` | 是 | `number` |

### TypedShadowLayerEvalInput

- **类型**: `interface`
- **签名**: `interface TypedShadowLayerEvalInput { activeLayers; allocatedLayers; layerDim; vps; layerMasks; changes; forceRebuildAll? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `activeLayers` | 是 | `number` |
| `allocatedLayers` | 是 | `number` |
| `layerDim` | 是 | `number` |
| `vps` | 是 | `readonly Float32Array[]` |
| `layerMasks` | 是 | `Uint32Array` |
| `changes` | 是 | `ChangedShadowBoundsTracker` |
| `forceRebuildAll` | 否 | `boolean \| undefined` |

### TypedShadowLayerEvalResult

- **类型**: `interface`
- **签名**: `interface TypedShadowLayerEvalResult { dirtyLayerMask; dirtyCount; reallocated; activeLayers; allocatedLayers }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dirtyLayerMask` | 是 | `number` |
| `dirtyCount` | 是 | `number` |
| `reallocated` | 是 | `boolean` |
| `activeLayers` | 是 | `number` |
| `allocatedLayers` | 是 | `number` |

### TypedShadowLayerTracker

- **类型**: `class`
- **签名**: `class TypedShadowLayerTracker { invalidateAll(), evaluate(), isLayerDirty() }`
- **说明**: Zero-allocation per-layer dirty tracker for one typed shadow depth array (CSM `2d-array`, Spot `2d-array`, or Point `cube-array`).

### uniformKindByteSize

- **类型**: `function`
- **签名**: `(kind: SurfaceUniformKind) => number`

### UniformPbrOitVariantKind

- **类型**: `type`
- **签名**: `type UniformPbrOitVariantKind = | 'oit' | 'oit-premul' | 'skinned-oit' | 'instanced-oit' | 'unlit-oit'`

### UniformPbrVariantKind

- **类型**: `type`
- **签名**: `type UniformPbrVariantKind = | 'opaque' | 'transparent' | 'instanced' | 'opaque-skinned' | 'transparent-skinned' | 'line-list' | 'line-strip' | 'points' | 'forward-screen' | 'forward-screen-skinned' …`

### UniformSliceHandle

- **类型**: `type`
- **签名**: `type UniformSliceHandle = number & { readonly __kernelBrand: 'UniformSliceHandle' }`

### UNVERIFIED_FLOAT_TEXTURE_CAPABILITIES

- **类型**: `const`
- **签名**: `VerifiedFloatTextureCapabilities`

### updateBloomBlurParams

- **类型**: `function`
- **签名**: `(bank: BloomBlurUboBank, radius: number, packed: boolean, quality?: number) => void`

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

### usesTsrCompute

- **类型**: `function`
- **签名**: `(caps: { readonly compute?: boolean | undefined; readonly storageTexture?: boolean | undefined; }) => boolean`
- **说明**: True when the device supports compute + storage-texture TSR.

### validateBlasBuild

- **类型**: `function`
- **签名**: `<TBuffer = GPUBuffer, TBlas = object>(desc: BlasDescriptor, entry: BlasBuildEntry<TBlas, TBuffer>, usageOf: (buffer: TBuffer) => number) => Result<void, RhiError>`

### validateBlasDescriptor

- **类型**: `function`
- **签名**: `(caps: RhiRayQueryCaps, desc: BlasDescriptor) => Result<void, RhiError>`

### validateKernelVertexInputLayout

- **类型**: `function`
- **签名**: `(wgslCode: string, vertexEntryPoint: string, layouts: readonly KernelVertexBufferLayoutDesc[], limits?: VertexInputValidationLimits) => Result<void, KernelError>`

### validateR32FloatReceipt

- **类型**: `value`
- **签名**: `any`

### validateRayQueryBindGroupLayout

- **类型**: `function`
- **签名**: `(caps: RhiRayQueryCaps, desc: { readonly entries: readonly { readonly binding: number; readonly accelerationStructure?: unknown; }[]; }) => Result<void, RhiError>`

### validateRayQueryBufferUsage

- **类型**: `function`
- **签名**: `(caps: RhiRayQueryCaps, usage: number) => Result<void, RhiError>`

### validateRayQueryShader

- **类型**: `function`
- **签名**: `(caps: RhiRayQueryCaps, code: string) => Result<void, RhiError>`

### validateTlasBuild

- **类型**: `function`
- **签名**: `<TTlas = object, TBlas = object>(desc: TlasDescriptor, entry: TlasBuildEntry<TTlas, TBlas>) => Result<void, RhiError>`

### validateTlasDescriptor

- **类型**: `function`
- **签名**: `(caps: RhiRayQueryCaps, desc: TlasDescriptor) => Result<void, RhiError>`

### VerifiedFloatTextureCapabilities

- **类型**: `interface`
- **签名**: `interface VerifiedFloatTextureCapabilities { rgba16floatRenderable; rgba32floatRenderable; rgba16floatStorage; rgba32floatStorage; rgba16floatArrayRenderable?; rgba32floatArrayRenderable?; depth32floatSampled?; rg16floatRenderable? }`
- **说明**: Float texture usages verified against the owning WebGPU device.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rgba16floatRenderable` | 是 | `boolean` |
| `rgba32floatRenderable` | 是 | `boolean` |
| `rgba16floatStorage` | 是 | `boolean` |
| `rgba32floatStorage` | 是 | `boolean` |
| `rgba16floatArrayRenderable` | 否 | `boolean` |
| `rgba32floatArrayRenderable` | 否 | `boolean` |
| `depth32floatSampled` | 否 | `boolean` |
| `rg16floatRenderable` | 否 | `boolean` |

### VERTEX_LAYOUT_ID_DEPTH_MASKED_20

- **类型**: `const`
- **签名**: `8`

### VERTEX_LAYOUT_ID_DEPTH_POS_12

- **类型**: `const`
- **签名**: `7`

### VERTEX_LAYOUT_ID_DYNAMIC_FIRST

- **类型**: `const`
- **签名**: `10`

### VERTEX_LAYOUT_ID_LEGACY_SKINNED_80

- **类型**: `const`
- **签名**: `2`

### VERTEX_LAYOUT_ID_LEGACY_STATIC_48

- **类型**: `const`
- **签名**: `1`

### VERTEX_LAYOUT_ID_SKINNED_DEPTH_24

- **类型**: `const`
- **签名**: `9`

### VERTEX_LAYOUT_ID_SKINNED_PACKED_36

- **类型**: `const`
- **签名**: `5`

### VERTEX_LAYOUT_ID_SKINNED_PACKED_U16_40

- **类型**: `const`
- **签名**: `6`

### VERTEX_LAYOUT_ID_STATIC_PACKED_24

- **类型**: `const`
- **签名**: `3`

### VERTEX_LAYOUT_ID_STATIC_PACKED_COLOR_40

- **类型**: `const`
- **签名**: `4`

### VertexInputValidationLimits

- **类型**: `interface`
- **签名**: `interface VertexInputValidationLimits { maxVertexBuffers?; maxVertexAttributes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxVertexBuffers` | 否 | `number \| undefined` |
| `maxVertexAttributes` | 否 | `number \| undefined` |

### VertexLayoutProjectionTable

- **类型**: `class`
- **签名**: `class VertexLayoutProjectionTable { projectOrRegister(), idForSignature(), signatureForId() }`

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
- **签名**: `interface VfxKernelFeatureHandle { feature; maxParticles; emitterCount; simulationMode; unsupportedDiagnostic; spawn; addEmitter; updateEmitter, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `maxParticles` | 是 | `number` |
| `emitterCount` | 是 | `number` |
| `simulationMode` | 是 | `VfxSimulationMode` |
| `unsupportedDiagnostic` | 是 | `VfxUnsupportedDiagnostic \| undefined` |
| `spawn` | 是 | `(desc: VfxParticleSpawnDesc) => void` |
| `addEmitter` | 是 | `(desc: VfxEmitterDesc) => number` |
| `updateEmitter` | 是 | `(id: number, patch: Partial<VfxEmitterDesc>) => boolean` |
| `removeEmitter` | 是 | `(id: number) => boolean` |
| `setDeltaTime` | 是 | `(dtSeconds: number) => void` |
| `clear` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### VfxKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface VfxKernelFeatureOptions { name?; stage?; hdrFormat?; maxParticles?; gravity?; drag?; blendMode?; supportsCompute?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `maxParticles` | 否 | `number \| undefined` |
| `gravity` | 否 | `readonly [number, number, number] \| undefined` |
| `drag` | 否 | `number \| undefined` |
| `blendMode` | 否 | `'alpha' \| 'additive' \| undefined` |
| `supportsCompute` | 否 | `boolean \| undefined` |
| `cpuFallback` | 否 | `boolean \| undefined` |
| `depthFormat` | 否 | `GPUTextureFormat \| undefined` |
| `sampleCount` | 否 | `1 \| 4 \| undefined` |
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

### VfxSimulationMode

- **类型**: `type`
- **签名**: `type VfxSimulationMode = 'gpu-compute' | 'cpu-vertex' | 'unsupported'`

### VfxUnsupportedDiagnostic

- **类型**: `interface`
- **签名**: `interface VfxUnsupportedDiagnostic { code; capability; feature; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'kernel-capability-unsupported'` |
| `capability` | 是 | `'compute'` |
| `feature` | 是 | `string` |
| `reason` | 是 | `string` |

### VIEW_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `2048`

### VIEW_UNIFORM_CLIP_PLANES_EXT_FLOAT_OFFSET

- **类型**: `const`
- **签名**: `480`

### VIEW_UNIFORM_FLOATS

- **类型**: `const`
- **签名**: `512`

### VIEW_UNIFORM_FRAME_TIME_VIEWPORT_FLOAT_OFFSET

- **类型**: `const`
- **签名**: `500`

### VIEW_UNIFORM_SLOT_STRIDE

- **类型**: `const`
- **签名**: `2048`

### VIEW_UNIFORM_SUBSURFACE_PROFILE_META_U32_OFFSET

- **类型**: `const`
- **签名**: `508`

### VIEW_UNIFORM_SURFACE_MIP_BIAS_VEC_FLOAT_OFFSET

- **类型**: `const`
- **签名**: `496`

### VIEW_UNIFORM_TRANSLATED_WORLD_ORIGIN_FLOAT_OFFSET

- **类型**: `const`
- **签名**: `504`

### VISIBLE_SURFACE_PREV_OBJ_BYTES

- **类型**: `const`
- **签名**: `number`

### VISIBLE_SURFACE_PREV_OBJ_FLOATS

- **类型**: `const`
- **签名**: `28`
- **说明**: 112 bytes/candidate: prev_world (64B) + bounds_min (16B) + bounds_max (16B) + temporal_meta (16B).

### VISIBLE_SURFACE_TEMPORAL_VIEW_BYTES

- **类型**: `const`
- **签名**: `number`

### VISIBLE_SURFACE_TEMPORAL_VIEW_FLOATS

- **类型**: `const`
- **签名**: `36`
- **说明**: 144 bytes: curr_vp (64B) + prev_vp (64B) + temporal_projection (16B).

### VOLUME_FROXEL_PACKING_Z

- **类型**: `const`
- **签名**: `4`

### VOLUME_MEMBER_FLOATS

- **类型**: `const`
- **签名**: `number`

### VOLUME_SET_BYTES

- **类型**: `const`
- **签名**: `number`

### VOLUME_SET_FLOATS

- **类型**: `const`
- **签名**: `number`

### VOLUME_VIEW_UBO_FLOATS

- **类型**: `const`
- **签名**: `356`

### WasmWgpuDeviceLostInfo

- **类型**: `interface`
- **签名**: `interface WasmWgpuDeviceLostInfo { reason; message }`
- **说明**: Why an owning kernel's device stopped working.

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `string` |
| `message` | 是 | `string` |

### WasmWgpuKernelCanvas

- **类型**: `type`
- **签名**: `type WasmWgpuKernelCanvas = HTMLCanvasElement | OffscreenCanvas | HostWebGl2Canvas`
- **说明**: What a device-owning kernel can present to itself.

### WasmWgpuKernelModule

- **类型**: `interface`
- **签名**: `interface WasmWgpuKernelModule { kernelWasmMemory; createWasmWgpuKernelForCanvas? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kernelWasmMemory` | 是 | `() => WebAssembly.Memory` |
| `createWasmWgpuKernelForCanvas` | 否 | `( canvas: WasmWgpuKernelCanvas \| null, backend: 'webgpu' \| 'webgl2', onDeviceLost: (reason: string,…` |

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
- **签名**: `class WasmWgpuRenderKernel { setPreViewTranslation(), setObjectWorldOriginF64(), removeObjectWorldOriginF64(), onDeviceError(), createForCanvas(), createCaptureTwin(), bindHostSurface(), watchWebGl2ContextLoss() }`

### WATER_ADVANCED_WAVE_FLOATS

- **类型**: `const`
- **签名**: `5`
- **说明**: Numbers per wave in `WaterAdvancedBody.waves`.

### WATER_UNDERWATER_SHADER_AUTHORITY

- **类型**: `const`
- **签名**: `"forgeax_material::water_underwater"`
- **说明**: Canonical WGSL module path in `@forgeax/engine-shader` serving as underwater post-process authority.

### WaterAdvancedBody

- **类型**: `interface`
- **签名**: `interface WaterAdvancedBody { level; waveAmplitude; boundsMinXZ; boundsMaxXZ; waves?; waveCount?; flowXZ?; immersionDepthM? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `number` |
| `waveAmplitude` | 是 | `number` |
| `boundsMinXZ` | 是 | `readonly [number, number]` |
| `boundsMaxXZ` | 是 | `readonly [number, number]` |
| `waves` | 否 | `ArrayLike<number> \| undefined` |
| `waveCount` | 否 | `number \| undefined` |
| `flowXZ` | 否 | `readonly [number, number] \| undefined` |
| `immersionDepthM` | 否 | `number \| undefined` |

### WaterAdvancedKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface WaterAdvancedKernelFeatureHandle { feature; featureName; setParams; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `setParams` | 是 | `(params: WaterAdvancedRuntimeParams) => void` |
| `dispose` | 是 | `() => void` |

### WaterAdvancedKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface WaterAdvancedKernelFeatureOptions { name?; passName?; stage?; hdrFormat?; supportsMsaaDepth?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `passName` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `supportsMsaaDepth` | 否 | `boolean \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### WaterAdvancedRuntimeParams

- **类型**: `interface`
- **签名**: `interface WaterAdvancedRuntimeParams { active; bodies; absorptionRgb?; scatterColor?; ambientColor?; fogPerM?; bandColor?; blendWeight?, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `bodies` | 是 | `readonly WaterAdvancedBody[]` |
| `absorptionRgb` | 否 | `readonly [number, number, number] \| undefined` |
| `scatterColor` | 否 | `readonly [number, number, number] \| undefined` |
| `ambientColor` | 否 | `readonly [number, number, number] \| undefined` |
| `fogPerM` | 否 | `number \| undefined` |
| `bandColor` | 否 | `readonly [number, number, number] \| undefined` |
| `blendWeight` | 否 | `number \| undefined` |
| `wetRadiusM` | 否 | `number \| undefined` |
| `wetHardness` | 否 | `number \| undefined` |
| `nearPlaneM` | 否 | `number \| undefined` |
| `wetAlphaM` | 否 | `number \| undefined` |
| `causticsIntensity` | 否 | `number \| undefined` |
| `foamIntensity` | 否 | `number \| undefined` |
| `meniscusBand` | 否 | `number \| undefined` |
| `phaseG` | 否 | `number \| undefined` |
| `maximumDistanceM` | 否 | `number \| undefined` |
| `sunDirection` | 否 | `readonly [number, number, number] \| undefined` |
| `aboveWaterSurfaceHandled` | 否 | `boolean \| undefined` |

### WAVE_E_TIER1_SCALAR_FLOATS

- **类型**: `const`
- **签名**: `40`

### WGSL_DECAL_PROJECT_DEFERRED_COMPACT

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred compact `standard-gbuffer/4` (`r32uint`) `decal-project` (`fs_main`).

### WGSL_DECAL_PROJECT_DEFERRED_FULL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred full `standard-gbuffer/2` (`rg32uint`) `decal-project` (`fs_main`).

### WGSL_DECAL_PROJECT_DEPTH

- **类型**: `const`
- **签名**: `string`
- **说明**: Pre-opaque Forward Route B `decal-project` (`fs_depth`), reconstructing position + normal from `sceneDepth`.

### WGSL_FORWARD_DEPTH_POSITION_ONLY

- **类型**: `const`
- **签名**: `string`

### WGSL_FORWARD_DEPTH_PREPASS_MASKED

- **类型**: `const`
- **签名**: `string`

### WGSL_FORWARD_DEPTH_PREPASS_MASKED_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_FORWARD_DIRECTIONAL_SHADOW_ROUTE_A

- **类型**: `const`
- **签名**: `string`

### WGSL_FORWARD_SCREEN_SHADOW_RECEIVER

- **类型**: `const`
- **签名**: `string`

### WGSL_FORWARD_SHADOW_PROJECTION

- **类型**: `const`
- **签名**: `string`

### WGSL_GBUFFER_HZB_DOWNSAMPLE

- **类型**: `const`
- **签名**: `string`

### WGSL_GBUFFER_HZB_MIP0

- **类型**: `const`
- **签名**: `string`

### WGSL_GBUFFER_OCCLUSION_CULL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_DEPTH

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_NORMAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_UNLIT_PRIMITIVE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_BLOOM_BLUR_H

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_BLOOM_BLUR_V

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_BLOOM_EXTRACT_H

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_BLOOM_PREFILTER

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative Karis-weighted 13-tap Bloom prefilter with `bloomSmoothWidth` soft-knee threshold and `rg11b10ufloat` round-to-nearest-even (`bloomAttachmentColor`).

### WGSL_KERNEL_DEBUG_LINES

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_NO_PRIM_ID

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_UNTEXTURED_NO_PRIM_ID

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_UNTEXTURED_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_ENV_BACKGROUND

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_ENV_BACKGROUND_CUBE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_FXAA

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_DEPTH

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_TILE_CLEAR

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SKYBOX

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_TONEMAP_OUTPUT

- **类型**: `const`
- **签名**: `string`
- **说明**: Multi-curve Output Transform composed directly from `@forgeax/engine-shader` `standard-output-v2.wgsl`.

### WGSL_KERNEL_UI_LAYER_OVERLAY

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UI_OVERLAY

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UI_OVERLAY_STRAIGHT

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_PBR

- **类型**: `const`
- **签名**: `string`

### wgslEnablesRayQuery

- **类型**: `function`
- **签名**: `(code: string) => boolean`

### writeScreenAoCameraMatrices

- **类型**: `function`
- **签名**: `(out: Float32Array, frame: KernelStandardPipelineFrame, width: number, height: number, invProjScratch: Float32Array, hzbMipLevelCount?: number) => void`
- **说明**: Packs `ScreenSsaoUniform` camera matrices (`view`, `projection`, `inverseProjection`) and `sourceExtent` (`[width, height, hzbMipCount, 0]`) safely for finite and infinite Reverse-Z.
