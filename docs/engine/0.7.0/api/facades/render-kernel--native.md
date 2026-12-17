# @forgeax/engine/render-kernel/native

> ForgeAX Engine 0.7.0 · Tier: `game` · 56 exports

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel/native';
```

## Exports

### AndroidBackendPolicy

- **Kind**: `type`
- **Signature**: `type AndroidBackendPolicy = 'conservative' | 'permissive'`

### createNativeRenderKernel

- **Kind**: `function`
- **Signature**: `(options?: CreateNativeRenderKernelOptions) => Result<NativeRenderKernel, KernelError>`

### CreateNativeRenderKernelOptions

- **Kind**: `interface`
- **Signature**: `interface CreateNativeRenderKernelOptions { maxInFlight?; window?; addonPath? }`

| Member | Required | Type |
|---|---|---|
| `maxInFlight` | no | `number` |
| `window` | no | `NativeWindowOptions` |
| `addonPath` | no | `string` |

### createNativeStandardSceneRenderer

- **Kind**: `function`
- **Signature**: `(options?: NativeStandardSceneRendererOptions) => Result<NativeStandardSceneSession, KernelError>`
- **Summary**: Creates a `NativeRenderKernel` (dedicated Rust wgpu 30 OS render thread) paired with the unified `KernelStandardSceneRenderer` configured for desktop native rendering, straight-alpha UI overlay, and l

### createNativeWindowPointerLock

- **Kind**: `function`
- **Signature**: `(options: { setCursorGrab(locked: boolean): boolean; lockChanged(): void; dispatch(event: NativeSurfacePointerEvent): void; }) => { readonly locked: boolean; request(): Promise<void>; exit: () => voi…`
- **Summary**: Connects a host's DOM pointer surface to the native window's cursor capture.

### decodeNativeImageRgba

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, addonPath?: string) => Result<{ readonly width: number; readonly height: number; readonly data: Uint8Array; }, KernelError>`

### dispatchNativeWindowUiInput

- **Kind**: `function`
- **Signature**: `(input: NativeWindowUiInput, event: NativeWindowEvent, pixelRatio: number) => boolean`
- **Summary**: Routes OS window events to a UI input port.

### isNativeRenderKernelAvailable

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => boolean`

### KernelError

- **Kind**: `class`
- **Signature**: `class KernelError`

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

### KernelResourceKey

- **Kind**: `type`
- **Signature**: `type KernelResourceKey = string | number`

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

### KernelStandardPipelineFrame

- **Kind**: `interface`
- **Signature**: `interface KernelStandardPipelineFrame { width; height; camera; skybox; clearColor; viewUniformOffset; viewUniformLength; mainCullId, … (+64) }`
- **Summary**: Per-frame context passed to every built-in pass and installed `KernelRenderFeature`.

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

### KernelStandardWitnessFrameResult

- **Kind**: `interface`
- **Signature**: `interface KernelStandardWitnessFrameResult { receipt; image }`

| Member | Required | Type |
|---|---|---|
| `receipt` | yes | `FrameSubmitReceipt` |
| `image` | yes | `KernelReadbackResult` |

### loadNativeCanvas2DBinding

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => Result<NonNullable<NativeAddonModule["NativeCanvas2D"]>, KernelError>`

### loadNativeCodecTranscoder

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => Result<NativeCodecTranscoderBridge, KernelError>`
- **Summary**: Loads the Zero-WASM multi-threaded native Basis Universal KTX2 transcoder co-located in the native addon.

### loadNativeUiDocumentBinding

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => Result<NonNullable<NativeAddonModule["NativeUiDocument"]>, KernelError>`

### NativeCodecTranscoderBridge

- **Kind**: `interface`
- **Signature**: `interface NativeCodecTranscoderBridge { transcodeKtx2Async }`

| Member | Required | Type |
|---|---|---|
| `transcodeKtx2Async` | yes | `(bytes: Uint8Array, targetFormat: GPUTextureFormat) => Promise<{ readonly format: GPUTextureFormat; readonly width…` |

### NativeDrawableSize

- **Kind**: `interface`
- **Signature**: `interface NativeDrawableSize { width; height; scaleFactor }`
- **Summary**: Physical drawable dimensions and the platform's logical scaling factor.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `scaleFactor` | yes | `number` |

### NativeFrameReceipt

- **Kind**: `interface`
- **Signature**: `interface NativeFrameReceipt { executedPasses; planUs; encodeSubmitUs }`

| Member | Required | Type |
|---|---|---|
| `executedPasses` | yes | `number` |
| `planUs` | yes | `number` |
| `encodeSubmitUs` | yes | `number` |

### NativeKernelAssetApi

- **Kind**: `interface`
- **Signature**: `interface NativeKernelAssetApi {  }`

### NativeOffscreenCanvasTarget

- **Kind**: `interface`
- **Signature**: `interface NativeOffscreenCanvasTarget { kernel; presentCanvas; dispose }`

| Member | Required | Type |
|---|---|---|
| `kernel` | yes | `NativeRenderKernel` |
| `presentCanvas` | yes | `(frame: NativeCanvasFrame \| null) => void` |
| `dispose` | yes | `() => void` |

### NativeReadbackTexture

- **Kind**: `interface`
- **Signature**: `interface NativeReadbackTexture { width; height; pixels }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `pixels` | yes | `Uint8Array` |

### NativeRenderKernel

- **Kind**: `class`
- **Signature**: `class NativeRenderKernel { wrap(), beginSceneDelta(), commitSceneDelta(), beginFrame(), cull(), submitFrame(), preparePipelinedRecorder(), submitPipelinedFrameAsync() }`
- **Summary**: Native Rust wgpu 30 RenderKernel running on a dedicated OS render thread via napi-rs.

### NativeStandardSceneRendererOptions

- **Kind**: `interface`
- **Signature**: `interface NativeStandardSceneRendererOptions { headless?; uiOverlayAlphaMode?; retainForRecovery? }`

| Member | Required | Type |
|---|---|---|
| `headless` | no | `boolean \| undefined` |
| `uiOverlayAlphaMode` | no | `'premultiplied' \| 'straight' \| undefined` |
| `retainForRecovery` | no | `boolean \| undefined` |

### NativeStandardSceneSession

- **Kind**: `interface`
- **Signature**: `interface NativeStandardSceneSession { kernel; renderer; headless; dispose }`

| Member | Required | Type |
|---|---|---|
| `kernel` | yes | `NativeRenderKernel` |
| `renderer` | yes | `KernelStandardSceneRenderer` |
| `headless` | yes | `boolean` |
| `dispose` | yes | `() => void` |

### NativeThreadStats

- **Kind**: `interface`
- **Signature**: `interface NativeThreadStats { submittedFrames; completedFrames; lastCompletedFrameId; inFlightFrames; totalPlanUs; totalEncodeSubmitUs; lastPlanUs; lastEncodeSubmitUs, … (+15) }`

| Member | Required | Type |
|---|---|---|
| `submittedFrames` | yes | `number` |
| `completedFrames` | yes | `number` |
| `lastCompletedFrameId` | yes | `number` |
| `inFlightFrames` | yes | `number` |
| `totalPlanUs` | yes | `number` |
| `totalEncodeSubmitUs` | yes | `number` |
| `lastPlanUs` | yes | `number` |
| `lastEncodeSubmitUs` | yes | `number` |
| `dirtyRowsUploaded` | yes | `number` |
| `dirtyRangeWrites` | yes | `number` |
| `materialUploads` | yes | `number` |
| `surfacePresents` | yes | `number` |
| `gpuMemoryBytes` | yes | `number` |
| `poolMemoryBytes` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `recoveryCount` | yes | `number` |
| `surfaceFormat` | no | `string` |
| `adapterName` | yes | `string` |
| `backendName` | yes | `string` |
| `textureCompressionBc` | no | `boolean` |
| `textureCompressionEtc2` | no | `boolean` |
| `textureCompressionAstc` | no | `boolean` |
| `maxTextureArrayLayers` | no | `number` |

### NativeViewport

- **Kind**: `interface`
- **Signature**: `interface NativeViewport { pixelWidth; pixelHeight; logicalWidth; logicalHeight; pixelRatio }`

| Member | Required | Type |
|---|---|---|
| `pixelWidth` | yes | `number` |
| `pixelHeight` | yes | `number` |
| `logicalWidth` | yes | `number` |
| `logicalHeight` | yes | `number` |
| `pixelRatio` | yes | `number` |

### NativeWindowEvent

- **Kind**: `interface`
- **Signature**: `interface NativeWindowEvent { kind; width?; height?; scaleFactor?; focused?; visible?; code?; key?, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `\| 'close-requested' \| 'resized' \| 'scale-changed' \| 'redraw' \| 'focus' \| 'visibility' \| 'key-down' …` |
| `width` | no | `number` |
| `height` | no | `number` |
| `scaleFactor` | no | `number` |
| `focused` | no | `boolean` |
| `visible` | no | `boolean` |
| `code` | no | `string` |
| `key` | no | `string` |
| `text` | no | `string` |
| `repeat` | no | `boolean` |
| `shiftKey` | no | `boolean` |
| `ctrlKey` | no | `boolean` |
| `altKey` | no | `boolean` |
| `metaKey` | no | `boolean` |
| `x` | no | `number` |
| `y` | no | `number` |
| `dx` | no | `number` |
| `dy` | no | `number` |
| `button` | no | `'left' \| 'right' \| 'middle' \| string` |
| `generation` | no | `number` |

### NativeWindowFacts

- **Kind**: `interface`
- **Signature**: `interface NativeWindowFacts { visible; fullscreen?; safeAreaTop?; safeAreaRight?; safeAreaBottom?; safeAreaLeft? }`

| Member | Required | Type |
|---|---|---|
| `visible` | yes | `boolean` |
| `fullscreen` | no | `boolean` |
| `safeAreaTop` | no | `number` |
| `safeAreaRight` | no | `number` |
| `safeAreaBottom` | no | `number` |
| `safeAreaLeft` | no | `number` |

### NativeWindowOptions

- **Kind**: `interface`
- **Signature**: `interface NativeWindowOptions { title; width; height; fullscreen?; androidBackendPolicy?; probeCacheDir? }`

| Member | Required | Type |
|---|---|---|
| `title` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `fullscreen` | no | `boolean` |
| `androidBackendPolicy` | no | `AndroidBackendPolicy` |
| `probeCacheDir` | no | `string` |

### NativeWindowUiInput

- **Kind**: `interface`
- **Signature**: `interface NativeWindowUiInput { pointer; wheel; key; cancel; composition }`
- **Summary**: Structural input port implemented by Blitz.

| Member | Required | Type |
|---|---|---|
| `pointer` | yes | `(event: { phase: 'down' \| 'up' \| 'move'; pointerId: number; pointerType: 'mouse'…) => boolean` |
| `wheel` | yes | `(event: { x: number; y: number; deltaX: number; deltaY: number; shiftKey?: boole…) => boolean` |
| `key` | yes | `(event: { type: 'keydown' \| 'keyup'; key: string; code?: string; repeat?: boolea…) => boolean` |
| `cancel` | yes | `(options?: { preserveFocus?: boolean }) => void` |
| `composition` | yes | `(event: { kind: 'preedit' \| 'commit' \| 'cancel'; text?: string }) => void` |

### packKernelMeshChannels

- **Kind**: `function`
- **Signature**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined) => { readonly vertices: Float32Array; readon…`

### packKernelSkinnedMeshChannels

- **Kind**: `function`
- **Signature**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined, skinIndices?: DesktopVertexInput | undefined…`

### resolveNativeAddonPath

- **Kind**: `function`
- **Signature**: `(overridePath?: string) => string`

### resolveNativeViewport

- **Kind**: `function`
- **Signature**: `(drawable: NativeDrawableSize | undefined, fallback: NativeDrawableSize, pixelRatioOverride?: number) => NativeViewport`
- **Summary**: Use the live drawable when available and the configured size for headless or detached surfaces.
