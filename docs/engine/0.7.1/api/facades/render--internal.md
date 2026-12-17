# @forgeax/engine/render/internal

> ForgeAX Engine 0.7.1 · Tier: `game` · 109 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/internal';
```

## Exports

### adoptWorkerPublicationMaterials

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => RenderPublicationMessage`
- **Summary**: A Worker message already owns its cloned values.

### applyReceivedScene

- **Kind**: `function`
- **Signature**: `(world: World, replica: WorldReplica, packet: RenderPublication, referencesChanged: () => boolean) => Result<void, RenderPublicationError>`
- **Summary**: Apply a packet's render World delta and the World settings it carries.

### assertCameraProjectionOffset

- **Kind**: `function`
- **Signature**: `(value: ArrayLike<number>) => void`

### assertTextureMipSkip

- **Kind**: `function`
- **Signature**: `(value: number) => void`
- **Summary**: Validate `RendererOptions.textureMipSkip`; zero keeps every authored level.

### bindReceivedCameraTargets

- **Kind**: `function`
- **Signature**: `(targets: ReceivedCameraTargets, packet: RenderPublication, local: (published: RenderTarget) => RenderTarget | undefined) => void`
- **Summary**: A camera, planar reflection, or cube camera names its output by the publisher's target; `local` gives this side's copy of it.

### buildRectAreaWorldFrame

- **Kind**: `function`
- **Signature**: `(input: { readonly center: ArrayLike<number>; readonly axisX: ArrayLike<number>; readonly axisY: ArrayLike<number>; readonly width: number; readonly height: number; }) => RectAreaWorldFrame`
- **Summary**: Build the single normalized Rect frame shared by direct and cluster paths.

### cameraNearPlaneCornerDistanceM

- **Kind**: `function`
- **Signature**: `(camera: CameraSnapshot) => number`
- **Summary**: The view-space distance from the view axis to a near-plane corner, in metres.

### captureFeatureSourceAssetVersion

- **Kind**: `function`
- **Signature**: `(context: RenderFeatureExtractContext, handle: number, captured?: Readonly<{ revision: number; value: Asset; }>) => Result<Readonly<{ handle: number; revision: number; value: Asset; contentRevision?:…`
- **Summary**: Read through the source asset owner and register the exact version with its flight.

### captureLevelMaterialPrograms

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, rows: readonly RenderableSnapshot[], acknowledged: (key: string) => boolean) => RenderPublication["programs"]`
- **Summary**: Collect the immutable producer closure for candidate rows before sending them.

### captureMaterialSource

- **Kind**: `function`
- **Signature**: `(scope: RenderResourceScope, root: number) => MaterialSourceSnapshot | undefined`
- **Summary**: Capture only at material version admission; an unchanged material reuses this whole fact.

### captureMeshPipelinePreparation

- **Kind**: `function`
- **Signature**: `(input: { readonly world: World; readonly entity: number; readonly meshHandle: AssetHandle<"mesh">; readonly mesh: MeshAsset; readonly assets: AssetRegistry; readonly capabilities: RhiCaps; readonly …`
- **Summary**: Extract one real candidate through the ordinary material owner, without rebinding ECS.

### clearReceivedCameraTargets

- **Kind**: `function`
- **Signature**: `(targets: ReceivedCameraTargets) => void`

### ClosedLevelAssetHold

- **Kind**: `interface`
- **Signature**: `interface ClosedLevelAssetHold { value; isCurrent; release }`

| Member | Required | Type |
|---|---|---|
| `value` | yes | `Asset` |
| `isCurrent` | yes | `() => boolean` |
| `release` | yes | `() => void` |

### ClosedLevelAssetPayload

- **Kind**: `type`
- **Signature**: `type ClosedLevelAssetPayload = PublishedAssetVersion & { readonly guid?: string }`

### ClosedLevelAssetPublication

- **Kind**: `type`
- **Signature**: `type ClosedLevelAssetPublication = | ClosedLevelAssetPayload | Pick<PublishedAssetVersion, 'handle' | 'revision'>`

### collectPublicationDependencies

- **Kind**: `function`
- **Signature**: `(row: DependencyRow, handles: Set<number>, exactVersionAvailable?: (handle: number, revision: number) => boolean) => void`
- **Summary**: Append to the receiver's or stream's own set across all contributing rows.

### createDynamicGeometrySourceHost

- **Kind**: `function`
- **Signature**: `(options: Omit<DynamicGeometryHostOptions, "currentGeneration"> & { readonly currentGeneration: () => number | undefined; readonly residency: DynamicGeometryResidencyPort; }) => AsyncDynamicGeometryH…`
- **Summary**: Use the same candidate/World owner with an asynchronous physical residency port.

### createLightResourceUnavailable

- **Kind**: `function`
- **Signature**: `(input: { readonly entity: number; readonly feature: LightResourceUnavailableDetail["feature"]; readonly generation: number; readonly sourceKey: string; readonly reason: LightResourceFailureReason; r…`

### createReceivedAssetTable

- **Kind**: `function`
- **Signature**: `(options: ReceivedAssetTableOptions) => ReceivedAssetTable`

### createReceivedCameraTargets

- **Kind**: `function`
- **Signature**: `() => ReceivedCameraTargets`

### createReceivedReplica

- **Kind**: `function`
- **Signature**: `(world: World, targets: ReceivedCameraTargets, localAsset: (sourceHandle: number) => number | undefined) => WorldReplica`
- **Summary**: The replica of the source World's render components in a receiver World.

### createViewportHitCapture

- **Kind**: `function`
- **Signature**: `(camera: CameraSnapshot, warmup?: boolean) => { camera: CameraSnapshot; draws: ViewportHitDraw[]; warmup: boolean; recipes: HitPipeline[]; readonly failure: PickFailure | undefined; readonly detail: …`

### createViewportHitRequests

- **Kind**: `function`
- **Signature**: `(options: { readonly warmup?: boolean; device(): GPUDevice | undefined; generation(): number; shader(device: GPUDevice, code: string): Promise<GPUShaderModule>; trackMeshes(completion: Promise<unknow…`
- **Summary**: Shared only by the renderer and its view recorders.

### decodeClosedLevelRows

- **Kind**: `function`
- **Signature**: `(chunk: RenderPublicationRows) => Result<readonly RenderableSnapshot[], RenderPublicationError>`
- **Summary**: Decode static rows whose payload ownership moved to this realm.

### decodeRenderPublication

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage, accepted: RenderPublicationMetadata | undefined) => Result<RenderPublication, RenderPublicationError>`
- **Summary**: The single decoder: the in-realm publication over the received record, completing omitted metadata from the receiver's last accepted publication.

### deviceOptionsForAdapter

- **Kind**: `function`
- **Signature**: `(adapter: AdapterFeatureProbe) => DeviceFeatureAdmission | undefined`

### DirectionalShadowInspectionSource

- **Kind**: `interface`
- **Signature**: `interface DirectionalShadowInspectionSource { requested; candidate; lastKnownGood?; shadowReady }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `DirectionalShadowProfile` |
| `candidate` | yes | `'accepted' \| 'failed'` |
| `lastKnownGood` | no | `DirectionalShadowProfile \| undefined` |
| `shadowReady` | yes | `boolean` |

### DynamicGeometryResidencyPort

- **Kind**: `interface`
- **Signature**: `interface DynamicGeometryResidencyPort { maxConcurrentPreparations; currentnessToken?; prepare }`

| Member | Required | Type |
|---|---|---|
| `maxConcurrentPreparations` | yes | `number` |
| `currentnessToken` | no | `() => object \| undefined` |
| `prepare` | yes | `(input: { readonly world: World; readonly entity?: number; readonly meshHandle: …) => Promise<Result<DynamicGeometryResidency & { isCurrent(): bo…` |

### encodeClosedLevelRows

- **Kind**: `function`
- **Signature**: `(input: Pick<PreparedMeshSource, "renderables" | "dispatch" | "isCurrent">, rowsPerChunk: number) => Generator<{ upserts: Uint32Array<ArrayBuffer>; transformEntities: Uint32Array<ArrayBuffer>; transf…`
- **Summary**: Pack the inactive extraction in bounded row batches.

### encodeRenderPublication

- **Kind**: `function`
- **Signature**: `(packet: RenderPublication, accepted?: RenderPublicationMetadata) => RenderPublicationMessage`
- **Summary**: The single encoder.

### fullscreenRenderFeatureDeclaration

- **Kind**: `function`
- **Signature**: `(feature: RenderFeature<unknown>) => FullscreenRenderFeatureDeclaration | undefined`
- **Summary**: Engine-owned projection; producer callbacks never cross the Worker boundary.

### FullscreenRenderFeatureDeclaration

- **Kind**: `interface`
- **Signature**: `interface FullscreenRenderFeatureDeclaration { identity; source; stage?; reads?; params? }`
- **Summary**: Host-owned fullscreen effect declaration carried by one RenderFeature.

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `source` | yes | `string` |
| `stage` | no | `FullscreenRenderFeatureStage` |
| `reads` | no | `readonly RenderFeatureFullscreenRead[]` |
| `params` | no | `{ readonly byteSize: number; readonly defaultValue: Uint8Array; }` |

### getTransparentSortConfig

- **Kind**: `function`
- **Signature**: `(world: World) => TransparentSortConfig`
- **Summary**: Read the world's `TransparentSortConfig` resource.

### GPU_TEXTURE_USAGE_COPY_SRC

- **Kind**: `const`
- **Signature**: `1`

### GPU_TEXTURE_USAGE_STORAGE_BINDING

- **Kind**: `const`
- **Signature**: `8`

### GPU_TEXTURE_USAGE_TEXTURE_BINDING

- **Kind**: `const`
- **Signature**: `4`

### GpuPassTimingIntervalSummary

- **Kind**: `interface`
- **Signature**: `interface GpuPassTimingIntervalSummary { measuredPassCount; unmeasuredPassCount; sumNanoseconds; unionNanoseconds; envelopeNanoseconds; overlapNanoseconds }`

| Member | Required | Type |
|---|---|---|
| `measuredPassCount` | yes | `number` |
| `unmeasuredPassCount` | yes | `number` |
| `sumNanoseconds` | yes | `number` |
| `unionNanoseconds` | yes | `number` |
| `envelopeNanoseconds` | yes | `number` |
| `overlapNanoseconds` | yes | `number` |

### GraphTargetCaptureReadbackValidation

- **Kind**: `type`
- **Signature**: `type GraphTargetCaptureReadbackValidation = | { readonly ok: true } | { readonly ok: false; readonly code: | 'capture-readback-length' | 'capture-readback-untouched-sentinel' | 'capture-readback-empt…`

### installPublicationPrograms

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, programs: RenderPublication["programs"]) => void`
- **Summary**: Admit immutable producer artifacts before the full Renderer prepares their pipelines.

### isObsoleteSourceViewFailure

- **Kind**: `function`
- **Signature**: `(view: SourceViewPreparation, cause: unknown) => boolean`
- **Summary**: Only an obsolete View can retry its native admission after an ordinary frame changes demand.

### isOwnedRenderFeatureProgramData

- **Kind**: `function`
- **Signature**: `(value: unknown) => boolean`

### isPackedRowsMesh

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => mesh is PackedRowsMesh`

### LocalMeshSource

- **Kind**: `class`
- **Signature**: `class LocalMeshSource { assertCurrent(), isCurrent(), extract(), advance(), stopped(), dispose() }`
- **Summary**: Source-realm ECS capture.

### materialProgramInputs

- **Kind**: `function`
- **Signature**: `(artifact: { readonly program: { readonly entryPoints?: readonly ShaderEntryPointReads[] | undefined; readonly forwardFog?: "height-vertex/1" | undefined; }; readonly receipt?: MaterialProgramAbi | u…`
- **Summary**: Keep actual compiled reads paired with certification from that same artifact.

### materialProgramSelectionsForMaterial

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset, assets: AssetRegistry, context: MaterialCookRasterContext | undefined, address?: "direct" | "scene-index", vertexColorAvailable?: boolean) => readonly MaterialProgramSelecti…`

### materialSourceMatchesCurrent

- **Kind**: `function`
- **Signature**: `(scope: RenderResourceScope, source: MaterialSourceSnapshot) => boolean`

### materialSourceReferences

- **Kind**: `function`
- **Signature**: `(source: MaterialSourceSnapshot) => MaterialSourceReferences`

### MaterialSourceReferences

- **Kind**: `type`
- **Signature**: `type MaterialSourceReferences = Readonly<{ root: number; revision: number; assets: readonly Readonly<{ handle: number; revision: number; source?: Readonly<{ guid: string; sourceKey?: string }>; }>[];…`
- **Summary**: Clone-safe version references; CPU payloads travel through the exact-version owner.

### MaterialSourceSnapshot

- **Kind**: `interface`
- **Signature**: `interface MaterialSourceSnapshot { root; revision; assets }`
- **Summary**: Exact CPU source closure of an accepted material, shared by all of its consumers.

| Member | Required | Type |
|---|---|---|
| `root` | yes | `number` |
| `revision` | yes | `number` |
| `assets` | yes | `readonly Readonly<{ handle: number; revision: number; value?: Asset; source?: Readonly<{ guid: stri…` |

### meshAttributeChannels

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => VertexAttributeMap`
- **Summary**: Authoring/cold conversion only; raster uploads and runtime edits use rows.

### MeshPipelinePreparation

- **Kind**: `interface`
- **Signature**: `interface MeshPipelinePreparation { materials; entity; transform; template; programs }`
- **Summary**: Same producer snapshot/program vocabulary as a scene publication, without scene admission.

| Member | Required | Type |
|---|---|---|
| `materials` | yes | `RenderPublication['materials']` |
| `entity` | yes | `number` |
| `transform` | yes | `RenderableSnapshot['transform']` |
| `template` | yes | `RenderPublicationTemplate` |
| `programs` | yes | `RenderPublication['programs']` |

### meshSourceComponents

- **Kind**: `function`
- **Signature**: `(world: World) => (Component<"Transform", { readonly pos: "array<f32, 3>"; readonly quat: "array<f32, 4>"; readonly scale: "array<f32, 3>"; }> | Component<"MeshFilter", { readonly assetHandle: "asset…`

### MeshSourcePreparation

- **Kind**: `interface`
- **Signature**: `interface MeshSourcePreparation { members; authorDisabled; isCurrent; roster? }`

| Member | Required | Type |
|---|---|---|
| `members` | yes | `readonly EntityHandle[]` |
| `authorDisabled` | yes | `ReadonlySet<EntityHandle>` |
| `isCurrent` | yes | `() => boolean` |
| `roster` | no | `SceneRosterObservation` |

### MeshSourcePreparationError

- **Kind**: `class`
- **Signature**: `class MeshSourcePreparationError`

### MeshSourcePreparationReason

- **Kind**: `type`
- **Signature**: `type MeshSourcePreparationReason = | 'stale-input' | 'duplicate-member' | 'missing-member' | 'enabled-member' | 'missing-transform' | 'source-rejected' | 'roster-mismatch' | 'unsupported-component' |…`

### meshTransfers

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => ArrayBuffer[]`
- **Summary**: Only detached snapshot storage is transferred; retained version data stays with assets.

### ownReceivedPublicationMaterials

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => RenderPublicationMessage`
- **Summary**: Detach admitted material values and program facts at native receive; templates carry IDs.

### ownRenderFeatureProgramData

- **Kind**: `function`
- **Signature**: `<T>(value: T) => T`
- **Summary**: Detach cooked program data once; mutable declarations still use exact checks.

### packedRowsEligible

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => boolean`
- **Summary**: Pure mesh-derived eligibility: a static raster-only triangle mesh whose Render consumers need only its packed rows, indices, bounds and key set.

### PackedRowsMesh

- **Kind**: `type`
- **Signature**: `type PackedRowsMesh = MeshAsset & { readonly attributeStorage: 'interleaved' }`
- **Summary**: The renderer consumes the same single-row representation as managed assets.

### prepareAssetPatch

- **Kind**: `function`
- **Signature**: `(current: Asset, patch: PublishedAssetPatch, retained: boolean) => PreparedAssetPatch`
- **Summary**: Validate and capture every operation before the receiver commits any bytes.

### PreparedMeshSource

- **Kind**: `interface`
- **Signature**: `interface PreparedMeshSource { world; renderables; dispatch; hiddenEntities; materialSnapshots; isCurrent }`

| Member | Required | Type |
|---|---|---|
| `world` | yes | `World` |
| `renderables` | yes | `readonly RenderableSnapshot[]` |
| `dispatch` | yes | `readonly DispatchEntry[]` |
| `hiddenEntities` | yes | `ReadonlySet<EntityHandle>` |
| `materialSnapshots` | yes | `MaterialSnapshotContexts` |
| `isCurrent` | yes | `() => boolean` |

### prepareExtractContext

- **Kind**: `function`
- **Signature**: `(world: World, options?: ExtractContextOptions) => PreparedExtractContext`

### prepareMeshSourceSteps

- **Kind**: `function`
- **Signature**: `(world: World, context: PreparedExtractContext, input: MeshSourcePreparation) => Generator<void, Result<PreparedMeshSource, Error>>`
- **Summary**: Read the eligible Scene roster without making it query-visible.

### prepareRenderPublicationTransfer

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage, budget: number) => { message: RenderPublicationMessage; transfers: ArrayBuffer[]; bytes: number; }`
- **Summary**: A registry artifact may be one view into a whole shader library.

### prepareSourceMeshPrograms

- **Kind**: `function`
- **Signature**: `(world: World, options: Pick<NonNullable<Parameters<typeof prepareExtractContext>[1]>, "assets" | "materialContext" | "materialProgramDemand">) => void`
- **Summary**: Select initial mesh programs without publishing a frame or routing scene errors.

### projectDirectionalShadowInspectionSource

- **Kind**: `function`
- **Signature**: `(input: DirectionalShadowInspectionSource) => DirectionalShadowInspection`

### publicationAssetPayloadTransfers

- **Kind**: `function`
- **Signature**: `(value: Asset) => ArrayBuffer[]`
- **Summary**: Caller owns the copied payload.

### publicationDependencies

- **Kind**: `function`
- **Signature**: `(row: DependencyRow, exactVersionAvailable?: (handle: number, revision: number) => boolean) => number[]`
- **Summary**: Detached roots for one row at the admission boundary.

### PublishedAssetVersion

- **Kind**: `type`
- **Signature**: `type PublishedAssetVersion = Extract< NonNullable<RenderPublication['assetVersions']>[number], { readonly value: Asset } >`
- **Summary**: Exact CPU content in a publication namespace, independent of participation.

### PublishedLevelMeshInput

- **Kind**: `interface`
- **Signature**: `interface PublishedLevelMeshInput { members; chunks; content; isCurrent }`

| Member | Required | Type |
|---|---|---|
| `members` | yes | `readonly number[]` |
| `chunks` | yes | `readonly (readonly RenderableSnapshot[])[]` |
| `content` | yes | `MeshSourceContent` |
| `isCurrent` | yes | `() => boolean` |

### PublishedLevelPreparation

- **Kind**: `interface`
- **Signature**: `interface PublishedLevelPreparation { step; isCurrent; select; retireStep }`
- **Summary**: Device work owned by a published Level until its rows retire.

| Member | Required | Type |
|---|---|---|
| `step` | yes | `() => boolean \| Promise<void>` |
| `isCurrent` | yes | `() => boolean` |
| `select` | yes | `(active: boolean) => () => void` |
| `retireStep` | yes | `() => boolean \| Promise<void>` |

### receivedAssetRank

- **Kind**: `function`
- **Signature**: `(value: Asset) => number`
- **Summary**: Registration order of received rows, dependencies first: textures and texture generators, then other leaves (samplers; a generated texture names its generator), then materials, tilesets, and fonts (th

### ReceivedAssetTable

- **Kind**: `interface`
- **Signature**: `interface ReceivedAssetTable { handles; sourceOf; sourceRevisionOf; value; version; mesh; refused; awaited, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `handles` | yes | `ReadonlyMap<number, AssetHandle>` |
| `sourceOf` | yes | `(local: number) => number \| undefined` |
| `sourceRevisionOf` | yes | `(local: number) => number \| undefined` |
| `value` | yes | `(sourceHandle: number) => Asset \| undefined` |
| `version` | yes | `(handle: number, revision: number) => Asset \| undefined` |
| `mesh` | yes | `(handle: number, revision?: number) => MeshAsset \| undefined` |
| `refused` | yes | `() => readonly ReceivedAssetRefusal[]` |
| `awaited` | yes | `(sourceHandle: number) => boolean` |
| `upsert` | yes | `(sourceHandle: number, value: Asset, guid?: string) => void` |
| `release` | yes | `(sourceHandle: number) => void` |
| `accept` | yes | `(packet: RenderPublication, patchHandles?: { get(sourceHandle: number): AssetHan…) => Result<void, RenderPublicationError>` |
| `rebindTargetMaterials` | yes | `() => void` |
| `takeMappingChange` | yes | `() => boolean` |
| `dispose` | yes | `() => void` |

### rectAreaFacesPoint

- **Kind**: `function`
- **Signature**: `(frame: RectAreaWorldFrame, point: ArrayLike<number>) => boolean`
- **Summary**: Return true only on the authored front side of a one-sided Rect.

### RENDER_WORLD_COMPONENTS

- **Kind**: `const`
- **Signature**: `readonly Component<string, ComponentSchema>[]`
- **Summary**: Order is part of the replica contract: both sides declare this exact list.

### RenderFeatureCapabilityMissingError

- **Kind**: `class`
- **Signature**: `class RenderFeatureCapabilityMissingError`

### RenderFeatureDrawDeclaration

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureDrawDeclaration { enabled?; program; bindings; vertexData; vertexLayout?; indexData?; draw }`

| Member | Required | Type |
|---|---|---|
| `enabled` | no | `boolean \| undefined` |
| `program` | yes | `string` |
| `bindings` | yes | `readonly string[]` |
| `vertexData` | yes | `readonly { readonly slot: number; readonly resource: string }[]` |
| `vertexLayout` | no | `'none'` |
| `indexData` | no | `{ readonly resource: string; readonly format: 'uint16' \| 'uint32'; }` |
| `draw` | yes | `RenderFeatureDraw` |

### RenderFeatureNativePlanBuilder

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureNativePlanBuilder { scope; resourceAdmission?; finish }`

| Member | Required | Type |
|---|---|---|
| `scope` | yes | `(scope: RenderFeatureWorkScope) => RenderFeatureNativeScopeWork` |
| `resourceAdmission` | no | `RenderFeatureNativeResourceAdmission \| undefined` |
| `finish` | yes | `(finalWork: readonly RenderFeatureWork[], sourceFeedback?: unknown, options?: { …) => RenderFeaturePlan` |

### RenderFeatureNativePlanToken

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureNativePlanToken { [RenderFeatureNativePlanBrand] }`

| Member | Required | Type |
|---|---|---|
| `[RenderFeatureNativePlanBrand]` | yes | `void` |

### RenderFeaturePreparationFailedError

- **Kind**: `class`
- **Signature**: `class RenderFeaturePreparationFailedError`

### RenderFeatureRegistrationConflictError

- **Kind**: `class`
- **Signature**: `class RenderFeatureRegistrationConflictError`

### RenderFeatureStageFailedError

- **Kind**: `class`
- **Signature**: `class RenderFeatureStageFailedError`

### RenderFeatureWaterMaterialInput

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureWaterMaterialInput { bodyKey; viewIdentity; bodyGeneration; zoneGeneration; programInputs; surfaceSource? }`
- **Summary**: Declarative request for values bound through a prepared pipeline.

| Member | Required | Type |
|---|---|---|
| `bodyKey` | yes | `string` |
| `viewIdentity` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `zoneGeneration` | yes | `number` |
| `programInputs` | yes | `MaterialProgramInputs` |
| `surfaceSource` | no | `{ readonly model: 'gerstner-fixed/1'; readonly waveSetDigest: string }` |

### renderGraphCompileCount

- **Kind**: `function`
- **Signature**: `() => number`

### renderMaterialContext

- **Kind**: `function`
- **Signature**: `(caps: Pick<RhiCaps, "backendKind" | "storageBuffer">, limits?: Readonly<{ maxSampledTexturesPerShaderStage?: number; }>, visibleSurface?: boolean) => { readonly materialContext?: MaterialCookRasterC…`
- **Summary**: The receiving device selects the immutable material program domain.

### renderOrderedViewBindCount

- **Kind**: `function`
- **Signature**: `() => number`

### RenderPublication

- **Kind**: `interface`
- **Signature**: `interface RenderPublication { materials; retiredMaterials; revision; base; baseline; time; sampleTimeSeconds; temporalReset, … (+23) }`
- **Summary**: One publication as its source prepared it and its receiver decoded it.

| Member | Required | Type |
|---|---|---|
| `materials` | yes | `readonly { readonly id: number; readonly value: MaterialSnapshot; }[]` |
| `retiredMaterials` | yes | `readonly number[]` |
| `revision` | yes | `number` |
| `base` | yes | `number` |
| `baseline` | yes | `boolean` |
| `time` | yes | `TimeResource` |
| `sampleTimeSeconds` | yes | `number` |
| `temporalReset` | yes | `boolean` |
| `transparentSort` | yes | `TransparentSortConfig` |
| `metadata` | yes | `RenderPublicationMetadata` |
| `templates` | yes | `readonly RenderPublicationTemplate[]` |
| `canvasFrames` | no | `readonly PublishedCanvasFrame[]` |
| `videoFrames` | yes | `readonly { readonly entity: number; readonly clip: number; readonly frame: VideoFrame; }[]` |
| `targets` | yes | `readonly PublishedRenderTarget[]` |
| `targetSources` | yes | `readonly PublishedRenderTargetSource[]` |
| `features` | yes | `readonly { readonly identity: string; readonly data: unknown; readonly failure?: RenderFeatureSourc…` |
| `surfaceDynamicInputs` | no | `readonly PublishedSurfaceDynamicInput[]` |
| `drawParameters` | no | `PublishedDrawParameters \| undefined` |
| `replica` | no | `WorldReplicaDelta \| undefined` |
| `programs` | yes | `readonly ( \| { readonly key: string; readonly shader: MaterialShaderEntry; readonly artifact?: Mate…` |
| `upserts` | yes | `Uint32Array` |
| `removed` | yes | `Uint32Array` |
| `retiredJoints` | yes | `Uint32Array` |
| `transformEntities` | yes | `Uint32Array` |
| `transforms` | yes | `Float32Array` |
| `assets` | yes | `readonly { readonly handle: number; readonly revision: number; readonly guid?: string; readonly sou…` |
| `preparedAssets` | no | `readonly { readonly handle: number; readonly revision: number; readonly guid?: string; readonly sou…` |
| `assetVersions` | no | `readonly ({ readonly handle: number; readonly revision: number; } & ( \| { readonly value: Asset; re…` |
| `retiredAssetVersions` | no | `readonly { readonly handle: number; readonly revision: number }[]` |
| `assetPatches` | yes | `readonly PublishedAssetPatch[]` |
| `retiredAssets` | yes | `readonly number[]` |

### RenderPublicationRows

- **Kind**: `type`
- **Signature**: `type RenderPublicationRows = Pick< RenderPublication, 'materials' | 'templates' | 'upserts' | 'transformEntities' | 'transforms' >`
- **Summary**: One owned static row chunk.

### renderPublicationTiming

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => { readonly sampleTimeSeconds: number; readonly temporalReset: boolean; }`
- **Summary**: Transported sample time and temporal reset, read before the publication is adopted.

### requireWaterBodyBakedSources

- **Kind**: `function`
- **Signature**: `(water: Pick<WaterRenderSource, "hasBakedQueryGrid">, sources: readonly Readonly<{ guid: string; generation: number; }>[], inputs: readonly MaterialProgramInputs[]) => void`

### resolveMeshMaterialBindings

- **Kind**: `function`
- **Signature**: `(mesh: Pick<MeshAsset, "materialSlots">, rendererOverrides: ArrayLike<number>, deps: { readonly isValidOverride: (handle: number) => boolean; readonly resolveMeshDefault: (reference: AssetGuid | Asse…`
- **Summary**: Single owner of the instance override -> mesh default -> engine default inheritance rule.

### sameClosedLevelRows

- **Kind**: `function`
- **Signature**: `(left: RenderPublicationRows, right: RenderPublicationRows) => boolean`
- **Summary**: A repeated receipt still represents the exact immutable received chunk.

### sourceMaterialProgramDemand

- **Kind**: `function`
- **Signature**: `(profile: RenderProfile | undefined) => SourceMaterialProgramDemand | undefined`
- **Summary**: Unmanaged sources have no profile and retain the available program closure.

### SourceViewPreparation

- **Kind**: `interface`
- **Signature**: `interface SourceViewPreparation { isCurrent; isObsolete; retire }`

| Member | Required | Type |
|---|---|---|
| `isCurrent` | yes | `() => boolean` |
| `isObsolete` | yes | `() => boolean` |
| `retire` | yes | `() => Promise<Result<void, RhiError>>` |

### StagedMeshSource

- **Kind**: `interface`
- **Signature**: `interface StagedMeshSource { group; hasRasterRows; step; acceptSource; setActive; isCurrent; retireStep; inspect }`
- **Summary**: Internal CPU source admission only.

| Member | Required | Type |
|---|---|---|
| `group` | yes | `unknown` |
| `hasRasterRows` | yes | `boolean` |
| `step` | yes | `() => Result<StagedMeshSourceStatus, StagedMeshSourceError>` |
| `acceptSource` | yes | `(next: SceneRosterObservation) => Result<void, StagedMeshSourceError>` |
| `setActive` | yes | `(active: boolean) => Result<void, StagedMeshSourceError>` |
| `isCurrent` | yes | `() => boolean` |
| `retireStep` | yes | `() => Result<StagedMeshSourceStatus, StagedMeshSourceError>` |
| `inspect` | yes | `() => StagedMeshSourceStatus` |

### StagedMeshSourceError

- **Kind**: `class`
- **Signature**: `class StagedMeshSourceError`

### StagedMeshSourceFailure

- **Kind**: `type`
- **Signature**: `type StagedMeshSourceFailure = | 'source' | 'session' | 'collision' | 'material' | 'instances' | 'successor' | 'busy' | 'closed' | 'native-bridge-unavailable' | 'view-obsolete'`

### StagedMeshSourceStatus

- **Kind**: `interface`
- **Signature**: `interface StagedMeshSourceStatus { phase; resources?; pending?; members; admitted; reserved }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `\| 'extracting' \| 'reserving-rows' \| 'preparing-resources' \| 'admitting' \| 'resident-input' \| 'faile…` |
| `resources` | no | `Readonly<{ readonly phase?: string \| undefined; readonly [key: string]: unknown; }>` |
| `pending` | no | `Promise<void> \| undefined` |
| `members` | yes | `number` |
| `admitted` | yes | `number` |
| `reserved` | yes | `number` |

### streamingMaterialRejection

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset) => StreamingMaterialRejection | undefined`
- **Summary**: Content eligibility only; actual device, graph, bindings and pipelines still need staging.

### StreamingMaterialRejection

- **Kind**: `type`
- **Signature**: `type StreamingMaterialRejection = | 'blended-material' | 'transmission-material' | 'medium-material' | 'sprite-material'`

### summarizeGpuPassTimingIntervals

- **Kind**: `function`
- **Signature**: `(passes: readonly GpuPassTimingEntry[], timestampPeriodNanoseconds: number) => Result<GpuPassTimingIntervalSummary, GpuPassTimingError>`
- **Summary**: Derive coverage from raw ticks; neither coverage nor a pass is exclusive cost.

### validateCameraPerspectiveFov

- **Kind**: `function`
- **Signature**: `(value: number) => number`
- **Summary**: Reject invalid Float32 lens angles before they invert or degenerate projection.

### validateGraphTargetCaptureReadback

- **Kind**: `function`
- **Signature**: `(input: { readonly format: "rgba8unorm" | "rgba16float"; readonly bytes: Uint8Array; readonly expectedByteLength: number; readonly sentinel?: Uint8Array; readonly allowZero?: boolean; }) => GraphTarg…`
- **Summary**: Validate a mapped color capture in its storage format before decoding.

### ViewportHitCapture

- **Kind**: `type`
- **Signature**: `type ViewportHitCapture = ReturnType<typeof createViewportHitCapture>`

### ViewportHitFrameState

- **Kind**: `type`
- **Signature**: `type ViewportHitFrameState = object`
- **Summary**: Opaque frame-state identity token matching the primary submitted display view.

### waterMaterialEntryPointReferences

- **Kind**: `function`
- **Signature**: `(points: readonly ShaderEntryPointReads[]) => readonly Readonly<{ name: string; stage: "compute" | "vertex" | "fragment"; bindings: readonly Readonly<{ fields?: readonly string[] | undefined; group: …`
- **Summary**: Project admitted reflection once into the closed feature binding value domain.

### waterProgramEntryPoints

- **Kind**: `function`
- **Signature**: `(inputs: MaterialProgramInputs | undefined) => readonly ShaderEntryPointReads[] | undefined`

### worldRenderResources

- **Kind**: `function`
- **Signature**: `(world: World) => RenderResourceScope`
- **Summary**: Compose once per World; this view owns no assets, payload cache, subscriptions or resources.
