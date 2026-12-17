# @forgeax/engine/scene

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 127 个导出

Scene identity, hierarchy, and world transform propagation.

```ts
import { ... } from '@forgeax/engine/scene';
```

## 导出符号

### cameraRelativeMove

- **类型**: `function`
- **签名**: `(yaw: number, horizontal: number, vertical: number, out?: HorizontalMove) => HorizontalMove`
- **说明**: Stick or WASD input projected onto the camera's horizontal axes, clamped to unit length.

### ChildOf

- **类型**: `const`
- **签名**: `Component<"ChildOf", { parent: "entity"; }>`

### Children

- **类型**: `const`
- **签名**: `RelationshipTargetComponent<Component<"Children", { entities: "array<entity>"; }>>`

### Cloth

- **类型**: `component`
- **签名**: `Component<"Cloth", { readonly asset: "asset<cloth>"; readonly poseRevision: "u32"; readonly sequence: "u32"; readonly positions: "array<f32>"; }>`
- **说明**: Shared mesh-local control pose channel for surface cloth deformation.

### collectSubtree

- **类型**: `function`
- **签名**: `(world: World, spawnRoot: EntityHandle, visited?: Set<number>) => Set<number>`
- **说明**: Walk a Children hierarchy breadth-first, reusing an optional visited set.

### CompiledSceneAsset

- **类型**: `interface`
- **签名**: `interface CompiledSceneAsset { kind; entities; mounts?; skinGuids? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'scene'` |
| `entities` | 是 | `readonly CompiledSceneEntity[]` |
| `mounts` | 否 | `readonly SceneInstanceMount[]` |
| `skinGuids` | 否 | `readonly string[]` |

### CompiledSceneEntity

- **类型**: `interface`
- **签名**: `interface CompiledSceneEntity { localId; components }`
- **说明**: Numeric representation used only inside the Scene runtime.

| 成员 | 必填 | 类型 |
|---|---|---|
| `localId` | 是 | `LocalEntityId` |
| `components` | 是 | `Partial<ComponentValuesMap>` |

### CompiledSceneResult

- **类型**: `interface`
- **签名**: `interface CompiledSceneResult { asset; keyByLocalId; mountKeyByLocalId; rootLocalIds; hierarchyParentByLocalId; resolveAddress }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `CompiledSceneAsset` |
| `keyByLocalId` | 是 | `ReadonlyMap<number, string>` |
| `mountKeyByLocalId` | 是 | `ReadonlyMap<number, string>` |
| `rootLocalIds` | 是 | `readonly number[]` |
| `hierarchyParentByLocalId` | 是 | `ReadonlyMap<number, number>` |
| `resolveAddress` | 是 | `(address: unknown, field?: string) => number \| undefined` |

### compileKeyedSceneAsset

- **类型**: `function`
- **签名**: `(world: World, handle: AssetHandle<"scene">, asset: SceneAsset, context: KeyedSceneCompileContext) => Result<CompiledSceneResult, unknown>`
- **说明**: Compile keyed author data to the private numeric Scene representation.

### ComponentNotDefinedError

- **类型**: `class`
- **签名**: `class ComponentNotDefinedError`
- **说明**: A serialized component name is absent from the supplied component catalog.

### createOrbitFollow

- **类型**: `function`
- **签名**: `() => OrbitFollow`

### DEBUG_LINE_VERTEX_FLOATS

- **类型**: `const`
- **签名**: `7`
- **说明**: Floats per line vertex: position xyz followed by color rgba.

### DebugLineLayers

- **类型**: `class`
- **签名**: `class DebugLineLayers { replace(), clear(), compose() }`

### debugLines

- **类型**: `function`
- **签名**: `(world: World) => DebugLineLayers`
- **说明**: The World's debug line layers, created on first use.

### DebugLines

- **类型**: `resource`
- **签名**: `Resource<DebugLineLayers>`

### emitMobilityDiagnostic

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, violation: MobilityViolation) => boolean`
- **说明**: Report one Mobility violation found by its detecting owner.

### ExternalizedSceneAsset

- **类型**: `interface`
- **签名**: `interface ExternalizedSceneAsset { payload; refs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `payload` | 是 | `Record<string, unknown>` |
| `refs` | 是 | `readonly AssetRef[]` |

### externalizeSceneAsset

- **类型**: `function`
- **签名**: `(scene: SceneAsset, resolveSchema: SceneComponentSchemaResolver) => Result<ExternalizedSceneAsset, SceneExternalizationError>`
- **说明**: Project a keyed SceneAsset's shared asset fields into a payload plus refs.

### facingYaw

- **类型**: `function`
- **签名**: `(moveX: number, moveZ: number) => number`
- **说明**: Rotation around +Y that makes authored forward (-Z) face a horizontal move.

### Flesh

- **类型**: `component`
- **签名**: `Component<"Flesh", { readonly asset: "asset<flesh>"; readonly poseRevision: "u32"; readonly sequence: "u32"; readonly positions: "array<f32>"; }>`
- **说明**: Shared mesh-local control pose channel for tetrahedral volume (flesh) deformation.

### followAmount

- **类型**: `function`
- **签名**: `(rate: number, deltaSeconds: number) => number`
- **说明**: The share of a remaining distance covered in `deltaSeconds` at `rate` (1/s), at any frame rate.

### GlobalTransform

- **类型**: `component`
- **签名**: `Component<"GlobalTransform", { readonly world: "array<f32, 16>"; readonly presentation: "array<f32, 16>"; }>`
- **说明**: Scene-owned derived world transform.

### HorizontalMove

- **类型**: `interface`
- **签名**: `interface HorizontalMove { x; z; length }`
- **说明**: A horizontal move in world space.

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `z` | 是 | `number` |
| `length` | 是 | `number` |

### integratePointerLook

- **类型**: `function`
- **签名**: `(yaw: number, pitch: number, movementX: number, movementY: number, limits: PointerLookLimits, out?: OrbitAngles) => OrbitAngles`
- **说明**: Apply a pointer movement to orbit angles; pitch stays inside the limits.

### KeyedSceneCompileContext

- **类型**: `interface`
- **签名**: `interface KeyedSceneCompileContext { resolveSource; resolveAsset; stack; fixedPlans? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolveSource` | 是 | `( source: string \| AssetHandle<'scene'>, parent: AssetHandle<'scene'>, ) => Result<AssetHandle<'sce…` |
| `resolveAsset` | 是 | `(handle: AssetHandle<'scene'>) => Result<SceneAsset, unknown>` |
| `stack` | 是 | `ReadonlySet<number>` |
| `fixedPlans` | 否 | `Map<AssetHandle<'scene'>, CompiledSceneResult>` |

### Mobility

- **类型**: `component`
- **签名**: `Component<"Mobility", { readonly kind: "enum"; }>`
- **说明**: Mobility declaration: `world.spawn({ component: Mobility, data: { kind: MobilityKindValue.static } })`.

### MobilityDiagnostic

- **类型**: `type`
- **签名**: `type MobilityDiagnostic = | { readonly code: 'mobility-invalid-kind'; readonly expected: string; readonly hint: string; readonly detail: MobilityDiagnosticSubject; } | { readonly code: 'mobility-stat…`
- **说明**: One reported Mobility violation; `detail` narrows per `code`.

### MobilityDiagnosticCode

- **类型**: `type`
- **签名**: `type MobilityDiagnosticCode = | 'mobility-invalid-kind' | 'mobility-static-moved' | 'mobility-physics-conflict'`
- **说明**: Non-blocking `Mobility` contract violations.

### MobilityDiagnosticListener

- **类型**: `type`
- **签名**: `type MobilityDiagnosticListener = ( world: World, diagnostic: Readonly<MobilityDiagnostic>, ) => void`

### MobilityDiagnosticSubject

- **类型**: `interface`
- **签名**: `interface MobilityDiagnosticSubject { entity; sceneEntityRef? }`
- **说明**: Entity location shared by every Mobility diagnostic.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `EntityHandle` |
| `sceneEntityRef` | 否 | `SceneEntityRef` |

### MobilityKind

- **类型**: `type`
- **签名**: `type MobilityKind = 'static' | 'stationary' | 'movable'`
- **说明**: Author commitment about whether an entity moves.

### mobilityKindFromU32

- **类型**: `function`
- **签名**: `(value: number) => MobilityKind`
- **说明**: Narrow a stored `Mobility.kind` column value back to its label.

### MobilityKindValue

- **类型**: `const`
- **签名**: `{ readonly static: 0; readonly stationary: 1; readonly movable: 2; }`
- **说明**: Numeric enum values stored in the `Mobility.kind` column; also its schema labels.

### MobilityPhysicsConflictDetail

- **类型**: `interface`
- **签名**: `interface MobilityPhysicsConflictDetail { rigidBodyType }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rigidBodyType` | 是 | `'dynamic' \| 'kinematic'` |

### MobilityViolation

- **类型**: `type`
- **签名**: `type MobilityViolation = MobilityDiagnostic extends infer D ? D extends MobilityDiagnostic ? { readonly code: D['code'] } & Omit<D['detail'], keyof MobilityDiagnosticSubject> : never : never`
- **说明**: Producer-supplied facts for one violation; scene derives entity location and text.

### MorphWeights

- **类型**: `component`
- **签名**: `Component<"MorphWeights", { readonly weights: "array<f32>"; }>`
- **说明**: Per-entity morph weights; length is validated against the mesh target count.

### MountOverride

- **类型**: `interface`
- **签名**: `interface MountOverride { localId; comp; field?; value }`
- **说明**: Runtime-only component update used while expanding a keyed scene.

| 成员 | 必填 | 类型 |
|---|---|---|
| `localId` | 是 | `LocalEntityId` |
| `comp` | 是 | `string` |
| `field` | 否 | `string` |
| `value` | 是 | `unknown` |

### Name

- **类型**: `component`
- **签名**: `Component<"Name", { readonly value: "string"; }>`

### OrbitAngles

- **类型**: `interface`
- **签名**: `interface OrbitAngles { yaw; pitch }`
- **说明**: Camera orbit angles in radians.

| 成员 | 必填 | 类型 |
|---|---|---|
| `yaw` | 是 | `number` |
| `pitch` | 是 | `number` |

### OrbitClearance

- **类型**: `interface`
- **签名**: `interface OrbitClearance { distance; rayStart; wallMargin; minDistance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `distance` | 是 | `number` |
| `rayStart` | 是 | `number` |
| `wallMargin` | 是 | `number` |
| `minDistance` | 是 | `number` |

### orbitClearDistance

- **类型**: `function`
- **签名**: `(cast: (origin: Vec3, direction: Vec3, maxDistance: number) => number | undefined, target: Vec3Like, yaw: number, pitch: number, clearance: OrbitClearance) => number`
- **说明**: How far the orbit can extend from `target` before something blocks the view.

### OrbitFollow

- **类型**: `interface`
- **签名**: `interface OrbitFollow { eye; look; snap }`
- **说明**: A follow camera as two points: `eye`, where the camera is, and `look`, what it aims at.

| 成员 | 必填 | 类型 |
|---|---|---|
| `eye` | 是 | `[number, number, number]` |
| `look` | 是 | `[number, number, number]` |
| `snap` | 是 | `boolean` |

### OrbitFollowTuning

- **类型**: `interface`
- **签名**: `interface OrbitFollowTuning { distance; eyeRate; lookRate }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `distance` | 是 | `number` |
| `eyeRate` | 是 | `number` |
| `lookRate` | 是 | `number` |

### orbitPosition

- **类型**: `function`
- **签名**: `{ (target: Vec3Like, yaw: number, pitch: number, distance: number): [number, number, number]; <T extends number[] | Float32Array>(target: Vec3Like, yaw: number, pitch: number, distance: number, out: …`
- **说明**: The point `distance` behind and above `target` on the orbit.

### PointerLookLimits

- **类型**: `interface`
- **签名**: `interface PointerLookLimits { sensitivity; minPitch; maxPitch }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sensitivity` | 是 | `number` |
| `minPitch` | 是 | `number` |
| `maxPitch` | 是 | `number` |

### projectHierarchy

- **类型**: `function`
- **签名**: `(world: World) => SceneHierarchySnapshot`
- **说明**: Build the only World-local projection of ChildOf parent facts.

### propagateTransforms

- **类型**: `function`
- **签名**: `(world: World) => Result<void, SceneError>`

### PropagateTransforms

- **类型**: `system`
- **签名**: `System<readonly []>`

### PropagateTransformsFixed

- **类型**: `system`
- **签名**: `System<readonly []>`

### readPresentationWorldMatrix

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => ArrayLike<number> | undefined`
- **说明**: Borrowed presentation matrix; consume it before the next World mutation.

### registerPropagateTransforms

- **类型**: `function`
- **签名**: `(world: World, options?: { before?: SystemOrderReference; }) => () => void`

### resetTransformInterpolation

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => void`
- **说明**: Explicit discontinuity: the next sampled pose starts at the new author value.

### resolveSceneEntity

- **类型**: `function`
- **签名**: `(ref: SceneEntityRef, instance: { readonly sceneSourceKey: string; readonly bindings: ReadonlyMap<string, EntityHandle | number>; }) => Result<EntityHandle | number, SceneBindingError>`

### SCENE_COLLECT_PROFILE

- **类型**: `const`
- **签名**: `SceneCollectProfile`

### sceneAssetContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<SceneAsset, "scene">`

### SceneAssetResolver

- **类型**: `type`
- **签名**: `type SceneAssetResolver = ( source: number | string, parent: AssetHandle<'scene'>, ) => Result<AssetHandle<'scene'>, unknown>`

### SceneBindingError

- **类型**: `type`
- **签名**: `type SceneBindingError = { readonly code: 'scene-binding-missing' | 'scene-binding-wrong-instance'; readonly expected: string; readonly hint: string; readonly detail: { readonly sceneSourceKey: strin…`

### SceneCollectProfile

- **类型**: `interface`
- **签名**: `interface SceneCollectProfile { includeComponent; includeField }`
- **说明**: Immutable Scene collection policy shared by runtime collectors.

| 成员 | 必填 | 类型 |
|---|---|---|
| `includeComponent` | 是 | `(componentName: string, transient: boolean) => boolean` |
| `includeField` | 是 | `(componentName: string, fieldName: string, transient: boolean) => boolean` |

### SceneComponentSchemaResolver

- **类型**: `type`
- **签名**: `type SceneComponentSchemaResolver = ( componentName: string, ) => Readonly<Record<string, string>> | undefined`

### sceneEntity

- **类型**: `function`
- **签名**: `(sceneSourceKey: string, address: SceneEntityAddress) => SceneEntityRef`

### sceneEntityAddressKey

- **类型**: `function`
- **签名**: `(address: SceneEntityAddress) => string`
- **说明**: Stable map key shared by direct and nested SceneEntityRef addresses.

### SceneEntityRef

- **类型**: `interface`
- **签名**: `interface SceneEntityRef { sceneSourceKey; address }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneSourceKey` | 是 | `string` |
| `address` | 是 | `SceneEntityAddress` |

### SceneError

- **类型**: `class`
- **签名**: `class SceneError`

### SceneErrorCode

- **类型**: `type`
- **签名**: `type SceneErrorCode = 'hierarchy-broken' | 'hierarchy-cycle' | 'tween-binding-invalid'`

### SceneExternalizationError

- **类型**: `interface`
- **签名**: `interface SceneExternalizationError { field; value }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 是 | `string` |
| `value` | 是 | `unknown` |

### sceneFieldWritable

- **类型**: `function`
- **签名**: `(component: Component | undefined, field: string) => boolean`
- **说明**: The same schema predicate serves declaration discovery and the actual write.

### SceneFieldWriteError

- **类型**: `interface`
- **签名**: `interface SceneFieldWriteError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'scene-field-not-writable'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly component: string; readonly field: string }` |

### SceneHierarchyDiagnostic

- **类型**: `interface`
- **签名**: `interface SceneHierarchyDiagnostic { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `SceneErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `SceneErrorDetail` |

### SceneHierarchySnapshot

- **类型**: `interface`
- **签名**: `interface SceneHierarchySnapshot { parentOf; diagnostics; getParent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parentOf` | 是 | `ReadonlyMap<EntityHandle, EntityHandle>` |
| `diagnostics` | 是 | `readonly SceneHierarchyDiagnostic[]` |
| `getParent` | 是 | `(entity: EntityHandle) => EntityHandle \| undefined` |

### SceneInstanceErrorCode

- **类型**: `type`
- **签名**: `type SceneInstanceErrorCode = 'component-not-defined' | 'scene-override-type-mismatch'`
- **说明**: Scene-instantiation failures owned by the scene package.

### SceneInstanceMount

- **类型**: `interface`
- **签名**: `interface SceneInstanceMount { localId; source; memberFirst; memberCount; parent?; components?; overrides?; publicationFence? }`
- **说明**: Numeric SceneInstance projection; never part of SceneAsset authoring/wire data.

| 成员 | 必填 | 类型 |
|---|---|---|
| `localId` | 是 | `LocalEntityId` |
| `source` | 是 | `number \| string` |
| `memberFirst` | 是 | `LocalEntityId` |
| `memberCount` | 是 | `number` |
| `parent` | 否 | `LocalEntityId` |
| `components` | 否 | `Partial<ComponentValuesMap>` |
| `overrides` | 否 | `readonly MountOverride[]` |
| `publicationFence` | 否 | `ScenePublicationFence` |

### SceneInstanceOverrideRecord

- **类型**: `interface`
- **签名**: `interface SceneInstanceOverrideRecord { comp; field?; value }`
- **说明**: Per-component, per-field override record carried in `SceneInstanceState`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `comp` | 是 | `string` |
| `field` | 否 | `string` |
| `value` | 是 | `unknown` |

### SceneInstanceState

- **类型**: `interface`
- **签名**: `interface SceneInstanceState { source; sourceContent; sceneSourceKey?; keyByLocalId; instanceKey?; bindings; entityAddresses; entityToLocalId, … (+6) }`
- **说明**: Dynamic state payload for one SceneInstance — held in the World's UniqueRefStore behind a `unique<SceneInstanceState>` slot on the synthetic root entity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `AssetHandle<'scene'>` |
| `sourceContent` | 是 | `SceneAsset` |
| `sceneSourceKey` | 否 | `string` |
| `keyByLocalId` | 是 | `Map<number, string>` |
| `instanceKey` | 否 | `string` |
| `bindings` | 是 | `Map<string, EntityHandle>` |
| `entityAddresses` | 是 | `ReadonlyMap<EntityHandle, SceneEntityAddress>` |
| `entityToLocalId` | 是 | `Map<EntityHandle, LocalEntityId>` |
| `detachedLocalIds` | 是 | `Set<LocalEntityId>` |
| `overrides` | 是 | `Map<LocalEntityId, Map<string, SceneInstanceOverrideRecord>>` |
| `rootEntities` | 是 | `EntityHandle[]` |
| `mountRoots` | 是 | `EntityHandle[]` |
| `totalSlots` | 是 | `number` |
| `mountTimeOverrides` | 是 | `readonly MountOverride[]` |

### SceneInstantiateFlatOk

- **类型**: `type`
- **签名**: `type SceneInstantiateFlatOk = { readonly roots: EntityHandle[]; readonly mountEntities: EntityHandle[]; }`
- **说明**: Success value of `worldInstantiateSceneFlat` — the "edit the scene itself" primitive.

### SceneInstantiateOk

- **类型**: `type`
- **签名**: `type SceneInstantiateOk = { readonly root: EntityHandle; }`
- **说明**: Success value of `worldInstantiateScene`.

### SceneMembersSpawn

- **类型**: `interface`
- **签名**: `interface SceneMembersSpawn { mapping; entityToLocalId; rootEntities; mountEntitiesNeedingRootParent; mountEntities; mountInstances; totalSlots }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mapping` | 是 | `Uint32Array` |
| `entityToLocalId` | 是 | `Map<EntityHandle, LocalEntityId>` |
| `rootEntities` | 是 | `EntityHandle[]` |
| `mountEntitiesNeedingRootParent` | 是 | `EntityHandle[]` |
| `mountEntities` | 是 | `EntityHandle[]` |
| `mountInstances` | 是 | `readonly { readonly mount: SceneInstanceMount; readonly root: EntityHandle; readonly mapping: Uint3…` |
| `totalSlots` | 是 | `number` |

### scenePlugin

- **类型**: `function`
- **签名**: `() => Plugin`

### setTransformLookAt

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, eye: Vec3Like, target: Vec3Like, up?: Vec3Like) => Result<boolean, EcsError>`
- **说明**: Place `entity` at `eye` and aim its -Z at `target` (three.js `position.copy` + `lookAt`).

### stepOrbitFollow

- **类型**: `function`
- **签名**: `(follow: OrbitFollow, target: Vec3Like, yaw: number, pitch: number, clearDistance: number, deltaSeconds: number, tuning: OrbitFollowTuning) => void`
- **说明**: Ease `eye` toward the orbit point and `look` toward `target`.

### subscribeMobilityDiagnostics

- **类型**: `function`
- **签名**: `(listener: MobilityDiagnosticListener) => () => void`
- **说明**: Observe Mobility violations.

### Timer

- **类型**: `component`
- **签名**: `Component<"Timer", { readonly seconds: "f32"; readonly elapsed: "f32"; readonly mode: "enum"; readonly clock: "enum"; readonly paused: "bool"; readonly onFinish: "enum"; readonly finishedCount: "u32"…`
- **说明**: Countdown on the World clock: a cooldown or delay on a gameplay entity, or a lifetime with `onFinish: TimerFinish.despawn`.

### TimerClock

- **类型**: `const`
- **签名**: `{ readonly update: 0; readonly fixed: 1; readonly unscaled: 2; }`
- **说明**: Which World clock advances the timer.

### TimerFinish

- **类型**: `const`
- **签名**: `{ readonly keep: 0; readonly despawn: 1; }`
- **说明**: `despawn` removes the timer's entity when a `once` timer completes.

### timerFinished

- **类型**: `function`
- **签名**: `(timer: { readonly seconds: number; readonly elapsed: number; }) => boolean`
- **说明**: True once a `once` timer has reached `seconds`; a `repeat` timer never rests here.

### TimerFixedSet

- **类型**: `system`
- **签名**: `SystemSet`
- **说明**: The `FixedUpdate` counterpart of {@link TimerSet}, for `TimerClock.fixed` rows.

### timerFraction

- **类型**: `function`
- **签名**: `(timer: { readonly seconds: number; readonly elapsed: number; }) => number`
- **说明**: Progress in [0, 1].

### TimerMode

- **类型**: `const`
- **签名**: `{ readonly once: 0; readonly repeat: 1; }`
- **说明**: `once` stops at `seconds`; `repeat` wraps and keeps counting.

### TimerSet

- **类型**: `system`
- **签名**: `SystemSet`
- **说明**: Order a reader `after: [TimerSet]` to see this frame's `finishedCount` and tween writes.

### Transform

- **类型**: `component`
- **签名**: `Component<"Transform", { readonly pos: "array<f32, 3>"; readonly quat: "array<f32, 4>"; readonly scale: "array<f32, 3>"; }>`
- **说明**: Authored local position, rotation and scale columns.

### TransformFixedSet

- **类型**: `system`
- **签名**: `SystemSet`

### TransformInterpolation

- **类型**: `component`
- **签名**: `Component<"TransformInterpolation", {}>`
- **说明**: Fixed-step local TRS whose presentation is sampled between the last two ticks.

### TransformSet

- **类型**: `system`
- **签名**: `SystemSet`

### TransformTreeChanged

- **类型**: `component`
- **签名**: `Component<"TransformTreeChanged", {}>`
- **说明**: Marker flagged changed on a changed Transform's tree, from the entity up to its root.

### Tween

- **类型**: `component`
- **签名**: `Component<"Tween", { readonly target: "entity"; readonly component: "string"; readonly field: "string"; readonly from: "array<f32, 4>"; readonly to: "array<f32, 4>"; readonly ease: "enum"; readonly m…`
- **说明**: Writes `lerp(from, to, ease(progress))` to one float field each step.

### TweenEase

- **类型**: `const`
- **签名**: `{ readonly linear: 0; readonly quadIn: 1; readonly quadOut: 2; readonly quadInOut: 3; readonly cubicIn: 4; readonly cubicOut: 5; readonly cubicInOut: 6; readonly sineInOut: 7; readonly expoOut: 8; re…`
- **说明**: Names accepted by `Tween.ease`; each maps to the same-named `easing` function.

### TweenMode

- **类型**: `const`
- **签名**: `{ readonly forward: 0; readonly pingPong: 1; }`
- **说明**: `pingPong` runs from, to and back to from within one timer period.

### validateWorldAsset

- **类型**: `function`
- **签名**: `(input: unknown) => Result<WorldAsset, WorldAssetInvalid>`
- **说明**: Checks a decoded value against the cooked-world contract; streaming trusts the result.

### WaterBodyInstance

- **类型**: `component`
- **签名**: `Component<"WaterBodyInstance", { readonly body: "asset<water-body>"; }>`
- **说明**: Scene bindings keep stable asset identity; all vector fields use m/Y-up.

### WaterContactProbeSet

- **类型**: `component`
- **签名**: `Component<"WaterContactProbeSet", { readonly body: "entity"; readonly enabled: "bool"; readonly centersM: "array<f32>"; readonly radiiM: "array<f32>"; readonly contactCoverage: "f32"; }>`
- **说明**: Visual-only sphere contacts, independent of force-producing buoyancy pontoons.

### WaterDispersiveMotion

- **类型**: `const`
- **签名**: `{ readonly fullDisplacement: 0; readonly surfaceTransport: 1; }`
- **说明**: Explicit participation in authored shallow rigid-mesh fields.

### WaterExclusionMode

- **类型**: `const`
- **签名**: `{ readonly addListedBodiesToExclusion: 0; readonly removeListedBodiesFromExclusion: 1; }`

### WaterExclusionVolume

- **类型**: `component`
- **签名**: `Component<"WaterExclusionVolume", { readonly mode: "enum"; readonly waterBodies: "array<entity>"; readonly centerM: "array<f32, 3>"; readonly halfExtentsM: "array<f32, 3>"; }>`

### WaterFluidImpulseStream

- **类型**: `component`
- **签名**: `Component<"WaterFluidImpulseStream", { readonly sequence: "u32"; readonly rows: "array<f32>"; }>`
- **说明**: Engine-owned: the most recent impulses gameplay gave a `WaterFluidSimulation` whose fluid is stepped in another World.

### WaterFluidSimulation

- **类型**: `component`
- **签名**: `Component<"WaterFluidSimulation", { readonly recipe: "asset<water-simulation-recipe>"; readonly body: "entity"; readonly waveFoamCenterM: "array<f32, 3>"; readonly enabled: "bool"; readonly resetRevi…`
- **说明**: The entity transform supplies the axis-aligned moving world-space grid center.

### WaterInfoOutputGenerations

- **类型**: `resource`
- **签名**: `Resource<(bodyEntity: number) => number | undefined>`
- **说明**: Engine-owned: the WaterInfo output generation a World's water install last accepted for a body entity.

### WaterPontoonSet

- **类型**: `component`
- **签名**: `Component<"WaterPontoonSet", { readonly configurationVersion: "u32"; readonly enabled: "bool"; readonly useAsyncPath: "bool"; readonly anchorMode: "enum"; readonly anchorsM: "array<f32>"; readonly so…`

### WaterShallowCollider

- **类型**: `component`
- **签名**: `Component<"WaterShallowCollider", { readonly enabled: "bool"; readonly dispersiveMotion: "enum"; }>`

### WaterTerrainProvider

- **类型**: `component`
- **签名**: `Component<"WaterTerrainProvider", { readonly terrain: "asset<terrain>"; }>`

### WaterZoneInstance

- **类型**: `component`
- **签名**: `Component<"WaterZoneInstance", { readonly zone: "asset<water-zone>"; }>`

### worldApplyMountOverride

- **类型**: `function`
- **签名**: `(world: World, member: EntityHandle, ov: MountOverride) => Result<void, EcsError>`

### worldAssetContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<WorldAsset, "world">`

### WorldAssetInvalid

- **类型**: `interface`
- **签名**: `interface WorldAssetInvalid { expected; hint; path }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `path` | 是 | `string` |

### worldDespawnDescendants

- **类型**: `function`
- **签名**: `(world: World, root: EntityHandle, opts?: { keepDetached?: boolean; }) => Result<number, EcsError>`
- **说明**: Despawn every descendant of `root` reachable through Children mirror / SceneInstance.mapping.

### worldDespawnScene

- **类型**: `function`
- **签名**: `(world: World, root: EntityHandle, opts?: { keepDetached?: boolean; }) => Result<number, EcsError>`
- **说明**: Despawn a SceneInstance root + all its members.

### worldDetachSceneMember

- **类型**: `function`
- **签名**: `(world: World, root: EntityHandle, member: EntityHandle) => Result<void, EcsError>`
- **说明**: Mark a member entity detached.

### worldGetSceneAssetForInstance

- **类型**: `function`
- **签名**: `(world: World, root: EntityHandle) => Result<AssetHandle<"scene">, EcsError>`
- **说明**: Get the SceneAsset handle a SceneInstance root was instantiated from.

### worldGetSceneInstanceState

- **类型**: `function`
- **签名**: `(world: World, root: EntityHandle) => Result<SceneInstanceState, EcsError>`
- **说明**: Public sugar — get the SceneInstanceState (Map / Set view) for `root`.

### worldInstantiateScene

- **类型**: `function`
- **签名**: `(world: World, handle: AssetHandle<"scene">, parent?: EntityHandle, sceneSourceKey?: string) => Result<SceneInstantiateOk, EcsError>`
- **说明**: Materialise a SceneAsset (and any nested SceneAsset references via `mounts[]`) into live entities.

### worldInstantiateSceneFlat

- **类型**: `function`
- **签名**: `(world: World, handle: AssetHandle<"scene">) => Result<SceneInstantiateFlatOk, EcsError>`
- **说明**: Materialise a SceneAsset FLAT — the "edit the scene itself" primitive.

### worldReattachSceneMember

- **类型**: `function`
- **签名**: `(world: World, root: EntityHandle, member: EntityHandle) => Result<void, EcsError>`
- **说明**: Clear a detached mark.

### worldRemoveSceneOverride

- **类型**: `function`
- **签名**: `<S extends ComponentSchema>(world: World, root: EntityHandle, member: EntityHandle, component: Component<string, S>, field: keyof ShapeOf<S> & string) => Result<void, EcsError>`
- **说明**: Drop a runtime override (and any mount-time override for the same (member, comp, field) triple); roll the live column value back to the source SceneAsset's layer-1 explicit value (M2 v1 — M3+ widens t

### worldResolveSceneAsset

- **类型**: `function`
- **签名**: `(world: World, handle: AssetHandle<"scene">) => Result<SceneAsset, EcsError>`
- **说明**: Resolve through the runtime asset owner, with optional schema/GUID preparation.

### worldResolveSceneEntity

- **类型**: `function`
- **签名**: `(world: World, root: EntityHandle, ref: SceneEntityRef) => Result<EntityHandle, EcsError>`
- **说明**: Resolve a generated SceneEntityRef against one concrete SceneInstance.

### worldSceneEntityAddressOf

- **类型**: `function`
- **签名**: `(world: World, root: EntityHandle, entity: EntityHandle) => SceneEntityRef | undefined`
- **说明**: A reverse lookup in one known instance.

### worldSetSceneAssetResolver

- **类型**: `function`
- **签名**: `(world: World, resolver: SceneAssetResolver, content?: SceneContentLender) => void`

### worldSetSceneOverride

- **类型**: `function`
- **签名**: `<S extends ComponentSchema>(world: World, root: EntityHandle, member: EntityHandle, component: Component<string, S>, field: keyof ShapeOf<S> & string, value: unknown) => Result<void, EcsError>`
- **说明**: Write a runtime override to a member entity belonging to `root`.

### worldWriteSceneField

- **类型**: `function`
- **签名**: `(world: World, root: EntityHandle, ref: SceneEntityRef, componentName: string, field: string, value: unknown) => Result<void, SceneFieldWriteError | EcsError>`
- **说明**: An explicit instance-local write, with the normal World validation and change evidence.
