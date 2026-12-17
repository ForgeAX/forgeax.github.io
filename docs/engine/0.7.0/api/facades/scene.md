# @forgeax/engine/scene

> ForgeAX Engine 0.7.0 · Tier: `game` · 103 exports

Scene identity, hierarchy, and world transform propagation.

```ts
import { ... } from '@forgeax/engine/scene';
```

## Exports

### ChildOf

- **Kind**: `const`
- **Signature**: `Component<"ChildOf", { parent: "entity"; }>`

### Children

- **Kind**: `const`
- **Signature**: `RelationshipTargetComponent<Component<"Children", { entities: "array<entity>"; }>>`

### collectSubtree

- **Kind**: `function`
- **Signature**: `(world: World, spawnRoot: EntityHandle, visited?: Set<number>) => Set<number>`
- **Summary**: Walk a Children hierarchy breadth-first, reusing an optional visited set.

### CompiledSceneAsset

- **Kind**: `interface`
- **Signature**: `interface CompiledSceneAsset { kind; entities; mounts?; skinGuids? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'scene'` |
| `entities` | yes | `readonly CompiledSceneEntity[]` |
| `mounts` | no | `readonly SceneInstanceMount[]` |
| `skinGuids` | no | `readonly string[]` |

### CompiledSceneEntity

- **Kind**: `interface`
- **Signature**: `interface CompiledSceneEntity { localId; components }`
- **Summary**: Numeric representation used only inside the Scene runtime.

| Member | Required | Type |
|---|---|---|
| `localId` | yes | `LocalEntityId` |
| `components` | yes | `Partial<ComponentValuesMap>` |

### CompiledSceneResult

- **Kind**: `interface`
- **Signature**: `interface CompiledSceneResult { asset; keyByLocalId; mountKeyByLocalId; rootLocalIds; hierarchyParentByLocalId; resolveAddress }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `CompiledSceneAsset` |
| `keyByLocalId` | yes | `ReadonlyMap<number, string>` |
| `mountKeyByLocalId` | yes | `ReadonlyMap<number, string>` |
| `rootLocalIds` | yes | `readonly number[]` |
| `hierarchyParentByLocalId` | yes | `ReadonlyMap<number, number>` |
| `resolveAddress` | yes | `(address: unknown, field?: string) => number \| undefined` |

### compileKeyedSceneAsset

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">, asset: SceneAsset, context: KeyedSceneCompileContext) => Result<CompiledSceneResult, unknown>`
- **Summary**: Compile keyed author data to the private numeric Scene representation.

### ComponentNotDefinedError

- **Kind**: `class`
- **Signature**: `class ComponentNotDefinedError`
- **Summary**: A serialized component name is absent from the supplied component catalog.

### copyPresentationWorldMatrix

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, target: Float32Array | number[]) => boolean`
- **Summary**: Copy the presentation matrix into caller-owned storage without a transient view.

### emitMobilityDiagnostic

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, violation: MobilityViolation) => boolean`
- **Summary**: Report one Mobility violation found by its detecting owner.

### ExternalizedSceneAsset

- **Kind**: `interface`
- **Signature**: `interface ExternalizedSceneAsset { payload; refs }`

| Member | Required | Type |
|---|---|---|
| `payload` | yes | `Record<string, unknown>` |
| `refs` | yes | `readonly AssetRef[]` |

### externalizeSceneAsset

- **Kind**: `function`
- **Signature**: `(scene: SceneAsset, resolveSchema: SceneComponentSchemaResolver) => Result<ExternalizedSceneAsset, SceneExternalizationError>`
- **Summary**: Project a keyed SceneAsset's shared asset fields into a payload plus refs.

### GlobalTransform

- **Kind**: `component`
- **Signature**: `Component<"GlobalTransform", { readonly world: "array<f32, 16>"; readonly presentation: "array<f32, 16>"; }>`
- **Summary**: Scene-owned derived world transform.

### KeyedSceneCompileContext

- **Kind**: `interface`
- **Signature**: `interface KeyedSceneCompileContext { resolveSource; resolveAsset; stack; fixedPlans? }`

| Member | Required | Type |
|---|---|---|
| `resolveSource` | yes | `( source: string \| AssetHandle<'scene'>, parent: AssetHandle<'scene'>, ) => Result<AssetHandle<'sce…` |
| `resolveAsset` | yes | `(handle: AssetHandle<'scene'>) => Result<SceneAsset, unknown>` |
| `stack` | yes | `ReadonlySet<number>` |
| `fixedPlans` | no | `Map<AssetHandle<'scene'>, CompiledSceneResult>` |

### Mobility

- **Kind**: `component`
- **Signature**: `Component<"Mobility", { readonly kind: "enum"; }>`
- **Summary**: Mobility declaration: `world.spawn({ component: Mobility, data: { kind: MobilityKindValue.static } })`.

### MobilityDiagnostic

- **Kind**: `type`
- **Signature**: `type MobilityDiagnostic = | { readonly code: 'mobility-invalid-kind'; readonly expected: string; readonly hint: string; readonly detail: MobilityDiagnosticSubject; } | { readonly code: 'mobility-stat…`
- **Summary**: One reported Mobility violation; `detail` narrows per `code`.

### MobilityDiagnosticCode

- **Kind**: `type`
- **Signature**: `type MobilityDiagnosticCode = | 'mobility-invalid-kind' | 'mobility-static-moved' | 'mobility-physics-conflict'`
- **Summary**: Non-blocking `Mobility` contract violations.

### MobilityDiagnosticListener

- **Kind**: `type`
- **Signature**: `type MobilityDiagnosticListener = ( world: World, diagnostic: Readonly<MobilityDiagnostic>, ) => void`

### MobilityDiagnosticSubject

- **Kind**: `interface`
- **Signature**: `interface MobilityDiagnosticSubject { entity; sceneEntityRef? }`
- **Summary**: Entity location shared by every Mobility diagnostic.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `EntityHandle` |
| `sceneEntityRef` | no | `SceneEntityRef` |

### MobilityKind

- **Kind**: `type`
- **Signature**: `type MobilityKind = 'static' | 'stationary' | 'movable'`
- **Summary**: Author commitment about whether an entity moves.

### mobilityKindFromU32

- **Kind**: `function`
- **Signature**: `(value: number) => MobilityKind`
- **Summary**: Narrow a stored `Mobility.kind` column value back to its label.

### MobilityKindValue

- **Kind**: `const`
- **Signature**: `{ readonly static: 0; readonly stationary: 1; readonly movable: 2; }`
- **Summary**: Numeric enum values stored in the `Mobility.kind` column; also its schema labels.

### MobilityPhysicsConflictDetail

- **Kind**: `interface`
- **Signature**: `interface MobilityPhysicsConflictDetail { rigidBodyType }`

| Member | Required | Type |
|---|---|---|
| `rigidBodyType` | yes | `'dynamic' \| 'kinematic'` |

### MobilityViolation

- **Kind**: `type`
- **Signature**: `type MobilityViolation = MobilityDiagnostic extends infer D ? D extends MobilityDiagnostic ? { readonly code: D['code'] } & Omit<D['detail'], keyof MobilityDiagnosticSubject> : never : never`
- **Summary**: Producer-supplied facts for one violation; scene derives entity location and text.

### MorphWeights

- **Kind**: `component`
- **Signature**: `Component<"MorphWeights", { readonly weights: "array<f32>"; }>`
- **Summary**: Per-entity morph weights; length is validated against the mesh target count.

### MountOverride

- **Kind**: `interface`
- **Signature**: `interface MountOverride { localId; comp; field?; value }`
- **Summary**: Runtime-only component update used while expanding a keyed scene.

| Member | Required | Type |
|---|---|---|
| `localId` | yes | `LocalEntityId` |
| `comp` | yes | `string` |
| `field` | no | `string` |
| `value` | yes | `unknown` |

### Name

- **Kind**: `component`
- **Signature**: `Component<"Name", { readonly value: "string"; }>`

### projectHierarchy

- **Kind**: `function`
- **Signature**: `(world: World) => SceneHierarchySnapshot`
- **Summary**: Build the only World-local projection of ChildOf parent facts.

### propagateTransforms

- **Kind**: `function`
- **Signature**: `(world: World) => Result<void, SceneError>`

### PropagateTransforms

- **Kind**: `system`
- **Signature**: `System<readonly []>`

### PropagateTransformsFixed

- **Kind**: `system`
- **Signature**: `System<readonly []>`

### readPresentationWorldMatrix

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => ArrayLike<number> | undefined`
- **Summary**: Borrowed presentation matrix; consume it before the next World mutation.

### registerPropagateTransforms

- **Kind**: `function`
- **Signature**: `(world: World, options?: { before?: SystemOrderReference; }) => () => void`

### resetTransformInterpolation

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => void`
- **Summary**: Explicit discontinuity: the next sampled pose starts at the new author value.

### resolveSceneEntity

- **Kind**: `function`
- **Signature**: `(ref: SceneEntityRef, instance: { readonly sceneSourceKey: string; readonly bindings: ReadonlyMap<string, EntityHandle | number>; }) => Result<EntityHandle | number, SceneBindingError>`

### SCENE_COLLECT_PROFILE

- **Kind**: `const`
- **Signature**: `SceneCollectProfile`

### sceneAssetContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<SceneAsset, "scene">`

### SceneAssetResolver

- **Kind**: `type`
- **Signature**: `type SceneAssetResolver = ( source: number | string, parent: AssetHandle<'scene'>, ) => Result<AssetHandle<'scene'>, unknown>`

### SceneBindingDeclarationError

- **Kind**: `type`
- **Signature**: `type SceneBindingDeclarationError = { readonly code: 'scene-binding-duplicate' | 'scene-binding-source-missing'; readonly expected: string; readonly hint: string; readonly detail: { readonly sceneSou…`

### SceneBindingError

- **Kind**: `type`
- **Signature**: `type SceneBindingError = { readonly code: 'scene-binding-missing' | 'scene-binding-wrong-instance'; readonly expected: string; readonly hint: string; readonly detail: { readonly sceneSourceKey: strin…`

### SceneCollectProfile

- **Kind**: `interface`
- **Signature**: `interface SceneCollectProfile { includeComponent; includeField }`
- **Summary**: Immutable Scene collection policy shared by runtime collectors.

| Member | Required | Type |
|---|---|---|
| `includeComponent` | yes | `(componentName: string, transient: boolean) => boolean` |
| `includeField` | yes | `(componentName: string, fieldName: string, transient: boolean) => boolean` |

### SceneComponentSchemaResolver

- **Kind**: `type`
- **Signature**: `type SceneComponentSchemaResolver = ( componentName: string, ) => Readonly<Record<string, string>> | undefined`

### sceneEntity

- **Kind**: `function`
- **Signature**: `(sceneSourceKey: string, address: SceneEntityAddress) => SceneEntityRef`

### sceneEntityAddressKey

- **Kind**: `function`
- **Signature**: `(address: SceneEntityAddress) => string`
- **Summary**: Stable map key shared by direct and nested SceneEntityRef addresses.

### SceneEntityRef

- **Kind**: `interface`
- **Signature**: `interface SceneEntityRef { sceneSourceKey; address }`

| Member | Required | Type |
|---|---|---|
| `sceneSourceKey` | yes | `string` |
| `address` | yes | `SceneEntityAddress` |

### SceneError

- **Kind**: `class`
- **Signature**: `class SceneError`

### SceneErrorCode

- **Kind**: `type`
- **Signature**: `type SceneErrorCode = 'hierarchy-broken' | 'hierarchy-cycle'`

### SceneExternalizationError

- **Kind**: `interface`
- **Signature**: `interface SceneExternalizationError { field; value }`

| Member | Required | Type |
|---|---|---|
| `field` | yes | `string` |
| `value` | yes | `unknown` |

### sceneFieldWritable

- **Kind**: `function`
- **Signature**: `(component: Component | undefined, field: string) => boolean`
- **Summary**: The same schema predicate serves declaration discovery and the actual write.

### SceneFieldWriteError

- **Kind**: `interface`
- **Signature**: `interface SceneFieldWriteError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'scene-field-not-writable'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly component: string; readonly field: string }` |

### SceneHierarchyDiagnostic

- **Kind**: `interface`
- **Signature**: `interface SceneHierarchyDiagnostic { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `SceneErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `SceneErrorDetail` |

### SceneHierarchySnapshot

- **Kind**: `interface`
- **Signature**: `interface SceneHierarchySnapshot { parentOf; diagnostics; getParent }`

| Member | Required | Type |
|---|---|---|
| `parentOf` | yes | `ReadonlyMap<EntityHandle, EntityHandle>` |
| `diagnostics` | yes | `readonly SceneHierarchyDiagnostic[]` |
| `getParent` | yes | `(entity: EntityHandle) => EntityHandle \| undefined` |

### SceneInstanceErrorCode

- **Kind**: `type`
- **Signature**: `type SceneInstanceErrorCode = 'component-not-defined' | 'scene-override-type-mismatch'`
- **Summary**: Scene-instantiation failures owned by the scene package.

### SceneInstanceMount

- **Kind**: `interface`
- **Signature**: `interface SceneInstanceMount { localId; source; memberFirst; memberCount; parent?; components?; overrides?; publicationFence? }`
- **Summary**: Numeric SceneInstance projection; never part of SceneAsset authoring/wire data.

| Member | Required | Type |
|---|---|---|
| `localId` | yes | `LocalEntityId` |
| `source` | yes | `number \| string` |
| `memberFirst` | yes | `LocalEntityId` |
| `memberCount` | yes | `number` |
| `parent` | no | `LocalEntityId` |
| `components` | no | `Partial<ComponentValuesMap>` |
| `overrides` | no | `readonly MountOverride[]` |
| `publicationFence` | no | `ScenePublicationFence` |

### SceneInstanceOverrideRecord

- **Kind**: `interface`
- **Signature**: `interface SceneInstanceOverrideRecord { comp; field?; value }`
- **Summary**: Per-component, per-field override record carried in `SceneInstanceState`.

| Member | Required | Type |
|---|---|---|
| `comp` | yes | `string` |
| `field` | no | `string` |
| `value` | yes | `unknown` |

### SceneInstanceState

- **Kind**: `interface`
- **Signature**: `interface SceneInstanceState { source; sourceContent; sceneSourceKey?; keyByLocalId; instanceKey?; bindings; entityAddresses; entityToLocalId, … (+6) }`
- **Summary**: Dynamic state payload for one SceneInstance — held in the World's UniqueRefStore behind a `unique<SceneInstanceState>` slot on the synthetic root entity.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `AssetHandle<'scene'>` |
| `sourceContent` | yes | `SceneAsset` |
| `sceneSourceKey` | no | `string` |
| `keyByLocalId` | yes | `Map<number, string>` |
| `instanceKey` | no | `string` |
| `bindings` | yes | `Map<string, EntityHandle>` |
| `entityAddresses` | yes | `ReadonlyMap<EntityHandle, SceneEntityAddress>` |
| `entityToLocalId` | yes | `Map<EntityHandle, LocalEntityId>` |
| `detachedLocalIds` | yes | `Set<LocalEntityId>` |
| `overrides` | yes | `Map<LocalEntityId, Map<string, SceneInstanceOverrideRecord>>` |
| `rootEntities` | yes | `EntityHandle[]` |
| `mountRoots` | yes | `EntityHandle[]` |
| `totalSlots` | yes | `number` |
| `mountTimeOverrides` | yes | `readonly MountOverride[]` |

### SceneInstantiateFlatOk

- **Kind**: `type`
- **Signature**: `type SceneInstantiateFlatOk = { readonly roots: EntityHandle[]; readonly mountEntities: EntityHandle[]; }`
- **Summary**: Success value of `worldInstantiateSceneFlat` — the "edit the scene itself" primitive.

### SceneInstantiateOk

- **Kind**: `type`
- **Signature**: `type SceneInstantiateOk = { readonly root: EntityHandle; }`
- **Summary**: Success value of `worldInstantiateScene`.

### SceneMembersSpawn

- **Kind**: `interface`
- **Signature**: `interface SceneMembersSpawn { mapping; entityToLocalId; rootEntities; mountEntitiesNeedingRootParent; mountEntities; mountInstances; totalSlots }`

| Member | Required | Type |
|---|---|---|
| `mapping` | yes | `Uint32Array` |
| `entityToLocalId` | yes | `Map<EntityHandle, LocalEntityId>` |
| `rootEntities` | yes | `EntityHandle[]` |
| `mountEntitiesNeedingRootParent` | yes | `EntityHandle[]` |
| `mountEntities` | yes | `EntityHandle[]` |
| `mountInstances` | yes | `readonly { readonly mount: SceneInstanceMount; readonly root: EntityHandle; readonly mapping: Uint3…` |
| `totalSlots` | yes | `number` |

### scenePlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`

### setTransformLookAt

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, eye: Vec3Like, target: Vec3Like, up?: Vec3Like) => Result<boolean, EcsError>`
- **Summary**: Place `entity` at `eye` and aim its -Z at `target` (three.js `position.copy` + `lookAt`).

### subscribeMobilityDiagnostics

- **Kind**: `function`
- **Signature**: `(listener: MobilityDiagnosticListener) => () => void`
- **Summary**: Observe Mobility violations.

### Transform

- **Kind**: `component`
- **Signature**: `Component<"Transform", { readonly pos: "array<f32, 3>"; readonly quat: "array<f32, 4>"; readonly scale: "array<f32, 3>"; }>`
- **Summary**: Authored local position, rotation and scale columns.

### TransformFixedSet

- **Kind**: `system`
- **Signature**: `SystemSet`

### TransformInterpolation

- **Kind**: `component`
- **Signature**: `Component<"TransformInterpolation", {}>`
- **Summary**: Fixed-step local TRS whose presentation is sampled between the last two ticks.

### TransformSet

- **Kind**: `system`
- **Signature**: `SystemSet`

### TransformTreeChanged

- **Kind**: `component`
- **Signature**: `Component<"TransformTreeChanged", {}>`
- **Summary**: Marker flagged changed on a changed Transform's tree, from the entity up to its root.

### validateSceneEntityKeys

- **Kind**: `function`
- **Signature**: `(sceneSourceKey: string, entityKeys: readonly string[]) => Result<readonly string[], SceneBindingDeclarationError>`

### WaterBodyInstance

- **Kind**: `component`
- **Signature**: `Component<"WaterBodyInstance", { readonly body: "asset<water-body>"; }>`
- **Summary**: Scene bindings keep stable asset identity; all vector fields use m/Y-up.

### WaterContactProbeSet

- **Kind**: `component`
- **Signature**: `Component<"WaterContactProbeSet", { readonly body: "entity"; readonly enabled: "bool"; readonly centersM: "array<f32>"; readonly radiiM: "array<f32>"; readonly contactCoverage: "f32"; }>`
- **Summary**: Visual-only sphere contacts, independent of force-producing buoyancy pontoons.

### WaterDispersiveMotion

- **Kind**: `const`
- **Signature**: `{ readonly fullDisplacement: 0; readonly surfaceTransport: 1; }`
- **Summary**: Explicit participation in authored shallow rigid-mesh fields.

### WaterExclusionMode

- **Kind**: `const`
- **Signature**: `{ readonly addListedBodiesToExclusion: 0; readonly removeListedBodiesFromExclusion: 1; }`

### WaterExclusionVolume

- **Kind**: `component`
- **Signature**: `Component<"WaterExclusionVolume", { readonly mode: "enum"; readonly waterBodies: "array<entity>"; readonly centerM: "array<f32, 3>"; readonly halfExtentsM: "array<f32, 3>"; }>`

### WaterFluidSimulation

- **Kind**: `component`
- **Signature**: `Component<"WaterFluidSimulation", { readonly recipe: "asset<water-simulation-recipe>"; readonly body: "entity"; readonly waveFoamCenterM: "array<f32, 3>"; readonly enabled: "bool"; readonly resetRevi…`
- **Summary**: The entity transform supplies the axis-aligned moving world-space grid center.

### WaterPontoonSet

- **Kind**: `component`
- **Signature**: `Component<"WaterPontoonSet", { readonly configurationVersion: "u32"; readonly enabled: "bool"; readonly useAsyncPath: "bool"; readonly anchorMode: "enum"; readonly anchorsM: "array<f32>"; readonly so…`

### WaterShallowCollider

- **Kind**: `component`
- **Signature**: `Component<"WaterShallowCollider", { readonly enabled: "bool"; readonly dispersiveMotion: "enum"; }>`

### WaterTerrainProvider

- **Kind**: `component`
- **Signature**: `Component<"WaterTerrainProvider", { readonly terrain: "asset<terrain>"; }>`

### WaterZoneInstance

- **Kind**: `component`
- **Signature**: `Component<"WaterZoneInstance", { readonly zone: "asset<water-zone>"; }>`

### worldApplyMountOverride

- **Kind**: `function`
- **Signature**: `(world: World, member: EntityHandle, ov: MountOverride) => Result<void, EcsError>`

### worldBuildSceneEntityComponentDatas

- **Kind**: `function`
- **Signature**: `(world: World, node: CompiledSceneEntity, mapping: Uint32Array) => Result<ComponentData[], EcsError>`

### worldDespawnDescendants

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle, opts?: { keepDetached?: boolean; }) => Result<number, EcsError>`
- **Summary**: Despawn every descendant of `root` reachable through Children mirror / SceneInstance.mapping.

### worldDespawnScene

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle, opts?: { keepDetached?: boolean; }) => Result<number, EcsError>`
- **Summary**: Despawn a SceneInstance root + all its members.

### worldDetachSceneMember

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle, member: EntityHandle) => Result<void, EcsError>`
- **Summary**: Mark a member entity detached.

### worldGetSceneAssetForInstance

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle) => Result<AssetHandle<"scene">, EcsError>`
- **Summary**: Get the SceneAsset handle a SceneInstance root was instantiated from.

### worldGetSceneAssetResolver

- **Kind**: `function`
- **Signature**: `(world: World) => SceneAssetResolver | null`

### worldGetSceneInstanceState

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle) => Result<SceneInstanceState, EcsError>`
- **Summary**: Public sugar — get the SceneInstanceState (Map / Set view) for `root`.

### worldInstantiateScene

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">, parent?: EntityHandle, sceneSourceKey?: string) => Result<SceneInstantiateOk, EcsError>`
- **Summary**: Materialise a SceneAsset (and any nested SceneAsset references via `mounts[]`) into live entities.

### worldInstantiateSceneAsset

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">, asset: SceneAsset, parent: EntityHandle | undefined, stack: Set<number>, instanceKey?: string, sceneSourceKey?: string) => Result<EntityHandle, EcsError>`

### worldInstantiateSceneAssetFlat

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">, asset: SceneAsset, stack: Set<number>) => Result<{ roots: EntityHandle[]; mountEntities: EntityHandle[]; }, EcsError>`

### worldInstantiateSceneFlat

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">) => Result<SceneInstantiateFlatOk, EcsError>`
- **Summary**: Materialise a SceneAsset FLAT — the "edit the scene itself" primitive.

### worldInstantiateSceneRec

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">, parent: EntityHandle | undefined, stack: Set<number>, instanceKey?: string, sceneSourceKey?: string) => Result<EntityHandle, EcsError>`

### worldReattachSceneMember

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle, member: EntityHandle) => Result<void, EcsError>`
- **Summary**: Clear a detached mark.

### worldRemoveSceneOverride

- **Kind**: `function`
- **Signature**: `<S extends ComponentSchema>(world: World, root: EntityHandle, member: EntityHandle, component: Component<string, S>, field: keyof ShapeOf<S> & string) => Result<void, EcsError>`
- **Summary**: Drop a runtime override (and any mount-time override for the same (member, comp, field) triple); roll the live column value back to the source SceneAsset's layer-1 explicit value (M2 v1 — M3+ widens t

### worldResolveMountSource

- **Kind**: `function`
- **Signature**: `(world: World, source: number | string, parentHandle: AssetHandle<"scene">) => Result<AssetHandle<"scene">, EcsError>`

### worldResolveSceneAsset

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">) => Result<SceneAsset, EcsError>`
- **Summary**: Resolve through the runtime asset owner, with optional schema/GUID preparation.

### worldResolveSceneEntity

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle, ref: SceneEntityRef) => Result<EntityHandle, EcsError>`
- **Summary**: Resolve a generated SceneEntityRef against one concrete SceneInstance.

### worldSceneEntityAddressOf

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle, entity: EntityHandle) => SceneEntityRef | undefined`
- **Summary**: A reverse lookup in one known instance.

### worldSetSceneAssetResolver

- **Kind**: `function`
- **Signature**: `(world: World, resolver: SceneAssetResolver) => void`

### worldSetSceneOverride

- **Kind**: `function`
- **Signature**: `<S extends ComponentSchema>(world: World, root: EntityHandle, member: EntityHandle, component: Component<string, S>, field: keyof ShapeOf<S> & string, value: unknown) => Result<void, EcsError>`
- **Summary**: Write a runtime override to a member entity belonging to `root`.

### worldSpawnMountEntity

- **Kind**: `function`
- **Signature**: `(world: World, mount: SceneInstanceMount, mapping: Uint32Array, materialize?: SceneInstantiationContext["materialize"]) => Result<EntityHandle, EcsError>`

### worldSpawnSceneMembers

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">, asset: CompiledSceneAsset, stack: Set<number>, mountKeys?: ReadonlyMap<number, string>) => Result<SceneMembersSpawn, EcsError>`
- **Summary**: Spawn owned members and nested anchors, leaving outer-root attachment to the finisher.

### worldValidateMountOverrides

- **Kind**: `function`
- **Signature**: `(world: World, mount: SceneInstanceMount) => Result<void, EcsError>`

### worldWriteSceneField

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle, ref: SceneEntityRef, componentName: string, field: string, value: unknown) => Result<void, SceneFieldWriteError | EcsError>`
- **Summary**: An explicit instance-local write, with the normal World validation and change evidence.
