# @forgeax/engine/render-kernel/native

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 56 个导出

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel/native';
```

## 导出符号

### AndroidBackendPolicy

- **类型**: `type`
- **签名**: `type AndroidBackendPolicy = 'conservative' | 'permissive'`

### createNativeRenderKernel

- **类型**: `function`
- **签名**: `(options?: CreateNativeRenderKernelOptions) => Result<NativeRenderKernel, KernelError>`

### CreateNativeRenderKernelOptions

- **类型**: `interface`
- **签名**: `interface CreateNativeRenderKernelOptions { maxInFlight?; window?; addonPath? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxInFlight` | 否 | `number` |
| `window` | 否 | `NativeWindowOptions` |
| `addonPath` | 否 | `string` |

### createNativeStandardSceneRenderer

- **类型**: `function`
- **签名**: `(options?: NativeStandardSceneRendererOptions) => Result<NativeStandardSceneSession, KernelError>`
- **说明**: Creates a `NativeRenderKernel` (dedicated Rust wgpu 30 OS render thread) paired with the unified `KernelStandardSceneRenderer` configured for desktop native rendering, straight-alpha UI overlay, and l

### createNativeWindowPointerLock

- **类型**: `function`
- **签名**: `(options: { setCursorGrab(locked: boolean): boolean; lockChanged(): void; dispatch(event: NativeSurfacePointerEvent): void; }) => { readonly locked: boolean; request(): Promise<void>; exit: () => voi…`
- **说明**: Connects a host's DOM pointer surface to the native window's cursor capture.

### decodeNativeImageRgba

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, addonPath?: string) => Result<{ readonly width: number; readonly height: number; readonly data: Uint8Array; }, KernelError>`

### dispatchNativeWindowUiInput

- **类型**: `function`
- **签名**: `(input: NativeWindowUiInput, event: NativeWindowEvent, pixelRatio: number) => boolean`
- **说明**: Routes OS window events to a UI input port.

### isNativeRenderKernelAvailable

- **类型**: `function`
- **签名**: `(addonPath?: string) => boolean`

### KernelError

- **类型**: `class`
- **签名**: `class KernelError`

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

### KernelResourceKey

- **类型**: `type`
- **签名**: `type KernelResourceKey = string | number`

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

### KernelStandardPipelineFrame

- **类型**: `interface`
- **签名**: `interface KernelStandardPipelineFrame { width; height; camera; skybox; clearColor; viewUniformOffset; viewUniformLength; mainCullId, … (+64) }`
- **说明**: Per-frame context passed to every built-in pass and installed `KernelRenderFeature`.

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

### KernelStandardWitnessFrameResult

- **类型**: `interface`
- **签名**: `interface KernelStandardWitnessFrameResult { receipt; image }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `receipt` | 是 | `FrameSubmitReceipt` |
| `image` | 是 | `KernelReadbackResult` |

### loadNativeCanvas2DBinding

- **类型**: `function`
- **签名**: `(addonPath?: string) => Result<NonNullable<NativeAddonModule["NativeCanvas2D"]>, KernelError>`

### loadNativeCodecTranscoder

- **类型**: `function`
- **签名**: `(addonPath?: string) => Result<NativeCodecTranscoderBridge, KernelError>`
- **说明**: Loads the Zero-WASM multi-threaded native Basis Universal KTX2 transcoder co-located in the native addon.

### loadNativeUiDocumentBinding

- **类型**: `function`
- **签名**: `(addonPath?: string) => Result<NonNullable<NativeAddonModule["NativeUiDocument"]>, KernelError>`

### NativeCodecTranscoderBridge

- **类型**: `interface`
- **签名**: `interface NativeCodecTranscoderBridge { transcodeKtx2Async }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `transcodeKtx2Async` | 是 | `(bytes: Uint8Array, targetFormat: GPUTextureFormat) => Promise<{ readonly format: GPUTextureFormat; readonly width…` |

### NativeDrawableSize

- **类型**: `interface`
- **签名**: `interface NativeDrawableSize { width; height; scaleFactor }`
- **说明**: Physical drawable dimensions and the platform's logical scaling factor.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `scaleFactor` | 是 | `number` |

### NativeFrameReceipt

- **类型**: `interface`
- **签名**: `interface NativeFrameReceipt { executedPasses; planUs; encodeSubmitUs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `executedPasses` | 是 | `number` |
| `planUs` | 是 | `number` |
| `encodeSubmitUs` | 是 | `number` |

### NativeKernelAssetApi

- **类型**: `interface`
- **签名**: `interface NativeKernelAssetApi {  }`

### NativeOffscreenCanvasTarget

- **类型**: `interface`
- **签名**: `interface NativeOffscreenCanvasTarget { kernel; presentCanvas; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kernel` | 是 | `NativeRenderKernel` |
| `presentCanvas` | 是 | `(frame: NativeCanvasFrame \| null) => void` |
| `dispose` | 是 | `() => void` |

### NativeReadbackTexture

- **类型**: `interface`
- **签名**: `interface NativeReadbackTexture { width; height; pixels }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `pixels` | 是 | `Uint8Array` |

### NativeRenderKernel

- **类型**: `class`
- **签名**: `class NativeRenderKernel { wrap(), beginSceneDelta(), commitSceneDelta(), beginFrame(), cull(), submitFrame(), preparePipelinedRecorder(), submitPipelinedFrameAsync() }`
- **说明**: Native Rust wgpu 30 RenderKernel running on a dedicated OS render thread via napi-rs.

### NativeStandardSceneRendererOptions

- **类型**: `interface`
- **签名**: `interface NativeStandardSceneRendererOptions { headless?; uiOverlayAlphaMode?; retainForRecovery? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `headless` | 否 | `boolean \| undefined` |
| `uiOverlayAlphaMode` | 否 | `'premultiplied' \| 'straight' \| undefined` |
| `retainForRecovery` | 否 | `boolean \| undefined` |

### NativeStandardSceneSession

- **类型**: `interface`
- **签名**: `interface NativeStandardSceneSession { kernel; renderer; headless; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kernel` | 是 | `NativeRenderKernel` |
| `renderer` | 是 | `KernelStandardSceneRenderer` |
| `headless` | 是 | `boolean` |
| `dispose` | 是 | `() => void` |

### NativeThreadStats

- **类型**: `interface`
- **签名**: `interface NativeThreadStats { submittedFrames; completedFrames; lastCompletedFrameId; inFlightFrames; totalPlanUs; totalEncodeSubmitUs; lastPlanUs; lastEncodeSubmitUs, … (+15) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `submittedFrames` | 是 | `number` |
| `completedFrames` | 是 | `number` |
| `lastCompletedFrameId` | 是 | `number` |
| `inFlightFrames` | 是 | `number` |
| `totalPlanUs` | 是 | `number` |
| `totalEncodeSubmitUs` | 是 | `number` |
| `lastPlanUs` | 是 | `number` |
| `lastEncodeSubmitUs` | 是 | `number` |
| `dirtyRowsUploaded` | 是 | `number` |
| `dirtyRangeWrites` | 是 | `number` |
| `materialUploads` | 是 | `number` |
| `surfacePresents` | 是 | `number` |
| `gpuMemoryBytes` | 是 | `number` |
| `poolMemoryBytes` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `recoveryCount` | 是 | `number` |
| `surfaceFormat` | 否 | `string` |
| `adapterName` | 是 | `string` |
| `backendName` | 是 | `string` |
| `textureCompressionBc` | 否 | `boolean` |
| `textureCompressionEtc2` | 否 | `boolean` |
| `textureCompressionAstc` | 否 | `boolean` |
| `maxTextureArrayLayers` | 否 | `number` |

### NativeViewport

- **类型**: `interface`
- **签名**: `interface NativeViewport { pixelWidth; pixelHeight; logicalWidth; logicalHeight; pixelRatio }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pixelWidth` | 是 | `number` |
| `pixelHeight` | 是 | `number` |
| `logicalWidth` | 是 | `number` |
| `logicalHeight` | 是 | `number` |
| `pixelRatio` | 是 | `number` |

### NativeWindowEvent

- **类型**: `interface`
- **签名**: `interface NativeWindowEvent { kind; width?; height?; scaleFactor?; focused?; visible?; code?; key?, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `\| 'close-requested' \| 'resized' \| 'scale-changed' \| 'redraw' \| 'focus' \| 'visibility' \| 'key-down' …` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `scaleFactor` | 否 | `number` |
| `focused` | 否 | `boolean` |
| `visible` | 否 | `boolean` |
| `code` | 否 | `string` |
| `key` | 否 | `string` |
| `text` | 否 | `string` |
| `repeat` | 否 | `boolean` |
| `shiftKey` | 否 | `boolean` |
| `ctrlKey` | 否 | `boolean` |
| `altKey` | 否 | `boolean` |
| `metaKey` | 否 | `boolean` |
| `x` | 否 | `number` |
| `y` | 否 | `number` |
| `dx` | 否 | `number` |
| `dy` | 否 | `number` |
| `button` | 否 | `'left' \| 'right' \| 'middle' \| string` |
| `generation` | 否 | `number` |

### NativeWindowFacts

- **类型**: `interface`
- **签名**: `interface NativeWindowFacts { visible; fullscreen?; safeAreaTop?; safeAreaRight?; safeAreaBottom?; safeAreaLeft? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `visible` | 是 | `boolean` |
| `fullscreen` | 否 | `boolean` |
| `safeAreaTop` | 否 | `number` |
| `safeAreaRight` | 否 | `number` |
| `safeAreaBottom` | 否 | `number` |
| `safeAreaLeft` | 否 | `number` |

### NativeWindowOptions

- **类型**: `interface`
- **签名**: `interface NativeWindowOptions { title; width; height; fullscreen?; androidBackendPolicy?; probeCacheDir? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `title` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `fullscreen` | 否 | `boolean` |
| `androidBackendPolicy` | 否 | `AndroidBackendPolicy` |
| `probeCacheDir` | 否 | `string` |

### NativeWindowUiInput

- **类型**: `interface`
- **签名**: `interface NativeWindowUiInput { pointer; wheel; key; cancel; composition }`
- **说明**: Structural input port implemented by Blitz.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pointer` | 是 | `(event: { phase: 'down' \| 'up' \| 'move'; pointerId: number; pointerType: 'mouse'…) => boolean` |
| `wheel` | 是 | `(event: { x: number; y: number; deltaX: number; deltaY: number; shiftKey?: boole…) => boolean` |
| `key` | 是 | `(event: { type: 'keydown' \| 'keyup'; key: string; code?: string; repeat?: boolea…) => boolean` |
| `cancel` | 是 | `(options?: { preserveFocus?: boolean }) => void` |
| `composition` | 是 | `(event: { kind: 'preedit' \| 'commit' \| 'cancel'; text?: string }) => void` |

### packKernelMeshChannels

- **类型**: `function`
- **签名**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined) => { readonly vertices: Float32Array; readon…`

### packKernelSkinnedMeshChannels

- **类型**: `function`
- **签名**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined, skinIndices?: DesktopVertexInput | undefined…`

### resolveNativeAddonPath

- **类型**: `function`
- **签名**: `(overridePath?: string) => string`

### resolveNativeViewport

- **类型**: `function`
- **签名**: `(drawable: NativeDrawableSize | undefined, fallback: NativeDrawableSize, pixelRatioOverride?: number) => NativeViewport`
- **说明**: Use the live drawable when available and the configured size for headless or detached surfaces.
