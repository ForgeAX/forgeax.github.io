# @forgeax/engine/scene/hierarchy

> ForgeAX Engine 0.7.2 · Tier: `game` · 42 exports

Scene identity, hierarchy, and world transform propagation.

```ts
import { ... } from '@forgeax/engine/scene/hierarchy';
```

## Exports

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

### ComponentNotDefinedError

- **Kind**: `class`
- **Signature**: `class ComponentNotDefinedError`
- **Summary**: A serialized component name is absent from the supplied component catalog.

### CORE_SCENE_COMPONENTS

- **Kind**: `const`
- **Signature**: `readonly Component<string, ComponentSchema>[]`

### emitMobilityDiagnostic

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, violation: MobilityViolation) => boolean`
- **Summary**: Report one Mobility violation found by its detecting owner.

### Flesh

- **Kind**: `component`
- **Signature**: `Component<"Flesh", { readonly asset: "asset<flesh>"; readonly poseRevision: "u32"; readonly sequence: "u32"; readonly positions: "array<f32>"; }>`
- **Summary**: Shared mesh-local control pose channel for tetrahedral volume (flesh) deformation.

### GlobalTransform

- **Kind**: `component`
- **Signature**: `Component<"GlobalTransform", { readonly world: "array<f32, 16>"; readonly presentation: "array<f32, 16>"; }>`
- **Summary**: Scene-owned derived world transform.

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

### registerCoreSceneComponents

- **Kind**: `function`
- **Signature**: `(world: World) => () => void`

### registerPropagateTransforms

- **Kind**: `function`
- **Signature**: `(world: World, options?: { before?: SystemOrderReference; }) => () => void`

### resetTransformInterpolation

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => void`
- **Summary**: Explicit discontinuity: the next sampled pose starts at the new author value.

### SceneError

- **Kind**: `class`
- **Signature**: `class SceneError`

### SceneErrorCode

- **Kind**: `type`
- **Signature**: `type SceneErrorCode = 'hierarchy-broken' | 'hierarchy-cycle' | 'tween-binding-invalid'`

### SceneHierarchyDiagnostic

- **Kind**: `interface`
- **Signature**: `interface SceneHierarchyDiagnostic { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `SceneErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `SceneErrorDetail` |

### sceneHierarchyPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`
- **Summary**: Core scene hierarchy and transform propagation plugin without water-domain component registration.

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
