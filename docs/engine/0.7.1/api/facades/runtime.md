# @forgeax/engine/runtime

> ForgeAX Engine 0.7.1 · Tier: `game` · 39 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime';
```

## Exports

### animationVisibilityPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`
- **Summary**: Publish AnimationLod visibility feedback each Update, before animation playback.

### AssetError

- **Kind**: `class`
- **Signature**: `class AssetError`

### AssetErrorCode

- **Kind**: `type`
- **Signature**: `type AssetErrorCode = keyof typeof assetErrorHints`

### createDevImportTransport

- **Kind**: `function`
- **Signature**: `(binding?: DevImportTransportBinding) => ImportTransport`
- **Summary**: Build a dev-only {@link ImportTransport} that POSTs single-GUID imports to the dev server.

### createKernelCompatRenderer

- **Kind**: `function`
- **Signature**: `(canvas: RhiCanvasTarget | null | undefined, options?: CreateKernelCompatRendererOptions) => Promise<Result<KernelCompatRendererHost, Error>>`

### CreateKernelCompatRendererOptions

- **Kind**: `interface`
- **Signature**: `interface CreateKernelCompatRendererOptions { bundler?; pickViewportHit?; features?; receivedWorldSystems?; standardProfile?; featureTextureReadbackBudgetBytes?; ssrIdentity?; captureReflectionFallbackReadback?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `bundler` | no | `BundlerOptions \| undefined` |
| `pickViewportHit` | no | `KernelCompatViewportHitPicker \| undefined` |
| `features` | no | `readonly RenderFeature<unknown>[] \| undefined` |
| `receivedWorldSystems` | no | `readonly InstallReceivedWorldSystems[] \| undefined` |
| `standardProfile` | no | `RenderProfile \| undefined` |
| `featureTextureReadbackBudgetBytes` | no | `number \| undefined` |
| `ssrIdentity` | no | `SsrAdmissionIdentity \| undefined` |
| `captureReflectionFallbackReadback` | no | `boolean \| undefined` |
| `staticShadowBudgetBytes` | no | `number \| undefined` |
| `shadowWorkload` | no | `boolean \| undefined` |
| `renderAblation` | no | `RenderAblation \| string \| undefined` |
| `profiler` | no | `RendererOptions['profiler']` |
| `ui` | no | `RendererOptions['ui']` |
| `publicationSource` | no | `RendererOptions['publicationSource']` |
| `captureGpuTimings` | no | `RendererOptions['captureGpuTimings']` |
| `textureMipSkip` | no | `RendererOptions['textureMipSkip']` |
| `dynamicGeometryMeshBudgetBytes` | no | `RendererOptions['dynamicGeometryMeshBudgetBytes']` |
| `assetBudgetBytes` | no | `RendererOptions['assetBudgetBytes']` |

### createKernelRenderer

- **Kind**: `function`
- **Signature**: `(canvas: RhiCanvasTarget | null | undefined, options?: CreateKernelRendererOptions) => Promise<Result<KernelRuntimeRenderer, EngineEnvironmentError>>`
- **Summary**: Assembles a unified RenderKernel-backed runtime renderer for ECS scenes, supporting live browser/canvas presentation, headless Dawn/Node readback, and Native Metal/DX12/Vulkan.

### CreateKernelRendererOptions

- **Kind**: `interface`
- **Signature**: `interface CreateKernelRendererOptions { gpuPassTiming?; kernel?; renderBackend?; deviceFaults?; gpuDeviceObserver?; kernelJournalBudgetBytes?; androidBackendPolicy?; assets?, … (+15) }`

| Member | Required | Type |
|---|---|---|
| `gpuPassTiming` | no | `RendererOptions['gpuPassTiming']` |
| `kernel` | no | `Parameters<typeof createKernelRenderHost>[0] \| undefined` |
| `renderBackend` | no | `RendererOptions['renderBackend']` |
| `deviceFaults` | no | `\| { beforeSubmit?(): { readonly code?: string; readonly hint?: string } \| undefined; deviceLost?():…` |
| `gpuDeviceObserver` | no | `\| { deviceCreated(device: GPUDevice): void \| Promise<void>; frameSubmitted?(): void; deviceRetired?…` |
| `kernelJournalBudgetBytes` | no | `number \| undefined` |
| `androidBackendPolicy` | no | `RendererOptions['androidBackendPolicy']` |
| `assets` | no | `AssetRegistry \| undefined` |
| `width` | no | `number \| undefined` |
| `height` | no | `number \| undefined` |
| `alpha` | no | `boolean \| undefined` |
| `surfaceAlphaMode` | no | `RendererOptions['surfaceAlphaMode']` |
| `outputColorSpace` | no | `OutputColorSpace \| undefined` |
| `shadowMapSize` | no | `number \| undefined` |
| `outputFormat` | no | `GPUTextureFormat \| undefined` |
| `autoSyncAssets` | no | `boolean \| undefined` |
| `autoSyncEcsFeatures` | no | `boolean \| undefined` |
| `gi` | no | `StandardGiProfile \| undefined` |
| `lumenHwrt` | no | `KernelRenderHostOptions['lumenHwrt']` |
| `water` | no | `KernelRenderHostOptions['water']` |
| `specularAaWgsl` | no | `string \| undefined` |
| `environmentMultiScatteringWgsl` | no | `string \| undefined` |
| `forwardPositionOnlyDepth` | no | `boolean \| undefined` |

### createRenderer

- **Kind**: `function`
- **Signature**: `(canvas: RhiCanvasTarget, options?: RendererOptions, bundler?: BundlerOptions) => Promise<Result<Renderer, EngineEnvironmentError | RenderError>>`
- **Summary**: Assemble the sole public renderer host.

### defaultAssetDecoderContributions

- **Kind**: `const`
- **Signature**: `readonly AssetDecoderContributionRef[]`

### EngineEnvironmentError

- **Kind**: `class`
- **Signature**: `class EngineEnvironmentError`

### Handle

- **Kind**: `type`
- **Signature**: `type Handle = number & { readonly __handle: { readonly target: T; readonly mode: M }; }`
- **Summary**: Phantom-branded Handle: a `number` carrying two type tags.

### KernelCompatDebugDrawHost

- **Kind**: `interface`
- **Signature**: `interface KernelCompatDebugDrawHost { initialization; device?; onError; configureStandard; detachScene; health; perFramePassNames; renderFeatureDiagnostics, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `initialization` | yes | `Promise<Result<void, RenderError>>` |
| `device` | no | `unknown` |
| `onError` | yes | `(listener: (error: RenderError) => void) => () => void` |
| `configureStandard` | yes | `(options?: Readonly<Record<string, unknown>>) => void` |
| `detachScene` | yes | `(world?: World) => void` |
| `health` | yes | `() => { readonly state: 'alive' \| 'device-lost' \| 'recovering' \| …` |
| `perFramePassNames` | yes | `readonly string[]` |
| `renderFeatureDiagnostics` | yes | `() => readonly unknown[]` |
| `perFrameGraphInfo` | yes | `\| { readonly generation: number; readonly resources: readonly unknown[]; readonly passes: readonly …` |
| `getCurrentGraphTarget` | yes | `(name: string) => \| { readonly name: string; readonly recordFrameNumber: numb…` |
| `requestGraphTargetCapture` | yes | `(request: unknown) => void` |
| `cancelGraphTargetCapture` | no | `(requestOrName: unknown) => void` |
| `setClusterWorkObservationForConformance` | no | `(enabled: boolean) => void` |
| `clusterWorkObservationForConformance` | no | `(requestedFrameId?: number) => unknown` |
| `clusterWorkFrameTraceForConformance` | no | `(requestedFrameId?: number) => unknown` |
| `setGtaoExecutionOverrideForConformance` | no | `(execution: 'compute' \| 'fragment' \| undefined) => void` |
| `armGtaoCandidatePreparationFailureForConformance` | no | `() => void` |
| `observeCurrentFrame` | yes | `(options: { readonly semantic: string; readonly readback?: unknown; }) => Promise<Result<KernelCompatCurrentFrameObservation, RenderE…` |
| `_internal_setRenderOverlay` | yes | `(source: DebugDrawSource \| undefined) => void` |

### KernelCompatFeatureHost

- **Kind**: `interface`
- **Signature**: `interface KernelCompatFeatureHost { installRenderFeature; uninstallRenderFeature }`

| Member | Required | Type |
|---|---|---|
| `installRenderFeature` | yes | `(feature: RenderFeature<unknown>) => Promise<Result<void, RenderError>>` |
| `uninstallRenderFeature` | yes | `(feature: RenderFeature<unknown>) => Promise<Result<void, RenderError>>` |

### KernelCompatRendererHost

- **Kind**: `interface`
- **Signature**: `interface KernelCompatRendererHost { renderer; host; kernelRenderer; device?; assets; initialization; debugDrawHost; featureHost }`

| Member | Required | Type |
|---|---|---|
| `renderer` | yes | `Renderer` |
| `host` | yes | `KernelRenderHost` |
| `kernelRenderer` | yes | `KernelRuntimeRenderer` |
| `device` | no | `unknown` |
| `assets` | yes | `AssetRegistry` |
| `initialization` | yes | `Promise<Result<void, RenderError>>` |
| `debugDrawHost` | yes | `KernelCompatDebugDrawHost` |
| `featureHost` | yes | `KernelCompatFeatureHost` |

### KernelCompatViewportHitPicker

- **Kind**: `type`
- **Signature**: `type KernelCompatViewportHitPicker = ( world: World, request: ViewportHitRequest, mapping: BarrelDistortionMapping, ) => EntityHandle | null`

### KernelRuntimeRenderer

- **Kind**: `interface`
- **Signature**: `interface KernelRuntimeRenderer { host; assets; backendKind; kernelBackendKind; kernelDeviceCaps?; outputFormat; outputColorSpaceReport?; setOutputColorSpace?, … (+14) }`

| Member | Required | Type |
|---|---|---|
| `host` | yes | `KernelRenderHost` |
| `assets` | yes | `AssetRegistry` |
| `backendKind` | yes | `RendererBackendKind \| 'native-kernel'` |
| `kernelBackendKind` | yes | `KernelBackendKind` |
| `kernelDeviceCaps` | no | `KernelDeviceCaps \| undefined` |
| `outputFormat` | yes | `GPUTextureFormat` |
| `outputColorSpaceReport` | no | `OutputColorSpaceReport \| undefined` |
| `setOutputColorSpace` | no | `\| ((colorSpace: OutputColorSpace) => Result<OutputColorSpaceReport, RhiError>) \| undefined` |
| `headless` | yes | `boolean` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `resize` | yes | `(width: number, height: number) => void` |
| `render` | yes | `(world: World, options?: Partial<KernelRenderWorldOptions>) => ReturnType<KernelRenderHost['renderWorld']>` |
| `readback` | yes | `(world: World, options?: Partial<KernelRenderWorldOptions>) => ReturnType<KernelRenderHost['readbackTicket']>` |
| `captureKernelJournal` | no | `\| (() => \| { readonly ok: true; readonly bytes: Uint8Array } \| { readonly ok: false; readonly reaso…` |
| `consumeLastFrameTimingHandle` | no | `(() => KernelFrameTimingHandle \| undefined) \| undefined` |
| `onSubmittedWorkDone` | no | `(() => Promise<void>) \| undefined` |
| `deviceLost` | no | `Promise<unknown> \| undefined` |
| `onDeviceError` | no | `((listener: (error: RhiError) => void) => () => void) \| undefined` |
| `ownedGpuDevice` | no | `GPUDevice \| undefined` |
| `getPresentationTexture` | no | `(() => GPUTexture \| null \| undefined) \| undefined` |
| `dispose` | yes | `() => void` |

### LimitExceededDetail

- **Kind**: `value`
- **Signature**: `any`

### MATERIAL_PARAM_TYPES

- **Kind**: `const`
- **Signature**: `readonly ["f32", "i32", "u32", "vec2", "vec3", "vec4", "color", "texture2d", "texture2d_array", "texture3d", "texture_cube", "texture_depth_2d", "texture_cube_array", "texture_external", "sampler", "…`
- **Summary**: v2 material parameter type whitelist — 17 ordered literal tuple.

### MaterialAsset

- **Kind**: `type`
- **Signature**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **Summary**: One authored material subject.

### MaterialPass

- **Kind**: `interface`
- **Signature**: `interface MaterialPass { name; program; outputs?; renderState? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `program` | yes | `MaterialProgram` |
| `outputs` | no | `readonly MaterialColorOutput[]` |
| `renderState` | no | `Readonly<Record<string, unknown>>` |

### ParamSchemaEntry

- **Kind**: `type`
- **Signature**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`

### quat

- **Kind**: `const`
- **Signature**: `typeof import("./quat")`

### RenderQueue

- **Kind**: `const`
- **Signature**: `{ readonly Background: 1000; readonly Geometry: 2000; readonly AlphaTest: 2450; readonly Transparent: 3000; readonly Overlay: 4000; }`
- **Summary**: Standard render queue constants.

### RhiAssetNotRegisteredDetail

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

### RhiShaderCompileDetail

- **Kind**: `value`
- **Signature**: `any`

### RhiWebgpuRuntimeCause

- **Kind**: `value`
- **Signature**: `any`

### RhiWebgpuRuntimeDetail

- **Kind**: `value`
- **Signature**: `any`

### rootsToSceneAsset

- **Kind**: `function`
- **Signature**: `(registry: SceneAssetGuidLookup, world: World, roots: EntityHandle[]) => Result<SceneAsset, CollectError>`
- **Summary**: Collect a forest of entity subtrees into a self-contained SceneAsset.

### SamplerAsset

- **Kind**: `interface`
- **Signature**: `interface SamplerAsset { kind; magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; lodMinClamp?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'sampler'` |
| `magFilter` | no | `GPUFilterMode` |
| `minFilter` | no | `GPUFilterMode` |
| `mipmapFilter` | no | `GPUMipmapFilterMode` |
| `addressModeU` | no | `GPUAddressMode` |
| `addressModeV` | no | `GPUAddressMode` |
| `addressModeW` | no | `GPUAddressMode` |
| `lodMinClamp` | no | `number` |
| `lodMaxClamp` | no | `number` |
| `compare` | no | `GPUCompareFunction` |
| `maxAnisotropy` | no | `number` |

### SceneAssetGuidLookup

- **Kind**: `interface`
- **Signature**: `interface SceneAssetGuidLookup { guidOf }`
- **Summary**: The collector needs identity lookup, not an authoring registry implementation.

| Member | Required | Type |
|---|---|---|
| `guidOf` | yes | `(handle: number) => string \| undefined` |

### serializeSceneAssetToPack

- **Kind**: `function`
- **Signature**: `(sceneAsset: SceneAsset, components: ReadonlyMap<string, EcsComponent>, guid?: string) => Result<Record<string, unknown>, SceneCollectAssetGuidUnresolvedError>`

### SpriteAnimationInvalidError

- **Kind**: `class`
- **Signature**: `class SpriteAnimationInvalidError { resolvePolicy() }`

### spriteAnimationTickSystem

- **Kind**: `function`
- **Signature**: `(world: World) => Result<void, SpriteAnimationInvalidError>`
- **Summary**: Advance every `SpriteAnimation` entity and write its current UV slice to `SpriteRegionOverride`.

### TextureAsset

- **Kind**: `interface`
- **Signature**: `interface TextureAsset { kind; shape; format; data; encoding?; colorSpace; mips; skippableMips? }`
- **Summary**: One logical texture identity; shape and mips are the only dimension facts.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture'` |
| `shape` | yes | `TextureShape` |
| `format` | yes | `GPUTextureFormat` |
| `data` | yes | `Uint8Array` |
| `encoding` | no | `'basis' \| 'ktx2'` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |
| `mips` | yes | `TextureMipPolicy` |
| `skippableMips` | no | `boolean` |

### VertexAttributeMap

- **Kind**: `interface`
- **Signature**: `interface VertexAttributeMap { position?; normal?; uv?; tangent?; skinIndex?; skinWeight?; uv1?; uv2?, … (+7) }`
- **Summary**: VertexAttributeMap — 14-key closed set.

| Member | Required | Type |
|---|---|---|
| `position` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `normal` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `tangent` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinIndex` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinWeight` | no | `ArrayBuffer \| Float32Array \| Uint8Array \| Uint16Array` |
| `uv1` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv2` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv3` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv4` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv5` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv6` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv7` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `color` | no | `Float32Array` |
| `tangentFrame` | no | `Uint32Array` |
