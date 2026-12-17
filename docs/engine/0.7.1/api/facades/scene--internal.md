# @forgeax/engine/scene/internal

> ForgeAX Engine 0.7.1 · Tier: `game` · 38 exports

Scene identity, hierarchy, and world transform propagation.

```ts
import { ... } from '@forgeax/engine/scene/internal';
```

## Exports

### assertSceneRosterObservation

- **Kind**: `function`
- **Signature**: `(value: SceneRosterObservation, components?: readonly Component[]) => void`

### captureSceneSourceGuard

- **Kind**: `function`
- **Signature**: `(world: World, members: readonly EntityHandle[], sourceComponents: readonly Component[]) => Result<SceneSourceGuard, ScenePreparationError>`
- **Summary**: Capture after materialization/overrides finish, at an exclusive source boundary.

### collectPresentationTransformSpans

- **Kind**: `function`
- **Signature**: `(world: World, query: Query<readonly [typeof GlobalTransform]>, out: PresentationSpan[], changedEntities?: (entities: Readonly<Uint32Array>, firstMatrix: number | undefined) => void) => void`
- **Summary**: Append borrowed runs in query order.

### compileKeyedSceneAssetSteps

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">, asset: SceneAsset, context: KeyedSceneCompileContext, incremental?: boolean) => Generator<void, Result<CompiledSceneResult, unknown>, void>`
- **Summary**: The same compiler with explicit continuation boundaries.

### createPresentationMatrixReader

- **Kind**: `function`
- **Signature**: `(world: World) => { values: Float32Array; offset: number; locate(entity: EntityHandle): boolean; visit(entities: Iterable<number>, accepts: (entity: number) => boolean, write: (entity: number, values…`
- **Summary**: Borrow the selected F32 column and offset until the next lookup or World mutation.

### createSceneRetirement

- **Kind**: `function`
- **Signature**: `(world: World, members: readonly EntityHandle[], isSafe: () => boolean) => SceneRetirement`
- **Summary**: Caller first stops domain participation and transfers source-reference custody.

### isSceneRosterObservation

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is SceneRosterObservation`
- **Summary**: Issuance only; no foreign properties or external guard are read.

### mobilityFromRow

- **Kind**: `function`
- **Signature**: `(world: World, kind: number | undefined, parent: number | undefined) => MobilityKind`
- **Summary**: Continue the bounded hierarchy walk from a row whose columns are already located.

### prepareSceneRosterParticipation

- **Kind**: `function`
- **Signature**: `(world: World, input: SceneRosterPreparation) => Result<SceneRosterParticipation, SceneRosterError>`
- **Summary**: Qualify one existing, wholly Disabled Scene roster; creates no ECS membership or resource registry.

### prepareSceneTransformsSteps

- **Kind**: `function`
- **Signature**: `(world: World, input: SceneTransformPreparation) => Generator<void, PreparationResult<number>, void>`
- **Summary**: No ordinary propagation query, arena view or numeric borrow spans a yield.

### PresentationSpan

- **Kind**: `interface`
- **Signature**: `interface PresentationSpan { entities; worlds }`

| Member | Required | Type |
|---|---|---|
| `entities` | yes | `Readonly<Uint32Array>` |
| `worlds` | yes | `Readonly<Float32Array>` |

### retainSceneSourceReferences

- **Kind**: `function`
- **Signature**: `(world: World, asset: SceneAsset, custody?: SceneSourceReferenceCustody) => Result<() => void, EcsError>`
- **Summary**: Hold the instance's captured source values independently of later template edits.

### SceneInstantiationContext

- **Kind**: `interface`
- **Signature**: `interface SceneInstantiationContext { incremental; fixedSource?; resolveAsset; resolveSource; materialize; retainSource; applyOverride }`
- **Summary**: Explicit owner capabilities for fixed-content, suspended instance construction.

| Member | Required | Type |
|---|---|---|
| `incremental` | yes | `boolean` |
| `fixedSource` | no | `true` |
| `resolveAsset` | yes | `(handle: AssetHandle<'scene'>) => Result<SceneAsset, EcsError>` |
| `resolveSource` | yes | `( source: number \| string, parent: AssetHandle<'scene'>, ) => Result<AssetHandle<'scene'>, EcsError>` |
| `materialize` | yes | `(components: readonly ComponentData[]) => Result<EntityHandle, EcsError>` |
| `retainSource` | yes | `(asset: SceneAsset) => Result<() => void, EcsError>` |
| `applyOverride` | yes | `(entity: EntityHandle, override: MountOverride) => Result<void, EcsError>` |

### ScenePreparationError

- **Kind**: `class`
- **Signature**: `class ScenePreparationError`
- **Summary**: Engine-internal preparation failure, before this instance may participate.

### ScenePreparationReason

- **Kind**: `type`
- **Signature**: `type ScenePreparationReason = | 'duplicate-member' | 'missing-member' | 'enabled-member' | 'incomplete-transform' | 'parent-outside-instance' | 'disabled-ancestor' | 'hierarchy-cycle' | 'nonfinite-tr…`

### SceneRetirement

- **Kind**: `interface`
- **Signature**: `interface SceneRetirement { inspect; step }`

| Member | Required | Type |
|---|---|---|
| `inspect` | yes | `() => SceneRetirementStatus` |
| `step` | yes | `( maxWork: number, canContinue?: () => boolean, ) => Result<SceneRetirementStatus, SceneRetirementE…` |

### SceneRetirementError

- **Kind**: `class`
- **Signature**: `class SceneRetirementError`

### SceneRetirementReason

- **Kind**: `type`
- **Signature**: `type SceneRetirementReason = | 'invalid-budget' | 'duplicate-member' | 'participating-member' | 'foreign-child' | 'hierarchy-cycle' | 'stale-ownership' | 'changed-hierarchy'`

### SceneRetirementStatus

- **Kind**: `interface`
- **Signature**: `interface SceneRetirementStatus { done; planned; retiredMembers; pendingMembers }`

| Member | Required | Type |
|---|---|---|
| `done` | yes | `boolean` |
| `planned` | yes | `boolean` |
| `retiredMembers` | yes | `number` |
| `pendingMembers` | yes | `number` |

### SceneRosterError

- **Kind**: `class`
- **Signature**: `class SceneRosterError`

### SceneRosterFailure

- **Kind**: `type`
- **Signature**: `type SceneRosterFailure = | 'closed' | 'stale-input' | 'duplicate-member' | 'missing-member' | 'foreign-author-disabled' | 'unexpected-participation' | 'foreign-observation' | 'source-vocabulary' | '…`

### SceneRosterObservation

- **Kind**: `interface`
- **Signature**: `interface SceneRosterObservation { world; members; generation; active; isAuthorDisabled; observes; isCurrent }`
- **Summary**: A Scene-owned source observation, not Render or Physics acceptance.

| Member | Required | Type |
|---|---|---|
| `world` | yes | `World` |
| `members` | yes | `readonly EntityHandle[]` |
| `generation` | yes | `number` |
| `active` | yes | `boolean` |
| `isAuthorDisabled` | yes | `(entity: EntityHandle) => boolean` |
| `observes` | yes | `(components: readonly Component[]) => boolean` |
| `isCurrent` | yes | `() => boolean` |

### SceneRosterParticipation

- **Kind**: `interface`
- **Signature**: `interface SceneRosterParticipation { capture; setActive; inspect; dispose }`

| Member | Required | Type |
|---|---|---|
| `capture` | yes | `() => Result<SceneRosterObservation, SceneRosterError>` |
| `setActive` | yes | `(active: boolean, expected: SceneRosterObservation) => Result<SceneRosterObservation, SceneRosterError>` |
| `inspect` | yes | `() => { readonly phase: 'inactive' \| 'active' \| 'failed' \| 'close…` |
| `dispose` | yes | `() => void` |

### SceneRosterPreparation

- **Kind**: `interface`
- **Signature**: `interface SceneRosterPreparation { members; authorDisabled; sourceComponents; isCurrent }`

| Member | Required | Type |
|---|---|---|
| `members` | yes | `readonly EntityHandle[]` |
| `authorDisabled` | yes | `ReadonlySet<EntityHandle>` |
| `sourceComponents` | yes | `readonly Component[]` |
| `isCurrent` | yes | `() => boolean` |

### SceneSourceGuard

- **Kind**: `interface`
- **Signature**: `interface SceneSourceGuard { isCurrent; acceptDisabledTransition; inspect; dispose }`

| Member | Required | Type |
|---|---|---|
| `isCurrent` | yes | `() => boolean` |
| `acceptDisabledTransition` | yes | `(expectedStructure: number) => boolean` |
| `inspect` | yes | `() => { readonly checks: number; readonly scannedRows: number; readonly checkedIndexEntries: number…` |
| `dispose` | yes | `() => void` |

### SceneSourceReferenceCustody

- **Kind**: `interface`
- **Signature**: `interface SceneSourceReferenceCustody { take }`
- **Summary**: Transfer all existing source holds atomically before any Scene member is materialized.

| Member | Required | Type |
|---|---|---|
| `take` | yes | `( assets: readonly number[], shared: readonly number[], ) => Result<() => void, EcsError>` |

### SceneTransformPreparation

- **Kind**: `interface`
- **Signature**: `interface SceneTransformPreparation { members; authorDisabled; isCurrent }`

| Member | Required | Type |
|---|---|---|
| `members` | yes | `readonly EntityHandle[]` |
| `authorDisabled` | yes | `ReadonlySet<EntityHandle>` |
| `isCurrent` | yes | `() => boolean` |

### WaterBodyOwner

- **Kind**: `type`
- **Signature**: `type WaterBodyOwner = Readonly<{ guid: string; generation: number; worldIdentity: string; zoneGeneration: number; zoneGuid?: string; targetFormat?: WaterTargetFormat; }>`
- **Summary**: Generation-qualified body and zone a water row belongs to.

### WaterGpuMeshDraw

- **Kind**: `type`
- **Signature**: `type WaterGpuMeshDraw = Readonly<{ zoneKey: string; materialBucket: number; viewIndex: number; viewCount: number; materialCount: number; tileCapacity: number; sourceBodies: readonly Readonly<{ guid: …`
- **Summary**: One material bucket of a zone whose tiles and indirect arguments are produced on the GPU.

### WaterMeshDrawSelection

- **Kind**: `type`
- **Signature**: `type WaterMeshDrawSelection = Readonly<{ materialGuid: string; drawKey: string | readonly [zoneKey: string, materialBucket: number]; mesh: MeshAsset; localAabb: Float32Array; instanceCount: number; b…`
- **Summary**: One WaterMesh draw of an owner in a view, before the renderer resolves its material.

### WaterMeshInput

- **Kind**: `interface`
- **Signature**: `interface WaterMeshInput { bodiesPresent; bodyEntities; materialGuids; key; meshEntities; select; boundOwner }`
- **Summary**: The water-side facts one WaterMesh extraction starts from.

| Member | Required | Type |
|---|---|---|
| `bodiesPresent` | yes | `boolean` |
| `bodyEntities` | yes | `readonly (number \| undefined)[]` |
| `materialGuids` | yes | `readonly string[]` |
| `key` | yes | `string` |
| `meshEntities` | yes | `() => readonly number[]` |
| `select` | yes | `(worldIdentity: string, views: readonly WaterMeshSelectionView[], visibleMeshEnt…) => WaterMeshSelection` |
| `boundOwner` | yes | `(entity: number, worldIdentity: string) => \| (WaterBodyOwner & { readonly zoneGuid: string; readonly t…` |

### WaterMeshLayoutRow

- **Kind**: `type`
- **Signature**: `type WaterMeshLayoutRow = Readonly<{ schemaVersion: number; strideBytes: number; offsets: Readonly<Record<string, number>>; byteLength: number; coverageByteLength: number; layoutHash: string; dataHas…`
- **Summary**: Byte layout and content hashes of one draw's packed WaterMesh instance records.

### WaterMeshOwnerSelection

- **Kind**: `interface`
- **Signature**: `interface WaterMeshOwnerSelection { entity; bodyGuid; bodyGeneration; zoneGuid; zoneGeneration; targetFormat; viewIdentities; draws }`
- **Summary**: A body the WaterMesh draws in at least one view.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `bodyGuid` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `zoneGuid` | yes | `string` |
| `zoneGeneration` | yes | `number` |
| `targetFormat` | yes | `WaterTargetFormat` |
| `viewIdentities` | yes | `readonly string[]` |
| `draws` | yes | `(viewIdentity: string) => readonly WaterMeshDrawSelection[]` |

### WaterMeshSelection

- **Kind**: `type`
- **Signature**: `type WaterMeshSelection = Readonly<{ owners: readonly WaterMeshOwnerSelection[]; failures: readonly Readonly<{ tag: string; expected: string; actual?: string }>[]; }>`

### WaterMeshSelectionView

- **Kind**: `type`
- **Signature**: `type WaterMeshSelectionView = Readonly<{ viewIdentity: string; position: ArrayLike<number>; frustumPlanes: | readonly Readonly<{ normal: readonly [number, number, number]; distance: number }>[] | und…`
- **Summary**: A display view the WaterMesh is selected for.

### WaterRenderSource

- **Kind**: `resource`
- **Signature**: `Resource<WaterRenderSource>`
- **Summary**: Engine-owned: what a renderer asks the water install of a World.

### WaterTargetFormat

- **Kind**: `type`
- **Signature**: `type WaterTargetFormat = 'rgba16float' | 'rgba32float'`

### worldInstantiateSceneSteps

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">, context: SceneInstantiationContext, parent?: EntityHandle, stack?: Set<number>, instanceKey?: string, sceneSourceKey?: string) => Generator<void, Result<E…`
- **Summary**: Resume only at an exclusive legal World boundary, after the owner guard.
