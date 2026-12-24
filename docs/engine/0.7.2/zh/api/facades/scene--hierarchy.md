# @forgeax/engine/scene/hierarchy

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 42 个导出

Scene identity, hierarchy, and world transform propagation.

```ts
import { ... } from '@forgeax/engine/scene/hierarchy';
```

## 导出符号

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

### ComponentNotDefinedError

- **类型**: `class`
- **签名**: `class ComponentNotDefinedError`
- **说明**: A serialized component name is absent from the supplied component catalog.

### CORE_SCENE_COMPONENTS

- **类型**: `const`
- **签名**: `readonly Component<string, ComponentSchema>[]`

### emitMobilityDiagnostic

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, violation: MobilityViolation) => boolean`
- **说明**: Report one Mobility violation found by its detecting owner.

### Flesh

- **类型**: `component`
- **签名**: `Component<"Flesh", { readonly asset: "asset<flesh>"; readonly poseRevision: "u32"; readonly sequence: "u32"; readonly positions: "array<f32>"; }>`
- **说明**: Shared mesh-local control pose channel for tetrahedral volume (flesh) deformation.

### GlobalTransform

- **类型**: `component`
- **签名**: `Component<"GlobalTransform", { readonly world: "array<f32, 16>"; readonly presentation: "array<f32, 16>"; }>`
- **说明**: Scene-owned derived world transform.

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

### Name

- **类型**: `component`
- **签名**: `Component<"Name", { readonly value: "string"; }>`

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

### registerCoreSceneComponents

- **类型**: `function`
- **签名**: `(world: World) => () => void`

### registerPropagateTransforms

- **类型**: `function`
- **签名**: `(world: World, options?: { before?: SystemOrderReference; }) => () => void`

### resetTransformInterpolation

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => void`
- **说明**: Explicit discontinuity: the next sampled pose starts at the new author value.

### SceneError

- **类型**: `class`
- **签名**: `class SceneError`

### SceneErrorCode

- **类型**: `type`
- **签名**: `type SceneErrorCode = 'hierarchy-broken' | 'hierarchy-cycle' | 'tween-binding-invalid'`

### SceneHierarchyDiagnostic

- **类型**: `interface`
- **签名**: `interface SceneHierarchyDiagnostic { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `SceneErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `SceneErrorDetail` |

### sceneHierarchyPlugin

- **类型**: `function`
- **签名**: `() => Plugin`
- **说明**: Core scene hierarchy and transform propagation plugin without water-domain component registration.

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

### setTransformLookAt

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, eye: Vec3Like, target: Vec3Like, up?: Vec3Like) => Result<boolean, EcsError>`
- **说明**: Place `entity` at `eye` and aim its -Z at `target` (three.js `position.copy` + `lookAt`).

### subscribeMobilityDiagnostics

- **类型**: `function`
- **签名**: `(listener: MobilityDiagnosticListener) => () => void`
- **说明**: Observe Mobility violations.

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
