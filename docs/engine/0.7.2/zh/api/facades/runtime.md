# @forgeax/engine/runtime

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 43 个导出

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

### AsyncDynamicGeometryHost

- **类型**: `interface`
- **签名**: `interface AsyncDynamicGeometryHost { currentGeneration; dynamicGeometryCurrentness?; prepareDynamicGeometry; prepareDynamicGeometryCandidates; prepareMeshResidency }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `currentGeneration` | 是 | `() => number \| undefined` |
| `dynamicGeometryCurrentness` | 否 | `(world: World) => object \| undefined` |
| `prepareDynamicGeometry` | 是 | `(input: DynamicGeometryPrepareInput, options?: { readonly signal?: AbortSignal }) => Promise<Result<DynamicGeometryCandidate, DynamicGeometryErr…` |
| `prepareDynamicGeometryCandidates` | 是 | `(inputs: readonly DynamicGeometryPrepareInput[], options?: { readonly signal?: A…) => Promise<Result<readonly DynamicGeometryCandidate[], Dynamic…` |
| `prepareMeshResidency` | 是 | `(world: World, meshHandle: AssetHandle<'mesh'>, options?: { readonly signal?: Ab…) => Promise<Result<PreparedMeshResidency, MeshResidencyError>>` |

### createAsyncDynamicGeometryHost

- **类型**: `function`
- **签名**: `(renderer: Renderer) => AsyncDynamicGeometryHost`

### createDevImportTransport

- **类型**: `function`
- **签名**: `(binding?: DevImportTransportBinding) => ImportTransport`
- **说明**: Build a dev-only {@link ImportTransport} that POSTs single-GUID imports to the dev server.

### createDynamicGeometryLifecycle

- **类型**: `function`
- **签名**: `(maxCandidates?: number, maxMeshBytes?: number, options?: DynamicGeometryLifecycleOptions) => DynamicGeometryLifecycle`

### createKernelCompatRenderer

- **类型**: `function`
- **签名**: `(canvas: RhiCanvasTarget | null | undefined, options?: CreateKernelCompatRendererOptions) => Promise<Result<KernelCompatRendererHost, Error>>`

### CreateKernelCompatRendererOptions

- **类型**: `interface`
- **签名**: `interface CreateKernelCompatRendererOptions { maxRenderShortSide?; bundler?; validateWorldPhysics?; pickViewportHit?; features?; receivedWorldSystems?; standardProfile?; featureTextureReadbackBudgetBytes?, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxRenderShortSide` | 否 | `RendererOptions['maxRenderShortSide']` |
| `bundler` | 否 | `BundlerOptions \| undefined` |
| `validateWorldPhysics` | 否 | `\| ((world: World, pending: readonly DynamicGeometryCandidate[] \| undefined) => boolean) \| undefined` |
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
| `ui` | 否 | `\| RendererOptions['ui'] \| { readonly kind: 'native'; readonly paint: Parameters<KernelRenderHost['r…` |
| `publicationSource` | 否 | `RendererOptions['publicationSource']` |
| `captureGpuTimings` | 否 | `RendererOptions['captureGpuTimings']` |
| `textureMipSkip` | 否 | `RendererOptions['textureMipSkip']` |
| `dynamicGeometryMeshBudgetBytes` | 否 | `RendererOptions['dynamicGeometryMeshBudgetBytes']` |
| `assetBudgetBytes` | 否 | `RendererOptions['assetBudgetBytes']` |
| `resolveRecoveryCanvas` | 否 | `RendererOptions['resolveRecoveryCanvas']` |

### createKernelRenderer

- **类型**: `function`
- **签名**: `(canvas: RhiCanvasTarget | null | undefined, options?: CreateKernelRendererOptions) => Promise<Result<KernelRuntimeRenderer, EngineEnvironmentError>>`
- **说明**: Assembles a unified RenderKernel-backed runtime renderer for ECS scenes, supporting live browser/canvas presentation, headless Dawn/Node readback, and Native Metal/DX12/Vulkan.

### CreateKernelRendererOptions

- **类型**: `interface`
- **签名**: `interface CreateKernelRendererOptions { gpuPassTiming?; kernel?; headless?; renderBackend?; deviceFaults?; gpuDeviceObserver?; kernelJournalBudgetBytes?; androidBackendPolicy?, … (+17) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gpuPassTiming` | 否 | `RendererOptions['gpuPassTiming']` |
| `kernel` | 否 | `Parameters<typeof createKernelRenderHost>[0] \| undefined` |
| `headless` | 否 | `boolean \| undefined` |
| `renderBackend` | 否 | `RendererOptions['renderBackend']` |
| `deviceFaults` | 否 | `\| { beforeSubmit?(): { readonly code?: string; readonly hint?: string } \| undefined; deviceLost?():…` |
| `gpuDeviceObserver` | 否 | `\| { deviceCreated(device: GPUDevice): void \| Promise<void>; frameSubmitted?(): void; deviceRetired?…` |
| `kernelJournalBudgetBytes` | 否 | `number \| undefined` |
| `androidBackendPolicy` | 否 | `RendererOptions['androidBackendPolicy']` |
| `assets` | 否 | `AssetRegistry \| undefined` |
| `assetDecoderContributions` | 否 | `readonly AssetDecoderContributionRef[] \| undefined` |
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

### createRenderPublisher

- **类型**: `function`
- **签名**: `(world: World, assets: AssetRegistry, identity: RenderPublicationIdentity, capabilities?: RhiCaps, features?: readonly RenderFeature<unknown>[], targetOwner?: RenderPublicationTargetOwner, limits?: R…`

### defaultAssetDecoderContributions

- **类型**: `const`
- **签名**: `readonly AssetDecoderContributionRef[]`

### EngineEnvironmentError

- **类型**: `class`
- **签名**: `class EngineEnvironmentError`

### installAssetDecoderContributions

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, contributions: readonly AssetDecoderContributionRef[]) => void`
- **说明**: Install an explicitly selected subset of asset decoders onto a registry.

### KernelBackendQualityLoss

- **类型**: `type`
- **签名**: `type KernelBackendQualityLoss = 'compute' | 'storage-buffer' | 'rgba16float-renderable'`

### KernelBackendSelectionReport

- **类型**: `interface`
- **签名**: `interface KernelBackendSelectionReport { requested; attempted; selected; reason; fallbackReason?; qualityLoss? }`
- **说明**: Backend selection and fallback evidence derived from the created kernel host.

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `KernelRequestedBackend` |
| `attempted` | 是 | `readonly KernelDeviceBackend[]` |
| `selected` | 是 | `'webgpu' \| 'wgpu-webgl2' \| 'native-kernel'` |
| `reason` | 是 | `string` |
| `fallbackReason` | 否 | `string \| undefined` |
| `qualityLoss` | 否 | `readonly KernelBackendQualityLoss[] \| undefined` |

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
- **签名**: `type KernelCompatViewportHitPicker = ( world: World, request: ViewportHitRequest, mapping: SubmittedDisplayMapping, ) => EntityHandle | null`

### KernelRuntimeRenderer

- **类型**: `interface`
- **签名**: `interface KernelRuntimeRenderer { host; assets; backendKind; kernelBackendKind; backendSelection?; kernelDeviceCaps?; outputFormat; surfaceProfile?, … (+16) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `host` | 是 | `KernelRenderHost` |
| `assets` | 是 | `AssetRegistry` |
| `backendKind` | 是 | `RendererBackendKind \| 'native-kernel'` |
| `kernelBackendKind` | 是 | `KernelBackendKind` |
| `backendSelection` | 否 | `KernelBackendSelectionReport \| undefined` |
| `kernelDeviceCaps` | 否 | `KernelDeviceCaps \| undefined` |
| `outputFormat` | 是 | `GPUTextureFormat` |
| `surfaceProfile` | 否 | `'dual-view' \| 'raw-only' \| undefined` |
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

### MaterialAsset

- **类型**: `type`
- **签名**: `type MaterialAsset = MaterialRootAsset`
- **说明**: One authored material subject.

### quat

- **类型**: `const`
- **签名**: `typeof import("./quat")`

### RenderPublication

- **类型**: `type`
- **签名**: `type RenderPublication = RenderPublicationIdentity & Readonly<Record<'retiredMaterials' | 'retiredAssets', readonly number[]>> & Readonly<Record<'revision' | 'base' | 'sampleTimeSeconds', number>> & …`

### renderPublicationAssetTransfers

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => ArrayBuffer[]`

### renderPublicationBytes

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => { readonly columns: number; readonly assets: number; }`

### RenderPublicationCandidate

- **类型**: `interface`
- **签名**: `interface RenderPublicationCandidate { observation?; packet; message; accept; discard }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `observation` | 否 | `\| { phase(name: string): void; count(name: string): void; finish(name: string): void } \| undefined` |
| `packet` | 是 | `RenderPublication` |
| `message` | 是 | `RenderPublicationMessage` |
| `accept` | 是 | `() => void` |
| `discard` | 是 | `() => void` |

### RenderPublicationMessage

- **类型**: `interface`
- **签名**: `interface RenderPublicationMessage { revision; record; side? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `revision` | 是 | `number` |
| `record` | 是 | `ArrayBuffer` |
| `side` | 否 | `RenderPublicationSide` |

### RenderPublicationTargetOwner

- **类型**: `class`
- **签名**: `class RenderPublicationTargetOwner { snapshot(), dispose() }`

### renderPublicationTransfers

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => ArrayBuffer[]`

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
