# @forgeax/engine/scene/internal

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 38 个导出

Scene identity, hierarchy, and world transform propagation.

```ts
import { ... } from '@forgeax/engine/scene/internal';
```

## 导出符号

### assertSceneRosterObservation

- **类型**: `function`
- **签名**: `(value: SceneRosterObservation, components?: readonly Component[]) => void`

### captureSceneSourceGuard

- **类型**: `function`
- **签名**: `(world: World, members: readonly EntityHandle[], sourceComponents: readonly Component[]) => Result<SceneSourceGuard, ScenePreparationError>`
- **说明**: Capture after materialization/overrides finish, at an exclusive source boundary.

### collectPresentationTransformSpans

- **类型**: `function`
- **签名**: `(world: World, query: Query<readonly [typeof GlobalTransform]>, out: PresentationSpan[], changedEntities?: (entities: Readonly<Uint32Array>, firstMatrix: number | undefined) => void) => void`
- **说明**: Append borrowed runs in query order.

### compileKeyedSceneAssetSteps

- **类型**: `function`
- **签名**: `(world: World, handle: AssetHandle<"scene">, asset: SceneAsset, context: KeyedSceneCompileContext, incremental?: boolean) => Generator<void, Result<CompiledSceneResult, unknown>, void>`
- **说明**: The same compiler with explicit continuation boundaries.

### createPresentationMatrixReader

- **类型**: `function`
- **签名**: `(world: World) => { values: Float32Array; offset: number; locate(entity: EntityHandle): boolean; visit(entities: Iterable<number>, accepts: (entity: number) => boolean, write: (entity: number, values…`
- **说明**: Borrow the selected F32 column and offset until the next lookup or World mutation.

### createSceneRetirement

- **类型**: `function`
- **签名**: `(world: World, members: readonly EntityHandle[], isSafe: () => boolean) => SceneRetirement`
- **说明**: Caller first stops domain participation and transfers source-reference custody.

### isSceneRosterObservation

- **类型**: `function`
- **签名**: `(value: unknown) => value is SceneRosterObservation`
- **说明**: Issuance only; no foreign properties or external guard are read.

### mobilityFromRow

- **类型**: `function`
- **签名**: `(world: World, kind: number | undefined, parent: number | undefined) => MobilityKind`
- **说明**: Continue the bounded hierarchy walk from a row whose columns are already located.

### prepareSceneRosterParticipation

- **类型**: `function`
- **签名**: `(world: World, input: SceneRosterPreparation) => Result<SceneRosterParticipation, SceneRosterError>`
- **说明**: Qualify one existing, wholly Disabled Scene roster; creates no ECS membership or resource registry.

### prepareSceneTransformsSteps

- **类型**: `function`
- **签名**: `(world: World, input: SceneTransformPreparation) => Generator<void, PreparationResult<number>, void>`
- **说明**: No ordinary propagation query, arena view or numeric borrow spans a yield.

### PresentationSpan

- **类型**: `interface`
- **签名**: `interface PresentationSpan { entities; worlds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entities` | 是 | `Readonly<Uint32Array>` |
| `worlds` | 是 | `Readonly<Float32Array>` |

### retainSceneSourceReferences

- **类型**: `function`
- **签名**: `(world: World, asset: SceneAsset, custody?: SceneSourceReferenceCustody) => Result<() => void, EcsError>`
- **说明**: Hold the instance's captured source values independently of later template edits.

### SceneInstantiationContext

- **类型**: `interface`
- **签名**: `interface SceneInstantiationContext { incremental; fixedSource?; resolveAsset; resolveSource; materialize; retainSource; applyOverride }`
- **说明**: Explicit owner capabilities for fixed-content, suspended instance construction.

| 成员 | 必填 | 类型 |
|---|---|---|
| `incremental` | 是 | `boolean` |
| `fixedSource` | 否 | `true` |
| `resolveAsset` | 是 | `(handle: AssetHandle<'scene'>) => Result<SceneAsset, EcsError>` |
| `resolveSource` | 是 | `( source: number \| string, parent: AssetHandle<'scene'>, ) => Result<AssetHandle<'scene'>, EcsError>` |
| `materialize` | 是 | `(components: readonly ComponentData[]) => Result<EntityHandle, EcsError>` |
| `retainSource` | 是 | `(asset: SceneAsset) => Result<() => void, EcsError>` |
| `applyOverride` | 是 | `(entity: EntityHandle, override: MountOverride) => Result<void, EcsError>` |

### ScenePreparationError

- **类型**: `class`
- **签名**: `class ScenePreparationError`
- **说明**: Engine-internal preparation failure, before this instance may participate.

### ScenePreparationReason

- **类型**: `type`
- **签名**: `type ScenePreparationReason = | 'duplicate-member' | 'missing-member' | 'enabled-member' | 'incomplete-transform' | 'parent-outside-instance' | 'disabled-ancestor' | 'hierarchy-cycle' | 'nonfinite-tr…`

### SceneRetirement

- **类型**: `interface`
- **签名**: `interface SceneRetirement { inspect; step }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `inspect` | 是 | `() => SceneRetirementStatus` |
| `step` | 是 | `( maxWork: number, canContinue?: () => boolean, ) => Result<SceneRetirementStatus, SceneRetirementE…` |

### SceneRetirementError

- **类型**: `class`
- **签名**: `class SceneRetirementError`

### SceneRetirementReason

- **类型**: `type`
- **签名**: `type SceneRetirementReason = | 'invalid-budget' | 'duplicate-member' | 'participating-member' | 'foreign-child' | 'hierarchy-cycle' | 'stale-ownership' | 'changed-hierarchy'`

### SceneRetirementStatus

- **类型**: `interface`
- **签名**: `interface SceneRetirementStatus { done; planned; retiredMembers; pendingMembers }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `done` | 是 | `boolean` |
| `planned` | 是 | `boolean` |
| `retiredMembers` | 是 | `number` |
| `pendingMembers` | 是 | `number` |

### SceneRosterError

- **类型**: `class`
- **签名**: `class SceneRosterError`

### SceneRosterFailure

- **类型**: `type`
- **签名**: `type SceneRosterFailure = | 'closed' | 'stale-input' | 'duplicate-member' | 'missing-member' | 'foreign-author-disabled' | 'unexpected-participation' | 'foreign-observation' | 'source-vocabulary' | '…`

### SceneRosterObservation

- **类型**: `interface`
- **签名**: `interface SceneRosterObservation { world; members; generation; active; isAuthorDisabled; observes; isCurrent }`
- **说明**: A Scene-owned source observation, not Render or Physics acceptance.

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `World` |
| `members` | 是 | `readonly EntityHandle[]` |
| `generation` | 是 | `number` |
| `active` | 是 | `boolean` |
| `isAuthorDisabled` | 是 | `(entity: EntityHandle) => boolean` |
| `observes` | 是 | `(components: readonly Component[]) => boolean` |
| `isCurrent` | 是 | `() => boolean` |

### SceneRosterParticipation

- **类型**: `interface`
- **签名**: `interface SceneRosterParticipation { capture; setActive; inspect; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `capture` | 是 | `() => Result<SceneRosterObservation, SceneRosterError>` |
| `setActive` | 是 | `(active: boolean, expected: SceneRosterObservation) => Result<SceneRosterObservation, SceneRosterError>` |
| `inspect` | 是 | `() => { readonly phase: 'inactive' \| 'active' \| 'failed' \| 'close…` |
| `dispose` | 是 | `() => void` |

### SceneRosterPreparation

- **类型**: `interface`
- **签名**: `interface SceneRosterPreparation { members; authorDisabled; sourceComponents; isCurrent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `members` | 是 | `readonly EntityHandle[]` |
| `authorDisabled` | 是 | `ReadonlySet<EntityHandle>` |
| `sourceComponents` | 是 | `readonly Component[]` |
| `isCurrent` | 是 | `() => boolean` |

### SceneSourceGuard

- **类型**: `interface`
- **签名**: `interface SceneSourceGuard { isCurrent; acceptDisabledTransition; inspect; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `isCurrent` | 是 | `() => boolean` |
| `acceptDisabledTransition` | 是 | `(expectedStructure: number) => boolean` |
| `inspect` | 是 | `() => { readonly checks: number; readonly scannedRows: number; readonly checkedIndexEntries: number…` |
| `dispose` | 是 | `() => void` |

### SceneSourceReferenceCustody

- **类型**: `interface`
- **签名**: `interface SceneSourceReferenceCustody { take }`
- **说明**: Transfer all existing source holds atomically before any Scene member is materialized.

| 成员 | 必填 | 类型 |
|---|---|---|
| `take` | 是 | `( assets: readonly number[], shared: readonly number[], ) => Result<() => void, EcsError>` |

### SceneTransformPreparation

- **类型**: `interface`
- **签名**: `interface SceneTransformPreparation { members; authorDisabled; isCurrent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `members` | 是 | `readonly EntityHandle[]` |
| `authorDisabled` | 是 | `ReadonlySet<EntityHandle>` |
| `isCurrent` | 是 | `() => boolean` |

### WaterBodyOwner

- **类型**: `type`
- **签名**: `type WaterBodyOwner = Readonly<{ guid: string; generation: number; worldIdentity: string; zoneGeneration: number; zoneGuid?: string; targetFormat?: WaterTargetFormat; }>`
- **说明**: Generation-qualified body and zone a water row belongs to.

### WaterGpuMeshDraw

- **类型**: `type`
- **签名**: `type WaterGpuMeshDraw = Readonly<{ zoneKey: string; materialBucket: number; viewIndex: number; viewCount: number; materialCount: number; tileCapacity: number; sourceBodies: readonly Readonly<{ guid: …`
- **说明**: One material bucket of a zone whose tiles and indirect arguments are produced on the GPU.

### WaterMeshDrawSelection

- **类型**: `type`
- **签名**: `type WaterMeshDrawSelection = Readonly<{ materialGuid: string; drawKey: string | readonly [zoneKey: string, materialBucket: number]; mesh: MeshAsset; localAabb: Float32Array; instanceCount: number; b…`
- **说明**: One WaterMesh draw of an owner in a view, before the renderer resolves its material.

### WaterMeshInput

- **类型**: `interface`
- **签名**: `interface WaterMeshInput { bodiesPresent; bodyEntities; materialGuids; key; meshEntities; select; boundOwner }`
- **说明**: The water-side facts one WaterMesh extraction starts from.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bodiesPresent` | 是 | `boolean` |
| `bodyEntities` | 是 | `readonly (number \| undefined)[]` |
| `materialGuids` | 是 | `readonly string[]` |
| `key` | 是 | `string` |
| `meshEntities` | 是 | `() => readonly number[]` |
| `select` | 是 | `(worldIdentity: string, views: readonly WaterMeshSelectionView[], visibleMeshEnt…) => WaterMeshSelection` |
| `boundOwner` | 是 | `(entity: number, worldIdentity: string) => \| (WaterBodyOwner & { readonly zoneGuid: string; readonly t…` |

### WaterMeshLayoutRow

- **类型**: `type`
- **签名**: `type WaterMeshLayoutRow = Readonly<{ schemaVersion: number; strideBytes: number; offsets: Readonly<Record<string, number>>; byteLength: number; coverageByteLength: number; layoutHash: string; dataHas…`
- **说明**: Byte layout and content hashes of one draw's packed WaterMesh instance records.

### WaterMeshOwnerSelection

- **类型**: `interface`
- **签名**: `interface WaterMeshOwnerSelection { entity; bodyGuid; bodyGeneration; zoneGuid; zoneGeneration; targetFormat; viewIdentities; draws }`
- **说明**: A body the WaterMesh draws in at least one view.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `bodyGuid` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `zoneGuid` | 是 | `string` |
| `zoneGeneration` | 是 | `number` |
| `targetFormat` | 是 | `WaterTargetFormat` |
| `viewIdentities` | 是 | `readonly string[]` |
| `draws` | 是 | `(viewIdentity: string) => readonly WaterMeshDrawSelection[]` |

### WaterMeshSelection

- **类型**: `type`
- **签名**: `type WaterMeshSelection = Readonly<{ owners: readonly WaterMeshOwnerSelection[]; failures: readonly Readonly<{ tag: string; expected: string; actual?: string }>[]; }>`

### WaterMeshSelectionView

- **类型**: `type`
- **签名**: `type WaterMeshSelectionView = Readonly<{ viewIdentity: string; position: ArrayLike<number>; frustumPlanes: | readonly Readonly<{ normal: readonly [number, number, number]; distance: number }>[] | und…`
- **说明**: A display view the WaterMesh is selected for.

### WaterRenderSource

- **类型**: `resource`
- **签名**: `Resource<WaterRenderSource>`
- **说明**: Engine-owned: what a renderer asks the water install of a World.

### WaterTargetFormat

- **类型**: `type`
- **签名**: `type WaterTargetFormat = 'rgba16float' | 'rgba32float'`

### worldInstantiateSceneSteps

- **类型**: `function`
- **签名**: `(world: World, handle: AssetHandle<"scene">, context: SceneInstantiationContext, parent?: EntityHandle, stack?: Set<number>, instanceKey?: string, sceneSourceKey?: string) => Generator<void, Result<E…`
- **说明**: Resume only at an exclusive legal World boundary, after the owner guard.
