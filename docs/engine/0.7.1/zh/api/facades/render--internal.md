# @forgeax/engine/render/internal

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 109 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/internal';
```

## 导出符号

### adoptWorkerPublicationMaterials

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => RenderPublicationMessage`
- **说明**: A Worker message already owns its cloned values.

### applyReceivedScene

- **类型**: `function`
- **签名**: `(world: World, replica: WorldReplica, packet: RenderPublication, referencesChanged: () => boolean) => Result<void, RenderPublicationError>`
- **说明**: Apply a packet's render World delta and the World settings it carries.

### assertCameraProjectionOffset

- **类型**: `function`
- **签名**: `(value: ArrayLike<number>) => void`

### assertTextureMipSkip

- **类型**: `function`
- **签名**: `(value: number) => void`
- **说明**: Validate `RendererOptions.textureMipSkip`; zero keeps every authored level.

### bindReceivedCameraTargets

- **类型**: `function`
- **签名**: `(targets: ReceivedCameraTargets, packet: RenderPublication, local: (published: RenderTarget) => RenderTarget | undefined) => void`
- **说明**: A camera, planar reflection, or cube camera names its output by the publisher's target; `local` gives this side's copy of it.

### buildRectAreaWorldFrame

- **类型**: `function`
- **签名**: `(input: { readonly center: ArrayLike<number>; readonly axisX: ArrayLike<number>; readonly axisY: ArrayLike<number>; readonly width: number; readonly height: number; }) => RectAreaWorldFrame`
- **说明**: Build the single normalized Rect frame shared by direct and cluster paths.

### cameraNearPlaneCornerDistanceM

- **类型**: `function`
- **签名**: `(camera: CameraSnapshot) => number`
- **说明**: The view-space distance from the view axis to a near-plane corner, in metres.

### captureFeatureSourceAssetVersion

- **类型**: `function`
- **签名**: `(context: RenderFeatureExtractContext, handle: number, captured?: Readonly<{ revision: number; value: Asset; }>) => Result<Readonly<{ handle: number; revision: number; value: Asset; contentRevision?:…`
- **说明**: Read through the source asset owner and register the exact version with its flight.

### captureLevelMaterialPrograms

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, rows: readonly RenderableSnapshot[], acknowledged: (key: string) => boolean) => RenderPublication["programs"]`
- **说明**: Collect the immutable producer closure for candidate rows before sending them.

### captureMaterialSource

- **类型**: `function`
- **签名**: `(scope: RenderResourceScope, root: number) => MaterialSourceSnapshot | undefined`
- **说明**: Capture only at material version admission; an unchanged material reuses this whole fact.

### captureMeshPipelinePreparation

- **类型**: `function`
- **签名**: `(input: { readonly world: World; readonly entity: number; readonly meshHandle: AssetHandle<"mesh">; readonly mesh: MeshAsset; readonly assets: AssetRegistry; readonly capabilities: RhiCaps; readonly …`
- **说明**: Extract one real candidate through the ordinary material owner, without rebinding ECS.

### clearReceivedCameraTargets

- **类型**: `function`
- **签名**: `(targets: ReceivedCameraTargets) => void`

### ClosedLevelAssetHold

- **类型**: `interface`
- **签名**: `interface ClosedLevelAssetHold { value; isCurrent; release }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `Asset` |
| `isCurrent` | 是 | `() => boolean` |
| `release` | 是 | `() => void` |

### ClosedLevelAssetPayload

- **类型**: `type`
- **签名**: `type ClosedLevelAssetPayload = PublishedAssetVersion & { readonly guid?: string }`

### ClosedLevelAssetPublication

- **类型**: `type`
- **签名**: `type ClosedLevelAssetPublication = | ClosedLevelAssetPayload | Pick<PublishedAssetVersion, 'handle' | 'revision'>`

### collectPublicationDependencies

- **类型**: `function`
- **签名**: `(row: DependencyRow, handles: Set<number>, exactVersionAvailable?: (handle: number, revision: number) => boolean) => void`
- **说明**: Append to the receiver's or stream's own set across all contributing rows.

### createDynamicGeometrySourceHost

- **类型**: `function`
- **签名**: `(options: Omit<DynamicGeometryHostOptions, "currentGeneration"> & { readonly currentGeneration: () => number | undefined; readonly residency: DynamicGeometryResidencyPort; }) => AsyncDynamicGeometryH…`
- **说明**: Use the same candidate/World owner with an asynchronous physical residency port.

### createLightResourceUnavailable

- **类型**: `function`
- **签名**: `(input: { readonly entity: number; readonly feature: LightResourceUnavailableDetail["feature"]; readonly generation: number; readonly sourceKey: string; readonly reason: LightResourceFailureReason; r…`

### createReceivedAssetTable

- **类型**: `function`
- **签名**: `(options: ReceivedAssetTableOptions) => ReceivedAssetTable`

### createReceivedCameraTargets

- **类型**: `function`
- **签名**: `() => ReceivedCameraTargets`

### createReceivedReplica

- **类型**: `function`
- **签名**: `(world: World, targets: ReceivedCameraTargets, localAsset: (sourceHandle: number) => number | undefined) => WorldReplica`
- **说明**: The replica of the source World's render components in a receiver World.

### createViewportHitCapture

- **类型**: `function`
- **签名**: `(camera: CameraSnapshot, warmup?: boolean) => { camera: CameraSnapshot; draws: ViewportHitDraw[]; warmup: boolean; recipes: HitPipeline[]; readonly failure: PickFailure | undefined; readonly detail: …`

### createViewportHitRequests

- **类型**: `function`
- **签名**: `(options: { readonly warmup?: boolean; device(): GPUDevice | undefined; generation(): number; shader(device: GPUDevice, code: string): Promise<GPUShaderModule>; trackMeshes(completion: Promise<unknow…`
- **说明**: Shared only by the renderer and its view recorders.

### decodeClosedLevelRows

- **类型**: `function`
- **签名**: `(chunk: RenderPublicationRows) => Result<readonly RenderableSnapshot[], RenderPublicationError>`
- **说明**: Decode static rows whose payload ownership moved to this realm.

### decodeRenderPublication

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage, accepted: RenderPublicationMetadata | undefined) => Result<RenderPublication, RenderPublicationError>`
- **说明**: The single decoder: the in-realm publication over the received record, completing omitted metadata from the receiver's last accepted publication.

### deviceOptionsForAdapter

- **类型**: `function`
- **签名**: `(adapter: AdapterFeatureProbe) => DeviceFeatureAdmission | undefined`

### DirectionalShadowInspectionSource

- **类型**: `interface`
- **签名**: `interface DirectionalShadowInspectionSource { requested; candidate; lastKnownGood?; shadowReady }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `DirectionalShadowProfile` |
| `candidate` | 是 | `'accepted' \| 'failed'` |
| `lastKnownGood` | 否 | `DirectionalShadowProfile \| undefined` |
| `shadowReady` | 是 | `boolean` |

### DynamicGeometryResidencyPort

- **类型**: `interface`
- **签名**: `interface DynamicGeometryResidencyPort { maxConcurrentPreparations; currentnessToken?; prepare }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxConcurrentPreparations` | 是 | `number` |
| `currentnessToken` | 否 | `() => object \| undefined` |
| `prepare` | 是 | `(input: { readonly world: World; readonly entity?: number; readonly meshHandle: …) => Promise<Result<DynamicGeometryResidency & { isCurrent(): bo…` |

### encodeClosedLevelRows

- **类型**: `function`
- **签名**: `(input: Pick<PreparedMeshSource, "renderables" | "dispatch" | "isCurrent">, rowsPerChunk: number) => Generator<{ upserts: Uint32Array<ArrayBuffer>; transformEntities: Uint32Array<ArrayBuffer>; transf…`
- **说明**: Pack the inactive extraction in bounded row batches.

### encodeRenderPublication

- **类型**: `function`
- **签名**: `(packet: RenderPublication, accepted?: RenderPublicationMetadata) => RenderPublicationMessage`
- **说明**: The single encoder.

### fullscreenRenderFeatureDeclaration

- **类型**: `function`
- **签名**: `(feature: RenderFeature<unknown>) => FullscreenRenderFeatureDeclaration | undefined`
- **说明**: Engine-owned projection; producer callbacks never cross the Worker boundary.

### FullscreenRenderFeatureDeclaration

- **类型**: `interface`
- **签名**: `interface FullscreenRenderFeatureDeclaration { identity; source; stage?; reads?; params? }`
- **说明**: Host-owned fullscreen effect declaration carried by one RenderFeature.

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `source` | 是 | `string` |
| `stage` | 否 | `FullscreenRenderFeatureStage` |
| `reads` | 否 | `readonly RenderFeatureFullscreenRead[]` |
| `params` | 否 | `{ readonly byteSize: number; readonly defaultValue: Uint8Array; }` |

### getTransparentSortConfig

- **类型**: `function`
- **签名**: `(world: World) => TransparentSortConfig`
- **说明**: Read the world's `TransparentSortConfig` resource.

### GPU_TEXTURE_USAGE_COPY_SRC

- **类型**: `const`
- **签名**: `1`

### GPU_TEXTURE_USAGE_STORAGE_BINDING

- **类型**: `const`
- **签名**: `8`

### GPU_TEXTURE_USAGE_TEXTURE_BINDING

- **类型**: `const`
- **签名**: `4`

### GpuPassTimingIntervalSummary

- **类型**: `interface`
- **签名**: `interface GpuPassTimingIntervalSummary { measuredPassCount; unmeasuredPassCount; sumNanoseconds; unionNanoseconds; envelopeNanoseconds; overlapNanoseconds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `measuredPassCount` | 是 | `number` |
| `unmeasuredPassCount` | 是 | `number` |
| `sumNanoseconds` | 是 | `number` |
| `unionNanoseconds` | 是 | `number` |
| `envelopeNanoseconds` | 是 | `number` |
| `overlapNanoseconds` | 是 | `number` |

### GraphTargetCaptureReadbackValidation

- **类型**: `type`
- **签名**: `type GraphTargetCaptureReadbackValidation = | { readonly ok: true } | { readonly ok: false; readonly code: | 'capture-readback-length' | 'capture-readback-untouched-sentinel' | 'capture-readback-empt…`

### installPublicationPrograms

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, programs: RenderPublication["programs"]) => void`
- **说明**: Admit immutable producer artifacts before the full Renderer prepares their pipelines.

### isObsoleteSourceViewFailure

- **类型**: `function`
- **签名**: `(view: SourceViewPreparation, cause: unknown) => boolean`
- **说明**: Only an obsolete View can retry its native admission after an ordinary frame changes demand.

### isOwnedRenderFeatureProgramData

- **类型**: `function`
- **签名**: `(value: unknown) => boolean`

### isPackedRowsMesh

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => mesh is PackedRowsMesh`

### LocalMeshSource

- **类型**: `class`
- **签名**: `class LocalMeshSource { assertCurrent(), isCurrent(), extract(), advance(), stopped(), dispose() }`
- **说明**: Source-realm ECS capture.

### materialProgramInputs

- **类型**: `function`
- **签名**: `(artifact: { readonly program: { readonly entryPoints?: readonly ShaderEntryPointReads[] | undefined; readonly forwardFog?: "height-vertex/1" | undefined; }; readonly receipt?: MaterialProgramAbi | u…`
- **说明**: Keep actual compiled reads paired with certification from that same artifact.

### materialProgramSelectionsForMaterial

- **类型**: `function`
- **签名**: `(material: MaterialAsset, assets: AssetRegistry, context: MaterialCookRasterContext | undefined, address?: "direct" | "scene-index", vertexColorAvailable?: boolean) => readonly MaterialProgramSelecti…`

### materialSourceMatchesCurrent

- **类型**: `function`
- **签名**: `(scope: RenderResourceScope, source: MaterialSourceSnapshot) => boolean`

### materialSourceReferences

- **类型**: `function`
- **签名**: `(source: MaterialSourceSnapshot) => MaterialSourceReferences`

### MaterialSourceReferences

- **类型**: `type`
- **签名**: `type MaterialSourceReferences = Readonly<{ root: number; revision: number; assets: readonly Readonly<{ handle: number; revision: number; source?: Readonly<{ guid: string; sourceKey?: string }>; }>[];…`
- **说明**: Clone-safe version references; CPU payloads travel through the exact-version owner.

### MaterialSourceSnapshot

- **类型**: `interface`
- **签名**: `interface MaterialSourceSnapshot { root; revision; assets }`
- **说明**: Exact CPU source closure of an accepted material, shared by all of its consumers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `number` |
| `revision` | 是 | `number` |
| `assets` | 是 | `readonly Readonly<{ handle: number; revision: number; value?: Asset; source?: Readonly<{ guid: stri…` |

### meshAttributeChannels

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => VertexAttributeMap`
- **说明**: Authoring/cold conversion only; raster uploads and runtime edits use rows.

### MeshPipelinePreparation

- **类型**: `interface`
- **签名**: `interface MeshPipelinePreparation { materials; entity; transform; template; programs }`
- **说明**: Same producer snapshot/program vocabulary as a scene publication, without scene admission.

| 成员 | 必填 | 类型 |
|---|---|---|
| `materials` | 是 | `RenderPublication['materials']` |
| `entity` | 是 | `number` |
| `transform` | 是 | `RenderableSnapshot['transform']` |
| `template` | 是 | `RenderPublicationTemplate` |
| `programs` | 是 | `RenderPublication['programs']` |

### meshSourceComponents

- **类型**: `function`
- **签名**: `(world: World) => (Component<"Transform", { readonly pos: "array<f32, 3>"; readonly quat: "array<f32, 4>"; readonly scale: "array<f32, 3>"; }> | Component<"MeshFilter", { readonly assetHandle: "asset…`

### MeshSourcePreparation

- **类型**: `interface`
- **签名**: `interface MeshSourcePreparation { members; authorDisabled; isCurrent; roster? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `members` | 是 | `readonly EntityHandle[]` |
| `authorDisabled` | 是 | `ReadonlySet<EntityHandle>` |
| `isCurrent` | 是 | `() => boolean` |
| `roster` | 否 | `SceneRosterObservation` |

### MeshSourcePreparationError

- **类型**: `class`
- **签名**: `class MeshSourcePreparationError`

### MeshSourcePreparationReason

- **类型**: `type`
- **签名**: `type MeshSourcePreparationReason = | 'stale-input' | 'duplicate-member' | 'missing-member' | 'enabled-member' | 'missing-transform' | 'source-rejected' | 'roster-mismatch' | 'unsupported-component' |…`

### meshTransfers

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => ArrayBuffer[]`
- **说明**: Only detached snapshot storage is transferred; retained version data stays with assets.

### ownReceivedPublicationMaterials

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => RenderPublicationMessage`
- **说明**: Detach admitted material values and program facts at native receive; templates carry IDs.

### ownRenderFeatureProgramData

- **类型**: `function`
- **签名**: `<T>(value: T) => T`
- **说明**: Detach cooked program data once; mutable declarations still use exact checks.

### packedRowsEligible

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => boolean`
- **说明**: Pure mesh-derived eligibility: a static raster-only triangle mesh whose Render consumers need only its packed rows, indices, bounds and key set.

### PackedRowsMesh

- **类型**: `type`
- **签名**: `type PackedRowsMesh = MeshAsset & { readonly attributeStorage: 'interleaved' }`
- **说明**: The renderer consumes the same single-row representation as managed assets.

### prepareAssetPatch

- **类型**: `function`
- **签名**: `(current: Asset, patch: PublishedAssetPatch, retained: boolean) => PreparedAssetPatch`
- **说明**: Validate and capture every operation before the receiver commits any bytes.

### PreparedMeshSource

- **类型**: `interface`
- **签名**: `interface PreparedMeshSource { world; renderables; dispatch; hiddenEntities; materialSnapshots; isCurrent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `World` |
| `renderables` | 是 | `readonly RenderableSnapshot[]` |
| `dispatch` | 是 | `readonly DispatchEntry[]` |
| `hiddenEntities` | 是 | `ReadonlySet<EntityHandle>` |
| `materialSnapshots` | 是 | `MaterialSnapshotContexts` |
| `isCurrent` | 是 | `() => boolean` |

### prepareExtractContext

- **类型**: `function`
- **签名**: `(world: World, options?: ExtractContextOptions) => PreparedExtractContext`

### prepareMeshSourceSteps

- **类型**: `function`
- **签名**: `(world: World, context: PreparedExtractContext, input: MeshSourcePreparation) => Generator<void, Result<PreparedMeshSource, Error>>`
- **说明**: Read the eligible Scene roster without making it query-visible.

### prepareRenderPublicationTransfer

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage, budget: number) => { message: RenderPublicationMessage; transfers: ArrayBuffer[]; bytes: number; }`
- **说明**: A registry artifact may be one view into a whole shader library.

### prepareSourceMeshPrograms

- **类型**: `function`
- **签名**: `(world: World, options: Pick<NonNullable<Parameters<typeof prepareExtractContext>[1]>, "assets" | "materialContext" | "materialProgramDemand">) => void`
- **说明**: Select initial mesh programs without publishing a frame or routing scene errors.

### projectDirectionalShadowInspectionSource

- **类型**: `function`
- **签名**: `(input: DirectionalShadowInspectionSource) => DirectionalShadowInspection`

### publicationAssetPayloadTransfers

- **类型**: `function`
- **签名**: `(value: Asset) => ArrayBuffer[]`
- **说明**: Caller owns the copied payload.

### publicationDependencies

- **类型**: `function`
- **签名**: `(row: DependencyRow, exactVersionAvailable?: (handle: number, revision: number) => boolean) => number[]`
- **说明**: Detached roots for one row at the admission boundary.

### PublishedAssetVersion

- **类型**: `type`
- **签名**: `type PublishedAssetVersion = Extract< NonNullable<RenderPublication['assetVersions']>[number], { readonly value: Asset } >`
- **说明**: Exact CPU content in a publication namespace, independent of participation.

### PublishedLevelMeshInput

- **类型**: `interface`
- **签名**: `interface PublishedLevelMeshInput { members; chunks; content; isCurrent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `members` | 是 | `readonly number[]` |
| `chunks` | 是 | `readonly (readonly RenderableSnapshot[])[]` |
| `content` | 是 | `MeshSourceContent` |
| `isCurrent` | 是 | `() => boolean` |

### PublishedLevelPreparation

- **类型**: `interface`
- **签名**: `interface PublishedLevelPreparation { step; isCurrent; select; retireStep }`
- **说明**: Device work owned by a published Level until its rows retire.

| 成员 | 必填 | 类型 |
|---|---|---|
| `step` | 是 | `() => boolean \| Promise<void>` |
| `isCurrent` | 是 | `() => boolean` |
| `select` | 是 | `(active: boolean) => () => void` |
| `retireStep` | 是 | `() => boolean \| Promise<void>` |

### receivedAssetRank

- **类型**: `function`
- **签名**: `(value: Asset) => number`
- **说明**: Registration order of received rows, dependencies first: textures and texture generators, then other leaves (samplers; a generated texture names its generator), then materials, tilesets, and fonts (th

### ReceivedAssetTable

- **类型**: `interface`
- **签名**: `interface ReceivedAssetTable { handles; sourceOf; sourceRevisionOf; value; version; mesh; refused; awaited, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `handles` | 是 | `ReadonlyMap<number, AssetHandle>` |
| `sourceOf` | 是 | `(local: number) => number \| undefined` |
| `sourceRevisionOf` | 是 | `(local: number) => number \| undefined` |
| `value` | 是 | `(sourceHandle: number) => Asset \| undefined` |
| `version` | 是 | `(handle: number, revision: number) => Asset \| undefined` |
| `mesh` | 是 | `(handle: number, revision?: number) => MeshAsset \| undefined` |
| `refused` | 是 | `() => readonly ReceivedAssetRefusal[]` |
| `awaited` | 是 | `(sourceHandle: number) => boolean` |
| `upsert` | 是 | `(sourceHandle: number, value: Asset, guid?: string) => void` |
| `release` | 是 | `(sourceHandle: number) => void` |
| `accept` | 是 | `(packet: RenderPublication, patchHandles?: { get(sourceHandle: number): AssetHan…) => Result<void, RenderPublicationError>` |
| `rebindTargetMaterials` | 是 | `() => void` |
| `takeMappingChange` | 是 | `() => boolean` |
| `dispose` | 是 | `() => void` |

### rectAreaFacesPoint

- **类型**: `function`
- **签名**: `(frame: RectAreaWorldFrame, point: ArrayLike<number>) => boolean`
- **说明**: Return true only on the authored front side of a one-sided Rect.

### RENDER_WORLD_COMPONENTS

- **类型**: `const`
- **签名**: `readonly Component<string, ComponentSchema>[]`
- **说明**: Order is part of the replica contract: both sides declare this exact list.

### RenderFeatureCapabilityMissingError

- **类型**: `class`
- **签名**: `class RenderFeatureCapabilityMissingError`

### RenderFeatureDrawDeclaration

- **类型**: `interface`
- **签名**: `interface RenderFeatureDrawDeclaration { enabled?; program; bindings; vertexData; vertexLayout?; indexData?; draw }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 否 | `boolean \| undefined` |
| `program` | 是 | `string` |
| `bindings` | 是 | `readonly string[]` |
| `vertexData` | 是 | `readonly { readonly slot: number; readonly resource: string }[]` |
| `vertexLayout` | 否 | `'none'` |
| `indexData` | 否 | `{ readonly resource: string; readonly format: 'uint16' \| 'uint32'; }` |
| `draw` | 是 | `RenderFeatureDraw` |

### RenderFeatureNativePlanBuilder

- **类型**: `interface`
- **签名**: `interface RenderFeatureNativePlanBuilder { scope; resourceAdmission?; finish }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scope` | 是 | `(scope: RenderFeatureWorkScope) => RenderFeatureNativeScopeWork` |
| `resourceAdmission` | 否 | `RenderFeatureNativeResourceAdmission \| undefined` |
| `finish` | 是 | `(finalWork: readonly RenderFeatureWork[], sourceFeedback?: unknown, options?: { …) => RenderFeaturePlan` |

### RenderFeatureNativePlanToken

- **类型**: `interface`
- **签名**: `interface RenderFeatureNativePlanToken { [RenderFeatureNativePlanBrand] }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RenderFeatureNativePlanBrand]` | 是 | `void` |

### RenderFeaturePreparationFailedError

- **类型**: `class`
- **签名**: `class RenderFeaturePreparationFailedError`

### RenderFeatureRegistrationConflictError

- **类型**: `class`
- **签名**: `class RenderFeatureRegistrationConflictError`

### RenderFeatureStageFailedError

- **类型**: `class`
- **签名**: `class RenderFeatureStageFailedError`

### RenderFeatureWaterMaterialInput

- **类型**: `interface`
- **签名**: `interface RenderFeatureWaterMaterialInput { bodyKey; viewIdentity; bodyGeneration; zoneGeneration; programInputs; surfaceSource? }`
- **说明**: Declarative request for values bound through a prepared pipeline.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bodyKey` | 是 | `string` |
| `viewIdentity` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `zoneGeneration` | 是 | `number` |
| `programInputs` | 是 | `MaterialProgramInputs` |
| `surfaceSource` | 否 | `{ readonly model: 'gerstner-fixed/1'; readonly waveSetDigest: string }` |

### renderGraphCompileCount

- **类型**: `function`
- **签名**: `() => number`

### renderMaterialContext

- **类型**: `function`
- **签名**: `(caps: Pick<RhiCaps, "backendKind" | "storageBuffer">, limits?: Readonly<{ maxSampledTexturesPerShaderStage?: number; }>, visibleSurface?: boolean) => { readonly materialContext?: MaterialCookRasterC…`
- **说明**: The receiving device selects the immutable material program domain.

### renderOrderedViewBindCount

- **类型**: `function`
- **签名**: `() => number`

### RenderPublication

- **类型**: `interface`
- **签名**: `interface RenderPublication { materials; retiredMaterials; revision; base; baseline; time; sampleTimeSeconds; temporalReset, … (+23) }`
- **说明**: One publication as its source prepared it and its receiver decoded it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `materials` | 是 | `readonly { readonly id: number; readonly value: MaterialSnapshot; }[]` |
| `retiredMaterials` | 是 | `readonly number[]` |
| `revision` | 是 | `number` |
| `base` | 是 | `number` |
| `baseline` | 是 | `boolean` |
| `time` | 是 | `TimeResource` |
| `sampleTimeSeconds` | 是 | `number` |
| `temporalReset` | 是 | `boolean` |
| `transparentSort` | 是 | `TransparentSortConfig` |
| `metadata` | 是 | `RenderPublicationMetadata` |
| `templates` | 是 | `readonly RenderPublicationTemplate[]` |
| `canvasFrames` | 否 | `readonly PublishedCanvasFrame[]` |
| `videoFrames` | 是 | `readonly { readonly entity: number; readonly clip: number; readonly frame: VideoFrame; }[]` |
| `targets` | 是 | `readonly PublishedRenderTarget[]` |
| `targetSources` | 是 | `readonly PublishedRenderTargetSource[]` |
| `features` | 是 | `readonly { readonly identity: string; readonly data: unknown; readonly failure?: RenderFeatureSourc…` |
| `surfaceDynamicInputs` | 否 | `readonly PublishedSurfaceDynamicInput[]` |
| `drawParameters` | 否 | `PublishedDrawParameters \| undefined` |
| `replica` | 否 | `WorldReplicaDelta \| undefined` |
| `programs` | 是 | `readonly ( \| { readonly key: string; readonly shader: MaterialShaderEntry; readonly artifact?: Mate…` |
| `upserts` | 是 | `Uint32Array` |
| `removed` | 是 | `Uint32Array` |
| `retiredJoints` | 是 | `Uint32Array` |
| `transformEntities` | 是 | `Uint32Array` |
| `transforms` | 是 | `Float32Array` |
| `assets` | 是 | `readonly { readonly handle: number; readonly revision: number; readonly guid?: string; readonly sou…` |
| `preparedAssets` | 否 | `readonly { readonly handle: number; readonly revision: number; readonly guid?: string; readonly sou…` |
| `assetVersions` | 否 | `readonly ({ readonly handle: number; readonly revision: number; } & ( \| { readonly value: Asset; re…` |
| `retiredAssetVersions` | 否 | `readonly { readonly handle: number; readonly revision: number }[]` |
| `assetPatches` | 是 | `readonly PublishedAssetPatch[]` |
| `retiredAssets` | 是 | `readonly number[]` |

### RenderPublicationRows

- **类型**: `type`
- **签名**: `type RenderPublicationRows = Pick< RenderPublication, 'materials' | 'templates' | 'upserts' | 'transformEntities' | 'transforms' >`
- **说明**: One owned static row chunk.

### renderPublicationTiming

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => { readonly sampleTimeSeconds: number; readonly temporalReset: boolean; }`
- **说明**: Transported sample time and temporal reset, read before the publication is adopted.

### requireWaterBodyBakedSources

- **类型**: `function`
- **签名**: `(water: Pick<WaterRenderSource, "hasBakedQueryGrid">, sources: readonly Readonly<{ guid: string; generation: number; }>[], inputs: readonly MaterialProgramInputs[]) => void`

### resolveMeshMaterialBindings

- **类型**: `function`
- **签名**: `(mesh: Pick<MeshAsset, "materialSlots">, rendererOverrides: ArrayLike<number>, deps: { readonly isValidOverride: (handle: number) => boolean; readonly resolveMeshDefault: (reference: AssetGuid | Asse…`
- **说明**: Single owner of the instance override -> mesh default -> engine default inheritance rule.

### sameClosedLevelRows

- **类型**: `function`
- **签名**: `(left: RenderPublicationRows, right: RenderPublicationRows) => boolean`
- **说明**: A repeated receipt still represents the exact immutable received chunk.

### sourceMaterialProgramDemand

- **类型**: `function`
- **签名**: `(profile: RenderProfile | undefined) => SourceMaterialProgramDemand | undefined`
- **说明**: Unmanaged sources have no profile and retain the available program closure.

### SourceViewPreparation

- **类型**: `interface`
- **签名**: `interface SourceViewPreparation { isCurrent; isObsolete; retire }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `isCurrent` | 是 | `() => boolean` |
| `isObsolete` | 是 | `() => boolean` |
| `retire` | 是 | `() => Promise<Result<void, RhiError>>` |

### StagedMeshSource

- **类型**: `interface`
- **签名**: `interface StagedMeshSource { group; hasRasterRows; step; acceptSource; setActive; isCurrent; retireStep; inspect }`
- **说明**: Internal CPU source admission only.

| 成员 | 必填 | 类型 |
|---|---|---|
| `group` | 是 | `unknown` |
| `hasRasterRows` | 是 | `boolean` |
| `step` | 是 | `() => Result<StagedMeshSourceStatus, StagedMeshSourceError>` |
| `acceptSource` | 是 | `(next: SceneRosterObservation) => Result<void, StagedMeshSourceError>` |
| `setActive` | 是 | `(active: boolean) => Result<void, StagedMeshSourceError>` |
| `isCurrent` | 是 | `() => boolean` |
| `retireStep` | 是 | `() => Result<StagedMeshSourceStatus, StagedMeshSourceError>` |
| `inspect` | 是 | `() => StagedMeshSourceStatus` |

### StagedMeshSourceError

- **类型**: `class`
- **签名**: `class StagedMeshSourceError`

### StagedMeshSourceFailure

- **类型**: `type`
- **签名**: `type StagedMeshSourceFailure = | 'source' | 'session' | 'collision' | 'material' | 'instances' | 'successor' | 'busy' | 'closed' | 'native-bridge-unavailable' | 'view-obsolete'`

### StagedMeshSourceStatus

- **类型**: `interface`
- **签名**: `interface StagedMeshSourceStatus { phase; resources?; pending?; members; admitted; reserved }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `\| 'extracting' \| 'reserving-rows' \| 'preparing-resources' \| 'admitting' \| 'resident-input' \| 'faile…` |
| `resources` | 否 | `Readonly<{ readonly phase?: string \| undefined; readonly [key: string]: unknown; }>` |
| `pending` | 否 | `Promise<void> \| undefined` |
| `members` | 是 | `number` |
| `admitted` | 是 | `number` |
| `reserved` | 是 | `number` |

### streamingMaterialRejection

- **类型**: `function`
- **签名**: `(material: MaterialAsset) => StreamingMaterialRejection | undefined`
- **说明**: Content eligibility only; actual device, graph, bindings and pipelines still need staging.

### StreamingMaterialRejection

- **类型**: `type`
- **签名**: `type StreamingMaterialRejection = | 'blended-material' | 'transmission-material' | 'medium-material' | 'sprite-material'`

### summarizeGpuPassTimingIntervals

- **类型**: `function`
- **签名**: `(passes: readonly GpuPassTimingEntry[], timestampPeriodNanoseconds: number) => Result<GpuPassTimingIntervalSummary, GpuPassTimingError>`
- **说明**: Derive coverage from raw ticks; neither coverage nor a pass is exclusive cost.

### validateCameraPerspectiveFov

- **类型**: `function`
- **签名**: `(value: number) => number`
- **说明**: Reject invalid Float32 lens angles before they invert or degenerate projection.

### validateGraphTargetCaptureReadback

- **类型**: `function`
- **签名**: `(input: { readonly format: "rgba8unorm" | "rgba16float"; readonly bytes: Uint8Array; readonly expectedByteLength: number; readonly sentinel?: Uint8Array; readonly allowZero?: boolean; }) => GraphTarg…`
- **说明**: Validate a mapped color capture in its storage format before decoding.

### ViewportHitCapture

- **类型**: `type`
- **签名**: `type ViewportHitCapture = ReturnType<typeof createViewportHitCapture>`

### ViewportHitFrameState

- **类型**: `type`
- **签名**: `type ViewportHitFrameState = object`
- **说明**: Opaque frame-state identity token matching the primary submitted display view.

### waterMaterialEntryPointReferences

- **类型**: `function`
- **签名**: `(points: readonly ShaderEntryPointReads[]) => readonly Readonly<{ name: string; stage: "compute" | "vertex" | "fragment"; bindings: readonly Readonly<{ fields?: readonly string[] | undefined; group: …`
- **说明**: Project admitted reflection once into the closed feature binding value domain.

### waterProgramEntryPoints

- **类型**: `function`
- **签名**: `(inputs: MaterialProgramInputs | undefined) => readonly ShaderEntryPointReads[] | undefined`

### worldRenderResources

- **类型**: `function`
- **签名**: `(world: World) => RenderResourceScope`
- **说明**: Compose once per World; this view owns no assets, payload cache, subscriptions or resources.
