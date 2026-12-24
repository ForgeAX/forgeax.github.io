# @forgeax/engine/shader/kernel-srp

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 2705 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/shader/kernel-srp';
```

## 导出符号

### addAnalyticFogPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: AddAnalyticFogPassInput) => Result<void, KernelError>`

### AddAnalyticFogPassInput

- **类型**: `interface`
- **签名**: `interface AddAnalyticFogPassInput { targets?; shaders; color; resolveTarget?; depth; sampleCount?; when?; passName? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `targets` | 否 | `KernelPipelineTargets \| undefined` |
| `shaders` | 是 | `OpaqueFogShaderCache` |
| `color` | 是 | `KernelGraphTextureHandle` |
| `resolveTarget` | 否 | `KernelGraphTextureHandle \| undefined` |
| `depth` | 是 | `KernelGraphTextureHandle` |
| `sampleCount` | 否 | `1 \| 4 \| undefined` |
| `when` | 否 | `((frame: KernelStandardPipelineFrame) => boolean) \| undefined` |
| `passName` | 否 | `string \| undefined` |

### addBackgroundTexturePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, hdrColor: KernelGraphTextureHandle, directOutput: boolean, options?: { readonly resolveTarget?: KernelGraphTextureHandle | undefin…`

### addBarrelDistortionPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, src: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat) => Result<KernelGraphTextureHandle, KernelError>`

### addClusterLodDebugRasterPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, mainDepth: KernelGraphTextureHandle, renderScale?: number) => Result<KernelGraphTextureHandle, KernelError>`

### addClusterLodSelectPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>) => Result<void, KernelError>`

### addContactShadowMaskPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, screenDepth: KernelGraphTextureHandle, contactMask: KernelGraphTextureHandle, compositeOnly?: boolean) => Result<void, KernelError>`

### addDebugAndUiOverlayPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: Pick<KernelStandardGraphTopology, "hasDebugLines" | "hasUiOverlay" | "nativeUi">, debugColorTarget: KernelGraphTextureHa…`

### addDeferredForwardOpaquePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, hdrColor: KernelGraphTextureHandle, mainDepth: KernelGraphTextureHandle, shadowDepth: KernelGraphTextureHandle | undefined, hasSte…`

### addDeferredGBufferPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, hdrColor: KernelGraphTextureHandle, mainDepth: KernelGraphTextureHandle, dgbuf: DeferredGBufferTargets, hasSkybox: boolean, hasSte…`

### addDeferredLightingPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, hdrColor: KernelGraphTextureHandle, mainDepth: KernelGraphTextureHandle, shadowDepth: KernelGraphTextureHandle | undefined, dgbuf:…`

### addDeferredSceneDataPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, mainDepth: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat, hasStencil: boolean, existingTemporal?: KernelGraphTextureHandle…`

### addDepthResolvePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, sourceDepth: KernelGraphTextureHandle, dstDepth: KernelGraphTextureHandle, passName?: string, isMsaa?: boolean, options?: { readon…`

### addDirectMergedScenePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, allocated: StandardGraphTargets, isMsaa: boolean) => Result<void, KernelError>`

### addForwardDepthPrepass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, mainDepth: KernelGraphTextureHandle, _hasStencil: boolean, usePositionOnly?: boolean, compositeOnly?: boolean) => Result<void, Ker…`

### addForwardDirectionalShadowRouteAPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: ForwardDirectionalShadowRouteAPassInput) => Result<KernelGraphTextureHandle, KernelError>`
- **说明**: Installs the authoritative Route A `forward-directional-shadow` pass into `builder`.

### addForwardScreenData

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: ForwardScreenDataInput) => Result<ForwardScreenDataResult, KernelError>`
- **说明**: Installs the authoritative Route B pre-opaque `forward-screen-data` pass chain into `builder` (`forward-screen-neutral` -> optional `forward-contact-shadow` `r8unorm` -> `forward-screen-compose` 2x2 `

### addForwardScreenShadowOpaquePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, colorTargets: readonly KernelGraphTextureHandle[], resolveTargets: readonly KernelGraphTextureHandle[] | undefined, mainDepth: Ker…`

### addForwardScreenShadowProjectionPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, mainDepth: KernelGraphTextureHandle, shadowDepth: KernelGraphTextureHandle | undefined, forwardShadowMask: KernelGraphTextureHandl…`

### addForwardScreenSurfacePhase

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: ForwardScreenSurfacePhaseInput) => Result<KernelGraphTextureHandle | undefined, KernelError>`
- **说明**: Emits the pre-opaque Fused Forward Screen Pass (`#5368`) for Route A or Route B, strictly honoring Wave A's `compositeOnly` / `hasExternalDepthTarget` guards.

### addGBufferPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, gbuf: StandardGBufferTargets, compact?: boolean, depthAlreadySeeded?: boolean, decalAtlas?: KernelGraphTextureHandle) => Result<vo…`

### addGeometryRoutingDebugPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, mainDepth: KernelGraphTextureHandle, renderScale?: number) => Result<KernelGraphTextureHandle, KernelError>`

### addHalfSceneDownsamplePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcHdr: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat, surfaceWidth: number, surfaceHeight: number) => Result<KernelGraphT…`

### addHwrtDirectionalShadowPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, screenDepth: KernelGraphTextureHandle, contactMask: KernelGraphTextureHandle, sizeDesc?: { readonly width?: number; readonly heigh…`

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
- **说明**: Installs the full deferred HZB SSR pipeline onto `KernelRenderGraph` (compute OR WebGL2 `PORTABLE_FRAGMENT` fallback), supporting compact `standard-gbuffer/4` (`gbuffer-b` at `binding(14)` and `bindin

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
- **签名**: `interface AddKernelPreOpaqueScreenSsaoOptions { hzbEncoding?; resolutionScale?; mainDepth; hzb; destination; width; height; shaders, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hzbEncoding` | 否 | `ForwardSsaoHzbEncoding \| undefined` |
| `resolutionScale` | 否 | `number \| undefined` |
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

### addLensFlarePasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, halfScene: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat, bloomAccum: KernelGraphTextureHandle | undefined, surfaceWidth: …`

### addLinearFxaaPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, src: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat) => Result<KernelGraphTextureHandle, KernelError>`

### addLocalExposurePasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<Frame>, topology: KernelStandardGraphTopology, targets: MutableKernelPipelineTargets, half: Texture) => Result<{ scene: Texture; bloom: Texture; }, KernelError>`

### addMotionBlurPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, targets: MutableKernelPipelineTargets, mainDepth: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat, useMsaaDepth?: boolean, s…`

### addOpaqueFogPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: AddOpaqueFogPassesInput) => Result<void, KernelError>`
- **说明**: Adds the dedicated post-opaque, pre-cloud/pre-transparent opaque fog pass: - Full Atmosphere active -> `'atmosphere-opaque-composition'` (`atmosphere-compose.wgsl`: fast aerial 1-draw `one + src-alpha

### AddOpaqueFogPassesInput

- **类型**: `interface`
- **签名**: `interface AddOpaqueFogPassesInput { shaders; color; resolveTarget?; depth; sampleCount?; atmosphere?; analyticFog?; targets?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shaders` | 是 | `OpaqueFogShaderCache` |
| `color` | 是 | `KernelGraphTextureHandle` |
| `resolveTarget` | 否 | `KernelGraphTextureHandle \| undefined` |
| `depth` | 是 | `KernelGraphTextureHandle` |
| `sampleCount` | 否 | `1 \| 4 \| undefined` |
| `atmosphere` | 否 | `KernelGraphAtmosphereBundle \| undefined` |
| `analyticFog` | 否 | `boolean \| undefined` |
| `targets` | 否 | `KernelPipelineTargets \| undefined` |
| `when` | 否 | `((frame: KernelStandardPipelineFrame) => boolean) \| undefined` |

### addOpaqueScenePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, colorTargets: readonly KernelGraphTextureHandle[], resolveTargets: readonly KernelGraphTextureHandle[] | undefined, _keepMsaaStore…`

### AddOpaqueScenePassExtraOptions

- **类型**: `interface`
- **签名**: `interface AddOpaqueScenePassExtraOptions { passName?; spotShadowDepth?; pointShadowDepth?; explicitQueueRange?; forceLoadColor?; forceLoadDepth?; fogSplitFilter? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passName` | 否 | `string \| undefined` |
| `spotShadowDepth` | 否 | `KernelGraphTextureHandle \| undefined` |
| `pointShadowDepth` | 否 | `KernelGraphTextureHandle \| undefined` |
| `explicitQueueRange` | 否 | `readonly [number, number] \| undefined` |
| `forceLoadColor` | 否 | `boolean \| undefined` |
| `forceLoadDepth` | 否 | `boolean \| undefined` |
| `fogSplitFilter` | 否 | `OpaqueFogSplitFilter \| undefined` |

### addOutputEncodingPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcLinearLdr: KernelGraphTextureHandle, dstOutput: KernelGraphTextureHandle) => Result<void, KernelError>`

### addPlanarDepthPrefilterPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcColor: KernelGraphTextureHandle, srcDepth: KernelGraphTextureHandle, dstOutput: KernelGraphTextureHandle, passName?: string) =>…`

### addPostSceneColorHalfPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcHdr: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat, surfaceWidth: number, surfaceHeight: number, passName?: string, tar…`
- **说明**: Single shared post-temporal / post-motion-blur half-resolution scene-color downsample pass backed by `POST_SCENE_COLOR_HALF_WGSL` (4-texel `textureLoad` clamped box filter, `hdrFormat`-aware).

### addPresentBlitPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcLdr: KernelGraphTextureHandle, dstOutput: KernelGraphTextureHandle, passName?: string) => Result<void, KernelError>`

### addScDirectLightingGraphPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, ctx: ScDirectPassContext) => Result<void, KernelError>`

### addSkyboxPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, hdrColor: KernelGraphTextureHandle, directOutput: boolean, options?: { readonly resolveTarget?: KernelGraphTextureHandle | undefin…`

### addSparseRcGraphPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, ctx: SparseRcPassContext) => Result<void, KernelError>`

### addSsrSceneColorHistoryPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcColor: KernelGraphTextureHandle, dstHistory: KernelGraphTextureHandle) => Result<void, KernelError>`

### addStandardBloomV2Passes

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, targets: MutableKernelPipelineTargets, postHalfColor: KernelGraphTextureHandle | undefined)…`
- **说明**: Quality-tiered Bloom pyramid (`[bloom-prefilter]` -> `bloom-downsample` / `bloom-downsample-1..N-1` -> `bloom-horizontal-(N-1)..0` + `bloom-vertical-(N-1)..0`), consuming shared `post-scene-color-half

### addStandardOitCompositePass

- **类型**: `function`
- **签名**: `<Frame = KernelStandardPipelineFrame>(builder: KernelRenderGraphBuilderLike<Frame>, input: StandardOitCompositePassInput<Frame>) => Result<void, KernelError>`
- **说明**: Adds the `standard-oit-composite` raster pass consuming resolved `oit-accum` + `oit-weight` targets produced by `standard-oit-accumulate` and blending premultiplied-over onto `targetColor`.

### addStandardOitPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: AddStandardOitPassesInput) => Result<OitGraphTargets, KernelError>`
- **说明**: Emits `standard-oit-accumulate` + `standard-oit-composite` for real ECS PBR WBOIT (#5418).

### AddStandardOitPassesInput

- **类型**: `interface`
- **签名**: `interface AddStandardOitPassesInput { topology; targets; targetColor; resolveColor?; depthHandle; depthHasStencil; shadowDepth?; spotShadowDepth?, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `topology` | 是 | `KernelStandardGraphTopology` |
| `targets` | 是 | `MutableKernelPipelineTargets` |
| `targetColor` | 是 | `KernelGraphTextureHandle` |
| `resolveColor` | 否 | `KernelGraphTextureHandle \| undefined` |
| `depthHandle` | 是 | `KernelGraphTextureHandle` |
| `depthHasStencil` | 是 | `boolean` |
| `shadowDepth` | 否 | `KernelGraphTextureHandle \| undefined` |
| `spotShadowDepth` | 否 | `KernelGraphTextureHandle \| undefined` |
| `pointShadowDepth` | 否 | `KernelGraphTextureHandle \| undefined` |
| `contactMask` | 否 | `KernelGraphTextureHandle \| undefined` |
| `forwardHzb` | 否 | `KernelGraphTextureHandle \| undefined` |
| `forwardSsaoMask` | 否 | `KernelGraphTextureHandle \| undefined` |
| `ssrHistoryRead` | 否 | `KernelGraphTextureHandle \| undefined` |
| `lumenHzb` | 否 | `KernelGraphTextureHandle \| undefined` |
| `lumenSsrBackdrop` | 否 | `KernelGraphTextureHandle \| undefined` |
| `lumenTranslucencyGi` | 否 | `KernelGraphTextureHandle \| undefined` |
| `prepareFallbackOit` | 否 | `( frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, draws: readonly KernelUniform…` |

### addStandardOpaqueFogAndUnfoggedPhase

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], targets: MutableKern…`
- **说明**: Emits dedicated post-opaque, pre-cloud/pre-transparent opaque fog (`addOpaqueFogPasses`) and optional Forward `main-unfogged` split pass (`forwardOpaqueFogSplit`).

### addStandardOutputV2Phase

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], allocated: StandardG…`

### addStandardTypedShadowPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, targets: ImportedTypedShadowTargets) => Result<void, KernelError>`
- **说明**: Emits Reverse-Z per-layer raster shadow passes for the 3 typed shadow arrays (`standard-shadow-csm-*`, optional split static CSM cache passes, `standard-shadow-spot-*`, lazy `standard-shadow-point-*`)

### addTonemapGlarePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, passName: string, srcHdr: KernelGraphTextureHandle, glareTex: KernelGraphTextureHandle, dstTarget: KernelGraphTextureHandle, glare…`

### addTransmissionScenePasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, allocated: StandardGraphTargets, transpTargets: readonly KernelGraphTextureHandle[], transp…`

### addTransparentScenePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, colorTargets: readonly KernelGraphTextureHandle[], resolveTargets: readonly KernelGraphTextureHandle[] | undefined, _keepMsaaStore…`

### addUnifiedDepthPrepass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, passName: string, depthTarget: KernelGraphTextureHandle, usePositionOnly?: boolean, compositeOnly?: boolean, occlusionEnabled?: bo…`

### addUnifiedDepthPrepassRetest

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, passName: string, depthTarget: KernelGraphTextureHandle, compositeOnly?: boolean) => Result<void, KernelError>`
- **说明**: Unified Forward depth prepass (replaces `standard-contact-depth`, `standard-scene-surface-center`, and `standard-forward-depth-prepass` with a single-authority writer supporting 1x, 4x MSAA, stencil d

### addVirtualShadowMapDebugViewportPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, destination: KernelGraphTextureHandle, mainDepth: KernelGraphTextureHandle, dgbuf: DeferredGBufferTargets, vsmProjectedShadow: Ker…`

### addVirtualShadowMapDeferredPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, virtualShadowMapEnabled: boolean, mainDepth: KernelGraphTextureHandle, dgbuf: DeferredGBufferTargets, contactMask: KernelGraphText…`

### addVisibilityBufferGBufferPasses

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, hdrColor: KernelGraphTextureHandle, mainDepth: KernelGraphTextureHandle, dgbuf: DeferredGBu…`

### admitStaticShadowAtlas

- **类型**: `function`
- **签名**: `(atlasWidth: number, atlasHeight: number, bytesPerPixel?: number, budgetBytes?: number) => { readonly admitted: boolean; readonly bytes: number; }`
- **说明**: Budget admission for a persistent static shadow depth atlas.

### aliasLegacyFiveSlotMaterialInput

- **类型**: `function`
- **签名**: `(raw: KernelStandardMaterialInput) => KernelStandardMaterialInput`

### allocateOitTargets

- **类型**: `function`
- **签名**: `<Frame = KernelStandardPipelineFrame>(builder: KernelRenderGraphBuilderLike<Frame>, options?: OitGraphTargetOptions) => Result<OitGraphTargets, KernelError>`
- **说明**: Allocates the authoritative 2-target WBOIT pair (`oit-accum`, `oit-weight`) on a render graph, plus 4x MSAA accumulation attachments resolving into the 1x pair when `sampleCount === 4`.

### ANALYTIC_FOG_1X_WGSL

- **类型**: `const`
- **签名**: `string`

### ANALYTIC_FOG_BLEND_STATE

- **类型**: `const`
- **签名**: `GPUBlendState`
- **说明**: Premultiplied alpha blend for standalone `analytic-fog`: `out = fog.rgb + dst.rgb * (1 - fog.a)`.

### ANALYTIC_FOG_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### ANALYTIC_FOG_PASS_NAME

- **类型**: `const`
- **签名**: `"analytic-fog"`

### ANALYTIC_FOG_POST_PROCESS_ID

- **类型**: `const`
- **签名**: `"forgeax.analytic-fog"`

### ANALYTIC_FOG_REVERSE_Z_LINEAR_DEPTH_WGSL

- **类型**: `const`
- **签名**: `string`

### analyzeCustomWgslForVisibilityShading

- **类型**: `function`
- **签名**: `(rawWgsl: string, options?: { readonly entryPoint?: string | undefined; readonly allowTraceableSurfaceUvLowering?: boolean | undefined; }) => AnalyzedCustomWgslEligibility`
- **说明**: Inspects custom surface or fragment WGSL by building its function call graph and verifying reachable functions, stage builtins, `discard`, derivative ops, and traceable UV sampling.

### AnalyzedCustomWgslEligibility

- **类型**: `interface`
- **签名**: `interface AnalyzedCustomWgslEligibility { eligible; derivativePolicy; loweredWgsl?; rejection? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `eligible` | 是 | `boolean` |
| `derivativePolicy` | 是 | `VisibilityDerivativePolicy` |
| `loweredWgsl` | 否 | `string \| undefined` |
| `rejection` | 否 | `VisibilityMaterialRejection \| undefined` |

### AnalyzedSurfaceV1Module

- **类型**: `interface`
- **签名**: `interface AnalyzedSurfaceV1Module { cleanedWgsl; preambleWgsl; hasModule; hasEvaluateSurface; hasDeformVertex; hasFinishSurface; finishReturnsVec4; switches }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cleanedWgsl` | 是 | `string` |
| `preambleWgsl` | 是 | `string` |
| `hasModule` | 是 | `boolean` |
| `hasEvaluateSurface` | 是 | `boolean` |
| `hasDeformVertex` | 是 | `boolean` |
| `hasFinishSurface` | 是 | `boolean` |
| `finishReturnsVec4` | 是 | `boolean` |
| `switches` | 是 | `SurfaceV1PreambleSwitches` |

### analyzeSurfaceV1Module

- **类型**: `function`
- **签名**: `(rawWgsl: string | undefined, shadingModel: KernelShadingModel, explicitSwitches?: SurfaceV1PreambleSwitches) => AnalyzedSurfaceV1Module`

### appendLodChainVelocityDraws

- **类型**: `function`
- **签名**: `(draws: SceneVelocityDrawItem[], lodChain: { readonly allMeshKeys: readonly KernelResourceKey[]; readonly activeMeshKeys: ReadonlySet<KernelResourceKey>; }, scopeKey: (k: KernelResourceKey) => Kernel…`

### applyCustomGroup1Wgsl

- **类型**: `function`
- **签名**: `(bindingsWgsl: string, custom?: Kernel4BglCustomSurfaceOptions) => string`

### applyPassViewportScissor

- **类型**: `function`
- **签名**: `(pass: KernelGraphRasterEncoder, frame: KernelStandardPipelineFrame) => void`

### applyTsrJitterToCamera

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput, frameIndex: number, renderWidth: number, renderHeight: number, renderScale: number, usePrimePeriod?: boolean, out?: TsrCameraJitterScratch) => KernelStandardCamera…`
- **说明**: Applies subpixel Halton(2,3) jitter to a camera's projection & viewProj matrices (preserving `unjitteredViewProj` and `jitterNdc` for TAA, TSR & Lumen HWRT reprojection).

### areVisibilityShadingBinKeysEqual

- **类型**: `function`
- **签名**: `(a: VisibilityShadingBinKey, b: VisibilityShadingBinKey) => boolean`
- **说明**: Exact field-by-field `ShadingBinKey` comparator used after hash bucket lookup so hash collisions never alias incompatible programs, bindings, uniform ranges, parameter versions, or geometry pages.

### assembleVelocityDrawItem

- **类型**: `function`
- **签名**: `(rec: VelocityMeshRecordInput, currModel: Float32Array, prevModel: Float32Array, moved: boolean, affinePoint: boolean, skinDraw: PreparedSkinVelocityDrawLike | undefined, customVel: VelocityCustomSur…`

### assignCustomCardCaptureQueueEntry

- **类型**: `function`
- **签名**: `(list: readonly CustomCardCaptureQueueEntry[], existingQueue: number | undefined, shaderId: ShaderProgramId, allocQueue: () => number | undefined) => { readonly queue: number | undefined; readonly li…`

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

### ATMOSPHERE_EXTINCTION_BLEND_STATE

- **类型**: `const`
- **签名**: `GPUBlendState`
- **说明**: Multiplicative extinction blend for full RGB `atmosphere-opaque-composition` draw 1.

### ATMOSPHERE_EXTRAS_KEY

- **类型**: `const`
- **签名**: `"atmosphere"`

### ATMOSPHERE_FAST_AERIAL_BLEND_STATE

- **类型**: `const`
- **签名**: `GPUBlendState`
- **说明**: Single-draw premultiplied transmittance blend for fast aerial `atmosphere-opaque-composition`.

### ATMOSPHERE_INSCATTER_BLEND_STATE

- **类型**: `const`
- **签名**: `GPUBlendState`
- **说明**: Additive inscatter blend for full RGB `atmosphere-opaque-composition` draw 2.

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

### ATMOSPHERE_OPAQUE_COMPOSITION_PASS_NAME

- **类型**: `const`
- **签名**: `"atmosphere-opaque-composition"`

### ATMOSPHERE_OPAQUE_FOG_HANDLED_EXTRA_KEY

- **类型**: `const`
- **签名**: `"opaque-fog-handled"`

### ATMOSPHERE_SKY_FEATURE_NAME

- **类型**: `const`
- **签名**: `"kernel.atmosphere-sky"`

### AtmosphereCloudSkyCaptureInput

- **类型**: `interface`
- **签名**: `interface AtmosphereCloudSkyCaptureInput { transmittance; distantSkyLight; planetRadiusMeters; atmosphereHeightMeters }`
- **说明**: Pre-opaque atmosphere inputs handed to volumetric clouds when capturing into the SkyLight cubemap.

| 成员 | 必填 | 类型 |
|---|---|---|
| `transmittance` | 是 | `KernelGraphTextureHandle` |
| `distantSkyLight` | 是 | `KernelGraphTextureHandle` |
| `planetRadiusMeters` | 是 | `number` |
| `atmosphereHeightMeters` | 是 | `number` |

### AtmosphereCloudSkyCapturePrepared

- **类型**: `interface`
- **签名**: `interface AtmosphereCloudSkyCapturePrepared { shader; bindings }`
- **说明**: Shader and binding set prepared once per SkyLight cubemap capture for all 6 cube faces.

| 成员 | 必填 | 类型 |
|---|---|---|
| `shader` | 是 | `ShaderProgramId` |
| `bindings` | 是 | `BindingSetId` |

### AtmosphereCloudSkyCaptureSource

- **类型**: `interface`
- **签名**: `interface AtmosphereCloudSkyCaptureSource { getSignature; prepare }`
- **说明**: Optional volumetric-cloud capture hook consumed by the SkyLight cubemap pass (`ibl-cloud-face-*`), mirroring UE 5.9 `ReflectionEnvironmentRealTimeCapture.cpp` (SkyAtmosphere + VolumetricCloud rendered

| 成员 | 必填 | 类型 |
|---|---|---|
| `getSignature` | 是 | `(cameraPosition?: readonly [number, number, number]) => string \| undefined` |
| `prepare` | 是 | `(frame: KernelStandardPipelineFrame, resources: KernelGraphFrameResources, atmos…) => AtmosphereCloudSkyCapturePrepared \| undefined` |

### AtmosphereSkyIblBinding

- **类型**: `interface`
- **签名**: `interface AtmosphereSkyIblBinding { skySh?; textureId; mipCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skySh` | 否 | `Float32Array \| undefined` |
| `textureId` | 是 | `TextureId` |
| `mipCount` | 是 | `number` |

### AtmosphereSkyKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface AtmosphereSkyKernelFeatureHandle { feature; aerialFeature?; iblFeature?; setSunDirection; setParams; getSnapshot?; syncIbl?; setCloudShadowSource, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `aerialFeature` | 否 | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `iblFeature` | 否 | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `setSunDirection` | 是 | `(dir: readonly [number, number, number]) => void` |
| `setParams` | 是 | `(params: AtmosphereSkyRuntimeParams) => void` |
| `getSnapshot` | 否 | `() => AtmosphereSkyRuntimeParams` |
| `syncIbl` | 否 | `(active: boolean, signature: string \| undefined, useSh?: boolean) => { readonly binding: AtmosphereSkyIblBinding \| undefined; re…` |
| `setCloudShadowSource` | 是 | `(source: KernelStandardCloudShadowSource \| undefined) => void` |
| `setCloudSkyCaptureSource` | 否 | `(source: AtmosphereCloudSkyCaptureSource \| undefined) => void` |
| `refreshIblIfCloudChanged` | 否 | `(cameraPosition?: readonly [number, number, number]) => void` |
| `dispose` | 是 | `() => void` |

### AtmosphereSkyKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface AtmosphereSkyKernelFeatureOptions { name?; stage?; aerialStage?; hdrFormat?; supportsCompute?; ownsOpaqueFog?; sunDirection?; sunColor?, … (+27) }`

### AtmosphereSkyRuntimeParams

- **类型**: `type`
- **签名**: `type AtmosphereSkyRuntimeParams = Partial< Omit< AtmosphereSkyKernelFeatureOptions, 'name' | 'stage' | 'hdrFormat' | 'enabled' | 'fastAerialDepth' > >`

### AUTO_EXPOSURE_CANDIDATE_BUFFER_KEY

- **类型**: `const`
- **签名**: `"auto-exposure-candidate"`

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

### BACKGROUND_CUBE_UBO_FLOATS

- **类型**: `const`
- **签名**: `36`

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

### beginSparseRcFrame

- **类型**: `function`
- **签名**: `(state: SparseRcState) => void`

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

### bindAtmosphereTransport

- **类型**: `function`
- **签名**: `(res: KernelGraphFrameResources, b: ReturnType<KernelGraphFrameResources["beginBindingSet"]>, frame: KernelStandardPipelineFrame, fast: boolean, trans: KernelGraphTextureHandle, multi: KernelGraphTex…`
- **说明**: Both graph owners use the same compose entry points and binding contract.

### bindFallbackCustomSurfaceResources

- **类型**: `function`
- **签名**: `(frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, builder: ReturnType<KernelGraphFrameResources["beginBindingSet"]>, draw: KernelUniformFallbackDraw) => void`

### BINDING_KIND_BUFFER

- **类型**: `const`
- **签名**: `3`

### BINDING_KIND_DYNAMIC_TEXTURE

- **类型**: `const`
- **签名**: `1`

### BINDING_KIND_MATERIAL_SLOT

- **类型**: `const`
- **签名**: `38`

### BINDING_KIND_MESH_IB

- **类型**: `const`
- **签名**: `37`

### BINDING_KIND_MESH_VB

- **类型**: `const`
- **签名**: `36`

### BINDING_KIND_SAMPLER

- **类型**: `const`
- **签名**: `4`

### BINDING_KIND_SCENE_BOUNDS

- **类型**: `const`
- **签名**: `9`

### BINDING_KIND_SCENE_INSTANCE_ROWS

- **类型**: `const`
- **签名**: `10`

### BINDING_KIND_SCENE_LIGHT_TREE

- **类型**: `const`
- **签名**: `17`

### BINDING_KIND_SCENE_LIGHTS

- **类型**: `const`
- **签名**: `16`

### BINDING_KIND_SCENE_OBJECTS

- **类型**: `const`
- **签名**: `39`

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

### BINDING_KIND_SCENE_RT_TEX_TABLE

- **类型**: `const`
- **签名**: `18`

### BINDING_KIND_SCENE_RT_TRIANGLES

- **类型**: `const`
- **签名**: `8`

### BINDING_KIND_SCENE_SC_ALBEDO_ATLAS

- **类型**: `const`
- **签名**: `24`

### BINDING_KIND_SCENE_SC_CARD_PAGES

- **类型**: `const`
- **签名**: `21`

### BINDING_KIND_SCENE_SC_CARDS

- **类型**: `const`
- **签名**: `20`

### BINDING_KIND_SCENE_SC_DEPTH_ATLAS

- **类型**: `const`
- **签名**: `23`

### BINDING_KIND_SCENE_SC_DIRECT_ATLAS

- **类型**: `const`
- **签名**: `28`

### BINDING_KIND_SCENE_SC_DIRECT_STORAGE

- **类型**: `const`
- **签名**: `31`

### BINDING_KIND_SCENE_SC_EMISSIVE_ATLAS

- **类型**: `const`
- **签名**: `26`

### BINDING_KIND_SCENE_SC_FINAL_ATLAS

- **类型**: `const`
- **签名**: `30`

### BINDING_KIND_SCENE_SC_FINAL_STORAGE

- **类型**: `const`
- **签名**: `33`

### BINDING_KIND_SCENE_SC_INDIRECT_ATLAS

- **类型**: `const`
- **签名**: `29`

### BINDING_KIND_SCENE_SC_INDIRECT_STORAGE

- **类型**: `const`
- **签名**: `32`

### BINDING_KIND_SCENE_SC_MESH_CARDS

- **类型**: `const`
- **签名**: `19`

### BINDING_KIND_SCENE_SC_NORMAL_ATLAS

- **类型**: `const`
- **签名**: `25`

### BINDING_KIND_SCENE_SC_PAGE_STATE

- **类型**: `const`
- **签名**: `34`

### BINDING_KIND_SCENE_SC_PAGE_TABLE

- **类型**: `const`
- **签名**: `22`

### BINDING_KIND_SCENE_SC_PARAMS

- **类型**: `const`
- **签名**: `27`

### BINDING_KIND_SCENE_SC_TILE_SHADOW_DS

- **类型**: `const`
- **签名**: `35`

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

### bindV2CandidateBuffer

- **类型**: `function`
- **签名**: `(b0: ReturnType<KernelGraphFrameResources["beginBindingSet"]>, frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, ae: AutoExposureCandidateBinding) => void`

### bitsToF32

- **类型**: `function`
- **签名**: `(bits: number) => number`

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
- **签名**: `type BrowserDynamicImageSource = unknown`

### BufferId

- **类型**: `type`
- **签名**: `type BufferId = number & { readonly __kernelBrand: 'BufferId' }`

### buildAsyncExternalReceipt

- **类型**: `function`
- **签名**: `(frameId: number, sceneRevision: number) => FrameSubmitReceipt`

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

### buildBridgeVelocityEntityExtra

- **类型**: `function`
- **签名**: `<TEntry extends { readonly meshHandle: number; readonly materialHandles: readonly number[]; }>(opts: { readonly writeAllStaticVelocity: boolean; readonly emitMaterialClassification?: boolean | undefi…`

### buildClusterLodAssetTierProxy

- **类型**: `function`
- **签名**: `(tables: ClusterLodAssetTables, levelRanges: readonly (readonly [number, number])[], groupLevelZeroBased: boolean) => ClusterLodAssetTierProxy`
- **说明**: Builds an O(1) spatial-error tier proxy once when a Cluster LOD asset is registered.

### buildClusterLodDebugRasterWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterLodDecideWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterLodDirectPullWgsl

- **类型**: `function`
- **签名**: `() => string`
- **说明**: Direct visible-cluster vertex-pulling raster shader (zero 32-bit index copy).

### buildClusterLodDualViewStreamingRequestWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterLodEmitVisibleWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterLodEmitWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterLodFinishWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterLodHierarchy

- **类型**: `function`
- **签名**: `(tables: ClusterLodAssetTables, levelRanges: readonly (readonly [number, number])[]) => ClusterLodHierarchyData`
- **说明**: Builds a flat binary spatial BVH over all potentially-emittable clusters in an asset.

### buildClusterLodHzbCullWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterLodHzbRetestWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterLodInitWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterLodStreamingRequestWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterLodTraverseWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildClusterVisibilityViewportWgsl

- **类型**: `function`
- **签名**: `(clusterTriangles?: boolean) => string`
- **说明**: Fullscreen Cluster LOD & Visibility Buffer debug visualizer WGSL supporting all 9 technical modes: 0 = visibility-triangles 1 = visibility-material-bins 2 = visibility-draw-rows 3 = visibility-overvie

### buildCompactVsOutStructWgsl

- **类型**: `function`
- **签名**: `(cfg?: CompactVsOutConfig) => string`

### buildCompressedSkinningVertexWgsl

- **类型**: `function`
- **签名**: `(jointArrayIdent?: string) => string`

### buildCustomShaderAttachments

- **类型**: `function`
- **签名**: `(options: KernelStandardCustomShaderOptions, isDepthOnly: boolean, hdrFormat: GPUTextureFormat) => Partial<Parameters<KernelAssetApi["registerShaderProgram"]>[0]>`

### buildCustomShaderPipelineOptions

- **类型**: `function`
- **签名**: `(options: KernelStandardCustomShaderOptions) => Partial<Parameters<KernelAssetApi["registerShaderProgram"]>[0]>`

### buildCustomShadowQueueEntry

- **类型**: `function`
- **签名**: `(shaders: ReadonlyMap<KernelResourceKey, CachedCustomShaderRecord>, queue: number, shaderId: ShaderProgramId, depthPrepassShaderId: ShaderProgramId | undefined, screenShadowKey: KernelResourceKey | u…`

### buildFallbackLightingPayload

- **类型**: `function`
- **签名**: `(input: Omit<KernelStandardFrameInput, "objects">) => { readonly fallbackLightDir: readonly [number, number, number]; readonly fallbackLightColorIntensity: readonly [number, number, number, number]; …`

### buildFixedValueCompactShadeWgsl

- **类型**: `function`
- **签名**: `(hdrFormat?: CompactShadeHdrStorageFormat) => string`

### buildFixedValueShadeBindGroupLayout

- **类型**: `function`
- **签名**: `(hdrFormat: CompactShadeHdrStorageFormat) => readonly KernelBindGroupLayoutEntry[]`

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

### buildGeometryRoutingPackWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildGeometryRoutingRasterWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildGtaoApplyWgsl

- **类型**: `function`
- **签名**: `(msaaDepth: boolean) => string`

### buildGtaoDenoiseWgsl

- **类型**: `function`
- **签名**: `(axis: "horizontal" | "vertical") => string`

### buildGtaoHorizonWgsl

- **类型**: `function`
- **签名**: `(msaaDepth: boolean) => string`

### buildKernel4BglCustomCardCaptureWgsl

- **类型**: `function`
- **签名**: `(rawOptions: Kernel4BglCustomSurfaceOptions) => string`
- **说明**: Composes a 4-BGL Lumen Surface Cache Card Capture MRT WGSL program (`albedo`, `normal`, `emissive`) reusing the exact `@group(1)` bindings, vertex deformation, and fragment `evaluate_surface` hook of 

### buildKernel4BglCustomDeferredGbufferWgsl

- **类型**: `function`
- **签名**: `(options: Kernel4BglCustomSurfaceOptions, compact?: boolean, withTemporal?: boolean) => string`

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

### buildKernel4BglCustomSurfaceProgram

- **类型**: `function`
- **签名**: `(options: Kernel4BglCustomSurfaceOptions) => SceneShaderSource`
- **说明**: Composes a custom 4-BGL surface WGSL program sharing the exact View/Scene/Instance bindings, 48-light Cook-Torrance GGX lighting, shadow PCF, HDR IBL, and fog of `WGSL_KERNEL_4BGL_PBR`.

### buildKernel4BglCustomSurfaceWgsl

- **类型**: `function`
- **签名**: `(options: Kernel4BglCustomSurfaceOptions) => string`

### buildKernel4BglPbrOitWgsl

- **类型**: `function`
- **签名**: `(options?: Kernel4BglPbrOitOptions) => string`
- **说明**: Builds a real ECS 4-BGL PBR WBOIT shader publishing BOTH `@fragment fn fs_oit` (straight over) and `@fragment fn fs_oit_premultiplied` (premultiplied over) returning `OitOutput`.

### buildKernel4BglPbrProgram

- **类型**: `function`
- **签名**: `(options?: Kernel4BglPbrOptions) => SceneShaderSource`
- **说明**: Parameterized 4-BGL PBR shader builder for capability-gated variants (Route A/B, no-point-shadow, manual LTC, unfogged).

### buildKernel4BglPbrWgsl

- **类型**: `function`
- **签名**: `(options?: Kernel4BglPbrOptions) => string`

### buildKernelDeferredLightingWgsl

- **类型**: `function`
- **签名**: `(options?: KernelDeferredLightingOptions) => string`
- **说明**: Builds the authoritative Deferred Lighting WGSL shader aligned with `packages/shader/src/standard-deferred-lighting.wgsl` and Wave A/B/C/D contracts.

### buildKernelDepthPyramidPlan

- **类型**: `function`
- **签名**: `(width: number, height: number, options?: { readonly paddedView?: boolean; readonly mipLevelLimit?: number; }) => KernelDepthPyramidPlan`
- **说明**: Derives the HZB pyramid extent and mip chain for a view of `width x height`.

### buildKernelTextureDesc

- **类型**: `function`
- **签名**: `(input: KernelStandardTextureInput, cfg: ReturnType<typeof resolveTextureUploadConfig>, updateTextureId: TextureId | undefined) => KernelTextureDesc`

### buildKernelUnbiasedShadowCullWgsl

- **类型**: `function`
- **签名**: `(skinned: boolean, alphaMap: boolean) => string`
- **说明**: Texture-only caster used by the Three adapter when shadow culling differs from surface culling.

### buildKernelUniformCustomSurfaceWgsl

- **类型**: `function`
- **签名**: `(options: { readonly spec: KernelUniformFallbackSurfaceSpec; readonly skinned: boolean; readonly ltcManualBilinear: boolean; readonly featureFlags: number; readonly routeB: boolean; }) => string`

### buildKernelUniformPbrOitWgsl

- **类型**: `function`
- **签名**: `(options?: KernelUniformPbrOitOptions) => string`
- **说明**: Builds a WebGL2 Uniform-Buffer PBR or Unlit WBOIT shader publishing BOTH `fs_oit` and `fs_oit_premultiplied` returning `OitOutput`.

### buildKernelUniformPbrWgsl

- **类型**: `function`
- **签名**: `(options?: KernelUniformPbrOptions) => string`
- **说明**: Uniform-buffer 3D PBR shader requiring zero storage buffers (WebGL2 WASM & GLES 3.2): - Reverse-Z 2-typed-array shadows (`t_shadow_csm`, `t_shadow_spot`) with GLES manual compare & `-viewZ` CSM select

### buildLazyDeferredGbufferQueueEntry

- **类型**: `function`
- **签名**: `(shaders: Map<KernelResourceKey, CachedCustomShaderRecord>, registerLazy: (key: KernelResourceKey, code: string, options: KernelStandardCustomShaderOptions) => void, queue: number, shaderKey: KernelR…`

### buildMainClusterLodViewInput

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput, width: number, height: number, cfg: ResolvedClusterLodConfig) => ClusterLodViewInput`

### buildMaterialBinClearWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildMaterialBinCountWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildMaterialBinReserveWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildMaterialBinScatterWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildMaterialsByIdMap

- **类型**: `function`
- **签名**: `(materialsByKey: ReadonlyMap<KernelResourceKey, CachedMaterialRecord>, out: Map<MaterialId, CachedMaterialRecord>) => Map<MaterialId, CachedMaterialRecord>`

### buildOrthographicGroupErrors

- **类型**: `function`
- **签名**: `(tables: ClusterLodAssetTables, levelRanges: readonly (readonly [number, number])[]) => Float32Array`
- **说明**: Orthographic projected edge scale is one for every group in an instance.

### buildPlanarExtraBindings

- **类型**: `function`
- **签名**: `(rec: FrameRecorder, capHasShadow: boolean, cachedShadowTextureId: TextureOrTempId | undefined, envCubeTextureId: TextureOrTempId | undefined) => BindingSetId | 0`

### buildPreOpaqueAtmosphereBackgroundWgsl

- **类型**: `function`
- **签名**: `(source?: string) => string`

### buildSnappedCascadeOrthoVp

- **类型**: `function`
- **签名**: `(center: readonly [number, number, number], radius: number, dir: readonly [number, number, number], up: readonly [number, number, number], pullback: number, tileDim: number, viewScratch: Float32Array…`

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

### buildStandardTopologyKey

- **类型**: `function`
- **签名**: `(input: Omit<KernelStandardFrameInput, "objects">, base: StandardTopologyBaseInput, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[]) => { readonly topology: KernelStandardGraphT…`

### buildStandardVertexWgsl

- **类型**: `function`
- **签名**: `(skinned: boolean, custom?: Kernel4BglCustomSurfaceOptions, opaqueInputs?: { readonly uv: boolean; readonly gradient: boolean; }) => string`

### buildStreamingSnapshotMaterialFallback

- **类型**: `function`
- **签名**: `(args: { readonly materialSlots: readonly number[]; readonly pubClusters: readonly { readonly sourceClusterId: number; readonly producer: number; readonly consumer: number; readonly firstIndex: numbe…`
- **说明**: rebuilds per-material `fallbackIndices` and `fallbackSubmeshes` for a streamed snapshot's active cluster subset so single-instance overflow fallback draws exact material sections.

### buildTangentFrame32VertexDecodeWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildTier1CustomMaterialLayout

- **类型**: `function`
- **签名**: `(activeSlots: readonly number[], maxSampledTexturesPerStage?: number, reservedStageTextures?: number) => readonly KernelCustomMaterialLayoutEntry[]`

### buildTsrFeatureFlagsMask

- **类型**: `function`
- **签名**: `(leanTemporal: boolean, reprojectionFieldEnabled: boolean, useCompute: boolean, thinGeometryEnabled: boolean, pixelAnimationClampEnabled: boolean) => number`
- **说明**: Explicit producer/consumer boundary for the three independent spatial/temporal coverage and occlusion streams around TSR: 1.

### buildUniformCustomSurfaceBindGroupLayouts

- **类型**: `function`
- **签名**: `(mode: "standard" | "skinned", float16Filterable: boolean, featureFlags: number, spec: KernelUniformFallbackSurfaceSpec) => readonly (readonly KernelBindGroupLayoutEntry[])[]`

### buildUniformPbrBindGroupLayouts

- **类型**: `function`
- **签名**: `(mode: "standard" | "skinned" | "instanced", float16Filterable?: boolean, featureFlags?: number, textureMask?: number) => readonly (readonly KernelBindGroupLayoutEntry[])[]`

### buildVisibilityBarycentricDerivativesWgsl

- **类型**: `function`
- **签名**: `(options?: VisibilitySurfaceReconstructionWgslOptions) => string`
- **说明**: Emits the complete WGSL surface reconstruction, perspective barycentric quotient-rule differentiation, and explicit-gradient sampling helper library for compute shading.

### buildVisibilityCompactShadeProgram

- **类型**: `function`
- **签名**: `(input: CompactShadeShaderBuildInput) => CompactShadeProgramBuildResult`
- **说明**: Builds a single-source Visibility Buffer Compact GBuffer compute shader (`@workgroup_size(64)`) after verifying compile-time material eligibility.

### buildVisibilityRasterManualIndexWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVisibilityRasterPrimitiveIndexWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmAllocatePagesWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmClearDirtySlotsWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmCopyProjectedShadowWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmCullClustersEmitWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmCullRegularCastersWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmDebugViewportWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmDirectionalProjectionWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmFinishClustersWindowWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmMarkPagesWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmPrepareAndInvalidateWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmRasterMaskedWgsl

- **类型**: `function`
- **签名**: `() => string`

### buildVsmRasterOpaqueWgsl

- **类型**: `function`
- **签名**: `(cluster?: boolean) => string`

### BuiltCompactShadeProgram

- **类型**: `interface`
- **签名**: `interface BuiltCompactShadeProgram { wgsl; entryPoint; workgroupSize; tier; programKey; derivativePolicy; includeIndexBuffer; hdrStorageFormat, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wgsl` | 是 | `string` |
| `entryPoint` | 是 | `string` |
| `workgroupSize` | 是 | `64` |
| `tier` | 是 | `0 \| 1` |
| `programKey` | 是 | `StandardMaterialProgramKey` |
| `derivativePolicy` | 是 | `VisibilityDerivativePolicy` |
| `includeIndexBuffer` | 是 | `boolean` |
| `hdrStorageFormat` | 是 | `CompactShadeHdrStorageFormat` |
| `totalUboFloats` | 是 | `number` |
| `extraVec4Count` | 是 | `number` |
| `activeSlots` | 是 | `readonly number[]` |
| `bindings` | 是 | `readonly CompactShadeBindingEntry[]` |
| `requiredLimits` | 是 | `VisibilityRequiredStageLimits` |

### BuiltinResources

- **类型**: `class`
- **签名**: `class BuiltinResources { create(), take(), shader(), scene(), fullscreen() }`

### BuiltStandardMaterial4BglProgram

- **类型**: `interface`
- **签名**: `interface BuiltStandardMaterial4BglProgram { source; wgsl; tier; pass; programKey; layoutFamilyId; customMaterialLayout; kernelCustomMaterialLayout, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `SceneShaderSource` |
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

### CachedCustomShaderRecord

- **类型**: `interface`
- **签名**: `interface CachedCustomShaderRecord { source?; compiledShaderId?; code; options }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 否 | `SceneShaderSource` |
| `compiledShaderId` | 否 | `ShaderProgramId \| undefined` |
| `code` | 是 | `string` |
| `options` | 是 | `KernelStandardCustomShaderOptions` |

### CachedDepthTextureSlot

- **类型**: `class`
- **签名**: `class CachedDepthTextureSlot { ensure(), destroy(), reset() }`
- **说明**: Manages a persistent resized auxiliary render-attachment texture slot.

### CachedMaterialRecord

- **类型**: `interface`
- **签名**: `interface CachedMaterialRecord { uniformStandardOnly?; standardParent?; materialId; revision?; skinnedMaterialId?; skinnedQueue?; skinnedHasCustomShadow?; clipCapMaterialId?, … (+21) }`
- **说明**: Each record is one instance.

| 成员 | 必填 | 类型 |
|---|---|---|
| `uniformStandardOnly` | 否 | `boolean \| undefined` |
| `standardParent` | 否 | `StandardMaterialParent \| undefined` |
| `materialId` | 是 | `MaterialId` |
| `revision` | 否 | `number \| undefined` |
| `skinnedMaterialId` | 否 | `MaterialId \| undefined` |
| `skinnedQueue` | 否 | `number \| undefined` |
| `skinnedHasCustomShadow` | 否 | `boolean \| undefined` |
| `clipCapMaterialId` | 否 | `MaterialId \| undefined` |
| `clipCapSkinnedMaterialId` | 否 | `MaterialId \| undefined` |
| `input` | 是 | `KernelStandardMaterialInput` |
| `params` | 是 | `Float32Array` |
| `transparent` | 是 | `boolean` |
| `masked` | 是 | `boolean` |
| `canDiscard` | 是 | `boolean` |
| `unlit` | 是 | `boolean` |
| `skinned` | 是 | `boolean` |
| `queue` | 是 | `number` |
| `baseColor` | 是 | `[number, number, number, number]` |
| `emissive` | 是 | `[number, number, number]` |
| `roughness` | 是 | `number` |
| `metallic` | 是 | `number` |
| `baseColorTexId` | 是 | `TextureId \| undefined` |
| `normalTexId` | 否 | `TextureId \| undefined` |
| `metallicRoughnessTexId` | 否 | `TextureId \| undefined` |
| `emissiveTexId` | 否 | `TextureId \| undefined` |
| `occlusionTexId` | 否 | `TextureId \| undefined` |
| `samplerId` | 否 | `SamplerId \| undefined` |
| `customBindingTexIds` | 否 | `readonly (TextureId \| undefined)[] \| undefined` |
| `uniformFallbackSurface` | 否 | `KernelUniformFallbackSurfaceSpec \| undefined` |

### CachedMeshRecord

- **类型**: `interface`
- **签名**: `interface CachedMeshRecord { meshId; skinned; indexCount; vertexCount; isUint32Index; topologyCode?; vertexStrideBytes?; vertexStreams?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshId` | 是 | `MeshId` |
| `skinned` | 是 | `boolean` |
| `indexCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `isUint32Index` | 是 | `boolean` |
| `topologyCode` | 否 | `number \| undefined` |
| `vertexStrideBytes` | 否 | `number \| undefined` |
| `vertexStreams` | 否 | `\| readonly KernelMeshVertexStreamDesc[] \| undefined` |
| `hasSplitStreams` | 否 | `boolean \| undefined` |
| `revision` | 否 | `number \| undefined` |
| `hasExternalVb` | 否 | `boolean \| undefined` |
| `submeshes` | 是 | `readonly { readonly firstIndex: number; readonly indexCount: number; readonly baseVertex: number; r…` |
| `boundsMin` | 是 | `readonly [number, number, number]` |
| `boundsMax` | 是 | `readonly [number, number, number]` |

### CameraFrustumRays

- **类型**: `interface`
- **签名**: `interface CameraFrustumRays { nearPts; farPts; dNear; dFar }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nearPts` | 是 | `readonly number[]` |
| `farPts` | 是 | `readonly number[]` |
| `dNear` | 是 | `number` |
| `dFar` | 是 | `number` |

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

### cameraPropagatesSceneAlpha

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput) => boolean`

### canAssignAutoQueue

- **类型**: `function`
- **签名**: `(queue: number | undefined) => boolean`

### canMergeDirectForwardOutput

- **类型**: `function`
- **签名**: `(input: Omit<KernelStandardFrameInput, "objects">, output: { readonly directTargetOutput: boolean; readonly outputColorFormats: readonly GPUTextureFormat[]; }, host: StandardRendererPassHost) => bool…`

### CANONICAL_VERTEX_LAYOUT_SIGNATURES

- **类型**: `const`
- **签名**: `readonly (readonly [number, string])[]`

### CanonicalMaterialTextureSlotName

- **类型**: `type`
- **签名**: `type CanonicalMaterialTextureSlotName = (typeof STANDARD_MATERIAL_TEXTURE_SLOTS)[number]`

### canonicalStandardMaterialSlotName

- **类型**: `function`
- **签名**: `(slotIndex: number) => CanonicalMaterialTextureSlotName`

### canUseStandardOpaquePbr

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput) => boolean`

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
- **签名**: `class CapsuleShadowTileBinner { ensureTileWords(), trimToBaseline(), bin(), scatterCapsuleTileIndices() }`
- **说明**: Zero-allocation steady-state capsule shadow sorter & 16x16 screen-tile binner.

### capsuleTileTableWords

- **类型**: `function`
- **签名**: `(width: number, height: number) => number`
- **说明**: Tile table words for a lighting target: headers plus the shared index pool.

### ChangedShadowBoundsTracker

- **类型**: `class`
- **签名**: `class ChangedShadowBoundsTracker { reset(), markUnbounded(), recordBox(), recordTransformedBox(), mergeFrom(), intersectsFrustum() }`
- **说明**: Zero-allocation accumulator for world-space AABBs of shadow casters that moved, were inserted, updated, or removed since the last shadow evaluation.

### checkStageResourceLimits

- **类型**: `function`
- **签名**: `(required: VisibilityRequiredStageLimits, limits: VisibilityShadeDeviceLimits | undefined) => VisibilityMaterialRejection | undefined`

### clampExtendedMapsForSplitSupport

- **类型**: `function`
- **签名**: `(extMaps: KernelStandardMaterialInput["extendedMaps"], splitStreams: boolean) => KernelStandardMaterialInput["extendedMaps"]`

### clampTsrMaxHistorySamples

- **类型**: `function`
- **签名**: `(samples: number | undefined) => number`

### classifyMaterialEarlyPassRouting

- **类型**: `function`
- **签名**: `(input: MaterialEarlyPassRoutingInput) => MaterialEarlyPassRoutingResult`

### classifyMaterialForTsrCoverage

- **类型**: `function`
- **签名**: `(mat: MaterialAsset | undefined, finishSurfaceOnly?: boolean) => { readonly materialClass: number; readonly forwardOnlyInDeferred: boolean; }`

### classifyOitMaterial

- **类型**: `function`
- **签名**: `(material: OitMaterialEligibilityInput) => OitTransparentDrawEligibility`
- **说明**: Classifies a high-level material / draw input for Weighted Blended OIT eligibility.

### classifyOitTransparentDraw

- **类型**: `function`
- **签名**: `(input: OitTransparentDrawInput) => OitTransparentDrawEligibility`
- **说明**: Classifies one transparent draw for Weighted Blended OIT accumulation, ported verbatim from `9f09ae2490~1:packages/render/src/oit/eligibility.ts`.

### classifyVisibilityMaterialEligibility

- **类型**: `function`
- **签名**: `(input: VisibilityMaterialEligibilityInput) => VisibilityMaterialEligibilityResult`

### classifyVisibilityViewEligibility

- **类型**: `function`
- **签名**: `(view: VisibilityViewEligibilityContext) => VisibilityMaterialRejection | undefined`
- **说明**: Validates view-wide preconditions for Visibility Buffer Compact Deferred production.

### clearFallbackSkinSliceCache

- **类型**: `function`
- **签名**: `(cache: FallbackSkinSliceCache) => void`

### CLUSTER_LOD_BATCH_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `32`
- **说明**: 32-byte per-batch dispatch metadata uniform (`8` x `u32` words).

### CLUSTER_LOD_CLUSTER_STRIDE_BYTES

- **类型**: `const`
- **签名**: `32`
- **说明**: 32-byte little-endian Cluster table stride (`8` x `u32`/`f32` words).

### CLUSTER_LOD_COUNTERS_STRIDE_BYTES

- **类型**: `const`
- **签名**: `16`
- **说明**: 16-byte per-instance atomic/read counter stride (`[used, failed, emittedClusters, emittedTris]`).

### CLUSTER_LOD_DEBUG_RASTER_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`
- **说明**: Auxiliary debug-ID raster shader for `cluster-lod-*` viewport output modes.

### CLUSTER_LOD_DEBUG_RASTER_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `32`
- **说明**: 32-byte per-draw debug-raster uniform (`8` x `u32` words).

### CLUSTER_LOD_DEBUG_TRI_STRIDE_ALIGN

- **类型**: `const`
- **签名**: `16`
- **说明**: `16` `vec4<u32>` records = `256` bytes (`minStorageBufferOffsetAlignment`) per batched debug-triangle slice alignment.

### CLUSTER_LOD_DEBUG_TRI_STRIDE_BYTES

- **类型**: `const`
- **签名**: `16`
- **说明**: 16-byte per-emitted-triangle debug record (`[clusterIdPlus1, producerGroup, lodLevel, errorRatioBits]`).

### CLUSTER_LOD_DECIDE_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### CLUSTER_LOD_DECISION_STRIDE_ALIGN_U32

- **类型**: `const`
- **签名**: `64`
- **说明**: `64` `u32` words = `256` bytes (`minStorageBufferOffsetAlignment`) per batched group-decision slice alignment.

### CLUSTER_LOD_DEFAULT_TIER_SAFETY_MULTIPLIER

- **类型**: `const`
- **签名**: `2`

### CLUSTER_LOD_DRAW_PAIR_BYTES

- **类型**: `const`
- **签名**: `40`
- **说明**: 40-byte paired DrawIndexedIndirect args (`[selectedDraw: 20B, fallbackDraw: 20B]`) per batched instance slot.

### CLUSTER_LOD_EMIT_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### CLUSTER_LOD_EMIT_VISIBLE_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`
- **说明**: Exactly 8 storage buffers (within WebGPU 8 storage buffer per shader stage limit).

### CLUSTER_LOD_FALLBACK_DRAW_OFFSET

- **类型**: `const`
- **签名**: `20`
- **说明**: Local byte offset of the pre-ready fallback-IB indirect draw inside a 40B DrawPair entry.

### CLUSTER_LOD_FINISH_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### CLUSTER_LOD_FRUSTUM_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `112`
- **说明**: 112 bytes: 6 frustum planes (6 x vec4<f32>) + meta vec4<u32>([enableFrustum, nodeCount, visibleStride, 0]).

### CLUSTER_LOD_GPU_REQUEST_RECORD_BYTES

- **类型**: `const`
- **签名**: `16`

### CLUSTER_LOD_GROUP_FLAG_DISABLED

- **类型**: `const`
- **签名**: `65536`
- **说明**: High-16-bit per-group gate bit in `Group.flags` disabling replacement when set.

### CLUSTER_LOD_GROUP_STRIDE_BYTES

- **类型**: `const`
- **签名**: `32`
- **说明**: 32-byte little-endian Group table stride (`8` x `u32`/`f32` words).

### CLUSTER_LOD_HIERARCHY_NODE_STRIDE_BYTES

- **类型**: `const`
- **签名**: `64`
- **说明**: 64 bytes (4 x vec4) per BVH node in GPU storage buffer.

### CLUSTER_LOD_HZB_PASS_WGSL

- **类型**: `const`
- **签名**: `"\nstruct ClusterLodSelectUniform {\n worldMatrix: mat4x4<f32>,\n camOriginAndNear: vec4<f32>,\n camForwardAndScale: vec4<f32>,\n lodParamsU: vec4<u32>,\n drawParamsU: vec4<u32>,\n}\n\nstruct Cluster…`
- **说明**: Two-pass Reverse-Z HZB cluster occlusion (Pass 1 historical prediction & Pass 2 same-frame retest).

### CLUSTER_LOD_HZB_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `96`
- **说明**: 96 bytes: mat4 prevOrCurrViewProj (64 B) + vec4<f32> pyramidDims (16 B) + vec4<u32> params (16 B).

### CLUSTER_LOD_INFINITE_ERROR

- **类型**: `const`
- **签名**: `1e+30`
- **说明**: Sentinel representing unbounded error (root cluster or disabled consumer dependency).

### CLUSTER_LOD_INIT_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### CLUSTER_LOD_LEVEL_STRIDE_BYTES

- **类型**: `const`
- **签名**: `8`
- **说明**: 8-byte little-endian Level table stride (`[firstGroup: u32, groupCount: u32]`).

### CLUSTER_LOD_LEVEL_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `16`
- **说明**: 16-byte per-level dispatch uniform (`[firstGroup, levelGroupCount, 0, 0]`).

### CLUSTER_LOD_MAX_BATCH_BUFFER_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: 64-MiB hard cap per batched output index / decision / debug storage buffer (well within WebGPU 128-MiB minimum).

### CLUSTER_LOD_OPAQUE_QUEUE

- **类型**: `const`
- **签名**: `6100`
- **说明**: Dedicated opaque queue band keeping Cluster LOD rows in SceneObjectGpu without drawRenderers double-submission.

### CLUSTER_LOD_OUTPUT_STRIDE_ALIGN_U32

- **类型**: `const`
- **签名**: `192`
- **说明**: `lcm(64, 3) = 192` `u32` indices = `64` triangles = `768` bytes (`3 * 256B`).

### CLUSTER_LOD_SELECT_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `128`
- **说明**: 128-byte per-instance selection parameter stride (`32` x `u32`/`f32` words).

### CLUSTER_LOD_SELECTED_DRAW_OFFSET

- **类型**: `const`
- **签名**: `0`
- **说明**: Local byte offset of the selected compacted-IB indirect draw inside a 40B DrawPair entry.

### CLUSTER_LOD_SLICE_ALIGN_BYTES

- **类型**: `const`
- **签名**: `256`
- **说明**: 256-byte alignment required for WebGPU storage buffer slice bindings (`@group(3)` row slice & level uniform).

### CLUSTER_LOD_TIER_LARGE_MAX_INDICES

- **类型**: `const`
- **签名**: `number`

### CLUSTER_LOD_TIER_MEDIUM_MAX_INDICES

- **类型**: `const`
- **签名**: `number`

### CLUSTER_LOD_TIER_SMALL_MAX_INDICES

- **类型**: `const`
- **签名**: `number`
- **说明**: Power-of-2 capacity tier index caps (`Small = 8k tris`, `Medium = 32k tris`, `Large = 128k tris`, all `% 192 === 0`).

### CLUSTER_LOD_TRAVERSE_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`
- **说明**: 7 storage buffers (<= WebGPU 8 limit).

### CLUSTER_LOD_TRAVERSE_COUNTERS_STRIDE_BYTES

- **类型**: `const`
- **签名**: `16`
- **说明**: 16 bytes per instance: [visitedNodes, candidateClusters, failedOrOverflow, visibleRecords].

### CLUSTER_LOD_VIEW_BIT_MAIN

- **类型**: `const`
- **签名**: `1`

### CLUSTER_LOD_VIEW_BIT_SHADOW

- **类型**: `const`
- **签名**: `2`

### CLUSTER_LOD_VISIBLE_RECORD_BYTES

- **类型**: `const`
- **签名**: `16`
- **说明**: 16 bytes (4 x u32: cid, inst, firstIndex, indexCount) per compact visible cluster record.

### CLUSTER_LOD_WGSL_COMMON_HELPERS

- **类型**: `const`
- **签名**: `"\nstruct ClusterLodSelectUniform {\n worldMatrix: mat4x4<f32>,\n camOriginAndNear: vec4<f32>,\n camForwardAndScale: vec4<f32>,\n lodParamsU: vec4<u32>,\n drawParamsU: vec4<u32>,\n}\n\nstruct Cluster…`

### ClusterLodAssetTables

- **类型**: `interface`
- **签名**: `interface ClusterLodAssetTables { generation?; groupCount; levelCount; clusterCount; inputCount; vertexCount; maxOutputIndices?; groupsBytes, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 否 | `number \| undefined` |
| `groupCount` | 是 | `number` |
| `levelCount` | 是 | `number` |
| `clusterCount` | 是 | `number` |
| `inputCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `maxOutputIndices` | 否 | `number \| undefined` |
| `groupsBytes` | 是 | `Uint8Array` |
| `levelsBytes` | 是 | `Uint8Array` |
| `clustersBytes` | 是 | `Uint8Array` |
| `rasterBoundsBytes` | 否 | `Uint8Array \| undefined` |
| `inputsBytes` | 是 | `Uint8Array` |
| `indices` | 是 | `Uint32Array` |
| `fallbackIndices` | 是 | `Uint32Array` |
| `boundsMin` | 否 | `readonly [number, number, number] \| undefined` |
| `boundsMax` | 否 | `readonly [number, number, number] \| undefined` |
| `boundsSphere` | 否 | `readonly [number, number, number, number] \| undefined` |
| `materialSlots` | 否 | `readonly number[] \| undefined` |
| `fallbackSubmeshes` | 否 | `readonly ClusterLodFallbackSubmeshItem[] \| undefined` |
| `clusterMaterialRanges` | 否 | `readonly (readonly ClusterLodMaterialRangeItem[])[] \| undefined` |

### ClusterLodAssetTierProxy

- **类型**: `interface`
- **签名**: `interface ClusterLodAssetTierProxy { errorThresholds; slabs; finestIndices; coarsestIndices; finestClusters; coarsestClusters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `errorThresholds` | 是 | `Float32Array` |
| `slabs` | 是 | `readonly ClusterLodProxySlab[]` |
| `finestIndices` | 是 | `number` |
| `coarsestIndices` | 是 | `number` |
| `finestClusters` | 是 | `number` |
| `coarsestClusters` | 是 | `number` |

### ClusterLodBatchDispatchPlan

- **类型**: `interface`
- **签名**: `interface ClusterLodBatchDispatchPlan { reuseSelection?; shadowCut?; emitWorkgroupsX?; batchKey; tierIndex; asset; batchSize; decisionStrideU32, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reuseSelection` | 否 | `boolean` |
| `shadowCut` | 否 | `ShadowCutRecord \| undefined` |
| `emitWorkgroupsX` | 否 | `number` |
| `batchKey` | 是 | `string` |
| `tierIndex` | 是 | `number` |
| `asset` | 是 | `RegisteredClusterLodAsset` |
| `batchSize` | 是 | `number` |
| `decisionStrideU32` | 是 | `number` |
| `outputStrideU32` | 是 | `number` |
| `debugTriStride` | 是 | `number` |
| `emitDebugMeta` | 是 | `boolean` |
| `orthographicErrorsBuffer` | 是 | `BufferId` |
| `batchUniformBytes` | 是 | `Uint8Array` |
| `selectParamsBuffer` | 是 | `BufferId` |
| `decisionsBuffer` | 是 | `BufferId` |
| `countersBuffer` | 是 | `BufferId` |
| `outputIndexBuffer` | 是 | `BufferId` |
| `drawPairsBuffer` | 是 | `BufferId` |
| `debugBufferForEmit` | 是 | `BufferId` |
| `hierarchyTraverse` | 否 | `ClusterLodHierarchyTraverseDispatch \| undefined` |

### ClusterLodBatchUniformInput

- **类型**: `interface`
- **签名**: `interface ClusterLodBatchUniformInput { batchSize; groupCount; clusterCount; decisionStrideU32; outputStrideU32; debugTriStride; emitDebugMeta; visibleRecordStride? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `batchSize` | 是 | `number` |
| `groupCount` | 是 | `number` |
| `clusterCount` | 是 | `number` |
| `decisionStrideU32` | 是 | `number` |
| `outputStrideU32` | 是 | `number` |
| `debugTriStride` | 是 | `number` |
| `emitDebugMeta` | 是 | `boolean` |
| `visibleRecordStride` | 否 | `number \| undefined` |

### ClusterLodController

- **类型**: `class`
- **签名**: `class ClusterLodController { hasAsset(), getAsset(), canRunOnDevice(), canRunView(), beginBatch(), commitSubmittedShadowCuts(), endBatch(), beginFrame() }`

### ClusterLodCounterSource

- **类型**: `type`
- **签名**: `type ClusterLodCounterSource = | 'cpu-estimate' | 'tier-proxy-estimate' | 'gpu-feedback' | 'unavailable'`

### ClusterLodCpuSelectionMode

- **类型**: `type`
- **签名**: `type ClusterLodCpuSelectionMode = 'tier-proxy' | 'full-cpu-cut'`

### ClusterLodDecodedGpuRequestBatch

- **类型**: `interface`
- **签名**: `interface ClusterLodDecodedGpuRequestBatch { totalEmitted; droppedByCapacity; deduplicatedRequests }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `totalEmitted` | 是 | `number` |
| `droppedByCapacity` | 是 | `number` |
| `deduplicatedRequests` | 是 | `readonly ClusterLodGpuPageRequest[]` |

### ClusterLodDualViewDemandBatch

- **类型**: `interface`
- **签名**: `interface ClusterLodDualViewDemandBatch { totalEmitted; droppedByCapacity; missingPageRequests; activeResidentDemands; unsatisfiedGroupCount; mainViewDemandedPageCount; shadowViewDemandedPageCount; shadowOnlyDemandedPageCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `totalEmitted` | 是 | `number` |
| `droppedByCapacity` | 是 | `number` |
| `missingPageRequests` | 是 | `readonly ClusterLodDualViewPageDemandRecord[]` |
| `activeResidentDemands` | 是 | `readonly ClusterLodDualViewPageDemandRecord[]` |
| `unsatisfiedGroupCount` | 是 | `number` |
| `mainViewDemandedPageCount` | 是 | `number` |
| `shadowViewDemandedPageCount` | 是 | `number` |
| `shadowOnlyDemandedPageCount` | 是 | `number` |

### ClusterLodDualViewGroupPageInput

- **类型**: `interface`
- **签名**: `interface ClusterLodDualViewGroupPageInput { groupIndex; sphere; error; pageId; isResident }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `groupIndex` | 是 | `number` |
| `sphere` | 是 | `readonly [number, number, number, number]` |
| `error` | 是 | `number` |
| `pageId` | 是 | `number` |
| `isResident` | 是 | `boolean` |

### ClusterLodDualViewInstanceInput

- **类型**: `interface`
- **签名**: `interface ClusterLodDualViewInstanceInput { assetIndex; assetGeneration; worldCenter; worldQuat?; maxScale; groupPages }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `assetIndex` | 是 | `number` |
| `assetGeneration` | 是 | `number` |
| `worldCenter` | 是 | `readonly [number, number, number]` |
| `worldQuat` | 否 | `readonly [number, number, number, number] \| undefined` |
| `maxScale` | 是 | `number` |
| `groupPages` | 是 | `readonly ClusterLodDualViewGroupPageInput[]` |

### ClusterLodDualViewPageDemandRecord

- **类型**: `interface`
- **签名**: `interface ClusterLodDualViewPageDemandRecord { assetIndex; assetGeneration; pageId; priority; viewMask; isResident }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `assetIndex` | 是 | `number` |
| `assetGeneration` | 是 | `number` |
| `pageId` | 是 | `number` |
| `priority` | 是 | `number` |
| `viewMask` | 是 | `number` |
| `isResident` | 是 | `boolean` |

### ClusterLodDualViewSpec

- **类型**: `interface`
- **签名**: `interface ClusterLodDualViewSpec { kind; position; forward; coneOrCascadeParam; lodScale; targetPixelsPerEdge; weight; maxDistance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'main' \| 'shadow'` |
| `position` | 是 | `readonly [number, number, number]` |
| `forward` | 是 | `readonly [number, number, number]` |
| `coneOrCascadeParam` | 是 | `number` |
| `lodScale` | 是 | `number` |
| `targetPixelsPerEdge` | 是 | `number` |
| `weight` | 是 | `number` |
| `maxDistance` | 是 | `number` |

### ClusterLodFallbackSubmeshItem

- **类型**: `interface`
- **签名**: `interface ClusterLodFallbackSubmeshItem { firstIndex; indexCount; materialSlot }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `firstIndex` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `materialSlot` | 是 | `number` |

### ClusterLodFastCutEstimate

- **类型**: `interface`
- **签名**: `interface ClusterLodFastCutEstimate { estimatedSelectedClusters; estimatedSelectedIndices; overflow; levelHistogram }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `estimatedSelectedClusters` | 是 | `number` |
| `estimatedSelectedIndices` | 是 | `number` |
| `overflow` | 是 | `boolean` |
| `levelHistogram` | 是 | `number[]` |

### ClusterLodFrameDiagnostics

- **类型**: `interface`
- **签名**: `interface ClusterLodFrameDiagnostics { frameCounter; counterSource; motionHistoryMode; cpuSelectionMode; gpuTraversalMode; enabled; active; registeredAssets, … (+21) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameCounter` | 是 | `number` |
| `counterSource` | 是 | `ClusterLodCounterSource` |
| `motionHistoryMode` | 是 | `ClusterLodMotionHistoryMode` |
| `cpuSelectionMode` | 是 | `ClusterLodCpuSelectionMode` |
| `gpuTraversalMode` | 是 | `ClusterLodGpuTraversalMode` |
| `enabled` | 是 | `boolean` |
| `active` | 是 | `boolean` |
| `registeredAssets` | 是 | `number` |
| `activeViews` | 是 | `number` |
| `batchCount` | 是 | `number` |
| `tierInstanceCounts` | 是 | `readonly [number, number, number, number]` |
| `staticAssetBufferBytes` | 是 | `number` |
| `activeDynamicBufferBytes` | 是 | `number` |
| `peakDynamicBufferBytes` | 是 | `number` |
| `admittedInstances` | 是 | `number` |
| `rejectedInstances` | 是 | `number` |
| `candidateClusters` | 是 | `number` |
| `selectedClusters` | 是 | `number` |
| `submittedTriangles` | 是 | `number` |
| `fallbackCount` | 是 | `number` |
| `fallbackReasons` | 是 | `Readonly<Record<string, number>>` |
| `indexCopyBytes` | 是 | `number` |
| `activeLevelHistogram` | 是 | `readonly number[]` |
| `maxLodLevel` | 是 | `number` |
| `cpuCutEvalMs` | 是 | `number` |
| `cpuPrepareMs` | 是 | `number` |
| `gpuTimingAvailable` | 是 | `boolean` |
| `gpuSelectMs` | 是 | `number` |
| `views` | 是 | `readonly ClusterLodViewDiagnostics[]` |

### ClusterLodFrameOptions

- **类型**: `interface`
- **签名**: `interface ClusterLodFrameOptions { enabled?; targetPixelsPerEdge?; shadowTargetPixelsPerEdge?; maxShadowInstances?; reuseShadowCuts?; overrideProjectedScale?; outputCapacityOverride?; maxBatchByteBudgetOverride?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 否 | `boolean \| undefined` |
| `targetPixelsPerEdge` | 否 | `number \| undefined` |
| `shadowTargetPixelsPerEdge` | 否 | `number \| undefined` |
| `maxShadowInstances` | 否 | `number \| undefined` |
| `reuseShadowCuts` | 否 | `boolean \| undefined` |
| `overrideProjectedScale` | 否 | `number \| undefined` |
| `outputCapacityOverride` | 否 | `number \| undefined` |
| `maxBatchByteBudgetOverride` | 否 | `number \| undefined` |
| `tierSafetyMultiplier` | 否 | `number \| undefined` |
| `motionHistoryMode` | 否 | `ClusterLodMotionHistoryMode \| undefined` |
| `cpuSelectionMode` | 否 | `ClusterLodCpuSelectionMode \| undefined` |
| `twoPassOcclusion` | 否 | `boolean \| undefined` |
| `gpuTraversalMode` | 否 | `ClusterLodGpuTraversalMode \| undefined` |
| `maxVisibleClustersOverride` | 否 | `number \| undefined` |

### ClusterLodGpuBatchReadback

- **类型**: `interface`
- **签名**: `interface ClusterLodGpuBatchReadback { view; batchKey; meshId; generation; tierIndex; instanceCount; traversalCountSource; estimatedVisitedNodes, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `string` |
| `batchKey` | 是 | `string` |
| `meshId` | 是 | `MeshId` |
| `generation` | 是 | `number` |
| `tierIndex` | 是 | `number` |
| `instanceCount` | 是 | `number` |
| `traversalCountSource` | 是 | `ClusterLodTraversalCountSource` |
| `estimatedVisitedNodes` | 是 | `number` |
| `estimatedCandidateClusters` | 是 | `number` |
| `gpuVisitedNodes` | 否 | `number \| undefined` |
| `gpuCandidateClusters` | 否 | `number \| undefined` |
| `selectedClusters` | 是 | `number` |
| `emittedTriangles` | 是 | `number` |
| `submittedIndices` | 是 | `number` |
| `fallbackIndices` | 是 | `number` |
| `fallbackInstances` | 是 | `number` |
| `queuePeak` | 是 | `number` |
| `selectedIndexBytes` | 是 | `number` |
| `instances` | 否 | `readonly ClusterLodGpuInstanceReadback[] \| undefined` |

### ClusterLodGpuInstanceReadback

- **类型**: `interface`
- **签名**: `interface ClusterLodGpuInstanceReadback { batchSlot; usedIndices; failedFlag; selectedClusters; emittedTriangles; selectedIndexCount; selectedInstanceCount; selectedFirstIndex, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `batchSlot` | 是 | `number` |
| `usedIndices` | 是 | `number` |
| `failedFlag` | 是 | `number` |
| `selectedClusters` | 是 | `number` |
| `emittedTriangles` | 是 | `number` |
| `selectedIndexCount` | 是 | `number` |
| `selectedInstanceCount` | 是 | `number` |
| `selectedFirstIndex` | 是 | `number` |
| `selectedTriangles` | 是 | `number` |
| `fallbackIndexCount` | 是 | `number` |
| `fallbackInstanceCount` | 是 | `number` |
| `fallbackFirstIndex` | 是 | `number` |
| `fallbackTriangles` | 是 | `number` |
| `overflowed` | 是 | `boolean` |

### ClusterLodGpuPageRequest

- **类型**: `interface`
- **签名**: `interface ClusterLodGpuPageRequest { assetIndex; assetGeneration; pageId; priority }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `assetIndex` | 是 | `number` |
| `assetGeneration` | 是 | `number` |
| `pageId` | 是 | `number` |
| `priority` | 是 | `number` |

### ClusterLodGpuReadbackSnapshot

- **类型**: `interface`
- **签名**: `interface ClusterLodGpuReadbackSnapshot { frameCounter; traversalCountSource; estimatedVisitedNodes; estimatedCandidateClusters; gpuVisitedNodes?; gpuCandidateClusters?; selectedClusters; emittedTriangles, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameCounter` | 是 | `number` |
| `traversalCountSource` | 是 | `ClusterLodTraversalCountSource` |
| `estimatedVisitedNodes` | 是 | `number` |
| `estimatedCandidateClusters` | 是 | `number` |
| `gpuVisitedNodes` | 否 | `number \| undefined` |
| `gpuCandidateClusters` | 否 | `number \| undefined` |
| `selectedClusters` | 是 | `number` |
| `emittedTriangles` | 是 | `number` |
| `submittedIndices` | 是 | `number` |
| `fallbackIndices` | 是 | `number` |
| `fallbackInstances` | 是 | `number` |
| `queuePeak` | 是 | `number` |
| `selectedIndexBytes` | 是 | `number` |
| `views` | 是 | `readonly ClusterLodGpuViewReadback[]` |

### ClusterLodGpuTraversalMode

- **类型**: `type`
- **签名**: `type ClusterLodGpuTraversalMode = 'flat' | 'hierarchy-frustum'`

### ClusterLodGpuViewReadback

- **类型**: `interface`
- **签名**: `interface ClusterLodGpuViewReadback { view; isShadow; traversalCountSource; estimatedVisitedNodes; estimatedCandidateClusters; gpuVisitedNodes?; gpuCandidateClusters?; selectedClusters, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `string` |
| `isShadow` | 是 | `boolean` |
| `traversalCountSource` | 是 | `ClusterLodTraversalCountSource` |
| `estimatedVisitedNodes` | 是 | `number` |
| `estimatedCandidateClusters` | 是 | `number` |
| `gpuVisitedNodes` | 否 | `number \| undefined` |
| `gpuCandidateClusters` | 否 | `number \| undefined` |
| `selectedClusters` | 是 | `number` |
| `emittedTriangles` | 是 | `number` |
| `submittedIndices` | 是 | `number` |
| `fallbackIndices` | 是 | `number` |
| `fallbackInstances` | 是 | `number` |
| `queuePeak` | 是 | `number` |
| `selectedIndexBytes` | 是 | `number` |
| `batches` | 是 | `readonly ClusterLodGpuBatchReadback[]` |

### ClusterLodHierarchyCpuResult

- **类型**: `interface`
- **签名**: `interface ClusterLodHierarchyCpuResult { visibleClusterIds; visitedNodes; candidateClusters; queueOverflow }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `visibleClusterIds` | 是 | `number[]` |
| `visitedNodes` | 是 | `number` |
| `candidateClusters` | 是 | `number` |
| `queueOverflow` | 是 | `boolean` |

### ClusterLodHierarchyData

- **类型**: `interface`
- **签名**: `interface ClusterLodHierarchyData { nodeCount; leafClusterCount; maxClusterIndices; nodesBytes; leafClusterIds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nodeCount` | 是 | `number` |
| `leafClusterCount` | 是 | `number` |
| `maxClusterIndices` | 是 | `number` |
| `nodesBytes` | 是 | `Uint8Array` |
| `leafClusterIds` | 是 | `Uint32Array` |

### ClusterLodHierarchyTraverseDispatch

- **类型**: `interface`
- **签名**: `interface ClusterLodHierarchyTraverseDispatch { traverseShaderId; emitVisibleShaderId; frustumUniformBytes; nodesBuffer; leafIdsBuffer; traverseCountersBuffer; visibleRecordsBuffer; visibleRecordStride }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `traverseShaderId` | 是 | `ShaderProgramId` |
| `emitVisibleShaderId` | 是 | `ShaderProgramId` |
| `frustumUniformBytes` | 是 | `Uint8Array` |
| `nodesBuffer` | 是 | `BufferId` |
| `leafIdsBuffer` | 是 | `BufferId` |
| `traverseCountersBuffer` | 是 | `BufferId` |
| `visibleRecordsBuffer` | 是 | `BufferId` |
| `visibleRecordStride` | 是 | `number` |

### ClusterLodInstanceDispatchPlan

- **类型**: `type`
- **签名**: `type ClusterLodInstanceDispatchPlan = ClusterLodBatchDispatchPlan`

### ClusterLodMaterialRangeItem

- **类型**: `interface`
- **签名**: `interface ClusterLodMaterialRangeItem { materialIndex; firstTriangle; triangleCount }`
- **说明**: Decoded or direct GPU-ready Cluster LOD hierarchy tables matching `ClusterLodBin v1` byte-for-byte.

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialIndex` | 是 | `number` |
| `firstTriangle` | 是 | `number` |
| `triangleCount` | 是 | `number` |

### ClusterLodMotionHistoryMode

- **类型**: `type`
- **签名**: `type ClusterLodMotionHistoryMode = 'rigid-transform' | 'cut-signature'`

### ClusterLodPageResidencyState

- **类型**: `type`
- **签名**: `type ClusterLodPageResidencyState = | 'absent' | 'fetching' | 'decoded' | 'uploaded-pending-fence' | 'resident' | 'evicting-in-flight'`

### ClusterLodPreparedInstanceDraw

- **类型**: `interface`
- **签名**: `interface ClusterLodPreparedInstanceDraw { instanceKey; batchKey?; capacityTier?; objectId; sceneRow; objFlags; meshId; materialId, … (+24) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instanceKey` | 是 | `string` |
| `batchKey` | 否 | `string \| undefined` |
| `capacityTier` | 否 | `number \| undefined` |
| `objectId` | 是 | `number` |
| `sceneRow` | 是 | `number` |
| `objFlags` | 是 | `number` |
| `meshId` | 是 | `MeshId` |
| `materialId` | 是 | `MaterialId` |
| `shaderProgramId` | 是 | `ShaderProgramId` |
| `baseQueue` | 否 | `number \| undefined` |
| `renderStateBits` | 是 | `number` |
| `vertexLayoutId` | 是 | `number` |
| `vertexStrideBytes` | 是 | `number` |
| `hasSplitStreams` | 是 | `boolean` |
| `submeshIndex` | 否 | `number \| undefined` |
| `materialSlot` | 否 | `number \| undefined` |
| `outputCapacity` | 是 | `number` |
| `fallbackFirstIndex` | 否 | `number \| undefined` |
| `fallbackIndexCount` | 是 | `number` |
| `selectedIndexBuffer` | 是 | `BufferId` |
| `selectedFirstIndex` | 是 | `number` |
| `fallbackIndexBuffer` | 是 | `BufferId` |
| `drawPairBuffer` | 是 | `BufferId` |
| `selectedDrawByteOffset` | 是 | `number` |
| `fallbackDrawByteOffset` | 是 | `number` |
| `debugTriMetaBuffer` | 否 | `BufferId \| undefined` |
| `debugTriOffset` | 是 | `number` |
| `debugMaxLodLevel` | 否 | `number \| undefined` |
| `rowSliceBuffer` | 是 | `BufferId` |
| `rowSliceByteOffset` | 是 | `number` |
| `cutChanged` | 是 | `boolean` |
| `fallbackOnly` | 否 | `boolean \| undefined` |

### ClusterLodPreparedRootAdmission

- **类型**: `type`
- **签名**: `type ClusterLodPreparedRootAdmission = | { readonly ok: true; readonly usedSubstitute: false; readonly snapshot: ClusterLodPublishedStreamingSnapshot; commit(): void; } | { readonly ok: true; readonl…`

### ClusterLodPreparedViewPlan

- **类型**: `interface`
- **签名**: `interface ClusterLodPreparedViewPlan { occlusion?; viewKey; isShadow; active; initShaderId; decideShaderId; emitShaderId; finishShaderId, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `occlusion` | 否 | `ClusterLodHzb \| undefined` |
| `viewKey` | 是 | `string` |
| `isShadow` | 是 | `boolean` |
| `active` | 是 | `boolean` |
| `initShaderId` | 是 | `ShaderProgramId` |
| `decideShaderId` | 是 | `ShaderProgramId` |
| `emitShaderId` | 是 | `ShaderProgramId` |
| `finishShaderId` | 是 | `ShaderProgramId` |
| `debugRasterShaderId` | 是 | `ShaderProgramId` |
| `dummyDebugBuffer` | 是 | `BufferId` |
| `maxLodLevel` | 是 | `number` |
| `draws` | 是 | `readonly ClusterLodPreparedInstanceDraw[]` |
| `dispatches` | 是 | `readonly ClusterLodBatchDispatchPlan[]` |
| `frustumCulledObjectIds` | 否 | `readonly number[] \| undefined` |
| `failedObjectIds` | 是 | `readonly number[]` |
| `diagnostics` | 是 | `ClusterLodViewDiagnostics` |

### ClusterLodPrepareViewInput

- **类型**: `interface`
- **签名**: `interface ClusterLodPrepareViewInput { enabled; emitDebugMeta; view; layerMask; reuseShadowCuts?; overrideProjectedScale?; outputCapacityOverride?; maxBatchByteBudgetOverride?, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `emitDebugMeta` | 是 | `boolean` |
| `view` | 是 | `ClusterLodViewInput` |
| `layerMask` | 是 | `number` |
| `reuseShadowCuts` | 否 | `boolean \| undefined` |
| `overrideProjectedScale` | 否 | `number \| undefined` |
| `outputCapacityOverride` | 否 | `number \| undefined` |
| `maxBatchByteBudgetOverride` | 否 | `number \| undefined` |
| `tierSafetyMultiplier` | 否 | `number \| undefined` |
| `motionHistoryMode` | 否 | `ClusterLodMotionHistoryMode \| undefined` |
| `cpuSelectionMode` | 否 | `ClusterLodCpuSelectionMode \| undefined` |
| `twoPassOcclusion` | 否 | `boolean \| undefined` |
| `gpuTraversalMode` | 否 | `ClusterLodGpuTraversalMode \| undefined` |
| `maxVisibleClustersOverride` | 否 | `number \| undefined` |
| `rowToObjectId` | 是 | `ArrayLike<number> \| undefined` |
| `resolveObject` | 是 | `(objectId: number) => DirectRowIndirectObjectInfo \| undefined` |
| `meshesById` | 是 | `ReadonlyMap<MeshId, CachedMeshRecord>` |
| `materialsById` | 是 | `ReadonlyMap<MaterialId, CachedMaterialRecord>` |
| `materialMetaById` | 是 | `ReadonlyMap<MaterialId, DirectRowIndirectMaterialMeta>` |

### ClusterLodProxySlab

- **类型**: `interface`
- **签名**: `interface ClusterLodProxySlab { sphere; indicesBySample; clustersBySample; levelBySample }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sphere` | 是 | `readonly [number, number, number, number]` |
| `indicesBySample` | 是 | `Uint32Array` |
| `clustersBySample` | 是 | `Uint32Array` |
| `levelBySample` | 是 | `Uint16Array` |

### ClusterLodPublishedStreamingSnapshot

- **类型**: `interface`
- **签名**: `interface ClusterLodPublishedStreamingSnapshot { assetKey; assetGeneration; publishedGeneration; activeDetailPages; expandedGroupCount; totalGroupCount; vertexCount; vertexBytes, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `assetKey` | 是 | `string` |
| `assetGeneration` | 是 | `number` |
| `publishedGeneration` | 是 | `number` |
| `activeDetailPages` | 是 | `readonly number[]` |
| `expandedGroupCount` | 是 | `number` |
| `totalGroupCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `vertexBytes` | 是 | `Uint8Array` |
| `tables` | 是 | `ClusterLodAssetTables` |
| `residentGeometryBytes` | 是 | `number` |

### ClusterLodRasterEncodeOptions

- **类型**: `interface`
- **签名**: `interface ClusterLodRasterEncodeOptions { viewUniformOffset; extraBindings; overrideShader?; resolveDrawShader?; overrideRenderStateBits?; passAttachmentId; seededDepth? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewUniformOffset` | 是 | `number` |
| `extraBindings` | 是 | `BindingSetId \| 0` |
| `overrideShader` | 否 | `ShaderProgramId \| undefined` |
| `resolveDrawShader` | 否 | `((d: ClusterLodPreparedInstanceDraw) => ShaderProgramId) \| undefined` |
| `overrideRenderStateBits` | 否 | `number \| undefined` |
| `passAttachmentId` | 是 | `number` |
| `seededDepth` | 否 | `boolean \| undefined` |

### ClusterLodReclaimedSlotEvent

- **类型**: `interface`
- **签名**: `interface ClusterLodReclaimedSlotEvent { slotId; prevAssetKey; prevAssetGeneration; prevPageId; lastReaderFrame; retiredAtFrame; reclaimedAtFrame }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slotId` | 是 | `number` |
| `prevAssetKey` | 是 | `string \| undefined` |
| `prevAssetGeneration` | 是 | `number` |
| `prevPageId` | 是 | `number` |
| `lastReaderFrame` | 是 | `number` |
| `retiredAtFrame` | 是 | `number` |
| `reclaimedAtFrame` | 是 | `number` |

### ClusterLodRejectionReason

- **类型**: `type`
- **签名**: `type ClusterLodRejectionReason = | 'disabled' | 'compute-unsupported' | 'device-limits-insufficient' | 'invalid-view-projection' | 'missing-cluster-artifact' | 'invalid-cluster-tables' | 'stale-asset…`

### ClusterLodRootAdmissionFailureReason

- **类型**: `type`
- **签名**: `type ClusterLodRootAdmissionFailureReason = | 'corrupt-root-pack' | 'root-budget-exceeded' | 'invalid-root-geometry'`

### ClusterLodRootAdmissionResult

- **类型**: `type`
- **签名**: `type ClusterLodRootAdmissionResult = | { readonly ok: true; readonly usedSubstitute: false; readonly snapshot: ClusterLodPublishedStreamingSnapshot; } | { readonly ok: true; readonly usedSubstitute: …`

### ClusterLodSelectUniformInput

- **类型**: `interface`
- **签名**: `interface ClusterLodSelectUniformInput { worldMatrix; worldOffset?; camWorldOrigin; near; camWorldForward; uniformScale; viewLodScale; isOrthographic, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldMatrix` | 是 | `Float32Array` |
| `worldOffset` | 否 | `number \| undefined` |
| `camWorldOrigin` | 是 | `readonly [number, number, number]` |
| `near` | 是 | `number` |
| `camWorldForward` | 是 | `readonly [number, number, number]` |
| `uniformScale` | 是 | `number` |
| `viewLodScale` | 是 | `number` |
| `isOrthographic` | 是 | `boolean` |
| `groupCount` | 是 | `number` |
| `clusterCount` | 是 | `number` |
| `outputCapacity` | 是 | `number` |
| `fallbackFirstIndex` | 否 | `number \| undefined` |
| `fallbackIndexCount` | 是 | `number` |
| `emitDebugMeta` | 是 | `boolean` |
| `groupLevelZeroBased` | 否 | `boolean \| undefined` |
| `overrideProjectedScale` | 否 | `number \| undefined` |
| `hasMaterialFilter` | 否 | `boolean \| undefined` |
| `materialSectionIndex` | 否 | `number \| undefined` |
| `materialSectionCount` | 否 | `number \| undefined` |
| `leaderBatchSlot` | 否 | `number \| undefined` |

### ClusterLodStreamingClusterView

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingClusterView { producer; consumer; firstIndex; indexCount; bounds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `producer` | 是 | `number` |
| `consumer` | 是 | `number` |
| `firstIndex` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `bounds` | 是 | `readonly [number, number, number, number]` |

### ClusterLodStreamingDetailPageView

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingDetailPageView { generation; pageId; vertexStrideBytes; vertexCount; indexCount; checksum; clusters; vertexBytes, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `pageId` | 是 | `number` |
| `vertexStrideBytes` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `checksum` | 是 | `number` |
| `clusters` | 是 | `readonly { readonly clusterId: number; readonly localFirstIndex: number; readonly indexCount: numbe…` |
| `vertexBytes` | 是 | `Uint8Array` |
| `indices` | 是 | `Uint32Array` |

### ClusterLodStreamingGroupView

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingGroupView { sphere; error; inputFirst; inputCount; flags }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sphere` | 是 | `readonly [number, number, number, number]` |
| `error` | 是 | `number` |
| `inputFirst` | 是 | `number` |
| `inputCount` | 是 | `number` |
| `flags` | 是 | `number` |

### ClusterLodStreamingLevelView

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingLevelView { firstGroup; groupCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `firstGroup` | 是 | `number` |
| `groupCount` | 是 | `number` |

### ClusterLodStreamingPageDirEntryView

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingPageDirEntryView { pageId; byteOffset; byteLength; checksum; vertexCount; indexCount; clusterCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pageId` | 是 | `number` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |
| `checksum` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `clusterCount` | 是 | `number` |

### ClusterLodStreamingResidencyDiagnostics

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingResidencyDiagnostics { rootBudgetBytes; rootResidentBytes; detailSlotCapacity; activeSlots; retiringSlots; freeSlots; activeDetailBytes; retiringDetailBytes, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rootBudgetBytes` | 是 | `number` |
| `rootResidentBytes` | 是 | `number` |
| `detailSlotCapacity` | 是 | `number` |
| `activeSlots` | 是 | `number` |
| `retiringSlots` | 是 | `number` |
| `freeSlots` | 是 | `number` |
| `activeDetailBytes` | 是 | `number` |
| `retiringDetailBytes` | 是 | `number` |
| `peakResidentGeometryBytes` | 是 | `number` |
| `completedFrame` | 是 | `number` |
| `stalePageRejections` | 是 | `number` |
| `staleFenceRejections` | 是 | `number` |
| `duplicateOrInvalidStateRejections` | 是 | `number` |
| `failedUploadFences` | 是 | `number` |
| `checksumOrDecodeRejections` | 是 | `number` |
| `substituteActivations` | 是 | `number` |
| `deviceRecoveries` | 是 | `number` |
| `lastSubstituteReason` | 否 | `string \| undefined` |

### ClusterLodStreamingResidencyManager

- **类型**: `class`
- **签名**: `class ClusterLodStreamingResidencyManager { setActivePhysicalSlotLimit(), getActivePhysicalSlotLimit(), beginFrame(), setExplicitReaderTracking(), recordReaderFrame(), getReclaimedSlotHistory(), getTotalReclaimedSlots(), onFrameCompleted() }`
- **说明**: Real GPU-synchronized page residency, atomic group publication, and safe physical-slot retirement manager for Stage 2A/2B Cluster LOD streaming.

### ClusterLodStreamingResidencyOptions

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingResidencyOptions { rootBudgetBytes?; physicalSlotCount? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rootBudgetBytes` | 否 | `number \| undefined` |
| `physicalSlotCount` | 否 | `number \| undefined` |

### ClusterLodStreamingRootClusterView

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingRootClusterView { clusterId; producer; consumer; localFirstIndex; indexCount; bounds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clusterId` | 是 | `number` |
| `producer` | 是 | `number` |
| `consumer` | 是 | `number` |
| `localFirstIndex` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `bounds` | 是 | `readonly [number, number, number, number]` |

### ClusterLodStreamingRootPackView

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingRootPackView { generation; vertexStrideBytes; boundsMin; boundsMax; boundsSphere; groupCount; levelCount; totalClusterCount, … (+17) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `vertexStrideBytes` | 是 | `number` |
| `boundsMin` | 是 | `readonly [number, number, number]` |
| `boundsMax` | 是 | `readonly [number, number, number]` |
| `boundsSphere` | 是 | `readonly [number, number, number, number]` |
| `groupCount` | 是 | `number` |
| `levelCount` | 是 | `number` |
| `totalClusterCount` | 是 | `number` |
| `inputCount` | 是 | `number` |
| `rootVertexCount` | 是 | `number` |
| `rootIndexCount` | 是 | `number` |
| `rootClusters` | 是 | `readonly ClusterLodStreamingRootClusterView[]` |
| `rootVertexBytes` | 是 | `Uint8Array` |
| `rootIndices` | 是 | `Uint32Array` |
| `groups` | 是 | `readonly ClusterLodStreamingGroupView[]` |
| `levels` | 是 | `readonly ClusterLodStreamingLevelView[]` |
| `clusters` | 是 | `readonly ClusterLodStreamingClusterView[]` |
| `inputs` | 是 | `Uint32Array` |
| `pageDirectory` | 是 | `readonly ClusterLodStreamingPageDirEntryView[]` |
| `groupRequiredPages` | 是 | `readonly (readonly number[])[]` |
| `clusterPageIds` | 是 | `Int32Array` |
| `materialSlots` | 否 | `readonly number[] \| undefined` |
| `rootFallbackIndices` | 否 | `Uint32Array \| undefined` |
| `rootFallbackSubmeshes` | 否 | `readonly ClusterLodFallbackSubmeshItem[] \| undefined` |
| `clusterMaterialRanges` | 否 | `readonly (readonly ClusterLodMaterialRangeItem[])[] \| undefined` |

### ClusterLodStreamingSlotRecord

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingSlotRecord { slotId; assetKey; assetGeneration; pageId; bytes; state; lastReaderFrame; retiredAtFrame }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slotId` | 是 | `number` |
| `assetKey` | 是 | `string \| undefined` |
| `assetGeneration` | 是 | `number` |
| `pageId` | 是 | `number` |
| `bytes` | 是 | `number` |
| `state` | 是 | `'free' \| 'active' \| 'retiring'` |
| `lastReaderFrame` | 是 | `number` |
| `retiredAtFrame` | 是 | `number` |

### ClusterLodTraversalCountSource

- **类型**: `type`
- **签名**: `type ClusterLodTraversalCountSource = 'table-length-estimate' | 'gpu-counter'`

### ClusterLodViewDiagnostics

- **类型**: `interface`
- **签名**: `interface ClusterLodViewDiagnostics { view; isShadow; active; reason?; batchCount; reusedShadowBatches?; tierInstanceCounts; viewBatchBufferBytes, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `string` |
| `isShadow` | 是 | `boolean` |
| `active` | 是 | `boolean` |
| `reason` | 否 | `ClusterLodRejectionReason \| undefined` |
| `batchCount` | 是 | `number` |
| `reusedShadowBatches` | 否 | `number` |
| `tierInstanceCounts` | 是 | `readonly [number, number, number, number]` |
| `viewBatchBufferBytes` | 是 | `number` |
| `cpuCutEvalMs` | 是 | `number` |
| `cpuPrepareMs` | 是 | `number` |
| `admittedInstances` | 是 | `number` |
| `rejectedInstances` | 是 | `number` |
| `candidateClusters` | 是 | `number` |
| `selectedClusters` | 是 | `number` |
| `submittedTriangles` | 是 | `number` |
| `overflowFallbacks` | 是 | `number` |
| `indexCopyBytes` | 是 | `number` |
| `activeLevelHistogram` | 是 | `readonly number[]` |

### ClusterLodViewInput

- **类型**: `interface`
- **签名**: `interface ClusterLodViewInput { viewKey; isShadow; viewMatrix?; projMatrix?; viewProjMatrix; cullViewProjMatrix?; camWorldOrigin?; camWorldForward?, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewKey` | 是 | `string` |
| `isShadow` | 是 | `boolean` |
| `viewMatrix` | 否 | `Float32Array \| undefined` |
| `projMatrix` | 否 | `Float32Array \| undefined` |
| `viewProjMatrix` | 是 | `Float32Array` |
| `cullViewProjMatrix` | 否 | `Float32Array \| undefined` |
| `camWorldOrigin` | 否 | `readonly [number, number, number] \| undefined` |
| `camWorldForward` | 否 | `readonly [number, number, number] \| undefined` |
| `projYScale` | 否 | `number \| undefined` |
| `viewportWidth` | 是 | `number` |
| `viewportHeight` | 是 | `number` |
| `near` | 是 | `number` |
| `isOrthographic` | 是 | `boolean` |
| `targetPixelsPerEdge` | 否 | `number \| undefined` |
| `maxShadowInstances` | 否 | `number \| undefined` |
| `orthographicCutOnly` | 否 | `boolean \| undefined` |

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

### CMD_PREPARE_SURFACE_CACHE

- **类型**: `const`
- **签名**: `53`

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

### collectActiveWaveEExtendedSlots

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput) => readonly ("baseColorTexture" | "alphaTexture" | "normalTexture" | "bumpTexture" | "emissiveTexture" | "occlusionTexture" | "clearcoatTexture" | "clearcoatRough…`

### collectAdmittedMultiMaterialObjectIds

- **类型**: `function`
- **签名**: `(args: { readonly rows: Iterable<SceneObjectRecord>; readonly excludedObjectIds?: ReadonlySet<number> | undefined; readonly meshesById: ReadonlyMap<MeshId, CachedMeshRecord>; readonly materialsById: …`
- **说明**: Computes the set of `objectId`s belonging to complete, all-opaque multi-material geometric instances (`submeshStart = 0 ..

### collectExtendedMapSlotsFromMaterialInput

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput) => readonly CanonicalMaterialTextureSlotName[]`

### collectRetiredShaderQueues

- **类型**: `function`
- **签名**: `(retired: Set<number>, list: readonly { readonly queue: number; readonly shaderId: ShaderProgramId; }[], compiledId: ShaderProgramId | undefined) => void`

### collectUniformFallbackDraws

- **类型**: `function`
- **签名**: `(objects: readonly KernelStandardRenderObjectInput[], meshes: ReadonlyMap<KernelResourceKey, FallbackMeshRecordLike>, materials: ReadonlyMap<KernelResourceKey, FallbackMaterialRecordLike>, clipCaps?:…`

### collectUsedCustomQueues

- **类型**: `function`
- **签名**: `(state: CustomQueueTableState) => Set<number>`

### COLOR_DOMAIN_DISPLAY_ENCODED

- **类型**: `const`
- **签名**: `2`

### COLOR_DOMAIN_LINEAR_HDR

- **类型**: `const`
- **签名**: `0`

### COLOR_DOMAIN_LINEAR_LDR

- **类型**: `const`
- **签名**: `1`

### commitScenePublication

- **类型**: `function`
- **签名**: `(publication: Pick<KernelScenePublication, "accept" | "reject">, receiver: Pick<RenderKernelExecutionTarget, "commitSceneDelta">, writer: SceneDeltaWriter, shadowChanged?: boolean) => Result<number, …`

### commitTemporalViewHistory

- **类型**: `function`
- **签名**: `(snapshot: TemporalViewHistorySnapshot, current: TemporalViewEvaluationInput, unjitteredViewProj: ArrayLike<number>) => void`

### CompactShadeBindingEntry

- **类型**: `interface`
- **签名**: `interface CompactShadeBindingEntry { binding; name; kind; storageFormat?; materialSlot?; sourceGroup1Binding? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `binding` | 是 | `number` |
| `name` | 是 | `string` |
| `kind` | 是 | `CompactShadeBindingKind` |
| `storageFormat` | 否 | `GPUTextureFormat \| undefined` |
| `materialSlot` | 否 | `number \| undefined` |
| `sourceGroup1Binding` | 否 | `number \| undefined` |

### CompactShadeBindingKind

- **类型**: `type`
- **签名**: `type CompactShadeBindingKind = | 'uniform-buffer' | 'read-only-storage-buffer' | 'uint-texture-2d' | 'write-only-storage-texture' | 'material-texture' | 'material-sampler'`

### compactShadeBindingToLayoutEntry

- **类型**: `function`
- **签名**: `(entry: CompactShadeBindingEntry) => KernelBindGroupLayoutEntry`

### CompactShadeHdrStorageFormat

- **类型**: `type`
- **签名**: `type CompactShadeHdrStorageFormat = 'rgba16float' | 'rgba32float'`

### CompactShadeProgramBuildResult

- **类型**: `type`
- **签名**: `type CompactShadeProgramBuildResult = | { readonly ok: true; readonly program: BuiltCompactShadeProgram; } | { readonly ok: false; readonly rejection: VisibilityMaterialRejection; }`

### CompactShadeShaderBuildInput

- **类型**: `interface`
- **签名**: `interface CompactShadeShaderBuildInput { entryPoint?; hdrStorageFormat?; forceTier0Layout?; extraParamVec4Count? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entryPoint` | 否 | `string \| undefined` |
| `hdrStorageFormat` | 否 | `CompactShadeHdrStorageFormat \| undefined` |
| `forceTier0Layout` | 否 | `boolean \| undefined` |
| `extraParamVec4Count` | 否 | `number \| undefined` |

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

### compute2DIndirectDispatch

- **类型**: `function`
- **签名**: `(itemCount: number, maxWorkgroupsPerDimension: number, workgroupSize?: number) => { readonly groups: number; readonly gx: number; readonly gy: number; readonly fits: boolean; }`

### computeBloomStageWeights

- **类型**: `function`
- **签名**: `(level: number, levelCount: number, radius: number, packed: boolean) => { readonly weight: number; readonly coarserWeight: number; }`
- **说明**: Authoritative Karis-weighted 13-tap Bloom prefilter with `bloomSmoothWidth` soft-knee threshold and `rg11b10ufloat` round-to-nearest-even (`bloomAttachmentColor`).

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

### computeCascadeSplitBounds

- **类型**: `function`
- **签名**: `(cascadeCount: number, maxDist: number, splitLambda: number | undefined) => readonly number[]`

### computeClipmapVsmProjection

- **类型**: `const`
- **签名**: `(input: VsmProjectionInput, state: VsmRetainedProjectionState) => VsmProjectionResult`

### computeCompactVsOutVaryingCount

- **类型**: `function`
- **签名**: `(cfg?: CompactVsOutConfig) => number`

### computeConservativeLightPageRect

- **类型**: `function`
- **签名**: `(minX: number, minY: number, minZ: number, maxX: number, maxY: number, maxZ: number, lightVp: ArrayLike<number>, padTexels?: number) => VsmPageRect | undefined`
- **说明**: Projects a world-space AABB `[minX, minY, minZ, maxX, maxY, maxZ]` into a conservative integer `[0..127]^2` virtual page rectangle under orthographic Reverse-Z `lightVp`.

### computeEnvPmremMipCount

- **类型**: `function`
- **签名**: `(faceSize: number) => { readonly faceSize: number; readonly mipCount: number; }`
- **说明**: Computes the exact power-of-two base face size and PMREM mip count (`>= 4`).

### computeFallbackTargetCascades

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput, light: KernelStandardLightInput, dx: number, dy: number, dz: number, cascadeCount: number, cascadeVps: readonly Float32Array[], cascadeCamPositions: readonly [numb…`

### computeForwardScreenDataAtlasExtent

- **类型**: `function`
- **签名**: `(width: number, height: number) => { readonly width: number; readonly height: number; }`
- **说明**: 2x2 tiled atlas extent for `forward-screen-data` (`(2 * W, 2 * H)`).

### computeForwardShadowFarDepth

- **类型**: `function`
- **签名**: `(clipSplits: ArrayLike<number>, cascadeCount: number) => number`
- **说明**: Reverse-Z viewport `minDepth` for directional depth-bounds culling (`max(0, clipSplits[cascadeCount - 1] - 1e-5)`).

### computeGroupAcceptability

- **类型**: `function`
- **签名**: `(tables: ClusterLodAssetTables, levelRanges: readonly (readonly [number, number])[]) => Uint8Array`
- **说明**: Computes which groups can EVER be accepted given static `DISABLED` flags and DAG input dependencies.

### computeInterleavedBounds

- **类型**: `function`
- **签名**: `(vertices: Float32Array, strideFloats: number) => { readonly min: [number, number, number]; readonly max: [number, number, number]; }`
- **说明**: Computes axis-aligned local bounds from interleaved vertices of the given float stride.

### computeMaterialHasPixelAnimation

- **类型**: `function`
- **签名**: `(mat: MaterialAsset | undefined) => boolean`

### computeMaterialRenderStateBits

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, transparent: boolean, additive: boolean, masked: boolean) => number`

### computeMaterialVelocityReactivity

- **类型**: `function`
- **签名**: `(mat: MaterialAsset | undefined) => number`

### computeMorphLocalAabb

- **类型**: `function`
- **签名**: `(baseAabb: ArrayLike<number>, targets: readonly Pick<MorphGeometryTargetInput, "position">[], weights: ArrayLike<number>, targetCount?: number, outAabb?: Float32Array) => Float32Array`
- **说明**: Computes a conservative local-space AABB enclosing every weighted morph target delta, including negative weights, rounded outward to IEEE-754 float32 bounds.

### computeNearLayerVsmProjection

- **类型**: `function`
- **签名**: `(input: VsmProjectionInput, state: VsmRetainedProjectionState) => VsmProjectionResult`

### computePointShadowBounds

- **类型**: `function`
- **签名**: `(position: readonly [number, number, number], range: number, worldToClip: Float32Array, width: number, height: number) => ForwardShadowProjectionRect | undefined`

### computePointShadowFaceMatricesReverseZ

- **类型**: `function`
- **签名**: `(position: readonly [number, number, number], near: number, far: number, outFaceVps: readonly Float32Array[], viewScratch?: Float32Array<ArrayBuffer>, projScratch?: Float32Array<ArrayBuffer>) => void`
- **说明**: Computes the 6 Reverse-Z (`[near, far] -> [1.0, 0.0]`) cube-face shadow view-projection matrices (`[+X, -X, +Y, -Y, +Z, -Z]`) for an omnidirectional PointLight, reflecting clip X to match WebGPU cubem

### computePointShadowFaces

- **类型**: `function`
- **签名**: `(baseSlot: number, camera: KernelStandardCameraInput, light: KernelStandardLightInput, cascadeLayerMasks: Uint32Array, cascadeVps: readonly Float32Array[], cascadeCamPositions: readonly [number, numb…`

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

### computeScDirectBudgets

- **类型**: `function`
- **签名**: `(rawAtlasSize: number) => ScDirectBudgets`

### computeShadowAtlasLayout

- **类型**: `function`
- **签名**: `(totalSlots: number, hasPointShadow: boolean, baseShadowMapSize: number) => ShadowAtlasLayout`

### computeSingleCascadeMatrix

- **类型**: `function`
- **签名**: `(c: number, cascadeCount: number, light: KernelStandardLightInput, dir: readonly [number, number, number], up: readonly [number, number, number], target: readonly [number, number, number], baseDist: …`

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

### computeStandardResourceMaterialRenderStateBits

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, transparent: boolean, additive: boolean, masked: boolean) => number`

### computeStereoEyeRects

- **类型**: `function`
- **签名**: `(width: number, height: number, layout: 0 | 1) => { readonly first: StereoEyeRect; readonly second: StereoEyeRect; }`
- **说明**: Computes exact integer eye viewport/scissor rects covering the full output surface with zero overlap and zero 1px center seam on odd widths or heights.

### computeTexelSnappedCascades

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput, light: KernelStandardLightInput, dx: number, dy: number, dz: number, tileDim: number, cascadeCount: number, cascadeVps: readonly Float32Array[], cascadeCullVps: re…`
- **说明**: Computes texel/page-snapped cascade shadow VP matrices in Reverse-Z WebGPU `[1, 0]` depth.

### computeTsrHistoryBudget

- **类型**: `function`
- **签名**: `(input: TsrHistoryBudgetInput, previousPersistentBytes?: number) => TsrHistoryBudgetInspection`

### computeTsrHistoryUpdateQuota

- **类型**: `function`
- **签名**: `(actualHistoryWidth: number, outputWidth: number, configuredMaxSamples?: number) => TsrComputedHistoryUpdateQuota`

### computeTsrJitter

- **类型**: `function`
- **签名**: `(frameIndex: number, renderWidth: number, renderHeight: number, renderScale: number, outNdc: [number, number], outPixels?: [number, number], usePrimePeriod?: boolean) => void`
- **说明**: Computes Halton(2, 3) subpixel jitter in input pixels `[-0.5, +0.5]` and NDC `[-1/W, +1/W]`.

### computeTsrPrevAtomicBufferBytes

- **类型**: `function`
- **签名**: `(inputExtentWidth: number, inputExtentHeight: number) => number`

### computeTsrPrevAtomicBufferWords

- **类型**: `function`
- **签名**: `(inputExtentWidth: number, inputExtentHeight: number) => number`

### computeTsrReprojectionFieldBytes

- **类型**: `function`
- **签名**: `(inputViewportWidth: number, inputViewportHeight: number) => number`

### computeTsrRollingIndexCount

- **类型**: `function`
- **签名**: `(interval: number) => number`

### computeTsrTheoricRejectionBlend

- **类型**: `function`
- **签名**: `(inputWidth: number, outputWidth: number, configuredMaxSamples?: number) => number`

### computeVirtualShadowMapReceiverDistance

- **类型**: `function`
- **签名**: `(receiverWorldPos: readonly [number, number, number], selectionOrigin: readonly [number, number, number], metric: VirtualShadowMapDistanceMetric, lightView?: ArrayLike<number> | undefined) => number`

### computeVsmBudgetDemandBreakdown

- **类型**: `function`
- **签名**: `(words: ArrayLike<number>, poolCapacity: number) => VsmBudgetDemandBreakdown`

### computeVsmFineLevelCount

- **类型**: `function`
- **签名**: `(clipmapLevels?: VirtualShadowMapClipmapLevelCount) => 1 | 2`

### computeVsmOuterPageRow

- **类型**: `function`
- **签名**: `(clipmapLevels?: VirtualShadowMapClipmapLevelCount) => number`

### computeVsmPageTableBytes

- **类型**: `function`
- **签名**: `(clipmapLevels?: VirtualShadowMapClipmapLevelCount) => number`

### computeVsmTableEntries

- **类型**: `function`
- **签名**: `(clipmapLevels?: VirtualShadowMapClipmapLevelCount) => number`

### computeVsmWorkListsWords

- **类型**: `function`
- **签名**: `(maxPhysicalPages: number, clipmapLevels?: VirtualShadowMapClipmapLevelCount) => number`
- **说明**: Computes `u32` word count of packed `s_work_lists` (`empty | dirty | missing`).

### CONTACT_SHADOW_UBO_FLOATS

- **类型**: `const`
- **签名**: `40`

### COPY_TEX_TO_BUFFER_FLAG

- **类型**: `const`
- **签名**: `2147483648`

### copyVsmRetainedProjectionState

- **类型**: `function`
- **签名**: `(src: VsmRetainedProjectionState, dst: VsmRetainedProjectionState) => void`

### CpuPerspectiveBarycentricsResult

- **类型**: `interface`
- **签名**: `interface CpuPerspectiveBarycentricsResult { valid; isFrontCcw; barycentrics; dbDx; dbDy; clipW }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `valid` | 是 | `boolean` |
| `isFrontCcw` | 是 | `boolean` |
| `barycentrics` | 是 | `readonly [number, number, number]` |
| `dbDx` | 是 | `readonly [number, number, number]` |
| `dbDy` | 是 | `readonly [number, number, number]` |
| `clipW` | 是 | `number` |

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

### createDebugDrawKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: DebugDrawKernelFeatureOptions) => Result<DebugDrawKernelFeatureHandle, KernelError>`
- **说明**: Creates a unified `DebugDrawKernelFeature` operating directly on `KernelRenderGraph` with shared `targets.sceneDepth` occlusion support and zero `packages/rhi` coupling.

### createDefaultMaterialSamplerDesc

- **类型**: `function`
- **签名**: `(maxAnisotropy?: number) => KernelSamplerDesc`

### createDepthOfFieldKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelOwnedAssetApi, options?: DepthOfFieldKernelFeatureOptions) => Result<DepthOfFieldKernelFeatureHandle, KernelError>`
- **说明**: Constructs the physical multi-pass Depth of Field `KernelRenderFeature`.

### createDepthPyramidKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: DepthPyramidKernelFeatureOptions) => Result<DepthPyramidKernelFeatureHandle, KernelError>`

### createFallbackSkinSliceCache

- **类型**: `function`
- **签名**: `() => FallbackSkinSliceCache`

### createForwardDirectionalShadowRouteAShaders

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: ForwardDirectionalShadowRouteAWgslOptions & { readonly depthFormat?: GPUTextureFormat | undefined; }) => Result<ForwardDirectionalShadowRouteAShaders, KernelError>`
- **说明**: Registers Route A `#5368` directional + lazy punctual shaders with Reverse-Z depth-bounds culling and per-channel `writeMask`.

### createForwardScreenDataShaders

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: CreateForwardScreenDataShadersOptions) => Result<ForwardScreenDataShaders, KernelError>`
- **说明**: Registers Route B `forward-contact-shadow` (`r8unorm`) & `forward-screen-compose` (`rgba16float`) shaders and neutral capsule textures.

### CreateForwardScreenDataShadersOptions

- **类型**: `interface`
- **签名**: `interface CreateForwardScreenDataShadersOptions { atlasFormat? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `atlasFormat` | 否 | `GPUTextureFormat \| undefined` |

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

### createOpaqueFogKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: OpaqueFogKernelFeatureOptions) => Result<OpaqueFogKernelFeatureHandle, KernelError>`
- **说明**: Creates a `KernelRenderFeature` wrapper around `addOpaqueFogPasses` (`'kernel.opaque-fog'`), ordered strictly after SSS/SSR/planar-reflection and before volumetric clouds & water.

### createOpaqueFogShaderCache

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi) => OpaqueFogShaderCache`
- **说明**: Creates a lazy per-(mode, format, sampleCount) shader cache for opaque fog passes.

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

### createScDirectResources

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, name: string, initialAtlasSize: number) => Result<ScDirectResources, KernelError>`

### createSceneVelocityKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: SceneVelocityKernelFeatureOptions) => Result<SceneVelocityKernelFeatureHandle, KernelError>`

### createSharedHzbKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: Omit<DepthPyramidKernelFeatureOptions, "mode">) => Result<DepthPyramidKernelFeatureHandle, KernelError>`
- **说明**: Convenience constructor for a feature that publishes the single shared per-view padded HZB via `depth-pyramid.ts`, reusing `targets.extras.hzb` whenever already constructed.

### createSparseRcResources

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, name: string, maxProbes?: number, traceBudget?: number) => Result<SparseRcResources, KernelError>`

### createSparseRcState

- **类型**: `function`
- **签名**: `(maxProbes?: number, traceBudget?: number) => SparseRcState`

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

### createStandardOutputV2ParamsBuffer

- **类型**: `function`
- **签名**: `() => StandardOutputV2ParamsScratch`
- **说明**: Create one pre-allocated 160-byte scratch bank for zero-allocation per-frame V2 packing.

### createStandardResources

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, supports4Bgl: boolean, hdrFormat: GPUTextureFormat, outputFormat: GPUTextureFormat, uiOverlayStraight: boolean, specularAaWgsl?: string, environmentMultiScatteringWgsl?: stri…`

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

### createVfxKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: VfxKernelFeatureOptions) => Result<VfxKernelFeatureHandle, KernelError>`
- **说明**: Creates a depth-tested billboard VFX `KernelRenderFeature` over `KernelRenderGraph`.

### createVsmRetainedProjectionState

- **类型**: `function`
- **签名**: `() => VsmRetainedProjectionState`

### createWaterAdvancedKernelFeature

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, options?: WaterAdvancedKernelFeatureOptions) => Result<WaterAdvancedKernelFeatureHandle, KernelError>`
- **说明**: Creates the Underwater View, Meniscus & Analytic Wave-Hessian Caustics `KernelRenderFeature` on `KernelRenderGraph`, compiling `WATER_UNDERWATER_WGSL` directly from `@forgeax/engine-shader`.

### createWaveERendererState

- **类型**: `function`
- **签名**: `() => WaveERendererState`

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

### customBindingEntryEqual

- **类型**: `function`
- **签名**: `(a: KernelStandardMaterialCustomBinding, b: KernelStandardMaterialCustomBinding) => boolean`

### customBindingsEqual

- **类型**: `function`
- **签名**: `(a: readonly KernelStandardMaterialCustomBinding[] | undefined, b: readonly KernelStandardMaterialCustomBinding[] | undefined) => boolean`

### CustomCardCaptureQueueEntry

- **类型**: `interface`
- **签名**: `interface CustomCardCaptureQueueEntry { queue; shaderId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `queue` | 是 | `number` |
| `shaderId` | 是 | `ShaderProgramId` |

### CustomQueueTableState

- **类型**: `interface`
- **签名**: `interface CustomQueueTableState { customShadowQueueByShader; customShadowQueueList; customDeferredGbufferQueueList; customScreenShadowQueueList; customGBufferQueueByKey; customGBufferQueueList; customCardCaptureQueueList }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `customShadowQueueByShader` | 是 | `Map<number \| string, number>` |
| `customShadowQueueList` | 是 | `CustomShadowQueueEntry[]` |
| `customDeferredGbufferQueueList` | 是 | `KernelCustomDeferredGbufferQueue[]` |
| `customScreenShadowQueueList` | 是 | `CustomScreenShadowQueueEntry[]` |
| `customGBufferQueueByKey` | 是 | `Map<string, number>` |
| `customGBufferQueueList` | 是 | `(CustomCardCaptureQueueEntry & { readonly skinned?: boolean })[]` |
| `customCardCaptureQueueList` | 是 | `CustomCardCaptureQueueEntry[]` |

### CustomScreenShadowQueueEntry

- **类型**: `type`
- **签名**: `type CustomScreenShadowQueueEntry = NonNullable< KernelStandardPipelineFrame['customScreenShadowQueues'] >[number]`

### CustomShadowQueueEntry

- **类型**: `type`
- **签名**: `type CustomShadowQueueEntry = KernelStandardPipelineFrame['customShadowQueues'][number]`

### DEBUG_LINES_LAYOUT

- **类型**: `const`
- **签名**: `readonly (readonly KernelBindGroupLayoutEntry[])[]`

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

### debugLineVertexLayout

- **类型**: `function`
- **签名**: `() => readonly GPUVertexBufferLayout[]`

### DecodedTsrDiagnosticAtlas

- **类型**: `interface`
- **签名**: `interface DecodedTsrDiagnosticAtlas { ticket; pixels; at }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ticket` | 是 | `TsrDiagnosticFrameTicket` |
| `pixels` | 是 | `readonly DecodedTsrDiagnosticPixel[]` |
| `at` | 是 | `(outputX: number, outputY: number) => DecodedTsrDiagnosticPixel \| undefined` |

### DecodedTsrDiagnosticPixel

- **类型**: `interface`
- **签名**: `interface DecodedTsrDiagnosticPixel { outputXY; historyValid; historySampleValid; disoccluded; resurrected; motionPixels; previousPixel; prevValidity, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `outputXY` | 是 | `readonly [number, number]` |
| `historyValid` | 是 | `boolean` |
| `historySampleValid` | 是 | `boolean` |
| `disoccluded` | 是 | `boolean` |
| `resurrected` | 是 | `boolean` |
| `motionPixels` | 是 | `readonly [number, number]` |
| `previousPixel` | 是 | `readonly [number, number]` |
| `prevValidity` | 是 | `number` |
| `newValidity` | 是 | `number` |
| `rejectionLfr` | 是 | `number` |
| `reactive` | 是 | `number` |
| `disableClamp` | 是 | `number` |
| `currentFilteredColor` | 是 | `TsrDiagnosticAttributedValue<readonly [number, number, number]>` |
| `rawHistoryColor` | 是 | `TsrDiagnosticAttributedValue<readonly [number, number, number]>` |
| `clampedHistoryColor` | 是 | `TsrDiagnosticAttributedValue<readonly [number, number, number]>` |
| `currentBlendWeight` | 是 | `TsrDiagnosticAttributedValue<number>` |
| `historyBlendWeight` | 是 | `TsrDiagnosticAttributedValue<number>` |
| `finalOutputColor` | 是 | `TsrDiagnosticAttributedValue<readonly [number, number, number]>` |

### decodeDualViewGpuStreamingPageRequests

- **类型**: `function`
- **签名**: `(headerU32: Uint32Array, recordsU32: Uint32Array) => ClusterLodDualViewDemandBatch`

### decodeGpuStreamingPageRequests

- **类型**: `function`
- **签名**: `(headerU32: Uint32Array, recordsU32: Uint32Array) => ClusterLodDecodedGpuRequestBatch`
- **说明**: Decodes raw GPU request header + request records and deduplicates across instances and views, keeping the maximum priority per `(assetIndex, assetGeneration, pageId)`.

### decodeTangentFrame32Word

- **类型**: `function`
- **签名**: `(word: number, out: Float32Array | number[], offset?: number) => void`

### decodeTsrDiagnosticAtlas

- **类型**: `function`
- **签名**: `(rawBytes: Uint8Array, ticket: TsrDiagnosticFrameTicket) => DecodedTsrDiagnosticAtlas`

### decodeVirtualShadowMapAttribution

- **类型**: `function`
- **签名**: `(input: DecodeVirtualShadowMapAttributionInput) => VirtualShadowMapAttributionSnapshot`

### DecodeVirtualShadowMapAttributionInput

- **类型**: `interface`
- **签名**: `interface DecodeVirtualShadowMapAttributionInput { frameIndex; projectionGeneration; clipmapLevels?; cacheMode; boundsConvergenceEnabled; poolCapacityPages?; maxRasterWindows; regularCasterCount, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameIndex` | 是 | `number` |
| `projectionGeneration` | 是 | `number` |
| `clipmapLevels` | 否 | `VirtualShadowMapClipmapLevelCount \| undefined` |
| `cacheMode` | 是 | `VirtualShadowMapCacheMode` |
| `boundsConvergenceEnabled` | 是 | `boolean` |
| `poolCapacityPages` | 否 | `number \| undefined` |
| `maxRasterWindows` | 是 | `number` |
| `regularCasterCount` | 是 | `number` |
| `nearClusterInstanceCount` | 是 | `number` |
| `middleClusterInstanceCount` | 否 | `number \| undefined` |
| `outerClusterInstanceCount` | 是 | `number` |
| `clusterBatchSlices` | 是 | `readonly { readonly baseDrawOffsetU32: number; readonly batchSize: number; readonly levelIndex?: 0 …` |
| `countersWords` | 是 | `Uint32Array` |
| `windowsWords` | 是 | `Uint32Array` |
| `pageFlagsWords` | 是 | `Uint32Array` |
| `regularIndirectWords` | 否 | `Uint32Array \| undefined` |
| `clusterWinCountersWords` | 否 | `Uint32Array \| undefined` |
| `clusterWindowIndicesWords` | 否 | `Uint32Array \| undefined` |
| `clusterWinCountersHeaderWords` | 是 | `number` |
| `projectedShadow` | 否 | `\| { readonly width: number; readonly height: number; readonly rgba: Uint8Array; } \| undefined` |

### decodeVirtualShadowMapCounters

- **类型**: `function`
- **签名**: `(words: Uint32Array, frameIndex: number, projectionGeneration: number) => VirtualShadowMapGpuTelemetry`

### decodeVirtualShadowMapOwnership

- **类型**: `function`
- **签名**: `(input: { readonly pageTableWords: Uint32Array; readonly pageFlagsWords: Uint32Array; readonly slotMetaWords: Uint32Array; readonly maxPhysicalPages: number; readonly frameIndex: number; readonly com…`

### decodeVirtualShadowMapProjectedPixel

- **类型**: `function`
- **签名**: `(rByte: number, gByte: number, bByte: number, aByte: number) => VirtualShadowMapProjectedPixelMeta`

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

### DEFAULT_GROUND

- **类型**: `const`
- **签名**: `readonly [0.1, 0.1, 0.12]`

### DEFAULT_MATERIAL_SAMPLER_MAX_ANISOTROPY

- **类型**: `const`
- **签名**: `4`

### DEFAULT_SKY

- **类型**: `const`
- **签名**: `readonly [0.2, 0.22, 0.25]`

### DEFAULT_STATIC_SHADOW_BUDGET_BYTES

- **类型**: `const`
- **签名**: `number`

### DEFAULT_STATIC_SHADOW_SETTLE_FRAMES

- **类型**: `const`
- **签名**: `8`
- **说明**: UE5 `ComputeWholeSceneShadowCacheModes` settle hysteresis (PR #4979): hold single merged pass for 8 frames after any shadow VP movement before rebuilding a split static shadow layer.

### DeferredGBufferTargets

- **类型**: `interface`
- **签名**: `interface DeferredGBufferTargets { normalPacked; specular; albedo; context; receiver; visibleSurface; temporal; screenAo, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `normalPacked` | 是 | `KernelGraphTextureHandle` |
| `specular` | 是 | `KernelGraphTextureHandle` |
| `albedo` | 是 | `KernelGraphTextureHandle` |
| `context` | 是 | `KernelGraphTextureHandle \| undefined` |
| `receiver` | 是 | `KernelGraphTextureHandle \| undefined` |
| `visibleSurface` | 是 | `KernelGraphTextureHandle \| undefined` |
| `temporal` | 是 | `KernelGraphTextureHandle \| undefined` |
| `screenAo` | 是 | `KernelGraphTextureHandle \| undefined` |
| `reflectionFallback` | 是 | `KernelGraphTextureHandle \| undefined` |
| `specularResponse` | 是 | `KernelGraphTextureHandle \| undefined` |
| `subsurfaceDiffuse` | 是 | `KernelGraphTextureHandle \| undefined` |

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
- **说明**: Authoritative binding 3 slot for texture_depth_multisampled_2d in MSAA HZB compute seed.

### depthFormatHasStencil

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => boolean`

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

### deriveStandardMaterialProgramKey

- **类型**: `function`
- **签名**: `(input: StandardMaterialShaderBuildInput) => StandardMaterialProgramKey`

### deriveTemporalViewEvaluationInput

- **类型**: `function`
- **签名**: `(frame: KernelStandardPipelineFrame, width: number, height: number, viewIdOverride?: string) => TemporalViewEvaluationInput`

### deriveVisibilityCompactShadeStructuralKey

- **类型**: `function`
- **签名**: `(input: CompactShadeShaderBuildInput, extraCustomBindings?: readonly CompactShadeBindingEntry[]) => string`
- **说明**: Derives a deterministic, collision-free pre-WGSL structural cache key covering every field of `CompactShadeShaderBuildInput` and `extraCustomBindings` that determines compile-time eligibility, bind-gr

### destroyKernelDepthPyramidShaders

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, shaders: KernelDepthPyramidShaders) => void`
- **说明**: Destroys every non-zero shader program owned by a `KernelDepthPyramidShaders` set.

### destroyScDirectResources

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, sc: ScDirectResources) => void`

### destroyShaderIdRecord

- **类型**: `function`
- **签名**: `(destroyShaderProgram: (id: ShaderProgramId) => void, shaders: object) => void`

### destroySparseRcResources

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, rc: SparseRcResources) => void`

### didMaterialShadowStateChange

- **类型**: `function`
- **签名**: `(prevInput: KernelStandardMaterialInput, nextInput: KernelStandardMaterialInput) => boolean`

### dielectricReflectance

- **类型**: `function`
- **签名**: `(ior: number) => number`
- **说明**: The default dielectric is 4% at normal incidence.

### DIRECT_LIGHT_SLOT_BYTES

- **类型**: `const`
- **签名**: `number`

### DIRECT_LIGHT_SLOT_FLOATS

- **类型**: `const`
- **签名**: `28`

### DIRECT_OUTPUT_FLAG_DISPLAY_P3

- **类型**: `const`
- **签名**: `1`

### DIRECT_OUTPUT_FLAG_DITHER

- **类型**: `const`
- **签名**: `2`

### DIRECT_OUTPUT_FLAG_HONOR_MATERIAL_TONE_MAPPED

- **类型**: `const`
- **签名**: `8`

### DIRECT_OUTPUT_FLAG_PREMULTIPLIED_ALPHA

- **类型**: `const`
- **签名**: `4`

### DIRECT_OUTPUT_UNIFORM_FLOATS

- **类型**: `const`
- **签名**: `4`

### directionalCascadeDue

- **类型**: `function`
- **签名**: `(cascade: number, frame: number) => boolean`
- **说明**: Cascade 0 plus at most one far cascade is due on a content-miss frame: period = 2^c, firing when `frame % period === period / 2`.

### directionalFilterCode

- **类型**: `function`
- **签名**: `(shadowLight: KernelStandardLightInput | undefined) => number`

### directOutputTonemapMode

- **类型**: `function`
- **签名**: `(mode: KernelTonemapMode | "aces-filmic" | undefined) => number`
- **说明**: Resolve numeric `TONEMAP_SHADER_MODE` for a `KernelTonemapMode` string.

### DirectOutputUniformInput

- **类型**: `interface`
- **签名**: `interface DirectOutputUniformInput { enabled; tonemapCode; encodeSrgb; whitePoint?; outputColorSpace?; outputDither?; premultipliedAlpha?; honorMaterialToneMapped? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `tonemapCode` | 是 | `number` |
| `encodeSrgb` | 是 | `boolean` |
| `whitePoint` | 否 | `number \| undefined` |
| `outputColorSpace` | 否 | `'srgb' \| 'display-p3' \| undefined` |
| `outputDither` | 否 | `boolean \| undefined` |
| `premultipliedAlpha` | 否 | `boolean \| undefined` |
| `honorMaterialToneMapped` | 否 | `boolean \| undefined` |

### directOutputViewControl

- **类型**: `function`
- **签名**: `(camera: { readonly tonemap?: KernelTonemapMode | "aces-filmic" | undefined; readonly exposure?: number | undefined; readonly whitePoint?: number | undefined; }, effectiveColorSpace: "srgb" | "displa…`
- **说明**: Build the DirectOutput view control from camera settings and negotiated output gamut.

### DirectOutputViewControl

- **类型**: `interface`
- **签名**: `interface DirectOutputViewControl { tonemapMode; exposure; whitePoint; outputGamut }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tonemapMode` | 是 | `number` |
| `exposure` | 是 | `number` |
| `whitePoint` | 是 | `number` |
| `outputGamut` | 是 | `0 \| 1` |

### DirectRowEncodedDrawSnapshot

- **类型**: `interface`
- **签名**: `interface DirectRowEncodedDrawSnapshot { sceneRow; meshId; materialId; indexCount; instanceCount; firstIndex; baseVertex; byteOffset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneRow` | 是 | `number` |
| `meshId` | 是 | `MeshId` |
| `materialId` | 是 | `MaterialId` |
| `indexCount` | 是 | `number` |
| `instanceCount` | 是 | `number` |
| `firstIndex` | 是 | `number` |
| `baseVertex` | 是 | `number` |
| `byteOffset` | 是 | `number` |

### DirectRowIndirectDrawOptions

- **类型**: `interface`
- **签名**: `interface DirectRowIndirectDrawOptions { queueMin; queueMax; layerMask; viewUniformOffset; viewUniformLength; extraBindings; overrideShader?; passAttachmentId, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `queueMin` | 是 | `number` |
| `queueMax` | 是 | `number` |
| `layerMask` | 是 | `number` |
| `viewUniformOffset` | 是 | `number` |
| `viewUniformLength` | 是 | `number` |
| `extraBindings` | 是 | `BindingSetId \| 0` |
| `overrideShader` | 否 | `ShaderProgramId \| undefined` |
| `passAttachmentId` | 是 | `number` |
| `viewProj` | 是 | `Float32Array` |
| `seededDepth` | 否 | `boolean \| undefined` |
| `recordMainPassDraws` | 否 | `boolean \| undefined` |

### DirectRowIndirectDrawPool

- **类型**: `class`
- **签名**: `class DirectRowIndirectDrawPool { wrapAssets(), recordShaderDesc(), deleteShaderDesc(), beginBatch(), endBatch(), beginView(), getDirectRowShader(), ensureIndirectCapacity() }`

### DirectRowIndirectMaterialMeta

- **类型**: `interface`
- **签名**: `interface DirectRowIndirectMaterialMeta { shaderProgramId; renderStateBits }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shaderProgramId` | 是 | `ShaderProgramId` |
| `renderStateBits` | 是 | `number` |

### DirectRowIndirectObjectInfo

- **类型**: `interface`
- **签名**: `interface DirectRowIndirectObjectInfo { meshId; materialId; submeshStart; queue; baseQueue?; layerMask; objFlags; world, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshId` | 是 | `MeshId` |
| `materialId` | 是 | `MaterialId` |
| `submeshStart` | 是 | `number` |
| `queue` | 是 | `number` |
| `baseQueue` | 否 | `number \| undefined` |
| `layerMask` | 是 | `number` |
| `objFlags` | 是 | `number` |
| `world` | 是 | `Float32Array` |
| `offset` | 是 | `number` |
| `localBoundsMin` | 是 | `readonly [number, number, number]` |
| `localBoundsMax` | 是 | `readonly [number, number, number]` |
| `skinned` | 是 | `boolean` |

### downgradeDeferredGbufferTemporalToScene4Bgl

- **类型**: `function`
- **签名**: `(code: string) => string`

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

### DRAW_PASS_VARIANT_SHIFT

- **类型**: `const`
- **签名**: `9`
- **说明**: Bits 9..15 supply the opted-in opaque fragment pipeline constant.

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
- **签名**: `type DynamicTextureUploadSource = Uint8Array | unknown`

### EMPTY_LENS_POST_HANDLES

- **类型**: `const`
- **签名**: `LensPostFrameHandles`

### EMPTY_MOTION_BLUR_HANDLES

- **类型**: `const`
- **签名**: `MotionBlurFrameHandles`

### encodeClusterLodPairedIndirectDraws

- **类型**: `function`
- **签名**: `(pass: KernelGraphRasterEncoder, draws: readonly ClusterLodPreparedInstanceDraw[] | undefined, rowSliceBgs: readonly BindingSetId[], opts: ClusterLodRasterEncodeOptions) => number`

### encodeDirectOutputClearColor

- **类型**: `function`
- **签名**: `(color: readonly [number, number, number, number], exposure: number, tonemapCode: number, encodeSrgb: boolean) => readonly [number, number, number, number]`

### encodeDirectOutputColor

- **类型**: `function`
- **签名**: `(rgba: readonly [number, number, number, number], control: DirectOutputViewControl, options?: { readonly encodeSrgb?: boolean; readonly premultipliedAlpha?: boolean; }) => readonly [number, number, n…`
- **说明**: Tone-map and display-encode a linear RGBA color identically to `tone-mapping.wgsl` + `output-encoding.wgsl`, supporting real `whitePoint`, Display-P3, and premultiplied alpha.

### encodeFallbackDepthDraws

- **类型**: `function`
- **签名**: `(pass: KernelGraphRasterEncoder, batches: readonly PreparedFallbackDepthBatch[], staticShader: ShaderProgramId, instancedShader: ShaderProgramId, skinnedShader: ShaderProgramId, maskedShader?: Shader…`

### encodeFeatureTopologyKey

- **类型**: `function`
- **签名**: `(features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], topology?: KernelStandardGraphTopology) => string`

### encodeInvertedChannelMask

- **类型**: `function`
- **签名**: `(lightingChannels: number | undefined) => number`

### encodeKernelShadingModelCode

- **类型**: `function`
- **签名**: `(model: KernelShadingModel | undefined) => number`

### encodePlanarCaptureGeometryPass

- **类型**: `function`
- **签名**: `(args: PlanarCapturePassDrawArgs) => void`

### encodeStandardViewRenderFlags

- **类型**: `function`
- **签名**: `(input: Omit<KernelStandardFrameInput, "objects">, shadowLight: KernelStandardLightInput | undefined, hasContactShadow?: boolean, isMsaa?: boolean, temporalActive?: boolean, temporalFrameIndex?: numb…`

### encodeSubsurfaceCompactProfile

- **类型**: `function`
- **签名**: `(rgb: readonly [number, number, number]) => number`
- **说明**: Encodes a RGB millimetre mean-free-path triplet `[r, g, b]` into a 24-bit compact profile entry.

### encodeTangentFrame32Word

- **类型**: `function`
- **签名**: `(nxIn: number, nyIn: number, nzIn: number, txIn: number, tyIn: number, tzIn: number, handedness?: number) => number`

### encodeVirtualShadowMapProjectedAlphaByte

- **类型**: `function`
- **签名**: `(input: { readonly isReceiver: boolean; readonly resolved: boolean; readonly wantedLevel?: VirtualShadowMapLevelId | undefined; readonly sampledLevel?: VirtualShadowMapLevelId | null | undefined; rea…`

### ensurePostProcessCoveragePass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], allocated: StandardGraphTargets) => Result<void, KernelErro…`

### ensureScDirectBuffers

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, name: string, sc: ScDirectResources, rawAtlasSize: number) => void`

### ensureSharedPostSceneColorHalf

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], targets: MutableKern…`
- **说明**: Authoritative §2.2 shared `post-scene-color-half` resolution & emission: 1.

### ensureSharedViewHzb

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, targets: MutableKernelPipelineTargets, depthSource: KernelGraphTextureHandle, deps?: Standa…`
- **说明**: Single shared per-view HZB builder (replaces duplicate Forward HZB builders): memoizes into `targets.extras['hzb']` + `hzbPlan`, shared across Route A inline AO, Deferred GTAO, Forward Inline SSR, and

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

### environmentScale

- **类型**: `function`
- **签名**: `(value: number | undefined) => number`

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### estimateInstanceCutFromTierProxy

- **类型**: `function`
- **签名**: `(proxy: ClusterLodAssetTierProxy, maxLodLevel: number, world: Float32Array, worldOff: number, camOrigin: readonly [number, number, number], camForward: readonly [number, number, number], uniformScale…`
- **说明**: Estimates selected clusters & indices in O(slabCount <= 8) sphere projections without walking the full DAG group/cluster tables on CPU.

### evaluateClusterLodHierarchyFilterCpu

- **类型**: `function`
- **签名**: `(args: { readonly tables: ClusterLodAssetTables; readonly hierarchy: ClusterLodHierarchyData; readonly accept: Uint8Array; readonly world: Float32Array; readonly worldOffset?: number | undefined; rea…`
- **说明**: Exact CPU mirror of `cs_cluster_lod_traverse` for T04 verification against GPU traversal.

### evaluateDualViewCpuStreamingPageRequests

- **类型**: `function`
- **签名**: `(views: readonly ClusterLodDualViewSpec[], instances: readonly ClusterLodDualViewInstanceInput[], maxRequests?: number) => ClusterLodDualViewDemandBatch`

### evaluatePerspectiveBarycentricsCpu

- **类型**: `function`
- **签名**: `(pixelCenter: readonly [number, number], viewportRect: readonly [number, number, number, number], clip0: readonly [number, number, number, number], clip1: readonly [number, number, number, number], c…`
- **说明**: CPU reference mirror of WGSL `evaluatePerspectiveBarycentrics` using homogeneous 2D clip-space edge functions and the quotient rule so near-plane straddling triangles (`w <= 0`) stay exact.

### evaluateTemporalViewResetReason

- **类型**: `function`
- **签名**: `(current: TemporalViewEvaluationInput, previous: TemporalViewHistorySnapshot | undefined) => TemporalViewResetReason | undefined`

### evaluateTsrAtomicOcclusionCapability

- **类型**: `function`
- **签名**: `(input: TsrAtomicOcclusionCapabilityInput) => TsrAtomicOcclusionCapabilityResult`

### evaluateTypedShadowFrameCache

- **类型**: `function`
- **签名**: `(input: TypedShadowFrameCacheInput) => Result<TypedShadowFrameCacheResult, KernelError>`
- **说明**: Evaluates per-slot CSM stagger cadence, split static/dynamic CSM caching, and per-array dirty layer masks over `KernelShadowCacheController` and `KernelTypedShadowArrayPool`.

### EXTENDED_LIGHTING_REQUIRED_SAMPLED_TEXTURES

- **类型**: `const`
- **签名**: `28`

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

### extractCameraFrustumRays

- **类型**: `function`
- **签名**: `(viewProj: Float32Array, invVpScratch: Float32Array, camPos: readonly [number, number, number]) => CameraFrustumRays | undefined`

### extractCameraNearFarOrtho

- **类型**: `function`
- **签名**: `(camera: Omit<KernelStandardFrameInput, "objects">["camera"]) => readonly [number, number, boolean]`

### extractFrustumPlanes

- **类型**: `function`
- **签名**: `(vp: ArrayLike<number>, out24: Float32Array, dropNearPlane?: boolean) => void`
- **说明**: Extracts 6 normalized Gribb-Hartmann frustum planes (`[nx, ny, nz, d]` x 6) from a column-major WebGPU (`z in [0, 1]`) view-projection matrix into `out24`.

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

### extractRigidUniformPositiveScale

- **类型**: `function`
- **签名**: `(world: Float32Array, off?: number) => number | undefined`

### extractVelocityMaterialBaseProps

- **类型**: `function`
- **签名**: `(mat: MaterialAsset | undefined, finishSurfaceOnly?: boolean, classifyCoverage?: boolean) => SceneVelocityMaterialDrawProps`

### f32ToBits

- **类型**: `function`
- **签名**: `(v: number) => number`

### FALLBACK_DEPTH_UBO_FLOATS

- **类型**: `const`
- **签名**: `48`

### FALLBACK_EMPTY_SKIN_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `Uint8Array<ArrayBuffer>`

### FALLBACK_INSTANCE_PAGE_SIZE

- **类型**: `const`
- **签名**: `128`

### FALLBACK_SCENE_ATMO_OFFSET

- **类型**: `const`
- **签名**: `number`

### FALLBACK_SCENE_CLIP_EXT_OFFSET

- **类型**: `const`
- **签名**: `number`

### FALLBACK_SCENE_CLUSTER_OFFSET

- **类型**: `const`
- **签名**: `number`

### FALLBACK_SCENE_DIRECT_OFFSET

- **类型**: `const`
- **签名**: `number`

### FALLBACK_SCENE_PCSS_OFFSET

- **类型**: `const`
- **签名**: `number`

### FALLBACK_SCENE_SSR_OFFSET

- **类型**: `const`
- **签名**: `number`

### FALLBACK_SCENE_TRANSLATED_WORLD_OFFSET

- **类型**: `const`
- **签名**: `number`

### FALLBACK_SCENE_UBO_FLOATS

- **类型**: `const`
- **签名**: `number`

### FallbackDepthPageScratch

- **类型**: `interface`
- **签名**: `interface FallbackDepthPageScratch { f32?; bytes?; skinBytes?; skinCache? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `f32` | 否 | `Float32Array` |
| `bytes` | 否 | `Uint8Array` |
| `skinBytes` | 否 | `Uint8Array` |
| `skinCache` | 否 | `FallbackSkinSliceCache` |

### FallbackMaterialRecordLike

- **类型**: `interface`
- **签名**: `interface FallbackMaterialRecordLike { uniformStandardOnly?; standardParent?; input; transparent; masked; unlit; baseColor; emissive, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uniformStandardOnly` | 否 | `boolean \| undefined` |
| `standardParent` | 否 | `\| StandardMaterialParent \| undefined` |
| `input` | 是 | `KernelStandardMaterialInput` |
| `transparent` | 是 | `boolean` |
| `masked` | 是 | `boolean` |
| `unlit` | 是 | `boolean` |
| `baseColor` | 是 | `readonly [number, number, number, number]` |
| `emissive` | 是 | `readonly [number, number, number]` |
| `roughness` | 是 | `number` |
| `metallic` | 是 | `number` |
| `baseColorTexId` | 是 | `TextureId \| undefined` |
| `normalTexId` | 否 | `TextureId \| undefined` |
| `metallicRoughnessTexId` | 否 | `TextureId \| undefined` |
| `emissiveTexId` | 否 | `TextureId \| undefined` |
| `occlusionTexId` | 否 | `TextureId \| undefined` |
| `samplerId` | 否 | `SamplerId \| undefined` |
| `params` | 否 | `Float32Array \| undefined` |
| `customBindingTexIds` | 否 | `readonly (TextureId \| undefined)[] \| undefined` |
| `uniformFallbackSurface` | 否 | `\| KernelUniformFallbackSurfaceSpec \| undefined` |

### FallbackMeshRecordLike

- **类型**: `interface`
- **签名**: `interface FallbackMeshRecordLike { meshId; skinned; isUint32Index; submeshes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshId` | 是 | `MeshId` |
| `skinned` | 是 | `boolean` |
| `isUint32Index` | 是 | `boolean` |
| `submeshes` | 是 | `readonly { readonly firstIndex: number; readonly indexCount: number; readonly baseVertex: number; r…` |

### FallbackShaderHostLike

- **类型**: `interface`
- **签名**: `interface FallbackShaderHostLike { resources; hdrFormat; float16Filterable; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resources` | 是 | `Pick<StandardResources, 'getStandardParent'>` |
| `hdrFormat` | 是 | `GPUTextureFormat` |
| `float16Filterable` | 是 | `boolean` |
| `assets` | 是 | `Pick<KernelAssetApi, 'registerShaderProgram'>` |

### FallbackShadowUniformInput

- **类型**: `interface`
- **签名**: `interface FallbackShadowUniformInput { hasShadow; shadowVp?; shadowVps?; cascadeCount?; totalShadowSlots?; spotShadowSlots?; atlasCols?; atlasRows?, … (+21) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasShadow` | 是 | `boolean` |
| `shadowVp` | 否 | `Float32Array \| undefined` |
| `shadowVps` | 否 | `readonly Float32Array[] \| undefined` |
| `cascadeCount` | 否 | `number \| undefined` |
| `totalShadowSlots` | 否 | `number \| undefined` |
| `spotShadowSlots` | 否 | `\| readonly { readonly lightIndex: number; readonly slot: number }[] \| undefined` |
| `atlasCols` | 否 | `number \| undefined` |
| `atlasRows` | 否 | `number \| undefined` |
| `cascadeSplits` | 否 | `Float32Array \| undefined` |
| `shadowMapSize` | 是 | `number` |
| `shadowMapHeight` | 否 | `number \| undefined` |
| `shadowLight` | 否 | `KernelStandardLightInput \| undefined` |
| `hasContactMask` | 是 | `boolean` |
| `directTargetOutput` | 否 | `boolean \| undefined` |
| `preExposure` | 否 | `number \| undefined` |
| `clusterMeta` | 否 | `KernelClusterFallbackTextureMeta \| undefined` |
| `directOutputModePlusOne` | 否 | `number \| undefined` |
| `directOutputEncodeSrgb` | 否 | `boolean \| undefined` |
| `ssrPrevViewProj` | 否 | `Float32Array \| undefined` |
| `ssrActive` | 否 | `boolean \| undefined` |
| `ssrMaxDistance` | 否 | `number \| undefined` |
| `ssrThickness` | 否 | `number \| undefined` |
| `ssrMaxRoughness` | 否 | `number \| undefined` |
| `hasForwardSsaoMask` | 否 | `boolean \| undefined` |
| `externalOpaqueFog` | 否 | `boolean \| undefined` |
| `solarTransmittance` | 否 | `boolean \| undefined` |
| `surfaceMipBias` | 否 | `number \| undefined` |
| `outputDither` | 否 | `boolean \| undefined` |
| `premultipliedAlpha` | 否 | `boolean \| undefined` |

### FallbackSkinSliceCache

- **类型**: `interface`
- **签名**: `interface FallbackSkinSliceCache { emptySlice; localByJoints; worldByJoints }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `emptySlice` | 是 | `UniformSliceRef \| undefined` |
| `localByJoints` | 是 | `Map<Float32Array, UniformSliceRef>` |
| `worldByJoints` | 是 | `Map<Float32Array, UniformSliceRef>` |

### FEATURE_POINTS_LINES

- **类型**: `const`
- **签名**: `"kernel.points-lines"`

### FEATURE_SCENE_VELOCITY

- **类型**: `const`
- **签名**: `"kernel.scene-velocity"`

### FEATURE_SSGI

- **类型**: `const`
- **签名**: `"kernel.ssgi"`

### findFreeCustomGBufferQueue

- **类型**: `function`
- **签名**: `(used: ReadonlySet<number>) => number | undefined`

### findFreeCustomShadowQueue

- **类型**: `function`
- **签名**: `(used: ReadonlySet<number>, transparent: boolean, skinned?: boolean) => number | undefined`

### findFreeForwardOnlyCustomQueue

- **类型**: `function`
- **签名**: `(used: ReadonlySet<number>, skinned: boolean) => number | undefined`

### findSubsurfaceScatterFeature

- **类型**: `function`
- **签名**: `<Frame>(features: readonly KernelRenderFeature<Frame>[], name?: string) => KernelRenderFeature<Frame> | undefined`
- **说明**: Finds the active subsurface-scatter feature in a pipeline feature list so Deferred lane builders can install it immediately after Deferred Lighting + GI and before `tsr-measure-opaque` / Deferred SSR 

### finishRemainingPostAndBlit

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, allocated: StandardGraphTargets, features?: readonly KernelRenderFeature<KernelStandardPipe…`
- **说明**: Emits a conditional blit ONLY if a custom post feature wrote to a non-surface texture.

### finishSparseRcFrame

- **类型**: `function`
- **签名**: `(state: SparseRcState) => void`

### fitFrustumSliceBoundingSphere

- **类型**: `function`
- **签名**: `(rays: CameraFrustumRays, sliceNear: number, sliceFar: number) => { readonly cx: number; readonly cy: number; readonly cz: number; readonly radius: number; }`

### float32ToHalf

- **类型**: `function`
- **签名**: `(val: number) => number`

### floatArraysEqual

- **类型**: `function`
- **签名**: `(a: Float32Array, b: Float32Array) => boolean`

### fogModeToCode

- **类型**: `function`
- **签名**: `(mode: KernelStandardFogInput["mode"] | undefined) => number`

### forEachUnexcludedQueueRange

- **类型**: `function`
- **签名**: `(rangeMin: number, rangeMax: number, customQueues: readonly { readonly queue: number; }[], shouldExclude: (entry: { readonly queue: number; }) => boolean, emit: (qMin: number, qMax: number) => void) …`
- **说明**: Emits contiguous `[qMin, qMax]` sub-ranges of `[rangeMin, rangeMax]` excluding any queue present in `customQueues` for which `shouldExclude(entry)` returns true (zero allocations).

### formatClusterLodShadowCacheKey

- **类型**: `function`
- **签名**: `(opt: boolean | ClusterLodFrameOptions | undefined) => string`

### formatWorldTransformKey

- **类型**: `function`
- **签名**: `(world: ArrayLike<number>, offset?: number) => string`

### FORWARD_AO_ONLY_HZB_MIPS

- **类型**: `const`
- **签名**: `1`
- **说明**: Forward AO-only HZB budget: mip 0 only (shared by `ssao-calc` and Route A `inlineAo`).

### FORWARD_CONTACT_FRAME_UBO_BYTES

- **类型**: `const`
- **签名**: `number`

### FORWARD_CONTACT_FRAME_UBO_FLOATS

- **类型**: `const`
- **签名**: `4`
- **说明**: Per-frame control uniform for `forward-contact-shadow`: vec4<f32> = 16 bytes.

### FORWARD_CONTACT_SHADOW_FORMAT

- **类型**: `const`
- **签名**: `GPUTextureFormat`

### FORWARD_CONTACT_SHADOW_PASS

- **类型**: `const`
- **签名**: `"forward-contact-shadow"`

### FORWARD_CONTACT_VIEW_UBO_BYTES

- **类型**: `const`
- **签名**: `number`

### FORWARD_CONTACT_VIEW_UBO_FLOATS

- **类型**: `const`
- **签名**: `40`
- **说明**: Compact view uniform for `forward-contact-shadow`: 2 mat4 + 2 vec4 = 40 floats = 160 bytes.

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

### FORWARD_SCREEN_COMPOSE_PASS

- **类型**: `const`
- **签名**: `"forward-screen-compose"`

### FORWARD_SCREEN_COMPOSE_UBO_BYTES

- **类型**: `const`
- **签名**: `number`

### FORWARD_SCREEN_COMPOSE_UBO_WORDS

- **类型**: `const`
- **签名**: `8`
- **说明**: `ScreenParameters` uniform for `forward-screen-compose`: 2 vec4<u32> = 32 bytes.

### FORWARD_SCREEN_DATA_EXTRA_KEY

- **类型**: `const`
- **签名**: `"forwardScreenData"`

### FORWARD_SCREEN_DATA_FORMAT

- **类型**: `const`
- **签名**: `GPUTextureFormat`

### FORWARD_SCREEN_DATA_TARGET

- **类型**: `const`
- **签名**: `"forward-screen-data"`

### FORWARD_SCREEN_NEUTRAL_FORMAT

- **类型**: `const`
- **签名**: `GPUTextureFormat`

### FORWARD_SCREEN_NEUTRAL_PASS

- **类型**: `const`
- **签名**: `"forward-screen-neutral"`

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

### FORWARD_SCREEN_SURFACE_EXTRA_KEY

- **类型**: `const`
- **签名**: `"forwardScreenSurface"`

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

### ForwardContactViewUniformInput

- **类型**: `interface`
- **签名**: `interface ForwardContactViewUniformInput { worldViewProj; inverseViewProj; lightDir; rayLength; near; far; orthographic }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldViewProj` | 是 | `ArrayLike<number>` |
| `inverseViewProj` | 是 | `ArrayLike<number>` |
| `lightDir` | 是 | `readonly [number, number, number]` |
| `rayLength` | 是 | `number` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |
| `orthographic` | 是 | `boolean` |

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

### forwardLightVariant

- **类型**: `function`
- **签名**: `(lights: readonly KernelStandardLightInput[] | undefined, filter: number, counts?: KernelStandardPipelineFrame["forwardLightCounts"], reflections?: Pick<KernelStandardPipelineFrame, "simpleMobileView…`
- **说明**: Select a light family at pipeline creation.

### forwardOpaqueFogSplit

- **类型**: `function`
- **签名**: `(input: ForwardOpaqueFogSplitInput) => boolean`
- **说明**: Returns `true` when Forward opaque geometry should split into: `main` (fogged opaque) -> `addOpaqueFogPasses` -> `main-unfogged` (`Material.fog === false`).

### ForwardOpaqueFogSplitInput

- **类型**: `interface`
- **签名**: `interface ForwardOpaqueFogSplitInput { lane?; analyticFog; clouds?; hasUnfoggedOpaque; atmosphere?; atmosphereBackgroundOnly? }`
- **说明**: Input contract for determining whether Forward opaque draws split into `main` -> fog -> `main-unfogged`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `lane` | 否 | `'forward' \| 'deferred' \| undefined` |
| `analyticFog` | 是 | `boolean` |
| `clouds` | 否 | `boolean \| undefined` |
| `hasUnfoggedOpaque` | 是 | `boolean` |
| `atmosphere` | 否 | `boolean \| undefined` |
| `atmosphereBackgroundOnly` | 否 | `boolean \| undefined` |

### ForwardOtherScreenInputs

- **类型**: `interface`
- **签名**: `interface ForwardOtherScreenInputs { forwardCapsuleShadows?; projectedDecalCount?; deferredSsrAdmitted?; sceneDataBindingCount? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `forwardCapsuleShadows` | 否 | `boolean \| undefined` |
| `projectedDecalCount` | 否 | `number \| undefined` |
| `deferredSsrAdmitted` | 否 | `boolean \| undefined` |
| `sceneDataBindingCount` | 否 | `number \| undefined` |

### ForwardPrepassPolicy

- **类型**: `type`
- **签名**: `type ForwardPrepassPolicy = 'auto' | boolean`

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

### ForwardScreenDataDemandInput

- **类型**: `interface`
- **签名**: `interface ForwardScreenDataDemandInput { forwardContactShadows?; forwardCapsuleShadows?; projectedDecalCount?; routeAAdmitted? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `forwardContactShadows` | 否 | `boolean \| undefined` |
| `forwardCapsuleShadows` | 否 | `boolean \| undefined` |
| `projectedDecalCount` | 否 | `number \| undefined` |
| `routeAAdmitted` | 否 | `boolean \| undefined` |

### ForwardScreenDataInput

- **类型**: `interface`
- **签名**: `interface ForwardScreenDataInput { size; depth; depthSampleCount?; contact; directionalVisibility?; capsules?; decals; ao, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `{ readonly width: number; readonly height: number }` |
| `depth` | 是 | `KernelGraphTextureHandle` |
| `depthSampleCount` | 否 | `1 \| 4 \| undefined` |
| `contact` | 是 | `boolean` |
| `directionalVisibility` | 否 | `KernelGraphTextureHandle \| undefined` |
| `capsules` | 否 | `boolean \| undefined` |
| `decals` | 是 | `ProjectedDecalChannelHandles \| undefined` |
| `ao` | 是 | `KernelGraphTextureHandle \| undefined` |
| `shaders` | 是 | `ForwardScreenDataShaders` |
| `capsuleProducer` | 否 | `CapsuleShadowRouteBProducer \| undefined` |
| `targets` | 否 | `KernelPipelineTargets \| undefined` |
| `atlasFormat` | 否 | `GPUTextureFormat \| undefined` |
| `getTemporalFrameIndex` | 否 | `((frame: KernelStandardPipelineFrame) => number) \| undefined` |

### ForwardScreenDataResult

- **类型**: `interface`
- **签名**: `interface ForwardScreenDataResult { atlas; neutral; contact }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `atlas` | 是 | `KernelGraphTextureHandle` |
| `neutral` | 是 | `KernelGraphTextureHandle` |
| `contact` | 是 | `KernelGraphTextureHandle \| undefined` |

### ForwardScreenDataShaders

- **类型**: `interface`
- **签名**: `interface ForwardScreenDataShaders { forwardContact; forwardScreenCompose; neutralCapsulesTexture; neutralCapsuleTilesTexture; atlasFormat; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `forwardContact` | 是 | `ShaderProgramId` |
| `forwardScreenCompose` | 是 | `ShaderProgramId` |
| `neutralCapsulesTexture` | 是 | `TextureId` |
| `neutralCapsuleTilesTexture` | 是 | `TextureId` |
| `atlasFormat` | 是 | `GPUTextureFormat` |
| `dispose` | 是 | `() => void` |

### ForwardScreenShadowConfig

- **类型**: `interface`
- **签名**: `interface ForwardScreenShadowConfig { sceneReceiver?; enabled; format; directional; contact; ambientOcclusion; aoRadius; aoBias, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneReceiver` | 否 | `boolean` |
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

### ForwardScreenSurfacePhaseInput

- **类型**: `interface`
- **签名**: `interface ForwardScreenSurfacePhaseInput { topology; targets; depthSource; depthIsMsaa?; csmShadowDepth?; spotShadowDepth?; pointShadowDepth?; deps? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `topology` | 是 | `KernelStandardGraphTopology` |
| `targets` | 是 | `MutableKernelPipelineTargets` |
| `depthSource` | 是 | `KernelGraphTextureHandle` |
| `depthIsMsaa` | 否 | `boolean \| undefined` |
| `csmShadowDepth` | 否 | `KernelGraphTextureHandle \| undefined` |
| `spotShadowDepth` | 否 | `KernelGraphTextureHandle \| undefined` |
| `pointShadowDepth` | 否 | `KernelGraphTextureHandle \| undefined` |
| `deps` | 否 | `StandardForwardScreenRuntimeDeps \| undefined` |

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
| `forwardPrepass` | 否 | `ForwardPrepassPolicy \| undefined` |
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

### forwardShadowFilter

- **类型**: `function`
- **签名**: `(shadowLight: KernelStandardLightInput | undefined, scene4Bgl: boolean) => number`
- **说明**: Unsupported raw codes keep the existing receiver decision in the module default.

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

### FrameSubmitReceipt

- **类型**: `interface`
- **签名**: `interface FrameSubmitReceipt { queued?; frameId; sceneRevision; status; submittedPassCount; mergedPassCount; executedPasses?; submittedDrawCount, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `queued` | 否 | `true` |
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
- **签名**: `interface FroxelVolumetricMediumInput { globalFogEntity?; boundsMin?; boundsMax?; extinction; albedo; emission?; anisotropy; maxDistance, … (+22) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `globalFogEntity` | 否 | `number \| undefined` |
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
| `primaryLightUnits` | 否 | `'photometric' \| 'legacy' \| undefined` |
| `lightIntensity` | 否 | `number \| undefined` |
| `lightRange` | 否 | `number \| undefined` |
| `lightDecay` | 否 | `number \| undefined` |
| `lightOuterCos` | 否 | `number \| undefined` |
| `lightInnerCos` | 否 | `number \| undefined` |
| `castShadow` | 否 | `boolean \| undefined` |
| `pointLight` | 否 | `FroxelVolumetricPunctualLight \| undefined` |
| `spotLight` | 否 | `FroxelVolumetricPunctualLight \| undefined` |
| `localLights` | 否 | `readonly FroxelVolumetricPunctualLight[] \| undefined` |
| `lightFunctionIndex` | 否 | `number \| undefined` |
| `heightFalloff` | 否 | `number \| undefined` |
| `baseHeight` | 否 | `number \| undefined` |
| `worldTimeSeconds` | 否 | `number \| undefined` |
| `revision` | 否 | `number \| undefined` |

### FroxelVolumetricPunctualLight

- **类型**: `interface`
- **签名**: `interface FroxelVolumetricPunctualLight { position; direction?; color; intensity; range; decay; innerCos?; outerCos?, … (+11) }`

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
| `shadowEntity` | 否 | `number \| undefined` |
| `shadowTile` | 否 | `number \| undefined` |
| `shadowAtlasSlot` | 否 | `number \| undefined` |
| `shadowBias` | 否 | `number \| undefined` |
| `shadowIntensity` | 否 | `number \| undefined` |
| `pcfWidth` | 否 | `number \| undefined` |
| `lightViewProj` | 否 | `Float32Array \| readonly number[] \| undefined` |
| `hasProjector` | 否 | `boolean \| undefined` |
| `projectorTextureId` | 否 | `TextureId \| undefined` |
| `kind` | 否 | `'point' \| 'spot' \| undefined` |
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

### GEOMETRY_ROUTING_HIT_FLAG_HAS_MAIN_DEPTH

- **类型**: `const`
- **签名**: `number`

### GEOMETRY_ROUTING_HIT_FLAG_MAIN_UNMATCHED

- **类型**: `const`
- **签名**: `number`

### GEOMETRY_ROUTING_META_OMITTED_IN_MAIN_BIT

- **类型**: `const`
- **签名**: `1073741824`

### GEOMETRY_ROUTING_PACK_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### GEOMETRY_ROUTING_PATH_CLUSTER_FORWARD

- **类型**: `const`
- **签名**: `6`

### GEOMETRY_ROUTING_PATH_CLUSTER_GBUFFER

- **类型**: `const`
- **签名**: `1`

### GEOMETRY_ROUTING_PATH_CLUSTER_VB

- **类型**: `const`
- **签名**: `2`

### GEOMETRY_ROUTING_PATH_FALLBACK_ORDINARY

- **类型**: `const`
- **签名**: `5`

### GEOMETRY_ROUTING_PATH_ORDINARY_FORWARD

- **类型**: `const`
- **签名**: `7`

### GEOMETRY_ROUTING_PATH_ORDINARY_GBUFFER

- **类型**: `const`
- **签名**: `3`

### GEOMETRY_ROUTING_PATH_ORDINARY_VB

- **类型**: `const`
- **签名**: `4`

### GEOMETRY_ROUTING_PATH_SKY

- **类型**: `const`
- **签名**: `0`

### GEOMETRY_ROUTING_RASTER_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### GEOMETRY_ROUTING_RAW_OPAQUE_HITS_MASK

- **类型**: `const`
- **签名**: `63`

### GEOMETRY_ROUTING_RAW_OPAQUE_HITS_SHIFT

- **类型**: `const`
- **签名**: `26`

### GeometryRoutingDebugController

- **类型**: `class`
- **签名**: `class GeometryRoutingDebugController { ensureResources(), prepareFrame(), appendClusterDraws(), appendOrdinaryDraws(), isVisibleOrdinaryObject(), resetForRecovery(), dispose() }`

### GeometryRoutingDrawCommand

- **类型**: `interface`
- **签名**: `interface GeometryRoutingDrawCommand { sceneRow; objectId; meshId; pathCode; materialSlot; firstIndex; indexCount; indexKind, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneRow` | 是 | `number` |
| `objectId` | 是 | `number` |
| `meshId` | 是 | `MeshId` |
| `pathCode` | 是 | `GeometryRoutingPathCode` |
| `materialSlot` | 是 | `number` |
| `firstIndex` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `indexKind` | 是 | `0 \| 1 \| 2` |
| `baseVertex` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `posStrideWords` | 是 | `number` |
| `stateBits` | 是 | `number` |
| `drawFlags` | 是 | `number` |
| `rawIndexBuffer` | 否 | `BufferId \| undefined` |
| `indirectBuffer` | 否 | `BufferId \| undefined` |
| `indirectByteOffset` | 否 | `number \| undefined` |

### GeometryRoutingPathCode

- **类型**: `type`
- **签名**: `type GeometryRoutingPathCode = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7`

### getCachedBufferI32View

- **类型**: `function`
- **签名**: `(f: Float32Array) => Int32Array`

### getCachedBufferU32View

- **类型**: `function`
- **签名**: `(f: Float32Array) => Uint32Array`

### getCachedUniformPbrBgl

- **类型**: `function`
- **签名**: `(mode: "standard" | "skinned" | "instanced", float16Filterable: boolean, featureFlags: number, textureMask?: number) => readonly (readonly KernelBindGroupLayoutEntry[])[]`

### getOrRegisterFallbackBiasedOrCustomShader

- **类型**: `function`
- **签名**: `(cache: Map<string, ShaderProgramId>, host: FallbackShaderHostLike, draw: KernelUniformFallbackDraw, featureFlags?: number, routeB?: boolean, filter?: number) => ShaderProgramId`

### getRegisteredSceneVelocitySource

- **类型**: `function`
- **签名**: `(targets: KernelPipelineTargets) => RegisteredSceneVelocitySource | undefined`

### getSparseRcCurrIndirId

- **类型**: `function`
- **签名**: `(rc: SparseRcResources) => BufferId`

### getSparseRcPrevIndirId

- **类型**: `function`
- **签名**: `(rc: SparseRcResources) => BufferId`

### getWaterAdvancedSceneExclusions

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi) => readonly WaterAdvancedExclusionVolume[] | undefined`
- **说明**: Reads published world `WaterExclusionVolume` OBBs for an asset device context.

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

### GPU_TEX_RENDER_ATTACHMENT

- **类型**: `const`
- **签名**: `16`

### GPU_TEX_TEXTURE_BINDING

- **类型**: `const`
- **签名**: `4`

### gpuTextureFormatToCode

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => TextureFormatCode`

### GroundSolarOptics

- **类型**: `interface`
- **签名**: `interface GroundSolarOptics { planetRadius; atmosphereHeight; rayleighScattering; rayleighScaleHeight; mieScattering; mieAbsorption; mieScaleHeight; absorption, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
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
| `transmittanceMinLightElevationDegrees` | 否 | `number \| undefined` |

### groundSolarTransmittance

- **类型**: `function`
- **签名**: `(atmosphere: GroundSolarOptics, directionToLight: ArrayLike<number>, outgoing?: boolean) => readonly [number, number, number]`
- **说明**: UE 5.9 ground illuminance reference: 500 m above the pole, 15 left-endpoint samples.

### groupMultiMaterialCandidatesIntoTuples

- **类型**: `function`
- **签名**: `<T extends { readonly objectId: number; readonly obj: DirectRowIndirectObjectInfo; }>(candidates: readonly T[], sectionCount: number) => readonly MultiMaterialCandidateTuple<T>[]`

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

### hasActiveGpuDrivenCpuPrep

- **类型**: `function`
- **签名**: `(input: Omit<KernelStandardFrameInput, "objects">, vbRetained: boolean, clusterHadOverrides: boolean, vsmRetained: boolean) => boolean`

### hasAnyCustomMaskedMaterial

- **类型**: `function`
- **签名**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasAnyCustomOpaqueMaterial

- **类型**: `function`
- **签名**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasAnyDeferredGbufferMaterial

- **类型**: `function`
- **签名**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasAnyForwardOnlyDeferredMaterial

- **类型**: `function`
- **签名**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasAnyFullDeferredContextYMaterial

- **类型**: `function`
- **签名**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasAnyTexturedMaterial

- **类型**: `function`
- **签名**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasBoundStandardTexture

- **类型**: `function`
- **签名**: `(material: CachedMaterialRecord) => boolean`

### hasForwardScreenDataDemand

- **类型**: `function`
- **签名**: `(input: ForwardScreenDataDemandInput) => boolean`
- **说明**: Authoritative Route B trigger (`forwardScreenDemand` in `9f09ae2490~1`): active when contact shadows, capsule shadows, or projected decals are present and Route A (`forward-directional-shadow`) is not

### hasFusedBeforePresentFeature

- **类型**: `function`
- **签名**: `(features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], topology: KernelStandardGraphTopology) => boolean`
- **说明**: Returns true when a `before-present` feature directly consumes an unblitted scene color target.

### hashVertexLayoutSignature

- **类型**: `function`
- **签名**: `(signature: string) => bigint`

### hashVisibilityShadingBinKey

- **类型**: `function`
- **签名**: `(key: VisibilityShadingBinKey) => number`

### hasMaterialAlphaDiscard

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput) => boolean`

### hasOtherForwardScreenInput

- **类型**: `function`
- **签名**: `(input: ForwardOtherScreenInputs) => boolean`
- **说明**: The projected receiver reserves the existing Forward screen texture carrier (`binding(29)`).

### hasPositiveLightRadiance

- **类型**: `function`
- **签名**: `(lt: { readonly intensity: number; readonly color: readonly [number, number, number]; }) => boolean`

### hasPreOpaqueAtmosphereBackground

- **类型**: `function`
- **签名**: `<Frame>(features: readonly KernelRenderFeature<Frame>[], name?: string) => boolean`
- **说明**: Returns `true` when an active `kernel.atmosphere-sky` feature is configured to draw `atmosphere-background` pre-opaque (`stage === 'before-opaque'`), so `standard-graph.ts` preserves the painted sky v

### hasRenderableDebugLines

- **类型**: `function`
- **签名**: `(host: StandardRendererPassHost) => boolean`

### hasUncoveredForwardScreenShadowMaterial

- **类型**: `function`
- **签名**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### HDRP_SCREEN_SSAO_FULL_DEPTH_WGSL

- **类型**: `const`
- **签名**: `string`

### HostSubmissionScopedFeatureLike

- **类型**: `interface`
- **签名**: `interface HostSubmissionScopedFeatureLike { onBeginSubmissionScope?; onCommitSubmissionScope?; onDiscardSubmissionScope? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `onBeginSubmissionScope` | 否 | `() => number` |
| `onCommitSubmissionScope` | 否 | `(epochs: ReadonlySet<number>) => void` |
| `onDiscardSubmissionScope` | 否 | `(epochs: ReadonlySet<number>) => void` |

### HostSubmissionScopedPoolLike

- **类型**: `interface`
- **签名**: `interface HostSubmissionScopedPoolLike { beginTouchEpoch; advanceFrame; discardPendingFrame }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `beginTouchEpoch` | 是 | `() => number` |
| `advanceFrame` | 是 | `(filter?: { readonly epochs?: Iterable<number> }) => void` |
| `discardPendingFrame` | 是 | `(filter?: { readonly epochs?: Iterable<number> }) => void` |

### HostTemporalSubmissionTracker

- **类型**: `class`
- **签名**: `class HostTemporalSubmissionTracker { trackPool(), trackFeature(), beginSubmission(), stageForBatch(), commitImmediate(), discardImmediate(), commitBatch(), discardBatch() }`

### HWRT_DIR_SHADOW_UBO_BYTES

- **类型**: `const`
- **签名**: `number`

### HWRT_DIR_SHADOW_UBO_FLOATS

- **类型**: `const`
- **签名**: `32`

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

### ImportedTypedShadowTargets

- **类型**: `interface`
- **签名**: `interface ImportedTypedShadowTargets { csmShadowDepth; staticCsmShadowDepth?; spotShadowDepth; pointShadowDepth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `csmShadowDepth` | 是 | `KernelGraphTextureHandle \| undefined` |
| `staticCsmShadowDepth` | 否 | `KernelGraphTextureHandle \| undefined` |
| `spotShadowDepth` | 是 | `KernelGraphTextureHandle \| undefined` |
| `pointShadowDepth` | 是 | `KernelGraphTextureHandle \| undefined` |

### importKernelForwardInlineSsrHistory

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, historyPool: TemporalHistoryPool, hdrFormat: GPUTextureFormat, key?: string) => Result<KernelForwardInlineSsrHistoryHandles, Kerne…`

### importScDirectHandles

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, name: string, sc: ScDirectResources, ensureAtlas: () => void) => Result<ScDirectGraphHandles, KernelError>`

### importSparseRcHandles

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, name: string, rc: SparseRcResources) => Result<SparseRcGraphHandles, KernelError>`

### importTypedShadowArrayTargets

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology) => Result<ImportedTypedShadowTargets, KernelError>`
- **说明**: Imports the persistent typed shadow arrays (plus optional static CSM cache array) into `KernelRenderGraphBuilder`.

### InFlightFeedbackTag

- **类型**: `interface`
- **签名**: `interface InFlightFeedbackTag { ticketId; sessionId; pressureEpoch; deviceEpoch; poolBufferId; poolCapacity; clipmapLevels; projectionGeneration, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ticketId` | 是 | `number` |
| `sessionId` | 是 | `number` |
| `pressureEpoch` | 是 | `number` |
| `deviceEpoch` | 是 | `number` |
| `poolBufferId` | 是 | `BufferId` |
| `poolCapacity` | 是 | `number` |
| `clipmapLevels` | 是 | `VirtualShadowMapClipmapLevelCount` |
| `projectionGeneration` | 是 | `number` |
| `submittedFrameIndex` | 是 | `number` |
| `submittedLodBias` | 是 | `number` |
| `transport` | 是 | `TransportMode` |

### inspectForwardShadow

- **类型**: `function`
- **签名**: `(admission: ForwardShadowAdmission, plan?: ForwardPunctualShadowPlan | undefined) => ForwardShadowInspection`

### inspectKernelVolumeGraphResources

- **类型**: `function`
- **签名**: `(graph: CompiledKernelGraphInfo | undefined, options: { readonly froxelExtent: FroxelVolumetricExtent; readonly resolvedExtent: FroxelVolumetricExtent; readonly generation?: number | undefined; reado…`
- **说明**: Inspects REAL compiled `KernelRenderGraph` allocations for the volume resources.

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

### installSsgiPasses

- **类型**: `function`
- **签名**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSsgiPassesOptions<TFrame>) => Result<void, KernelError>`
- **说明**: Installs the single-authority SSILVB SSGI passes into any `KernelRenderGraphBuilderLike`, writing `location(0)` AO into `destinationAo` and `location(1)` 1-bounce GI into `destinationGi`.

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

### invertKernelProjectionMat4

- **类型**: `function`
- **签名**: `(proj: Float32Array | undefined, out: Float32Array) => void`
- **说明**: Computes the inverse of a column-major 4x4 projection matrix (finite/infinite Reverse-Z, Standard-Z, asymmetric/jittered perspective, or orthographic) into `out` (`DTL-P0-6`).

### invertProjectionMat4

- **类型**: `function`
- **签名**: `(proj: Float32Array | undefined, out: Float32Array) => void`
- **说明**: Computes inverse of a column-major 4x4 projection matrix (finite/infinite Reverse-Z, jittered perspective, or ortho).

### isActiveLensFlareInput

- **类型**: `function`
- **签名**: `(lensFlare: KernelStandardCameraInput["lensFlare"]) => boolean`
- **说明**: Authoritative LensFlare admission check matching `9f09ae2490~1:components/lens-flare.ts` (`resolveLensFlare`): zero or non-positive intensity admits no LensFlare work.

### isCameraClipCapsActive

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput) => boolean`

### isCameraReflected

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput) => boolean`

### isClipCapCandidate

- **类型**: `function`
- **签名**: `(mat: CachedMaterialRecord) => boolean`

### isCompressedTextureFormat

- **类型**: `function`
- **签名**: `(code: number) => boolean`

### isDepthTextureFormat

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => boolean`

### isDirectionalShadowCaster

- **类型**: `function`
- **签名**: `(light: { readonly kind: string; readonly castShadow?: boolean | undefined; readonly intensity: number; }) => boolean`
- **说明**: Scene packing and the forward view must agree on the first eligible shadow caster.

### isFloat32FormatCode

- **类型**: `function`
- **签名**: `(code: TextureFormatCode) => boolean`

### isForwardShadowColorEntry

- **类型**: `function`
- **签名**: `(entry: string | null | undefined) => boolean`

### isMaskedCustomMaterial

- **类型**: `function`
- **签名**: `(material: CachedMaterialRecord) => boolean`

### isNonIdentityExtendedMapSlot

- **类型**: `function`
- **签名**: `(v: NonNullable<StandardMaterialShaderBuildInput["extendedMaps"]>[string] | undefined) => boolean`

### isNonOpaqueVelocityMaterial

- **类型**: `function`
- **签名**: `(mat: unknown) => boolean`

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

### isSimpleMobileView

- **类型**: `function`
- **签名**: `(f: Float32Array, u: Uint32Array) => boolean`
- **说明**: Only specialize an opaque HDR receiver after *all* view writers have run.

### isTempTextureHandle

- **类型**: `function`
- **签名**: `(handle: number) => boolean`

### isUnorm8DisplayFormat

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat | undefined) => boolean`

### isVirtualShadowMapOptionEnabled

- **类型**: `function`
- **签名**: `(opt: boolean | VirtualShadowMapOptions | undefined) => boolean`

### isZeroScaleParallaxInput

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput) => boolean`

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

### KERNEL_CLUSTER_LOOKUP_WGSL

- **类型**: `const`
- **签名**: `string`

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

### KERNEL_FULLSCREEN_OUTPUT

- **类型**: `const`
- **签名**: `string`

### KERNEL_FULLSCREEN_TRIANGLE

- **类型**: `const`
- **签名**: `string`

### KERNEL_FULLSCREEN_VERTEX

- **类型**: `const`
- **签名**: `string`

### KERNEL_INFINITE_REVERSE_Z_FAR

- **类型**: `const`
- **签名**: `10000000000000000`
- **说明**: Finite far-plane surrogate for infinite Reverse-Z perspective projections (`far = Infinity`).

### KERNEL_LIGHT_FUNCTION_FALLBACK_WGSL

- **类型**: `const`
- **签名**: `string`

### KERNEL_LTC_CORE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative Heitz LTC geometric core (`packages/shader/src/lighting-rect-area.wgsl:42-136`).

### KERNEL_LUMEN_TRANSLUCENCY_GI_DISABLED_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Zero-returning stub used when `forwardExtras` (`t_ssao_mask`) is unavailable.

### KERNEL_LUMEN_TRANSLUCENCY_GI_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Samples the 256x128 (8x4 Z-slices of 32x32) camera-centered +/-24m Lumen translucency GI volume from `t_ssao_mask`.

### KERNEL_MATERIAL_CLIP_HELPER

- **类型**: `const`
- **签名**: `string`

### KERNEL_PLANAR_REFLECTION_FUNCS_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative `samplePlanarGlossy` + `samplePlanarReflection` WGSL functions from `packages/shader/src/planar-reflection.wgsl` (struct stripped so bindings can declare it once).

### KERNEL_PLANAR_REFLECTION_STRUCT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Canonical 112-byte `PlanarReflectionUniform` WGSL struct from `packages/shader/src/planar-reflection.wgsl`.

### KERNEL_REFLECTION_PROBE_ARRAY_DISABLED_WGSL

- **类型**: `const`
- **签名**: `string`

### KERNEL_REFLECTION_PROBE_ARRAY_WGSL

- **类型**: `const`
- **签名**: `string`

### KERNEL_REVERSE_Z_LINEAR_DEPTH_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Infinite Reverse-Z safe depth linearizer (`DTL-P0-6`): `near / max(d + (1 - d) * (near / far), 1e-7)`.

### KERNEL_SAMPLE_MATERIAL_BIASED_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Material 2D texture sampling helper honoring `View.surfaceMipBias` (`DTL-P0-5`).

### KERNEL_SCENE_OBJECT

- **类型**: `const`
- **签名**: `string`

### KERNEL_SHADING_MODELS

- **类型**: `const`
- **签名**: `readonly KernelShadingModel[]`

### KERNEL_SHADOW_MANUAL_COMPARE_2D_ARRAY_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: WebGL2 / GLES-safe 4-tap `textureLoad` bilinear depth compare on `texture_depth_2d_array`, matching `packages/shader/src/shadow-pcf.wgsl:63-83` for Reverse-Z (`depthRef > stored`).

### KERNEL_SKIN_INPUTS

- **类型**: `const`
- **签名**: `string`

### KERNEL_SKIN_MATRIX

- **类型**: `const`
- **签名**: `string`

### KERNEL_SSAO_COS_SIN_TURNS_WGSL

- **类型**: `const`
- **签名**: `string`

### KERNEL_STANDARD_MATERIAL_UNIFORM

- **类型**: `const`
- **签名**: `string`

### KERNEL_STANDARD_TRANSMISSION_WGSL

- **类型**: `const`
- **签名**: `string`

### KERNEL_STANDARD_VIEW_UNIFORM

- **类型**: `const`
- **签名**: `string`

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

### KERNEL_VIEW_FLAG_EXTERNAL_OPAQUE_FOG

- **类型**: `const`
- **签名**: `8192`
- **说明**: Bit 13 of `ViewUniform.view_flags.x`: external `addOpaqueFogPasses` owns opaque fog (zero double-fogging).

### KERNEL_VIEW_FLAG_IS_ORTHO

- **类型**: `const`
- **签名**: `32768`

### KERNEL_VIEW_FLAG_SOLAR_TRANSMITTANCE

- **类型**: `const`
- **签名**: `16384`
- **说明**: Bit 14 of `ViewUniform.view_flags.x`: apply solar transmittance on the selected directional sun.

### KERNEL_VIEW_LUMEN_OPAQUE_GI_BIT

- **类型**: `const`
- **签名**: `4`
- **说明**: Bit 2 of `ViewUniform.subsurface_profile_meta.w`: Lumen HWRT owns opaque diffuse indirect (suppress unoccluded BasePass/Deferred diffuse sky/env IBL).

### KERNEL_VIEW_LUMEN_OPAQUE_REFL_BIT

- **类型**: `const`
- **签名**: `8`
- **说明**: Bit 3 of `ViewUniform.subsurface_profile_meta.w`: Lumen HWRT owns opaque specular indirect (suppress unoccluded BasePass/Deferred specular sky IBL).

### KERNEL_VIEW_LUMEN_TRANSLUCENCY_GI_BIT

- **类型**: `const`
- **签名**: `1`
- **说明**: Bit 0 of `ViewUniform.subsurface_profile_meta.w`: Lumen RC translucency GI volume bound at `t_ssao_mask`.

### KERNEL_VIEW_LUMEN_TRANSLUCENCY_SSR_BIT

- **类型**: `const`
- **签名**: `2`
- **说明**: Bit 1 of `ViewUniform.subsurface_profile_meta.w`: Lumen HZB + post-Lumen color bound for transparent inline SSR.

### KERNEL_VIEW_SURFACE_MIP_BIAS_FLOAT_OFFSET

- **类型**: `const`
- **签名**: `182`
- **说明**: Float index of `ViewUniform.view_flags.z` carrying optional `surfaceMipBias` (0.0 when unset).

### KERNEL_WGSL_ALPHA_HASH

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_DIRECT_OUTPUT_ENCODE

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_EVAL_VIEW_LIGHT_PROBES

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_HDR_GUARD

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_IBL_ENERGY_COMP

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_IBL_MULTISCATTER

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_LOD_COVERAGE

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_PBR_BRDF

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_PBR_BRDF_STANDARD

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_PERTURB_NORMAL_ARB

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_SPECULAR_AA

- **类型**: `const`
- **签名**: `string`

### KERNEL_WGSL_STANDARD_GBUFFER

- **类型**: `const`
- **签名**: `string`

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
- **签名**: `interface Kernel4BglCustomSurfaceOptions { skinned; extraVec4Count; customGroup1BindingsWgsl?; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl?; vsPrevDeformWgsl?; vsClipOverrideWgsl?, … (+31) }`

### Kernel4BglCustomVarying

- **类型**: `interface`
- **签名**: `interface Kernel4BglCustomVarying { name; type; interpolate? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `string` |
| `interpolate` | 否 | `string` |

### Kernel4BglPbrOitOptions

- **类型**: `interface`
- **签名**: `interface Kernel4BglPbrOitOptions { skinned?; forwardExtras?; pointShadow?; ltcManualBilinear?; vertexEntryPoint? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skinned` | 否 | `boolean \| undefined` |
| `forwardExtras` | 否 | `boolean \| undefined` |
| `pointShadow` | 否 | `boolean \| undefined` |
| `ltcManualBilinear` | 否 | `boolean \| undefined` |
| `vertexEntryPoint` | 否 | `string \| undefined` |

### Kernel4BglPbrOptions

- **类型**: `interface`
- **签名**: `interface Kernel4BglPbrOptions { passShadowFilter?; specularAa?; mobileBrdf?; flatShading?; defaultOpaque?; textureMask?; standardPbrOnly?; skinned?, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passShadowFilter` | 否 | `boolean \| undefined` |
| `specularAa` | 否 | `boolean \| undefined` |
| `mobileBrdf` | 否 | `boolean \| undefined` |
| `flatShading` | 否 | `boolean \| undefined` |
| `defaultOpaque` | 否 | `boolean \| undefined` |
| `textureMask` | 否 | `number \| undefined` |
| `standardPbrOnly` | 否 | `boolean \| undefined` |
| `skinned` | 否 | `boolean \| undefined` |
| `noDiscard` | 否 | `boolean \| undefined` |
| `forwardExtras` | 否 | `boolean \| undefined` |
| `pointShadow` | 否 | `boolean \| undefined` |
| `ltcManualBilinear` | 否 | `boolean \| undefined` |
| `forwardScreenMode` | 否 | `KernelForwardScreenMode \| undefined` |
| `unfoggedOpaque` | 否 | `boolean \| undefined` |
| `vertexEntryPoint` | 否 | `string \| undefined` |
| `fragmentEntryPoint` | 否 | `string \| undefined` |

### KernelAssetApi

- **类型**: `interface`
- **签名**: `interface KernelAssetApi { sceneLighting?; sceneCulling?; getShaderProgramCode?; setForwardScreenSkylight?; setForwardScreenSkySh?; setForwardScreenPrefilter?; setReflectionProbes?; setSceneShadowArrays?, … (+27) }`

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
| `storageTexture` | 否 | `\| { readonly access?: GPUStorageTextureAccess; readonly format: GPUTextureFormat; readonly viewDime…` |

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

### kernelDebugLinesShader

- **类型**: `function`
- **签名**: `() => string`

### KernelDeferredLightingOptions

- **类型**: `interface`
- **签名**: `interface KernelDeferredLightingOptions { directionalShadow?; withReflections?; withSubsurface?; forwardExtras?; pointShadow?; ltcManualBilinear?; unfoggedOpaque?; directDfgLut?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `directionalShadow` | 否 | `'virtual' \| 'cascaded' \| undefined` |
| `withReflections` | 否 | `boolean \| undefined` |
| `withSubsurface` | 否 | `boolean \| undefined` |
| `forwardExtras` | 否 | `boolean \| undefined` |
| `pointShadow` | 否 | `boolean \| undefined` |
| `ltcManualBilinear` | 否 | `boolean \| undefined` |
| `unfoggedOpaque` | 否 | `boolean \| undefined` |
| `directDfgLut` | 否 | `boolean \| undefined` |
| `deferredCapsuleShadows` | 否 | `boolean \| undefined` |
| `fragmentEntryPoint` | 否 | `string \| undefined` |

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

### KernelForwardScreenMode

- **类型**: `type`
- **签名**: `type KernelForwardScreenMode = 'none' | 'route-a' | 'route-b'`

### KernelFrameReadbackPoolStats

- **类型**: `interface`
- **签名**: `interface KernelFrameReadbackPoolStats { maxSlots; totalSlots; availableSlots; stagedInFrameSlots; pendingMapSlots; mappedUnconsumedSlots; retiringSlots; residentBytes, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxSlots` | 是 | `number` |
| `totalSlots` | 是 | `number` |
| `availableSlots` | 是 | `number` |
| `stagedInFrameSlots` | 是 | `number` |
| `pendingMapSlots` | 是 | `number` |
| `mappedUnconsumedSlots` | 是 | `number` |
| `retiringSlots` | 是 | `number` |
| `residentBytes` | 是 | `number` |
| `peakInFlightSlots` | 是 | `number` |
| `buffersCreated` | 是 | `number` |
| `buffersDestroyed` | 是 | `number` |
| `mapAsyncCalls` | 是 | `number` |
| `saturatedDrops` | 是 | `number` |
| `allocationFailures` | 否 | `number \| undefined` |
| `capabilityAvailable` | 否 | `boolean \| undefined` |
| `unavailableReason` | 否 | `KernelFrameReadbackUnavailableReason \| undefined` |

### KernelFrameReadbackUnavailableReason

- **类型**: `type`
- **签名**: `type KernelFrameReadbackUnavailableReason = | 'none' | 'missing-handle-api' | 'missing-buffer-handle' | 'create-failed' | 'kernel-disposed'`

### kernelFxaaShader

- **类型**: `function`
- **签名**: `(fixedMip: boolean) => string`
- **说明**: The portable shader requests mip zero inside its non-uniform edge branch.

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

### KernelGraphFrameResources

- **类型**: `interface`
- **签名**: `interface KernelGraphFrameResources { texture; buffer; writeUniform; beginBindingSet; bindTexture; bindSceneTlas; bindSceneRtInstances; bindSceneRtTriangles, … (+8) }`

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
| `bindSceneRtTexTable` | 是 | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneLights` | 是 | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneLightTree` | 是 | `(builder: BindingSetBuilder, slot: number) => void` |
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
- **签名**: `type KernelGraphPassKind = | 'raster' | 'compute' | 'copy-texture' | 'copy-texture-to-buffer' | 'native-ui' | 'surface-cache-prepare' | 'copy-buffer' | 'mipgen' | 'readback'`

### KernelGraphRasterBatchInfo

- **类型**: `interface`
- **签名**: `interface KernelGraphRasterBatchInfo { batchId; first; last; name; names; nameWithoutTail?; colorAttachments; depthAttachment? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `batchId` | 是 | `number` |
| `first` | 是 | `number` |
| `last` | 是 | `number` |
| `name` | 是 | `string` |
| `names` | 是 | `readonly string[]` |
| `nameWithoutTail` | 否 | `string` |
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
- **签名**: `interface KernelGraphRasterPassDesc { colorAttachments; depthAttachment?; reads?; bufferReads?; when?; allowEarlyWhen?; prepare?; encode }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `colorAttachments` | 是 | `readonly KernelGraphColorAttachment<Frame>[]` |
| `depthAttachment` | 否 | `KernelGraphDepthAttachment<Frame>` |
| `reads` | 否 | `readonly KernelGraphTextureRef[]` |
| `bufferReads` | 否 | `readonly KernelGraphBufferHandle[]` |
| `when` | 否 | `(frame: Frame) => boolean` |
| `allowEarlyWhen` | 否 | `boolean` |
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

### KernelGraphSurfaceCachePrepareParams

- **类型**: `interface`
- **签名**: `interface KernelGraphSurfaceCachePrepareParams { atlasSize; defaultCardShaderId; cameraPos; cachedPreExposure?; maxCapturesPerFrame?; customQueues? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `atlasSize` | 是 | `number` |
| `defaultCardShaderId` | 是 | `ShaderProgramId` |
| `cameraPos` | 是 | `readonly [number, number, number]` |
| `cachedPreExposure` | 否 | `number \| undefined` |
| `maxCapturesPerFrame` | 否 | `number \| undefined` |
| `customQueues` | 否 | `\| readonly { readonly queue: number; readonly shaderId: ShaderProgramId }[] \| undefined` |

### KernelGraphSurfaceCachePreparePassDesc

- **类型**: `interface`
- **签名**: `interface KernelGraphSurfaceCachePreparePassDesc { getParams; when? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `getParams` | 是 | `(frame: Frame) => KernelGraphSurfaceCachePrepareParams \| undefined` |
| `when` | 否 | `(frame: Frame) => boolean` |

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
- **签名**: `interface KernelHdrpAoShaders { scaledForwardSsao?; screenSsaoFullNormal; screenSsaoFullNormalCompact?; screenSsaoFullDepth?; screenSsaoSetup; screenSsaoSetupCompact?; screenSsaoSetupCoarse; screenSsaoCoarse, … (+23) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scaledForwardSsao` | 否 | `( encoding: ForwardSsaoHzbEncoding, ) => Result<ScaledSsaoPrograms, KernelError>` |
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

### kernelLightWalkOpen

- **类型**: `function`
- **签名**: `(index: string, light: string, position: string) => string`
- **说明**: Opens the loop over the lights that can reach `position`, declaring `index` and `light`.

### KernelLtcRectAreaOptions

- **类型**: `interface`
- **签名**: `interface KernelLtcRectAreaOptions { manualBilinear?; samplerIdent; lambertTex?; ggxTex? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `manualBilinear` | 否 | `boolean \| undefined` |
| `samplerIdent` | 是 | `string` |
| `lambertTex` | 否 | `string \| undefined` |
| `ggxTex` | 否 | `string \| undefined` |

### kernelLtcRectAreaWgsl

- **类型**: `function`
- **签名**: `(options: KernelLtcRectAreaOptions) => string`
- **说明**: Generates authoritative 64x64 Heitz LTC RectArea evaluation WGSL (`eval_rect_area_ltc_standard` and `eval_rect_area_ltc_diffuse`), supporting both hardware filtering and `!float16Filterable` manual bi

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

### kernelPbrBindings

- **类型**: `function`
- **签名**: `(skinned: boolean, extraVec4Count?: number, pointShadow?: boolean) => string`

### kernelPbrDirectLighting

- **类型**: `function`
- **签名**: `(localShadows: boolean, extendedLights?: boolean, physical?: boolean, clustered?: boolean, options?: KernelPbrDirectLightingOptions) => string`

### KernelPbrDirectLightingOptions

- **类型**: `interface`
- **签名**: `interface KernelPbrDirectLightingOptions { passLighting?; defaultOpaque?; mixedF0Override?; preLoopWgsl?; directDeltaWgsl?; separateSheen?; projectedLocalShadow?; typedShadowArrays?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passLighting` | 否 | `boolean \| undefined` |
| `defaultOpaque` | 否 | `boolean \| undefined` |
| `mixedF0Override` | 否 | `boolean \| undefined` |
| `preLoopWgsl` | 否 | `string \| undefined` |
| `directDeltaWgsl` | 否 | `string \| undefined` |
| `separateSheen` | 否 | `boolean \| undefined` |
| `projectedLocalShadow` | 否 | `string \| undefined` |
| `typedShadowArrays` | 否 | `boolean \| undefined` |
| `ltcLuts` | 否 | `boolean \| undefined` |
| `forwardScreenMode` | 否 | `KernelForwardScreenMode \| undefined` |
| `solarTransmittance` | 否 | `boolean \| undefined` |
| `standardPbrOnly` | 否 | `boolean \| undefined` |
| `allowBacklitDirectLighting` | 否 | `boolean \| undefined` |

### kernelPbrLighting

- **类型**: `function`
- **签名**: `(compare: "textureSampleCompareLevel" | "textureSampleCompare", options?: KernelPbrLightingOptions) => string`

### KernelPbrLightingOptions

- **类型**: `interface`
- **签名**: `interface KernelPbrLightingOptions { passShadowFilter?; directionalShadow?; typedShadowArrays?; pointShadow?; ltcManualBilinear?; ltcSamplerIdent?; manualCompare2dArray?; standardPbrOnly? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passShadowFilter` | 否 | `boolean \| undefined` |
| `directionalShadow` | 否 | `'virtual' \| 'cascaded' \| undefined` |
| `typedShadowArrays` | 否 | `boolean \| undefined` |
| `pointShadow` | 否 | `boolean \| undefined` |
| `ltcManualBilinear` | 否 | `boolean \| undefined` |
| `ltcSamplerIdent` | 否 | `string \| undefined` |
| `manualCompare2dArray` | 否 | `boolean \| undefined` |
| `standardPbrOnly` | 否 | `boolean \| undefined` |

### kernelPbrVertex

- **类型**: `function`
- **签名**: `(skinned: boolean, withVertexColor?: boolean, withVertexIndex?: boolean, opaqueInputs?: { readonly uv: boolean; readonly gradient: boolean; }) => string`

### KernelPipelineTargets

- **类型**: `interface`
- **签名**: `interface KernelPipelineTargets { sceneColor; sceneDepth?; resolvedDepth?; shadowMap?; shadowMapArrayLayers?; ldrColor?; currentColor?; outputTarget, … (+13) }`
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
| `surfaceExtent` | 否 | `{ readonly width: number; readonly height: number } \| undefined` |
| `hasTransparent` | 否 | `boolean \| undefined` |
| `extras` | 否 | `Readonly<Record<string, KernelGraphTextureHandle>>` |
| `extraBuffers` | 否 | `Readonly<Record<string, KernelGraphBufferHandle>>` |
| `extraBufferResolvers` | 否 | `Readonly<Record<string, () => BufferId>>` |
| `extraMeta` | 否 | `Readonly<Record<string, unknown>>` |
| `setCurrentColor` | 否 | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | 否 | `(name: string, handle: KernelGraphTextureHandle) => void` |
| `setExtraBuffer` | 否 | `(name: string, handle: KernelGraphBufferHandle, resolveId?: () => BufferId) => void` |
| `setExtraMeta` | 否 | `(name: string, value: unknown) => void` |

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
- **签名**: `interface KernelRenderFeature { name; stage; dependencies?; before?; after?; enabled?; topologyKey?; consumesUnblittedSceneColor?, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `stage` | 是 | `KernelRenderFeatureStage` |
| `dependencies` | 否 | `readonly string[]` |
| `before` | 否 | `readonly string[]` |
| `after` | 否 | `readonly string[]` |
| `enabled` | 否 | `boolean` |
| `topologyKey` | 否 | `\| ((topology: { readonly surfaceWidth?: number \| undefined; readonly surfaceHeight?: number \| undef…` |
| `consumesUnblittedSceneColor` | 否 | `boolean \| undefined` |
| `needsOutputDepth` | 否 | `boolean \| undefined` |
| `samplesSceneColorOnly` | 否 | `boolean \| undefined` |
| `replacesTonemap` | 否 | `boolean` |
| `autoExposureSource` | 否 | `{ readonly getReadStateBuffer: () => BufferId; readonly getMode: (cameraAutoMode?: string) => strin…` |
| `onBeginSubmissionScope` | 否 | `() => number` |
| `onCommitSubmissionScope` | 否 | `(epochs: ReadonlySet<number>) => void` |
| `onDiscardSubmissionScope` | 否 | `(epochs: ReadonlySet<number>) => void` |
| `install` | 是 | `(builder: KernelRenderGraphBuilderLike<Frame>, targets: KernelPipelineTargets) => Result<void, KernelError>` |
| `onFrameSubmitted` | 否 | `() => void` |
| `onFrameDiscarded` | 否 | `() => void` |
| `getOpaqueIndirectOwnership` | 否 | `() => { readonly diffuse: boolean; readonly specular: boolean; }` |

### KernelRenderFeatureStage

- **类型**: `type`
- **签名**: `type KernelRenderFeatureStage = | 'before-shadow' | 'after-shadow' | 'environment' | 'before-scene' | 'before-opaque' | 'after-depth' | 'after-opaque-visible' | 'after-opaque' | 'before-medium' | 'be…`

### KernelRenderGraphBuilderLike

- **类型**: `interface`
- **签名**: `interface KernelRenderGraphBuilderLike { createTexture; importTexture; importSurface; importBuffer; view; addRasterPass; addComputePass; addCopyTexturePass, … (+7) }`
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
| `addSurfaceCachePreparePass` | 否 | `(name: string, desc: KernelGraphSurfaceCachePreparePassDesc<Frame>) => Result<void, KernelError>` |
| `addCopyBufferPass` | 是 | `(name: string, desc: KernelGraphCopyBufferPassDesc<Frame>) => Result<void, KernelError>` |
| `addCopyTextureToBufferPass` | 否 | `(name: string, desc: KernelGraphCopyTextureToBufferPassDesc<Frame>) => Result<void, KernelError>` |
| `addMipGenPass` | 是 | `(name: string, target: KernelGraphTextureHandle, when?: (frame: Frame) => boolean) => Result<void, KernelError>` |
| `addReadbackPass` | 是 | `(name: string, desc: KernelGraphReadbackPassDesc<Frame>) => Result<void, KernelError>` |
| `installFeatures` | 是 | `(stage: KernelRenderFeatureStage, features: readonly KernelRenderFeature<Frame>[…) => Result<void, KernelError>` |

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

### KernelReverseZTypedShadowOptions

- **类型**: `interface`
- **签名**: `interface KernelReverseZTypedShadowOptions { passShadowFilter?; directionalShadow?; compare; pointShadow; manualCompare2dArray? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passShadowFilter` | 否 | `boolean \| undefined` |
| `directionalShadow` | 否 | `'virtual' \| 'cascaded' \| undefined` |
| `compare` | 是 | `'textureSampleCompareLevel' \| 'textureSampleCompare'` |
| `pointShadow` | 是 | `boolean` |
| `manualCompare2dArray` | 否 | `boolean \| undefined` |

### kernelReverseZTypedShadowWgsl

- **类型**: `function`
- **签名**: `(options: KernelReverseZTypedShadowOptions) => string`
- **说明**: Authoritative Reverse-Z 3-typed-array shadow receiver WGSL (`t_shadow_csm: texture_depth_2d_array`, `t_shadow_spot: texture_depth_2d_array`, gated `t_shadow_point: texture_depth_cube_array`) with: - S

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

### kernelSceneLightModulationWgsl

- **类型**: `function`
- **签名**: `(wgsl: string) => string`
- **说明**: Replacement for {@link KERNEL_LIGHT_FUNCTION_FALLBACK_WGSL} on an executor whose mesh-scene group carries the light-function atlas and light-modifier bindings (8 to 13).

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

### KernelSceneObjectInput

- **类型**: `interface`
- **签名**: `interface KernelSceneObjectInput { entityId; meshKey; materialKey; worldMatrix; submeshIndex?; layerMask?; visible?; castShadow?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entityId` | 是 | `number` |
| `meshKey` | 是 | `string \| number` |
| `materialKey` | 是 | `string \| number` |
| `worldMatrix` | 是 | `ArrayLike<number>` |
| `submeshIndex` | 否 | `number \| undefined` |
| `layerMask` | 否 | `number \| undefined` |
| `visible` | 否 | `boolean \| undefined` |
| `castShadow` | 否 | `boolean \| undefined` |
| `receiveShadow` | 否 | `boolean \| undefined` |
| `frustumCulled` | 否 | `boolean \| undefined` |
| `mobility` | 否 | `'static' \| 'dynamic' \| undefined` |
| `lodFade` | 否 | `number \| undefined` |
| `renderOrder` | 否 | `number \| undefined` |

### KernelSceneObjects

- **类型**: `class`
- **签名**: `class KernelSceneObjects { allocObjectId(), begin(), write(), setBeforeClearShadowCastersHook(), clear(), emitRowWorldBounds(), collectAllShadowCasterWorldBounds(), collectShadowBoundsForMaterialIds() }`

### KernelScenePublication

- **类型**: `class`
- **签名**: `class KernelScenePublication { invalidateShadowCasters(), hasSortConfigChange(), begin(), lights(), hasClusterChange(), clusters(), reject(), retry() }`
- **说明**: Accepted scene state.

### KernelSceneSource

- **类型**: `class`
- **签名**: `class KernelSceneSource { getObjectId(), getEntityIdForObjectId(), mirrorObjectWorld(), replayAfterRecovery(), rebindMaterials(), scopeKey(), getObjectCullMode(), getObjectByObjectId() }`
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

### KernelSceneSourceHost

- **类型**: `interface`
- **签名**: `interface KernelSceneSourceHost { assetApi; supportsScene4Bgl; supportsForwardExtras?; supportsSplitVertexStreams?; allocateRenderObjectId; allocateSkinRange; releaseSkinRange; getSceneRevision, … (+29) }`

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
- **签名**: `class KernelShadowCacheController { invalidate(), reset(), masksCover(), recordSlotDecision(), evaluate(), updateStaticSettleState(), canSkipShadowRender(), resolveHardInvalidationReason() }`
- **说明**: Per-slot CSM cadence + static/dynamic shadow cache + changed-bounds controller.

### kernelSolarTransmittanceWgsl

- **类型**: `function`
- **签名**: `(viewUniform: string, fnName?: string) => string`
- **说明**: Generates ground or per-pixel atmospheric solar transmittance (`kernel_eval_solar_transmittance`) evaluated on the primary directional sun light even when opaque fog is owned externally.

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
- **签名**: `interface KernelStandardAtmosphereAerialInput { sunDirection; sunColor; sunIntensity; mieAnisotropy; planetRadius; atmosphereHeight; rayleighScattering; rayleighScaleHeight, … (+14) }`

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
| `skyAtmosphereAffectsHeightFog` | 否 | `boolean \| undefined` |
| `transmittanceMinLightElevationDegrees` | 否 | `number \| undefined` |
| `groundSolarTransmittance` | 否 | `readonly [number, number, number] \| undefined` |
| `sunLightIndex` | 否 | `number \| undefined` |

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

### KernelStandardBloomLike

- **类型**: `type`
- **签名**: `type KernelStandardBloomLike = KernelStandardBloomInput`

### KernelStandardCameraInput

- **类型**: `interface`
- **签名**: `interface KernelStandardCameraInput { viewProj; view?; proj?; position; unjitteredViewProj?; jitterNdc?; near?; far?, … (+59) }`

### KernelStandardCameraLike

- **类型**: `type`
- **签名**: `type KernelStandardCameraLike = KernelStandardCameraInput`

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
- **签名**: `interface KernelStandardCustomShaderOptions { vertexEntryPoint?; fragmentEntryPoint?; skinned?; sampleCount?; blendMode?; blendState?; alphaToCoverage?; cullMode?, … (+13) }`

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
| `colorTargets` | 否 | `readonly KernelColorTargetDesc[] \| undefined` |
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
- **签名**: `interface KernelStandardFogInput { sourceEntity?; mode; color; density?; heightFalloff?; near?; far?; maxOpacity?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceEntity` | 否 | `number \| undefined` |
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
- **签名**: `interface KernelStandardFrameInput { width; height; camera; elapsedSeconds?; deltaSeconds?; ambientColor?; skylight?; fog?, … (+98) }`

### KernelStandardGraphTopology

- **类型**: `interface`
- **签名**: `interface KernelStandardGraphTopology { hdrFormat; outputFormat; headless; compositeOnly?; supportsCompute?; forwardPrepass?; prepassMode?; msaaTemporal?, … (+111) }`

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
- **签名**: `interface KernelStandardLightInput { perPixelAtmosphereTransmittance?; volumetricShadowEntity?; id; kind; position?; direction?; rectHalfHeight?; color, … (+32) }`

### KernelStandardLightLike

- **类型**: `type`
- **签名**: `type KernelStandardLightLike = KernelStandardLightInput`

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
- **签名**: `interface KernelStandardMaterialInput { sceneSunReceiver?; preserveFragmentDiscard?; additive?; blendMode?; unlit?; fog?; toneMapped?; vertexColors?, … (+37) }`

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
- **签名**: `interface KernelStandardOutputEffectsInput { temperature?; tint?; shadowTint?; saturation?; contrast?; elapsedSeconds?; barrelDistortion?; colorLutStrength?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `temperature` | 否 | `number \| undefined` |
| `tint` | 否 | `number \| undefined` |
| `shadowTint` | 否 | `readonly [number, number, number] \| undefined` |
| `saturation` | 否 | `number \| undefined` |
| `contrast` | 否 | `number \| undefined` |
| `elapsedSeconds` | 否 | `number \| undefined` |
| `barrelDistortion` | 否 | `\| { readonly strength: number; readonly centerX: number; readonly centerY: number; readonly aspect:…` |
| `colorLutStrength` | 否 | `number \| undefined` |
| `colorLutSize` | 否 | `number \| undefined` |
| `straightAlphaOutput` | 否 | `boolean \| undefined` |
| `propagateAlpha` | 否 | `boolean \| undefined` |

### KernelStandardOutputEffectsLike

- **类型**: `type`
- **签名**: `type KernelStandardOutputEffectsLike = KernelStandardOutputEffectsInput`

### KernelStandardPipelineFrame

- **类型**: `interface`
- **签名**: `interface KernelStandardPipelineFrame { width; height; camera; skybox; fog?; clearColor; viewUniformOffset; viewUniformLength, … (+226) }`
- **说明**: Per-frame context passed to every built-in pass and installed `KernelRenderFeature`.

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

### KernelStandardRecoveryStore

- **类型**: `class`
- **签名**: `class KernelStandardRecoveryStore { saveMesh(), deleteMesh(), saveTexture(), deleteTexture(), saveSampler(), deleteSampler(), saveMaterial(), updateMaterial() }`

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

### KernelStandardSceneStats

- **类型**: `interface`
- **签名**: `interface KernelStandardSceneStats { localExposure?; supportsScene4Bgl; graphCompilations; graphCacheHits; installedFeatureCount; objectCount; meshCount; materialCount, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `localExposure` | 否 | `LocalExposureStatus` |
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
- **签名**: `interface KernelSurfaceMaterialInput { shadingModel?; clearcoatEnabled?; clearcoatNormalScale?; iridescence?; iridescenceIor?; iridescenceThicknessMin?; iridescenceThicknessMax?; anisotropyStrength?, … (+126) }`

### KernelTemporalObjectTracker

- **类型**: `class`
- **签名**: `class KernelTemporalObjectTracker { reset(), ensureCapacity(), packSlot(), packObjectsRows(), pruneStaleEntries(), packTemporalViewAndCommitHistory(), sync() }`

### KernelTextureDesc

- **类型**: `interface`
- **签名**: `interface KernelTextureDesc { width; height; format; usage?; mipLevelCount?; arrayLayerCount?; sampleCount?; dimension?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `TextureFormatCode \| typeof TEXTURE_FORMAT_R64_UINT` |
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
- **签名**: `interface KernelTransformSlabSlot { chunkIndex; slotIndex; view; viewF64; objectId; freed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `chunkIndex` | 是 | `number` |
| `slotIndex` | 是 | `number` |
| `view` | 是 | `Float32Array` |
| `viewF64` | 是 | `Float64Array` |
| `objectId` | 是 | `number` |
| `freed` | 是 | `boolean` |

### KernelTypedShadowArrayCache

- **类型**: `class`
- **签名**: `class KernelTypedShadowArrayCache { invalidateAll(), markPointCubeArrayAllocated() }`
- **说明**: Combined per-layer cache state for CSM `2d-array`, Spot `2d-array`, and lazy Point `cube-array`.

### KernelTypedShadowArrayPool

- **类型**: `class`
- **签名**: `class KernelTypedShadowArrayPool { hasValidCsm(), hasValidStaticCsm(), hasValidSpot(), hasValidPoint(), ensureStaticCsm(), destroyStaticCsm(), ensure(), destroy() }`
- **说明**: Persistent GPU texture owner for the 3 typed Reverse-Z shadow arrays (`t_shadow_csm`, optional static CSM cache array, `t_shadow_spot`, lazy `t_shadow_point`).

### KernelUniformFallbackDraw

- **类型**: `interface`
- **签名**: `interface KernelUniformFallbackDraw { specularAa?; mobileBrdf?; uniformStandardOnly?; standardLayout?; layerMask?; lightingChannels?; entityOrder?; meshId, … (+84) }`
- **说明**: Resolved draw item used on the WebGL2 / GLES uniform-buffer fallback path (when `supportsScene4Bgl == false`).

### kernelUniformFallbackReverseZShadowWgsl

- **类型**: `function`
- **签名**: `(filter?: number) => string`
- **说明**: WebGL2 / GLES-safe Reverse-Z 2-typed-array shadow receiver for `uniformPbrShader` (`t_shadow_csm: texture_depth_2d_array` + `t_shadow_spot: texture_depth_2d_array`): - Uses 4-tap `textureLoad` manual 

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

### KernelUniformPbrOitOptions

- **类型**: `interface`
- **签名**: `interface KernelUniformPbrOitOptions { skinned?; instanced?; unlitOnly?; ltcManualBilinear?; featureFlags? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skinned` | 否 | `boolean \| undefined` |
| `instanced` | 否 | `boolean \| undefined` |
| `unlitOnly` | 否 | `boolean \| undefined` |
| `ltcManualBilinear` | 否 | `boolean \| undefined` |
| `featureFlags` | 否 | `number \| undefined` |

### KernelUniformPbrOptions

- **类型**: `interface`
- **签名**: `interface KernelUniformPbrOptions { specularAa?; mobileBrdf?; shadowFilter?; standardPbrOnly?; flatShading?; defaultOpaque?; textureMask?; skinned?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `specularAa` | 否 | `boolean \| undefined` |
| `mobileBrdf` | 否 | `boolean \| undefined` |
| `shadowFilter` | 否 | `number \| undefined` |
| `standardPbrOnly` | 否 | `boolean \| undefined` |
| `flatShading` | 否 | `boolean \| undefined` |
| `defaultOpaque` | 否 | `boolean \| undefined` |
| `textureMask` | 否 | `number \| undefined` |
| `skinned` | 否 | `boolean \| undefined` |
| `instanced` | 否 | `boolean \| undefined` |
| `ltcManualBilinear` | 否 | `boolean \| undefined` |
| `forwardScreenMode` | 否 | `'none' \| 'route-b' \| undefined` |
| `unfoggedOpaque` | 否 | `boolean \| undefined` |
| `featureFlags` | 否 | `number \| undefined` |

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

### kernelWgslApplyFog

- **类型**: `function`
- **签名**: `(viewUniform: string, fnName?: string, hasViewMat?: boolean) => string`

### kernelWgslApplyTransparentAerial

- **类型**: `function`
- **签名**: `(viewUniform: string, fnName: string) => string`

### kernelWgslInlineSsrHelper

- **类型**: `function`
- **签名**: `(samplerIdent: string) => string`

### kernelWgslTransformUv

- **类型**: `function`
- **签名**: `(matUniform: string, fnName?: string) => string`

### lacksForwardScreenShadow

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput) => boolean`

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

### LensFlareConsumerKind

- **类型**: `type`
- **签名**: `type LensFlareConsumerKind = 'white-balance' | 'portable' | 'grade'`

### LensPostFrameHandles

- **类型**: `interface`
- **签名**: `interface LensPostFrameHandles { barrelShader; barrelBuf; fxaaHdrShader; outputEncodeShader; halfSceneShader; flarePrefilterShader; flareBlurShader; flareCompositeShader, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `barrelShader` | 是 | `ShaderProgramId \| 0` |
| `barrelBuf` | 是 | `BufferId \| 0` |
| `fxaaHdrShader` | 是 | `ShaderProgramId \| 0` |
| `outputEncodeShader` | 是 | `ShaderProgramId \| 0` |
| `halfSceneShader` | 是 | `ShaderProgramId \| 0` |
| `flarePrefilterShader` | 是 | `ShaderProgramId \| 0` |
| `flareBlurShader` | 是 | `ShaderProgramId \| 0` |
| `flareCompositeShader` | 是 | `ShaderProgramId \| 0` |
| `flareWithBloomShader` | 是 | `ShaderProgramId \| 0` |
| `flareBuf` | 是 | `BufferId \| 0` |
| `tonemapGlareLinearShader` | 是 | `ShaderProgramId \| 0` |
| `tonemapGlareDisplayShader` | 是 | `ShaderProgramId \| 0` |

### LensPostResources

- **类型**: `class`
- **签名**: `class LensPostResources { ensureShader(), ensureBuffer(), ensurePostSceneColorHalfShader(), prepareBarrel(), prepareFlare(), hasPendingWork(), resolveOutputEncodeShader(), resolveLinearFxaaShader() }`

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

### linearizeAnalyticFogReverseZDepth

- **类型**: `function`
- **签名**: `(depth: number, near: number, far?: number | undefined, orthographic?: boolean) => number`
- **说明**: Infinite Reverse-Z safe CPU depth linearizer (`DTL-P0-6`).

### linearizeForwardScreenReverseZDepth

- **类型**: `function`
- **签名**: `(deviceZ: number, near: number, far: number, orthographic: boolean) => number`
- **说明**: Infinite Reverse-Z safe depth linearizer (`DTL-P0-6`): Perspective uses `near / max(d + (1 - d) * (near / far), 1e-7)` so `far = Infinity` evaluates `near / far = 0` cleanly without `Infinity / Infini

### linearizeMotionBlurReverseZ

- **类型**: `function`
- **签名**: `(deviceZ: number, depthParams: readonly [number, number, number, number]) => number`
- **说明**: CPU mirror of WGSL `linearize_reverse_z` for deterministic testing of finite/infinite Reverse-Z.

### linearizeReverseZDepth

- **类型**: `function`
- **签名**: `(depth: number, near: number, far: number, isOrtho?: number) => number`
- **说明**: Infinite-Reverse-Z-safe linear view-depth conversion matching `depth-pyramid-sample.wgsl:linearizeViewDepth`.

### linearizeTaaReverseZDepth

- **类型**: `function`
- **签名**: `(deviceZ: number, near: number, far: number, isOrtho?: boolean) => number`
- **说明**: Infinite-far-safe Reverse-Z linear view depth (`DTL-P0-6`): - Perspective infinite (`!Number.isFinite(far)` or `far <= 0`): `near / max(deviceZ, 1e-6)` - Perspective finite: `(near * far) / max(near +

### linearizeVfxReverseZDepth

- **类型**: `function`
- **签名**: `(rawDepth: number, near: number, far?: number) => number`
- **说明**: Infinite-Reverse-Z-safe linear depth helper for soft-particle evaluation.

### linkForwardPass

- **类型**: `function`
- **签名**: `(source: SceneShaderSource, specialize: boolean, shaderF16?: boolean) => { code: string; passVariant: boolean; }`

### LOAD_OP_CLEAR

- **类型**: `const`
- **签名**: `0`

### LOAD_OP_LOAD

- **类型**: `const`
- **签名**: `1`

### localExposureActive

- **类型**: `function`
- **签名**: `(s: LocalExposureSettings | undefined) => s is LocalExposureSettings`

### localExposureExtent

- **类型**: `function`
- **签名**: `(w: number, h: number) => { width: number; height: number; x: number; y: number; bytes: number; }`

### LocalExposureHandles

- **类型**: `interface`
- **签名**: `interface LocalExposureHandles { shaders; grid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shaders` | 是 | `Record<Entry, ShaderProgramId>` |
| `grid` | 是 | `BufferId` |

### LocalExposureResources

- **类型**: `class`
- **签名**: `class LocalExposureResources { prepareGraph(), prepare(), dispose() }`

### localExposureRoute

- **类型**: `function`
- **签名**: `(settings: LocalExposureSettings | undefined, host: Pick<StandardRendererPassHost, "supportsCompute" | "supportsScene4Bgl" | "float16Filterable" | "r16floatRenderable" | "rgba16floatRenderable">, for…`

### LocalExposureSettings

- **类型**: `interface`
- **签名**: `interface LocalExposureSettings { highlightContrastScale; shadowContrastScale; detailStrength; blurredLuminanceBlend; blurredLuminanceKernelSizePercent; middleGreyBias }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `highlightContrastScale` | 是 | `number` |
| `shadowContrastScale` | 是 | `number` |
| `detailStrength` | 是 | `number` |
| `blurredLuminanceBlend` | 是 | `number` |
| `blurredLuminanceKernelSizePercent` | 是 | `number` |
| `middleGreyBias` | 是 | `number` |

### LocalExposureStatus

- **类型**: `type`
- **签名**: `type LocalExposureStatus = | 'off' | 'invalid-settings' | 'unsupported-target' | 'unsupported-device' | 'resource-failed' | 'bilateral'`

### lookupOptionalTexture

- **类型**: `function`
- **签名**: `(textures: ReadonlyMap<KernelResourceKey, TextureId>, key: KernelResourceKey | undefined) => TextureId | undefined`

### LUMEN_TRANSLUCENCY_VOL_EXTENT

- **类型**: `const`
- **签名**: `48`

### LUMEN_TRANSLUCENCY_VOL_HEIGHT

- **类型**: `const`
- **签名**: `128`

### LUMEN_TRANSLUCENCY_VOL_INV_EXTENT

- **类型**: `const`
- **签名**: `number`

### LUMEN_TRANSLUCENCY_VOL_VOXEL

- **类型**: `const`
- **签名**: `1.5`

### LUMEN_TRANSLUCENCY_VOL_WIDTH

- **类型**: `const`
- **签名**: `256`

### LumenGlobalLightingSnapshot

- **类型**: `interface`
- **签名**: `interface LumenGlobalLightingSnapshot { missSky; solar; globalLightingEpoch; rcLightingEpoch; globalLightingJustChanged; globalFastUpdateAmount; localLightJustChanged; localChangeScFrame, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `missSky` | 是 | `readonly [number, number, number, number]` |
| `solar` | 是 | `ResolvedFrameSolarTransmittance` |
| `globalLightingEpoch` | 是 | `number` |
| `rcLightingEpoch` | 是 | `number` |
| `globalLightingJustChanged` | 是 | `boolean` |
| `globalFastUpdateAmount` | 是 | `number` |
| `localLightJustChanged` | 是 | `boolean` |
| `localChangeScFrame` | 是 | `number` |
| `localRadSweepScFrame` | 是 | `number` |
| `localChangeRcFrame` | 是 | `number` |
| `localFastUpdateAmount` | 是 | `number` |
| `localDirtySphere` | 是 | `readonly [number, number, number, number]` |

### LumenGlobalLightingTracker

- **类型**: `class`
- **签名**: `class LumenGlobalLightingTracker { fillPendingLocalLights(), applyPendingGlobalState(), prepareFrame(), getLastSnapshot(), commitSubmitted(), discardPrepared(), reset() }`
- **说明**: UE 5.9 `UpdateGlobalLightingState` (`LumenSceneRendering.cpp:2605-2674`) tracker with explicit prepare / commit / discard semantics so cancelled or failed submissions never lose a pending global light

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

### LumenHwrtLightingMode

- **类型**: `type`
- **签名**: `type LumenHwrtLightingMode = | 'surface-cache' | 'hit-lighting-for-reflections' | 'hit-lighting'`

### LumenHwrtRuntimeParams

- **类型**: `interface`
- **签名**: `interface LumenHwrtRuntimeParams { giEnabled?; mode?; lightingMode?; surfaceCacheAtlasSize?; surfaceCacheMaxCapturesPerFrame?; radiosityEnabled?; reflectionsEnabled?; giIntensity?, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `giEnabled` | 否 | `boolean \| undefined` |
| `mode` | 否 | `LumenHwrtGiMode \| undefined` |
| `lightingMode` | 否 | `LumenHwrtLightingMode \| undefined` |
| `surfaceCacheAtlasSize` | 否 | `number \| undefined` |
| `surfaceCacheMaxCapturesPerFrame` | 否 | `number \| undefined` |
| `radiosityEnabled` | 否 | `boolean \| undefined` |
| `reflectionsEnabled` | 否 | `boolean \| undefined` |
| `giIntensity` | 否 | `number \| undefined` |
| `reflectionsIntensity` | 否 | `number \| undefined` |
| `raysPerProbe` | 否 | `1 \| 2 \| 3 \| 4 \| undefined` |
| `maxDistance` | 否 | `number \| undefined` |
| `maxReflectionRoughness` | 否 | `number \| undefined` |
| `maxReflectionBounces` | 否 | `1 \| 2 \| undefined` |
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

### MATERIAL_BIN_CLEAR_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### MATERIAL_BIN_COUNT_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### MATERIAL_BIN_RESERVE_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### MATERIAL_BIN_SCATTER_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### MATERIAL_UBO_FLOATS

- **类型**: `const`
- **签名**: `80`

### materialCanDiscard

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, customCode: string | undefined) => boolean`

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

### materialIor

- **类型**: `function`
- **签名**: `(value: number | undefined) => number`

### materialMipBias

- **类型**: `function`
- **签名**: `(value: number | undefined) => number`

### MaterialPredicateEntry

- **类型**: `interface`
- **签名**: `interface MaterialPredicateEntry { transparent; queue; input; baseColorTexId?; normalTexId?; metallicRoughnessTexId?; emissiveTexId?; occlusionTexId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `transparent` | 是 | `boolean` |
| `queue` | 是 | `number` |
| `input` | 是 | `KernelStandardMaterialInput` |
| `baseColorTexId` | 否 | `unknown` |
| `normalTexId` | 否 | `unknown` |
| `metallicRoughnessTexId` | 否 | `unknown` |
| `emissiveTexId` | 否 | `unknown` |
| `occlusionTexId` | 否 | `unknown` |

### MaterialPrograms

- **类型**: `type`
- **签名**: `type MaterialPrograms = ReturnType<typeof standardPrograms>['materialPrograms']`

### materialRequiresRebuild

- **类型**: `function`
- **签名**: `(textures: ReadonlyMap<KernelResourceKey, TextureId>, samplers: ReadonlyMap<KernelResourceKey, SamplerId>, existing: CachedMaterialRecord, input: KernelStandardMaterialInput, params: Float32Array, sp…`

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

### MAX_CACHED_SURFACE_SHADE_PROGRAMS

- **类型**: `const`
- **签名**: `256`

### MAX_CSM_ARRAY_LAYERS

- **类型**: `const`
- **签名**: `4`

### MAX_FALLBACK_LIGHTS

- **类型**: `const`
- **签名**: `32`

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

### MAX_SHADOW_SLOTS

- **类型**: `const`
- **签名**: `36`
- **说明**: Up to 4 directional CSM cascades + 8 spot shadows + 4 simultaneous 6-face point-light cube shadows.

### MAX_SPOT_SHADOW_LAYERS_4BGL

- **类型**: `const`
- **签名**: `8`

### MAX_SPOT_SHADOW_LAYERS_COMPAT

- **类型**: `const`
- **签名**: `4`

### MAX_SPOT_SHADOW_SLOTS

- **类型**: `const`
- **签名**: `8`
- **说明**: Up to 8 dedicated spotlight shadow tiles decoupled from the 4-slot directional CSM array.

### MAX_WATER_ADVANCED_BODIES

- **类型**: `const`
- **签名**: `8`
- **说明**: Bodies one frame can resolve; further bodies are reported by the owner that publishes them.

### MAX_WATER_ADVANCED_EXCLUSION_OBBS

- **类型**: `const`
- **签名**: `4`
- **说明**: Active 3D OBB exclusion slots evaluated by the underwater post-process pass.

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

### mobileCsmInvTransition

- **类型**: `function`
- **签名**: `(f: Float32Array, first: number, resolution: number) => number`
- **说明**: Inverse mobile CSM transition from the first packed cascade and one layer's width.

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

### MOTION_BLUR_DEPTH_PARAMS_OFFSET_F32

- **类型**: `const`
- **签名**: `number`

### MOTION_BLUR_MAX_OBJECTS

- **类型**: `const`
- **签名**: `32`

### MOTION_BLUR_TILE_COUNT

- **类型**: `const`
- **签名**: `number`

### MOTION_BLUR_TILE_GRID_DIM

- **类型**: `const`
- **签名**: `16`

### MOTION_BLUR_UBO_BYTES

- **类型**: `const`
- **签名**: `number`

### MOTION_BLUR_UBO_FLOATS

- **类型**: `const`
- **签名**: `number`

### MotionBlurCapabilityOptions

- **类型**: `interface`
- **签名**: `interface MotionBlurCapabilityOptions { supportsCompute?; supportsStorageTexture?; rg16floatRenderable? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `supportsCompute` | 否 | `boolean \| undefined` |
| `supportsStorageTexture` | 否 | `boolean \| undefined` |
| `rg16floatRenderable` | 否 | `boolean \| undefined` |

### MotionBlurFrameHandles

- **类型**: `interface`
- **签名**: `interface MotionBlurFrameHandles { shader; msaaShader; rasterTileMaxShader; rasterTileMaxMsaaShader; rasterNeighborMaxShader; uboBytes; computeTileShader; computeReconstructShader, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shader` | 是 | `ShaderProgramId \| 0` |
| `msaaShader` | 是 | `ShaderProgramId \| 0` |
| `rasterTileMaxShader` | 是 | `ShaderProgramId \| 0` |
| `rasterTileMaxMsaaShader` | 是 | `ShaderProgramId \| 0` |
| `rasterNeighborMaxShader` | 是 | `ShaderProgramId \| 0` |
| `uboBytes` | 是 | `Uint8Array` |
| `computeTileShader` | 是 | `ShaderProgramId \| 0` |
| `computeReconstructShader` | 是 | `ShaderProgramId \| 0` |
| `computeTileBuf` | 是 | `BufferId \| 0` |
| `computeParamsBytes` | 是 | `Uint8Array` |
| `velocityViewBytes` | 是 | `Uint8Array \| undefined` |

### MotionBlurResources

- **类型**: `class`
- **签名**: `class MotionBlurResources { setCapabilities(), setVelocityViewProvider(), ensureComputeShaders(), ensureTileBuffer(), ensureShader(), destroyRasterTileShaders(), ensureRasterTileShaders(), prepareFrame() }`

### MultiMaterialCandidateTuple

- **类型**: `interface`
- **签名**: `interface MultiMaterialCandidateTuple { leader; members }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `leader` | 是 | `T` |
| `members` | 是 | `readonly T[]` |

### MutableKernelPipelineTargets

- **类型**: `interface`
- **签名**: `interface MutableKernelPipelineTargets { sceneColor; sceneDepth?; resolvedDepth?; shadowMap?; ldrColor?; currentColor; outputTarget; hdrFormat?, … (+11) }`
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
| `surfaceExtent` | 否 | `{ readonly width: number; readonly height: number } \| undefined` |
| `extras` | 是 | `Record<string, KernelGraphTextureHandle>` |
| `extraBuffers` | 是 | `Record<string, KernelGraphBufferHandle>` |
| `extraBufferResolvers` | 是 | `Record<string, () => BufferId>` |
| `extraMeta` | 是 | `Record<string, unknown>` |
| `setCurrentColor` | 是 | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | 是 | `(name: string, handle: KernelGraphTextureHandle) => void` |
| `setExtraBuffer` | 是 | `(name: string, handle: KernelGraphBufferHandle, resolveId?: () => BufferId) => void` |
| `setExtraMeta` | 是 | `(name: string, value: unknown) => void` |

### nativeGradeOverlaysLinearImage

- **类型**: `function`
- **签名**: `(input: Pick<StandardOutputV2RouteInput, "hasLdrReadback" | "barrelDistortion" | "postProcessing">) => boolean`
- **说明**: Geometric distortion changes overlay order only across a physical linear-LDR seam boundary.

### needsForwardInDeferred

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput) => boolean`
- **说明**: Opaque routing only.

### needsStandardOutputLinearLdrSeam

- **类型**: `function`
- **签名**: `(input: Pick<StandardOutputV2RouteInput, "hasLdrReadback" | "barrelDistortion" | "postProcessing">) => boolean`
- **说明**: Consumers that require a separately addressable linear-LDR image after `standard-grade`.

### needsWaveECustomDepthOrShadow

- **类型**: `function`
- **签名**: `(raw: KernelStandardMaterialInput, splitStreams: boolean) => boolean`

### nextKernelGeneration

- **类型**: `function`
- **签名**: `(generation: number) => number`

### nextPowerOfTwo

- **类型**: `function`
- **签名**: `(value: number) => number`
- **说明**: Rounds a positive integer up to the next power of two.

### NormalizedVirtualShadowMapDynamicBudgetOptions

- **类型**: `interface`
- **签名**: `interface NormalizedVirtualShadowMapDynamicBudgetOptions { enabled; loadLimit; maxLodBias; overBudgetLerp; recoveryLerp; recoveryDelayFrames; maxFeedbackAgeFrames; recoveryLoadRatio? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `loadLimit` | 是 | `number` |
| `maxLodBias` | 是 | `number` |
| `overBudgetLerp` | 是 | `number` |
| `recoveryLerp` | 是 | `number` |
| `recoveryDelayFrames` | 是 | `number` |
| `maxFeedbackAgeFrames` | 是 | `number` |
| `recoveryLoadRatio` | 否 | `number \| undefined` |

### NormalizedVirtualShadowMapOptions

- **类型**: `interface`
- **签名**: `interface NormalizedVirtualShadowMapOptions { enabled; clipmapLevels; firstLevelExtent; middleLevelExtent; middleLevelExtentExplicit; snapPages; maxPhysicalPages; maxPoolBytes, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `clipmapLevels` | 是 | `VirtualShadowMapClipmapLevelCount` |
| `firstLevelExtent` | 是 | `number` |
| `middleLevelExtent` | 是 | `number` |
| `middleLevelExtentExplicit` | 是 | `boolean` |
| `snapPages` | 是 | `number` |
| `maxPhysicalPages` | 是 | `number` |
| `maxPoolBytes` | 是 | `number \| undefined` |
| `maxRasterWindows` | 是 | `number` |
| `maxWindowClusterIndices` | 是 | `number` |
| `belowMinimumCoverageCapacity` | 是 | `boolean` |
| `debugMode` | 是 | `VirtualShadowMapDebugMode \| undefined` |
| `boundsConvergenceEnabled` | 是 | `boolean` |
| `attributionStatsEnabled` | 是 | `boolean` |
| `captureProjectedShadowEnabled` | 是 | `boolean` |
| `levelSelectionPolicy` | 是 | `VirtualShadowMapLevelSelectionPolicy \| undefined` |
| `dynamicBudget` | 是 | `NormalizedVirtualShadowMapDynamicBudgetOptions` |

### normalizeSceneScale

- **类型**: `function`
- **签名**: `(value: number, fixed?: boolean) => number`
- **说明**: Only adaptive scaling uses percentage steps.

### normalizeTsrResurrectionPeriod

- **类型**: `function`
- **签名**: `(interval: number) => number`

### normalizeVirtualShadowMapDynamicBudgetOptions

- **类型**: `function`
- **签名**: `(raw: boolean | VirtualShadowMapDynamicBudgetOptions | undefined) => NormalizedVirtualShadowMapDynamicBudgetOptions`

### normalizeVirtualShadowMapOptions

- **类型**: `function`
- **签名**: `(opt: boolean | VirtualShadowMapOptions | undefined) => NormalizedVirtualShadowMapOptions`

### normalizeVsmLightDirection

- **类型**: `function`
- **签名**: `(raw: readonly [number, number, number] | undefined) => readonly [number, number, number]`
- **说明**: Normalizes a directional light vector once for VSM projection matrices, orthonormal light basis, directional cache-key comparison, and GPU uniforms.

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

### OCCLUSION_STATISTICS_WIDTH

- **类型**: `const`
- **签名**: `4`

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

### OIT_NON_ELIGIBLE_TRANSPARENT_QUEUE

- **类型**: `const`
- **签名**: `4000`

### OIT_PREMULTIPLIED_FRAGMENT_ENTRY

- **类型**: `const`
- **签名**: `"fs_oit_premultiplied"`

### OIT_RIGID_PREMUL_QUEUE

- **类型**: `const`
- **签名**: `3250`

### OIT_RIGID_STRAIGHT_QUEUE

- **类型**: `const`
- **签名**: `3000`

### OIT_SHARED_BLEND_STATE

- **类型**: `const`
- **签名**: `GPUBlendState`
- **说明**: Single shared blend state applied identically across BOTH WBOIT MRTs (`oit-accum` & `oit-weight`).

### OIT_SKINNED_PREMUL_QUEUE

- **类型**: `const`
- **签名**: `3750`

### OIT_SKINNED_STRAIGHT_QUEUE

- **类型**: `const`
- **签名**: `3500`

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

### OP_SLAB_COMPUTE_SKIN_JOINTS

- **类型**: `const`
- **签名**: `15`

### OP_SLAB_FREE_SLOTS

- **类型**: `const`
- **签名**: `13`

### OP_SLAB_SET_LOCAL_TRS

- **类型**: `const`
- **签名**: `14`

### OP_SLAB_UPSERT_NODES

- **类型**: `const`
- **签名**: `12`

### OP_UPDATE_MATERIAL_BINDINGS

- **类型**: `const`
- **签名**: `7`

### OP_UPDATE_MATERIAL_PARAMS

- **类型**: `const`
- **签名**: `6`

### OP_UPSERT_OBJECTS

- **类型**: `const`
- **签名**: `1`

### OPAQUE_FOG_FEATURE_NAME

- **类型**: `const`
- **签名**: `"kernel.opaque-fog"`

### OpaqueFogKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface OpaqueFogKernelFeatureHandle { feature; featureName; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | 是 | `string` |
| `dispose` | 是 | `() => void` |

### OpaqueFogKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface OpaqueFogKernelFeatureOptions { name?; stage?; sampleCount?; enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string \| undefined` |
| `stage` | 否 | `KernelRenderFeatureStage \| undefined` |
| `sampleCount` | 否 | `1 \| 4 \| undefined` |
| `enabled` | 否 | `boolean \| undefined` |

### OpaqueFogShaderCache

- **类型**: `interface`
- **签名**: `interface OpaqueFogShaderCache { getAnalyticFogShader; getAtmosphereComposeShader; dispose }`
- **说明**: Lazy shader cache shared across `addAnalyticFogPass` and `addOpaqueFogPasses`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `getAnalyticFogShader` | 是 | `(format: GPUTextureFormat, sampleCount: 1 \| 4) => ShaderProgramId \| undefined` |
| `getAtmosphereComposeShader` | 是 | `(kind: 'extinction' \| 'inscatter' \| 'fast', format: GPUTextureFormat, supportsCo…) => ShaderProgramId \| undefined` |
| `dispose` | 是 | `() => void` |

### OpaqueFogSplitFilter

- **类型**: `type`
- **签名**: `type OpaqueFogSplitFilter = 'all' | 'fogged-only' | 'unfogged-only'`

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

### overlayFrameShaders

- **类型**: `function`
- **签名**: `<T extends object>(base: T, overrides: Partial<T>) => T`

### packAnalyticFogViewUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, frame: KernelStandardPipelineFrame, invVpScratch: Float32Array) => void`
- **说明**: Packs the canonical 1408-byte `View` UBO for `analytic-fog` (`fs_main` / `fs_msaa`), including infinite Reverse-Z safe `temporalProjection = (near, finiteFarOrZero, isOrtho, invFar)`.

### packAndUploadSparseRcUniforms

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, rc: SparseRcResources, camPos: readonly [number, number, number], active: boolean, globalLightingEpoch?: number, localChangeRcFrame?: number, localDirtySphere?: readonly [num…`

### packAtmosphereAerialUniform

- **类型**: `function`
- **签名**: `(f: Float32Array, offset: number, aerial: KernelStandardAtmosphereAerialInput | undefined, lights?: readonly KernelStandardLightInput[]) => number`

### packAtmosphereViewUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, frame: KernelStandardPipelineFrame, state: AtmosphereMutableState, invVpScratch: Float32Array, sunDirScratch: [number, number, number], captureOriginZero?: boolean, cloudShadow?: …`

### packBackgroundCubeUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, invViewProj: Float32Array, input: Pick<KernelStandardFrameInput, "backgroundIntensity" | "backgroundBlurriness" | "backgroundRotationRows" | "backgroundCubeMipCount" | "background…`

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

### packClusterLodBatchUniform

- **类型**: `function`
- **签名**: `(input: ClusterLodBatchUniformInput, out?: Uint8Array) => Uint8Array`

### packClusterLodFrustumUniform

- **类型**: `function`
- **签名**: `(frustumPlanes: Float32Array, enableFrustum: boolean, nodeCount: number, visibleRecordStride: number, out?: Uint8Array) => Uint8Array`

### packClusterLodHzbUniform

- **类型**: `function`
- **签名**: `(args: { readonly viewProj: Float32Array; readonly pyramidWidth: number; readonly pyramidHeight: number; readonly mipCount: number; readonly nearPlane: number; readonly batchSize: number; readonly vi…`

### packClusterLodLevelUniform

- **类型**: `function`
- **签名**: `(firstGroup: number, levelGroupCount: number, out?: Uint8Array) => Uint8Array`

### packClusterLodSelectUniform

- **类型**: `function`
- **签名**: `(input: ClusterLodSelectUniformInput, out?: Uint8Array) => Uint8Array`

### packContactShadowUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, invVpScratch: Float32Array, input: Omit<KernelStandardFrameInput, "objects">, contactLight: KernelStandardLightInput | undefined, temporalActive?: boolean, temporalFrameIndex?: nu…`

### packCustomSurfaceUniformBytes

- **类型**: `function`
- **签名**: `(spec: KernelUniformFallbackSurfaceSpec, fullMaterialParams: Float32Array | undefined) => Uint8Array`

### packDepthPositionStream12B

- **类型**: `function`
- **签名**: `(positions3F32: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packDielectricF0

- **类型**: `function`
- **签名**: `(out: Float32Array, offset: number) => void`

### packDirectOutputFlags

- **类型**: `function`
- **签名**: `(control: DirectOutputViewControl) => number`
- **说明**: Pack direct-output control flags matching `9f09ae2490~1:pipeline/direct-output.ts`.

### packDirectOutputUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, offset: number, input: DirectOutputUniformInput) => void`
- **说明**: Zero-allocation 16-byte `DirectOutputUniform` packer (`vec4<f32>` drop-in for `direct_output_params`): - `x`: `enabled ? (tonemapCode + 1) : 0` - `y`: `encodeSrgb ? 1 : 0` - `z`: real `whitePoint` (ne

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

### packFallbackMaterialFlags

- **类型**: `function`
- **签名**: `(draw: KernelUniformFallbackDraw) => number`

### packFallbackSceneUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, input: Omit<KernelStandardFrameInput, "objects">, defaultAmbientColor: readonly [number, number, number] | undefined, shadow?: FallbackShadowUniformInput) => void`

### packFallbackUvTransform

- **类型**: `function`
- **签名**: `(out: Float32Array, draw: KernelUniformFallbackDraw, baseOffset?: number) => void`

### packFiveStreamSkinned36B

- **类型**: `function`
- **签名**: `(interleaved80B: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packFiveStreamStatic24B

- **类型**: `function`
- **签名**: `(interleaved48B: Float32Array, vertexCount: number, colorsRgbaF32?: Float32Array) => PackedSplitMeshResult`

### packForwardContactFrameUniform

- **类型**: `function`
- **签名**: `(outF32: Float32Array, temporalFrameIndex: number, hasContact: boolean, coneHalfAngle: number, width: number) => void`
- **说明**: Packs the 16-byte `frame` uniform (`group(1) binding(1)`): `[temporalFrameIndex % 64, Number(hasContact), coneHalfAngle, Math.ceil(width / 16)]`.

### packForwardContactViewUniform

- **类型**: `function`
- **签名**: `(outF32: Float32Array, input: ForwardContactViewUniformInput) => void`
- **说明**: Packs the 160-byte `ForwardContactView` uniform (`group(0) binding(0)`).

### packForwardScreenComposeParams

- **类型**: `function`
- **签名**: `(outU32: Uint32Array, width: number, height: number, hasAo: boolean, hasContactOrCapsule: boolean, hasDecals: boolean) => void`
- **说明**: Packs the 32-byte `ScreenParameters` uniform (`group(0) binding(0)` of `forward-screen-compose`): `size = vec4u(W, H, 0, 0)`, `enabled = vec4u(hasAo, hasContactOrCapsule, hasDecals, 0)`.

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

### packHwrtDirShadowUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, camera: KernelStandardCameraInput, light: KernelStandardLightInput | undefined, width: number, height: number, frameIndex: number, enabled: boolean) => void`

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

### packMaterialParams

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, out: Float32Array) => void`

### packMotionBlurDepthParams

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput, outF32: Float32Array, offset?: number) => void`
- **说明**: Packs Reverse-Z linearization coefficients for finite Reverse-Z, infinite Reverse-Z (`far === Infinity` or `far <= near` -> `p14 = near, p10 = 0`), and orthographic Reverse-Z.

### packMotionBlurUniform

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput, mb: KernelStandardMotionBlurInput, width: number, height: number, outF32: Float32Array, outTileMasksU32?: Uint32Array) => void`

### packPsoKeyInto

- **类型**: `function`
- **签名**: `(out: Uint32Array, offset: number, shaderProgramId: number, vertexLayoutId: number, passAttachmentId: number, passTag: number, layoutFamilyId: number, renderStateBits: number, variantFlags: number) =…`
- **说明**: Packs the 128-bit integer PSO key identically to Rust `PsoKey::pack`: lo = (shaderProgramId:32 << 32) | (vertexLayoutId:8 << 24) | (passAttachmentId:16 << 8) | passTag:8 hi = (layoutFamilyId:16 << 48)

### packRenderStateStencilRef

- **类型**: `function`
- **签名**: `(stencilRef: number) => number`
- **说明**: Packs a per-material stencil reference (`0..255`) into `renderStateBits` planner metadata.

### packScDirectUniforms

- **类型**: `function`
- **签名**: `(frame: KernelStandardPipelineFrame, sc: ScDirectResources, frameIndex: number, solarTransmittance?: readonly [number, number, number], sunLightIndex?: number, globalLightingEpoch?: number, localChan…`

### packScreenToShadowUbo

- **类型**: `function`
- **签名**: `(outF32: Float32Array, input: ScreenToShadowPackInput) => Float32Array`
- **说明**: Packs the exact 880-byte (`220` float) authoritative `ScreenToShadow` UBO: - `0..63`: `cascade[4]` - `64..127`: `spot[4]` (indexed by `spot.shadowAtlasTile` `0..3`) - `128..191`: `spotVolume[4]` (inde

### packSkinnedDepthStream24B

- **类型**: `function`
- **签名**: `(interleaved80B: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packSkinUniformTaskBytes

- **类型**: `function`
- **签名**: `(outBytes: Uint8Array, skinJoints: Float32Array | undefined, skinInLocalSpace?: boolean) => Uint8Array`

### packSpotShadowUniforms

- **类型**: `function`
- **签名**: `(f: Float32Array, spotShadows: readonly KernelStandardSpotShadowState[] | undefined, activeCascadeVps: readonly Float32Array[] | undefined, atlasCols: number, atlasRows: number) => void`

### packSsgiTraceUniforms

- **类型**: `function`
- **签名**: `(input: SsgiTraceUniformInput, out: Float32Array, offset?: number) => Float32Array`
- **说明**: Packs the 48-float (`192 B`) SSGI trace uniform block into `out[offset..offset+47]` with zero heap allocations.

### packSsrViewUbo

- **类型**: `function`
- **签名**: `(outF32: Float32Array, frame: KernelStandardPipelineFrame, invVpScratch: Float32Array, prevVp: Float32Array, prevCamPos: Float32Array, hasPrevCamera: boolean, sceneColorHistoryValid: boolean, viewW: …`
- **说明**: Packs the 352-byte SSR View UBO with infinite-Reverse-Z-safe projection bounds (`DTL-P0-6`).

### packStandardCascadeSplits

- **类型**: `function`
- **签名**: `(view: KernelViewUniform, f: Float32Array, shadowLight: KernelStandardLightInput | undefined, camera: KernelStandardCameraInput, isMainView: boolean, useCachedShadowVps: boolean, lastShadowCascadeSpl…`

### packStandardOutputV2FrameUniforms

- **类型**: `function`
- **签名**: `(input: Omit<KernelStandardFrameInput, "objects">, width: number, height: number, bloomFormat: GPUTextureFormat, tonemapCode: number, bloomPrefilterUboF32: Float32Array, bloomBlurBank: BloomBlurUboBa…`
- **说明**: Packs Bloom V2 prefilter/blur UBOs and the 3 StandardOutputV2 UBOs (grade/encode/final).

### packStandardOutputV2Params

- **类型**: `function`
- **签名**: `(outF32: Float32Array, outU32: Uint32Array, camera: KernelStandardCameraInput, policy: StandardOutputV2ParamsPolicy) => void`
- **说明**: Zero-allocation 160-byte `StandardOutputV2Params` packer matching `standard-output-v2.wgsl` and `STANDARD_OUTPUT_V2_PARAMS_LAYOUT` verbatim.

### packStandardViewTailUniforms

- **类型**: `function`
- **签名**: `(f: Float32Array, input: Omit<KernelStandardFrameInput, "objects">, pointShadows: readonly KernelStandardPointShadowState[] | undefined, shadowNormalBias: number, shadowLight: KernelStandardLightInpu…`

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

### packTonemapOutputUbo

- **类型**: `function`
- **签名**: `(out: Float32Array, camera: KernelStandardCameraInput, tonemapCode: number, _tonemapMode?: KernelTonemapMode) => void`

### packTransparentSortConfigBits

- **类型**: `function`
- **签名**: `(mode: 0 | 1 | 2 | 3, yzAlpha?: number, renderOrderFirst?: boolean) => number`
- **说明**: Packs `(mode, yzAlpha, renderOrderFirst)` into the FXK1 `SceneDelta` `sortConfigBits` word.

### packTsrSecondaryAndQualityWord

- **类型**: `function`
- **签名**: `(hasSecondary: boolean, updateQuality: TsrHistoryUpdateQuality, requestedSpatialAaQuality: TsrRejectionAntiAliasingQuality, configuredMaxSamples?: number) => number`

### packViewUnprojectParams

- **类型**: `function`
- **签名**: `(proj: Float32Array | undefined, out: Float32Array, offset?: number) => Float32Array`
- **说明**: Precomputes UE-style `InvDeviceZToWorldZTransform` + `ScreenToViewSpace` coefficients from a column-major 4x4 projection matrix in float64 precision, writing 8 floats (2 `vec4<f32>`) into `out[offset.

### packVisibilityBinningUniform

- **类型**: `function`
- **签名**: `(input: VisibilityBinningUniformInput, out?: Uint32Array) => Uint32Array`

### packVisibilityDrawRow

- **类型**: `function`
- **签名**: `(out: Uint32Array, wordOffset: number, row: VisibilityDrawRow) => void`

### packVisibilityDrawRows

- **类型**: `function`
- **签名**: `(rows: readonly VisibilityDrawRow[]) => Uint32Array`

### packVisibilityMeshLayoutId

- **类型**: `function`
- **签名**: `(options: VisibilityMeshLayoutPackOptions) => number`

### packVisibilityMeshSlice

- **类型**: `function`
- **签名**: `(out: ArrayBufferView, byteOffset: number, slice: VisibilityMeshSlice) => void`

### packVisibilityMeshSlices

- **类型**: `function`
- **签名**: `(slices: readonly VisibilityMeshSlice[]) => Uint8Array`

### packVisibilityShadeUniform

- **类型**: `function`
- **签名**: `(input: VisibilityShadeUniformInput) => Uint8Array`

### packVsmClusterWindowCullUniform

- **类型**: `function`
- **签名**: `(input: VsmClusterWindowCullUniformInput, out?: Uint8Array) => Uint8Array`

### packVsmFrameUniform

- **类型**: `function`
- **签名**: `(input: VsmFrameUniformInput, out?: Uint8Array) => Uint8Array`

### packVsmInvalidRects

- **类型**: `function`
- **签名**: `(rects: readonly VsmPageRect[], out?: Uint8Array) => Uint8Array`

### packVsmRasterDrawUniform

- **类型**: `function`
- **签名**: `(input: VsmRasterDrawUniformInput, out?: Uint8Array) => Uint8Array`

### packWaveETier1MaterialParams

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, plan: ResolvedMaterialGroup1Plan, out?: Float32Array) => Float32Array`

### parseKernelErrorCode

- **类型**: `function`
- **签名**: `(raw: unknown) => KernelErrorCode`

### partitionFallbackTransparentOitDraws

- **类型**: `function`
- **签名**: `(fallbackDraws: readonly KernelUniformFallbackDraw[]) => { readonly oitDraws: readonly KernelUniformFallbackDraw[]; readonly sortedTransparentDraws: readonly KernelUniformFallbackDraw[]; }`
- **说明**: Partitions WebGL2 fallback transparent draws using authoritative `classifyOitMaterial` rules.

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

### PendingMaterialParamQueue

- **类型**: `class`
- **签名**: `class PendingMaterialParamQueue { set(), delete(), clear(), flushToWriter(), flushDirect(), destroyMaterialIds(), flushSync() }`
- **说明**: Coalesces per-frame material parameter updates so pipelined async kernels flush them inside the frame's SceneDelta (`OP_UPDATE_MATERIAL_PARAMS`) instead of issuing individual synchronous C-ABI calls.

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

### PHYS_PREPARE_SURFACE_CACHE

- **类型**: `const`
- **签名**: `157`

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

### PLANAR_DEPTH_PREFILTER_WGSL

- **类型**: `const`
- **签名**: `string`

### PLANAR_MIP_DOWNSAMPLE_WGSL

- **类型**: `const`
- **签名**: `string`

### PLANAR_REFLECTION_INLINE_EXTRA_KEY

- **类型**: `const`
- **签名**: `"planar-reflection-inline"`
- **说明**: Extras signal set when Group 2 slots 26..27 handle inline planar reflection shading.

### PlanarCaptureBackgroundContext

- **类型**: `interface`
- **签名**: `interface PlanarCaptureBackgroundContext { hdrFormat; postSampler; skyboxShader; envBgShader; envBgCubeShader; invViewProjScratch; planarSkyboxUboF32; planarSkyboxUboBytes, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hdrFormat` | 是 | `GPUTextureFormat` |
| `postSampler` | 是 | `SamplerId` |
| `skyboxShader` | 是 | `ShaderProgramId` |
| `envBgShader` | 是 | `ShaderProgramId` |
| `envBgCubeShader` | 是 | `ShaderProgramId` |
| `invViewProjScratch` | 是 | `Float32Array` |
| `planarSkyboxUboF32` | 是 | `Float32Array` |
| `planarSkyboxUboBytes` | 是 | `Uint8Array` |
| `planarBackgroundCubeUboF32` | 是 | `Float32Array` |
| `planarBackgroundCubeUboBytes` | 是 | `Uint8Array` |
| `backgroundUboBytes` | 是 | `Uint8Array` |
| `getFormatShader` | 是 | `( kind: 'envBg' \| 'envBgCube' \| 'skybox', formats: readonly GPUTextureFormat[], ) => ShaderProgramId` |

### PlanarCapturePassDrawArgs

- **类型**: `interface`
- **签名**: `interface PlanarCapturePassDrawArgs { rec; cap; capW; capH; colorLoadOp; clearColor; overrideShaderId; cullId, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rec` | 是 | `FrameRecorder` |
| `cap` | 是 | `KernelStandardPlanarCaptureInput` |
| `capW` | 是 | `number` |
| `capH` | 是 | `number` |
| `colorLoadOp` | 是 | `'clear' \| 'load'` |
| `clearColor` | 是 | `readonly [number, number, number, number]` |
| `overrideShaderId` | 是 | `ShaderProgramId \| 0` |
| `cullId` | 是 | `CullId` |
| `viewUniformOffset` | 是 | `number` |
| `viewUniformLength` | 是 | `number` |
| `extraBindings` | 是 | `BindingSetId \| 0` |
| `drawTransparent` | 是 | `boolean` |
| `customBuckets` | 是 | `number` |

### PlanarPrefilterMipGenDesc

- **类型**: `interface`
- **签名**: `interface PlanarPrefilterMipGenDesc { textureId; mipLevelCount; format? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textureId` | 是 | `TextureId` |
| `mipLevelCount` | 是 | `number` |
| `format` | 否 | `GPUTextureFormat \| undefined` |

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
- **说明**: Pure raster bilinear 2x mip-chain downsample shader for planar reflection captures.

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

### planStandardOutputV2Route

- **类型**: `function`
- **签名**: `(input: StandardOutputV2RouteInput) => StandardOutputV2RoutePlan`
- **说明**: Resolves the exact `standard-output-v2` pass topology: - Case A (`direct-grade`): 1 pass (`standard-grade`) directly to output surface.

### PMREM_CUBE_UV_MIN_WIDTH_UNIT

- **类型**: `const`
- **签名**: `112`
- **说明**: Minimum logical width unit for CubeUV PMREM atlases (`width = 3 * max(cubeSize, 112)`).

### PMREM_DEFAULT_FACES_PER_STEP

- **类型**: `const`
- **签名**: `2`
- **说明**: Default progressive GPU PMREM convolution cadence (2 cubemap faces per frame step).

### pmremCubeUvExtent

- **类型**: `function`
- **签名**: `(cubeSize: number) => { readonly width: number; readonly height: number; }`
- **说明**: Returns the canonical CubeUV PMREM atlas dimensions matching `ibl-pmrem.wgsl`.

### POINT_CUBE_FACES

- **类型**: `const`
- **签名**: `readonly { readonly dir: readonly [number, number, number]; readonly up: readonly [number, number, number]; }[]`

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

### populateFallbackLightingInto

- **类型**: `function`
- **签名**: `(input: Omit<KernelStandardFrameInput, "objects">, dirOut: [number, number, number], colorOut: [number, number, number, number], ambientOut: [number, number, number, number], fog0Out: [number, number…`

### POST_SCENE_COLOR_HALF_EXTRA_KEY

- **类型**: `const`
- **签名**: `"post-scene-color-half"`
- **说明**: Canonical targets extra key for external post-scene half-res linear HDR color.

### POST_SCENE_COLOR_HALF_WGSL

- **类型**: `const`
- **签名**: `string`

### PostSceneColorHalfResolution

- **类型**: `interface`
- **签名**: `interface PostSceneColorHalfResolution { needsPostHalf; hasPreHalfPostMutation; halfWidth; halfHeight; source; emitTsrHalfOutput; reuseSsrHalf; emitPostSceneColorHalfPass }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `needsPostHalf` | 是 | `boolean` |
| `hasPreHalfPostMutation` | 是 | `boolean` |
| `halfWidth` | 是 | `number` |
| `halfHeight` | 是 | `number` |
| `source` | 是 | `PostSceneColorHalfSource` |
| `emitTsrHalfOutput` | 是 | `boolean` |
| `reuseSsrHalf` | 是 | `boolean` |
| `emitPostSceneColorHalfPass` | 是 | `boolean` |

### PostSceneColorHalfResolutionInput

- **类型**: `interface`
- **签名**: `interface PostSceneColorHalfResolutionInput { outputWidth; outputHeight; internalWidth?; internalHeight?; autoExposureEnabled; autoExposureHalfRes?; bloomEnabled; lensFlareEnabled, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `outputWidth` | 是 | `number` |
| `outputHeight` | 是 | `number` |
| `internalWidth` | 否 | `number \| undefined` |
| `internalHeight` | 否 | `number \| undefined` |
| `autoExposureEnabled` | 是 | `boolean` |
| `autoExposureHalfRes` | 否 | `boolean \| undefined` |
| `bloomEnabled` | 是 | `boolean` |
| `lensFlareEnabled` | 是 | `boolean` |
| `tsrActive` | 是 | `boolean` |
| `tsrUsingCompute` | 是 | `boolean` |
| `taaActive` | 是 | `boolean` |
| `motionBlurActive` | 是 | `boolean` |
| `cameraPostEffectsActive` | 是 | `boolean` |
| `hdrOutputEffectsActive` | 否 | `boolean \| undefined` |
| `ssrHalfAvailable` | 是 | `boolean` |
| `ssrHalfWidth` | 否 | `number \| undefined` |
| `ssrHalfHeight` | 否 | `number \| undefined` |

### PostSceneColorHalfSource

- **类型**: `type`
- **签名**: `type PostSceneColorHalfSource = | 'none' | 'tsr-half-color' | 'ssr-half-color' | 'post-scene-color-half'`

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

### prepareClusterLodFramePlans

- **类型**: `function`
- **签名**: `(args: { readonly controller: ClusterLodController; readonly cfg: ResolvedClusterLodConfig; readonly emitDebugMeta: boolean; readonly supportsCompute: boolean; readonly camera: KernelStandardCameraIn…`

### prepareClusterLodRowSliceBindings

- **类型**: `function`
- **签名**: `(res: KernelGraphFrameResources, draws: readonly ClusterLodPreparedInstanceDraw[] | undefined, out: BindingSetId[]) => void`

### PreparedClusterLodFrameBundle

- **类型**: `interface`
- **签名**: `interface PreparedClusterLodFrameBundle { active; mainPlan; allPlans; shadowPlans; cutChangedObjectIds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `mainPlan` | 是 | `ClusterLodPreparedViewPlan \| undefined` |
| `allPlans` | 是 | `readonly ClusterLodPreparedViewPlan[]` |
| `shadowPlans` | 是 | `ReadonlyMap<string, ClusterLodPreparedViewPlan>` |
| `cutChangedObjectIds` | 是 | `ReadonlySet<number>` |

### PreparedFallbackDepthBatch

- **类型**: `interface`
- **签名**: `interface PreparedFallbackDepthBatch { draw; binding; instanceCount; instanced }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `draw` | 是 | `KernelUniformFallbackDraw` |
| `binding` | 是 | `BindingSetId` |
| `instanceCount` | 是 | `number` |
| `instanced` | 是 | `boolean` |

### PreparedFallbackOitItem

- **类型**: `interface`
- **签名**: `interface PreparedFallbackOitItem { draw; binding; variantFlags? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `draw` | 是 | `KernelUniformFallbackDraw` |
| `binding` | 是 | `BindingSetId` |
| `variantFlags` | 否 | `number \| undefined` |

### PreparedGeometryRoutingPlan

- **类型**: `interface`
- **签名**: `interface PreparedGeometryRoutingPlan { active; shaderId; packShaderId; dummyIndexBuffer; draws }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `shaderId` | 是 | `ShaderProgramId` |
| `packShaderId` | 是 | `ShaderProgramId` |
| `dummyIndexBuffer` | 是 | `BufferId` |
| `draws` | 是 | `readonly GeometryRoutingDrawCommand[]` |

### PreparedSkinVelocityDrawLike

- **类型**: `interface`
- **签名**: `interface PreparedSkinVelocityDrawLike { currJointsBuf; prevJointsBuf; jointCount; moved }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `currJointsBuf` | 是 | `BufferId` |
| `prevJointsBuf` | 是 | `BufferId` |
| `jointCount` | 是 | `number` |
| `moved` | 是 | `boolean` |

### PreparedVirtualShadowMapPlan

- **类型**: `interface`
- **签名**: `interface PreparedVirtualShadowMapPlan { active; clipmapLevels; tableEntries; uncachedFullReset; cacheMode; debugMode; maxPhysicalPages; maxRasterWindows, … (+31) }`

### PreparedVisibilityRasterDraw

- **类型**: `interface`
- **签名**: `interface PreparedVisibilityRasterDraw { drawRowIndex; instanceRow?; binIndex; meshId; vertexStrideBytes; hasSplitStreams; isUint32Index; indexKind, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `drawRowIndex` | 是 | `number` |
| `instanceRow` | 否 | `number \| undefined` |
| `binIndex` | 是 | `number` |
| `meshId` | 是 | `MeshId` |
| `vertexStrideBytes` | 是 | `number` |
| `hasSplitStreams` | 是 | `boolean` |
| `isUint32Index` | 是 | `boolean` |
| `indexKind` | 是 | `0 \| 1 \| 2` |
| `indexCount` | 是 | `number` |
| `firstIndex` | 是 | `number` |
| `baseVertex` | 是 | `number` |
| `firstVertex` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `renderStateBits` | 是 | `number` |
| `rawIndexBufferId` | 否 | `BufferId \| undefined` |
| `indirectBuffer` | 否 | `BufferId \| undefined` |
| `indirectByteOffset` | 否 | `number \| undefined` |

### PreparedVisibilityShadeCommand

- **类型**: `interface`
- **签名**: `interface PreparedVisibilityShadeCommand { binIndex; shaderId; materialId; meshId; rawIndexBufferId?; includeIndexBuffer; frontFace; hdrStorageFormat, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `binIndex` | 是 | `number` |
| `shaderId` | 是 | `ShaderProgramId` |
| `materialId` | 是 | `MaterialId` |
| `meshId` | 是 | `MeshId` |
| `rawIndexBufferId` | 否 | `BufferId \| undefined` |
| `includeIndexBuffer` | 是 | `boolean` |
| `frontFace` | 是 | `'ccw' \| 'cw'` |
| `hdrStorageFormat` | 是 | `CompactShadeHdrStorageFormat` |
| `materialBindings` | 是 | `readonly CompactShadeBindingEntry[]` |
| `shadeUniformBytes` | 是 | `Uint8Array` |

### PreparedVisibilityViewPlan

- **类型**: `interface`
- **签名**: `interface PreparedVisibilityViewPlan { active; diagnostics; rasterMode; shadeMode; viewOriginX; viewOriginY; viewWidth; viewHeight, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `diagnostics` | 是 | `VisibilityBufferFrameDiagnostics` |
| `rasterMode` | 是 | `VisibilityBufferRasterMode` |
| `shadeMode` | 是 | `VisibilityBufferShadeMode` |
| `viewOriginX` | 是 | `number` |
| `viewOriginY` | 是 | `number` |
| `viewWidth` | 是 | `number` |
| `viewHeight` | 是 | `number` |
| `rasterDraws` | 是 | `readonly PreparedVisibilityRasterDraw[]` |
| `shadeCommands` | 是 | `readonly PreparedVisibilityShadeCommand[]` |
| `clearShaderId` | 是 | `ShaderProgramId` |
| `countShaderId` | 是 | `ShaderProgramId` |
| `reserveShaderId` | 是 | `ShaderProgramId` |
| `scatterShaderId` | 是 | `ShaderProgramId` |
| `manualRasterShaderId` | 是 | `ShaderProgramId` |
| `resolvePrimitiveRasterShader` | 是 | `(vertexStrideBytes: number) => ShaderProgramId` |
| `binningUniformBuffer` | 是 | `BufferId` |
| `buffers` | 是 | `VisibilityBufferInspectionBuffers` |

### prepareFallbackDepthDraws

- **类型**: `function`
- **签名**: `(frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, vp: Float32Array | undefined, shadowCasterOnly: boolean, scratchF32: Float32Array, scratchBytes: Uint8Array, outBatches: PreparedF…`

### prepareFallbackOitDrawList

- **类型**: `function`
- **签名**: `(frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, draws: readonly KernelUniformFallbackDraw[], shadowDepth?: KernelGraphTextureHandle, spotShadowDepth?: KernelGraphTextureHandle, c…`
- **说明**: Prepares WebGL2 fallback draw bindings for the `standard-oit-accumulate` pass.

### prepareScene4BglBindings

- **类型**: `function`
- **签名**: `(frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, transparent: boolean, shadowDepth: KernelGraphTextureHandle | undefined, backdropTex: KernelGraphTextureHandle | undefined, contac…`

### PrepareVirtualShadowMapFrameInput

- **类型**: `interface`
- **签名**: `interface PrepareVirtualShadowMapFrameInput { options; debugModeOverride?; externalShadowCastersRevision?; supportsCompute; deferredPath; isMsaa; hdrFormat; viewWidth, … (+15) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `options` | 是 | `boolean \| VirtualShadowMapOptions \| undefined` |
| `debugModeOverride` | 否 | `VirtualShadowMapDebugMode \| undefined` |
| `externalShadowCastersRevision` | 否 | `number \| undefined` |
| `supportsCompute` | 是 | `boolean` |
| `deferredPath` | 是 | `boolean` |
| `isMsaa` | 是 | `boolean` |
| `hdrFormat` | 是 | `GPUTextureFormat` |
| `viewWidth` | 是 | `number` |
| `viewHeight` | 是 | `number` |
| `camera` | 是 | `KernelStandardCameraInput` |
| `lights` | 是 | `readonly KernelStandardLightInput[] \| undefined` |
| `shadowLightIdx` | 是 | `number` |
| `hasContactShadow` | 是 | `boolean` |
| `defaultWhiteTexture` | 是 | `TextureId` |
| `defaultMaterialSampler` | 是 | `SamplerId` |
| `rowToObjectId` | 是 | `ArrayLike<number> \| undefined` |
| `resolveObject` | 是 | `(objectId: number) => DirectRowIndirectObjectInfo \| undefined` |
| `meshesById` | 是 | `ReadonlyMap<MeshId, CachedMeshRecord>` |
| `materialsByKey` | 是 | `ReadonlyMap<KernelResourceKey, CachedMaterialRecord>` |
| `materialsById` | 是 | `ReadonlyMap<MaterialId, CachedMaterialRecord>` |
| `materialMetaById` | 是 | `ReadonlyMap<MaterialId, DirectRowIndirectMaterialMeta>` |
| `clusterController` | 是 | `ClusterLodController` |
| `clusterConfig` | 是 | `ResolvedClusterLodConfig` |

### prepareWaveEMaterialInput

- **类型**: `function`
- **签名**: `(host: WaveERendererHost, state: WaveERendererState, raw: KernelStandardMaterialInput) => KernelStandardMaterialInput`

### PREPASS_CENTER_DEPTH_EXTRA_KEY

- **类型**: `const`
- **签名**: `"prepassCenterDepth"`

### PREPASS_DEPTH_PRIMED_EXTRA_KEY

- **类型**: `const`
- **签名**: `"prepassDepthPrimed"`

### PREPASS_DISABLED_EXTRA_KEY

- **类型**: `const`
- **签名**: `"prepassDisabled"`

### projectClusterLodSphereCpu

- **类型**: `function`
- **签名**: `(localCenter: readonly [number, number, number], localRadius: number, worldMatrix: Float32Array, worldOffset: number, camWorldOrigin: readonly [number, number, number], camWorldForward: readonly [num…`
- **说明**: Exact Section 05 off-axis perspective sphere projection matching GPU `projectClusterLodSphere`.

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

### quantizeDistSqU16

- **类型**: `function`
- **签名**: `(dx: number, dy: number, dz: number) => number`

### queryVisibilityActualLimits

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget, supportsCompute: boolean) => VisibilityBufferActualLimits`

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

### recordPlanarCaptureBackground

- **类型**: `function`
- **签名**: `(rec: FrameRecorder, ctx: PlanarCaptureBackgroundContext, input: Omit<KernelStandardFrameInput, "objects">, cap: KernelStandardPlanarCaptureInput, capW: number, capH: number) => "clear" | "load"`

### recordPlanarPrefilterMipPasses

- **类型**: `function`
- **签名**: `(rec: FrameRecorder, shaderId: ShaderProgramId, samplerId: SamplerId, desc: PlanarPrefilterMipGenDesc, labelId?: number) => void`
- **说明**: Records sequential 13-tap Jimenez prefilter downsample passes (`level - 1 -> level`) directly onto a `FrameRecorder` for a mipmapped planar reflection capture texture.

### recordPreviousUnjitteredViewProj

- **类型**: `function`
- **签名**: `(dst: Float32Array, camera: { readonly unjitteredViewProj?: Float32Array | undefined; readonly viewProj: Float32Array; }) => void`

### RecoveryReplayTarget

- **类型**: `interface`
- **签名**: `interface RecoveryReplayTarget { registerCustomShader; ensureSampler; ensureTexture; ensureMesh; ensureMaterialWithParams; setUiOverlayRgba; setDebugLines }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `registerCustomShader` | 是 | `(key: KernelResourceKey, code: SceneShaderSource, options?: KernelStandardCustom…) => Result<unknown, KernelError>` |
| `ensureSampler` | 是 | `(key: KernelResourceKey, desc: KernelSamplerDesc) => Result<unknown, KernelError>` |
| `ensureTexture` | 是 | `(input: KernelStandardTextureInput) => Result<unknown, KernelError>` |
| `ensureMesh` | 是 | `(input: KernelStandardMeshInput) => Result<unknown, KernelError>` |
| `ensureMaterialWithParams` | 是 | `(input: KernelStandardMaterialInput, params: Float32Array) => Result<unknown, KernelError>` |
| `setUiOverlayRgba` | 是 | `(width: number, height: number, rgbaBytes: Uint8Array, revision?: number) => Result<boolean, KernelError>` |
| `setDebugLines` | 是 | `(vertices: Float32Array \| null) => Result<void, KernelError>` |

### REFLECTION_PROBE_TABLE_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `800`
- **说明**: Byte size of `ReflectionProbeTableUniform`: 16-byte header + 16 * 48-byte probe entries + 16-byte pad.

### RegisteredClusterLodAsset

- **类型**: `interface`
- **签名**: `interface RegisteredClusterLodAsset { meshId; generation; tables; sectionCount; materialSlots; fallbackSubmeshes; groupLevelZeroBased; maxLodLevel, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshId` | 是 | `MeshId` |
| `generation` | 是 | `number` |
| `tables` | 是 | `ClusterLodAssetTables` |
| `sectionCount` | 是 | `number` |
| `materialSlots` | 是 | `readonly number[]` |
| `fallbackSubmeshes` | 是 | `ValidatedClusterLodMaterialPack['fallbackSubmeshes']` |
| `groupLevelZeroBased` | 是 | `boolean` |
| `maxLodLevel` | 是 | `number` |
| `outputCapacity` | 是 | `number` |
| `staticBufferBytes` | 是 | `number` |
| `tierProxy` | 否 | `ClusterLodAssetTierProxy \| undefined` |
| `hierarchy` | 否 | `RegisteredClusterLodHierarchyGpu \| undefined` |
| `levelRanges` | 是 | `readonly (readonly [number, number])[]` |
| `levelUniformBytes` | 是 | `readonly Uint8Array[]` |
| `groupsBuffer` | 是 | `BufferId` |
| `clustersBuffer` | 是 | `BufferId` |
| `inputsBuffer` | 是 | `BufferId` |
| `sourceIndicesBuffer` | 是 | `BufferId` |
| `fallbackIndexBuffer` | 是 | `BufferId` |

### RegisteredClusterLodHierarchyGpu

- **类型**: `interface`
- **签名**: `interface RegisteredClusterLodHierarchyGpu { data; nodesBuffer; leafIdsBuffer; bufferBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `data` | 是 | `ClusterLodHierarchyData` |
| `nodesBuffer` | 是 | `BufferId` |
| `leafIdsBuffer` | 是 | `BufferId` |
| `bufferBytes` | 是 | `number` |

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

### RENDER_ENTRY_POINTS

- **类型**: `const`
- **签名**: `{ vertexEntryPoint: string; fragmentEntryPoint: string; }`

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

### RENDER_STATE_PASS_VARIANT

- **类型**: `const`
- **签名**: `number`
- **说明**: Planner metadata.

### RENDER_STATE_PLANNER_METADATA_MASK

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

### RendererClusterLodState

- **类型**: `class`
- **签名**: `class RendererClusterLodState { bindHost(), register(), unregister(), has(), onRemoveMesh(), readGpuCounters(), syncQueues(), prepareFrame() }`

### RendererVirtualShadowMapHost

- **类型**: `interface`
- **签名**: `interface RendererVirtualShadowMapHost { objects; sceneSources; meshesById; materials; materialMetaById; clusterController; defaultWhiteTexture; defaultMaterialSampler, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `objects` | 是 | `KernelSceneObjects` |
| `sceneSources` | 是 | `ReadonlyMap<KernelResourceKey, KernelSceneSource>` |
| `meshesById` | 是 | `ReadonlyMap<MeshId, CachedMeshRecord>` |
| `materials` | 是 | `ReadonlyMap<KernelResourceKey, CachedMaterialRecord>` |
| `materialMetaById` | 是 | `ReadonlyMap<MaterialId, DirectRowIndirectMaterialMeta>` |
| `clusterController` | 是 | `ClusterLodController` |
| `defaultWhiteTexture` | 是 | `TextureId` |
| `defaultMaterialSampler` | 是 | `SamplerId` |
| `getRowToObjectId` | 是 | `() => ArrayLike<number> \| undefined` |
| `resolveObject` | 是 | `(objectId: number) => DirectRowIndirectObjectInfo \| undefined` |
| `supportsGpu` | 是 | `() => boolean` |

### RendererVirtualShadowMapState

- **类型**: `class`
- **签名**: `class RendererVirtualShadowMapState { bindHost(), attachSceneSource(), onMaterialUpdated(), onMaterialRecordUpdated(), onMaterialExtraParamsUpdated(), invalidateMaterialIds(), invalidateMaterial(), invalidateTexture() }`

### RenderKernelExecutionTarget

- **类型**: `interface`
- **签名**: `interface RenderKernelExecutionTarget { backendKind; assets?; supportsCompute?; supportsScene4Bgl?; prefersSpecializedOpaquePbr?; supportsShaderF16?; hasSceneReflectionBindings?; supportsForwardExtras?, … (+48) }`
- **说明**: Minimal cross-backend kernel execution surface shared by WebGPU/Dawn and Browser WebGL2 WASM closure (`WasmWgpuRenderKernel`), and Desktop Native (`NativeRenderKernel`).

### RenderObjectId

- **类型**: `type`
- **签名**: `type RenderObjectId = number & { readonly __kernelBrand: 'RenderObjectId' }`

### resetSparseRcState

- **类型**: `function`
- **签名**: `(state: SparseRcState) => void`

### resetVsmRetainedProjectionState

- **类型**: `function`
- **签名**: `(state: VsmRetainedProjectionState) => void`

### resetWaveERendererState

- **类型**: `function`
- **签名**: `(state: WaveERendererState) => void`

### resolveAtmosphereSunLightIndex

- **类型**: `function`
- **签名**: `(lights: readonly KernelStandardLightInput[] | undefined, explicitIndex?: number | undefined) => number`
- **说明**: Resolves the atmosphere-selected sun light index in `lights` using the same rule as ECS `Atmosphere` (`castShadow` directional light first, else first directional light).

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
- **签名**: `(camera: Pick<KernelStandardCameraInput, "near" | "far" | "proj" | "projection">, projOverride?: ArrayLike<number>) => readonly [number, number]`
- **说明**: Extract camera near/far planes supporting both UE5 Reverse-Z and Standard-Z, perspective and ortho.

### resolveClusterLodConfig

- **类型**: `function`
- **签名**: `(opt: boolean | ClusterLodFrameOptions | undefined) => ResolvedClusterLodConfig`

### resolveClusterLodTopologyOverlay

- **类型**: `function`
- **签名**: `(clusterLodDebug: boolean | undefined, baseBuilt: { readonly topology: KernelStandardGraphTopology; readonly topoKey: string; }, clusterLodBundle: PreparedClusterLodFrameBundle) => { readonly topolog…`

### resolveCompanionPassList

- **类型**: `function`
- **签名**: `(input: StandardMaterialShaderBuildInput, key: StandardMaterialProgramKey, hasDeformVertex: boolean, hasFinishSurface: boolean) => { readonly requiresMaskedPrepass: boolean; readonly companionPasses:…`

### resolveContactShadowLight

- **类型**: `function`
- **签名**: `(input: Omit<KernelStandardFrameInput, "objects">) => KernelStandardLightInput | undefined`

### resolveCustomBindingTexIds

- **类型**: `function`
- **签名**: `(textures: ReadonlyMap<KernelResourceKey, TextureId>, bindings: KernelStandardMaterialInput["customBindings"]) => readonly (TextureId | undefined)[] | undefined`

### resolveCustomMaterialBindings

- **类型**: `function`
- **签名**: `(bindings: readonly KernelStandardMaterialCustomBinding[] | undefined, textures: ReadonlyMap<KernelResourceKey, TextureId>, samplers: ReadonlyMap<KernelResourceKey, SamplerId>, defaultMaterialSampler…`

### ResolvedClusterLodConfig

- **类型**: `interface`
- **签名**: `interface ResolvedClusterLodConfig { enabled; targetPixelsPerEdge?; shadowTargetPixelsPerEdge?; maxShadowInstances?; reuseShadowCuts?; overrideProjectedScale?; outputCapacityOverride?; maxBatchByteBudgetOverride?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `targetPixelsPerEdge` | 否 | `number \| undefined` |
| `shadowTargetPixelsPerEdge` | 否 | `number \| undefined` |
| `maxShadowInstances` | 否 | `number \| undefined` |
| `reuseShadowCuts` | 否 | `boolean \| undefined` |
| `overrideProjectedScale` | 否 | `number \| undefined` |
| `outputCapacityOverride` | 否 | `number \| undefined` |
| `maxBatchByteBudgetOverride` | 否 | `number \| undefined` |
| `tierSafetyMultiplier` | 否 | `number \| undefined` |
| `motionHistoryMode` | 否 | `ClusterLodMotionHistoryMode \| undefined` |
| `cpuSelectionMode` | 否 | `ClusterLodCpuSelectionMode \| undefined` |
| `twoPassOcclusion` | 否 | `boolean \| undefined` |
| `gpuTraversalMode` | 否 | `ClusterLodGpuTraversalMode \| undefined` |
| `maxVisibleClustersOverride` | 否 | `number \| undefined` |

### resolveDefaultSheen

- **类型**: `function`
- **签名**: `(input: Pick<KernelSurfaceMaterialInput, "sheen" | "sheenColor">) => number`

### resolveDeferredTemporalTargetFormat

- **类型**: `function`
- **签名**: `(hdr: GPUTextureFormat) => GPUTextureFormat`

### ResolvedFrameSolarTransmittance

- **类型**: `interface`
- **签名**: `interface ResolvedFrameSolarTransmittance { sunLightIndex; transmittance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sunLightIndex` | 是 | `number` |
| `transmittance` | 是 | `readonly [number, number, number]` |

### resolveDirectOutputConfig

- **类型**: `function`
- **签名**: `(input: Omit<KernelStandardFrameInput, "objects">, headless: boolean, outputFormat: GPUTextureFormat) => { readonly outputTextureIds: readonly TextureOrTempId[]; readonly hasExternalOutputTarget: boo…`

### ResolvedMaterialGroup1Plan

- **类型**: `interface`
- **签名**: `interface ResolvedMaterialGroup1Plan { uniformCoatDielectric?; tierIndex; activeSlots; customMaterialLayout; kernelCustomMaterialLayout; samplerBindingBySlot; samplerIdentBySlot; textureBindingBySlot, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uniformCoatDielectric` | 否 | `boolean` |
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

### ResolvedTsrHistoryColorFormat

- **类型**: `interface`
- **签名**: `interface ResolvedTsrHistoryColorFormat { requestedFormat; effectiveFormat; bytesPerPixel; supportsAlpha; policy; fallbackApplied; fallbackReason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestedFormat` | 是 | `GPUTextureFormat` |
| `effectiveFormat` | 是 | `GPUTextureFormat` |
| `bytesPerPixel` | 是 | `4 \| 8` |
| `supportsAlpha` | 是 | `boolean` |
| `policy` | 是 | `TsrHistoryColorFormatPolicy` |
| `fallbackApplied` | 是 | `boolean` |
| `fallbackReason` | 是 | `string \| null` |

### ResolvedVsmLevelSelectionPlan

- **类型**: `interface`
- **签名**: `interface ResolvedVsmLevelSelectionPlan { nearMaxDistance; middleMaxDistance; baseLodBias; dynamicLodBias; effectiveLodBias; selectionOrigin; distanceMetric; clipToNearLightVp?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nearMaxDistance` | 是 | `number` |
| `middleMaxDistance` | 是 | `number` |
| `baseLodBias` | 是 | `number` |
| `dynamicLodBias` | 是 | `number` |
| `effectiveLodBias` | 是 | `number` |
| `selectionOrigin` | 是 | `readonly [number, number, number]` |
| `distanceMetric` | 是 | `VirtualShadowMapDistanceMetric` |
| `clipToNearLightVp` | 否 | `boolean \| undefined` |
| `filterMarginTexels` | 否 | `number \| undefined` |
| `nearValidHalfExtent` | 否 | `number \| undefined` |

### resolveEffectiveCustomSurfaceVariantFlags

- **类型**: `function`
- **签名**: `(spec: KernelUniformFallbackSurfaceSpec | undefined, variantFlags: number) => number`
- **说明**: Clamps optional SSR/Planar/LTC feature flags so base + optional + custom textures never exceed 16.

### resolveEffectiveShadowTileDim

- **类型**: `function`
- **签名**: `(lights: readonly { readonly kind?: string | undefined; readonly castShadow?: boolean | undefined; readonly intensity?: number | undefined; readonly shadowMapSize?: number | undefined; }[], defaultSh…`

### resolveEffectiveSpatialAaQuality

- **类型**: `function`
- **签名**: `(updateQuality: TsrHistoryUpdateQuality, requestedSpatialAaQuality: TsrRejectionAntiAliasingQuality) => TsrRejectionAntiAliasingQuality`

### resolveEffectiveTsrHistoryColorFormat

- **类型**: `function`
- **签名**: `(params: { readonly requestedHdrFormat: GPUTextureFormat | undefined; readonly useCompute: boolean; readonly supportsAlpha?: boolean | undefined; readonly rg11b10ufloatRenderable?: boolean | undefine…`
- **说明**: Resolves the reachable TSR history color texture format before allocation: - Alpha preservation (`supportsAlpha: true`) unconditionally requires `rgba16float`.

### resolveEffectiveVsmActiveLevelMasks

- **类型**: `function`
- **签名**: `(light: { readonly shadowLayerMask?: number | undefined; readonly shadowCascadeLayerMasks?: readonly number[] | undefined; } | undefined, clipmapLevels: VirtualShadowMapClipmapLevelCount) => VsmActiv…`
- **说明**: Resolves per-level effective shadow layer masks and their union across active clipmap levels (`[near, outer]` for 2-level or `[near, middle, outer]` for 3-level).

### resolveEffectiveVsmShadowLayerMask

- **类型**: `function`
- **签名**: `(light: { readonly shadowLayerMask?: number | undefined; readonly shadowCascadeLayerMasks?: readonly number[] | undefined; } | undefined, levelIndex?: number) => number`

### resolveFallbackSkinUniformSlice

- **类型**: `function`
- **签名**: `(res: KernelGraphFrameResources, draw: KernelUniformFallbackDraw, skinScratchBytes: Uint8Array, cache: FallbackSkinSliceCache) => UniformSliceRef | undefined`

### resolveFloat16Filterable

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveForwardOnlyDeferredQueue

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput) => number`

### resolveForwardShadowAdmission

- **类型**: `function`
- **签名**: `(input: ForwardShadowAdmissionInput) => ForwardShadowAdmission`
- **说明**: Authoritative Route A (`forward-directional-shadow`) admission gate matching `9f09ae2490~1:packages/render/src/pipeline/forward-shadow-admission.ts`.

### resolveForwardVisibility

- **类型**: `function`
- **签名**: `(t: KernelStandardGraphTopology, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], prepassMode: KernelStandardPrepassMode) => { hasOcclusionRetest: boolean; prepassOcclusionRetes…`

### resolveFrameGroundSolarTransmittance

- **类型**: `function`
- **签名**: `(aerial: KernelStandardAtmosphereAerialInput | undefined, lights: readonly KernelStandardLightInput[] | undefined) => ResolvedFrameSolarTransmittance`
- **说明**: Resolves the single-authority ground-level solar transmittance RGB and atmosphere sun light index for Surface Cache Card Direct and Lumen HWRT Hit Lighting.

### resolveKernelViewHzbMipLimit

- **类型**: `function`
- **签名**: `(input: KernelHzbMipBudgetInput) => number | undefined`
- **说明**: Resolves the explicit `mipLevelLimit` budget for the single shared per-view HZB: - Deferred SSR / Occlusion Culling / Volumetric Fog: `undefined` (full chain) - Forward Inline SSR: `6` - Deferred GTAO

### resolveLensFlareConsumer

- **类型**: `function`
- **签名**: `(kind: LensFlareConsumerKind, portable: boolean) => { readonly passName: string; readonly entryPoint: string; readonly glareBinding: 3 | 4; }`

### resolveMaterialGroup1Plan

- **类型**: `function`
- **签名**: `(input: StandardMaterialShaderBuildInput, key: StandardMaterialProgramKey) => ResolvedMaterialGroup1Plan`

### resolveMaterialShaderProgram

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, custom: SceneProgram | undefined, shaders: MaterialPrograms, allowNoDiscardOpaque?: boolean, standardParent?: StandardMaterialParent) => { readonly shaderProgramI…`

### resolveMaterialVelocityCullMode

- **类型**: `function`
- **签名**: `(mat: MaterialAsset | undefined) => "back" | "front" | "none" | undefined`

### resolveNewMaterialSetup

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, customShaders: ReadonlyMap<KernelResourceKey, SceneProgram & { readonly code?: string | undefined; readonly options?: KernelStandardCustomShaderOptions | undefine…`

### resolveOitWeightFormat

- **类型**: `function`
- **签名**: `(r16floatRenderable?: boolean) => OitWeightFormat`
- **说明**: Resolves the authoritative `oit-weight` render target format: `r16float` when renderable, falling back cleanly to `rgba16float` when `!r16floatRenderable`.

### resolveOutputPremultipliedAlpha

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput, override?: boolean | undefined) => boolean`

### resolvePassLayoutFamilyId

- **类型**: `function`
- **签名**: `(stage: StandardMaterialShaderPass) => number`

### resolvePostSceneColorHalfSource

- **类型**: `function`
- **签名**: `(input: PostSceneColorHalfResolutionInput) => PostSceneColorHalfResolution`
- **说明**: Authoritative §2.2 producer priority chain for `post-scene-color-half`: 1.

### resolveR16FloatRenderable

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveRenderScaledExtent

- **类型**: `function`
- **签名**: `(surfaceWidth: number, surfaceHeight: number, renderScale: number | undefined, fixedSceneScale?: boolean) => { readonly width: number; readonly height: number; }`
- **说明**: Derives the aligned DRS internal resolution matching `packages/render/src/pipeline/render-extent.ts` (`AXIS_ALIGNMENT = 8`), so scene color, depth, velocity, DoF, jitter, and TSR share one exact latti

### resolveRg16FloatRenderable

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveRgba16FloatRenderable

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveRoundedScaledExtent

- **类型**: `function`
- **签名**: `(renderScale: number | undefined, width: number, height: number, fixedSceneScale?: boolean) => [number, number]`

### resolveSceneFormatShaderOverrides

- **类型**: `function`
- **签名**: `(directTargetOutput: boolean, directMergedPass: boolean, sceneFormat: GPUTextureFormat, hdrFormat: GPUTextureFormat, outputFormat: GPUTextureFormat, getShader: (kind: BackgroundFormatShader) => Shade…`

### resolveSkinnedQueueForBase

- **类型**: `function`
- **签名**: `(baseQueue: number, transparent: boolean) => number`

### resolveStandardMaterialSlotIndex

- **类型**: `function`
- **签名**: `(slot: string | number) => number | undefined`

### resolveStandardMaterialTextureTier

- **类型**: `function`
- **签名**: `(textureMask: number, reusesOcclusionFromMR?: boolean) => StandardMaterialTierResolution`

### resolveStandardOutputV2Route

- **类型**: `function`
- **签名**: `(topology: KernelStandardGraphTopology, _features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[]) => StandardOutputV2RoutePlan`
- **说明**: Single-authority route resolver for `standard-output-v2` topology and active render features.

### resolveStandardPrepassPlan

- **类型**: `function`
- **签名**: `(t: KernelStandardGraphTopology, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], flags?: { hasVelocityFeature: boolean; hasTemporalFeature: boolean; hasScreenDepthFeature: bool…`

### resolveStandardSampleCount

- **类型**: `function`
- **签名**: `(input: Omit<KernelStandardFrameInput, "objects">, directTargetOutput: boolean, outputColorFormats: readonly GPUTextureFormat[]) => 1 | 4`

### resolveStandardShadowBiases

- **类型**: `function`
- **签名**: `(shadowLight: KernelStandardLightInput | undefined, _vp0: Float32Array | undefined) => { readonly shadowBias: number; readonly shadowNormalBias: number; }`

### resolveSupportsCompute

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsCubeArrayDepth

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsDepth32FloatStencil8

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsExtendedLighting

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsForwardExtras

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsRg11b10ufloatRenderable

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsScene4Bgl

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsStorageTexture

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveTextureUploadConfig

- **类型**: `function`
- **签名**: `(input: KernelStandardTextureInput) => { readonly width: number; readonly height: number; readonly format: TextureFormatCode; readonly arrayLayerCount: number; readonly mipLevelCount: number; readonl…`

### resolveTransparentMaterialQueue

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, skinned: boolean) => number`
- **说明**: Classifies a transparent material into non-overlapping WBOIT sub-queue bands (`3000`/`3250` rigid straight/premul, `3500`/`3750` skinned straight/premul) or sorted non-OIT (`>= 4000`), preserving SLW 

### resolveTsrEffectiveHistoryScale

- **类型**: `function`
- **签名**: `(params: { readonly outputWidth: number; readonly outputHeight: number; readonly inputWidth: number; readonly inputHeight: number; readonly requestedHistoryScale: 1 | 2; readonly hdrBpp: number; read…`

### resolveTsrPresetDefaults

- **类型**: `function`
- **签名**: `(preset: TsrQualityPreset | undefined) => { readonly historyScale: 1 | 2; readonly historyUpdateQuality: TsrHistoryUpdateQuality; readonly rejectionAntiAliasingQuality: TsrRejectionAntiAliasingQualit…`

### resolveTypedShadowArrayShapes

- **类型**: `function`
- **签名**: `(req: TypedShadowArrayShapeRequest) => TypedShadowArrayShapes`
- **说明**: Resolves exact array layer counts for CSM `2d-array`, Spot `2d-array`, and lazy Point `cube-array`.

### resolveUnfoggedOpaqueQueue

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, customShaders: ReadonlyMap<KernelResourceKey, CachedCustomShaderRecord>) => number`

### resolveUniformPbrFeatureFlags

- **类型**: `function`
- **签名**: `(frame: KernelStandardPipelineFrame, transparent: boolean, forwardHzb?: KernelGraphTextureHandle, ssrHistoryRead?: KernelGraphTextureHandle) => number`

### resolveV2AutoExposureCandidate

- **类型**: `function`
- **签名**: `(targets: MutableKernelPipelineTargets) => AutoExposureCandidateBinding`

### resolveVirtualShadowMapLevelSelection

- **类型**: `function`
- **签名**: `(input: { readonly clipmapLevels: VirtualShadowMapClipmapLevelCount; readonly firstLevelExtent: number; readonly middleLevelExtent: number; readonly outerLevelExtent: number; readonly snapPages: numb…`

### resolveVirtualShadowMapTopologyOverlay

- **类型**: `function`
- **签名**: `(baseBuilt: { readonly topology: KernelStandardGraphTopology; readonly topoKey: string; }, vsmPlan: PreparedVirtualShadowMapPlan | undefined) => { readonly topology: KernelStandardGraphTopology; read…`

### resolveVisibilityTriangleIndices

- **类型**: `function`
- **签名**: `(slice: VisibilityMeshSlice, triangleInDraw: number, indexWords?: Uint32Array) => readonly [number, number, number] | undefined`
- **说明**: Resolves and bounds-checks the three vertex indices of `triangleInDraw` on the CPU.

### resolveVsmSingleLevelFootprint

- **类型**: `function`
- **签名**: `(input: { readonly clipmapLevels: VirtualShadowMapClipmapLevelCount; readonly coarseSide: number; readonly wantedLevel: VirtualShadowMapLevelId; readonly pageTable: Uint32Array; readonly footprintsBy…`

### resolveWaveEFwdExtraOpts

- **类型**: `function`
- **签名**: `(raw: KernelStandardMaterialInput) => Partial<KernelStandardCustomShaderOptions> | undefined`

### resolveWaveETier1CustomBindings

- **类型**: `function`
- **签名**: `(input: KernelStandardMaterialInput, plan: ResolvedMaterialGroup1Plan, fallbackTextures: { readonly defaultWhiteTexture: TextureId; readonly defaultFlatNormalTexture: TextureId; readonly defaultLutTe…`

### Result

- **类型**: `type`
- **签名**: `type Result = ResultOk<T> | ResultErr<E>`
- **说明**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### RetainedCustomShader

- **类型**: `interface`
- **签名**: `interface RetainedCustomShader { source?; code; options }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 否 | `SceneShaderSource` |
| `code` | 是 | `string` |
| `options` | 是 | `KernelStandardCustomShaderOptions` |

### RetainedMaterial

- **类型**: `interface`
- **签名**: `interface RetainedMaterial { input; params }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `input` | 是 | `KernelStandardMaterialInput` |
| `params` | 是 | `Float32Array` |

### RetainedUiOverlay

- **类型**: `interface`
- **签名**: `interface RetainedUiOverlay { width; height; rgbaBytes; revision }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `rgbaBytes` | 是 | `Uint8Array` |
| `revision` | 是 | `number` |

### retireCustomPassQueuesFromState

- **类型**: `function`
- **签名**: `(state: CustomQueueTableState, key: KernelResourceKey, compiledId: ShaderProgramId | undefined) => void`

### runStandardFrameCulls

- **类型**: `function`
- **签名**: `(target: StandardCullTarget, supportsScene4Bgl: boolean, renderShadowPass: boolean, cascadeCount: number, cascadeVps: readonly Float32Array[], cascadeCamPositions: readonly (readonly [number, number,…`

### samplerDescDigestKey

- **类型**: `function`
- **签名**: `(s: KernelSamplerDesc) => string`

### SamplerId

- **类型**: `type`
- **签名**: `type SamplerId = number & { readonly __kernelBrand: 'SamplerId' }`

### sanitizeDofDepthRange

- **类型**: `function`
- **签名**: `(near: number, far: number) => readonly [number, number]`
- **说明**: Sanitizes camera `[near, far]` for Reverse-Z `linearDepth()` in `depth-of-field.wgsl` (including infinite Reverse-Z projections where `far` is `Infinity`, `<= near`, or so large that `Math.fround(near

### sanitizeWaveEExtendedMaps

- **类型**: `function`
- **签名**: `(raw: KernelStandardMaterialInput, splitStreams: boolean) => KernelStandardMaterialInput["extendedMaps"]`

### ScDirectBudgets

- **类型**: `interface`
- **签名**: `interface ScDirectBudgets { atlasSize; atlasTilesPerAxis; maxUpdateTiles; maxCardTiles; maxLightTiles; maxShadowTraces; maxRadUpdateTiles; maxRadTiles }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `atlasSize` | 是 | `number` |
| `atlasTilesPerAxis` | 是 | `number` |
| `maxUpdateTiles` | 是 | `number` |
| `maxCardTiles` | 是 | `number` |
| `maxLightTiles` | 是 | `number` |
| `maxShadowTraces` | 是 | `number` |
| `maxRadUpdateTiles` | 是 | `number` |
| `maxRadTiles` | 是 | `number` |

### ScDirectGraphHandles

- **类型**: `type`
- **签名**: `type ScDirectGraphHandles = Readonly<Record<ScDirectBufferKey, KernelGraphBufferHandle>>`

### ScDirectPassContext

- **类型**: `interface`
- **签名**: `interface ScDirectPassContext { name; sc; h; linearSampler; atmoIblCube?; getLumenUbo; isActive; isRadiosityActive, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `sc` | 是 | `ScDirectResources` |
| `h` | 是 | `ScDirectGraphHandles` |
| `linearSampler` | 是 | `SamplerId` |
| `atmoIblCube` | 否 | `KernelGraphTextureHandle \| undefined` |
| `getLumenUbo` | 是 | `() => { readonly offset: number; readonly length: number }` |
| `isActive` | 是 | `() => boolean` |
| `isRadiosityActive` | 是 | `() => boolean` |
| `getFrameIndex` | 是 | `() => number` |
| `getSolarTransmittance` | 否 | `() => readonly [number, number, number]` |
| `getSunLightIndex` | 否 | `() => number` |
| `getGlobalLightingEpoch` | 否 | `() => number` |
| `getLocalChangeScFrame` | 否 | `() => number` |
| `getLocalRadSweepScFrame` | 否 | `() => number` |
| `getLocalDirtySphere` | 否 | `() => readonly [number, number, number, number]` |
| `ensureAtlas` | 是 | `() => void` |

### ScDirectResources

- **类型**: `interface`
- **签名**: `interface ScDirectResources { shaders; bufs; budgets; uboF32; uboU32; uboBytes; radUboF32; radUboU32, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shaders` | 是 | `ScDirectShaders` |
| `bufs` | 是 | `Record<ScDirectBufferKey, BufferId \| 0>` |
| `budgets` | 是 | `ScDirectBudgets` |
| `uboF32` | 是 | `Float32Array` |
| `uboU32` | 是 | `Uint32Array` |
| `uboBytes` | 是 | `Uint8Array` |
| `radUboF32` | 是 | `Float32Array` |
| `radUboU32` | 是 | `Uint32Array` |
| `radUboBytes` | 是 | `Uint8Array` |

### ScDirectShaders

- **类型**: `type`
- **签名**: `type ScDirectShaders = Readonly<Record<ScDirectShaderKey, ShaderProgramId>>`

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

### sceneObjectFlags

- **类型**: `function`
- **签名**: `(obj: KernelSceneObjectInput, transparent: boolean, masked: boolean, castShadow: boolean, isStatic?: boolean) => number`

### SceneObjectRecord

- **类型**: `type`
- **签名**: `type SceneObjectRecord = { -readonly [K in Exclude< keyof Required<UpsertObjectInput>, 'submeshCount' >]: Required<UpsertObjectInput>[K]; } & KernelSceneMatrixSlot<Float32Array> & { entityId: number;…`

### SceneShaderSource

- **类型**: `type`
- **签名**: `type SceneShaderSource = string | { readonly forwardBody: string }`

### SceneTransformRow

- **类型**: `interface`
- **签名**: `interface SceneTransformRow { objectId; world; offset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `objectId` | 是 | `RenderObjectId` |
| `world` | 是 | `T` |
| `offset` | 是 | `number` |

### SceneVelocityCustomSurfaceSpec

- **类型**: `interface`
- **签名**: `interface SceneVelocityCustomSurfaceSpec { key; code; vertexBuf?; extraParams }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `code` | 是 | `string` |
| `vertexBuf` | 否 | `BufferId \| undefined` |
| `extraParams` | 是 | `Float32Array` |

### SceneVelocityDrawItem

- **类型**: `interface`
- **签名**: `interface SceneVelocityDrawItem { objectId?; meshId?; vertexBuf?; vertexStrideBytes?; vertexCount; indexBuf; indexCount; firstIndex?, … (+29) }`

### SceneVelocityKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface SceneVelocityKernelFeatureHandle { feature; setDraws; setActive; isActive; setEmitCoverage; setEmitMaterialClassification; emitsMaterialClassification; hasUnclassifiedMaterialDraws, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setDraws` | 是 | `(draws: readonly SceneVelocityDrawItem[], useIndirect?: boolean) => void` |
| `setActive` | 是 | `(active: boolean) => boolean` |
| `isActive` | 是 | `() => boolean` |
| `setEmitCoverage` | 是 | `(emit: boolean) => boolean` |
| `setEmitMaterialClassification` | 是 | `(emit: boolean) => boolean` |
| `emitsMaterialClassification` | 是 | `() => boolean` |
| `hasUnclassifiedMaterialDraws` | 是 | `() => boolean` |
| `setEmitDepthVelocity` | 是 | `(emit: boolean) => boolean` |
| `emitsDepthVelocity` | 是 | `() => boolean` |
| `hasReactiveDraws` | 是 | `() => boolean` |
| `resetHistory` | 是 | `() => void` |
| `getVelocityViewBytes` | 是 | `() => Uint8Array` |
| `getVelocityTextureId` | 是 | `() => TextureId \| undefined` |
| `isHistoryValid` | 是 | `() => boolean` |
| `dispose` | 是 | `() => void` |

### SceneVelocityKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface SceneVelocityKernelFeatureOptions { supportsCompute? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `supportsCompute` | 否 | `boolean \| undefined` |

### SceneVelocityMaterialDrawProps

- **类型**: `interface`
- **签名**: `interface SceneVelocityMaterialDrawProps { reactive; hasPixelAnimation; materialClass; forwardOnlyInDeferred; alphaCutoff?; baseColorAlpha?; alphaMaskTextureId?; alphaMaskSamplerId?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reactive` | 是 | `number` |
| `hasPixelAnimation` | 是 | `boolean` |
| `materialClass` | 是 | `number` |
| `forwardOnlyInDeferred` | 是 | `boolean` |
| `alphaCutoff` | 否 | `number \| undefined` |
| `baseColorAlpha` | 否 | `number \| undefined` |
| `alphaMaskTextureId` | 否 | `TextureId \| undefined` |
| `alphaMaskSamplerId` | 否 | `SamplerId \| undefined` |
| `alphaTextureChannel` | 否 | `0 \| 1 \| 2 \| 3 \| undefined` |
| `uvTransform` | 否 | `readonly [number, number, number, number, number, number] \| undefined` |
| `flipY` | 否 | `boolean \| undefined` |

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

### selectTsrResurrectionRollingFrame

- **类型**: `function`
- **签名**: `(params: { readonly enabled: boolean; readonly reset: boolean; readonly skipTemporal: boolean; readonly interval: number; readonly accumulatedFrameCount: number; readonly lastFrameRollingIndex: numbe…`
- **说明**: Selects the resurrection source slot and current-frame persistent store slot using the 2-persistent-slot rolling sequence: - Period P = clamp(interval | 1, 1, 1024), RollingIndexCount = 2 * P (62 for 

### selectVirtualShadowMapClipmapLevel

- **类型**: `function`
- **签名**: `(receiverWorldPos: readonly [number, number, number], plan: Pick<ResolvedVsmLevelSelectionPlan, "nearMaxDistance" | "middleMaxDistance" | "selectionOrigin" | "distanceMetric" | "clipToNearLightVp" | …`

### selectVisibleFallbackDraws

- **类型**: `function`
- **签名**: `(draws: readonly KernelUniformFallbackDraw[], camera: KernelStandardCameraInput, visible: KernelUniformFallbackDraw[], transparent: KernelUniformFallbackDraw[]) => void`

### setWaterAdvancedSceneExclusions

- **类型**: `function`
- **签名**: `(assets: KernelAssetApi, exclusions: readonly WaterAdvancedExclusionVolume[]) => void`
- **说明**: Publishes world `WaterExclusionVolume` OBBs for an asset device context (zero-copy WeakMap).

### ShaderProgramId

- **类型**: `type`
- **签名**: `type ShaderProgramId = number & { readonly __kernelBrand: 'ShaderProgramId' }`

### shadingRangeToCode

- **类型**: `function`
- **签名**: `(range: TsrThinGeometryShadingRange) => 0 | 1 | 2 | 3`

### ShadowAtlasLayout

- **类型**: `interface`
- **签名**: `interface ShadowAtlasLayout { cols; rows; tileDim; width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cols` | 是 | `number` |
| `rows` | 是 | `number` |
| `tileDim` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |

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

### shadowMatricesEqual

- **类型**: `function`
- **签名**: `(prev: readonly Float32Array[], next: readonly Float32Array[], cascadeCount: number) => boolean`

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

### ShadowViewsClusterLodInput

- **类型**: `interface`
- **签名**: `interface ShadowViewsClusterLodInput { renderShadowPass; dirCascadeCount; csmDirtyLayerMask; shadowStaticDirtySlotMask; shadowUseStaticLayer?; csmTileDim; spotShadows; spotShadowSlots, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderShadowPass` | 是 | `boolean` |
| `dirCascadeCount` | 是 | `number` |
| `csmDirtyLayerMask` | 是 | `number` |
| `shadowStaticDirtySlotMask` | 是 | `number` |
| `shadowUseStaticLayer` | 否 | `boolean \| undefined` |
| `csmTileDim` | 是 | `number` |
| `spotShadows` | 是 | `readonly KernelStandardSpotShadowState[]` |
| `spotShadowSlots` | 是 | `readonly { readonly lightIndex: number; readonly slot: number }[]` |
| `spotDirtyLayerMask` | 是 | `number` |
| `spotTileDim` | 是 | `number` |
| `pointShadows` | 是 | `readonly KernelStandardPointShadowState[]` |
| `pointDirtyLayerMask` | 是 | `number` |
| `pointTileDim` | 是 | `number` |
| `cascadeVps` | 是 | `readonly Float32Array[]` |
| `cascadeCullVps` | 否 | `readonly Float32Array[] \| undefined` |
| `cascadeCamPositions` | 是 | `readonly (readonly [number, number, number])[]` |
| `cascadeLayerMasks` | 否 | `ArrayLike<number> \| undefined` |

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

### SharedViewHzbResult

- **类型**: `type`
- **签名**: `type SharedViewHzbResult = KernelDepthPyramidGraphOutput`

### shouldPreservePreOpaqueAtmosphereSky

- **类型**: `function`
- **签名**: `(features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], targets: MutableKernelPipelineTargets) => boolean`
- **说明**: Returns `true` when an active pre-opaque `atmosphere-background` pass already painted the sky into `sceneColor`, so `main` / `g-buffer` MUST use `loadOp: 'load'` (`R4-P0-8`).

### shouldSynthesizeWaveETier1

- **类型**: `function`
- **签名**: `(supportsScene4Bgl: boolean, splitStreams: boolean, input: KernelStandardMaterialInput) => boolean`

### simulateVsm1dCrossPageProbe

- **类型**: `function`
- **签名**: `(faults?: Vsm1dProbeFaultOptions) => Vsm1dProbeResult`

### SINGLE_LAYER_MEDIUM_TRANSPARENT_QUEUE

- **类型**: `const`
- **签名**: `4003`

### SKIN_UNIFORM_TASK_BYTE_LENGTH

- **类型**: `const`
- **签名**: `number`

### SKIN_UNIFORM_TASK_MAX_JOINTS

- **类型**: `const`
- **签名**: `255`
- **说明**: Authoritative WebGL2 `SkinUniformTask` UBO layout (`255 * 64 + 16 = 16,336 B <= 16 KiB`).

### skinnedVertexLayout

- **类型**: `function`
- **签名**: `() => readonly GPUVertexBufferLayout[]`

### SlabSkinJointBindingInput

- **类型**: `interface`
- **签名**: `interface SlabSkinJointBindingInput { boneTransformSlot; rootInvSlot; dstJointIndex; invBindMatrix }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `boneTransformSlot` | 是 | `number` |
| `rootInvSlot` | 是 | `number` |
| `dstJointIndex` | 是 | `number` |
| `invBindMatrix` | 是 | `ArrayLike<number>` |

### SlotLookupError

- **类型**: `type`
- **签名**: `type SlotLookupError = 'invalid' | 'stale' | 'destroyed' | 'capacity'`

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

### SparseRcBuffers

- **类型**: `type`
- **签名**: `type SparseRcBuffers = Readonly<Record<RcBufferKey, BufferId>>`

### SparseRcGraphHandles

- **类型**: `interface`
- **签名**: `interface SparseRcGraphHandles { ubo; indirCurr; indirPrev; freeList; ctrl; meta; traceList; indirectArgs, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ubo` | 是 | `KernelGraphBufferHandle` |
| `indirCurr` | 是 | `KernelGraphBufferHandle` |
| `indirPrev` | 是 | `KernelGraphBufferHandle` |
| `freeList` | 是 | `KernelGraphBufferHandle` |
| `ctrl` | 是 | `KernelGraphBufferHandle` |
| `meta` | 是 | `KernelGraphBufferHandle` |
| `traceList` | 是 | `KernelGraphBufferHandle` |
| `indirectArgs` | 是 | `KernelGraphBufferHandle` |
| `stats` | 是 | `KernelGraphBufferHandle` |
| `rawRad` | 是 | `KernelGraphTextureHandle` |
| `tempRad` | 是 | `KernelGraphTextureHandle` |
| `finalRad` | 是 | `KernelGraphTextureHandle` |
| `finalIrr` | 是 | `KernelGraphTextureHandle` |
| `occ` | 是 | `KernelGraphTextureHandle` |

### SparseRcPassContext

- **类型**: `interface`
- **签名**: `interface SparseRcPassContext { name; rc; h; depthView; gbufNormal; linearSampler; atmoIblCube?; scDoneDep?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `rc` | 是 | `SparseRcResources` |
| `h` | 是 | `SparseRcGraphHandles` |
| `depthView` | 是 | `KernelGraphTextureViewHandle` |
| `gbufNormal` | 是 | `KernelGraphTextureHandle` |
| `linearSampler` | 是 | `SamplerId` |
| `atmoIblCube` | 否 | `KernelGraphTextureHandle \| undefined` |
| `scDoneDep` | 否 | `KernelGraphBufferHandle \| undefined` |
| `getLumenUbo` | 是 | `() => { readonly offset: number; readonly length: number }` |
| `getProbeGrid` | 是 | `() => { readonly w: number; readonly h: number }` |
| `isActive` | 否 | `(() => boolean) \| undefined` |

### SparseRcResources

- **类型**: `interface`
- **签名**: `interface SparseRcResources { shaders; buffers; textures; state }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shaders` | 是 | `SparseRcShaders` |
| `buffers` | 是 | `SparseRcBuffers` |
| `textures` | 是 | `SparseRcTextures` |
| `state` | 是 | `SparseRcState` |

### SparseRcShaders

- **类型**: `type`
- **签名**: `type SparseRcShaders = Readonly<Record<RcShaderKey, ShaderProgramId>>`

### SparseRcState

- **类型**: `interface`
- **签名**: `interface SparseRcState { maxProbes; traceBudget; framesToKeep; rcFrameNumber; needsClear; indirFlip; hasPrevOrigins; frameCompleted, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxProbes` | 是 | `number` |
| `traceBudget` | 是 | `number` |
| `framesToKeep` | 是 | `number` |
| `rcFrameNumber` | 是 | `number` |
| `needsClear` | 是 | `boolean` |
| `indirFlip` | 是 | `0 \| 1` |
| `hasPrevOrigins` | 是 | `boolean` |
| `frameCompleted` | 是 | `boolean` |
| `origins` | 是 | `[ [number, number, number], [number, number, number], [number, number, number], [number, number, nu…` |
| `prevOrigins` | 是 | `[ [number, number, number], [number, number, number], [number, number, number], [number, number, nu…` |
| `uboF32` | 是 | `Float32Array` |
| `uboU32` | 是 | `Uint32Array` |
| `uboBytes` | 是 | `Uint8Array` |

### SparseRcTextures

- **类型**: `type`
- **签名**: `type SparseRcTextures = Readonly<Record<RcTextureKey, TextureId>>`

### spatialAaQualityToIterations

- **类型**: `function`
- **签名**: `(quality: TsrRejectionAntiAliasingQuality) => 0 | 3 | 8`

### SPOT_SHADOW_ATLAS_RECT_FLOAT_OFFSET

- **类型**: `const`
- **签名**: `324`

### SPOT_SHADOW_LIGHTS_FLOAT_OFFSET

- **类型**: `const`
- **签名**: `188`

### SPOT_SHADOW_VP_FLOAT_OFFSET

- **类型**: `const`
- **签名**: `196`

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

### SSR_COMPACT_TRACE_MATERIAL_BINDING

- **类型**: `const`
- **签名**: `14`

### SSR_COMPOSE_COMPACT_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_COMPOSE_FRAGMENT_COMPACT_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_COMPOSE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_FRAGMENT_COMPOSE_MIP_COUNT_BINDING

- **类型**: `const`
- **签名**: `6`

### SSR_REFLECTION_MIP_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_SECONDARY_REACTIVITY_ALIAS_KEY

- **类型**: `const`
- **签名**: `"ssrSecondaryReactivity"`
- **说明**: Alias targets extra key for SSR secondary reactivity consumed by Wave C TSR/TAA.

### SSR_SECONDARY_REACTIVITY_EXTRA_KEY

- **类型**: `const`
- **签名**: `"secondary-reactivity"`

### SSR_TEMPORAL_COMPACT_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_TEMPORAL_FRAGMENT_COMPACT_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_TEMPORAL_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_TRACE_COMPACT_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_TRACE_FRAGMENT_COMPACT_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_TRACE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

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

### STAGE_VERTEX

- **类型**: `const`
- **签名**: `1`

### STANDARD_ENCODE_PASS_NAME

- **类型**: `const`
- **签名**: `"standard-encode"`

### STANDARD_FINAL_PASS_NAME

- **类型**: `const`
- **签名**: `"standard-final"`

### STANDARD_GBUFFER_COMPACT_PIPELINE_CONSTANTS

- **类型**: `const`
- **签名**: `Readonly<{ readonly 64003: 2; }>`
- **说明**: Compact Default GBuffer (`standard-gbuffer/4`) `@id(64003) standardSceneNormalLayout = 2u`.

### STANDARD_GBUFFER_V2_PIPELINE_CONSTANTS

- **类型**: `const`
- **签名**: `Readonly<{ readonly 64003: 1; }>`
- **说明**: Full GBuffer (`standard-gbuffer/2`) `@id(64003) standardSceneNormalLayout = 1u`.

### STANDARD_GRADE_OUTPUT_TARGET

- **类型**: `const`
- **签名**: `"standard-grade-output"`

### STANDARD_GRADE_PASS_NAME

- **类型**: `const`
- **签名**: `"standard-grade"`

### STANDARD_LDR_LINEAR_TARGET

- **类型**: `const`
- **签名**: `"standard-ldr-linear"`

### STANDARD_MATERIAL_CORE_TIER0_MASK

- **类型**: `const`
- **签名**: `31`

### STANDARD_MATERIAL_TEXTURE_SLOTS

- **类型**: `const`
- **签名**: `readonly ["baseColorTexture", "normalTexture", "metallicRoughnessTexture", "emissiveTexture", "occlusionTexture", "metallicTexture", "roughnessTexture", "alphaTexture", "bumpTexture", "displacementTe…`

### STANDARD_OUTPUT_V2_UBO_FLOATS

- **类型**: `const`
- **签名**: `number`

### STANDARD_SHADOW_CSM_STATIC_TARGET

- **类型**: `const`
- **签名**: `"standard-shadow-csm-static"`

### STANDARD_SHADOW_CSM_TARGET

- **类型**: `const`
- **签名**: `"standard-shadow-csm"`

### STANDARD_SHADOW_POINT_TARGET

- **类型**: `const`
- **签名**: `"standard-shadow-point"`

### STANDARD_SHADOW_SPOT_TARGET

- **类型**: `const`
- **签名**: `"standard-shadow-spot"`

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

### StandardForwardScreenRuntimeDeps

- **类型**: `interface`
- **签名**: `interface StandardForwardScreenRuntimeDeps { depthPyramidShaders?; forwardRouteAShaders?; forwardRouteBShaders?; hdrpAoShaders?; opaqueFogShaders?; projectedDecalHandle?; capsuleShadowProducer?; screenToShadowPacker?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `depthPyramidShaders` | 否 | `KernelDepthPyramidShaders \| undefined` |
| `forwardRouteAShaders` | 否 | `ForwardDirectionalShadowRouteAShaders \| undefined` |
| `forwardRouteBShaders` | 否 | `ForwardScreenDataShaders \| undefined` |
| `hdrpAoShaders` | 否 | `KernelHdrpAoShaders \| undefined` |
| `opaqueFogShaders` | 否 | `OpaqueFogShaderCache \| undefined` |
| `projectedDecalHandle` | 否 | `ProjectedDecalKernelFeatureHandle \| undefined` |
| `capsuleShadowProducer` | 否 | `CapsuleShadowRouteBProducer \| undefined` |
| `screenToShadowPacker` | 否 | `ScreenToShadowPacker \| undefined` |
| `defaultShadowSampler` | 否 | `SamplerId \| undefined` |

### StandardGBufferTargets

- **类型**: `interface`
- **签名**: `interface StandardGBufferTargets { normal; diffuse; metalRough; roughness; depth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `normal` | 是 | `KernelGraphTextureHandle` |
| `diffuse` | 是 | `KernelGraphTextureHandle` |
| `metalRough` | 是 | `KernelGraphTextureHandle` |
| `roughness` | 是 | `KernelGraphTextureHandle` |
| `depth` | 是 | `KernelGraphTextureHandle` |

### StandardGraphTargets

- **类型**: `interface`
- **签名**: `interface StandardGraphTargets { hdrColor; msaaColor; sceneColorTargets; resolveColorTargets; mainDepth; externalDepth; shadowDepth; staticShadowDepth, … (+26) }`

### StandardMaterialLayout

- **类型**: `interface`
- **签名**: `interface StandardMaterialLayout { textureMask; boundTextureMask }`
- **说明**: Serializable part of a Standard parent.

| 成员 | 必填 | 类型 |
|---|---|---|
| `textureMask` | 是 | `number` |
| `boundTextureMask` | 是 | `number` |

### StandardMaterialParent

- **类型**: `interface`
- **签名**: `interface StandardMaterialParent { layout; sceneProgram; uniformProgram }`
- **说明**: One static five-slot definition per renderer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `layout` | 是 | `StandardMaterialLayout` |
| `sceneProgram` | 是 | `( input: KernelStandardMaterialInput, noDiscard: boolean, standardOnly: boolean, ) => RegisteredPro…` |
| `uniformProgram` | 是 | `( kind: UniformPbrVariantKind, flags: number, depth?: KernelDepthStencilDesc, filter?: number, stan…` |

### StandardMaterialProgramKey

- **类型**: `interface`
- **签名**: `interface StandardMaterialProgramKey { specularAa?; mobileBrdf?; flatShading?; pass?; shadingModel; tier; tierIndex?; textureMask, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `specularAa` | 否 | `boolean \| undefined` |
| `mobileBrdf` | 否 | `boolean \| undefined` |
| `flatShading` | 否 | `boolean \| undefined` |
| `pass` | 否 | `string \| undefined` |
| `shadingModel` | 是 | `KernelShadingModel` |
| `tier` | 是 | `StandardMaterialTier` |
| `tierIndex` | 否 | `0 \| 1 \| undefined` |
| `textureMask` | 是 | `number` |
| `lobeFlags` | 是 | `number` |
| `layerBits` | 是 | `number` |
| `featureBits` | 否 | `number \| undefined` |
| `alphaMode` | 是 | `'opaque' \| 'mask' \| 'hash' \| 'blend'` |
| `opaqueForwardOutput` | 否 | `true` |
| `skinned` | 是 | `boolean` |
| `hasVertexColor` | 是 | `boolean` |
| `tangentFrame32` | 是 | `boolean` |
| `uvPairCount` | 是 | `1 \| 2 \| 3 \| 4` |
| `maxUvChannel` | 否 | `number \| undefined` |
| `uvChannelMask` | 否 | `number \| undefined` |
| `localClipPlaneCount` | 是 | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` |

### StandardMaterialShaderBuildInput

- **类型**: `interface`
- **签名**: `interface StandardMaterialShaderBuildInput { specularAa?; mobileBrdf?; flatShading?; pass?; shadingModel?; forwardOnlyInDeferred?; extendedMapSlots?; extendedMaps?, … (+52) }`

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

### StandardOutputStage

- **类型**: `const`
- **签名**: `{ readonly temporal: number; readonly bloom: number; readonly depthOfField: number; readonly lensFlare: number; readonly barrelDistortion: number; readonly fxaa: number; readonly autoExposure: number…`

### StandardOutputV2ParamsPolicy

- **类型**: `interface`
- **签名**: `interface StandardOutputV2ParamsPolicy { bloomIntensity; tonemapCode; oneOverPreExposure?; outputGamut?; linearGrade?; ditherPolicy?; finishInGrade?; premultipliedAlpha?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bloomIntensity` | 是 | `0 \| 1 \| 'camera'` |
| `tonemapCode` | 是 | `number` |
| `oneOverPreExposure` | 否 | `number \| undefined` |
| `outputGamut` | 否 | `0 \| 1 \| 'srgb' \| 'display-p3' \| undefined` |
| `linearGrade` | 否 | `boolean \| undefined` |
| `ditherPolicy` | 否 | `0 \| 1 \| 2 \| undefined` |
| `finishInGrade` | 否 | `boolean \| undefined` |
| `premultipliedAlpha` | 否 | `boolean \| undefined` |
| `lutStrength` | 否 | `number \| undefined` |
| `sharpen` | 否 | `number \| undefined` |
| `sampleTimeSeconds` | 否 | `number \| undefined` |

### StandardOutputV2ParamsScratch

- **类型**: `interface`
- **签名**: `interface StandardOutputV2ParamsScratch { bytes; f32; u32 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |
| `f32` | 是 | `Float32Array` |
| `u32` | 是 | `Uint32Array` |

### StandardOutputV2PhaseResult

- **类型**: `interface`
- **签名**: `interface StandardOutputV2PhaseResult { route; remainingPostFeatures; debugLinesHandled }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `route` | 是 | `StandardOutputV2RoutePlan` |
| `remainingPostFeatures` | 是 | `readonly KernelRenderFeature<KernelStandardPipelineFrame>[]` |
| `debugLinesHandled` | 是 | `boolean` |

### StandardOutputV2RouteCase

- **类型**: `type`
- **签名**: `type StandardOutputV2RouteCase = 'direct-grade' | 'grade-final-fxaa' | 'linear-ldr-seam'`

### StandardOutputV2RouteInput

- **类型**: `interface`
- **签名**: `interface StandardOutputV2RouteInput { spatialUpscale?; hasLdrReadback?; barrelDistortion?; fxaa?; hasBloom?; hasLensFlare?; hasColorLut?; outputDither?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `spatialUpscale` | 否 | `boolean` |
| `hasLdrReadback` | 否 | `boolean \| undefined` |
| `barrelDistortion` | 否 | `boolean \| undefined` |
| `fxaa` | 否 | `boolean \| undefined` |
| `hasBloom` | 否 | `boolean \| undefined` |
| `hasLensFlare` | 否 | `boolean \| undefined` |
| `hasColorLut` | 否 | `boolean \| undefined` |
| `outputDither` | 否 | `boolean \| undefined` |
| `surfaceFormat` | 否 | `GPUTextureFormat \| undefined` |
| `rgba16floatRenderable` | 否 | `boolean \| undefined` |
| `postProcessing` | 否 | `boolean \| undefined` |

### StandardOutputV2RoutePlan

- **类型**: `interface`
- **签名**: `interface StandardOutputV2RoutePlan { caseKind; needsLinearLdrSeam; usesFxaa; compactFxaaIntermediate; linearGrade; finishInGrade; ditherPolicy; gradeEntryPoint, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `caseKind` | 是 | `StandardOutputV2RouteCase` |
| `needsLinearLdrSeam` | 是 | `boolean` |
| `usesFxaa` | 是 | `boolean` |
| `compactFxaaIntermediate` | 是 | `boolean` |
| `linearGrade` | 是 | `boolean` |
| `finishInGrade` | 是 | `boolean` |
| `ditherPolicy` | 是 | `0 \| 1 \| 2` |
| `gradeEntryPoint` | 是 | `StandardOutputV2EntryPoint` |
| `gradeTargetKind` | 是 | `'surface' \| 'fxaa-intermediate' \| 'linear-ldr-seam'` |
| `linearSeamFormat` | 是 | `GPUTextureFormat \| undefined` |
| `fxaaIntermediateFormat` | 是 | `GPUTextureFormat \| undefined` |
| `encodePassName` | 是 | `'standard-encode' \| undefined` |
| `encodeEntryPoint` | 是 | `'fs_encode' \| undefined` |
| `encodeTargetKind` | 是 | `'surface' \| 'fxaa-intermediate' \| undefined` |
| `finalPassName` | 是 | `'standard-final' \| undefined` |
| `finalEntryPoint` | 是 | `'fs_final_fxaa' \| 'fs_spatial_finish' \| undefined` |
| `passNames` | 是 | `readonly string[]` |

### StandardRendererPassHost

- **类型**: `interface`
- **签名**: `interface StandardRendererPassHost { kernel; assets; supportsScene4Bgl; supportsSplitVertexStreams?; supportsCompute; supportsForwardExtras; supportsExtendedLighting; supportsCubeArrayDepth, … (+53) }`

### StandardResourceCapabilities

- **类型**: `interface`
- **签名**: `interface StandardResourceCapabilities { specializeOpaquePbr?; shaderF16?; supportsCubeArrayDepth?; float16Filterable?; r16floatRenderable?; rg16floatRenderable?; rgba16floatRenderable?; supportsStorageTexture? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `specializeOpaquePbr` | 否 | `boolean \| undefined` |
| `shaderF16` | 否 | `boolean \| undefined` |
| `supportsCubeArrayDepth` | 否 | `boolean \| undefined` |
| `float16Filterable` | 否 | `boolean \| undefined` |
| `r16floatRenderable` | 否 | `boolean \| undefined` |
| `rg16floatRenderable` | 否 | `boolean \| undefined` |
| `rgba16floatRenderable` | 否 | `boolean \| undefined` |
| `supportsStorageTexture` | 否 | `boolean \| undefined` |

### StandardResources

- **类型**: `type`
- **签名**: `type StandardResources = ReturnType<typeof standardPrograms> & { readonly postSampler: SamplerId; readonly defaultMaterialSampler: SamplerId; readonly defaultShadowSampler: SamplerId; readonly defaul…`

### standardReusesOcclusionFromMR

- **类型**: `function`
- **签名**: `(candidate: OrmReuseCandidate) => boolean`

### standardVertexLayout

- **类型**: `function`
- **签名**: `() => readonly GPUVertexBufferLayout[]`

### stepEntityVelocityPose

- **类型**: `function`
- **签名**: `(velocityPrev: Map<number, Float32Array>, eNum: number, curr: Float32Array) => { readonly currModel: Float32Array; readonly prevModel: Float32Array; readonly moved: boolean; }`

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

### stripUnsupportedForwardExtrasWgsl

- **类型**: `function`
- **签名**: `(code: string) => string`

### stripUnsupportedPointShadowCubeArrayWgsl

- **类型**: `function`
- **签名**: `(code: string) => string`

### stripWgslCommentsPreservingLength

- **类型**: `function`
- **签名**: `(source: string) => string`
- **说明**: Strips `//` line comments and nested `/* ...

### SubmittedSkyIrradiance

- **类型**: `class`
- **签名**: `class SubmittedSkyIrradiance { getCached(), resolve() }`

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

### summarizeVirtualShadowMapProjectedRoi

- **类型**: `function`
- **签名**: `(rgbaBytes: Uint8Array, imageWidth: number, imageHeight: number, roi?: { readonly x: number; readonly y: number; readonly width: number; readonly height: number; }) => VirtualShadowMapProjectedRoiSum…`

### supportsPackedSceneHdrFormat

- **类型**: `function`
- **签名**: `(camera: KernelStandardCameraInput) => boolean`
- **说明**: Packed `rg11b10ufloat` carries no alpha channel (sampling `.a` always yields `1.0`) and is unsigned (cannot represent out-of-sRGB Display P3 values).

### supportsSplitUpload

- **类型**: `function`
- **签名**: `(supportsScene4Bgl: boolean, supportsSplitStreams?: boolean) => boolean`

### supportsTsrCapabilities

- **类型**: `function`
- **签名**: `(caps: TsrCapabilityInput) => boolean`
- **说明**: True when the device supports either compute TSR or raster fallback TSR.

### supportsTsrRaster

- **类型**: `function`
- **签名**: `(caps: TsrRasterCapabilityInput) => boolean`
- **说明**: Authoritative raster capability pre-check (`9f09ae2490~1:tsr/capabilities.ts`).

### SURFACE_SWAPCHAIN_HANDLE

- **类型**: `const`
- **签名**: `2147483647`
- **说明**: Reserved TextureId targeting the attached native swapchain surface directly.

### SurfaceId

- **类型**: `type`
- **签名**: `type SurfaceId = number & { readonly __kernelBrand: 'SurfaceId' }`

### syncClusterLodSceneObjectQueues

- **类型**: `function`
- **签名**: `(args: { readonly controller: ClusterLodController; readonly mainViewReady: boolean; readonly excludedObjectIds?: ReadonlySet<number> | undefined; readonly rootObjects: KernelSceneObjects; readonly s…`

### syncHostVisibleAndTemporalFrame

- **类型**: `function`
- **签名**: `(host: { readonly supportsScene4Bgl: boolean; syncVisibleSurfaceFrame(vs: KernelStandardFrameInput["visibleSurface"], deferredPath: boolean, geometryLane: "automatic" | "direct" | undefined, width: n…`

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

### TemporalHistoryBatchFilter

- **类型**: `interface`
- **签名**: `interface TemporalHistoryBatchFilter { epochs?; viewKeys? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `epochs` | 否 | `Iterable<number> \| undefined` |
| `viewKeys` | 否 | `Iterable<string> \| undefined` |

### TemporalHistoryCommitContext

- **类型**: `interface`
- **签名**: `interface TemporalHistoryCommitContext { epochs; viewKeys; unscoped }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `epochs` | 是 | `ReadonlySet<number>` |
| `viewKeys` | 是 | `ReadonlySet<string>` |
| `unscoped` | 是 | `boolean` |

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

### TemporalHistoryEntryLifecycle

- **类型**: `interface`
- **签名**: `interface TemporalHistoryEntryLifecycle { committedTextures; stagedTextures; committedBytes; stagedBytes; committedExtent; stagedExtent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `committedTextures` | 是 | `number` |
| `stagedTextures` | 是 | `number` |
| `committedBytes` | 是 | `number` |
| `stagedBytes` | 是 | `number` |
| `committedExtent` | 是 | `readonly [number, number] \| null` |
| `stagedExtent` | 是 | `readonly [number, number] \| null` |

### TemporalHistoryPool

- **类型**: `class`
- **签名**: `class TemporalHistoryPool { beginTouchEpoch(), scopedKey(), acquire(), acquireStagedResize(), destroyPendingResize(), promotePendingResize(), peek(), peekEntryLifecycle() }`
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

### testLocalAabbAgainstFrustumCpu

- **类型**: `function`
- **签名**: `(minX: number, minY: number, minZ: number, maxX: number, maxY: number, maxZ: number, world: Float32Array, worldOff: number, frustumPlanes: Float32Array) => boolean`

### testLocalSphereAgainstFrustumCpu

- **类型**: `function`
- **签名**: `(lx: number, ly: number, lz: number, lr: number, world: Float32Array, worldOff: number, uniformScale: number, frustumPlanes: Float32Array) => boolean`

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

### TEXTURE_FORMAT_R64_UINT

- **类型**: `const`
- **签名**: `43`
- **说明**: Native-only storage image.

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

### toForwardAoConfig

- **类型**: `function`
- **签名**: `(config: GtaoKernelFeatureOptions) => NonNullable<KernelStandardPipelineFrame["forwardAoConfig"]>`
- **说明**: Translates a `GtaoKernelFeatureOptions` config into pre-opaque Forward AO settings.

### toHdrpDeferredAoConfig

- **类型**: `function`
- **签名**: `(config: GtaoKernelFeatureOptions) => NonNullable<KernelStandardFrameInput["deferredAo"]>`
- **说明**: Translates a `GtaoKernelFeatureOptions` config into unified pre-lighting HDRP Deferred GTAO settings.

### TONEMAP_OUTPUT_UBO_FLOATS

- **类型**: `const`
- **签名**: `36`

### TonemapAutoExposureBinding

- **类型**: `interface`
- **签名**: `interface TonemapAutoExposureBinding { candidateBuffer?; resolveCandidateBufferId?; candidateTexture? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateBuffer` | 否 | `KernelGraphBufferHandle \| undefined` |
| `resolveCandidateBufferId` | 否 | `(() => BufferId) \| undefined` |
| `candidateTexture` | 否 | `KernelGraphTextureHandle \| undefined` |

### TonemapGlarePassOptions

- **类型**: `interface`
- **签名**: `interface TonemapGlarePassOptions { ditherPolicy?; finishInGrade?; preserveOutsidePixels?; applyViewportScissor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ditherPolicy` | 否 | `0 \| 1 \| 2 \| undefined` |
| `finishInGrade` | 否 | `0 \| 1 \| undefined` |
| `preserveOutsidePixels` | 否 | `boolean \| undefined` |
| `applyViewportScissor` | 否 | `\| ((pass: KernelGraphRasterEncoder, frame: KernelStandardPipelineFrame) => void) \| undefined` |

### tonemapModeToCode

- **类型**: `function`
- **签名**: `(mode: KernelTonemapMode | undefined) => number`

### topologyToMeshCode

- **类型**: `function`
- **签名**: `(topology: KernelStandardMeshInput["topology"]) => number`

### TRANSMISSION_BACK_TRANSPARENT_QUEUE

- **类型**: `const`
- **签名**: `4001`

### TRANSMISSION_FRONT_TRANSPARENT_QUEUE

- **类型**: `const`
- **签名**: `4002`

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

### TransparentLumenExtras

- **类型**: `interface`
- **签名**: `interface TransparentLumenExtras { hzb?; ssrBackdrop?; translucencyGi? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hzb` | 否 | `KernelGraphTextureHandle \| undefined` |
| `ssrBackdrop` | 否 | `KernelGraphTextureHandle \| undefined` |
| `translucencyGi` | 否 | `KernelGraphTextureHandle \| undefined` |

### tryAddForwardHdrpScreenSsaoPass

- **类型**: `function`
- **签名**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, targets: MutableKernelPipelineTargets, screenDepth: KernelGraphTextureHandle, hzbDepthSourc…`
- **说明**: Emits HDRP pre-opaque screen-space SSAO (`screenSsaoResolvedDepth`) onto `destination` when HZB + HDRP AO shaders are available, returning `true` when emitted.

### TSR_FEATURE_FLAG_INPUT_DILATED_PREV

- **类型**: `const`
- **签名**: `1`

### TSR_FEATURE_FLAG_PIXEL_ANIMATION_CLAMP

- **类型**: `const`
- **签名**: `8`

### TSR_FEATURE_FLAG_REPROJECTION_FIELD

- **类型**: `const`
- **签名**: `2`

### TSR_FEATURE_FLAG_THIN_GEOMETRY

- **类型**: `const`
- **签名**: `4`

### TSR_MATERIAL_CLASS_EXTRA_KEY

- **类型**: `const`
- **签名**: `"tsrMaterialClass"`

### TSR_OPAQUE_GUIDE_EXTRA_KEY

- **类型**: `const`
- **签名**: `"tsrOpaqueGuide"`

### TSR_RASTER_ATTACHMENT_BYTES_PER_SAMPLE

- **类型**: `const`
- **签名**: `32`

### TSR_SEPARATE_OPAQUE_COLOR_EXTRA_KEY

- **类型**: `const`
- **签名**: `"tsrSeparateOpaqueColor"`

### TSR_SEPARATE_TRANSLUCENCY_EXTRA_KEY

- **类型**: `const`
- **签名**: `"tsrSeparateTranslucency"`

### TSR_THIN_PARAMS_BYTES

- **类型**: `const`
- **签名**: `96`

### TSR_TRANSLUCENCY_PIXEL_ANIM_EXTRA_KEY

- **类型**: `const`
- **签名**: `"tsrTranslucencyPixelAnimation"`

### TsrAtomicOcclusionCapabilityInput

- **类型**: `interface`
- **签名**: `interface TsrAtomicOcclusionCapabilityInput { supportsCompute; maxStorageBuffersPerShaderStage?; maxStorageBufferBindingSize?; maxBufferSize?; requiredPrevAtomicsBytes; requiredReprojectionFieldBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `supportsCompute` | 是 | `boolean` |
| `maxStorageBuffersPerShaderStage` | 否 | `number \| undefined` |
| `maxStorageBufferBindingSize` | 否 | `number \| undefined` |
| `maxBufferSize` | 否 | `number \| undefined` |
| `requiredPrevAtomicsBytes` | 是 | `number` |
| `requiredReprojectionFieldBytes` | 是 | `number` |

### TsrAtomicOcclusionCapabilityResult

- **类型**: `interface`
- **签名**: `interface TsrAtomicOcclusionCapabilityResult { supported; fallbackReason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `supported` | 是 | `boolean` |
| `fallbackReason` | 是 | `string \| null` |

### TsrAtomicOcclusionInspection

- **类型**: `interface`
- **签名**: `interface TsrAtomicOcclusionInspection { active; fallbackReason; inputExtent; inputViewport; previousGuideValidRect; prevAtomicsWords; prevAtomicsBytes; reprojectionFieldBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `fallbackReason` | 是 | `string \| null` |
| `inputExtent` | 是 | `readonly [number, number]` |
| `inputViewport` | 是 | `readonly [number, number]` |
| `previousGuideValidRect` | 是 | `readonly [number, number, number, number]` |
| `prevAtomicsWords` | 是 | `number` |
| `prevAtomicsBytes` | 是 | `number` |
| `reprojectionFieldBytes` | 是 | `number` |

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

### TsrComputedHistoryUpdateQuota

- **类型**: `interface`
- **签名**: `interface TsrComputedHistoryUpdateQuota { actualHistoryRatio; maxSampleCount; sampleCountN; hysteresisH; velocityClampAmplitude; invVelocityThreshold; rejectionFactor }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `actualHistoryRatio` | 是 | `number` |
| `maxSampleCount` | 是 | `number` |
| `sampleCountN` | 是 | `number` |
| `hysteresisH` | 是 | `number` |
| `velocityClampAmplitude` | 是 | `number` |
| `invVelocityThreshold` | 是 | `number` |
| `rejectionFactor` | 是 | `number` |

### TsrDiagnosticAttributedValue

- **类型**: `interface`
- **签名**: `interface TsrDiagnosticAttributedValue { status; value; source; note? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `TsrDiagnosticFieldStatus` |
| `value` | 是 | `T \| null` |
| `source` | 是 | `TsrDiagnosticFieldSource \| null` |
| `note` | 否 | `string \| undefined` |

### TsrDiagnosticCaptureConfig

- **类型**: `interface`
- **签名**: `interface TsrDiagnosticCaptureConfig { region; maxFrames; maxBytes; baseTicketId?; stripHistory? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `TsrDiagnosticRegion` |
| `maxFrames` | 是 | `number` |
| `maxBytes` | 是 | `number` |
| `baseTicketId` | 否 | `number \| undefined` |
| `stripHistory` | 否 | `boolean \| undefined` |

### TsrDiagnosticCaptureStatus

- **类型**: `interface`
- **签名**: `interface TsrDiagnosticCaptureStatus { armed; activePassInstalled; stripHistory; capturedFrames; effectiveMaxFrames; maxBytes; allocatedBytes; recycledBytes, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `armed` | 是 | `boolean` |
| `activePassInstalled` | 是 | `boolean` |
| `stripHistory` | 是 | `boolean` |
| `capturedFrames` | 是 | `number` |
| `effectiveMaxFrames` | 是 | `number` |
| `maxBytes` | 是 | `number` |
| `allocatedBytes` | 是 | `number` |
| `recycledBytes` | 是 | `number` |
| `tickets` | 是 | `readonly TsrDiagnosticFrameTicket[]` |

### TsrDiagnosticFieldSource

- **类型**: `interface`
- **签名**: `interface TsrDiagnosticFieldSource { passLabel; textureLabel; binding; channels }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passLabel` | 是 | `string` |
| `textureLabel` | 是 | `string` |
| `binding` | 是 | `number` |
| `channels` | 是 | `string` |

### TsrDiagnosticFieldStatus

- **类型**: `type`
- **签名**: `type TsrDiagnosticFieldStatus = 'measured' | 'derived' | 'missing'`

### TsrDiagnosticFrameTicket

- **类型**: `interface`
- **签名**: `interface TsrDiagnosticFrameTicket { ticketId; captureIndex; tsrFrameIndex; region; atlasWidth; atlasHeight; physicalAtlasWidth?; physicalAtlasHeight?, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ticketId` | 是 | `number` |
| `captureIndex` | 是 | `number` |
| `tsrFrameIndex` | 是 | `number` |
| `region` | 是 | `TsrDiagnosticRegion` |
| `atlasWidth` | 是 | `number` |
| `atlasHeight` | 是 | `number` |
| `physicalAtlasWidth` | 否 | `number` |
| `physicalAtlasHeight` | 否 | `number` |
| `inputWidth` | 是 | `number` |
| `inputHeight` | 是 | `number` |
| `outputWidth` | 是 | `number` |
| `outputHeight` | 是 | `number` |
| `historyWidth` | 是 | `number` |
| `historyHeight` | 是 | `number` |
| `historyValid` | 是 | `boolean` |
| `stripHistory` | 是 | `boolean` |
| `byteLength` | 是 | `number` |

### TsrDiagnosticRegion

- **类型**: `interface`
- **签名**: `interface TsrDiagnosticRegion { x; y; width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### TsrEffectiveHistoryScaleResolution

- **类型**: `interface`
- **签名**: `interface TsrEffectiveHistoryScaleResolution { requestedHistoryScale; effectiveHistoryScale; effectiveHistoryRatio; historyWidth; historyHeight; downgraded; downgradeReason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestedHistoryScale` | 是 | `1 \| 2` |
| `effectiveHistoryScale` | 是 | `1 \| 2` |
| `effectiveHistoryRatio` | 是 | `number` |
| `historyWidth` | 是 | `number` |
| `historyHeight` | 是 | `number` |
| `downgraded` | 是 | `boolean` |
| `downgradeReason` | 是 | `TsrHistoryScaleDowngradeReason` |

### tsrHalton

- **类型**: `function`
- **签名**: `(index: number, base: number) => number`

### TsrHistoryBudgetInspection

- **类型**: `interface`
- **签名**: `interface TsrHistoryBudgetInspection { accountingScope; driverResidencyMeasurable; transientAliasingMode; hasExplicitPreviousBytes; requestedHistoryScale; historyScale; effectiveHistoryRatio; downgraded, … (+31) }`

### TsrHistoryColorFormatPolicy

- **类型**: `type`
- **签名**: `type TsrHistoryColorFormatPolicy = | 'alpha-requires-rgba16float' | 'webgpu-compute-storage-write-rgba16float' | 'no-alpha-rg11b10ufloat' | 'raster-rgba16float'`

### TsrHistoryScaleDowngradeReason

- **类型**: `type`
- **签名**: `type TsrHistoryScaleDowngradeReason = | 'none' | 'max-texture-dimension-exceeded' | 'max-history-budget-exceeded' | 'max-single-resource-bytes-exceeded'`

### TsrHistoryUpdateQuality

- **类型**: `type`
- **签名**: `type TsrHistoryUpdateQuality = 'low' | 'medium' | 'high' | 'epic'`

### tsrJitterSampleCount

- **类型**: `function`
- **签名**: `(renderScale: number) => number`
- **说明**: Matches `packages/render/src/temporal/view.ts::temporalJitterSampleCount('tsr', scale)`.

### TsrKernelFeatureHandle

- **类型**: `interface`
- **签名**: `interface TsrKernelFeatureHandle { opaqueFeature; feature; setRenderScale; getRenderScale; setExposureHint; setEyeAdaptationSource; setSceneVelocityProvider; setEmitHalfOutput, … (+41) }`

### TsrKernelFeatureOptions

- **类型**: `interface`
- **签名**: `interface TsrKernelFeatureOptions { name?; stage?; hdrFormat?; supportsAlpha?; rg11b10ufloatRenderable?; historyPool?; renderScale?; historySamples?, … (+26) }`

### TsrQualityPreset

- **类型**: `type`
- **签名**: `type TsrQualityPreset = 'low' | 'medium' | 'high' | 'epic'`

### TsrRasterCapabilityInput

- **类型**: `interface`
- **签名**: `interface TsrRasterCapabilityInput { rgba16floatRenderable?; maxColorAttachments?; maxColorAttachmentBytesPerSample? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rgba16floatRenderable` | 否 | `boolean \| undefined` |
| `maxColorAttachments` | 否 | `number \| undefined` |
| `maxColorAttachmentBytesPerSample` | 否 | `number \| undefined` |

### TsrRejectionAntiAliasingQuality

- **类型**: `type`
- **签名**: `type TsrRejectionAntiAliasingQuality = 0 | 1 | 2`

### TsrResidentTextureLifecycleInspection

- **类型**: `interface`
- **签名**: `interface TsrResidentTextureLifecycleInspection { effectivePath; requestedHistoryColorFormat; effectiveHistoryColorFormat; historyColorFormatPolicy; formatFallbackApplied; formatFallbackReason; committedHistoryTextures; stagedHistoryTextures, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `effectivePath` | 是 | `'compute' \| 'raster'` |
| `requestedHistoryColorFormat` | 是 | `GPUTextureFormat` |
| `effectiveHistoryColorFormat` | 是 | `GPUTextureFormat` |
| `historyColorFormatPolicy` | 是 | `TsrHistoryColorFormatPolicy` |
| `formatFallbackApplied` | 是 | `boolean` |
| `formatFallbackReason` | 是 | `string \| null` |
| `committedHistoryTextures` | 是 | `number` |
| `stagedHistoryTextures` | 是 | `number` |
| `committedResurrectionTextures` | 是 | `number` |
| `stagedResurrectionTextures` | 是 | `number` |
| `totalPoolAllocatedTextures` | 是 | `number` |
| `committedHistoryBytes` | 是 | `number` |
| `stagedHistoryBytes` | 是 | `number` |
| `committedResurrectionBytes` | 是 | `number` |
| `stagedResurrectionBytes` | 是 | `number` |
| `atomicPrevBufferBytes` | 是 | `number` |
| `reprojectionFieldBytes` | 是 | `number` |
| `diagnosticAllocatedBytes` | 是 | `number` |
| `transientAliasingIncluded` | 是 | `false` |
| `driverResidencyMeasurable` | 是 | `false` |

### TsrResurrectionInspection

- **类型**: `interface`
- **签名**: `interface TsrResurrectionInspection { enabled; snapshots; bytes; captures; resurrectionFrame; accumulatedFrameCount; lastFrameRollingIndex; rollingIndexCount, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `snapshots` | 是 | `number` |
| `bytes` | 是 | `number` |
| `captures` | 是 | `number` |
| `resurrectionFrame` | 是 | `number` |
| `accumulatedFrameCount` | 是 | `number` |
| `lastFrameRollingIndex` | 是 | `number` |
| `rollingIndexCount` | 是 | `number` |
| `lastUsedSourceSlot` | 是 | `0 \| 1 \| null` |
| `lastUsedSourceStoredAt` | 是 | `number \| null` |
| `lastCommittedStoreSlot` | 是 | `0 \| 1 \| null` |
| `activeSourceSlot` | 是 | `0 \| 1 \| null` |
| `nextSourceStoredAt` | 是 | `number \| null` |
| `nextStoreSlot` | 是 | `0 \| 1` |
| `slots` | 是 | `readonly [TsrResurrectionSlotInspection, TsrResurrectionSlotInspection]` |

### TsrResurrectionRollingSelection

- **类型**: `interface`
- **签名**: `interface TsrResurrectionRollingSelection { period; rollingIndexCount; prevFrameRollingIndex; currentFrameRollingIndex; resurrectionRollingIndex; sourceSlot; storeDue; storeSlot }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `period` | 是 | `number` |
| `rollingIndexCount` | 是 | `number` |
| `prevFrameRollingIndex` | 是 | `number` |
| `currentFrameRollingIndex` | 是 | `number` |
| `resurrectionRollingIndex` | 是 | `number` |
| `sourceSlot` | 是 | `0 \| 1 \| undefined` |
| `storeDue` | 是 | `boolean` |
| `storeSlot` | 是 | `0 \| 1` |

### TsrResurrectionSlotInspection

- **类型**: `interface`
- **签名**: `interface TsrResurrectionSlotInspection { slotIndex; storedAt; rollingIndex?; age; width; height; guideWidth; guideHeight, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slotIndex` | 是 | `0 \| 1` |
| `storedAt` | 是 | `number \| undefined` |
| `rollingIndex` | 否 | `number \| undefined` |
| `age` | 是 | `number \| null` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `guideWidth` | 是 | `number` |
| `guideHeight` | 是 | `number` |
| `inputWidth` | 是 | `number` |
| `inputHeight` | 是 | `number` |
| `exposure` | 是 | `number` |
| `preExposure` | 是 | `number` |
| `fromReset` | 是 | `boolean` |
| `hasMetadata` | 是 | `boolean` |

### TsrThinGeometryConfigOptions

- **类型**: `interface`
- **签名**: `interface TsrThinGeometryConfigOptions { thinGeometryShadingRange?; thinGeometryMaxRelaxationWeight?; thinGeometryMinKeepLineContrast?; thinGeometryHighContrastLineWeight?; thinGeometryErrorMultiplier?; thinGeometryLineFadeRate?; thinGeometryLineFadeRateInsideRegion?; thinGeometryTranslucencyRejectionThreshold? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `thinGeometryShadingRange` | 否 | `TsrThinGeometryShadingRange \| undefined` |
| `thinGeometryMaxRelaxationWeight` | 否 | `number \| undefined` |
| `thinGeometryMinKeepLineContrast` | 否 | `number \| undefined` |
| `thinGeometryHighContrastLineWeight` | 否 | `number \| undefined` |
| `thinGeometryErrorMultiplier` | 否 | `number \| undefined` |
| `thinGeometryLineFadeRate` | 否 | `number \| undefined` |
| `thinGeometryLineFadeRateInsideRegion` | 否 | `number \| undefined` |
| `thinGeometryTranslucencyRejectionThreshold` | 否 | `number \| undefined` |

### TsrThinGeometryController

- **类型**: `class`
- **签名**: `class TsrThinGeometryController { isRequested(), isActive(), getDisableReason(), setRequested(), setShadingRange(), getShadingRange(), usesIntensityLineBit(), usesTranslucencyBit() }`

### TsrThinGeometryCoverageInputStatus

- **类型**: `type`
- **签名**: `type TsrThinGeometryCoverageInputStatus = | 'inactive' | 'deferred-gbuffer' | 'forward-material-class' | 'deferred-gbuffer-with-forward-override' | 'unclassified-material' | 'missing-material-input'`

### TsrThinGeometryDisableReason

- **类型**: `type`
- **签名**: `type TsrThinGeometryDisableReason = | 'none' | 'disabled-by-config' | 'disabled-raster-fallback'`

### TsrThinGeometryFramePackInput

- **类型**: `interface`
- **签名**: `interface TsrThinGeometryFramePackInput { inW; inH; prevInW; prevInH; gbufferMode; historyValid; prevUseIntensityLine?; prevUseTranslucencyBit?, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `inW` | 是 | `number` |
| `inH` | 是 | `number` |
| `prevInW` | 是 | `number` |
| `prevInH` | 是 | `number` |
| `gbufferMode` | 是 | `0 \| 1 \| 2` |
| `historyValid` | 是 | `boolean` |
| `prevUseIntensityLine` | 否 | `boolean \| undefined` |
| `prevUseTranslucencyBit` | 否 | `boolean \| undefined` |
| `hasSeparateTranslucency` | 是 | `boolean` |
| `hasSeparateOpaqueScene` | 是 | `boolean` |
| `hasMaterialInput` | 是 | `boolean` |
| `hasUnclassifiedMaterialDraws` | 是 | `boolean` |
| `frameIndex` | 是 | `number` |
| `depthModel` | 是 | `readonly [number, number, number, number]` |
| `exposureScale` | 是 | `number` |
| `transValidRect` | 是 | `readonly [number, number, number, number]` |

### TsrThinGeometryInspection

- **类型**: `interface`
- **签名**: `interface TsrThinGeometryInspection { requested; active; disableReason; shadingRange; effectiveShadingRangeCode; coverageInputStatus; coverageBitWidth; useIntensityLineBit, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `boolean` |
| `active` | 是 | `boolean` |
| `disableReason` | 是 | `TsrThinGeometryDisableReason` |
| `shadingRange` | 是 | `TsrThinGeometryShadingRange` |
| `effectiveShadingRangeCode` | 是 | `0 \| 1 \| 2 \| 3` |
| `coverageInputStatus` | 是 | `TsrThinGeometryCoverageInputStatus` |
| `coverageBitWidth` | 是 | `6 \| 7 \| 8` |
| `useIntensityLineBit` | 是 | `boolean` |
| `useTranslucencyBit` | 是 | `boolean` |
| `maxRelaxationWeight` | 是 | `number` |
| `minKeepLineContrast` | 是 | `number` |
| `highContrastLineWeight` | 是 | `number` |
| `errorMultiplier` | 是 | `number` |
| `translucencyRejectionThreshold` | 是 | `number` |
| `persistentCoverageBytes` | 是 | `number` |

### TsrThinGeometryShaders

- **类型**: `interface`
- **签名**: `interface TsrThinGeometryShaders { measureCoverage; detectThinGeometry; weightRelaxation; moireMeasureThin; all }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `measureCoverage` | 是 | `ShaderProgramId` |
| `detectThinGeometry` | 是 | `ShaderProgramId` |
| `weightRelaxation` | 是 | `ShaderProgramId` |
| `moireMeasureThin` | 是 | `ShaderProgramId` |
| `all` | 是 | `readonly ShaderProgramId[]` |

### TsrThinGeometryShadingRange

- **类型**: `type`
- **签名**: `type TsrThinGeometryShadingRange = 'foliage' | 'foliage-and-hair' | 'all' | 'varying'`

### TsrTranslucencyInspection

- **类型**: `interface`
- **签名**: `interface TsrTranslucencyInspection { hasSeparateTranslucency; hasSeparateOpaqueScene; hasTranslucencyPixelAnimation; hasInPlaceTransparentComposite; capabilityStatus; validRect }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasSeparateTranslucency` | 是 | `boolean` |
| `hasSeparateOpaqueScene` | 是 | `boolean` |
| `hasTranslucencyPixelAnimation` | 是 | `boolean` |
| `hasInPlaceTransparentComposite` | 是 | `boolean` |
| `capabilityStatus` | 是 | `\| 'separate-translucency-composed-pre-rejection' \| 'in-place-transparent-no-separate-translucency-t…` |
| `validRect` | 是 | `readonly [number, number, number, number]` |

### TsrTranslucencyValidRect

- **类型**: `interface`
- **签名**: `interface TsrTranslucencyValidRect { minX; minY; maxX; maxY }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `minX` | 是 | `number` |
| `minY` | 是 | `number` |
| `maxX` | 是 | `number` |
| `maxY` | 是 | `number` |

### TypedShadowArrayDims

- **类型**: `interface`
- **签名**: `interface TypedShadowArrayDims { csmTileDim; spotTileDim; pointTileDim }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `csmTileDim` | 是 | `number` |
| `spotTileDim` | 是 | `number` |
| `pointTileDim` | 是 | `number` |

### TypedShadowArrayEnsureResult

- **类型**: `interface`
- **签名**: `interface TypedShadowArrayEnsureResult { shapes; csmTextureId; spotTextureId; pointTextureId; reallocatedCsm; reallocatedSpot; reallocatedPoint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shapes` | 是 | `TypedShadowArrayShapes` |
| `csmTextureId` | 是 | `TextureId \| undefined` |
| `spotTextureId` | 是 | `TextureId \| undefined` |
| `pointTextureId` | 是 | `TextureId \| undefined` |
| `reallocatedCsm` | 是 | `boolean` |
| `reallocatedSpot` | 是 | `boolean` |
| `reallocatedPoint` | 是 | `boolean` |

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

### TypedShadowFrameCacheInput

- **类型**: `interface`
- **签名**: `interface TypedShadowFrameCacheInput { assets; pool; shadowCache; supportsScene4Bgl; compositeOnly; skipShadowRender; hasShadowLight; shadowLightIdx, … (+21) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `assets` | 是 | `KernelAssetApi` |
| `pool` | 是 | `KernelTypedShadowArrayPool` |
| `shadowCache` | 是 | `KernelShadowCacheController` |
| `supportsScene4Bgl` | 是 | `boolean` |
| `compositeOnly` | 是 | `boolean` |
| `skipShadowRender` | 是 | `boolean` |
| `hasShadowLight` | 是 | `boolean` |
| `shadowLightIdx` | 是 | `number` |
| `dirCascadeCount` | 是 | `number` |
| `totalSlots` | 是 | `number` |
| `spotShadows` | 是 | `readonly KernelStandardSpotShadowState[]` |
| `pointShadows` | 是 | `readonly KernelStandardPointShadowState[]` |
| `ensured` | 是 | `TypedShadowArrayEnsureResult` |
| `csmTileDim` | 是 | `number` |
| `spotTileDim` | 是 | `number` |
| `pointTileDim` | 是 | `number` |
| `cascadeVps` | 是 | `readonly Float32Array[]` |
| `cascadeLayerMasks` | 是 | `Uint32Array` |
| `externalRev` | 是 | `number \| undefined` |
| `internalRev` | 是 | `number` |
| `allowStaticCache` | 是 | `boolean` |
| `staggerCascades` | 是 | `boolean` |
| `hasFeatureShadowDraws` | 是 | `boolean` |
| `staticCasterCount` | 是 | `number` |
| `dynamicCasterCount` | 是 | `number` |
| `staticChanges` | 是 | `ChangedShadowBoundsTracker` |
| `dynamicChanges` | 是 | `ChangedShadowBoundsTracker` |
| `staticBudgetBytes` | 是 | `number` |
| `atlasRenderedOnce` | 是 | `boolean` |

### TypedShadowFrameCacheResult

- **类型**: `interface`
- **签名**: `interface TypedShadowFrameCacheResult { cachedStaticShadowTextureId; csmDirtyLayerMask; spotDirtyLayerMask; pointDirtyLayerMask; renderShadowPass; shadowDirtySlotMask; shadowStaticDirtySlotMask; shadowUseStaticLayer, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cachedStaticShadowTextureId` | 是 | `TextureId \| undefined` |
| `csmDirtyLayerMask` | 是 | `number` |
| `spotDirtyLayerMask` | 是 | `number` |
| `pointDirtyLayerMask` | 是 | `number` |
| `renderShadowPass` | 是 | `boolean` |
| `shadowDirtySlotMask` | 是 | `number` |
| `shadowStaticDirtySlotMask` | 是 | `number` |
| `shadowUseStaticLayer` | 是 | `boolean` |
| `shadowClearFullAtlas` | 是 | `boolean` |
| `shadowClearFullStaticAtlas` | 是 | `boolean` |
| `renderedOnce` | 是 | `boolean` |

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

### UNFOGGED_RIGID_CUSTOM_QUEUE

- **类型**: `const`
- **签名**: `2343`

### UNFOGGED_RIGID_MASKED_QUEUE

- **类型**: `const`
- **签名**: `2344`

### UNFOGGED_RIGID_OPAQUE_QUEUE

- **类型**: `const`
- **签名**: `2342`
- **说明**: Dedicated unfogged opaque (`Material.fog === false`) sub-bands within `[0..2500]`.

### UNFOGGED_SKINNED_CUSTOM_QUEUE

- **类型**: `const`
- **签名**: `2467`

### UNFOGGED_SKINNED_MASKED_QUEUE

- **类型**: `const`
- **签名**: `2468`

### UNFOGGED_SKINNED_OPAQUE_QUEUE

- **类型**: `const`
- **签名**: `2466`

### UNIFORM_PBR_FLAG_INLINE_SSR

- **类型**: `const`
- **签名**: `1`
- **说明**: Demand-driven WebGL2 Uniform PBR texture flags (base = 11 textures, max all-on = 16/16).

### UNIFORM_PBR_FLAG_NO_LOCAL

- **类型**: `const`
- **签名**: `8`
- **说明**: Inverse flag: the default full program must retain local lighting.

### UNIFORM_PBR_FLAG_PLANAR_REFLECTION

- **类型**: `const`
- **签名**: `2`

### UNIFORM_PBR_FLAG_RECT_AREA_LTC

- **类型**: `const`
- **签名**: `4`

### UNIFORM_PBR_FLAGS_ALL

- **类型**: `const`
- **签名**: `number`

### UNIFORM_PBR_FLAGS_OIT_ALL

- **类型**: `const`
- **签名**: `number`

### UniformPbrOitVariantKind

- **类型**: `type`
- **签名**: `type UniformPbrOitVariantKind = | 'oit' | 'oit-premul' | 'skinned-oit' | 'instanced-oit' | 'unlit-oit'`

### UniformPbrVariantKind

- **类型**: `type`
- **签名**: `type UniformPbrVariantKind = | 'opaque' | 'transparent' | 'instanced' | 'opaque-skinned' | 'transparent-skinned' | 'line-list' | 'line-strip' | 'points' | 'forward-screen' | 'forward-screen-skinned' …`

### UniformSliceHandle

- **类型**: `type`
- **签名**: `type UniformSliceHandle = number & { readonly __kernelBrand: 'UniformSliceHandle' }`

### UniformSliceRef

- **类型**: `interface`
- **签名**: `interface UniformSliceRef { offset; length }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `length` | 是 | `number` |

### unitWeight

- **类型**: `function`
- **签名**: `(value: number) => number`

### unpackDirectOutputFlags

- **类型**: `function`
- **签名**: `(flags: number) => { readonly outputGamut: 0 | 1; readonly outputDither: boolean; readonly premultipliedAlpha: boolean; }`

### unpackTsrSecondaryAndQualityWord

- **类型**: `function`
- **签名**: `(word: number) => { readonly hasSecondary: boolean; readonly updateQuality: TsrHistoryUpdateQuality; readonly spatialAaQuality: TsrRejectionAntiAliasingQuality; readonly spatialAaIterations: 0 | 3 | …`

### unpackVisibilityU16IndexFromWords

- **类型**: `function`
- **签名**: `(indexWords: Uint32Array, indexByteBase: number, corner: number, indexCount: number) => number | undefined`
- **说明**: Unpacks a single u16 index from an aligned u32 word slice without crossing slice bounds.

### updateBloomBlurParams

- **类型**: `function`
- **签名**: `(bank: BloomBlurUboBank, radius: number, packed: boolean, quality?: number) => void`

### updateCachedMaterialRecord

- **类型**: `function`
- **签名**: `(existing: CachedMaterialRecord, input: KernelStandardMaterialInput) => void`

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

### usesWaveESplitVertexColors

- **类型**: `function`
- **签名**: `(raw: KernelStandardMaterialInput, splitStreams: boolean) => boolean`

### validateAndPackClusterLodMaterialTables

- **类型**: `function`
- **签名**: `(t: ClusterLodAssetTables) => ValidatedClusterLodMaterialPack | { readonly ok: false; readonly detail: string; }`
- **说明**: Validates optional multi-material tables on `ClusterLodAssetTables` and packs the GPU `sourceIndicesBuffer` payload.

### validateClusterLodAssetTables

- **类型**: `function`
- **签名**: `(t: ClusterLodAssetTables) => { readonly ok: true; readonly levelRanges: readonly (readonly [number, number])[]; readonly groupLevelZeroBased: boolean; readonly maxLodLevel: number; readonly defaultC…`

### ValidatedClusterLodMaterialPack

- **类型**: `interface`
- **签名**: `interface ValidatedClusterLodMaterialPack { ok; sectionCount; materialSlots; fallbackSubmeshes; gpuSourceIndicesBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `true` |
| `sectionCount` | 是 | `number` |
| `materialSlots` | 是 | `readonly number[]` |
| `fallbackSubmeshes` | 是 | `readonly ClusterLodFallbackSubmeshItem[]` |
| `gpuSourceIndicesBytes` | 是 | `Uint8Array` |

### validateKernelVertexInputLayout

- **类型**: `function`
- **签名**: `(wgslCode: string, vertexEntryPoint: string, layouts: readonly KernelVertexBufferLayoutDesc[], limits?: VertexInputValidationLimits) => Result<void, KernelError>`

### validateVirtualShadowMapProfile

- **类型**: `function`
- **签名**: `(vsm: unknown) => string | undefined`

### validateVisibilityBufferCapacity

- **类型**: `function`
- **签名**: `(input: VisibilityCapacityValidationInput) => VisibilityCapacityValidationResult`

### VelocityCustomSurfaceResolution

- **类型**: `interface`
- **签名**: `interface VelocityCustomSurfaceResolution { spec?; materialReplaced; hasAnimatedMotion }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `spec` | 否 | `SceneVelocityCustomSurfaceSpec \| undefined` |
| `materialReplaced` | 是 | `boolean` |
| `hasAnimatedMotion` | 是 | `boolean` |

### VelocityEntityExtraContext

- **类型**: `interface`
- **签名**: `interface VelocityEntityExtraContext { writeAllStaticVelocity?; shouldSkipEntity?; resolveOpaqueSubmeshRanges?; hasUntrackedDisplacement?; getCullMode?; resolveVelocityMaterial?; resolveGpuDrivenLodChain? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `writeAllStaticVelocity` | 否 | `boolean` |
| `shouldSkipEntity` | 否 | `(eNum: number, entry: TEntry) => boolean` |
| `resolveOpaqueSubmeshRanges` | 否 | `( eNum: number, entry: TEntry, ) => \| readonly { readonly firstIndex: number; readonly indexCount: …` |
| `hasUntrackedDisplacement` | 否 | `(eNum: number, entry: TEntry) => boolean` |
| `getCullMode` | 否 | `(eNum: number, entry: TEntry) => 'back' \| 'front' \| 'none' \| undefined` |
| `resolveVelocityMaterial` | 否 | `( eNum: number, entry: TEntry, ) => SceneVelocityMaterialDrawProps \| undefined` |
| `resolveGpuDrivenLodChain` | 否 | `( eNum: number, entry: TEntry, ) => \| { readonly allMeshKeys: readonly number[]; readonly activeMes…` |

### VelocityMeshRecordInput

- **类型**: `type`
- **签名**: `type VelocityMeshRecordInput = Readonly< Record<'meshId' | 'vertexCount' | 'indexCount', number> > & { readonly isUint32Index: boolean; readonly skinned?: boolean; readonly hasSplitStreams?: boolean;…`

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

### VirtualShadowMapAttributionSnapshot

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapAttributionSnapshot { frameIndex; projectionGeneration; clipmapLevels; cacheMode; boundsConvergenceEnabled; near; middle; outer, … (+22) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameIndex` | 是 | `number` |
| `projectionGeneration` | 是 | `number` |
| `clipmapLevels` | 是 | `VirtualShadowMapClipmapLevelCount` |
| `cacheMode` | 是 | `VirtualShadowMapCacheMode` |
| `boundsConvergenceEnabled` | 是 | `boolean` |
| `near` | 是 | `VirtualShadowMapLevelAttribution` |
| `middle` | 是 | `VirtualShadowMapLevelAttribution \| null` |
| `outer` | 是 | `VirtualShadowMapLevelAttribution` |
| `levels` | 是 | `readonly VirtualShadowMapLevelAttribution[]` |
| `pixelAttribution` | 是 | `VirtualShadowMapPixelAttributionSummary` |
| `windows` | 是 | `readonly VirtualShadowMapWindowAttribution[]` |
| `totalRequestedPages` | 是 | `number` |
| `totalUniqueDemandPages` | 是 | `number` |
| `totalServedPages` | 是 | `number` |
| `totalPoolShortagePages` | 是 | `number` |
| `totalWindowOverflowRollbackPages` | 是 | `number` |
| `totalIndexOverflowRollbackPages` | 是 | `number` |
| `totalActiveWindowCount` | 是 | `number` |
| `totalOverflowWindows` | 是 | `number` |
| `totalUniqueClustersEmitted` | 是 | `number` |
| `totalClusterWindowPairs` | 是 | `number` |
| `totalCopiedIndexBytes` | 是 | `number` |
| `indirectDrawCommandCount` | 是 | `number` |
| `nonEmptyIndirectDrawCount` | 是 | `number` |
| `actualDepthWriteCount` | 是 | `null` |
| `totalActualDepthRasterDraws` | 是 | `number` |
| `totalRegularActualDraws` | 是 | `number` |
| `coverageAssessment` | 是 | `VirtualShadowMapCoverageAssessment` |
| `projectedShadow` | 否 | `\| { readonly width: number; readonly height: number; readonly rgba: Uint8Array; } \| undefined` |
| `submitTradeoff` | 是 | `VirtualShadowMapWebGpuSubmitTradeoff` |

### VirtualShadowMapCacheMode

- **类型**: `type`
- **签名**: `type VirtualShadowMapCacheMode = 'cached' | 'uncached'`

### VirtualShadowMapClipmapLevelCount

- **类型**: `type`
- **签名**: `type VirtualShadowMapClipmapLevelCount = 2 | 3`

### VirtualShadowMapClusterLevelAttribution

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapClusterLevelAttribution { candidateInstances; candidateClusters; rejectedByBounds; rejectedByPageTest; uniqueClustersEmitted; uniqueClusterTriangles; clusterWindowPairs; crossWindowExtraPairs, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateInstances` | 是 | `number` |
| `candidateClusters` | 是 | `number` |
| `rejectedByBounds` | 是 | `number` |
| `rejectedByPageTest` | 是 | `number` |
| `uniqueClustersEmitted` | 是 | `number` |
| `uniqueClusterTriangles` | 是 | `number` |
| `clusterWindowPairs` | 是 | `number` |
| `crossWindowExtraPairs` | 是 | `number` |
| `crossWindowReplicationRatio` | 是 | `number` |
| `windowChecks` | 是 | `number` |
| `unconvergedWindowChecks` | 是 | `number` |
| `copiedIndices` | 是 | `number` |
| `copiedIndexBytes` | 是 | `number` |
| `duplicatedTriangles` | 是 | `number` |
| `actualDepthRasterDraws` | 是 | `number` |

### VirtualShadowMapController

- **类型**: `class`
- **签名**: `class VirtualShadowMapController { hasRetainedState(), invalidate(), invalidateLevel(), notifyCameraCut(), markBoundsOverflow(), recordInvalidatedWorldBounds(), capturePendingShadowBounds(), readPublishedCommittedProjState() }`

### VirtualShadowMapCostAccounting

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapCostAccounting { state; residentCounterWords; residentCounterBytes; residentWindowTrailerBytes; fineAttributionAtomicsActive; backgroundReadbackActive }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `state` | 是 | `VirtualShadowMapTelemetryState` |
| `residentCounterWords` | 是 | `number` |
| `residentCounterBytes` | 是 | `number` |
| `residentWindowTrailerBytes` | 是 | `number` |
| `fineAttributionAtomicsActive` | 是 | `boolean` |
| `backgroundReadbackActive` | 是 | `boolean` |

### VirtualShadowMapCoverageAssessment

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapCoverageAssessment { poolCapacityPages; minimumOuterCoveragePagesRequired; coverageSatisfied; coverageFailureReason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `poolCapacityPages` | 是 | `number \| null` |
| `minimumOuterCoveragePagesRequired` | 是 | `number` |
| `coverageSatisfied` | 是 | `boolean` |
| `coverageFailureReason` | 是 | `VirtualShadowMapCoverageFailureReason \| null` |

### VirtualShadowMapCoverageFailureReason

- **类型**: `type`
- **签名**: `type VirtualShadowMapCoverageFailureReason = | 'outer-coverage-exceeds-pool-capacity' | 'outer-window-overflow' | 'outer-index-overflow' | 'outside-outer-clipmap' | 'unmapped-receiver-pages'`

### VirtualShadowMapCrossLevelReason

- **类型**: `type`
- **签名**: `type VirtualShadowMapCrossLevelReason = | 'exact-wanted' | 'out-of-bounds' | 'center-page-missing' | 'filter-neighbor-incomplete' | 'unmapped' | 'outside-clipmap'`

### VirtualShadowMapDebugMode

- **类型**: `type`
- **签名**: `type VirtualShadowMapDebugMode = | 'vsm-pages' | 'vsm-slots' | 'vsm-invalidation' | 'vsm-fallback' | 'vsm-wanted-level' | 'vsm-sampled-level' | 'vsm-cross-level-reason'`

### VirtualShadowMapDeclarativeLevelPolicy

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapDeclarativeLevelPolicy { kind?; nearRadiusRatio?; middleRadiusRatio?; resolutionLodBias?; distanceMetric? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 否 | `'distance-clipmap' \| undefined` |
| `nearRadiusRatio` | 否 | `number \| undefined` |
| `middleRadiusRatio` | 否 | `number \| undefined` |
| `resolutionLodBias` | 否 | `number \| undefined` |
| `distanceMetric` | 否 | `VirtualShadowMapDistanceMetric \| undefined` |

### VirtualShadowMapDirtyTarget

- **类型**: `type`
- **签名**: `type VirtualShadowMapDirtyTarget = VirtualShadowMapLevelId | 'all'`

### VirtualShadowMapDistanceMetric

- **类型**: `type`
- **签名**: `type VirtualShadowMapDistanceMetric = 'radial-3d' | 'light-xy-chebyshev'`

### VirtualShadowMapDynamicBudgetDiagnostics

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapDynamicBudgetDiagnostics { enabled; currentLodBias; loadLimit; maxLodBias; lastObservedLoad; lastSignedFreePages; lastUniqueDemandPages; lastServedPages, … (+21) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `currentLodBias` | 是 | `number` |
| `loadLimit` | 是 | `number` |
| `maxLodBias` | 是 | `number` |
| `lastObservedLoad` | 是 | `number \| null` |
| `lastSignedFreePages` | 是 | `number \| null` |
| `lastUniqueDemandPages` | 是 | `number \| null` |
| `lastServedPages` | 是 | `number \| null` |
| `lastPoolShortagePages` | 是 | `number \| null` |
| `lastRollbackPages` | 是 | `number \| null` |
| `lastMustResidentPages` | 是 | `number \| null` |
| `lastEvictableCachedPages` | 是 | `number \| null` |
| `lastUnsatisfiedDemandPages` | 是 | `number \| null` |
| `lastFeedbackFrameIndex` | 是 | `number \| null` |
| `lastFeedbackAgeFrames` | 是 | `number \| null` |
| `lastOverBudgetFrameIndex` | 是 | `number \| null` |
| `feedbackReadbackInFlight` | 是 | `boolean` |
| `feedbackReadbacksIssued` | 是 | `number` |
| `feedbackTicketsReclaimed` | 是 | `number` |
| `drainingOrphanTickets` | 是 | `number` |
| `feedbackUpdatesApplied` | 是 | `number` |
| `droppedStaleFeedbacks` | 是 | `number` |
| `transportMode` | 否 | `'disabled' \| 'pooled-in-frame' \| 'legacy-out-of-frame' \| 'async-promise'` |
| `pressureEpoch` | 否 | `number` |
| `inFlightCount` | 否 | `number` |
| `peakInFlightCount` | 否 | `number` |
| `maxInFlightSlots` | 否 | `number` |
| `recoveryLoadLimit` | 否 | `number` |
| `poolStats` | 否 | `KernelFrameReadbackPoolStats \| null` |

### VirtualShadowMapDynamicBudgetOptions

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapDynamicBudgetOptions { enabled?; loadLimit?; maxLodBias?; overBudgetLerp?; recoveryLerp?; recoveryDelayFrames?; maxFeedbackAgeFrames?; recoveryLoadRatio? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 否 | `boolean \| undefined` |
| `loadLimit` | 否 | `number \| undefined` |
| `maxLodBias` | 否 | `number \| undefined` |
| `overBudgetLerp` | 否 | `number \| undefined` |
| `recoveryLerp` | 否 | `number \| undefined` |
| `recoveryDelayFrames` | 否 | `number \| undefined` |
| `maxFeedbackAgeFrames` | 否 | `number \| undefined` |
| `recoveryLoadRatio` | 否 | `number \| undefined` |

### VirtualShadowMapFallbackReason

- **类型**: `type`
- **签名**: `type VirtualShadowMapFallbackReason = | 'disabled' | 'compute-unsupported' | 'non-deferred-path' | 'msaa-unsupported' | 'no-directional-shadow-light' | 'multiple-directional-shadow-lights' | 'unsuppo…`

### VirtualShadowMapFrameDiagnostics

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapFrameDiagnostics { enabled; active; fallbackReason?; debugMode?; clipmapLevels; levels; selectionThresholds; dynamicBudget, … (+49) }`

### VirtualShadowMapGpuTelemetry

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapGpuTelemetry { frameIndex; projectionGeneration; requestedPages; hitPages; allocatedPages; invalidatedRedrawPages; retainedUnrequestedPages; evictedPages, … (+72) }`

### VirtualShadowMapInspectionBuffers

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapInspectionBuffers { pageTableBuffer; pageFlagsBuffer; slotMetaBuffer; depthPoolBuffer; countersBuffer; windowsBuffer; clearIndirectBuffer }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pageTableBuffer` | 是 | `BufferId` |
| `pageFlagsBuffer` | 是 | `BufferId` |
| `slotMetaBuffer` | 是 | `BufferId` |
| `depthPoolBuffer` | 是 | `BufferId` |
| `countersBuffer` | 是 | `BufferId` |
| `windowsBuffer` | 是 | `BufferId` |
| `clearIndirectBuffer` | 是 | `BufferId` |

### VirtualShadowMapInvalidationKind

- **类型**: `type`
- **签名**: `type VirtualShadowMapInvalidationKind = | 'cold-start' | 'light-direction-changed' | 'uncached-stop-rebuild' | 'depth-range-shift' | 'bounds-update' | 'bounds-history-overflow' | 'config-changed' | '…`

### VirtualShadowMapLevelAttribution

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapLevelAttribution { level; requestedPages; uniqueDemandPages; servedPages; poolShortagePages; windowOverflowRollbackPages; indexOverflowRollbackPages; hitPages, … (+21) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `VirtualShadowMapLevelId` |
| `requestedPages` | 是 | `number` |
| `uniqueDemandPages` | 是 | `number` |
| `servedPages` | 是 | `number` |
| `poolShortagePages` | 是 | `number` |
| `windowOverflowRollbackPages` | 是 | `number` |
| `indexOverflowRollbackPages` | 是 | `number` |
| `hitPages` | 是 | `number` |
| `allocatedPages` | 是 | `number` |
| `invalidatedRedrawPages` | 是 | `number` |
| `writablePages` | 是 | `number` |
| `validResidentPages` | 是 | `number` |
| `missingPages` | 是 | `number` |
| `wantedReceiverPixels` | 是 | `number` |
| `wantedReceiverPixelRatio` | 是 | `number` |
| `sampledReceiverPixels` | 是 | `number` |
| `sampledReceiverPixelRatio` | 是 | `number` |
| `writablePageBounds` | 是 | `VirtualShadowMapPageRectBounds` |
| `activeWindowCount` | 是 | `number` |
| `overflowWindows` | 是 | `number` |
| `regular` | 是 | `VirtualShadowMapRegularLevelAttribution` |
| `cluster` | 是 | `VirtualShadowMapClusterLevelAttribution` |
| `candidateInstances` | 是 | `number` |
| `candidateClusters` | 是 | `number` |
| `rejectedByPageTest` | 是 | `number` |
| `uniqueClustersEmitted` | 是 | `number` |
| `clusterWindowPairs` | 是 | `number` |
| `copiedIndexBytes` | 是 | `number` |
| `actualDepthRasterDraws` | 是 | `number` |

### VirtualShadowMapLevelId

- **类型**: `type`
- **签名**: `type VirtualShadowMapLevelId = 'near' | 'middle' | 'outer'`

### VirtualShadowMapLevelSelectionContext

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapLevelSelectionContext { clipmapLevels; firstLevelExtent; middleLevelExtent; outerLevelExtent; shadowDistance; cameraPosition; cameraForward; clipmapOrigin, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clipmapLevels` | 是 | `VirtualShadowMapClipmapLevelCount` |
| `firstLevelExtent` | 是 | `number` |
| `middleLevelExtent` | 是 | `number` |
| `outerLevelExtent` | 是 | `number` |
| `shadowDistance` | 是 | `number` |
| `cameraPosition` | 是 | `readonly [number, number, number]` |
| `cameraForward` | 是 | `readonly [number, number, number]` |
| `clipmapOrigin` | 是 | `readonly [number, number, number]` |
| `baseLodBias` | 是 | `number` |
| `dynamicLodBias` | 是 | `number` |
| `effectiveLodBias` | 是 | `number` |

### VirtualShadowMapLevelSelectionPolicy

- **类型**: `type`
- **签名**: `type VirtualShadowMapLevelSelectionPolicy = | VirtualShadowMapDeclarativeLevelPolicy | ((context: VirtualShadowMapLevelSelectionContext) => VirtualShadowMapLevelSelectionThresholds)`

### VirtualShadowMapLevelSelectionThresholds

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapLevelSelectionThresholds { nearMaxDistance; middleMaxDistance; selectionOrigin?; distanceMetric? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nearMaxDistance` | 是 | `number` |
| `middleMaxDistance` | 是 | `number` |
| `selectionOrigin` | 否 | `readonly [number, number, number] \| undefined` |
| `distanceMetric` | 否 | `VirtualShadowMapDistanceMetric \| undefined` |

### VirtualShadowMapLevelSummary

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapLevelSummary { level; fullWidth; worldPerPage; worldPerTexel; pageDim; pageTableRowOffset; pageTableEntryOffset; deltaPageX, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `VirtualShadowMapLevelId` |
| `fullWidth` | 是 | `number` |
| `worldPerPage` | 是 | `number` |
| `worldPerTexel` | 是 | `number` |
| `pageDim` | 是 | `number` |
| `pageTableRowOffset` | 是 | `number` |
| `pageTableEntryOffset` | 是 | `number` |
| `deltaPageX` | 是 | `number` |
| `deltaPageY` | 是 | `number` |

### VirtualShadowMapLifecycleTelemetry

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapLifecycleTelemetry { poolAllocations; poolRetirements; pendingRetirements; retiringBufferBytes; deviceRecoveryResets; droppedLateReadbacks }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `poolAllocations` | 是 | `number` |
| `poolRetirements` | 是 | `number` |
| `pendingRetirements` | 是 | `number` |
| `retiringBufferBytes` | 是 | `number` |
| `deviceRecoveryResets` | 是 | `number` |
| `droppedLateReadbacks` | 是 | `number` |

### VirtualShadowMapOptions

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapOptions { enabled?; clipmapLevels?; maxPhysicalPages?; maxPoolBytes?; firstLevelExtent?; middleLevelExtent?; snapPages?; maxRasterWindows?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 否 | `boolean \| undefined` |
| `clipmapLevels` | 否 | `VirtualShadowMapClipmapLevelCount \| undefined` |
| `maxPhysicalPages` | 否 | `number \| undefined` |
| `maxPoolBytes` | 否 | `number \| undefined` |
| `firstLevelExtent` | 否 | `number \| undefined` |
| `middleLevelExtent` | 否 | `number \| undefined` |
| `snapPages` | 否 | `number \| undefined` |
| `maxRasterWindows` | 否 | `number \| undefined` |
| `maxWindowClusterIndices` | 否 | `number \| undefined` |
| `debugMode` | 否 | `VirtualShadowMapDebugMode \| undefined` |
| `attributionStats` | 否 | `boolean \| undefined` |
| `captureProjectedShadow` | 否 | `boolean \| undefined` |
| `disablePageRectBoundsConvergence` | 否 | `boolean \| undefined` |
| `levelSelectionPolicy` | 否 | `VirtualShadowMapLevelSelectionPolicy \| undefined` |
| `dynamicBudget` | 否 | `boolean \| VirtualShadowMapDynamicBudgetOptions \| undefined` |

### VirtualShadowMapOwnershipSnapshot

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapOwnershipSnapshot { frameIndex; committedSubmissionSerial; projectionGeneration; clipmapLevels; maxPhysicalPages; occupiedSlots; currentGenerationOccupiedSlots; staleGenerationOccupiedSlots, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameIndex` | 是 | `number` |
| `committedSubmissionSerial` | 是 | `number` |
| `projectionGeneration` | 是 | `number` |
| `clipmapLevels` | 是 | `VirtualShadowMapClipmapLevelCount` |
| `maxPhysicalPages` | 是 | `number` |
| `occupiedSlots` | 是 | `number` |
| `currentGenerationOccupiedSlots` | 是 | `number` |
| `staleGenerationOccupiedSlots` | 是 | `number` |
| `dirtyOccupiedSlots` | 是 | `number` |
| `mappedTableEntries` | 是 | `number` |
| `mappedFinePages` | 是 | `number` |
| `mappedNearPages` | 是 | `number` |
| `mappedMiddlePages` | 是 | `number` |
| `mappedOuterPages` | 是 | `number` |
| `writablePages` | 是 | `number` |
| `cacheHitPages` | 是 | `number` |
| `staleProjectionMappedPages` | 是 | `number` |
| `oldProjectionValidHits` | 是 | `number` |
| `bidirectionalOwnershipErrors` | 是 | `number` |

### VirtualShadowMapPageRectBounds

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapPageRectBounds { empty; minPageX; minPageY; maxPageX; maxPageY; tableMinPageY; tableMaxPageY; widthPages, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `empty` | 是 | `boolean` |
| `minPageX` | 是 | `number` |
| `minPageY` | 是 | `number` |
| `maxPageX` | 是 | `number` |
| `maxPageY` | 是 | `number` |
| `tableMinPageY` | 是 | `number` |
| `tableMaxPageY` | 是 | `number` |
| `widthPages` | 是 | `number` |
| `heightPages` | 是 | `number` |
| `areaPages` | 是 | `number` |

### VirtualShadowMapPixelAttributionSummary

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapPixelAttributionSummary { receiverPixels; resolvedPixels; unmappedPixels; outsideClipmapPixels; wantedByLevel; sampledByLevel; sampledShareByLevel; crossLevelReasons, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `receiverPixels` | 是 | `number` |
| `resolvedPixels` | 是 | `number` |
| `unmappedPixels` | 是 | `number` |
| `outsideClipmapPixels` | 是 | `number` |
| `wantedByLevel` | 是 | `{ readonly near: number; readonly middle: number; readonly outer: number; }` |
| `sampledByLevel` | 是 | `{ readonly near: number; readonly middle: number; readonly outer: number; }` |
| `sampledShareByLevel` | 是 | `{ readonly near: number; readonly middle: number; readonly outer: number; }` |
| `crossLevelReasons` | 是 | `{ readonly exactWanted: number; readonly outOfBounds: number; readonly centerPageMissing: number; r…` |
| `transitions` | 是 | `{ readonly nearToMiddle: number; readonly nearToOuter: number; readonly middleToOuter: number; }` |

### VirtualShadowMapProjectedPixelMeta

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapProjectedPixelMeta { isReceiver; resolved; visibility; contactShadow; wantedLevel; sampledLevel; crossLevelReason; centerCacheHit }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `isReceiver` | 是 | `boolean` |
| `resolved` | 是 | `boolean` |
| `visibility` | 是 | `number` |
| `contactShadow` | 是 | `number` |
| `wantedLevel` | 是 | `VirtualShadowMapLevelId \| null` |
| `sampledLevel` | 是 | `VirtualShadowMapLevelId \| null` |
| `crossLevelReason` | 是 | `VirtualShadowMapCrossLevelReason \| null` |
| `centerCacheHit` | 是 | `boolean` |

### VirtualShadowMapProjectedRoiSummary

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapProjectedRoiSummary { roi; totalRoiPixels; meanVisibility; cacheHitReceiverPixels }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `roi` | 是 | `{ readonly x: number; readonly y: number; readonly width: number; readonly height: number; }` |
| `totalRoiPixels` | 是 | `number` |
| `meanVisibility` | 是 | `number` |
| `cacheHitReceiverPixels` | 是 | `number` |

### VirtualShadowMapRegularLevelAttribution

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapRegularLevelAttribution { candidateInstances; rejectedByBounds; rejectedByPageTest; uniqueInstancesEmitted; instanceWindowPairs; windowChecks; unconvergedWindowChecks; copiedIndexBytes, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateInstances` | 是 | `number` |
| `rejectedByBounds` | 是 | `number` |
| `rejectedByPageTest` | 是 | `number` |
| `uniqueInstancesEmitted` | 是 | `number` |
| `instanceWindowPairs` | 是 | `number` |
| `windowChecks` | 是 | `number` |
| `unconvergedWindowChecks` | 是 | `number` |
| `copiedIndexBytes` | 是 | `number` |
| `duplicatedTriangles` | 是 | `number` |
| `actualDepthRasterDraws` | 是 | `number` |

### VirtualShadowMapSubmissionState

- **类型**: `type`
- **签名**: `type VirtualShadowMapSubmissionState = 'prepared' | 'committed' | 'discarded'`

### VirtualShadowMapTelemetryState

- **类型**: `type`
- **签名**: `type VirtualShadowMapTelemetryState = 'disabled' | 'enabled-unattributed' | 'attributing'`

### VirtualShadowMapWebGpuSubmitTradeoff

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapWebGpuSubmitTradeoff { indirectDrawCommandCount; nonEmptyClusterIndirectDrawCount; copiedIndices; currentCopiedIndexBytes; currentRasterStorageBindings; distinctVertexIndicesLowerBound; hypotheticalNonIndexedVertexInvocations; hypotheticalClusterRecordBytes, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `indirectDrawCommandCount` | 是 | `number` |
| `nonEmptyClusterIndirectDrawCount` | 是 | `number` |
| `copiedIndices` | 是 | `number` |
| `currentCopiedIndexBytes` | 是 | `number` |
| `currentRasterStorageBindings` | 是 | `number` |
| `distinctVertexIndicesLowerBound` | 是 | `number \| null` |
| `hypotheticalNonIndexedVertexInvocations` | 是 | `number` |
| `hypotheticalClusterRecordBytes` | 是 | `number` |
| `hypotheticalExtraVertexStorageBindings` | 是 | `number` |
| `actualDepthWriteCount` | 是 | `null` |

### VirtualShadowMapWindowAttribution

- **类型**: `interface`
- **签名**: `interface VirtualShadowMapWindowAttribution { windowIndex; level; originPageX; originPageY; levelOriginPageY; writablePageBounds; writablePageCount; regularInstancesEmitted, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `windowIndex` | 是 | `number` |
| `level` | 是 | `VirtualShadowMapLevelId` |
| `originPageX` | 是 | `number` |
| `originPageY` | 是 | `number` |
| `levelOriginPageY` | 是 | `number` |
| `writablePageBounds` | 是 | `VirtualShadowMapPageRectBounds` |
| `writablePageCount` | 是 | `number` |
| `regularInstancesEmitted` | 是 | `number` |
| `clusterInstancesEmitted` | 是 | `number` |
| `copiedIndices` | 是 | `number` |
| `copiedIndexBytes` | 是 | `number` |
| `copiedTriangles` | 是 | `number` |
| `rolledBackByOverflow` | 是 | `boolean` |

### VISIBILITY_BIN_META_BYTES

- **类型**: `const`
- **签名**: `16`

### VISIBILITY_BINNING_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `32`

### VISIBILITY_DRAW_ROW_BYTES

- **类型**: `const`
- **签名**: `16`

### VISIBILITY_DRAW_ROW_WORDS

- **类型**: `const`
- **签名**: `4`

### VISIBILITY_INDEX_KIND_NONE

- **类型**: `const`
- **签名**: `0`

### VISIBILITY_INDEX_KIND_UINT16

- **类型**: `const`
- **签名**: `1`

### VISIBILITY_INDEX_KIND_UINT32

- **类型**: `const`
- **签名**: `2`

### VISIBILITY_INDIRECT_ARGS_STRIDE_BYTES

- **类型**: `const`
- **签名**: `16`

### VISIBILITY_LAYOUT_BASE_MASK

- **类型**: `const`
- **签名**: `255`
- **说明**: Optional bit flags packed above the 8-bit canonical vertex layout ID in `MeshSlice.layoutId`.

### VISIBILITY_LAYOUT_EXTRA_UV_MASK_SHIFT

- **类型**: `const`
- **签名**: `16`

### VISIBILITY_LAYOUT_FLAG_LEGACY_SPLIT_STREAMS

- **类型**: `const`
- **签名**: `512`

### VISIBILITY_LAYOUT_FLAG_SEPARATE_COLOR_STREAM

- **类型**: `const`
- **签名**: `256`

### VISIBILITY_MESH_SLICE_BYTES

- **类型**: `const`
- **签名**: `32`

### VISIBILITY_MESH_SLICE_WORDS

- **类型**: `const`
- **签名**: `8`

### VISIBILITY_RASTER_MANUAL_INDEX_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VISIBILITY_RASTER_PRIMITIVE_INDEX_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VISIBILITY_SHADE_BINDING_BIN_META

- **类型**: `const`
- **签名**: `4`

### VISIBILITY_SHADE_BINDING_DRAW_ROWS

- **类型**: `const`
- **签名**: `6`

### VISIBILITY_SHADE_BINDING_HIT_TEXTURE

- **类型**: `const`
- **签名**: `3`

### VISIBILITY_SHADE_BINDING_INDEX_WORDS

- **类型**: `const`
- **签名**: `10`

### VISIBILITY_SHADE_BINDING_MATERIAL_BASE

- **类型**: `const`
- **签名**: `16`

### VISIBILITY_SHADE_BINDING_MATERIAL_UNIFORM

- **类型**: `const`
- **签名**: `2`

### VISIBILITY_SHADE_BINDING_MESH_SLICES

- **类型**: `const`
- **签名**: `7`

### VISIBILITY_SHADE_BINDING_OUT_GBUFFER_A

- **类型**: `const`
- **签名**: `12`

### VISIBILITY_SHADE_BINDING_OUT_GBUFFER_B

- **类型**: `const`
- **签名**: `13`

### VISIBILITY_SHADE_BINDING_OUT_GBUFFER_C

- **类型**: `const`
- **签名**: `14`

### VISIBILITY_SHADE_BINDING_OUT_GBUFFER_D

- **类型**: `const`
- **签名**: `15`

### VISIBILITY_SHADE_BINDING_OUT_HDR

- **类型**: `const`
- **签名**: `11`

### VISIBILITY_SHADE_BINDING_SCENE_OBJECTS

- **类型**: `const`
- **签名**: `8`

### VISIBILITY_SHADE_BINDING_SHADE_UNIFORM

- **类型**: `const`
- **签名**: `1`

### VISIBILITY_SHADE_BINDING_VERTEX_WORDS

- **类型**: `const`
- **签名**: `9`

### VISIBILITY_SHADE_BINDING_VIEW_UNIFORM

- **类型**: `const`
- **签名**: `0`

### VISIBILITY_SHADE_BINDING_WORK_ITEMS

- **类型**: `const`
- **签名**: `5`

### VISIBILITY_SHADE_DEFAULT_ENTRY_POINT

- **类型**: `const`
- **签名**: `"cs_shade_compact_gbuffer"`

### VISIBILITY_SHADE_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `32`

### VISIBILITY_SHADE_WORKGROUP_SIZE

- **类型**: `const`
- **签名**: `64`

### VisibilityBinGeometryPageSet

- **类型**: `interface`
- **签名**: `interface VisibilityBinGeometryPageSet { vertexPageId; indexPageId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexPageId` | 是 | `string \| number` |
| `indexPageId` | 是 | `string \| number \| null` |

### VisibilityBinningUniformInput

- **类型**: `interface`
- **签名**: `interface VisibilityBinningUniformInput { viewOriginX; viewOriginY; viewWidth; viewHeight; binCount; maxWorkgroupsPerDim; totalPixels }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewOriginX` | 是 | `number` |
| `viewOriginY` | 是 | `number` |
| `viewWidth` | 是 | `number` |
| `viewHeight` | 是 | `number` |
| `binCount` | 是 | `number` |
| `maxWorkgroupsPerDim` | 是 | `number` |
| `totalPixels` | 是 | `number` |

### VisibilityBinSamplerBinding

- **类型**: `interface`
- **签名**: `interface VisibilityBinSamplerBinding { binding; samplerId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `binding` | 是 | `number` |
| `samplerId` | 是 | `string \| number` |

### VisibilityBinTextureBinding

- **类型**: `interface`
- **签名**: `interface VisibilityBinTextureBinding { binding; textureViewId; aspect? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `binding` | 是 | `number` |
| `textureViewId` | 是 | `string \| number` |
| `aspect` | 否 | `string \| undefined` |

### VisibilityBinUniformBinding

- **类型**: `interface`
- **签名**: `interface VisibilityBinUniformBinding { bufferId; byteOffset; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bufferId` | 是 | `string \| number` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |

### VisibilityBufferActualLimits

- **类型**: `interface`
- **签名**: `interface VisibilityBufferActualLimits { supportsCompute; supportsPrimitiveIndex; storageTextures; storageBuffers; sampledTextures; samplers; uniformBuffers; maxWorkgroupsPerDimension, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `supportsCompute` | 是 | `boolean` |
| `supportsPrimitiveIndex` | 是 | `boolean` |
| `storageTextures` | 是 | `number` |
| `storageBuffers` | 是 | `number` |
| `sampledTextures` | 是 | `number` |
| `samplers` | 是 | `number` |
| `uniformBuffers` | 是 | `number` |
| `maxWorkgroupsPerDimension` | 是 | `number` |
| `maxStorageBufferBindingSize` | 是 | `number` |
| `maxBufferSize` | 是 | `number` |

### VisibilityBufferController

- **类型**: `class`
- **签名**: `class VisibilityBufferController { setMaxCachedSurfaceShadePrograms(), hasWorkingGpuBuffers(), hasRetainedState(), prepareQueueSets(), beginBatch(), endBatch(), retireBuffer(), flushRetiredBuffers() }`

### VisibilityBufferFailureStage

- **类型**: `type`
- **签名**: `type VisibilityBufferFailureStage = | 'view-admission' | 'draw-admission' | 'material-eligibility' | 'capacity-validation' | 'shader-compilation'`

### VisibilityBufferFallbackTrigger

- **类型**: `interface`
- **签名**: `interface VisibilityBufferFallbackTrigger { objectId; sceneRow; meshId; submeshIndex; materialId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `objectId` | 是 | `number` |
| `sceneRow` | 是 | `number` |
| `meshId` | 是 | `MeshId` |
| `submeshIndex` | 是 | `number` |
| `materialId` | 是 | `MaterialId` |

### VisibilityBufferFrameDiagnostics

- **类型**: `interface`
- **签名**: `interface VisibilityBufferFrameDiagnostics { view; requested; active; selectedPipeline; shadeMode; rasterMode; firstFailingStage?; reason?, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `string` |
| `requested` | 是 | `boolean` |
| `active` | 是 | `boolean` |
| `selectedPipeline` | 是 | `'visibility-buffer' \| 'standard-deferred' \| 'forward'` |
| `shadeMode` | 是 | `VisibilityBufferShadeMode` |
| `rasterMode` | 是 | `VisibilityBufferRasterMode` |
| `firstFailingStage` | 否 | `VisibilityBufferFailureStage \| undefined` |
| `reason` | 否 | `string \| undefined` |
| `detail` | 否 | `string \| undefined` |
| `rejection` | 否 | `VisibilityMaterialRejection \| undefined` |
| `trigger` | 否 | `VisibilityBufferFallbackTrigger \| undefined` |
| `requiredLimits` | 是 | `VisibilityBufferRequiredLimits` |
| `actualLimits` | 是 | `VisibilityBufferActualLimits` |
| `drawRowCount` | 是 | `number` |
| `meshSliceCount` | 是 | `number` |
| `shaderProgramCount` | 是 | `number` |
| `bindingComboCount` | 是 | `number` |
| `pageComboCount` | 是 | `number` |
| `finalBinCount` | 是 | `number` |
| `wgslBuildCount` | 是 | `number` |
| `peakMeshRetiringBytes` | 是 | `number` |

### VisibilityBufferInspectionBuffers

- **类型**: `interface`
- **签名**: `interface VisibilityBufferInspectionBuffers { width; height; binCount; drawRowCount; meshSliceCount; countBuffer; cursorBuffer; stateBuffer, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `binCount` | 是 | `number` |
| `drawRowCount` | 是 | `number` |
| `meshSliceCount` | 是 | `number` |
| `countBuffer` | 是 | `BufferId` |
| `cursorBuffer` | 是 | `BufferId` |
| `stateBuffer` | 是 | `BufferId` |
| `binMetaBuffer` | 是 | `BufferId` |
| `indirectArgsBuffer` | 是 | `BufferId` |
| `workBuffer` | 是 | `BufferId` |
| `drawRowsBuffer` | 是 | `BufferId` |
| `meshSlicesBuffer` | 是 | `BufferId` |

### VisibilityBufferRasterMode

- **类型**: `type`
- **签名**: `type VisibilityBufferRasterMode = 'primitive-index' | 'manual-index' | 'none'`

### VisibilityBufferRequiredLimits

- **类型**: `interface`
- **签名**: `interface VisibilityBufferRequiredLimits { maxWorkgroupsPerDimension; workBufferBytes; binBufferBytes; drawRowBufferBytes; meshSliceBufferBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxWorkgroupsPerDimension` | 是 | `number` |
| `workBufferBytes` | 是 | `number` |
| `binBufferBytes` | 是 | `number` |
| `drawRowBufferBytes` | 是 | `number` |
| `meshSliceBufferBytes` | 是 | `number` |

### VisibilityBufferShadeMode

- **类型**: `type`
- **签名**: `type VisibilityBufferShadeMode = 'surface' | 'fixed-value'`

### VisibilityCapacityValidationInput

- **类型**: `interface`
- **签名**: `interface VisibilityCapacityValidationInput { width; height; binCount; drawRowCount; meshSliceCount; requiredStageLimits; actualLimits }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `binCount` | 是 | `number` |
| `drawRowCount` | 是 | `number` |
| `meshSliceCount` | 是 | `number` |
| `requiredStageLimits` | 是 | `VisibilityRequiredStageLimits` |
| `actualLimits` | 是 | `VisibilityBufferActualLimits` |

### VisibilityCapacityValidationResult

- **类型**: `interface`
- **签名**: `interface VisibilityCapacityValidationResult { ok; reason?; detail?; pixelCount; maxGroups; maxGx; maxGy; requiredLimits }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `boolean` |
| `reason` | 否 | `string \| undefined` |
| `detail` | 否 | `string \| undefined` |
| `pixelCount` | 是 | `number` |
| `maxGroups` | 是 | `number` |
| `maxGx` | 是 | `number` |
| `maxGy` | 是 | `number` |
| `requiredLimits` | 是 | `VisibilityBufferRequiredLimits` |

### VisibilityCustomSurfaceExtraSpec

- **类型**: `interface`
- **签名**: `interface VisibilityCustomSurfaceExtraSpec { surfaceModuleWgsl; extraBindings?; forceTier0Layout?; extraParamVec4Count? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surfaceModuleWgsl` | 是 | `string` |
| `extraBindings` | 否 | `readonly CompactShadeBindingEntry[] \| undefined` |
| `forceTier0Layout` | 否 | `boolean \| undefined` |
| `extraParamVec4Count` | 否 | `number \| undefined` |

### VisibilityDerivativePolicy

- **类型**: `type`
- **签名**: `type VisibilityDerivativePolicy = | 'analytic-pixel' | 'analytic-traceable-uv' | 'explicit-grad-only'`

### VisibilityDrawRow

- **类型**: `interface`
- **签名**: `interface VisibilityDrawRow { bin; meshSlice; instanceRow; materialRow }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bin` | 是 | `number` |
| `meshSlice` | 是 | `number` |
| `instanceRow` | 是 | `number` |
| `materialRow` | 是 | `number` |

### VisibilityIndexKind

- **类型**: `type`
- **签名**: `type VisibilityIndexKind = | typeof VISIBILITY_INDEX_KIND_NONE | typeof VISIBILITY_INDEX_KIND_UINT16 | typeof VISIBILITY_INDEX_KIND_UINT32`

### VisibilityMaterialEligibilityInput

- **类型**: `interface`
- **签名**: `interface VisibilityMaterialEligibilityInput { transparent?; additive?; multiplicativeBlend?; premultipliedAlpha?; blendMode?; unlit?; forwardOnlyInDeferred?; hasMorphTargets?, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `transparent` | 否 | `boolean \| undefined` |
| `additive` | 否 | `boolean \| undefined` |
| `multiplicativeBlend` | 否 | `boolean \| undefined` |
| `premultipliedAlpha` | 否 | `boolean \| undefined` |
| `blendMode` | 否 | `string \| undefined` |
| `unlit` | 否 | `boolean \| undefined` |
| `forwardOnlyInDeferred` | 否 | `boolean \| undefined` |
| `hasMorphTargets` | 否 | `boolean \| undefined` |
| `includeIndexBuffer` | 否 | `boolean \| undefined` |
| `depthWrite` | 否 | `boolean \| undefined` |
| `depthTest` | 否 | `boolean \| undefined` |
| `depthCompare` | 否 | `GPUCompareFunction \| undefined` |
| `stencilRef` | 否 | `number \| undefined` |
| `customFragmentWgsl` | 否 | `string \| undefined` |
| `customEntryPoint` | 否 | `string \| undefined` |
| `view` | 否 | `VisibilityViewEligibilityContext \| undefined` |

### VisibilityMaterialEligibilityResult

- **类型**: `type`
- **签名**: `type VisibilityMaterialEligibilityResult = | { readonly eligible: true; readonly tier: 0 | 1; readonly derivativePolicy: VisibilityDerivativePolicy; readonly loweredSurfaceModuleWgsl?: string | undef…`

### VisibilityMaterialRejection

- **类型**: `type`
- **签名**: `type VisibilityMaterialRejection = | { readonly code: 'alpha-masked-or-discard'; readonly source: | 'alpha-mode' | 'alpha-hash' | 'alpha-to-coverage' | 'clipping-planes' | 'wgsl-discard'; readonly de…`

### VisibilityMeshLayoutPackOptions

- **类型**: `interface`
- **签名**: `interface VisibilityMeshLayoutPackOptions { baseLayoutId; hasSeparateColorStream?; legacySplitStreams?; extraUvChannelMask? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseLayoutId` | 是 | `number` |
| `hasSeparateColorStream` | 否 | `boolean \| undefined` |
| `legacySplitStreams` | 否 | `boolean \| undefined` |
| `extraUvChannelMask` | 否 | `number \| undefined` |

### VisibilityMeshSlice

- **类型**: `interface`
- **签名**: `interface VisibilityMeshSlice { vertexByteBase; vertexStride; vertexCount; indexByteBase; indexCount; indexKind; baseVertex; layoutId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexByteBase` | 是 | `number` |
| `vertexStride` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `indexByteBase` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `indexKind` | 是 | `VisibilityIndexKind` |
| `baseVertex` | 是 | `number` |
| `layoutId` | 是 | `number` |

### VisibilityPrepareViewInput

- **类型**: `interface`
- **签名**: `interface VisibilityPrepareViewInput { viewName?; requested; shadeMode?; forceManualIndexRaster?; deferredPath; compactGbuffer; compactGbufferChannels; hasTemporalAttachment, … (+24) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewName` | 否 | `string \| undefined` |
| `requested` | 是 | `boolean` |
| `shadeMode` | 否 | `VisibilityBufferShadeMode \| undefined` |
| `forceManualIndexRaster` | 否 | `boolean \| undefined` |
| `deferredPath` | 是 | `boolean` |
| `compactGbuffer` | 是 | `boolean` |
| `compactGbufferChannels` | 是 | `boolean` |
| `hasTemporalAttachment` | 是 | `boolean` |
| `hasSubsurfaceAttachment` | 是 | `boolean` |
| `hasVisibleSurfaceAttachment` | 是 | `boolean` |
| `sampleCount` | 是 | `number` |
| `multiView` | 是 | `boolean` |
| `hasStencil` | 是 | `boolean` |
| `velocityPrimedMainDepth` | 是 | `boolean` |
| `twoPhaseOcclusion` | 是 | `boolean` |
| `hasForwardOnlyDeferred` | 是 | `boolean` |
| `unfoggedOpaque` | 是 | `boolean` |
| `hdrFormat` | 是 | `GPUTextureFormat` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `viewport` | 否 | `readonly [number, number, number, number] \| undefined` |
| `layerMask` | 是 | `number` |
| `viewProj` | 是 | `Float32Array` |
| `customDeferredQueueSet` | 是 | `ReadonlySet<number>` |
| `excludedNonDeferredQueueSet` | 是 | `ReadonlySet<number>` |
| `rowToObjectId` | 是 | `ArrayLike<number> \| undefined` |
| `resolveObject` | 是 | `(objectId: number) => DirectRowIndirectObjectInfo \| undefined` |
| `meshesById` | 是 | `ReadonlyMap<MeshId, CachedMeshRecord>` |
| `materialsByKey` | 是 | `ReadonlyMap<KernelResourceKey, CachedMaterialRecord>` |
| `materialMetaById` | 是 | `ReadonlyMap<MaterialId, DirectRowIndirectMaterialMeta>` |
| `customShaders` | 是 | `ReadonlyMap<KernelResourceKey, CachedCustomShaderRecord>` |
| `clusterLodPlan` | 否 | `ClusterLodPreparedViewPlan \| undefined` |

### VisibilityRejectionCode

- **类型**: `type`
- **签名**: `type VisibilityRejectionCode = VisibilityMaterialRejection['code']`

### VisibilityRequiredStageLimits

- **类型**: `interface`
- **签名**: `interface VisibilityRequiredStageLimits { storageTextures; storageBuffers; sampledTextures; samplers; uniformBuffers }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `storageTextures` | 是 | `number` |
| `storageBuffers` | 是 | `number` |
| `sampledTextures` | 是 | `number` |
| `samplers` | 是 | `number` |
| `uniformBuffers` | 是 | `number` |

### VisibilityShadeDeviceLimits

- **类型**: `interface`
- **签名**: `interface VisibilityShadeDeviceLimits { maxStorageTexturesPerShaderStage?; maxStorageBuffersPerShaderStage?; maxSampledTexturesPerShaderStage?; maxSamplersPerShaderStage?; maxUniformBuffersPerShaderStage? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxStorageTexturesPerShaderStage` | 否 | `number \| undefined` |
| `maxStorageBuffersPerShaderStage` | 否 | `number \| undefined` |
| `maxSampledTexturesPerShaderStage` | 否 | `number \| undefined` |
| `maxSamplersPerShaderStage` | 否 | `number \| undefined` |
| `maxUniformBuffersPerShaderStage` | 否 | `number \| undefined` |

### VisibilityShadeUniformInput

- **类型**: `interface`
- **签名**: `interface VisibilityShadeUniformInput { binIndex; workWidth; viewportOriginX?; viewportOriginY?; viewportWidth; viewportHeight; frontFace?; flags? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `binIndex` | 是 | `number` |
| `workWidth` | 是 | `number` |
| `viewportOriginX` | 否 | `number \| undefined` |
| `viewportOriginY` | 否 | `number \| undefined` |
| `viewportWidth` | 是 | `number` |
| `viewportHeight` | 是 | `number` |
| `frontFace` | 否 | `'ccw' \| 'cw' \| undefined` |
| `flags` | 否 | `number \| undefined` |

### VisibilityShadingBinKey

- **类型**: `interface`
- **签名**: `interface VisibilityShadingBinKey { computeProgramId; computeProgramVersion; compileConstants; bindGroupLayoutKey; textureBindings; samplerBindings; uniformBinding; materialParamVersion, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `computeProgramId` | 是 | `string \| number` |
| `computeProgramVersion` | 是 | `number` |
| `compileConstants` | 是 | `readonly (readonly [string, number \| boolean])[]` |
| `bindGroupLayoutKey` | 是 | `string \| number` |
| `textureBindings` | 是 | `readonly VisibilityBinTextureBinding[]` |
| `samplerBindings` | 是 | `readonly VisibilityBinSamplerBinding[]` |
| `uniformBinding` | 是 | `VisibilityBinUniformBinding` |
| `materialParamVersion` | 是 | `number` |
| `geometryPages` | 是 | `VisibilityBinGeometryPageSet` |
| `outputLayoutKey` | 是 | `string` |
| `derivativePolicy` | 是 | `VisibilityDerivativePolicy` |

### VisibilityShadingBinRecord

- **类型**: `interface`
- **签名**: `interface VisibilityShadingBinRecord { binIndex; hash; key; drawCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `binIndex` | 是 | `number` |
| `hash` | 是 | `number` |
| `key` | 是 | `VisibilityShadingBinKey` |
| `drawCount` | 是 | `number` |

### VisibilityShadingBinSummary

- **类型**: `interface`
- **签名**: `interface VisibilityShadingBinSummary { shaderProgramCount; bindingComboCount; pageComboCount; finalBinCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shaderProgramCount` | 是 | `number` |
| `bindingComboCount` | 是 | `number` |
| `pageComboCount` | 是 | `number` |
| `finalBinCount` | 是 | `number` |

### VisibilityShadingBinTable

- **类型**: `class`
- **签名**: `class VisibilityShadingBinTable { clear(), find(), getOrAssign(), incrementDrawCount(), summarize() }`
- **说明**: Per-view dense `ShadingBin` registry (`0..B-1`).

### VisibilitySurfaceReconstructionWgslOptions

- **类型**: `interface`
- **签名**: `interface VisibilitySurfaceReconstructionWgslOptions { includeIndexBuffer?; includeTier1UvHelpers?; includeTriplanarHelpers? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `includeIndexBuffer` | 否 | `boolean \| undefined` |
| `includeTier1UvHelpers` | 否 | `boolean \| undefined` |
| `includeTriplanarHelpers` | 否 | `boolean \| undefined` |

### VisibilityViewEligibilityContext

- **类型**: `interface`
- **签名**: `interface VisibilityViewEligibilityContext { compactGbuffer?; compactChannels?; withTemporal?; sampleCount?; viewCount?; extraAttachmentCount?; deviceLimits? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `compactGbuffer` | 否 | `boolean \| undefined` |
| `compactChannels` | 否 | `boolean \| undefined` |
| `withTemporal` | 否 | `boolean \| undefined` |
| `sampleCount` | 否 | `number \| undefined` |
| `viewCount` | 否 | `number \| undefined` |
| `extraAttachmentCount` | 否 | `number \| undefined` |
| `deviceLimits` | 否 | `VisibilityShadeDeviceLimits \| undefined` |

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

### VSM_ALLOCATE_PAGES_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_CLEAR_DIRTY_SLOTS_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_CLUSTER_CULL_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `32`
- **说明**: 32-byte per-cluster-batch window culling uniform (`8` words).

### VSM_CLUSTER_WIN_COUNTERS_HEADER_WORDS

- **类型**: `const`
- **签名**: `40`

### VSM_CLUSTER_WIN_COUNTERS_SLOT_WORDS

- **类型**: `const`
- **签名**: `3`

### VSM_COARSE_DIM

- **类型**: `const`
- **签名**: `16`
- **说明**: Maximum page dimension of the outer coverage level (`16` pages wide).

### VSM_COPY_PROJECTED_SHADOW_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_COUNTER_ACTIVE_WINDOWS

- **类型**: `const`
- **签名**: `11`

### VSM_COUNTER_ALLOCATED_PAGES

- **类型**: `const`
- **签名**: `2`

### VSM_COUNTER_BIDIRECTIONAL_ERRORS

- **类型**: `const`
- **签名**: `26`

### VSM_COUNTER_CLUSTER_DUP_TRIANGLES

- **类型**: `const`
- **签名**: `20`

### VSM_COUNTER_CLUSTER_DUP_VERTICES

- **类型**: `const`
- **签名**: `19`

### VSM_COUNTER_CLUSTER_INPUT

- **类型**: `const`
- **签名**: `17`

### VSM_COUNTER_CLUSTER_MIDDLE_ACTUAL_DRAWS

- **类型**: `const`
- **签名**: `96`

### VSM_COUNTER_CLUSTER_MIDDLE_CANDIDATES

- **类型**: `const`
- **签名**: `88`

### VSM_COUNTER_CLUSTER_MIDDLE_COPIED_INDICES

- **类型**: `const`
- **签名**: `93`

### VSM_COUNTER_CLUSTER_MIDDLE_REJECTED_BOUNDS

- **类型**: `const`
- **签名**: `89`

### VSM_COUNTER_CLUSTER_MIDDLE_REJECTED_PAGE_TEST

- **类型**: `const`
- **签名**: `90`

### VSM_COUNTER_CLUSTER_MIDDLE_UNIQUE_EMITTED

- **类型**: `const`
- **签名**: `91`

### VSM_COUNTER_CLUSTER_MIDDLE_UNIQUE_TRIANGLES

- **类型**: `const`
- **签名**: `94`

### VSM_COUNTER_CLUSTER_MIDDLE_WINDOW_CHECKS

- **类型**: `const`
- **签名**: `95`

### VSM_COUNTER_CLUSTER_MIDDLE_WINDOW_PAIRS

- **类型**: `const`
- **签名**: `92`

### VSM_COUNTER_CLUSTER_NEAR_ACTUAL_DRAWS

- **类型**: `const`
- **签名**: `69`

### VSM_COUNTER_CLUSTER_NEAR_CANDIDATES

- **类型**: `const`
- **签名**: `53`

### VSM_COUNTER_CLUSTER_NEAR_COPIED_INDICES

- **类型**: `const`
- **签名**: `63`

### VSM_COUNTER_CLUSTER_NEAR_REJECTED_BOUNDS

- **类型**: `const`
- **签名**: `55`

### VSM_COUNTER_CLUSTER_NEAR_REJECTED_PAGE_TEST

- **类型**: `const`
- **签名**: `57`

### VSM_COUNTER_CLUSTER_NEAR_UNIQUE_EMITTED

- **类型**: `const`
- **签名**: `59`

### VSM_COUNTER_CLUSTER_NEAR_UNIQUE_TRIANGLES

- **类型**: `const`
- **签名**: `65`

### VSM_COUNTER_CLUSTER_NEAR_WINDOW_CHECKS

- **类型**: `const`
- **签名**: `67`

### VSM_COUNTER_CLUSTER_NEAR_WINDOW_PAIRS

- **类型**: `const`
- **签名**: `61`

### VSM_COUNTER_CLUSTER_OUTER_ACTUAL_DRAWS

- **类型**: `const`
- **签名**: `70`

### VSM_COUNTER_CLUSTER_OUTER_CANDIDATES

- **类型**: `const`
- **签名**: `54`

### VSM_COUNTER_CLUSTER_OUTER_COPIED_INDICES

- **类型**: `const`
- **签名**: `64`

### VSM_COUNTER_CLUSTER_OUTER_REJECTED_BOUNDS

- **类型**: `const`
- **签名**: `56`

### VSM_COUNTER_CLUSTER_OUTER_REJECTED_PAGE_TEST

- **类型**: `const`
- **签名**: `58`

### VSM_COUNTER_CLUSTER_OUTER_UNIQUE_EMITTED

- **类型**: `const`
- **签名**: `60`

### VSM_COUNTER_CLUSTER_OUTER_UNIQUE_TRIANGLES

- **类型**: `const`
- **签名**: `66`

### VSM_COUNTER_CLUSTER_OUTER_WINDOW_CHECKS

- **类型**: `const`
- **签名**: `68`

### VSM_COUNTER_CLUSTER_OUTER_WINDOW_PAIRS

- **类型**: `const`
- **签名**: `62`

### VSM_COUNTER_CLUSTER_OUTPUT

- **类型**: `const`
- **签名**: `18`

### VSM_COUNTER_CLUSTER_WINDOW_OVERFLOW

- **类型**: `const`
- **签名**: `21`

### VSM_COUNTER_COARSE_SAMPLED_PIXELS

- **类型**: `const`
- **签名**: `27`

### VSM_COUNTER_DIRTY_SLOTS_TO_CLEAR

- **类型**: `const`
- **签名**: `7`

### VSM_COUNTER_EMPTY_SLOTS

- **类型**: `const`
- **签名**: `8`

### VSM_COUNTER_EVICTABLE_SLOTS

- **类型**: `const`
- **签名**: `9`

### VSM_COUNTER_EVICTED_PAGES

- **类型**: `const`
- **签名**: `5`

### VSM_COUNTER_FALLBACK_MISSING_PIXELS

- **类型**: `const`
- **签名**: `25`

### VSM_COUNTER_FALLBACK_OUTSIDE_PIXELS

- **类型**: `const`
- **签名**: `24`

### VSM_COUNTER_HIT_PAGES

- **类型**: `const`
- **签名**: `1`

### VSM_COUNTER_INDEX_OVERFLOW_ROLLBACK_PAGES

- **类型**: `const`
- **签名**: `114`

### VSM_COUNTER_INVALIDATED_REDRAW_PAGES

- **类型**: `const`
- **签名**: `3`

### VSM_COUNTER_MIDDLE_ACTIVE_WINDOWS

- **类型**: `const`
- **签名**: `77`

### VSM_COUNTER_MIDDLE_ALLOCATED_PAGES

- **类型**: `const`
- **签名**: `75`

### VSM_COUNTER_MIDDLE_HIT_PAGES

- **类型**: `const`
- **签名**: `74`

### VSM_COUNTER_MIDDLE_INDEX_ROLLBACK_PAGES

- **类型**: `const`
- **签名**: `122`

### VSM_COUNTER_MIDDLE_INVALIDATED_REDRAW_PAGES

- **类型**: `const`
- **签名**: `76`

### VSM_COUNTER_MIDDLE_MISSING_PAGES

- **类型**: `const`
- **签名**: `80`

### VSM_COUNTER_MIDDLE_OVERFLOW_WINDOWS

- **类型**: `const`
- **签名**: `78`

### VSM_COUNTER_MIDDLE_POOL_SHORTAGE_PAGES

- **类型**: `const`
- **签名**: `116`

### VSM_COUNTER_MIDDLE_REQUESTED_PAGES

- **类型**: `const`
- **签名**: `73`

### VSM_COUNTER_MIDDLE_WINDOW_ROLLBACK_PAGES

- **类型**: `const`
- **签名**: `119`

### VSM_COUNTER_MISSING_PAGES

- **类型**: `const`
- **签名**: `6`

### VSM_COUNTER_MISSING_REQUESTS

- **类型**: `const`
- **签名**: `10`

### VSM_COUNTER_NEAR_ACTIVE_WINDOWS

- **类型**: `const`
- **签名**: `36`

### VSM_COUNTER_NEAR_ALLOCATED_PAGES

- **类型**: `const`
- **签名**: `32`

### VSM_COUNTER_NEAR_HIT_PAGES

- **类型**: `const`
- **签名**: `30`

### VSM_COUNTER_NEAR_INDEX_ROLLBACK_PAGES

- **类型**: `const`
- **签名**: `121`

### VSM_COUNTER_NEAR_INVALIDATED_REDRAW_PAGES

- **类型**: `const`
- **签名**: `34`

### VSM_COUNTER_NEAR_MISSING_PAGES

- **类型**: `const`
- **签名**: `79`

### VSM_COUNTER_NEAR_OVERFLOW_WINDOWS

- **类型**: `const`
- **签名**: `38`

### VSM_COUNTER_NEAR_POOL_SHORTAGE_PAGES

- **类型**: `const`
- **签名**: `115`

### VSM_COUNTER_NEAR_REQUESTED_PAGES

- **类型**: `const`
- **签名**: `28`

### VSM_COUNTER_NEAR_WINDOW_ROLLBACK_PAGES

- **类型**: `const`
- **签名**: `118`

### VSM_COUNTER_OUTER_ACTIVE_WINDOWS

- **类型**: `const`
- **签名**: `37`

### VSM_COUNTER_OUTER_ALLOCATED_PAGES

- **类型**: `const`
- **签名**: `33`

### VSM_COUNTER_OUTER_HIT_PAGES

- **类型**: `const`
- **签名**: `31`

### VSM_COUNTER_OUTER_INDEX_ROLLBACK_PAGES

- **类型**: `const`
- **签名**: `123`

### VSM_COUNTER_OUTER_INVALIDATED_REDRAW_PAGES

- **类型**: `const`
- **签名**: `35`

### VSM_COUNTER_OUTER_MISSING_PAGES

- **类型**: `const`
- **签名**: `81`

### VSM_COUNTER_OUTER_OVERFLOW_WINDOWS

- **类型**: `const`
- **签名**: `39`

### VSM_COUNTER_OUTER_POOL_SHORTAGE_PAGES

- **类型**: `const`
- **签名**: `117`

### VSM_COUNTER_OUTER_REQUESTED_PAGES

- **类型**: `const`
- **签名**: `29`

### VSM_COUNTER_OUTER_WINDOW_ROLLBACK_PAGES

- **类型**: `const`
- **签名**: `120`

### VSM_COUNTER_POOL_SHORTAGE_PAGES

- **类型**: `const`
- **签名**: `112`

### VSM_COUNTER_REASON_CENTER_MISSING_PIXELS

- **类型**: `const`
- **签名**: `105`

### VSM_COUNTER_REASON_EXACT_WANTED_PIXELS

- **类型**: `const`
- **签名**: `103`

### VSM_COUNTER_REASON_NEIGHBOR_INCOMPLETE_PIXELS

- **类型**: `const`
- **签名**: `106`

### VSM_COUNTER_REASON_OUT_OF_BOUNDS_PIXELS

- **类型**: `const`
- **签名**: `104`

### VSM_COUNTER_REASON_UNMAPPED_CENTER_PIXELS

- **类型**: `const`
- **签名**: `107`

### VSM_COUNTER_REASON_UNMAPPED_NEIGHBOR_PIXELS

- **类型**: `const`
- **签名**: `108`

### VSM_COUNTER_RECEIVER_PIXELS

- **类型**: `const`
- **签名**: `22`

### VSM_COUNTER_REGULAR_ACTUAL_DRAWS

- **类型**: `const`
- **签名**: `52`

### VSM_COUNTER_REGULAR_CASTER_INPUT

- **类型**: `const`
- **签名**: `13`

### VSM_COUNTER_REGULAR_CASTER_OUTPUT

- **类型**: `const`
- **签名**: `14`

### VSM_COUNTER_REGULAR_DUP_TRIANGLES

- **类型**: `const`
- **签名**: `16`

### VSM_COUNTER_REGULAR_DUP_VERTICES

- **类型**: `const`
- **签名**: `15`

### VSM_COUNTER_REGULAR_MIDDLE_DUP_TRIANGLES

- **类型**: `const`
- **签名**: `87`

### VSM_COUNTER_REGULAR_MIDDLE_REJECTED_BOUNDS

- **类型**: `const`
- **签名**: `82`

### VSM_COUNTER_REGULAR_MIDDLE_REJECTED_PAGE_TEST

- **类型**: `const`
- **签名**: `83`

### VSM_COUNTER_REGULAR_MIDDLE_UNIQUE_EMITTED

- **类型**: `const`
- **签名**: `84`

### VSM_COUNTER_REGULAR_MIDDLE_WINDOW_CHECKS

- **类型**: `const`
- **签名**: `86`

### VSM_COUNTER_REGULAR_MIDDLE_WINDOW_PAIRS

- **类型**: `const`
- **签名**: `85`

### VSM_COUNTER_REGULAR_NEAR_DUP_TRIANGLES

- **类型**: `const`
- **签名**: `50`

### VSM_COUNTER_REGULAR_NEAR_REJECTED_BOUNDS

- **类型**: `const`
- **签名**: `40`

### VSM_COUNTER_REGULAR_NEAR_REJECTED_PAGE_TEST

- **类型**: `const`
- **签名**: `42`

### VSM_COUNTER_REGULAR_NEAR_UNIQUE_EMITTED

- **类型**: `const`
- **签名**: `44`

### VSM_COUNTER_REGULAR_NEAR_WINDOW_CHECKS

- **类型**: `const`
- **签名**: `48`

### VSM_COUNTER_REGULAR_NEAR_WINDOW_PAIRS

- **类型**: `const`
- **签名**: `46`

### VSM_COUNTER_REGULAR_OUTER_DUP_TRIANGLES

- **类型**: `const`
- **签名**: `51`

### VSM_COUNTER_REGULAR_OUTER_REJECTED_BOUNDS

- **类型**: `const`
- **签名**: `41`

### VSM_COUNTER_REGULAR_OUTER_REJECTED_PAGE_TEST

- **类型**: `const`
- **签名**: `43`

### VSM_COUNTER_REGULAR_OUTER_UNIQUE_EMITTED

- **类型**: `const`
- **签名**: `45`

### VSM_COUNTER_REGULAR_OUTER_WINDOW_CHECKS

- **类型**: `const`
- **签名**: `49`

### VSM_COUNTER_REGULAR_OUTER_WINDOW_PAIRS

- **类型**: `const`
- **签名**: `47`

### VSM_COUNTER_REQUESTED_PAGES

- **类型**: `const`
- **签名**: `0`
- **说明**: `s_counters` word offsets (`120` x `u32` = `480` bytes).

### VSM_COUNTER_RETAINED_UNREQUESTED_PAGES

- **类型**: `const`
- **签名**: `4`

### VSM_COUNTER_SAMPLED_MIDDLE_PIXELS

- **类型**: `const`
- **签名**: `101`

### VSM_COUNTER_SAMPLED_NEAR_PIXELS

- **类型**: `const`
- **签名**: `100`

### VSM_COUNTER_SAMPLED_OUTER_PIXELS

- **类型**: `const`
- **签名**: `102`

### VSM_COUNTER_TRANSITION_MIDDLE_TO_OUTER_PIXELS

- **类型**: `const`
- **签名**: `111`

### VSM_COUNTER_TRANSITION_NEAR_TO_MIDDLE_PIXELS

- **类型**: `const`
- **签名**: `109`

### VSM_COUNTER_TRANSITION_NEAR_TO_OUTER_PIXELS

- **类型**: `const`
- **签名**: `110`

### VSM_COUNTER_VSM_SAMPLED_PIXELS

- **类型**: `const`
- **签名**: `23`

### VSM_COUNTER_WANTED_MIDDLE_PIXELS

- **类型**: `const`
- **签名**: `98`

### VSM_COUNTER_WANTED_NEAR_PIXELS

- **类型**: `const`
- **签名**: `97`

### VSM_COUNTER_WANTED_OUTER_PIXELS

- **类型**: `const`
- **签名**: `99`

### VSM_COUNTER_WINDOW_OVERFLOW

- **类型**: `const`
- **签名**: `12`

### VSM_COUNTER_WINDOW_OVERFLOW_ROLLBACK_PAGES

- **类型**: `const`
- **签名**: `113`

### VSM_COUNTERS_BYTES

- **类型**: `const`
- **签名**: `number`

### VSM_COUNTERS_WORDS

- **类型**: `const`
- **签名**: `124`

### VSM_CULL_CLUSTERS_EMIT_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_CULL_REGULAR_CASTERS_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_DEBUG_VIEWPORT_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_DEFAULT_CLIPMAP_LEVELS

- **类型**: `const`
- **签名**: `VirtualShadowMapClipmapLevelCount`

### VSM_DEFAULT_DYNAMIC_LOAD_LIMIT

- **类型**: `const`
- **签名**: `0.85`

### VSM_DEFAULT_DYNAMIC_MAX_FEEDBACK_AGE_FRAMES

- **类型**: `const`
- **签名**: `8`

### VSM_DEFAULT_DYNAMIC_MAX_LOD_BIAS

- **类型**: `const`
- **签名**: `2`

### VSM_DEFAULT_DYNAMIC_OVER_BUDGET_LERP

- **类型**: `const`
- **签名**: `0.5`

### VSM_DEFAULT_DYNAMIC_RECOVERY_DELAY_FRAMES

- **类型**: `const`
- **签名**: `10`

### VSM_DEFAULT_DYNAMIC_RECOVERY_LERP

- **类型**: `const`
- **签名**: `0.1`

### VSM_DEFAULT_DYNAMIC_RECOVERY_LOAD_RATIO

- **类型**: `const`
- **签名**: `0.9`

### VSM_DEFAULT_FIRST_LEVEL_EXTENT

- **类型**: `const`
- **签名**: `64`
- **说明**: Default near-layer world-space coverage width in meters (`64m` -> `0.50m/page`, `~3.9 mm/texel`).

### VSM_DEFAULT_MAX_PHYSICAL_PAGES

- **类型**: `const`
- **签名**: `1024`
- **说明**: Default bounded physical page pool capacity (`1024` pages = `64 MiB`, auto-clamped to device/pool limits).

### VSM_DEFAULT_MAX_RASTER_WINDOWS

- **类型**: `const`
- **签名**: `64`
- **说明**: Default bounded active dirty-page raster windows per frame (`64` windows).

### VSM_DEFAULT_MAX_WINDOW_CLUSTER_INDICES

- **类型**: `const`
- **签名**: `65536`
- **说明**: Default compacted index capacity per `(clusterBatchInstance, window)` (`65,536` indices).

### VSM_DEFAULT_MAX_WINDOW_INDEX_POOL_BYTES

- **类型**: `const`
- **签名**: `33554432`
- **说明**: Bounded shared global window-index pool byte ceiling (`32 MiB`, strictly within WebGPU 128 MiB storage limit).

### VSM_DEFAULT_MIDDLE_LEVEL_SCALE

- **类型**: `const`
- **签名**: `2`
- **说明**: Default ratio of middle-layer extent to near-layer extent in 3-level mode (`2.0` -> `64m` for `32m` near).

### VSM_DEFAULT_MIDDLE_SELECTION_RADIUS_RATIO

- **类型**: `const`
- **签名**: `0.45`
- **说明**: Default middle-level selection radius ratio (`0.45 * middleLevelExtent = 28.8m` for `64m` middle).

### VSM_DEFAULT_NEAR_SELECTION_RADIUS_RATIO

- **类型**: `const`
- **签名**: `0.21`
- **说明**: Default base selection radius ratio (`0.21 * firstLevelExtent = 6.72m` around the forward-led clipmap origin for `32m` near).

### VSM_DEFAULT_NORMALIZED_LIGHT_DIR

- **类型**: `const`
- **签名**: `readonly [number, number, number]`

### VSM_DEFAULT_SNAP_PAGES

- **类型**: `const`
- **签名**: `1`
- **说明**: Default page-grid snap quantum in pages (`1` page = integer page translation without sub-texel drift).

### VSM_DIRECTIONAL_PROJECTION_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_FEEDBACK_READBACK_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Full counter payload byte length (`124` words = `496` bytes) read by optional async budget feedback, including explicit pool-shortage and window/index-rollback counters (`112..123`).

### VSM_FINISH_CLUSTERS_WINDOW_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_FRAME_FLAG_ATTRIBUTION_STATS

- **类型**: `const`
- **签名**: `number`

### VSM_FRAME_FLAG_DIRTY_MIDDLE

- **类型**: `const`
- **签名**: `number`

### VSM_FRAME_FLAG_DIRTY_NEAR

- **类型**: `const`
- **签名**: `number`

### VSM_FRAME_FLAG_DIRTY_OUTER

- **类型**: `const`
- **签名**: `number`

### VSM_FRAME_FLAG_DISABLE_BOUNDS_CONVERGENCE

- **类型**: `const`
- **签名**: `number`

### VSM_FRAME_FLAG_RESET_MIDDLE_ONLY

- **类型**: `const`
- **签名**: `number`

### VSM_FRAME_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `384`
- **说明**: 384-byte frame uniform for all VSM compute, raster, and projection stages (`96` words).

### VSM_HARD_MAX_PHYSICAL_PAGES

- **类型**: `const`
- **签名**: `4096`
- **说明**: Hard upper cap on physical page slots (`4,096` pages = `256 MiB`, subject to device limits).

### VSM_HARD_MAX_RASTER_WINDOWS

- **类型**: `const`
- **签名**: `256`

### VSM_INVALIDATION_BOUNDS_OVERFLOW

- **类型**: `const`
- **签名**: `5`

### VSM_INVALIDATION_BOUNDS_UPDATE

- **类型**: `const`
- **签名**: `4`

### VSM_INVALIDATION_COLD_START

- **类型**: `const`
- **签名**: `1`

### VSM_INVALIDATION_CONFIG_CHANGED

- **类型**: `const`
- **签名**: `6`

### VSM_INVALIDATION_DEPTH_RANGE

- **类型**: `const`
- **签名**: `3`

### VSM_INVALIDATION_LEVEL_DIRTY

- **类型**: `const`
- **签名**: `9`

### VSM_INVALIDATION_LIGHT_DIRECTION

- **类型**: `const`
- **签名**: `2`

### VSM_INVALIDATION_MANUAL

- **类型**: `const`
- **签名**: `7`

### VSM_INVALIDATION_NONE

- **类型**: `const`
- **签名**: `0`

### VSM_INVALIDATION_STOP_REBUILD

- **类型**: `const`
- **签名**: `8`

### VSM_MARK_PAGES_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_MAX_CLIPMAP_LEVELS

- **类型**: `const`
- **签名**: `3`

### VSM_MAX_FIRST_LEVEL_EXTENT

- **类型**: `const`
- **签名**: `8192`

### VSM_MAX_INVALID_BOXES

- **类型**: `const`
- **签名**: `128`
- **说明**: Each world-space box can invalidate one rectangle per active clipmap level (`128 * 3 = 384`).

### VSM_MAX_INVALID_RECTS

- **类型**: `const`
- **签名**: `number`

### VSM_MAX_PAGE_TABLE_BYTES

- **类型**: `const`
- **签名**: `number`

### VSM_MAX_SNAP_PAGES

- **类型**: `const`
- **签名**: `64`

### VSM_MAX_TABLE_ENTRIES

- **类型**: `const`
- **签名**: `number`
- **说明**: Maximum 3-level row-major page-table capacity (`32,768 + 16 * 128 = 34,816`).

### VSM_MIN_CLIPMAP_LEVELS

- **类型**: `const`
- **签名**: `2`

### VSM_MIN_FIRST_LEVEL_EXTENT

- **类型**: `const`
- **签名**: `1`
- **说明**: Minimum / maximum clipmap level world-space coverage width in meters (`[1, 8192]`).

### VSM_MIN_WINDOW_CLUSTER_INDICES

- **类型**: `const`
- **签名**: `12`

### VSM_PAGE_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Byte footprint of one physical page (`16,384 * 4 = 65,536` bytes).

### VSM_PAGE_FLAG_CACHE_HIT

- **类型**: `const`
- **签名**: `number`

### VSM_PAGE_FLAG_INVALIDATED

- **类型**: `const`
- **签名**: `number`

### VSM_PAGE_FLAG_OVERFLOW_MISSING

- **类型**: `const`
- **签名**: `number`

### VSM_PAGE_FLAG_REQ_ANY

- **类型**: `const`
- **签名**: `number`

### VSM_PAGE_FLAG_REQ_NEIGHBOR

- **类型**: `const`
- **签名**: `number`

### VSM_PAGE_FLAG_REQ_PRIMARY

- **类型**: `const`
- **签名**: `number`

### VSM_PAGE_FLAG_WRITABLE

- **类型**: `const`
- **签名**: `number`

### VSM_PAGE_REASON_MASK

- **类型**: `const`
- **签名**: `number`

### VSM_PAGE_REASON_SHIFT

- **类型**: `const`
- **签名**: `8`

### VSM_PAGE_SIZE

- **类型**: `const`
- **签名**: `128`
- **说明**: Texels per virtual/physical page edge (`2^7 = 128`).

### VSM_PAGE_TABLE_BYTES

- **类型**: `const`
- **签名**: `number`

### VSM_PAGE_TABLE_COUNT

- **类型**: `const`
- **签名**: `number`
- **说明**: Total virtual pages in one `128 x 128` clipmap level (`16,384`).

### VSM_PAGE_TABLE_DIM

- **类型**: `const`
- **签名**: `128`
- **说明**: Virtual pages per fine/middle clipmap page-table edge (`2^7 = 128`).

### VSM_PAGE_WORDS

- **类型**: `const`
- **签名**: `number`
- **说明**: `u32` depth words per physical page (`128 * 128 = 16,384`).

### VSM_PREPARE_INVALIDATE_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_RASTER_CLUSTER_GROUP1_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_RASTER_DRAW_UNIFORM_BYTES

- **类型**: `const`
- **签名**: `64`
- **说明**: 64-byte per-draw VSM raster uniform (`16` words).

### VSM_RASTER_DRAW_UNIFORM_STRIDE

- **类型**: `const`
- **签名**: `256`
- **说明**: 256-byte dynamic uniform alignment stride (`minUniformBufferOffsetAlignment = 256`).

### VSM_RASTER_MASKED_GROUP1_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_RASTER_OPAQUE_GROUP1_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_RASTER_SHARED_GROUP0_BGL

- **类型**: `const`
- **签名**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_REGULAR_CASTER_STRIDE_BYTES

- **类型**: `const`
- **签名**: `48`
- **说明**: 48-byte per-regular-caster descriptor (`12` words: `boundsMin`, `boundsMax`, `drawArgs`).

### VSM_SLOT_FLAG_DIRTY

- **类型**: `const`
- **签名**: `number`

### VSM_SLOT_FLAG_OCCUPIED

- **类型**: `const`
- **签名**: `number`

### VSM_TABLE_ENTRIES

- **类型**: `const`
- **签名**: `number`
- **说明**: Default 2-level row-major page-table capacity (`16,384 + 16 * 128 = 18,432`).

### VSM_VIRTUAL_RESOLUTION

- **类型**: `const`
- **签名**: `number`
- **说明**: Total virtual resolution per fine/middle clipmap edge (`128 * 128 = 16,384` texels).

### VSM_WINDOW_GRID_DIM

- **类型**: `const`
- **签名**: `number`
- **说明**: Coarse window grid dimension (`128 / 8 = 16`, `16 x 16 = 256` coarse tiles per `128x128` level).

### VSM_WINDOW_LEVEL_TRAILER_COUNT

- **类型**: `const`
- **签名**: `3`
- **说明**: Trailer records appended after `s_windows[0 ..

### VSM_WINDOW_PAGES

- **类型**: `const`
- **签名**: `8`
- **说明**: Coarse dirty-page raster window side in pages (`8 x 8` pages = `1,024 x 1,024` texels).

### VSM_WINDOW_STRIDE_BYTES

- **类型**: `const`
- **签名**: `32`
- **说明**: 32-byte per-window descriptor (`8` words).

### VSM_WINDOW_TEXELS

- **类型**: `const`
- **签名**: `number`
- **说明**: Virtual texels covered by one `8 x 8`-page raster window (`1,024` texels, within WebGPU 8192 2D limit).

### Vsm1dProbeFaultOptions

- **类型**: `interface`
- **签名**: `interface Vsm1dProbeFaultOptions { skipClear?; useAtomicMin?; allowWriteToReadOnlyHit? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skipClear` | 否 | `boolean \| undefined` |
| `useAtomicMin` | 否 | `boolean \| undefined` |
| `allowWriteToReadOnlyHit` | 否 | `boolean \| undefined` |

### Vsm1dProbeResult

- **类型**: `interface`
- **签名**: `interface Vsm1dProbeResult { table; requestsMask; redrawMask; overflowMask; indirectArgs; slot0SampleDepth; slot1SampleDepth; tapResults }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `table` | 是 | `readonly [number, number, number, number]` |
| `requestsMask` | 是 | `number` |
| `redrawMask` | 是 | `number` |
| `overflowMask` | 是 | `number` |
| `indirectArgs` | 是 | `readonly [number, number, number, number]` |
| `slot0SampleDepth` | 是 | `number` |
| `slot1SampleDepth` | 是 | `number` |
| `tapResults` | 是 | `readonly [number, number, number, number]` |

### VsmActiveLevelLayerMasks

- **类型**: `interface`
- **签名**: `interface VsmActiveLevelLayerMasks { clipmapLevels; nearMask; middleMask; outerMask; unionMask }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clipmapLevels` | 是 | `VirtualShadowMapClipmapLevelCount` |
| `nearMask` | 是 | `number` |
| `middleMask` | 是 | `number` |
| `outerMask` | 是 | `number` |
| `unionMask` | 是 | `number` |

### VsmBudgetDemandBreakdown

- **类型**: `interface`
- **签名**: `interface VsmBudgetDemandBreakdown { uniqueDemandPages; pairedPages; servedPages; poolShortagePages; windowOverflowRollbackPages; indexOverflowRollbackPages; rolledBackPages; evictableCachedPages, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uniqueDemandPages` | 是 | `number` |
| `pairedPages` | 是 | `number` |
| `servedPages` | 是 | `number` |
| `poolShortagePages` | 是 | `number` |
| `windowOverflowRollbackPages` | 是 | `number` |
| `indexOverflowRollbackPages` | 是 | `number` |
| `rolledBackPages` | 是 | `number` |
| `evictableCachedPages` | 是 | `number` |
| `signedFreePages` | 是 | `number` |
| `load` | 是 | `number` |

### VsmClipmapLevelDescriptor

- **类型**: `interface`
- **签名**: `interface VsmClipmapLevelDescriptor { levelIndex; depthSpan; snappedCenterLightXY; lightVp }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `levelIndex` | 是 | `0 \| 1 \| 2` |
| `depthSpan` | 是 | `number` |
| `snappedCenterLightXY` | 是 | `readonly [number, number]` |
| `lightVp` | 是 | `Float32Array` |

### VsmClusterWindowCullUniformInput

- **类型**: `interface`
- **签名**: `interface VsmClusterWindowCullUniformInput { batchSize; groupCount; clusterCount; windowIndexCapacityU32; maxRasterWindows; baseDrawOffsetU32; levelIndex?; coarse? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `batchSize` | 是 | `number` |
| `groupCount` | 是 | `number` |
| `clusterCount` | 是 | `number` |
| `windowIndexCapacityU32` | 是 | `number` |
| `maxRasterWindows` | 是 | `number` |
| `baseDrawOffsetU32` | 是 | `number` |
| `levelIndex` | 否 | `0 \| 1 \| 2 \| undefined` |
| `coarse` | 否 | `boolean \| undefined` |

### VsmCpuCacheSlot

- **类型**: `interface`
- **签名**: `interface VsmCpuCacheSlot { stateFlags; pageX; pageY; lastRequestedFrame; allocGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stateFlags` | 是 | `number` |
| `pageX` | 是 | `number` |
| `pageY` | 是 | `number` |
| `lastRequestedFrame` | 是 | `number` |
| `allocGeneration` | 是 | `number` |

### VsmCpuPageCacheSimulator

- **类型**: `class`
- **签名**: `class VsmCpuPageCacheSimulator { shiftAndInvalidateSlots(), classifyResidentSlots(), allocateMissingPages(), countBidirectionalErrors(), stepFrame() }`

### VsmDeferredBufferRetirementQueue

- **类型**: `class`
- **签名**: `class VsmDeferredBufferRetirementQueue { retireBuffers(), dropOnDeviceRecovery(), flushImmediate() }`

### VsmDynamicBudgetFeedbackController

- **类型**: `class`
- **签名**: `class VsmDynamicBudgetFeedbackController { refreshCachedPoolStats(), clearBiasAndObservationState(), releaseSingleTicket(), abandonBatchPending(), beginFrameBatch(), endFrameBatch(), abortFrameBatch(), abandonStaged() }`

### VsmFeedbackCommitContext

- **类型**: `interface`
- **签名**: `interface VsmFeedbackCommitContext { enabled; assets; deviceEpoch; poolBufferId; poolCapacity; clipmapLevels; projectionGeneration; committedFrameIndex, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `assets` | 是 | `KernelAssetApi` |
| `deviceEpoch` | 是 | `number` |
| `poolBufferId` | 是 | `BufferId` |
| `poolCapacity` | 是 | `number` |
| `clipmapLevels` | 是 | `VirtualShadowMapClipmapLevelCount` |
| `projectionGeneration` | 是 | `number` |
| `committedFrameIndex` | 是 | `number` |
| `submittedLodBias` | 是 | `number` |
| `onStaleDropped` | 否 | `(() => void) \| undefined` |
| `onAsyncSampleReady` | 否 | `((tag: InFlightFeedbackTag, bytes: Uint8Array) => void) \| undefined` |

### VsmFeedbackPollContext

- **类型**: `interface`
- **签名**: `interface VsmFeedbackPollContext { options; assets; deviceEpoch; poolBufferId; poolCapacity; clipmapLevels; committedGeneration; currentFrameIndex, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `options` | 是 | `NormalizedVirtualShadowMapDynamicBudgetOptions` |
| `assets` | 是 | `KernelAssetApi` |
| `deviceEpoch` | 是 | `number` |
| `poolBufferId` | 是 | `BufferId` |
| `poolCapacity` | 是 | `number` |
| `clipmapLevels` | 是 | `VirtualShadowMapClipmapLevelCount` |
| `committedGeneration` | 是 | `number` |
| `currentFrameIndex` | 是 | `number` |
| `onStaleDropped` | 否 | `(() => void) \| undefined` |

### VsmFeedbackStageContext

- **类型**: `interface`
- **签名**: `interface VsmFeedbackStageContext { enabled; assets; deviceEpoch; poolBufferId; poolCapacity; clipmapLevels; submittedLodBias; onStaleDropped? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `assets` | 是 | `KernelAssetApi` |
| `deviceEpoch` | 是 | `number` |
| `poolBufferId` | 是 | `BufferId` |
| `poolCapacity` | 是 | `number` |
| `clipmapLevels` | 是 | `VirtualShadowMapClipmapLevelCount` |
| `submittedLodBias` | 是 | `number` |
| `onStaleDropped` | 否 | `(() => void) \| undefined` |

### VsmFrameUniformInput

- **类型**: `interface`
- **签名**: `interface VsmFrameUniformInput { coarse; lightVp; worldPerTexel; depthSpan; constantBias; lightDir; depthBias; normalBias, … (+24) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `coarse` | 是 | `VsmProjectionResult` |
| `lightVp` | 是 | `Float32Array` |
| `worldPerTexel` | 是 | `number` |
| `depthSpan` | 是 | `number` |
| `constantBias` | 是 | `boolean` |
| `lightDir` | 是 | `readonly [number, number, number]` |
| `depthBias` | 是 | `number` |
| `normalBias` | 是 | `number` |
| `filterMarginTexels` | 是 | `number` |
| `maxPhysicalPages` | 是 | `number` |
| `maxRasterWindows` | 是 | `number` |
| `frameIndex` | 是 | `number` |
| `projectionGeneration` | 是 | `number` |
| `deltaPageX` | 是 | `number` |
| `deltaPageY` | 是 | `number` |
| `projectionReset` | 是 | `boolean` |
| `fullInvalidationReasonCode` | 是 | `number` |
| `invalidRectCount` | 是 | `number` |
| `regularCasterCount` | 是 | `number` |
| `viewWidth` | 是 | `number` |
| `viewHeight` | 是 | `number` |
| `debugModeCode` | 是 | `number` |
| `hasContactShadow` | 是 | `boolean` |
| `filterProfile` | 是 | `number` |
| `frameModeFlags` | 否 | `number \| undefined` |
| `nearMaxDistance` | 否 | `number \| undefined` |
| `middleMaxDistance` | 否 | `number \| undefined` |
| `effectiveLodBias` | 否 | `number \| undefined` |
| `selectionOrigin` | 否 | `readonly [number, number, number] \| undefined` |
| `distanceMetric` | 否 | `VirtualShadowMapDistanceMetric \| undefined` |
| `clipToNearLightVp` | 否 | `boolean \| undefined` |
| `feedbackEnabled` | 否 | `boolean \| undefined` |

### VsmMultiLevelFootprintSample

- **类型**: `interface`
- **签名**: `interface VsmMultiLevelFootprintSample { wantedLevel; sampledLevel; crossLevelReason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wantedLevel` | 是 | `VirtualShadowMapLevelId` |
| `sampledLevel` | 是 | `VirtualShadowMapLevelId \| null` |
| `crossLevelReason` | 是 | `VirtualShadowMapCrossLevelReason` |

### VsmPageRect

- **类型**: `interface`
- **签名**: `interface VsmPageRect { minPageX; minPageY; maxPageX; maxPageY }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `minPageX` | 是 | `number` |
| `minPageY` | 是 | `number` |
| `maxPageX` | 是 | `number` |
| `maxPageY` | 是 | `number` |

### VsmPreparedClusterBatchWindow

- **类型**: `interface`
- **签名**: `interface VsmPreparedClusterBatchWindow { batch; cullUniformBytes; baseDrawOffsetU32; instanceDraws }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `batch` | 是 | `ClusterLodBatchDispatchPlan` |
| `cullUniformBytes` | 是 | `Uint8Array` |
| `baseDrawOffsetU32` | 是 | `number` |
| `instanceDraws` | 是 | `readonly { readonly meshId: MeshId; readonly positionStrideWords: number; readonly positionOffsetWo…` |

### VsmPreparedRegularDraw

- **类型**: `interface`
- **签名**: `interface VsmPreparedRegularDraw { casterIndex; meshId; isUint32Index; rasterLayout; renderStateBits; masked; baseColorTexId; samplerId, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `casterIndex` | 是 | `number` |
| `meshId` | 是 | `MeshId` |
| `isUint32Index` | 是 | `boolean` |
| `rasterLayout` | 是 | `VsmRasterMeshLayoutSpec` |
| `renderStateBits` | 是 | `number` |
| `masked` | 是 | `boolean` |
| `baseColorTexId` | 是 | `TextureId` |
| `samplerId` | 是 | `SamplerId` |
| `sceneRow` | 是 | `number` |
| `alphaCutoff` | 是 | `number` |
| `albedoAlpha` | 是 | `number` |
| `flipY` | 是 | `boolean` |
| `uvTransform` | 是 | `readonly [number, number, number, number, number, number]` |

### VsmProjectionInput

- **类型**: `interface`
- **签名**: `interface VsmProjectionInput { cameraPos; cameraForward; lightDir; shadowLayerMask?; middleShadowLayerMask?; outerShadowLayerMask?; clipmapLevels?; firstLevelExtent?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cameraPos` | 是 | `readonly [number, number, number]` |
| `cameraForward` | 是 | `readonly [number, number, number]` |
| `lightDir` | 是 | `readonly [number, number, number] \| undefined` |
| `shadowLayerMask` | 否 | `number \| undefined` |
| `middleShadowLayerMask` | 否 | `number \| undefined` |
| `outerShadowLayerMask` | 否 | `number \| undefined` |
| `clipmapLevels` | 否 | `VirtualShadowMapClipmapLevelCount \| undefined` |
| `firstLevelExtent` | 否 | `number \| undefined` |
| `middleLevelExtent` | 否 | `number \| undefined` |
| `snapPages` | 否 | `number \| undefined` |
| `maxPhysicalPages` | 否 | `number` |
| `shadowDistance` | 否 | `number \| undefined` |

### VsmProjectionResult

- **类型**: `interface`
- **签名**: `interface VsmProjectionResult { shadowLayerMask; middleShadowLayerMask; outerShadowLayerMask; clipmapLevels; tableEntries; outerPageRow; clipmapOrigin; fullWidth, … (+27) }`

### VsmRasterDrawUniformInput

- **类型**: `interface`
- **签名**: `interface VsmRasterDrawUniformInput { sceneRow; positionStrideWords?; positionOffsetWords?; windowListOffset?; alphaCutoff; albedoAlpha; flipY; masked, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneRow` | 是 | `number` |
| `positionStrideWords` | 否 | `number` |
| `positionOffsetWords` | 否 | `number` |
| `windowListOffset` | 否 | `number` |
| `alphaCutoff` | 是 | `number` |
| `albedoAlpha` | 是 | `number` |
| `flipY` | 是 | `boolean` |
| `masked` | 是 | `boolean` |
| `uvTransform` | 否 | `readonly [number, number, number, number, number, number] \| undefined` |

### VsmRasterMeshLayoutSpec

- **类型**: `interface`
- **签名**: `interface VsmRasterMeshLayoutSpec { key; masked; vertexLayoutId; cluster?; vertexStreamMask?; maxVertexStreamCount?; layouts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `masked` | 是 | `boolean` |
| `vertexLayoutId` | 是 | `number` |
| `cluster` | 否 | `boolean` |
| `vertexStreamMask` | 否 | `number \| undefined` |
| `maxVertexStreamCount` | 否 | `number \| undefined` |
| `layouts` | 是 | `NonNullable<KernelShaderProgramDesc['vertexBufferLayouts']>` |

### VsmRetainedProjectionState

- **类型**: `interface`
- **签名**: `interface VsmRetainedProjectionState { initialized; projectionGeneration; clipmapLevels; shadowLayerMask; middleShadowLayerMask; outerShadowLayerMask; lightDirX; lightDirY, … (+23) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `initialized` | 是 | `boolean` |
| `projectionGeneration` | 是 | `number` |
| `clipmapLevels` | 是 | `VirtualShadowMapClipmapLevelCount` |
| `shadowLayerMask` | 是 | `number` |
| `middleShadowLayerMask` | 是 | `number` |
| `outerShadowLayerMask` | 是 | `number` |
| `lightDirX` | 是 | `number` |
| `lightDirY` | 是 | `number` |
| `lightDirZ` | 是 | `number` |
| `fullWidth` | 是 | `number` |
| `middleFullWidth` | 是 | `number` |
| `snapPages` | 是 | `number` |
| `minPageX` | 是 | `number` |
| `maxPageY` | 是 | `number` |
| `middleMinPageX` | 是 | `number` |
| `middleMaxPageY` | 是 | `number` |
| `coarseX` | 是 | `number` |
| `coarseY` | 是 | `number` |
| `coarseStep` | 是 | `number` |
| `coarseSide` | 是 | `number` |
| `cachedCenterZ` | 是 | `number` |
| `cachedViewRadiusZ` | 是 | `number` |
| `clipmapOriginX` | 是 | `number` |
| `clipmapOriginY` | 是 | `number` |
| `clipmapOriginZ` | 是 | `number` |
| `lightView` | 是 | `Float32Array` |
| `ortho` | 是 | `Float32Array` |
| `lightVp` | 是 | `Float32Array` |
| `middleLightVp` | 是 | `Float32Array` |
| `coarseLightVp` | 是 | `Float32Array` |
| `cullLightVp` | 是 | `Float32Array` |

### VsmShaderBundle

- **类型**: `interface`
- **签名**: `interface VsmShaderBundle { resetPages; applyInvalidations; shiftSlots; markPages; classifyResident; pairMissing; finalizeWindows; clearDirtySlots, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resetPages` | 是 | `ShaderProgramId` |
| `applyInvalidations` | 是 | `ShaderProgramId` |
| `shiftSlots` | 是 | `ShaderProgramId` |
| `markPages` | 是 | `ShaderProgramId` |
| `classifyResident` | 是 | `ShaderProgramId` |
| `pairMissing` | 是 | `ShaderProgramId` |
| `finalizeWindows` | 是 | `ShaderProgramId` |
| `clearDirtySlots` | 是 | `ShaderProgramId` |
| `cullRegularCasters` | 是 | `ShaderProgramId` |
| `initClusterWindows` | 是 | `ShaderProgramId` |
| `countClustersWindow` | 是 | `ShaderProgramId` |
| `reserveClustersWindow` | 是 | `ShaderProgramId` |
| `cullClustersWindow` | 是 | `ShaderProgramId` |
| `finishClustersWindow` | 是 | `ShaderProgramId` |
| `copyProjectedShadow` | 是 | `ShaderProgramId` |
| `directionalProjection` | 是 | `ShaderProgramId` |
| `debugViewport` | 是 | `ShaderProgramId` |
| `resolveRasterShader` | 是 | `(spec: VsmRasterMeshLayoutSpec) => ShaderProgramId` |

### WATER_ADVANCED_UBO_BYTES

- **类型**: `const`
- **签名**: `number`

### WATER_ADVANCED_UBO_FLOATS

- **类型**: `const`
- **签名**: `number`
- **说明**: Exact uniform block size in floats (464 floats = 1856 bytes, 16-byte aligned).

### WATER_ADVANCED_WAVE_FLOATS

- **类型**: `const`
- **签名**: `5`
- **说明**: Numbers per wave in `WaterAdvancedBody.waves`.

### WATER_SLW_TRANSPARENT_QUEUE

- **类型**: `const`
- **签名**: `2550`
- **说明**: Non-overlapping 4-BGL Weighted Blended OIT & sorted transparent queue anchors.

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

### WaterAdvancedExclusionVolume

- **类型**: `interface`
- **签名**: `interface WaterAdvancedExclusionVolume { affineRows?; worldMatrixM?; centerM?; halfExtentsM?; worldAabb?; bodyMask?; excludesBody? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `affineRows` | 否 | `ArrayLike<number> \| undefined` |
| `worldMatrixM` | 否 | `ArrayLike<number> \| undefined` |
| `centerM` | 否 | `readonly [number, number, number] \| undefined` |
| `halfExtentsM` | 否 | `readonly [number, number, number] \| undefined` |
| `worldAabb` | 否 | `readonly [number, number, number, number, number, number] \| undefined` |
| `bodyMask` | 否 | `number \| undefined` |
| `excludesBody` | 否 | `((body: WaterAdvancedBody, bodyIndex: number) => boolean) \| undefined` |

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
- **签名**: `interface WaterAdvancedRuntimeParams { active; bodies; exclusionVolumes?; absorptionRgb?; scatterColor?; ambientColor?; fogPerM?; bandColor?, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `bodies` | 是 | `readonly WaterAdvancedBody[]` |
| `exclusionVolumes` | 否 | `readonly WaterAdvancedExclusionVolume[] \| undefined` |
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

### waveEMaterialTextureInputs

- **类型**: `function`
- **签名**: `(raw: KernelStandardMaterialInput, splitStreams: boolean) => { readonly explicitTextureMaskOnly: true; readonly textureMask: number; readonly extendedMapSlots: readonly ("baseColorTexture" | "alphaTe…`

### WaveERendererHost

- **类型**: `interface`
- **签名**: `interface WaveERendererHost { supportsScene4Bgl; supportsSplitVertexStreams?; supportsForwardExtras; supportsCubeArrayDepth; float16Filterable; hdrFormat; resources; ensureTexture, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `supportsScene4Bgl` | 是 | `boolean` |
| `supportsSplitVertexStreams` | 否 | `boolean \| undefined` |
| `supportsForwardExtras` | 是 | `boolean` |
| `supportsCubeArrayDepth` | 是 | `boolean` |
| `float16Filterable` | 是 | `boolean` |
| `hdrFormat` | 是 | `GPUTextureFormat` |
| `resources` | 是 | `StandardResources` |
| `ensureTexture` | 是 | `(input: KernelStandardTextureInput) => Result<TextureId, KernelError>` |
| `ensureSampler` | 是 | `(key: KernelResourceKey, desc: KernelSamplerDesc) => Result<SamplerId, KernelError>` |
| `registerCustomShader` | 是 | `(key: KernelResourceKey, code: SceneShaderSource, options?: KernelStandardCustom…) => Result<ShaderProgramId, KernelError>` |

### WaveERendererState

- **类型**: `interface`
- **签名**: `interface WaveERendererState { directDfgTexId; samplerIds; shaderBundles }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `directDfgTexId` | 是 | `TextureId \| undefined` |
| `samplerIds` | 是 | `Map<string, SamplerId>` |
| `shaderBundles` | 是 | `Map<string, WaveEShaderBundle>` |

### WaveEShaderBundle

- **类型**: `interface`
- **签名**: `interface WaveEShaderBundle { fwd; gbuf?; gbufSss?; cgbuf?; fss?; pre?; shd? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fwd` | 是 | `string` |
| `gbuf` | 否 | `string` |
| `gbufSss` | 否 | `string` |
| `cgbuf` | 否 | `string` |
| `fss` | 否 | `string` |
| `pre` | 否 | `string` |
| `shd` | 否 | `string` |

### WGSL_CLUSTER_MATERIAL_SPAN_HELPER

- **类型**: `const`
- **签名**: `"\nfn resolveClusterMaterialSpan(\n cid: u32,\n mode_bits: u32,\n default_first: u32,\n default_count: u32,\n) -> vec2<u32> {\n if ((mode_bits & 4u) == 0u) {\n return vec2<u32>(default_first, default…`

### WGSL_DECAL_PROJECT_DEFERRED_COMPACT

- **类型**: `const`
- **签名**: `string`

### WGSL_DECAL_PROJECT_DEFERRED_FULL

- **类型**: `const`
- **签名**: `string`

### WGSL_DECAL_PROJECT_DEPTH

- **类型**: `const`
- **签名**: `string`

### WGSL_FORWARD_CONTACT_SHADOW

- **类型**: `const`
- **签名**: `string`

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

### WGSL_FORWARD_SCREEN_COMPOSE

- **类型**: `const`
- **签名**: `string`

### WGSL_FORWARD_SCREEN_DATA_BASEPASS_HELPERS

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

### WGSL_HWRT_DIR_SHADOW_FILTER

- **类型**: `const`
- **签名**: `string`

### WGSL_HWRT_DIR_SHADOW_TRACE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_CARD_CAPTURE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_DEPTH

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_GBUFFER

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_GBUFFER_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_NORMAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_OPAQUE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_OPAQUE_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_SKINNED_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SUN_SHADOW

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SUN_SHADOW_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_LTC_MANUAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_NO_POINT_SHADOW

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT_LTC_MANUAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT_NO_POINT_SHADOW

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE_SKINNED_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_LTC_MANUAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_NO_POINT_SHADOW

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_UNFOGGED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_PBR_UNFOGGED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_SCENE_DATA_TEMPORAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_SCENE_DATA_TEMPORAL_SCENE4BGL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT_LTC_MANUAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT_NO_POINT_SHADOW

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

### WGSL_KERNEL_CONTACT_SHADOW_MASK

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEBUG_LINES

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_SKINNED_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL_SKINNED_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SKINNED_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS_SKINNED_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL_SKINNED_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED_TEMPORAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED_UNTEXTURED_TEMPORAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_TEMPORAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_UNTEXTURED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_UNTEXTURED_TEMPORAL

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

### WGSL_KERNEL_DEFERRED_LIGHTING

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_LTC_MANUAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_NO_POINT_SHADOW

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_SUBSURFACE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_SUBSURFACE_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_UNFOGGED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_SUBSURFACE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_SUBSURFACE_NO_EXTRAS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_UNFOGGED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEPTH_COPY

- **类型**: `const`
- **签名**: `string`
- **说明**: Colorless single-sample depth copy into a depth attachment.

### WGSL_KERNEL_DEPTH_PREPASS

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEPTH_PREPASS_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_DEPTH_RESOLVE_MSAA

- **类型**: `const`
- **签名**: `string`
- **说明**: Colorless nearest covered Reverse-Z MSAA depth resolve (matches `msaa-depth-resolve.ts`).

### WGSL_KERNEL_DEPTH_RESOLVE_MSAA_SURFACE

- **类型**: `const`
- **签名**: `string`
- **说明**: Paired nearest-sample MSAA depth + temporal surface resolve (matches `msaa-depth-resolve.ts`).

### WGSL_KERNEL_ENV_BACKGROUND

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_ENV_BACKGROUND_CUBE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_INSTANCED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_MASKED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_MASKED_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_FXAA

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_HZB_REDUCE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_HZB_SEED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_HZB_SEED_MSAA

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_MEDIUM_MSAA_PAIRED_RESOLVE

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_MEDIUM_MSAA_PAIRED_RESOLVE_WITH_DEPTH

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_PRESENT_BLIT

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_DEPTH

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_MASKED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_MASKED_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_TILE_CLEAR

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SHADOW_TILE_EXTRACT

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SKYBOX

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SSAO_FULL_DEPTH

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_SSR_HISTORY_COPY

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_TONEMAP_LINEAR_LDR

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_TONEMAP_LINEAR_LDR_LUT

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_TONEMAP_OUTPUT

- **类型**: `const`
- **签名**: `string`
- **说明**: Multi-curve Output Transform composed directly from `@forgeax/engine-shader` `standard-output-v2.wgsl`.

### WGSL_KERNEL_TONEMAP_OUTPUT_LUT

- **类型**: `const`
- **签名**: `string`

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

### WGSL_KERNEL_UNIFORM_PBR_FORWARD_SCREEN

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_PBR_FORWARD_SCREEN_INSTANCED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_PBR_FORWARD_SCREEN_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_PBR_INSTANCED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_PBR_INSTANCED_OIT

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_PBR_LTC_MANUAL

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_PBR_OIT

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_PBR_SKINNED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_PBR_SKINNED_OIT

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_PBR_UNFOGGED

- **类型**: `const`
- **签名**: `string`

### WGSL_KERNEL_UNIFORM_UNLIT_OIT

- **类型**: `const`
- **签名**: `string`

### WGSL_SLOT_TEXTURE_IDENT

- **类型**: `const`
- **签名**: `readonly string[]`

### WGSL_VSM_COMMON_STRUCTS

- **类型**: `const`
- **签名**: `"\nstruct VsmFrameUniform {\n light_vp: mat4x4<f32>,\n caster_meta: vec4<f32>,\n light_dir_pad: vec4<f32>,\n depth_bias_params: vec4<f32>,\n grid_meta: vec4<u32>,\n delta_and_reset: vec4<i32>,\n coun…`

### WGSL_VSM_LEVEL_HELPERS

- **类型**: `const`
- **签名**: `"\nfn vsmHasMiddleLevel() -> bool {\n return u_vsm.middle_meta.x != 0;\n}\n\nfn vsmOuterPageRow() -> u32 {\n return max(128u, u_vsm.table_meta.z);\n}\n\nfn vsmRowLevelIndex(page_y: u32) -> u32 {\n re…`

### writeFogUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, offset: number, fog?: KernelStandardFogInput, translation?: readonly [number, number, number], aerial?: KernelStandardAtmosphereAerialInput) => void`

### writeForwardScreenAoUniform

- **类型**: `function`
- **签名**: `(ssaoOut: Float32Array, invProjScratch: Float32Array, frame: KernelStandardPipelineFrame, width: number, height: number, hzbMipCount: number) => void`

### writeKernelMaterialUniform

- **类型**: `function`
- **签名**: `(out: Float32Array, input: KernelSurfaceMaterialInput, transparent: boolean, hasNormalMap: boolean, extraFlags?: number) => void`

### writeMaterialUvTransform

- **类型**: `function`
- **签名**: `(out: Float32Array, uv: KernelStandardMaterialInput["uvTransform"]) => void`

### writeScreenAoCameraMatrices

- **类型**: `function`
- **签名**: `(out: Float32Array, frame: KernelStandardPipelineFrame, width: number, height: number, invProjScratch: Float32Array, hzbMipLevelCount?: number) => void`
- **说明**: Packs `ScreenSsaoUniform` camera matrices (`view`, `projection`, `inverseProjection`) and `sourceExtent` (`[width, height, hzbMipCount, 0]`) safely for finite and infinite Reverse-Z.

### writeWhiteBalanceRows

- **类型**: `function`
- **签名**: `(out: Float32Array, offset: number, temperature: number, tint: number) => void`
- **说明**: Write 3 padded `vec4<f32>` Bradford D65 white-balance matrix rows into `out[offset..offset+11]`.
