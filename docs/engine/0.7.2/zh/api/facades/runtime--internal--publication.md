# @forgeax/engine/runtime/internal/publication

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 47 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/publication';
```

## 导出符号

### adoptWorkerPublicationMaterials

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => RenderPublicationMessage`

### applyReceivedActiveCamera

- **类型**: `function`
- **签名**: `(world: World, active: ActiveCamera | undefined, local: (source: number) => number | undefined) => void`

### applyReceivedAssetPatch

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, patch: PublishedAssetPatch, local: LocalHandles, targetSources?: ReceivedTargetSources, absent?: AbsentReference, materialProjection?: ReturnType<AssetRegistry["materialPayloa…`

### applyReceivedScene

- **类型**: `function`
- **签名**: `(world: World, replica: WorldReplica, packet: RenderPublication, referencesChanged: () => boolean) => Result<void, RenderPublicationError>`
- **说明**: Apply a packet's render World delta and the World settings it carries.

### bindReceivedCameraTargets

- **类型**: `function`
- **签名**: `(targets: ReceivedCameraTargets, packet: RenderPublication, local: (published: RenderTarget) => RenderTarget | undefined) => void`
- **说明**: A camera, planar reflection, or cube camera names its output by the publisher's target; `local` gives this side's copy of it.

### captureLevelMaterialPrograms

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, rows: readonly RenderableSnapshot[], acknowledged: (key: string) => boolean) => RenderPublication["programs"]`

### captureMeshPipelinePreparation

- **类型**: `function`
- **签名**: `(input: { readonly world: World; readonly entity: number; readonly meshHandle: AssetHandle<"mesh">; readonly mesh: MeshAsset; readonly assets: AssetRegistry; readonly capabilities: RhiCaps; readonly …`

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

### createDynamicGeometrySourceHost

- **类型**: `function`
- **签名**: `(options: Omit<DynamicGeometryHostOptions, "currentGeneration"> & { readonly currentGeneration: () => number | undefined; readonly residency: DynamicGeometryResidencyPort; }) => AsyncDynamicGeometryH…`
- **说明**: Use the same candidate/World owner with an asynchronous physical residency port.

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

### decodeClosedLevelRows

- **类型**: `function`
- **签名**: `(chunk: RenderPublicationRows) => Result<readonly RenderableSnapshot[], RenderPublicationError>`

### decodeRenderPublication

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage, accepted: RenderPublicationMetadata | undefined) => Result<RenderPublication, RenderPublicationError>`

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

### encodeRenderPublication

- **类型**: `function`
- **签名**: `(packet: RenderPublication, accepted?: RenderPublicationMetadata) => RenderPublicationMessage`

### installPublicationPrograms

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, programs: RenderPublication["programs"]) => void`

### LocalMeshSource

- **类型**: `class`
- **签名**: `class LocalMeshSource { assertCurrent(), isCurrent(), extract(), advance(), stopped(), dispose() }`

### MeshPipelinePreparation

- **类型**: `interface`
- **签名**: `interface MeshPipelinePreparation { materials; entity; transform; template; programs }`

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

### meshTransfers

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => ArrayBuffer[]`
- **说明**: Only detached snapshot storage is transferred; retained version data stays with assets.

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
- **签名**: `(_world: World, options?: ExtractContextOptions) => PreparedExtractContext`

### prepareMeshSourceSteps

- **类型**: `function`
- **签名**: `(world: World, context: PreparedExtractContext, input: MeshSourcePreparation) => Generator<void, Result<PreparedMeshSource, Error>>`

### prepareRenderPublicationTransfer

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage, budget: number) => { message: RenderPublicationMessage; transfers: ArrayBuffer[]; bytes: number; }`

### prepareSourceMeshPrograms

- **类型**: `function`
- **签名**: `(_world: World, _options: Pick<ExtractContextOptions, "assets" | "materialContext" | "materialProgramDemand">) => void`

### publicationAssetPayloadTransfers

- **类型**: `function`
- **签名**: `(value: Asset) => ArrayBuffer[]`

### PublishedLevelMeshInput

- **类型**: `interface`
- **签名**: `interface PublishedLevelMeshInput { members; chunks; content; isCurrent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `members` | 是 | `readonly number[]` |
| `chunks` | 是 | `readonly (readonly RenderableSnapshot[])[]` |
| `content` | 是 | `MeshSourceContent` |
| `isCurrent` | 是 | `() => boolean` |

### receivedAssetRank

- **类型**: `function`
- **签名**: `(value: pkg0.Asset) => number`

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

### ReceivedAssetTableOptions

- **类型**: `interface`
- **签名**: `interface ReceivedAssetTableOptions { assets; targetSource; preparedMesh?; localHandle?; onPreparedMeshAdopted?; onChanged? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `assets` | 是 | `AssetRegistry` |
| `targetSource` | 是 | `ReceivedTargetSources` |
| `preparedMesh` | 否 | `\| ((handle: number, revision: number, retained: boolean) => MeshAsset \| undefined) \| undefined` |
| `localHandle` | 否 | `((sourceHandle: number) => AssetHandle \| undefined) \| undefined` |
| `onPreparedMeshAdopted` | 否 | `((handle: number, revision: number) => void) \| undefined` |
| `onChanged` | 否 | `((sourceHandle: number, value: Asset \| undefined) => void) \| undefined` |

### ReceivedCameraTargets

- **类型**: `interface`
- **签名**: `interface ReceivedCameraTargets { camera; planarReflection; cubeCamera }`
- **说明**: This side's target for each source entity whose component names one.

| 成员 | 必填 | 类型 |
|---|---|---|
| `camera` | 是 | `Map<number, RenderTarget>` |
| `planarReflection` | 是 | `Map<number, RenderTarget>` |
| `cubeCamera` | 是 | `Map<number, RenderTarget>` |

### remapReceivedAsset

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, value: pkg0.Asset, local: LocalHandles, targetSources?: ReceivedTargetSources, absent?: AbsentReference) => pkg0.Asset`

### RENDER_WORLD_COMPONENTS

- **类型**: `const`
- **签名**: `readonly Component<string, ComponentSchema>[]`

### renderMaterialContext

- **类型**: `function`
- **签名**: `(caps: Pick<RhiCaps, "backendKind" | "storageBuffer">, limits?: Readonly<{ maxSampledTexturesPerShaderStage?: number; }>, visibleSurface?: boolean) => { readonly materialContext?: MaterialCookRasterC…`

### RenderPublicationRows

- **类型**: `type`
- **签名**: `type RenderPublicationRows = Pick< RenderPublication, 'materials' | 'templates' | 'upserts' | 'transformEntities' | 'transforms' >`

### renderPublicationTiming

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => { readonly sampleTimeSeconds: number; readonly temporalReset: boolean; }`

### sameClosedLevelRows

- **类型**: `function`
- **签名**: `(left: RenderPublicationRows, right: RenderPublicationRows) => boolean`

### samplesReceivedTarget

- **类型**: `function`
- **签名**: `(value: pkg0.Asset) => boolean`

### StagedMeshSource

- **类型**: `interface`
- **签名**: `interface StagedMeshSource { group; hasRasterRows; step; acceptSource; setActive; isCurrent; retireStep; inspect }`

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

### StagedMeshSourceStatus

- **类型**: `type`
- **签名**: `type StagedMeshSourceStatus = Readonly< Record<'members' | 'admitted' | 'reserved', number> > & { readonly phase: | 'extracting' | 'reserving-rows' | 'preparing-resources' | 'admitting' | 'resident-i…`
