# @forgeax/engine/runtime

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 39 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime';
```

## 导出符号

### animationVisibilityPlugin

- **类型**: `function`
- **签名**: `() => Plugin`
- **说明**: Publish AnimationLod visibility feedback each Update, before animation playback.

### AssetError

- **类型**: `class`
- **签名**: `class AssetError`

### AssetErrorCode

- **类型**: `type`
- **签名**: `type AssetErrorCode = keyof typeof assetErrorHints`

### createDevImportTransport

- **类型**: `function`
- **签名**: `(binding?: DevImportTransportBinding) => ImportTransport`
- **说明**: Build a dev-only {@link ImportTransport} that POSTs single-GUID imports to the dev server.

### createKernelCompatRenderer

- **类型**: `function`
- **签名**: `(canvas: RhiCanvasTarget | null | undefined, options?: CreateKernelCompatRendererOptions) => Promise<Result<KernelCompatRendererHost, Error>>`

### CreateKernelCompatRendererOptions

- **类型**: `interface`
- **签名**: `interface CreateKernelCompatRendererOptions { bundler?; pickViewportHit?; features?; receivedWorldSystems?; standardProfile?; featureTextureReadbackBudgetBytes?; ssrIdentity?; captureReflectionFallbackReadback?, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bundler` | 否 | `BundlerOptions \| undefined` |
| `pickViewportHit` | 否 | `KernelCompatViewportHitPicker \| undefined` |
| `features` | 否 | `readonly RenderFeature<unknown>[] \| undefined` |
| `receivedWorldSystems` | 否 | `readonly InstallReceivedWorldSystems[] \| undefined` |
| `standardProfile` | 否 | `RenderProfile \| undefined` |
| `featureTextureReadbackBudgetBytes` | 否 | `number \| undefined` |
| `ssrIdentity` | 否 | `SsrAdmissionIdentity \| undefined` |
| `captureReflectionFallbackReadback` | 否 | `boolean \| undefined` |
| `staticShadowBudgetBytes` | 否 | `number \| undefined` |
| `shadowWorkload` | 否 | `boolean \| undefined` |
| `renderAblation` | 否 | `RenderAblation \| string \| undefined` |
| `profiler` | 否 | `RendererOptions['profiler']` |
| `ui` | 否 | `RendererOptions['ui']` |
| `publicationSource` | 否 | `RendererOptions['publicationSource']` |
| `captureGpuTimings` | 否 | `RendererOptions['captureGpuTimings']` |
| `textureMipSkip` | 否 | `RendererOptions['textureMipSkip']` |
| `dynamicGeometryMeshBudgetBytes` | 否 | `RendererOptions['dynamicGeometryMeshBudgetBytes']` |
| `assetBudgetBytes` | 否 | `RendererOptions['assetBudgetBytes']` |

### createKernelRenderer

- **类型**: `function`
- **签名**: `(canvas: RhiCanvasTarget | null | undefined, options?: CreateKernelRendererOptions) => Promise<Result<KernelRuntimeRenderer, EngineEnvironmentError>>`
- **说明**: Assembles a unified RenderKernel-backed runtime renderer for ECS scenes, supporting live browser/canvas presentation, headless Dawn/Node readback, and Native Metal/DX12/Vulkan.

### CreateKernelRendererOptions

- **类型**: `interface`
- **签名**: `interface CreateKernelRendererOptions { gpuPassTiming?; kernel?; renderBackend?; deviceFaults?; gpuDeviceObserver?; kernelJournalBudgetBytes?; androidBackendPolicy?; assets?, … (+15) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gpuPassTiming` | 否 | `RendererOptions['gpuPassTiming']` |
| `kernel` | 否 | `Parameters<typeof createKernelRenderHost>[0] \| undefined` |
| `renderBackend` | 否 | `RendererOptions['renderBackend']` |
| `deviceFaults` | 否 | `\| { beforeSubmit?(): { readonly code?: string; readonly hint?: string } \| undefined; deviceLost?():…` |
| `gpuDeviceObserver` | 否 | `\| { deviceCreated(device: GPUDevice): void \| Promise<void>; frameSubmitted?(): void; deviceRetired?…` |
| `kernelJournalBudgetBytes` | 否 | `number \| undefined` |
| `androidBackendPolicy` | 否 | `RendererOptions['androidBackendPolicy']` |
| `assets` | 否 | `AssetRegistry \| undefined` |
| `width` | 否 | `number \| undefined` |
| `height` | 否 | `number \| undefined` |
| `alpha` | 否 | `boolean \| undefined` |
| `surfaceAlphaMode` | 否 | `RendererOptions['surfaceAlphaMode']` |
| `outputColorSpace` | 否 | `OutputColorSpace \| undefined` |
| `shadowMapSize` | 否 | `number \| undefined` |
| `outputFormat` | 否 | `GPUTextureFormat \| undefined` |
| `autoSyncAssets` | 否 | `boolean \| undefined` |
| `autoSyncEcsFeatures` | 否 | `boolean \| undefined` |
| `gi` | 否 | `StandardGiProfile \| undefined` |
| `lumenHwrt` | 否 | `KernelRenderHostOptions['lumenHwrt']` |
| `water` | 否 | `KernelRenderHostOptions['water']` |
| `specularAaWgsl` | 否 | `string \| undefined` |
| `environmentMultiScatteringWgsl` | 否 | `string \| undefined` |
| `forwardPositionOnlyDepth` | 否 | `boolean \| undefined` |

### createRenderer

- **类型**: `function`
- **签名**: `(canvas: RhiCanvasTarget, options?: RendererOptions, bundler?: BundlerOptions) => Promise<Result<Renderer, EngineEnvironmentError | RenderError>>`
- **说明**: Assemble the sole public renderer host.

### defaultAssetDecoderContributions

- **类型**: `const`
- **签名**: `readonly AssetDecoderContributionRef[]`

### EngineEnvironmentError

- **类型**: `class`
- **签名**: `class EngineEnvironmentError`

### Handle

- **类型**: `type`
- **签名**: `type Handle = number & { readonly __handle: { readonly target: T; readonly mode: M }; }`
- **说明**: Phantom-branded Handle: a `number` carrying two type tags.

### KernelCompatDebugDrawHost

- **类型**: `interface`
- **签名**: `interface KernelCompatDebugDrawHost { initialization; device?; onError; configureStandard; detachScene; health; perFramePassNames; renderFeatureDiagnostics, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `initialization` | 是 | `Promise<Result<void, RenderError>>` |
| `device` | 否 | `unknown` |
| `onError` | 是 | `(listener: (error: RenderError) => void) => () => void` |
| `configureStandard` | 是 | `(options?: Readonly<Record<string, unknown>>) => void` |
| `detachScene` | 是 | `(world?: World) => void` |
| `health` | 是 | `() => { readonly state: 'alive' \| 'device-lost' \| 'recovering' \| …` |
| `perFramePassNames` | 是 | `readonly string[]` |
| `renderFeatureDiagnostics` | 是 | `() => readonly unknown[]` |
| `perFrameGraphInfo` | 是 | `\| { readonly generation: number; readonly resources: readonly unknown[]; readonly passes: readonly …` |
| `getCurrentGraphTarget` | 是 | `(name: string) => \| { readonly name: string; readonly recordFrameNumber: numb…` |
| `requestGraphTargetCapture` | 是 | `(request: unknown) => void` |
| `cancelGraphTargetCapture` | 否 | `(requestOrName: unknown) => void` |
| `setClusterWorkObservationForConformance` | 否 | `(enabled: boolean) => void` |
| `clusterWorkObservationForConformance` | 否 | `(requestedFrameId?: number) => unknown` |
| `clusterWorkFrameTraceForConformance` | 否 | `(requestedFrameId?: number) => unknown` |
| `setGtaoExecutionOverrideForConformance` | 否 | `(execution: 'compute' \| 'fragment' \| undefined) => void` |
| `armGtaoCandidatePreparationFailureForConformance` | 否 | `() => void` |
| `observeCurrentFrame` | 是 | `(options: { readonly semantic: string; readonly readback?: unknown; }) => Promise<Result<KernelCompatCurrentFrameObservation, RenderE…` |
| `_internal_setRenderOverlay` | 是 | `(source: DebugDrawSource \| undefined) => void` |

### KernelCompatFeatureHost

- **类型**: `interface`
- **签名**: `interface KernelCompatFeatureHost { installRenderFeature; uninstallRenderFeature }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `installRenderFeature` | 是 | `(feature: RenderFeature<unknown>) => Promise<Result<void, RenderError>>` |
| `uninstallRenderFeature` | 是 | `(feature: RenderFeature<unknown>) => Promise<Result<void, RenderError>>` |

### KernelCompatRendererHost

- **类型**: `interface`
- **签名**: `interface KernelCompatRendererHost { renderer; host; kernelRenderer; device?; assets; initialization; debugDrawHost; featureHost }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderer` | 是 | `Renderer` |
| `host` | 是 | `KernelRenderHost` |
| `kernelRenderer` | 是 | `KernelRuntimeRenderer` |
| `device` | 否 | `unknown` |
| `assets` | 是 | `AssetRegistry` |
| `initialization` | 是 | `Promise<Result<void, RenderError>>` |
| `debugDrawHost` | 是 | `KernelCompatDebugDrawHost` |
| `featureHost` | 是 | `KernelCompatFeatureHost` |

### KernelCompatViewportHitPicker

- **类型**: `type`
- **签名**: `type KernelCompatViewportHitPicker = ( world: World, request: ViewportHitRequest, mapping: BarrelDistortionMapping, ) => EntityHandle | null`

### KernelRuntimeRenderer

- **类型**: `interface`
- **签名**: `interface KernelRuntimeRenderer { host; assets; backendKind; kernelBackendKind; kernelDeviceCaps?; outputFormat; outputColorSpaceReport?; setOutputColorSpace?, … (+14) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `host` | 是 | `KernelRenderHost` |
| `assets` | 是 | `AssetRegistry` |
| `backendKind` | 是 | `RendererBackendKind \| 'native-kernel'` |
| `kernelBackendKind` | 是 | `KernelBackendKind` |
| `kernelDeviceCaps` | 否 | `KernelDeviceCaps \| undefined` |
| `outputFormat` | 是 | `GPUTextureFormat` |
| `outputColorSpaceReport` | 否 | `OutputColorSpaceReport \| undefined` |
| `setOutputColorSpace` | 否 | `\| ((colorSpace: OutputColorSpace) => Result<OutputColorSpaceReport, RhiError>) \| undefined` |
| `headless` | 是 | `boolean` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `resize` | 是 | `(width: number, height: number) => void` |
| `render` | 是 | `(world: World, options?: Partial<KernelRenderWorldOptions>) => ReturnType<KernelRenderHost['renderWorld']>` |
| `readback` | 是 | `(world: World, options?: Partial<KernelRenderWorldOptions>) => ReturnType<KernelRenderHost['readbackTicket']>` |
| `captureKernelJournal` | 否 | `\| (() => \| { readonly ok: true; readonly bytes: Uint8Array } \| { readonly ok: false; readonly reaso…` |
| `consumeLastFrameTimingHandle` | 否 | `(() => KernelFrameTimingHandle \| undefined) \| undefined` |
| `onSubmittedWorkDone` | 否 | `(() => Promise<void>) \| undefined` |
| `deviceLost` | 否 | `Promise<unknown> \| undefined` |
| `onDeviceError` | 否 | `((listener: (error: RhiError) => void) => () => void) \| undefined` |
| `ownedGpuDevice` | 否 | `GPUDevice \| undefined` |
| `getPresentationTexture` | 否 | `(() => GPUTexture \| null \| undefined) \| undefined` |
| `dispose` | 是 | `() => void` |

### LimitExceededDetail

- **类型**: `value`
- **签名**: `any`

### MATERIAL_PARAM_TYPES

- **类型**: `const`
- **签名**: `readonly ["f32", "i32", "u32", "vec2", "vec3", "vec4", "color", "texture2d", "texture2d_array", "texture3d", "texture_cube", "texture_depth_2d", "texture_cube_array", "texture_external", "sampler", "…`
- **说明**: v2 material parameter type whitelist — 17 ordered literal tuple.

### MaterialAsset

- **类型**: `type`
- **签名**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **说明**: One authored material subject.

### MaterialPass

- **类型**: `interface`
- **签名**: `interface MaterialPass { name; program; outputs?; renderState? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `program` | 是 | `MaterialProgram` |
| `outputs` | 否 | `readonly MaterialColorOutput[]` |
| `renderState` | 否 | `Readonly<Record<string, unknown>>` |

### ParamSchemaEntry

- **类型**: `type`
- **签名**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`

### quat

- **类型**: `const`
- **签名**: `typeof import("./quat")`

### RenderQueue

- **类型**: `const`
- **签名**: `{ readonly Background: 1000; readonly Geometry: 2000; readonly AlphaTest: 2450; readonly Transparent: 3000; readonly Overlay: 4000; }`
- **说明**: Standard render queue constants.

### RhiAssetNotRegisteredDetail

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

### RhiShaderCompileDetail

- **类型**: `value`
- **签名**: `any`

### RhiWebgpuRuntimeCause

- **类型**: `value`
- **签名**: `any`

### RhiWebgpuRuntimeDetail

- **类型**: `value`
- **签名**: `any`

### rootsToSceneAsset

- **类型**: `function`
- **签名**: `(registry: SceneAssetGuidLookup, world: World, roots: EntityHandle[]) => Result<SceneAsset, CollectError>`
- **说明**: Collect a forest of entity subtrees into a self-contained SceneAsset.

### SamplerAsset

- **类型**: `interface`
- **签名**: `interface SamplerAsset { kind; magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; lodMinClamp?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'sampler'` |
| `magFilter` | 否 | `GPUFilterMode` |
| `minFilter` | 否 | `GPUFilterMode` |
| `mipmapFilter` | 否 | `GPUMipmapFilterMode` |
| `addressModeU` | 否 | `GPUAddressMode` |
| `addressModeV` | 否 | `GPUAddressMode` |
| `addressModeW` | 否 | `GPUAddressMode` |
| `lodMinClamp` | 否 | `number` |
| `lodMaxClamp` | 否 | `number` |
| `compare` | 否 | `GPUCompareFunction` |
| `maxAnisotropy` | 否 | `number` |

### SceneAssetGuidLookup

- **类型**: `interface`
- **签名**: `interface SceneAssetGuidLookup { guidOf }`
- **说明**: The collector needs identity lookup, not an authoring registry implementation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guidOf` | 是 | `(handle: number) => string \| undefined` |

### serializeSceneAssetToPack

- **类型**: `function`
- **签名**: `(sceneAsset: SceneAsset, components: ReadonlyMap<string, EcsComponent>, guid?: string) => Result<Record<string, unknown>, SceneCollectAssetGuidUnresolvedError>`

### SpriteAnimationInvalidError

- **类型**: `class`
- **签名**: `class SpriteAnimationInvalidError { resolvePolicy() }`

### spriteAnimationTickSystem

- **类型**: `function`
- **签名**: `(world: World) => Result<void, SpriteAnimationInvalidError>`
- **说明**: Advance every `SpriteAnimation` entity and write its current UV slice to `SpriteRegionOverride`.

### TextureAsset

- **类型**: `interface`
- **签名**: `interface TextureAsset { kind; shape; format; data; encoding?; colorSpace; mips; skippableMips? }`
- **说明**: One logical texture identity; shape and mips are the only dimension facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture'` |
| `shape` | 是 | `TextureShape` |
| `format` | 是 | `GPUTextureFormat` |
| `data` | 是 | `Uint8Array` |
| `encoding` | 否 | `'basis' \| 'ktx2'` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |
| `mips` | 是 | `TextureMipPolicy` |
| `skippableMips` | 否 | `boolean` |

### VertexAttributeMap

- **类型**: `interface`
- **签名**: `interface VertexAttributeMap { position?; normal?; uv?; tangent?; skinIndex?; skinWeight?; uv1?; uv2?, … (+7) }`
- **说明**: VertexAttributeMap — 14-key closed set.

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `normal` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `tangent` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinIndex` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinWeight` | 否 | `ArrayBuffer \| Float32Array \| Uint8Array \| Uint16Array` |
| `uv1` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv2` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv3` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv4` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv5` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv6` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv7` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `color` | 否 | `Float32Array` |
| `tangentFrame` | 否 | `Uint32Array` |
