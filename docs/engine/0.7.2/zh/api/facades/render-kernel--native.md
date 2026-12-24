# @forgeax/engine/render-kernel/native

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 85 个导出

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel/native';
```

## 导出符号

### AndroidBackendPolicy

- **类型**: `type`
- **签名**: `type AndroidBackendPolicy = 'conservative' | 'permissive'`

### clearNativeAddonCache

- **类型**: `function`
- **签名**: `() => void`

### createNativeRenderKernel

- **类型**: `function`
- **签名**: `(options?: CreateNativeRenderKernelOptions) => Result<NativeRenderKernel, KernelError>`

### CreateNativeRenderKernelOptions

- **类型**: `interface`
- **签名**: `interface CreateNativeRenderKernelOptions { maxInFlight?; window?; queueDisplaySubmission?; addonPath? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxInFlight` | 否 | `number` |
| `window` | 否 | `NativeWindowOptions` |
| `queueDisplaySubmission` | 否 | `boolean` |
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

### decodeNativeImageRgbaAsync

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, addonPath?: string) => Promise<Result<{ readonly width: number; readonly height: number; readonly data: Uint8Array; }, KernelError>>`

### dispatchNativeWindowUiInput

- **类型**: `function`
- **签名**: `(input: NativeWindowUiInput, event: NativeWindowEvent, pixelRatio: number) => boolean`
- **说明**: Routes OS window events to a UI input port.

### getNativeRenderKernelAvailability

- **类型**: `function`
- **签名**: `(addonPath?: string) => NativeRenderKernelAvailability`
- **说明**: Inspects whether the native desktop RenderKernel backend is available in the current process and returns actionable path/remediation details when absent.

### isNativeRenderKernelAvailable

- **类型**: `function`
- **签名**: `(addonPath?: string) => boolean`
- **说明**: Returns `true` when Layer 2 C-ABI bindings (`globalThis.__forgeaxNative`) or a Node `forgeax-native.<platform>-<arch>.node` addon (via workspace build, `addonPath`, or `FORGEAX_NATIVE_ADDON_PATH`) can

### KernelError

- **类型**: `class`
- **签名**: `class KernelError`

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

### kernelMat4Perspective

- **类型**: `function`
- **签名**: `{ (fovYRad: number, aspect: number, near: number, far: number, out: Float32Array): Float32Array; (out: Float32Array, fovYRad: number, aspect: number, near: number, far: number): Float32Array; }`
- **说明**: Column-major WebGPU Reverse-Z [1, 0] NDC perspective projection matrix (near -> 1, far -> 0).

### KernelResourceKey

- **类型**: `type`
- **签名**: `type KernelResourceKey = string | number`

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
- **签名**: `interface KernelStandardCameraInput { viewProj; view?; proj?; position; unjitteredViewProj?; jitterNdc?; near?; far?, … (+59) }`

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
- **签名**: `interface KernelStandardLightInput { perPixelAtmosphereTransmittance?; volumetricShadowEntity?; id; kind; position?; direction?; rectHalfHeight?; color, … (+32) }`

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

### KernelStandardPipelineFrame

- **类型**: `interface`
- **签名**: `interface KernelStandardPipelineFrame { width; height; camera; skybox; fog?; clearColor; viewUniformOffset; viewUniformLength, … (+226) }`
- **说明**: Per-frame context passed to every built-in pass and installed `KernelRenderFeature`.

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

### loadNativeAddon

- **类型**: `function`
- **签名**: `(overridePath?: string) => Result<NativeAddonModule, KernelError>`

### loadNativeCanvas2DBinding

- **类型**: `function`
- **签名**: `(addonPath?: string) => Result<NonNullable<NativeAddonModule["NativeCanvas2D"]>, KernelError>`

### loadNativeCodecHost

- **类型**: `function`
- **签名**: `(addonPath?: string) => Result<NativeCodecHostBridge, KernelError>`
- **说明**: Loads the unified Zero-WASM native codec host (Basis KTX2, pre-compressed Zstd KTX2, Zstd, Meshopt, Draco) from either Layer 2 C-ABI (`__forgeaxNative`) or Phase 1 N-API.

### loadNativeCodecTranscoder

- **类型**: `function`
- **签名**: `(addonPath?: string) => Result<NativeCodecTranscoderBridge, KernelError>`
- **说明**: Loads the Zero-WASM multi-threaded native Basis Universal KTX2 transcoder co-located in the native addon.

### loadNativeExtensionRegistry

- **类型**: `function`
- **签名**: `(addonPath?: string) => Result<NativeExtensionRegistry, KernelError>`
- **说明**: Loads the Game Native Extension Registry SPI from Layer 2 C-ABI or Phase 1 N-API.

### loadNativeUiDocumentBinding

- **类型**: `function`
- **签名**: `(addonPath?: string) => Result<NonNullable<NativeAddonModule["NativeUiDocument"]>, KernelError>`

### NATIVE_ADDON_ENV_VAR

- **类型**: `const`
- **签名**: `"FORGEAX_NATIVE_ADDON_PATH"`

### NativeAddonFallbackLoader

- **类型**: `type`
- **签名**: `type NativeAddonFallbackLoader = ( overridePath?: string, ) => Result<NativeAddonModule, KernelError>`

### NativeAddonHandle

- **类型**: `interface`
- **签名**: `interface NativeAddonHandle { createOffscreen; importOffscreenTexture; pollWindowEvents; resizeWindow; windowSize; windowFacts; setWindowFullscreen?; requestRedraw, … (+56) }`

### NativeAddonModule

- **类型**: `interface`
- **签名**: `interface NativeAddonModule { nativeKernelVersion; rhiReplayOpen?; rhiReplayInfoJson?; rhiReplayReadResources?; rhiReplayTimeFrame?; rhiReplayClose?; NativeRenderKernelHandle; NativeUiDocument?, … (+16) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nativeKernelVersion` | 是 | `() => string` |
| `rhiReplayOpen` | 否 | `(tapeBytes: Uint8Array) => number` |
| `rhiReplayInfoJson` | 否 | `(session: number) => string` |
| `rhiReplayReadResources` | 否 | `(session: number, requestJson: string) => Uint8Array` |
| `rhiReplayTimeFrame` | 否 | `(session: number, optionsJson?: string) => Uint8Array` |
| `rhiReplayClose` | 否 | `(session: number) => void` |
| `NativeRenderKernelHandle` | 是 | `new ( maxInFlight?: number, windowOptionsJson?: string \| null, ) => NativeAddonHandle` |
| `NativeUiDocument` | 否 | `{ with_resources( html: string, width: number, height: number, scale: number, font: Uint8Array, fon…` |
| `NativeVideoDecoder` | 否 | `new (file: string, loop: boolean) => NativeVideoDecoder` |
| `NativeCanvas2D` | 否 | `new (width: number, height: number) => unknown` |
| `decodeImageRgba` | 否 | `(bytes: Uint8Array) => { readonly width: number; readonly height: number; readonly data: Uint8Array…` |
| `decodeImageRgbaAsync` | 否 | `(bytes: Uint8Array) => Promise<{ readonly width: number; readonly height: number; readonly data: Ui…` |
| `transcodeKtx2NativeAsync` | 否 | `( bytes: Uint8Array, targetFormat: string, ) => Promise<{ readonly format: string; readonly width: …` |
| `unpackNativeKtx2Async` | 否 | `(bytes: Uint8Array) => Promise<{ readonly format: string; readonly width: number; readonly height: …` |
| `decompressZstdNativeSync` | 否 | `(bytes: Uint8Array) => Uint8Array` |
| `decompressZstdNativeAsync` | 否 | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `decodeMeshoptNativeSync` | 否 | `( count: number, stride: number, source: Uint8Array, mode: string, filter?: string, ) => Uint8Array` |
| `decodeMeshoptNativeAsync` | 否 | `( count: number, stride: number, source: Uint8Array, mode: string, filter?: string, ) => Promise<Ui…` |
| `decodeDracoNativeAsync` | 否 | `( bytes: Uint8Array, configJson?: string, ) => Promise<{ readonly numPoints: number; readonly index…` |
| `extLoadLibraryNative` | 否 | `(path: string) => string` |
| `extListJsonNative` | 否 | `() => string` |
| `extHasNative` | 否 | `(name: string) => boolean` |
| `extInvokeNative` | 否 | `(name: string, method: string, payload: Uint8Array) => Uint8Array` |
| `extUnregisterNative` | 否 | `(name: string) => boolean` |

### NativeCodecHostBridge

- **类型**: `interface`
- **签名**: `interface NativeCodecHostBridge { unpackNativeKtx2Async?; decompressZstdSync?; decompressZstdAsync?; decodeMeshoptBufferSync?; decodeMeshoptBufferAsync?; decodeDracoAsync? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `unpackNativeKtx2Async` | 否 | `(bytes: Uint8Array) => Promise<{ readonly format: GPUTextureFormat; readonly width: number; readonl…` |
| `decompressZstdSync` | 否 | `(bytes: Uint8Array) => Uint8Array` |
| `decompressZstdAsync` | 否 | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `decodeMeshoptBufferSync` | 否 | `( count: number, stride: number, source: Uint8Array, mode: 'ATTRIBUTES' \| 'TRIANGLES' \| 'INDICES', …` |
| `decodeMeshoptBufferAsync` | 否 | `( count: number, stride: number, source: Uint8Array, mode: 'ATTRIBUTES' \| 'TRIANGLES' \| 'INDICES', …` |
| `decodeDracoAsync` | 否 | `( bytes: Uint8Array, configJson?: string, ) => Promise<{ readonly numPoints: number; readonly index…` |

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
- **签名**: `interface NativeKernelAssetApi { setMeshExternalVertexBuffer; getSceneRowToObjectId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `setMeshExternalVertexBuffer` | 是 | `(id: MeshId, bufferId: BufferId \| undefined) => Result<void, KernelError>` |
| `getSceneRowToObjectId` | 否 | `() => ArrayLike<number>` |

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
- **签名**: `class NativeRenderKernel { wrap(), beginSceneDelta(), commitSceneDelta(), beginFrame(), cull(), frameReceipt(), submitFrame(), preparePipelinedRecorder() }`

### NativeRenderKernelAvailability

- **类型**: `type`
- **签名**: `type NativeRenderKernelAvailability = | { readonly available: true; readonly source: 'cabi-host' | 'node-addon'; readonly addonPath?: string; } | { readonly available: false; readonly addonPath: stri…`

### NativeRhiCaptureOptions

- **类型**: `interface`
- **签名**: `interface NativeRhiCaptureOptions { frames?; outputPath?; maxResourceBytes?; byteBudget?; compression? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frames` | 否 | `number` |
| `outputPath` | 否 | `string` |
| `maxResourceBytes` | 否 | `number` |
| `byteBudget` | 否 | `number` |
| `compression` | 否 | `'auto' \| 'gzip' \| 'none'` |

### NativeRhiCaptureResult

- **类型**: `type`
- **签名**: `type NativeRhiCaptureResult = | { readonly kind: 'bytes'; readonly digest: string; readonly bytes: Uint8Array; } | { readonly kind: 'rhi-tape'; readonly digest: string; readonly path: string; readonl…`

### NativeRhiReplaySessionInfo

- **类型**: `interface`
- **签名**: `interface NativeRhiReplaySessionInfo { generation; adapterName; adapterVendor; adapterDevice; adapterBackend; adapterDriver; adapterType; rayQuerySupported, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `adapterName` | 是 | `string` |
| `adapterVendor` | 是 | `string` |
| `adapterDevice` | 是 | `string` |
| `adapterBackend` | 是 | `string` |
| `adapterDriver` | 是 | `string` |
| `adapterType` | 是 | `string` |
| `rayQuerySupported` | 是 | `boolean` |
| `timestampQuerySupported` | 是 | `boolean` |
| `usesAccelerationStructures` | 是 | `boolean` |
| `workCount` | 是 | `number` |
| `closedPassCount` | 是 | `number` |
| `steadySummary` | 否 | `SteadyRestoreSummary` |
| `steadyBlocker` | 否 | `string` |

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
- **签名**: `interface NativeThreadStats { submittedFrames; completedFrames; lastCompletedFrameId; inFlightFrames; totalPlanUs; totalEncodeSubmitUs; lastPlanUs; lastEncodeSubmitUs, … (+34) }`

### NativeVideoDecoder

- **类型**: `interface`
- **签名**: `interface NativeVideoDecoder { poll; pollIntoTexture?; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `poll` | 是 | `(timeMs: number) => { readonly timeMs: number; readonly width: number; readonly…` |
| `pollIntoTexture` | 否 | `(timeMs: number, kernel: unknown, texId: number, revision: number) => { readonly timeMs: number; readonly width: number; readonly…` |
| `close` | 是 | `() => void` |

### NativeVideoLayer

- **类型**: `class`
- **签名**: `class NativeVideoLayer { start(), stop(), pause(), resume(), update() }`
- **说明**: A decoded, opaque video layer.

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
- **签名**: `interface NativeWindowEvent { kind; width?; height?; scaleFactor?; focused?; visible?; code?; key?, … (+14) }`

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
| `wheelLines` | 否 | `boolean` |
| `magnification` | 否 | `number` |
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

### OpenedNativeRhiReplay

- **类型**: `interface`
- **签名**: `interface OpenedNativeRhiReplay { session; tape; info }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `session` | 是 | `ReplaySession` |
| `tape` | 是 | `Tape` |
| `info` | 是 | `NativeRhiReplaySessionInfo` |

### OpenNativeRhiReplayOptions

- **类型**: `interface`
- **签名**: `interface OpenNativeRhiReplayOptions { addonPath?; decodedTape? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `addonPath` | 否 | `string` |
| `decodedTape` | 否 | `Tape` |

### openNativeRhiReplaySession

- **类型**: `function`
- **签名**: `(tapeBytes: Uint8Array, options?: OpenNativeRhiReplayOptions) => Result<OpenedNativeRhiReplay, RhiDebugError>`

### openNativeVideo

- **类型**: `function`
- **签名**: `(path: string, options?: { readonly loop?: boolean; readonly addonPath?: string; }) => Result<NativeVideoDecoder, KernelError>`

### packKernelMeshChannels

- **类型**: `function`
- **签名**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined) => { readonly vertices: Float32Array; readon…`

### packKernelSkinnedMeshChannels

- **类型**: `function`
- **签名**: `(positions: DesktopVertexInput, normals?: DesktopVertexInput | undefined, uvs?: DesktopVertexInput | undefined, tangents?: DesktopVertexInput | undefined, skinIndices?: DesktopVertexInput | undefined…`

### packPipelinedCullsBinary

- **类型**: `function`
- **签名**: `(culls: readonly KernelCullParams[] | undefined, scratch?: PipelinedCullBinaryScratch) => Uint8Array`
- **说明**: Packs `KernelCullParams[]` into fixed 88-byte little-endian binary records (`viewProj[16]`, `cameraPos[3]`, `layerMask: u32`, `flags: u32`, `lodBias: f32`), eliminating per-frame JSON formatting and R

### PIPELINED_CULL_RECORD_BYTES

- **类型**: `const`
- **签名**: `number`

### PIPELINED_CULL_RECORD_FLOATS

- **类型**: `const`
- **签名**: `22`

### PipelinedCullBinaryScratch

- **类型**: `interface`
- **签名**: `interface PipelinedCullBinaryScratch { f32; u32; u8 }`
- **说明**: Reusable scratch buffer for zero-allocation binary cull packing.

| 成员 | 必填 | 类型 |
|---|---|---|
| `f32` | 是 | `Float32Array` |
| `u32` | 是 | `Uint32Array` |
| `u8` | 是 | `Uint8Array` |

### registerNativeAddonFallbackLoader

- **类型**: `function`
- **签名**: `(loader: NativeAddonFallbackLoader | null) => void`
- **说明**: Registers a host-specific fallback loader (e.g., Node `.node` dlopen during Phase 1 migration).

### reinterleaveStandardMeshStreams

- **类型**: `function`
- **签名**: `(desc: KernelMeshDesc, vertexBytes: Uint8Array) => { readonly cleanDesc: KernelMeshDesc; readonly interleavedBytes: Uint8Array; }`

### resolveNativeAddonCandidates

- **类型**: `function`
- **签名**: `(overridePath?: string) => readonly string[]`

### resolveNativeAddonPath

- **类型**: `function`
- **签名**: `(overridePath?: string) => string`

### resolveNativeViewport

- **类型**: `function`
- **签名**: `(drawable: NativeDrawableSize | undefined, fallback: NativeDrawableSize, pixelRatioOverride?: number) => NativeViewport`
- **说明**: Use the live drawable when available and the configured size for headless or detached surfaces.

### serializePipelinedCullsJson

- **类型**: `function`
- **签名**: `(culls: readonly KernelCullParams[] | undefined) => string`
- **说明**: Serializes `KernelCullParams[]` directly to JSON without allocating intermediate `Array.from(viewProj)` copies or wrapper objects per frame.
