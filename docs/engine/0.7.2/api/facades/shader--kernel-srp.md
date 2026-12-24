# @forgeax/engine/shader/kernel-srp

> ForgeAX Engine 0.7.2 · Tier: `game` · 2705 exports

Runtime shader registry — content-addressable manifest lookup → rhi.createShaderModule. Physically isolated from the build-time pair @forgeax/engine-shader-compiler (including ./naga) / @forgeax/engine-render-wasm (AC-06 三重闸门 grep 守护).

```ts
import { ... } from '@forgeax/engine/shader/kernel-srp';
```

## Exports

### addAnalyticFogPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: AddAnalyticFogPassInput) => Result<void, KernelError>`

### AddAnalyticFogPassInput

- **Kind**: `interface`
- **Signature**: `interface AddAnalyticFogPassInput { targets?; shaders; color; resolveTarget?; depth; sampleCount?; when?; passName? }`

| Member | Required | Type |
|---|---|---|
| `targets` | no | `KernelPipelineTargets \| undefined` |
| `shaders` | yes | `OpaqueFogShaderCache` |
| `color` | yes | `KernelGraphTextureHandle` |
| `resolveTarget` | no | `KernelGraphTextureHandle \| undefined` |
| `depth` | yes | `KernelGraphTextureHandle` |
| `sampleCount` | no | `1 \| 4 \| undefined` |
| `when` | no | `((frame: KernelStandardPipelineFrame) => boolean) \| undefined` |
| `passName` | no | `string \| undefined` |

### addBackgroundTexturePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, hdrColor: KernelGraphTextureHandle, directOutput: boolean, options?: { readonly resolveTarget?: KernelGraphTextureHandle | undefin…`

### addBarrelDistortionPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, src: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat) => Result<KernelGraphTextureHandle, KernelError>`

### addClusterLodDebugRasterPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, mainDepth: KernelGraphTextureHandle, renderScale?: number) => Result<KernelGraphTextureHandle, KernelError>`

### addClusterLodSelectPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>) => Result<void, KernelError>`

### addContactShadowMaskPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, screenDepth: KernelGraphTextureHandle, contactMask: KernelGraphTextureHandle, compositeOnly?: boolean) => Result<void, KernelError>`

### addDebugAndUiOverlayPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: Pick<KernelStandardGraphTopology, "hasDebugLines" | "hasUiOverlay" | "nativeUi">, debugColorTarget: KernelGraphTextureHa…`

### addDeferredForwardOpaquePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, hdrColor: KernelGraphTextureHandle, mainDepth: KernelGraphTextureHandle, shadowDepth: KernelGraphTextureHandle | undefined, hasSte…`

### addDeferredGBufferPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, hdrColor: KernelGraphTextureHandle, mainDepth: KernelGraphTextureHandle, dgbuf: DeferredGBufferTargets, hasSkybox: boolean, hasSte…`

### addDeferredLightingPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, hdrColor: KernelGraphTextureHandle, mainDepth: KernelGraphTextureHandle, shadowDepth: KernelGraphTextureHandle | undefined, dgbuf:…`

### addDeferredSceneDataPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, mainDepth: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat, hasStencil: boolean, existingTemporal?: KernelGraphTextureHandle…`

### addDepthResolvePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, sourceDepth: KernelGraphTextureHandle, dstDepth: KernelGraphTextureHandle, passName?: string, isMsaa?: boolean, options?: { readon…`

### addDirectMergedScenePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, allocated: StandardGraphTargets, isMsaa: boolean) => Result<void, KernelError>`

### addForwardDepthPrepass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, mainDepth: KernelGraphTextureHandle, _hasStencil: boolean, usePositionOnly?: boolean, compositeOnly?: boolean) => Result<void, Ker…`

### addForwardDirectionalShadowRouteAPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: ForwardDirectionalShadowRouteAPassInput) => Result<KernelGraphTextureHandle, KernelError>`
- **Summary**: Installs the authoritative Route A `forward-directional-shadow` pass into `builder`.

### addForwardScreenData

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: ForwardScreenDataInput) => Result<ForwardScreenDataResult, KernelError>`
- **Summary**: Installs the authoritative Route B pre-opaque `forward-screen-data` pass chain into `builder` (`forward-screen-neutral` -> optional `forward-contact-shadow` `r8unorm` -> `forward-screen-compose` 2x2 `

### addForwardScreenShadowOpaquePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, colorTargets: readonly KernelGraphTextureHandle[], resolveTargets: readonly KernelGraphTextureHandle[] | undefined, mainDepth: Ker…`

### addForwardScreenShadowProjectionPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, mainDepth: KernelGraphTextureHandle, shadowDepth: KernelGraphTextureHandle | undefined, forwardShadowMask: KernelGraphTextureHandl…`

### addForwardScreenSurfacePhase

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: ForwardScreenSurfacePhaseInput) => Result<KernelGraphTextureHandle | undefined, KernelError>`
- **Summary**: Emits the pre-opaque Fused Forward Screen Pass (`#5368`) for Route A or Route B, strictly honoring Wave A's `compositeOnly` / `hasExternalDepthTarget` guards.

### addGBufferPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, gbuf: StandardGBufferTargets, compact?: boolean, depthAlreadySeeded?: boolean, decalAtlas?: KernelGraphTextureHandle) => Result<vo…`

### addGeometryRoutingDebugPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, mainDepth: KernelGraphTextureHandle, renderScale?: number) => Result<KernelGraphTextureHandle, KernelError>`

### addHalfSceneDownsamplePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcHdr: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat, surfaceWidth: number, surfaceHeight: number) => Result<KernelGraphT…`

### addHwrtDirectionalShadowPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, screenDepth: KernelGraphTextureHandle, contactMask: KernelGraphTextureHandle, sizeDesc?: { readonly width?: number; readonly heigh…`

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
- **Summary**: Installs the full deferred HZB SSR pipeline onto `KernelRenderGraph` (compute OR WebGL2 `PORTABLE_FRAGMENT` fallback), supporting compact `standard-gbuffer/4` (`gbuffer-b` at `binding(14)` and `bindin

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
- **Signature**: `interface AddKernelPreOpaqueScreenSsaoOptions { hzbEncoding?; resolutionScale?; mainDepth; hzb; destination; width; height; shaders, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `hzbEncoding` | no | `ForwardSsaoHzbEncoding \| undefined` |
| `resolutionScale` | no | `number \| undefined` |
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

### addLensFlarePasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, halfScene: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat, bloomAccum: KernelGraphTextureHandle | undefined, surfaceWidth: …`

### addLinearFxaaPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, src: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat) => Result<KernelGraphTextureHandle, KernelError>`

### addLocalExposurePasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<Frame>, topology: KernelStandardGraphTopology, targets: MutableKernelPipelineTargets, half: Texture) => Result<{ scene: Texture; bloom: Texture; }, KernelError>`

### addMotionBlurPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, targets: MutableKernelPipelineTargets, mainDepth: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat, useMsaaDepth?: boolean, s…`

### addOpaqueFogPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: AddOpaqueFogPassesInput) => Result<void, KernelError>`
- **Summary**: Adds the dedicated post-opaque, pre-cloud/pre-transparent opaque fog pass: - Full Atmosphere active -> `'atmosphere-opaque-composition'` (`atmosphere-compose.wgsl`: fast aerial 1-draw `one + src-alpha

### AddOpaqueFogPassesInput

- **Kind**: `interface`
- **Signature**: `interface AddOpaqueFogPassesInput { shaders; color; resolveTarget?; depth; sampleCount?; atmosphere?; analyticFog?; targets?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `shaders` | yes | `OpaqueFogShaderCache` |
| `color` | yes | `KernelGraphTextureHandle` |
| `resolveTarget` | no | `KernelGraphTextureHandle \| undefined` |
| `depth` | yes | `KernelGraphTextureHandle` |
| `sampleCount` | no | `1 \| 4 \| undefined` |
| `atmosphere` | no | `KernelGraphAtmosphereBundle \| undefined` |
| `analyticFog` | no | `boolean \| undefined` |
| `targets` | no | `KernelPipelineTargets \| undefined` |
| `when` | no | `((frame: KernelStandardPipelineFrame) => boolean) \| undefined` |

### addOpaqueScenePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, colorTargets: readonly KernelGraphTextureHandle[], resolveTargets: readonly KernelGraphTextureHandle[] | undefined, _keepMsaaStore…`

### AddOpaqueScenePassExtraOptions

- **Kind**: `interface`
- **Signature**: `interface AddOpaqueScenePassExtraOptions { passName?; spotShadowDepth?; pointShadowDepth?; explicitQueueRange?; forceLoadColor?; forceLoadDepth?; fogSplitFilter? }`

| Member | Required | Type |
|---|---|---|
| `passName` | no | `string \| undefined` |
| `spotShadowDepth` | no | `KernelGraphTextureHandle \| undefined` |
| `pointShadowDepth` | no | `KernelGraphTextureHandle \| undefined` |
| `explicitQueueRange` | no | `readonly [number, number] \| undefined` |
| `forceLoadColor` | no | `boolean \| undefined` |
| `forceLoadDepth` | no | `boolean \| undefined` |
| `fogSplitFilter` | no | `OpaqueFogSplitFilter \| undefined` |

### addOutputEncodingPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcLinearLdr: KernelGraphTextureHandle, dstOutput: KernelGraphTextureHandle) => Result<void, KernelError>`

### addPlanarDepthPrefilterPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcColor: KernelGraphTextureHandle, srcDepth: KernelGraphTextureHandle, dstOutput: KernelGraphTextureHandle, passName?: string) =>…`

### addPostSceneColorHalfPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcHdr: KernelGraphTextureHandle, hdrFormat: GPUTextureFormat, surfaceWidth: number, surfaceHeight: number, passName?: string, tar…`
- **Summary**: Single shared post-temporal / post-motion-blur half-resolution scene-color downsample pass backed by `POST_SCENE_COLOR_HALF_WGSL` (4-texel `textureLoad` clamped box filter, `hdrFormat`-aware).

### addPresentBlitPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcLdr: KernelGraphTextureHandle, dstOutput: KernelGraphTextureHandle, passName?: string) => Result<void, KernelError>`

### addScDirectLightingGraphPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, ctx: ScDirectPassContext) => Result<void, KernelError>`

### addSkyboxPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, hdrColor: KernelGraphTextureHandle, directOutput: boolean, options?: { readonly resolveTarget?: KernelGraphTextureHandle | undefin…`

### addSparseRcGraphPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, ctx: SparseRcPassContext) => Result<void, KernelError>`

### addSsrSceneColorHistoryPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, srcColor: KernelGraphTextureHandle, dstHistory: KernelGraphTextureHandle) => Result<void, KernelError>`

### addStandardBloomV2Passes

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, targets: MutableKernelPipelineTargets, postHalfColor: KernelGraphTextureHandle | undefined)…`
- **Summary**: Quality-tiered Bloom pyramid (`[bloom-prefilter]` -> `bloom-downsample` / `bloom-downsample-1..N-1` -> `bloom-horizontal-(N-1)..0` + `bloom-vertical-(N-1)..0`), consuming shared `post-scene-color-half

### addStandardOitCompositePass

- **Kind**: `function`
- **Signature**: `<Frame = KernelStandardPipelineFrame>(builder: KernelRenderGraphBuilderLike<Frame>, input: StandardOitCompositePassInput<Frame>) => Result<void, KernelError>`
- **Summary**: Adds the `standard-oit-composite` raster pass consuming resolved `oit-accum` + `oit-weight` targets produced by `standard-oit-accumulate` and blending premultiplied-over onto `targetColor`.

### addStandardOitPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, input: AddStandardOitPassesInput) => Result<OitGraphTargets, KernelError>`
- **Summary**: Emits `standard-oit-accumulate` + `standard-oit-composite` for real ECS PBR WBOIT (#5418).

### AddStandardOitPassesInput

- **Kind**: `interface`
- **Signature**: `interface AddStandardOitPassesInput { topology; targets; targetColor; resolveColor?; depthHandle; depthHasStencil; shadowDepth?; spotShadowDepth?, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `topology` | yes | `KernelStandardGraphTopology` |
| `targets` | yes | `MutableKernelPipelineTargets` |
| `targetColor` | yes | `KernelGraphTextureHandle` |
| `resolveColor` | no | `KernelGraphTextureHandle \| undefined` |
| `depthHandle` | yes | `KernelGraphTextureHandle` |
| `depthHasStencil` | yes | `boolean` |
| `shadowDepth` | no | `KernelGraphTextureHandle \| undefined` |
| `spotShadowDepth` | no | `KernelGraphTextureHandle \| undefined` |
| `pointShadowDepth` | no | `KernelGraphTextureHandle \| undefined` |
| `contactMask` | no | `KernelGraphTextureHandle \| undefined` |
| `forwardHzb` | no | `KernelGraphTextureHandle \| undefined` |
| `forwardSsaoMask` | no | `KernelGraphTextureHandle \| undefined` |
| `ssrHistoryRead` | no | `KernelGraphTextureHandle \| undefined` |
| `lumenHzb` | no | `KernelGraphTextureHandle \| undefined` |
| `lumenSsrBackdrop` | no | `KernelGraphTextureHandle \| undefined` |
| `lumenTranslucencyGi` | no | `KernelGraphTextureHandle \| undefined` |
| `prepareFallbackOit` | no | `( frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, draws: readonly KernelUniform…` |

### addStandardOpaqueFogAndUnfoggedPhase

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], targets: MutableKern…`
- **Summary**: Emits dedicated post-opaque, pre-cloud/pre-transparent opaque fog (`addOpaqueFogPasses`) and optional Forward `main-unfogged` split pass (`forwardOpaqueFogSplit`).

### addStandardOutputV2Phase

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], allocated: StandardG…`

### addStandardTypedShadowPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, targets: ImportedTypedShadowTargets) => Result<void, KernelError>`
- **Summary**: Emits Reverse-Z per-layer raster shadow passes for the 3 typed shadow arrays (`standard-shadow-csm-*`, optional split static CSM cache passes, `standard-shadow-spot-*`, lazy `standard-shadow-point-*`)

### addTonemapGlarePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, passName: string, srcHdr: KernelGraphTextureHandle, glareTex: KernelGraphTextureHandle, dstTarget: KernelGraphTextureHandle, glare…`

### addTransmissionScenePasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, allocated: StandardGraphTargets, transpTargets: readonly KernelGraphTextureHandle[], transp…`

### addTransparentScenePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, colorTargets: readonly KernelGraphTextureHandle[], resolveTargets: readonly KernelGraphTextureHandle[] | undefined, _keepMsaaStore…`

### addUnifiedDepthPrepass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, passName: string, depthTarget: KernelGraphTextureHandle, usePositionOnly?: boolean, compositeOnly?: boolean, occlusionEnabled?: bo…`

### addUnifiedDepthPrepassRetest

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, passName: string, depthTarget: KernelGraphTextureHandle, compositeOnly?: boolean) => Result<void, KernelError>`
- **Summary**: Unified Forward depth prepass (replaces `standard-contact-depth`, `standard-scene-surface-center`, and `standard-forward-depth-prepass` with a single-authority writer supporting 1x, 4x MSAA, stencil d

### addVirtualShadowMapDebugViewportPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, destination: KernelGraphTextureHandle, mainDepth: KernelGraphTextureHandle, dgbuf: DeferredGBufferTargets, vsmProjectedShadow: Ker…`

### addVirtualShadowMapDeferredPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, virtualShadowMapEnabled: boolean, mainDepth: KernelGraphTextureHandle, dgbuf: DeferredGBufferTargets, contactMask: KernelGraphText…`

### addVisibilityBufferGBufferPasses

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, hdrColor: KernelGraphTextureHandle, mainDepth: KernelGraphTextureHandle, dgbuf: DeferredGBu…`

### admitStaticShadowAtlas

- **Kind**: `function`
- **Signature**: `(atlasWidth: number, atlasHeight: number, bytesPerPixel?: number, budgetBytes?: number) => { readonly admitted: boolean; readonly bytes: number; }`
- **Summary**: Budget admission for a persistent static shadow depth atlas.

### aliasLegacyFiveSlotMaterialInput

- **Kind**: `function`
- **Signature**: `(raw: KernelStandardMaterialInput) => KernelStandardMaterialInput`

### allocateOitTargets

- **Kind**: `function`
- **Signature**: `<Frame = KernelStandardPipelineFrame>(builder: KernelRenderGraphBuilderLike<Frame>, options?: OitGraphTargetOptions) => Result<OitGraphTargets, KernelError>`
- **Summary**: Allocates the authoritative 2-target WBOIT pair (`oit-accum`, `oit-weight`) on a render graph, plus 4x MSAA accumulation attachments resolving into the 1x pair when `sampleCount === 4`.

### ANALYTIC_FOG_1X_WGSL

- **Kind**: `const`
- **Signature**: `string`

### ANALYTIC_FOG_BLEND_STATE

- **Kind**: `const`
- **Signature**: `GPUBlendState`
- **Summary**: Premultiplied alpha blend for standalone `analytic-fog`: `out = fog.rgb + dst.rgb * (1 - fog.a)`.

### ANALYTIC_FOG_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### ANALYTIC_FOG_PASS_NAME

- **Kind**: `const`
- **Signature**: `"analytic-fog"`

### ANALYTIC_FOG_POST_PROCESS_ID

- **Kind**: `const`
- **Signature**: `"forgeax.analytic-fog"`

### ANALYTIC_FOG_REVERSE_Z_LINEAR_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `string`

### analyzeCustomWgslForVisibilityShading

- **Kind**: `function`
- **Signature**: `(rawWgsl: string, options?: { readonly entryPoint?: string | undefined; readonly allowTraceableSurfaceUvLowering?: boolean | undefined; }) => AnalyzedCustomWgslEligibility`
- **Summary**: Inspects custom surface or fragment WGSL by building its function call graph and verifying reachable functions, stage builtins, `discard`, derivative ops, and traceable UV sampling.

### AnalyzedCustomWgslEligibility

- **Kind**: `interface`
- **Signature**: `interface AnalyzedCustomWgslEligibility { eligible; derivativePolicy; loweredWgsl?; rejection? }`

| Member | Required | Type |
|---|---|---|
| `eligible` | yes | `boolean` |
| `derivativePolicy` | yes | `VisibilityDerivativePolicy` |
| `loweredWgsl` | no | `string \| undefined` |
| `rejection` | no | `VisibilityMaterialRejection \| undefined` |

### AnalyzedSurfaceV1Module

- **Kind**: `interface`
- **Signature**: `interface AnalyzedSurfaceV1Module { cleanedWgsl; preambleWgsl; hasModule; hasEvaluateSurface; hasDeformVertex; hasFinishSurface; finishReturnsVec4; switches }`

| Member | Required | Type |
|---|---|---|
| `cleanedWgsl` | yes | `string` |
| `preambleWgsl` | yes | `string` |
| `hasModule` | yes | `boolean` |
| `hasEvaluateSurface` | yes | `boolean` |
| `hasDeformVertex` | yes | `boolean` |
| `hasFinishSurface` | yes | `boolean` |
| `finishReturnsVec4` | yes | `boolean` |
| `switches` | yes | `SurfaceV1PreambleSwitches` |

### analyzeSurfaceV1Module

- **Kind**: `function`
- **Signature**: `(rawWgsl: string | undefined, shadingModel: KernelShadingModel, explicitSwitches?: SurfaceV1PreambleSwitches) => AnalyzedSurfaceV1Module`

### appendLodChainVelocityDraws

- **Kind**: `function`
- **Signature**: `(draws: SceneVelocityDrawItem[], lodChain: { readonly allMeshKeys: readonly KernelResourceKey[]; readonly activeMeshKeys: ReadonlySet<KernelResourceKey>; }, scopeKey: (k: KernelResourceKey) => Kernel…`

### applyCustomGroup1Wgsl

- **Kind**: `function`
- **Signature**: `(bindingsWgsl: string, custom?: Kernel4BglCustomSurfaceOptions) => string`

### applyPassViewportScissor

- **Kind**: `function`
- **Signature**: `(pass: KernelGraphRasterEncoder, frame: KernelStandardPipelineFrame) => void`

### applyTsrJitterToCamera

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput, frameIndex: number, renderWidth: number, renderHeight: number, renderScale: number, usePrimePeriod?: boolean, out?: TsrCameraJitterScratch) => KernelStandardCamera…`
- **Summary**: Applies subpixel Halton(2,3) jitter to a camera's projection & viewProj matrices (preserving `unjitteredViewProj` and `jitterNdc` for TAA, TSR & Lumen HWRT reprojection).

### areVisibilityShadingBinKeysEqual

- **Kind**: `function`
- **Signature**: `(a: VisibilityShadingBinKey, b: VisibilityShadingBinKey) => boolean`
- **Summary**: Exact field-by-field `ShadingBinKey` comparator used after hash bucket lookup so hash collisions never alias incompatible programs, bindings, uniform ranges, parameter versions, or geometry pages.

### assembleVelocityDrawItem

- **Kind**: `function`
- **Signature**: `(rec: VelocityMeshRecordInput, currModel: Float32Array, prevModel: Float32Array, moved: boolean, affinePoint: boolean, skinDraw: PreparedSkinVelocityDrawLike | undefined, customVel: VelocityCustomSur…`

### assignCustomCardCaptureQueueEntry

- **Kind**: `function`
- **Signature**: `(list: readonly CustomCardCaptureQueueEntry[], existingQueue: number | undefined, shaderId: ShaderProgramId, allocQueue: () => number | undefined) => { readonly queue: number | undefined; readonly li…`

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

### ATMOSPHERE_EXTINCTION_BLEND_STATE

- **Kind**: `const`
- **Signature**: `GPUBlendState`
- **Summary**: Multiplicative extinction blend for full RGB `atmosphere-opaque-composition` draw 1.

### ATMOSPHERE_EXTRAS_KEY

- **Kind**: `const`
- **Signature**: `"atmosphere"`

### ATMOSPHERE_FAST_AERIAL_BLEND_STATE

- **Kind**: `const`
- **Signature**: `GPUBlendState`
- **Summary**: Single-draw premultiplied transmittance blend for fast aerial `atmosphere-opaque-composition`.

### ATMOSPHERE_INSCATTER_BLEND_STATE

- **Kind**: `const`
- **Signature**: `GPUBlendState`
- **Summary**: Additive inscatter blend for full RGB `atmosphere-opaque-composition` draw 2.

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

### ATMOSPHERE_OPAQUE_COMPOSITION_PASS_NAME

- **Kind**: `const`
- **Signature**: `"atmosphere-opaque-composition"`

### ATMOSPHERE_OPAQUE_FOG_HANDLED_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"opaque-fog-handled"`

### ATMOSPHERE_SKY_FEATURE_NAME

- **Kind**: `const`
- **Signature**: `"kernel.atmosphere-sky"`

### AtmosphereCloudSkyCaptureInput

- **Kind**: `interface`
- **Signature**: `interface AtmosphereCloudSkyCaptureInput { transmittance; distantSkyLight; planetRadiusMeters; atmosphereHeightMeters }`
- **Summary**: Pre-opaque atmosphere inputs handed to volumetric clouds when capturing into the SkyLight cubemap.

| Member | Required | Type |
|---|---|---|
| `transmittance` | yes | `KernelGraphTextureHandle` |
| `distantSkyLight` | yes | `KernelGraphTextureHandle` |
| `planetRadiusMeters` | yes | `number` |
| `atmosphereHeightMeters` | yes | `number` |

### AtmosphereCloudSkyCapturePrepared

- **Kind**: `interface`
- **Signature**: `interface AtmosphereCloudSkyCapturePrepared { shader; bindings }`
- **Summary**: Shader and binding set prepared once per SkyLight cubemap capture for all 6 cube faces.

| Member | Required | Type |
|---|---|---|
| `shader` | yes | `ShaderProgramId` |
| `bindings` | yes | `BindingSetId` |

### AtmosphereCloudSkyCaptureSource

- **Kind**: `interface`
- **Signature**: `interface AtmosphereCloudSkyCaptureSource { getSignature; prepare }`
- **Summary**: Optional volumetric-cloud capture hook consumed by the SkyLight cubemap pass (`ibl-cloud-face-*`), mirroring UE 5.9 `ReflectionEnvironmentRealTimeCapture.cpp` (SkyAtmosphere + VolumetricCloud rendered

| Member | Required | Type |
|---|---|---|
| `getSignature` | yes | `(cameraPosition?: readonly [number, number, number]) => string \| undefined` |
| `prepare` | yes | `(frame: KernelStandardPipelineFrame, resources: KernelGraphFrameResources, atmos…) => AtmosphereCloudSkyCapturePrepared \| undefined` |

### AtmosphereSkyIblBinding

- **Kind**: `interface`
- **Signature**: `interface AtmosphereSkyIblBinding { skySh?; textureId; mipCount }`

| Member | Required | Type |
|---|---|---|
| `skySh` | no | `Float32Array \| undefined` |
| `textureId` | yes | `TextureId` |
| `mipCount` | yes | `number` |

### AtmosphereSkyKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface AtmosphereSkyKernelFeatureHandle { feature; aerialFeature?; iblFeature?; setSunDirection; setParams; getSnapshot?; syncIbl?; setCloudShadowSource, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `aerialFeature` | no | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `iblFeature` | no | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `setSunDirection` | yes | `(dir: readonly [number, number, number]) => void` |
| `setParams` | yes | `(params: AtmosphereSkyRuntimeParams) => void` |
| `getSnapshot` | no | `() => AtmosphereSkyRuntimeParams` |
| `syncIbl` | no | `(active: boolean, signature: string \| undefined, useSh?: boolean) => { readonly binding: AtmosphereSkyIblBinding \| undefined; re…` |
| `setCloudShadowSource` | yes | `(source: KernelStandardCloudShadowSource \| undefined) => void` |
| `setCloudSkyCaptureSource` | no | `(source: AtmosphereCloudSkyCaptureSource \| undefined) => void` |
| `refreshIblIfCloudChanged` | no | `(cameraPosition?: readonly [number, number, number]) => void` |
| `dispose` | yes | `() => void` |

### AtmosphereSkyKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface AtmosphereSkyKernelFeatureOptions { name?; stage?; aerialStage?; hdrFormat?; supportsCompute?; ownsOpaqueFog?; sunDirection?; sunColor?, … (+27) }`

### AtmosphereSkyRuntimeParams

- **Kind**: `type`
- **Signature**: `type AtmosphereSkyRuntimeParams = Partial< Omit< AtmosphereSkyKernelFeatureOptions, 'name' | 'stage' | 'hdrFormat' | 'enabled' | 'fastAerialDepth' > >`

### AUTO_EXPOSURE_CANDIDATE_BUFFER_KEY

- **Kind**: `const`
- **Signature**: `"auto-exposure-candidate"`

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

### BACKGROUND_CUBE_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `36`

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

### beginSparseRcFrame

- **Kind**: `function`
- **Signature**: `(state: SparseRcState) => void`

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

### bindAtmosphereTransport

- **Kind**: `function`
- **Signature**: `(res: KernelGraphFrameResources, b: ReturnType<KernelGraphFrameResources["beginBindingSet"]>, frame: KernelStandardPipelineFrame, fast: boolean, trans: KernelGraphTextureHandle, multi: KernelGraphTex…`
- **Summary**: Both graph owners use the same compose entry points and binding contract.

### bindFallbackCustomSurfaceResources

- **Kind**: `function`
- **Signature**: `(frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, builder: ReturnType<KernelGraphFrameResources["beginBindingSet"]>, draw: KernelUniformFallbackDraw) => void`

### BINDING_KIND_BUFFER

- **Kind**: `const`
- **Signature**: `3`

### BINDING_KIND_DYNAMIC_TEXTURE

- **Kind**: `const`
- **Signature**: `1`

### BINDING_KIND_MATERIAL_SLOT

- **Kind**: `const`
- **Signature**: `38`

### BINDING_KIND_MESH_IB

- **Kind**: `const`
- **Signature**: `37`

### BINDING_KIND_MESH_VB

- **Kind**: `const`
- **Signature**: `36`

### BINDING_KIND_SAMPLER

- **Kind**: `const`
- **Signature**: `4`

### BINDING_KIND_SCENE_BOUNDS

- **Kind**: `const`
- **Signature**: `9`

### BINDING_KIND_SCENE_INSTANCE_ROWS

- **Kind**: `const`
- **Signature**: `10`

### BINDING_KIND_SCENE_LIGHT_TREE

- **Kind**: `const`
- **Signature**: `17`

### BINDING_KIND_SCENE_LIGHTS

- **Kind**: `const`
- **Signature**: `16`

### BINDING_KIND_SCENE_OBJECTS

- **Kind**: `const`
- **Signature**: `39`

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

### BINDING_KIND_SCENE_RT_TEX_TABLE

- **Kind**: `const`
- **Signature**: `18`

### BINDING_KIND_SCENE_RT_TRIANGLES

- **Kind**: `const`
- **Signature**: `8`

### BINDING_KIND_SCENE_SC_ALBEDO_ATLAS

- **Kind**: `const`
- **Signature**: `24`

### BINDING_KIND_SCENE_SC_CARD_PAGES

- **Kind**: `const`
- **Signature**: `21`

### BINDING_KIND_SCENE_SC_CARDS

- **Kind**: `const`
- **Signature**: `20`

### BINDING_KIND_SCENE_SC_DEPTH_ATLAS

- **Kind**: `const`
- **Signature**: `23`

### BINDING_KIND_SCENE_SC_DIRECT_ATLAS

- **Kind**: `const`
- **Signature**: `28`

### BINDING_KIND_SCENE_SC_DIRECT_STORAGE

- **Kind**: `const`
- **Signature**: `31`

### BINDING_KIND_SCENE_SC_EMISSIVE_ATLAS

- **Kind**: `const`
- **Signature**: `26`

### BINDING_KIND_SCENE_SC_FINAL_ATLAS

- **Kind**: `const`
- **Signature**: `30`

### BINDING_KIND_SCENE_SC_FINAL_STORAGE

- **Kind**: `const`
- **Signature**: `33`

### BINDING_KIND_SCENE_SC_INDIRECT_ATLAS

- **Kind**: `const`
- **Signature**: `29`

### BINDING_KIND_SCENE_SC_INDIRECT_STORAGE

- **Kind**: `const`
- **Signature**: `32`

### BINDING_KIND_SCENE_SC_MESH_CARDS

- **Kind**: `const`
- **Signature**: `19`

### BINDING_KIND_SCENE_SC_NORMAL_ATLAS

- **Kind**: `const`
- **Signature**: `25`

### BINDING_KIND_SCENE_SC_PAGE_STATE

- **Kind**: `const`
- **Signature**: `34`

### BINDING_KIND_SCENE_SC_PAGE_TABLE

- **Kind**: `const`
- **Signature**: `22`

### BINDING_KIND_SCENE_SC_PARAMS

- **Kind**: `const`
- **Signature**: `27`

### BINDING_KIND_SCENE_SC_TILE_SHADOW_DS

- **Kind**: `const`
- **Signature**: `35`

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

### bindV2CandidateBuffer

- **Kind**: `function`
- **Signature**: `(b0: ReturnType<KernelGraphFrameResources["beginBindingSet"]>, frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, ae: AutoExposureCandidateBinding) => void`

### bitsToF32

- **Kind**: `function`
- **Signature**: `(bits: number) => number`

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
- **Signature**: `type BrowserDynamicImageSource = unknown`

### BufferId

- **Kind**: `type`
- **Signature**: `type BufferId = number & { readonly __kernelBrand: 'BufferId' }`

### buildAsyncExternalReceipt

- **Kind**: `function`
- **Signature**: `(frameId: number, sceneRevision: number) => FrameSubmitReceipt`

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

### buildBridgeVelocityEntityExtra

- **Kind**: `function`
- **Signature**: `<TEntry extends { readonly meshHandle: number; readonly materialHandles: readonly number[]; }>(opts: { readonly writeAllStaticVelocity: boolean; readonly emitMaterialClassification?: boolean | undefi…`

### buildClusterLodAssetTierProxy

- **Kind**: `function`
- **Signature**: `(tables: ClusterLodAssetTables, levelRanges: readonly (readonly [number, number])[], groupLevelZeroBased: boolean) => ClusterLodAssetTierProxy`
- **Summary**: Builds an O(1) spatial-error tier proxy once when a Cluster LOD asset is registered.

### buildClusterLodDebugRasterWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterLodDecideWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterLodDirectPullWgsl

- **Kind**: `function`
- **Signature**: `() => string`
- **Summary**: Direct visible-cluster vertex-pulling raster shader (zero 32-bit index copy).

### buildClusterLodDualViewStreamingRequestWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterLodEmitVisibleWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterLodEmitWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterLodFinishWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterLodHierarchy

- **Kind**: `function`
- **Signature**: `(tables: ClusterLodAssetTables, levelRanges: readonly (readonly [number, number])[]) => ClusterLodHierarchyData`
- **Summary**: Builds a flat binary spatial BVH over all potentially-emittable clusters in an asset.

### buildClusterLodHzbCullWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterLodHzbRetestWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterLodInitWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterLodStreamingRequestWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterLodTraverseWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildClusterVisibilityViewportWgsl

- **Kind**: `function`
- **Signature**: `(clusterTriangles?: boolean) => string`
- **Summary**: Fullscreen Cluster LOD & Visibility Buffer debug visualizer WGSL supporting all 9 technical modes: 0 = visibility-triangles 1 = visibility-material-bins 2 = visibility-draw-rows 3 = visibility-overvie

### buildCompactVsOutStructWgsl

- **Kind**: `function`
- **Signature**: `(cfg?: CompactVsOutConfig) => string`

### buildCompressedSkinningVertexWgsl

- **Kind**: `function`
- **Signature**: `(jointArrayIdent?: string) => string`

### buildCustomShaderAttachments

- **Kind**: `function`
- **Signature**: `(options: KernelStandardCustomShaderOptions, isDepthOnly: boolean, hdrFormat: GPUTextureFormat) => Partial<Parameters<KernelAssetApi["registerShaderProgram"]>[0]>`

### buildCustomShaderPipelineOptions

- **Kind**: `function`
- **Signature**: `(options: KernelStandardCustomShaderOptions) => Partial<Parameters<KernelAssetApi["registerShaderProgram"]>[0]>`

### buildCustomShadowQueueEntry

- **Kind**: `function`
- **Signature**: `(shaders: ReadonlyMap<KernelResourceKey, CachedCustomShaderRecord>, queue: number, shaderId: ShaderProgramId, depthPrepassShaderId: ShaderProgramId | undefined, screenShadowKey: KernelResourceKey | u…`

### buildFallbackLightingPayload

- **Kind**: `function`
- **Signature**: `(input: Omit<KernelStandardFrameInput, "objects">) => { readonly fallbackLightDir: readonly [number, number, number]; readonly fallbackLightColorIntensity: readonly [number, number, number, number]; …`

### buildFixedValueCompactShadeWgsl

- **Kind**: `function`
- **Signature**: `(hdrFormat?: CompactShadeHdrStorageFormat) => string`

### buildFixedValueShadeBindGroupLayout

- **Kind**: `function`
- **Signature**: `(hdrFormat: CompactShadeHdrStorageFormat) => readonly KernelBindGroupLayoutEntry[]`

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

### buildGeometryRoutingPackWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildGeometryRoutingRasterWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildGtaoApplyWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildGtaoDenoiseWgsl

- **Kind**: `function`
- **Signature**: `(axis: "horizontal" | "vertical") => string`

### buildGtaoHorizonWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildKernel4BglCustomCardCaptureWgsl

- **Kind**: `function`
- **Signature**: `(rawOptions: Kernel4BglCustomSurfaceOptions) => string`
- **Summary**: Composes a 4-BGL Lumen Surface Cache Card Capture MRT WGSL program (`albedo`, `normal`, `emissive`) reusing the exact `@group(1)` bindings, vertex deformation, and fragment `evaluate_surface` hook of 

### buildKernel4BglCustomDeferredGbufferWgsl

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomSurfaceOptions, compact?: boolean, withTemporal?: boolean) => string`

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

### buildKernel4BglCustomSurfaceProgram

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomSurfaceOptions) => SceneShaderSource`
- **Summary**: Composes a custom 4-BGL surface WGSL program sharing the exact View/Scene/Instance bindings, 48-light Cook-Torrance GGX lighting, shadow PCF, HDR IBL, and fog of `WGSL_KERNEL_4BGL_PBR`.

### buildKernel4BglCustomSurfaceWgsl

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomSurfaceOptions) => string`

### buildKernel4BglPbrOitWgsl

- **Kind**: `function`
- **Signature**: `(options?: Kernel4BglPbrOitOptions) => string`
- **Summary**: Builds a real ECS 4-BGL PBR WBOIT shader publishing BOTH `@fragment fn fs_oit` (straight over) and `@fragment fn fs_oit_premultiplied` (premultiplied over) returning `OitOutput`.

### buildKernel4BglPbrProgram

- **Kind**: `function`
- **Signature**: `(options?: Kernel4BglPbrOptions) => SceneShaderSource`
- **Summary**: Parameterized 4-BGL PBR shader builder for capability-gated variants (Route A/B, no-point-shadow, manual LTC, unfogged).

### buildKernel4BglPbrWgsl

- **Kind**: `function`
- **Signature**: `(options?: Kernel4BglPbrOptions) => string`

### buildKernelDeferredLightingWgsl

- **Kind**: `function`
- **Signature**: `(options?: KernelDeferredLightingOptions) => string`
- **Summary**: Builds the authoritative Deferred Lighting WGSL shader aligned with `packages/shader/src/standard-deferred-lighting.wgsl` and Wave A/B/C/D contracts.

### buildKernelDepthPyramidPlan

- **Kind**: `function`
- **Signature**: `(width: number, height: number, options?: { readonly paddedView?: boolean; readonly mipLevelLimit?: number; }) => KernelDepthPyramidPlan`
- **Summary**: Derives the HZB pyramid extent and mip chain for a view of `width x height`.

### buildKernelTextureDesc

- **Kind**: `function`
- **Signature**: `(input: KernelStandardTextureInput, cfg: ReturnType<typeof resolveTextureUploadConfig>, updateTextureId: TextureId | undefined) => KernelTextureDesc`

### buildKernelUnbiasedShadowCullWgsl

- **Kind**: `function`
- **Signature**: `(skinned: boolean, alphaMap: boolean) => string`
- **Summary**: Texture-only caster used by the Three adapter when shadow culling differs from surface culling.

### buildKernelUniformCustomSurfaceWgsl

- **Kind**: `function`
- **Signature**: `(options: { readonly spec: KernelUniformFallbackSurfaceSpec; readonly skinned: boolean; readonly ltcManualBilinear: boolean; readonly featureFlags: number; readonly routeB: boolean; }) => string`

### buildKernelUniformPbrOitWgsl

- **Kind**: `function`
- **Signature**: `(options?: KernelUniformPbrOitOptions) => string`
- **Summary**: Builds a WebGL2 Uniform-Buffer PBR or Unlit WBOIT shader publishing BOTH `fs_oit` and `fs_oit_premultiplied` returning `OitOutput`.

### buildKernelUniformPbrWgsl

- **Kind**: `function`
- **Signature**: `(options?: KernelUniformPbrOptions) => string`
- **Summary**: Uniform-buffer 3D PBR shader requiring zero storage buffers (WebGL2 WASM & GLES 3.2): - Reverse-Z 2-typed-array shadows (`t_shadow_csm`, `t_shadow_spot`) with GLES manual compare & `-viewZ` CSM select

### buildLazyDeferredGbufferQueueEntry

- **Kind**: `function`
- **Signature**: `(shaders: Map<KernelResourceKey, CachedCustomShaderRecord>, registerLazy: (key: KernelResourceKey, code: string, options: KernelStandardCustomShaderOptions) => void, queue: number, shaderKey: KernelR…`

### buildMainClusterLodViewInput

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput, width: number, height: number, cfg: ResolvedClusterLodConfig) => ClusterLodViewInput`

### buildMaterialBinClearWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildMaterialBinCountWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildMaterialBinReserveWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildMaterialBinScatterWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildMaterialsByIdMap

- **Kind**: `function`
- **Signature**: `(materialsByKey: ReadonlyMap<KernelResourceKey, CachedMaterialRecord>, out: Map<MaterialId, CachedMaterialRecord>) => Map<MaterialId, CachedMaterialRecord>`

### buildOrthographicGroupErrors

- **Kind**: `function`
- **Signature**: `(tables: ClusterLodAssetTables, levelRanges: readonly (readonly [number, number])[]) => Float32Array`
- **Summary**: Orthographic projected edge scale is one for every group in an instance.

### buildPlanarExtraBindings

- **Kind**: `function`
- **Signature**: `(rec: FrameRecorder, capHasShadow: boolean, cachedShadowTextureId: TextureOrTempId | undefined, envCubeTextureId: TextureOrTempId | undefined) => BindingSetId | 0`

### buildPreOpaqueAtmosphereBackgroundWgsl

- **Kind**: `function`
- **Signature**: `(source?: string) => string`

### buildSnappedCascadeOrthoVp

- **Kind**: `function`
- **Signature**: `(center: readonly [number, number, number], radius: number, dir: readonly [number, number, number], up: readonly [number, number, number], pullback: number, tileDim: number, viewScratch: Float32Array…`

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

### buildStandardTopologyKey

- **Kind**: `function`
- **Signature**: `(input: Omit<KernelStandardFrameInput, "objects">, base: StandardTopologyBaseInput, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[]) => { readonly topology: KernelStandardGraphT…`

### buildStandardVertexWgsl

- **Kind**: `function`
- **Signature**: `(skinned: boolean, custom?: Kernel4BglCustomSurfaceOptions, opaqueInputs?: { readonly uv: boolean; readonly gradient: boolean; }) => string`

### buildStreamingSnapshotMaterialFallback

- **Kind**: `function`
- **Signature**: `(args: { readonly materialSlots: readonly number[]; readonly pubClusters: readonly { readonly sourceClusterId: number; readonly producer: number; readonly consumer: number; readonly firstIndex: numbe…`
- **Summary**: rebuilds per-material `fallbackIndices` and `fallbackSubmeshes` for a streamed snapshot's active cluster subset so single-instance overflow fallback draws exact material sections.

### buildTangentFrame32VertexDecodeWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildTier1CustomMaterialLayout

- **Kind**: `function`
- **Signature**: `(activeSlots: readonly number[], maxSampledTexturesPerStage?: number, reservedStageTextures?: number) => readonly KernelCustomMaterialLayoutEntry[]`

### buildTsrFeatureFlagsMask

- **Kind**: `function`
- **Signature**: `(leanTemporal: boolean, reprojectionFieldEnabled: boolean, useCompute: boolean, thinGeometryEnabled: boolean, pixelAnimationClampEnabled: boolean) => number`
- **Summary**: Explicit producer/consumer boundary for the three independent spatial/temporal coverage and occlusion streams around TSR: 1.

### buildUniformCustomSurfaceBindGroupLayouts

- **Kind**: `function`
- **Signature**: `(mode: "standard" | "skinned", float16Filterable: boolean, featureFlags: number, spec: KernelUniformFallbackSurfaceSpec) => readonly (readonly KernelBindGroupLayoutEntry[])[]`

### buildUniformPbrBindGroupLayouts

- **Kind**: `function`
- **Signature**: `(mode: "standard" | "skinned" | "instanced", float16Filterable?: boolean, featureFlags?: number, textureMask?: number) => readonly (readonly KernelBindGroupLayoutEntry[])[]`

### buildVisibilityBarycentricDerivativesWgsl

- **Kind**: `function`
- **Signature**: `(options?: VisibilitySurfaceReconstructionWgslOptions) => string`
- **Summary**: Emits the complete WGSL surface reconstruction, perspective barycentric quotient-rule differentiation, and explicit-gradient sampling helper library for compute shading.

### buildVisibilityCompactShadeProgram

- **Kind**: `function`
- **Signature**: `(input: CompactShadeShaderBuildInput) => CompactShadeProgramBuildResult`
- **Summary**: Builds a single-source Visibility Buffer Compact GBuffer compute shader (`@workgroup_size(64)`) after verifying compile-time material eligibility.

### buildVisibilityRasterManualIndexWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVisibilityRasterPrimitiveIndexWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmAllocatePagesWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmClearDirtySlotsWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmCopyProjectedShadowWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmCullClustersEmitWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmCullRegularCastersWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmDebugViewportWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmDirectionalProjectionWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmFinishClustersWindowWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmMarkPagesWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmPrepareAndInvalidateWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmRasterMaskedWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildVsmRasterOpaqueWgsl

- **Kind**: `function`
- **Signature**: `(cluster?: boolean) => string`

### BuiltCompactShadeProgram

- **Kind**: `interface`
- **Signature**: `interface BuiltCompactShadeProgram { wgsl; entryPoint; workgroupSize; tier; programKey; derivativePolicy; includeIndexBuffer; hdrStorageFormat, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `wgsl` | yes | `string` |
| `entryPoint` | yes | `string` |
| `workgroupSize` | yes | `64` |
| `tier` | yes | `0 \| 1` |
| `programKey` | yes | `StandardMaterialProgramKey` |
| `derivativePolicy` | yes | `VisibilityDerivativePolicy` |
| `includeIndexBuffer` | yes | `boolean` |
| `hdrStorageFormat` | yes | `CompactShadeHdrStorageFormat` |
| `totalUboFloats` | yes | `number` |
| `extraVec4Count` | yes | `number` |
| `activeSlots` | yes | `readonly number[]` |
| `bindings` | yes | `readonly CompactShadeBindingEntry[]` |
| `requiredLimits` | yes | `VisibilityRequiredStageLimits` |

### BuiltinResources

- **Kind**: `class`
- **Signature**: `class BuiltinResources { create(), take(), shader(), scene(), fullscreen() }`

### BuiltStandardMaterial4BglProgram

- **Kind**: `interface`
- **Signature**: `interface BuiltStandardMaterial4BglProgram { source; wgsl; tier; pass; programKey; layoutFamilyId; customMaterialLayout; kernelCustomMaterialLayout, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `SceneShaderSource` |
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

### CachedCustomShaderRecord

- **Kind**: `interface`
- **Signature**: `interface CachedCustomShaderRecord { source?; compiledShaderId?; code; options }`

| Member | Required | Type |
|---|---|---|
| `source` | no | `SceneShaderSource` |
| `compiledShaderId` | no | `ShaderProgramId \| undefined` |
| `code` | yes | `string` |
| `options` | yes | `KernelStandardCustomShaderOptions` |

### CachedDepthTextureSlot

- **Kind**: `class`
- **Signature**: `class CachedDepthTextureSlot { ensure(), destroy(), reset() }`
- **Summary**: Manages a persistent resized auxiliary render-attachment texture slot.

### CachedMaterialRecord

- **Kind**: `interface`
- **Signature**: `interface CachedMaterialRecord { uniformStandardOnly?; standardParent?; materialId; revision?; skinnedMaterialId?; skinnedQueue?; skinnedHasCustomShadow?; clipCapMaterialId?, … (+21) }`
- **Summary**: Each record is one instance.

| Member | Required | Type |
|---|---|---|
| `uniformStandardOnly` | no | `boolean \| undefined` |
| `standardParent` | no | `StandardMaterialParent \| undefined` |
| `materialId` | yes | `MaterialId` |
| `revision` | no | `number \| undefined` |
| `skinnedMaterialId` | no | `MaterialId \| undefined` |
| `skinnedQueue` | no | `number \| undefined` |
| `skinnedHasCustomShadow` | no | `boolean \| undefined` |
| `clipCapMaterialId` | no | `MaterialId \| undefined` |
| `clipCapSkinnedMaterialId` | no | `MaterialId \| undefined` |
| `input` | yes | `KernelStandardMaterialInput` |
| `params` | yes | `Float32Array` |
| `transparent` | yes | `boolean` |
| `masked` | yes | `boolean` |
| `canDiscard` | yes | `boolean` |
| `unlit` | yes | `boolean` |
| `skinned` | yes | `boolean` |
| `queue` | yes | `number` |
| `baseColor` | yes | `[number, number, number, number]` |
| `emissive` | yes | `[number, number, number]` |
| `roughness` | yes | `number` |
| `metallic` | yes | `number` |
| `baseColorTexId` | yes | `TextureId \| undefined` |
| `normalTexId` | no | `TextureId \| undefined` |
| `metallicRoughnessTexId` | no | `TextureId \| undefined` |
| `emissiveTexId` | no | `TextureId \| undefined` |
| `occlusionTexId` | no | `TextureId \| undefined` |
| `samplerId` | no | `SamplerId \| undefined` |
| `customBindingTexIds` | no | `readonly (TextureId \| undefined)[] \| undefined` |
| `uniformFallbackSurface` | no | `KernelUniformFallbackSurfaceSpec \| undefined` |

### CachedMeshRecord

- **Kind**: `interface`
- **Signature**: `interface CachedMeshRecord { meshId; skinned; indexCount; vertexCount; isUint32Index; topologyCode?; vertexStrideBytes?; vertexStreams?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `meshId` | yes | `MeshId` |
| `skinned` | yes | `boolean` |
| `indexCount` | yes | `number` |
| `vertexCount` | yes | `number` |
| `isUint32Index` | yes | `boolean` |
| `topologyCode` | no | `number \| undefined` |
| `vertexStrideBytes` | no | `number \| undefined` |
| `vertexStreams` | no | `\| readonly KernelMeshVertexStreamDesc[] \| undefined` |
| `hasSplitStreams` | no | `boolean \| undefined` |
| `revision` | no | `number \| undefined` |
| `hasExternalVb` | no | `boolean \| undefined` |
| `submeshes` | yes | `readonly { readonly firstIndex: number; readonly indexCount: number; readonly baseVertex: number; r…` |
| `boundsMin` | yes | `readonly [number, number, number]` |
| `boundsMax` | yes | `readonly [number, number, number]` |

### CameraFrustumRays

- **Kind**: `interface`
- **Signature**: `interface CameraFrustumRays { nearPts; farPts; dNear; dFar }`

| Member | Required | Type |
|---|---|---|
| `nearPts` | yes | `readonly number[]` |
| `farPts` | yes | `readonly number[]` |
| `dNear` | yes | `number` |
| `dFar` | yes | `number` |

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

### cameraPropagatesSceneAlpha

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput) => boolean`

### canAssignAutoQueue

- **Kind**: `function`
- **Signature**: `(queue: number | undefined) => boolean`

### canMergeDirectForwardOutput

- **Kind**: `function`
- **Signature**: `(input: Omit<KernelStandardFrameInput, "objects">, output: { readonly directTargetOutput: boolean; readonly outputColorFormats: readonly GPUTextureFormat[]; }, host: StandardRendererPassHost) => bool…`

### CANONICAL_VERTEX_LAYOUT_SIGNATURES

- **Kind**: `const`
- **Signature**: `readonly (readonly [number, string])[]`

### CanonicalMaterialTextureSlotName

- **Kind**: `type`
- **Signature**: `type CanonicalMaterialTextureSlotName = (typeof STANDARD_MATERIAL_TEXTURE_SLOTS)[number]`

### canonicalStandardMaterialSlotName

- **Kind**: `function`
- **Signature**: `(slotIndex: number) => CanonicalMaterialTextureSlotName`

### canUseStandardOpaquePbr

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput) => boolean`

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
- **Signature**: `class CapsuleShadowTileBinner { ensureTileWords(), trimToBaseline(), bin(), scatterCapsuleTileIndices() }`
- **Summary**: Zero-allocation steady-state capsule shadow sorter & 16x16 screen-tile binner.

### capsuleTileTableWords

- **Kind**: `function`
- **Signature**: `(width: number, height: number) => number`
- **Summary**: Tile table words for a lighting target: headers plus the shared index pool.

### ChangedShadowBoundsTracker

- **Kind**: `class`
- **Signature**: `class ChangedShadowBoundsTracker { reset(), markUnbounded(), recordBox(), recordTransformedBox(), mergeFrom(), intersectsFrustum() }`
- **Summary**: Zero-allocation accumulator for world-space AABBs of shadow casters that moved, were inserted, updated, or removed since the last shadow evaluation.

### checkStageResourceLimits

- **Kind**: `function`
- **Signature**: `(required: VisibilityRequiredStageLimits, limits: VisibilityShadeDeviceLimits | undefined) => VisibilityMaterialRejection | undefined`

### clampExtendedMapsForSplitSupport

- **Kind**: `function`
- **Signature**: `(extMaps: KernelStandardMaterialInput["extendedMaps"], splitStreams: boolean) => KernelStandardMaterialInput["extendedMaps"]`

### clampTsrMaxHistorySamples

- **Kind**: `function`
- **Signature**: `(samples: number | undefined) => number`

### classifyMaterialEarlyPassRouting

- **Kind**: `function`
- **Signature**: `(input: MaterialEarlyPassRoutingInput) => MaterialEarlyPassRoutingResult`

### classifyMaterialForTsrCoverage

- **Kind**: `function`
- **Signature**: `(mat: MaterialAsset | undefined, finishSurfaceOnly?: boolean) => { readonly materialClass: number; readonly forwardOnlyInDeferred: boolean; }`

### classifyOitMaterial

- **Kind**: `function`
- **Signature**: `(material: OitMaterialEligibilityInput) => OitTransparentDrawEligibility`
- **Summary**: Classifies a high-level material / draw input for Weighted Blended OIT eligibility.

### classifyOitTransparentDraw

- **Kind**: `function`
- **Signature**: `(input: OitTransparentDrawInput) => OitTransparentDrawEligibility`
- **Summary**: Classifies one transparent draw for Weighted Blended OIT accumulation, ported verbatim from `9f09ae2490~1:packages/render/src/oit/eligibility.ts`.

### classifyVisibilityMaterialEligibility

- **Kind**: `function`
- **Signature**: `(input: VisibilityMaterialEligibilityInput) => VisibilityMaterialEligibilityResult`

### classifyVisibilityViewEligibility

- **Kind**: `function`
- **Signature**: `(view: VisibilityViewEligibilityContext) => VisibilityMaterialRejection | undefined`
- **Summary**: Validates view-wide preconditions for Visibility Buffer Compact Deferred production.

### clearFallbackSkinSliceCache

- **Kind**: `function`
- **Signature**: `(cache: FallbackSkinSliceCache) => void`

### CLUSTER_LOD_BATCH_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `32`
- **Summary**: 32-byte per-batch dispatch metadata uniform (`8` x `u32` words).

### CLUSTER_LOD_CLUSTER_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `32`
- **Summary**: 32-byte little-endian Cluster table stride (`8` x `u32`/`f32` words).

### CLUSTER_LOD_COUNTERS_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: 16-byte per-instance atomic/read counter stride (`[used, failed, emittedClusters, emittedTris]`).

### CLUSTER_LOD_DEBUG_RASTER_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`
- **Summary**: Auxiliary debug-ID raster shader for `cluster-lod-*` viewport output modes.

### CLUSTER_LOD_DEBUG_RASTER_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `32`
- **Summary**: 32-byte per-draw debug-raster uniform (`8` x `u32` words).

### CLUSTER_LOD_DEBUG_TRI_STRIDE_ALIGN

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: `16` `vec4<u32>` records = `256` bytes (`minStorageBufferOffsetAlignment`) per batched debug-triangle slice alignment.

### CLUSTER_LOD_DEBUG_TRI_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: 16-byte per-emitted-triangle debug record (`[clusterIdPlus1, producerGroup, lodLevel, errorRatioBits]`).

### CLUSTER_LOD_DECIDE_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### CLUSTER_LOD_DECISION_STRIDE_ALIGN_U32

- **Kind**: `const`
- **Signature**: `64`
- **Summary**: `64` `u32` words = `256` bytes (`minStorageBufferOffsetAlignment`) per batched group-decision slice alignment.

### CLUSTER_LOD_DEFAULT_TIER_SAFETY_MULTIPLIER

- **Kind**: `const`
- **Signature**: `2`

### CLUSTER_LOD_DRAW_PAIR_BYTES

- **Kind**: `const`
- **Signature**: `40`
- **Summary**: 40-byte paired DrawIndexedIndirect args (`[selectedDraw: 20B, fallbackDraw: 20B]`) per batched instance slot.

### CLUSTER_LOD_EMIT_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### CLUSTER_LOD_EMIT_VISIBLE_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`
- **Summary**: Exactly 8 storage buffers (within WebGPU 8 storage buffer per shader stage limit).

### CLUSTER_LOD_FALLBACK_DRAW_OFFSET

- **Kind**: `const`
- **Signature**: `20`
- **Summary**: Local byte offset of the pre-ready fallback-IB indirect draw inside a 40B DrawPair entry.

### CLUSTER_LOD_FINISH_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### CLUSTER_LOD_FRUSTUM_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `112`
- **Summary**: 112 bytes: 6 frustum planes (6 x vec4<f32>) + meta vec4<u32>([enableFrustum, nodeCount, visibleStride, 0]).

### CLUSTER_LOD_GPU_REQUEST_RECORD_BYTES

- **Kind**: `const`
- **Signature**: `16`

### CLUSTER_LOD_GROUP_FLAG_DISABLED

- **Kind**: `const`
- **Signature**: `65536`
- **Summary**: High-16-bit per-group gate bit in `Group.flags` disabling replacement when set.

### CLUSTER_LOD_GROUP_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `32`
- **Summary**: 32-byte little-endian Group table stride (`8` x `u32`/`f32` words).

### CLUSTER_LOD_HIERARCHY_NODE_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `64`
- **Summary**: 64 bytes (4 x vec4) per BVH node in GPU storage buffer.

### CLUSTER_LOD_HZB_PASS_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct ClusterLodSelectUniform {\n worldMatrix: mat4x4<f32>,\n camOriginAndNear: vec4<f32>,\n camForwardAndScale: vec4<f32>,\n lodParamsU: vec4<u32>,\n drawParamsU: vec4<u32>,\n}\n\nstruct Cluster…`
- **Summary**: Two-pass Reverse-Z HZB cluster occlusion (Pass 1 historical prediction & Pass 2 same-frame retest).

### CLUSTER_LOD_HZB_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `96`
- **Summary**: 96 bytes: mat4 prevOrCurrViewProj (64 B) + vec4<f32> pyramidDims (16 B) + vec4<u32> params (16 B).

### CLUSTER_LOD_INFINITE_ERROR

- **Kind**: `const`
- **Signature**: `1e+30`
- **Summary**: Sentinel representing unbounded error (root cluster or disabled consumer dependency).

### CLUSTER_LOD_INIT_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### CLUSTER_LOD_LEVEL_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: 8-byte little-endian Level table stride (`[firstGroup: u32, groupCount: u32]`).

### CLUSTER_LOD_LEVEL_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: 16-byte per-level dispatch uniform (`[firstGroup, levelGroupCount, 0, 0]`).

### CLUSTER_LOD_MAX_BATCH_BUFFER_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: 64-MiB hard cap per batched output index / decision / debug storage buffer (well within WebGPU 128-MiB minimum).

### CLUSTER_LOD_OPAQUE_QUEUE

- **Kind**: `const`
- **Signature**: `6100`
- **Summary**: Dedicated opaque queue band keeping Cluster LOD rows in SceneObjectGpu without drawRenderers double-submission.

### CLUSTER_LOD_OUTPUT_STRIDE_ALIGN_U32

- **Kind**: `const`
- **Signature**: `192`
- **Summary**: `lcm(64, 3) = 192` `u32` indices = `64` triangles = `768` bytes (`3 * 256B`).

### CLUSTER_LOD_SELECT_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `128`
- **Summary**: 128-byte per-instance selection parameter stride (`32` x `u32`/`f32` words).

### CLUSTER_LOD_SELECTED_DRAW_OFFSET

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Local byte offset of the selected compacted-IB indirect draw inside a 40B DrawPair entry.

### CLUSTER_LOD_SLICE_ALIGN_BYTES

- **Kind**: `const`
- **Signature**: `256`
- **Summary**: 256-byte alignment required for WebGPU storage buffer slice bindings (`@group(3)` row slice & level uniform).

### CLUSTER_LOD_TIER_LARGE_MAX_INDICES

- **Kind**: `const`
- **Signature**: `number`

### CLUSTER_LOD_TIER_MEDIUM_MAX_INDICES

- **Kind**: `const`
- **Signature**: `number`

### CLUSTER_LOD_TIER_SMALL_MAX_INDICES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Power-of-2 capacity tier index caps (`Small = 8k tris`, `Medium = 32k tris`, `Large = 128k tris`, all `% 192 === 0`).

### CLUSTER_LOD_TRAVERSE_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`
- **Summary**: 7 storage buffers (<= WebGPU 8 limit).

### CLUSTER_LOD_TRAVERSE_COUNTERS_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: 16 bytes per instance: [visitedNodes, candidateClusters, failedOrOverflow, visibleRecords].

### CLUSTER_LOD_VIEW_BIT_MAIN

- **Kind**: `const`
- **Signature**: `1`

### CLUSTER_LOD_VIEW_BIT_SHADOW

- **Kind**: `const`
- **Signature**: `2`

### CLUSTER_LOD_VISIBLE_RECORD_BYTES

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: 16 bytes (4 x u32: cid, inst, firstIndex, indexCount) per compact visible cluster record.

### CLUSTER_LOD_WGSL_COMMON_HELPERS

- **Kind**: `const`
- **Signature**: `"\nstruct ClusterLodSelectUniform {\n worldMatrix: mat4x4<f32>,\n camOriginAndNear: vec4<f32>,\n camForwardAndScale: vec4<f32>,\n lodParamsU: vec4<u32>,\n drawParamsU: vec4<u32>,\n}\n\nstruct Cluster…`

### ClusterLodAssetTables

- **Kind**: `interface`
- **Signature**: `interface ClusterLodAssetTables { generation?; groupCount; levelCount; clusterCount; inputCount; vertexCount; maxOutputIndices?; groupsBytes, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `generation` | no | `number \| undefined` |
| `groupCount` | yes | `number` |
| `levelCount` | yes | `number` |
| `clusterCount` | yes | `number` |
| `inputCount` | yes | `number` |
| `vertexCount` | yes | `number` |
| `maxOutputIndices` | no | `number \| undefined` |
| `groupsBytes` | yes | `Uint8Array` |
| `levelsBytes` | yes | `Uint8Array` |
| `clustersBytes` | yes | `Uint8Array` |
| `rasterBoundsBytes` | no | `Uint8Array \| undefined` |
| `inputsBytes` | yes | `Uint8Array` |
| `indices` | yes | `Uint32Array` |
| `fallbackIndices` | yes | `Uint32Array` |
| `boundsMin` | no | `readonly [number, number, number] \| undefined` |
| `boundsMax` | no | `readonly [number, number, number] \| undefined` |
| `boundsSphere` | no | `readonly [number, number, number, number] \| undefined` |
| `materialSlots` | no | `readonly number[] \| undefined` |
| `fallbackSubmeshes` | no | `readonly ClusterLodFallbackSubmeshItem[] \| undefined` |
| `clusterMaterialRanges` | no | `readonly (readonly ClusterLodMaterialRangeItem[])[] \| undefined` |

### ClusterLodAssetTierProxy

- **Kind**: `interface`
- **Signature**: `interface ClusterLodAssetTierProxy { errorThresholds; slabs; finestIndices; coarsestIndices; finestClusters; coarsestClusters }`

| Member | Required | Type |
|---|---|---|
| `errorThresholds` | yes | `Float32Array` |
| `slabs` | yes | `readonly ClusterLodProxySlab[]` |
| `finestIndices` | yes | `number` |
| `coarsestIndices` | yes | `number` |
| `finestClusters` | yes | `number` |
| `coarsestClusters` | yes | `number` |

### ClusterLodBatchDispatchPlan

- **Kind**: `interface`
- **Signature**: `interface ClusterLodBatchDispatchPlan { reuseSelection?; shadowCut?; emitWorkgroupsX?; batchKey; tierIndex; asset; batchSize; decisionStrideU32, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `reuseSelection` | no | `boolean` |
| `shadowCut` | no | `ShadowCutRecord \| undefined` |
| `emitWorkgroupsX` | no | `number` |
| `batchKey` | yes | `string` |
| `tierIndex` | yes | `number` |
| `asset` | yes | `RegisteredClusterLodAsset` |
| `batchSize` | yes | `number` |
| `decisionStrideU32` | yes | `number` |
| `outputStrideU32` | yes | `number` |
| `debugTriStride` | yes | `number` |
| `emitDebugMeta` | yes | `boolean` |
| `orthographicErrorsBuffer` | yes | `BufferId` |
| `batchUniformBytes` | yes | `Uint8Array` |
| `selectParamsBuffer` | yes | `BufferId` |
| `decisionsBuffer` | yes | `BufferId` |
| `countersBuffer` | yes | `BufferId` |
| `outputIndexBuffer` | yes | `BufferId` |
| `drawPairsBuffer` | yes | `BufferId` |
| `debugBufferForEmit` | yes | `BufferId` |
| `hierarchyTraverse` | no | `ClusterLodHierarchyTraverseDispatch \| undefined` |

### ClusterLodBatchUniformInput

- **Kind**: `interface`
- **Signature**: `interface ClusterLodBatchUniformInput { batchSize; groupCount; clusterCount; decisionStrideU32; outputStrideU32; debugTriStride; emitDebugMeta; visibleRecordStride? }`

| Member | Required | Type |
|---|---|---|
| `batchSize` | yes | `number` |
| `groupCount` | yes | `number` |
| `clusterCount` | yes | `number` |
| `decisionStrideU32` | yes | `number` |
| `outputStrideU32` | yes | `number` |
| `debugTriStride` | yes | `number` |
| `emitDebugMeta` | yes | `boolean` |
| `visibleRecordStride` | no | `number \| undefined` |

### ClusterLodController

- **Kind**: `class`
- **Signature**: `class ClusterLodController { hasAsset(), getAsset(), canRunOnDevice(), canRunView(), beginBatch(), commitSubmittedShadowCuts(), endBatch(), beginFrame() }`

### ClusterLodCounterSource

- **Kind**: `type`
- **Signature**: `type ClusterLodCounterSource = | 'cpu-estimate' | 'tier-proxy-estimate' | 'gpu-feedback' | 'unavailable'`

### ClusterLodCpuSelectionMode

- **Kind**: `type`
- **Signature**: `type ClusterLodCpuSelectionMode = 'tier-proxy' | 'full-cpu-cut'`

### ClusterLodDecodedGpuRequestBatch

- **Kind**: `interface`
- **Signature**: `interface ClusterLodDecodedGpuRequestBatch { totalEmitted; droppedByCapacity; deduplicatedRequests }`

| Member | Required | Type |
|---|---|---|
| `totalEmitted` | yes | `number` |
| `droppedByCapacity` | yes | `number` |
| `deduplicatedRequests` | yes | `readonly ClusterLodGpuPageRequest[]` |

### ClusterLodDualViewDemandBatch

- **Kind**: `interface`
- **Signature**: `interface ClusterLodDualViewDemandBatch { totalEmitted; droppedByCapacity; missingPageRequests; activeResidentDemands; unsatisfiedGroupCount; mainViewDemandedPageCount; shadowViewDemandedPageCount; shadowOnlyDemandedPageCount }`

| Member | Required | Type |
|---|---|---|
| `totalEmitted` | yes | `number` |
| `droppedByCapacity` | yes | `number` |
| `missingPageRequests` | yes | `readonly ClusterLodDualViewPageDemandRecord[]` |
| `activeResidentDemands` | yes | `readonly ClusterLodDualViewPageDemandRecord[]` |
| `unsatisfiedGroupCount` | yes | `number` |
| `mainViewDemandedPageCount` | yes | `number` |
| `shadowViewDemandedPageCount` | yes | `number` |
| `shadowOnlyDemandedPageCount` | yes | `number` |

### ClusterLodDualViewGroupPageInput

- **Kind**: `interface`
- **Signature**: `interface ClusterLodDualViewGroupPageInput { groupIndex; sphere; error; pageId; isResident }`

| Member | Required | Type |
|---|---|---|
| `groupIndex` | yes | `number` |
| `sphere` | yes | `readonly [number, number, number, number]` |
| `error` | yes | `number` |
| `pageId` | yes | `number` |
| `isResident` | yes | `boolean` |

### ClusterLodDualViewInstanceInput

- **Kind**: `interface`
- **Signature**: `interface ClusterLodDualViewInstanceInput { assetIndex; assetGeneration; worldCenter; worldQuat?; maxScale; groupPages }`

| Member | Required | Type |
|---|---|---|
| `assetIndex` | yes | `number` |
| `assetGeneration` | yes | `number` |
| `worldCenter` | yes | `readonly [number, number, number]` |
| `worldQuat` | no | `readonly [number, number, number, number] \| undefined` |
| `maxScale` | yes | `number` |
| `groupPages` | yes | `readonly ClusterLodDualViewGroupPageInput[]` |

### ClusterLodDualViewPageDemandRecord

- **Kind**: `interface`
- **Signature**: `interface ClusterLodDualViewPageDemandRecord { assetIndex; assetGeneration; pageId; priority; viewMask; isResident }`

| Member | Required | Type |
|---|---|---|
| `assetIndex` | yes | `number` |
| `assetGeneration` | yes | `number` |
| `pageId` | yes | `number` |
| `priority` | yes | `number` |
| `viewMask` | yes | `number` |
| `isResident` | yes | `boolean` |

### ClusterLodDualViewSpec

- **Kind**: `interface`
- **Signature**: `interface ClusterLodDualViewSpec { kind; position; forward; coneOrCascadeParam; lodScale; targetPixelsPerEdge; weight; maxDistance }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'main' \| 'shadow'` |
| `position` | yes | `readonly [number, number, number]` |
| `forward` | yes | `readonly [number, number, number]` |
| `coneOrCascadeParam` | yes | `number` |
| `lodScale` | yes | `number` |
| `targetPixelsPerEdge` | yes | `number` |
| `weight` | yes | `number` |
| `maxDistance` | yes | `number` |

### ClusterLodFallbackSubmeshItem

- **Kind**: `interface`
- **Signature**: `interface ClusterLodFallbackSubmeshItem { firstIndex; indexCount; materialSlot }`

| Member | Required | Type |
|---|---|---|
| `firstIndex` | yes | `number` |
| `indexCount` | yes | `number` |
| `materialSlot` | yes | `number` |

### ClusterLodFastCutEstimate

- **Kind**: `interface`
- **Signature**: `interface ClusterLodFastCutEstimate { estimatedSelectedClusters; estimatedSelectedIndices; overflow; levelHistogram }`

| Member | Required | Type |
|---|---|---|
| `estimatedSelectedClusters` | yes | `number` |
| `estimatedSelectedIndices` | yes | `number` |
| `overflow` | yes | `boolean` |
| `levelHistogram` | yes | `number[]` |

### ClusterLodFrameDiagnostics

- **Kind**: `interface`
- **Signature**: `interface ClusterLodFrameDiagnostics { frameCounter; counterSource; motionHistoryMode; cpuSelectionMode; gpuTraversalMode; enabled; active; registeredAssets, … (+21) }`

| Member | Required | Type |
|---|---|---|
| `frameCounter` | yes | `number` |
| `counterSource` | yes | `ClusterLodCounterSource` |
| `motionHistoryMode` | yes | `ClusterLodMotionHistoryMode` |
| `cpuSelectionMode` | yes | `ClusterLodCpuSelectionMode` |
| `gpuTraversalMode` | yes | `ClusterLodGpuTraversalMode` |
| `enabled` | yes | `boolean` |
| `active` | yes | `boolean` |
| `registeredAssets` | yes | `number` |
| `activeViews` | yes | `number` |
| `batchCount` | yes | `number` |
| `tierInstanceCounts` | yes | `readonly [number, number, number, number]` |
| `staticAssetBufferBytes` | yes | `number` |
| `activeDynamicBufferBytes` | yes | `number` |
| `peakDynamicBufferBytes` | yes | `number` |
| `admittedInstances` | yes | `number` |
| `rejectedInstances` | yes | `number` |
| `candidateClusters` | yes | `number` |
| `selectedClusters` | yes | `number` |
| `submittedTriangles` | yes | `number` |
| `fallbackCount` | yes | `number` |
| `fallbackReasons` | yes | `Readonly<Record<string, number>>` |
| `indexCopyBytes` | yes | `number` |
| `activeLevelHistogram` | yes | `readonly number[]` |
| `maxLodLevel` | yes | `number` |
| `cpuCutEvalMs` | yes | `number` |
| `cpuPrepareMs` | yes | `number` |
| `gpuTimingAvailable` | yes | `boolean` |
| `gpuSelectMs` | yes | `number` |
| `views` | yes | `readonly ClusterLodViewDiagnostics[]` |

### ClusterLodFrameOptions

- **Kind**: `interface`
- **Signature**: `interface ClusterLodFrameOptions { enabled?; targetPixelsPerEdge?; shadowTargetPixelsPerEdge?; maxShadowInstances?; reuseShadowCuts?; overrideProjectedScale?; outputCapacityOverride?; maxBatchByteBudgetOverride?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | no | `boolean \| undefined` |
| `targetPixelsPerEdge` | no | `number \| undefined` |
| `shadowTargetPixelsPerEdge` | no | `number \| undefined` |
| `maxShadowInstances` | no | `number \| undefined` |
| `reuseShadowCuts` | no | `boolean \| undefined` |
| `overrideProjectedScale` | no | `number \| undefined` |
| `outputCapacityOverride` | no | `number \| undefined` |
| `maxBatchByteBudgetOverride` | no | `number \| undefined` |
| `tierSafetyMultiplier` | no | `number \| undefined` |
| `motionHistoryMode` | no | `ClusterLodMotionHistoryMode \| undefined` |
| `cpuSelectionMode` | no | `ClusterLodCpuSelectionMode \| undefined` |
| `twoPassOcclusion` | no | `boolean \| undefined` |
| `gpuTraversalMode` | no | `ClusterLodGpuTraversalMode \| undefined` |
| `maxVisibleClustersOverride` | no | `number \| undefined` |

### ClusterLodGpuBatchReadback

- **Kind**: `interface`
- **Signature**: `interface ClusterLodGpuBatchReadback { view; batchKey; meshId; generation; tierIndex; instanceCount; traversalCountSource; estimatedVisitedNodes, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `string` |
| `batchKey` | yes | `string` |
| `meshId` | yes | `MeshId` |
| `generation` | yes | `number` |
| `tierIndex` | yes | `number` |
| `instanceCount` | yes | `number` |
| `traversalCountSource` | yes | `ClusterLodTraversalCountSource` |
| `estimatedVisitedNodes` | yes | `number` |
| `estimatedCandidateClusters` | yes | `number` |
| `gpuVisitedNodes` | no | `number \| undefined` |
| `gpuCandidateClusters` | no | `number \| undefined` |
| `selectedClusters` | yes | `number` |
| `emittedTriangles` | yes | `number` |
| `submittedIndices` | yes | `number` |
| `fallbackIndices` | yes | `number` |
| `fallbackInstances` | yes | `number` |
| `queuePeak` | yes | `number` |
| `selectedIndexBytes` | yes | `number` |
| `instances` | no | `readonly ClusterLodGpuInstanceReadback[] \| undefined` |

### ClusterLodGpuInstanceReadback

- **Kind**: `interface`
- **Signature**: `interface ClusterLodGpuInstanceReadback { batchSlot; usedIndices; failedFlag; selectedClusters; emittedTriangles; selectedIndexCount; selectedInstanceCount; selectedFirstIndex, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `batchSlot` | yes | `number` |
| `usedIndices` | yes | `number` |
| `failedFlag` | yes | `number` |
| `selectedClusters` | yes | `number` |
| `emittedTriangles` | yes | `number` |
| `selectedIndexCount` | yes | `number` |
| `selectedInstanceCount` | yes | `number` |
| `selectedFirstIndex` | yes | `number` |
| `selectedTriangles` | yes | `number` |
| `fallbackIndexCount` | yes | `number` |
| `fallbackInstanceCount` | yes | `number` |
| `fallbackFirstIndex` | yes | `number` |
| `fallbackTriangles` | yes | `number` |
| `overflowed` | yes | `boolean` |

### ClusterLodGpuPageRequest

- **Kind**: `interface`
- **Signature**: `interface ClusterLodGpuPageRequest { assetIndex; assetGeneration; pageId; priority }`

| Member | Required | Type |
|---|---|---|
| `assetIndex` | yes | `number` |
| `assetGeneration` | yes | `number` |
| `pageId` | yes | `number` |
| `priority` | yes | `number` |

### ClusterLodGpuReadbackSnapshot

- **Kind**: `interface`
- **Signature**: `interface ClusterLodGpuReadbackSnapshot { frameCounter; traversalCountSource; estimatedVisitedNodes; estimatedCandidateClusters; gpuVisitedNodes?; gpuCandidateClusters?; selectedClusters; emittedTriangles, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `frameCounter` | yes | `number` |
| `traversalCountSource` | yes | `ClusterLodTraversalCountSource` |
| `estimatedVisitedNodes` | yes | `number` |
| `estimatedCandidateClusters` | yes | `number` |
| `gpuVisitedNodes` | no | `number \| undefined` |
| `gpuCandidateClusters` | no | `number \| undefined` |
| `selectedClusters` | yes | `number` |
| `emittedTriangles` | yes | `number` |
| `submittedIndices` | yes | `number` |
| `fallbackIndices` | yes | `number` |
| `fallbackInstances` | yes | `number` |
| `queuePeak` | yes | `number` |
| `selectedIndexBytes` | yes | `number` |
| `views` | yes | `readonly ClusterLodGpuViewReadback[]` |

### ClusterLodGpuTraversalMode

- **Kind**: `type`
- **Signature**: `type ClusterLodGpuTraversalMode = 'flat' | 'hierarchy-frustum'`

### ClusterLodGpuViewReadback

- **Kind**: `interface`
- **Signature**: `interface ClusterLodGpuViewReadback { view; isShadow; traversalCountSource; estimatedVisitedNodes; estimatedCandidateClusters; gpuVisitedNodes?; gpuCandidateClusters?; selectedClusters, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `string` |
| `isShadow` | yes | `boolean` |
| `traversalCountSource` | yes | `ClusterLodTraversalCountSource` |
| `estimatedVisitedNodes` | yes | `number` |
| `estimatedCandidateClusters` | yes | `number` |
| `gpuVisitedNodes` | no | `number \| undefined` |
| `gpuCandidateClusters` | no | `number \| undefined` |
| `selectedClusters` | yes | `number` |
| `emittedTriangles` | yes | `number` |
| `submittedIndices` | yes | `number` |
| `fallbackIndices` | yes | `number` |
| `fallbackInstances` | yes | `number` |
| `queuePeak` | yes | `number` |
| `selectedIndexBytes` | yes | `number` |
| `batches` | yes | `readonly ClusterLodGpuBatchReadback[]` |

### ClusterLodHierarchyCpuResult

- **Kind**: `interface`
- **Signature**: `interface ClusterLodHierarchyCpuResult { visibleClusterIds; visitedNodes; candidateClusters; queueOverflow }`

| Member | Required | Type |
|---|---|---|
| `visibleClusterIds` | yes | `number[]` |
| `visitedNodes` | yes | `number` |
| `candidateClusters` | yes | `number` |
| `queueOverflow` | yes | `boolean` |

### ClusterLodHierarchyData

- **Kind**: `interface`
- **Signature**: `interface ClusterLodHierarchyData { nodeCount; leafClusterCount; maxClusterIndices; nodesBytes; leafClusterIds }`

| Member | Required | Type |
|---|---|---|
| `nodeCount` | yes | `number` |
| `leafClusterCount` | yes | `number` |
| `maxClusterIndices` | yes | `number` |
| `nodesBytes` | yes | `Uint8Array` |
| `leafClusterIds` | yes | `Uint32Array` |

### ClusterLodHierarchyTraverseDispatch

- **Kind**: `interface`
- **Signature**: `interface ClusterLodHierarchyTraverseDispatch { traverseShaderId; emitVisibleShaderId; frustumUniformBytes; nodesBuffer; leafIdsBuffer; traverseCountersBuffer; visibleRecordsBuffer; visibleRecordStride }`

| Member | Required | Type |
|---|---|---|
| `traverseShaderId` | yes | `ShaderProgramId` |
| `emitVisibleShaderId` | yes | `ShaderProgramId` |
| `frustumUniformBytes` | yes | `Uint8Array` |
| `nodesBuffer` | yes | `BufferId` |
| `leafIdsBuffer` | yes | `BufferId` |
| `traverseCountersBuffer` | yes | `BufferId` |
| `visibleRecordsBuffer` | yes | `BufferId` |
| `visibleRecordStride` | yes | `number` |

### ClusterLodInstanceDispatchPlan

- **Kind**: `type`
- **Signature**: `type ClusterLodInstanceDispatchPlan = ClusterLodBatchDispatchPlan`

### ClusterLodMaterialRangeItem

- **Kind**: `interface`
- **Signature**: `interface ClusterLodMaterialRangeItem { materialIndex; firstTriangle; triangleCount }`
- **Summary**: Decoded or direct GPU-ready Cluster LOD hierarchy tables matching `ClusterLodBin v1` byte-for-byte.

| Member | Required | Type |
|---|---|---|
| `materialIndex` | yes | `number` |
| `firstTriangle` | yes | `number` |
| `triangleCount` | yes | `number` |

### ClusterLodMotionHistoryMode

- **Kind**: `type`
- **Signature**: `type ClusterLodMotionHistoryMode = 'rigid-transform' | 'cut-signature'`

### ClusterLodPageResidencyState

- **Kind**: `type`
- **Signature**: `type ClusterLodPageResidencyState = | 'absent' | 'fetching' | 'decoded' | 'uploaded-pending-fence' | 'resident' | 'evicting-in-flight'`

### ClusterLodPreparedInstanceDraw

- **Kind**: `interface`
- **Signature**: `interface ClusterLodPreparedInstanceDraw { instanceKey; batchKey?; capacityTier?; objectId; sceneRow; objFlags; meshId; materialId, … (+24) }`

| Member | Required | Type |
|---|---|---|
| `instanceKey` | yes | `string` |
| `batchKey` | no | `string \| undefined` |
| `capacityTier` | no | `number \| undefined` |
| `objectId` | yes | `number` |
| `sceneRow` | yes | `number` |
| `objFlags` | yes | `number` |
| `meshId` | yes | `MeshId` |
| `materialId` | yes | `MaterialId` |
| `shaderProgramId` | yes | `ShaderProgramId` |
| `baseQueue` | no | `number \| undefined` |
| `renderStateBits` | yes | `number` |
| `vertexLayoutId` | yes | `number` |
| `vertexStrideBytes` | yes | `number` |
| `hasSplitStreams` | yes | `boolean` |
| `submeshIndex` | no | `number \| undefined` |
| `materialSlot` | no | `number \| undefined` |
| `outputCapacity` | yes | `number` |
| `fallbackFirstIndex` | no | `number \| undefined` |
| `fallbackIndexCount` | yes | `number` |
| `selectedIndexBuffer` | yes | `BufferId` |
| `selectedFirstIndex` | yes | `number` |
| `fallbackIndexBuffer` | yes | `BufferId` |
| `drawPairBuffer` | yes | `BufferId` |
| `selectedDrawByteOffset` | yes | `number` |
| `fallbackDrawByteOffset` | yes | `number` |
| `debugTriMetaBuffer` | no | `BufferId \| undefined` |
| `debugTriOffset` | yes | `number` |
| `debugMaxLodLevel` | no | `number \| undefined` |
| `rowSliceBuffer` | yes | `BufferId` |
| `rowSliceByteOffset` | yes | `number` |
| `cutChanged` | yes | `boolean` |
| `fallbackOnly` | no | `boolean \| undefined` |

### ClusterLodPreparedRootAdmission

- **Kind**: `type`
- **Signature**: `type ClusterLodPreparedRootAdmission = | { readonly ok: true; readonly usedSubstitute: false; readonly snapshot: ClusterLodPublishedStreamingSnapshot; commit(): void; } | { readonly ok: true; readonl…`

### ClusterLodPreparedViewPlan

- **Kind**: `interface`
- **Signature**: `interface ClusterLodPreparedViewPlan { occlusion?; viewKey; isShadow; active; initShaderId; decideShaderId; emitShaderId; finishShaderId, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `occlusion` | no | `ClusterLodHzb \| undefined` |
| `viewKey` | yes | `string` |
| `isShadow` | yes | `boolean` |
| `active` | yes | `boolean` |
| `initShaderId` | yes | `ShaderProgramId` |
| `decideShaderId` | yes | `ShaderProgramId` |
| `emitShaderId` | yes | `ShaderProgramId` |
| `finishShaderId` | yes | `ShaderProgramId` |
| `debugRasterShaderId` | yes | `ShaderProgramId` |
| `dummyDebugBuffer` | yes | `BufferId` |
| `maxLodLevel` | yes | `number` |
| `draws` | yes | `readonly ClusterLodPreparedInstanceDraw[]` |
| `dispatches` | yes | `readonly ClusterLodBatchDispatchPlan[]` |
| `frustumCulledObjectIds` | no | `readonly number[] \| undefined` |
| `failedObjectIds` | yes | `readonly number[]` |
| `diagnostics` | yes | `ClusterLodViewDiagnostics` |

### ClusterLodPrepareViewInput

- **Kind**: `interface`
- **Signature**: `interface ClusterLodPrepareViewInput { enabled; emitDebugMeta; view; layerMask; reuseShadowCuts?; overrideProjectedScale?; outputCapacityOverride?; maxBatchByteBudgetOverride?, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `emitDebugMeta` | yes | `boolean` |
| `view` | yes | `ClusterLodViewInput` |
| `layerMask` | yes | `number` |
| `reuseShadowCuts` | no | `boolean \| undefined` |
| `overrideProjectedScale` | no | `number \| undefined` |
| `outputCapacityOverride` | no | `number \| undefined` |
| `maxBatchByteBudgetOverride` | no | `number \| undefined` |
| `tierSafetyMultiplier` | no | `number \| undefined` |
| `motionHistoryMode` | no | `ClusterLodMotionHistoryMode \| undefined` |
| `cpuSelectionMode` | no | `ClusterLodCpuSelectionMode \| undefined` |
| `twoPassOcclusion` | no | `boolean \| undefined` |
| `gpuTraversalMode` | no | `ClusterLodGpuTraversalMode \| undefined` |
| `maxVisibleClustersOverride` | no | `number \| undefined` |
| `rowToObjectId` | yes | `ArrayLike<number> \| undefined` |
| `resolveObject` | yes | `(objectId: number) => DirectRowIndirectObjectInfo \| undefined` |
| `meshesById` | yes | `ReadonlyMap<MeshId, CachedMeshRecord>` |
| `materialsById` | yes | `ReadonlyMap<MaterialId, CachedMaterialRecord>` |
| `materialMetaById` | yes | `ReadonlyMap<MaterialId, DirectRowIndirectMaterialMeta>` |

### ClusterLodProxySlab

- **Kind**: `interface`
- **Signature**: `interface ClusterLodProxySlab { sphere; indicesBySample; clustersBySample; levelBySample }`

| Member | Required | Type |
|---|---|---|
| `sphere` | yes | `readonly [number, number, number, number]` |
| `indicesBySample` | yes | `Uint32Array` |
| `clustersBySample` | yes | `Uint32Array` |
| `levelBySample` | yes | `Uint16Array` |

### ClusterLodPublishedStreamingSnapshot

- **Kind**: `interface`
- **Signature**: `interface ClusterLodPublishedStreamingSnapshot { assetKey; assetGeneration; publishedGeneration; activeDetailPages; expandedGroupCount; totalGroupCount; vertexCount; vertexBytes, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `assetKey` | yes | `string` |
| `assetGeneration` | yes | `number` |
| `publishedGeneration` | yes | `number` |
| `activeDetailPages` | yes | `readonly number[]` |
| `expandedGroupCount` | yes | `number` |
| `totalGroupCount` | yes | `number` |
| `vertexCount` | yes | `number` |
| `vertexBytes` | yes | `Uint8Array` |
| `tables` | yes | `ClusterLodAssetTables` |
| `residentGeometryBytes` | yes | `number` |

### ClusterLodRasterEncodeOptions

- **Kind**: `interface`
- **Signature**: `interface ClusterLodRasterEncodeOptions { viewUniformOffset; extraBindings; overrideShader?; resolveDrawShader?; overrideRenderStateBits?; passAttachmentId; seededDepth? }`

| Member | Required | Type |
|---|---|---|
| `viewUniformOffset` | yes | `number` |
| `extraBindings` | yes | `BindingSetId \| 0` |
| `overrideShader` | no | `ShaderProgramId \| undefined` |
| `resolveDrawShader` | no | `((d: ClusterLodPreparedInstanceDraw) => ShaderProgramId) \| undefined` |
| `overrideRenderStateBits` | no | `number \| undefined` |
| `passAttachmentId` | yes | `number` |
| `seededDepth` | no | `boolean \| undefined` |

### ClusterLodReclaimedSlotEvent

- **Kind**: `interface`
- **Signature**: `interface ClusterLodReclaimedSlotEvent { slotId; prevAssetKey; prevAssetGeneration; prevPageId; lastReaderFrame; retiredAtFrame; reclaimedAtFrame }`

| Member | Required | Type |
|---|---|---|
| `slotId` | yes | `number` |
| `prevAssetKey` | yes | `string \| undefined` |
| `prevAssetGeneration` | yes | `number` |
| `prevPageId` | yes | `number` |
| `lastReaderFrame` | yes | `number` |
| `retiredAtFrame` | yes | `number` |
| `reclaimedAtFrame` | yes | `number` |

### ClusterLodRejectionReason

- **Kind**: `type`
- **Signature**: `type ClusterLodRejectionReason = | 'disabled' | 'compute-unsupported' | 'device-limits-insufficient' | 'invalid-view-projection' | 'missing-cluster-artifact' | 'invalid-cluster-tables' | 'stale-asset…`

### ClusterLodRootAdmissionFailureReason

- **Kind**: `type`
- **Signature**: `type ClusterLodRootAdmissionFailureReason = | 'corrupt-root-pack' | 'root-budget-exceeded' | 'invalid-root-geometry'`

### ClusterLodRootAdmissionResult

- **Kind**: `type`
- **Signature**: `type ClusterLodRootAdmissionResult = | { readonly ok: true; readonly usedSubstitute: false; readonly snapshot: ClusterLodPublishedStreamingSnapshot; } | { readonly ok: true; readonly usedSubstitute: …`

### ClusterLodSelectUniformInput

- **Kind**: `interface`
- **Signature**: `interface ClusterLodSelectUniformInput { worldMatrix; worldOffset?; camWorldOrigin; near; camWorldForward; uniformScale; viewLodScale; isOrthographic, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `worldMatrix` | yes | `Float32Array` |
| `worldOffset` | no | `number \| undefined` |
| `camWorldOrigin` | yes | `readonly [number, number, number]` |
| `near` | yes | `number` |
| `camWorldForward` | yes | `readonly [number, number, number]` |
| `uniformScale` | yes | `number` |
| `viewLodScale` | yes | `number` |
| `isOrthographic` | yes | `boolean` |
| `groupCount` | yes | `number` |
| `clusterCount` | yes | `number` |
| `outputCapacity` | yes | `number` |
| `fallbackFirstIndex` | no | `number \| undefined` |
| `fallbackIndexCount` | yes | `number` |
| `emitDebugMeta` | yes | `boolean` |
| `groupLevelZeroBased` | no | `boolean \| undefined` |
| `overrideProjectedScale` | no | `number \| undefined` |
| `hasMaterialFilter` | no | `boolean \| undefined` |
| `materialSectionIndex` | no | `number \| undefined` |
| `materialSectionCount` | no | `number \| undefined` |
| `leaderBatchSlot` | no | `number \| undefined` |

### ClusterLodStreamingClusterView

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingClusterView { producer; consumer; firstIndex; indexCount; bounds }`

| Member | Required | Type |
|---|---|---|
| `producer` | yes | `number` |
| `consumer` | yes | `number` |
| `firstIndex` | yes | `number` |
| `indexCount` | yes | `number` |
| `bounds` | yes | `readonly [number, number, number, number]` |

### ClusterLodStreamingDetailPageView

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingDetailPageView { generation; pageId; vertexStrideBytes; vertexCount; indexCount; checksum; clusters; vertexBytes, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `pageId` | yes | `number` |
| `vertexStrideBytes` | yes | `number` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `checksum` | yes | `number` |
| `clusters` | yes | `readonly { readonly clusterId: number; readonly localFirstIndex: number; readonly indexCount: numbe…` |
| `vertexBytes` | yes | `Uint8Array` |
| `indices` | yes | `Uint32Array` |

### ClusterLodStreamingGroupView

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingGroupView { sphere; error; inputFirst; inputCount; flags }`

| Member | Required | Type |
|---|---|---|
| `sphere` | yes | `readonly [number, number, number, number]` |
| `error` | yes | `number` |
| `inputFirst` | yes | `number` |
| `inputCount` | yes | `number` |
| `flags` | yes | `number` |

### ClusterLodStreamingLevelView

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingLevelView { firstGroup; groupCount }`

| Member | Required | Type |
|---|---|---|
| `firstGroup` | yes | `number` |
| `groupCount` | yes | `number` |

### ClusterLodStreamingPageDirEntryView

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingPageDirEntryView { pageId; byteOffset; byteLength; checksum; vertexCount; indexCount; clusterCount }`

| Member | Required | Type |
|---|---|---|
| `pageId` | yes | `number` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |
| `checksum` | yes | `number` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `clusterCount` | yes | `number` |

### ClusterLodStreamingResidencyDiagnostics

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingResidencyDiagnostics { rootBudgetBytes; rootResidentBytes; detailSlotCapacity; activeSlots; retiringSlots; freeSlots; activeDetailBytes; retiringDetailBytes, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `rootBudgetBytes` | yes | `number` |
| `rootResidentBytes` | yes | `number` |
| `detailSlotCapacity` | yes | `number` |
| `activeSlots` | yes | `number` |
| `retiringSlots` | yes | `number` |
| `freeSlots` | yes | `number` |
| `activeDetailBytes` | yes | `number` |
| `retiringDetailBytes` | yes | `number` |
| `peakResidentGeometryBytes` | yes | `number` |
| `completedFrame` | yes | `number` |
| `stalePageRejections` | yes | `number` |
| `staleFenceRejections` | yes | `number` |
| `duplicateOrInvalidStateRejections` | yes | `number` |
| `failedUploadFences` | yes | `number` |
| `checksumOrDecodeRejections` | yes | `number` |
| `substituteActivations` | yes | `number` |
| `deviceRecoveries` | yes | `number` |
| `lastSubstituteReason` | no | `string \| undefined` |

### ClusterLodStreamingResidencyManager

- **Kind**: `class`
- **Signature**: `class ClusterLodStreamingResidencyManager { setActivePhysicalSlotLimit(), getActivePhysicalSlotLimit(), beginFrame(), setExplicitReaderTracking(), recordReaderFrame(), getReclaimedSlotHistory(), getTotalReclaimedSlots(), onFrameCompleted() }`
- **Summary**: Real GPU-synchronized page residency, atomic group publication, and safe physical-slot retirement manager for Stage 2A/2B Cluster LOD streaming.

### ClusterLodStreamingResidencyOptions

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingResidencyOptions { rootBudgetBytes?; physicalSlotCount? }`

| Member | Required | Type |
|---|---|---|
| `rootBudgetBytes` | no | `number \| undefined` |
| `physicalSlotCount` | no | `number \| undefined` |

### ClusterLodStreamingRootClusterView

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingRootClusterView { clusterId; producer; consumer; localFirstIndex; indexCount; bounds }`

| Member | Required | Type |
|---|---|---|
| `clusterId` | yes | `number` |
| `producer` | yes | `number` |
| `consumer` | yes | `number` |
| `localFirstIndex` | yes | `number` |
| `indexCount` | yes | `number` |
| `bounds` | yes | `readonly [number, number, number, number]` |

### ClusterLodStreamingRootPackView

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingRootPackView { generation; vertexStrideBytes; boundsMin; boundsMax; boundsSphere; groupCount; levelCount; totalClusterCount, … (+17) }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `vertexStrideBytes` | yes | `number` |
| `boundsMin` | yes | `readonly [number, number, number]` |
| `boundsMax` | yes | `readonly [number, number, number]` |
| `boundsSphere` | yes | `readonly [number, number, number, number]` |
| `groupCount` | yes | `number` |
| `levelCount` | yes | `number` |
| `totalClusterCount` | yes | `number` |
| `inputCount` | yes | `number` |
| `rootVertexCount` | yes | `number` |
| `rootIndexCount` | yes | `number` |
| `rootClusters` | yes | `readonly ClusterLodStreamingRootClusterView[]` |
| `rootVertexBytes` | yes | `Uint8Array` |
| `rootIndices` | yes | `Uint32Array` |
| `groups` | yes | `readonly ClusterLodStreamingGroupView[]` |
| `levels` | yes | `readonly ClusterLodStreamingLevelView[]` |
| `clusters` | yes | `readonly ClusterLodStreamingClusterView[]` |
| `inputs` | yes | `Uint32Array` |
| `pageDirectory` | yes | `readonly ClusterLodStreamingPageDirEntryView[]` |
| `groupRequiredPages` | yes | `readonly (readonly number[])[]` |
| `clusterPageIds` | yes | `Int32Array` |
| `materialSlots` | no | `readonly number[] \| undefined` |
| `rootFallbackIndices` | no | `Uint32Array \| undefined` |
| `rootFallbackSubmeshes` | no | `readonly ClusterLodFallbackSubmeshItem[] \| undefined` |
| `clusterMaterialRanges` | no | `readonly (readonly ClusterLodMaterialRangeItem[])[] \| undefined` |

### ClusterLodStreamingSlotRecord

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingSlotRecord { slotId; assetKey; assetGeneration; pageId; bytes; state; lastReaderFrame; retiredAtFrame }`

| Member | Required | Type |
|---|---|---|
| `slotId` | yes | `number` |
| `assetKey` | yes | `string \| undefined` |
| `assetGeneration` | yes | `number` |
| `pageId` | yes | `number` |
| `bytes` | yes | `number` |
| `state` | yes | `'free' \| 'active' \| 'retiring'` |
| `lastReaderFrame` | yes | `number` |
| `retiredAtFrame` | yes | `number` |

### ClusterLodTraversalCountSource

- **Kind**: `type`
- **Signature**: `type ClusterLodTraversalCountSource = 'table-length-estimate' | 'gpu-counter'`

### ClusterLodViewDiagnostics

- **Kind**: `interface`
- **Signature**: `interface ClusterLodViewDiagnostics { view; isShadow; active; reason?; batchCount; reusedShadowBatches?; tierInstanceCounts; viewBatchBufferBytes, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `string` |
| `isShadow` | yes | `boolean` |
| `active` | yes | `boolean` |
| `reason` | no | `ClusterLodRejectionReason \| undefined` |
| `batchCount` | yes | `number` |
| `reusedShadowBatches` | no | `number` |
| `tierInstanceCounts` | yes | `readonly [number, number, number, number]` |
| `viewBatchBufferBytes` | yes | `number` |
| `cpuCutEvalMs` | yes | `number` |
| `cpuPrepareMs` | yes | `number` |
| `admittedInstances` | yes | `number` |
| `rejectedInstances` | yes | `number` |
| `candidateClusters` | yes | `number` |
| `selectedClusters` | yes | `number` |
| `submittedTriangles` | yes | `number` |
| `overflowFallbacks` | yes | `number` |
| `indexCopyBytes` | yes | `number` |
| `activeLevelHistogram` | yes | `readonly number[]` |

### ClusterLodViewInput

- **Kind**: `interface`
- **Signature**: `interface ClusterLodViewInput { viewKey; isShadow; viewMatrix?; projMatrix?; viewProjMatrix; cullViewProjMatrix?; camWorldOrigin?; camWorldForward?, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `viewKey` | yes | `string` |
| `isShadow` | yes | `boolean` |
| `viewMatrix` | no | `Float32Array \| undefined` |
| `projMatrix` | no | `Float32Array \| undefined` |
| `viewProjMatrix` | yes | `Float32Array` |
| `cullViewProjMatrix` | no | `Float32Array \| undefined` |
| `camWorldOrigin` | no | `readonly [number, number, number] \| undefined` |
| `camWorldForward` | no | `readonly [number, number, number] \| undefined` |
| `projYScale` | no | `number \| undefined` |
| `viewportWidth` | yes | `number` |
| `viewportHeight` | yes | `number` |
| `near` | yes | `number` |
| `isOrthographic` | yes | `boolean` |
| `targetPixelsPerEdge` | no | `number \| undefined` |
| `maxShadowInstances` | no | `number \| undefined` |
| `orthographicCutOnly` | no | `boolean \| undefined` |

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

### CMD_PREPARE_SURFACE_CACHE

- **Kind**: `const`
- **Signature**: `53`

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

### collectActiveWaveEExtendedSlots

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput) => readonly ("baseColorTexture" | "alphaTexture" | "normalTexture" | "bumpTexture" | "emissiveTexture" | "occlusionTexture" | "clearcoatTexture" | "clearcoatRough…`

### collectAdmittedMultiMaterialObjectIds

- **Kind**: `function`
- **Signature**: `(args: { readonly rows: Iterable<SceneObjectRecord>; readonly excludedObjectIds?: ReadonlySet<number> | undefined; readonly meshesById: ReadonlyMap<MeshId, CachedMeshRecord>; readonly materialsById: …`
- **Summary**: Computes the set of `objectId`s belonging to complete, all-opaque multi-material geometric instances (`submeshStart = 0 ..

### collectExtendedMapSlotsFromMaterialInput

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput) => readonly CanonicalMaterialTextureSlotName[]`

### collectRetiredShaderQueues

- **Kind**: `function`
- **Signature**: `(retired: Set<number>, list: readonly { readonly queue: number; readonly shaderId: ShaderProgramId; }[], compiledId: ShaderProgramId | undefined) => void`

### collectUniformFallbackDraws

- **Kind**: `function`
- **Signature**: `(objects: readonly KernelStandardRenderObjectInput[], meshes: ReadonlyMap<KernelResourceKey, FallbackMeshRecordLike>, materials: ReadonlyMap<KernelResourceKey, FallbackMaterialRecordLike>, clipCaps?:…`

### collectUsedCustomQueues

- **Kind**: `function`
- **Signature**: `(state: CustomQueueTableState) => Set<number>`

### COLOR_DOMAIN_DISPLAY_ENCODED

- **Kind**: `const`
- **Signature**: `2`

### COLOR_DOMAIN_LINEAR_HDR

- **Kind**: `const`
- **Signature**: `0`

### COLOR_DOMAIN_LINEAR_LDR

- **Kind**: `const`
- **Signature**: `1`

### commitScenePublication

- **Kind**: `function`
- **Signature**: `(publication: Pick<KernelScenePublication, "accept" | "reject">, receiver: Pick<RenderKernelExecutionTarget, "commitSceneDelta">, writer: SceneDeltaWriter, shadowChanged?: boolean) => Result<number, …`

### commitTemporalViewHistory

- **Kind**: `function`
- **Signature**: `(snapshot: TemporalViewHistorySnapshot, current: TemporalViewEvaluationInput, unjitteredViewProj: ArrayLike<number>) => void`

### CompactShadeBindingEntry

- **Kind**: `interface`
- **Signature**: `interface CompactShadeBindingEntry { binding; name; kind; storageFormat?; materialSlot?; sourceGroup1Binding? }`

| Member | Required | Type |
|---|---|---|
| `binding` | yes | `number` |
| `name` | yes | `string` |
| `kind` | yes | `CompactShadeBindingKind` |
| `storageFormat` | no | `GPUTextureFormat \| undefined` |
| `materialSlot` | no | `number \| undefined` |
| `sourceGroup1Binding` | no | `number \| undefined` |

### CompactShadeBindingKind

- **Kind**: `type`
- **Signature**: `type CompactShadeBindingKind = | 'uniform-buffer' | 'read-only-storage-buffer' | 'uint-texture-2d' | 'write-only-storage-texture' | 'material-texture' | 'material-sampler'`

### compactShadeBindingToLayoutEntry

- **Kind**: `function`
- **Signature**: `(entry: CompactShadeBindingEntry) => KernelBindGroupLayoutEntry`

### CompactShadeHdrStorageFormat

- **Kind**: `type`
- **Signature**: `type CompactShadeHdrStorageFormat = 'rgba16float' | 'rgba32float'`

### CompactShadeProgramBuildResult

- **Kind**: `type`
- **Signature**: `type CompactShadeProgramBuildResult = | { readonly ok: true; readonly program: BuiltCompactShadeProgram; } | { readonly ok: false; readonly rejection: VisibilityMaterialRejection; }`

### CompactShadeShaderBuildInput

- **Kind**: `interface`
- **Signature**: `interface CompactShadeShaderBuildInput { entryPoint?; hdrStorageFormat?; forceTier0Layout?; extraParamVec4Count? }`

| Member | Required | Type |
|---|---|---|
| `entryPoint` | no | `string \| undefined` |
| `hdrStorageFormat` | no | `CompactShadeHdrStorageFormat \| undefined` |
| `forceTier0Layout` | no | `boolean \| undefined` |
| `extraParamVec4Count` | no | `number \| undefined` |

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

### compute2DIndirectDispatch

- **Kind**: `function`
- **Signature**: `(itemCount: number, maxWorkgroupsPerDimension: number, workgroupSize?: number) => { readonly groups: number; readonly gx: number; readonly gy: number; readonly fits: boolean; }`

### computeBloomStageWeights

- **Kind**: `function`
- **Signature**: `(level: number, levelCount: number, radius: number, packed: boolean) => { readonly weight: number; readonly coarserWeight: number; }`
- **Summary**: Authoritative Karis-weighted 13-tap Bloom prefilter with `bloomSmoothWidth` soft-knee threshold and `rg11b10ufloat` round-to-nearest-even (`bloomAttachmentColor`).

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

### computeCascadeSplitBounds

- **Kind**: `function`
- **Signature**: `(cascadeCount: number, maxDist: number, splitLambda: number | undefined) => readonly number[]`

### computeClipmapVsmProjection

- **Kind**: `const`
- **Signature**: `(input: VsmProjectionInput, state: VsmRetainedProjectionState) => VsmProjectionResult`

### computeCompactVsOutVaryingCount

- **Kind**: `function`
- **Signature**: `(cfg?: CompactVsOutConfig) => number`

### computeConservativeLightPageRect

- **Kind**: `function`
- **Signature**: `(minX: number, minY: number, minZ: number, maxX: number, maxY: number, maxZ: number, lightVp: ArrayLike<number>, padTexels?: number) => VsmPageRect | undefined`
- **Summary**: Projects a world-space AABB `[minX, minY, minZ, maxX, maxY, maxZ]` into a conservative integer `[0..127]^2` virtual page rectangle under orthographic Reverse-Z `lightVp`.

### computeEnvPmremMipCount

- **Kind**: `function`
- **Signature**: `(faceSize: number) => { readonly faceSize: number; readonly mipCount: number; }`
- **Summary**: Computes the exact power-of-two base face size and PMREM mip count (`>= 4`).

### computeFallbackTargetCascades

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput, light: KernelStandardLightInput, dx: number, dy: number, dz: number, cascadeCount: number, cascadeVps: readonly Float32Array[], cascadeCamPositions: readonly [numb…`

### computeForwardScreenDataAtlasExtent

- **Kind**: `function`
- **Signature**: `(width: number, height: number) => { readonly width: number; readonly height: number; }`
- **Summary**: 2x2 tiled atlas extent for `forward-screen-data` (`(2 * W, 2 * H)`).

### computeForwardShadowFarDepth

- **Kind**: `function`
- **Signature**: `(clipSplits: ArrayLike<number>, cascadeCount: number) => number`
- **Summary**: Reverse-Z viewport `minDepth` for directional depth-bounds culling (`max(0, clipSplits[cascadeCount - 1] - 1e-5)`).

### computeGroupAcceptability

- **Kind**: `function`
- **Signature**: `(tables: ClusterLodAssetTables, levelRanges: readonly (readonly [number, number])[]) => Uint8Array`
- **Summary**: Computes which groups can EVER be accepted given static `DISABLED` flags and DAG input dependencies.

### computeInterleavedBounds

- **Kind**: `function`
- **Signature**: `(vertices: Float32Array, strideFloats: number) => { readonly min: [number, number, number]; readonly max: [number, number, number]; }`
- **Summary**: Computes axis-aligned local bounds from interleaved vertices of the given float stride.

### computeMaterialHasPixelAnimation

- **Kind**: `function`
- **Signature**: `(mat: MaterialAsset | undefined) => boolean`

### computeMaterialRenderStateBits

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, transparent: boolean, additive: boolean, masked: boolean) => number`

### computeMaterialVelocityReactivity

- **Kind**: `function`
- **Signature**: `(mat: MaterialAsset | undefined) => number`

### computeMorphLocalAabb

- **Kind**: `function`
- **Signature**: `(baseAabb: ArrayLike<number>, targets: readonly Pick<MorphGeometryTargetInput, "position">[], weights: ArrayLike<number>, targetCount?: number, outAabb?: Float32Array) => Float32Array`
- **Summary**: Computes a conservative local-space AABB enclosing every weighted morph target delta, including negative weights, rounded outward to IEEE-754 float32 bounds.

### computeNearLayerVsmProjection

- **Kind**: `function`
- **Signature**: `(input: VsmProjectionInput, state: VsmRetainedProjectionState) => VsmProjectionResult`

### computePointShadowBounds

- **Kind**: `function`
- **Signature**: `(position: readonly [number, number, number], range: number, worldToClip: Float32Array, width: number, height: number) => ForwardShadowProjectionRect | undefined`

### computePointShadowFaceMatricesReverseZ

- **Kind**: `function`
- **Signature**: `(position: readonly [number, number, number], near: number, far: number, outFaceVps: readonly Float32Array[], viewScratch?: Float32Array<ArrayBuffer>, projScratch?: Float32Array<ArrayBuffer>) => void`
- **Summary**: Computes the 6 Reverse-Z (`[near, far] -> [1.0, 0.0]`) cube-face shadow view-projection matrices (`[+X, -X, +Y, -Y, +Z, -Z]`) for an omnidirectional PointLight, reflecting clip X to match WebGPU cubem

### computePointShadowFaces

- **Kind**: `function`
- **Signature**: `(baseSlot: number, camera: KernelStandardCameraInput, light: KernelStandardLightInput, cascadeLayerMasks: Uint32Array, cascadeVps: readonly Float32Array[], cascadeCamPositions: readonly [number, numb…`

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

### computeScDirectBudgets

- **Kind**: `function`
- **Signature**: `(rawAtlasSize: number) => ScDirectBudgets`

### computeShadowAtlasLayout

- **Kind**: `function`
- **Signature**: `(totalSlots: number, hasPointShadow: boolean, baseShadowMapSize: number) => ShadowAtlasLayout`

### computeSingleCascadeMatrix

- **Kind**: `function`
- **Signature**: `(c: number, cascadeCount: number, light: KernelStandardLightInput, dir: readonly [number, number, number], up: readonly [number, number, number], target: readonly [number, number, number], baseDist: …`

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

### computeStandardResourceMaterialRenderStateBits

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, transparent: boolean, additive: boolean, masked: boolean) => number`

### computeStereoEyeRects

- **Kind**: `function`
- **Signature**: `(width: number, height: number, layout: 0 | 1) => { readonly first: StereoEyeRect; readonly second: StereoEyeRect; }`
- **Summary**: Computes exact integer eye viewport/scissor rects covering the full output surface with zero overlap and zero 1px center seam on odd widths or heights.

### computeTexelSnappedCascades

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput, light: KernelStandardLightInput, dx: number, dy: number, dz: number, tileDim: number, cascadeCount: number, cascadeVps: readonly Float32Array[], cascadeCullVps: re…`
- **Summary**: Computes texel/page-snapped cascade shadow VP matrices in Reverse-Z WebGPU `[1, 0]` depth.

### computeTsrHistoryBudget

- **Kind**: `function`
- **Signature**: `(input: TsrHistoryBudgetInput, previousPersistentBytes?: number) => TsrHistoryBudgetInspection`

### computeTsrHistoryUpdateQuota

- **Kind**: `function`
- **Signature**: `(actualHistoryWidth: number, outputWidth: number, configuredMaxSamples?: number) => TsrComputedHistoryUpdateQuota`

### computeTsrJitter

- **Kind**: `function`
- **Signature**: `(frameIndex: number, renderWidth: number, renderHeight: number, renderScale: number, outNdc: [number, number], outPixels?: [number, number], usePrimePeriod?: boolean) => void`
- **Summary**: Computes Halton(2, 3) subpixel jitter in input pixels `[-0.5, +0.5]` and NDC `[-1/W, +1/W]`.

### computeTsrPrevAtomicBufferBytes

- **Kind**: `function`
- **Signature**: `(inputExtentWidth: number, inputExtentHeight: number) => number`

### computeTsrPrevAtomicBufferWords

- **Kind**: `function`
- **Signature**: `(inputExtentWidth: number, inputExtentHeight: number) => number`

### computeTsrReprojectionFieldBytes

- **Kind**: `function`
- **Signature**: `(inputViewportWidth: number, inputViewportHeight: number) => number`

### computeTsrRollingIndexCount

- **Kind**: `function`
- **Signature**: `(interval: number) => number`

### computeTsrTheoricRejectionBlend

- **Kind**: `function`
- **Signature**: `(inputWidth: number, outputWidth: number, configuredMaxSamples?: number) => number`

### computeVirtualShadowMapReceiverDistance

- **Kind**: `function`
- **Signature**: `(receiverWorldPos: readonly [number, number, number], selectionOrigin: readonly [number, number, number], metric: VirtualShadowMapDistanceMetric, lightView?: ArrayLike<number> | undefined) => number`

### computeVsmBudgetDemandBreakdown

- **Kind**: `function`
- **Signature**: `(words: ArrayLike<number>, poolCapacity: number) => VsmBudgetDemandBreakdown`

### computeVsmFineLevelCount

- **Kind**: `function`
- **Signature**: `(clipmapLevels?: VirtualShadowMapClipmapLevelCount) => 1 | 2`

### computeVsmOuterPageRow

- **Kind**: `function`
- **Signature**: `(clipmapLevels?: VirtualShadowMapClipmapLevelCount) => number`

### computeVsmPageTableBytes

- **Kind**: `function`
- **Signature**: `(clipmapLevels?: VirtualShadowMapClipmapLevelCount) => number`

### computeVsmTableEntries

- **Kind**: `function`
- **Signature**: `(clipmapLevels?: VirtualShadowMapClipmapLevelCount) => number`

### computeVsmWorkListsWords

- **Kind**: `function`
- **Signature**: `(maxPhysicalPages: number, clipmapLevels?: VirtualShadowMapClipmapLevelCount) => number`
- **Summary**: Computes `u32` word count of packed `s_work_lists` (`empty | dirty | missing`).

### CONTACT_SHADOW_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `40`

### COPY_TEX_TO_BUFFER_FLAG

- **Kind**: `const`
- **Signature**: `2147483648`

### copyVsmRetainedProjectionState

- **Kind**: `function`
- **Signature**: `(src: VsmRetainedProjectionState, dst: VsmRetainedProjectionState) => void`

### CpuPerspectiveBarycentricsResult

- **Kind**: `interface`
- **Signature**: `interface CpuPerspectiveBarycentricsResult { valid; isFrontCcw; barycentrics; dbDx; dbDy; clipW }`

| Member | Required | Type |
|---|---|---|
| `valid` | yes | `boolean` |
| `isFrontCcw` | yes | `boolean` |
| `barycentrics` | yes | `readonly [number, number, number]` |
| `dbDx` | yes | `readonly [number, number, number]` |
| `dbDy` | yes | `readonly [number, number, number]` |
| `clipW` | yes | `number` |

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

### createDebugDrawKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: DebugDrawKernelFeatureOptions) => Result<DebugDrawKernelFeatureHandle, KernelError>`
- **Summary**: Creates a unified `DebugDrawKernelFeature` operating directly on `KernelRenderGraph` with shared `targets.sceneDepth` occlusion support and zero `packages/rhi` coupling.

### createDefaultMaterialSamplerDesc

- **Kind**: `function`
- **Signature**: `(maxAnisotropy?: number) => KernelSamplerDesc`

### createDepthOfFieldKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelOwnedAssetApi, options?: DepthOfFieldKernelFeatureOptions) => Result<DepthOfFieldKernelFeatureHandle, KernelError>`
- **Summary**: Constructs the physical multi-pass Depth of Field `KernelRenderFeature`.

### createDepthPyramidKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: DepthPyramidKernelFeatureOptions) => Result<DepthPyramidKernelFeatureHandle, KernelError>`

### createFallbackSkinSliceCache

- **Kind**: `function`
- **Signature**: `() => FallbackSkinSliceCache`

### createForwardDirectionalShadowRouteAShaders

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: ForwardDirectionalShadowRouteAWgslOptions & { readonly depthFormat?: GPUTextureFormat | undefined; }) => Result<ForwardDirectionalShadowRouteAShaders, KernelError>`
- **Summary**: Registers Route A `#5368` directional + lazy punctual shaders with Reverse-Z depth-bounds culling and per-channel `writeMask`.

### createForwardScreenDataShaders

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: CreateForwardScreenDataShadersOptions) => Result<ForwardScreenDataShaders, KernelError>`
- **Summary**: Registers Route B `forward-contact-shadow` (`r8unorm`) & `forward-screen-compose` (`rgba16float`) shaders and neutral capsule textures.

### CreateForwardScreenDataShadersOptions

- **Kind**: `interface`
- **Signature**: `interface CreateForwardScreenDataShadersOptions { atlasFormat? }`

| Member | Required | Type |
|---|---|---|
| `atlasFormat` | no | `GPUTextureFormat \| undefined` |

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

### createOpaqueFogKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: OpaqueFogKernelFeatureOptions) => Result<OpaqueFogKernelFeatureHandle, KernelError>`
- **Summary**: Creates a `KernelRenderFeature` wrapper around `addOpaqueFogPasses` (`'kernel.opaque-fog'`), ordered strictly after SSS/SSR/planar-reflection and before volumetric clouds & water.

### createOpaqueFogShaderCache

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi) => OpaqueFogShaderCache`
- **Summary**: Creates a lazy per-(mode, format, sampleCount) shader cache for opaque fog passes.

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

### createScDirectResources

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, name: string, initialAtlasSize: number) => Result<ScDirectResources, KernelError>`

### createSceneVelocityKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: SceneVelocityKernelFeatureOptions) => Result<SceneVelocityKernelFeatureHandle, KernelError>`

### createSharedHzbKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: Omit<DepthPyramidKernelFeatureOptions, "mode">) => Result<DepthPyramidKernelFeatureHandle, KernelError>`
- **Summary**: Convenience constructor for a feature that publishes the single shared per-view padded HZB via `depth-pyramid.ts`, reusing `targets.extras.hzb` whenever already constructed.

### createSparseRcResources

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, name: string, maxProbes?: number, traceBudget?: number) => Result<SparseRcResources, KernelError>`

### createSparseRcState

- **Kind**: `function`
- **Signature**: `(maxProbes?: number, traceBudget?: number) => SparseRcState`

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

### createStandardOutputV2ParamsBuffer

- **Kind**: `function`
- **Signature**: `() => StandardOutputV2ParamsScratch`
- **Summary**: Create one pre-allocated 160-byte scratch bank for zero-allocation per-frame V2 packing.

### createStandardResources

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, supports4Bgl: boolean, hdrFormat: GPUTextureFormat, outputFormat: GPUTextureFormat, uiOverlayStraight: boolean, specularAaWgsl?: string, environmentMultiScatteringWgsl?: stri…`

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

### createVfxKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: VfxKernelFeatureOptions) => Result<VfxKernelFeatureHandle, KernelError>`
- **Summary**: Creates a depth-tested billboard VFX `KernelRenderFeature` over `KernelRenderGraph`.

### createVsmRetainedProjectionState

- **Kind**: `function`
- **Signature**: `() => VsmRetainedProjectionState`

### createWaterAdvancedKernelFeature

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, options?: WaterAdvancedKernelFeatureOptions) => Result<WaterAdvancedKernelFeatureHandle, KernelError>`
- **Summary**: Creates the Underwater View, Meniscus & Analytic Wave-Hessian Caustics `KernelRenderFeature` on `KernelRenderGraph`, compiling `WATER_UNDERWATER_WGSL` directly from `@forgeax/engine-shader`.

### createWaveERendererState

- **Kind**: `function`
- **Signature**: `() => WaveERendererState`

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

### customBindingEntryEqual

- **Kind**: `function`
- **Signature**: `(a: KernelStandardMaterialCustomBinding, b: KernelStandardMaterialCustomBinding) => boolean`

### customBindingsEqual

- **Kind**: `function`
- **Signature**: `(a: readonly KernelStandardMaterialCustomBinding[] | undefined, b: readonly KernelStandardMaterialCustomBinding[] | undefined) => boolean`

### CustomCardCaptureQueueEntry

- **Kind**: `interface`
- **Signature**: `interface CustomCardCaptureQueueEntry { queue; shaderId }`

| Member | Required | Type |
|---|---|---|
| `queue` | yes | `number` |
| `shaderId` | yes | `ShaderProgramId` |

### CustomQueueTableState

- **Kind**: `interface`
- **Signature**: `interface CustomQueueTableState { customShadowQueueByShader; customShadowQueueList; customDeferredGbufferQueueList; customScreenShadowQueueList; customGBufferQueueByKey; customGBufferQueueList; customCardCaptureQueueList }`

| Member | Required | Type |
|---|---|---|
| `customShadowQueueByShader` | yes | `Map<number \| string, number>` |
| `customShadowQueueList` | yes | `CustomShadowQueueEntry[]` |
| `customDeferredGbufferQueueList` | yes | `KernelCustomDeferredGbufferQueue[]` |
| `customScreenShadowQueueList` | yes | `CustomScreenShadowQueueEntry[]` |
| `customGBufferQueueByKey` | yes | `Map<string, number>` |
| `customGBufferQueueList` | yes | `(CustomCardCaptureQueueEntry & { readonly skinned?: boolean })[]` |
| `customCardCaptureQueueList` | yes | `CustomCardCaptureQueueEntry[]` |

### CustomScreenShadowQueueEntry

- **Kind**: `type`
- **Signature**: `type CustomScreenShadowQueueEntry = NonNullable< KernelStandardPipelineFrame['customScreenShadowQueues'] >[number]`

### CustomShadowQueueEntry

- **Kind**: `type`
- **Signature**: `type CustomShadowQueueEntry = KernelStandardPipelineFrame['customShadowQueues'][number]`

### DEBUG_LINES_LAYOUT

- **Kind**: `const`
- **Signature**: `readonly (readonly KernelBindGroupLayoutEntry[])[]`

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

### debugLineVertexLayout

- **Kind**: `function`
- **Signature**: `() => readonly GPUVertexBufferLayout[]`

### DecodedTsrDiagnosticAtlas

- **Kind**: `interface`
- **Signature**: `interface DecodedTsrDiagnosticAtlas { ticket; pixels; at }`

| Member | Required | Type |
|---|---|---|
| `ticket` | yes | `TsrDiagnosticFrameTicket` |
| `pixels` | yes | `readonly DecodedTsrDiagnosticPixel[]` |
| `at` | yes | `(outputX: number, outputY: number) => DecodedTsrDiagnosticPixel \| undefined` |

### DecodedTsrDiagnosticPixel

- **Kind**: `interface`
- **Signature**: `interface DecodedTsrDiagnosticPixel { outputXY; historyValid; historySampleValid; disoccluded; resurrected; motionPixels; previousPixel; prevValidity, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `outputXY` | yes | `readonly [number, number]` |
| `historyValid` | yes | `boolean` |
| `historySampleValid` | yes | `boolean` |
| `disoccluded` | yes | `boolean` |
| `resurrected` | yes | `boolean` |
| `motionPixels` | yes | `readonly [number, number]` |
| `previousPixel` | yes | `readonly [number, number]` |
| `prevValidity` | yes | `number` |
| `newValidity` | yes | `number` |
| `rejectionLfr` | yes | `number` |
| `reactive` | yes | `number` |
| `disableClamp` | yes | `number` |
| `currentFilteredColor` | yes | `TsrDiagnosticAttributedValue<readonly [number, number, number]>` |
| `rawHistoryColor` | yes | `TsrDiagnosticAttributedValue<readonly [number, number, number]>` |
| `clampedHistoryColor` | yes | `TsrDiagnosticAttributedValue<readonly [number, number, number]>` |
| `currentBlendWeight` | yes | `TsrDiagnosticAttributedValue<number>` |
| `historyBlendWeight` | yes | `TsrDiagnosticAttributedValue<number>` |
| `finalOutputColor` | yes | `TsrDiagnosticAttributedValue<readonly [number, number, number]>` |

### decodeDualViewGpuStreamingPageRequests

- **Kind**: `function`
- **Signature**: `(headerU32: Uint32Array, recordsU32: Uint32Array) => ClusterLodDualViewDemandBatch`

### decodeGpuStreamingPageRequests

- **Kind**: `function`
- **Signature**: `(headerU32: Uint32Array, recordsU32: Uint32Array) => ClusterLodDecodedGpuRequestBatch`
- **Summary**: Decodes raw GPU request header + request records and deduplicates across instances and views, keeping the maximum priority per `(assetIndex, assetGeneration, pageId)`.

### decodeTangentFrame32Word

- **Kind**: `function`
- **Signature**: `(word: number, out: Float32Array | number[], offset?: number) => void`

### decodeTsrDiagnosticAtlas

- **Kind**: `function`
- **Signature**: `(rawBytes: Uint8Array, ticket: TsrDiagnosticFrameTicket) => DecodedTsrDiagnosticAtlas`

### decodeVirtualShadowMapAttribution

- **Kind**: `function`
- **Signature**: `(input: DecodeVirtualShadowMapAttributionInput) => VirtualShadowMapAttributionSnapshot`

### DecodeVirtualShadowMapAttributionInput

- **Kind**: `interface`
- **Signature**: `interface DecodeVirtualShadowMapAttributionInput { frameIndex; projectionGeneration; clipmapLevels?; cacheMode; boundsConvergenceEnabled; poolCapacityPages?; maxRasterWindows; regularCasterCount, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `frameIndex` | yes | `number` |
| `projectionGeneration` | yes | `number` |
| `clipmapLevels` | no | `VirtualShadowMapClipmapLevelCount \| undefined` |
| `cacheMode` | yes | `VirtualShadowMapCacheMode` |
| `boundsConvergenceEnabled` | yes | `boolean` |
| `poolCapacityPages` | no | `number \| undefined` |
| `maxRasterWindows` | yes | `number` |
| `regularCasterCount` | yes | `number` |
| `nearClusterInstanceCount` | yes | `number` |
| `middleClusterInstanceCount` | no | `number \| undefined` |
| `outerClusterInstanceCount` | yes | `number` |
| `clusterBatchSlices` | yes | `readonly { readonly baseDrawOffsetU32: number; readonly batchSize: number; readonly levelIndex?: 0 …` |
| `countersWords` | yes | `Uint32Array` |
| `windowsWords` | yes | `Uint32Array` |
| `pageFlagsWords` | yes | `Uint32Array` |
| `regularIndirectWords` | no | `Uint32Array \| undefined` |
| `clusterWinCountersWords` | no | `Uint32Array \| undefined` |
| `clusterWindowIndicesWords` | no | `Uint32Array \| undefined` |
| `clusterWinCountersHeaderWords` | yes | `number` |
| `projectedShadow` | no | `\| { readonly width: number; readonly height: number; readonly rgba: Uint8Array; } \| undefined` |

### decodeVirtualShadowMapCounters

- **Kind**: `function`
- **Signature**: `(words: Uint32Array, frameIndex: number, projectionGeneration: number) => VirtualShadowMapGpuTelemetry`

### decodeVirtualShadowMapOwnership

- **Kind**: `function`
- **Signature**: `(input: { readonly pageTableWords: Uint32Array; readonly pageFlagsWords: Uint32Array; readonly slotMetaWords: Uint32Array; readonly maxPhysicalPages: number; readonly frameIndex: number; readonly com…`

### decodeVirtualShadowMapProjectedPixel

- **Kind**: `function`
- **Signature**: `(rByte: number, gByte: number, bByte: number, aByte: number) => VirtualShadowMapProjectedPixelMeta`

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

### DEFAULT_GROUND

- **Kind**: `const`
- **Signature**: `readonly [0.1, 0.1, 0.12]`

### DEFAULT_MATERIAL_SAMPLER_MAX_ANISOTROPY

- **Kind**: `const`
- **Signature**: `4`

### DEFAULT_SKY

- **Kind**: `const`
- **Signature**: `readonly [0.2, 0.22, 0.25]`

### DEFAULT_STATIC_SHADOW_BUDGET_BYTES

- **Kind**: `const`
- **Signature**: `number`

### DEFAULT_STATIC_SHADOW_SETTLE_FRAMES

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: UE5 `ComputeWholeSceneShadowCacheModes` settle hysteresis (PR #4979): hold single merged pass for 8 frames after any shadow VP movement before rebuilding a split static shadow layer.

### DeferredGBufferTargets

- **Kind**: `interface`
- **Signature**: `interface DeferredGBufferTargets { normalPacked; specular; albedo; context; receiver; visibleSurface; temporal; screenAo, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `normalPacked` | yes | `KernelGraphTextureHandle` |
| `specular` | yes | `KernelGraphTextureHandle` |
| `albedo` | yes | `KernelGraphTextureHandle` |
| `context` | yes | `KernelGraphTextureHandle \| undefined` |
| `receiver` | yes | `KernelGraphTextureHandle \| undefined` |
| `visibleSurface` | yes | `KernelGraphTextureHandle \| undefined` |
| `temporal` | yes | `KernelGraphTextureHandle \| undefined` |
| `screenAo` | yes | `KernelGraphTextureHandle \| undefined` |
| `reflectionFallback` | yes | `KernelGraphTextureHandle \| undefined` |
| `specularResponse` | yes | `KernelGraphTextureHandle \| undefined` |
| `subsurfaceDiffuse` | yes | `KernelGraphTextureHandle \| undefined` |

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
- **Summary**: Authoritative binding 3 slot for texture_depth_multisampled_2d in MSAA HZB compute seed.

### depthFormatHasStencil

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => boolean`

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

### deriveStandardMaterialProgramKey

- **Kind**: `function`
- **Signature**: `(input: StandardMaterialShaderBuildInput) => StandardMaterialProgramKey`

### deriveTemporalViewEvaluationInput

- **Kind**: `function`
- **Signature**: `(frame: KernelStandardPipelineFrame, width: number, height: number, viewIdOverride?: string) => TemporalViewEvaluationInput`

### deriveVisibilityCompactShadeStructuralKey

- **Kind**: `function`
- **Signature**: `(input: CompactShadeShaderBuildInput, extraCustomBindings?: readonly CompactShadeBindingEntry[]) => string`
- **Summary**: Derives a deterministic, collision-free pre-WGSL structural cache key covering every field of `CompactShadeShaderBuildInput` and `extraCustomBindings` that determines compile-time eligibility, bind-gr

### destroyKernelDepthPyramidShaders

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, shaders: KernelDepthPyramidShaders) => void`
- **Summary**: Destroys every non-zero shader program owned by a `KernelDepthPyramidShaders` set.

### destroyScDirectResources

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, sc: ScDirectResources) => void`

### destroyShaderIdRecord

- **Kind**: `function`
- **Signature**: `(destroyShaderProgram: (id: ShaderProgramId) => void, shaders: object) => void`

### destroySparseRcResources

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, rc: SparseRcResources) => void`

### didMaterialShadowStateChange

- **Kind**: `function`
- **Signature**: `(prevInput: KernelStandardMaterialInput, nextInput: KernelStandardMaterialInput) => boolean`

### dielectricReflectance

- **Kind**: `function`
- **Signature**: `(ior: number) => number`
- **Summary**: The default dielectric is 4% at normal incidence.

### DIRECT_LIGHT_SLOT_BYTES

- **Kind**: `const`
- **Signature**: `number`

### DIRECT_LIGHT_SLOT_FLOATS

- **Kind**: `const`
- **Signature**: `28`

### DIRECT_OUTPUT_FLAG_DISPLAY_P3

- **Kind**: `const`
- **Signature**: `1`

### DIRECT_OUTPUT_FLAG_DITHER

- **Kind**: `const`
- **Signature**: `2`

### DIRECT_OUTPUT_FLAG_HONOR_MATERIAL_TONE_MAPPED

- **Kind**: `const`
- **Signature**: `8`

### DIRECT_OUTPUT_FLAG_PREMULTIPLIED_ALPHA

- **Kind**: `const`
- **Signature**: `4`

### DIRECT_OUTPUT_UNIFORM_FLOATS

- **Kind**: `const`
- **Signature**: `4`

### directionalCascadeDue

- **Kind**: `function`
- **Signature**: `(cascade: number, frame: number) => boolean`
- **Summary**: Cascade 0 plus at most one far cascade is due on a content-miss frame: period = 2^c, firing when `frame % period === period / 2`.

### directionalFilterCode

- **Kind**: `function`
- **Signature**: `(shadowLight: KernelStandardLightInput | undefined) => number`

### directOutputTonemapMode

- **Kind**: `function`
- **Signature**: `(mode: KernelTonemapMode | "aces-filmic" | undefined) => number`
- **Summary**: Resolve numeric `TONEMAP_SHADER_MODE` for a `KernelTonemapMode` string.

### DirectOutputUniformInput

- **Kind**: `interface`
- **Signature**: `interface DirectOutputUniformInput { enabled; tonemapCode; encodeSrgb; whitePoint?; outputColorSpace?; outputDither?; premultipliedAlpha?; honorMaterialToneMapped? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `tonemapCode` | yes | `number` |
| `encodeSrgb` | yes | `boolean` |
| `whitePoint` | no | `number \| undefined` |
| `outputColorSpace` | no | `'srgb' \| 'display-p3' \| undefined` |
| `outputDither` | no | `boolean \| undefined` |
| `premultipliedAlpha` | no | `boolean \| undefined` |
| `honorMaterialToneMapped` | no | `boolean \| undefined` |

### directOutputViewControl

- **Kind**: `function`
- **Signature**: `(camera: { readonly tonemap?: KernelTonemapMode | "aces-filmic" | undefined; readonly exposure?: number | undefined; readonly whitePoint?: number | undefined; }, effectiveColorSpace: "srgb" | "displa…`
- **Summary**: Build the DirectOutput view control from camera settings and negotiated output gamut.

### DirectOutputViewControl

- **Kind**: `interface`
- **Signature**: `interface DirectOutputViewControl { tonemapMode; exposure; whitePoint; outputGamut }`

| Member | Required | Type |
|---|---|---|
| `tonemapMode` | yes | `number` |
| `exposure` | yes | `number` |
| `whitePoint` | yes | `number` |
| `outputGamut` | yes | `0 \| 1` |

### DirectRowEncodedDrawSnapshot

- **Kind**: `interface`
- **Signature**: `interface DirectRowEncodedDrawSnapshot { sceneRow; meshId; materialId; indexCount; instanceCount; firstIndex; baseVertex; byteOffset }`

| Member | Required | Type |
|---|---|---|
| `sceneRow` | yes | `number` |
| `meshId` | yes | `MeshId` |
| `materialId` | yes | `MaterialId` |
| `indexCount` | yes | `number` |
| `instanceCount` | yes | `number` |
| `firstIndex` | yes | `number` |
| `baseVertex` | yes | `number` |
| `byteOffset` | yes | `number` |

### DirectRowIndirectDrawOptions

- **Kind**: `interface`
- **Signature**: `interface DirectRowIndirectDrawOptions { queueMin; queueMax; layerMask; viewUniformOffset; viewUniformLength; extraBindings; overrideShader?; passAttachmentId, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `queueMin` | yes | `number` |
| `queueMax` | yes | `number` |
| `layerMask` | yes | `number` |
| `viewUniformOffset` | yes | `number` |
| `viewUniformLength` | yes | `number` |
| `extraBindings` | yes | `BindingSetId \| 0` |
| `overrideShader` | no | `ShaderProgramId \| undefined` |
| `passAttachmentId` | yes | `number` |
| `viewProj` | yes | `Float32Array` |
| `seededDepth` | no | `boolean \| undefined` |
| `recordMainPassDraws` | no | `boolean \| undefined` |

### DirectRowIndirectDrawPool

- **Kind**: `class`
- **Signature**: `class DirectRowIndirectDrawPool { wrapAssets(), recordShaderDesc(), deleteShaderDesc(), beginBatch(), endBatch(), beginView(), getDirectRowShader(), ensureIndirectCapacity() }`

### DirectRowIndirectMaterialMeta

- **Kind**: `interface`
- **Signature**: `interface DirectRowIndirectMaterialMeta { shaderProgramId; renderStateBits }`

| Member | Required | Type |
|---|---|---|
| `shaderProgramId` | yes | `ShaderProgramId` |
| `renderStateBits` | yes | `number` |

### DirectRowIndirectObjectInfo

- **Kind**: `interface`
- **Signature**: `interface DirectRowIndirectObjectInfo { meshId; materialId; submeshStart; queue; baseQueue?; layerMask; objFlags; world, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `meshId` | yes | `MeshId` |
| `materialId` | yes | `MaterialId` |
| `submeshStart` | yes | `number` |
| `queue` | yes | `number` |
| `baseQueue` | no | `number \| undefined` |
| `layerMask` | yes | `number` |
| `objFlags` | yes | `number` |
| `world` | yes | `Float32Array` |
| `offset` | yes | `number` |
| `localBoundsMin` | yes | `readonly [number, number, number]` |
| `localBoundsMax` | yes | `readonly [number, number, number]` |
| `skinned` | yes | `boolean` |

### downgradeDeferredGbufferTemporalToScene4Bgl

- **Kind**: `function`
- **Signature**: `(code: string) => string`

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

### DRAW_PASS_VARIANT_SHIFT

- **Kind**: `const`
- **Signature**: `9`
- **Summary**: Bits 9..15 supply the opted-in opaque fragment pipeline constant.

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
- **Signature**: `type DynamicTextureUploadSource = Uint8Array | unknown`

### EMPTY_LENS_POST_HANDLES

- **Kind**: `const`
- **Signature**: `LensPostFrameHandles`

### EMPTY_MOTION_BLUR_HANDLES

- **Kind**: `const`
- **Signature**: `MotionBlurFrameHandles`

### encodeClusterLodPairedIndirectDraws

- **Kind**: `function`
- **Signature**: `(pass: KernelGraphRasterEncoder, draws: readonly ClusterLodPreparedInstanceDraw[] | undefined, rowSliceBgs: readonly BindingSetId[], opts: ClusterLodRasterEncodeOptions) => number`

### encodeDirectOutputClearColor

- **Kind**: `function`
- **Signature**: `(color: readonly [number, number, number, number], exposure: number, tonemapCode: number, encodeSrgb: boolean) => readonly [number, number, number, number]`

### encodeDirectOutputColor

- **Kind**: `function`
- **Signature**: `(rgba: readonly [number, number, number, number], control: DirectOutputViewControl, options?: { readonly encodeSrgb?: boolean; readonly premultipliedAlpha?: boolean; }) => readonly [number, number, n…`
- **Summary**: Tone-map and display-encode a linear RGBA color identically to `tone-mapping.wgsl` + `output-encoding.wgsl`, supporting real `whitePoint`, Display-P3, and premultiplied alpha.

### encodeFallbackDepthDraws

- **Kind**: `function`
- **Signature**: `(pass: KernelGraphRasterEncoder, batches: readonly PreparedFallbackDepthBatch[], staticShader: ShaderProgramId, instancedShader: ShaderProgramId, skinnedShader: ShaderProgramId, maskedShader?: Shader…`

### encodeFeatureTopologyKey

- **Kind**: `function`
- **Signature**: `(features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], topology?: KernelStandardGraphTopology) => string`

### encodeInvertedChannelMask

- **Kind**: `function`
- **Signature**: `(lightingChannels: number | undefined) => number`

### encodeKernelShadingModelCode

- **Kind**: `function`
- **Signature**: `(model: KernelShadingModel | undefined) => number`

### encodePlanarCaptureGeometryPass

- **Kind**: `function`
- **Signature**: `(args: PlanarCapturePassDrawArgs) => void`

### encodeStandardViewRenderFlags

- **Kind**: `function`
- **Signature**: `(input: Omit<KernelStandardFrameInput, "objects">, shadowLight: KernelStandardLightInput | undefined, hasContactShadow?: boolean, isMsaa?: boolean, temporalActive?: boolean, temporalFrameIndex?: numb…`

### encodeSubsurfaceCompactProfile

- **Kind**: `function`
- **Signature**: `(rgb: readonly [number, number, number]) => number`
- **Summary**: Encodes a RGB millimetre mean-free-path triplet `[r, g, b]` into a 24-bit compact profile entry.

### encodeTangentFrame32Word

- **Kind**: `function`
- **Signature**: `(nxIn: number, nyIn: number, nzIn: number, txIn: number, tyIn: number, tzIn: number, handedness?: number) => number`

### encodeVirtualShadowMapProjectedAlphaByte

- **Kind**: `function`
- **Signature**: `(input: { readonly isReceiver: boolean; readonly resolved: boolean; readonly wantedLevel?: VirtualShadowMapLevelId | undefined; readonly sampledLevel?: VirtualShadowMapLevelId | null | undefined; rea…`

### ensurePostProcessCoveragePass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], allocated: StandardGraphTargets) => Result<void, KernelErro…`

### ensureScDirectBuffers

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, name: string, sc: ScDirectResources, rawAtlasSize: number) => void`

### ensureSharedPostSceneColorHalf

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], targets: MutableKern…`
- **Summary**: Authoritative §2.2 shared `post-scene-color-half` resolution & emission: 1.

### ensureSharedViewHzb

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, targets: MutableKernelPipelineTargets, depthSource: KernelGraphTextureHandle, deps?: Standa…`
- **Summary**: Single shared per-view HZB builder (replaces duplicate Forward HZB builders): memoizes into `targets.extras['hzb']` + `hzbPlan`, shared across Route A inline AO, Deferred GTAO, Forward Inline SSR, and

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

### environmentScale

- **Kind**: `function`
- **Signature**: `(value: number | undefined) => number`

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### estimateInstanceCutFromTierProxy

- **Kind**: `function`
- **Signature**: `(proxy: ClusterLodAssetTierProxy, maxLodLevel: number, world: Float32Array, worldOff: number, camOrigin: readonly [number, number, number], camForward: readonly [number, number, number], uniformScale…`
- **Summary**: Estimates selected clusters & indices in O(slabCount <= 8) sphere projections without walking the full DAG group/cluster tables on CPU.

### evaluateClusterLodHierarchyFilterCpu

- **Kind**: `function`
- **Signature**: `(args: { readonly tables: ClusterLodAssetTables; readonly hierarchy: ClusterLodHierarchyData; readonly accept: Uint8Array; readonly world: Float32Array; readonly worldOffset?: number | undefined; rea…`
- **Summary**: Exact CPU mirror of `cs_cluster_lod_traverse` for T04 verification against GPU traversal.

### evaluateDualViewCpuStreamingPageRequests

- **Kind**: `function`
- **Signature**: `(views: readonly ClusterLodDualViewSpec[], instances: readonly ClusterLodDualViewInstanceInput[], maxRequests?: number) => ClusterLodDualViewDemandBatch`

### evaluatePerspectiveBarycentricsCpu

- **Kind**: `function`
- **Signature**: `(pixelCenter: readonly [number, number], viewportRect: readonly [number, number, number, number], clip0: readonly [number, number, number, number], clip1: readonly [number, number, number, number], c…`
- **Summary**: CPU reference mirror of WGSL `evaluatePerspectiveBarycentrics` using homogeneous 2D clip-space edge functions and the quotient rule so near-plane straddling triangles (`w <= 0`) stay exact.

### evaluateTemporalViewResetReason

- **Kind**: `function`
- **Signature**: `(current: TemporalViewEvaluationInput, previous: TemporalViewHistorySnapshot | undefined) => TemporalViewResetReason | undefined`

### evaluateTsrAtomicOcclusionCapability

- **Kind**: `function`
- **Signature**: `(input: TsrAtomicOcclusionCapabilityInput) => TsrAtomicOcclusionCapabilityResult`

### evaluateTypedShadowFrameCache

- **Kind**: `function`
- **Signature**: `(input: TypedShadowFrameCacheInput) => Result<TypedShadowFrameCacheResult, KernelError>`
- **Summary**: Evaluates per-slot CSM stagger cadence, split static/dynamic CSM caching, and per-array dirty layer masks over `KernelShadowCacheController` and `KernelTypedShadowArrayPool`.

### EXTENDED_LIGHTING_REQUIRED_SAMPLED_TEXTURES

- **Kind**: `const`
- **Signature**: `28`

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

### extractCameraFrustumRays

- **Kind**: `function`
- **Signature**: `(viewProj: Float32Array, invVpScratch: Float32Array, camPos: readonly [number, number, number]) => CameraFrustumRays | undefined`

### extractCameraNearFarOrtho

- **Kind**: `function`
- **Signature**: `(camera: Omit<KernelStandardFrameInput, "objects">["camera"]) => readonly [number, number, boolean]`

### extractFrustumPlanes

- **Kind**: `function`
- **Signature**: `(vp: ArrayLike<number>, out24: Float32Array, dropNearPlane?: boolean) => void`
- **Summary**: Extracts 6 normalized Gribb-Hartmann frustum planes (`[nx, ny, nz, d]` x 6) from a column-major WebGPU (`z in [0, 1]`) view-projection matrix into `out24`.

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

### extractRigidUniformPositiveScale

- **Kind**: `function`
- **Signature**: `(world: Float32Array, off?: number) => number | undefined`

### extractVelocityMaterialBaseProps

- **Kind**: `function`
- **Signature**: `(mat: MaterialAsset | undefined, finishSurfaceOnly?: boolean, classifyCoverage?: boolean) => SceneVelocityMaterialDrawProps`

### f32ToBits

- **Kind**: `function`
- **Signature**: `(v: number) => number`

### FALLBACK_DEPTH_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `48`

### FALLBACK_EMPTY_SKIN_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `Uint8Array<ArrayBuffer>`

### FALLBACK_INSTANCE_PAGE_SIZE

- **Kind**: `const`
- **Signature**: `128`

### FALLBACK_SCENE_ATMO_OFFSET

- **Kind**: `const`
- **Signature**: `number`

### FALLBACK_SCENE_CLIP_EXT_OFFSET

- **Kind**: `const`
- **Signature**: `number`

### FALLBACK_SCENE_CLUSTER_OFFSET

- **Kind**: `const`
- **Signature**: `number`

### FALLBACK_SCENE_DIRECT_OFFSET

- **Kind**: `const`
- **Signature**: `number`

### FALLBACK_SCENE_PCSS_OFFSET

- **Kind**: `const`
- **Signature**: `number`

### FALLBACK_SCENE_SSR_OFFSET

- **Kind**: `const`
- **Signature**: `number`

### FALLBACK_SCENE_TRANSLATED_WORLD_OFFSET

- **Kind**: `const`
- **Signature**: `number`

### FALLBACK_SCENE_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `number`

### FallbackDepthPageScratch

- **Kind**: `interface`
- **Signature**: `interface FallbackDepthPageScratch { f32?; bytes?; skinBytes?; skinCache? }`

| Member | Required | Type |
|---|---|---|
| `f32` | no | `Float32Array` |
| `bytes` | no | `Uint8Array` |
| `skinBytes` | no | `Uint8Array` |
| `skinCache` | no | `FallbackSkinSliceCache` |

### FallbackMaterialRecordLike

- **Kind**: `interface`
- **Signature**: `interface FallbackMaterialRecordLike { uniformStandardOnly?; standardParent?; input; transparent; masked; unlit; baseColor; emissive, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `uniformStandardOnly` | no | `boolean \| undefined` |
| `standardParent` | no | `\| StandardMaterialParent \| undefined` |
| `input` | yes | `KernelStandardMaterialInput` |
| `transparent` | yes | `boolean` |
| `masked` | yes | `boolean` |
| `unlit` | yes | `boolean` |
| `baseColor` | yes | `readonly [number, number, number, number]` |
| `emissive` | yes | `readonly [number, number, number]` |
| `roughness` | yes | `number` |
| `metallic` | yes | `number` |
| `baseColorTexId` | yes | `TextureId \| undefined` |
| `normalTexId` | no | `TextureId \| undefined` |
| `metallicRoughnessTexId` | no | `TextureId \| undefined` |
| `emissiveTexId` | no | `TextureId \| undefined` |
| `occlusionTexId` | no | `TextureId \| undefined` |
| `samplerId` | no | `SamplerId \| undefined` |
| `params` | no | `Float32Array \| undefined` |
| `customBindingTexIds` | no | `readonly (TextureId \| undefined)[] \| undefined` |
| `uniformFallbackSurface` | no | `\| KernelUniformFallbackSurfaceSpec \| undefined` |

### FallbackMeshRecordLike

- **Kind**: `interface`
- **Signature**: `interface FallbackMeshRecordLike { meshId; skinned; isUint32Index; submeshes }`

| Member | Required | Type |
|---|---|---|
| `meshId` | yes | `MeshId` |
| `skinned` | yes | `boolean` |
| `isUint32Index` | yes | `boolean` |
| `submeshes` | yes | `readonly { readonly firstIndex: number; readonly indexCount: number; readonly baseVertex: number; r…` |

### FallbackShaderHostLike

- **Kind**: `interface`
- **Signature**: `interface FallbackShaderHostLike { resources; hdrFormat; float16Filterable; assets }`

| Member | Required | Type |
|---|---|---|
| `resources` | yes | `Pick<StandardResources, 'getStandardParent'>` |
| `hdrFormat` | yes | `GPUTextureFormat` |
| `float16Filterable` | yes | `boolean` |
| `assets` | yes | `Pick<KernelAssetApi, 'registerShaderProgram'>` |

### FallbackShadowUniformInput

- **Kind**: `interface`
- **Signature**: `interface FallbackShadowUniformInput { hasShadow; shadowVp?; shadowVps?; cascadeCount?; totalShadowSlots?; spotShadowSlots?; atlasCols?; atlasRows?, … (+21) }`

| Member | Required | Type |
|---|---|---|
| `hasShadow` | yes | `boolean` |
| `shadowVp` | no | `Float32Array \| undefined` |
| `shadowVps` | no | `readonly Float32Array[] \| undefined` |
| `cascadeCount` | no | `number \| undefined` |
| `totalShadowSlots` | no | `number \| undefined` |
| `spotShadowSlots` | no | `\| readonly { readonly lightIndex: number; readonly slot: number }[] \| undefined` |
| `atlasCols` | no | `number \| undefined` |
| `atlasRows` | no | `number \| undefined` |
| `cascadeSplits` | no | `Float32Array \| undefined` |
| `shadowMapSize` | yes | `number` |
| `shadowMapHeight` | no | `number \| undefined` |
| `shadowLight` | no | `KernelStandardLightInput \| undefined` |
| `hasContactMask` | yes | `boolean` |
| `directTargetOutput` | no | `boolean \| undefined` |
| `preExposure` | no | `number \| undefined` |
| `clusterMeta` | no | `KernelClusterFallbackTextureMeta \| undefined` |
| `directOutputModePlusOne` | no | `number \| undefined` |
| `directOutputEncodeSrgb` | no | `boolean \| undefined` |
| `ssrPrevViewProj` | no | `Float32Array \| undefined` |
| `ssrActive` | no | `boolean \| undefined` |
| `ssrMaxDistance` | no | `number \| undefined` |
| `ssrThickness` | no | `number \| undefined` |
| `ssrMaxRoughness` | no | `number \| undefined` |
| `hasForwardSsaoMask` | no | `boolean \| undefined` |
| `externalOpaqueFog` | no | `boolean \| undefined` |
| `solarTransmittance` | no | `boolean \| undefined` |
| `surfaceMipBias` | no | `number \| undefined` |
| `outputDither` | no | `boolean \| undefined` |
| `premultipliedAlpha` | no | `boolean \| undefined` |

### FallbackSkinSliceCache

- **Kind**: `interface`
- **Signature**: `interface FallbackSkinSliceCache { emptySlice; localByJoints; worldByJoints }`

| Member | Required | Type |
|---|---|---|
| `emptySlice` | yes | `UniformSliceRef \| undefined` |
| `localByJoints` | yes | `Map<Float32Array, UniformSliceRef>` |
| `worldByJoints` | yes | `Map<Float32Array, UniformSliceRef>` |

### FEATURE_POINTS_LINES

- **Kind**: `const`
- **Signature**: `"kernel.points-lines"`

### FEATURE_SCENE_VELOCITY

- **Kind**: `const`
- **Signature**: `"kernel.scene-velocity"`

### FEATURE_SSGI

- **Kind**: `const`
- **Signature**: `"kernel.ssgi"`

### findFreeCustomGBufferQueue

- **Kind**: `function`
- **Signature**: `(used: ReadonlySet<number>) => number | undefined`

### findFreeCustomShadowQueue

- **Kind**: `function`
- **Signature**: `(used: ReadonlySet<number>, transparent: boolean, skinned?: boolean) => number | undefined`

### findFreeForwardOnlyCustomQueue

- **Kind**: `function`
- **Signature**: `(used: ReadonlySet<number>, skinned: boolean) => number | undefined`

### findSubsurfaceScatterFeature

- **Kind**: `function`
- **Signature**: `<Frame>(features: readonly KernelRenderFeature<Frame>[], name?: string) => KernelRenderFeature<Frame> | undefined`
- **Summary**: Finds the active subsurface-scatter feature in a pipeline feature list so Deferred lane builders can install it immediately after Deferred Lighting + GI and before `tsr-measure-opaque` / Deferred SSR 

### finishRemainingPostAndBlit

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, allocated: StandardGraphTargets, features?: readonly KernelRenderFeature<KernelStandardPipe…`
- **Summary**: Emits a conditional blit ONLY if a custom post feature wrote to a non-surface texture.

### finishSparseRcFrame

- **Kind**: `function`
- **Signature**: `(state: SparseRcState) => void`

### fitFrustumSliceBoundingSphere

- **Kind**: `function`
- **Signature**: `(rays: CameraFrustumRays, sliceNear: number, sliceFar: number) => { readonly cx: number; readonly cy: number; readonly cz: number; readonly radius: number; }`

### float32ToHalf

- **Kind**: `function`
- **Signature**: `(val: number) => number`

### floatArraysEqual

- **Kind**: `function`
- **Signature**: `(a: Float32Array, b: Float32Array) => boolean`

### fogModeToCode

- **Kind**: `function`
- **Signature**: `(mode: KernelStandardFogInput["mode"] | undefined) => number`

### forEachUnexcludedQueueRange

- **Kind**: `function`
- **Signature**: `(rangeMin: number, rangeMax: number, customQueues: readonly { readonly queue: number; }[], shouldExclude: (entry: { readonly queue: number; }) => boolean, emit: (qMin: number, qMax: number) => void) …`
- **Summary**: Emits contiguous `[qMin, qMax]` sub-ranges of `[rangeMin, rangeMax]` excluding any queue present in `customQueues` for which `shouldExclude(entry)` returns true (zero allocations).

### formatClusterLodShadowCacheKey

- **Kind**: `function`
- **Signature**: `(opt: boolean | ClusterLodFrameOptions | undefined) => string`

### formatWorldTransformKey

- **Kind**: `function`
- **Signature**: `(world: ArrayLike<number>, offset?: number) => string`

### FORWARD_AO_ONLY_HZB_MIPS

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Forward AO-only HZB budget: mip 0 only (shared by `ssao-calc` and Route A `inlineAo`).

### FORWARD_CONTACT_FRAME_UBO_BYTES

- **Kind**: `const`
- **Signature**: `number`

### FORWARD_CONTACT_FRAME_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Per-frame control uniform for `forward-contact-shadow`: vec4<f32> = 16 bytes.

### FORWARD_CONTACT_SHADOW_FORMAT

- **Kind**: `const`
- **Signature**: `GPUTextureFormat`

### FORWARD_CONTACT_SHADOW_PASS

- **Kind**: `const`
- **Signature**: `"forward-contact-shadow"`

### FORWARD_CONTACT_VIEW_UBO_BYTES

- **Kind**: `const`
- **Signature**: `number`

### FORWARD_CONTACT_VIEW_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `40`
- **Summary**: Compact view uniform for `forward-contact-shadow`: 2 mat4 + 2 vec4 = 40 floats = 160 bytes.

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

### FORWARD_SCREEN_COMPOSE_PASS

- **Kind**: `const`
- **Signature**: `"forward-screen-compose"`

### FORWARD_SCREEN_COMPOSE_UBO_BYTES

- **Kind**: `const`
- **Signature**: `number`

### FORWARD_SCREEN_COMPOSE_UBO_WORDS

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: `ScreenParameters` uniform for `forward-screen-compose`: 2 vec4<u32> = 32 bytes.

### FORWARD_SCREEN_DATA_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"forwardScreenData"`

### FORWARD_SCREEN_DATA_FORMAT

- **Kind**: `const`
- **Signature**: `GPUTextureFormat`

### FORWARD_SCREEN_DATA_TARGET

- **Kind**: `const`
- **Signature**: `"forward-screen-data"`

### FORWARD_SCREEN_NEUTRAL_FORMAT

- **Kind**: `const`
- **Signature**: `GPUTextureFormat`

### FORWARD_SCREEN_NEUTRAL_PASS

- **Kind**: `const`
- **Signature**: `"forward-screen-neutral"`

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

### FORWARD_SCREEN_SURFACE_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"forwardScreenSurface"`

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

### ForwardContactViewUniformInput

- **Kind**: `interface`
- **Signature**: `interface ForwardContactViewUniformInput { worldViewProj; inverseViewProj; lightDir; rayLength; near; far; orthographic }`

| Member | Required | Type |
|---|---|---|
| `worldViewProj` | yes | `ArrayLike<number>` |
| `inverseViewProj` | yes | `ArrayLike<number>` |
| `lightDir` | yes | `readonly [number, number, number]` |
| `rayLength` | yes | `number` |
| `near` | yes | `number` |
| `far` | yes | `number` |
| `orthographic` | yes | `boolean` |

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

### forwardLightVariant

- **Kind**: `function`
- **Signature**: `(lights: readonly KernelStandardLightInput[] | undefined, filter: number, counts?: KernelStandardPipelineFrame["forwardLightCounts"], reflections?: Pick<KernelStandardPipelineFrame, "simpleMobileView…`
- **Summary**: Select a light family at pipeline creation.

### forwardOpaqueFogSplit

- **Kind**: `function`
- **Signature**: `(input: ForwardOpaqueFogSplitInput) => boolean`
- **Summary**: Returns `true` when Forward opaque geometry should split into: `main` (fogged opaque) -> `addOpaqueFogPasses` -> `main-unfogged` (`Material.fog === false`).

### ForwardOpaqueFogSplitInput

- **Kind**: `interface`
- **Signature**: `interface ForwardOpaqueFogSplitInput { lane?; analyticFog; clouds?; hasUnfoggedOpaque; atmosphere?; atmosphereBackgroundOnly? }`
- **Summary**: Input contract for determining whether Forward opaque draws split into `main` -> fog -> `main-unfogged`.

| Member | Required | Type |
|---|---|---|
| `lane` | no | `'forward' \| 'deferred' \| undefined` |
| `analyticFog` | yes | `boolean` |
| `clouds` | no | `boolean \| undefined` |
| `hasUnfoggedOpaque` | yes | `boolean` |
| `atmosphere` | no | `boolean \| undefined` |
| `atmosphereBackgroundOnly` | no | `boolean \| undefined` |

### ForwardOtherScreenInputs

- **Kind**: `interface`
- **Signature**: `interface ForwardOtherScreenInputs { forwardCapsuleShadows?; projectedDecalCount?; deferredSsrAdmitted?; sceneDataBindingCount? }`

| Member | Required | Type |
|---|---|---|
| `forwardCapsuleShadows` | no | `boolean \| undefined` |
| `projectedDecalCount` | no | `number \| undefined` |
| `deferredSsrAdmitted` | no | `boolean \| undefined` |
| `sceneDataBindingCount` | no | `number \| undefined` |

### ForwardPrepassPolicy

- **Kind**: `type`
- **Signature**: `type ForwardPrepassPolicy = 'auto' | boolean`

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

### ForwardScreenDataDemandInput

- **Kind**: `interface`
- **Signature**: `interface ForwardScreenDataDemandInput { forwardContactShadows?; forwardCapsuleShadows?; projectedDecalCount?; routeAAdmitted? }`

| Member | Required | Type |
|---|---|---|
| `forwardContactShadows` | no | `boolean \| undefined` |
| `forwardCapsuleShadows` | no | `boolean \| undefined` |
| `projectedDecalCount` | no | `number \| undefined` |
| `routeAAdmitted` | no | `boolean \| undefined` |

### ForwardScreenDataInput

- **Kind**: `interface`
- **Signature**: `interface ForwardScreenDataInput { size; depth; depthSampleCount?; contact; directionalVisibility?; capsules?; decals; ao, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `{ readonly width: number; readonly height: number }` |
| `depth` | yes | `KernelGraphTextureHandle` |
| `depthSampleCount` | no | `1 \| 4 \| undefined` |
| `contact` | yes | `boolean` |
| `directionalVisibility` | no | `KernelGraphTextureHandle \| undefined` |
| `capsules` | no | `boolean \| undefined` |
| `decals` | yes | `ProjectedDecalChannelHandles \| undefined` |
| `ao` | yes | `KernelGraphTextureHandle \| undefined` |
| `shaders` | yes | `ForwardScreenDataShaders` |
| `capsuleProducer` | no | `CapsuleShadowRouteBProducer \| undefined` |
| `targets` | no | `KernelPipelineTargets \| undefined` |
| `atlasFormat` | no | `GPUTextureFormat \| undefined` |
| `getTemporalFrameIndex` | no | `((frame: KernelStandardPipelineFrame) => number) \| undefined` |

### ForwardScreenDataResult

- **Kind**: `interface`
- **Signature**: `interface ForwardScreenDataResult { atlas; neutral; contact }`

| Member | Required | Type |
|---|---|---|
| `atlas` | yes | `KernelGraphTextureHandle` |
| `neutral` | yes | `KernelGraphTextureHandle` |
| `contact` | yes | `KernelGraphTextureHandle \| undefined` |

### ForwardScreenDataShaders

- **Kind**: `interface`
- **Signature**: `interface ForwardScreenDataShaders { forwardContact; forwardScreenCompose; neutralCapsulesTexture; neutralCapsuleTilesTexture; atlasFormat; dispose }`

| Member | Required | Type |
|---|---|---|
| `forwardContact` | yes | `ShaderProgramId` |
| `forwardScreenCompose` | yes | `ShaderProgramId` |
| `neutralCapsulesTexture` | yes | `TextureId` |
| `neutralCapsuleTilesTexture` | yes | `TextureId` |
| `atlasFormat` | yes | `GPUTextureFormat` |
| `dispose` | yes | `() => void` |

### ForwardScreenShadowConfig

- **Kind**: `interface`
- **Signature**: `interface ForwardScreenShadowConfig { sceneReceiver?; enabled; format; directional; contact; ambientOcclusion; aoRadius; aoBias, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `sceneReceiver` | no | `boolean` |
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

### ForwardScreenSurfacePhaseInput

- **Kind**: `interface`
- **Signature**: `interface ForwardScreenSurfacePhaseInput { topology; targets; depthSource; depthIsMsaa?; csmShadowDepth?; spotShadowDepth?; pointShadowDepth?; deps? }`

| Member | Required | Type |
|---|---|---|
| `topology` | yes | `KernelStandardGraphTopology` |
| `targets` | yes | `MutableKernelPipelineTargets` |
| `depthSource` | yes | `KernelGraphTextureHandle` |
| `depthIsMsaa` | no | `boolean \| undefined` |
| `csmShadowDepth` | no | `KernelGraphTextureHandle \| undefined` |
| `spotShadowDepth` | no | `KernelGraphTextureHandle \| undefined` |
| `pointShadowDepth` | no | `KernelGraphTextureHandle \| undefined` |
| `deps` | no | `StandardForwardScreenRuntimeDeps \| undefined` |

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
| `forwardPrepass` | no | `ForwardPrepassPolicy \| undefined` |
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

### forwardShadowFilter

- **Kind**: `function`
- **Signature**: `(shadowLight: KernelStandardLightInput | undefined, scene4Bgl: boolean) => number`
- **Summary**: Unsupported raw codes keep the existing receiver decision in the module default.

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

### FrameSubmitReceipt

- **Kind**: `interface`
- **Signature**: `interface FrameSubmitReceipt { queued?; frameId; sceneRevision; status; submittedPassCount; mergedPassCount; executedPasses?; submittedDrawCount, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `queued` | no | `true` |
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
- **Signature**: `interface FroxelVolumetricMediumInput { globalFogEntity?; boundsMin?; boundsMax?; extinction; albedo; emission?; anisotropy; maxDistance, … (+22) }`

| Member | Required | Type |
|---|---|---|
| `globalFogEntity` | no | `number \| undefined` |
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
| `primaryLightUnits` | no | `'photometric' \| 'legacy' \| undefined` |
| `lightIntensity` | no | `number \| undefined` |
| `lightRange` | no | `number \| undefined` |
| `lightDecay` | no | `number \| undefined` |
| `lightOuterCos` | no | `number \| undefined` |
| `lightInnerCos` | no | `number \| undefined` |
| `castShadow` | no | `boolean \| undefined` |
| `pointLight` | no | `FroxelVolumetricPunctualLight \| undefined` |
| `spotLight` | no | `FroxelVolumetricPunctualLight \| undefined` |
| `localLights` | no | `readonly FroxelVolumetricPunctualLight[] \| undefined` |
| `lightFunctionIndex` | no | `number \| undefined` |
| `heightFalloff` | no | `number \| undefined` |
| `baseHeight` | no | `number \| undefined` |
| `worldTimeSeconds` | no | `number \| undefined` |
| `revision` | no | `number \| undefined` |

### FroxelVolumetricPunctualLight

- **Kind**: `interface`
- **Signature**: `interface FroxelVolumetricPunctualLight { position; direction?; color; intensity; range; decay; innerCos?; outerCos?, … (+11) }`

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
| `shadowEntity` | no | `number \| undefined` |
| `shadowTile` | no | `number \| undefined` |
| `shadowAtlasSlot` | no | `number \| undefined` |
| `shadowBias` | no | `number \| undefined` |
| `shadowIntensity` | no | `number \| undefined` |
| `pcfWidth` | no | `number \| undefined` |
| `lightViewProj` | no | `Float32Array \| readonly number[] \| undefined` |
| `hasProjector` | no | `boolean \| undefined` |
| `projectorTextureId` | no | `TextureId \| undefined` |
| `kind` | no | `'point' \| 'spot' \| undefined` |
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

### GEOMETRY_ROUTING_HIT_FLAG_HAS_MAIN_DEPTH

- **Kind**: `const`
- **Signature**: `number`

### GEOMETRY_ROUTING_HIT_FLAG_MAIN_UNMATCHED

- **Kind**: `const`
- **Signature**: `number`

### GEOMETRY_ROUTING_META_OMITTED_IN_MAIN_BIT

- **Kind**: `const`
- **Signature**: `1073741824`

### GEOMETRY_ROUTING_PACK_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### GEOMETRY_ROUTING_PATH_CLUSTER_FORWARD

- **Kind**: `const`
- **Signature**: `6`

### GEOMETRY_ROUTING_PATH_CLUSTER_GBUFFER

- **Kind**: `const`
- **Signature**: `1`

### GEOMETRY_ROUTING_PATH_CLUSTER_VB

- **Kind**: `const`
- **Signature**: `2`

### GEOMETRY_ROUTING_PATH_FALLBACK_ORDINARY

- **Kind**: `const`
- **Signature**: `5`

### GEOMETRY_ROUTING_PATH_ORDINARY_FORWARD

- **Kind**: `const`
- **Signature**: `7`

### GEOMETRY_ROUTING_PATH_ORDINARY_GBUFFER

- **Kind**: `const`
- **Signature**: `3`

### GEOMETRY_ROUTING_PATH_ORDINARY_VB

- **Kind**: `const`
- **Signature**: `4`

### GEOMETRY_ROUTING_PATH_SKY

- **Kind**: `const`
- **Signature**: `0`

### GEOMETRY_ROUTING_RASTER_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### GEOMETRY_ROUTING_RAW_OPAQUE_HITS_MASK

- **Kind**: `const`
- **Signature**: `63`

### GEOMETRY_ROUTING_RAW_OPAQUE_HITS_SHIFT

- **Kind**: `const`
- **Signature**: `26`

### GeometryRoutingDebugController

- **Kind**: `class`
- **Signature**: `class GeometryRoutingDebugController { ensureResources(), prepareFrame(), appendClusterDraws(), appendOrdinaryDraws(), isVisibleOrdinaryObject(), resetForRecovery(), dispose() }`

### GeometryRoutingDrawCommand

- **Kind**: `interface`
- **Signature**: `interface GeometryRoutingDrawCommand { sceneRow; objectId; meshId; pathCode; materialSlot; firstIndex; indexCount; indexKind, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `sceneRow` | yes | `number` |
| `objectId` | yes | `number` |
| `meshId` | yes | `MeshId` |
| `pathCode` | yes | `GeometryRoutingPathCode` |
| `materialSlot` | yes | `number` |
| `firstIndex` | yes | `number` |
| `indexCount` | yes | `number` |
| `indexKind` | yes | `0 \| 1 \| 2` |
| `baseVertex` | yes | `number` |
| `vertexCount` | yes | `number` |
| `posStrideWords` | yes | `number` |
| `stateBits` | yes | `number` |
| `drawFlags` | yes | `number` |
| `rawIndexBuffer` | no | `BufferId \| undefined` |
| `indirectBuffer` | no | `BufferId \| undefined` |
| `indirectByteOffset` | no | `number \| undefined` |

### GeometryRoutingPathCode

- **Kind**: `type`
- **Signature**: `type GeometryRoutingPathCode = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7`

### getCachedBufferI32View

- **Kind**: `function`
- **Signature**: `(f: Float32Array) => Int32Array`

### getCachedBufferU32View

- **Kind**: `function`
- **Signature**: `(f: Float32Array) => Uint32Array`

### getCachedUniformPbrBgl

- **Kind**: `function`
- **Signature**: `(mode: "standard" | "skinned" | "instanced", float16Filterable: boolean, featureFlags: number, textureMask?: number) => readonly (readonly KernelBindGroupLayoutEntry[])[]`

### getOrRegisterFallbackBiasedOrCustomShader

- **Kind**: `function`
- **Signature**: `(cache: Map<string, ShaderProgramId>, host: FallbackShaderHostLike, draw: KernelUniformFallbackDraw, featureFlags?: number, routeB?: boolean, filter?: number) => ShaderProgramId`

### getRegisteredSceneVelocitySource

- **Kind**: `function`
- **Signature**: `(targets: KernelPipelineTargets) => RegisteredSceneVelocitySource | undefined`

### getSparseRcCurrIndirId

- **Kind**: `function`
- **Signature**: `(rc: SparseRcResources) => BufferId`

### getSparseRcPrevIndirId

- **Kind**: `function`
- **Signature**: `(rc: SparseRcResources) => BufferId`

### getWaterAdvancedSceneExclusions

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi) => readonly WaterAdvancedExclusionVolume[] | undefined`
- **Summary**: Reads published world `WaterExclusionVolume` OBBs for an asset device context.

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

### GPU_TEX_RENDER_ATTACHMENT

- **Kind**: `const`
- **Signature**: `16`

### GPU_TEX_TEXTURE_BINDING

- **Kind**: `const`
- **Signature**: `4`

### gpuTextureFormatToCode

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => TextureFormatCode`

### GroundSolarOptics

- **Kind**: `interface`
- **Signature**: `interface GroundSolarOptics { planetRadius; atmosphereHeight; rayleighScattering; rayleighScaleHeight; mieScattering; mieAbsorption; mieScaleHeight; absorption, … (+3) }`

| Member | Required | Type |
|---|---|---|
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
| `transmittanceMinLightElevationDegrees` | no | `number \| undefined` |

### groundSolarTransmittance

- **Kind**: `function`
- **Signature**: `(atmosphere: GroundSolarOptics, directionToLight: ArrayLike<number>, outgoing?: boolean) => readonly [number, number, number]`
- **Summary**: UE 5.9 ground illuminance reference: 500 m above the pole, 15 left-endpoint samples.

### groupMultiMaterialCandidatesIntoTuples

- **Kind**: `function`
- **Signature**: `<T extends { readonly objectId: number; readonly obj: DirectRowIndirectObjectInfo; }>(candidates: readonly T[], sectionCount: number) => readonly MultiMaterialCandidateTuple<T>[]`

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

### hasActiveGpuDrivenCpuPrep

- **Kind**: `function`
- **Signature**: `(input: Omit<KernelStandardFrameInput, "objects">, vbRetained: boolean, clusterHadOverrides: boolean, vsmRetained: boolean) => boolean`

### hasAnyCustomMaskedMaterial

- **Kind**: `function`
- **Signature**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasAnyCustomOpaqueMaterial

- **Kind**: `function`
- **Signature**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasAnyDeferredGbufferMaterial

- **Kind**: `function`
- **Signature**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasAnyForwardOnlyDeferredMaterial

- **Kind**: `function`
- **Signature**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasAnyFullDeferredContextYMaterial

- **Kind**: `function`
- **Signature**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasAnyTexturedMaterial

- **Kind**: `function`
- **Signature**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### hasBoundStandardTexture

- **Kind**: `function`
- **Signature**: `(material: CachedMaterialRecord) => boolean`

### hasForwardScreenDataDemand

- **Kind**: `function`
- **Signature**: `(input: ForwardScreenDataDemandInput) => boolean`
- **Summary**: Authoritative Route B trigger (`forwardScreenDemand` in `9f09ae2490~1`): active when contact shadows, capsule shadows, or projected decals are present and Route A (`forward-directional-shadow`) is not

### hasFusedBeforePresentFeature

- **Kind**: `function`
- **Signature**: `(features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], topology: KernelStandardGraphTopology) => boolean`
- **Summary**: Returns true when a `before-present` feature directly consumes an unblitted scene color target.

### hashVertexLayoutSignature

- **Kind**: `function`
- **Signature**: `(signature: string) => bigint`

### hashVisibilityShadingBinKey

- **Kind**: `function`
- **Signature**: `(key: VisibilityShadingBinKey) => number`

### hasMaterialAlphaDiscard

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput) => boolean`

### hasOtherForwardScreenInput

- **Kind**: `function`
- **Signature**: `(input: ForwardOtherScreenInputs) => boolean`
- **Summary**: The projected receiver reserves the existing Forward screen texture carrier (`binding(29)`).

### hasPositiveLightRadiance

- **Kind**: `function`
- **Signature**: `(lt: { readonly intensity: number; readonly color: readonly [number, number, number]; }) => boolean`

### hasPreOpaqueAtmosphereBackground

- **Kind**: `function`
- **Signature**: `<Frame>(features: readonly KernelRenderFeature<Frame>[], name?: string) => boolean`
- **Summary**: Returns `true` when an active `kernel.atmosphere-sky` feature is configured to draw `atmosphere-background` pre-opaque (`stage === 'before-opaque'`), so `standard-graph.ts` preserves the painted sky v

### hasRenderableDebugLines

- **Kind**: `function`
- **Signature**: `(host: StandardRendererPassHost) => boolean`

### hasUncoveredForwardScreenShadowMaterial

- **Kind**: `function`
- **Signature**: `(materials: ReadonlyMap<unknown, MaterialPredicateEntry>) => boolean`

### HDRP_SCREEN_SSAO_FULL_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `string`

### HostSubmissionScopedFeatureLike

- **Kind**: `interface`
- **Signature**: `interface HostSubmissionScopedFeatureLike { onBeginSubmissionScope?; onCommitSubmissionScope?; onDiscardSubmissionScope? }`

| Member | Required | Type |
|---|---|---|
| `onBeginSubmissionScope` | no | `() => number` |
| `onCommitSubmissionScope` | no | `(epochs: ReadonlySet<number>) => void` |
| `onDiscardSubmissionScope` | no | `(epochs: ReadonlySet<number>) => void` |

### HostSubmissionScopedPoolLike

- **Kind**: `interface`
- **Signature**: `interface HostSubmissionScopedPoolLike { beginTouchEpoch; advanceFrame; discardPendingFrame }`

| Member | Required | Type |
|---|---|---|
| `beginTouchEpoch` | yes | `() => number` |
| `advanceFrame` | yes | `(filter?: { readonly epochs?: Iterable<number> }) => void` |
| `discardPendingFrame` | yes | `(filter?: { readonly epochs?: Iterable<number> }) => void` |

### HostTemporalSubmissionTracker

- **Kind**: `class`
- **Signature**: `class HostTemporalSubmissionTracker { trackPool(), trackFeature(), beginSubmission(), stageForBatch(), commitImmediate(), discardImmediate(), commitBatch(), discardBatch() }`

### HWRT_DIR_SHADOW_UBO_BYTES

- **Kind**: `const`
- **Signature**: `number`

### HWRT_DIR_SHADOW_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `32`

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

### ImportedTypedShadowTargets

- **Kind**: `interface`
- **Signature**: `interface ImportedTypedShadowTargets { csmShadowDepth; staticCsmShadowDepth?; spotShadowDepth; pointShadowDepth }`

| Member | Required | Type |
|---|---|---|
| `csmShadowDepth` | yes | `KernelGraphTextureHandle \| undefined` |
| `staticCsmShadowDepth` | no | `KernelGraphTextureHandle \| undefined` |
| `spotShadowDepth` | yes | `KernelGraphTextureHandle \| undefined` |
| `pointShadowDepth` | yes | `KernelGraphTextureHandle \| undefined` |

### importKernelForwardInlineSsrHistory

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, historyPool: TemporalHistoryPool, hdrFormat: GPUTextureFormat, key?: string) => Result<KernelForwardInlineSsrHistoryHandles, Kerne…`

### importScDirectHandles

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, name: string, sc: ScDirectResources, ensureAtlas: () => void) => Result<ScDirectGraphHandles, KernelError>`

### importSparseRcHandles

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, name: string, rc: SparseRcResources) => Result<SparseRcGraphHandles, KernelError>`

### importTypedShadowArrayTargets

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology) => Result<ImportedTypedShadowTargets, KernelError>`
- **Summary**: Imports the persistent typed shadow arrays (plus optional static CSM cache array) into `KernelRenderGraphBuilder`.

### InFlightFeedbackTag

- **Kind**: `interface`
- **Signature**: `interface InFlightFeedbackTag { ticketId; sessionId; pressureEpoch; deviceEpoch; poolBufferId; poolCapacity; clipmapLevels; projectionGeneration, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `ticketId` | yes | `number` |
| `sessionId` | yes | `number` |
| `pressureEpoch` | yes | `number` |
| `deviceEpoch` | yes | `number` |
| `poolBufferId` | yes | `BufferId` |
| `poolCapacity` | yes | `number` |
| `clipmapLevels` | yes | `VirtualShadowMapClipmapLevelCount` |
| `projectionGeneration` | yes | `number` |
| `submittedFrameIndex` | yes | `number` |
| `submittedLodBias` | yes | `number` |
| `transport` | yes | `TransportMode` |

### inspectForwardShadow

- **Kind**: `function`
- **Signature**: `(admission: ForwardShadowAdmission, plan?: ForwardPunctualShadowPlan | undefined) => ForwardShadowInspection`

### inspectKernelVolumeGraphResources

- **Kind**: `function`
- **Signature**: `(graph: CompiledKernelGraphInfo | undefined, options: { readonly froxelExtent: FroxelVolumetricExtent; readonly resolvedExtent: FroxelVolumetricExtent; readonly generation?: number | undefined; reado…`
- **Summary**: Inspects REAL compiled `KernelRenderGraph` allocations for the volume resources.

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

### installSsgiPasses

- **Kind**: `function`
- **Signature**: `<TFrame>(builder: KernelRenderGraphBuilderLike<TFrame>, options: InstallSsgiPassesOptions<TFrame>) => Result<void, KernelError>`
- **Summary**: Installs the single-authority SSILVB SSGI passes into any `KernelRenderGraphBuilderLike`, writing `location(0)` AO into `destinationAo` and `location(1)` 1-bounce GI into `destinationGi`.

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

### invertKernelProjectionMat4

- **Kind**: `function`
- **Signature**: `(proj: Float32Array | undefined, out: Float32Array) => void`
- **Summary**: Computes the inverse of a column-major 4x4 projection matrix (finite/infinite Reverse-Z, Standard-Z, asymmetric/jittered perspective, or orthographic) into `out` (`DTL-P0-6`).

### invertProjectionMat4

- **Kind**: `function`
- **Signature**: `(proj: Float32Array | undefined, out: Float32Array) => void`
- **Summary**: Computes inverse of a column-major 4x4 projection matrix (finite/infinite Reverse-Z, jittered perspective, or ortho).

### isActiveLensFlareInput

- **Kind**: `function`
- **Signature**: `(lensFlare: KernelStandardCameraInput["lensFlare"]) => boolean`
- **Summary**: Authoritative LensFlare admission check matching `9f09ae2490~1:components/lens-flare.ts` (`resolveLensFlare`): zero or non-positive intensity admits no LensFlare work.

### isCameraClipCapsActive

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput) => boolean`

### isCameraReflected

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput) => boolean`

### isClipCapCandidate

- **Kind**: `function`
- **Signature**: `(mat: CachedMaterialRecord) => boolean`

### isCompressedTextureFormat

- **Kind**: `function`
- **Signature**: `(code: number) => boolean`

### isDepthTextureFormat

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => boolean`

### isDirectionalShadowCaster

- **Kind**: `function`
- **Signature**: `(light: { readonly kind: string; readonly castShadow?: boolean | undefined; readonly intensity: number; }) => boolean`
- **Summary**: Scene packing and the forward view must agree on the first eligible shadow caster.

### isFloat32FormatCode

- **Kind**: `function`
- **Signature**: `(code: TextureFormatCode) => boolean`

### isForwardShadowColorEntry

- **Kind**: `function`
- **Signature**: `(entry: string | null | undefined) => boolean`

### isMaskedCustomMaterial

- **Kind**: `function`
- **Signature**: `(material: CachedMaterialRecord) => boolean`

### isNonIdentityExtendedMapSlot

- **Kind**: `function`
- **Signature**: `(v: NonNullable<StandardMaterialShaderBuildInput["extendedMaps"]>[string] | undefined) => boolean`

### isNonOpaqueVelocityMaterial

- **Kind**: `function`
- **Signature**: `(mat: unknown) => boolean`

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

### isSimpleMobileView

- **Kind**: `function`
- **Signature**: `(f: Float32Array, u: Uint32Array) => boolean`
- **Summary**: Only specialize an opaque HDR receiver after *all* view writers have run.

### isTempTextureHandle

- **Kind**: `function`
- **Signature**: `(handle: number) => boolean`

### isUnorm8DisplayFormat

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat | undefined) => boolean`

### isVirtualShadowMapOptionEnabled

- **Kind**: `function`
- **Signature**: `(opt: boolean | VirtualShadowMapOptions | undefined) => boolean`

### isZeroScaleParallaxInput

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput) => boolean`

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

### KERNEL_CLUSTER_LOOKUP_WGSL

- **Kind**: `const`
- **Signature**: `string`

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

### KERNEL_FULLSCREEN_OUTPUT

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_FULLSCREEN_TRIANGLE

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_FULLSCREEN_VERTEX

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_INFINITE_REVERSE_Z_FAR

- **Kind**: `const`
- **Signature**: `10000000000000000`
- **Summary**: Finite far-plane surrogate for infinite Reverse-Z perspective projections (`far = Infinity`).

### KERNEL_LIGHT_FUNCTION_FALLBACK_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_LTC_CORE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative Heitz LTC geometric core (`packages/shader/src/lighting-rect-area.wgsl:42-136`).

### KERNEL_LUMEN_TRANSLUCENCY_GI_DISABLED_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Zero-returning stub used when `forwardExtras` (`t_ssao_mask`) is unavailable.

### KERNEL_LUMEN_TRANSLUCENCY_GI_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Samples the 256x128 (8x4 Z-slices of 32x32) camera-centered +/-24m Lumen translucency GI volume from `t_ssao_mask`.

### KERNEL_MATERIAL_CLIP_HELPER

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_PLANAR_REFLECTION_FUNCS_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative `samplePlanarGlossy` + `samplePlanarReflection` WGSL functions from `packages/shader/src/planar-reflection.wgsl` (struct stripped so bindings can declare it once).

### KERNEL_PLANAR_REFLECTION_STRUCT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Canonical 112-byte `PlanarReflectionUniform` WGSL struct from `packages/shader/src/planar-reflection.wgsl`.

### KERNEL_REFLECTION_PROBE_ARRAY_DISABLED_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_REFLECTION_PROBE_ARRAY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_REVERSE_Z_LINEAR_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Infinite Reverse-Z safe depth linearizer (`DTL-P0-6`): `near / max(d + (1 - d) * (near / far), 1e-7)`.

### KERNEL_SAMPLE_MATERIAL_BIASED_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Material 2D texture sampling helper honoring `View.surfaceMipBias` (`DTL-P0-5`).

### KERNEL_SCENE_OBJECT

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_SHADING_MODELS

- **Kind**: `const`
- **Signature**: `readonly KernelShadingModel[]`

### KERNEL_SHADOW_MANUAL_COMPARE_2D_ARRAY_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: WebGL2 / GLES-safe 4-tap `textureLoad` bilinear depth compare on `texture_depth_2d_array`, matching `packages/shader/src/shadow-pcf.wgsl:63-83` for Reverse-Z (`depthRef > stored`).

### KERNEL_SKIN_INPUTS

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_SKIN_MATRIX

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_SSAO_COS_SIN_TURNS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_STANDARD_MATERIAL_UNIFORM

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_STANDARD_TRANSMISSION_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_STANDARD_VIEW_UNIFORM

- **Kind**: `const`
- **Signature**: `string`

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

### KERNEL_VIEW_FLAG_EXTERNAL_OPAQUE_FOG

- **Kind**: `const`
- **Signature**: `8192`
- **Summary**: Bit 13 of `ViewUniform.view_flags.x`: external `addOpaqueFogPasses` owns opaque fog (zero double-fogging).

### KERNEL_VIEW_FLAG_IS_ORTHO

- **Kind**: `const`
- **Signature**: `32768`

### KERNEL_VIEW_FLAG_SOLAR_TRANSMITTANCE

- **Kind**: `const`
- **Signature**: `16384`
- **Summary**: Bit 14 of `ViewUniform.view_flags.x`: apply solar transmittance on the selected directional sun.

### KERNEL_VIEW_LUMEN_OPAQUE_GI_BIT

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Bit 2 of `ViewUniform.subsurface_profile_meta.w`: Lumen HWRT owns opaque diffuse indirect (suppress unoccluded BasePass/Deferred diffuse sky/env IBL).

### KERNEL_VIEW_LUMEN_OPAQUE_REFL_BIT

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Bit 3 of `ViewUniform.subsurface_profile_meta.w`: Lumen HWRT owns opaque specular indirect (suppress unoccluded BasePass/Deferred specular sky IBL).

### KERNEL_VIEW_LUMEN_TRANSLUCENCY_GI_BIT

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Bit 0 of `ViewUniform.subsurface_profile_meta.w`: Lumen RC translucency GI volume bound at `t_ssao_mask`.

### KERNEL_VIEW_LUMEN_TRANSLUCENCY_SSR_BIT

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Bit 1 of `ViewUniform.subsurface_profile_meta.w`: Lumen HZB + post-Lumen color bound for transparent inline SSR.

### KERNEL_VIEW_SURFACE_MIP_BIAS_FLOAT_OFFSET

- **Kind**: `const`
- **Signature**: `182`
- **Summary**: Float index of `ViewUniform.view_flags.z` carrying optional `surfaceMipBias` (0.0 when unset).

### KERNEL_WGSL_ALPHA_HASH

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_DIRECT_OUTPUT_ENCODE

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_EVAL_VIEW_LIGHT_PROBES

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_HDR_GUARD

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_IBL_ENERGY_COMP

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_IBL_MULTISCATTER

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_LOD_COVERAGE

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_PBR_BRDF

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_PBR_BRDF_STANDARD

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_PERTURB_NORMAL_ARB

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_SPECULAR_AA

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_STANDARD_GBUFFER

- **Kind**: `const`
- **Signature**: `string`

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
- **Signature**: `interface Kernel4BglCustomSurfaceOptions { skinned; extraVec4Count; customGroup1BindingsWgsl?; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl?; vsPrevDeformWgsl?; vsClipOverrideWgsl?, … (+31) }`

### Kernel4BglCustomVarying

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglCustomVarying { name; type; interpolate? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `string` |
| `interpolate` | no | `string` |

### Kernel4BglPbrOitOptions

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglPbrOitOptions { skinned?; forwardExtras?; pointShadow?; ltcManualBilinear?; vertexEntryPoint? }`

| Member | Required | Type |
|---|---|---|
| `skinned` | no | `boolean \| undefined` |
| `forwardExtras` | no | `boolean \| undefined` |
| `pointShadow` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `vertexEntryPoint` | no | `string \| undefined` |

### Kernel4BglPbrOptions

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglPbrOptions { passShadowFilter?; specularAa?; mobileBrdf?; flatShading?; defaultOpaque?; textureMask?; standardPbrOnly?; skinned?, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `passShadowFilter` | no | `boolean \| undefined` |
| `specularAa` | no | `boolean \| undefined` |
| `mobileBrdf` | no | `boolean \| undefined` |
| `flatShading` | no | `boolean \| undefined` |
| `defaultOpaque` | no | `boolean \| undefined` |
| `textureMask` | no | `number \| undefined` |
| `standardPbrOnly` | no | `boolean \| undefined` |
| `skinned` | no | `boolean \| undefined` |
| `noDiscard` | no | `boolean \| undefined` |
| `forwardExtras` | no | `boolean \| undefined` |
| `pointShadow` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `forwardScreenMode` | no | `KernelForwardScreenMode \| undefined` |
| `unfoggedOpaque` | no | `boolean \| undefined` |
| `vertexEntryPoint` | no | `string \| undefined` |
| `fragmentEntryPoint` | no | `string \| undefined` |

### KernelAssetApi

- **Kind**: `interface`
- **Signature**: `interface KernelAssetApi { sceneLighting?; sceneCulling?; getShaderProgramCode?; setForwardScreenSkylight?; setForwardScreenSkySh?; setForwardScreenPrefilter?; setReflectionProbes?; setSceneShadowArrays?, … (+27) }`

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
| `storageTexture` | no | `\| { readonly access?: GPUStorageTextureAccess; readonly format: GPUTextureFormat; readonly viewDime…` |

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

### kernelDebugLinesShader

- **Kind**: `function`
- **Signature**: `() => string`

### KernelDeferredLightingOptions

- **Kind**: `interface`
- **Signature**: `interface KernelDeferredLightingOptions { directionalShadow?; withReflections?; withSubsurface?; forwardExtras?; pointShadow?; ltcManualBilinear?; unfoggedOpaque?; directDfgLut?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `directionalShadow` | no | `'virtual' \| 'cascaded' \| undefined` |
| `withReflections` | no | `boolean \| undefined` |
| `withSubsurface` | no | `boolean \| undefined` |
| `forwardExtras` | no | `boolean \| undefined` |
| `pointShadow` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `unfoggedOpaque` | no | `boolean \| undefined` |
| `directDfgLut` | no | `boolean \| undefined` |
| `deferredCapsuleShadows` | no | `boolean \| undefined` |
| `fragmentEntryPoint` | no | `string \| undefined` |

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

### KernelForwardScreenMode

- **Kind**: `type`
- **Signature**: `type KernelForwardScreenMode = 'none' | 'route-a' | 'route-b'`

### KernelFrameReadbackPoolStats

- **Kind**: `interface`
- **Signature**: `interface KernelFrameReadbackPoolStats { maxSlots; totalSlots; availableSlots; stagedInFrameSlots; pendingMapSlots; mappedUnconsumedSlots; retiringSlots; residentBytes, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `maxSlots` | yes | `number` |
| `totalSlots` | yes | `number` |
| `availableSlots` | yes | `number` |
| `stagedInFrameSlots` | yes | `number` |
| `pendingMapSlots` | yes | `number` |
| `mappedUnconsumedSlots` | yes | `number` |
| `retiringSlots` | yes | `number` |
| `residentBytes` | yes | `number` |
| `peakInFlightSlots` | yes | `number` |
| `buffersCreated` | yes | `number` |
| `buffersDestroyed` | yes | `number` |
| `mapAsyncCalls` | yes | `number` |
| `saturatedDrops` | yes | `number` |
| `allocationFailures` | no | `number \| undefined` |
| `capabilityAvailable` | no | `boolean \| undefined` |
| `unavailableReason` | no | `KernelFrameReadbackUnavailableReason \| undefined` |

### KernelFrameReadbackUnavailableReason

- **Kind**: `type`
- **Signature**: `type KernelFrameReadbackUnavailableReason = | 'none' | 'missing-handle-api' | 'missing-buffer-handle' | 'create-failed' | 'kernel-disposed'`

### kernelFxaaShader

- **Kind**: `function`
- **Signature**: `(fixedMip: boolean) => string`
- **Summary**: The portable shader requests mip zero inside its non-uniform edge branch.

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

### KernelGraphFrameResources

- **Kind**: `interface`
- **Signature**: `interface KernelGraphFrameResources { texture; buffer; writeUniform; beginBindingSet; bindTexture; bindSceneTlas; bindSceneRtInstances; bindSceneRtTriangles, … (+8) }`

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
| `bindSceneRtTexTable` | yes | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneLights` | yes | `(builder: BindingSetBuilder, slot: number) => void` |
| `bindSceneLightTree` | yes | `(builder: BindingSetBuilder, slot: number) => void` |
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
- **Signature**: `type KernelGraphPassKind = | 'raster' | 'compute' | 'copy-texture' | 'copy-texture-to-buffer' | 'native-ui' | 'surface-cache-prepare' | 'copy-buffer' | 'mipgen' | 'readback'`

### KernelGraphRasterBatchInfo

- **Kind**: `interface`
- **Signature**: `interface KernelGraphRasterBatchInfo { batchId; first; last; name; names; nameWithoutTail?; colorAttachments; depthAttachment? }`

| Member | Required | Type |
|---|---|---|
| `batchId` | yes | `number` |
| `first` | yes | `number` |
| `last` | yes | `number` |
| `name` | yes | `string` |
| `names` | yes | `readonly string[]` |
| `nameWithoutTail` | no | `string` |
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
- **Signature**: `interface KernelGraphRasterPassDesc { colorAttachments; depthAttachment?; reads?; bufferReads?; when?; allowEarlyWhen?; prepare?; encode }`

| Member | Required | Type |
|---|---|---|
| `colorAttachments` | yes | `readonly KernelGraphColorAttachment<Frame>[]` |
| `depthAttachment` | no | `KernelGraphDepthAttachment<Frame>` |
| `reads` | no | `readonly KernelGraphTextureRef[]` |
| `bufferReads` | no | `readonly KernelGraphBufferHandle[]` |
| `when` | no | `(frame: Frame) => boolean` |
| `allowEarlyWhen` | no | `boolean` |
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

### KernelGraphSurfaceCachePrepareParams

- **Kind**: `interface`
- **Signature**: `interface KernelGraphSurfaceCachePrepareParams { atlasSize; defaultCardShaderId; cameraPos; cachedPreExposure?; maxCapturesPerFrame?; customQueues? }`

| Member | Required | Type |
|---|---|---|
| `atlasSize` | yes | `number` |
| `defaultCardShaderId` | yes | `ShaderProgramId` |
| `cameraPos` | yes | `readonly [number, number, number]` |
| `cachedPreExposure` | no | `number \| undefined` |
| `maxCapturesPerFrame` | no | `number \| undefined` |
| `customQueues` | no | `\| readonly { readonly queue: number; readonly shaderId: ShaderProgramId }[] \| undefined` |

### KernelGraphSurfaceCachePreparePassDesc

- **Kind**: `interface`
- **Signature**: `interface KernelGraphSurfaceCachePreparePassDesc { getParams; when? }`

| Member | Required | Type |
|---|---|---|
| `getParams` | yes | `(frame: Frame) => KernelGraphSurfaceCachePrepareParams \| undefined` |
| `when` | no | `(frame: Frame) => boolean` |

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
- **Signature**: `interface KernelHdrpAoShaders { scaledForwardSsao?; screenSsaoFullNormal; screenSsaoFullNormalCompact?; screenSsaoFullDepth?; screenSsaoSetup; screenSsaoSetupCompact?; screenSsaoSetupCoarse; screenSsaoCoarse, … (+23) }`

| Member | Required | Type |
|---|---|---|
| `scaledForwardSsao` | no | `( encoding: ForwardSsaoHzbEncoding, ) => Result<ScaledSsaoPrograms, KernelError>` |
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

### kernelLightWalkOpen

- **Kind**: `function`
- **Signature**: `(index: string, light: string, position: string) => string`
- **Summary**: Opens the loop over the lights that can reach `position`, declaring `index` and `light`.

### KernelLtcRectAreaOptions

- **Kind**: `interface`
- **Signature**: `interface KernelLtcRectAreaOptions { manualBilinear?; samplerIdent; lambertTex?; ggxTex? }`

| Member | Required | Type |
|---|---|---|
| `manualBilinear` | no | `boolean \| undefined` |
| `samplerIdent` | yes | `string` |
| `lambertTex` | no | `string \| undefined` |
| `ggxTex` | no | `string \| undefined` |

### kernelLtcRectAreaWgsl

- **Kind**: `function`
- **Signature**: `(options: KernelLtcRectAreaOptions) => string`
- **Summary**: Generates authoritative 64x64 Heitz LTC RectArea evaluation WGSL (`eval_rect_area_ltc_standard` and `eval_rect_area_ltc_diffuse`), supporting both hardware filtering and `!float16Filterable` manual bi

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

### kernelPbrBindings

- **Kind**: `function`
- **Signature**: `(skinned: boolean, extraVec4Count?: number, pointShadow?: boolean) => string`

### kernelPbrDirectLighting

- **Kind**: `function`
- **Signature**: `(localShadows: boolean, extendedLights?: boolean, physical?: boolean, clustered?: boolean, options?: KernelPbrDirectLightingOptions) => string`

### KernelPbrDirectLightingOptions

- **Kind**: `interface`
- **Signature**: `interface KernelPbrDirectLightingOptions { passLighting?; defaultOpaque?; mixedF0Override?; preLoopWgsl?; directDeltaWgsl?; separateSheen?; projectedLocalShadow?; typedShadowArrays?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `passLighting` | no | `boolean \| undefined` |
| `defaultOpaque` | no | `boolean \| undefined` |
| `mixedF0Override` | no | `boolean \| undefined` |
| `preLoopWgsl` | no | `string \| undefined` |
| `directDeltaWgsl` | no | `string \| undefined` |
| `separateSheen` | no | `boolean \| undefined` |
| `projectedLocalShadow` | no | `string \| undefined` |
| `typedShadowArrays` | no | `boolean \| undefined` |
| `ltcLuts` | no | `boolean \| undefined` |
| `forwardScreenMode` | no | `KernelForwardScreenMode \| undefined` |
| `solarTransmittance` | no | `boolean \| undefined` |
| `standardPbrOnly` | no | `boolean \| undefined` |
| `allowBacklitDirectLighting` | no | `boolean \| undefined` |

### kernelPbrLighting

- **Kind**: `function`
- **Signature**: `(compare: "textureSampleCompareLevel" | "textureSampleCompare", options?: KernelPbrLightingOptions) => string`

### KernelPbrLightingOptions

- **Kind**: `interface`
- **Signature**: `interface KernelPbrLightingOptions { passShadowFilter?; directionalShadow?; typedShadowArrays?; pointShadow?; ltcManualBilinear?; ltcSamplerIdent?; manualCompare2dArray?; standardPbrOnly? }`

| Member | Required | Type |
|---|---|---|
| `passShadowFilter` | no | `boolean \| undefined` |
| `directionalShadow` | no | `'virtual' \| 'cascaded' \| undefined` |
| `typedShadowArrays` | no | `boolean \| undefined` |
| `pointShadow` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `ltcSamplerIdent` | no | `string \| undefined` |
| `manualCompare2dArray` | no | `boolean \| undefined` |
| `standardPbrOnly` | no | `boolean \| undefined` |

### kernelPbrVertex

- **Kind**: `function`
- **Signature**: `(skinned: boolean, withVertexColor?: boolean, withVertexIndex?: boolean, opaqueInputs?: { readonly uv: boolean; readonly gradient: boolean; }) => string`

### KernelPipelineTargets

- **Kind**: `interface`
- **Signature**: `interface KernelPipelineTargets { sceneColor; sceneDepth?; resolvedDepth?; shadowMap?; shadowMapArrayLayers?; ldrColor?; currentColor?; outputTarget, … (+13) }`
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
| `surfaceExtent` | no | `{ readonly width: number; readonly height: number } \| undefined` |
| `hasTransparent` | no | `boolean \| undefined` |
| `extras` | no | `Readonly<Record<string, KernelGraphTextureHandle>>` |
| `extraBuffers` | no | `Readonly<Record<string, KernelGraphBufferHandle>>` |
| `extraBufferResolvers` | no | `Readonly<Record<string, () => BufferId>>` |
| `extraMeta` | no | `Readonly<Record<string, unknown>>` |
| `setCurrentColor` | no | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | no | `(name: string, handle: KernelGraphTextureHandle) => void` |
| `setExtraBuffer` | no | `(name: string, handle: KernelGraphBufferHandle, resolveId?: () => BufferId) => void` |
| `setExtraMeta` | no | `(name: string, value: unknown) => void` |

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
- **Signature**: `interface KernelRenderFeature { name; stage; dependencies?; before?; after?; enabled?; topologyKey?; consumesUnblittedSceneColor?, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `stage` | yes | `KernelRenderFeatureStage` |
| `dependencies` | no | `readonly string[]` |
| `before` | no | `readonly string[]` |
| `after` | no | `readonly string[]` |
| `enabled` | no | `boolean` |
| `topologyKey` | no | `\| ((topology: { readonly surfaceWidth?: number \| undefined; readonly surfaceHeight?: number \| undef…` |
| `consumesUnblittedSceneColor` | no | `boolean \| undefined` |
| `needsOutputDepth` | no | `boolean \| undefined` |
| `samplesSceneColorOnly` | no | `boolean \| undefined` |
| `replacesTonemap` | no | `boolean` |
| `autoExposureSource` | no | `{ readonly getReadStateBuffer: () => BufferId; readonly getMode: (cameraAutoMode?: string) => strin…` |
| `onBeginSubmissionScope` | no | `() => number` |
| `onCommitSubmissionScope` | no | `(epochs: ReadonlySet<number>) => void` |
| `onDiscardSubmissionScope` | no | `(epochs: ReadonlySet<number>) => void` |
| `install` | yes | `(builder: KernelRenderGraphBuilderLike<Frame>, targets: KernelPipelineTargets) => Result<void, KernelError>` |
| `onFrameSubmitted` | no | `() => void` |
| `onFrameDiscarded` | no | `() => void` |
| `getOpaqueIndirectOwnership` | no | `() => { readonly diffuse: boolean; readonly specular: boolean; }` |

### KernelRenderFeatureStage

- **Kind**: `type`
- **Signature**: `type KernelRenderFeatureStage = | 'before-shadow' | 'after-shadow' | 'environment' | 'before-scene' | 'before-opaque' | 'after-depth' | 'after-opaque-visible' | 'after-opaque' | 'before-medium' | 'be…`

### KernelRenderGraphBuilderLike

- **Kind**: `interface`
- **Signature**: `interface KernelRenderGraphBuilderLike { createTexture; importTexture; importSurface; importBuffer; view; addRasterPass; addComputePass; addCopyTexturePass, … (+7) }`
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
| `addSurfaceCachePreparePass` | no | `(name: string, desc: KernelGraphSurfaceCachePreparePassDesc<Frame>) => Result<void, KernelError>` |
| `addCopyBufferPass` | yes | `(name: string, desc: KernelGraphCopyBufferPassDesc<Frame>) => Result<void, KernelError>` |
| `addCopyTextureToBufferPass` | no | `(name: string, desc: KernelGraphCopyTextureToBufferPassDesc<Frame>) => Result<void, KernelError>` |
| `addMipGenPass` | yes | `(name: string, target: KernelGraphTextureHandle, when?: (frame: Frame) => boolean) => Result<void, KernelError>` |
| `addReadbackPass` | yes | `(name: string, desc: KernelGraphReadbackPassDesc<Frame>) => Result<void, KernelError>` |
| `installFeatures` | yes | `(stage: KernelRenderFeatureStage, features: readonly KernelRenderFeature<Frame>[…) => Result<void, KernelError>` |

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

### KernelReverseZTypedShadowOptions

- **Kind**: `interface`
- **Signature**: `interface KernelReverseZTypedShadowOptions { passShadowFilter?; directionalShadow?; compare; pointShadow; manualCompare2dArray? }`

| Member | Required | Type |
|---|---|---|
| `passShadowFilter` | no | `boolean \| undefined` |
| `directionalShadow` | no | `'virtual' \| 'cascaded' \| undefined` |
| `compare` | yes | `'textureSampleCompareLevel' \| 'textureSampleCompare'` |
| `pointShadow` | yes | `boolean` |
| `manualCompare2dArray` | no | `boolean \| undefined` |

### kernelReverseZTypedShadowWgsl

- **Kind**: `function`
- **Signature**: `(options: KernelReverseZTypedShadowOptions) => string`
- **Summary**: Authoritative Reverse-Z 3-typed-array shadow receiver WGSL (`t_shadow_csm: texture_depth_2d_array`, `t_shadow_spot: texture_depth_2d_array`, gated `t_shadow_point: texture_depth_cube_array`) with: - S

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

### kernelSceneLightModulationWgsl

- **Kind**: `function`
- **Signature**: `(wgsl: string) => string`
- **Summary**: Replacement for {@link KERNEL_LIGHT_FUNCTION_FALLBACK_WGSL} on an executor whose mesh-scene group carries the light-function atlas and light-modifier bindings (8 to 13).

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

### KernelSceneObjectInput

- **Kind**: `interface`
- **Signature**: `interface KernelSceneObjectInput { entityId; meshKey; materialKey; worldMatrix; submeshIndex?; layerMask?; visible?; castShadow?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `entityId` | yes | `number` |
| `meshKey` | yes | `string \| number` |
| `materialKey` | yes | `string \| number` |
| `worldMatrix` | yes | `ArrayLike<number>` |
| `submeshIndex` | no | `number \| undefined` |
| `layerMask` | no | `number \| undefined` |
| `visible` | no | `boolean \| undefined` |
| `castShadow` | no | `boolean \| undefined` |
| `receiveShadow` | no | `boolean \| undefined` |
| `frustumCulled` | no | `boolean \| undefined` |
| `mobility` | no | `'static' \| 'dynamic' \| undefined` |
| `lodFade` | no | `number \| undefined` |
| `renderOrder` | no | `number \| undefined` |

### KernelSceneObjects

- **Kind**: `class`
- **Signature**: `class KernelSceneObjects { allocObjectId(), begin(), write(), setBeforeClearShadowCastersHook(), clear(), emitRowWorldBounds(), collectAllShadowCasterWorldBounds(), collectShadowBoundsForMaterialIds() }`

### KernelScenePublication

- **Kind**: `class`
- **Signature**: `class KernelScenePublication { invalidateShadowCasters(), hasSortConfigChange(), begin(), lights(), hasClusterChange(), clusters(), reject(), retry() }`
- **Summary**: Accepted scene state.

### KernelSceneSource

- **Kind**: `class`
- **Signature**: `class KernelSceneSource { getObjectId(), getEntityIdForObjectId(), mirrorObjectWorld(), replayAfterRecovery(), rebindMaterials(), scopeKey(), getObjectCullMode(), getObjectByObjectId() }`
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

### KernelSceneSourceHost

- **Kind**: `interface`
- **Signature**: `interface KernelSceneSourceHost { assetApi; supportsScene4Bgl; supportsForwardExtras?; supportsSplitVertexStreams?; allocateRenderObjectId; allocateSkinRange; releaseSkinRange; getSceneRevision, … (+29) }`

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
- **Signature**: `class KernelShadowCacheController { invalidate(), reset(), masksCover(), recordSlotDecision(), evaluate(), updateStaticSettleState(), canSkipShadowRender(), resolveHardInvalidationReason() }`
- **Summary**: Per-slot CSM cadence + static/dynamic shadow cache + changed-bounds controller.

### kernelSolarTransmittanceWgsl

- **Kind**: `function`
- **Signature**: `(viewUniform: string, fnName?: string) => string`
- **Summary**: Generates ground or per-pixel atmospheric solar transmittance (`kernel_eval_solar_transmittance`) evaluated on the primary directional sun light even when opaque fog is owned externally.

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
- **Signature**: `interface KernelStandardAtmosphereAerialInput { sunDirection; sunColor; sunIntensity; mieAnisotropy; planetRadius; atmosphereHeight; rayleighScattering; rayleighScaleHeight, … (+14) }`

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
| `skyAtmosphereAffectsHeightFog` | no | `boolean \| undefined` |
| `transmittanceMinLightElevationDegrees` | no | `number \| undefined` |
| `groundSolarTransmittance` | no | `readonly [number, number, number] \| undefined` |
| `sunLightIndex` | no | `number \| undefined` |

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

### KernelStandardBloomLike

- **Kind**: `type`
- **Signature**: `type KernelStandardBloomLike = KernelStandardBloomInput`

### KernelStandardCameraInput

- **Kind**: `interface`
- **Signature**: `interface KernelStandardCameraInput { viewProj; view?; proj?; position; unjitteredViewProj?; jitterNdc?; near?; far?, … (+59) }`

### KernelStandardCameraLike

- **Kind**: `type`
- **Signature**: `type KernelStandardCameraLike = KernelStandardCameraInput`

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
- **Signature**: `interface KernelStandardCustomShaderOptions { vertexEntryPoint?; fragmentEntryPoint?; skinned?; sampleCount?; blendMode?; blendState?; alphaToCoverage?; cullMode?, … (+13) }`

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
| `colorTargets` | no | `readonly KernelColorTargetDesc[] \| undefined` |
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
- **Signature**: `interface KernelStandardFogInput { sourceEntity?; mode; color; density?; heightFalloff?; near?; far?; maxOpacity?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `sourceEntity` | no | `number \| undefined` |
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
- **Signature**: `interface KernelStandardFrameInput { width; height; camera; elapsedSeconds?; deltaSeconds?; ambientColor?; skylight?; fog?, … (+98) }`

### KernelStandardGraphTopology

- **Kind**: `interface`
- **Signature**: `interface KernelStandardGraphTopology { hdrFormat; outputFormat; headless; compositeOnly?; supportsCompute?; forwardPrepass?; prepassMode?; msaaTemporal?, … (+111) }`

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
- **Signature**: `interface KernelStandardLightInput { perPixelAtmosphereTransmittance?; volumetricShadowEntity?; id; kind; position?; direction?; rectHalfHeight?; color, … (+32) }`

### KernelStandardLightLike

- **Kind**: `type`
- **Signature**: `type KernelStandardLightLike = KernelStandardLightInput`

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
- **Signature**: `interface KernelStandardMaterialInput { sceneSunReceiver?; preserveFragmentDiscard?; additive?; blendMode?; unlit?; fog?; toneMapped?; vertexColors?, … (+37) }`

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
- **Signature**: `interface KernelStandardOutputEffectsInput { temperature?; tint?; shadowTint?; saturation?; contrast?; elapsedSeconds?; barrelDistortion?; colorLutStrength?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `temperature` | no | `number \| undefined` |
| `tint` | no | `number \| undefined` |
| `shadowTint` | no | `readonly [number, number, number] \| undefined` |
| `saturation` | no | `number \| undefined` |
| `contrast` | no | `number \| undefined` |
| `elapsedSeconds` | no | `number \| undefined` |
| `barrelDistortion` | no | `\| { readonly strength: number; readonly centerX: number; readonly centerY: number; readonly aspect:…` |
| `colorLutStrength` | no | `number \| undefined` |
| `colorLutSize` | no | `number \| undefined` |
| `straightAlphaOutput` | no | `boolean \| undefined` |
| `propagateAlpha` | no | `boolean \| undefined` |

### KernelStandardOutputEffectsLike

- **Kind**: `type`
- **Signature**: `type KernelStandardOutputEffectsLike = KernelStandardOutputEffectsInput`

### KernelStandardPipelineFrame

- **Kind**: `interface`
- **Signature**: `interface KernelStandardPipelineFrame { width; height; camera; skybox; fog?; clearColor; viewUniformOffset; viewUniformLength, … (+226) }`
- **Summary**: Per-frame context passed to every built-in pass and installed `KernelRenderFeature`.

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

### KernelStandardRecoveryStore

- **Kind**: `class`
- **Signature**: `class KernelStandardRecoveryStore { saveMesh(), deleteMesh(), saveTexture(), deleteTexture(), saveSampler(), deleteSampler(), saveMaterial(), updateMaterial() }`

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

### KernelStandardSceneStats

- **Kind**: `interface`
- **Signature**: `interface KernelStandardSceneStats { localExposure?; supportsScene4Bgl; graphCompilations; graphCacheHits; installedFeatureCount; objectCount; meshCount; materialCount, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `localExposure` | no | `LocalExposureStatus` |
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
- **Signature**: `interface KernelSurfaceMaterialInput { shadingModel?; clearcoatEnabled?; clearcoatNormalScale?; iridescence?; iridescenceIor?; iridescenceThicknessMin?; iridescenceThicknessMax?; anisotropyStrength?, … (+126) }`

### KernelTemporalObjectTracker

- **Kind**: `class`
- **Signature**: `class KernelTemporalObjectTracker { reset(), ensureCapacity(), packSlot(), packObjectsRows(), pruneStaleEntries(), packTemporalViewAndCommitHistory(), sync() }`

### KernelTextureDesc

- **Kind**: `interface`
- **Signature**: `interface KernelTextureDesc { width; height; format; usage?; mipLevelCount?; arrayLayerCount?; sampleCount?; dimension?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `TextureFormatCode \| typeof TEXTURE_FORMAT_R64_UINT` |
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
- **Signature**: `interface KernelTransformSlabSlot { chunkIndex; slotIndex; view; viewF64; objectId; freed }`

| Member | Required | Type |
|---|---|---|
| `chunkIndex` | yes | `number` |
| `slotIndex` | yes | `number` |
| `view` | yes | `Float32Array` |
| `viewF64` | yes | `Float64Array` |
| `objectId` | yes | `number` |
| `freed` | yes | `boolean` |

### KernelTypedShadowArrayCache

- **Kind**: `class`
- **Signature**: `class KernelTypedShadowArrayCache { invalidateAll(), markPointCubeArrayAllocated() }`
- **Summary**: Combined per-layer cache state for CSM `2d-array`, Spot `2d-array`, and lazy Point `cube-array`.

### KernelTypedShadowArrayPool

- **Kind**: `class`
- **Signature**: `class KernelTypedShadowArrayPool { hasValidCsm(), hasValidStaticCsm(), hasValidSpot(), hasValidPoint(), ensureStaticCsm(), destroyStaticCsm(), ensure(), destroy() }`
- **Summary**: Persistent GPU texture owner for the 3 typed Reverse-Z shadow arrays (`t_shadow_csm`, optional static CSM cache array, `t_shadow_spot`, lazy `t_shadow_point`).

### KernelUniformFallbackDraw

- **Kind**: `interface`
- **Signature**: `interface KernelUniformFallbackDraw { specularAa?; mobileBrdf?; uniformStandardOnly?; standardLayout?; layerMask?; lightingChannels?; entityOrder?; meshId, … (+84) }`
- **Summary**: Resolved draw item used on the WebGL2 / GLES uniform-buffer fallback path (when `supportsScene4Bgl == false`).

### kernelUniformFallbackReverseZShadowWgsl

- **Kind**: `function`
- **Signature**: `(filter?: number) => string`
- **Summary**: WebGL2 / GLES-safe Reverse-Z 2-typed-array shadow receiver for `uniformPbrShader` (`t_shadow_csm: texture_depth_2d_array` + `t_shadow_spot: texture_depth_2d_array`): - Uses 4-tap `textureLoad` manual 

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

### KernelUniformPbrOitOptions

- **Kind**: `interface`
- **Signature**: `interface KernelUniformPbrOitOptions { skinned?; instanced?; unlitOnly?; ltcManualBilinear?; featureFlags? }`

| Member | Required | Type |
|---|---|---|
| `skinned` | no | `boolean \| undefined` |
| `instanced` | no | `boolean \| undefined` |
| `unlitOnly` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `featureFlags` | no | `number \| undefined` |

### KernelUniformPbrOptions

- **Kind**: `interface`
- **Signature**: `interface KernelUniformPbrOptions { specularAa?; mobileBrdf?; shadowFilter?; standardPbrOnly?; flatShading?; defaultOpaque?; textureMask?; skinned?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `specularAa` | no | `boolean \| undefined` |
| `mobileBrdf` | no | `boolean \| undefined` |
| `shadowFilter` | no | `number \| undefined` |
| `standardPbrOnly` | no | `boolean \| undefined` |
| `flatShading` | no | `boolean \| undefined` |
| `defaultOpaque` | no | `boolean \| undefined` |
| `textureMask` | no | `number \| undefined` |
| `skinned` | no | `boolean \| undefined` |
| `instanced` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `forwardScreenMode` | no | `'none' \| 'route-b' \| undefined` |
| `unfoggedOpaque` | no | `boolean \| undefined` |
| `featureFlags` | no | `number \| undefined` |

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

### kernelWgslApplyFog

- **Kind**: `function`
- **Signature**: `(viewUniform: string, fnName?: string, hasViewMat?: boolean) => string`

### kernelWgslApplyTransparentAerial

- **Kind**: `function`
- **Signature**: `(viewUniform: string, fnName: string) => string`

### kernelWgslInlineSsrHelper

- **Kind**: `function`
- **Signature**: `(samplerIdent: string) => string`

### kernelWgslTransformUv

- **Kind**: `function`
- **Signature**: `(matUniform: string, fnName?: string) => string`

### lacksForwardScreenShadow

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput) => boolean`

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

### LensFlareConsumerKind

- **Kind**: `type`
- **Signature**: `type LensFlareConsumerKind = 'white-balance' | 'portable' | 'grade'`

### LensPostFrameHandles

- **Kind**: `interface`
- **Signature**: `interface LensPostFrameHandles { barrelShader; barrelBuf; fxaaHdrShader; outputEncodeShader; halfSceneShader; flarePrefilterShader; flareBlurShader; flareCompositeShader, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `barrelShader` | yes | `ShaderProgramId \| 0` |
| `barrelBuf` | yes | `BufferId \| 0` |
| `fxaaHdrShader` | yes | `ShaderProgramId \| 0` |
| `outputEncodeShader` | yes | `ShaderProgramId \| 0` |
| `halfSceneShader` | yes | `ShaderProgramId \| 0` |
| `flarePrefilterShader` | yes | `ShaderProgramId \| 0` |
| `flareBlurShader` | yes | `ShaderProgramId \| 0` |
| `flareCompositeShader` | yes | `ShaderProgramId \| 0` |
| `flareWithBloomShader` | yes | `ShaderProgramId \| 0` |
| `flareBuf` | yes | `BufferId \| 0` |
| `tonemapGlareLinearShader` | yes | `ShaderProgramId \| 0` |
| `tonemapGlareDisplayShader` | yes | `ShaderProgramId \| 0` |

### LensPostResources

- **Kind**: `class`
- **Signature**: `class LensPostResources { ensureShader(), ensureBuffer(), ensurePostSceneColorHalfShader(), prepareBarrel(), prepareFlare(), hasPendingWork(), resolveOutputEncodeShader(), resolveLinearFxaaShader() }`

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

### linearizeAnalyticFogReverseZDepth

- **Kind**: `function`
- **Signature**: `(depth: number, near: number, far?: number | undefined, orthographic?: boolean) => number`
- **Summary**: Infinite Reverse-Z safe CPU depth linearizer (`DTL-P0-6`).

### linearizeForwardScreenReverseZDepth

- **Kind**: `function`
- **Signature**: `(deviceZ: number, near: number, far: number, orthographic: boolean) => number`
- **Summary**: Infinite Reverse-Z safe depth linearizer (`DTL-P0-6`): Perspective uses `near / max(d + (1 - d) * (near / far), 1e-7)` so `far = Infinity` evaluates `near / far = 0` cleanly without `Infinity / Infini

### linearizeMotionBlurReverseZ

- **Kind**: `function`
- **Signature**: `(deviceZ: number, depthParams: readonly [number, number, number, number]) => number`
- **Summary**: CPU mirror of WGSL `linearize_reverse_z` for deterministic testing of finite/infinite Reverse-Z.

### linearizeReverseZDepth

- **Kind**: `function`
- **Signature**: `(depth: number, near: number, far: number, isOrtho?: number) => number`
- **Summary**: Infinite-Reverse-Z-safe linear view-depth conversion matching `depth-pyramid-sample.wgsl:linearizeViewDepth`.

### linearizeTaaReverseZDepth

- **Kind**: `function`
- **Signature**: `(deviceZ: number, near: number, far: number, isOrtho?: boolean) => number`
- **Summary**: Infinite-far-safe Reverse-Z linear view depth (`DTL-P0-6`): - Perspective infinite (`!Number.isFinite(far)` or `far <= 0`): `near / max(deviceZ, 1e-6)` - Perspective finite: `(near * far) / max(near +

### linearizeVfxReverseZDepth

- **Kind**: `function`
- **Signature**: `(rawDepth: number, near: number, far?: number) => number`
- **Summary**: Infinite-Reverse-Z-safe linear depth helper for soft-particle evaluation.

### linkForwardPass

- **Kind**: `function`
- **Signature**: `(source: SceneShaderSource, specialize: boolean, shaderF16?: boolean) => { code: string; passVariant: boolean; }`

### LOAD_OP_CLEAR

- **Kind**: `const`
- **Signature**: `0`

### LOAD_OP_LOAD

- **Kind**: `const`
- **Signature**: `1`

### localExposureActive

- **Kind**: `function`
- **Signature**: `(s: LocalExposureSettings | undefined) => s is LocalExposureSettings`

### localExposureExtent

- **Kind**: `function`
- **Signature**: `(w: number, h: number) => { width: number; height: number; x: number; y: number; bytes: number; }`

### LocalExposureHandles

- **Kind**: `interface`
- **Signature**: `interface LocalExposureHandles { shaders; grid }`

| Member | Required | Type |
|---|---|---|
| `shaders` | yes | `Record<Entry, ShaderProgramId>` |
| `grid` | yes | `BufferId` |

### LocalExposureResources

- **Kind**: `class`
- **Signature**: `class LocalExposureResources { prepareGraph(), prepare(), dispose() }`

### localExposureRoute

- **Kind**: `function`
- **Signature**: `(settings: LocalExposureSettings | undefined, host: Pick<StandardRendererPassHost, "supportsCompute" | "supportsScene4Bgl" | "float16Filterable" | "r16floatRenderable" | "rgba16floatRenderable">, for…`

### LocalExposureSettings

- **Kind**: `interface`
- **Signature**: `interface LocalExposureSettings { highlightContrastScale; shadowContrastScale; detailStrength; blurredLuminanceBlend; blurredLuminanceKernelSizePercent; middleGreyBias }`

| Member | Required | Type |
|---|---|---|
| `highlightContrastScale` | yes | `number` |
| `shadowContrastScale` | yes | `number` |
| `detailStrength` | yes | `number` |
| `blurredLuminanceBlend` | yes | `number` |
| `blurredLuminanceKernelSizePercent` | yes | `number` |
| `middleGreyBias` | yes | `number` |

### LocalExposureStatus

- **Kind**: `type`
- **Signature**: `type LocalExposureStatus = | 'off' | 'invalid-settings' | 'unsupported-target' | 'unsupported-device' | 'resource-failed' | 'bilateral'`

### lookupOptionalTexture

- **Kind**: `function`
- **Signature**: `(textures: ReadonlyMap<KernelResourceKey, TextureId>, key: KernelResourceKey | undefined) => TextureId | undefined`

### LUMEN_TRANSLUCENCY_VOL_EXTENT

- **Kind**: `const`
- **Signature**: `48`

### LUMEN_TRANSLUCENCY_VOL_HEIGHT

- **Kind**: `const`
- **Signature**: `128`

### LUMEN_TRANSLUCENCY_VOL_INV_EXTENT

- **Kind**: `const`
- **Signature**: `number`

### LUMEN_TRANSLUCENCY_VOL_VOXEL

- **Kind**: `const`
- **Signature**: `1.5`

### LUMEN_TRANSLUCENCY_VOL_WIDTH

- **Kind**: `const`
- **Signature**: `256`

### LumenGlobalLightingSnapshot

- **Kind**: `interface`
- **Signature**: `interface LumenGlobalLightingSnapshot { missSky; solar; globalLightingEpoch; rcLightingEpoch; globalLightingJustChanged; globalFastUpdateAmount; localLightJustChanged; localChangeScFrame, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `missSky` | yes | `readonly [number, number, number, number]` |
| `solar` | yes | `ResolvedFrameSolarTransmittance` |
| `globalLightingEpoch` | yes | `number` |
| `rcLightingEpoch` | yes | `number` |
| `globalLightingJustChanged` | yes | `boolean` |
| `globalFastUpdateAmount` | yes | `number` |
| `localLightJustChanged` | yes | `boolean` |
| `localChangeScFrame` | yes | `number` |
| `localRadSweepScFrame` | yes | `number` |
| `localChangeRcFrame` | yes | `number` |
| `localFastUpdateAmount` | yes | `number` |
| `localDirtySphere` | yes | `readonly [number, number, number, number]` |

### LumenGlobalLightingTracker

- **Kind**: `class`
- **Signature**: `class LumenGlobalLightingTracker { fillPendingLocalLights(), applyPendingGlobalState(), prepareFrame(), getLastSnapshot(), commitSubmitted(), discardPrepared(), reset() }`
- **Summary**: UE 5.9 `UpdateGlobalLightingState` (`LumenSceneRendering.cpp:2605-2674`) tracker with explicit prepare / commit / discard semantics so cancelled or failed submissions never lose a pending global light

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

### LumenHwrtLightingMode

- **Kind**: `type`
- **Signature**: `type LumenHwrtLightingMode = | 'surface-cache' | 'hit-lighting-for-reflections' | 'hit-lighting'`

### LumenHwrtRuntimeParams

- **Kind**: `interface`
- **Signature**: `interface LumenHwrtRuntimeParams { giEnabled?; mode?; lightingMode?; surfaceCacheAtlasSize?; surfaceCacheMaxCapturesPerFrame?; radiosityEnabled?; reflectionsEnabled?; giIntensity?, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `giEnabled` | no | `boolean \| undefined` |
| `mode` | no | `LumenHwrtGiMode \| undefined` |
| `lightingMode` | no | `LumenHwrtLightingMode \| undefined` |
| `surfaceCacheAtlasSize` | no | `number \| undefined` |
| `surfaceCacheMaxCapturesPerFrame` | no | `number \| undefined` |
| `radiosityEnabled` | no | `boolean \| undefined` |
| `reflectionsEnabled` | no | `boolean \| undefined` |
| `giIntensity` | no | `number \| undefined` |
| `reflectionsIntensity` | no | `number \| undefined` |
| `raysPerProbe` | no | `1 \| 2 \| 3 \| 4 \| undefined` |
| `maxDistance` | no | `number \| undefined` |
| `maxReflectionRoughness` | no | `number \| undefined` |
| `maxReflectionBounces` | no | `1 \| 2 \| undefined` |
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

### MATERIAL_BIN_CLEAR_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### MATERIAL_BIN_COUNT_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### MATERIAL_BIN_RESERVE_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### MATERIAL_BIN_SCATTER_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### MATERIAL_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `80`

### materialCanDiscard

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, customCode: string | undefined) => boolean`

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

### materialIor

- **Kind**: `function`
- **Signature**: `(value: number | undefined) => number`

### materialMipBias

- **Kind**: `function`
- **Signature**: `(value: number | undefined) => number`

### MaterialPredicateEntry

- **Kind**: `interface`
- **Signature**: `interface MaterialPredicateEntry { transparent; queue; input; baseColorTexId?; normalTexId?; metallicRoughnessTexId?; emissiveTexId?; occlusionTexId? }`

| Member | Required | Type |
|---|---|---|
| `transparent` | yes | `boolean` |
| `queue` | yes | `number` |
| `input` | yes | `KernelStandardMaterialInput` |
| `baseColorTexId` | no | `unknown` |
| `normalTexId` | no | `unknown` |
| `metallicRoughnessTexId` | no | `unknown` |
| `emissiveTexId` | no | `unknown` |
| `occlusionTexId` | no | `unknown` |

### MaterialPrograms

- **Kind**: `type`
- **Signature**: `type MaterialPrograms = ReturnType<typeof standardPrograms>['materialPrograms']`

### materialRequiresRebuild

- **Kind**: `function`
- **Signature**: `(textures: ReadonlyMap<KernelResourceKey, TextureId>, samplers: ReadonlyMap<KernelResourceKey, SamplerId>, existing: CachedMaterialRecord, input: KernelStandardMaterialInput, params: Float32Array, sp…`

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

### MAX_CACHED_SURFACE_SHADE_PROGRAMS

- **Kind**: `const`
- **Signature**: `256`

### MAX_CSM_ARRAY_LAYERS

- **Kind**: `const`
- **Signature**: `4`

### MAX_FALLBACK_LIGHTS

- **Kind**: `const`
- **Signature**: `32`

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

### MAX_SHADOW_SLOTS

- **Kind**: `const`
- **Signature**: `36`
- **Summary**: Up to 4 directional CSM cascades + 8 spot shadows + 4 simultaneous 6-face point-light cube shadows.

### MAX_SPOT_SHADOW_LAYERS_4BGL

- **Kind**: `const`
- **Signature**: `8`

### MAX_SPOT_SHADOW_LAYERS_COMPAT

- **Kind**: `const`
- **Signature**: `4`

### MAX_SPOT_SHADOW_SLOTS

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Up to 8 dedicated spotlight shadow tiles decoupled from the 4-slot directional CSM array.

### MAX_WATER_ADVANCED_BODIES

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Bodies one frame can resolve; further bodies are reported by the owner that publishes them.

### MAX_WATER_ADVANCED_EXCLUSION_OBBS

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Active 3D OBB exclusion slots evaluated by the underwater post-process pass.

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

### mobileCsmInvTransition

- **Kind**: `function`
- **Signature**: `(f: Float32Array, first: number, resolution: number) => number`
- **Summary**: Inverse mobile CSM transition from the first packed cascade and one layer's width.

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

### MOTION_BLUR_DEPTH_PARAMS_OFFSET_F32

- **Kind**: `const`
- **Signature**: `number`

### MOTION_BLUR_MAX_OBJECTS

- **Kind**: `const`
- **Signature**: `32`

### MOTION_BLUR_TILE_COUNT

- **Kind**: `const`
- **Signature**: `number`

### MOTION_BLUR_TILE_GRID_DIM

- **Kind**: `const`
- **Signature**: `16`

### MOTION_BLUR_UBO_BYTES

- **Kind**: `const`
- **Signature**: `number`

### MOTION_BLUR_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `number`

### MotionBlurCapabilityOptions

- **Kind**: `interface`
- **Signature**: `interface MotionBlurCapabilityOptions { supportsCompute?; supportsStorageTexture?; rg16floatRenderable? }`

| Member | Required | Type |
|---|---|---|
| `supportsCompute` | no | `boolean \| undefined` |
| `supportsStorageTexture` | no | `boolean \| undefined` |
| `rg16floatRenderable` | no | `boolean \| undefined` |

### MotionBlurFrameHandles

- **Kind**: `interface`
- **Signature**: `interface MotionBlurFrameHandles { shader; msaaShader; rasterTileMaxShader; rasterTileMaxMsaaShader; rasterNeighborMaxShader; uboBytes; computeTileShader; computeReconstructShader, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `shader` | yes | `ShaderProgramId \| 0` |
| `msaaShader` | yes | `ShaderProgramId \| 0` |
| `rasterTileMaxShader` | yes | `ShaderProgramId \| 0` |
| `rasterTileMaxMsaaShader` | yes | `ShaderProgramId \| 0` |
| `rasterNeighborMaxShader` | yes | `ShaderProgramId \| 0` |
| `uboBytes` | yes | `Uint8Array` |
| `computeTileShader` | yes | `ShaderProgramId \| 0` |
| `computeReconstructShader` | yes | `ShaderProgramId \| 0` |
| `computeTileBuf` | yes | `BufferId \| 0` |
| `computeParamsBytes` | yes | `Uint8Array` |
| `velocityViewBytes` | yes | `Uint8Array \| undefined` |

### MotionBlurResources

- **Kind**: `class`
- **Signature**: `class MotionBlurResources { setCapabilities(), setVelocityViewProvider(), ensureComputeShaders(), ensureTileBuffer(), ensureShader(), destroyRasterTileShaders(), ensureRasterTileShaders(), prepareFrame() }`

### MultiMaterialCandidateTuple

- **Kind**: `interface`
- **Signature**: `interface MultiMaterialCandidateTuple { leader; members }`

| Member | Required | Type |
|---|---|---|
| `leader` | yes | `T` |
| `members` | yes | `readonly T[]` |

### MutableKernelPipelineTargets

- **Kind**: `interface`
- **Signature**: `interface MutableKernelPipelineTargets { sceneColor; sceneDepth?; resolvedDepth?; shadowMap?; ldrColor?; currentColor; outputTarget; hdrFormat?, … (+11) }`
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
| `surfaceExtent` | no | `{ readonly width: number; readonly height: number } \| undefined` |
| `extras` | yes | `Record<string, KernelGraphTextureHandle>` |
| `extraBuffers` | yes | `Record<string, KernelGraphBufferHandle>` |
| `extraBufferResolvers` | yes | `Record<string, () => BufferId>` |
| `extraMeta` | yes | `Record<string, unknown>` |
| `setCurrentColor` | yes | `(next: KernelGraphTextureHandle) => void` |
| `setExtra` | yes | `(name: string, handle: KernelGraphTextureHandle) => void` |
| `setExtraBuffer` | yes | `(name: string, handle: KernelGraphBufferHandle, resolveId?: () => BufferId) => void` |
| `setExtraMeta` | yes | `(name: string, value: unknown) => void` |

### nativeGradeOverlaysLinearImage

- **Kind**: `function`
- **Signature**: `(input: Pick<StandardOutputV2RouteInput, "hasLdrReadback" | "barrelDistortion" | "postProcessing">) => boolean`
- **Summary**: Geometric distortion changes overlay order only across a physical linear-LDR seam boundary.

### needsForwardInDeferred

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput) => boolean`
- **Summary**: Opaque routing only.

### needsStandardOutputLinearLdrSeam

- **Kind**: `function`
- **Signature**: `(input: Pick<StandardOutputV2RouteInput, "hasLdrReadback" | "barrelDistortion" | "postProcessing">) => boolean`
- **Summary**: Consumers that require a separately addressable linear-LDR image after `standard-grade`.

### needsWaveECustomDepthOrShadow

- **Kind**: `function`
- **Signature**: `(raw: KernelStandardMaterialInput, splitStreams: boolean) => boolean`

### nextKernelGeneration

- **Kind**: `function`
- **Signature**: `(generation: number) => number`

### nextPowerOfTwo

- **Kind**: `function`
- **Signature**: `(value: number) => number`
- **Summary**: Rounds a positive integer up to the next power of two.

### NormalizedVirtualShadowMapDynamicBudgetOptions

- **Kind**: `interface`
- **Signature**: `interface NormalizedVirtualShadowMapDynamicBudgetOptions { enabled; loadLimit; maxLodBias; overBudgetLerp; recoveryLerp; recoveryDelayFrames; maxFeedbackAgeFrames; recoveryLoadRatio? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `loadLimit` | yes | `number` |
| `maxLodBias` | yes | `number` |
| `overBudgetLerp` | yes | `number` |
| `recoveryLerp` | yes | `number` |
| `recoveryDelayFrames` | yes | `number` |
| `maxFeedbackAgeFrames` | yes | `number` |
| `recoveryLoadRatio` | no | `number \| undefined` |

### NormalizedVirtualShadowMapOptions

- **Kind**: `interface`
- **Signature**: `interface NormalizedVirtualShadowMapOptions { enabled; clipmapLevels; firstLevelExtent; middleLevelExtent; middleLevelExtentExplicit; snapPages; maxPhysicalPages; maxPoolBytes, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `clipmapLevels` | yes | `VirtualShadowMapClipmapLevelCount` |
| `firstLevelExtent` | yes | `number` |
| `middleLevelExtent` | yes | `number` |
| `middleLevelExtentExplicit` | yes | `boolean` |
| `snapPages` | yes | `number` |
| `maxPhysicalPages` | yes | `number` |
| `maxPoolBytes` | yes | `number \| undefined` |
| `maxRasterWindows` | yes | `number` |
| `maxWindowClusterIndices` | yes | `number` |
| `belowMinimumCoverageCapacity` | yes | `boolean` |
| `debugMode` | yes | `VirtualShadowMapDebugMode \| undefined` |
| `boundsConvergenceEnabled` | yes | `boolean` |
| `attributionStatsEnabled` | yes | `boolean` |
| `captureProjectedShadowEnabled` | yes | `boolean` |
| `levelSelectionPolicy` | yes | `VirtualShadowMapLevelSelectionPolicy \| undefined` |
| `dynamicBudget` | yes | `NormalizedVirtualShadowMapDynamicBudgetOptions` |

### normalizeSceneScale

- **Kind**: `function`
- **Signature**: `(value: number, fixed?: boolean) => number`
- **Summary**: Only adaptive scaling uses percentage steps.

### normalizeTsrResurrectionPeriod

- **Kind**: `function`
- **Signature**: `(interval: number) => number`

### normalizeVirtualShadowMapDynamicBudgetOptions

- **Kind**: `function`
- **Signature**: `(raw: boolean | VirtualShadowMapDynamicBudgetOptions | undefined) => NormalizedVirtualShadowMapDynamicBudgetOptions`

### normalizeVirtualShadowMapOptions

- **Kind**: `function`
- **Signature**: `(opt: boolean | VirtualShadowMapOptions | undefined) => NormalizedVirtualShadowMapOptions`

### normalizeVsmLightDirection

- **Kind**: `function`
- **Signature**: `(raw: readonly [number, number, number] | undefined) => readonly [number, number, number]`
- **Summary**: Normalizes a directional light vector once for VSM projection matrices, orthonormal light basis, directional cache-key comparison, and GPU uniforms.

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

### OCCLUSION_STATISTICS_WIDTH

- **Kind**: `const`
- **Signature**: `4`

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

### OIT_NON_ELIGIBLE_TRANSPARENT_QUEUE

- **Kind**: `const`
- **Signature**: `4000`

### OIT_PREMULTIPLIED_FRAGMENT_ENTRY

- **Kind**: `const`
- **Signature**: `"fs_oit_premultiplied"`

### OIT_RIGID_PREMUL_QUEUE

- **Kind**: `const`
- **Signature**: `3250`

### OIT_RIGID_STRAIGHT_QUEUE

- **Kind**: `const`
- **Signature**: `3000`

### OIT_SHARED_BLEND_STATE

- **Kind**: `const`
- **Signature**: `GPUBlendState`
- **Summary**: Single shared blend state applied identically across BOTH WBOIT MRTs (`oit-accum` & `oit-weight`).

### OIT_SKINNED_PREMUL_QUEUE

- **Kind**: `const`
- **Signature**: `3750`

### OIT_SKINNED_STRAIGHT_QUEUE

- **Kind**: `const`
- **Signature**: `3500`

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

### OP_SLAB_COMPUTE_SKIN_JOINTS

- **Kind**: `const`
- **Signature**: `15`

### OP_SLAB_FREE_SLOTS

- **Kind**: `const`
- **Signature**: `13`

### OP_SLAB_SET_LOCAL_TRS

- **Kind**: `const`
- **Signature**: `14`

### OP_SLAB_UPSERT_NODES

- **Kind**: `const`
- **Signature**: `12`

### OP_UPDATE_MATERIAL_BINDINGS

- **Kind**: `const`
- **Signature**: `7`

### OP_UPDATE_MATERIAL_PARAMS

- **Kind**: `const`
- **Signature**: `6`

### OP_UPSERT_OBJECTS

- **Kind**: `const`
- **Signature**: `1`

### OPAQUE_FOG_FEATURE_NAME

- **Kind**: `const`
- **Signature**: `"kernel.opaque-fog"`

### OpaqueFogKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface OpaqueFogKernelFeatureHandle { feature; featureName; dispose }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `featureName` | yes | `string` |
| `dispose` | yes | `() => void` |

### OpaqueFogKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface OpaqueFogKernelFeatureOptions { name?; stage?; sampleCount?; enabled? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string \| undefined` |
| `stage` | no | `KernelRenderFeatureStage \| undefined` |
| `sampleCount` | no | `1 \| 4 \| undefined` |
| `enabled` | no | `boolean \| undefined` |

### OpaqueFogShaderCache

- **Kind**: `interface`
- **Signature**: `interface OpaqueFogShaderCache { getAnalyticFogShader; getAtmosphereComposeShader; dispose }`
- **Summary**: Lazy shader cache shared across `addAnalyticFogPass` and `addOpaqueFogPasses`.

| Member | Required | Type |
|---|---|---|
| `getAnalyticFogShader` | yes | `(format: GPUTextureFormat, sampleCount: 1 \| 4) => ShaderProgramId \| undefined` |
| `getAtmosphereComposeShader` | yes | `(kind: 'extinction' \| 'inscatter' \| 'fast', format: GPUTextureFormat, supportsCo…) => ShaderProgramId \| undefined` |
| `dispose` | yes | `() => void` |

### OpaqueFogSplitFilter

- **Kind**: `type`
- **Signature**: `type OpaqueFogSplitFilter = 'all' | 'fogged-only' | 'unfogged-only'`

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

### overlayFrameShaders

- **Kind**: `function`
- **Signature**: `<T extends object>(base: T, overrides: Partial<T>) => T`

### packAnalyticFogViewUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, frame: KernelStandardPipelineFrame, invVpScratch: Float32Array) => void`
- **Summary**: Packs the canonical 1408-byte `View` UBO for `analytic-fog` (`fs_main` / `fs_msaa`), including infinite Reverse-Z safe `temporalProjection = (near, finiteFarOrZero, isOrtho, invFar)`.

### packAndUploadSparseRcUniforms

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, rc: SparseRcResources, camPos: readonly [number, number, number], active: boolean, globalLightingEpoch?: number, localChangeRcFrame?: number, localDirtySphere?: readonly [num…`

### packAtmosphereAerialUniform

- **Kind**: `function`
- **Signature**: `(f: Float32Array, offset: number, aerial: KernelStandardAtmosphereAerialInput | undefined, lights?: readonly KernelStandardLightInput[]) => number`

### packAtmosphereViewUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, frame: KernelStandardPipelineFrame, state: AtmosphereMutableState, invVpScratch: Float32Array, sunDirScratch: [number, number, number], captureOriginZero?: boolean, cloudShadow?: …`

### packBackgroundCubeUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, invViewProj: Float32Array, input: Pick<KernelStandardFrameInput, "backgroundIntensity" | "backgroundBlurriness" | "backgroundRotationRows" | "backgroundCubeMipCount" | "background…`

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

### packClusterLodBatchUniform

- **Kind**: `function`
- **Signature**: `(input: ClusterLodBatchUniformInput, out?: Uint8Array) => Uint8Array`

### packClusterLodFrustumUniform

- **Kind**: `function`
- **Signature**: `(frustumPlanes: Float32Array, enableFrustum: boolean, nodeCount: number, visibleRecordStride: number, out?: Uint8Array) => Uint8Array`

### packClusterLodHzbUniform

- **Kind**: `function`
- **Signature**: `(args: { readonly viewProj: Float32Array; readonly pyramidWidth: number; readonly pyramidHeight: number; readonly mipCount: number; readonly nearPlane: number; readonly batchSize: number; readonly vi…`

### packClusterLodLevelUniform

- **Kind**: `function`
- **Signature**: `(firstGroup: number, levelGroupCount: number, out?: Uint8Array) => Uint8Array`

### packClusterLodSelectUniform

- **Kind**: `function`
- **Signature**: `(input: ClusterLodSelectUniformInput, out?: Uint8Array) => Uint8Array`

### packContactShadowUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, invVpScratch: Float32Array, input: Omit<KernelStandardFrameInput, "objects">, contactLight: KernelStandardLightInput | undefined, temporalActive?: boolean, temporalFrameIndex?: nu…`

### packCustomSurfaceUniformBytes

- **Kind**: `function`
- **Signature**: `(spec: KernelUniformFallbackSurfaceSpec, fullMaterialParams: Float32Array | undefined) => Uint8Array`

### packDepthPositionStream12B

- **Kind**: `function`
- **Signature**: `(positions3F32: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packDielectricF0

- **Kind**: `function`
- **Signature**: `(out: Float32Array, offset: number) => void`

### packDirectOutputFlags

- **Kind**: `function`
- **Signature**: `(control: DirectOutputViewControl) => number`
- **Summary**: Pack direct-output control flags matching `9f09ae2490~1:pipeline/direct-output.ts`.

### packDirectOutputUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, offset: number, input: DirectOutputUniformInput) => void`
- **Summary**: Zero-allocation 16-byte `DirectOutputUniform` packer (`vec4<f32>` drop-in for `direct_output_params`): - `x`: `enabled ? (tonemapCode + 1) : 0` - `y`: `encodeSrgb ? 1 : 0` - `z`: real `whitePoint` (ne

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

### packFallbackMaterialFlags

- **Kind**: `function`
- **Signature**: `(draw: KernelUniformFallbackDraw) => number`

### packFallbackSceneUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, input: Omit<KernelStandardFrameInput, "objects">, defaultAmbientColor: readonly [number, number, number] | undefined, shadow?: FallbackShadowUniformInput) => void`

### packFallbackUvTransform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, draw: KernelUniformFallbackDraw, baseOffset?: number) => void`

### packFiveStreamSkinned36B

- **Kind**: `function`
- **Signature**: `(interleaved80B: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packFiveStreamStatic24B

- **Kind**: `function`
- **Signature**: `(interleaved48B: Float32Array, vertexCount: number, colorsRgbaF32?: Float32Array) => PackedSplitMeshResult`

### packForwardContactFrameUniform

- **Kind**: `function`
- **Signature**: `(outF32: Float32Array, temporalFrameIndex: number, hasContact: boolean, coneHalfAngle: number, width: number) => void`
- **Summary**: Packs the 16-byte `frame` uniform (`group(1) binding(1)`): `[temporalFrameIndex % 64, Number(hasContact), coneHalfAngle, Math.ceil(width / 16)]`.

### packForwardContactViewUniform

- **Kind**: `function`
- **Signature**: `(outF32: Float32Array, input: ForwardContactViewUniformInput) => void`
- **Summary**: Packs the 160-byte `ForwardContactView` uniform (`group(0) binding(0)`).

### packForwardScreenComposeParams

- **Kind**: `function`
- **Signature**: `(outU32: Uint32Array, width: number, height: number, hasAo: boolean, hasContactOrCapsule: boolean, hasDecals: boolean) => void`
- **Summary**: Packs the 32-byte `ScreenParameters` uniform (`group(0) binding(0)` of `forward-screen-compose`): `size = vec4u(W, H, 0, 0)`, `enabled = vec4u(hasAo, hasContactOrCapsule, hasDecals, 0)`.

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

### packHwrtDirShadowUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, camera: KernelStandardCameraInput, light: KernelStandardLightInput | undefined, width: number, height: number, frameIndex: number, enabled: boolean) => void`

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

### packMaterialParams

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, out: Float32Array) => void`

### packMotionBlurDepthParams

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput, outF32: Float32Array, offset?: number) => void`
- **Summary**: Packs Reverse-Z linearization coefficients for finite Reverse-Z, infinite Reverse-Z (`far === Infinity` or `far <= near` -> `p14 = near, p10 = 0`), and orthographic Reverse-Z.

### packMotionBlurUniform

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput, mb: KernelStandardMotionBlurInput, width: number, height: number, outF32: Float32Array, outTileMasksU32?: Uint32Array) => void`

### packPsoKeyInto

- **Kind**: `function`
- **Signature**: `(out: Uint32Array, offset: number, shaderProgramId: number, vertexLayoutId: number, passAttachmentId: number, passTag: number, layoutFamilyId: number, renderStateBits: number, variantFlags: number) =…`
- **Summary**: Packs the 128-bit integer PSO key identically to Rust `PsoKey::pack`: lo = (shaderProgramId:32 << 32) | (vertexLayoutId:8 << 24) | (passAttachmentId:16 << 8) | passTag:8 hi = (layoutFamilyId:16 << 48)

### packRenderStateStencilRef

- **Kind**: `function`
- **Signature**: `(stencilRef: number) => number`
- **Summary**: Packs a per-material stencil reference (`0..255`) into `renderStateBits` planner metadata.

### packScDirectUniforms

- **Kind**: `function`
- **Signature**: `(frame: KernelStandardPipelineFrame, sc: ScDirectResources, frameIndex: number, solarTransmittance?: readonly [number, number, number], sunLightIndex?: number, globalLightingEpoch?: number, localChan…`

### packScreenToShadowUbo

- **Kind**: `function`
- **Signature**: `(outF32: Float32Array, input: ScreenToShadowPackInput) => Float32Array`
- **Summary**: Packs the exact 880-byte (`220` float) authoritative `ScreenToShadow` UBO: - `0..63`: `cascade[4]` - `64..127`: `spot[4]` (indexed by `spot.shadowAtlasTile` `0..3`) - `128..191`: `spotVolume[4]` (inde

### packSkinnedDepthStream24B

- **Kind**: `function`
- **Signature**: `(interleaved80B: Float32Array, vertexCount: number) => PackedSplitMeshResult`

### packSkinUniformTaskBytes

- **Kind**: `function`
- **Signature**: `(outBytes: Uint8Array, skinJoints: Float32Array | undefined, skinInLocalSpace?: boolean) => Uint8Array`

### packSpotShadowUniforms

- **Kind**: `function`
- **Signature**: `(f: Float32Array, spotShadows: readonly KernelStandardSpotShadowState[] | undefined, activeCascadeVps: readonly Float32Array[] | undefined, atlasCols: number, atlasRows: number) => void`

### packSsgiTraceUniforms

- **Kind**: `function`
- **Signature**: `(input: SsgiTraceUniformInput, out: Float32Array, offset?: number) => Float32Array`
- **Summary**: Packs the 48-float (`192 B`) SSGI trace uniform block into `out[offset..offset+47]` with zero heap allocations.

### packSsrViewUbo

- **Kind**: `function`
- **Signature**: `(outF32: Float32Array, frame: KernelStandardPipelineFrame, invVpScratch: Float32Array, prevVp: Float32Array, prevCamPos: Float32Array, hasPrevCamera: boolean, sceneColorHistoryValid: boolean, viewW: …`
- **Summary**: Packs the 352-byte SSR View UBO with infinite-Reverse-Z-safe projection bounds (`DTL-P0-6`).

### packStandardCascadeSplits

- **Kind**: `function`
- **Signature**: `(view: KernelViewUniform, f: Float32Array, shadowLight: KernelStandardLightInput | undefined, camera: KernelStandardCameraInput, isMainView: boolean, useCachedShadowVps: boolean, lastShadowCascadeSpl…`

### packStandardOutputV2FrameUniforms

- **Kind**: `function`
- **Signature**: `(input: Omit<KernelStandardFrameInput, "objects">, width: number, height: number, bloomFormat: GPUTextureFormat, tonemapCode: number, bloomPrefilterUboF32: Float32Array, bloomBlurBank: BloomBlurUboBa…`
- **Summary**: Packs Bloom V2 prefilter/blur UBOs and the 3 StandardOutputV2 UBOs (grade/encode/final).

### packStandardOutputV2Params

- **Kind**: `function`
- **Signature**: `(outF32: Float32Array, outU32: Uint32Array, camera: KernelStandardCameraInput, policy: StandardOutputV2ParamsPolicy) => void`
- **Summary**: Zero-allocation 160-byte `StandardOutputV2Params` packer matching `standard-output-v2.wgsl` and `STANDARD_OUTPUT_V2_PARAMS_LAYOUT` verbatim.

### packStandardViewTailUniforms

- **Kind**: `function`
- **Signature**: `(f: Float32Array, input: Omit<KernelStandardFrameInput, "objects">, pointShadows: readonly KernelStandardPointShadowState[] | undefined, shadowNormalBias: number, shadowLight: KernelStandardLightInpu…`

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

### packTonemapOutputUbo

- **Kind**: `function`
- **Signature**: `(out: Float32Array, camera: KernelStandardCameraInput, tonemapCode: number, _tonemapMode?: KernelTonemapMode) => void`

### packTransparentSortConfigBits

- **Kind**: `function`
- **Signature**: `(mode: 0 | 1 | 2 | 3, yzAlpha?: number, renderOrderFirst?: boolean) => number`
- **Summary**: Packs `(mode, yzAlpha, renderOrderFirst)` into the FXK1 `SceneDelta` `sortConfigBits` word.

### packTsrSecondaryAndQualityWord

- **Kind**: `function`
- **Signature**: `(hasSecondary: boolean, updateQuality: TsrHistoryUpdateQuality, requestedSpatialAaQuality: TsrRejectionAntiAliasingQuality, configuredMaxSamples?: number) => number`

### packViewUnprojectParams

- **Kind**: `function`
- **Signature**: `(proj: Float32Array | undefined, out: Float32Array, offset?: number) => Float32Array`
- **Summary**: Precomputes UE-style `InvDeviceZToWorldZTransform` + `ScreenToViewSpace` coefficients from a column-major 4x4 projection matrix in float64 precision, writing 8 floats (2 `vec4<f32>`) into `out[offset.

### packVisibilityBinningUniform

- **Kind**: `function`
- **Signature**: `(input: VisibilityBinningUniformInput, out?: Uint32Array) => Uint32Array`

### packVisibilityDrawRow

- **Kind**: `function`
- **Signature**: `(out: Uint32Array, wordOffset: number, row: VisibilityDrawRow) => void`

### packVisibilityDrawRows

- **Kind**: `function`
- **Signature**: `(rows: readonly VisibilityDrawRow[]) => Uint32Array`

### packVisibilityMeshLayoutId

- **Kind**: `function`
- **Signature**: `(options: VisibilityMeshLayoutPackOptions) => number`

### packVisibilityMeshSlice

- **Kind**: `function`
- **Signature**: `(out: ArrayBufferView, byteOffset: number, slice: VisibilityMeshSlice) => void`

### packVisibilityMeshSlices

- **Kind**: `function`
- **Signature**: `(slices: readonly VisibilityMeshSlice[]) => Uint8Array`

### packVisibilityShadeUniform

- **Kind**: `function`
- **Signature**: `(input: VisibilityShadeUniformInput) => Uint8Array`

### packVsmClusterWindowCullUniform

- **Kind**: `function`
- **Signature**: `(input: VsmClusterWindowCullUniformInput, out?: Uint8Array) => Uint8Array`

### packVsmFrameUniform

- **Kind**: `function`
- **Signature**: `(input: VsmFrameUniformInput, out?: Uint8Array) => Uint8Array`

### packVsmInvalidRects

- **Kind**: `function`
- **Signature**: `(rects: readonly VsmPageRect[], out?: Uint8Array) => Uint8Array`

### packVsmRasterDrawUniform

- **Kind**: `function`
- **Signature**: `(input: VsmRasterDrawUniformInput, out?: Uint8Array) => Uint8Array`

### packWaveETier1MaterialParams

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, plan: ResolvedMaterialGroup1Plan, out?: Float32Array) => Float32Array`

### parseKernelErrorCode

- **Kind**: `function`
- **Signature**: `(raw: unknown) => KernelErrorCode`

### partitionFallbackTransparentOitDraws

- **Kind**: `function`
- **Signature**: `(fallbackDraws: readonly KernelUniformFallbackDraw[]) => { readonly oitDraws: readonly KernelUniformFallbackDraw[]; readonly sortedTransparentDraws: readonly KernelUniformFallbackDraw[]; }`
- **Summary**: Partitions WebGL2 fallback transparent draws using authoritative `classifyOitMaterial` rules.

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

### PendingMaterialParamQueue

- **Kind**: `class`
- **Signature**: `class PendingMaterialParamQueue { set(), delete(), clear(), flushToWriter(), flushDirect(), destroyMaterialIds(), flushSync() }`
- **Summary**: Coalesces per-frame material parameter updates so pipelined async kernels flush them inside the frame's SceneDelta (`OP_UPDATE_MATERIAL_PARAMS`) instead of issuing individual synchronous C-ABI calls.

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

### PHYS_PREPARE_SURFACE_CACHE

- **Kind**: `const`
- **Signature**: `157`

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

### PLANAR_DEPTH_PREFILTER_WGSL

- **Kind**: `const`
- **Signature**: `string`

### PLANAR_MIP_DOWNSAMPLE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### PLANAR_REFLECTION_INLINE_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"planar-reflection-inline"`
- **Summary**: Extras signal set when Group 2 slots 26..27 handle inline planar reflection shading.

### PlanarCaptureBackgroundContext

- **Kind**: `interface`
- **Signature**: `interface PlanarCaptureBackgroundContext { hdrFormat; postSampler; skyboxShader; envBgShader; envBgCubeShader; invViewProjScratch; planarSkyboxUboF32; planarSkyboxUboBytes, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `hdrFormat` | yes | `GPUTextureFormat` |
| `postSampler` | yes | `SamplerId` |
| `skyboxShader` | yes | `ShaderProgramId` |
| `envBgShader` | yes | `ShaderProgramId` |
| `envBgCubeShader` | yes | `ShaderProgramId` |
| `invViewProjScratch` | yes | `Float32Array` |
| `planarSkyboxUboF32` | yes | `Float32Array` |
| `planarSkyboxUboBytes` | yes | `Uint8Array` |
| `planarBackgroundCubeUboF32` | yes | `Float32Array` |
| `planarBackgroundCubeUboBytes` | yes | `Uint8Array` |
| `backgroundUboBytes` | yes | `Uint8Array` |
| `getFormatShader` | yes | `( kind: 'envBg' \| 'envBgCube' \| 'skybox', formats: readonly GPUTextureFormat[], ) => ShaderProgramId` |

### PlanarCapturePassDrawArgs

- **Kind**: `interface`
- **Signature**: `interface PlanarCapturePassDrawArgs { rec; cap; capW; capH; colorLoadOp; clearColor; overrideShaderId; cullId, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `rec` | yes | `FrameRecorder` |
| `cap` | yes | `KernelStandardPlanarCaptureInput` |
| `capW` | yes | `number` |
| `capH` | yes | `number` |
| `colorLoadOp` | yes | `'clear' \| 'load'` |
| `clearColor` | yes | `readonly [number, number, number, number]` |
| `overrideShaderId` | yes | `ShaderProgramId \| 0` |
| `cullId` | yes | `CullId` |
| `viewUniformOffset` | yes | `number` |
| `viewUniformLength` | yes | `number` |
| `extraBindings` | yes | `BindingSetId \| 0` |
| `drawTransparent` | yes | `boolean` |
| `customBuckets` | yes | `number` |

### PlanarPrefilterMipGenDesc

- **Kind**: `interface`
- **Signature**: `interface PlanarPrefilterMipGenDesc { textureId; mipLevelCount; format? }`

| Member | Required | Type |
|---|---|---|
| `textureId` | yes | `TextureId` |
| `mipLevelCount` | yes | `number` |
| `format` | no | `GPUTextureFormat \| undefined` |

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
- **Summary**: Pure raster bilinear 2x mip-chain downsample shader for planar reflection captures.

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

### planStandardOutputV2Route

- **Kind**: `function`
- **Signature**: `(input: StandardOutputV2RouteInput) => StandardOutputV2RoutePlan`
- **Summary**: Resolves the exact `standard-output-v2` pass topology: - Case A (`direct-grade`): 1 pass (`standard-grade`) directly to output surface.

### PMREM_CUBE_UV_MIN_WIDTH_UNIT

- **Kind**: `const`
- **Signature**: `112`
- **Summary**: Minimum logical width unit for CubeUV PMREM atlases (`width = 3 * max(cubeSize, 112)`).

### PMREM_DEFAULT_FACES_PER_STEP

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Default progressive GPU PMREM convolution cadence (2 cubemap faces per frame step).

### pmremCubeUvExtent

- **Kind**: `function`
- **Signature**: `(cubeSize: number) => { readonly width: number; readonly height: number; }`
- **Summary**: Returns the canonical CubeUV PMREM atlas dimensions matching `ibl-pmrem.wgsl`.

### POINT_CUBE_FACES

- **Kind**: `const`
- **Signature**: `readonly { readonly dir: readonly [number, number, number]; readonly up: readonly [number, number, number]; }[]`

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

### populateFallbackLightingInto

- **Kind**: `function`
- **Signature**: `(input: Omit<KernelStandardFrameInput, "objects">, dirOut: [number, number, number], colorOut: [number, number, number, number], ambientOut: [number, number, number, number], fog0Out: [number, number…`

### POST_SCENE_COLOR_HALF_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"post-scene-color-half"`
- **Summary**: Canonical targets extra key for external post-scene half-res linear HDR color.

### POST_SCENE_COLOR_HALF_WGSL

- **Kind**: `const`
- **Signature**: `string`

### PostSceneColorHalfResolution

- **Kind**: `interface`
- **Signature**: `interface PostSceneColorHalfResolution { needsPostHalf; hasPreHalfPostMutation; halfWidth; halfHeight; source; emitTsrHalfOutput; reuseSsrHalf; emitPostSceneColorHalfPass }`

| Member | Required | Type |
|---|---|---|
| `needsPostHalf` | yes | `boolean` |
| `hasPreHalfPostMutation` | yes | `boolean` |
| `halfWidth` | yes | `number` |
| `halfHeight` | yes | `number` |
| `source` | yes | `PostSceneColorHalfSource` |
| `emitTsrHalfOutput` | yes | `boolean` |
| `reuseSsrHalf` | yes | `boolean` |
| `emitPostSceneColorHalfPass` | yes | `boolean` |

### PostSceneColorHalfResolutionInput

- **Kind**: `interface`
- **Signature**: `interface PostSceneColorHalfResolutionInput { outputWidth; outputHeight; internalWidth?; internalHeight?; autoExposureEnabled; autoExposureHalfRes?; bloomEnabled; lensFlareEnabled, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `outputWidth` | yes | `number` |
| `outputHeight` | yes | `number` |
| `internalWidth` | no | `number \| undefined` |
| `internalHeight` | no | `number \| undefined` |
| `autoExposureEnabled` | yes | `boolean` |
| `autoExposureHalfRes` | no | `boolean \| undefined` |
| `bloomEnabled` | yes | `boolean` |
| `lensFlareEnabled` | yes | `boolean` |
| `tsrActive` | yes | `boolean` |
| `tsrUsingCompute` | yes | `boolean` |
| `taaActive` | yes | `boolean` |
| `motionBlurActive` | yes | `boolean` |
| `cameraPostEffectsActive` | yes | `boolean` |
| `hdrOutputEffectsActive` | no | `boolean \| undefined` |
| `ssrHalfAvailable` | yes | `boolean` |
| `ssrHalfWidth` | no | `number \| undefined` |
| `ssrHalfHeight` | no | `number \| undefined` |

### PostSceneColorHalfSource

- **Kind**: `type`
- **Signature**: `type PostSceneColorHalfSource = | 'none' | 'tsr-half-color' | 'ssr-half-color' | 'post-scene-color-half'`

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

### prepareClusterLodFramePlans

- **Kind**: `function`
- **Signature**: `(args: { readonly controller: ClusterLodController; readonly cfg: ResolvedClusterLodConfig; readonly emitDebugMeta: boolean; readonly supportsCompute: boolean; readonly camera: KernelStandardCameraIn…`

### prepareClusterLodRowSliceBindings

- **Kind**: `function`
- **Signature**: `(res: KernelGraphFrameResources, draws: readonly ClusterLodPreparedInstanceDraw[] | undefined, out: BindingSetId[]) => void`

### PreparedClusterLodFrameBundle

- **Kind**: `interface`
- **Signature**: `interface PreparedClusterLodFrameBundle { active; mainPlan; allPlans; shadowPlans; cutChangedObjectIds }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `mainPlan` | yes | `ClusterLodPreparedViewPlan \| undefined` |
| `allPlans` | yes | `readonly ClusterLodPreparedViewPlan[]` |
| `shadowPlans` | yes | `ReadonlyMap<string, ClusterLodPreparedViewPlan>` |
| `cutChangedObjectIds` | yes | `ReadonlySet<number>` |

### PreparedFallbackDepthBatch

- **Kind**: `interface`
- **Signature**: `interface PreparedFallbackDepthBatch { draw; binding; instanceCount; instanced }`

| Member | Required | Type |
|---|---|---|
| `draw` | yes | `KernelUniformFallbackDraw` |
| `binding` | yes | `BindingSetId` |
| `instanceCount` | yes | `number` |
| `instanced` | yes | `boolean` |

### PreparedFallbackOitItem

- **Kind**: `interface`
- **Signature**: `interface PreparedFallbackOitItem { draw; binding; variantFlags? }`

| Member | Required | Type |
|---|---|---|
| `draw` | yes | `KernelUniformFallbackDraw` |
| `binding` | yes | `BindingSetId` |
| `variantFlags` | no | `number \| undefined` |

### PreparedGeometryRoutingPlan

- **Kind**: `interface`
- **Signature**: `interface PreparedGeometryRoutingPlan { active; shaderId; packShaderId; dummyIndexBuffer; draws }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `shaderId` | yes | `ShaderProgramId` |
| `packShaderId` | yes | `ShaderProgramId` |
| `dummyIndexBuffer` | yes | `BufferId` |
| `draws` | yes | `readonly GeometryRoutingDrawCommand[]` |

### PreparedSkinVelocityDrawLike

- **Kind**: `interface`
- **Signature**: `interface PreparedSkinVelocityDrawLike { currJointsBuf; prevJointsBuf; jointCount; moved }`

| Member | Required | Type |
|---|---|---|
| `currJointsBuf` | yes | `BufferId` |
| `prevJointsBuf` | yes | `BufferId` |
| `jointCount` | yes | `number` |
| `moved` | yes | `boolean` |

### PreparedVirtualShadowMapPlan

- **Kind**: `interface`
- **Signature**: `interface PreparedVirtualShadowMapPlan { active; clipmapLevels; tableEntries; uncachedFullReset; cacheMode; debugMode; maxPhysicalPages; maxRasterWindows, … (+31) }`

### PreparedVisibilityRasterDraw

- **Kind**: `interface`
- **Signature**: `interface PreparedVisibilityRasterDraw { drawRowIndex; instanceRow?; binIndex; meshId; vertexStrideBytes; hasSplitStreams; isUint32Index; indexKind, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `drawRowIndex` | yes | `number` |
| `instanceRow` | no | `number \| undefined` |
| `binIndex` | yes | `number` |
| `meshId` | yes | `MeshId` |
| `vertexStrideBytes` | yes | `number` |
| `hasSplitStreams` | yes | `boolean` |
| `isUint32Index` | yes | `boolean` |
| `indexKind` | yes | `0 \| 1 \| 2` |
| `indexCount` | yes | `number` |
| `firstIndex` | yes | `number` |
| `baseVertex` | yes | `number` |
| `firstVertex` | yes | `number` |
| `vertexCount` | yes | `number` |
| `renderStateBits` | yes | `number` |
| `rawIndexBufferId` | no | `BufferId \| undefined` |
| `indirectBuffer` | no | `BufferId \| undefined` |
| `indirectByteOffset` | no | `number \| undefined` |

### PreparedVisibilityShadeCommand

- **Kind**: `interface`
- **Signature**: `interface PreparedVisibilityShadeCommand { binIndex; shaderId; materialId; meshId; rawIndexBufferId?; includeIndexBuffer; frontFace; hdrStorageFormat, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `binIndex` | yes | `number` |
| `shaderId` | yes | `ShaderProgramId` |
| `materialId` | yes | `MaterialId` |
| `meshId` | yes | `MeshId` |
| `rawIndexBufferId` | no | `BufferId \| undefined` |
| `includeIndexBuffer` | yes | `boolean` |
| `frontFace` | yes | `'ccw' \| 'cw'` |
| `hdrStorageFormat` | yes | `CompactShadeHdrStorageFormat` |
| `materialBindings` | yes | `readonly CompactShadeBindingEntry[]` |
| `shadeUniformBytes` | yes | `Uint8Array` |

### PreparedVisibilityViewPlan

- **Kind**: `interface`
- **Signature**: `interface PreparedVisibilityViewPlan { active; diagnostics; rasterMode; shadeMode; viewOriginX; viewOriginY; viewWidth; viewHeight, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `diagnostics` | yes | `VisibilityBufferFrameDiagnostics` |
| `rasterMode` | yes | `VisibilityBufferRasterMode` |
| `shadeMode` | yes | `VisibilityBufferShadeMode` |
| `viewOriginX` | yes | `number` |
| `viewOriginY` | yes | `number` |
| `viewWidth` | yes | `number` |
| `viewHeight` | yes | `number` |
| `rasterDraws` | yes | `readonly PreparedVisibilityRasterDraw[]` |
| `shadeCommands` | yes | `readonly PreparedVisibilityShadeCommand[]` |
| `clearShaderId` | yes | `ShaderProgramId` |
| `countShaderId` | yes | `ShaderProgramId` |
| `reserveShaderId` | yes | `ShaderProgramId` |
| `scatterShaderId` | yes | `ShaderProgramId` |
| `manualRasterShaderId` | yes | `ShaderProgramId` |
| `resolvePrimitiveRasterShader` | yes | `(vertexStrideBytes: number) => ShaderProgramId` |
| `binningUniformBuffer` | yes | `BufferId` |
| `buffers` | yes | `VisibilityBufferInspectionBuffers` |

### prepareFallbackDepthDraws

- **Kind**: `function`
- **Signature**: `(frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, vp: Float32Array | undefined, shadowCasterOnly: boolean, scratchF32: Float32Array, scratchBytes: Uint8Array, outBatches: PreparedF…`

### prepareFallbackOitDrawList

- **Kind**: `function`
- **Signature**: `(frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, draws: readonly KernelUniformFallbackDraw[], shadowDepth?: KernelGraphTextureHandle, spotShadowDepth?: KernelGraphTextureHandle, c…`
- **Summary**: Prepares WebGL2 fallback draw bindings for the `standard-oit-accumulate` pass.

### prepareScene4BglBindings

- **Kind**: `function`
- **Signature**: `(frame: KernelStandardPipelineFrame, res: KernelGraphFrameResources, transparent: boolean, shadowDepth: KernelGraphTextureHandle | undefined, backdropTex: KernelGraphTextureHandle | undefined, contac…`

### PrepareVirtualShadowMapFrameInput

- **Kind**: `interface`
- **Signature**: `interface PrepareVirtualShadowMapFrameInput { options; debugModeOverride?; externalShadowCastersRevision?; supportsCompute; deferredPath; isMsaa; hdrFormat; viewWidth, … (+15) }`

| Member | Required | Type |
|---|---|---|
| `options` | yes | `boolean \| VirtualShadowMapOptions \| undefined` |
| `debugModeOverride` | no | `VirtualShadowMapDebugMode \| undefined` |
| `externalShadowCastersRevision` | no | `number \| undefined` |
| `supportsCompute` | yes | `boolean` |
| `deferredPath` | yes | `boolean` |
| `isMsaa` | yes | `boolean` |
| `hdrFormat` | yes | `GPUTextureFormat` |
| `viewWidth` | yes | `number` |
| `viewHeight` | yes | `number` |
| `camera` | yes | `KernelStandardCameraInput` |
| `lights` | yes | `readonly KernelStandardLightInput[] \| undefined` |
| `shadowLightIdx` | yes | `number` |
| `hasContactShadow` | yes | `boolean` |
| `defaultWhiteTexture` | yes | `TextureId` |
| `defaultMaterialSampler` | yes | `SamplerId` |
| `rowToObjectId` | yes | `ArrayLike<number> \| undefined` |
| `resolveObject` | yes | `(objectId: number) => DirectRowIndirectObjectInfo \| undefined` |
| `meshesById` | yes | `ReadonlyMap<MeshId, CachedMeshRecord>` |
| `materialsByKey` | yes | `ReadonlyMap<KernelResourceKey, CachedMaterialRecord>` |
| `materialsById` | yes | `ReadonlyMap<MaterialId, CachedMaterialRecord>` |
| `materialMetaById` | yes | `ReadonlyMap<MaterialId, DirectRowIndirectMaterialMeta>` |
| `clusterController` | yes | `ClusterLodController` |
| `clusterConfig` | yes | `ResolvedClusterLodConfig` |

### prepareWaveEMaterialInput

- **Kind**: `function`
- **Signature**: `(host: WaveERendererHost, state: WaveERendererState, raw: KernelStandardMaterialInput) => KernelStandardMaterialInput`

### PREPASS_CENTER_DEPTH_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"prepassCenterDepth"`

### PREPASS_DEPTH_PRIMED_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"prepassDepthPrimed"`

### PREPASS_DISABLED_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"prepassDisabled"`

### projectClusterLodSphereCpu

- **Kind**: `function`
- **Signature**: `(localCenter: readonly [number, number, number], localRadius: number, worldMatrix: Float32Array, worldOffset: number, camWorldOrigin: readonly [number, number, number], camWorldForward: readonly [num…`
- **Summary**: Exact Section 05 off-axis perspective sphere projection matching GPU `projectClusterLodSphere`.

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

### quantizeDistSqU16

- **Kind**: `function`
- **Signature**: `(dx: number, dy: number, dz: number) => number`

### queryVisibilityActualLimits

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget, supportsCompute: boolean) => VisibilityBufferActualLimits`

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

### recordPlanarCaptureBackground

- **Kind**: `function`
- **Signature**: `(rec: FrameRecorder, ctx: PlanarCaptureBackgroundContext, input: Omit<KernelStandardFrameInput, "objects">, cap: KernelStandardPlanarCaptureInput, capW: number, capH: number) => "clear" | "load"`

### recordPlanarPrefilterMipPasses

- **Kind**: `function`
- **Signature**: `(rec: FrameRecorder, shaderId: ShaderProgramId, samplerId: SamplerId, desc: PlanarPrefilterMipGenDesc, labelId?: number) => void`
- **Summary**: Records sequential 13-tap Jimenez prefilter downsample passes (`level - 1 -> level`) directly onto a `FrameRecorder` for a mipmapped planar reflection capture texture.

### recordPreviousUnjitteredViewProj

- **Kind**: `function`
- **Signature**: `(dst: Float32Array, camera: { readonly unjitteredViewProj?: Float32Array | undefined; readonly viewProj: Float32Array; }) => void`

### RecoveryReplayTarget

- **Kind**: `interface`
- **Signature**: `interface RecoveryReplayTarget { registerCustomShader; ensureSampler; ensureTexture; ensureMesh; ensureMaterialWithParams; setUiOverlayRgba; setDebugLines }`

| Member | Required | Type |
|---|---|---|
| `registerCustomShader` | yes | `(key: KernelResourceKey, code: SceneShaderSource, options?: KernelStandardCustom…) => Result<unknown, KernelError>` |
| `ensureSampler` | yes | `(key: KernelResourceKey, desc: KernelSamplerDesc) => Result<unknown, KernelError>` |
| `ensureTexture` | yes | `(input: KernelStandardTextureInput) => Result<unknown, KernelError>` |
| `ensureMesh` | yes | `(input: KernelStandardMeshInput) => Result<unknown, KernelError>` |
| `ensureMaterialWithParams` | yes | `(input: KernelStandardMaterialInput, params: Float32Array) => Result<unknown, KernelError>` |
| `setUiOverlayRgba` | yes | `(width: number, height: number, rgbaBytes: Uint8Array, revision?: number) => Result<boolean, KernelError>` |
| `setDebugLines` | yes | `(vertices: Float32Array \| null) => Result<void, KernelError>` |

### REFLECTION_PROBE_TABLE_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `800`
- **Summary**: Byte size of `ReflectionProbeTableUniform`: 16-byte header + 16 * 48-byte probe entries + 16-byte pad.

### RegisteredClusterLodAsset

- **Kind**: `interface`
- **Signature**: `interface RegisteredClusterLodAsset { meshId; generation; tables; sectionCount; materialSlots; fallbackSubmeshes; groupLevelZeroBased; maxLodLevel, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `meshId` | yes | `MeshId` |
| `generation` | yes | `number` |
| `tables` | yes | `ClusterLodAssetTables` |
| `sectionCount` | yes | `number` |
| `materialSlots` | yes | `readonly number[]` |
| `fallbackSubmeshes` | yes | `ValidatedClusterLodMaterialPack['fallbackSubmeshes']` |
| `groupLevelZeroBased` | yes | `boolean` |
| `maxLodLevel` | yes | `number` |
| `outputCapacity` | yes | `number` |
| `staticBufferBytes` | yes | `number` |
| `tierProxy` | no | `ClusterLodAssetTierProxy \| undefined` |
| `hierarchy` | no | `RegisteredClusterLodHierarchyGpu \| undefined` |
| `levelRanges` | yes | `readonly (readonly [number, number])[]` |
| `levelUniformBytes` | yes | `readonly Uint8Array[]` |
| `groupsBuffer` | yes | `BufferId` |
| `clustersBuffer` | yes | `BufferId` |
| `inputsBuffer` | yes | `BufferId` |
| `sourceIndicesBuffer` | yes | `BufferId` |
| `fallbackIndexBuffer` | yes | `BufferId` |

### RegisteredClusterLodHierarchyGpu

- **Kind**: `interface`
- **Signature**: `interface RegisteredClusterLodHierarchyGpu { data; nodesBuffer; leafIdsBuffer; bufferBytes }`

| Member | Required | Type |
|---|---|---|
| `data` | yes | `ClusterLodHierarchyData` |
| `nodesBuffer` | yes | `BufferId` |
| `leafIdsBuffer` | yes | `BufferId` |
| `bufferBytes` | yes | `number` |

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

### RENDER_ENTRY_POINTS

- **Kind**: `const`
- **Signature**: `{ vertexEntryPoint: string; fragmentEntryPoint: string; }`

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

### RENDER_STATE_PASS_VARIANT

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Planner metadata.

### RENDER_STATE_PLANNER_METADATA_MASK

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

### RendererClusterLodState

- **Kind**: `class`
- **Signature**: `class RendererClusterLodState { bindHost(), register(), unregister(), has(), onRemoveMesh(), readGpuCounters(), syncQueues(), prepareFrame() }`

### RendererVirtualShadowMapHost

- **Kind**: `interface`
- **Signature**: `interface RendererVirtualShadowMapHost { objects; sceneSources; meshesById; materials; materialMetaById; clusterController; defaultWhiteTexture; defaultMaterialSampler, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `objects` | yes | `KernelSceneObjects` |
| `sceneSources` | yes | `ReadonlyMap<KernelResourceKey, KernelSceneSource>` |
| `meshesById` | yes | `ReadonlyMap<MeshId, CachedMeshRecord>` |
| `materials` | yes | `ReadonlyMap<KernelResourceKey, CachedMaterialRecord>` |
| `materialMetaById` | yes | `ReadonlyMap<MaterialId, DirectRowIndirectMaterialMeta>` |
| `clusterController` | yes | `ClusterLodController` |
| `defaultWhiteTexture` | yes | `TextureId` |
| `defaultMaterialSampler` | yes | `SamplerId` |
| `getRowToObjectId` | yes | `() => ArrayLike<number> \| undefined` |
| `resolveObject` | yes | `(objectId: number) => DirectRowIndirectObjectInfo \| undefined` |
| `supportsGpu` | yes | `() => boolean` |

### RendererVirtualShadowMapState

- **Kind**: `class`
- **Signature**: `class RendererVirtualShadowMapState { bindHost(), attachSceneSource(), onMaterialUpdated(), onMaterialRecordUpdated(), onMaterialExtraParamsUpdated(), invalidateMaterialIds(), invalidateMaterial(), invalidateTexture() }`

### RenderKernelExecutionTarget

- **Kind**: `interface`
- **Signature**: `interface RenderKernelExecutionTarget { backendKind; assets?; supportsCompute?; supportsScene4Bgl?; prefersSpecializedOpaquePbr?; supportsShaderF16?; hasSceneReflectionBindings?; supportsForwardExtras?, … (+48) }`
- **Summary**: Minimal cross-backend kernel execution surface shared by WebGPU/Dawn and Browser WebGL2 WASM closure (`WasmWgpuRenderKernel`), and Desktop Native (`NativeRenderKernel`).

### RenderObjectId

- **Kind**: `type`
- **Signature**: `type RenderObjectId = number & { readonly __kernelBrand: 'RenderObjectId' }`

### resetSparseRcState

- **Kind**: `function`
- **Signature**: `(state: SparseRcState) => void`

### resetVsmRetainedProjectionState

- **Kind**: `function`
- **Signature**: `(state: VsmRetainedProjectionState) => void`

### resetWaveERendererState

- **Kind**: `function`
- **Signature**: `(state: WaveERendererState) => void`

### resolveAtmosphereSunLightIndex

- **Kind**: `function`
- **Signature**: `(lights: readonly KernelStandardLightInput[] | undefined, explicitIndex?: number | undefined) => number`
- **Summary**: Resolves the atmosphere-selected sun light index in `lights` using the same rule as ECS `Atmosphere` (`castShadow` directional light first, else first directional light).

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
- **Signature**: `(camera: Pick<KernelStandardCameraInput, "near" | "far" | "proj" | "projection">, projOverride?: ArrayLike<number>) => readonly [number, number]`
- **Summary**: Extract camera near/far planes supporting both UE5 Reverse-Z and Standard-Z, perspective and ortho.

### resolveClusterLodConfig

- **Kind**: `function`
- **Signature**: `(opt: boolean | ClusterLodFrameOptions | undefined) => ResolvedClusterLodConfig`

### resolveClusterLodTopologyOverlay

- **Kind**: `function`
- **Signature**: `(clusterLodDebug: boolean | undefined, baseBuilt: { readonly topology: KernelStandardGraphTopology; readonly topoKey: string; }, clusterLodBundle: PreparedClusterLodFrameBundle) => { readonly topolog…`

### resolveCompanionPassList

- **Kind**: `function`
- **Signature**: `(input: StandardMaterialShaderBuildInput, key: StandardMaterialProgramKey, hasDeformVertex: boolean, hasFinishSurface: boolean) => { readonly requiresMaskedPrepass: boolean; readonly companionPasses:…`

### resolveContactShadowLight

- **Kind**: `function`
- **Signature**: `(input: Omit<KernelStandardFrameInput, "objects">) => KernelStandardLightInput | undefined`

### resolveCustomBindingTexIds

- **Kind**: `function`
- **Signature**: `(textures: ReadonlyMap<KernelResourceKey, TextureId>, bindings: KernelStandardMaterialInput["customBindings"]) => readonly (TextureId | undefined)[] | undefined`

### resolveCustomMaterialBindings

- **Kind**: `function`
- **Signature**: `(bindings: readonly KernelStandardMaterialCustomBinding[] | undefined, textures: ReadonlyMap<KernelResourceKey, TextureId>, samplers: ReadonlyMap<KernelResourceKey, SamplerId>, defaultMaterialSampler…`

### ResolvedClusterLodConfig

- **Kind**: `interface`
- **Signature**: `interface ResolvedClusterLodConfig { enabled; targetPixelsPerEdge?; shadowTargetPixelsPerEdge?; maxShadowInstances?; reuseShadowCuts?; overrideProjectedScale?; outputCapacityOverride?; maxBatchByteBudgetOverride?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `targetPixelsPerEdge` | no | `number \| undefined` |
| `shadowTargetPixelsPerEdge` | no | `number \| undefined` |
| `maxShadowInstances` | no | `number \| undefined` |
| `reuseShadowCuts` | no | `boolean \| undefined` |
| `overrideProjectedScale` | no | `number \| undefined` |
| `outputCapacityOverride` | no | `number \| undefined` |
| `maxBatchByteBudgetOverride` | no | `number \| undefined` |
| `tierSafetyMultiplier` | no | `number \| undefined` |
| `motionHistoryMode` | no | `ClusterLodMotionHistoryMode \| undefined` |
| `cpuSelectionMode` | no | `ClusterLodCpuSelectionMode \| undefined` |
| `twoPassOcclusion` | no | `boolean \| undefined` |
| `gpuTraversalMode` | no | `ClusterLodGpuTraversalMode \| undefined` |
| `maxVisibleClustersOverride` | no | `number \| undefined` |

### resolveDefaultSheen

- **Kind**: `function`
- **Signature**: `(input: Pick<KernelSurfaceMaterialInput, "sheen" | "sheenColor">) => number`

### resolveDeferredTemporalTargetFormat

- **Kind**: `function`
- **Signature**: `(hdr: GPUTextureFormat) => GPUTextureFormat`

### ResolvedFrameSolarTransmittance

- **Kind**: `interface`
- **Signature**: `interface ResolvedFrameSolarTransmittance { sunLightIndex; transmittance }`

| Member | Required | Type |
|---|---|---|
| `sunLightIndex` | yes | `number` |
| `transmittance` | yes | `readonly [number, number, number]` |

### resolveDirectOutputConfig

- **Kind**: `function`
- **Signature**: `(input: Omit<KernelStandardFrameInput, "objects">, headless: boolean, outputFormat: GPUTextureFormat) => { readonly outputTextureIds: readonly TextureOrTempId[]; readonly hasExternalOutputTarget: boo…`

### ResolvedMaterialGroup1Plan

- **Kind**: `interface`
- **Signature**: `interface ResolvedMaterialGroup1Plan { uniformCoatDielectric?; tierIndex; activeSlots; customMaterialLayout; kernelCustomMaterialLayout; samplerBindingBySlot; samplerIdentBySlot; textureBindingBySlot, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `uniformCoatDielectric` | no | `boolean` |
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

### ResolvedTsrHistoryColorFormat

- **Kind**: `interface`
- **Signature**: `interface ResolvedTsrHistoryColorFormat { requestedFormat; effectiveFormat; bytesPerPixel; supportsAlpha; policy; fallbackApplied; fallbackReason }`

| Member | Required | Type |
|---|---|---|
| `requestedFormat` | yes | `GPUTextureFormat` |
| `effectiveFormat` | yes | `GPUTextureFormat` |
| `bytesPerPixel` | yes | `4 \| 8` |
| `supportsAlpha` | yes | `boolean` |
| `policy` | yes | `TsrHistoryColorFormatPolicy` |
| `fallbackApplied` | yes | `boolean` |
| `fallbackReason` | yes | `string \| null` |

### ResolvedVsmLevelSelectionPlan

- **Kind**: `interface`
- **Signature**: `interface ResolvedVsmLevelSelectionPlan { nearMaxDistance; middleMaxDistance; baseLodBias; dynamicLodBias; effectiveLodBias; selectionOrigin; distanceMetric; clipToNearLightVp?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `nearMaxDistance` | yes | `number` |
| `middleMaxDistance` | yes | `number` |
| `baseLodBias` | yes | `number` |
| `dynamicLodBias` | yes | `number` |
| `effectiveLodBias` | yes | `number` |
| `selectionOrigin` | yes | `readonly [number, number, number]` |
| `distanceMetric` | yes | `VirtualShadowMapDistanceMetric` |
| `clipToNearLightVp` | no | `boolean \| undefined` |
| `filterMarginTexels` | no | `number \| undefined` |
| `nearValidHalfExtent` | no | `number \| undefined` |

### resolveEffectiveCustomSurfaceVariantFlags

- **Kind**: `function`
- **Signature**: `(spec: KernelUniformFallbackSurfaceSpec | undefined, variantFlags: number) => number`
- **Summary**: Clamps optional SSR/Planar/LTC feature flags so base + optional + custom textures never exceed 16.

### resolveEffectiveShadowTileDim

- **Kind**: `function`
- **Signature**: `(lights: readonly { readonly kind?: string | undefined; readonly castShadow?: boolean | undefined; readonly intensity?: number | undefined; readonly shadowMapSize?: number | undefined; }[], defaultSh…`

### resolveEffectiveSpatialAaQuality

- **Kind**: `function`
- **Signature**: `(updateQuality: TsrHistoryUpdateQuality, requestedSpatialAaQuality: TsrRejectionAntiAliasingQuality) => TsrRejectionAntiAliasingQuality`

### resolveEffectiveTsrHistoryColorFormat

- **Kind**: `function`
- **Signature**: `(params: { readonly requestedHdrFormat: GPUTextureFormat | undefined; readonly useCompute: boolean; readonly supportsAlpha?: boolean | undefined; readonly rg11b10ufloatRenderable?: boolean | undefine…`
- **Summary**: Resolves the reachable TSR history color texture format before allocation: - Alpha preservation (`supportsAlpha: true`) unconditionally requires `rgba16float`.

### resolveEffectiveVsmActiveLevelMasks

- **Kind**: `function`
- **Signature**: `(light: { readonly shadowLayerMask?: number | undefined; readonly shadowCascadeLayerMasks?: readonly number[] | undefined; } | undefined, clipmapLevels: VirtualShadowMapClipmapLevelCount) => VsmActiv…`
- **Summary**: Resolves per-level effective shadow layer masks and their union across active clipmap levels (`[near, outer]` for 2-level or `[near, middle, outer]` for 3-level).

### resolveEffectiveVsmShadowLayerMask

- **Kind**: `function`
- **Signature**: `(light: { readonly shadowLayerMask?: number | undefined; readonly shadowCascadeLayerMasks?: readonly number[] | undefined; } | undefined, levelIndex?: number) => number`

### resolveFallbackSkinUniformSlice

- **Kind**: `function`
- **Signature**: `(res: KernelGraphFrameResources, draw: KernelUniformFallbackDraw, skinScratchBytes: Uint8Array, cache: FallbackSkinSliceCache) => UniformSliceRef | undefined`

### resolveFloat16Filterable

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveForwardOnlyDeferredQueue

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput) => number`

### resolveForwardShadowAdmission

- **Kind**: `function`
- **Signature**: `(input: ForwardShadowAdmissionInput) => ForwardShadowAdmission`
- **Summary**: Authoritative Route A (`forward-directional-shadow`) admission gate matching `9f09ae2490~1:packages/render/src/pipeline/forward-shadow-admission.ts`.

### resolveForwardVisibility

- **Kind**: `function`
- **Signature**: `(t: KernelStandardGraphTopology, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], prepassMode: KernelStandardPrepassMode) => { hasOcclusionRetest: boolean; prepassOcclusionRetes…`

### resolveFrameGroundSolarTransmittance

- **Kind**: `function`
- **Signature**: `(aerial: KernelStandardAtmosphereAerialInput | undefined, lights: readonly KernelStandardLightInput[] | undefined) => ResolvedFrameSolarTransmittance`
- **Summary**: Resolves the single-authority ground-level solar transmittance RGB and atmosphere sun light index for Surface Cache Card Direct and Lumen HWRT Hit Lighting.

### resolveKernelViewHzbMipLimit

- **Kind**: `function`
- **Signature**: `(input: KernelHzbMipBudgetInput) => number | undefined`
- **Summary**: Resolves the explicit `mipLevelLimit` budget for the single shared per-view HZB: - Deferred SSR / Occlusion Culling / Volumetric Fog: `undefined` (full chain) - Forward Inline SSR: `6` - Deferred GTAO

### resolveLensFlareConsumer

- **Kind**: `function`
- **Signature**: `(kind: LensFlareConsumerKind, portable: boolean) => { readonly passName: string; readonly entryPoint: string; readonly glareBinding: 3 | 4; }`

### resolveMaterialGroup1Plan

- **Kind**: `function`
- **Signature**: `(input: StandardMaterialShaderBuildInput, key: StandardMaterialProgramKey) => ResolvedMaterialGroup1Plan`

### resolveMaterialShaderProgram

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, custom: SceneProgram | undefined, shaders: MaterialPrograms, allowNoDiscardOpaque?: boolean, standardParent?: StandardMaterialParent) => { readonly shaderProgramI…`

### resolveMaterialVelocityCullMode

- **Kind**: `function`
- **Signature**: `(mat: MaterialAsset | undefined) => "back" | "front" | "none" | undefined`

### resolveNewMaterialSetup

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, customShaders: ReadonlyMap<KernelResourceKey, SceneProgram & { readonly code?: string | undefined; readonly options?: KernelStandardCustomShaderOptions | undefine…`

### resolveOitWeightFormat

- **Kind**: `function`
- **Signature**: `(r16floatRenderable?: boolean) => OitWeightFormat`
- **Summary**: Resolves the authoritative `oit-weight` render target format: `r16float` when renderable, falling back cleanly to `rgba16float` when `!r16floatRenderable`.

### resolveOutputPremultipliedAlpha

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput, override?: boolean | undefined) => boolean`

### resolvePassLayoutFamilyId

- **Kind**: `function`
- **Signature**: `(stage: StandardMaterialShaderPass) => number`

### resolvePostSceneColorHalfSource

- **Kind**: `function`
- **Signature**: `(input: PostSceneColorHalfResolutionInput) => PostSceneColorHalfResolution`
- **Summary**: Authoritative §2.2 producer priority chain for `post-scene-color-half`: 1.

### resolveR16FloatRenderable

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveRenderScaledExtent

- **Kind**: `function`
- **Signature**: `(surfaceWidth: number, surfaceHeight: number, renderScale: number | undefined, fixedSceneScale?: boolean) => { readonly width: number; readonly height: number; }`
- **Summary**: Derives the aligned DRS internal resolution matching `packages/render/src/pipeline/render-extent.ts` (`AXIS_ALIGNMENT = 8`), so scene color, depth, velocity, DoF, jitter, and TSR share one exact latti

### resolveRg16FloatRenderable

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveRgba16FloatRenderable

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveRoundedScaledExtent

- **Kind**: `function`
- **Signature**: `(renderScale: number | undefined, width: number, height: number, fixedSceneScale?: boolean) => [number, number]`

### resolveSceneFormatShaderOverrides

- **Kind**: `function`
- **Signature**: `(directTargetOutput: boolean, directMergedPass: boolean, sceneFormat: GPUTextureFormat, hdrFormat: GPUTextureFormat, outputFormat: GPUTextureFormat, getShader: (kind: BackgroundFormatShader) => Shade…`

### resolveSkinnedQueueForBase

- **Kind**: `function`
- **Signature**: `(baseQueue: number, transparent: boolean) => number`

### resolveStandardMaterialSlotIndex

- **Kind**: `function`
- **Signature**: `(slot: string | number) => number | undefined`

### resolveStandardMaterialTextureTier

- **Kind**: `function`
- **Signature**: `(textureMask: number, reusesOcclusionFromMR?: boolean) => StandardMaterialTierResolution`

### resolveStandardOutputV2Route

- **Kind**: `function`
- **Signature**: `(topology: KernelStandardGraphTopology, _features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[]) => StandardOutputV2RoutePlan`
- **Summary**: Single-authority route resolver for `standard-output-v2` topology and active render features.

### resolveStandardPrepassPlan

- **Kind**: `function`
- **Signature**: `(t: KernelStandardGraphTopology, features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], flags?: { hasVelocityFeature: boolean; hasTemporalFeature: boolean; hasScreenDepthFeature: bool…`

### resolveStandardSampleCount

- **Kind**: `function`
- **Signature**: `(input: Omit<KernelStandardFrameInput, "objects">, directTargetOutput: boolean, outputColorFormats: readonly GPUTextureFormat[]) => 1 | 4`

### resolveStandardShadowBiases

- **Kind**: `function`
- **Signature**: `(shadowLight: KernelStandardLightInput | undefined, _vp0: Float32Array | undefined) => { readonly shadowBias: number; readonly shadowNormalBias: number; }`

### resolveSupportsCompute

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsCubeArrayDepth

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsDepth32FloatStencil8

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsExtendedLighting

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsForwardExtras

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsRg11b10ufloatRenderable

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsScene4Bgl

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveSupportsStorageTexture

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => boolean`

### resolveTextureUploadConfig

- **Kind**: `function`
- **Signature**: `(input: KernelStandardTextureInput) => { readonly width: number; readonly height: number; readonly format: TextureFormatCode; readonly arrayLayerCount: number; readonly mipLevelCount: number; readonl…`

### resolveTransparentMaterialQueue

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, skinned: boolean) => number`
- **Summary**: Classifies a transparent material into non-overlapping WBOIT sub-queue bands (`3000`/`3250` rigid straight/premul, `3500`/`3750` skinned straight/premul) or sorted non-OIT (`>= 4000`), preserving SLW 

### resolveTsrEffectiveHistoryScale

- **Kind**: `function`
- **Signature**: `(params: { readonly outputWidth: number; readonly outputHeight: number; readonly inputWidth: number; readonly inputHeight: number; readonly requestedHistoryScale: 1 | 2; readonly hdrBpp: number; read…`

### resolveTsrPresetDefaults

- **Kind**: `function`
- **Signature**: `(preset: TsrQualityPreset | undefined) => { readonly historyScale: 1 | 2; readonly historyUpdateQuality: TsrHistoryUpdateQuality; readonly rejectionAntiAliasingQuality: TsrRejectionAntiAliasingQualit…`

### resolveTypedShadowArrayShapes

- **Kind**: `function`
- **Signature**: `(req: TypedShadowArrayShapeRequest) => TypedShadowArrayShapes`
- **Summary**: Resolves exact array layer counts for CSM `2d-array`, Spot `2d-array`, and lazy Point `cube-array`.

### resolveUnfoggedOpaqueQueue

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, customShaders: ReadonlyMap<KernelResourceKey, CachedCustomShaderRecord>) => number`

### resolveUniformPbrFeatureFlags

- **Kind**: `function`
- **Signature**: `(frame: KernelStandardPipelineFrame, transparent: boolean, forwardHzb?: KernelGraphTextureHandle, ssrHistoryRead?: KernelGraphTextureHandle) => number`

### resolveV2AutoExposureCandidate

- **Kind**: `function`
- **Signature**: `(targets: MutableKernelPipelineTargets) => AutoExposureCandidateBinding`

### resolveVirtualShadowMapLevelSelection

- **Kind**: `function`
- **Signature**: `(input: { readonly clipmapLevels: VirtualShadowMapClipmapLevelCount; readonly firstLevelExtent: number; readonly middleLevelExtent: number; readonly outerLevelExtent: number; readonly snapPages: numb…`

### resolveVirtualShadowMapTopologyOverlay

- **Kind**: `function`
- **Signature**: `(baseBuilt: { readonly topology: KernelStandardGraphTopology; readonly topoKey: string; }, vsmPlan: PreparedVirtualShadowMapPlan | undefined) => { readonly topology: KernelStandardGraphTopology; read…`

### resolveVisibilityTriangleIndices

- **Kind**: `function`
- **Signature**: `(slice: VisibilityMeshSlice, triangleInDraw: number, indexWords?: Uint32Array) => readonly [number, number, number] | undefined`
- **Summary**: Resolves and bounds-checks the three vertex indices of `triangleInDraw` on the CPU.

### resolveVsmSingleLevelFootprint

- **Kind**: `function`
- **Signature**: `(input: { readonly clipmapLevels: VirtualShadowMapClipmapLevelCount; readonly coarseSide: number; readonly wantedLevel: VirtualShadowMapLevelId; readonly pageTable: Uint32Array; readonly footprintsBy…`

### resolveWaveEFwdExtraOpts

- **Kind**: `function`
- **Signature**: `(raw: KernelStandardMaterialInput) => Partial<KernelStandardCustomShaderOptions> | undefined`

### resolveWaveETier1CustomBindings

- **Kind**: `function`
- **Signature**: `(input: KernelStandardMaterialInput, plan: ResolvedMaterialGroup1Plan, fallbackTextures: { readonly defaultWhiteTexture: TextureId; readonly defaultFlatNormalTexture: TextureId; readonly defaultLutTe…`

### Result

- **Kind**: `type`
- **Signature**: `type Result = ResultOk<T> | ResultErr<E>`
- **Summary**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### RetainedCustomShader

- **Kind**: `interface`
- **Signature**: `interface RetainedCustomShader { source?; code; options }`

| Member | Required | Type |
|---|---|---|
| `source` | no | `SceneShaderSource` |
| `code` | yes | `string` |
| `options` | yes | `KernelStandardCustomShaderOptions` |

### RetainedMaterial

- **Kind**: `interface`
- **Signature**: `interface RetainedMaterial { input; params }`

| Member | Required | Type |
|---|---|---|
| `input` | yes | `KernelStandardMaterialInput` |
| `params` | yes | `Float32Array` |

### RetainedUiOverlay

- **Kind**: `interface`
- **Signature**: `interface RetainedUiOverlay { width; height; rgbaBytes; revision }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `rgbaBytes` | yes | `Uint8Array` |
| `revision` | yes | `number` |

### retireCustomPassQueuesFromState

- **Kind**: `function`
- **Signature**: `(state: CustomQueueTableState, key: KernelResourceKey, compiledId: ShaderProgramId | undefined) => void`

### runStandardFrameCulls

- **Kind**: `function`
- **Signature**: `(target: StandardCullTarget, supportsScene4Bgl: boolean, renderShadowPass: boolean, cascadeCount: number, cascadeVps: readonly Float32Array[], cascadeCamPositions: readonly (readonly [number, number,…`

### samplerDescDigestKey

- **Kind**: `function`
- **Signature**: `(s: KernelSamplerDesc) => string`

### SamplerId

- **Kind**: `type`
- **Signature**: `type SamplerId = number & { readonly __kernelBrand: 'SamplerId' }`

### sanitizeDofDepthRange

- **Kind**: `function`
- **Signature**: `(near: number, far: number) => readonly [number, number]`
- **Summary**: Sanitizes camera `[near, far]` for Reverse-Z `linearDepth()` in `depth-of-field.wgsl` (including infinite Reverse-Z projections where `far` is `Infinity`, `<= near`, or so large that `Math.fround(near

### sanitizeWaveEExtendedMaps

- **Kind**: `function`
- **Signature**: `(raw: KernelStandardMaterialInput, splitStreams: boolean) => KernelStandardMaterialInput["extendedMaps"]`

### ScDirectBudgets

- **Kind**: `interface`
- **Signature**: `interface ScDirectBudgets { atlasSize; atlasTilesPerAxis; maxUpdateTiles; maxCardTiles; maxLightTiles; maxShadowTraces; maxRadUpdateTiles; maxRadTiles }`

| Member | Required | Type |
|---|---|---|
| `atlasSize` | yes | `number` |
| `atlasTilesPerAxis` | yes | `number` |
| `maxUpdateTiles` | yes | `number` |
| `maxCardTiles` | yes | `number` |
| `maxLightTiles` | yes | `number` |
| `maxShadowTraces` | yes | `number` |
| `maxRadUpdateTiles` | yes | `number` |
| `maxRadTiles` | yes | `number` |

### ScDirectGraphHandles

- **Kind**: `type`
- **Signature**: `type ScDirectGraphHandles = Readonly<Record<ScDirectBufferKey, KernelGraphBufferHandle>>`

### ScDirectPassContext

- **Kind**: `interface`
- **Signature**: `interface ScDirectPassContext { name; sc; h; linearSampler; atmoIblCube?; getLumenUbo; isActive; isRadiosityActive, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `sc` | yes | `ScDirectResources` |
| `h` | yes | `ScDirectGraphHandles` |
| `linearSampler` | yes | `SamplerId` |
| `atmoIblCube` | no | `KernelGraphTextureHandle \| undefined` |
| `getLumenUbo` | yes | `() => { readonly offset: number; readonly length: number }` |
| `isActive` | yes | `() => boolean` |
| `isRadiosityActive` | yes | `() => boolean` |
| `getFrameIndex` | yes | `() => number` |
| `getSolarTransmittance` | no | `() => readonly [number, number, number]` |
| `getSunLightIndex` | no | `() => number` |
| `getGlobalLightingEpoch` | no | `() => number` |
| `getLocalChangeScFrame` | no | `() => number` |
| `getLocalRadSweepScFrame` | no | `() => number` |
| `getLocalDirtySphere` | no | `() => readonly [number, number, number, number]` |
| `ensureAtlas` | yes | `() => void` |

### ScDirectResources

- **Kind**: `interface`
- **Signature**: `interface ScDirectResources { shaders; bufs; budgets; uboF32; uboU32; uboBytes; radUboF32; radUboU32, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `shaders` | yes | `ScDirectShaders` |
| `bufs` | yes | `Record<ScDirectBufferKey, BufferId \| 0>` |
| `budgets` | yes | `ScDirectBudgets` |
| `uboF32` | yes | `Float32Array` |
| `uboU32` | yes | `Uint32Array` |
| `uboBytes` | yes | `Uint8Array` |
| `radUboF32` | yes | `Float32Array` |
| `radUboU32` | yes | `Uint32Array` |
| `radUboBytes` | yes | `Uint8Array` |

### ScDirectShaders

- **Kind**: `type`
- **Signature**: `type ScDirectShaders = Readonly<Record<ScDirectShaderKey, ShaderProgramId>>`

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

### sceneObjectFlags

- **Kind**: `function`
- **Signature**: `(obj: KernelSceneObjectInput, transparent: boolean, masked: boolean, castShadow: boolean, isStatic?: boolean) => number`

### SceneObjectRecord

- **Kind**: `type`
- **Signature**: `type SceneObjectRecord = { -readonly [K in Exclude< keyof Required<UpsertObjectInput>, 'submeshCount' >]: Required<UpsertObjectInput>[K]; } & KernelSceneMatrixSlot<Float32Array> & { entityId: number;…`

### SceneShaderSource

- **Kind**: `type`
- **Signature**: `type SceneShaderSource = string | { readonly forwardBody: string }`

### SceneTransformRow

- **Kind**: `interface`
- **Signature**: `interface SceneTransformRow { objectId; world; offset }`

| Member | Required | Type |
|---|---|---|
| `objectId` | yes | `RenderObjectId` |
| `world` | yes | `T` |
| `offset` | yes | `number` |

### SceneVelocityCustomSurfaceSpec

- **Kind**: `interface`
- **Signature**: `interface SceneVelocityCustomSurfaceSpec { key; code; vertexBuf?; extraParams }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `code` | yes | `string` |
| `vertexBuf` | no | `BufferId \| undefined` |
| `extraParams` | yes | `Float32Array` |

### SceneVelocityDrawItem

- **Kind**: `interface`
- **Signature**: `interface SceneVelocityDrawItem { objectId?; meshId?; vertexBuf?; vertexStrideBytes?; vertexCount; indexBuf; indexCount; firstIndex?, … (+29) }`

### SceneVelocityKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface SceneVelocityKernelFeatureHandle { feature; setDraws; setActive; isActive; setEmitCoverage; setEmitMaterialClassification; emitsMaterialClassification; hasUnclassifiedMaterialDraws, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `setDraws` | yes | `(draws: readonly SceneVelocityDrawItem[], useIndirect?: boolean) => void` |
| `setActive` | yes | `(active: boolean) => boolean` |
| `isActive` | yes | `() => boolean` |
| `setEmitCoverage` | yes | `(emit: boolean) => boolean` |
| `setEmitMaterialClassification` | yes | `(emit: boolean) => boolean` |
| `emitsMaterialClassification` | yes | `() => boolean` |
| `hasUnclassifiedMaterialDraws` | yes | `() => boolean` |
| `setEmitDepthVelocity` | yes | `(emit: boolean) => boolean` |
| `emitsDepthVelocity` | yes | `() => boolean` |
| `hasReactiveDraws` | yes | `() => boolean` |
| `resetHistory` | yes | `() => void` |
| `getVelocityViewBytes` | yes | `() => Uint8Array` |
| `getVelocityTextureId` | yes | `() => TextureId \| undefined` |
| `isHistoryValid` | yes | `() => boolean` |
| `dispose` | yes | `() => void` |

### SceneVelocityKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface SceneVelocityKernelFeatureOptions { supportsCompute? }`

| Member | Required | Type |
|---|---|---|
| `supportsCompute` | no | `boolean \| undefined` |

### SceneVelocityMaterialDrawProps

- **Kind**: `interface`
- **Signature**: `interface SceneVelocityMaterialDrawProps { reactive; hasPixelAnimation; materialClass; forwardOnlyInDeferred; alphaCutoff?; baseColorAlpha?; alphaMaskTextureId?; alphaMaskSamplerId?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `reactive` | yes | `number` |
| `hasPixelAnimation` | yes | `boolean` |
| `materialClass` | yes | `number` |
| `forwardOnlyInDeferred` | yes | `boolean` |
| `alphaCutoff` | no | `number \| undefined` |
| `baseColorAlpha` | no | `number \| undefined` |
| `alphaMaskTextureId` | no | `TextureId \| undefined` |
| `alphaMaskSamplerId` | no | `SamplerId \| undefined` |
| `alphaTextureChannel` | no | `0 \| 1 \| 2 \| 3 \| undefined` |
| `uvTransform` | no | `readonly [number, number, number, number, number, number] \| undefined` |
| `flipY` | no | `boolean \| undefined` |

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

### selectTsrResurrectionRollingFrame

- **Kind**: `function`
- **Signature**: `(params: { readonly enabled: boolean; readonly reset: boolean; readonly skipTemporal: boolean; readonly interval: number; readonly accumulatedFrameCount: number; readonly lastFrameRollingIndex: numbe…`
- **Summary**: Selects the resurrection source slot and current-frame persistent store slot using the 2-persistent-slot rolling sequence: - Period P = clamp(interval | 1, 1, 1024), RollingIndexCount = 2 * P (62 for 

### selectVirtualShadowMapClipmapLevel

- **Kind**: `function`
- **Signature**: `(receiverWorldPos: readonly [number, number, number], plan: Pick<ResolvedVsmLevelSelectionPlan, "nearMaxDistance" | "middleMaxDistance" | "selectionOrigin" | "distanceMetric" | "clipToNearLightVp" | …`

### selectVisibleFallbackDraws

- **Kind**: `function`
- **Signature**: `(draws: readonly KernelUniformFallbackDraw[], camera: KernelStandardCameraInput, visible: KernelUniformFallbackDraw[], transparent: KernelUniformFallbackDraw[]) => void`

### setWaterAdvancedSceneExclusions

- **Kind**: `function`
- **Signature**: `(assets: KernelAssetApi, exclusions: readonly WaterAdvancedExclusionVolume[]) => void`
- **Summary**: Publishes world `WaterExclusionVolume` OBBs for an asset device context (zero-copy WeakMap).

### ShaderProgramId

- **Kind**: `type`
- **Signature**: `type ShaderProgramId = number & { readonly __kernelBrand: 'ShaderProgramId' }`

### shadingRangeToCode

- **Kind**: `function`
- **Signature**: `(range: TsrThinGeometryShadingRange) => 0 | 1 | 2 | 3`

### ShadowAtlasLayout

- **Kind**: `interface`
- **Signature**: `interface ShadowAtlasLayout { cols; rows; tileDim; width; height }`

| Member | Required | Type |
|---|---|---|
| `cols` | yes | `number` |
| `rows` | yes | `number` |
| `tileDim` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |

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

### shadowMatricesEqual

- **Kind**: `function`
- **Signature**: `(prev: readonly Float32Array[], next: readonly Float32Array[], cascadeCount: number) => boolean`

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

### ShadowViewsClusterLodInput

- **Kind**: `interface`
- **Signature**: `interface ShadowViewsClusterLodInput { renderShadowPass; dirCascadeCount; csmDirtyLayerMask; shadowStaticDirtySlotMask; shadowUseStaticLayer?; csmTileDim; spotShadows; spotShadowSlots, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `renderShadowPass` | yes | `boolean` |
| `dirCascadeCount` | yes | `number` |
| `csmDirtyLayerMask` | yes | `number` |
| `shadowStaticDirtySlotMask` | yes | `number` |
| `shadowUseStaticLayer` | no | `boolean \| undefined` |
| `csmTileDim` | yes | `number` |
| `spotShadows` | yes | `readonly KernelStandardSpotShadowState[]` |
| `spotShadowSlots` | yes | `readonly { readonly lightIndex: number; readonly slot: number }[]` |
| `spotDirtyLayerMask` | yes | `number` |
| `spotTileDim` | yes | `number` |
| `pointShadows` | yes | `readonly KernelStandardPointShadowState[]` |
| `pointDirtyLayerMask` | yes | `number` |
| `pointTileDim` | yes | `number` |
| `cascadeVps` | yes | `readonly Float32Array[]` |
| `cascadeCullVps` | no | `readonly Float32Array[] \| undefined` |
| `cascadeCamPositions` | yes | `readonly (readonly [number, number, number])[]` |
| `cascadeLayerMasks` | no | `ArrayLike<number> \| undefined` |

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

### SharedViewHzbResult

- **Kind**: `type`
- **Signature**: `type SharedViewHzbResult = KernelDepthPyramidGraphOutput`

### shouldPreservePreOpaqueAtmosphereSky

- **Kind**: `function`
- **Signature**: `(features: readonly KernelRenderFeature<KernelStandardPipelineFrame>[], targets: MutableKernelPipelineTargets) => boolean`
- **Summary**: Returns `true` when an active pre-opaque `atmosphere-background` pass already painted the sky into `sceneColor`, so `main` / `g-buffer` MUST use `loadOp: 'load'` (`R4-P0-8`).

### shouldSynthesizeWaveETier1

- **Kind**: `function`
- **Signature**: `(supportsScene4Bgl: boolean, splitStreams: boolean, input: KernelStandardMaterialInput) => boolean`

### simulateVsm1dCrossPageProbe

- **Kind**: `function`
- **Signature**: `(faults?: Vsm1dProbeFaultOptions) => Vsm1dProbeResult`

### SINGLE_LAYER_MEDIUM_TRANSPARENT_QUEUE

- **Kind**: `const`
- **Signature**: `4003`

### SKIN_UNIFORM_TASK_BYTE_LENGTH

- **Kind**: `const`
- **Signature**: `number`

### SKIN_UNIFORM_TASK_MAX_JOINTS

- **Kind**: `const`
- **Signature**: `255`
- **Summary**: Authoritative WebGL2 `SkinUniformTask` UBO layout (`255 * 64 + 16 = 16,336 B <= 16 KiB`).

### skinnedVertexLayout

- **Kind**: `function`
- **Signature**: `() => readonly GPUVertexBufferLayout[]`

### SlabSkinJointBindingInput

- **Kind**: `interface`
- **Signature**: `interface SlabSkinJointBindingInput { boneTransformSlot; rootInvSlot; dstJointIndex; invBindMatrix }`

| Member | Required | Type |
|---|---|---|
| `boneTransformSlot` | yes | `number` |
| `rootInvSlot` | yes | `number` |
| `dstJointIndex` | yes | `number` |
| `invBindMatrix` | yes | `ArrayLike<number>` |

### SlotLookupError

- **Kind**: `type`
- **Signature**: `type SlotLookupError = 'invalid' | 'stale' | 'destroyed' | 'capacity'`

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

### SparseRcBuffers

- **Kind**: `type`
- **Signature**: `type SparseRcBuffers = Readonly<Record<RcBufferKey, BufferId>>`

### SparseRcGraphHandles

- **Kind**: `interface`
- **Signature**: `interface SparseRcGraphHandles { ubo; indirCurr; indirPrev; freeList; ctrl; meta; traceList; indirectArgs, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `ubo` | yes | `KernelGraphBufferHandle` |
| `indirCurr` | yes | `KernelGraphBufferHandle` |
| `indirPrev` | yes | `KernelGraphBufferHandle` |
| `freeList` | yes | `KernelGraphBufferHandle` |
| `ctrl` | yes | `KernelGraphBufferHandle` |
| `meta` | yes | `KernelGraphBufferHandle` |
| `traceList` | yes | `KernelGraphBufferHandle` |
| `indirectArgs` | yes | `KernelGraphBufferHandle` |
| `stats` | yes | `KernelGraphBufferHandle` |
| `rawRad` | yes | `KernelGraphTextureHandle` |
| `tempRad` | yes | `KernelGraphTextureHandle` |
| `finalRad` | yes | `KernelGraphTextureHandle` |
| `finalIrr` | yes | `KernelGraphTextureHandle` |
| `occ` | yes | `KernelGraphTextureHandle` |

### SparseRcPassContext

- **Kind**: `interface`
- **Signature**: `interface SparseRcPassContext { name; rc; h; depthView; gbufNormal; linearSampler; atmoIblCube?; scDoneDep?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `rc` | yes | `SparseRcResources` |
| `h` | yes | `SparseRcGraphHandles` |
| `depthView` | yes | `KernelGraphTextureViewHandle` |
| `gbufNormal` | yes | `KernelGraphTextureHandle` |
| `linearSampler` | yes | `SamplerId` |
| `atmoIblCube` | no | `KernelGraphTextureHandle \| undefined` |
| `scDoneDep` | no | `KernelGraphBufferHandle \| undefined` |
| `getLumenUbo` | yes | `() => { readonly offset: number; readonly length: number }` |
| `getProbeGrid` | yes | `() => { readonly w: number; readonly h: number }` |
| `isActive` | no | `(() => boolean) \| undefined` |

### SparseRcResources

- **Kind**: `interface`
- **Signature**: `interface SparseRcResources { shaders; buffers; textures; state }`

| Member | Required | Type |
|---|---|---|
| `shaders` | yes | `SparseRcShaders` |
| `buffers` | yes | `SparseRcBuffers` |
| `textures` | yes | `SparseRcTextures` |
| `state` | yes | `SparseRcState` |

### SparseRcShaders

- **Kind**: `type`
- **Signature**: `type SparseRcShaders = Readonly<Record<RcShaderKey, ShaderProgramId>>`

### SparseRcState

- **Kind**: `interface`
- **Signature**: `interface SparseRcState { maxProbes; traceBudget; framesToKeep; rcFrameNumber; needsClear; indirFlip; hasPrevOrigins; frameCompleted, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `maxProbes` | yes | `number` |
| `traceBudget` | yes | `number` |
| `framesToKeep` | yes | `number` |
| `rcFrameNumber` | yes | `number` |
| `needsClear` | yes | `boolean` |
| `indirFlip` | yes | `0 \| 1` |
| `hasPrevOrigins` | yes | `boolean` |
| `frameCompleted` | yes | `boolean` |
| `origins` | yes | `[ [number, number, number], [number, number, number], [number, number, number], [number, number, nu…` |
| `prevOrigins` | yes | `[ [number, number, number], [number, number, number], [number, number, number], [number, number, nu…` |
| `uboF32` | yes | `Float32Array` |
| `uboU32` | yes | `Uint32Array` |
| `uboBytes` | yes | `Uint8Array` |

### SparseRcTextures

- **Kind**: `type`
- **Signature**: `type SparseRcTextures = Readonly<Record<RcTextureKey, TextureId>>`

### spatialAaQualityToIterations

- **Kind**: `function`
- **Signature**: `(quality: TsrRejectionAntiAliasingQuality) => 0 | 3 | 8`

### SPOT_SHADOW_ATLAS_RECT_FLOAT_OFFSET

- **Kind**: `const`
- **Signature**: `324`

### SPOT_SHADOW_LIGHTS_FLOAT_OFFSET

- **Kind**: `const`
- **Signature**: `188`

### SPOT_SHADOW_VP_FLOAT_OFFSET

- **Kind**: `const`
- **Signature**: `196`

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

### SSR_COMPACT_TRACE_MATERIAL_BINDING

- **Kind**: `const`
- **Signature**: `14`

### SSR_COMPOSE_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_COMPOSE_FRAGMENT_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_COMPOSE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_FRAGMENT_COMPOSE_MIP_COUNT_BINDING

- **Kind**: `const`
- **Signature**: `6`

### SSR_REFLECTION_MIP_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_SECONDARY_REACTIVITY_ALIAS_KEY

- **Kind**: `const`
- **Signature**: `"ssrSecondaryReactivity"`
- **Summary**: Alias targets extra key for SSR secondary reactivity consumed by Wave C TSR/TAA.

### SSR_SECONDARY_REACTIVITY_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"secondary-reactivity"`

### SSR_TEMPORAL_COMPACT_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_TEMPORAL_FRAGMENT_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_TEMPORAL_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_TRACE_COMPACT_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_TRACE_FRAGMENT_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_TRACE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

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

### STAGE_VERTEX

- **Kind**: `const`
- **Signature**: `1`

### STANDARD_ENCODE_PASS_NAME

- **Kind**: `const`
- **Signature**: `"standard-encode"`

### STANDARD_FINAL_PASS_NAME

- **Kind**: `const`
- **Signature**: `"standard-final"`

### STANDARD_GBUFFER_COMPACT_PIPELINE_CONSTANTS

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly 64003: 2; }>`
- **Summary**: Compact Default GBuffer (`standard-gbuffer/4`) `@id(64003) standardSceneNormalLayout = 2u`.

### STANDARD_GBUFFER_V2_PIPELINE_CONSTANTS

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly 64003: 1; }>`
- **Summary**: Full GBuffer (`standard-gbuffer/2`) `@id(64003) standardSceneNormalLayout = 1u`.

### STANDARD_GRADE_OUTPUT_TARGET

- **Kind**: `const`
- **Signature**: `"standard-grade-output"`

### STANDARD_GRADE_PASS_NAME

- **Kind**: `const`
- **Signature**: `"standard-grade"`

### STANDARD_LDR_LINEAR_TARGET

- **Kind**: `const`
- **Signature**: `"standard-ldr-linear"`

### STANDARD_MATERIAL_CORE_TIER0_MASK

- **Kind**: `const`
- **Signature**: `31`

### STANDARD_MATERIAL_TEXTURE_SLOTS

- **Kind**: `const`
- **Signature**: `readonly ["baseColorTexture", "normalTexture", "metallicRoughnessTexture", "emissiveTexture", "occlusionTexture", "metallicTexture", "roughnessTexture", "alphaTexture", "bumpTexture", "displacementTe…`

### STANDARD_OUTPUT_V2_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `number`

### STANDARD_SHADOW_CSM_STATIC_TARGET

- **Kind**: `const`
- **Signature**: `"standard-shadow-csm-static"`

### STANDARD_SHADOW_CSM_TARGET

- **Kind**: `const`
- **Signature**: `"standard-shadow-csm"`

### STANDARD_SHADOW_POINT_TARGET

- **Kind**: `const`
- **Signature**: `"standard-shadow-point"`

### STANDARD_SHADOW_SPOT_TARGET

- **Kind**: `const`
- **Signature**: `"standard-shadow-spot"`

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

### StandardForwardScreenRuntimeDeps

- **Kind**: `interface`
- **Signature**: `interface StandardForwardScreenRuntimeDeps { depthPyramidShaders?; forwardRouteAShaders?; forwardRouteBShaders?; hdrpAoShaders?; opaqueFogShaders?; projectedDecalHandle?; capsuleShadowProducer?; screenToShadowPacker?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `depthPyramidShaders` | no | `KernelDepthPyramidShaders \| undefined` |
| `forwardRouteAShaders` | no | `ForwardDirectionalShadowRouteAShaders \| undefined` |
| `forwardRouteBShaders` | no | `ForwardScreenDataShaders \| undefined` |
| `hdrpAoShaders` | no | `KernelHdrpAoShaders \| undefined` |
| `opaqueFogShaders` | no | `OpaqueFogShaderCache \| undefined` |
| `projectedDecalHandle` | no | `ProjectedDecalKernelFeatureHandle \| undefined` |
| `capsuleShadowProducer` | no | `CapsuleShadowRouteBProducer \| undefined` |
| `screenToShadowPacker` | no | `ScreenToShadowPacker \| undefined` |
| `defaultShadowSampler` | no | `SamplerId \| undefined` |

### StandardGBufferTargets

- **Kind**: `interface`
- **Signature**: `interface StandardGBufferTargets { normal; diffuse; metalRough; roughness; depth }`

| Member | Required | Type |
|---|---|---|
| `normal` | yes | `KernelGraphTextureHandle` |
| `diffuse` | yes | `KernelGraphTextureHandle` |
| `metalRough` | yes | `KernelGraphTextureHandle` |
| `roughness` | yes | `KernelGraphTextureHandle` |
| `depth` | yes | `KernelGraphTextureHandle` |

### StandardGraphTargets

- **Kind**: `interface`
- **Signature**: `interface StandardGraphTargets { hdrColor; msaaColor; sceneColorTargets; resolveColorTargets; mainDepth; externalDepth; shadowDepth; staticShadowDepth, … (+26) }`

### StandardMaterialLayout

- **Kind**: `interface`
- **Signature**: `interface StandardMaterialLayout { textureMask; boundTextureMask }`
- **Summary**: Serializable part of a Standard parent.

| Member | Required | Type |
|---|---|---|
| `textureMask` | yes | `number` |
| `boundTextureMask` | yes | `number` |

### StandardMaterialParent

- **Kind**: `interface`
- **Signature**: `interface StandardMaterialParent { layout; sceneProgram; uniformProgram }`
- **Summary**: One static five-slot definition per renderer.

| Member | Required | Type |
|---|---|---|
| `layout` | yes | `StandardMaterialLayout` |
| `sceneProgram` | yes | `( input: KernelStandardMaterialInput, noDiscard: boolean, standardOnly: boolean, ) => RegisteredPro…` |
| `uniformProgram` | yes | `( kind: UniformPbrVariantKind, flags: number, depth?: KernelDepthStencilDesc, filter?: number, stan…` |

### StandardMaterialProgramKey

- **Kind**: `interface`
- **Signature**: `interface StandardMaterialProgramKey { specularAa?; mobileBrdf?; flatShading?; pass?; shadingModel; tier; tierIndex?; textureMask, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `specularAa` | no | `boolean \| undefined` |
| `mobileBrdf` | no | `boolean \| undefined` |
| `flatShading` | no | `boolean \| undefined` |
| `pass` | no | `string \| undefined` |
| `shadingModel` | yes | `KernelShadingModel` |
| `tier` | yes | `StandardMaterialTier` |
| `tierIndex` | no | `0 \| 1 \| undefined` |
| `textureMask` | yes | `number` |
| `lobeFlags` | yes | `number` |
| `layerBits` | yes | `number` |
| `featureBits` | no | `number \| undefined` |
| `alphaMode` | yes | `'opaque' \| 'mask' \| 'hash' \| 'blend'` |
| `opaqueForwardOutput` | no | `true` |
| `skinned` | yes | `boolean` |
| `hasVertexColor` | yes | `boolean` |
| `tangentFrame32` | yes | `boolean` |
| `uvPairCount` | yes | `1 \| 2 \| 3 \| 4` |
| `maxUvChannel` | no | `number \| undefined` |
| `uvChannelMask` | no | `number \| undefined` |
| `localClipPlaneCount` | yes | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` |

### StandardMaterialShaderBuildInput

- **Kind**: `interface`
- **Signature**: `interface StandardMaterialShaderBuildInput { specularAa?; mobileBrdf?; flatShading?; pass?; shadingModel?; forwardOnlyInDeferred?; extendedMapSlots?; extendedMaps?, … (+52) }`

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

### StandardOutputStage

- **Kind**: `const`
- **Signature**: `{ readonly temporal: number; readonly bloom: number; readonly depthOfField: number; readonly lensFlare: number; readonly barrelDistortion: number; readonly fxaa: number; readonly autoExposure: number…`

### StandardOutputV2ParamsPolicy

- **Kind**: `interface`
- **Signature**: `interface StandardOutputV2ParamsPolicy { bloomIntensity; tonemapCode; oneOverPreExposure?; outputGamut?; linearGrade?; ditherPolicy?; finishInGrade?; premultipliedAlpha?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `bloomIntensity` | yes | `0 \| 1 \| 'camera'` |
| `tonemapCode` | yes | `number` |
| `oneOverPreExposure` | no | `number \| undefined` |
| `outputGamut` | no | `0 \| 1 \| 'srgb' \| 'display-p3' \| undefined` |
| `linearGrade` | no | `boolean \| undefined` |
| `ditherPolicy` | no | `0 \| 1 \| 2 \| undefined` |
| `finishInGrade` | no | `boolean \| undefined` |
| `premultipliedAlpha` | no | `boolean \| undefined` |
| `lutStrength` | no | `number \| undefined` |
| `sharpen` | no | `number \| undefined` |
| `sampleTimeSeconds` | no | `number \| undefined` |

### StandardOutputV2ParamsScratch

- **Kind**: `interface`
- **Signature**: `interface StandardOutputV2ParamsScratch { bytes; f32; u32 }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |
| `f32` | yes | `Float32Array` |
| `u32` | yes | `Uint32Array` |

### StandardOutputV2PhaseResult

- **Kind**: `interface`
- **Signature**: `interface StandardOutputV2PhaseResult { route; remainingPostFeatures; debugLinesHandled }`

| Member | Required | Type |
|---|---|---|
| `route` | yes | `StandardOutputV2RoutePlan` |
| `remainingPostFeatures` | yes | `readonly KernelRenderFeature<KernelStandardPipelineFrame>[]` |
| `debugLinesHandled` | yes | `boolean` |

### StandardOutputV2RouteCase

- **Kind**: `type`
- **Signature**: `type StandardOutputV2RouteCase = 'direct-grade' | 'grade-final-fxaa' | 'linear-ldr-seam'`

### StandardOutputV2RouteInput

- **Kind**: `interface`
- **Signature**: `interface StandardOutputV2RouteInput { spatialUpscale?; hasLdrReadback?; barrelDistortion?; fxaa?; hasBloom?; hasLensFlare?; hasColorLut?; outputDither?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `spatialUpscale` | no | `boolean` |
| `hasLdrReadback` | no | `boolean \| undefined` |
| `barrelDistortion` | no | `boolean \| undefined` |
| `fxaa` | no | `boolean \| undefined` |
| `hasBloom` | no | `boolean \| undefined` |
| `hasLensFlare` | no | `boolean \| undefined` |
| `hasColorLut` | no | `boolean \| undefined` |
| `outputDither` | no | `boolean \| undefined` |
| `surfaceFormat` | no | `GPUTextureFormat \| undefined` |
| `rgba16floatRenderable` | no | `boolean \| undefined` |
| `postProcessing` | no | `boolean \| undefined` |

### StandardOutputV2RoutePlan

- **Kind**: `interface`
- **Signature**: `interface StandardOutputV2RoutePlan { caseKind; needsLinearLdrSeam; usesFxaa; compactFxaaIntermediate; linearGrade; finishInGrade; ditherPolicy; gradeEntryPoint, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `caseKind` | yes | `StandardOutputV2RouteCase` |
| `needsLinearLdrSeam` | yes | `boolean` |
| `usesFxaa` | yes | `boolean` |
| `compactFxaaIntermediate` | yes | `boolean` |
| `linearGrade` | yes | `boolean` |
| `finishInGrade` | yes | `boolean` |
| `ditherPolicy` | yes | `0 \| 1 \| 2` |
| `gradeEntryPoint` | yes | `StandardOutputV2EntryPoint` |
| `gradeTargetKind` | yes | `'surface' \| 'fxaa-intermediate' \| 'linear-ldr-seam'` |
| `linearSeamFormat` | yes | `GPUTextureFormat \| undefined` |
| `fxaaIntermediateFormat` | yes | `GPUTextureFormat \| undefined` |
| `encodePassName` | yes | `'standard-encode' \| undefined` |
| `encodeEntryPoint` | yes | `'fs_encode' \| undefined` |
| `encodeTargetKind` | yes | `'surface' \| 'fxaa-intermediate' \| undefined` |
| `finalPassName` | yes | `'standard-final' \| undefined` |
| `finalEntryPoint` | yes | `'fs_final_fxaa' \| 'fs_spatial_finish' \| undefined` |
| `passNames` | yes | `readonly string[]` |

### StandardRendererPassHost

- **Kind**: `interface`
- **Signature**: `interface StandardRendererPassHost { kernel; assets; supportsScene4Bgl; supportsSplitVertexStreams?; supportsCompute; supportsForwardExtras; supportsExtendedLighting; supportsCubeArrayDepth, … (+53) }`

### StandardResourceCapabilities

- **Kind**: `interface`
- **Signature**: `interface StandardResourceCapabilities { specializeOpaquePbr?; shaderF16?; supportsCubeArrayDepth?; float16Filterable?; r16floatRenderable?; rg16floatRenderable?; rgba16floatRenderable?; supportsStorageTexture? }`

| Member | Required | Type |
|---|---|---|
| `specializeOpaquePbr` | no | `boolean \| undefined` |
| `shaderF16` | no | `boolean \| undefined` |
| `supportsCubeArrayDepth` | no | `boolean \| undefined` |
| `float16Filterable` | no | `boolean \| undefined` |
| `r16floatRenderable` | no | `boolean \| undefined` |
| `rg16floatRenderable` | no | `boolean \| undefined` |
| `rgba16floatRenderable` | no | `boolean \| undefined` |
| `supportsStorageTexture` | no | `boolean \| undefined` |

### StandardResources

- **Kind**: `type`
- **Signature**: `type StandardResources = ReturnType<typeof standardPrograms> & { readonly postSampler: SamplerId; readonly defaultMaterialSampler: SamplerId; readonly defaultShadowSampler: SamplerId; readonly defaul…`

### standardReusesOcclusionFromMR

- **Kind**: `function`
- **Signature**: `(candidate: OrmReuseCandidate) => boolean`

### standardVertexLayout

- **Kind**: `function`
- **Signature**: `() => readonly GPUVertexBufferLayout[]`

### stepEntityVelocityPose

- **Kind**: `function`
- **Signature**: `(velocityPrev: Map<number, Float32Array>, eNum: number, curr: Float32Array) => { readonly currModel: Float32Array; readonly prevModel: Float32Array; readonly moved: boolean; }`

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

### stripUnsupportedForwardExtrasWgsl

- **Kind**: `function`
- **Signature**: `(code: string) => string`

### stripUnsupportedPointShadowCubeArrayWgsl

- **Kind**: `function`
- **Signature**: `(code: string) => string`

### stripWgslCommentsPreservingLength

- **Kind**: `function`
- **Signature**: `(source: string) => string`
- **Summary**: Strips `//` line comments and nested `/* ...

### SubmittedSkyIrradiance

- **Kind**: `class`
- **Signature**: `class SubmittedSkyIrradiance { getCached(), resolve() }`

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

### summarizeVirtualShadowMapProjectedRoi

- **Kind**: `function`
- **Signature**: `(rgbaBytes: Uint8Array, imageWidth: number, imageHeight: number, roi?: { readonly x: number; readonly y: number; readonly width: number; readonly height: number; }) => VirtualShadowMapProjectedRoiSum…`

### supportsPackedSceneHdrFormat

- **Kind**: `function`
- **Signature**: `(camera: KernelStandardCameraInput) => boolean`
- **Summary**: Packed `rg11b10ufloat` carries no alpha channel (sampling `.a` always yields `1.0`) and is unsigned (cannot represent out-of-sRGB Display P3 values).

### supportsSplitUpload

- **Kind**: `function`
- **Signature**: `(supportsScene4Bgl: boolean, supportsSplitStreams?: boolean) => boolean`

### supportsTsrCapabilities

- **Kind**: `function`
- **Signature**: `(caps: TsrCapabilityInput) => boolean`
- **Summary**: True when the device supports either compute TSR or raster fallback TSR.

### supportsTsrRaster

- **Kind**: `function`
- **Signature**: `(caps: TsrRasterCapabilityInput) => boolean`
- **Summary**: Authoritative raster capability pre-check (`9f09ae2490~1:tsr/capabilities.ts`).

### SURFACE_SWAPCHAIN_HANDLE

- **Kind**: `const`
- **Signature**: `2147483647`
- **Summary**: Reserved TextureId targeting the attached native swapchain surface directly.

### SurfaceId

- **Kind**: `type`
- **Signature**: `type SurfaceId = number & { readonly __kernelBrand: 'SurfaceId' }`

### syncClusterLodSceneObjectQueues

- **Kind**: `function`
- **Signature**: `(args: { readonly controller: ClusterLodController; readonly mainViewReady: boolean; readonly excludedObjectIds?: ReadonlySet<number> | undefined; readonly rootObjects: KernelSceneObjects; readonly s…`

### syncHostVisibleAndTemporalFrame

- **Kind**: `function`
- **Signature**: `(host: { readonly supportsScene4Bgl: boolean; syncVisibleSurfaceFrame(vs: KernelStandardFrameInput["visibleSurface"], deferredPath: boolean, geometryLane: "automatic" | "direct" | undefined, width: n…`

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

### TemporalHistoryBatchFilter

- **Kind**: `interface`
- **Signature**: `interface TemporalHistoryBatchFilter { epochs?; viewKeys? }`

| Member | Required | Type |
|---|---|---|
| `epochs` | no | `Iterable<number> \| undefined` |
| `viewKeys` | no | `Iterable<string> \| undefined` |

### TemporalHistoryCommitContext

- **Kind**: `interface`
- **Signature**: `interface TemporalHistoryCommitContext { epochs; viewKeys; unscoped }`

| Member | Required | Type |
|---|---|---|
| `epochs` | yes | `ReadonlySet<number>` |
| `viewKeys` | yes | `ReadonlySet<string>` |
| `unscoped` | yes | `boolean` |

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

### TemporalHistoryEntryLifecycle

- **Kind**: `interface`
- **Signature**: `interface TemporalHistoryEntryLifecycle { committedTextures; stagedTextures; committedBytes; stagedBytes; committedExtent; stagedExtent }`

| Member | Required | Type |
|---|---|---|
| `committedTextures` | yes | `number` |
| `stagedTextures` | yes | `number` |
| `committedBytes` | yes | `number` |
| `stagedBytes` | yes | `number` |
| `committedExtent` | yes | `readonly [number, number] \| null` |
| `stagedExtent` | yes | `readonly [number, number] \| null` |

### TemporalHistoryPool

- **Kind**: `class`
- **Signature**: `class TemporalHistoryPool { beginTouchEpoch(), scopedKey(), acquire(), acquireStagedResize(), destroyPendingResize(), promotePendingResize(), peek(), peekEntryLifecycle() }`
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

### testLocalAabbAgainstFrustumCpu

- **Kind**: `function`
- **Signature**: `(minX: number, minY: number, minZ: number, maxX: number, maxY: number, maxZ: number, world: Float32Array, worldOff: number, frustumPlanes: Float32Array) => boolean`

### testLocalSphereAgainstFrustumCpu

- **Kind**: `function`
- **Signature**: `(lx: number, ly: number, lz: number, lr: number, world: Float32Array, worldOff: number, uniformScale: number, frustumPlanes: Float32Array) => boolean`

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

### TEXTURE_FORMAT_R64_UINT

- **Kind**: `const`
- **Signature**: `43`
- **Summary**: Native-only storage image.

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

### toForwardAoConfig

- **Kind**: `function`
- **Signature**: `(config: GtaoKernelFeatureOptions) => NonNullable<KernelStandardPipelineFrame["forwardAoConfig"]>`
- **Summary**: Translates a `GtaoKernelFeatureOptions` config into pre-opaque Forward AO settings.

### toHdrpDeferredAoConfig

- **Kind**: `function`
- **Signature**: `(config: GtaoKernelFeatureOptions) => NonNullable<KernelStandardFrameInput["deferredAo"]>`
- **Summary**: Translates a `GtaoKernelFeatureOptions` config into unified pre-lighting HDRP Deferred GTAO settings.

### TONEMAP_OUTPUT_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `36`

### TonemapAutoExposureBinding

- **Kind**: `interface`
- **Signature**: `interface TonemapAutoExposureBinding { candidateBuffer?; resolveCandidateBufferId?; candidateTexture? }`

| Member | Required | Type |
|---|---|---|
| `candidateBuffer` | no | `KernelGraphBufferHandle \| undefined` |
| `resolveCandidateBufferId` | no | `(() => BufferId) \| undefined` |
| `candidateTexture` | no | `KernelGraphTextureHandle \| undefined` |

### TonemapGlarePassOptions

- **Kind**: `interface`
- **Signature**: `interface TonemapGlarePassOptions { ditherPolicy?; finishInGrade?; preserveOutsidePixels?; applyViewportScissor? }`

| Member | Required | Type |
|---|---|---|
| `ditherPolicy` | no | `0 \| 1 \| 2 \| undefined` |
| `finishInGrade` | no | `0 \| 1 \| undefined` |
| `preserveOutsidePixels` | no | `boolean \| undefined` |
| `applyViewportScissor` | no | `\| ((pass: KernelGraphRasterEncoder, frame: KernelStandardPipelineFrame) => void) \| undefined` |

### tonemapModeToCode

- **Kind**: `function`
- **Signature**: `(mode: KernelTonemapMode | undefined) => number`

### topologyToMeshCode

- **Kind**: `function`
- **Signature**: `(topology: KernelStandardMeshInput["topology"]) => number`

### TRANSMISSION_BACK_TRANSPARENT_QUEUE

- **Kind**: `const`
- **Signature**: `4001`

### TRANSMISSION_FRONT_TRANSPARENT_QUEUE

- **Kind**: `const`
- **Signature**: `4002`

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

### TransparentLumenExtras

- **Kind**: `interface`
- **Signature**: `interface TransparentLumenExtras { hzb?; ssrBackdrop?; translucencyGi? }`

| Member | Required | Type |
|---|---|---|
| `hzb` | no | `KernelGraphTextureHandle \| undefined` |
| `ssrBackdrop` | no | `KernelGraphTextureHandle \| undefined` |
| `translucencyGi` | no | `KernelGraphTextureHandle \| undefined` |

### tryAddForwardHdrpScreenSsaoPass

- **Kind**: `function`
- **Signature**: `(builder: KernelRenderGraphBuilderLike<KernelStandardPipelineFrame>, topology: KernelStandardGraphTopology, targets: MutableKernelPipelineTargets, screenDepth: KernelGraphTextureHandle, hzbDepthSourc…`
- **Summary**: Emits HDRP pre-opaque screen-space SSAO (`screenSsaoResolvedDepth`) onto `destination` when HZB + HDRP AO shaders are available, returning `true` when emitted.

### TSR_FEATURE_FLAG_INPUT_DILATED_PREV

- **Kind**: `const`
- **Signature**: `1`

### TSR_FEATURE_FLAG_PIXEL_ANIMATION_CLAMP

- **Kind**: `const`
- **Signature**: `8`

### TSR_FEATURE_FLAG_REPROJECTION_FIELD

- **Kind**: `const`
- **Signature**: `2`

### TSR_FEATURE_FLAG_THIN_GEOMETRY

- **Kind**: `const`
- **Signature**: `4`

### TSR_MATERIAL_CLASS_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"tsrMaterialClass"`

### TSR_OPAQUE_GUIDE_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"tsrOpaqueGuide"`

### TSR_RASTER_ATTACHMENT_BYTES_PER_SAMPLE

- **Kind**: `const`
- **Signature**: `32`

### TSR_SEPARATE_OPAQUE_COLOR_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"tsrSeparateOpaqueColor"`

### TSR_SEPARATE_TRANSLUCENCY_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"tsrSeparateTranslucency"`

### TSR_THIN_PARAMS_BYTES

- **Kind**: `const`
- **Signature**: `96`

### TSR_TRANSLUCENCY_PIXEL_ANIM_EXTRA_KEY

- **Kind**: `const`
- **Signature**: `"tsrTranslucencyPixelAnimation"`

### TsrAtomicOcclusionCapabilityInput

- **Kind**: `interface`
- **Signature**: `interface TsrAtomicOcclusionCapabilityInput { supportsCompute; maxStorageBuffersPerShaderStage?; maxStorageBufferBindingSize?; maxBufferSize?; requiredPrevAtomicsBytes; requiredReprojectionFieldBytes }`

| Member | Required | Type |
|---|---|---|
| `supportsCompute` | yes | `boolean` |
| `maxStorageBuffersPerShaderStage` | no | `number \| undefined` |
| `maxStorageBufferBindingSize` | no | `number \| undefined` |
| `maxBufferSize` | no | `number \| undefined` |
| `requiredPrevAtomicsBytes` | yes | `number` |
| `requiredReprojectionFieldBytes` | yes | `number` |

### TsrAtomicOcclusionCapabilityResult

- **Kind**: `interface`
- **Signature**: `interface TsrAtomicOcclusionCapabilityResult { supported; fallbackReason }`

| Member | Required | Type |
|---|---|---|
| `supported` | yes | `boolean` |
| `fallbackReason` | yes | `string \| null` |

### TsrAtomicOcclusionInspection

- **Kind**: `interface`
- **Signature**: `interface TsrAtomicOcclusionInspection { active; fallbackReason; inputExtent; inputViewport; previousGuideValidRect; prevAtomicsWords; prevAtomicsBytes; reprojectionFieldBytes }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `fallbackReason` | yes | `string \| null` |
| `inputExtent` | yes | `readonly [number, number]` |
| `inputViewport` | yes | `readonly [number, number]` |
| `previousGuideValidRect` | yes | `readonly [number, number, number, number]` |
| `prevAtomicsWords` | yes | `number` |
| `prevAtomicsBytes` | yes | `number` |
| `reprojectionFieldBytes` | yes | `number` |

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

### TsrComputedHistoryUpdateQuota

- **Kind**: `interface`
- **Signature**: `interface TsrComputedHistoryUpdateQuota { actualHistoryRatio; maxSampleCount; sampleCountN; hysteresisH; velocityClampAmplitude; invVelocityThreshold; rejectionFactor }`

| Member | Required | Type |
|---|---|---|
| `actualHistoryRatio` | yes | `number` |
| `maxSampleCount` | yes | `number` |
| `sampleCountN` | yes | `number` |
| `hysteresisH` | yes | `number` |
| `velocityClampAmplitude` | yes | `number` |
| `invVelocityThreshold` | yes | `number` |
| `rejectionFactor` | yes | `number` |

### TsrDiagnosticAttributedValue

- **Kind**: `interface`
- **Signature**: `interface TsrDiagnosticAttributedValue { status; value; source; note? }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `TsrDiagnosticFieldStatus` |
| `value` | yes | `T \| null` |
| `source` | yes | `TsrDiagnosticFieldSource \| null` |
| `note` | no | `string \| undefined` |

### TsrDiagnosticCaptureConfig

- **Kind**: `interface`
- **Signature**: `interface TsrDiagnosticCaptureConfig { region; maxFrames; maxBytes; baseTicketId?; stripHistory? }`

| Member | Required | Type |
|---|---|---|
| `region` | yes | `TsrDiagnosticRegion` |
| `maxFrames` | yes | `number` |
| `maxBytes` | yes | `number` |
| `baseTicketId` | no | `number \| undefined` |
| `stripHistory` | no | `boolean \| undefined` |

### TsrDiagnosticCaptureStatus

- **Kind**: `interface`
- **Signature**: `interface TsrDiagnosticCaptureStatus { armed; activePassInstalled; stripHistory; capturedFrames; effectiveMaxFrames; maxBytes; allocatedBytes; recycledBytes, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `armed` | yes | `boolean` |
| `activePassInstalled` | yes | `boolean` |
| `stripHistory` | yes | `boolean` |
| `capturedFrames` | yes | `number` |
| `effectiveMaxFrames` | yes | `number` |
| `maxBytes` | yes | `number` |
| `allocatedBytes` | yes | `number` |
| `recycledBytes` | yes | `number` |
| `tickets` | yes | `readonly TsrDiagnosticFrameTicket[]` |

### TsrDiagnosticFieldSource

- **Kind**: `interface`
- **Signature**: `interface TsrDiagnosticFieldSource { passLabel; textureLabel; binding; channels }`

| Member | Required | Type |
|---|---|---|
| `passLabel` | yes | `string` |
| `textureLabel` | yes | `string` |
| `binding` | yes | `number` |
| `channels` | yes | `string` |

### TsrDiagnosticFieldStatus

- **Kind**: `type`
- **Signature**: `type TsrDiagnosticFieldStatus = 'measured' | 'derived' | 'missing'`

### TsrDiagnosticFrameTicket

- **Kind**: `interface`
- **Signature**: `interface TsrDiagnosticFrameTicket { ticketId; captureIndex; tsrFrameIndex; region; atlasWidth; atlasHeight; physicalAtlasWidth?; physicalAtlasHeight?, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `ticketId` | yes | `number` |
| `captureIndex` | yes | `number` |
| `tsrFrameIndex` | yes | `number` |
| `region` | yes | `TsrDiagnosticRegion` |
| `atlasWidth` | yes | `number` |
| `atlasHeight` | yes | `number` |
| `physicalAtlasWidth` | no | `number` |
| `physicalAtlasHeight` | no | `number` |
| `inputWidth` | yes | `number` |
| `inputHeight` | yes | `number` |
| `outputWidth` | yes | `number` |
| `outputHeight` | yes | `number` |
| `historyWidth` | yes | `number` |
| `historyHeight` | yes | `number` |
| `historyValid` | yes | `boolean` |
| `stripHistory` | yes | `boolean` |
| `byteLength` | yes | `number` |

### TsrDiagnosticRegion

- **Kind**: `interface`
- **Signature**: `interface TsrDiagnosticRegion { x; y; width; height }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |

### TsrEffectiveHistoryScaleResolution

- **Kind**: `interface`
- **Signature**: `interface TsrEffectiveHistoryScaleResolution { requestedHistoryScale; effectiveHistoryScale; effectiveHistoryRatio; historyWidth; historyHeight; downgraded; downgradeReason }`

| Member | Required | Type |
|---|---|---|
| `requestedHistoryScale` | yes | `1 \| 2` |
| `effectiveHistoryScale` | yes | `1 \| 2` |
| `effectiveHistoryRatio` | yes | `number` |
| `historyWidth` | yes | `number` |
| `historyHeight` | yes | `number` |
| `downgraded` | yes | `boolean` |
| `downgradeReason` | yes | `TsrHistoryScaleDowngradeReason` |

### tsrHalton

- **Kind**: `function`
- **Signature**: `(index: number, base: number) => number`

### TsrHistoryBudgetInspection

- **Kind**: `interface`
- **Signature**: `interface TsrHistoryBudgetInspection { accountingScope; driverResidencyMeasurable; transientAliasingMode; hasExplicitPreviousBytes; requestedHistoryScale; historyScale; effectiveHistoryRatio; downgraded, … (+31) }`

### TsrHistoryColorFormatPolicy

- **Kind**: `type`
- **Signature**: `type TsrHistoryColorFormatPolicy = | 'alpha-requires-rgba16float' | 'webgpu-compute-storage-write-rgba16float' | 'no-alpha-rg11b10ufloat' | 'raster-rgba16float'`

### TsrHistoryScaleDowngradeReason

- **Kind**: `type`
- **Signature**: `type TsrHistoryScaleDowngradeReason = | 'none' | 'max-texture-dimension-exceeded' | 'max-history-budget-exceeded' | 'max-single-resource-bytes-exceeded'`

### TsrHistoryUpdateQuality

- **Kind**: `type`
- **Signature**: `type TsrHistoryUpdateQuality = 'low' | 'medium' | 'high' | 'epic'`

### tsrJitterSampleCount

- **Kind**: `function`
- **Signature**: `(renderScale: number) => number`
- **Summary**: Matches `packages/render/src/temporal/view.ts::temporalJitterSampleCount('tsr', scale)`.

### TsrKernelFeatureHandle

- **Kind**: `interface`
- **Signature**: `interface TsrKernelFeatureHandle { opaqueFeature; feature; setRenderScale; getRenderScale; setExposureHint; setEyeAdaptationSource; setSceneVelocityProvider; setEmitHalfOutput, … (+41) }`

### TsrKernelFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface TsrKernelFeatureOptions { name?; stage?; hdrFormat?; supportsAlpha?; rg11b10ufloatRenderable?; historyPool?; renderScale?; historySamples?, … (+26) }`

### TsrQualityPreset

- **Kind**: `type`
- **Signature**: `type TsrQualityPreset = 'low' | 'medium' | 'high' | 'epic'`

### TsrRasterCapabilityInput

- **Kind**: `interface`
- **Signature**: `interface TsrRasterCapabilityInput { rgba16floatRenderable?; maxColorAttachments?; maxColorAttachmentBytesPerSample? }`

| Member | Required | Type |
|---|---|---|
| `rgba16floatRenderable` | no | `boolean \| undefined` |
| `maxColorAttachments` | no | `number \| undefined` |
| `maxColorAttachmentBytesPerSample` | no | `number \| undefined` |

### TsrRejectionAntiAliasingQuality

- **Kind**: `type`
- **Signature**: `type TsrRejectionAntiAliasingQuality = 0 | 1 | 2`

### TsrResidentTextureLifecycleInspection

- **Kind**: `interface`
- **Signature**: `interface TsrResidentTextureLifecycleInspection { effectivePath; requestedHistoryColorFormat; effectiveHistoryColorFormat; historyColorFormatPolicy; formatFallbackApplied; formatFallbackReason; committedHistoryTextures; stagedHistoryTextures, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `effectivePath` | yes | `'compute' \| 'raster'` |
| `requestedHistoryColorFormat` | yes | `GPUTextureFormat` |
| `effectiveHistoryColorFormat` | yes | `GPUTextureFormat` |
| `historyColorFormatPolicy` | yes | `TsrHistoryColorFormatPolicy` |
| `formatFallbackApplied` | yes | `boolean` |
| `formatFallbackReason` | yes | `string \| null` |
| `committedHistoryTextures` | yes | `number` |
| `stagedHistoryTextures` | yes | `number` |
| `committedResurrectionTextures` | yes | `number` |
| `stagedResurrectionTextures` | yes | `number` |
| `totalPoolAllocatedTextures` | yes | `number` |
| `committedHistoryBytes` | yes | `number` |
| `stagedHistoryBytes` | yes | `number` |
| `committedResurrectionBytes` | yes | `number` |
| `stagedResurrectionBytes` | yes | `number` |
| `atomicPrevBufferBytes` | yes | `number` |
| `reprojectionFieldBytes` | yes | `number` |
| `diagnosticAllocatedBytes` | yes | `number` |
| `transientAliasingIncluded` | yes | `false` |
| `driverResidencyMeasurable` | yes | `false` |

### TsrResurrectionInspection

- **Kind**: `interface`
- **Signature**: `interface TsrResurrectionInspection { enabled; snapshots; bytes; captures; resurrectionFrame; accumulatedFrameCount; lastFrameRollingIndex; rollingIndexCount, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `snapshots` | yes | `number` |
| `bytes` | yes | `number` |
| `captures` | yes | `number` |
| `resurrectionFrame` | yes | `number` |
| `accumulatedFrameCount` | yes | `number` |
| `lastFrameRollingIndex` | yes | `number` |
| `rollingIndexCount` | yes | `number` |
| `lastUsedSourceSlot` | yes | `0 \| 1 \| null` |
| `lastUsedSourceStoredAt` | yes | `number \| null` |
| `lastCommittedStoreSlot` | yes | `0 \| 1 \| null` |
| `activeSourceSlot` | yes | `0 \| 1 \| null` |
| `nextSourceStoredAt` | yes | `number \| null` |
| `nextStoreSlot` | yes | `0 \| 1` |
| `slots` | yes | `readonly [TsrResurrectionSlotInspection, TsrResurrectionSlotInspection]` |

### TsrResurrectionRollingSelection

- **Kind**: `interface`
- **Signature**: `interface TsrResurrectionRollingSelection { period; rollingIndexCount; prevFrameRollingIndex; currentFrameRollingIndex; resurrectionRollingIndex; sourceSlot; storeDue; storeSlot }`

| Member | Required | Type |
|---|---|---|
| `period` | yes | `number` |
| `rollingIndexCount` | yes | `number` |
| `prevFrameRollingIndex` | yes | `number` |
| `currentFrameRollingIndex` | yes | `number` |
| `resurrectionRollingIndex` | yes | `number` |
| `sourceSlot` | yes | `0 \| 1 \| undefined` |
| `storeDue` | yes | `boolean` |
| `storeSlot` | yes | `0 \| 1` |

### TsrResurrectionSlotInspection

- **Kind**: `interface`
- **Signature**: `interface TsrResurrectionSlotInspection { slotIndex; storedAt; rollingIndex?; age; width; height; guideWidth; guideHeight, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `slotIndex` | yes | `0 \| 1` |
| `storedAt` | yes | `number \| undefined` |
| `rollingIndex` | no | `number \| undefined` |
| `age` | yes | `number \| null` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `guideWidth` | yes | `number` |
| `guideHeight` | yes | `number` |
| `inputWidth` | yes | `number` |
| `inputHeight` | yes | `number` |
| `exposure` | yes | `number` |
| `preExposure` | yes | `number` |
| `fromReset` | yes | `boolean` |
| `hasMetadata` | yes | `boolean` |

### TsrThinGeometryConfigOptions

- **Kind**: `interface`
- **Signature**: `interface TsrThinGeometryConfigOptions { thinGeometryShadingRange?; thinGeometryMaxRelaxationWeight?; thinGeometryMinKeepLineContrast?; thinGeometryHighContrastLineWeight?; thinGeometryErrorMultiplier?; thinGeometryLineFadeRate?; thinGeometryLineFadeRateInsideRegion?; thinGeometryTranslucencyRejectionThreshold? }`

| Member | Required | Type |
|---|---|---|
| `thinGeometryShadingRange` | no | `TsrThinGeometryShadingRange \| undefined` |
| `thinGeometryMaxRelaxationWeight` | no | `number \| undefined` |
| `thinGeometryMinKeepLineContrast` | no | `number \| undefined` |
| `thinGeometryHighContrastLineWeight` | no | `number \| undefined` |
| `thinGeometryErrorMultiplier` | no | `number \| undefined` |
| `thinGeometryLineFadeRate` | no | `number \| undefined` |
| `thinGeometryLineFadeRateInsideRegion` | no | `number \| undefined` |
| `thinGeometryTranslucencyRejectionThreshold` | no | `number \| undefined` |

### TsrThinGeometryController

- **Kind**: `class`
- **Signature**: `class TsrThinGeometryController { isRequested(), isActive(), getDisableReason(), setRequested(), setShadingRange(), getShadingRange(), usesIntensityLineBit(), usesTranslucencyBit() }`

### TsrThinGeometryCoverageInputStatus

- **Kind**: `type`
- **Signature**: `type TsrThinGeometryCoverageInputStatus = | 'inactive' | 'deferred-gbuffer' | 'forward-material-class' | 'deferred-gbuffer-with-forward-override' | 'unclassified-material' | 'missing-material-input'`

### TsrThinGeometryDisableReason

- **Kind**: `type`
- **Signature**: `type TsrThinGeometryDisableReason = | 'none' | 'disabled-by-config' | 'disabled-raster-fallback'`

### TsrThinGeometryFramePackInput

- **Kind**: `interface`
- **Signature**: `interface TsrThinGeometryFramePackInput { inW; inH; prevInW; prevInH; gbufferMode; historyValid; prevUseIntensityLine?; prevUseTranslucencyBit?, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `inW` | yes | `number` |
| `inH` | yes | `number` |
| `prevInW` | yes | `number` |
| `prevInH` | yes | `number` |
| `gbufferMode` | yes | `0 \| 1 \| 2` |
| `historyValid` | yes | `boolean` |
| `prevUseIntensityLine` | no | `boolean \| undefined` |
| `prevUseTranslucencyBit` | no | `boolean \| undefined` |
| `hasSeparateTranslucency` | yes | `boolean` |
| `hasSeparateOpaqueScene` | yes | `boolean` |
| `hasMaterialInput` | yes | `boolean` |
| `hasUnclassifiedMaterialDraws` | yes | `boolean` |
| `frameIndex` | yes | `number` |
| `depthModel` | yes | `readonly [number, number, number, number]` |
| `exposureScale` | yes | `number` |
| `transValidRect` | yes | `readonly [number, number, number, number]` |

### TsrThinGeometryInspection

- **Kind**: `interface`
- **Signature**: `interface TsrThinGeometryInspection { requested; active; disableReason; shadingRange; effectiveShadingRangeCode; coverageInputStatus; coverageBitWidth; useIntensityLineBit, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `boolean` |
| `active` | yes | `boolean` |
| `disableReason` | yes | `TsrThinGeometryDisableReason` |
| `shadingRange` | yes | `TsrThinGeometryShadingRange` |
| `effectiveShadingRangeCode` | yes | `0 \| 1 \| 2 \| 3` |
| `coverageInputStatus` | yes | `TsrThinGeometryCoverageInputStatus` |
| `coverageBitWidth` | yes | `6 \| 7 \| 8` |
| `useIntensityLineBit` | yes | `boolean` |
| `useTranslucencyBit` | yes | `boolean` |
| `maxRelaxationWeight` | yes | `number` |
| `minKeepLineContrast` | yes | `number` |
| `highContrastLineWeight` | yes | `number` |
| `errorMultiplier` | yes | `number` |
| `translucencyRejectionThreshold` | yes | `number` |
| `persistentCoverageBytes` | yes | `number` |

### TsrThinGeometryShaders

- **Kind**: `interface`
- **Signature**: `interface TsrThinGeometryShaders { measureCoverage; detectThinGeometry; weightRelaxation; moireMeasureThin; all }`

| Member | Required | Type |
|---|---|---|
| `measureCoverage` | yes | `ShaderProgramId` |
| `detectThinGeometry` | yes | `ShaderProgramId` |
| `weightRelaxation` | yes | `ShaderProgramId` |
| `moireMeasureThin` | yes | `ShaderProgramId` |
| `all` | yes | `readonly ShaderProgramId[]` |

### TsrThinGeometryShadingRange

- **Kind**: `type`
- **Signature**: `type TsrThinGeometryShadingRange = 'foliage' | 'foliage-and-hair' | 'all' | 'varying'`

### TsrTranslucencyInspection

- **Kind**: `interface`
- **Signature**: `interface TsrTranslucencyInspection { hasSeparateTranslucency; hasSeparateOpaqueScene; hasTranslucencyPixelAnimation; hasInPlaceTransparentComposite; capabilityStatus; validRect }`

| Member | Required | Type |
|---|---|---|
| `hasSeparateTranslucency` | yes | `boolean` |
| `hasSeparateOpaqueScene` | yes | `boolean` |
| `hasTranslucencyPixelAnimation` | yes | `boolean` |
| `hasInPlaceTransparentComposite` | yes | `boolean` |
| `capabilityStatus` | yes | `\| 'separate-translucency-composed-pre-rejection' \| 'in-place-transparent-no-separate-translucency-t…` |
| `validRect` | yes | `readonly [number, number, number, number]` |

### TsrTranslucencyValidRect

- **Kind**: `interface`
- **Signature**: `interface TsrTranslucencyValidRect { minX; minY; maxX; maxY }`

| Member | Required | Type |
|---|---|---|
| `minX` | yes | `number` |
| `minY` | yes | `number` |
| `maxX` | yes | `number` |
| `maxY` | yes | `number` |

### TypedShadowArrayDims

- **Kind**: `interface`
- **Signature**: `interface TypedShadowArrayDims { csmTileDim; spotTileDim; pointTileDim }`

| Member | Required | Type |
|---|---|---|
| `csmTileDim` | yes | `number` |
| `spotTileDim` | yes | `number` |
| `pointTileDim` | yes | `number` |

### TypedShadowArrayEnsureResult

- **Kind**: `interface`
- **Signature**: `interface TypedShadowArrayEnsureResult { shapes; csmTextureId; spotTextureId; pointTextureId; reallocatedCsm; reallocatedSpot; reallocatedPoint }`

| Member | Required | Type |
|---|---|---|
| `shapes` | yes | `TypedShadowArrayShapes` |
| `csmTextureId` | yes | `TextureId \| undefined` |
| `spotTextureId` | yes | `TextureId \| undefined` |
| `pointTextureId` | yes | `TextureId \| undefined` |
| `reallocatedCsm` | yes | `boolean` |
| `reallocatedSpot` | yes | `boolean` |
| `reallocatedPoint` | yes | `boolean` |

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

### TypedShadowFrameCacheInput

- **Kind**: `interface`
- **Signature**: `interface TypedShadowFrameCacheInput { assets; pool; shadowCache; supportsScene4Bgl; compositeOnly; skipShadowRender; hasShadowLight; shadowLightIdx, … (+21) }`

| Member | Required | Type |
|---|---|---|
| `assets` | yes | `KernelAssetApi` |
| `pool` | yes | `KernelTypedShadowArrayPool` |
| `shadowCache` | yes | `KernelShadowCacheController` |
| `supportsScene4Bgl` | yes | `boolean` |
| `compositeOnly` | yes | `boolean` |
| `skipShadowRender` | yes | `boolean` |
| `hasShadowLight` | yes | `boolean` |
| `shadowLightIdx` | yes | `number` |
| `dirCascadeCount` | yes | `number` |
| `totalSlots` | yes | `number` |
| `spotShadows` | yes | `readonly KernelStandardSpotShadowState[]` |
| `pointShadows` | yes | `readonly KernelStandardPointShadowState[]` |
| `ensured` | yes | `TypedShadowArrayEnsureResult` |
| `csmTileDim` | yes | `number` |
| `spotTileDim` | yes | `number` |
| `pointTileDim` | yes | `number` |
| `cascadeVps` | yes | `readonly Float32Array[]` |
| `cascadeLayerMasks` | yes | `Uint32Array` |
| `externalRev` | yes | `number \| undefined` |
| `internalRev` | yes | `number` |
| `allowStaticCache` | yes | `boolean` |
| `staggerCascades` | yes | `boolean` |
| `hasFeatureShadowDraws` | yes | `boolean` |
| `staticCasterCount` | yes | `number` |
| `dynamicCasterCount` | yes | `number` |
| `staticChanges` | yes | `ChangedShadowBoundsTracker` |
| `dynamicChanges` | yes | `ChangedShadowBoundsTracker` |
| `staticBudgetBytes` | yes | `number` |
| `atlasRenderedOnce` | yes | `boolean` |

### TypedShadowFrameCacheResult

- **Kind**: `interface`
- **Signature**: `interface TypedShadowFrameCacheResult { cachedStaticShadowTextureId; csmDirtyLayerMask; spotDirtyLayerMask; pointDirtyLayerMask; renderShadowPass; shadowDirtySlotMask; shadowStaticDirtySlotMask; shadowUseStaticLayer, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `cachedStaticShadowTextureId` | yes | `TextureId \| undefined` |
| `csmDirtyLayerMask` | yes | `number` |
| `spotDirtyLayerMask` | yes | `number` |
| `pointDirtyLayerMask` | yes | `number` |
| `renderShadowPass` | yes | `boolean` |
| `shadowDirtySlotMask` | yes | `number` |
| `shadowStaticDirtySlotMask` | yes | `number` |
| `shadowUseStaticLayer` | yes | `boolean` |
| `shadowClearFullAtlas` | yes | `boolean` |
| `shadowClearFullStaticAtlas` | yes | `boolean` |
| `renderedOnce` | yes | `boolean` |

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

### UNFOGGED_RIGID_CUSTOM_QUEUE

- **Kind**: `const`
- **Signature**: `2343`

### UNFOGGED_RIGID_MASKED_QUEUE

- **Kind**: `const`
- **Signature**: `2344`

### UNFOGGED_RIGID_OPAQUE_QUEUE

- **Kind**: `const`
- **Signature**: `2342`
- **Summary**: Dedicated unfogged opaque (`Material.fog === false`) sub-bands within `[0..2500]`.

### UNFOGGED_SKINNED_CUSTOM_QUEUE

- **Kind**: `const`
- **Signature**: `2467`

### UNFOGGED_SKINNED_MASKED_QUEUE

- **Kind**: `const`
- **Signature**: `2468`

### UNFOGGED_SKINNED_OPAQUE_QUEUE

- **Kind**: `const`
- **Signature**: `2466`

### UNIFORM_PBR_FLAG_INLINE_SSR

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Demand-driven WebGL2 Uniform PBR texture flags (base = 11 textures, max all-on = 16/16).

### UNIFORM_PBR_FLAG_NO_LOCAL

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Inverse flag: the default full program must retain local lighting.

### UNIFORM_PBR_FLAG_PLANAR_REFLECTION

- **Kind**: `const`
- **Signature**: `2`

### UNIFORM_PBR_FLAG_RECT_AREA_LTC

- **Kind**: `const`
- **Signature**: `4`

### UNIFORM_PBR_FLAGS_ALL

- **Kind**: `const`
- **Signature**: `number`

### UNIFORM_PBR_FLAGS_OIT_ALL

- **Kind**: `const`
- **Signature**: `number`

### UniformPbrOitVariantKind

- **Kind**: `type`
- **Signature**: `type UniformPbrOitVariantKind = | 'oit' | 'oit-premul' | 'skinned-oit' | 'instanced-oit' | 'unlit-oit'`

### UniformPbrVariantKind

- **Kind**: `type`
- **Signature**: `type UniformPbrVariantKind = | 'opaque' | 'transparent' | 'instanced' | 'opaque-skinned' | 'transparent-skinned' | 'line-list' | 'line-strip' | 'points' | 'forward-screen' | 'forward-screen-skinned' …`

### UniformSliceHandle

- **Kind**: `type`
- **Signature**: `type UniformSliceHandle = number & { readonly __kernelBrand: 'UniformSliceHandle' }`

### UniformSliceRef

- **Kind**: `interface`
- **Signature**: `interface UniformSliceRef { offset; length }`

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `length` | yes | `number` |

### unitWeight

- **Kind**: `function`
- **Signature**: `(value: number) => number`

### unpackDirectOutputFlags

- **Kind**: `function`
- **Signature**: `(flags: number) => { readonly outputGamut: 0 | 1; readonly outputDither: boolean; readonly premultipliedAlpha: boolean; }`

### unpackTsrSecondaryAndQualityWord

- **Kind**: `function`
- **Signature**: `(word: number) => { readonly hasSecondary: boolean; readonly updateQuality: TsrHistoryUpdateQuality; readonly spatialAaQuality: TsrRejectionAntiAliasingQuality; readonly spatialAaIterations: 0 | 3 | …`

### unpackVisibilityU16IndexFromWords

- **Kind**: `function`
- **Signature**: `(indexWords: Uint32Array, indexByteBase: number, corner: number, indexCount: number) => number | undefined`
- **Summary**: Unpacks a single u16 index from an aligned u32 word slice without crossing slice bounds.

### updateBloomBlurParams

- **Kind**: `function`
- **Signature**: `(bank: BloomBlurUboBank, radius: number, packed: boolean, quality?: number) => void`

### updateCachedMaterialRecord

- **Kind**: `function`
- **Signature**: `(existing: CachedMaterialRecord, input: KernelStandardMaterialInput) => void`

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

### usesWaveESplitVertexColors

- **Kind**: `function`
- **Signature**: `(raw: KernelStandardMaterialInput, splitStreams: boolean) => boolean`

### validateAndPackClusterLodMaterialTables

- **Kind**: `function`
- **Signature**: `(t: ClusterLodAssetTables) => ValidatedClusterLodMaterialPack | { readonly ok: false; readonly detail: string; }`
- **Summary**: Validates optional multi-material tables on `ClusterLodAssetTables` and packs the GPU `sourceIndicesBuffer` payload.

### validateClusterLodAssetTables

- **Kind**: `function`
- **Signature**: `(t: ClusterLodAssetTables) => { readonly ok: true; readonly levelRanges: readonly (readonly [number, number])[]; readonly groupLevelZeroBased: boolean; readonly maxLodLevel: number; readonly defaultC…`

### ValidatedClusterLodMaterialPack

- **Kind**: `interface`
- **Signature**: `interface ValidatedClusterLodMaterialPack { ok; sectionCount; materialSlots; fallbackSubmeshes; gpuSourceIndicesBytes }`

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `true` |
| `sectionCount` | yes | `number` |
| `materialSlots` | yes | `readonly number[]` |
| `fallbackSubmeshes` | yes | `readonly ClusterLodFallbackSubmeshItem[]` |
| `gpuSourceIndicesBytes` | yes | `Uint8Array` |

### validateKernelVertexInputLayout

- **Kind**: `function`
- **Signature**: `(wgslCode: string, vertexEntryPoint: string, layouts: readonly KernelVertexBufferLayoutDesc[], limits?: VertexInputValidationLimits) => Result<void, KernelError>`

### validateVirtualShadowMapProfile

- **Kind**: `function`
- **Signature**: `(vsm: unknown) => string | undefined`

### validateVisibilityBufferCapacity

- **Kind**: `function`
- **Signature**: `(input: VisibilityCapacityValidationInput) => VisibilityCapacityValidationResult`

### VelocityCustomSurfaceResolution

- **Kind**: `interface`
- **Signature**: `interface VelocityCustomSurfaceResolution { spec?; materialReplaced; hasAnimatedMotion }`

| Member | Required | Type |
|---|---|---|
| `spec` | no | `SceneVelocityCustomSurfaceSpec \| undefined` |
| `materialReplaced` | yes | `boolean` |
| `hasAnimatedMotion` | yes | `boolean` |

### VelocityEntityExtraContext

- **Kind**: `interface`
- **Signature**: `interface VelocityEntityExtraContext { writeAllStaticVelocity?; shouldSkipEntity?; resolveOpaqueSubmeshRanges?; hasUntrackedDisplacement?; getCullMode?; resolveVelocityMaterial?; resolveGpuDrivenLodChain? }`

| Member | Required | Type |
|---|---|---|
| `writeAllStaticVelocity` | no | `boolean` |
| `shouldSkipEntity` | no | `(eNum: number, entry: TEntry) => boolean` |
| `resolveOpaqueSubmeshRanges` | no | `( eNum: number, entry: TEntry, ) => \| readonly { readonly firstIndex: number; readonly indexCount: …` |
| `hasUntrackedDisplacement` | no | `(eNum: number, entry: TEntry) => boolean` |
| `getCullMode` | no | `(eNum: number, entry: TEntry) => 'back' \| 'front' \| 'none' \| undefined` |
| `resolveVelocityMaterial` | no | `( eNum: number, entry: TEntry, ) => SceneVelocityMaterialDrawProps \| undefined` |
| `resolveGpuDrivenLodChain` | no | `( eNum: number, entry: TEntry, ) => \| { readonly allMeshKeys: readonly number[]; readonly activeMes…` |

### VelocityMeshRecordInput

- **Kind**: `type`
- **Signature**: `type VelocityMeshRecordInput = Readonly< Record<'meshId' | 'vertexCount' | 'indexCount', number> > & { readonly isUint32Index: boolean; readonly skinned?: boolean; readonly hasSplitStreams?: boolean;…`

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

### VirtualShadowMapAttributionSnapshot

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapAttributionSnapshot { frameIndex; projectionGeneration; clipmapLevels; cacheMode; boundsConvergenceEnabled; near; middle; outer, … (+22) }`

| Member | Required | Type |
|---|---|---|
| `frameIndex` | yes | `number` |
| `projectionGeneration` | yes | `number` |
| `clipmapLevels` | yes | `VirtualShadowMapClipmapLevelCount` |
| `cacheMode` | yes | `VirtualShadowMapCacheMode` |
| `boundsConvergenceEnabled` | yes | `boolean` |
| `near` | yes | `VirtualShadowMapLevelAttribution` |
| `middle` | yes | `VirtualShadowMapLevelAttribution \| null` |
| `outer` | yes | `VirtualShadowMapLevelAttribution` |
| `levels` | yes | `readonly VirtualShadowMapLevelAttribution[]` |
| `pixelAttribution` | yes | `VirtualShadowMapPixelAttributionSummary` |
| `windows` | yes | `readonly VirtualShadowMapWindowAttribution[]` |
| `totalRequestedPages` | yes | `number` |
| `totalUniqueDemandPages` | yes | `number` |
| `totalServedPages` | yes | `number` |
| `totalPoolShortagePages` | yes | `number` |
| `totalWindowOverflowRollbackPages` | yes | `number` |
| `totalIndexOverflowRollbackPages` | yes | `number` |
| `totalActiveWindowCount` | yes | `number` |
| `totalOverflowWindows` | yes | `number` |
| `totalUniqueClustersEmitted` | yes | `number` |
| `totalClusterWindowPairs` | yes | `number` |
| `totalCopiedIndexBytes` | yes | `number` |
| `indirectDrawCommandCount` | yes | `number` |
| `nonEmptyIndirectDrawCount` | yes | `number` |
| `actualDepthWriteCount` | yes | `null` |
| `totalActualDepthRasterDraws` | yes | `number` |
| `totalRegularActualDraws` | yes | `number` |
| `coverageAssessment` | yes | `VirtualShadowMapCoverageAssessment` |
| `projectedShadow` | no | `\| { readonly width: number; readonly height: number; readonly rgba: Uint8Array; } \| undefined` |
| `submitTradeoff` | yes | `VirtualShadowMapWebGpuSubmitTradeoff` |

### VirtualShadowMapCacheMode

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapCacheMode = 'cached' | 'uncached'`

### VirtualShadowMapClipmapLevelCount

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapClipmapLevelCount = 2 | 3`

### VirtualShadowMapClusterLevelAttribution

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapClusterLevelAttribution { candidateInstances; candidateClusters; rejectedByBounds; rejectedByPageTest; uniqueClustersEmitted; uniqueClusterTriangles; clusterWindowPairs; crossWindowExtraPairs, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `candidateInstances` | yes | `number` |
| `candidateClusters` | yes | `number` |
| `rejectedByBounds` | yes | `number` |
| `rejectedByPageTest` | yes | `number` |
| `uniqueClustersEmitted` | yes | `number` |
| `uniqueClusterTriangles` | yes | `number` |
| `clusterWindowPairs` | yes | `number` |
| `crossWindowExtraPairs` | yes | `number` |
| `crossWindowReplicationRatio` | yes | `number` |
| `windowChecks` | yes | `number` |
| `unconvergedWindowChecks` | yes | `number` |
| `copiedIndices` | yes | `number` |
| `copiedIndexBytes` | yes | `number` |
| `duplicatedTriangles` | yes | `number` |
| `actualDepthRasterDraws` | yes | `number` |

### VirtualShadowMapController

- **Kind**: `class`
- **Signature**: `class VirtualShadowMapController { hasRetainedState(), invalidate(), invalidateLevel(), notifyCameraCut(), markBoundsOverflow(), recordInvalidatedWorldBounds(), capturePendingShadowBounds(), readPublishedCommittedProjState() }`

### VirtualShadowMapCostAccounting

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapCostAccounting { state; residentCounterWords; residentCounterBytes; residentWindowTrailerBytes; fineAttributionAtomicsActive; backgroundReadbackActive }`

| Member | Required | Type |
|---|---|---|
| `state` | yes | `VirtualShadowMapTelemetryState` |
| `residentCounterWords` | yes | `number` |
| `residentCounterBytes` | yes | `number` |
| `residentWindowTrailerBytes` | yes | `number` |
| `fineAttributionAtomicsActive` | yes | `boolean` |
| `backgroundReadbackActive` | yes | `boolean` |

### VirtualShadowMapCoverageAssessment

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapCoverageAssessment { poolCapacityPages; minimumOuterCoveragePagesRequired; coverageSatisfied; coverageFailureReason }`

| Member | Required | Type |
|---|---|---|
| `poolCapacityPages` | yes | `number \| null` |
| `minimumOuterCoveragePagesRequired` | yes | `number` |
| `coverageSatisfied` | yes | `boolean` |
| `coverageFailureReason` | yes | `VirtualShadowMapCoverageFailureReason \| null` |

### VirtualShadowMapCoverageFailureReason

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapCoverageFailureReason = | 'outer-coverage-exceeds-pool-capacity' | 'outer-window-overflow' | 'outer-index-overflow' | 'outside-outer-clipmap' | 'unmapped-receiver-pages'`

### VirtualShadowMapCrossLevelReason

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapCrossLevelReason = | 'exact-wanted' | 'out-of-bounds' | 'center-page-missing' | 'filter-neighbor-incomplete' | 'unmapped' | 'outside-clipmap'`

### VirtualShadowMapDebugMode

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapDebugMode = | 'vsm-pages' | 'vsm-slots' | 'vsm-invalidation' | 'vsm-fallback' | 'vsm-wanted-level' | 'vsm-sampled-level' | 'vsm-cross-level-reason'`

### VirtualShadowMapDeclarativeLevelPolicy

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapDeclarativeLevelPolicy { kind?; nearRadiusRatio?; middleRadiusRatio?; resolutionLodBias?; distanceMetric? }`

| Member | Required | Type |
|---|---|---|
| `kind` | no | `'distance-clipmap' \| undefined` |
| `nearRadiusRatio` | no | `number \| undefined` |
| `middleRadiusRatio` | no | `number \| undefined` |
| `resolutionLodBias` | no | `number \| undefined` |
| `distanceMetric` | no | `VirtualShadowMapDistanceMetric \| undefined` |

### VirtualShadowMapDirtyTarget

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapDirtyTarget = VirtualShadowMapLevelId | 'all'`

### VirtualShadowMapDistanceMetric

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapDistanceMetric = 'radial-3d' | 'light-xy-chebyshev'`

### VirtualShadowMapDynamicBudgetDiagnostics

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapDynamicBudgetDiagnostics { enabled; currentLodBias; loadLimit; maxLodBias; lastObservedLoad; lastSignedFreePages; lastUniqueDemandPages; lastServedPages, … (+21) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `currentLodBias` | yes | `number` |
| `loadLimit` | yes | `number` |
| `maxLodBias` | yes | `number` |
| `lastObservedLoad` | yes | `number \| null` |
| `lastSignedFreePages` | yes | `number \| null` |
| `lastUniqueDemandPages` | yes | `number \| null` |
| `lastServedPages` | yes | `number \| null` |
| `lastPoolShortagePages` | yes | `number \| null` |
| `lastRollbackPages` | yes | `number \| null` |
| `lastMustResidentPages` | yes | `number \| null` |
| `lastEvictableCachedPages` | yes | `number \| null` |
| `lastUnsatisfiedDemandPages` | yes | `number \| null` |
| `lastFeedbackFrameIndex` | yes | `number \| null` |
| `lastFeedbackAgeFrames` | yes | `number \| null` |
| `lastOverBudgetFrameIndex` | yes | `number \| null` |
| `feedbackReadbackInFlight` | yes | `boolean` |
| `feedbackReadbacksIssued` | yes | `number` |
| `feedbackTicketsReclaimed` | yes | `number` |
| `drainingOrphanTickets` | yes | `number` |
| `feedbackUpdatesApplied` | yes | `number` |
| `droppedStaleFeedbacks` | yes | `number` |
| `transportMode` | no | `'disabled' \| 'pooled-in-frame' \| 'legacy-out-of-frame' \| 'async-promise'` |
| `pressureEpoch` | no | `number` |
| `inFlightCount` | no | `number` |
| `peakInFlightCount` | no | `number` |
| `maxInFlightSlots` | no | `number` |
| `recoveryLoadLimit` | no | `number` |
| `poolStats` | no | `KernelFrameReadbackPoolStats \| null` |

### VirtualShadowMapDynamicBudgetOptions

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapDynamicBudgetOptions { enabled?; loadLimit?; maxLodBias?; overBudgetLerp?; recoveryLerp?; recoveryDelayFrames?; maxFeedbackAgeFrames?; recoveryLoadRatio? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | no | `boolean \| undefined` |
| `loadLimit` | no | `number \| undefined` |
| `maxLodBias` | no | `number \| undefined` |
| `overBudgetLerp` | no | `number \| undefined` |
| `recoveryLerp` | no | `number \| undefined` |
| `recoveryDelayFrames` | no | `number \| undefined` |
| `maxFeedbackAgeFrames` | no | `number \| undefined` |
| `recoveryLoadRatio` | no | `number \| undefined` |

### VirtualShadowMapFallbackReason

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapFallbackReason = | 'disabled' | 'compute-unsupported' | 'non-deferred-path' | 'msaa-unsupported' | 'no-directional-shadow-light' | 'multiple-directional-shadow-lights' | 'unsuppo…`

### VirtualShadowMapFrameDiagnostics

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapFrameDiagnostics { enabled; active; fallbackReason?; debugMode?; clipmapLevels; levels; selectionThresholds; dynamicBudget, … (+49) }`

### VirtualShadowMapGpuTelemetry

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapGpuTelemetry { frameIndex; projectionGeneration; requestedPages; hitPages; allocatedPages; invalidatedRedrawPages; retainedUnrequestedPages; evictedPages, … (+72) }`

### VirtualShadowMapInspectionBuffers

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapInspectionBuffers { pageTableBuffer; pageFlagsBuffer; slotMetaBuffer; depthPoolBuffer; countersBuffer; windowsBuffer; clearIndirectBuffer }`

| Member | Required | Type |
|---|---|---|
| `pageTableBuffer` | yes | `BufferId` |
| `pageFlagsBuffer` | yes | `BufferId` |
| `slotMetaBuffer` | yes | `BufferId` |
| `depthPoolBuffer` | yes | `BufferId` |
| `countersBuffer` | yes | `BufferId` |
| `windowsBuffer` | yes | `BufferId` |
| `clearIndirectBuffer` | yes | `BufferId` |

### VirtualShadowMapInvalidationKind

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapInvalidationKind = | 'cold-start' | 'light-direction-changed' | 'uncached-stop-rebuild' | 'depth-range-shift' | 'bounds-update' | 'bounds-history-overflow' | 'config-changed' | '…`

### VirtualShadowMapLevelAttribution

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapLevelAttribution { level; requestedPages; uniqueDemandPages; servedPages; poolShortagePages; windowOverflowRollbackPages; indexOverflowRollbackPages; hitPages, … (+21) }`

| Member | Required | Type |
|---|---|---|
| `level` | yes | `VirtualShadowMapLevelId` |
| `requestedPages` | yes | `number` |
| `uniqueDemandPages` | yes | `number` |
| `servedPages` | yes | `number` |
| `poolShortagePages` | yes | `number` |
| `windowOverflowRollbackPages` | yes | `number` |
| `indexOverflowRollbackPages` | yes | `number` |
| `hitPages` | yes | `number` |
| `allocatedPages` | yes | `number` |
| `invalidatedRedrawPages` | yes | `number` |
| `writablePages` | yes | `number` |
| `validResidentPages` | yes | `number` |
| `missingPages` | yes | `number` |
| `wantedReceiverPixels` | yes | `number` |
| `wantedReceiverPixelRatio` | yes | `number` |
| `sampledReceiverPixels` | yes | `number` |
| `sampledReceiverPixelRatio` | yes | `number` |
| `writablePageBounds` | yes | `VirtualShadowMapPageRectBounds` |
| `activeWindowCount` | yes | `number` |
| `overflowWindows` | yes | `number` |
| `regular` | yes | `VirtualShadowMapRegularLevelAttribution` |
| `cluster` | yes | `VirtualShadowMapClusterLevelAttribution` |
| `candidateInstances` | yes | `number` |
| `candidateClusters` | yes | `number` |
| `rejectedByPageTest` | yes | `number` |
| `uniqueClustersEmitted` | yes | `number` |
| `clusterWindowPairs` | yes | `number` |
| `copiedIndexBytes` | yes | `number` |
| `actualDepthRasterDraws` | yes | `number` |

### VirtualShadowMapLevelId

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapLevelId = 'near' | 'middle' | 'outer'`

### VirtualShadowMapLevelSelectionContext

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapLevelSelectionContext { clipmapLevels; firstLevelExtent; middleLevelExtent; outerLevelExtent; shadowDistance; cameraPosition; cameraForward; clipmapOrigin, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `clipmapLevels` | yes | `VirtualShadowMapClipmapLevelCount` |
| `firstLevelExtent` | yes | `number` |
| `middleLevelExtent` | yes | `number` |
| `outerLevelExtent` | yes | `number` |
| `shadowDistance` | yes | `number` |
| `cameraPosition` | yes | `readonly [number, number, number]` |
| `cameraForward` | yes | `readonly [number, number, number]` |
| `clipmapOrigin` | yes | `readonly [number, number, number]` |
| `baseLodBias` | yes | `number` |
| `dynamicLodBias` | yes | `number` |
| `effectiveLodBias` | yes | `number` |

### VirtualShadowMapLevelSelectionPolicy

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapLevelSelectionPolicy = | VirtualShadowMapDeclarativeLevelPolicy | ((context: VirtualShadowMapLevelSelectionContext) => VirtualShadowMapLevelSelectionThresholds)`

### VirtualShadowMapLevelSelectionThresholds

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapLevelSelectionThresholds { nearMaxDistance; middleMaxDistance; selectionOrigin?; distanceMetric? }`

| Member | Required | Type |
|---|---|---|
| `nearMaxDistance` | yes | `number` |
| `middleMaxDistance` | yes | `number` |
| `selectionOrigin` | no | `readonly [number, number, number] \| undefined` |
| `distanceMetric` | no | `VirtualShadowMapDistanceMetric \| undefined` |

### VirtualShadowMapLevelSummary

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapLevelSummary { level; fullWidth; worldPerPage; worldPerTexel; pageDim; pageTableRowOffset; pageTableEntryOffset; deltaPageX, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `level` | yes | `VirtualShadowMapLevelId` |
| `fullWidth` | yes | `number` |
| `worldPerPage` | yes | `number` |
| `worldPerTexel` | yes | `number` |
| `pageDim` | yes | `number` |
| `pageTableRowOffset` | yes | `number` |
| `pageTableEntryOffset` | yes | `number` |
| `deltaPageX` | yes | `number` |
| `deltaPageY` | yes | `number` |

### VirtualShadowMapLifecycleTelemetry

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapLifecycleTelemetry { poolAllocations; poolRetirements; pendingRetirements; retiringBufferBytes; deviceRecoveryResets; droppedLateReadbacks }`

| Member | Required | Type |
|---|---|---|
| `poolAllocations` | yes | `number` |
| `poolRetirements` | yes | `number` |
| `pendingRetirements` | yes | `number` |
| `retiringBufferBytes` | yes | `number` |
| `deviceRecoveryResets` | yes | `number` |
| `droppedLateReadbacks` | yes | `number` |

### VirtualShadowMapOptions

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapOptions { enabled?; clipmapLevels?; maxPhysicalPages?; maxPoolBytes?; firstLevelExtent?; middleLevelExtent?; snapPages?; maxRasterWindows?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | no | `boolean \| undefined` |
| `clipmapLevels` | no | `VirtualShadowMapClipmapLevelCount \| undefined` |
| `maxPhysicalPages` | no | `number \| undefined` |
| `maxPoolBytes` | no | `number \| undefined` |
| `firstLevelExtent` | no | `number \| undefined` |
| `middleLevelExtent` | no | `number \| undefined` |
| `snapPages` | no | `number \| undefined` |
| `maxRasterWindows` | no | `number \| undefined` |
| `maxWindowClusterIndices` | no | `number \| undefined` |
| `debugMode` | no | `VirtualShadowMapDebugMode \| undefined` |
| `attributionStats` | no | `boolean \| undefined` |
| `captureProjectedShadow` | no | `boolean \| undefined` |
| `disablePageRectBoundsConvergence` | no | `boolean \| undefined` |
| `levelSelectionPolicy` | no | `VirtualShadowMapLevelSelectionPolicy \| undefined` |
| `dynamicBudget` | no | `boolean \| VirtualShadowMapDynamicBudgetOptions \| undefined` |

### VirtualShadowMapOwnershipSnapshot

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapOwnershipSnapshot { frameIndex; committedSubmissionSerial; projectionGeneration; clipmapLevels; maxPhysicalPages; occupiedSlots; currentGenerationOccupiedSlots; staleGenerationOccupiedSlots, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `frameIndex` | yes | `number` |
| `committedSubmissionSerial` | yes | `number` |
| `projectionGeneration` | yes | `number` |
| `clipmapLevels` | yes | `VirtualShadowMapClipmapLevelCount` |
| `maxPhysicalPages` | yes | `number` |
| `occupiedSlots` | yes | `number` |
| `currentGenerationOccupiedSlots` | yes | `number` |
| `staleGenerationOccupiedSlots` | yes | `number` |
| `dirtyOccupiedSlots` | yes | `number` |
| `mappedTableEntries` | yes | `number` |
| `mappedFinePages` | yes | `number` |
| `mappedNearPages` | yes | `number` |
| `mappedMiddlePages` | yes | `number` |
| `mappedOuterPages` | yes | `number` |
| `writablePages` | yes | `number` |
| `cacheHitPages` | yes | `number` |
| `staleProjectionMappedPages` | yes | `number` |
| `oldProjectionValidHits` | yes | `number` |
| `bidirectionalOwnershipErrors` | yes | `number` |

### VirtualShadowMapPageRectBounds

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapPageRectBounds { empty; minPageX; minPageY; maxPageX; maxPageY; tableMinPageY; tableMaxPageY; widthPages, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `empty` | yes | `boolean` |
| `minPageX` | yes | `number` |
| `minPageY` | yes | `number` |
| `maxPageX` | yes | `number` |
| `maxPageY` | yes | `number` |
| `tableMinPageY` | yes | `number` |
| `tableMaxPageY` | yes | `number` |
| `widthPages` | yes | `number` |
| `heightPages` | yes | `number` |
| `areaPages` | yes | `number` |

### VirtualShadowMapPixelAttributionSummary

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapPixelAttributionSummary { receiverPixels; resolvedPixels; unmappedPixels; outsideClipmapPixels; wantedByLevel; sampledByLevel; sampledShareByLevel; crossLevelReasons, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `receiverPixels` | yes | `number` |
| `resolvedPixels` | yes | `number` |
| `unmappedPixels` | yes | `number` |
| `outsideClipmapPixels` | yes | `number` |
| `wantedByLevel` | yes | `{ readonly near: number; readonly middle: number; readonly outer: number; }` |
| `sampledByLevel` | yes | `{ readonly near: number; readonly middle: number; readonly outer: number; }` |
| `sampledShareByLevel` | yes | `{ readonly near: number; readonly middle: number; readonly outer: number; }` |
| `crossLevelReasons` | yes | `{ readonly exactWanted: number; readonly outOfBounds: number; readonly centerPageMissing: number; r…` |
| `transitions` | yes | `{ readonly nearToMiddle: number; readonly nearToOuter: number; readonly middleToOuter: number; }` |

### VirtualShadowMapProjectedPixelMeta

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapProjectedPixelMeta { isReceiver; resolved; visibility; contactShadow; wantedLevel; sampledLevel; crossLevelReason; centerCacheHit }`

| Member | Required | Type |
|---|---|---|
| `isReceiver` | yes | `boolean` |
| `resolved` | yes | `boolean` |
| `visibility` | yes | `number` |
| `contactShadow` | yes | `number` |
| `wantedLevel` | yes | `VirtualShadowMapLevelId \| null` |
| `sampledLevel` | yes | `VirtualShadowMapLevelId \| null` |
| `crossLevelReason` | yes | `VirtualShadowMapCrossLevelReason \| null` |
| `centerCacheHit` | yes | `boolean` |

### VirtualShadowMapProjectedRoiSummary

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapProjectedRoiSummary { roi; totalRoiPixels; meanVisibility; cacheHitReceiverPixels }`

| Member | Required | Type |
|---|---|---|
| `roi` | yes | `{ readonly x: number; readonly y: number; readonly width: number; readonly height: number; }` |
| `totalRoiPixels` | yes | `number` |
| `meanVisibility` | yes | `number` |
| `cacheHitReceiverPixels` | yes | `number` |

### VirtualShadowMapRegularLevelAttribution

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapRegularLevelAttribution { candidateInstances; rejectedByBounds; rejectedByPageTest; uniqueInstancesEmitted; instanceWindowPairs; windowChecks; unconvergedWindowChecks; copiedIndexBytes, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `candidateInstances` | yes | `number` |
| `rejectedByBounds` | yes | `number` |
| `rejectedByPageTest` | yes | `number` |
| `uniqueInstancesEmitted` | yes | `number` |
| `instanceWindowPairs` | yes | `number` |
| `windowChecks` | yes | `number` |
| `unconvergedWindowChecks` | yes | `number` |
| `copiedIndexBytes` | yes | `number` |
| `duplicatedTriangles` | yes | `number` |
| `actualDepthRasterDraws` | yes | `number` |

### VirtualShadowMapSubmissionState

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapSubmissionState = 'prepared' | 'committed' | 'discarded'`

### VirtualShadowMapTelemetryState

- **Kind**: `type`
- **Signature**: `type VirtualShadowMapTelemetryState = 'disabled' | 'enabled-unattributed' | 'attributing'`

### VirtualShadowMapWebGpuSubmitTradeoff

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapWebGpuSubmitTradeoff { indirectDrawCommandCount; nonEmptyClusterIndirectDrawCount; copiedIndices; currentCopiedIndexBytes; currentRasterStorageBindings; distinctVertexIndicesLowerBound; hypotheticalNonIndexedVertexInvocations; hypotheticalClusterRecordBytes, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `indirectDrawCommandCount` | yes | `number` |
| `nonEmptyClusterIndirectDrawCount` | yes | `number` |
| `copiedIndices` | yes | `number` |
| `currentCopiedIndexBytes` | yes | `number` |
| `currentRasterStorageBindings` | yes | `number` |
| `distinctVertexIndicesLowerBound` | yes | `number \| null` |
| `hypotheticalNonIndexedVertexInvocations` | yes | `number` |
| `hypotheticalClusterRecordBytes` | yes | `number` |
| `hypotheticalExtraVertexStorageBindings` | yes | `number` |
| `actualDepthWriteCount` | yes | `null` |

### VirtualShadowMapWindowAttribution

- **Kind**: `interface`
- **Signature**: `interface VirtualShadowMapWindowAttribution { windowIndex; level; originPageX; originPageY; levelOriginPageY; writablePageBounds; writablePageCount; regularInstancesEmitted, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `windowIndex` | yes | `number` |
| `level` | yes | `VirtualShadowMapLevelId` |
| `originPageX` | yes | `number` |
| `originPageY` | yes | `number` |
| `levelOriginPageY` | yes | `number` |
| `writablePageBounds` | yes | `VirtualShadowMapPageRectBounds` |
| `writablePageCount` | yes | `number` |
| `regularInstancesEmitted` | yes | `number` |
| `clusterInstancesEmitted` | yes | `number` |
| `copiedIndices` | yes | `number` |
| `copiedIndexBytes` | yes | `number` |
| `copiedTriangles` | yes | `number` |
| `rolledBackByOverflow` | yes | `boolean` |

### VISIBILITY_BIN_META_BYTES

- **Kind**: `const`
- **Signature**: `16`

### VISIBILITY_BINNING_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `32`

### VISIBILITY_DRAW_ROW_BYTES

- **Kind**: `const`
- **Signature**: `16`

### VISIBILITY_DRAW_ROW_WORDS

- **Kind**: `const`
- **Signature**: `4`

### VISIBILITY_INDEX_KIND_NONE

- **Kind**: `const`
- **Signature**: `0`

### VISIBILITY_INDEX_KIND_UINT16

- **Kind**: `const`
- **Signature**: `1`

### VISIBILITY_INDEX_KIND_UINT32

- **Kind**: `const`
- **Signature**: `2`

### VISIBILITY_INDIRECT_ARGS_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `16`

### VISIBILITY_LAYOUT_BASE_MASK

- **Kind**: `const`
- **Signature**: `255`
- **Summary**: Optional bit flags packed above the 8-bit canonical vertex layout ID in `MeshSlice.layoutId`.

### VISIBILITY_LAYOUT_EXTRA_UV_MASK_SHIFT

- **Kind**: `const`
- **Signature**: `16`

### VISIBILITY_LAYOUT_FLAG_LEGACY_SPLIT_STREAMS

- **Kind**: `const`
- **Signature**: `512`

### VISIBILITY_LAYOUT_FLAG_SEPARATE_COLOR_STREAM

- **Kind**: `const`
- **Signature**: `256`

### VISIBILITY_MESH_SLICE_BYTES

- **Kind**: `const`
- **Signature**: `32`

### VISIBILITY_MESH_SLICE_WORDS

- **Kind**: `const`
- **Signature**: `8`

### VISIBILITY_RASTER_MANUAL_INDEX_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VISIBILITY_RASTER_PRIMITIVE_INDEX_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VISIBILITY_SHADE_BINDING_BIN_META

- **Kind**: `const`
- **Signature**: `4`

### VISIBILITY_SHADE_BINDING_DRAW_ROWS

- **Kind**: `const`
- **Signature**: `6`

### VISIBILITY_SHADE_BINDING_HIT_TEXTURE

- **Kind**: `const`
- **Signature**: `3`

### VISIBILITY_SHADE_BINDING_INDEX_WORDS

- **Kind**: `const`
- **Signature**: `10`

### VISIBILITY_SHADE_BINDING_MATERIAL_BASE

- **Kind**: `const`
- **Signature**: `16`

### VISIBILITY_SHADE_BINDING_MATERIAL_UNIFORM

- **Kind**: `const`
- **Signature**: `2`

### VISIBILITY_SHADE_BINDING_MESH_SLICES

- **Kind**: `const`
- **Signature**: `7`

### VISIBILITY_SHADE_BINDING_OUT_GBUFFER_A

- **Kind**: `const`
- **Signature**: `12`

### VISIBILITY_SHADE_BINDING_OUT_GBUFFER_B

- **Kind**: `const`
- **Signature**: `13`

### VISIBILITY_SHADE_BINDING_OUT_GBUFFER_C

- **Kind**: `const`
- **Signature**: `14`

### VISIBILITY_SHADE_BINDING_OUT_GBUFFER_D

- **Kind**: `const`
- **Signature**: `15`

### VISIBILITY_SHADE_BINDING_OUT_HDR

- **Kind**: `const`
- **Signature**: `11`

### VISIBILITY_SHADE_BINDING_SCENE_OBJECTS

- **Kind**: `const`
- **Signature**: `8`

### VISIBILITY_SHADE_BINDING_SHADE_UNIFORM

- **Kind**: `const`
- **Signature**: `1`

### VISIBILITY_SHADE_BINDING_VERTEX_WORDS

- **Kind**: `const`
- **Signature**: `9`

### VISIBILITY_SHADE_BINDING_VIEW_UNIFORM

- **Kind**: `const`
- **Signature**: `0`

### VISIBILITY_SHADE_BINDING_WORK_ITEMS

- **Kind**: `const`
- **Signature**: `5`

### VISIBILITY_SHADE_DEFAULT_ENTRY_POINT

- **Kind**: `const`
- **Signature**: `"cs_shade_compact_gbuffer"`

### VISIBILITY_SHADE_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `32`

### VISIBILITY_SHADE_WORKGROUP_SIZE

- **Kind**: `const`
- **Signature**: `64`

### VisibilityBinGeometryPageSet

- **Kind**: `interface`
- **Signature**: `interface VisibilityBinGeometryPageSet { vertexPageId; indexPageId }`

| Member | Required | Type |
|---|---|---|
| `vertexPageId` | yes | `string \| number` |
| `indexPageId` | yes | `string \| number \| null` |

### VisibilityBinningUniformInput

- **Kind**: `interface`
- **Signature**: `interface VisibilityBinningUniformInput { viewOriginX; viewOriginY; viewWidth; viewHeight; binCount; maxWorkgroupsPerDim; totalPixels }`

| Member | Required | Type |
|---|---|---|
| `viewOriginX` | yes | `number` |
| `viewOriginY` | yes | `number` |
| `viewWidth` | yes | `number` |
| `viewHeight` | yes | `number` |
| `binCount` | yes | `number` |
| `maxWorkgroupsPerDim` | yes | `number` |
| `totalPixels` | yes | `number` |

### VisibilityBinSamplerBinding

- **Kind**: `interface`
- **Signature**: `interface VisibilityBinSamplerBinding { binding; samplerId }`

| Member | Required | Type |
|---|---|---|
| `binding` | yes | `number` |
| `samplerId` | yes | `string \| number` |

### VisibilityBinTextureBinding

- **Kind**: `interface`
- **Signature**: `interface VisibilityBinTextureBinding { binding; textureViewId; aspect? }`

| Member | Required | Type |
|---|---|---|
| `binding` | yes | `number` |
| `textureViewId` | yes | `string \| number` |
| `aspect` | no | `string \| undefined` |

### VisibilityBinUniformBinding

- **Kind**: `interface`
- **Signature**: `interface VisibilityBinUniformBinding { bufferId; byteOffset; byteLength }`

| Member | Required | Type |
|---|---|---|
| `bufferId` | yes | `string \| number` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |

### VisibilityBufferActualLimits

- **Kind**: `interface`
- **Signature**: `interface VisibilityBufferActualLimits { supportsCompute; supportsPrimitiveIndex; storageTextures; storageBuffers; sampledTextures; samplers; uniformBuffers; maxWorkgroupsPerDimension, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `supportsCompute` | yes | `boolean` |
| `supportsPrimitiveIndex` | yes | `boolean` |
| `storageTextures` | yes | `number` |
| `storageBuffers` | yes | `number` |
| `sampledTextures` | yes | `number` |
| `samplers` | yes | `number` |
| `uniformBuffers` | yes | `number` |
| `maxWorkgroupsPerDimension` | yes | `number` |
| `maxStorageBufferBindingSize` | yes | `number` |
| `maxBufferSize` | yes | `number` |

### VisibilityBufferController

- **Kind**: `class`
- **Signature**: `class VisibilityBufferController { setMaxCachedSurfaceShadePrograms(), hasWorkingGpuBuffers(), hasRetainedState(), prepareQueueSets(), beginBatch(), endBatch(), retireBuffer(), flushRetiredBuffers() }`

### VisibilityBufferFailureStage

- **Kind**: `type`
- **Signature**: `type VisibilityBufferFailureStage = | 'view-admission' | 'draw-admission' | 'material-eligibility' | 'capacity-validation' | 'shader-compilation'`

### VisibilityBufferFallbackTrigger

- **Kind**: `interface`
- **Signature**: `interface VisibilityBufferFallbackTrigger { objectId; sceneRow; meshId; submeshIndex; materialId }`

| Member | Required | Type |
|---|---|---|
| `objectId` | yes | `number` |
| `sceneRow` | yes | `number` |
| `meshId` | yes | `MeshId` |
| `submeshIndex` | yes | `number` |
| `materialId` | yes | `MaterialId` |

### VisibilityBufferFrameDiagnostics

- **Kind**: `interface`
- **Signature**: `interface VisibilityBufferFrameDiagnostics { view; requested; active; selectedPipeline; shadeMode; rasterMode; firstFailingStage?; reason?, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `string` |
| `requested` | yes | `boolean` |
| `active` | yes | `boolean` |
| `selectedPipeline` | yes | `'visibility-buffer' \| 'standard-deferred' \| 'forward'` |
| `shadeMode` | yes | `VisibilityBufferShadeMode` |
| `rasterMode` | yes | `VisibilityBufferRasterMode` |
| `firstFailingStage` | no | `VisibilityBufferFailureStage \| undefined` |
| `reason` | no | `string \| undefined` |
| `detail` | no | `string \| undefined` |
| `rejection` | no | `VisibilityMaterialRejection \| undefined` |
| `trigger` | no | `VisibilityBufferFallbackTrigger \| undefined` |
| `requiredLimits` | yes | `VisibilityBufferRequiredLimits` |
| `actualLimits` | yes | `VisibilityBufferActualLimits` |
| `drawRowCount` | yes | `number` |
| `meshSliceCount` | yes | `number` |
| `shaderProgramCount` | yes | `number` |
| `bindingComboCount` | yes | `number` |
| `pageComboCount` | yes | `number` |
| `finalBinCount` | yes | `number` |
| `wgslBuildCount` | yes | `number` |
| `peakMeshRetiringBytes` | yes | `number` |

### VisibilityBufferInspectionBuffers

- **Kind**: `interface`
- **Signature**: `interface VisibilityBufferInspectionBuffers { width; height; binCount; drawRowCount; meshSliceCount; countBuffer; cursorBuffer; stateBuffer, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `binCount` | yes | `number` |
| `drawRowCount` | yes | `number` |
| `meshSliceCount` | yes | `number` |
| `countBuffer` | yes | `BufferId` |
| `cursorBuffer` | yes | `BufferId` |
| `stateBuffer` | yes | `BufferId` |
| `binMetaBuffer` | yes | `BufferId` |
| `indirectArgsBuffer` | yes | `BufferId` |
| `workBuffer` | yes | `BufferId` |
| `drawRowsBuffer` | yes | `BufferId` |
| `meshSlicesBuffer` | yes | `BufferId` |

### VisibilityBufferRasterMode

- **Kind**: `type`
- **Signature**: `type VisibilityBufferRasterMode = 'primitive-index' | 'manual-index' | 'none'`

### VisibilityBufferRequiredLimits

- **Kind**: `interface`
- **Signature**: `interface VisibilityBufferRequiredLimits { maxWorkgroupsPerDimension; workBufferBytes; binBufferBytes; drawRowBufferBytes; meshSliceBufferBytes }`

| Member | Required | Type |
|---|---|---|
| `maxWorkgroupsPerDimension` | yes | `number` |
| `workBufferBytes` | yes | `number` |
| `binBufferBytes` | yes | `number` |
| `drawRowBufferBytes` | yes | `number` |
| `meshSliceBufferBytes` | yes | `number` |

### VisibilityBufferShadeMode

- **Kind**: `type`
- **Signature**: `type VisibilityBufferShadeMode = 'surface' | 'fixed-value'`

### VisibilityCapacityValidationInput

- **Kind**: `interface`
- **Signature**: `interface VisibilityCapacityValidationInput { width; height; binCount; drawRowCount; meshSliceCount; requiredStageLimits; actualLimits }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `binCount` | yes | `number` |
| `drawRowCount` | yes | `number` |
| `meshSliceCount` | yes | `number` |
| `requiredStageLimits` | yes | `VisibilityRequiredStageLimits` |
| `actualLimits` | yes | `VisibilityBufferActualLimits` |

### VisibilityCapacityValidationResult

- **Kind**: `interface`
- **Signature**: `interface VisibilityCapacityValidationResult { ok; reason?; detail?; pixelCount; maxGroups; maxGx; maxGy; requiredLimits }`

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `boolean` |
| `reason` | no | `string \| undefined` |
| `detail` | no | `string \| undefined` |
| `pixelCount` | yes | `number` |
| `maxGroups` | yes | `number` |
| `maxGx` | yes | `number` |
| `maxGy` | yes | `number` |
| `requiredLimits` | yes | `VisibilityBufferRequiredLimits` |

### VisibilityCustomSurfaceExtraSpec

- **Kind**: `interface`
- **Signature**: `interface VisibilityCustomSurfaceExtraSpec { surfaceModuleWgsl; extraBindings?; forceTier0Layout?; extraParamVec4Count? }`

| Member | Required | Type |
|---|---|---|
| `surfaceModuleWgsl` | yes | `string` |
| `extraBindings` | no | `readonly CompactShadeBindingEntry[] \| undefined` |
| `forceTier0Layout` | no | `boolean \| undefined` |
| `extraParamVec4Count` | no | `number \| undefined` |

### VisibilityDerivativePolicy

- **Kind**: `type`
- **Signature**: `type VisibilityDerivativePolicy = | 'analytic-pixel' | 'analytic-traceable-uv' | 'explicit-grad-only'`

### VisibilityDrawRow

- **Kind**: `interface`
- **Signature**: `interface VisibilityDrawRow { bin; meshSlice; instanceRow; materialRow }`

| Member | Required | Type |
|---|---|---|
| `bin` | yes | `number` |
| `meshSlice` | yes | `number` |
| `instanceRow` | yes | `number` |
| `materialRow` | yes | `number` |

### VisibilityIndexKind

- **Kind**: `type`
- **Signature**: `type VisibilityIndexKind = | typeof VISIBILITY_INDEX_KIND_NONE | typeof VISIBILITY_INDEX_KIND_UINT16 | typeof VISIBILITY_INDEX_KIND_UINT32`

### VisibilityMaterialEligibilityInput

- **Kind**: `interface`
- **Signature**: `interface VisibilityMaterialEligibilityInput { transparent?; additive?; multiplicativeBlend?; premultipliedAlpha?; blendMode?; unlit?; forwardOnlyInDeferred?; hasMorphTargets?, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `transparent` | no | `boolean \| undefined` |
| `additive` | no | `boolean \| undefined` |
| `multiplicativeBlend` | no | `boolean \| undefined` |
| `premultipliedAlpha` | no | `boolean \| undefined` |
| `blendMode` | no | `string \| undefined` |
| `unlit` | no | `boolean \| undefined` |
| `forwardOnlyInDeferred` | no | `boolean \| undefined` |
| `hasMorphTargets` | no | `boolean \| undefined` |
| `includeIndexBuffer` | no | `boolean \| undefined` |
| `depthWrite` | no | `boolean \| undefined` |
| `depthTest` | no | `boolean \| undefined` |
| `depthCompare` | no | `GPUCompareFunction \| undefined` |
| `stencilRef` | no | `number \| undefined` |
| `customFragmentWgsl` | no | `string \| undefined` |
| `customEntryPoint` | no | `string \| undefined` |
| `view` | no | `VisibilityViewEligibilityContext \| undefined` |

### VisibilityMaterialEligibilityResult

- **Kind**: `type`
- **Signature**: `type VisibilityMaterialEligibilityResult = | { readonly eligible: true; readonly tier: 0 | 1; readonly derivativePolicy: VisibilityDerivativePolicy; readonly loweredSurfaceModuleWgsl?: string | undef…`

### VisibilityMaterialRejection

- **Kind**: `type`
- **Signature**: `type VisibilityMaterialRejection = | { readonly code: 'alpha-masked-or-discard'; readonly source: | 'alpha-mode' | 'alpha-hash' | 'alpha-to-coverage' | 'clipping-planes' | 'wgsl-discard'; readonly de…`

### VisibilityMeshLayoutPackOptions

- **Kind**: `interface`
- **Signature**: `interface VisibilityMeshLayoutPackOptions { baseLayoutId; hasSeparateColorStream?; legacySplitStreams?; extraUvChannelMask? }`

| Member | Required | Type |
|---|---|---|
| `baseLayoutId` | yes | `number` |
| `hasSeparateColorStream` | no | `boolean \| undefined` |
| `legacySplitStreams` | no | `boolean \| undefined` |
| `extraUvChannelMask` | no | `number \| undefined` |

### VisibilityMeshSlice

- **Kind**: `interface`
- **Signature**: `interface VisibilityMeshSlice { vertexByteBase; vertexStride; vertexCount; indexByteBase; indexCount; indexKind; baseVertex; layoutId }`

| Member | Required | Type |
|---|---|---|
| `vertexByteBase` | yes | `number` |
| `vertexStride` | yes | `number` |
| `vertexCount` | yes | `number` |
| `indexByteBase` | yes | `number` |
| `indexCount` | yes | `number` |
| `indexKind` | yes | `VisibilityIndexKind` |
| `baseVertex` | yes | `number` |
| `layoutId` | yes | `number` |

### VisibilityPrepareViewInput

- **Kind**: `interface`
- **Signature**: `interface VisibilityPrepareViewInput { viewName?; requested; shadeMode?; forceManualIndexRaster?; deferredPath; compactGbuffer; compactGbufferChannels; hasTemporalAttachment, … (+24) }`

| Member | Required | Type |
|---|---|---|
| `viewName` | no | `string \| undefined` |
| `requested` | yes | `boolean` |
| `shadeMode` | no | `VisibilityBufferShadeMode \| undefined` |
| `forceManualIndexRaster` | no | `boolean \| undefined` |
| `deferredPath` | yes | `boolean` |
| `compactGbuffer` | yes | `boolean` |
| `compactGbufferChannels` | yes | `boolean` |
| `hasTemporalAttachment` | yes | `boolean` |
| `hasSubsurfaceAttachment` | yes | `boolean` |
| `hasVisibleSurfaceAttachment` | yes | `boolean` |
| `sampleCount` | yes | `number` |
| `multiView` | yes | `boolean` |
| `hasStencil` | yes | `boolean` |
| `velocityPrimedMainDepth` | yes | `boolean` |
| `twoPhaseOcclusion` | yes | `boolean` |
| `hasForwardOnlyDeferred` | yes | `boolean` |
| `unfoggedOpaque` | yes | `boolean` |
| `hdrFormat` | yes | `GPUTextureFormat` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `viewport` | no | `readonly [number, number, number, number] \| undefined` |
| `layerMask` | yes | `number` |
| `viewProj` | yes | `Float32Array` |
| `customDeferredQueueSet` | yes | `ReadonlySet<number>` |
| `excludedNonDeferredQueueSet` | yes | `ReadonlySet<number>` |
| `rowToObjectId` | yes | `ArrayLike<number> \| undefined` |
| `resolveObject` | yes | `(objectId: number) => DirectRowIndirectObjectInfo \| undefined` |
| `meshesById` | yes | `ReadonlyMap<MeshId, CachedMeshRecord>` |
| `materialsByKey` | yes | `ReadonlyMap<KernelResourceKey, CachedMaterialRecord>` |
| `materialMetaById` | yes | `ReadonlyMap<MaterialId, DirectRowIndirectMaterialMeta>` |
| `customShaders` | yes | `ReadonlyMap<KernelResourceKey, CachedCustomShaderRecord>` |
| `clusterLodPlan` | no | `ClusterLodPreparedViewPlan \| undefined` |

### VisibilityRejectionCode

- **Kind**: `type`
- **Signature**: `type VisibilityRejectionCode = VisibilityMaterialRejection['code']`

### VisibilityRequiredStageLimits

- **Kind**: `interface`
- **Signature**: `interface VisibilityRequiredStageLimits { storageTextures; storageBuffers; sampledTextures; samplers; uniformBuffers }`

| Member | Required | Type |
|---|---|---|
| `storageTextures` | yes | `number` |
| `storageBuffers` | yes | `number` |
| `sampledTextures` | yes | `number` |
| `samplers` | yes | `number` |
| `uniformBuffers` | yes | `number` |

### VisibilityShadeDeviceLimits

- **Kind**: `interface`
- **Signature**: `interface VisibilityShadeDeviceLimits { maxStorageTexturesPerShaderStage?; maxStorageBuffersPerShaderStage?; maxSampledTexturesPerShaderStage?; maxSamplersPerShaderStage?; maxUniformBuffersPerShaderStage? }`

| Member | Required | Type |
|---|---|---|
| `maxStorageTexturesPerShaderStage` | no | `number \| undefined` |
| `maxStorageBuffersPerShaderStage` | no | `number \| undefined` |
| `maxSampledTexturesPerShaderStage` | no | `number \| undefined` |
| `maxSamplersPerShaderStage` | no | `number \| undefined` |
| `maxUniformBuffersPerShaderStage` | no | `number \| undefined` |

### VisibilityShadeUniformInput

- **Kind**: `interface`
- **Signature**: `interface VisibilityShadeUniformInput { binIndex; workWidth; viewportOriginX?; viewportOriginY?; viewportWidth; viewportHeight; frontFace?; flags? }`

| Member | Required | Type |
|---|---|---|
| `binIndex` | yes | `number` |
| `workWidth` | yes | `number` |
| `viewportOriginX` | no | `number \| undefined` |
| `viewportOriginY` | no | `number \| undefined` |
| `viewportWidth` | yes | `number` |
| `viewportHeight` | yes | `number` |
| `frontFace` | no | `'ccw' \| 'cw' \| undefined` |
| `flags` | no | `number \| undefined` |

### VisibilityShadingBinKey

- **Kind**: `interface`
- **Signature**: `interface VisibilityShadingBinKey { computeProgramId; computeProgramVersion; compileConstants; bindGroupLayoutKey; textureBindings; samplerBindings; uniformBinding; materialParamVersion, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `computeProgramId` | yes | `string \| number` |
| `computeProgramVersion` | yes | `number` |
| `compileConstants` | yes | `readonly (readonly [string, number \| boolean])[]` |
| `bindGroupLayoutKey` | yes | `string \| number` |
| `textureBindings` | yes | `readonly VisibilityBinTextureBinding[]` |
| `samplerBindings` | yes | `readonly VisibilityBinSamplerBinding[]` |
| `uniformBinding` | yes | `VisibilityBinUniformBinding` |
| `materialParamVersion` | yes | `number` |
| `geometryPages` | yes | `VisibilityBinGeometryPageSet` |
| `outputLayoutKey` | yes | `string` |
| `derivativePolicy` | yes | `VisibilityDerivativePolicy` |

### VisibilityShadingBinRecord

- **Kind**: `interface`
- **Signature**: `interface VisibilityShadingBinRecord { binIndex; hash; key; drawCount }`

| Member | Required | Type |
|---|---|---|
| `binIndex` | yes | `number` |
| `hash` | yes | `number` |
| `key` | yes | `VisibilityShadingBinKey` |
| `drawCount` | yes | `number` |

### VisibilityShadingBinSummary

- **Kind**: `interface`
- **Signature**: `interface VisibilityShadingBinSummary { shaderProgramCount; bindingComboCount; pageComboCount; finalBinCount }`

| Member | Required | Type |
|---|---|---|
| `shaderProgramCount` | yes | `number` |
| `bindingComboCount` | yes | `number` |
| `pageComboCount` | yes | `number` |
| `finalBinCount` | yes | `number` |

### VisibilityShadingBinTable

- **Kind**: `class`
- **Signature**: `class VisibilityShadingBinTable { clear(), find(), getOrAssign(), incrementDrawCount(), summarize() }`
- **Summary**: Per-view dense `ShadingBin` registry (`0..B-1`).

### VisibilitySurfaceReconstructionWgslOptions

- **Kind**: `interface`
- **Signature**: `interface VisibilitySurfaceReconstructionWgslOptions { includeIndexBuffer?; includeTier1UvHelpers?; includeTriplanarHelpers? }`

| Member | Required | Type |
|---|---|---|
| `includeIndexBuffer` | no | `boolean \| undefined` |
| `includeTier1UvHelpers` | no | `boolean \| undefined` |
| `includeTriplanarHelpers` | no | `boolean \| undefined` |

### VisibilityViewEligibilityContext

- **Kind**: `interface`
- **Signature**: `interface VisibilityViewEligibilityContext { compactGbuffer?; compactChannels?; withTemporal?; sampleCount?; viewCount?; extraAttachmentCount?; deviceLimits? }`

| Member | Required | Type |
|---|---|---|
| `compactGbuffer` | no | `boolean \| undefined` |
| `compactChannels` | no | `boolean \| undefined` |
| `withTemporal` | no | `boolean \| undefined` |
| `sampleCount` | no | `number \| undefined` |
| `viewCount` | no | `number \| undefined` |
| `extraAttachmentCount` | no | `number \| undefined` |
| `deviceLimits` | no | `VisibilityShadeDeviceLimits \| undefined` |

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

### VSM_ALLOCATE_PAGES_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_CLEAR_DIRTY_SLOTS_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_CLUSTER_CULL_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `32`
- **Summary**: 32-byte per-cluster-batch window culling uniform (`8` words).

### VSM_CLUSTER_WIN_COUNTERS_HEADER_WORDS

- **Kind**: `const`
- **Signature**: `40`

### VSM_CLUSTER_WIN_COUNTERS_SLOT_WORDS

- **Kind**: `const`
- **Signature**: `3`

### VSM_COARSE_DIM

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: Maximum page dimension of the outer coverage level (`16` pages wide).

### VSM_COPY_PROJECTED_SHADOW_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_COUNTER_ACTIVE_WINDOWS

- **Kind**: `const`
- **Signature**: `11`

### VSM_COUNTER_ALLOCATED_PAGES

- **Kind**: `const`
- **Signature**: `2`

### VSM_COUNTER_BIDIRECTIONAL_ERRORS

- **Kind**: `const`
- **Signature**: `26`

### VSM_COUNTER_CLUSTER_DUP_TRIANGLES

- **Kind**: `const`
- **Signature**: `20`

### VSM_COUNTER_CLUSTER_DUP_VERTICES

- **Kind**: `const`
- **Signature**: `19`

### VSM_COUNTER_CLUSTER_INPUT

- **Kind**: `const`
- **Signature**: `17`

### VSM_COUNTER_CLUSTER_MIDDLE_ACTUAL_DRAWS

- **Kind**: `const`
- **Signature**: `96`

### VSM_COUNTER_CLUSTER_MIDDLE_CANDIDATES

- **Kind**: `const`
- **Signature**: `88`

### VSM_COUNTER_CLUSTER_MIDDLE_COPIED_INDICES

- **Kind**: `const`
- **Signature**: `93`

### VSM_COUNTER_CLUSTER_MIDDLE_REJECTED_BOUNDS

- **Kind**: `const`
- **Signature**: `89`

### VSM_COUNTER_CLUSTER_MIDDLE_REJECTED_PAGE_TEST

- **Kind**: `const`
- **Signature**: `90`

### VSM_COUNTER_CLUSTER_MIDDLE_UNIQUE_EMITTED

- **Kind**: `const`
- **Signature**: `91`

### VSM_COUNTER_CLUSTER_MIDDLE_UNIQUE_TRIANGLES

- **Kind**: `const`
- **Signature**: `94`

### VSM_COUNTER_CLUSTER_MIDDLE_WINDOW_CHECKS

- **Kind**: `const`
- **Signature**: `95`

### VSM_COUNTER_CLUSTER_MIDDLE_WINDOW_PAIRS

- **Kind**: `const`
- **Signature**: `92`

### VSM_COUNTER_CLUSTER_NEAR_ACTUAL_DRAWS

- **Kind**: `const`
- **Signature**: `69`

### VSM_COUNTER_CLUSTER_NEAR_CANDIDATES

- **Kind**: `const`
- **Signature**: `53`

### VSM_COUNTER_CLUSTER_NEAR_COPIED_INDICES

- **Kind**: `const`
- **Signature**: `63`

### VSM_COUNTER_CLUSTER_NEAR_REJECTED_BOUNDS

- **Kind**: `const`
- **Signature**: `55`

### VSM_COUNTER_CLUSTER_NEAR_REJECTED_PAGE_TEST

- **Kind**: `const`
- **Signature**: `57`

### VSM_COUNTER_CLUSTER_NEAR_UNIQUE_EMITTED

- **Kind**: `const`
- **Signature**: `59`

### VSM_COUNTER_CLUSTER_NEAR_UNIQUE_TRIANGLES

- **Kind**: `const`
- **Signature**: `65`

### VSM_COUNTER_CLUSTER_NEAR_WINDOW_CHECKS

- **Kind**: `const`
- **Signature**: `67`

### VSM_COUNTER_CLUSTER_NEAR_WINDOW_PAIRS

- **Kind**: `const`
- **Signature**: `61`

### VSM_COUNTER_CLUSTER_OUTER_ACTUAL_DRAWS

- **Kind**: `const`
- **Signature**: `70`

### VSM_COUNTER_CLUSTER_OUTER_CANDIDATES

- **Kind**: `const`
- **Signature**: `54`

### VSM_COUNTER_CLUSTER_OUTER_COPIED_INDICES

- **Kind**: `const`
- **Signature**: `64`

### VSM_COUNTER_CLUSTER_OUTER_REJECTED_BOUNDS

- **Kind**: `const`
- **Signature**: `56`

### VSM_COUNTER_CLUSTER_OUTER_REJECTED_PAGE_TEST

- **Kind**: `const`
- **Signature**: `58`

### VSM_COUNTER_CLUSTER_OUTER_UNIQUE_EMITTED

- **Kind**: `const`
- **Signature**: `60`

### VSM_COUNTER_CLUSTER_OUTER_UNIQUE_TRIANGLES

- **Kind**: `const`
- **Signature**: `66`

### VSM_COUNTER_CLUSTER_OUTER_WINDOW_CHECKS

- **Kind**: `const`
- **Signature**: `68`

### VSM_COUNTER_CLUSTER_OUTER_WINDOW_PAIRS

- **Kind**: `const`
- **Signature**: `62`

### VSM_COUNTER_CLUSTER_OUTPUT

- **Kind**: `const`
- **Signature**: `18`

### VSM_COUNTER_CLUSTER_WINDOW_OVERFLOW

- **Kind**: `const`
- **Signature**: `21`

### VSM_COUNTER_COARSE_SAMPLED_PIXELS

- **Kind**: `const`
- **Signature**: `27`

### VSM_COUNTER_DIRTY_SLOTS_TO_CLEAR

- **Kind**: `const`
- **Signature**: `7`

### VSM_COUNTER_EMPTY_SLOTS

- **Kind**: `const`
- **Signature**: `8`

### VSM_COUNTER_EVICTABLE_SLOTS

- **Kind**: `const`
- **Signature**: `9`

### VSM_COUNTER_EVICTED_PAGES

- **Kind**: `const`
- **Signature**: `5`

### VSM_COUNTER_FALLBACK_MISSING_PIXELS

- **Kind**: `const`
- **Signature**: `25`

### VSM_COUNTER_FALLBACK_OUTSIDE_PIXELS

- **Kind**: `const`
- **Signature**: `24`

### VSM_COUNTER_HIT_PAGES

- **Kind**: `const`
- **Signature**: `1`

### VSM_COUNTER_INDEX_OVERFLOW_ROLLBACK_PAGES

- **Kind**: `const`
- **Signature**: `114`

### VSM_COUNTER_INVALIDATED_REDRAW_PAGES

- **Kind**: `const`
- **Signature**: `3`

### VSM_COUNTER_MIDDLE_ACTIVE_WINDOWS

- **Kind**: `const`
- **Signature**: `77`

### VSM_COUNTER_MIDDLE_ALLOCATED_PAGES

- **Kind**: `const`
- **Signature**: `75`

### VSM_COUNTER_MIDDLE_HIT_PAGES

- **Kind**: `const`
- **Signature**: `74`

### VSM_COUNTER_MIDDLE_INDEX_ROLLBACK_PAGES

- **Kind**: `const`
- **Signature**: `122`

### VSM_COUNTER_MIDDLE_INVALIDATED_REDRAW_PAGES

- **Kind**: `const`
- **Signature**: `76`

### VSM_COUNTER_MIDDLE_MISSING_PAGES

- **Kind**: `const`
- **Signature**: `80`

### VSM_COUNTER_MIDDLE_OVERFLOW_WINDOWS

- **Kind**: `const`
- **Signature**: `78`

### VSM_COUNTER_MIDDLE_POOL_SHORTAGE_PAGES

- **Kind**: `const`
- **Signature**: `116`

### VSM_COUNTER_MIDDLE_REQUESTED_PAGES

- **Kind**: `const`
- **Signature**: `73`

### VSM_COUNTER_MIDDLE_WINDOW_ROLLBACK_PAGES

- **Kind**: `const`
- **Signature**: `119`

### VSM_COUNTER_MISSING_PAGES

- **Kind**: `const`
- **Signature**: `6`

### VSM_COUNTER_MISSING_REQUESTS

- **Kind**: `const`
- **Signature**: `10`

### VSM_COUNTER_NEAR_ACTIVE_WINDOWS

- **Kind**: `const`
- **Signature**: `36`

### VSM_COUNTER_NEAR_ALLOCATED_PAGES

- **Kind**: `const`
- **Signature**: `32`

### VSM_COUNTER_NEAR_HIT_PAGES

- **Kind**: `const`
- **Signature**: `30`

### VSM_COUNTER_NEAR_INDEX_ROLLBACK_PAGES

- **Kind**: `const`
- **Signature**: `121`

### VSM_COUNTER_NEAR_INVALIDATED_REDRAW_PAGES

- **Kind**: `const`
- **Signature**: `34`

### VSM_COUNTER_NEAR_MISSING_PAGES

- **Kind**: `const`
- **Signature**: `79`

### VSM_COUNTER_NEAR_OVERFLOW_WINDOWS

- **Kind**: `const`
- **Signature**: `38`

### VSM_COUNTER_NEAR_POOL_SHORTAGE_PAGES

- **Kind**: `const`
- **Signature**: `115`

### VSM_COUNTER_NEAR_REQUESTED_PAGES

- **Kind**: `const`
- **Signature**: `28`

### VSM_COUNTER_NEAR_WINDOW_ROLLBACK_PAGES

- **Kind**: `const`
- **Signature**: `118`

### VSM_COUNTER_OUTER_ACTIVE_WINDOWS

- **Kind**: `const`
- **Signature**: `37`

### VSM_COUNTER_OUTER_ALLOCATED_PAGES

- **Kind**: `const`
- **Signature**: `33`

### VSM_COUNTER_OUTER_HIT_PAGES

- **Kind**: `const`
- **Signature**: `31`

### VSM_COUNTER_OUTER_INDEX_ROLLBACK_PAGES

- **Kind**: `const`
- **Signature**: `123`

### VSM_COUNTER_OUTER_INVALIDATED_REDRAW_PAGES

- **Kind**: `const`
- **Signature**: `35`

### VSM_COUNTER_OUTER_MISSING_PAGES

- **Kind**: `const`
- **Signature**: `81`

### VSM_COUNTER_OUTER_OVERFLOW_WINDOWS

- **Kind**: `const`
- **Signature**: `39`

### VSM_COUNTER_OUTER_POOL_SHORTAGE_PAGES

- **Kind**: `const`
- **Signature**: `117`

### VSM_COUNTER_OUTER_REQUESTED_PAGES

- **Kind**: `const`
- **Signature**: `29`

### VSM_COUNTER_OUTER_WINDOW_ROLLBACK_PAGES

- **Kind**: `const`
- **Signature**: `120`

### VSM_COUNTER_POOL_SHORTAGE_PAGES

- **Kind**: `const`
- **Signature**: `112`

### VSM_COUNTER_REASON_CENTER_MISSING_PIXELS

- **Kind**: `const`
- **Signature**: `105`

### VSM_COUNTER_REASON_EXACT_WANTED_PIXELS

- **Kind**: `const`
- **Signature**: `103`

### VSM_COUNTER_REASON_NEIGHBOR_INCOMPLETE_PIXELS

- **Kind**: `const`
- **Signature**: `106`

### VSM_COUNTER_REASON_OUT_OF_BOUNDS_PIXELS

- **Kind**: `const`
- **Signature**: `104`

### VSM_COUNTER_REASON_UNMAPPED_CENTER_PIXELS

- **Kind**: `const`
- **Signature**: `107`

### VSM_COUNTER_REASON_UNMAPPED_NEIGHBOR_PIXELS

- **Kind**: `const`
- **Signature**: `108`

### VSM_COUNTER_RECEIVER_PIXELS

- **Kind**: `const`
- **Signature**: `22`

### VSM_COUNTER_REGULAR_ACTUAL_DRAWS

- **Kind**: `const`
- **Signature**: `52`

### VSM_COUNTER_REGULAR_CASTER_INPUT

- **Kind**: `const`
- **Signature**: `13`

### VSM_COUNTER_REGULAR_CASTER_OUTPUT

- **Kind**: `const`
- **Signature**: `14`

### VSM_COUNTER_REGULAR_DUP_TRIANGLES

- **Kind**: `const`
- **Signature**: `16`

### VSM_COUNTER_REGULAR_DUP_VERTICES

- **Kind**: `const`
- **Signature**: `15`

### VSM_COUNTER_REGULAR_MIDDLE_DUP_TRIANGLES

- **Kind**: `const`
- **Signature**: `87`

### VSM_COUNTER_REGULAR_MIDDLE_REJECTED_BOUNDS

- **Kind**: `const`
- **Signature**: `82`

### VSM_COUNTER_REGULAR_MIDDLE_REJECTED_PAGE_TEST

- **Kind**: `const`
- **Signature**: `83`

### VSM_COUNTER_REGULAR_MIDDLE_UNIQUE_EMITTED

- **Kind**: `const`
- **Signature**: `84`

### VSM_COUNTER_REGULAR_MIDDLE_WINDOW_CHECKS

- **Kind**: `const`
- **Signature**: `86`

### VSM_COUNTER_REGULAR_MIDDLE_WINDOW_PAIRS

- **Kind**: `const`
- **Signature**: `85`

### VSM_COUNTER_REGULAR_NEAR_DUP_TRIANGLES

- **Kind**: `const`
- **Signature**: `50`

### VSM_COUNTER_REGULAR_NEAR_REJECTED_BOUNDS

- **Kind**: `const`
- **Signature**: `40`

### VSM_COUNTER_REGULAR_NEAR_REJECTED_PAGE_TEST

- **Kind**: `const`
- **Signature**: `42`

### VSM_COUNTER_REGULAR_NEAR_UNIQUE_EMITTED

- **Kind**: `const`
- **Signature**: `44`

### VSM_COUNTER_REGULAR_NEAR_WINDOW_CHECKS

- **Kind**: `const`
- **Signature**: `48`

### VSM_COUNTER_REGULAR_NEAR_WINDOW_PAIRS

- **Kind**: `const`
- **Signature**: `46`

### VSM_COUNTER_REGULAR_OUTER_DUP_TRIANGLES

- **Kind**: `const`
- **Signature**: `51`

### VSM_COUNTER_REGULAR_OUTER_REJECTED_BOUNDS

- **Kind**: `const`
- **Signature**: `41`

### VSM_COUNTER_REGULAR_OUTER_REJECTED_PAGE_TEST

- **Kind**: `const`
- **Signature**: `43`

### VSM_COUNTER_REGULAR_OUTER_UNIQUE_EMITTED

- **Kind**: `const`
- **Signature**: `45`

### VSM_COUNTER_REGULAR_OUTER_WINDOW_CHECKS

- **Kind**: `const`
- **Signature**: `49`

### VSM_COUNTER_REGULAR_OUTER_WINDOW_PAIRS

- **Kind**: `const`
- **Signature**: `47`

### VSM_COUNTER_REQUESTED_PAGES

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: `s_counters` word offsets (`120` x `u32` = `480` bytes).

### VSM_COUNTER_RETAINED_UNREQUESTED_PAGES

- **Kind**: `const`
- **Signature**: `4`

### VSM_COUNTER_SAMPLED_MIDDLE_PIXELS

- **Kind**: `const`
- **Signature**: `101`

### VSM_COUNTER_SAMPLED_NEAR_PIXELS

- **Kind**: `const`
- **Signature**: `100`

### VSM_COUNTER_SAMPLED_OUTER_PIXELS

- **Kind**: `const`
- **Signature**: `102`

### VSM_COUNTER_TRANSITION_MIDDLE_TO_OUTER_PIXELS

- **Kind**: `const`
- **Signature**: `111`

### VSM_COUNTER_TRANSITION_NEAR_TO_MIDDLE_PIXELS

- **Kind**: `const`
- **Signature**: `109`

### VSM_COUNTER_TRANSITION_NEAR_TO_OUTER_PIXELS

- **Kind**: `const`
- **Signature**: `110`

### VSM_COUNTER_VSM_SAMPLED_PIXELS

- **Kind**: `const`
- **Signature**: `23`

### VSM_COUNTER_WANTED_MIDDLE_PIXELS

- **Kind**: `const`
- **Signature**: `98`

### VSM_COUNTER_WANTED_NEAR_PIXELS

- **Kind**: `const`
- **Signature**: `97`

### VSM_COUNTER_WANTED_OUTER_PIXELS

- **Kind**: `const`
- **Signature**: `99`

### VSM_COUNTER_WINDOW_OVERFLOW

- **Kind**: `const`
- **Signature**: `12`

### VSM_COUNTER_WINDOW_OVERFLOW_ROLLBACK_PAGES

- **Kind**: `const`
- **Signature**: `113`

### VSM_COUNTERS_BYTES

- **Kind**: `const`
- **Signature**: `number`

### VSM_COUNTERS_WORDS

- **Kind**: `const`
- **Signature**: `124`

### VSM_CULL_CLUSTERS_EMIT_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_CULL_REGULAR_CASTERS_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_DEBUG_VIEWPORT_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_DEFAULT_CLIPMAP_LEVELS

- **Kind**: `const`
- **Signature**: `VirtualShadowMapClipmapLevelCount`

### VSM_DEFAULT_DYNAMIC_LOAD_LIMIT

- **Kind**: `const`
- **Signature**: `0.85`

### VSM_DEFAULT_DYNAMIC_MAX_FEEDBACK_AGE_FRAMES

- **Kind**: `const`
- **Signature**: `8`

### VSM_DEFAULT_DYNAMIC_MAX_LOD_BIAS

- **Kind**: `const`
- **Signature**: `2`

### VSM_DEFAULT_DYNAMIC_OVER_BUDGET_LERP

- **Kind**: `const`
- **Signature**: `0.5`

### VSM_DEFAULT_DYNAMIC_RECOVERY_DELAY_FRAMES

- **Kind**: `const`
- **Signature**: `10`

### VSM_DEFAULT_DYNAMIC_RECOVERY_LERP

- **Kind**: `const`
- **Signature**: `0.1`

### VSM_DEFAULT_DYNAMIC_RECOVERY_LOAD_RATIO

- **Kind**: `const`
- **Signature**: `0.9`

### VSM_DEFAULT_FIRST_LEVEL_EXTENT

- **Kind**: `const`
- **Signature**: `64`
- **Summary**: Default near-layer world-space coverage width in meters (`64m` -> `0.50m/page`, `~3.9 mm/texel`).

### VSM_DEFAULT_MAX_PHYSICAL_PAGES

- **Kind**: `const`
- **Signature**: `1024`
- **Summary**: Default bounded physical page pool capacity (`1024` pages = `64 MiB`, auto-clamped to device/pool limits).

### VSM_DEFAULT_MAX_RASTER_WINDOWS

- **Kind**: `const`
- **Signature**: `64`
- **Summary**: Default bounded active dirty-page raster windows per frame (`64` windows).

### VSM_DEFAULT_MAX_WINDOW_CLUSTER_INDICES

- **Kind**: `const`
- **Signature**: `65536`
- **Summary**: Default compacted index capacity per `(clusterBatchInstance, window)` (`65,536` indices).

### VSM_DEFAULT_MAX_WINDOW_INDEX_POOL_BYTES

- **Kind**: `const`
- **Signature**: `33554432`
- **Summary**: Bounded shared global window-index pool byte ceiling (`32 MiB`, strictly within WebGPU 128 MiB storage limit).

### VSM_DEFAULT_MIDDLE_LEVEL_SCALE

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Default ratio of middle-layer extent to near-layer extent in 3-level mode (`2.0` -> `64m` for `32m` near).

### VSM_DEFAULT_MIDDLE_SELECTION_RADIUS_RATIO

- **Kind**: `const`
- **Signature**: `0.45`
- **Summary**: Default middle-level selection radius ratio (`0.45 * middleLevelExtent = 28.8m` for `64m` middle).

### VSM_DEFAULT_NEAR_SELECTION_RADIUS_RATIO

- **Kind**: `const`
- **Signature**: `0.21`
- **Summary**: Default base selection radius ratio (`0.21 * firstLevelExtent = 6.72m` around the forward-led clipmap origin for `32m` near).

### VSM_DEFAULT_NORMALIZED_LIGHT_DIR

- **Kind**: `const`
- **Signature**: `readonly [number, number, number]`

### VSM_DEFAULT_SNAP_PAGES

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Default page-grid snap quantum in pages (`1` page = integer page translation without sub-texel drift).

### VSM_DIRECTIONAL_PROJECTION_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_FEEDBACK_READBACK_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Full counter payload byte length (`124` words = `496` bytes) read by optional async budget feedback, including explicit pool-shortage and window/index-rollback counters (`112..123`).

### VSM_FINISH_CLUSTERS_WINDOW_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_FRAME_FLAG_ATTRIBUTION_STATS

- **Kind**: `const`
- **Signature**: `number`

### VSM_FRAME_FLAG_DIRTY_MIDDLE

- **Kind**: `const`
- **Signature**: `number`

### VSM_FRAME_FLAG_DIRTY_NEAR

- **Kind**: `const`
- **Signature**: `number`

### VSM_FRAME_FLAG_DIRTY_OUTER

- **Kind**: `const`
- **Signature**: `number`

### VSM_FRAME_FLAG_DISABLE_BOUNDS_CONVERGENCE

- **Kind**: `const`
- **Signature**: `number`

### VSM_FRAME_FLAG_RESET_MIDDLE_ONLY

- **Kind**: `const`
- **Signature**: `number`

### VSM_FRAME_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `384`
- **Summary**: 384-byte frame uniform for all VSM compute, raster, and projection stages (`96` words).

### VSM_HARD_MAX_PHYSICAL_PAGES

- **Kind**: `const`
- **Signature**: `4096`
- **Summary**: Hard upper cap on physical page slots (`4,096` pages = `256 MiB`, subject to device limits).

### VSM_HARD_MAX_RASTER_WINDOWS

- **Kind**: `const`
- **Signature**: `256`

### VSM_INVALIDATION_BOUNDS_OVERFLOW

- **Kind**: `const`
- **Signature**: `5`

### VSM_INVALIDATION_BOUNDS_UPDATE

- **Kind**: `const`
- **Signature**: `4`

### VSM_INVALIDATION_COLD_START

- **Kind**: `const`
- **Signature**: `1`

### VSM_INVALIDATION_CONFIG_CHANGED

- **Kind**: `const`
- **Signature**: `6`

### VSM_INVALIDATION_DEPTH_RANGE

- **Kind**: `const`
- **Signature**: `3`

### VSM_INVALIDATION_LEVEL_DIRTY

- **Kind**: `const`
- **Signature**: `9`

### VSM_INVALIDATION_LIGHT_DIRECTION

- **Kind**: `const`
- **Signature**: `2`

### VSM_INVALIDATION_MANUAL

- **Kind**: `const`
- **Signature**: `7`

### VSM_INVALIDATION_NONE

- **Kind**: `const`
- **Signature**: `0`

### VSM_INVALIDATION_STOP_REBUILD

- **Kind**: `const`
- **Signature**: `8`

### VSM_MARK_PAGES_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_MAX_CLIPMAP_LEVELS

- **Kind**: `const`
- **Signature**: `3`

### VSM_MAX_FIRST_LEVEL_EXTENT

- **Kind**: `const`
- **Signature**: `8192`

### VSM_MAX_INVALID_BOXES

- **Kind**: `const`
- **Signature**: `128`
- **Summary**: Each world-space box can invalidate one rectangle per active clipmap level (`128 * 3 = 384`).

### VSM_MAX_INVALID_RECTS

- **Kind**: `const`
- **Signature**: `number`

### VSM_MAX_PAGE_TABLE_BYTES

- **Kind**: `const`
- **Signature**: `number`

### VSM_MAX_SNAP_PAGES

- **Kind**: `const`
- **Signature**: `64`

### VSM_MAX_TABLE_ENTRIES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Maximum 3-level row-major page-table capacity (`32,768 + 16 * 128 = 34,816`).

### VSM_MIN_CLIPMAP_LEVELS

- **Kind**: `const`
- **Signature**: `2`

### VSM_MIN_FIRST_LEVEL_EXTENT

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Minimum / maximum clipmap level world-space coverage width in meters (`[1, 8192]`).

### VSM_MIN_WINDOW_CLUSTER_INDICES

- **Kind**: `const`
- **Signature**: `12`

### VSM_PAGE_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Byte footprint of one physical page (`16,384 * 4 = 65,536` bytes).

### VSM_PAGE_FLAG_CACHE_HIT

- **Kind**: `const`
- **Signature**: `number`

### VSM_PAGE_FLAG_INVALIDATED

- **Kind**: `const`
- **Signature**: `number`

### VSM_PAGE_FLAG_OVERFLOW_MISSING

- **Kind**: `const`
- **Signature**: `number`

### VSM_PAGE_FLAG_REQ_ANY

- **Kind**: `const`
- **Signature**: `number`

### VSM_PAGE_FLAG_REQ_NEIGHBOR

- **Kind**: `const`
- **Signature**: `number`

### VSM_PAGE_FLAG_REQ_PRIMARY

- **Kind**: `const`
- **Signature**: `number`

### VSM_PAGE_FLAG_WRITABLE

- **Kind**: `const`
- **Signature**: `number`

### VSM_PAGE_REASON_MASK

- **Kind**: `const`
- **Signature**: `number`

### VSM_PAGE_REASON_SHIFT

- **Kind**: `const`
- **Signature**: `8`

### VSM_PAGE_SIZE

- **Kind**: `const`
- **Signature**: `128`
- **Summary**: Texels per virtual/physical page edge (`2^7 = 128`).

### VSM_PAGE_TABLE_BYTES

- **Kind**: `const`
- **Signature**: `number`

### VSM_PAGE_TABLE_COUNT

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Total virtual pages in one `128 x 128` clipmap level (`16,384`).

### VSM_PAGE_TABLE_DIM

- **Kind**: `const`
- **Signature**: `128`
- **Summary**: Virtual pages per fine/middle clipmap page-table edge (`2^7 = 128`).

### VSM_PAGE_WORDS

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: `u32` depth words per physical page (`128 * 128 = 16,384`).

### VSM_PREPARE_INVALIDATE_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_RASTER_CLUSTER_GROUP1_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_RASTER_DRAW_UNIFORM_BYTES

- **Kind**: `const`
- **Signature**: `64`
- **Summary**: 64-byte per-draw VSM raster uniform (`16` words).

### VSM_RASTER_DRAW_UNIFORM_STRIDE

- **Kind**: `const`
- **Signature**: `256`
- **Summary**: 256-byte dynamic uniform alignment stride (`minUniformBufferOffsetAlignment = 256`).

### VSM_RASTER_MASKED_GROUP1_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_RASTER_OPAQUE_GROUP1_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_RASTER_SHARED_GROUP0_BGL

- **Kind**: `const`
- **Signature**: `readonly KernelBindGroupLayoutEntry[]`

### VSM_REGULAR_CASTER_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `48`
- **Summary**: 48-byte per-regular-caster descriptor (`12` words: `boundsMin`, `boundsMax`, `drawArgs`).

### VSM_SLOT_FLAG_DIRTY

- **Kind**: `const`
- **Signature**: `number`

### VSM_SLOT_FLAG_OCCUPIED

- **Kind**: `const`
- **Signature**: `number`

### VSM_TABLE_ENTRIES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Default 2-level row-major page-table capacity (`16,384 + 16 * 128 = 18,432`).

### VSM_VIRTUAL_RESOLUTION

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Total virtual resolution per fine/middle clipmap edge (`128 * 128 = 16,384` texels).

### VSM_WINDOW_GRID_DIM

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Coarse window grid dimension (`128 / 8 = 16`, `16 x 16 = 256` coarse tiles per `128x128` level).

### VSM_WINDOW_LEVEL_TRAILER_COUNT

- **Kind**: `const`
- **Signature**: `3`
- **Summary**: Trailer records appended after `s_windows[0 ..

### VSM_WINDOW_PAGES

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Coarse dirty-page raster window side in pages (`8 x 8` pages = `1,024 x 1,024` texels).

### VSM_WINDOW_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `32`
- **Summary**: 32-byte per-window descriptor (`8` words).

### VSM_WINDOW_TEXELS

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Virtual texels covered by one `8 x 8`-page raster window (`1,024` texels, within WebGPU 8192 2D limit).

### Vsm1dProbeFaultOptions

- **Kind**: `interface`
- **Signature**: `interface Vsm1dProbeFaultOptions { skipClear?; useAtomicMin?; allowWriteToReadOnlyHit? }`

| Member | Required | Type |
|---|---|---|
| `skipClear` | no | `boolean \| undefined` |
| `useAtomicMin` | no | `boolean \| undefined` |
| `allowWriteToReadOnlyHit` | no | `boolean \| undefined` |

### Vsm1dProbeResult

- **Kind**: `interface`
- **Signature**: `interface Vsm1dProbeResult { table; requestsMask; redrawMask; overflowMask; indirectArgs; slot0SampleDepth; slot1SampleDepth; tapResults }`

| Member | Required | Type |
|---|---|---|
| `table` | yes | `readonly [number, number, number, number]` |
| `requestsMask` | yes | `number` |
| `redrawMask` | yes | `number` |
| `overflowMask` | yes | `number` |
| `indirectArgs` | yes | `readonly [number, number, number, number]` |
| `slot0SampleDepth` | yes | `number` |
| `slot1SampleDepth` | yes | `number` |
| `tapResults` | yes | `readonly [number, number, number, number]` |

### VsmActiveLevelLayerMasks

- **Kind**: `interface`
- **Signature**: `interface VsmActiveLevelLayerMasks { clipmapLevels; nearMask; middleMask; outerMask; unionMask }`

| Member | Required | Type |
|---|---|---|
| `clipmapLevels` | yes | `VirtualShadowMapClipmapLevelCount` |
| `nearMask` | yes | `number` |
| `middleMask` | yes | `number` |
| `outerMask` | yes | `number` |
| `unionMask` | yes | `number` |

### VsmBudgetDemandBreakdown

- **Kind**: `interface`
- **Signature**: `interface VsmBudgetDemandBreakdown { uniqueDemandPages; pairedPages; servedPages; poolShortagePages; windowOverflowRollbackPages; indexOverflowRollbackPages; rolledBackPages; evictableCachedPages, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `uniqueDemandPages` | yes | `number` |
| `pairedPages` | yes | `number` |
| `servedPages` | yes | `number` |
| `poolShortagePages` | yes | `number` |
| `windowOverflowRollbackPages` | yes | `number` |
| `indexOverflowRollbackPages` | yes | `number` |
| `rolledBackPages` | yes | `number` |
| `evictableCachedPages` | yes | `number` |
| `signedFreePages` | yes | `number` |
| `load` | yes | `number` |

### VsmClipmapLevelDescriptor

- **Kind**: `interface`
- **Signature**: `interface VsmClipmapLevelDescriptor { levelIndex; depthSpan; snappedCenterLightXY; lightVp }`

| Member | Required | Type |
|---|---|---|
| `levelIndex` | yes | `0 \| 1 \| 2` |
| `depthSpan` | yes | `number` |
| `snappedCenterLightXY` | yes | `readonly [number, number]` |
| `lightVp` | yes | `Float32Array` |

### VsmClusterWindowCullUniformInput

- **Kind**: `interface`
- **Signature**: `interface VsmClusterWindowCullUniformInput { batchSize; groupCount; clusterCount; windowIndexCapacityU32; maxRasterWindows; baseDrawOffsetU32; levelIndex?; coarse? }`

| Member | Required | Type |
|---|---|---|
| `batchSize` | yes | `number` |
| `groupCount` | yes | `number` |
| `clusterCount` | yes | `number` |
| `windowIndexCapacityU32` | yes | `number` |
| `maxRasterWindows` | yes | `number` |
| `baseDrawOffsetU32` | yes | `number` |
| `levelIndex` | no | `0 \| 1 \| 2 \| undefined` |
| `coarse` | no | `boolean \| undefined` |

### VsmCpuCacheSlot

- **Kind**: `interface`
- **Signature**: `interface VsmCpuCacheSlot { stateFlags; pageX; pageY; lastRequestedFrame; allocGeneration }`

| Member | Required | Type |
|---|---|---|
| `stateFlags` | yes | `number` |
| `pageX` | yes | `number` |
| `pageY` | yes | `number` |
| `lastRequestedFrame` | yes | `number` |
| `allocGeneration` | yes | `number` |

### VsmCpuPageCacheSimulator

- **Kind**: `class`
- **Signature**: `class VsmCpuPageCacheSimulator { shiftAndInvalidateSlots(), classifyResidentSlots(), allocateMissingPages(), countBidirectionalErrors(), stepFrame() }`

### VsmDeferredBufferRetirementQueue

- **Kind**: `class`
- **Signature**: `class VsmDeferredBufferRetirementQueue { retireBuffers(), dropOnDeviceRecovery(), flushImmediate() }`

### VsmDynamicBudgetFeedbackController

- **Kind**: `class`
- **Signature**: `class VsmDynamicBudgetFeedbackController { refreshCachedPoolStats(), clearBiasAndObservationState(), releaseSingleTicket(), abandonBatchPending(), beginFrameBatch(), endFrameBatch(), abortFrameBatch(), abandonStaged() }`

### VsmFeedbackCommitContext

- **Kind**: `interface`
- **Signature**: `interface VsmFeedbackCommitContext { enabled; assets; deviceEpoch; poolBufferId; poolCapacity; clipmapLevels; projectionGeneration; committedFrameIndex, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `assets` | yes | `KernelAssetApi` |
| `deviceEpoch` | yes | `number` |
| `poolBufferId` | yes | `BufferId` |
| `poolCapacity` | yes | `number` |
| `clipmapLevels` | yes | `VirtualShadowMapClipmapLevelCount` |
| `projectionGeneration` | yes | `number` |
| `committedFrameIndex` | yes | `number` |
| `submittedLodBias` | yes | `number` |
| `onStaleDropped` | no | `(() => void) \| undefined` |
| `onAsyncSampleReady` | no | `((tag: InFlightFeedbackTag, bytes: Uint8Array) => void) \| undefined` |

### VsmFeedbackPollContext

- **Kind**: `interface`
- **Signature**: `interface VsmFeedbackPollContext { options; assets; deviceEpoch; poolBufferId; poolCapacity; clipmapLevels; committedGeneration; currentFrameIndex, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `options` | yes | `NormalizedVirtualShadowMapDynamicBudgetOptions` |
| `assets` | yes | `KernelAssetApi` |
| `deviceEpoch` | yes | `number` |
| `poolBufferId` | yes | `BufferId` |
| `poolCapacity` | yes | `number` |
| `clipmapLevels` | yes | `VirtualShadowMapClipmapLevelCount` |
| `committedGeneration` | yes | `number` |
| `currentFrameIndex` | yes | `number` |
| `onStaleDropped` | no | `(() => void) \| undefined` |

### VsmFeedbackStageContext

- **Kind**: `interface`
- **Signature**: `interface VsmFeedbackStageContext { enabled; assets; deviceEpoch; poolBufferId; poolCapacity; clipmapLevels; submittedLodBias; onStaleDropped? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `assets` | yes | `KernelAssetApi` |
| `deviceEpoch` | yes | `number` |
| `poolBufferId` | yes | `BufferId` |
| `poolCapacity` | yes | `number` |
| `clipmapLevels` | yes | `VirtualShadowMapClipmapLevelCount` |
| `submittedLodBias` | yes | `number` |
| `onStaleDropped` | no | `(() => void) \| undefined` |

### VsmFrameUniformInput

- **Kind**: `interface`
- **Signature**: `interface VsmFrameUniformInput { coarse; lightVp; worldPerTexel; depthSpan; constantBias; lightDir; depthBias; normalBias, … (+24) }`

| Member | Required | Type |
|---|---|---|
| `coarse` | yes | `VsmProjectionResult` |
| `lightVp` | yes | `Float32Array` |
| `worldPerTexel` | yes | `number` |
| `depthSpan` | yes | `number` |
| `constantBias` | yes | `boolean` |
| `lightDir` | yes | `readonly [number, number, number]` |
| `depthBias` | yes | `number` |
| `normalBias` | yes | `number` |
| `filterMarginTexels` | yes | `number` |
| `maxPhysicalPages` | yes | `number` |
| `maxRasterWindows` | yes | `number` |
| `frameIndex` | yes | `number` |
| `projectionGeneration` | yes | `number` |
| `deltaPageX` | yes | `number` |
| `deltaPageY` | yes | `number` |
| `projectionReset` | yes | `boolean` |
| `fullInvalidationReasonCode` | yes | `number` |
| `invalidRectCount` | yes | `number` |
| `regularCasterCount` | yes | `number` |
| `viewWidth` | yes | `number` |
| `viewHeight` | yes | `number` |
| `debugModeCode` | yes | `number` |
| `hasContactShadow` | yes | `boolean` |
| `filterProfile` | yes | `number` |
| `frameModeFlags` | no | `number \| undefined` |
| `nearMaxDistance` | no | `number \| undefined` |
| `middleMaxDistance` | no | `number \| undefined` |
| `effectiveLodBias` | no | `number \| undefined` |
| `selectionOrigin` | no | `readonly [number, number, number] \| undefined` |
| `distanceMetric` | no | `VirtualShadowMapDistanceMetric \| undefined` |
| `clipToNearLightVp` | no | `boolean \| undefined` |
| `feedbackEnabled` | no | `boolean \| undefined` |

### VsmMultiLevelFootprintSample

- **Kind**: `interface`
- **Signature**: `interface VsmMultiLevelFootprintSample { wantedLevel; sampledLevel; crossLevelReason }`

| Member | Required | Type |
|---|---|---|
| `wantedLevel` | yes | `VirtualShadowMapLevelId` |
| `sampledLevel` | yes | `VirtualShadowMapLevelId \| null` |
| `crossLevelReason` | yes | `VirtualShadowMapCrossLevelReason` |

### VsmPageRect

- **Kind**: `interface`
- **Signature**: `interface VsmPageRect { minPageX; minPageY; maxPageX; maxPageY }`

| Member | Required | Type |
|---|---|---|
| `minPageX` | yes | `number` |
| `minPageY` | yes | `number` |
| `maxPageX` | yes | `number` |
| `maxPageY` | yes | `number` |

### VsmPreparedClusterBatchWindow

- **Kind**: `interface`
- **Signature**: `interface VsmPreparedClusterBatchWindow { batch; cullUniformBytes; baseDrawOffsetU32; instanceDraws }`

| Member | Required | Type |
|---|---|---|
| `batch` | yes | `ClusterLodBatchDispatchPlan` |
| `cullUniformBytes` | yes | `Uint8Array` |
| `baseDrawOffsetU32` | yes | `number` |
| `instanceDraws` | yes | `readonly { readonly meshId: MeshId; readonly positionStrideWords: number; readonly positionOffsetWo…` |

### VsmPreparedRegularDraw

- **Kind**: `interface`
- **Signature**: `interface VsmPreparedRegularDraw { casterIndex; meshId; isUint32Index; rasterLayout; renderStateBits; masked; baseColorTexId; samplerId, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `casterIndex` | yes | `number` |
| `meshId` | yes | `MeshId` |
| `isUint32Index` | yes | `boolean` |
| `rasterLayout` | yes | `VsmRasterMeshLayoutSpec` |
| `renderStateBits` | yes | `number` |
| `masked` | yes | `boolean` |
| `baseColorTexId` | yes | `TextureId` |
| `samplerId` | yes | `SamplerId` |
| `sceneRow` | yes | `number` |
| `alphaCutoff` | yes | `number` |
| `albedoAlpha` | yes | `number` |
| `flipY` | yes | `boolean` |
| `uvTransform` | yes | `readonly [number, number, number, number, number, number]` |

### VsmProjectionInput

- **Kind**: `interface`
- **Signature**: `interface VsmProjectionInput { cameraPos; cameraForward; lightDir; shadowLayerMask?; middleShadowLayerMask?; outerShadowLayerMask?; clipmapLevels?; firstLevelExtent?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `cameraPos` | yes | `readonly [number, number, number]` |
| `cameraForward` | yes | `readonly [number, number, number]` |
| `lightDir` | yes | `readonly [number, number, number] \| undefined` |
| `shadowLayerMask` | no | `number \| undefined` |
| `middleShadowLayerMask` | no | `number \| undefined` |
| `outerShadowLayerMask` | no | `number \| undefined` |
| `clipmapLevels` | no | `VirtualShadowMapClipmapLevelCount \| undefined` |
| `firstLevelExtent` | no | `number \| undefined` |
| `middleLevelExtent` | no | `number \| undefined` |
| `snapPages` | no | `number \| undefined` |
| `maxPhysicalPages` | no | `number` |
| `shadowDistance` | no | `number \| undefined` |

### VsmProjectionResult

- **Kind**: `interface`
- **Signature**: `interface VsmProjectionResult { shadowLayerMask; middleShadowLayerMask; outerShadowLayerMask; clipmapLevels; tableEntries; outerPageRow; clipmapOrigin; fullWidth, … (+27) }`

### VsmRasterDrawUniformInput

- **Kind**: `interface`
- **Signature**: `interface VsmRasterDrawUniformInput { sceneRow; positionStrideWords?; positionOffsetWords?; windowListOffset?; alphaCutoff; albedoAlpha; flipY; masked, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `sceneRow` | yes | `number` |
| `positionStrideWords` | no | `number` |
| `positionOffsetWords` | no | `number` |
| `windowListOffset` | no | `number` |
| `alphaCutoff` | yes | `number` |
| `albedoAlpha` | yes | `number` |
| `flipY` | yes | `boolean` |
| `masked` | yes | `boolean` |
| `uvTransform` | no | `readonly [number, number, number, number, number, number] \| undefined` |

### VsmRasterMeshLayoutSpec

- **Kind**: `interface`
- **Signature**: `interface VsmRasterMeshLayoutSpec { key; masked; vertexLayoutId; cluster?; vertexStreamMask?; maxVertexStreamCount?; layouts }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `masked` | yes | `boolean` |
| `vertexLayoutId` | yes | `number` |
| `cluster` | no | `boolean` |
| `vertexStreamMask` | no | `number \| undefined` |
| `maxVertexStreamCount` | no | `number \| undefined` |
| `layouts` | yes | `NonNullable<KernelShaderProgramDesc['vertexBufferLayouts']>` |

### VsmRetainedProjectionState

- **Kind**: `interface`
- **Signature**: `interface VsmRetainedProjectionState { initialized; projectionGeneration; clipmapLevels; shadowLayerMask; middleShadowLayerMask; outerShadowLayerMask; lightDirX; lightDirY, … (+23) }`

| Member | Required | Type |
|---|---|---|
| `initialized` | yes | `boolean` |
| `projectionGeneration` | yes | `number` |
| `clipmapLevels` | yes | `VirtualShadowMapClipmapLevelCount` |
| `shadowLayerMask` | yes | `number` |
| `middleShadowLayerMask` | yes | `number` |
| `outerShadowLayerMask` | yes | `number` |
| `lightDirX` | yes | `number` |
| `lightDirY` | yes | `number` |
| `lightDirZ` | yes | `number` |
| `fullWidth` | yes | `number` |
| `middleFullWidth` | yes | `number` |
| `snapPages` | yes | `number` |
| `minPageX` | yes | `number` |
| `maxPageY` | yes | `number` |
| `middleMinPageX` | yes | `number` |
| `middleMaxPageY` | yes | `number` |
| `coarseX` | yes | `number` |
| `coarseY` | yes | `number` |
| `coarseStep` | yes | `number` |
| `coarseSide` | yes | `number` |
| `cachedCenterZ` | yes | `number` |
| `cachedViewRadiusZ` | yes | `number` |
| `clipmapOriginX` | yes | `number` |
| `clipmapOriginY` | yes | `number` |
| `clipmapOriginZ` | yes | `number` |
| `lightView` | yes | `Float32Array` |
| `ortho` | yes | `Float32Array` |
| `lightVp` | yes | `Float32Array` |
| `middleLightVp` | yes | `Float32Array` |
| `coarseLightVp` | yes | `Float32Array` |
| `cullLightVp` | yes | `Float32Array` |

### VsmShaderBundle

- **Kind**: `interface`
- **Signature**: `interface VsmShaderBundle { resetPages; applyInvalidations; shiftSlots; markPages; classifyResident; pairMissing; finalizeWindows; clearDirtySlots, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `resetPages` | yes | `ShaderProgramId` |
| `applyInvalidations` | yes | `ShaderProgramId` |
| `shiftSlots` | yes | `ShaderProgramId` |
| `markPages` | yes | `ShaderProgramId` |
| `classifyResident` | yes | `ShaderProgramId` |
| `pairMissing` | yes | `ShaderProgramId` |
| `finalizeWindows` | yes | `ShaderProgramId` |
| `clearDirtySlots` | yes | `ShaderProgramId` |
| `cullRegularCasters` | yes | `ShaderProgramId` |
| `initClusterWindows` | yes | `ShaderProgramId` |
| `countClustersWindow` | yes | `ShaderProgramId` |
| `reserveClustersWindow` | yes | `ShaderProgramId` |
| `cullClustersWindow` | yes | `ShaderProgramId` |
| `finishClustersWindow` | yes | `ShaderProgramId` |
| `copyProjectedShadow` | yes | `ShaderProgramId` |
| `directionalProjection` | yes | `ShaderProgramId` |
| `debugViewport` | yes | `ShaderProgramId` |
| `resolveRasterShader` | yes | `(spec: VsmRasterMeshLayoutSpec) => ShaderProgramId` |

### WATER_ADVANCED_UBO_BYTES

- **Kind**: `const`
- **Signature**: `number`

### WATER_ADVANCED_UBO_FLOATS

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Exact uniform block size in floats (464 floats = 1856 bytes, 16-byte aligned).

### WATER_ADVANCED_WAVE_FLOATS

- **Kind**: `const`
- **Signature**: `5`
- **Summary**: Numbers per wave in `WaterAdvancedBody.waves`.

### WATER_SLW_TRANSPARENT_QUEUE

- **Kind**: `const`
- **Signature**: `2550`
- **Summary**: Non-overlapping 4-BGL Weighted Blended OIT & sorted transparent queue anchors.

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

### WaterAdvancedExclusionVolume

- **Kind**: `interface`
- **Signature**: `interface WaterAdvancedExclusionVolume { affineRows?; worldMatrixM?; centerM?; halfExtentsM?; worldAabb?; bodyMask?; excludesBody? }`

| Member | Required | Type |
|---|---|---|
| `affineRows` | no | `ArrayLike<number> \| undefined` |
| `worldMatrixM` | no | `ArrayLike<number> \| undefined` |
| `centerM` | no | `readonly [number, number, number] \| undefined` |
| `halfExtentsM` | no | `readonly [number, number, number] \| undefined` |
| `worldAabb` | no | `readonly [number, number, number, number, number, number] \| undefined` |
| `bodyMask` | no | `number \| undefined` |
| `excludesBody` | no | `((body: WaterAdvancedBody, bodyIndex: number) => boolean) \| undefined` |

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
- **Signature**: `interface WaterAdvancedRuntimeParams { active; bodies; exclusionVolumes?; absorptionRgb?; scatterColor?; ambientColor?; fogPerM?; bandColor?, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `bodies` | yes | `readonly WaterAdvancedBody[]` |
| `exclusionVolumes` | no | `readonly WaterAdvancedExclusionVolume[] \| undefined` |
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

### waveEMaterialTextureInputs

- **Kind**: `function`
- **Signature**: `(raw: KernelStandardMaterialInput, splitStreams: boolean) => { readonly explicitTextureMaskOnly: true; readonly textureMask: number; readonly extendedMapSlots: readonly ("baseColorTexture" | "alphaTe…`

### WaveERendererHost

- **Kind**: `interface`
- **Signature**: `interface WaveERendererHost { supportsScene4Bgl; supportsSplitVertexStreams?; supportsForwardExtras; supportsCubeArrayDepth; float16Filterable; hdrFormat; resources; ensureTexture, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `supportsScene4Bgl` | yes | `boolean` |
| `supportsSplitVertexStreams` | no | `boolean \| undefined` |
| `supportsForwardExtras` | yes | `boolean` |
| `supportsCubeArrayDepth` | yes | `boolean` |
| `float16Filterable` | yes | `boolean` |
| `hdrFormat` | yes | `GPUTextureFormat` |
| `resources` | yes | `StandardResources` |
| `ensureTexture` | yes | `(input: KernelStandardTextureInput) => Result<TextureId, KernelError>` |
| `ensureSampler` | yes | `(key: KernelResourceKey, desc: KernelSamplerDesc) => Result<SamplerId, KernelError>` |
| `registerCustomShader` | yes | `(key: KernelResourceKey, code: SceneShaderSource, options?: KernelStandardCustom…) => Result<ShaderProgramId, KernelError>` |

### WaveERendererState

- **Kind**: `interface`
- **Signature**: `interface WaveERendererState { directDfgTexId; samplerIds; shaderBundles }`

| Member | Required | Type |
|---|---|---|
| `directDfgTexId` | yes | `TextureId \| undefined` |
| `samplerIds` | yes | `Map<string, SamplerId>` |
| `shaderBundles` | yes | `Map<string, WaveEShaderBundle>` |

### WaveEShaderBundle

- **Kind**: `interface`
- **Signature**: `interface WaveEShaderBundle { fwd; gbuf?; gbufSss?; cgbuf?; fss?; pre?; shd? }`

| Member | Required | Type |
|---|---|---|
| `fwd` | yes | `string` |
| `gbuf` | no | `string` |
| `gbufSss` | no | `string` |
| `cgbuf` | no | `string` |
| `fss` | no | `string` |
| `pre` | no | `string` |
| `shd` | no | `string` |

### WGSL_CLUSTER_MATERIAL_SPAN_HELPER

- **Kind**: `const`
- **Signature**: `"\nfn resolveClusterMaterialSpan(\n cid: u32,\n mode_bits: u32,\n default_first: u32,\n default_count: u32,\n) -> vec2<u32> {\n if ((mode_bits & 4u) == 0u) {\n return vec2<u32>(default_first, default…`

### WGSL_DECAL_PROJECT_DEFERRED_COMPACT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_DECAL_PROJECT_DEFERRED_FULL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_DECAL_PROJECT_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_CONTACT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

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

### WGSL_FORWARD_SCREEN_COMPOSE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_SCREEN_DATA_BASEPASS_HELPERS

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

### WGSL_HWRT_DIR_SHADOW_FILTER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_HWRT_DIR_SHADOW_TRACE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_CARD_CAPTURE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_GBUFFER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_GBUFFER_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_NORMAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_OPAQUE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_OPAQUE_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_SKINNED_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SUN_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SUN_SHADOW_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_NO_POINT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT_NO_POINT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE_SKINNED_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_NO_POINT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_UNFOGGED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_UNFOGGED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SCENE_DATA_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SCENE_DATA_TEMPORAL_SCENE4BGL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT_NO_POINT_SHADOW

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

### WGSL_KERNEL_CONTACT_SHADOW_MASK

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEBUG_LINES

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED_UNTEXTURED_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_UNTEXTURED_TEMPORAL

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

### WGSL_KERNEL_DEFERRED_LIGHTING

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_NO_POINT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_SUBSURFACE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_SUBSURFACE_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_UNFOGGED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_SUBSURFACE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_SUBSURFACE_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_UNFOGGED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEPTH_COPY

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Colorless single-sample depth copy into a depth attachment.

### WGSL_KERNEL_DEPTH_PREPASS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEPTH_PREPASS_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEPTH_RESOLVE_MSAA

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Colorless nearest covered Reverse-Z MSAA depth resolve (matches `msaa-depth-resolve.ts`).

### WGSL_KERNEL_DEPTH_RESOLVE_MSAA_SURFACE

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Paired nearest-sample MSAA depth + temporal surface resolve (matches `msaa-depth-resolve.ts`).

### WGSL_KERNEL_ENV_BACKGROUND

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_ENV_BACKGROUND_CUBE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_INSTANCED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_MASKED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_MASKED_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FXAA

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_HZB_REDUCE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_HZB_SEED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_HZB_SEED_MSAA

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_MEDIUM_MSAA_PAIRED_RESOLVE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_MEDIUM_MSAA_PAIRED_RESOLVE_WITH_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_PRESENT_BLIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_MASKED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_MASKED_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_TILE_CLEAR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_TILE_EXTRACT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SKYBOX

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SSAO_FULL_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SSR_HISTORY_COPY

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_TONEMAP_LINEAR_LDR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_TONEMAP_LINEAR_LDR_LUT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_TONEMAP_OUTPUT

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Multi-curve Output Transform composed directly from `@forgeax/engine-shader` `standard-output-v2.wgsl`.

### WGSL_KERNEL_TONEMAP_OUTPUT_LUT

- **Kind**: `const`
- **Signature**: `string`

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

### WGSL_KERNEL_UNIFORM_PBR_FORWARD_SCREEN

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_FORWARD_SCREEN_INSTANCED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_FORWARD_SCREEN_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_INSTANCED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_INSTANCED_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_SKINNED_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_UNFOGGED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_UNLIT_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_SLOT_TEXTURE_IDENT

- **Kind**: `const`
- **Signature**: `readonly string[]`

### WGSL_VSM_COMMON_STRUCTS

- **Kind**: `const`
- **Signature**: `"\nstruct VsmFrameUniform {\n light_vp: mat4x4<f32>,\n caster_meta: vec4<f32>,\n light_dir_pad: vec4<f32>,\n depth_bias_params: vec4<f32>,\n grid_meta: vec4<u32>,\n delta_and_reset: vec4<i32>,\n coun…`

### WGSL_VSM_LEVEL_HELPERS

- **Kind**: `const`
- **Signature**: `"\nfn vsmHasMiddleLevel() -> bool {\n return u_vsm.middle_meta.x != 0;\n}\n\nfn vsmOuterPageRow() -> u32 {\n return max(128u, u_vsm.table_meta.z);\n}\n\nfn vsmRowLevelIndex(page_y: u32) -> u32 {\n re…`

### writeFogUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, offset: number, fog?: KernelStandardFogInput, translation?: readonly [number, number, number], aerial?: KernelStandardAtmosphereAerialInput) => void`

### writeForwardScreenAoUniform

- **Kind**: `function`
- **Signature**: `(ssaoOut: Float32Array, invProjScratch: Float32Array, frame: KernelStandardPipelineFrame, width: number, height: number, hzbMipCount: number) => void`

### writeKernelMaterialUniform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, input: KernelSurfaceMaterialInput, transparent: boolean, hasNormalMap: boolean, extraFlags?: number) => void`

### writeMaterialUvTransform

- **Kind**: `function`
- **Signature**: `(out: Float32Array, uv: KernelStandardMaterialInput["uvTransform"]) => void`

### writeScreenAoCameraMatrices

- **Kind**: `function`
- **Signature**: `(out: Float32Array, frame: KernelStandardPipelineFrame, width: number, height: number, invProjScratch: Float32Array, hzbMipLevelCount?: number) => void`
- **Summary**: Packs `ScreenSsaoUniform` camera matrices (`view`, `projection`, `inverseProjection`) and `sourceExtent` (`[width, height, hzbMipCount, 0]`) safely for finite and infinite Reverse-Z.

### writeWhiteBalanceRows

- **Kind**: `function`
- **Signature**: `(out: Float32Array, offset: number, temperature: number, tint: number) => void`
- **Summary**: Write 3 padded `vec4<f32>` Bradford D65 white-balance matrix rows into `out[offset..offset+11]`.
