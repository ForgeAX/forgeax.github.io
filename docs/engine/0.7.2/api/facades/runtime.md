# @forgeax/engine/runtime

> ForgeAX Engine 0.7.2 · Tier: `game` · 43 exports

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

### AsyncDynamicGeometryHost

- **Kind**: `interface`
- **Signature**: `interface AsyncDynamicGeometryHost { currentGeneration; dynamicGeometryCurrentness?; prepareDynamicGeometry; prepareDynamicGeometryCandidates; prepareMeshResidency }`

| Member | Required | Type |
|---|---|---|
| `currentGeneration` | yes | `() => number \| undefined` |
| `dynamicGeometryCurrentness` | no | `(world: World) => object \| undefined` |
| `prepareDynamicGeometry` | yes | `(input: DynamicGeometryPrepareInput, options?: { readonly signal?: AbortSignal }) => Promise<Result<DynamicGeometryCandidate, DynamicGeometryErr…` |
| `prepareDynamicGeometryCandidates` | yes | `(inputs: readonly DynamicGeometryPrepareInput[], options?: { readonly signal?: A…) => Promise<Result<readonly DynamicGeometryCandidate[], Dynamic…` |
| `prepareMeshResidency` | yes | `(world: World, meshHandle: AssetHandle<'mesh'>, options?: { readonly signal?: Ab…) => Promise<Result<PreparedMeshResidency, MeshResidencyError>>` |

### createAsyncDynamicGeometryHost

- **Kind**: `function`
- **Signature**: `(renderer: Renderer) => AsyncDynamicGeometryHost`

### createDevImportTransport

- **Kind**: `function`
- **Signature**: `(binding?: DevImportTransportBinding) => ImportTransport`
- **Summary**: Build a dev-only {@link ImportTransport} that POSTs single-GUID imports to the dev server.

### createDynamicGeometryLifecycle

- **Kind**: `function`
- **Signature**: `(maxCandidates?: number, maxMeshBytes?: number, options?: DynamicGeometryLifecycleOptions) => DynamicGeometryLifecycle`

### createKernelCompatRenderer

- **Kind**: `function`
- **Signature**: `(canvas: RhiCanvasTarget | null | undefined, options?: CreateKernelCompatRendererOptions) => Promise<Result<KernelCompatRendererHost, Error>>`

### CreateKernelCompatRendererOptions

- **Kind**: `interface`
- **Signature**: `interface CreateKernelCompatRendererOptions { maxRenderShortSide?; bundler?; validateWorldPhysics?; pickViewportHit?; features?; receivedWorldSystems?; standardProfile?; featureTextureReadbackBudgetBytes?, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `maxRenderShortSide` | no | `RendererOptions['maxRenderShortSide']` |
| `bundler` | no | `BundlerOptions \| undefined` |
| `validateWorldPhysics` | no | `\| ((world: World, pending: readonly DynamicGeometryCandidate[] \| undefined) => boolean) \| undefined` |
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
| `ui` | no | `\| RendererOptions['ui'] \| { readonly kind: 'native'; readonly paint: Parameters<KernelRenderHost['r…` |
| `publicationSource` | no | `RendererOptions['publicationSource']` |
| `captureGpuTimings` | no | `RendererOptions['captureGpuTimings']` |
| `textureMipSkip` | no | `RendererOptions['textureMipSkip']` |
| `dynamicGeometryMeshBudgetBytes` | no | `RendererOptions['dynamicGeometryMeshBudgetBytes']` |
| `assetBudgetBytes` | no | `RendererOptions['assetBudgetBytes']` |
| `resolveRecoveryCanvas` | no | `RendererOptions['resolveRecoveryCanvas']` |

### createKernelRenderer

- **Kind**: `function`
- **Signature**: `(canvas: RhiCanvasTarget | null | undefined, options?: CreateKernelRendererOptions) => Promise<Result<KernelRuntimeRenderer, EngineEnvironmentError>>`
- **Summary**: Assembles a unified RenderKernel-backed runtime renderer for ECS scenes, supporting live browser/canvas presentation, headless Dawn/Node readback, and Native Metal/DX12/Vulkan.

### CreateKernelRendererOptions

- **Kind**: `interface`
- **Signature**: `interface CreateKernelRendererOptions { gpuPassTiming?; kernel?; headless?; renderBackend?; deviceFaults?; gpuDeviceObserver?; kernelJournalBudgetBytes?; androidBackendPolicy?, … (+17) }`

| Member | Required | Type |
|---|---|---|
| `gpuPassTiming` | no | `RendererOptions['gpuPassTiming']` |
| `kernel` | no | `Parameters<typeof createKernelRenderHost>[0] \| undefined` |
| `headless` | no | `boolean \| undefined` |
| `renderBackend` | no | `RendererOptions['renderBackend']` |
| `deviceFaults` | no | `\| { beforeSubmit?(): { readonly code?: string; readonly hint?: string } \| undefined; deviceLost?():…` |
| `gpuDeviceObserver` | no | `\| { deviceCreated(device: GPUDevice): void \| Promise<void>; frameSubmitted?(): void; deviceRetired?…` |
| `kernelJournalBudgetBytes` | no | `number \| undefined` |
| `androidBackendPolicy` | no | `RendererOptions['androidBackendPolicy']` |
| `assets` | no | `AssetRegistry \| undefined` |
| `assetDecoderContributions` | no | `readonly AssetDecoderContributionRef[] \| undefined` |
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

### createRenderPublisher

- **Kind**: `function`
- **Signature**: `(world: World, assets: AssetRegistry, identity: RenderPublicationIdentity, capabilities?: RhiCaps, features?: readonly RenderFeature<unknown>[], targetOwner?: RenderPublicationTargetOwner, limits?: R…`

### defaultAssetDecoderContributions

- **Kind**: `const`
- **Signature**: `readonly AssetDecoderContributionRef[]`

### EngineEnvironmentError

- **Kind**: `class`
- **Signature**: `class EngineEnvironmentError`

### installAssetDecoderContributions

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, contributions: readonly AssetDecoderContributionRef[]) => void`
- **Summary**: Install an explicitly selected subset of asset decoders onto a registry.

### KernelBackendQualityLoss

- **Kind**: `type`
- **Signature**: `type KernelBackendQualityLoss = 'compute' | 'storage-buffer' | 'rgba16float-renderable'`

### KernelBackendSelectionReport

- **Kind**: `interface`
- **Signature**: `interface KernelBackendSelectionReport { requested; attempted; selected; reason; fallbackReason?; qualityLoss? }`
- **Summary**: Backend selection and fallback evidence derived from the created kernel host.

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `KernelRequestedBackend` |
| `attempted` | yes | `readonly KernelDeviceBackend[]` |
| `selected` | yes | `'webgpu' \| 'wgpu-webgl2' \| 'native-kernel'` |
| `reason` | yes | `string` |
| `fallbackReason` | no | `string \| undefined` |
| `qualityLoss` | no | `readonly KernelBackendQualityLoss[] \| undefined` |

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
- **Signature**: `type KernelCompatViewportHitPicker = ( world: World, request: ViewportHitRequest, mapping: SubmittedDisplayMapping, ) => EntityHandle | null`

### KernelRuntimeRenderer

- **Kind**: `interface`
- **Signature**: `interface KernelRuntimeRenderer { host; assets; backendKind; kernelBackendKind; backendSelection?; kernelDeviceCaps?; outputFormat; surfaceProfile?, … (+16) }`

| Member | Required | Type |
|---|---|---|
| `host` | yes | `KernelRenderHost` |
| `assets` | yes | `AssetRegistry` |
| `backendKind` | yes | `RendererBackendKind \| 'native-kernel'` |
| `kernelBackendKind` | yes | `KernelBackendKind` |
| `backendSelection` | no | `KernelBackendSelectionReport \| undefined` |
| `kernelDeviceCaps` | no | `KernelDeviceCaps \| undefined` |
| `outputFormat` | yes | `GPUTextureFormat` |
| `surfaceProfile` | no | `'dual-view' \| 'raw-only' \| undefined` |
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

### MaterialAsset

- **Kind**: `type`
- **Signature**: `type MaterialAsset = MaterialRootAsset`
- **Summary**: One authored material subject.

### quat

- **Kind**: `const`
- **Signature**: `typeof import("./quat")`

### RenderPublication

- **Kind**: `type`
- **Signature**: `type RenderPublication = RenderPublicationIdentity & Readonly<Record<'retiredMaterials' | 'retiredAssets', readonly number[]>> & Readonly<Record<'revision' | 'base' | 'sampleTimeSeconds', number>> & …`

### renderPublicationAssetTransfers

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => ArrayBuffer[]`

### renderPublicationBytes

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => { readonly columns: number; readonly assets: number; }`

### RenderPublicationCandidate

- **Kind**: `interface`
- **Signature**: `interface RenderPublicationCandidate { observation?; packet; message; accept; discard }`

| Member | Required | Type |
|---|---|---|
| `observation` | no | `\| { phase(name: string): void; count(name: string): void; finish(name: string): void } \| undefined` |
| `packet` | yes | `RenderPublication` |
| `message` | yes | `RenderPublicationMessage` |
| `accept` | yes | `() => void` |
| `discard` | yes | `() => void` |

### RenderPublicationMessage

- **Kind**: `interface`
- **Signature**: `interface RenderPublicationMessage { revision; record; side? }`

| Member | Required | Type |
|---|---|---|
| `revision` | yes | `number` |
| `record` | yes | `ArrayBuffer` |
| `side` | no | `RenderPublicationSide` |

### RenderPublicationTargetOwner

- **Kind**: `class`
- **Signature**: `class RenderPublicationTargetOwner { snapshot(), dispose() }`

### renderPublicationTransfers

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => ArrayBuffer[]`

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
