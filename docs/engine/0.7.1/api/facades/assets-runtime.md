# @forgeax/engine/assets-runtime

> ForgeAX Engine 0.7.1 · Tier: `game` · 133 exports

Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/assets-runtime';
```

## Exports

### AnimationClip

- **Kind**: `interface`
- **Signature**: `interface AnimationClip { kind; duration; channels; events? }`
- **Summary**: Animation clip asset POD shape.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'animation-clip'` |
| `duration` | yes | `number` |
| `channels` | yes | `readonly AnimationChannel[]` |
| `events` | no | `readonly AnimationTimelineKey[]` |

### AnimationGraph

- **Kind**: `interface`
- **Signature**: `interface AnimationGraph { kind; nodes; root }`
- **Summary**: AnimationGraph asset POD — a Clip/Blend/Add DAG with per-node static weights.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'animation-graph'` |
| `nodes` | yes | `readonly AnimationGraphNode[]` |
| `root` | yes | `number` |

### assertMaterialStaticSelection

- **Kind**: `function`
- **Signature**: `(switches: MaterialStaticSwitches | undefined, projection: MaterialRenderProjection | undefined, material?: string, asset?: StaticSelectionMaterialLike) => void`
- **Summary**: Static author choices require their exact admitted publication, including children.

### Asset

- **Kind**: `type`
- **Signature**: `type Asset = | PluginAsset | MeshAsset | TextureAsset | GpuTextureAsset | TextureGeneratorAsset | EquirectAsset | SamplerAsset | MaterialAsset | SceneAsset | SkeletonAsset | ClothAsset | FleshAsset |…`
- **Summary**: Asset discriminated union - 13 variants keyed on `.kind`.

### AssetBatchLoadOptions

- **Kind**: `interface`
- **Signature**: `interface AssetBatchLoadOptions { onProgress? }`

| Member | Required | Type |
|---|---|---|
| `onProgress` | no | `(completed: number, total: number) => void \| Promise<void>` |

### assetDecoderPlugin

- **Kind**: `function`
- **Signature**: `<P, K extends string>(contribution: AssetDecoderContribution<P, K>) => Plugin`
- **Summary**: Lease one owner decoder for the current Cordis Fiber.

### AssetLimits

- **Kind**: `interface`
- **Signature**: `interface AssetLimits { maxAssets?; maxBytes?; maxSnapshots?; maxRanges?; maxObservers?; maxDependencies? }`

| Member | Required | Type |
|---|---|---|
| `maxAssets` | no | `number` |
| `maxBytes` | no | `number` |
| `maxSnapshots` | no | `number` |
| `maxRanges` | no | `number` |
| `maxObservers` | no | `number` |
| `maxDependencies` | no | `number` |

### AssetRegistry

- **Kind**: `class`
- **Signature**: `class AssetRegistry { attach(), validate(), retain(), release(), unload(), create(), create(), create() }`

### AssetRegistryOptions

- **Kind**: `interface`
- **Signature**: `interface AssetRegistryOptions { shaderRegistry?; importTransport?; postSpawnHook?; runtimeBinding?; components?; limits? }`

| Member | Required | Type |
|---|---|---|
| `shaderRegistry` | no | `ShaderRegistry \| undefined` |
| `importTransport` | no | `ImportTransport \| undefined` |
| `postSpawnHook` | no | `PostSpawnHook \| undefined` |
| `runtimeBinding` | no | `RuntimeAssetBinding \| undefined` |
| `components` | no | `ReadonlyMap<string, Component>` |
| `limits` | no | `AssetLimits` |

### AssetReloadOptions

- **Kind**: `interface`
- **Signature**: `interface AssetReloadOptions { conflict }`

| Member | Required | Type |
|---|---|---|
| `conflict` | yes | `'reject' \| 'overwrite'` |

### AssetRuntimeError

- **Kind**: `type`
- **Signature**: `type AssetRuntimeError = | MeshSsboCeilingReachedError | SceneCollectEntityRefOutOfClosureError | SceneCollectAssetGuidUnresolvedError`
- **Summary**: Closed union of the asset-cluster structured error classes, each carrying an `AssetRuntimeErrorCode` discriminant on `.code`.

### AssetRuntimeErrorCode

- **Kind**: `type`
- **Signature**: `type AssetRuntimeErrorCode = AssetRuntimeError['code']`
- **Summary**: Closed union of asset-cluster error codes.

### assetsPlugin

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry) => Plugin`
- **Summary**: Provide the gameplay asset owner to the current Cordis realm.

### AudioClipAsset

- **Kind**: `type`
- **Signature**: `type AudioClipAsset = { readonly kind: 'audio'; readonly sourceKey: string; readonly mediaType: `audio/${string}`; } & ( | { readonly bytes: Uint8Array; readonly stream?: never } | { readonly bytes?:…`

### buildSceneChildContext

- **Kind**: `function`
- **Signature**: `(registry: AssetRegistry, scene: Asset & { kind: "scene"; }, subGuidKey: string, sceneGuidKey?: string) => { sceneEntityKey?: string; componentField?: string; sourceField?: { componentName?: string; …`
- **Summary**: Derive child error provenance from the Scene fields and its source reference table.

### captureAssetPublication

- **Kind**: `function`
- **Signature**: `(selected: CatalogEntry, entries: readonly CatalogEntry[], source: CatalogSource, fetcher: PackageFetcher, options?: { readonly registry?: AssetRegistry; readonly executions?: readonly { readonly tar…`
- **Summary**: Capture one complete publication; replay must still pass the normal domain loaders.

### CatalogHotChannel

- **Kind**: `interface`
- **Signature**: `interface CatalogHotChannel { on; off }`

| Member | Required | Type |
|---|---|---|
| `on` | yes | `(event: string, listener: (data: unknown) => void) => void` |
| `off` | yes | `(event: string, listener: (data: unknown) => void) => void` |

### CatalogListener

- **Kind**: `type`
- **Signature**: `type CatalogListener = (delta: CatalogDelta) => void`

### CatalogReconcileError

- **Kind**: `type`
- **Signature**: `type CatalogReconcileError = AssetError`

### CatalogReconcileResult

- **Kind**: `type`
- **Signature**: `type CatalogReconcileResult = Result<CatalogReplicaSnapshot, CatalogReconcileError>`

### CatalogReplica

- **Kind**: `class`
- **Signature**: `class CatalogReplica { subscribe(), snapshot(), get(), discontinuity(), require(), resolveRow(), sourceError(), superseded() }`
- **Summary**: One authoritative catalog read model owned by AssetRegistry.

### CatalogReplicaSnapshot

- **Kind**: `interface`
- **Signature**: `interface CatalogReplicaSnapshot { version; entries; stale; diagnostics; revisions }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `number` |
| `entries` | yes | `readonly CatalogEntry[]` |
| `stale` | yes | `boolean` |
| `diagnostics` | yes | `readonly CatalogDiagnostic[]` |
| `revisions` | yes | `readonly CatalogRevisionPoint[]` |

### CatalogSource

- **Kind**: `interface`
- **Signature**: `interface CatalogSource { enumerate; get?; subscribe; openPackage?; retainArtifact?; url?; expectedRevision?; expectedScope? }`
- **Summary**: Read-only catalog source backed by static entries or a canonical URL.

| Member | Required | Type |
|---|---|---|
| `enumerate` | yes | `() => Promise< Result<readonly CatalogEntry[], AssetError> & { re…` |
| `get` | no | `(guid: string) => Promise<Result<readonly CatalogEntry[], AssetError>>` |
| `subscribe` | yes | `(listener: CatalogListener) => () => void` |
| `openPackage` | no | `(packageUrl: string) => PackageFetcher \| undefined` |
| `retainArtifact` | no | `(packageUrl: string, artifactPath: string) => PackageFetcher \| undefined` |
| `url` | no | `string` |
| `expectedRevision` | no | `ResourceRevision` |
| `expectedScope` | no | `Pick<RuntimeAssetBinding, 'scopeId' \| 'generation'> \| undefined` |

### closeFrameSource

- **Kind**: `function`
- **Signature**: `(source: VideoFrame | ImageBitmap) => void`

### compareScenePublicationFences

- **Kind**: `function`
- **Signature**: `(expected: ScenePublicationFence, actual: ScenePublicationFence, lastKnownGood?: ScenePublicationFence) => Result<ScenePublicationFence, ScenePublicationFenceError>`
- **Summary**: Compare all fence fields; no single generation or GUID may stand in for it.

### createCatalogHotSubscription

- **Kind**: `function`
- **Signature**: `(hot: CatalogHotChannel | undefined, onInvalid?: () => void) => (listener: CatalogListener) => () => void`
- **Summary**: Fold `forgeax:catalog-delta` into an open catalog source.

### createCatalogSource

- **Kind**: `function`
- **Signature**: `(options: { readonly url?: string; readonly entries?: readonly CatalogEntry[]; readonly fetch?: PackageFetcher; readonly expectedRevision?: ResourceRevision; readonly expectedScope?: Pick<RuntimeAsse…`
- **Summary**: Create a read-only catalog source while preserving the schema SSOT.

### createMaterialLoader

- **Kind**: `function`
- **Signature**: `(options: MaterialLoaderOptions) => { load(request: MaterialLoadRequest): Promise<MaterialReady | MaterialLoadError>; }`

### createScenePublicationFence

- **Kind**: `function`
- **Signature**: `(publication: AssetPublicationEnvelope) => Result<ScenePublicationFence, ScenePublicationFenceError>`
- **Summary**: Convert one complete Engine publication into the serializable Scene fence.

### createVideoFrameEndpoint

- **Kind**: `function`
- **Signature**: `(port: VideoFramePort) => VideoFrameEndpoint`
- **Summary**: Wrap the Worker end of a page `MessagePort`.

### createVideoFrameHost

- **Kind**: `function`
- **Signature**: `(port: VideoFramePort, options?: VideoFrameHostOptions) => VideoFrameHost`
- **Summary**: Serve an Engine Worker's video demand from the page.

### decodeImageBytes

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array | ArrayBuffer, mime: string, opts?: { colorSpace?: "srgb" | "linear"; mipmap?: boolean; }) => Promise<Result<TextureAsset, ImageError>>`
- **Summary**: Decode a PNG / JPEG byte stream into a `TextureAsset` POD.

### DEFAULT_ASSET_BUDGET_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Default content byte budget of one AssetRegistry: a runaway-growth guard, not a scene cap.

### defineAssetKind

- **Kind**: `function`
- **Signature**: `<P, K extends string = string>(kind: K) => AssetKind<P, K>`
- **Summary**: Create the type witness shared by one custom decoder lease and its loads.

### DomVideoSourceOptions

- **Kind**: `interface`
- **Signature**: `interface DomVideoSourceOptions { document?; muted?; crossOrigin? }`

| Member | Required | Type |
|---|---|---|
| `document` | no | `Pick<Document, 'createElement'>` |
| `muted` | no | `boolean` |
| `crossOrigin` | no | `'' \| 'anonymous' \| 'use-credentials'` |

### DomVideoSourceProvider

- **Kind**: `interface`
- **Signature**: `interface DomVideoSourceProvider { element; release; dispose }`

| Member | Required | Type |
|---|---|---|
| `element` | yes | `(entity: EntityHandle, clip: AssetHandle<'video'>) => HTMLVideoElement \| undefined` |
| `release` | yes | `(entity: EntityHandle) => void` |
| `dispose` | yes | `() => void` |

### findMaterialPassProgram

- **Kind**: `function`
- **Signature**: `(projection: MaterialRenderProjection, passName: string, context: MaterialCookProgramContext, address?: MaterialProgramAddress, vertexColorAvailable?: boolean) => MaterialRenderPassProjection["progra…`
- **Summary**: Optional exact lookup.

### gpuTextureContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<GpuTextureAsset, "gpu-texture">`

### iesProfileContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<IesProfileAsset, "ies-profile">`

### inspectMaterialRuntime

- **Kind**: `function`
- **Signature**: `{ (ready: MaterialReady): MaterialRuntimeInfo; (input: MaterialRuntimeInput): MaterialRuntimeInspection; }`
- **Summary**: Project only the producer's material lifecycle result into a detached, bounded inspection POD.

### installDomVideoSourceProvider

- **Kind**: `function`
- **Signature**: `(world: World, options?: DomVideoSourceOptions) => Result<DomVideoSourceProvider, VideoDomUnavailableError>`

### installMaterialReadyShaders

- **Kind**: `function`
- **Signature**: `(shaderRegistry: ShaderRegistry, readiness: MaterialReady | SourceMaterialReady, artifactRegistry: MaterialArtifactRegistry) => MaterialRenderProjection`
- **Summary**: Preflight the complete set before mutating either runtime registry.

### installWorkerVideoSourceProvider

- **Kind**: `function`
- **Signature**: `(world: World, endpoint: VideoFrameEndpoint, options?: WorkerVideoSourceOptions) => Result<WorkerVideoSourceProvider, VideoFrameBridgeError>`
- **Summary**: Install the Engine Worker `VideoSourceProvider`.

### isBrowserResolvableVideoUrl

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is string`

### isVideoFrameNotice

- **Kind**: `function`
- **Signature**: `(v: unknown) => v is VideoFrameNotice`

### isVideoFrameRequest

- **Kind**: `function`
- **Signature**: `(v: unknown) => v is VideoFrameRequest`

### MaterialAsset

- **Kind**: `type`
- **Signature**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **Summary**: One authored material subject.

### MaterialLoaderOptions

- **Kind**: `interface`
- **Signature**: `interface MaterialLoaderOptions { loadPublication; loadReference? }`

| Member | Required | Type |
|---|---|---|
| `loadPublication` | yes | `( guid: string, specializationKey: string, ) => Promise<MaterialPublication \| undefined>` |
| `loadReference` | no | `(guid: string) => Promise<boolean>` |

### MaterialLoadError

- **Kind**: `interface`
- **Signature**: `interface MaterialLoadError { status; error }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'Error'` |
| `error` | yes | `{ readonly code: MaterialLoadErrorCode; readonly expected: string; readonly hint: string; readonly …` |

### MaterialLoadErrorCode

- **Kind**: `type`
- **Signature**: `type MaterialLoadErrorCode = | 'material-specialization-not-cooked' | 'asset-artifact-missing' | 'asset-artifact-integrity-mismatch' | 'material-cook-record-invalid' | 'material-reference-not-ready'`

### MaterialLoadErrorDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialLoadErrorDetail { guid; specializationKey; publicationGeneration?; field?; pass?; context?; address?; matches?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `specializationKey` | yes | `string` |
| `publicationGeneration` | no | `number` |
| `field` | no | `string` |
| `pass` | no | `string` |
| `context` | no | `MaterialCookProgramContext` |
| `address` | no | `MaterialProgramAddress` |
| `matches` | no | `number` |
| `vertexColorAvailable` | no | `boolean` |
| `missing` | no | `readonly string[]` |
| `expected` | no | `string` |
| `actual` | no | `string` |

### MaterialLoadRequest

- **Kind**: `interface`
- **Signature**: `interface MaterialLoadRequest { guid; specializationKey }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `specializationKey` | yes | `string` |

### materialParametersToParamSchema

- **Kind**: `function`
- **Signature**: `(parameters: readonly MaterialParameter[], material?: string) => readonly ParamSchemaEntry[]`
- **Summary**: Project authored MaterialAsset parameters into the runtime shader schema.

### materialPassOwnsProgram

- **Kind**: `function`
- **Signature**: `(projection: MaterialRenderProjection, passName: string, key: string) => boolean`
- **Summary**: Prove the accepted pass owns the selected program, without compiling a program.

### MaterialPublication

- **Kind**: `interface`
- **Signature**: `interface MaterialPublication { guid; record; artifactError?; artifacts? }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `record` | yes | `unknown` |
| `artifactError` | no | `{ readonly code: 'asset-artifact-missing' \| 'asset-artifact-integrity-mismatch'; readonly expected:…` |
| `artifacts` | no | `Readonly< Record<string, { readonly bytes: Uint8Array; readonly digest?: string }> >` |

### MaterialReady

- **Kind**: `interface`
- **Signature**: `interface MaterialReady { status; record }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'Ready'` |
| `record` | yes | `CompleteMaterialRecord<CookedMaterialRecord>` |

### MaterialRenderPassProjection

- **Kind**: `interface`
- **Signature**: `interface MaterialRenderPassProjection { name; templatePass?; module; outputs?; vertexEntry?; fragmentEntry?; moduleSlots?; renderState?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `templatePass` | no | `string` |
| `module` | yes | `string` |
| `outputs` | no | `MaterialPass['outputs']` |
| `vertexEntry` | no | `string` |
| `fragmentEntry` | no | `string` |
| `moduleSlots` | no | `Readonly<Record<string, string>>` |
| `renderState` | no | `Readonly<Record<string, unknown>>` |
| `programs` | yes | `readonly { readonly context: MaterialCookProgramContext; readonly specializationKey: string; readon…` |

### MaterialRenderProjection

- **Kind**: `interface`
- **Signature**: `interface MaterialRenderProjection { materialGuid; publicationGeneration; specializationKey; artifactHash; passes; runtimeValues; domain?; surface?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `materialGuid` | yes | `string` |
| `publicationGeneration` | yes | `number` |
| `specializationKey` | yes | `string` |
| `artifactHash` | yes | `string` |
| `passes` | yes | `readonly MaterialRenderPassProjection[]` |
| `runtimeValues` | yes | `Readonly<Record<string, MaterialValue \| null>>` |
| `domain` | no | `MaterialRootDomain` |
| `surface` | no | `MaterialSurfaceDeclaration` |
| `staticSelection` | yes | `readonly string[]` |
| `sourceTemplate` | no | `DecodedMaterialTemplate` |

### MaterialRuntimeFailureInfo

- **Kind**: `interface`
- **Signature**: `interface MaterialRuntimeFailureInfo { materialGuid; readiness; specializationKey; publicationGeneration; preparationFailure; status }`

| Member | Required | Type |
|---|---|---|
| `materialGuid` | yes | `string` |
| `readiness` | yes | `'failed'` |
| `specializationKey` | yes | `string` |
| `publicationGeneration` | yes | `number \| undefined` |
| `preparationFailure` | yes | `MaterialLoadError['error']` |
| `status` | yes | `'Error'` |

### MaterialRuntimeInfo

- **Kind**: `interface`
- **Signature**: `interface MaterialRuntimeInfo { materialGuid; readiness; publicationGeneration; specializationKey; artifactDigest; layoutIdentity; programs; dependencies, … (+9) }`
- **Summary**: Read-only facts for one GUID after the MaterialReady gate succeeds.

| Member | Required | Type |
|---|---|---|
| `materialGuid` | yes | `string` |
| `readiness` | yes | `'ready'` |
| `publicationGeneration` | yes | `number` |
| `specializationKey` | yes | `string` |
| `artifactDigest` | yes | `string` |
| `layoutIdentity` | yes | `string` |
| `programs` | yes | `readonly { readonly specializationKey: string; readonly artifactDigest: string; readonly byteLength…` |
| `dependencies` | yes | `readonly string[]` |
| `profile` | yes | `string` |
| `sourceClosure` | yes | `readonly string[]` |
| `parameterContract` | yes | `MaterialReady['record']['parameterContract']` |
| `refs` | yes | `MaterialReady['record']['refs']` |
| `receipt` | yes | `MaterialReady['record']['receipt']` |
| `standard` | no | `MaterialRuntimeStandardInfo` |
| `domain` | no | `MaterialRootDomain` |
| `surface` | no | `MaterialSurfaceDeclaration` |
| `status` | yes | `'Ready'` |

### MaterialRuntimeInput

- **Kind**: `type`
- **Signature**: `type MaterialRuntimeInput = | MaterialReady | MaterialLoadError | MaterialRuntimePendingInput | MaterialRuntimeLastKnownGoodInput`

### MaterialRuntimeInspection

- **Kind**: `type`
- **Signature**: `type MaterialRuntimeInspection = | MaterialRuntimeInfo | MaterialRuntimeFailureInfo | MaterialRuntimePendingInfo | MaterialRuntimeLastKnownGoodInfo`

### MaterialRuntimeLastKnownGoodInfo

- **Kind**: `interface`
- **Signature**: `interface MaterialRuntimeLastKnownGoodInfo { materialGuid; readiness; specializationKey; lastKnownGood; preparationFailure; status }`

| Member | Required | Type |
|---|---|---|
| `materialGuid` | yes | `string` |
| `readiness` | yes | `'last-known-good'` |
| `specializationKey` | yes | `string` |
| `lastKnownGood` | yes | `MaterialRuntimeInfo` |
| `preparationFailure` | yes | `MaterialLoadError['error']` |
| `status` | yes | `'LastKnownGood'` |

### MaterialRuntimeLastKnownGoodInput

- **Kind**: `interface`
- **Signature**: `interface MaterialRuntimeLastKnownGoodInput { status; ready; failure }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'LastKnownGood'` |
| `ready` | yes | `MaterialReady` |
| `failure` | yes | `MaterialLoadError` |

### MaterialRuntimePendingInfo

- **Kind**: `interface`
- **Signature**: `interface MaterialRuntimePendingInfo { materialGuid; readiness; specializationKey; reason; status }`

| Member | Required | Type |
|---|---|---|
| `materialGuid` | yes | `string` |
| `readiness` | yes | `'pending'` |
| `specializationKey` | yes | `string` |
| `reason` | yes | `string \| undefined` |
| `status` | yes | `'Pending'` |

### MaterialRuntimePendingInput

- **Kind**: `interface`
- **Signature**: `interface MaterialRuntimePendingInput { status; guid; specializationKey; reason? }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'Pending'` |
| `guid` | yes | `string` |
| `specializationKey` | yes | `string` |
| `reason` | no | `string` |

### MaterialRuntimeStandardInfo

- **Kind**: `interface`
- **Signature**: `interface MaterialRuntimeStandardInfo { mode; layers; passFamily; layerPlanIdentity; passNames }`
- **Summary**: JSON-safe Standard projection carried by the runtime material inspection.

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `StandardLayerPlan['mode']` |
| `layers` | yes | `StandardLayerPlan['layers']` |
| `passFamily` | yes | `StandardLayerPlan['passFamily']` |
| `layerPlanIdentity` | yes | `string` |
| `passNames` | yes | `readonly string[]` |

### MeshAsset

- **Kind**: `interface`
- **Signature**: `interface MeshAsset { kind; collision?; vertices; attributeStorage?; indices?; attributes; aabb?; submeshes, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'mesh'` |
| `collision` | no | `MeshCollision` |
| `vertices` | yes | `Float32Array` |
| `attributeStorage` | no | `'interleaved' \| 'static-streams' \| undefined` |
| `indices` | no | `Uint16Array \| Uint32Array` |
| `attributes` | yes | `VertexAttributeMap` |
| `aabb` | no | `Float32Array` |
| `submeshes` | yes | `readonly Submesh[]` |
| `cardLayout` | no | `MeshCardLayout` |
| `distanceField` | no | `MeshDistanceField & { readonly sectionSidedness: readonly (0 \| 1)[]; readonly artifact?: { readonly…` |
| `materialSlots` | yes | `readonly MeshMaterialSlot[]` |
| `lods` | no | `readonly MeshLodLevel[]` |
| `lodHysteresis` | no | `number` |
| `morphTargets` | no | `readonly MorphTarget[]` |
| `morphWeights` | no | `Float32Array` |

### MeshBinAssetError

- **Kind**: `class`
- **Signature**: `class MeshBinAssetError`

### MeshCpuRetentionReason

- **Kind**: `type`
- **Signature**: `type MeshCpuRetentionReason = 'not-requested' | MeshCpuRequirement | MeshCpuFallback`

### MeshGeometry

- **Kind**: `type`
- **Signature**: `type MeshGeometry = Pick< MeshAsset, 'vertices' | 'attributes' | 'attributeStorage' | 'indices' | 'submeshes' | 'aabb' >`
- **Summary**: Published base geometry for CPU processing, not a render Asset or Ready receipt.

### MeshRange

- **Kind**: `type`
- **Signature**: `type MeshRange = | { readonly attribute: Exclude< keyof VertexAttributeMap, 'skinIndex' | 'tangentFrame' >; readonly first: number; readonly values: Float32Array; } | { readonly attribute: 'skinIndex…`

### MeshSsboCeilingReachedError

- **Kind**: `class`
- **Signature**: `class MeshSsboCeilingReachedError`
- **Summary**: Structured error for mesh-SSBO grow refused because the request exceeds `device.limits.maxStorageBufferBindingSize`.

### PackageFetcher

- **Kind**: `type`
- **Signature**: `type PackageFetcher = (url: string, init?: PackageRequest) => Promise<PackageResponse>`
- **Summary**: Browser fetch satisfies this contract; native hosts need no DOM Request/Response objects.

### PackageResponse

- **Kind**: `interface`
- **Signature**: `interface PackageResponse { ok; status; bodyUsed?; body?; arrayBuffer; json; text; headers }`
- **Summary**: The response operations consumed by Catalog, Pack and binary asset readers.

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `boolean` |
| `status` | yes | `number` |
| `bodyUsed` | no | `boolean` |
| `body` | no | `{ cancel(): Promise<void> } \| null` |
| `arrayBuffer` | yes | `() => Promise<ArrayBuffer>` |
| `json` | yes | `() => Promise<unknown>` |
| `text` | yes | `() => Promise<string>` |
| `headers` | yes | `{ get(name: string): string \| null }` |

### parseScenePayload

- **Kind**: `function`
- **Signature**: `(payload: Record<string, unknown>, refs?: string[]) => SceneAsset | undefined`
- **Summary**: Reconstruct a keyed SceneAsset.

### ParticleEffectAsset

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectAsset { kind; schemaVersion; programFingerprint; emitters; program }`
- **Summary**: Cooked particle effect payload shared by asset and ECS consumers.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'particle-effect'` |
| `schemaVersion` | yes | `3` |
| `programFingerprint` | yes | `string` |
| `emitters` | yes | `readonly ParticleEmitterDefinition[]` |
| `program` | yes | `ParticleEffectProgram` |

### PostSpawnHook

- **Kind**: `type`
- **Signature**: `type PostSpawnHook = ( world: World, resolver: SkinJointResolver, root: EntityHandle, ) => { ok: true } | { ok: false; error: SkinError }`
- **Summary**: Post-spawn hook contract (D-1).

### probeVideoHighPerfUpload

- **Kind**: `function`
- **Signature**: `(device: VideoCapabilityDevice | undefined) => boolean`

### projectMaterialRecord

- **Kind**: `function`
- **Signature**: `(record: CookedMaterialRecord | SourceCookedMaterialRecord) => MaterialRenderProjection`

### retainAssetPublications

- **Kind**: `function`
- **Signature**: `(registry: AssetRegistry, requested: ReadonlyMap<string, string>, entries: readonly CatalogEntry[], source: CatalogSource, fetcher: PackageFetcher, options?: Omit<NonNullable<Parameters<typeof captur…`
- **Summary**: Retain fixed bytes once; domain data is prepared only when a generator actually reads it.

### RuntimeAssetError

- **Kind**: `type`
- **Signature**: `type RuntimeAssetError = AssetError | AssetLoadError | ImageError | RhiError | MaterialError`

### RuntimeEvidenceSource

- **Kind**: `interface`
- **Signature**: `interface RuntimeEvidenceSource { evidence }`
- **Summary**: Runtime evidence supplied by the host.

| Member | Required | Type |
|---|---|---|
| `evidence` | yes | `( guid: string, ) => Promise<AssetEvidenceInputs \| Result<AssetEvidenceInputs, AssetEvidenceError>>` |

### runtimeMaterialShaderId

- **Kind**: `function`
- **Signature**: `(module: string | undefined, passName?: string) => string | undefined`
- **Summary**: Project authored pass module ids onto the renderer's canonical ids.

### sameMaterialContext

- **Kind**: `function`
- **Signature**: `(left: MaterialCookProgramContext, right: MaterialCookProgramContext) => boolean`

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

### SCENE_PUBLICATION_FENCE_SCHEMA

- **Kind**: `const`
- **Signature**: `"scene-publication-fence/1"`

### SCENE_PUBLICATION_RECOVERY_ACTIONS

- **Kind**: `const`
- **Signature**: `readonly ["continue-last-known-good", "retry-rebuild", "fresh-reopen"]`

### SceneAsset

- **Kind**: `interface`
- **Signature**: `interface SceneAsset { kind; entities; skinGuids? }`
- **Summary**: Scene asset POD shape.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'scene'` |
| `entities` | yes | `Readonly<Record<SceneEntityKey, SceneEntity>>` |
| `skinGuids` | no | `readonly string[]` |

### SceneCollectAssetGuidUnresolvedDetail

- **Kind**: `interface`
- **Signature**: `interface SceneCollectAssetGuidUnresolvedDetail { field; handle?; guid? }`
- **Summary**: Detail for `AssetRuntimeErrorCode 'scene-collect-asset-guid-unresolved'`.

| Member | Required | Type |
|---|---|---|
| `field` | yes | `string` |
| `handle` | no | `number` |
| `guid` | no | `string` |

### SceneCollectAssetGuidUnresolvedError

- **Kind**: `class`
- **Signature**: `class SceneCollectAssetGuidUnresolvedError`
- **Summary**: Structured error for a shared asset reference whose GUID cannot be resolved.

### SceneCollectEntityRefOutOfClosureDetail

- **Kind**: `interface`
- **Signature**: `interface SceneCollectEntityRefOutOfClosureDetail { entity; field; target }`
- **Summary**: Detail for `AssetRuntimeErrorCode 'scene-collect-entity-ref-out-of-closure'`.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `field` | yes | `string` |
| `target` | yes | `number` |

### SceneCollectEntityRefOutOfClosureError

- **Kind**: `class`
- **Signature**: `class SceneCollectEntityRefOutOfClosureError`
- **Summary**: Structured error for entity ref pointing outside the forest closure.

### SceneInstantiateError

- **Kind**: `type`
- **Signature**: `type SceneInstantiateError = | AssetError | PackError | EcsError | ScenePublicationFenceError | SkinError`
- **Summary**: All structured failures produced by either public Scene spawn shape.

### ScenePublicationFence

- **Kind**: `type`
- **Signature**: `type ScenePublicationFence = EngineScenePublicationFence`

### ScenePublicationFenceError

- **Kind**: `interface`
- **Signature**: `interface ScenePublicationFenceError { code; phase; hint; sourcePath?; sourceRevision?; expected?; actual?; currentGeneration?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'asset-generation-fence-mismatch'` |
| `phase` | yes | `ScenePublicationFencePhase` |
| `hint` | yes | `string` |
| `sourcePath` | no | `string` |
| `sourceRevision` | no | `string` |
| `expected` | no | `ScenePublicationFence` |
| `actual` | no | `ScenePublicationFence` |
| `currentGeneration` | no | `number` |
| `lastKnownGood` | no | `ScenePublicationFence` |
| `retryable` | yes | `boolean` |
| `recoveryActions` | yes | `readonly string[]` |

### scenePublicationFenceFromCatalog

- **Kind**: `function`
- **Signature**: `(entries: readonly CatalogEntry[], outputGuid: string) => Result<ScenePublicationFence, ScenePublicationFenceError>`
- **Summary**: Derive a fence only when every Catalog row for the source publication is present and aligned.

### scenePublicationFenceFromRegistry

- **Kind**: `function`
- **Signature**: `(registry: AssetRegistry, outputGuid: string) => Result<ScenePublicationFence, ScenePublicationFenceError>`
- **Summary**: Derive a publication fence from the registry's unified live projections.

### ScenePublicationFencePhase

- **Kind**: `type`
- **Signature**: `type ScenePublicationFencePhase = 'publication' | 'catalog' | 'observation' | 'instantiate'`

### selectMaterialPassProgram

- **Kind**: `function`
- **Signature**: `(projection: MaterialRenderProjection, passName: string, context: MaterialCookProgramContext, address?: MaterialProgramAddress, vertexColorAvailable?: boolean) => MaterialRenderPassProjection["progra…`
- **Summary**: Exact Pass/context lookup; the renderer supplies all domain-owned axes.

### SkeletonAsset

- **Kind**: `interface`
- **Signature**: `interface SkeletonAsset { kind; inverseBindMatrices; jointCount; bounds?; shadowCapsules? }`
- **Summary**: Skeleton asset POD shape — pure rig data, no mesh attachment.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'skeleton'` |
| `inverseBindMatrices` | yes | `Float32Array` |
| `jointCount` | yes | `number` |
| `bounds` | no | `Float32Array` |
| `shadowCapsules` | no | `ShadowCapsuleSet` |

### SkinJointResolver

- **Kind**: `interface`
- **Signature**: `interface SkinJointResolver { resolveSkinAsset }`
- **Summary**: Resolver contract consumed by {@link postSpawnResolveJoints } (D-1: relocated here from scene-instances/post-spawn-resolve-joints.ts so the hook contract travels with the instantiate cluster into

| Member | Required | Type |
|---|---|---|
| `resolveSkinAsset` | yes | `(skeletonHandleRaw: number) => SkinAsset \| undefined` |

### subsurfaceProfileContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<SubsurfaceProfileAsset, "subsurface-profile">`

### terrainContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<TerrainAsset, "terrain">`

### TerrainHeightRange

- **Kind**: `interface`
- **Signature**: `interface TerrainHeightRange { origin; size; heights }`
- **Summary**: A packed, X-fast rectangle in the existing Terrain author sample grid.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `{ readonly x: number; readonly z: number }` |
| `size` | yes | `{ readonly columns: number; readonly rows: number }` |
| `heights` | yes | `Float32Array` |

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

### textureGeneratorContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<TextureGeneratorAsset, "texture-generator">`

### TextureRegion

- **Kind**: `interface`
- **Signature**: `interface TextureRegion { mipLevel?; origin; size; data }`
- **Summary**: Tightly packed texels/blocks for one region; z addresses an array layer or depth slice.

| Member | Required | Type |
|---|---|---|
| `mipLevel` | no | `number` |
| `origin` | yes | `{ readonly x: number; readonly y: number; readonly z?: number }` |
| `size` | yes | `{ readonly width: number; readonly height: number; readonly depthOrArrayLayers?: number; }` |
| `data` | yes | `Uint8Array` |

### TilesetAsset

- **Kind**: `interface`
- **Signature**: `interface TilesetAsset { kind; atlases; tileWidth; tileHeight; columns; rows; atlasSizes?; regions, … (+1) }`
- **Summary**: Shared runtime tile definitions.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'tileset'` |
| `atlases` | yes | `readonly (AssetGuid \| string \| AssetHandle<'texture'>)[]` |
| `tileWidth` | yes | `number` |
| `tileHeight` | yes | `number` |
| `columns` | yes | `number` |
| `rows` | yes | `number` |
| `atlasSizes` | no | `readonly TilesetAtlasSize[]` |
| `regions` | yes | `readonly TilesetRegion[]` |
| `tiles` | yes | `readonly TilesetTileEntry[]` |

### TilesetValidateOptions

- **Kind**: `interface`
- **Signature**: `interface TilesetValidateOptions { atlasWidth?; atlasHeight? }`
- **Summary**: Fallback atlas extent for region rectangles without per-atlas metadata.

| Member | Required | Type |
|---|---|---|
| `atlasWidth` | no | `number` |
| `atlasHeight` | no | `number` |

### UnpackedMeshBin

- **Kind**: `interface`
- **Signature**: `interface UnpackedMeshBin { version; projection; vertices; attributes; attributeStorage?; indices?; submeshes; cardLayout?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `MeshBinHeader['version']` |
| `projection` | yes | `VertexLayoutProjection` |
| `vertices` | yes | `Float32Array` |
| `attributes` | yes | `VertexAttributeMap` |
| `attributeStorage` | no | `'interleaved' \| 'static-streams'` |
| `indices` | no | `Uint16Array \| Uint32Array` |
| `submeshes` | yes | `ReadonlyArray<Record<string, unknown>>` |
| `cardLayout` | no | `MeshCardLayout` |
| `collision` | no | `unknown` |
| `materialSlots` | yes | `readonly { readonly slotName: string; readonly sourceKey?: string; readonly defaultMaterialRef?: nu…` |
| `aabb` | no | `Float32Array` |
| `morphTargets` | no | `ReadonlyArray<Record<string, Float32Array>>` |
| `morphWeights` | no | `Float32Array` |
| `lods` | no | `readonly MeshBinLod[]` |
| `lodHysteresis` | no | `number` |

### unpackMeshBin

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, sourceKey?: string, storage?: "channels" | "interleaved") => Result<UnpackedMeshBin, MeshBinAssetError>`

### validateAssetBudgetBytes

- **Kind**: `function`
- **Signature**: `(bytes: unknown) => asserts bytes is number`
- **Summary**: Shared admission check for public content byte budgets, before any registry is created.

### validateAssetPublication

- **Kind**: `function`
- **Signature**: `(rows: readonly CatalogEntry[], fetcher: PackageFetcher, external?: { readonly catalog: CatalogSource; readonly fetcher: PackageFetcher; }, services?: PublicationPreparationServices) => Promise<Resul…`
- **Summary**: Adapter for producer injection.

### validateTilesetPayload

- **Kind**: `function`
- **Signature**: `(asset: TilesetAsset, opts?: TilesetValidateOptions) => AssetError | null`
- **Summary**: Validate all region references before per-tile metadata to preserve the first reported error.

### VIDEO_SOURCE_PROVIDER_KEY

- **Kind**: `resource`
- **Signature**: `Resource<VideoSourceProvider>`

### videoContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<VideoAsset, "video">`

### VideoDomUnavailableError

- **Kind**: `interface`
- **Signature**: `interface VideoDomUnavailableError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'video-dom-unavailable'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly realm: 'worker' \| 'non-browser' }` |

### videoFrameBridgeError

- **Kind**: `const`
- **Signature**: `(code: VideoFrameBridgeErrorCode, detail?: VideoFrameBridgeError["detail"]) => VideoFrameBridgeError`

### VideoFrameBridgeError

- **Kind**: `interface`
- **Signature**: `interface VideoFrameBridgeError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `VideoFrameBridgeErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly url?: string; readonly reason?: string }` |

### VideoFrameBridgeErrorCode

- **Kind**: `type`
- **Signature**: `type VideoFrameBridgeErrorCode = | 'video-autoplay-blocked' | 'video-load-failed' | 'video-frame-unsupported' | 'video-frame-capture-failed'`
- **Summary**: Expected bridge failures.

### VideoFrameConsumerStatus

- **Kind**: `interface`
- **Signature**: `interface VideoFrameConsumerStatus { id; hasFrame; received; dropped }`
- **Summary**: Observable bridge state for one consumer.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |
| `hasFrame` | yes | `boolean` |
| `received` | yes | `number` |
| `dropped` | yes | `number` |

### VideoFrameEndpoint

- **Kind**: `interface`
- **Signature**: `interface VideoFrameEndpoint { send; claim; drop; nextId; close }`
- **Summary**: Worker end of one page port: id allocation and notice routing for every provider on it.

| Member | Required | Type |
|---|---|---|
| `send` | yes | `(request: VideoFrameRequest) => void` |
| `claim` | yes | `(id: number, sink: (notice: VideoFrameNotice) => void) => void` |
| `drop` | yes | `(id: number) => void` |
| `nextId` | yes | `() => number` |
| `close` | yes | `() => void` |

### VideoFrameHost

- **Kind**: `interface`
- **Signature**: `interface VideoFrameHost { resume; size; dispose }`

| Member | Required | Type |
|---|---|---|
| `resume` | yes | `() => void` |
| `size` | yes | `number` |
| `dispose` | yes | `() => void` |

### VideoFrameHostOptions

- **Kind**: `interface`
- **Signature**: `interface VideoFrameHostOptions { document?; muted?; crossOrigin?; gestureTarget?; capture?; requestAnimationFrame?; cancelAnimationFrame? }`

| Member | Required | Type |
|---|---|---|
| `document` | no | `Pick<Document, 'createElement'>` |
| `muted` | no | `boolean` |
| `crossOrigin` | no | `'' \| 'anonymous' \| 'use-credentials'` |
| `gestureTarget` | no | `Pick<EventTarget, 'addEventListener' \| 'removeEventListener'>` |
| `capture` | no | `FrameCapture` |
| `requestAnimationFrame` | no | `(callback: () => void) => number` |
| `cancelAnimationFrame` | no | `(handle: number) => void` |

### VideoFrameNotice

- **Kind**: `type`
- **Signature**: `type VideoFrameNotice = | { readonly kind: 'video-frame'; readonly id: number; readonly frame: VideoFrame | ImageBitmap; readonly timestamp: number; } | { readonly kind: 'video-status'; readonly id: …`

### VideoFramePort

- **Kind**: `interface`
- **Signature**: `interface VideoFramePort { postMessage; addEventListener; removeEventListener; start?; close }`

| Member | Required | Type |
|---|---|---|
| `postMessage` | yes | `(message: unknown, transfer?: Transferable[]) => void` |
| `addEventListener` | yes | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `removeEventListener` | yes | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `start` | no | `() => void` |
| `close` | yes | `() => void` |

### VideoFrameRequest

- **Kind**: `type`
- **Signature**: `type VideoFrameRequest = | { readonly kind: 'video-open'; readonly id: number; readonly url: string; readonly playing: boolean; readonly loop: boolean; } | { readonly kind: 'video-state'; readonly id…`

### VideoPlayer

- **Kind**: `component`
- **Signature**: `Component<"VideoPlayer", { readonly clip: "asset<video>"; readonly playing: "bool"; readonly loop: "bool"; readonly currentTime: "f32"; }>`

### videoSourceExtent

- **Kind**: `function`
- **Signature**: `(source: HTMLVideoElement | VideoFrame) => { width: number; height: number; } | undefined`
- **Summary**: A video element can have dimensions before a decoded frame is available.

### VideoSourceProvider

- **Kind**: `interface`
- **Signature**: `interface VideoSourceProvider { getSource }`
- **Summary**: Host owns decoding and lifetime.

| Member | Required | Type |
|---|---|---|
| `getSource` | yes | `(entity: EntityHandle, clipHandle: AssetHandle<'video'>) => HTMLVideoElement \| VideoFrame \| undefined` |

### WorkerVideoSourceOptions

- **Kind**: `interface`
- **Signature**: `interface WorkerVideoSourceOptions { videoFrame? }`

| Member | Required | Type |
|---|---|---|
| `videoFrame` | no | `typeof VideoFrame` |

### WorkerVideoSourceProvider

- **Kind**: `interface`
- **Signature**: `interface WorkerVideoSourceProvider { status; resume; sync; release; dispose }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `(entity: EntityHandle, clip: AssetHandle<'video'>) => Result<VideoFrameConsumerStatus \| undefined, VideoFrameBrid…` |
| `resume` | yes | `() => void` |
| `sync` | yes | `() => void` |
| `release` | yes | `(entity: EntityHandle) => void` |
| `dispose` | yes | `() => void` |
