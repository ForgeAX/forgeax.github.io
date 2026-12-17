# @forgeax/engine/physics

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 188 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/physics';
```

## 导出符号

### addCollisionPair

- **类型**: `function`
- **签名**: `(pairs: Pairs, a: number, b: number) => boolean`
- **说明**: Add both directions once; backends own retirement and empty writeback rows.

### applyJointDrive

- **类型**: `function`
- **签名**: `(joint: { configureMotorPosition(target: number, stiffness: number, damping: number): void; configureMotorVelocity(target: number, factor: number): void; setMotorMaxForce?(maxForce: number): void; },…`
- **说明**: Apply or remove the motor of a native Rapier hinge or slider.

### BodyMotion

- **类型**: `interface`
- **签名**: `interface BodyMotion { position; rotation; linearVelocity; angularVelocity; sleeping }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `PhysicsVector` |
| `rotation` | 是 | `PhysicsQuaternion` |
| `linearVelocity` | 是 | `PhysicsVector` |
| `angularVelocity` | 是 | `PhysicsVector` |
| `sleeping` | 是 | `boolean` |

### CharacterController

- **类型**: `component`
- **签名**: `Component<"CharacterController", { readonly offset: "f32"; readonly maxSlopeClimbDeg: "f32"; readonly minSlopeSlideDeg: "f32"; readonly autoStepMaxHeight: "f32"; readonly autoStepMinWidth: "f32"; rea…`
- **说明**: ECS Component: kinematic character controller tuning + output state.

### CharacterControllerData

- **类型**: `type`
- **签名**: `type CharacterControllerData = ShapeOf<SchemaOf<typeof CharacterController>>`
- **说明**: Read-side row of {@link CharacterController}; both Rapier adapters apply the same tuning.

### CharacterMotor

- **类型**: `component`
- **签名**: `Component<"CharacterMotor", { readonly gravity: "f32"; readonly jumpSpeed: "f32"; readonly coyoteSeconds: "f32"; readonly verticalVelocity: "f32"; readonly airSeconds: "f32"; readonly velocityX: "f32…`
- **说明**: Tuning and engine-written state of `stepCharacterMotor`.

### CharacterMotorIntent

- **类型**: `interface`
- **签名**: `interface CharacterMotorIntent { velocityX; velocityZ; jump }`
- **说明**: What the game wants this fixed step.

| 成员 | 必填 | 类型 |
|---|---|---|
| `velocityX` | 是 | `number` |
| `velocityZ` | 是 | `number` |
| `jump` | 是 | `boolean` |

### CharacterSynchronization

- **类型**: `interface`
- **签名**: `interface CharacterSynchronization { position; grounded }`
- **说明**: Synchronous 3D character handoff; gravity and stance decisions remain game-owned.

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `Vec3` |
| `grounded` | 是 | `boolean` |

### cloneDerivedPhysicsInput

- **类型**: `function`
- **签名**: `(input: DerivedPhysicsCandidateInput) => Result<DerivedPhysicsCandidateInput, DerivedPhysicsError>`
- **说明**: Snapshot an input without retaining caller-owned typed-array references.

### ClosestPointHit

- **类型**: `interface`
- **签名**: `interface ClosestPointHit { entity; point; distance; inside }`
- **说明**: Nearest surface to a point.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `point` | 是 | `Vec3` |
| `distance` | 是 | `number` |
| `inside` | 是 | `boolean` |

### Collider

- **类型**: `component`
- **签名**: `Component<"Collider", { readonly shape: "enum"; readonly mesh: "asset<mesh>"; readonly halfExtents: "array<f32, 3>"; readonly radius: "f32"; readonly halfHeight: "f32"; readonly friction: "f32"; read…`
- **说明**: ECS Component: collision geometry.

### ColliderData

- **类型**: `type`
- **签名**: `type ColliderData = ShapeOf<SchemaOf<typeof Collider>>`
- **说明**: Read-side row of {@link Collider}; `halfExtents` is a zero-copy view into World storage.

### ColliderShape

- **类型**: `type`
- **签名**: `type ColliderShape = keyof typeof ColliderShapeValue`
- **说明**: Collider shape discriminant — 3 AI-friendly shape names.

### colliderShapeFromF32

- **类型**: `function`
- **签名**: `(n: number) => ColliderShape`

### ColliderShapeValue

- **类型**: `const`
- **签名**: `{ readonly cuboid: 0; readonly sphere: 1; readonly capsule: 2; readonly cylinder: 3; readonly cone: 4; readonly convexHull: 5; readonly trimesh: 6; }`

### ColliderSnapshot

- **类型**: `type`
- **签名**: `type ColliderSnapshot = Readonly<Omit<ColliderData, 'halfExtents'>> & { readonly halfExtents: PhysicsVector; }`
- **说明**: Owned copy of a {@link Collider} row that a physics backend may retain across frames.

### CollidingEntities

- **类型**: `component`
- **签名**: `Component<"CollidingEntities", { readonly entities: "array<entity>"; }>`
- **说明**: ECS Component: set of entities currently colliding with the holder entity.

### CollisionEventRecord

- **类型**: `interface`
- **签名**: `interface CollisionEventRecord { type; entityA; entityB; sequence }`
- **说明**: One change of the touching state of two entities' colliders, produced by a fixed step.

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'started' \| 'stopped'` |
| `entityA` | 是 | `number` |
| `entityB` | 是 | `number` |
| `sequence` | 是 | `number` |

### collisionLayers

- **类型**: `function`
- **签名**: `<const Name extends string>(names: readonly Name[]) => { names: readonly Name[]; groups(memberOf: Name | readonly Name[], collidesWith?: readonly Name[] | "all"): number; query(layers: readonly Name[…`
- **说明**: Named collision layers in place of raw bit masks.

### ConvexCompoundShapeInput

- **类型**: `interface`
- **签名**: `interface ConvexCompoundShapeInput { kind; pieces }`
- **说明**: One logical shape composed of convex point sets in its local frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'convex-compound'` |
| `pieces` | 是 | `readonly Float32Array[]` |

### createTerrainHeightfieldSync

- **类型**: `function`
- **签名**: `(world: World, owner: TerrainColliderOwner) => () => void`
- **说明**: Lifecycle/pose work is driven only by the existing ECS mutation projection.

### definePhysicsPlugin

- **类型**: `function`
- **签名**: `<T extends PhysicsWorld | PhysicsWorld2D>(backend: PhysicsPluginBackend<T>) => Plugin.Object<PhysicsOptions | undefined>`
- **说明**: Share native lifetime and failure handling after the caller statically selects a backend.

### Deformable

- **类型**: `component`
- **签名**: `Component<"Deformable", { readonly enabled: "bool"; readonly useAssetPins: "bool"; readonly gravityScale: "f32"; readonly volumeFactor: "f32"; readonly stiffnessScale: "f32"; readonly dampingScale: "…`
- **说明**: ECS Component: opt a `Cloth` or `Flesh` entity into soft-body physics simulation.

### DeformableData

- **类型**: `type`
- **签名**: `type DeformableData = ShapeOf<SchemaOf<typeof Deformable>>`
- **说明**: Read-side row of {@link Deformable}.

### DeformableError

- **类型**: `type`
- **签名**: `type DeformableError = | { readonly code: 'deformable-conflict'; readonly entity: number; readonly with: 'RigidBody' | 'Cloth+Flesh'; } | { readonly code: 'deformable-asset-unavailable'; readonly ent…`
- **说明**: Why an enabled `Deformable` entity is not being simulated.

### DeformableErrorCode

- **类型**: `type`
- **签名**: `type DeformableErrorCode = DeformableError['code']`

### DeformableStatus

- **类型**: `type`
- **签名**: `type DeformableStatus = | { readonly state: 'simulating' } | { readonly state: 'failed'; readonly error: DeformableError }`
- **说明**: Per-entity outcome of the last physics sync.

### DERIVED_PHYSICS_LIMITS

- **类型**: `const`
- **签名**: `Readonly<{ maxCandidates: 32; maxBatchCandidates: 4096; maxShapesPerCandidate: 64; maxConvexPiecesPerCandidate: 65536; maxHeightfieldSamples: 262144; maxCandidateBytes: number; }>`
- **说明**: Bounded derived-physics preparation envelope.

### DerivedPhysicsAdmissionGuard

- **类型**: `type`
- **签名**: `type DerivedPhysicsAdmissionGuard = ( states: readonly DerivedPhysicsAdmissionState[], ) => boolean`
- **说明**: Must be synchronous and read-only.

### DerivedPhysicsAdmissionState

- **类型**: `interface`
- **签名**: `interface DerivedPhysicsAdmissionState { entity; candidateId; generation; source; bodyType; position; rotation; linearVelocity, … (+2) }`
- **说明**: Detached current Native state, sampled before any member of this batch mutates.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `candidateId` | 是 | `string` |
| `generation` | 是 | `number` |
| `source` | 是 | `Readonly<{ sourceKey: string; revision: number }> \| undefined` |
| `bodyType` | 是 | `RigidBodyType` |
| `position` | 是 | `PhysicsVector` |
| `rotation` | 是 | `PhysicsQuaternion` |
| `linearVelocity` | 是 | `PhysicsVector` |
| `angularVelocity` | 是 | `PhysicsVector` |
| `sleeping` | 是 | `boolean` |

### DerivedPhysicsCandidate

- **类型**: `interface`
- **签名**: `interface DerivedPhysicsCandidate { candidateId; generation; owner; input; state }`
- **说明**: Opaque-enough prepared candidate.

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateId` | 是 | `string` |
| `generation` | 是 | `number` |
| `owner` | 是 | `object` |
| `input` | 是 | `Readonly<DerivedPhysicsCandidateInput>` |
| `state` | 是 | `DerivedPhysicsCandidateState` |

### DerivedPhysicsCandidateInput

- **类型**: `interface`
- **签名**: `interface DerivedPhysicsCandidateInput { entity; revision; sourceKey; inputDigest?; shapes; bodyType?; massProperties?; velocityPolicy?, … (+3) }`
- **说明**: All data needed to prepare one body's derived shape replacement.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `revision` | 是 | `number` |
| `sourceKey` | 是 | `string` |
| `inputDigest` | 否 | `string` |
| `shapes` | 是 | `readonly DerivedShapeInput[]` |
| `bodyType` | 否 | `RigidBodyType` |
| `massProperties` | 否 | `PhysicsMassProperties` |
| `velocityPolicy` | 否 | `PhysicsVelocityPolicy` |
| `motion` | 否 | `DerivedPhysicsMotion` |
| `sourceTransform` | 否 | `DerivedPhysicsSourceTransform` |
| `worldIdentity` | 否 | `object` |

### DerivedPhysicsCandidateState

- **类型**: `type`
- **签名**: `type DerivedPhysicsCandidateState = | 'ready' | 'queued' | 'published' | 'cancelled' | 'invalidated' | 'failed'`
- **说明**: Candidate lifecycle visible to a consumer.

### DerivedPhysicsCollisionReceipt

- **类型**: `interface`
- **签名**: `interface DerivedPhysicsCollisionReceipt { publication; sourceKey; sourceTransform?; shapes }`
- **说明**: Detached accepted collider geometry tied to the exact current publication.

| 成员 | 必填 | 类型 |
|---|---|---|
| `publication` | 是 | `DerivedPhysicsPublication` |
| `sourceKey` | 是 | `string` |
| `sourceTransform` | 否 | `DerivedPhysicsSourceTransform` |
| `shapes` | 是 | `readonly ( \| (CollisionReceiptShapeBase & Readonly<{ readonly kind: 'convex-compound'; readonly pie…` |

### DerivedPhysicsError

- **类型**: `class`
- **签名**: `class DerivedPhysicsError { failure(), from(), fail() }`
- **说明**: Closed, structured failure for the public derived-physics surface.

### DerivedPhysicsErrorCode

- **类型**: `type`
- **签名**: `type DerivedPhysicsErrorCode = keyof typeof DERIVED_PHYSICS_ERROR_DEFAULTS`

### DerivedPhysicsErrorDetail

- **类型**: `interface`
- **签名**: `interface DerivedPhysicsErrorDetail { code; entity?; candidateId?; shapeId?; expected?; actual?; reason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `DerivedPhysicsErrorCode` |
| `entity` | 否 | `number` |
| `candidateId` | 否 | `string` |
| `shapeId` | 否 | `string` |
| `expected` | 否 | `string` |
| `actual` | 否 | `unknown` |
| `reason` | 否 | `string` |

### DerivedPhysicsFailure

- **类型**: `interface`
- **签名**: `interface DerivedPhysicsFailure { candidateId; entity; revision; fixedStep; error; recovery }`
- **说明**: Structured admission failure that leaves the prior publication queryable.

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateId` | 是 | `string` |
| `entity` | 是 | `number` |
| `revision` | 是 | `number` |
| `fixedStep` | 是 | `number` |
| `error` | 是 | `DerivedPhysicsError` |
| `recovery` | 是 | `'old-state-retained' \| 'rebuild-required'` |

### DerivedPhysicsMotion

- **类型**: `interface`
- **签名**: `interface DerivedPhysicsMotion { centerOfMass; linearVelocity; angularVelocity; rotation? }`
- **说明**: Consumer-visible movement state for one committed derived body.

| 成员 | 必填 | 类型 |
|---|---|---|
| `centerOfMass` | 是 | `PhysicsVector` |
| `linearVelocity` | 是 | `PhysicsVector` |
| `angularVelocity` | 是 | `PhysicsVector` |
| `rotation` | 否 | `PhysicsQuaternion` |

### DerivedPhysicsPublication

- **类型**: `interface`
- **签名**: `interface DerivedPhysicsPublication { candidateId; entity; revision; fixedStep; shapeIds; generation; inputDigest }`
- **说明**: Stable receipt emitted when a candidate becomes the committed shape set.

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateId` | 是 | `string` |
| `entity` | 是 | `number` |
| `revision` | 是 | `number` |
| `fixedStep` | 是 | `number` |
| `shapeIds` | 是 | `readonly string[]` |
| `generation` | 是 | `number` |
| `inputDigest` | 是 | `string` |

### DerivedPhysicsSourceTransform

- **类型**: `interface`
- **签名**: `interface DerivedPhysicsSourceTransform { sceneMatrix }`
- **说明**: Complete source-owned affine transform for a static derived body.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneMatrix` | 是 | `readonly number[]` |

### DerivedShapeInput

- **类型**: `type`
- **签名**: `type DerivedShapeInput = | ConvexCompoundShapeInput | HeightfieldShapeInput | VoxelShapeInput | TriangleMeshShapeInput | PrimitiveShapeInput`

### DerivedShapeState

- **类型**: `interface`
- **签名**: `interface DerivedShapeState { id; revision; entity; kind; origin; rotation; generation; sourceTransform? }`
- **说明**: Public identity and source-local pose of an active shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `revision` | 是 | `number` |
| `entity` | 是 | `number` |
| `kind` | 是 | `DerivedShapeInput['kind']` |
| `origin` | 是 | `PhysicsVector` |
| `rotation` | 是 | `PhysicsQuaternion` |
| `generation` | 是 | `number` |
| `sourceTransform` | 否 | `DerivedPhysicsSourceTransform` |

### estimateDerivedPhysicsInputBytes

- **类型**: `function`
- **签名**: `(input: DerivedPhysicsCandidateInput) => number`
- **说明**: Estimate retained private/public copies plus native geometry POD and metadata.

### finitePhysicsVector

- **类型**: `function`
- **签名**: `(value: readonly number[], size: number) => boolean`

### GridRectangle

- **类型**: `interface`
- **签名**: `interface GridRectangle { column; row; columns; rows }`
- **说明**: A block of solid cells, in cell units.

| 成员 | 必填 | 类型 |
|---|---|---|
| `column` | 是 | `number` |
| `row` | 是 | `number` |
| `columns` | 是 | `number` |
| `rows` | 是 | `number` |

### HeightfieldShapeInput

- **类型**: `interface`
- **签名**: `interface HeightfieldShapeInput { kind; rows; columns; heights; scale }`
- **说明**: Finite column-major matrix in the same bounded candidate transaction.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'heightfield'` |
| `rows` | 是 | `number` |
| `columns` | 是 | `number` |
| `heights` | 是 | `Float32Array` |
| `scale` | 是 | `PhysicsVector` |

### inspectPhysicsCapabilities

- **类型**: `function`
- **签名**: `(world: PhysicsWorld | undefined) => { version: 1; pointForce: boolean; bodyDynamics: boolean; sphereSweepAll: boolean; sceneQueries: boolean; sensorOverlap: boolean; solverParticipant: boolean; solv…`
- **说明**: Interface availability only; per-body and completed-step Results remain authoritative.

### Joint

- **类型**: `component`
- **签名**: `Component<"Joint", { readonly kind: "enum"; readonly body: "entity"; readonly connectedTo: "entity"; readonly anchor: "array<f32, 3>"; readonly axis: "array<f32, 3>"; readonly autoConnect: "bool"; re…`
- **说明**: ECS Component: a constraint between two `RigidBody` entities.

### JointBackendHost

- **类型**: `interface`
- **签名**: `interface JointBackendHost { createManagedJoints; jointBodyPose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `createManagedJoints` | 是 | `(inputs: readonly ManagedJointInput[]) => Result<ManagedJointBinding, ManagedPhysicsFailure>` |
| `jointBodyPose` | 是 | `(entity: number) => JointBodyPose \| undefined` |

### JointBodyPose

- **类型**: `interface`
- **签名**: `interface JointBodyPose { handle; position; rotation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `handle` | 是 | `number` |
| `position` | 是 | `{ readonly x: number; readonly y: number; readonly z: number }` |
| `rotation` | 是 | `{ readonly x: number; readonly y: number; readonly z: number; readonly w: number; }` |

### JointData

- **类型**: `type`
- **签名**: `type JointData = ShapeOf<SchemaOf<typeof Joint>>`

### JointDrive

- **类型**: `interface`
- **签名**: `interface JointDrive { mode; target; stiffness; damping; maxForce? }`
- **说明**: Motor on a hinge (radians, N·m) or a slider (metres, N).

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `'position' \| 'velocity'` |
| `target` | 是 | `number` |
| `stiffness` | 是 | `number` |
| `damping` | 是 | `number` |
| `maxForce` | 否 | `number` |

### JointDriveMode

- **类型**: `type`
- **签名**: `type JointDriveMode = keyof typeof JointDriveValue`

### JointDriveValue

- **类型**: `const`
- **签名**: `{ readonly none: 0; readonly position: 1; readonly velocity: 2; }`

### JointError

- **类型**: `type`
- **签名**: `type JointError = | { readonly code: 'joint-body-missing'; readonly entity: number; readonly end: 'body' | 'connectedTo'; } | { readonly code: 'joint-same-body'; readonly entity: number } | { readonl…`
- **说明**: Why an enabled `Joint` is not constraining its bodies.

### JointErrorCode

- **类型**: `type`
- **签名**: `type JointErrorCode = JointError['code']`

### JointKind

- **类型**: `type`
- **签名**: `type JointKind = keyof typeof JointKindValue`

### JointKindValue

- **类型**: `const`
- **签名**: `{ readonly fixed: 0; readonly hinge: 1; readonly slider: 2; readonly ball: 3; readonly distance: 4; readonly spring: 5; }`

### JointManager

- **类型**: `class`
- **签名**: `class JointManager { status(), errors(), sync(), read3(), reconcile(), readSignature(), keep(), create() }`

### JointStatus

- **类型**: `type`
- **签名**: `type JointStatus = | { readonly state: 'active' } | { readonly state: 'pending' } | { readonly state: 'failed'; readonly error: JointError }`
- **说明**: Per-entity outcome of the last physics sync.

### ManagedJointBinding

- **类型**: `interface`
- **签名**: `interface ManagedJointBinding { dispose; setDrive? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dispose` | 是 | `() => void` |
| `setDrive` | 否 | `(index: number, drive: JointDrive \| undefined) => Result<void, ManagedPhysicsFailure>` |

### ManagedJointInput

- **类型**: `type`
- **签名**: `type ManagedJointInput = { readonly bodyA: number; readonly bodyB: number; readonly anchorA: PhysicsVector; readonly anchorB: PhysicsVector; readonly contactsEnabled?: boolean; } & ( | { readonly kin…`
- **说明**: Ordinary body constraints; no derived geometry publication dependency.

### ManagedPhysicsError

- **类型**: `class`
- **签名**: `class ManagedPhysicsError { nativeFailure(), invalidMotion() }`

### ManagedPhysicsErrorCode

- **类型**: `type`
- **签名**: `type ManagedPhysicsErrorCode = keyof ManagedPhysicsDetails`

### ManagedPhysicsFailure

- **类型**: `type`
- **签名**: `type ManagedPhysicsFailure = { [Code in ManagedPhysicsErrorCode]: ManagedPhysicsError<Code>; }[ManagedPhysicsErrorCode]`

### mergeGridRectangles

- **类型**: `function`
- **签名**: `(columns: number, rows: number, solid: ArrayLike<number>) => GridRectangle[]`
- **说明**: Cover every solid cell of a row-major grid exactly once with rectangles.

### MoveAndSlideOptions

- **类型**: `type`
- **签名**: `type MoveAndSlideOptions = | { readonly bodyMotion?: 'live'; readonly deltaTime?: number; readonly applyImpulsesToDynamicBodies?: boolean; } | { readonly bodyMotion: 'frozen'; readonly deltaTime?: ne…`
- **说明**: Per-call policy for 3D character movement; the character itself still moves.

### NativePhysicsStepTiming

- **类型**: `interface`
- **签名**: `interface NativePhysicsStepTiming { nativeStepIndex; fixedStep; deltaSeconds; timingMs }`
- **说明**: Fresh Rapier internal timings for one successfully completed native 3D step.

| 成员 | 必填 | 类型 |
|---|---|---|
| `nativeStepIndex` | 是 | `number` |
| `fixedStep` | 是 | `number` |
| `deltaSeconds` | 是 | `number` |
| `timingMs` | 是 | `Readonly<{ readonly step: number; readonly userChanges: number; readonly islandConstruction: number…` |

### NormalizedDerivedShapeInput

- **类型**: `type`
- **签名**: `type NormalizedDerivedShapeInput = DerivedShapeInput & { readonly origin: PhysicsVector; readonly rotation: PhysicsQuaternion; }`

### PHYSICS_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<"wasm-load-failed" | "wasm-simd-unsupported" | "step-failed" | "invalid-body-config" | "body-not-found" | "collider-not-found" | "backend-not-registered" | "controller-requires-kinema…`
- **说明**: Per-code `.hint` string literals SSOT.

### PHYSICS_SOLVER_MAX_PAYLOAD_BYTES

- **类型**: `const`
- **签名**: `number`

### PHYSICS_STARTUP_OPTIONS

- **类型**: `resource`
- **签名**: `Resource<Readonly<PhysicsOptions>>`

### PhysicsBodyDynamics

- **类型**: `interface`
- **签名**: `interface PhysicsBodyDynamics { entity; generation; completedStep; nextFixedStep; massKg; positionM; rotation; centerOfMassM, … (+5) }`
- **说明**: Ordinary accepted dynamics, independent of derived-geometry ownership.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `generation` | 是 | `number` |
| `completedStep` | 是 | `number` |
| `nextFixedStep` | 是 | `number` |
| `massKg` | 是 | `number` |
| `positionM` | 是 | `PhysicsVector` |
| `rotation` | 是 | `PhysicsQuaternion` |
| `centerOfMassM` | 是 | `PhysicsVector` |
| `localCenterOfMassM` | 是 | `PhysicsVector` |
| `linearVelocityMps` | 是 | `PhysicsVector` |
| `angularVelocityRadps` | 是 | `PhysicsVector` |
| `principalInertiaKgM2` | 是 | `PhysicsVector` |
| `principalInertiaLocalRotation` | 是 | `PhysicsQuaternion` |

### PhysicsBodyForceInput

- **类型**: `interface`
- **签名**: `interface PhysicsBodyForceInput { entity; generation; fixedStep; forceN; pointM }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `generation` | 是 | `number` |
| `fixedStep` | 是 | `number` |
| `forceN` | 是 | `PhysicsVector` |
| `pointM` | 是 | `PhysicsVector` |

### PhysicsBodyObbQuery

- **类型**: `interface`
- **签名**: `interface PhysicsBodyObbQuery { entity; generation; completedStep; positionM; rotation; fullExtentsM; emptyAggregateLocalBounds? }`
- **说明**: Read-only native body selection fenced to the captured accepted body and step.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `generation` | 是 | `number` |
| `completedStep` | 是 | `number` |
| `positionM` | 是 | `PhysicsVector` |
| `rotation` | 是 | `PhysicsQuaternion` |
| `fullExtentsM` | 是 | `PhysicsVector` |
| `emptyAggregateLocalBounds` | 否 | `Readonly<{ centerM: PhysicsVector; halfExtentsM: PhysicsVector; }>` |

### PhysicsBodyTorqueInput

- **类型**: `interface`
- **签名**: `interface PhysicsBodyTorqueInput { entity; generation; fixedStep; torqueNm }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `generation` | 是 | `number` |
| `fixedStep` | 是 | `number` |
| `torqueNm` | 是 | `PhysicsVector` |

### PhysicsCapabilities

- **类型**: `type`
- **签名**: `type PhysicsCapabilities = ReturnType<typeof inspectPhysicsCapabilities>`

### PhysicsColliderPrimitive

- **类型**: `type`
- **签名**: `type PhysicsColliderPrimitive = | Readonly<{ kind: 'sphere'; radiusM: number }> | Readonly<{ kind: 'capsule'; radiusM: number; halfHeightM: number }> | Readonly<{ kind: 'box'; halfExtentsM: PhysicsVe…`

### PhysicsColliderPrimitives

- **类型**: `interface`
- **签名**: `interface PhysicsColliderPrimitives { entity; generation; completedStep; motionDiscontinuity; positionM; rotation; scale; centerOfMassM, … (+4) }`
- **说明**: Accepted native geometry and motion, detached from ECS edits and backend handles.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `generation` | 是 | `number` |
| `completedStep` | 是 | `number` |
| `motionDiscontinuity` | 是 | `number` |
| `positionM` | 是 | `PhysicsVector` |
| `rotation` | 是 | `PhysicsQuaternion` |
| `scale` | 是 | `PhysicsVector` |
| `centerOfMassM` | 是 | `PhysicsVector` |
| `linearVelocityMps` | 是 | `PhysicsVector` |
| `angularVelocityRadps` | 是 | `PhysicsVector` |
| `rawAggregateCount` | 是 | `number` |
| `elements` | 是 | `readonly Readonly<{ colliderId: string; generation: number; elementIndex: number; collisionGroups: …` |

### physicsComponentsPlugin

- **类型**: `function`
- **签名**: `() => Plugin`
- **说明**: Install the built-in physics component vocabulary without starting a simulation backend.

### PhysicsContactManifold

- **类型**: `interface`
- **签名**: `interface PhysicsContactManifold { other; shape?; otherShape?; normal; points; preSolveVelocities; normalImpulses; normalImpulse }`
- **说明**: One native solver manifold, including a merged compound contact cluster.

| 成员 | 必填 | 类型 |
|---|---|---|
| `other` | 是 | `number` |
| `shape` | 否 | `string` |
| `otherShape` | 否 | `string` |
| `normal` | 是 | `PhysicsVector` |
| `points` | 是 | `readonly PhysicsVector[]` |
| `preSolveVelocities` | 是 | `readonly (PhysicsContactPointVelocities \| null)[]` |
| `normalImpulses` | 是 | `readonly (number \| null)[]` |
| `normalImpulse` | 是 | `number \| null` |

### PhysicsContactNeighborsSnapshot

- **类型**: `interface`
- **签名**: `interface PhysicsContactNeighborsSnapshot { fixedStep; deltaTime; entities }`
- **说明**: Unique entities with a nonempty solver contact in one completed step.

| 成员 | 必填 | 类型 |
|---|---|---|
| `fixedStep` | 是 | `number` |
| `deltaTime` | 是 | `number` |
| `entities` | 是 | `readonly number[]` |

### PhysicsContactNormalFilter

- **类型**: `interface`
- **签名**: `interface PhysicsContactNormalFilter { direction; minimumDot }`
- **说明**: Strict world-space dot-product predicate applied to the normal toward the other entity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `direction` | 是 | `PhysicsVector` |
| `minimumDot` | 是 | `number` |

### PhysicsContactPointVelocities

- **类型**: `interface`
- **签名**: `interface PhysicsContactPointVelocities { body; other }`
- **说明**: Native surface-point velocities before the last CCD substep's constraint response.

| 成员 | 必填 | 类型 |
|---|---|---|
| `body` | 是 | `PhysicsVector` |
| `other` | 是 | `PhysicsVector` |

### PhysicsContactSnapshot

- **类型**: `interface`
- **签名**: `interface PhysicsContactSnapshot { fixedStep; deltaTime; manifolds }`
- **说明**: Detached contact facts from one completed physics step, never collision-event history.

| 成员 | 必填 | 类型 |
|---|---|---|
| `fixedStep` | 是 | `number` |
| `deltaTime` | 是 | `number` |
| `manifolds` | 是 | `readonly PhysicsContactManifold[]` |

### PhysicsDebugLines

- **类型**: `resource`
- **签名**: `Resource<PhysicsDebugLines>`
- **说明**: Application-owned switch for physics debug drawing.

### PhysicsError

- **类型**: `class`
- **签名**: `class PhysicsError { fromDetail() }`

### PhysicsErrorCode

- **类型**: `type`
- **签名**: `type PhysicsErrorCode = PhysicsErrorDetail['code']`
- **说明**: Closed `PhysicsErrorCode` union -- 8 members.

### PhysicsErrorDetail

- **类型**: `type`
- **签名**: `type PhysicsErrorDetail = | PhysicsWasmLoadFailedDetail | PhysicsWasmSimdUnsupportedDetail | PhysicsStepFailedDetail | PhysicsInvalidBodyConfigDetail | PhysicsBodyNotFoundDetail | PhysicsColliderNotF…`

### PhysicsFixedError

- **类型**: `class`
- **签名**: `class PhysicsFixedError`

### PhysicsFixedErrorCode

- **类型**: `type`
- **签名**: `type PhysicsFixedErrorCode = | 'fixed-body-missing' | 'fixed-input-invalid' | 'fixed-generation-stale' | 'fixed-step-stale' | 'fixed-operation-unavailable' | 'fixed-backend-failed'`

### PhysicsMassProperties

- **类型**: `type`
- **签名**: `type PhysicsMassProperties = | { readonly mode: 'automatic'; readonly density?: number; } | { readonly mode: 'explicit'; readonly mass: number; readonly centerOfMass: PhysicsVector; readonly principa…`
- **说明**: Explicit or density-derived rigid-body mass properties.

### PhysicsOptions

- **类型**: `interface`
- **签名**: `interface PhysicsOptions { solverIterations?; asyncResultsInterpolation?; profileNativeStepTimings?; batchMode?; deterministic?; simdMode?; softSimdQuads?; parallelThreads?, … (+1) }`
- **说明**: Startup configuration shared by the 2D and 3D physics plugins.

| 成员 | 必填 | 类型 |
|---|---|---|
| `solverIterations` | 否 | `number` |
| `asyncResultsInterpolation` | 否 | `boolean` |
| `profileNativeStepTimings` | 否 | `boolean` |
| `batchMode` | 否 | `'fxp1' \| 'fine-grained'` |
| `deterministic` | 否 | `boolean` |
| `simdMode` | 否 | `'auto' \| 'scalar' \| 'simd4' \| 'simd8'` |
| `softSimdQuads` | 否 | `boolean` |
| `parallelThreads` | 否 | `number` |
| `parallelBodyThreshold` | 否 | `number` |

### PhysicsPluginBackend

- **类型**: `interface`
- **签名**: `interface PhysicsPluginBackend { resource; name; load; create; registerSystems }`
- **说明**: Backend-owned operations; this contract imports no backend implementation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resource` | 是 | `Resource<T>` |
| `name` | 是 | `string` |
| `load` | 是 | `() => Promise<unknown>` |
| `create` | 是 | `(native: unknown, options: PhysicsOptions) => T` |
| `registerSystems` | 是 | `(world: World) => () => void` |

### PhysicsQuaternion

- **类型**: `type`
- **签名**: `type PhysicsQuaternion = readonly [number, number, number, number]`
- **说明**: A portable quaternion used by derived-physics inputs.

### PhysicsQueryError

- **类型**: `type`
- **签名**: `type PhysicsQueryError = Readonly<{ code: 'query-input-invalid' | 'query-unavailable'; expected: string; hint: string; detail: Readonly<{ field: string; actual?: unknown }>; }>`

### PhysicsQueryResult

- **类型**: `type`
- **签名**: `type PhysicsQueryResult = Result<T, PhysicsQueryError>`

### PhysicsSceneQueries

- **类型**: `interface`
- **签名**: `interface PhysicsSceneQueries { raycastAll; castShape; castShapeBatch?; overlapShape; closestPoint }`
- **说明**: Scene queries offered by a 3D physics backend.

| 成员 | 必填 | 类型 |
|---|---|---|
| `raycastAll` | 是 | `(origin: Vec3 \| readonly [number, number, number], direction: Vec3 \| readonly [n…) => PhysicsQueryResult<readonly QueryHit[]>` |
| `castShape` | 是 | `(shape: QueryShape, pose: QueryPose, direction: Vec3 \| readonly [number, number,…) => PhysicsQueryResult<QueryHit \| undefined>` |
| `castShapeBatch` | 否 | `(shape: QueryShape, queries: readonly { readonly pose: QueryPose; readonly direc…) => PhysicsQueryResult<readonly (QueryHit \| undefined)[]>` |
| `overlapShape` | 是 | `(shape: QueryShape, pose: QueryPose, filter?: QueryFilter) => PhysicsQueryResult<readonly number[]>` |
| `closestPoint` | 是 | `(point: Vec3 \| readonly [number, number, number], maxDistance: number, filter?: …) => PhysicsQueryResult<ClosestPointHit \| undefined>` |

### PhysicsSceneQueries2D

- **类型**: `interface`
- **签名**: `interface PhysicsSceneQueries2D { castShape; overlapShape }`
- **说明**: Scene queries offered by a 2D physics backend.

| 成员 | 必填 | 类型 |
|---|---|---|
| `castShape` | 是 | `(shape: QueryShape2D, pose: QueryPose2D, direction: Vector2, maxDistance: number…) => PhysicsQueryResult<QueryHit2D \| undefined>` |
| `overlapShape` | 是 | `(shape: QueryShape2D, pose: QueryPose2D, filter?: QueryFilter) => PhysicsQueryResult<readonly number[]>` |

### PhysicsSensorOverlap

- **类型**: `interface`
- **签名**: `interface PhysicsSensorOverlap { colliderId; entity; generation; bodyGeneration; collisionGroups }`
- **说明**: Opaque collider identity; generation changes even when its body survives.

| 成员 | 必填 | 类型 |
|---|---|---|
| `colliderId` | 是 | `string` |
| `entity` | 是 | `number` |
| `generation` | 是 | `number` |
| `bodyGeneration` | 是 | `number` |
| `collisionGroups` | 是 | `number` |

### PhysicsSensorOverlaps

- **类型**: `interface`
- **签名**: `interface PhysicsSensorOverlaps { rootEntity; rootGeneration; completedStep; current; entered; exited; stale }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rootEntity` | 是 | `number` |
| `rootGeneration` | 是 | `number` |
| `completedStep` | 是 | `number` |
| `current` | 是 | `readonly PhysicsSensorOverlap[]` |
| `entered` | 是 | `readonly PhysicsSensorOverlap[]` |
| `exited` | 是 | `readonly PhysicsSensorOverlap[]` |
| `stale` | 是 | `readonly PhysicsSensorOverlap[]` |

### PhysicsSet

- **类型**: `system`
- **签名**: `SystemSet`

### PhysicsSimulation

- **类型**: `system`
- **签名**: `SystemSet`

### PhysicsSimulationControl

- **类型**: `resource`
- **签名**: `Resource<PhysicsSimulationControl>`
- **说明**: Application-owned automatic-step policy.

### physicsSimulationRunning

- **类型**: `function`
- **签名**: `(world: World) => boolean`
- **说明**: Backend scheduling condition; sync, writeback and entity retirement remain active.

### PhysicsSolverClock

- **类型**: `type`
- **签名**: `type PhysicsSolverClock = Readonly<{ completedStep: number; simulationTimeSeconds: number; externalTimeSeconds: number; resultsTimeSeconds: number; interpolationDelaySteps: number; }>`

### PhysicsSolverOutput

- **类型**: `type`
- **签名**: `type PhysicsSolverOutput = Omit<PhysicsSolverTask, 'payload'> & Readonly<{ outputTimestampSeconds: number; completedStep: number; inputReleased: true; result: Result<Uint8Array, PhysicsFixedError>; }>`

### PhysicsSolverParticipant

- **类型**: `interface`
- **签名**: `interface PhysicsSolverParticipant { execution; asyncResults; capacity; submit; cancel; drain; inspect; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `execution` | 是 | `'inline-solver' \| 'worker-solver'` |
| `asyncResults` | 是 | `boolean` |
| `capacity` | 是 | `number` |
| `submit` | 是 | `(input: PhysicsSolverTask) => Result<void, PhysicsFixedError>` |
| `cancel` | 是 | `(taskId: number) => boolean` |
| `drain` | 是 | `() => readonly PhysicsSolverOutput[]` |
| `inspect` | 是 | `() => Readonly<{ queued: number; awaitingCompletion: number; outp…` |
| `dispose` | 是 | `() => void` |

### PhysicsSolverParticipantInput

- **类型**: `interface`
- **签名**: `interface PhysicsSolverParticipantInput { id; capacity; preSimulate?; workerUrl? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `capacity` | 是 | `number` |
| `preSimulate` | 否 | `( input: PhysicsSolverTask, context: PhysicsSolverStepContext, ) => Result<Uint8Array, PhysicsFixed…` |
| `workerUrl` | 否 | `string` |

### PhysicsSolverStepContext

- **类型**: `interface`
- **签名**: `interface PhysicsSolverStepContext { solveStep; deltaSeconds; timestampSeconds; getBodyDynamics; applyForceAtPoint; applyTorque; raycast; traceTerrainDown }`
- **说明**: Valid only during this participant's callback, before the native integration.

| 成员 | 必填 | 类型 |
|---|---|---|
| `solveStep` | 是 | `number` |
| `deltaSeconds` | 是 | `number` |
| `timestampSeconds` | 是 | `number` |
| `getBodyDynamics` | 是 | `(entity: number) => Result<PhysicsBodyDynamics, PhysicsFixedError>` |
| `applyForceAtPoint` | 是 | `(input: PhysicsBodyForceInput) => Result<void, PhysicsFixedError>` |
| `applyTorque` | 是 | `(input: PhysicsBodyTorqueInput) => Result<void, PhysicsFixedError>` |
| `raycast` | 是 | `PhysicsWorld['raycast']` |
| `traceTerrainDown` | 是 | `(positionM: readonly [number, number, number], terrainEntities: readonly number[…) => number \| undefined` |

### PhysicsSolverTask

- **类型**: `type`
- **签名**: `type PhysicsSolverTask = Readonly<{ taskId: number; entity: number; entityGeneration: number; sourceStep: number; solveStep: number; referenceTimeSeconds: number; snapshotHash: string; payload: Uint8…`

### PhysicsSweepError

- **类型**: `type`
- **签名**: `type PhysicsSweepError = Readonly<{ code: 'sweep-input-invalid' | 'sweep-unavailable'; expected: string; hint: string; detail: Readonly<{ field: string; actual?: unknown }>; }>`

### PhysicsSync

- **类型**: `system`
- **签名**: `SystemSet`

### PhysicsVector

- **类型**: `type`
- **签名**: `type PhysicsVector = readonly [number, number, number]`
- **说明**: A portable three-component vector used by derived-physics inputs.

### PhysicsVelocityPolicy

- **类型**: `type`
- **签名**: `type PhysicsVelocityPolicy = 'preserve' | 'reset'`
- **说明**: How a topology replacement carries the committed body's motion.

### PhysicsWasmHost

- **类型**: `interface`
- **签名**: `interface PhysicsWasmHost { now; readWasm; instantiate }`
- **说明**: Hosts read and instantiate the same immutable published physics module.

| 成员 | 必填 | 类型 |
|---|---|---|
| `now` | 是 | `() => number` |
| `readWasm` | 是 | `() => Promise<Uint8Array>` |
| `instantiate` | 是 | `(imports: Readonly<Record<string, Readonly<Record<string, unknown>>>>) => Promise<{ readonly instance: { readonly exports: Record<str…` |

### PhysicsWorld

- **类型**: `interface`
- **签名**: `interface PhysicsWorld { observeNativeStepTiming?; getSolverClock?; createSolverParticipant?; getSensorOverlaps?; getCommittedBodyDynamics?; getCommittedColliderPrimitives?; intersectsCommittedBodyObb?; applyBodyForceAtPoint?, … (+80) }`
- **说明**: PhysicsWorld Resource interface — the engine-side API surface for physics operations.

### PhysicsWorld2D

- **类型**: `interface`
- **签名**: `interface PhysicsWorld2D { dispose; collisionEvents; setGravity; getGravity; raycast; teleport; moveAndSlide; step, … (+4) }`
- **说明**: 2D PhysicsWorld Resource interface.

| 成员 | 必填 | 类型 |
|---|---|---|
| `dispose` | 是 | `() => void` |
| `collisionEvents` | 是 | `(after?: number) => readonly CollisionEventRecord[]` |
| `setGravity` | 是 | `(gravity: Vec2) => void` |
| `getGravity` | 是 | `() => Vec2` |
| `raycast` | 是 | `(origin: Vec2, direction: Vec2, maxDist: number, filterMask?: number) => RaycastHit2D \| undefined` |
| `teleport` | 是 | `(entity: number, position: Vec2, rotation: number) => void` |
| `moveAndSlide` | 是 | `(entity: number, desiredDelta: Vec2) => Vec2` |
| `step` | 是 | `(deltaTime: number) => void` |
| `getBodyCount` | 是 | `() => number` |
| `hasBody` | 是 | `(entity: number) => boolean` |
| `getJointStatus` | 是 | `(entity: number) => JointStatus \| undefined` |
| `getJointErrors` | 是 | `() => readonly JointError[]` |

### PhysicsWorld2DResource

- **类型**: `resource`
- **签名**: `Resource<PhysicsWorld2D>`

### PhysicsWorldResource

- **类型**: `resource`
- **签名**: `Resource<PhysicsWorld>`

### PhysicsWritebackPhase

- **类型**: `system`
- **签名**: `SystemSet`

### preserveCenterOfMassVelocity

- **类型**: `function`
- **签名**: `(linearVelocity: PhysicsVector, angularVelocity: PhysicsVector, previousWorldCom: PhysicsVector, nextWorldCom: PhysicsVector) => PhysicsVector`
- **说明**: The required linear velocity correction for a committed COM change.

### PrimitiveShapeInput

- **类型**: `type`
- **签名**: `type PrimitiveShapeInput = DerivedShapeBase & ( | { readonly kind: 'cuboid'; readonly halfExtents: PhysicsVector } | { readonly kind: 'sphere'; readonly radius: number } | { readonly kind: 'capsule';…`
- **说明**: Exact native primitives in the same local-pose transaction as generated geometry.

### QueryFilter

- **类型**: `interface`
- **签名**: `interface QueryFilter { groups?; excludeEntities?; includeSensors? }`
- **说明**: Which colliders a query may report.

| 成员 | 必填 | 类型 |
|---|---|---|
| `groups` | 否 | `number` |
| `excludeEntities` | 否 | `readonly number[]` |
| `includeSensors` | 否 | `boolean` |

### QueryHit

- **类型**: `interface`
- **签名**: `interface QueryHit { entity; point; normal; distance }`
- **说明**: One surface found by a ray or a moving shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `point` | 是 | `Vec3` |
| `normal` | 是 | `Vec3` |
| `distance` | 是 | `number` |

### QueryHit2D

- **类型**: `interface`
- **签名**: `interface QueryHit2D { entity; point; normal; distance }`
- **说明**: One surface found by a moving 2D shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `point` | 是 | `Vec2` |
| `normal` | 是 | `Vec2` |
| `distance` | 是 | `number` |

### QueryPose

- **类型**: `interface`
- **签名**: `interface QueryPose { position; rotation? }`
- **说明**: Pose of a query shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `Vec3 \| readonly [number, number, number]` |
| `rotation` | 否 | `PhysicsQuaternion` |

### QueryPose2D

- **类型**: `interface`
- **签名**: `interface QueryPose2D { position; rotation? }`
- **说明**: Pose of a 2D query shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `Vector2` |
| `rotation` | 否 | `number` |

### QueryShape

- **类型**: `type`
- **签名**: `type QueryShape = | { readonly kind: 'sphere'; readonly radius: number } | { readonly kind: 'box'; readonly halfExtents: Vec3 | readonly [number, number, number] } | { readonly kind: 'capsule'; reado…`
- **说明**: Convex shape used by a cast or an overlap.

### QueryShape2D

- **类型**: `type`
- **签名**: `type QueryShape2D = | { readonly kind: 'sphere'; readonly radius: number } | { readonly kind: 'box'; readonly halfExtents: Vector2 } | { readonly kind: 'capsule'; readonly radius: number; readonly ha…`
- **说明**: Convex shape used by a 2D cast or overlap.

### RaycastHit

- **类型**: `interface`
- **签名**: `interface RaycastHit { entity; point; normal; timeOfImpact }`
- **说明**: Raycast hit result — returned by `PhysicsWorld.raycast()`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `point` | 是 | `Vec3` |
| `normal` | 是 | `Vec3` |
| `timeOfImpact` | 是 | `number` |

### RaycastHit2D

- **类型**: `interface`
- **签名**: `interface RaycastHit2D { entity; point; normal; timeOfImpact }`
- **说明**: 2D raycast hit result.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `point` | 是 | `Vec2` |
| `normal` | 是 | `Vec2` |
| `timeOfImpact` | 是 | `number` |

### RaycastOptions

- **类型**: `interface`
- **签名**: `interface RaycastOptions { excludeEntities? }`
- **说明**: Native 3D ray filtering, applied before nearest-hit selection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `excludeEntities` | 否 | `readonly number[]` |

### readCharacterController

- **类型**: `function`
- **签名**: `(world: World | undefined, entity: number) => CharacterControllerData`

### registerPhysicsComponents

- **类型**: `function`
- **签名**: `(world: World) => () => void`
- **说明**: Install the physics component vocabulary in a World and release its leases on teardown.

### removeCollisionPair

- **类型**: `function`
- **签名**: `(pairs: Pairs, a: number, b: number, ensureEmpty?: boolean) => boolean`

### RigidBody

- **类型**: `component`
- **签名**: `Component<"RigidBody", { readonly type: "enum"; readonly mass: "f32"; readonly linearDamping: "f32"; readonly angularDamping: "f32"; readonly gravityScale: "f32"; readonly ccdEnabled: "bool"; readonl…`
- **说明**: ECS Component: rigid body physics properties.

### RigidBodyType

- **类型**: `type`
- **签名**: `type RigidBodyType = 'static' | 'dynamic' | 'kinematic'`
- **说明**: RigidBody motion type — 3-state discriminant mirroring Rapier's Dynamic / Fixed / KinematicPositionBased triplet.

### rigidBodyTypeFromF32

- **类型**: `function`
- **签名**: `(n: number) => RigidBodyType`

### RigidBodyTypeValue

- **类型**: `const`
- **签名**: `{ readonly static: 0; readonly dynamic: 1; readonly kinematic: 2; }`

### snapshotCollider

- **类型**: `function`
- **签名**: `(data: ColliderData) => ColliderSnapshot`

### snapshotCollisionPairs

- **类型**: `function`
- **签名**: `(pairs: Pairs) => Pairs`

### SoftBodyAnisotropicWeave

- **类型**: `interface`
- **签名**: `interface SoftBodyAnisotropicWeave { warp; weft; shear }`
- **说明**: Anisotropic weave coefficients for cloth soft bodies (warp/weft/shear).

| 成员 | 必填 | 类型 |
|---|---|---|
| `warp` | 是 | `SoftBodySpringCoefficients` |
| `weft` | 是 | `SoftBodySpringCoefficients` |
| `shear` | 是 | `SoftBodySpringCoefficients` |

### SoftBodyCellModelName

- **类型**: `type`
- **签名**: `type SoftBodyCellModelName = 'volume' | 'corotational' | 'neohookean'`
- **说明**: Constitutive cell model for tetrahedral/triangular soft bodies.

### SoftBodyClearKinematicTargetsDesc

- **类型**: `interface`
- **签名**: `interface SoftBodyClearKinematicTargetsDesc { body }`
- **说明**: Low-level clear kinematic targets targeting a SoftBodyRef.

| 成员 | 必填 | 类型 |
|---|---|---|
| `body` | 是 | `SoftBodyRef` |

### SoftBodyClearKinematicTargetsInput

- **类型**: `interface`
- **签名**: `interface SoftBodyClearKinematicTargetsInput { indices?; unpin? }`
- **说明**: Clear kinematic targets on an ECS deformable entity so springs can settle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `indices` | 否 | `readonly number[]` |
| `unpin` | 否 | `boolean` |

### SoftBodyClothDesc

- **类型**: `interface`
- **签名**: `interface SoftBodyClothDesc { origin; du; dv; nu; nv; naturalFrequency?; dampingRatio?; particleMass?, … (+12) }`
- **说明**: Cloth grid constructor matching Rapier `SoftBodyDesc.cloth(origin, du, dv, nu, nv)`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `PhysicsVector` |
| `du` | 是 | `PhysicsVector` |
| `dv` | 是 | `PhysicsVector` |
| `nu` | 是 | `number` |
| `nv` | 是 | `number` |
| `naturalFrequency` | 否 | `number` |
| `dampingRatio` | 否 | `number` |
| `particleMass` | 否 | `number` |
| `particleRadius` | 否 | `number` |
| `linearDamping` | 否 | `number` |
| `gravityScale` | 否 | `number` |
| `selfContacts` | 否 | `boolean` |
| `tensionOnly` | 否 | `boolean` |
| `anisotropic` | 否 | `SoftBodyAnisotropicWeave` |
| `material` | 否 | `SoftBodyMaterialDesc` |
| `friction` | 否 | `number` |
| `restitution` | 否 | `number` |
| `collisionGroups` | 否 | `number` |
| `solverGroups` | 否 | `number` |
| `pinnedParticles` | 否 | `readonly number[]` |

### SoftBodyCreateResult

- **类型**: `type`
- **签名**: `type SoftBodyCreateResult = Result<SoftBodyRef, ManagedPhysicsFailure>`

### SoftBodyCuboidDesc

- **类型**: `interface`
- **签名**: `interface SoftBodyCuboidDesc { center; halfExtents; nx; ny; nz; naturalFrequency?; dampingRatio?; particleMass?, … (+14) }`
- **说明**: Tetrahedral cuboid lattice soft body matching Rapier `SoftBodyDesc.cuboid`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `center` | 是 | `PhysicsVector` |
| `halfExtents` | 是 | `PhysicsVector` |
| `nx` | 是 | `number` |
| `ny` | 是 | `number` |
| `nz` | 是 | `number` |
| `naturalFrequency` | 否 | `number` |
| `dampingRatio` | 否 | `number` |
| `particleMass` | 否 | `number` |
| `particleRadius` | 否 | `number` |
| `linearDamping` | 否 | `number` |
| `gravityScale` | 否 | `number` |
| `volumePreservation` | 否 | `boolean` |
| `volumeFactor` | 否 | `number` |
| `cellModel` | 否 | `SoftBodyCellModelName` |
| `solver` | 否 | `SoftBodySolverName` |
| `selfContacts` | 否 | `boolean` |
| `material` | 否 | `SoftBodyMaterialDesc` |
| `friction` | 否 | `number` |
| `restitution` | 否 | `number` |
| `collisionGroups` | 否 | `number` |
| `solverGroups` | 否 | `number` |
| `pinnedParticles` | 否 | `readonly number[]` |

### SoftBodyImpulseDesc

- **类型**: `interface`
- **签名**: `interface SoftBodyImpulseDesc { body }`
- **说明**: Impulse applied to a low-level SoftBodyRef.

| 成员 | 必填 | 类型 |
|---|---|---|
| `body` | 是 | `SoftBodyRef` |

### SoftBodyImpulseInput

- **类型**: `interface`
- **签名**: `interface SoftBodyImpulseInput { impulse; point?; falloffRadius? }`
- **说明**: Impulse parameters for an ECS deformable entity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `impulse` | 是 | `PhysicsVector` |
| `point` | 否 | `PhysicsVector` |
| `falloffRadius` | 否 | `number` |

### SoftBodyKinematicTargetsDesc

- **类型**: `interface`
- **签名**: `interface SoftBodyKinematicTargetsDesc { body }`
- **说明**: Low-level kinematic targets targeting a SoftBodyRef.

| 成员 | 必填 | 类型 |
|---|---|---|
| `body` | 是 | `SoftBodyRef` |

### SoftBodyKinematicTargetsInput

- **类型**: `interface`
- **签名**: `interface SoftBodyKinematicTargetsInput { indices; positions; holdMode? }`
- **说明**: Primary kinematic particle target channel for an ECS deformable entity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `indices` | 是 | `readonly number[]` |
| `positions` | 是 | `readonly PhysicsVector[]` |
| `holdMode` | 否 | `'hard' \| 'kinematic-only'` |

### SoftBodyMaterialDesc

- **类型**: `interface`
- **签名**: `interface SoftBodyMaterialDesc { edgeSoftness?; bendSoftness?; volumeSoftness?; shapeMatchingSoftness?; youngModulus?; poissonRatio?; elasticDampingRatio?; plasticYield?, … (+7) }`
- **说明**: Rapier 0.36+ soft-body material properties (elasticity, plasticity, tearing).

| 成员 | 必填 | 类型 |
|---|---|---|
| `edgeSoftness` | 否 | `SoftBodySpringCoefficients` |
| `bendSoftness` | 否 | `SoftBodySpringCoefficients` |
| `volumeSoftness` | 否 | `SoftBodySpringCoefficients` |
| `shapeMatchingSoftness` | 否 | `SoftBodySpringCoefficients` |
| `youngModulus` | 否 | `number` |
| `poissonRatio` | 否 | `number` |
| `elasticDampingRatio` | 否 | `number` |
| `plasticYield` | 否 | `number` |
| `plasticCreep` | 否 | `number` |
| `plasticMax` | 否 | `number` |
| `deformationDamping` | 否 | `number` |
| `tearStrain` | 否 | `number \| null` |
| `tearForce` | 否 | `number \| null` |
| `tearSmoothing` | 否 | `number` |
| `maxTearsPerStep` | 否 | `number` |

### SoftBodyParticleHit

- **类型**: `interface`
- **签名**: `interface SoftBodyParticleHit { index; position; distance }`
- **说明**: One picked particle hit returned by `pickDeformableParticles`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `index` | 是 | `number` |
| `position` | 是 | `PhysicsVector` |
| `distance` | 是 | `number` |

### SoftBodyParticleImpulsesDesc

- **类型**: `interface`
- **签名**: `interface SoftBodyParticleImpulsesDesc { body }`
- **说明**: Per-particle impulses for a low-level SoftBodyRef.

| 成员 | 必填 | 类型 |
|---|---|---|
| `body` | 是 | `SoftBodyRef` |

### SoftBodyParticleImpulsesInput

- **类型**: `interface`
- **签名**: `interface SoftBodyParticleImpulsesInput { impulses; indices? }`
- **说明**: Per-particle impulses for an ECS deformable entity (wind, localized forces).

| 成员 | 必填 | 类型 |
|---|---|---|
| `impulses` | 是 | `Float32Array` |
| `indices` | 否 | `readonly number[]` |

### SoftBodyParticleSnapshot

- **类型**: `interface`
- **签名**: `interface SoftBodyParticleSnapshot { count; positions; velocities }`
- **说明**: Detached particle buffer owned by the caller after each read.

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `positions` | 是 | `Float32Array` |
| `velocities` | 是 | `Float32Array` |

### SoftBodyParticlesResult

- **类型**: `type`
- **签名**: `type SoftBodyParticlesResult = Result<SoftBodyParticleSnapshot, ManagedPhysicsFailure>`

### SoftBodyPickQuery

- **类型**: `interface`
- **签名**: `interface SoftBodyPickQuery { origin; direction?; radius; depthWindow?; excludePinned? }`
- **说明**: Point-sphere or ray-tube particle pick query on an ECS deformable entity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `PhysicsVector` |
| `direction` | 否 | `PhysicsVector` |
| `radius` | 是 | `number` |
| `depthWindow` | 否 | `number` |
| `excludePinned` | 否 | `boolean` |

### SoftBodyRef

- **类型**: `interface`
- **签名**: `interface SoftBodyRef { handle }`
- **说明**: Opaque low-level soft-body identity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `handle` | 是 | `number` |

### SoftBodyShiftDesc

- **类型**: `interface`
- **签名**: `interface SoftBodyShiftDesc { body; delta }`
- **说明**: Translate every SoftBody particle by a world-space delta.

| 成员 | 必填 | 类型 |
|---|---|---|
| `body` | 是 | `SoftBodyRef` |
| `delta` | 是 | `PhysicsVector` |

### SoftBodySolverName

- **类型**: `type`
- **签名**: `type SoftBodySolverName = 'constraints' | 'fem'`
- **说明**: Solver strategy for soft-body cell elasticity.

### SoftBodySpringCoefficients

- **类型**: `interface`
- **签名**: `interface SoftBodySpringCoefficients { naturalFrequency; dampingRatio }`
- **说明**: Spring stiffness expressed as natural frequency (Hz) and damping ratio.

| 成员 | 必填 | 类型 |
|---|---|---|
| `naturalFrequency` | 是 | `number` |
| `dampingRatio` | 是 | `number` |

### SoftBodyTearEventSnapshot

- **类型**: `interface`
- **签名**: `interface SoftBodyTearEventSnapshot { softBody; topologyVersion }`
- **说明**: Tear/cut event published after a completed soft-body topology change.

| 成员 | 必填 | 类型 |
|---|---|---|
| `softBody` | 是 | `number` |
| `topologyVersion` | 是 | `number` |

### SoftBodyTearEventsResult

- **类型**: `type`
- **签名**: `type SoftBodyTearEventsResult = Result< readonly SoftBodyTearEventSnapshot[], ManagedPhysicsFailure >`

### SoftBodyTetrahedraDesc

- **类型**: `interface`
- **签名**: `interface SoftBodyTetrahedraDesc { vertices; tetrahedra; naturalFrequency?; dampingRatio?; particleMass?; particleRadius?; linearDamping?; gravityScale?, … (+11) }`
- **说明**: General tetrahedral soft body whose particles match `vertices` 1:1.

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertices` | 是 | `Float32Array` |
| `tetrahedra` | 是 | `Uint32Array` |
| `naturalFrequency` | 否 | `number` |
| `dampingRatio` | 否 | `number` |
| `particleMass` | 否 | `number` |
| `particleRadius` | 否 | `number` |
| `linearDamping` | 否 | `number` |
| `gravityScale` | 否 | `number` |
| `volumePreservation` | 否 | `boolean` |
| `volumeFactor` | 否 | `number` |
| `cellModel` | 否 | `SoftBodyCellModelName` |
| `solver` | 否 | `SoftBodySolverName` |
| `selfContacts` | 否 | `boolean` |
| `material` | 否 | `SoftBodyMaterialDesc` |
| `friction` | 否 | `number` |
| `restitution` | 否 | `number` |
| `collisionGroups` | 否 | `number` |
| `solverGroups` | 否 | `number` |
| `pinnedParticles` | 否 | `readonly number[]` |

### SoftBodyTopologyResult

- **类型**: `type`
- **签名**: `type SoftBodyTopologyResult = Result<SoftBodyTopologySnapshot, ManagedPhysicsFailure>`

### SoftBodyTopologySnapshot

- **类型**: `interface`
- **签名**: `interface SoftBodyTopologySnapshot { topologyVersion; boundary; edges; edgeStress; cells; cellStress; pieces }`
- **说明**: Detached topology and stress snapshot for diagnostics.

| 成员 | 必填 | 类型 |
|---|---|---|
| `topologyVersion` | 是 | `number` |
| `boundary` | 是 | `Uint32Array` |
| `edges` | 是 | `Uint32Array` |
| `edgeStress` | 是 | `Float32Array` |
| `cells` | 是 | `Uint32Array` |
| `cellStress` | 是 | `Float32Array` |
| `pieces` | 是 | `readonly number[]` |

### SoftBodyTrimeshDesc

- **类型**: `interface`
- **签名**: `interface SoftBodyTrimeshDesc { vertices; indices; bendEdges?; edges?; softEdgeCount?; softEdgeSoftness?; naturalFrequency?; dampingRatio?, … (+14) }`
- **说明**: Triangle-mesh soft body whose particles match `vertices` 1:1.

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertices` | 是 | `Float32Array` |
| `indices` | 是 | `Uint32Array` |
| `bendEdges` | 否 | `Uint32Array` |
| `edges` | 否 | `Uint32Array` |
| `softEdgeCount` | 否 | `number` |
| `softEdgeSoftness` | 否 | `SoftBodySpringCoefficients` |
| `naturalFrequency` | 否 | `number` |
| `dampingRatio` | 否 | `number` |
| `particleMass` | 否 | `number` |
| `particleRadius` | 否 | `number` |
| `linearDamping` | 否 | `number` |
| `gravityScale` | 否 | `number` |
| `selfContacts` | 否 | `boolean` |
| `tensionOnly` | 否 | `boolean` |
| `shapeMatching` | 否 | `boolean` |
| `material` | 否 | `SoftBodyMaterialDesc` |
| `volumePreservation` | 否 | `boolean` |
| `friction` | 否 | `number` |
| `restitution` | 否 | `number` |
| `collisionGroups` | 否 | `number` |
| `solverGroups` | 否 | `number` |
| `pinnedParticles` | 否 | `readonly number[]` |

### SoftBodyVoidResult

- **类型**: `type`
- **签名**: `type SoftBodyVoidResult = Result<void, ManagedPhysicsFailure>`

### SphereSweepHit

- **类型**: `interface`
- **签名**: `interface SphereSweepHit { entity; colliderId; timeOfImpact; point; normal; initialOverlap }`
- **说明**: Detached hit of a sphere moving from start to end; TOI is in [0, 1].

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `colliderId` | 是 | `number` |
| `timeOfImpact` | 是 | `number` |
| `point` | 是 | `Vec3` |
| `normal` | 是 | `Vec3` |
| `initialOverlap` | 是 | `boolean` |

### stepCharacterMotor

- **类型**: `function`
- **签名**: `(world: World, physics: PhysicsWorld, entity: EntityHandle, intent: CharacterMotorIntent, dt: number) => Vec3`
- **说明**: Advance one character by one fixed step and return the displacement applied.

### TerrainColliderOwner

- **类型**: `interface`
- **签名**: `interface TerrainColliderOwner { replace; remove }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `replace` | 是 | `(entity: EntityHandle, asset: number) => void` |
| `remove` | 是 | `(entity: EntityHandle) => void` |

### TriangleMeshShapeInput

- **类型**: `interface`
- **签名**: `interface TriangleMeshShapeInput { kind; vertices; indices }`
- **说明**: Static indexed triangle mesh retained as one Rapier trimesh collider.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'trimesh'` |
| `vertices` | 是 | `Float32Array` |
| `indices` | 是 | `Uint32Array` |

### unitPhysicsQuaternion

- **类型**: `function`
- **签名**: `(value: readonly number[]) => boolean`

### validateAdditionalSolverIterations

- **类型**: `function`
- **签名**: `(value: number) => number`
- **说明**: Validate bounded authored solver precision before a backend mutates native state.

### validateAsyncResultsInterpolation

- **类型**: `function`
- **签名**: `(value?: boolean) => boolean`

### validateManagedJoints

- **类型**: `function`
- **签名**: `(inputs: readonly ManagedJointInput[]) => Result<void, ManagedPhysicsFailure>`

### validateMassProperties

- **类型**: `function`
- **签名**: `(properties: PhysicsMassProperties | undefined) => Result<PhysicsMassProperties | undefined, DerivedPhysicsError>`
- **说明**: Validate explicit mass/inertia values before touching the backend.

### validateProfileNativeStepTimings

- **类型**: `function`
- **签名**: `(value?: boolean) => boolean`

### validateSolverIterations

- **类型**: `function`
- **签名**: `(value?: number) => number`
- **说明**: Validate before allocating a native World; never silently clamp authored precision.

### validJointDrive

- **类型**: `function`
- **签名**: `(drive: JointDrive | undefined) => boolean`
- **说明**: Structural validity of a drive; shared by creation and retargeting.

### validPrimitiveDimensions

- **类型**: `function`
- **签名**: `(shape: { readonly kind: "sphere"; readonly radius: number; } | { readonly kind: "cuboid"; readonly halfExtents: PhysicsVector; } | { readonly kind: "capsule"; readonly radius: number; readonly halfH…`
- **说明**: Validate native f32 primitive shape dimensions shared by derived shapes and sweeps.

### VoxelShapeInput

- **类型**: `interface`
- **签名**: `interface VoxelShapeInput { kind; regions; voxelSize }`
- **说明**: Union of half-open integer boxes in a uniform local voxel grid.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'voxels'` |
| `regions` | 是 | `Int32Array` |
| `voxelSize` | 是 | `PhysicsVector` |

### Wind

- **类型**: `resource`
- **签名**: `Resource<Wind>`
- **说明**: Application-owned wind.

### writebackCollisionPairs

- **类型**: `function`
- **签名**: `(pairs: Pairs, world: World, component: Component) => void`
