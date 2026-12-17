# @forgeax/engine/assets-runtime

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 133 个导出

Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/assets-runtime';
```

## 导出符号

### AnimationClip

- **类型**: `interface`
- **签名**: `interface AnimationClip { kind; duration; channels; events? }`
- **说明**: Animation clip asset POD shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'animation-clip'` |
| `duration` | 是 | `number` |
| `channels` | 是 | `readonly AnimationChannel[]` |
| `events` | 否 | `readonly AnimationTimelineKey[]` |

### AnimationGraph

- **类型**: `interface`
- **签名**: `interface AnimationGraph { kind; nodes; root }`
- **说明**: AnimationGraph asset POD — a Clip/Blend/Add DAG with per-node static weights.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'animation-graph'` |
| `nodes` | 是 | `readonly AnimationGraphNode[]` |
| `root` | 是 | `number` |

### assertMaterialStaticSelection

- **类型**: `function`
- **签名**: `(switches: MaterialStaticSwitches | undefined, projection: MaterialRenderProjection | undefined, material?: string, asset?: StaticSelectionMaterialLike) => void`
- **说明**: Static author choices require their exact admitted publication, including children.

### Asset

- **类型**: `type`
- **签名**: `type Asset = | PluginAsset | MeshAsset | TextureAsset | GpuTextureAsset | TextureGeneratorAsset | EquirectAsset | SamplerAsset | MaterialAsset | SceneAsset | SkeletonAsset | ClothAsset | FleshAsset |…`
- **说明**: Asset discriminated union - 13 variants keyed on `.kind`.

### AssetBatchLoadOptions

- **类型**: `interface`
- **签名**: `interface AssetBatchLoadOptions { onProgress? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `onProgress` | 否 | `(completed: number, total: number) => void \| Promise<void>` |

### assetDecoderPlugin

- **类型**: `function`
- **签名**: `<P, K extends string>(contribution: AssetDecoderContribution<P, K>) => Plugin`
- **说明**: Lease one owner decoder for the current Cordis Fiber.

### AssetLimits

- **类型**: `interface`
- **签名**: `interface AssetLimits { maxAssets?; maxBytes?; maxSnapshots?; maxRanges?; maxObservers?; maxDependencies? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxAssets` | 否 | `number` |
| `maxBytes` | 否 | `number` |
| `maxSnapshots` | 否 | `number` |
| `maxRanges` | 否 | `number` |
| `maxObservers` | 否 | `number` |
| `maxDependencies` | 否 | `number` |

### AssetRegistry

- **类型**: `class`
- **签名**: `class AssetRegistry { attach(), validate(), retain(), release(), unload(), create(), create(), create() }`

### AssetRegistryOptions

- **类型**: `interface`
- **签名**: `interface AssetRegistryOptions { shaderRegistry?; importTransport?; postSpawnHook?; runtimeBinding?; components?; limits? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shaderRegistry` | 否 | `ShaderRegistry \| undefined` |
| `importTransport` | 否 | `ImportTransport \| undefined` |
| `postSpawnHook` | 否 | `PostSpawnHook \| undefined` |
| `runtimeBinding` | 否 | `RuntimeAssetBinding \| undefined` |
| `components` | 否 | `ReadonlyMap<string, Component>` |
| `limits` | 否 | `AssetLimits` |

### AssetReloadOptions

- **类型**: `interface`
- **签名**: `interface AssetReloadOptions { conflict }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `conflict` | 是 | `'reject' \| 'overwrite'` |

### AssetRuntimeError

- **类型**: `type`
- **签名**: `type AssetRuntimeError = | MeshSsboCeilingReachedError | SceneCollectEntityRefOutOfClosureError | SceneCollectAssetGuidUnresolvedError`
- **说明**: Closed union of the asset-cluster structured error classes, each carrying an `AssetRuntimeErrorCode` discriminant on `.code`.

### AssetRuntimeErrorCode

- **类型**: `type`
- **签名**: `type AssetRuntimeErrorCode = AssetRuntimeError['code']`
- **说明**: Closed union of asset-cluster error codes.

### assetsPlugin

- **类型**: `function`
- **签名**: `(assets: AssetRegistry) => Plugin`
- **说明**: Provide the gameplay asset owner to the current Cordis realm.

### AudioClipAsset

- **类型**: `type`
- **签名**: `type AudioClipAsset = { readonly kind: 'audio'; readonly sourceKey: string; readonly mediaType: `audio/${string}`; } & ( | { readonly bytes: Uint8Array; readonly stream?: never } | { readonly bytes?:…`

### buildSceneChildContext

- **类型**: `function`
- **签名**: `(registry: AssetRegistry, scene: Asset & { kind: "scene"; }, subGuidKey: string, sceneGuidKey?: string) => { sceneEntityKey?: string; componentField?: string; sourceField?: { componentName?: string; …`
- **说明**: Derive child error provenance from the Scene fields and its source reference table.

### captureAssetPublication

- **类型**: `function`
- **签名**: `(selected: CatalogEntry, entries: readonly CatalogEntry[], source: CatalogSource, fetcher: PackageFetcher, options?: { readonly registry?: AssetRegistry; readonly executions?: readonly { readonly tar…`
- **说明**: Capture one complete publication; replay must still pass the normal domain loaders.

### CatalogHotChannel

- **类型**: `interface`
- **签名**: `interface CatalogHotChannel { on; off }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `on` | 是 | `(event: string, listener: (data: unknown) => void) => void` |
| `off` | 是 | `(event: string, listener: (data: unknown) => void) => void` |

### CatalogListener

- **类型**: `type`
- **签名**: `type CatalogListener = (delta: CatalogDelta) => void`

### CatalogReconcileError

- **类型**: `type`
- **签名**: `type CatalogReconcileError = AssetError`

### CatalogReconcileResult

- **类型**: `type`
- **签名**: `type CatalogReconcileResult = Result<CatalogReplicaSnapshot, CatalogReconcileError>`

### CatalogReplica

- **类型**: `class`
- **签名**: `class CatalogReplica { subscribe(), snapshot(), get(), discontinuity(), require(), resolveRow(), sourceError(), superseded() }`
- **说明**: One authoritative catalog read model owned by AssetRegistry.

### CatalogReplicaSnapshot

- **类型**: `interface`
- **签名**: `interface CatalogReplicaSnapshot { version; entries; stale; diagnostics; revisions }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `number` |
| `entries` | 是 | `readonly CatalogEntry[]` |
| `stale` | 是 | `boolean` |
| `diagnostics` | 是 | `readonly CatalogDiagnostic[]` |
| `revisions` | 是 | `readonly CatalogRevisionPoint[]` |

### CatalogSource

- **类型**: `interface`
- **签名**: `interface CatalogSource { enumerate; get?; subscribe; openPackage?; retainArtifact?; url?; expectedRevision?; expectedScope? }`
- **说明**: Read-only catalog source backed by static entries or a canonical URL.

| 成员 | 必填 | 类型 |
|---|---|---|
| `enumerate` | 是 | `() => Promise< Result<readonly CatalogEntry[], AssetError> & { re…` |
| `get` | 否 | `(guid: string) => Promise<Result<readonly CatalogEntry[], AssetError>>` |
| `subscribe` | 是 | `(listener: CatalogListener) => () => void` |
| `openPackage` | 否 | `(packageUrl: string) => PackageFetcher \| undefined` |
| `retainArtifact` | 否 | `(packageUrl: string, artifactPath: string) => PackageFetcher \| undefined` |
| `url` | 否 | `string` |
| `expectedRevision` | 否 | `ResourceRevision` |
| `expectedScope` | 否 | `Pick<RuntimeAssetBinding, 'scopeId' \| 'generation'> \| undefined` |

### closeFrameSource

- **类型**: `function`
- **签名**: `(source: VideoFrame | ImageBitmap) => void`

### compareScenePublicationFences

- **类型**: `function`
- **签名**: `(expected: ScenePublicationFence, actual: ScenePublicationFence, lastKnownGood?: ScenePublicationFence) => Result<ScenePublicationFence, ScenePublicationFenceError>`
- **说明**: Compare all fence fields; no single generation or GUID may stand in for it.

### createCatalogHotSubscription

- **类型**: `function`
- **签名**: `(hot: CatalogHotChannel | undefined, onInvalid?: () => void) => (listener: CatalogListener) => () => void`
- **说明**: Fold `forgeax:catalog-delta` into an open catalog source.

### createCatalogSource

- **类型**: `function`
- **签名**: `(options: { readonly url?: string; readonly entries?: readonly CatalogEntry[]; readonly fetch?: PackageFetcher; readonly expectedRevision?: ResourceRevision; readonly expectedScope?: Pick<RuntimeAsse…`
- **说明**: Create a read-only catalog source while preserving the schema SSOT.

### createMaterialLoader

- **类型**: `function`
- **签名**: `(options: MaterialLoaderOptions) => { load(request: MaterialLoadRequest): Promise<MaterialReady | MaterialLoadError>; }`

### createScenePublicationFence

- **类型**: `function`
- **签名**: `(publication: AssetPublicationEnvelope) => Result<ScenePublicationFence, ScenePublicationFenceError>`
- **说明**: Convert one complete Engine publication into the serializable Scene fence.

### createVideoFrameEndpoint

- **类型**: `function`
- **签名**: `(port: VideoFramePort) => VideoFrameEndpoint`
- **说明**: Wrap the Worker end of a page `MessagePort`.

### createVideoFrameHost

- **类型**: `function`
- **签名**: `(port: VideoFramePort, options?: VideoFrameHostOptions) => VideoFrameHost`
- **说明**: Serve an Engine Worker's video demand from the page.

### decodeImageBytes

- **类型**: `function`
- **签名**: `(bytes: Uint8Array | ArrayBuffer, mime: string, opts?: { colorSpace?: "srgb" | "linear"; mipmap?: boolean; }) => Promise<Result<TextureAsset, ImageError>>`
- **说明**: Decode a PNG / JPEG byte stream into a `TextureAsset` POD.

### DEFAULT_ASSET_BUDGET_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Default content byte budget of one AssetRegistry: a runaway-growth guard, not a scene cap.

### defineAssetKind

- **类型**: `function`
- **签名**: `<P, K extends string = string>(kind: K) => AssetKind<P, K>`
- **说明**: Create the type witness shared by one custom decoder lease and its loads.

### DomVideoSourceOptions

- **类型**: `interface`
- **签名**: `interface DomVideoSourceOptions { document?; muted?; crossOrigin? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `document` | 否 | `Pick<Document, 'createElement'>` |
| `muted` | 否 | `boolean` |
| `crossOrigin` | 否 | `'' \| 'anonymous' \| 'use-credentials'` |

### DomVideoSourceProvider

- **类型**: `interface`
- **签名**: `interface DomVideoSourceProvider { element; release; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `element` | 是 | `(entity: EntityHandle, clip: AssetHandle<'video'>) => HTMLVideoElement \| undefined` |
| `release` | 是 | `(entity: EntityHandle) => void` |
| `dispose` | 是 | `() => void` |

### findMaterialPassProgram

- **类型**: `function`
- **签名**: `(projection: MaterialRenderProjection, passName: string, context: MaterialCookProgramContext, address?: MaterialProgramAddress, vertexColorAvailable?: boolean) => MaterialRenderPassProjection["progra…`
- **说明**: Optional exact lookup.

### gpuTextureContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<GpuTextureAsset, "gpu-texture">`

### iesProfileContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<IesProfileAsset, "ies-profile">`

### inspectMaterialRuntime

- **类型**: `function`
- **签名**: `{ (ready: MaterialReady): MaterialRuntimeInfo; (input: MaterialRuntimeInput): MaterialRuntimeInspection; }`
- **说明**: Project only the producer's material lifecycle result into a detached, bounded inspection POD.

### installDomVideoSourceProvider

- **类型**: `function`
- **签名**: `(world: World, options?: DomVideoSourceOptions) => Result<DomVideoSourceProvider, VideoDomUnavailableError>`

### installMaterialReadyShaders

- **类型**: `function`
- **签名**: `(shaderRegistry: ShaderRegistry, readiness: MaterialReady | SourceMaterialReady, artifactRegistry: MaterialArtifactRegistry) => MaterialRenderProjection`
- **说明**: Preflight the complete set before mutating either runtime registry.

### installWorkerVideoSourceProvider

- **类型**: `function`
- **签名**: `(world: World, endpoint: VideoFrameEndpoint, options?: WorkerVideoSourceOptions) => Result<WorkerVideoSourceProvider, VideoFrameBridgeError>`
- **说明**: Install the Engine Worker `VideoSourceProvider`.

### isBrowserResolvableVideoUrl

- **类型**: `function`
- **签名**: `(value: unknown) => value is string`

### isVideoFrameNotice

- **类型**: `function`
- **签名**: `(v: unknown) => v is VideoFrameNotice`

### isVideoFrameRequest

- **类型**: `function`
- **签名**: `(v: unknown) => v is VideoFrameRequest`

### MaterialAsset

- **类型**: `type`
- **签名**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **说明**: One authored material subject.

### MaterialLoaderOptions

- **类型**: `interface`
- **签名**: `interface MaterialLoaderOptions { loadPublication; loadReference? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `loadPublication` | 是 | `( guid: string, specializationKey: string, ) => Promise<MaterialPublication \| undefined>` |
| `loadReference` | 否 | `(guid: string) => Promise<boolean>` |

### MaterialLoadError

- **类型**: `interface`
- **签名**: `interface MaterialLoadError { status; error }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'Error'` |
| `error` | 是 | `{ readonly code: MaterialLoadErrorCode; readonly expected: string; readonly hint: string; readonly …` |

### MaterialLoadErrorCode

- **类型**: `type`
- **签名**: `type MaterialLoadErrorCode = | 'material-specialization-not-cooked' | 'asset-artifact-missing' | 'asset-artifact-integrity-mismatch' | 'material-cook-record-invalid' | 'material-reference-not-ready'`

### MaterialLoadErrorDetail

- **类型**: `interface`
- **签名**: `interface MaterialLoadErrorDetail { guid; specializationKey; publicationGeneration?; field?; pass?; context?; address?; matches?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `specializationKey` | 是 | `string` |
| `publicationGeneration` | 否 | `number` |
| `field` | 否 | `string` |
| `pass` | 否 | `string` |
| `context` | 否 | `MaterialCookProgramContext` |
| `address` | 否 | `MaterialProgramAddress` |
| `matches` | 否 | `number` |
| `vertexColorAvailable` | 否 | `boolean` |
| `missing` | 否 | `readonly string[]` |
| `expected` | 否 | `string` |
| `actual` | 否 | `string` |

### MaterialLoadRequest

- **类型**: `interface`
- **签名**: `interface MaterialLoadRequest { guid; specializationKey }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `specializationKey` | 是 | `string` |

### materialParametersToParamSchema

- **类型**: `function`
- **签名**: `(parameters: readonly MaterialParameter[], material?: string) => readonly ParamSchemaEntry[]`
- **说明**: Project authored MaterialAsset parameters into the runtime shader schema.

### materialPassOwnsProgram

- **类型**: `function`
- **签名**: `(projection: MaterialRenderProjection, passName: string, key: string) => boolean`
- **说明**: Prove the accepted pass owns the selected program, without compiling a program.

### MaterialPublication

- **类型**: `interface`
- **签名**: `interface MaterialPublication { guid; record; artifactError?; artifacts? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `record` | 是 | `unknown` |
| `artifactError` | 否 | `{ readonly code: 'asset-artifact-missing' \| 'asset-artifact-integrity-mismatch'; readonly expected:…` |
| `artifacts` | 否 | `Readonly< Record<string, { readonly bytes: Uint8Array; readonly digest?: string }> >` |

### MaterialReady

- **类型**: `interface`
- **签名**: `interface MaterialReady { status; record }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'Ready'` |
| `record` | 是 | `CompleteMaterialRecord<CookedMaterialRecord>` |

### MaterialRenderPassProjection

- **类型**: `interface`
- **签名**: `interface MaterialRenderPassProjection { name; templatePass?; module; outputs?; vertexEntry?; fragmentEntry?; moduleSlots?; renderState?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `templatePass` | 否 | `string` |
| `module` | 是 | `string` |
| `outputs` | 否 | `MaterialPass['outputs']` |
| `vertexEntry` | 否 | `string` |
| `fragmentEntry` | 否 | `string` |
| `moduleSlots` | 否 | `Readonly<Record<string, string>>` |
| `renderState` | 否 | `Readonly<Record<string, unknown>>` |
| `programs` | 是 | `readonly { readonly context: MaterialCookProgramContext; readonly specializationKey: string; readon…` |

### MaterialRenderProjection

- **类型**: `interface`
- **签名**: `interface MaterialRenderProjection { materialGuid; publicationGeneration; specializationKey; artifactHash; passes; runtimeValues; domain?; surface?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialGuid` | 是 | `string` |
| `publicationGeneration` | 是 | `number` |
| `specializationKey` | 是 | `string` |
| `artifactHash` | 是 | `string` |
| `passes` | 是 | `readonly MaterialRenderPassProjection[]` |
| `runtimeValues` | 是 | `Readonly<Record<string, MaterialValue \| null>>` |
| `domain` | 否 | `MaterialRootDomain` |
| `surface` | 否 | `MaterialSurfaceDeclaration` |
| `staticSelection` | 是 | `readonly string[]` |
| `sourceTemplate` | 否 | `DecodedMaterialTemplate` |

### MaterialRuntimeFailureInfo

- **类型**: `interface`
- **签名**: `interface MaterialRuntimeFailureInfo { materialGuid; readiness; specializationKey; publicationGeneration; preparationFailure; status }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialGuid` | 是 | `string` |
| `readiness` | 是 | `'failed'` |
| `specializationKey` | 是 | `string` |
| `publicationGeneration` | 是 | `number \| undefined` |
| `preparationFailure` | 是 | `MaterialLoadError['error']` |
| `status` | 是 | `'Error'` |

### MaterialRuntimeInfo

- **类型**: `interface`
- **签名**: `interface MaterialRuntimeInfo { materialGuid; readiness; publicationGeneration; specializationKey; artifactDigest; layoutIdentity; programs; dependencies, … (+9) }`
- **说明**: Read-only facts for one GUID after the MaterialReady gate succeeds.

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialGuid` | 是 | `string` |
| `readiness` | 是 | `'ready'` |
| `publicationGeneration` | 是 | `number` |
| `specializationKey` | 是 | `string` |
| `artifactDigest` | 是 | `string` |
| `layoutIdentity` | 是 | `string` |
| `programs` | 是 | `readonly { readonly specializationKey: string; readonly artifactDigest: string; readonly byteLength…` |
| `dependencies` | 是 | `readonly string[]` |
| `profile` | 是 | `string` |
| `sourceClosure` | 是 | `readonly string[]` |
| `parameterContract` | 是 | `MaterialReady['record']['parameterContract']` |
| `refs` | 是 | `MaterialReady['record']['refs']` |
| `receipt` | 是 | `MaterialReady['record']['receipt']` |
| `standard` | 否 | `MaterialRuntimeStandardInfo` |
| `domain` | 否 | `MaterialRootDomain` |
| `surface` | 否 | `MaterialSurfaceDeclaration` |
| `status` | 是 | `'Ready'` |

### MaterialRuntimeInput

- **类型**: `type`
- **签名**: `type MaterialRuntimeInput = | MaterialReady | MaterialLoadError | MaterialRuntimePendingInput | MaterialRuntimeLastKnownGoodInput`

### MaterialRuntimeInspection

- **类型**: `type`
- **签名**: `type MaterialRuntimeInspection = | MaterialRuntimeInfo | MaterialRuntimeFailureInfo | MaterialRuntimePendingInfo | MaterialRuntimeLastKnownGoodInfo`

### MaterialRuntimeLastKnownGoodInfo

- **类型**: `interface`
- **签名**: `interface MaterialRuntimeLastKnownGoodInfo { materialGuid; readiness; specializationKey; lastKnownGood; preparationFailure; status }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialGuid` | 是 | `string` |
| `readiness` | 是 | `'last-known-good'` |
| `specializationKey` | 是 | `string` |
| `lastKnownGood` | 是 | `MaterialRuntimeInfo` |
| `preparationFailure` | 是 | `MaterialLoadError['error']` |
| `status` | 是 | `'LastKnownGood'` |

### MaterialRuntimeLastKnownGoodInput

- **类型**: `interface`
- **签名**: `interface MaterialRuntimeLastKnownGoodInput { status; ready; failure }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'LastKnownGood'` |
| `ready` | 是 | `MaterialReady` |
| `failure` | 是 | `MaterialLoadError` |

### MaterialRuntimePendingInfo

- **类型**: `interface`
- **签名**: `interface MaterialRuntimePendingInfo { materialGuid; readiness; specializationKey; reason; status }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialGuid` | 是 | `string` |
| `readiness` | 是 | `'pending'` |
| `specializationKey` | 是 | `string` |
| `reason` | 是 | `string \| undefined` |
| `status` | 是 | `'Pending'` |

### MaterialRuntimePendingInput

- **类型**: `interface`
- **签名**: `interface MaterialRuntimePendingInput { status; guid; specializationKey; reason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'Pending'` |
| `guid` | 是 | `string` |
| `specializationKey` | 是 | `string` |
| `reason` | 否 | `string` |

### MaterialRuntimeStandardInfo

- **类型**: `interface`
- **签名**: `interface MaterialRuntimeStandardInfo { mode; layers; passFamily; layerPlanIdentity; passNames }`
- **说明**: JSON-safe Standard projection carried by the runtime material inspection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `StandardLayerPlan['mode']` |
| `layers` | 是 | `StandardLayerPlan['layers']` |
| `passFamily` | 是 | `StandardLayerPlan['passFamily']` |
| `layerPlanIdentity` | 是 | `string` |
| `passNames` | 是 | `readonly string[]` |

### MeshAsset

- **类型**: `interface`
- **签名**: `interface MeshAsset { kind; collision?; vertices; attributeStorage?; indices?; attributes; aabb?; submeshes, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'mesh'` |
| `collision` | 否 | `MeshCollision` |
| `vertices` | 是 | `Float32Array` |
| `attributeStorage` | 否 | `'interleaved' \| 'static-streams' \| undefined` |
| `indices` | 否 | `Uint16Array \| Uint32Array` |
| `attributes` | 是 | `VertexAttributeMap` |
| `aabb` | 否 | `Float32Array` |
| `submeshes` | 是 | `readonly Submesh[]` |
| `cardLayout` | 否 | `MeshCardLayout` |
| `distanceField` | 否 | `MeshDistanceField & { readonly sectionSidedness: readonly (0 \| 1)[]; readonly artifact?: { readonly…` |
| `materialSlots` | 是 | `readonly MeshMaterialSlot[]` |
| `lods` | 否 | `readonly MeshLodLevel[]` |
| `lodHysteresis` | 否 | `number` |
| `morphTargets` | 否 | `readonly MorphTarget[]` |
| `morphWeights` | 否 | `Float32Array` |

### MeshBinAssetError

- **类型**: `class`
- **签名**: `class MeshBinAssetError`

### MeshCpuRetentionReason

- **类型**: `type`
- **签名**: `type MeshCpuRetentionReason = 'not-requested' | MeshCpuRequirement | MeshCpuFallback`

### MeshGeometry

- **类型**: `type`
- **签名**: `type MeshGeometry = Pick< MeshAsset, 'vertices' | 'attributes' | 'attributeStorage' | 'indices' | 'submeshes' | 'aabb' >`
- **说明**: Published base geometry for CPU processing, not a render Asset or Ready receipt.

### MeshRange

- **类型**: `type`
- **签名**: `type MeshRange = | { readonly attribute: Exclude< keyof VertexAttributeMap, 'skinIndex' | 'tangentFrame' >; readonly first: number; readonly values: Float32Array; } | { readonly attribute: 'skinIndex…`

### MeshSsboCeilingReachedError

- **类型**: `class`
- **签名**: `class MeshSsboCeilingReachedError`
- **说明**: Structured error for mesh-SSBO grow refused because the request exceeds `device.limits.maxStorageBufferBindingSize`.

### PackageFetcher

- **类型**: `type`
- **签名**: `type PackageFetcher = (url: string, init?: PackageRequest) => Promise<PackageResponse>`
- **说明**: Browser fetch satisfies this contract; native hosts need no DOM Request/Response objects.

### PackageResponse

- **类型**: `interface`
- **签名**: `interface PackageResponse { ok; status; bodyUsed?; body?; arrayBuffer; json; text; headers }`
- **说明**: The response operations consumed by Catalog, Pack and binary asset readers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `boolean` |
| `status` | 是 | `number` |
| `bodyUsed` | 否 | `boolean` |
| `body` | 否 | `{ cancel(): Promise<void> } \| null` |
| `arrayBuffer` | 是 | `() => Promise<ArrayBuffer>` |
| `json` | 是 | `() => Promise<unknown>` |
| `text` | 是 | `() => Promise<string>` |
| `headers` | 是 | `{ get(name: string): string \| null }` |

### parseScenePayload

- **类型**: `function`
- **签名**: `(payload: Record<string, unknown>, refs?: string[]) => SceneAsset | undefined`
- **说明**: Reconstruct a keyed SceneAsset.

### ParticleEffectAsset

- **类型**: `interface`
- **签名**: `interface ParticleEffectAsset { kind; schemaVersion; programFingerprint; emitters; program }`
- **说明**: Cooked particle effect payload shared by asset and ECS consumers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'particle-effect'` |
| `schemaVersion` | 是 | `3` |
| `programFingerprint` | 是 | `string` |
| `emitters` | 是 | `readonly ParticleEmitterDefinition[]` |
| `program` | 是 | `ParticleEffectProgram` |

### PostSpawnHook

- **类型**: `type`
- **签名**: `type PostSpawnHook = ( world: World, resolver: SkinJointResolver, root: EntityHandle, ) => { ok: true } | { ok: false; error: SkinError }`
- **说明**: Post-spawn hook contract (D-1).

### probeVideoHighPerfUpload

- **类型**: `function`
- **签名**: `(device: VideoCapabilityDevice | undefined) => boolean`

### projectMaterialRecord

- **类型**: `function`
- **签名**: `(record: CookedMaterialRecord | SourceCookedMaterialRecord) => MaterialRenderProjection`

### retainAssetPublications

- **类型**: `function`
- **签名**: `(registry: AssetRegistry, requested: ReadonlyMap<string, string>, entries: readonly CatalogEntry[], source: CatalogSource, fetcher: PackageFetcher, options?: Omit<NonNullable<Parameters<typeof captur…`
- **说明**: Retain fixed bytes once; domain data is prepared only when a generator actually reads it.

### RuntimeAssetError

- **类型**: `type`
- **签名**: `type RuntimeAssetError = AssetError | AssetLoadError | ImageError | RhiError | MaterialError`

### RuntimeEvidenceSource

- **类型**: `interface`
- **签名**: `interface RuntimeEvidenceSource { evidence }`
- **说明**: Runtime evidence supplied by the host.

| 成员 | 必填 | 类型 |
|---|---|---|
| `evidence` | 是 | `( guid: string, ) => Promise<AssetEvidenceInputs \| Result<AssetEvidenceInputs, AssetEvidenceError>>` |

### runtimeMaterialShaderId

- **类型**: `function`
- **签名**: `(module: string | undefined, passName?: string) => string | undefined`
- **说明**: Project authored pass module ids onto the renderer's canonical ids.

### sameMaterialContext

- **类型**: `function`
- **签名**: `(left: MaterialCookProgramContext, right: MaterialCookProgramContext) => boolean`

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

### SCENE_PUBLICATION_FENCE_SCHEMA

- **类型**: `const`
- **签名**: `"scene-publication-fence/1"`

### SCENE_PUBLICATION_RECOVERY_ACTIONS

- **类型**: `const`
- **签名**: `readonly ["continue-last-known-good", "retry-rebuild", "fresh-reopen"]`

### SceneAsset

- **类型**: `interface`
- **签名**: `interface SceneAsset { kind; entities; skinGuids? }`
- **说明**: Scene asset POD shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'scene'` |
| `entities` | 是 | `Readonly<Record<SceneEntityKey, SceneEntity>>` |
| `skinGuids` | 否 | `readonly string[]` |

### SceneCollectAssetGuidUnresolvedDetail

- **类型**: `interface`
- **签名**: `interface SceneCollectAssetGuidUnresolvedDetail { field; handle?; guid? }`
- **说明**: Detail for `AssetRuntimeErrorCode 'scene-collect-asset-guid-unresolved'`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 是 | `string` |
| `handle` | 否 | `number` |
| `guid` | 否 | `string` |

### SceneCollectAssetGuidUnresolvedError

- **类型**: `class`
- **签名**: `class SceneCollectAssetGuidUnresolvedError`
- **说明**: Structured error for a shared asset reference whose GUID cannot be resolved.

### SceneCollectEntityRefOutOfClosureDetail

- **类型**: `interface`
- **签名**: `interface SceneCollectEntityRefOutOfClosureDetail { entity; field; target }`
- **说明**: Detail for `AssetRuntimeErrorCode 'scene-collect-entity-ref-out-of-closure'`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `field` | 是 | `string` |
| `target` | 是 | `number` |

### SceneCollectEntityRefOutOfClosureError

- **类型**: `class`
- **签名**: `class SceneCollectEntityRefOutOfClosureError`
- **说明**: Structured error for entity ref pointing outside the forest closure.

### SceneInstantiateError

- **类型**: `type`
- **签名**: `type SceneInstantiateError = | AssetError | PackError | EcsError | ScenePublicationFenceError | SkinError`
- **说明**: All structured failures produced by either public Scene spawn shape.

### ScenePublicationFence

- **类型**: `type`
- **签名**: `type ScenePublicationFence = EngineScenePublicationFence`

### ScenePublicationFenceError

- **类型**: `interface`
- **签名**: `interface ScenePublicationFenceError { code; phase; hint; sourcePath?; sourceRevision?; expected?; actual?; currentGeneration?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'asset-generation-fence-mismatch'` |
| `phase` | 是 | `ScenePublicationFencePhase` |
| `hint` | 是 | `string` |
| `sourcePath` | 否 | `string` |
| `sourceRevision` | 否 | `string` |
| `expected` | 否 | `ScenePublicationFence` |
| `actual` | 否 | `ScenePublicationFence` |
| `currentGeneration` | 否 | `number` |
| `lastKnownGood` | 否 | `ScenePublicationFence` |
| `retryable` | 是 | `boolean` |
| `recoveryActions` | 是 | `readonly string[]` |

### scenePublicationFenceFromCatalog

- **类型**: `function`
- **签名**: `(entries: readonly CatalogEntry[], outputGuid: string) => Result<ScenePublicationFence, ScenePublicationFenceError>`
- **说明**: Derive a fence only when every Catalog row for the source publication is present and aligned.

### scenePublicationFenceFromRegistry

- **类型**: `function`
- **签名**: `(registry: AssetRegistry, outputGuid: string) => Result<ScenePublicationFence, ScenePublicationFenceError>`
- **说明**: Derive a publication fence from the registry's unified live projections.

### ScenePublicationFencePhase

- **类型**: `type`
- **签名**: `type ScenePublicationFencePhase = 'publication' | 'catalog' | 'observation' | 'instantiate'`

### selectMaterialPassProgram

- **类型**: `function`
- **签名**: `(projection: MaterialRenderProjection, passName: string, context: MaterialCookProgramContext, address?: MaterialProgramAddress, vertexColorAvailable?: boolean) => MaterialRenderPassProjection["progra…`
- **说明**: Exact Pass/context lookup; the renderer supplies all domain-owned axes.

### SkeletonAsset

- **类型**: `interface`
- **签名**: `interface SkeletonAsset { kind; inverseBindMatrices; jointCount; bounds?; shadowCapsules? }`
- **说明**: Skeleton asset POD shape — pure rig data, no mesh attachment.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'skeleton'` |
| `inverseBindMatrices` | 是 | `Float32Array` |
| `jointCount` | 是 | `number` |
| `bounds` | 否 | `Float32Array` |
| `shadowCapsules` | 否 | `ShadowCapsuleSet` |

### SkinJointResolver

- **类型**: `interface`
- **签名**: `interface SkinJointResolver { resolveSkinAsset }`
- **说明**: Resolver contract consumed by {@link postSpawnResolveJoints } (D-1: relocated here from scene-instances/post-spawn-resolve-joints.ts so the hook contract travels with the instantiate cluster into

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolveSkinAsset` | 是 | `(skeletonHandleRaw: number) => SkinAsset \| undefined` |

### subsurfaceProfileContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<SubsurfaceProfileAsset, "subsurface-profile">`

### terrainContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<TerrainAsset, "terrain">`

### TerrainHeightRange

- **类型**: `interface`
- **签名**: `interface TerrainHeightRange { origin; size; heights }`
- **说明**: A packed, X-fast rectangle in the existing Terrain author sample grid.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `{ readonly x: number; readonly z: number }` |
| `size` | 是 | `{ readonly columns: number; readonly rows: number }` |
| `heights` | 是 | `Float32Array` |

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

### textureGeneratorContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<TextureGeneratorAsset, "texture-generator">`

### TextureRegion

- **类型**: `interface`
- **签名**: `interface TextureRegion { mipLevel?; origin; size; data }`
- **说明**: Tightly packed texels/blocks for one region; z addresses an array layer or depth slice.

| 成员 | 必填 | 类型 |
|---|---|---|
| `mipLevel` | 否 | `number` |
| `origin` | 是 | `{ readonly x: number; readonly y: number; readonly z?: number }` |
| `size` | 是 | `{ readonly width: number; readonly height: number; readonly depthOrArrayLayers?: number; }` |
| `data` | 是 | `Uint8Array` |

### TilesetAsset

- **类型**: `interface`
- **签名**: `interface TilesetAsset { kind; atlases; tileWidth; tileHeight; columns; rows; atlasSizes?; regions, … (+1) }`
- **说明**: Shared runtime tile definitions.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'tileset'` |
| `atlases` | 是 | `readonly (AssetGuid \| string \| AssetHandle<'texture'>)[]` |
| `tileWidth` | 是 | `number` |
| `tileHeight` | 是 | `number` |
| `columns` | 是 | `number` |
| `rows` | 是 | `number` |
| `atlasSizes` | 否 | `readonly TilesetAtlasSize[]` |
| `regions` | 是 | `readonly TilesetRegion[]` |
| `tiles` | 是 | `readonly TilesetTileEntry[]` |

### TilesetValidateOptions

- **类型**: `interface`
- **签名**: `interface TilesetValidateOptions { atlasWidth?; atlasHeight? }`
- **说明**: Fallback atlas extent for region rectangles without per-atlas metadata.

| 成员 | 必填 | 类型 |
|---|---|---|
| `atlasWidth` | 否 | `number` |
| `atlasHeight` | 否 | `number` |

### UnpackedMeshBin

- **类型**: `interface`
- **签名**: `interface UnpackedMeshBin { version; projection; vertices; attributes; attributeStorage?; indices?; submeshes; cardLayout?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `MeshBinHeader['version']` |
| `projection` | 是 | `VertexLayoutProjection` |
| `vertices` | 是 | `Float32Array` |
| `attributes` | 是 | `VertexAttributeMap` |
| `attributeStorage` | 否 | `'interleaved' \| 'static-streams'` |
| `indices` | 否 | `Uint16Array \| Uint32Array` |
| `submeshes` | 是 | `ReadonlyArray<Record<string, unknown>>` |
| `cardLayout` | 否 | `MeshCardLayout` |
| `collision` | 否 | `unknown` |
| `materialSlots` | 是 | `readonly { readonly slotName: string; readonly sourceKey?: string; readonly defaultMaterialRef?: nu…` |
| `aabb` | 否 | `Float32Array` |
| `morphTargets` | 否 | `ReadonlyArray<Record<string, Float32Array>>` |
| `morphWeights` | 否 | `Float32Array` |
| `lods` | 否 | `readonly MeshBinLod[]` |
| `lodHysteresis` | 否 | `number` |

### unpackMeshBin

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, sourceKey?: string, storage?: "channels" | "interleaved") => Result<UnpackedMeshBin, MeshBinAssetError>`

### validateAssetBudgetBytes

- **类型**: `function`
- **签名**: `(bytes: unknown) => asserts bytes is number`
- **说明**: Shared admission check for public content byte budgets, before any registry is created.

### validateAssetPublication

- **类型**: `function`
- **签名**: `(rows: readonly CatalogEntry[], fetcher: PackageFetcher, external?: { readonly catalog: CatalogSource; readonly fetcher: PackageFetcher; }, services?: PublicationPreparationServices) => Promise<Resul…`
- **说明**: Adapter for producer injection.

### validateTilesetPayload

- **类型**: `function`
- **签名**: `(asset: TilesetAsset, opts?: TilesetValidateOptions) => AssetError | null`
- **说明**: Validate all region references before per-tile metadata to preserve the first reported error.

### VIDEO_SOURCE_PROVIDER_KEY

- **类型**: `resource`
- **签名**: `Resource<VideoSourceProvider>`

### videoContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<VideoAsset, "video">`

### VideoDomUnavailableError

- **类型**: `interface`
- **签名**: `interface VideoDomUnavailableError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'video-dom-unavailable'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly realm: 'worker' \| 'non-browser' }` |

### videoFrameBridgeError

- **类型**: `const`
- **签名**: `(code: VideoFrameBridgeErrorCode, detail?: VideoFrameBridgeError["detail"]) => VideoFrameBridgeError`

### VideoFrameBridgeError

- **类型**: `interface`
- **签名**: `interface VideoFrameBridgeError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `VideoFrameBridgeErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly url?: string; readonly reason?: string }` |

### VideoFrameBridgeErrorCode

- **类型**: `type`
- **签名**: `type VideoFrameBridgeErrorCode = | 'video-autoplay-blocked' | 'video-load-failed' | 'video-frame-unsupported' | 'video-frame-capture-failed'`
- **说明**: Expected bridge failures.

### VideoFrameConsumerStatus

- **类型**: `interface`
- **签名**: `interface VideoFrameConsumerStatus { id; hasFrame; received; dropped }`
- **说明**: Observable bridge state for one consumer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |
| `hasFrame` | 是 | `boolean` |
| `received` | 是 | `number` |
| `dropped` | 是 | `number` |

### VideoFrameEndpoint

- **类型**: `interface`
- **签名**: `interface VideoFrameEndpoint { send; claim; drop; nextId; close }`
- **说明**: Worker end of one page port: id allocation and notice routing for every provider on it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `send` | 是 | `(request: VideoFrameRequest) => void` |
| `claim` | 是 | `(id: number, sink: (notice: VideoFrameNotice) => void) => void` |
| `drop` | 是 | `(id: number) => void` |
| `nextId` | 是 | `() => number` |
| `close` | 是 | `() => void` |

### VideoFrameHost

- **类型**: `interface`
- **签名**: `interface VideoFrameHost { resume; size; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resume` | 是 | `() => void` |
| `size` | 是 | `number` |
| `dispose` | 是 | `() => void` |

### VideoFrameHostOptions

- **类型**: `interface`
- **签名**: `interface VideoFrameHostOptions { document?; muted?; crossOrigin?; gestureTarget?; capture?; requestAnimationFrame?; cancelAnimationFrame? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `document` | 否 | `Pick<Document, 'createElement'>` |
| `muted` | 否 | `boolean` |
| `crossOrigin` | 否 | `'' \| 'anonymous' \| 'use-credentials'` |
| `gestureTarget` | 否 | `Pick<EventTarget, 'addEventListener' \| 'removeEventListener'>` |
| `capture` | 否 | `FrameCapture` |
| `requestAnimationFrame` | 否 | `(callback: () => void) => number` |
| `cancelAnimationFrame` | 否 | `(handle: number) => void` |

### VideoFrameNotice

- **类型**: `type`
- **签名**: `type VideoFrameNotice = | { readonly kind: 'video-frame'; readonly id: number; readonly frame: VideoFrame | ImageBitmap; readonly timestamp: number; } | { readonly kind: 'video-status'; readonly id: …`

### VideoFramePort

- **类型**: `interface`
- **签名**: `interface VideoFramePort { postMessage; addEventListener; removeEventListener; start?; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `postMessage` | 是 | `(message: unknown, transfer?: Transferable[]) => void` |
| `addEventListener` | 是 | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `removeEventListener` | 是 | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `start` | 否 | `() => void` |
| `close` | 是 | `() => void` |

### VideoFrameRequest

- **类型**: `type`
- **签名**: `type VideoFrameRequest = | { readonly kind: 'video-open'; readonly id: number; readonly url: string; readonly playing: boolean; readonly loop: boolean; } | { readonly kind: 'video-state'; readonly id…`

### VideoPlayer

- **类型**: `component`
- **签名**: `Component<"VideoPlayer", { readonly clip: "asset<video>"; readonly playing: "bool"; readonly loop: "bool"; readonly currentTime: "f32"; }>`

### videoSourceExtent

- **类型**: `function`
- **签名**: `(source: HTMLVideoElement | VideoFrame) => { width: number; height: number; } | undefined`
- **说明**: A video element can have dimensions before a decoded frame is available.

### VideoSourceProvider

- **类型**: `interface`
- **签名**: `interface VideoSourceProvider { getSource }`
- **说明**: Host owns decoding and lifetime.

| 成员 | 必填 | 类型 |
|---|---|---|
| `getSource` | 是 | `(entity: EntityHandle, clipHandle: AssetHandle<'video'>) => HTMLVideoElement \| VideoFrame \| undefined` |

### WorkerVideoSourceOptions

- **类型**: `interface`
- **签名**: `interface WorkerVideoSourceOptions { videoFrame? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `videoFrame` | 否 | `typeof VideoFrame` |

### WorkerVideoSourceProvider

- **类型**: `interface`
- **签名**: `interface WorkerVideoSourceProvider { status; resume; sync; release; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `(entity: EntityHandle, clip: AssetHandle<'video'>) => Result<VideoFrameConsumerStatus \| undefined, VideoFrameBrid…` |
| `resume` | 是 | `() => void` |
| `sync` | 是 | `() => void` |
| `release` | 是 | `(entity: EntityHandle) => void` |
| `dispose` | 是 | `() => void` |
