# @forgeax/engine/scene

> ForgeAX Engine 0.7.1 · Tier: `game` · 127 exports

Scene identity, hierarchy, and world transform propagation.

```ts
import { ... } from '@forgeax/engine/scene';
```

## Exports

### cameraRelativeMove

- **Kind**: `function`
- **Signature**: `(yaw: number, horizontal: number, vertical: number, out?: HorizontalMove) => HorizontalMove`
- **Summary**: Stick or WASD input projected onto the camera's horizontal axes, clamped to unit length.

### ChildOf

- **Kind**: `const`
- **Signature**: `Component<"ChildOf", { parent: "entity"; }>`

### Children

- **Kind**: `const`
- **Signature**: `RelationshipTargetComponent<Component<"Children", { entities: "array<entity>"; }>>`

### Cloth

- **Kind**: `component`
- **Signature**: `Component<"Cloth", { readonly asset: "asset<cloth>"; readonly poseRevision: "u32"; readonly sequence: "u32"; readonly positions: "array<f32>"; }>`
- **Summary**: Shared mesh-local control pose channel for surface cloth deformation.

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

### createOrbitFollow

- **Kind**: `function`
- **Signature**: `() => OrbitFollow`

### DEBUG_LINE_VERTEX_FLOATS

- **Kind**: `const`
- **Signature**: `7`
- **Summary**: Floats per line vertex: position xyz followed by color rgba.

### DebugLineLayers

- **Kind**: `class`
- **Signature**: `class DebugLineLayers { replace(), clear(), compose() }`

### debugLines

- **Kind**: `function`
- **Signature**: `(world: World) => DebugLineLayers`
- **Summary**: The World's debug line layers, created on first use.

### DebugLines

- **Kind**: `resource`
- **Signature**: `Resource<DebugLineLayers>`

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

### facingYaw

- **Kind**: `function`
- **Signature**: `(moveX: number, moveZ: number) => number`
- **Summary**: Rotation around +Y that makes authored forward (-Z) face a horizontal move.

### Flesh

- **Kind**: `component`
- **Signature**: `Component<"Flesh", { readonly asset: "asset<flesh>"; readonly poseRevision: "u32"; readonly sequence: "u32"; readonly positions: "array<f32>"; }>`
- **Summary**: Shared mesh-local control pose channel for tetrahedral volume (flesh) deformation.

### followAmount

- **Kind**: `function`
- **Signature**: `(rate: number, deltaSeconds: number) => number`
- **Summary**: The share of a remaining distance covered in `deltaSeconds` at `rate` (1/s), at any frame rate.

### GlobalTransform

- **Kind**: `component`
- **Signature**: `Component<"GlobalTransform", { readonly world: "array<f32, 16>"; readonly presentation: "array<f32, 16>"; }>`
- **Summary**: Scene-owned derived world transform.

### HorizontalMove

- **Kind**: `interface`
- **Signature**: `interface HorizontalMove { x; z; length }`
- **Summary**: A horizontal move in world space.

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `z` | yes | `number` |
| `length` | yes | `number` |

### integratePointerLook

- **Kind**: `function`
- **Signature**: `(yaw: number, pitch: number, movementX: number, movementY: number, limits: PointerLookLimits, out?: OrbitAngles) => OrbitAngles`
- **Summary**: Apply a pointer movement to orbit angles; pitch stays inside the limits.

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

### OrbitAngles

- **Kind**: `interface`
- **Signature**: `interface OrbitAngles { yaw; pitch }`
- **Summary**: Camera orbit angles in radians.

| Member | Required | Type |
|---|---|---|
| `yaw` | yes | `number` |
| `pitch` | yes | `number` |

### OrbitClearance

- **Kind**: `interface`
- **Signature**: `interface OrbitClearance { distance; rayStart; wallMargin; minDistance }`

| Member | Required | Type |
|---|---|---|
| `distance` | yes | `number` |
| `rayStart` | yes | `number` |
| `wallMargin` | yes | `number` |
| `minDistance` | yes | `number` |

### orbitClearDistance

- **Kind**: `function`
- **Signature**: `(cast: (origin: Vec3, direction: Vec3, maxDistance: number) => number | undefined, target: Vec3Like, yaw: number, pitch: number, clearance: OrbitClearance) => number`
- **Summary**: How far the orbit can extend from `target` before something blocks the view.

### OrbitFollow

- **Kind**: `interface`
- **Signature**: `interface OrbitFollow { eye; look; snap }`
- **Summary**: A follow camera as two points: `eye`, where the camera is, and `look`, what it aims at.

| Member | Required | Type |
|---|---|---|
| `eye` | yes | `[number, number, number]` |
| `look` | yes | `[number, number, number]` |
| `snap` | yes | `boolean` |

### OrbitFollowTuning

- **Kind**: `interface`
- **Signature**: `interface OrbitFollowTuning { distance; eyeRate; lookRate }`

| Member | Required | Type |
|---|---|---|
| `distance` | yes | `number` |
| `eyeRate` | yes | `number` |
| `lookRate` | yes | `number` |

### orbitPosition

- **Kind**: `function`
- **Signature**: `{ (target: Vec3Like, yaw: number, pitch: number, distance: number): [number, number, number]; <T extends number[] | Float32Array>(target: Vec3Like, yaw: number, pitch: number, distance: number, out: …`
- **Summary**: The point `distance` behind and above `target` on the orbit.

### PointerLookLimits

- **Kind**: `interface`
- **Signature**: `interface PointerLookLimits { sensitivity; minPitch; maxPitch }`

| Member | Required | Type |
|---|---|---|
| `sensitivity` | yes | `number` |
| `minPitch` | yes | `number` |
| `maxPitch` | yes | `number` |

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
- **Signature**: `type SceneErrorCode = 'hierarchy-broken' | 'hierarchy-cycle' | 'tween-binding-invalid'`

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

### stepOrbitFollow

- **Kind**: `function`
- **Signature**: `(follow: OrbitFollow, target: Vec3Like, yaw: number, pitch: number, clearDistance: number, deltaSeconds: number, tuning: OrbitFollowTuning) => void`
- **Summary**: Ease `eye` toward the orbit point and `look` toward `target`.

### subscribeMobilityDiagnostics

- **Kind**: `function`
- **Signature**: `(listener: MobilityDiagnosticListener) => () => void`
- **Summary**: Observe Mobility violations.

### Timer

- **Kind**: `component`
- **Signature**: `Component<"Timer", { readonly seconds: "f32"; readonly elapsed: "f32"; readonly mode: "enum"; readonly clock: "enum"; readonly paused: "bool"; readonly onFinish: "enum"; readonly finishedCount: "u32"…`
- **Summary**: Countdown on the World clock: a cooldown or delay on a gameplay entity, or a lifetime with `onFinish: TimerFinish.despawn`.

### TimerClock

- **Kind**: `const`
- **Signature**: `{ readonly update: 0; readonly fixed: 1; readonly unscaled: 2; }`
- **Summary**: Which World clock advances the timer.

### TimerFinish

- **Kind**: `const`
- **Signature**: `{ readonly keep: 0; readonly despawn: 1; }`
- **Summary**: `despawn` removes the timer's entity when a `once` timer completes.

### timerFinished

- **Kind**: `function`
- **Signature**: `(timer: { readonly seconds: number; readonly elapsed: number; }) => boolean`
- **Summary**: True once a `once` timer has reached `seconds`; a `repeat` timer never rests here.

### TimerFixedSet

- **Kind**: `system`
- **Signature**: `SystemSet`
- **Summary**: The `FixedUpdate` counterpart of {@link TimerSet}, for `TimerClock.fixed` rows.

### timerFraction

- **Kind**: `function`
- **Signature**: `(timer: { readonly seconds: number; readonly elapsed: number; }) => number`
- **Summary**: Progress in [0, 1].

### TimerMode

- **Kind**: `const`
- **Signature**: `{ readonly once: 0; readonly repeat: 1; }`
- **Summary**: `once` stops at `seconds`; `repeat` wraps and keeps counting.

### TimerSet

- **Kind**: `system`
- **Signature**: `SystemSet`
- **Summary**: Order a reader `after: [TimerSet]` to see this frame's `finishedCount` and tween writes.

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

### Tween

- **Kind**: `component`
- **Signature**: `Component<"Tween", { readonly target: "entity"; readonly component: "string"; readonly field: "string"; readonly from: "array<f32, 4>"; readonly to: "array<f32, 4>"; readonly ease: "enum"; readonly m…`
- **Summary**: Writes `lerp(from, to, ease(progress))` to one float field each step.

### TweenEase

- **Kind**: `const`
- **Signature**: `{ readonly linear: 0; readonly quadIn: 1; readonly quadOut: 2; readonly quadInOut: 3; readonly cubicIn: 4; readonly cubicOut: 5; readonly cubicInOut: 6; readonly sineInOut: 7; readonly expoOut: 8; re…`
- **Summary**: Names accepted by `Tween.ease`; each maps to the same-named `easing` function.

### TweenMode

- **Kind**: `const`
- **Signature**: `{ readonly forward: 0; readonly pingPong: 1; }`
- **Summary**: `pingPong` runs from, to and back to from within one timer period.

### validateWorldAsset

- **Kind**: `function`
- **Signature**: `(input: unknown) => Result<WorldAsset, WorldAssetInvalid>`
- **Summary**: Checks a decoded value against the cooked-world contract; streaming trusts the result.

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

### WaterFluidImpulseStream

- **Kind**: `component`
- **Signature**: `Component<"WaterFluidImpulseStream", { readonly sequence: "u32"; readonly rows: "array<f32>"; }>`
- **Summary**: Engine-owned: the most recent impulses gameplay gave a `WaterFluidSimulation` whose fluid is stepped in another World.

### WaterFluidSimulation

- **Kind**: `component`
- **Signature**: `Component<"WaterFluidSimulation", { readonly recipe: "asset<water-simulation-recipe>"; readonly body: "entity"; readonly waveFoamCenterM: "array<f32, 3>"; readonly enabled: "bool"; readonly resetRevi…`
- **Summary**: The entity transform supplies the axis-aligned moving world-space grid center.

### WaterInfoOutputGenerations

- **Kind**: `resource`
- **Signature**: `Resource<(bodyEntity: number) => number | undefined>`
- **Summary**: Engine-owned: the WaterInfo output generation a World's water install last accepted for a body entity.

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

### worldAssetContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<WorldAsset, "world">`

### WorldAssetInvalid

- **Kind**: `interface`
- **Signature**: `interface WorldAssetInvalid { expected; hint; path }`

| Member | Required | Type |
|---|---|---|
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `path` | yes | `string` |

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

### worldGetSceneInstanceState

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle) => Result<SceneInstanceState, EcsError>`
- **Summary**: Public sugar — get the SceneInstanceState (Map / Set view) for `root`.

### worldInstantiateScene

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">, parent?: EntityHandle, sceneSourceKey?: string) => Result<SceneInstantiateOk, EcsError>`
- **Summary**: Materialise a SceneAsset (and any nested SceneAsset references via `mounts[]`) into live entities.

### worldInstantiateSceneFlat

- **Kind**: `function`
- **Signature**: `(world: World, handle: AssetHandle<"scene">) => Result<SceneInstantiateFlatOk, EcsError>`
- **Summary**: Materialise a SceneAsset FLAT — the "edit the scene itself" primitive.

### worldReattachSceneMember

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle, member: EntityHandle) => Result<void, EcsError>`
- **Summary**: Clear a detached mark.

### worldRemoveSceneOverride

- **Kind**: `function`
- **Signature**: `<S extends ComponentSchema>(world: World, root: EntityHandle, member: EntityHandle, component: Component<string, S>, field: keyof ShapeOf<S> & string) => Result<void, EcsError>`
- **Summary**: Drop a runtime override (and any mount-time override for the same (member, comp, field) triple); roll the live column value back to the source SceneAsset's layer-1 explicit value (M2 v1 — M3+ widens t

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
- **Signature**: `(world: World, resolver: SceneAssetResolver, content?: SceneContentLender) => void`

### worldSetSceneOverride

- **Kind**: `function`
- **Signature**: `<S extends ComponentSchema>(world: World, root: EntityHandle, member: EntityHandle, component: Component<string, S>, field: keyof ShapeOf<S> & string, value: unknown) => Result<void, EcsError>`
- **Summary**: Write a runtime override to a member entity belonging to `root`.

### worldWriteSceneField

- **Kind**: `function`
- **Signature**: `(world: World, root: EntityHandle, ref: SceneEntityRef, componentName: string, field: string, value: unknown) => Result<void, SceneFieldWriteError | EcsError>`
- **Summary**: An explicit instance-local write, with the normal World validation and change evidence.
