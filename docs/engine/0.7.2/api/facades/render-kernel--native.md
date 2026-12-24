# @forgeax/engine/render-kernel/native

> ForgeAX Engine 0.7.2 · Tier: `game` · 85 exports

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel/native';
```

## Exports

### AndroidBackendPolicy

- **Kind**: `type`
- **Signature**: `type AndroidBackendPolicy = 'conservative' | 'permissive'`

### clearNativeAddonCache

- **Kind**: `function`
- **Signature**: `() => void`

### createNativeRenderKernel

- **Kind**: `function`
- **Signature**: `(options?: CreateNativeRenderKernelOptions) => Result<NativeRenderKernel, KernelError>`

### CreateNativeRenderKernelOptions

- **Kind**: `interface`
- **Signature**: `interface CreateNativeRenderKernelOptions { maxInFlight?; window?; queueDisplaySubmission?; addonPath? }`

| Member | Required | Type |
|---|---|---|
| `maxInFlight` | no | `number` |
| `window` | no | `NativeWindowOptions` |
| `queueDisplaySubmission` | no | `boolean` |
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

### decodeNativeImageRgbaAsync

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, addonPath?: string) => Promise<Result<{ readonly width: number; readonly height: number; readonly data: Uint8Array; }, KernelError>>`

### dispatchNativeWindowUiInput

- **Kind**: `function`
- **Signature**: `(input: NativeWindowUiInput, event: NativeWindowEvent, pixelRatio: number) => boolean`
- **Summary**: Routes OS window events to a UI input port.

### getNativeRenderKernelAvailability

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => NativeRenderKernelAvailability`
- **Summary**: Inspects whether the native desktop RenderKernel backend is available in the current process and returns actionable path/remediation details when absent.

### isNativeRenderKernelAvailable

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => boolean`
- **Summary**: Returns `true` when Layer 2 C-ABI bindings (`globalThis.__forgeaxNative`) or a Node `forgeax-native.<platform>-<arch>.node` addon (via workspace build, `addonPath`, or `FORGEAX_NATIVE_ADDON_PATH`) can

### KernelError

- **Kind**: `class`
- **Signature**: `class KernelError`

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

### kernelMat4Perspective

- **Kind**: `function`
- **Signature**: `{ (fovYRad: number, aspect: number, near: number, far: number, out: Float32Array): Float32Array; (out: Float32Array, fovYRad: number, aspect: number, near: number, far: number): Float32Array; }`
- **Summary**: Column-major WebGPU Reverse-Z [1, 0] NDC perspective projection matrix (near -> 1, far -> 0).

### KernelResourceKey

- **Kind**: `type`
- **Signature**: `type KernelResourceKey = string | number`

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
- **Signature**: `interface KernelStandardCameraInput { viewProj; view?; proj?; position; unjitteredViewProj?; jitterNdc?; near?; far?, … (+59) }`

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
- **Signature**: `interface KernelStandardLightInput { perPixelAtmosphereTransmittance?; volumetricShadowEntity?; id; kind; position?; direction?; rectHalfHeight?; color, … (+32) }`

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

### KernelStandardPipelineFrame

- **Kind**: `interface`
- **Signature**: `interface KernelStandardPipelineFrame { width; height; camera; skybox; fog?; clearColor; viewUniformOffset; viewUniformLength, … (+226) }`
- **Summary**: Per-frame context passed to every built-in pass and installed `KernelRenderFeature`.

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

### loadNativeAddon

- **Kind**: `function`
- **Signature**: `(overridePath?: string) => Result<NativeAddonModule, KernelError>`

### loadNativeCanvas2DBinding

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => Result<NonNullable<NativeAddonModule["NativeCanvas2D"]>, KernelError>`

### loadNativeCodecHost

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => Result<NativeCodecHostBridge, KernelError>`
- **Summary**: Loads the unified Zero-WASM native codec host (Basis KTX2, pre-compressed Zstd KTX2, Zstd, Meshopt, Draco) from either Layer 2 C-ABI (`__forgeaxNative`) or Phase 1 N-API.

### loadNativeCodecTranscoder

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => Result<NativeCodecTranscoderBridge, KernelError>`
- **Summary**: Loads the Zero-WASM multi-threaded native Basis Universal KTX2 transcoder co-located in the native addon.

### loadNativeExtensionRegistry

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => Result<NativeExtensionRegistry, KernelError>`
- **Summary**: Loads the Game Native Extension Registry SPI from Layer 2 C-ABI or Phase 1 N-API.

### loadNativeUiDocumentBinding

- **Kind**: `function`
- **Signature**: `(addonPath?: string) => Result<NonNullable<NativeAddonModule["NativeUiDocument"]>, KernelError>`

### NATIVE_ADDON_ENV_VAR

- **Kind**: `const`
- **Signature**: `"FORGEAX_NATIVE_ADDON_PATH"`

### NativeAddonFallbackLoader

- **Kind**: `type`
- **Signature**: `type NativeAddonFallbackLoader = ( overridePath?: string, ) => Result<NativeAddonModule, KernelError>`

### NativeAddonHandle

- **Kind**: `interface`
- **Signature**: `interface NativeAddonHandle { createOffscreen; importOffscreenTexture; pollWindowEvents; resizeWindow; windowSize; windowFacts; setWindowFullscreen?; requestRedraw, … (+56) }`

### NativeAddonModule

- **Kind**: `interface`
- **Signature**: `interface NativeAddonModule { nativeKernelVersion; rhiReplayOpen?; rhiReplayInfoJson?; rhiReplayReadResources?; rhiReplayTimeFrame?; rhiReplayClose?; NativeRenderKernelHandle; NativeUiDocument?, … (+16) }`

| Member | Required | Type |
|---|---|---|
| `nativeKernelVersion` | yes | `() => string` |
| `rhiReplayOpen` | no | `(tapeBytes: Uint8Array) => number` |
| `rhiReplayInfoJson` | no | `(session: number) => string` |
| `rhiReplayReadResources` | no | `(session: number, requestJson: string) => Uint8Array` |
| `rhiReplayTimeFrame` | no | `(session: number, optionsJson?: string) => Uint8Array` |
| `rhiReplayClose` | no | `(session: number) => void` |
| `NativeRenderKernelHandle` | yes | `new ( maxInFlight?: number, windowOptionsJson?: string \| null, ) => NativeAddonHandle` |
| `NativeUiDocument` | no | `{ with_resources( html: string, width: number, height: number, scale: number, font: Uint8Array, fon…` |
| `NativeVideoDecoder` | no | `new (file: string, loop: boolean) => NativeVideoDecoder` |
| `NativeCanvas2D` | no | `new (width: number, height: number) => unknown` |
| `decodeImageRgba` | no | `(bytes: Uint8Array) => { readonly width: number; readonly height: number; readonly data: Uint8Array…` |
| `decodeImageRgbaAsync` | no | `(bytes: Uint8Array) => Promise<{ readonly width: number; readonly height: number; readonly data: Ui…` |
| `transcodeKtx2NativeAsync` | no | `( bytes: Uint8Array, targetFormat: string, ) => Promise<{ readonly format: string; readonly width: …` |
| `unpackNativeKtx2Async` | no | `(bytes: Uint8Array) => Promise<{ readonly format: string; readonly width: number; readonly height: …` |
| `decompressZstdNativeSync` | no | `(bytes: Uint8Array) => Uint8Array` |
| `decompressZstdNativeAsync` | no | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `decodeMeshoptNativeSync` | no | `( count: number, stride: number, source: Uint8Array, mode: string, filter?: string, ) => Uint8Array` |
| `decodeMeshoptNativeAsync` | no | `( count: number, stride: number, source: Uint8Array, mode: string, filter?: string, ) => Promise<Ui…` |
| `decodeDracoNativeAsync` | no | `( bytes: Uint8Array, configJson?: string, ) => Promise<{ readonly numPoints: number; readonly index…` |
| `extLoadLibraryNative` | no | `(path: string) => string` |
| `extListJsonNative` | no | `() => string` |
| `extHasNative` | no | `(name: string) => boolean` |
| `extInvokeNative` | no | `(name: string, method: string, payload: Uint8Array) => Uint8Array` |
| `extUnregisterNative` | no | `(name: string) => boolean` |

### NativeCodecHostBridge

- **Kind**: `interface`
- **Signature**: `interface NativeCodecHostBridge { unpackNativeKtx2Async?; decompressZstdSync?; decompressZstdAsync?; decodeMeshoptBufferSync?; decodeMeshoptBufferAsync?; decodeDracoAsync? }`

| Member | Required | Type |
|---|---|---|
| `unpackNativeKtx2Async` | no | `(bytes: Uint8Array) => Promise<{ readonly format: GPUTextureFormat; readonly width: number; readonl…` |
| `decompressZstdSync` | no | `(bytes: Uint8Array) => Uint8Array` |
| `decompressZstdAsync` | no | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `decodeMeshoptBufferSync` | no | `( count: number, stride: number, source: Uint8Array, mode: 'ATTRIBUTES' \| 'TRIANGLES' \| 'INDICES', …` |
| `decodeMeshoptBufferAsync` | no | `( count: number, stride: number, source: Uint8Array, mode: 'ATTRIBUTES' \| 'TRIANGLES' \| 'INDICES', …` |
| `decodeDracoAsync` | no | `( bytes: Uint8Array, configJson?: string, ) => Promise<{ readonly numPoints: number; readonly index…` |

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
- **Signature**: `interface NativeKernelAssetApi { setMeshExternalVertexBuffer; getSceneRowToObjectId? }`

| Member | Required | Type |
|---|---|---|
| `setMeshExternalVertexBuffer` | yes | `(id: MeshId, bufferId: BufferId \| undefined) => Result<void, KernelError>` |
| `getSceneRowToObjectId` | no | `() => ArrayLike<number>` |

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
- **Signature**: `class NativeRenderKernel { wrap(), beginSceneDelta(), commitSceneDelta(), beginFrame(), cull(), frameReceipt(), submitFrame(), preparePipelinedRecorder() }`

### NativeRenderKernelAvailability

- **Kind**: `type`
- **Signature**: `type NativeRenderKernelAvailability = | { readonly available: true; readonly source: 'cabi-host' | 'node-addon'; readonly addonPath?: string; } | { readonly available: false; readonly addonPath: stri…`

### NativeRhiCaptureOptions

- **Kind**: `interface`
- **Signature**: `interface NativeRhiCaptureOptions { frames?; outputPath?; maxResourceBytes?; byteBudget?; compression? }`

| Member | Required | Type |
|---|---|---|
| `frames` | no | `number` |
| `outputPath` | no | `string` |
| `maxResourceBytes` | no | `number` |
| `byteBudget` | no | `number` |
| `compression` | no | `'auto' \| 'gzip' \| 'none'` |

### NativeRhiCaptureResult

- **Kind**: `type`
- **Signature**: `type NativeRhiCaptureResult = | { readonly kind: 'bytes'; readonly digest: string; readonly bytes: Uint8Array; } | { readonly kind: 'rhi-tape'; readonly digest: string; readonly path: string; readonl…`

### NativeRhiReplaySessionInfo

- **Kind**: `interface`
- **Signature**: `interface NativeRhiReplaySessionInfo { generation; adapterName; adapterVendor; adapterDevice; adapterBackend; adapterDriver; adapterType; rayQuerySupported, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `adapterName` | yes | `string` |
| `adapterVendor` | yes | `string` |
| `adapterDevice` | yes | `string` |
| `adapterBackend` | yes | `string` |
| `adapterDriver` | yes | `string` |
| `adapterType` | yes | `string` |
| `rayQuerySupported` | yes | `boolean` |
| `timestampQuerySupported` | yes | `boolean` |
| `usesAccelerationStructures` | yes | `boolean` |
| `workCount` | yes | `number` |
| `closedPassCount` | yes | `number` |
| `steadySummary` | no | `SteadyRestoreSummary` |
| `steadyBlocker` | no | `string` |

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
- **Signature**: `interface NativeThreadStats { submittedFrames; completedFrames; lastCompletedFrameId; inFlightFrames; totalPlanUs; totalEncodeSubmitUs; lastPlanUs; lastEncodeSubmitUs, … (+34) }`

### NativeVideoDecoder

- **Kind**: `interface`
- **Signature**: `interface NativeVideoDecoder { poll; pollIntoTexture?; close }`

| Member | Required | Type |
|---|---|---|
| `poll` | yes | `(timeMs: number) => { readonly timeMs: number; readonly width: number; readonly…` |
| `pollIntoTexture` | no | `(timeMs: number, kernel: unknown, texId: number, revision: number) => { readonly timeMs: number; readonly width: number; readonly…` |
| `close` | yes | `() => void` |

### NativeVideoLayer

- **Kind**: `class`
- **Signature**: `class NativeVideoLayer { start(), stop(), pause(), resume(), update() }`
- **Summary**: A decoded, opaque video layer.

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
- **Signature**: `interface NativeWindowEvent { kind; width?; height?; scaleFactor?; focused?; visible?; code?; key?, … (+14) }`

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
| `wheelLines` | no | `boolean` |
| `magnification` | no | `number` |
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

### OpenedNativeRhiReplay

- **Kind**: `interface`
- **Signature**: `interface OpenedNativeRhiReplay { session; tape; info }`

| Member | Required | Type |
|---|---|---|
| `session` | yes | `ReplaySession` |
| `tape` | yes | `Tape` |
| `info` | yes | `NativeRhiReplaySessionInfo` |

### OpenNativeRhiReplayOptions

- **Kind**: `interface`
- **Signature**: `interface OpenNativeRhiReplayOptions { addonPath?; decodedTape? }`

| Member | Required | Type |
|---|---|---|
| `addonPath` | no | `string` |
| `decodedTape` | no | `Tape` |

### openNativeRhiReplaySession

- **Kind**: `function`
- **Signature**: `(tapeBytes: Uint8Array, options?: OpenNativeRhiReplayOptions) => Result<OpenedNativeRhiReplay, RhiDebugError>`

### openNativeVideo

- **Kind**: `function`
- **Signature**: `(path: string, options?: { readonly loop?: boolean; readonly addonPath?: string; }) => Result<NativeVideoDecoder, KernelError>`

### packKernelMeshChannels

- **Kind**: `function`
- **Signature**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined) => { readonly vertices: Float32Array; readon…`

### packKernelSkinnedMeshChannels

- **Kind**: `function`
- **Signature**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined, skinIndices?: DesktopVertexInput | undefined…`

### packPipelinedCullsBinary

- **Kind**: `function`
- **Signature**: `(culls: readonly KernelCullParams[] | undefined, scratch?: PipelinedCullBinaryScratch) => Uint8Array`
- **Summary**: Packs `KernelCullParams[]` into fixed 88-byte little-endian binary records (`viewProj[16]`, `cameraPos[3]`, `layerMask: u32`, `flags: u32`, `lodBias: f32`), eliminating per-frame JSON formatting and R

### PIPELINED_CULL_RECORD_BYTES

- **Kind**: `const`
- **Signature**: `number`

### PIPELINED_CULL_RECORD_FLOATS

- **Kind**: `const`
- **Signature**: `22`

### PipelinedCullBinaryScratch

- **Kind**: `interface`
- **Signature**: `interface PipelinedCullBinaryScratch { f32; u32; u8 }`
- **Summary**: Reusable scratch buffer for zero-allocation binary cull packing.

| Member | Required | Type |
|---|---|---|
| `f32` | yes | `Float32Array` |
| `u32` | yes | `Uint32Array` |
| `u8` | yes | `Uint8Array` |

### registerNativeAddonFallbackLoader

- **Kind**: `function`
- **Signature**: `(loader: NativeAddonFallbackLoader | null) => void`
- **Summary**: Registers a host-specific fallback loader (e.g., Node `.node` dlopen during Phase 1 migration).

### reinterleaveStandardMeshStreams

- **Kind**: `function`
- **Signature**: `(desc: KernelMeshDesc, vertexBytes: Uint8Array) => { readonly cleanDesc: KernelMeshDesc; readonly interleavedBytes: Uint8Array; }`

### resolveNativeAddonCandidates

- **Kind**: `function`
- **Signature**: `(overridePath?: string) => readonly string[]`

### resolveNativeAddonPath

- **Kind**: `function`
- **Signature**: `(overridePath?: string) => string`

### resolveNativeViewport

- **Kind**: `function`
- **Signature**: `(drawable: NativeDrawableSize | undefined, fallback: NativeDrawableSize, pixelRatioOverride?: number) => NativeViewport`
- **Summary**: Use the live drawable when available and the configured size for headless or detached surfaces.

### serializePipelinedCullsJson

- **Kind**: `function`
- **Signature**: `(culls: readonly KernelCullParams[] | undefined) => string`
- **Summary**: Serializes `KernelCullParams[]` directly to JSON without allocating intermediate `Array.from(viewProj)` copies or wrapper objects per frame.
