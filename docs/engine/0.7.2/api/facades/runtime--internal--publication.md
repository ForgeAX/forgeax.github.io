# @forgeax/engine/runtime/internal/publication

> ForgeAX Engine 0.7.2 · Tier: `game` · 47 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/publication';
```

## Exports

### adoptWorkerPublicationMaterials

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => RenderPublicationMessage`

### applyReceivedActiveCamera

- **Kind**: `function`
- **Signature**: `(world: World, active: ActiveCamera | undefined, local: (source: number) => number | undefined) => void`

### applyReceivedAssetPatch

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, patch: PublishedAssetPatch, local: LocalHandles, targetSources?: ReceivedTargetSources, absent?: AbsentReference, materialProjection?: ReturnType<AssetRegistry["materialPayloa…`

### applyReceivedScene

- **Kind**: `function`
- **Signature**: `(world: World, replica: WorldReplica, packet: RenderPublication, referencesChanged: () => boolean) => Result<void, RenderPublicationError>`
- **Summary**: Apply a packet's render World delta and the World settings it carries.

### bindReceivedCameraTargets

- **Kind**: `function`
- **Signature**: `(targets: ReceivedCameraTargets, packet: RenderPublication, local: (published: RenderTarget) => RenderTarget | undefined) => void`
- **Summary**: A camera, planar reflection, or cube camera names its output by the publisher's target; `local` gives this side's copy of it.

### captureLevelMaterialPrograms

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, rows: readonly RenderableSnapshot[], acknowledged: (key: string) => boolean) => RenderPublication["programs"]`

### captureMeshPipelinePreparation

- **Kind**: `function`
- **Signature**: `(input: { readonly world: World; readonly entity: number; readonly meshHandle: AssetHandle<"mesh">; readonly mesh: MeshAsset; readonly assets: AssetRegistry; readonly capabilities: RhiCaps; readonly …`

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

### createDynamicGeometrySourceHost

- **Kind**: `function`
- **Signature**: `(options: Omit<DynamicGeometryHostOptions, "currentGeneration"> & { readonly currentGeneration: () => number | undefined; readonly residency: DynamicGeometryResidencyPort; }) => AsyncDynamicGeometryH…`
- **Summary**: Use the same candidate/World owner with an asynchronous physical residency port.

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

### decodeClosedLevelRows

- **Kind**: `function`
- **Signature**: `(chunk: RenderPublicationRows) => Result<readonly RenderableSnapshot[], RenderPublicationError>`

### decodeRenderPublication

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage, accepted: RenderPublicationMetadata | undefined) => Result<RenderPublication, RenderPublicationError>`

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

### encodeRenderPublication

- **Kind**: `function`
- **Signature**: `(packet: RenderPublication, accepted?: RenderPublicationMetadata) => RenderPublicationMessage`

### installPublicationPrograms

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, programs: RenderPublication["programs"]) => void`

### LocalMeshSource

- **Kind**: `class`
- **Signature**: `class LocalMeshSource { assertCurrent(), isCurrent(), extract(), advance(), stopped(), dispose() }`

### MeshPipelinePreparation

- **Kind**: `interface`
- **Signature**: `interface MeshPipelinePreparation { materials; entity; transform; template; programs }`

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

### meshTransfers

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => ArrayBuffer[]`
- **Summary**: Only detached snapshot storage is transferred; retained version data stays with assets.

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
- **Signature**: `(_world: World, options?: ExtractContextOptions) => PreparedExtractContext`

### prepareMeshSourceSteps

- **Kind**: `function`
- **Signature**: `(world: World, context: PreparedExtractContext, input: MeshSourcePreparation) => Generator<void, Result<PreparedMeshSource, Error>>`

### prepareRenderPublicationTransfer

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage, budget: number) => { message: RenderPublicationMessage; transfers: ArrayBuffer[]; bytes: number; }`

### prepareSourceMeshPrograms

- **Kind**: `function`
- **Signature**: `(_world: World, _options: Pick<ExtractContextOptions, "assets" | "materialContext" | "materialProgramDemand">) => void`

### publicationAssetPayloadTransfers

- **Kind**: `function`
- **Signature**: `(value: Asset) => ArrayBuffer[]`

### PublishedLevelMeshInput

- **Kind**: `interface`
- **Signature**: `interface PublishedLevelMeshInput { members; chunks; content; isCurrent }`

| Member | Required | Type |
|---|---|---|
| `members` | yes | `readonly number[]` |
| `chunks` | yes | `readonly (readonly RenderableSnapshot[])[]` |
| `content` | yes | `MeshSourceContent` |
| `isCurrent` | yes | `() => boolean` |

### receivedAssetRank

- **Kind**: `function`
- **Signature**: `(value: pkg0.Asset) => number`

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

### ReceivedAssetTableOptions

- **Kind**: `interface`
- **Signature**: `interface ReceivedAssetTableOptions { assets; targetSource; preparedMesh?; localHandle?; onPreparedMeshAdopted?; onChanged? }`

| Member | Required | Type |
|---|---|---|
| `assets` | yes | `AssetRegistry` |
| `targetSource` | yes | `ReceivedTargetSources` |
| `preparedMesh` | no | `\| ((handle: number, revision: number, retained: boolean) => MeshAsset \| undefined) \| undefined` |
| `localHandle` | no | `((sourceHandle: number) => AssetHandle \| undefined) \| undefined` |
| `onPreparedMeshAdopted` | no | `((handle: number, revision: number) => void) \| undefined` |
| `onChanged` | no | `((sourceHandle: number, value: Asset \| undefined) => void) \| undefined` |

### ReceivedCameraTargets

- **Kind**: `interface`
- **Signature**: `interface ReceivedCameraTargets { camera; planarReflection; cubeCamera }`
- **Summary**: This side's target for each source entity whose component names one.

| Member | Required | Type |
|---|---|---|
| `camera` | yes | `Map<number, RenderTarget>` |
| `planarReflection` | yes | `Map<number, RenderTarget>` |
| `cubeCamera` | yes | `Map<number, RenderTarget>` |

### remapReceivedAsset

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, value: pkg0.Asset, local: LocalHandles, targetSources?: ReceivedTargetSources, absent?: AbsentReference) => pkg0.Asset`

### RENDER_WORLD_COMPONENTS

- **Kind**: `const`
- **Signature**: `readonly Component<string, ComponentSchema>[]`

### renderMaterialContext

- **Kind**: `function`
- **Signature**: `(caps: Pick<RhiCaps, "backendKind" | "storageBuffer">, limits?: Readonly<{ maxSampledTexturesPerShaderStage?: number; }>, visibleSurface?: boolean) => { readonly materialContext?: MaterialCookRasterC…`

### RenderPublicationRows

- **Kind**: `type`
- **Signature**: `type RenderPublicationRows = Pick< RenderPublication, 'materials' | 'templates' | 'upserts' | 'transformEntities' | 'transforms' >`

### renderPublicationTiming

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => { readonly sampleTimeSeconds: number; readonly temporalReset: boolean; }`

### sameClosedLevelRows

- **Kind**: `function`
- **Signature**: `(left: RenderPublicationRows, right: RenderPublicationRows) => boolean`

### samplesReceivedTarget

- **Kind**: `function`
- **Signature**: `(value: pkg0.Asset) => boolean`

### StagedMeshSource

- **Kind**: `interface`
- **Signature**: `interface StagedMeshSource { group; hasRasterRows; step; acceptSource; setActive; isCurrent; retireStep; inspect }`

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

### StagedMeshSourceStatus

- **Kind**: `type`
- **Signature**: `type StagedMeshSourceStatus = Readonly< Record<'members' | 'admitted' | 'reserved', number> > & { readonly phase: | 'extracting' | 'reserving-rows' | 'preparing-resources' | 'admitting' | 'resident-i…`
