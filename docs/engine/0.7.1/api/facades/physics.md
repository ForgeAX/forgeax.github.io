# @forgeax/engine/physics

> ForgeAX Engine 0.7.1 · Tier: `game` · 188 exports

Physics component schemas, resource contracts, and backend-neutral plugin lifetime.

```ts
import { ... } from '@forgeax/engine/physics';
```

## Exports

### addCollisionPair

- **Kind**: `function`
- **Signature**: `(pairs: Pairs, a: number, b: number) => boolean`
- **Summary**: Add both directions once; backends own retirement and empty writeback rows.

### applyJointDrive

- **Kind**: `function`
- **Signature**: `(joint: { configureMotorPosition(target: number, stiffness: number, damping: number): void; configureMotorVelocity(target: number, factor: number): void; setMotorMaxForce?(maxForce: number): void; },…`
- **Summary**: Apply or remove the motor of a native Rapier hinge or slider.

### BodyMotion

- **Kind**: `interface`
- **Signature**: `interface BodyMotion { position; rotation; linearVelocity; angularVelocity; sleeping }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `PhysicsVector` |
| `rotation` | yes | `PhysicsQuaternion` |
| `linearVelocity` | yes | `PhysicsVector` |
| `angularVelocity` | yes | `PhysicsVector` |
| `sleeping` | yes | `boolean` |

### CharacterController

- **Kind**: `component`
- **Signature**: `Component<"CharacterController", { readonly offset: "f32"; readonly maxSlopeClimbDeg: "f32"; readonly minSlopeSlideDeg: "f32"; readonly autoStepMaxHeight: "f32"; readonly autoStepMinWidth: "f32"; rea…`
- **Summary**: ECS Component: kinematic character controller tuning + output state.

### CharacterControllerData

- **Kind**: `type`
- **Signature**: `type CharacterControllerData = ShapeOf<SchemaOf<typeof CharacterController>>`
- **Summary**: Read-side row of {@link CharacterController}; both Rapier adapters apply the same tuning.

### CharacterMotor

- **Kind**: `component`
- **Signature**: `Component<"CharacterMotor", { readonly gravity: "f32"; readonly jumpSpeed: "f32"; readonly coyoteSeconds: "f32"; readonly verticalVelocity: "f32"; readonly airSeconds: "f32"; readonly velocityX: "f32…`
- **Summary**: Tuning and engine-written state of `stepCharacterMotor`.

### CharacterMotorIntent

- **Kind**: `interface`
- **Signature**: `interface CharacterMotorIntent { velocityX; velocityZ; jump }`
- **Summary**: What the game wants this fixed step.

| Member | Required | Type |
|---|---|---|
| `velocityX` | yes | `number` |
| `velocityZ` | yes | `number` |
| `jump` | yes | `boolean` |

### CharacterSynchronization

- **Kind**: `interface`
- **Signature**: `interface CharacterSynchronization { position; grounded }`
- **Summary**: Synchronous 3D character handoff; gravity and stance decisions remain game-owned.

| Member | Required | Type |
|---|---|---|
| `position` | yes | `Vec3` |
| `grounded` | yes | `boolean` |

### cloneDerivedPhysicsInput

- **Kind**: `function`
- **Signature**: `(input: DerivedPhysicsCandidateInput) => Result<DerivedPhysicsCandidateInput, DerivedPhysicsError>`
- **Summary**: Snapshot an input without retaining caller-owned typed-array references.

### ClosestPointHit

- **Kind**: `interface`
- **Signature**: `interface ClosestPointHit { entity; point; distance; inside }`
- **Summary**: Nearest surface to a point.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `point` | yes | `Vec3` |
| `distance` | yes | `number` |
| `inside` | yes | `boolean` |

### Collider

- **Kind**: `component`
- **Signature**: `Component<"Collider", { readonly shape: "enum"; readonly mesh: "asset<mesh>"; readonly halfExtents: "array<f32, 3>"; readonly radius: "f32"; readonly halfHeight: "f32"; readonly friction: "f32"; read…`
- **Summary**: ECS Component: collision geometry.

### ColliderData

- **Kind**: `type`
- **Signature**: `type ColliderData = ShapeOf<SchemaOf<typeof Collider>>`
- **Summary**: Read-side row of {@link Collider}; `halfExtents` is a zero-copy view into World storage.

### ColliderShape

- **Kind**: `type`
- **Signature**: `type ColliderShape = keyof typeof ColliderShapeValue`
- **Summary**: Collider shape discriminant — 3 AI-friendly shape names.

### colliderShapeFromF32

- **Kind**: `function`
- **Signature**: `(n: number) => ColliderShape`

### ColliderShapeValue

- **Kind**: `const`
- **Signature**: `{ readonly cuboid: 0; readonly sphere: 1; readonly capsule: 2; readonly cylinder: 3; readonly cone: 4; readonly convexHull: 5; readonly trimesh: 6; }`

### ColliderSnapshot

- **Kind**: `type`
- **Signature**: `type ColliderSnapshot = Readonly<Omit<ColliderData, 'halfExtents'>> & { readonly halfExtents: PhysicsVector; }`
- **Summary**: Owned copy of a {@link Collider} row that a physics backend may retain across frames.

### CollidingEntities

- **Kind**: `component`
- **Signature**: `Component<"CollidingEntities", { readonly entities: "array<entity>"; }>`
- **Summary**: ECS Component: set of entities currently colliding with the holder entity.

### CollisionEventRecord

- **Kind**: `interface`
- **Signature**: `interface CollisionEventRecord { type; entityA; entityB; sequence }`
- **Summary**: One change of the touching state of two entities' colliders, produced by a fixed step.

| Member | Required | Type |
|---|---|---|
| `type` | yes | `'started' \| 'stopped'` |
| `entityA` | yes | `number` |
| `entityB` | yes | `number` |
| `sequence` | yes | `number` |

### collisionLayers

- **Kind**: `function`
- **Signature**: `<const Name extends string>(names: readonly Name[]) => { names: readonly Name[]; groups(memberOf: Name | readonly Name[], collidesWith?: readonly Name[] | "all"): number; query(layers: readonly Name[…`
- **Summary**: Named collision layers in place of raw bit masks.

### ConvexCompoundShapeInput

- **Kind**: `interface`
- **Signature**: `interface ConvexCompoundShapeInput { kind; pieces }`
- **Summary**: One logical shape composed of convex point sets in its local frame.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'convex-compound'` |
| `pieces` | yes | `readonly Float32Array[]` |

### createTerrainHeightfieldSync

- **Kind**: `function`
- **Signature**: `(world: World, owner: TerrainColliderOwner) => () => void`
- **Summary**: Lifecycle/pose work is driven only by the existing ECS mutation projection.

### definePhysicsPlugin

- **Kind**: `function`
- **Signature**: `<T extends PhysicsWorld | PhysicsWorld2D>(backend: PhysicsPluginBackend<T>) => Plugin.Object<PhysicsOptions | undefined>`
- **Summary**: Share native lifetime and failure handling after the caller statically selects a backend.

### Deformable

- **Kind**: `component`
- **Signature**: `Component<"Deformable", { readonly enabled: "bool"; readonly useAssetPins: "bool"; readonly gravityScale: "f32"; readonly volumeFactor: "f32"; readonly stiffnessScale: "f32"; readonly dampingScale: "…`
- **Summary**: ECS Component: opt a `Cloth` or `Flesh` entity into soft-body physics simulation.

### DeformableData

- **Kind**: `type`
- **Signature**: `type DeformableData = ShapeOf<SchemaOf<typeof Deformable>>`
- **Summary**: Read-side row of {@link Deformable}.

### DeformableError

- **Kind**: `type`
- **Signature**: `type DeformableError = | { readonly code: 'deformable-conflict'; readonly entity: number; readonly with: 'RigidBody' | 'Cloth+Flesh'; } | { readonly code: 'deformable-asset-unavailable'; readonly ent…`
- **Summary**: Why an enabled `Deformable` entity is not being simulated.

### DeformableErrorCode

- **Kind**: `type`
- **Signature**: `type DeformableErrorCode = DeformableError['code']`

### DeformableStatus

- **Kind**: `type`
- **Signature**: `type DeformableStatus = | { readonly state: 'simulating' } | { readonly state: 'failed'; readonly error: DeformableError }`
- **Summary**: Per-entity outcome of the last physics sync.

### DERIVED_PHYSICS_LIMITS

- **Kind**: `const`
- **Signature**: `Readonly<{ maxCandidates: 32; maxBatchCandidates: 4096; maxShapesPerCandidate: 64; maxConvexPiecesPerCandidate: 65536; maxHeightfieldSamples: 262144; maxCandidateBytes: number; }>`
- **Summary**: Bounded derived-physics preparation envelope.

### DerivedPhysicsAdmissionGuard

- **Kind**: `type`
- **Signature**: `type DerivedPhysicsAdmissionGuard = ( states: readonly DerivedPhysicsAdmissionState[], ) => boolean`
- **Summary**: Must be synchronous and read-only.

### DerivedPhysicsAdmissionState

- **Kind**: `interface`
- **Signature**: `interface DerivedPhysicsAdmissionState { entity; candidateId; generation; source; bodyType; position; rotation; linearVelocity, … (+2) }`
- **Summary**: Detached current Native state, sampled before any member of this batch mutates.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `candidateId` | yes | `string` |
| `generation` | yes | `number` |
| `source` | yes | `Readonly<{ sourceKey: string; revision: number }> \| undefined` |
| `bodyType` | yes | `RigidBodyType` |
| `position` | yes | `PhysicsVector` |
| `rotation` | yes | `PhysicsQuaternion` |
| `linearVelocity` | yes | `PhysicsVector` |
| `angularVelocity` | yes | `PhysicsVector` |
| `sleeping` | yes | `boolean` |

### DerivedPhysicsCandidate

- **Kind**: `interface`
- **Signature**: `interface DerivedPhysicsCandidate { candidateId; generation; owner; input; state }`
- **Summary**: Opaque-enough prepared candidate.

| Member | Required | Type |
|---|---|---|
| `candidateId` | yes | `string` |
| `generation` | yes | `number` |
| `owner` | yes | `object` |
| `input` | yes | `Readonly<DerivedPhysicsCandidateInput>` |
| `state` | yes | `DerivedPhysicsCandidateState` |

### DerivedPhysicsCandidateInput

- **Kind**: `interface`
- **Signature**: `interface DerivedPhysicsCandidateInput { entity; revision; sourceKey; inputDigest?; shapes; bodyType?; massProperties?; velocityPolicy?, … (+3) }`
- **Summary**: All data needed to prepare one body's derived shape replacement.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `revision` | yes | `number` |
| `sourceKey` | yes | `string` |
| `inputDigest` | no | `string` |
| `shapes` | yes | `readonly DerivedShapeInput[]` |
| `bodyType` | no | `RigidBodyType` |
| `massProperties` | no | `PhysicsMassProperties` |
| `velocityPolicy` | no | `PhysicsVelocityPolicy` |
| `motion` | no | `DerivedPhysicsMotion` |
| `sourceTransform` | no | `DerivedPhysicsSourceTransform` |
| `worldIdentity` | no | `object` |

### DerivedPhysicsCandidateState

- **Kind**: `type`
- **Signature**: `type DerivedPhysicsCandidateState = | 'ready' | 'queued' | 'published' | 'cancelled' | 'invalidated' | 'failed'`
- **Summary**: Candidate lifecycle visible to a consumer.

### DerivedPhysicsCollisionReceipt

- **Kind**: `interface`
- **Signature**: `interface DerivedPhysicsCollisionReceipt { publication; sourceKey; sourceTransform?; shapes }`
- **Summary**: Detached accepted collider geometry tied to the exact current publication.

| Member | Required | Type |
|---|---|---|
| `publication` | yes | `DerivedPhysicsPublication` |
| `sourceKey` | yes | `string` |
| `sourceTransform` | no | `DerivedPhysicsSourceTransform` |
| `shapes` | yes | `readonly ( \| (CollisionReceiptShapeBase & Readonly<{ readonly kind: 'convex-compound'; readonly pie…` |

### DerivedPhysicsError

- **Kind**: `class`
- **Signature**: `class DerivedPhysicsError { failure(), from(), fail() }`
- **Summary**: Closed, structured failure for the public derived-physics surface.

### DerivedPhysicsErrorCode

- **Kind**: `type`
- **Signature**: `type DerivedPhysicsErrorCode = keyof typeof DERIVED_PHYSICS_ERROR_DEFAULTS`

### DerivedPhysicsErrorDetail

- **Kind**: `interface`
- **Signature**: `interface DerivedPhysicsErrorDetail { code; entity?; candidateId?; shapeId?; expected?; actual?; reason? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `DerivedPhysicsErrorCode` |
| `entity` | no | `number` |
| `candidateId` | no | `string` |
| `shapeId` | no | `string` |
| `expected` | no | `string` |
| `actual` | no | `unknown` |
| `reason` | no | `string` |

### DerivedPhysicsFailure

- **Kind**: `interface`
- **Signature**: `interface DerivedPhysicsFailure { candidateId; entity; revision; fixedStep; error; recovery }`
- **Summary**: Structured admission failure that leaves the prior publication queryable.

| Member | Required | Type |
|---|---|---|
| `candidateId` | yes | `string` |
| `entity` | yes | `number` |
| `revision` | yes | `number` |
| `fixedStep` | yes | `number` |
| `error` | yes | `DerivedPhysicsError` |
| `recovery` | yes | `'old-state-retained' \| 'rebuild-required'` |

### DerivedPhysicsMotion

- **Kind**: `interface`
- **Signature**: `interface DerivedPhysicsMotion { centerOfMass; linearVelocity; angularVelocity; rotation? }`
- **Summary**: Consumer-visible movement state for one committed derived body.

| Member | Required | Type |
|---|---|---|
| `centerOfMass` | yes | `PhysicsVector` |
| `linearVelocity` | yes | `PhysicsVector` |
| `angularVelocity` | yes | `PhysicsVector` |
| `rotation` | no | `PhysicsQuaternion` |

### DerivedPhysicsPublication

- **Kind**: `interface`
- **Signature**: `interface DerivedPhysicsPublication { candidateId; entity; revision; fixedStep; shapeIds; generation; inputDigest }`
- **Summary**: Stable receipt emitted when a candidate becomes the committed shape set.

| Member | Required | Type |
|---|---|---|
| `candidateId` | yes | `string` |
| `entity` | yes | `number` |
| `revision` | yes | `number` |
| `fixedStep` | yes | `number` |
| `shapeIds` | yes | `readonly string[]` |
| `generation` | yes | `number` |
| `inputDigest` | yes | `string` |

### DerivedPhysicsSourceTransform

- **Kind**: `interface`
- **Signature**: `interface DerivedPhysicsSourceTransform { sceneMatrix }`
- **Summary**: Complete source-owned affine transform for a static derived body.

| Member | Required | Type |
|---|---|---|
| `sceneMatrix` | yes | `readonly number[]` |

### DerivedShapeInput

- **Kind**: `type`
- **Signature**: `type DerivedShapeInput = | ConvexCompoundShapeInput | HeightfieldShapeInput | VoxelShapeInput | TriangleMeshShapeInput | PrimitiveShapeInput`

### DerivedShapeState

- **Kind**: `interface`
- **Signature**: `interface DerivedShapeState { id; revision; entity; kind; origin; rotation; generation; sourceTransform? }`
- **Summary**: Public identity and source-local pose of an active shape.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `revision` | yes | `number` |
| `entity` | yes | `number` |
| `kind` | yes | `DerivedShapeInput['kind']` |
| `origin` | yes | `PhysicsVector` |
| `rotation` | yes | `PhysicsQuaternion` |
| `generation` | yes | `number` |
| `sourceTransform` | no | `DerivedPhysicsSourceTransform` |

### estimateDerivedPhysicsInputBytes

- **Kind**: `function`
- **Signature**: `(input: DerivedPhysicsCandidateInput) => number`
- **Summary**: Estimate retained private/public copies plus native geometry POD and metadata.

### finitePhysicsVector

- **Kind**: `function`
- **Signature**: `(value: readonly number[], size: number) => boolean`

### GridRectangle

- **Kind**: `interface`
- **Signature**: `interface GridRectangle { column; row; columns; rows }`
- **Summary**: A block of solid cells, in cell units.

| Member | Required | Type |
|---|---|---|
| `column` | yes | `number` |
| `row` | yes | `number` |
| `columns` | yes | `number` |
| `rows` | yes | `number` |

### HeightfieldShapeInput

- **Kind**: `interface`
- **Signature**: `interface HeightfieldShapeInput { kind; rows; columns; heights; scale }`
- **Summary**: Finite column-major matrix in the same bounded candidate transaction.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'heightfield'` |
| `rows` | yes | `number` |
| `columns` | yes | `number` |
| `heights` | yes | `Float32Array` |
| `scale` | yes | `PhysicsVector` |

### inspectPhysicsCapabilities

- **Kind**: `function`
- **Signature**: `(world: PhysicsWorld | undefined) => { version: 1; pointForce: boolean; bodyDynamics: boolean; sphereSweepAll: boolean; sceneQueries: boolean; sensorOverlap: boolean; solverParticipant: boolean; solv…`
- **Summary**: Interface availability only; per-body and completed-step Results remain authoritative.

### Joint

- **Kind**: `component`
- **Signature**: `Component<"Joint", { readonly kind: "enum"; readonly body: "entity"; readonly connectedTo: "entity"; readonly anchor: "array<f32, 3>"; readonly axis: "array<f32, 3>"; readonly autoConnect: "bool"; re…`
- **Summary**: ECS Component: a constraint between two `RigidBody` entities.

### JointBackendHost

- **Kind**: `interface`
- **Signature**: `interface JointBackendHost { createManagedJoints; jointBodyPose }`

| Member | Required | Type |
|---|---|---|
| `createManagedJoints` | yes | `(inputs: readonly ManagedJointInput[]) => Result<ManagedJointBinding, ManagedPhysicsFailure>` |
| `jointBodyPose` | yes | `(entity: number) => JointBodyPose \| undefined` |

### JointBodyPose

- **Kind**: `interface`
- **Signature**: `interface JointBodyPose { handle; position; rotation }`

| Member | Required | Type |
|---|---|---|
| `handle` | yes | `number` |
| `position` | yes | `{ readonly x: number; readonly y: number; readonly z: number }` |
| `rotation` | yes | `{ readonly x: number; readonly y: number; readonly z: number; readonly w: number; }` |

### JointData

- **Kind**: `type`
- **Signature**: `type JointData = ShapeOf<SchemaOf<typeof Joint>>`

### JointDrive

- **Kind**: `interface`
- **Signature**: `interface JointDrive { mode; target; stiffness; damping; maxForce? }`
- **Summary**: Motor on a hinge (radians, N·m) or a slider (metres, N).

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `'position' \| 'velocity'` |
| `target` | yes | `number` |
| `stiffness` | yes | `number` |
| `damping` | yes | `number` |
| `maxForce` | no | `number` |

### JointDriveMode

- **Kind**: `type`
- **Signature**: `type JointDriveMode = keyof typeof JointDriveValue`

### JointDriveValue

- **Kind**: `const`
- **Signature**: `{ readonly none: 0; readonly position: 1; readonly velocity: 2; }`

### JointError

- **Kind**: `type`
- **Signature**: `type JointError = | { readonly code: 'joint-body-missing'; readonly entity: number; readonly end: 'body' | 'connectedTo'; } | { readonly code: 'joint-same-body'; readonly entity: number } | { readonl…`
- **Summary**: Why an enabled `Joint` is not constraining its bodies.

### JointErrorCode

- **Kind**: `type`
- **Signature**: `type JointErrorCode = JointError['code']`

### JointKind

- **Kind**: `type`
- **Signature**: `type JointKind = keyof typeof JointKindValue`

### JointKindValue

- **Kind**: `const`
- **Signature**: `{ readonly fixed: 0; readonly hinge: 1; readonly slider: 2; readonly ball: 3; readonly distance: 4; readonly spring: 5; }`

### JointManager

- **Kind**: `class`
- **Signature**: `class JointManager { status(), errors(), sync(), read3(), reconcile(), readSignature(), keep(), create() }`

### JointStatus

- **Kind**: `type`
- **Signature**: `type JointStatus = | { readonly state: 'active' } | { readonly state: 'pending' } | { readonly state: 'failed'; readonly error: JointError }`
- **Summary**: Per-entity outcome of the last physics sync.

### ManagedJointBinding

- **Kind**: `interface`
- **Signature**: `interface ManagedJointBinding { dispose; setDrive? }`

| Member | Required | Type |
|---|---|---|
| `dispose` | yes | `() => void` |
| `setDrive` | no | `(index: number, drive: JointDrive \| undefined) => Result<void, ManagedPhysicsFailure>` |

### ManagedJointInput

- **Kind**: `type`
- **Signature**: `type ManagedJointInput = { readonly bodyA: number; readonly bodyB: number; readonly anchorA: PhysicsVector; readonly anchorB: PhysicsVector; readonly contactsEnabled?: boolean; } & ( | { readonly kin…`
- **Summary**: Ordinary body constraints; no derived geometry publication dependency.

### ManagedPhysicsError

- **Kind**: `class`
- **Signature**: `class ManagedPhysicsError { nativeFailure(), invalidMotion() }`

### ManagedPhysicsErrorCode

- **Kind**: `type`
- **Signature**: `type ManagedPhysicsErrorCode = keyof ManagedPhysicsDetails`

### ManagedPhysicsFailure

- **Kind**: `type`
- **Signature**: `type ManagedPhysicsFailure = { [Code in ManagedPhysicsErrorCode]: ManagedPhysicsError<Code>; }[ManagedPhysicsErrorCode]`

### mergeGridRectangles

- **Kind**: `function`
- **Signature**: `(columns: number, rows: number, solid: ArrayLike<number>) => GridRectangle[]`
- **Summary**: Cover every solid cell of a row-major grid exactly once with rectangles.

### MoveAndSlideOptions

- **Kind**: `type`
- **Signature**: `type MoveAndSlideOptions = | { readonly bodyMotion?: 'live'; readonly deltaTime?: number; readonly applyImpulsesToDynamicBodies?: boolean; } | { readonly bodyMotion: 'frozen'; readonly deltaTime?: ne…`
- **Summary**: Per-call policy for 3D character movement; the character itself still moves.

### NativePhysicsStepTiming

- **Kind**: `interface`
- **Signature**: `interface NativePhysicsStepTiming { nativeStepIndex; fixedStep; deltaSeconds; timingMs }`
- **Summary**: Fresh Rapier internal timings for one successfully completed native 3D step.

| Member | Required | Type |
|---|---|---|
| `nativeStepIndex` | yes | `number` |
| `fixedStep` | yes | `number` |
| `deltaSeconds` | yes | `number` |
| `timingMs` | yes | `Readonly<{ readonly step: number; readonly userChanges: number; readonly islandConstruction: number…` |

### NormalizedDerivedShapeInput

- **Kind**: `type`
- **Signature**: `type NormalizedDerivedShapeInput = DerivedShapeInput & { readonly origin: PhysicsVector; readonly rotation: PhysicsQuaternion; }`

### PHYSICS_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"wasm-load-failed" | "wasm-simd-unsupported" | "step-failed" | "invalid-body-config" | "body-not-found" | "collider-not-found" | "backend-not-registered" | "controller-requires-kinema…`
- **Summary**: Per-code `.hint` string literals SSOT.

### PHYSICS_SOLVER_MAX_PAYLOAD_BYTES

- **Kind**: `const`
- **Signature**: `number`

### PHYSICS_STARTUP_OPTIONS

- **Kind**: `resource`
- **Signature**: `Resource<Readonly<PhysicsOptions>>`

### PhysicsBodyDynamics

- **Kind**: `interface`
- **Signature**: `interface PhysicsBodyDynamics { entity; generation; completedStep; nextFixedStep; massKg; positionM; rotation; centerOfMassM, … (+5) }`
- **Summary**: Ordinary accepted dynamics, independent of derived-geometry ownership.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `generation` | yes | `number` |
| `completedStep` | yes | `number` |
| `nextFixedStep` | yes | `number` |
| `massKg` | yes | `number` |
| `positionM` | yes | `PhysicsVector` |
| `rotation` | yes | `PhysicsQuaternion` |
| `centerOfMassM` | yes | `PhysicsVector` |
| `localCenterOfMassM` | yes | `PhysicsVector` |
| `linearVelocityMps` | yes | `PhysicsVector` |
| `angularVelocityRadps` | yes | `PhysicsVector` |
| `principalInertiaKgM2` | yes | `PhysicsVector` |
| `principalInertiaLocalRotation` | yes | `PhysicsQuaternion` |

### PhysicsBodyForceInput

- **Kind**: `interface`
- **Signature**: `interface PhysicsBodyForceInput { entity; generation; fixedStep; forceN; pointM }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `generation` | yes | `number` |
| `fixedStep` | yes | `number` |
| `forceN` | yes | `PhysicsVector` |
| `pointM` | yes | `PhysicsVector` |

### PhysicsBodyObbQuery

- **Kind**: `interface`
- **Signature**: `interface PhysicsBodyObbQuery { entity; generation; completedStep; positionM; rotation; fullExtentsM; emptyAggregateLocalBounds? }`
- **Summary**: Read-only native body selection fenced to the captured accepted body and step.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `generation` | yes | `number` |
| `completedStep` | yes | `number` |
| `positionM` | yes | `PhysicsVector` |
| `rotation` | yes | `PhysicsQuaternion` |
| `fullExtentsM` | yes | `PhysicsVector` |
| `emptyAggregateLocalBounds` | no | `Readonly<{ centerM: PhysicsVector; halfExtentsM: PhysicsVector; }>` |

### PhysicsBodyTorqueInput

- **Kind**: `interface`
- **Signature**: `interface PhysicsBodyTorqueInput { entity; generation; fixedStep; torqueNm }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `generation` | yes | `number` |
| `fixedStep` | yes | `number` |
| `torqueNm` | yes | `PhysicsVector` |

### PhysicsCapabilities

- **Kind**: `type`
- **Signature**: `type PhysicsCapabilities = ReturnType<typeof inspectPhysicsCapabilities>`

### PhysicsColliderPrimitive

- **Kind**: `type`
- **Signature**: `type PhysicsColliderPrimitive = | Readonly<{ kind: 'sphere'; radiusM: number }> | Readonly<{ kind: 'capsule'; radiusM: number; halfHeightM: number }> | Readonly<{ kind: 'box'; halfExtentsM: PhysicsVe…`

### PhysicsColliderPrimitives

- **Kind**: `interface`
- **Signature**: `interface PhysicsColliderPrimitives { entity; generation; completedStep; motionDiscontinuity; positionM; rotation; scale; centerOfMassM, … (+4) }`
- **Summary**: Accepted native geometry and motion, detached from ECS edits and backend handles.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `generation` | yes | `number` |
| `completedStep` | yes | `number` |
| `motionDiscontinuity` | yes | `number` |
| `positionM` | yes | `PhysicsVector` |
| `rotation` | yes | `PhysicsQuaternion` |
| `scale` | yes | `PhysicsVector` |
| `centerOfMassM` | yes | `PhysicsVector` |
| `linearVelocityMps` | yes | `PhysicsVector` |
| `angularVelocityRadps` | yes | `PhysicsVector` |
| `rawAggregateCount` | yes | `number` |
| `elements` | yes | `readonly Readonly<{ colliderId: string; generation: number; elementIndex: number; collisionGroups: …` |

### physicsComponentsPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`
- **Summary**: Install the built-in physics component vocabulary without starting a simulation backend.

### PhysicsContactManifold

- **Kind**: `interface`
- **Signature**: `interface PhysicsContactManifold { other; shape?; otherShape?; normal; points; preSolveVelocities; normalImpulses; normalImpulse }`
- **Summary**: One native solver manifold, including a merged compound contact cluster.

| Member | Required | Type |
|---|---|---|
| `other` | yes | `number` |
| `shape` | no | `string` |
| `otherShape` | no | `string` |
| `normal` | yes | `PhysicsVector` |
| `points` | yes | `readonly PhysicsVector[]` |
| `preSolveVelocities` | yes | `readonly (PhysicsContactPointVelocities \| null)[]` |
| `normalImpulses` | yes | `readonly (number \| null)[]` |
| `normalImpulse` | yes | `number \| null` |

### PhysicsContactNeighborsSnapshot

- **Kind**: `interface`
- **Signature**: `interface PhysicsContactNeighborsSnapshot { fixedStep; deltaTime; entities }`
- **Summary**: Unique entities with a nonempty solver contact in one completed step.

| Member | Required | Type |
|---|---|---|
| `fixedStep` | yes | `number` |
| `deltaTime` | yes | `number` |
| `entities` | yes | `readonly number[]` |

### PhysicsContactNormalFilter

- **Kind**: `interface`
- **Signature**: `interface PhysicsContactNormalFilter { direction; minimumDot }`
- **Summary**: Strict world-space dot-product predicate applied to the normal toward the other entity.

| Member | Required | Type |
|---|---|---|
| `direction` | yes | `PhysicsVector` |
| `minimumDot` | yes | `number` |

### PhysicsContactPointVelocities

- **Kind**: `interface`
- **Signature**: `interface PhysicsContactPointVelocities { body; other }`
- **Summary**: Native surface-point velocities before the last CCD substep's constraint response.

| Member | Required | Type |
|---|---|---|
| `body` | yes | `PhysicsVector` |
| `other` | yes | `PhysicsVector` |

### PhysicsContactSnapshot

- **Kind**: `interface`
- **Signature**: `interface PhysicsContactSnapshot { fixedStep; deltaTime; manifolds }`
- **Summary**: Detached contact facts from one completed physics step, never collision-event history.

| Member | Required | Type |
|---|---|---|
| `fixedStep` | yes | `number` |
| `deltaTime` | yes | `number` |
| `manifolds` | yes | `readonly PhysicsContactManifold[]` |

### PhysicsDebugLines

- **Kind**: `resource`
- **Signature**: `Resource<PhysicsDebugLines>`
- **Summary**: Application-owned switch for physics debug drawing.

### PhysicsError

- **Kind**: `class`
- **Signature**: `class PhysicsError { fromDetail() }`

### PhysicsErrorCode

- **Kind**: `type`
- **Signature**: `type PhysicsErrorCode = PhysicsErrorDetail['code']`
- **Summary**: Closed `PhysicsErrorCode` union -- 8 members.

### PhysicsErrorDetail

- **Kind**: `type`
- **Signature**: `type PhysicsErrorDetail = | PhysicsWasmLoadFailedDetail | PhysicsWasmSimdUnsupportedDetail | PhysicsStepFailedDetail | PhysicsInvalidBodyConfigDetail | PhysicsBodyNotFoundDetail | PhysicsColliderNotF…`

### PhysicsFixedError

- **Kind**: `class`
- **Signature**: `class PhysicsFixedError`

### PhysicsFixedErrorCode

- **Kind**: `type`
- **Signature**: `type PhysicsFixedErrorCode = | 'fixed-body-missing' | 'fixed-input-invalid' | 'fixed-generation-stale' | 'fixed-step-stale' | 'fixed-operation-unavailable' | 'fixed-backend-failed'`

### PhysicsMassProperties

- **Kind**: `type`
- **Signature**: `type PhysicsMassProperties = | { readonly mode: 'automatic'; readonly density?: number; } | { readonly mode: 'explicit'; readonly mass: number; readonly centerOfMass: PhysicsVector; readonly principa…`
- **Summary**: Explicit or density-derived rigid-body mass properties.

### PhysicsOptions

- **Kind**: `interface`
- **Signature**: `interface PhysicsOptions { solverIterations?; asyncResultsInterpolation?; profileNativeStepTimings?; batchMode?; deterministic?; simdMode?; softSimdQuads?; parallelThreads?, … (+1) }`
- **Summary**: Startup configuration shared by the 2D and 3D physics plugins.

| Member | Required | Type |
|---|---|---|
| `solverIterations` | no | `number` |
| `asyncResultsInterpolation` | no | `boolean` |
| `profileNativeStepTimings` | no | `boolean` |
| `batchMode` | no | `'fxp1' \| 'fine-grained'` |
| `deterministic` | no | `boolean` |
| `simdMode` | no | `'auto' \| 'scalar' \| 'simd4' \| 'simd8'` |
| `softSimdQuads` | no | `boolean` |
| `parallelThreads` | no | `number` |
| `parallelBodyThreshold` | no | `number` |

### PhysicsPluginBackend

- **Kind**: `interface`
- **Signature**: `interface PhysicsPluginBackend { resource; name; load; create; registerSystems }`
- **Summary**: Backend-owned operations; this contract imports no backend implementation.

| Member | Required | Type |
|---|---|---|
| `resource` | yes | `Resource<T>` |
| `name` | yes | `string` |
| `load` | yes | `() => Promise<unknown>` |
| `create` | yes | `(native: unknown, options: PhysicsOptions) => T` |
| `registerSystems` | yes | `(world: World) => () => void` |

### PhysicsQuaternion

- **Kind**: `type`
- **Signature**: `type PhysicsQuaternion = readonly [number, number, number, number]`
- **Summary**: A portable quaternion used by derived-physics inputs.

### PhysicsQueryError

- **Kind**: `type`
- **Signature**: `type PhysicsQueryError = Readonly<{ code: 'query-input-invalid' | 'query-unavailable'; expected: string; hint: string; detail: Readonly<{ field: string; actual?: unknown }>; }>`

### PhysicsQueryResult

- **Kind**: `type`
- **Signature**: `type PhysicsQueryResult = Result<T, PhysicsQueryError>`

### PhysicsSceneQueries

- **Kind**: `interface`
- **Signature**: `interface PhysicsSceneQueries { raycastAll; castShape; castShapeBatch?; overlapShape; closestPoint }`
- **Summary**: Scene queries offered by a 3D physics backend.

| Member | Required | Type |
|---|---|---|
| `raycastAll` | yes | `(origin: Vec3 \| readonly [number, number, number], direction: Vec3 \| readonly [n…) => PhysicsQueryResult<readonly QueryHit[]>` |
| `castShape` | yes | `(shape: QueryShape, pose: QueryPose, direction: Vec3 \| readonly [number, number,…) => PhysicsQueryResult<QueryHit \| undefined>` |
| `castShapeBatch` | no | `(shape: QueryShape, queries: readonly { readonly pose: QueryPose; readonly direc…) => PhysicsQueryResult<readonly (QueryHit \| undefined)[]>` |
| `overlapShape` | yes | `(shape: QueryShape, pose: QueryPose, filter?: QueryFilter) => PhysicsQueryResult<readonly number[]>` |
| `closestPoint` | yes | `(point: Vec3 \| readonly [number, number, number], maxDistance: number, filter?: …) => PhysicsQueryResult<ClosestPointHit \| undefined>` |

### PhysicsSceneQueries2D

- **Kind**: `interface`
- **Signature**: `interface PhysicsSceneQueries2D { castShape; overlapShape }`
- **Summary**: Scene queries offered by a 2D physics backend.

| Member | Required | Type |
|---|---|---|
| `castShape` | yes | `(shape: QueryShape2D, pose: QueryPose2D, direction: Vector2, maxDistance: number…) => PhysicsQueryResult<QueryHit2D \| undefined>` |
| `overlapShape` | yes | `(shape: QueryShape2D, pose: QueryPose2D, filter?: QueryFilter) => PhysicsQueryResult<readonly number[]>` |

### PhysicsSensorOverlap

- **Kind**: `interface`
- **Signature**: `interface PhysicsSensorOverlap { colliderId; entity; generation; bodyGeneration; collisionGroups }`
- **Summary**: Opaque collider identity; generation changes even when its body survives.

| Member | Required | Type |
|---|---|---|
| `colliderId` | yes | `string` |
| `entity` | yes | `number` |
| `generation` | yes | `number` |
| `bodyGeneration` | yes | `number` |
| `collisionGroups` | yes | `number` |

### PhysicsSensorOverlaps

- **Kind**: `interface`
- **Signature**: `interface PhysicsSensorOverlaps { rootEntity; rootGeneration; completedStep; current; entered; exited; stale }`

| Member | Required | Type |
|---|---|---|
| `rootEntity` | yes | `number` |
| `rootGeneration` | yes | `number` |
| `completedStep` | yes | `number` |
| `current` | yes | `readonly PhysicsSensorOverlap[]` |
| `entered` | yes | `readonly PhysicsSensorOverlap[]` |
| `exited` | yes | `readonly PhysicsSensorOverlap[]` |
| `stale` | yes | `readonly PhysicsSensorOverlap[]` |

### PhysicsSet

- **Kind**: `system`
- **Signature**: `SystemSet`

### PhysicsSimulation

- **Kind**: `system`
- **Signature**: `SystemSet`

### PhysicsSimulationControl

- **Kind**: `resource`
- **Signature**: `Resource<PhysicsSimulationControl>`
- **Summary**: Application-owned automatic-step policy.

### physicsSimulationRunning

- **Kind**: `function`
- **Signature**: `(world: World) => boolean`
- **Summary**: Backend scheduling condition; sync, writeback and entity retirement remain active.

### PhysicsSolverClock

- **Kind**: `type`
- **Signature**: `type PhysicsSolverClock = Readonly<{ completedStep: number; simulationTimeSeconds: number; externalTimeSeconds: number; resultsTimeSeconds: number; interpolationDelaySteps: number; }>`

### PhysicsSolverOutput

- **Kind**: `type`
- **Signature**: `type PhysicsSolverOutput = Omit<PhysicsSolverTask, 'payload'> & Readonly<{ outputTimestampSeconds: number; completedStep: number; inputReleased: true; result: Result<Uint8Array, PhysicsFixedError>; }>`

### PhysicsSolverParticipant

- **Kind**: `interface`
- **Signature**: `interface PhysicsSolverParticipant { execution; asyncResults; capacity; submit; cancel; drain; inspect; dispose }`

| Member | Required | Type |
|---|---|---|
| `execution` | yes | `'inline-solver' \| 'worker-solver'` |
| `asyncResults` | yes | `boolean` |
| `capacity` | yes | `number` |
| `submit` | yes | `(input: PhysicsSolverTask) => Result<void, PhysicsFixedError>` |
| `cancel` | yes | `(taskId: number) => boolean` |
| `drain` | yes | `() => readonly PhysicsSolverOutput[]` |
| `inspect` | yes | `() => Readonly<{ queued: number; awaitingCompletion: number; outp…` |
| `dispose` | yes | `() => void` |

### PhysicsSolverParticipantInput

- **Kind**: `interface`
- **Signature**: `interface PhysicsSolverParticipantInput { id; capacity; preSimulate?; workerUrl? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `capacity` | yes | `number` |
| `preSimulate` | no | `( input: PhysicsSolverTask, context: PhysicsSolverStepContext, ) => Result<Uint8Array, PhysicsFixed…` |
| `workerUrl` | no | `string` |

### PhysicsSolverStepContext

- **Kind**: `interface`
- **Signature**: `interface PhysicsSolverStepContext { solveStep; deltaSeconds; timestampSeconds; getBodyDynamics; applyForceAtPoint; applyTorque; raycast; traceTerrainDown }`
- **Summary**: Valid only during this participant's callback, before the native integration.

| Member | Required | Type |
|---|---|---|
| `solveStep` | yes | `number` |
| `deltaSeconds` | yes | `number` |
| `timestampSeconds` | yes | `number` |
| `getBodyDynamics` | yes | `(entity: number) => Result<PhysicsBodyDynamics, PhysicsFixedError>` |
| `applyForceAtPoint` | yes | `(input: PhysicsBodyForceInput) => Result<void, PhysicsFixedError>` |
| `applyTorque` | yes | `(input: PhysicsBodyTorqueInput) => Result<void, PhysicsFixedError>` |
| `raycast` | yes | `PhysicsWorld['raycast']` |
| `traceTerrainDown` | yes | `(positionM: readonly [number, number, number], terrainEntities: readonly number[…) => number \| undefined` |

### PhysicsSolverTask

- **Kind**: `type`
- **Signature**: `type PhysicsSolverTask = Readonly<{ taskId: number; entity: number; entityGeneration: number; sourceStep: number; solveStep: number; referenceTimeSeconds: number; snapshotHash: string; payload: Uint8…`

### PhysicsSweepError

- **Kind**: `type`
- **Signature**: `type PhysicsSweepError = Readonly<{ code: 'sweep-input-invalid' | 'sweep-unavailable'; expected: string; hint: string; detail: Readonly<{ field: string; actual?: unknown }>; }>`

### PhysicsSync

- **Kind**: `system`
- **Signature**: `SystemSet`

### PhysicsVector

- **Kind**: `type`
- **Signature**: `type PhysicsVector = readonly [number, number, number]`
- **Summary**: A portable three-component vector used by derived-physics inputs.

### PhysicsVelocityPolicy

- **Kind**: `type`
- **Signature**: `type PhysicsVelocityPolicy = 'preserve' | 'reset'`
- **Summary**: How a topology replacement carries the committed body's motion.

### PhysicsWasmHost

- **Kind**: `interface`
- **Signature**: `interface PhysicsWasmHost { now; readWasm; instantiate }`
- **Summary**: Hosts read and instantiate the same immutable published physics module.

| Member | Required | Type |
|---|---|---|
| `now` | yes | `() => number` |
| `readWasm` | yes | `() => Promise<Uint8Array>` |
| `instantiate` | yes | `(imports: Readonly<Record<string, Readonly<Record<string, unknown>>>>) => Promise<{ readonly instance: { readonly exports: Record<str…` |

### PhysicsWorld

- **Kind**: `interface`
- **Signature**: `interface PhysicsWorld { observeNativeStepTiming?; getSolverClock?; createSolverParticipant?; getSensorOverlaps?; getCommittedBodyDynamics?; getCommittedColliderPrimitives?; intersectsCommittedBodyObb?; applyBodyForceAtPoint?, … (+80) }`
- **Summary**: PhysicsWorld Resource interface — the engine-side API surface for physics operations.

### PhysicsWorld2D

- **Kind**: `interface`
- **Signature**: `interface PhysicsWorld2D { dispose; collisionEvents; setGravity; getGravity; raycast; teleport; moveAndSlide; step, … (+4) }`
- **Summary**: 2D PhysicsWorld Resource interface.

| Member | Required | Type |
|---|---|---|
| `dispose` | yes | `() => void` |
| `collisionEvents` | yes | `(after?: number) => readonly CollisionEventRecord[]` |
| `setGravity` | yes | `(gravity: Vec2) => void` |
| `getGravity` | yes | `() => Vec2` |
| `raycast` | yes | `(origin: Vec2, direction: Vec2, maxDist: number, filterMask?: number) => RaycastHit2D \| undefined` |
| `teleport` | yes | `(entity: number, position: Vec2, rotation: number) => void` |
| `moveAndSlide` | yes | `(entity: number, desiredDelta: Vec2) => Vec2` |
| `step` | yes | `(deltaTime: number) => void` |
| `getBodyCount` | yes | `() => number` |
| `hasBody` | yes | `(entity: number) => boolean` |
| `getJointStatus` | yes | `(entity: number) => JointStatus \| undefined` |
| `getJointErrors` | yes | `() => readonly JointError[]` |

### PhysicsWorld2DResource

- **Kind**: `resource`
- **Signature**: `Resource<PhysicsWorld2D>`

### PhysicsWorldResource

- **Kind**: `resource`
- **Signature**: `Resource<PhysicsWorld>`

### PhysicsWritebackPhase

- **Kind**: `system`
- **Signature**: `SystemSet`

### preserveCenterOfMassVelocity

- **Kind**: `function`
- **Signature**: `(linearVelocity: PhysicsVector, angularVelocity: PhysicsVector, previousWorldCom: PhysicsVector, nextWorldCom: PhysicsVector) => PhysicsVector`
- **Summary**: The required linear velocity correction for a committed COM change.

### PrimitiveShapeInput

- **Kind**: `type`
- **Signature**: `type PrimitiveShapeInput = DerivedShapeBase & ( | { readonly kind: 'cuboid'; readonly halfExtents: PhysicsVector } | { readonly kind: 'sphere'; readonly radius: number } | { readonly kind: 'capsule';…`
- **Summary**: Exact native primitives in the same local-pose transaction as generated geometry.

### QueryFilter

- **Kind**: `interface`
- **Signature**: `interface QueryFilter { groups?; excludeEntities?; includeSensors? }`
- **Summary**: Which colliders a query may report.

| Member | Required | Type |
|---|---|---|
| `groups` | no | `number` |
| `excludeEntities` | no | `readonly number[]` |
| `includeSensors` | no | `boolean` |

### QueryHit

- **Kind**: `interface`
- **Signature**: `interface QueryHit { entity; point; normal; distance }`
- **Summary**: One surface found by a ray or a moving shape.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `point` | yes | `Vec3` |
| `normal` | yes | `Vec3` |
| `distance` | yes | `number` |

### QueryHit2D

- **Kind**: `interface`
- **Signature**: `interface QueryHit2D { entity; point; normal; distance }`
- **Summary**: One surface found by a moving 2D shape.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `point` | yes | `Vec2` |
| `normal` | yes | `Vec2` |
| `distance` | yes | `number` |

### QueryPose

- **Kind**: `interface`
- **Signature**: `interface QueryPose { position; rotation? }`
- **Summary**: Pose of a query shape.

| Member | Required | Type |
|---|---|---|
| `position` | yes | `Vec3 \| readonly [number, number, number]` |
| `rotation` | no | `PhysicsQuaternion` |

### QueryPose2D

- **Kind**: `interface`
- **Signature**: `interface QueryPose2D { position; rotation? }`
- **Summary**: Pose of a 2D query shape.

| Member | Required | Type |
|---|---|---|
| `position` | yes | `Vector2` |
| `rotation` | no | `number` |

### QueryShape

- **Kind**: `type`
- **Signature**: `type QueryShape = | { readonly kind: 'sphere'; readonly radius: number } | { readonly kind: 'box'; readonly halfExtents: Vec3 | readonly [number, number, number] } | { readonly kind: 'capsule'; reado…`
- **Summary**: Convex shape used by a cast or an overlap.

### QueryShape2D

- **Kind**: `type`
- **Signature**: `type QueryShape2D = | { readonly kind: 'sphere'; readonly radius: number } | { readonly kind: 'box'; readonly halfExtents: Vector2 } | { readonly kind: 'capsule'; readonly radius: number; readonly ha…`
- **Summary**: Convex shape used by a 2D cast or overlap.

### RaycastHit

- **Kind**: `interface`
- **Signature**: `interface RaycastHit { entity; point; normal; timeOfImpact }`
- **Summary**: Raycast hit result — returned by `PhysicsWorld.raycast()`.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `point` | yes | `Vec3` |
| `normal` | yes | `Vec3` |
| `timeOfImpact` | yes | `number` |

### RaycastHit2D

- **Kind**: `interface`
- **Signature**: `interface RaycastHit2D { entity; point; normal; timeOfImpact }`
- **Summary**: 2D raycast hit result.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `point` | yes | `Vec2` |
| `normal` | yes | `Vec2` |
| `timeOfImpact` | yes | `number` |

### RaycastOptions

- **Kind**: `interface`
- **Signature**: `interface RaycastOptions { excludeEntities? }`
- **Summary**: Native 3D ray filtering, applied before nearest-hit selection.

| Member | Required | Type |
|---|---|---|
| `excludeEntities` | no | `readonly number[]` |

### readCharacterController

- **Kind**: `function`
- **Signature**: `(world: World | undefined, entity: number) => CharacterControllerData`

### registerPhysicsComponents

- **Kind**: `function`
- **Signature**: `(world: World) => () => void`
- **Summary**: Install the physics component vocabulary in a World and release its leases on teardown.

### removeCollisionPair

- **Kind**: `function`
- **Signature**: `(pairs: Pairs, a: number, b: number, ensureEmpty?: boolean) => boolean`

### RigidBody

- **Kind**: `component`
- **Signature**: `Component<"RigidBody", { readonly type: "enum"; readonly mass: "f32"; readonly linearDamping: "f32"; readonly angularDamping: "f32"; readonly gravityScale: "f32"; readonly ccdEnabled: "bool"; readonl…`
- **Summary**: ECS Component: rigid body physics properties.

### RigidBodyType

- **Kind**: `type`
- **Signature**: `type RigidBodyType = 'static' | 'dynamic' | 'kinematic'`
- **Summary**: RigidBody motion type — 3-state discriminant mirroring Rapier's Dynamic / Fixed / KinematicPositionBased triplet.

### rigidBodyTypeFromF32

- **Kind**: `function`
- **Signature**: `(n: number) => RigidBodyType`

### RigidBodyTypeValue

- **Kind**: `const`
- **Signature**: `{ readonly static: 0; readonly dynamic: 1; readonly kinematic: 2; }`

### snapshotCollider

- **Kind**: `function`
- **Signature**: `(data: ColliderData) => ColliderSnapshot`

### snapshotCollisionPairs

- **Kind**: `function`
- **Signature**: `(pairs: Pairs) => Pairs`

### SoftBodyAnisotropicWeave

- **Kind**: `interface`
- **Signature**: `interface SoftBodyAnisotropicWeave { warp; weft; shear }`
- **Summary**: Anisotropic weave coefficients for cloth soft bodies (warp/weft/shear).

| Member | Required | Type |
|---|---|---|
| `warp` | yes | `SoftBodySpringCoefficients` |
| `weft` | yes | `SoftBodySpringCoefficients` |
| `shear` | yes | `SoftBodySpringCoefficients` |

### SoftBodyCellModelName

- **Kind**: `type`
- **Signature**: `type SoftBodyCellModelName = 'volume' | 'corotational' | 'neohookean'`
- **Summary**: Constitutive cell model for tetrahedral/triangular soft bodies.

### SoftBodyClearKinematicTargetsDesc

- **Kind**: `interface`
- **Signature**: `interface SoftBodyClearKinematicTargetsDesc { body }`
- **Summary**: Low-level clear kinematic targets targeting a SoftBodyRef.

| Member | Required | Type |
|---|---|---|
| `body` | yes | `SoftBodyRef` |

### SoftBodyClearKinematicTargetsInput

- **Kind**: `interface`
- **Signature**: `interface SoftBodyClearKinematicTargetsInput { indices?; unpin? }`
- **Summary**: Clear kinematic targets on an ECS deformable entity so springs can settle.

| Member | Required | Type |
|---|---|---|
| `indices` | no | `readonly number[]` |
| `unpin` | no | `boolean` |

### SoftBodyClothDesc

- **Kind**: `interface`
- **Signature**: `interface SoftBodyClothDesc { origin; du; dv; nu; nv; naturalFrequency?; dampingRatio?; particleMass?, … (+12) }`
- **Summary**: Cloth grid constructor matching Rapier `SoftBodyDesc.cloth(origin, du, dv, nu, nv)`.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `PhysicsVector` |
| `du` | yes | `PhysicsVector` |
| `dv` | yes | `PhysicsVector` |
| `nu` | yes | `number` |
| `nv` | yes | `number` |
| `naturalFrequency` | no | `number` |
| `dampingRatio` | no | `number` |
| `particleMass` | no | `number` |
| `particleRadius` | no | `number` |
| `linearDamping` | no | `number` |
| `gravityScale` | no | `number` |
| `selfContacts` | no | `boolean` |
| `tensionOnly` | no | `boolean` |
| `anisotropic` | no | `SoftBodyAnisotropicWeave` |
| `material` | no | `SoftBodyMaterialDesc` |
| `friction` | no | `number` |
| `restitution` | no | `number` |
| `collisionGroups` | no | `number` |
| `solverGroups` | no | `number` |
| `pinnedParticles` | no | `readonly number[]` |

### SoftBodyCreateResult

- **Kind**: `type`
- **Signature**: `type SoftBodyCreateResult = Result<SoftBodyRef, ManagedPhysicsFailure>`

### SoftBodyCuboidDesc

- **Kind**: `interface`
- **Signature**: `interface SoftBodyCuboidDesc { center; halfExtents; nx; ny; nz; naturalFrequency?; dampingRatio?; particleMass?, … (+14) }`
- **Summary**: Tetrahedral cuboid lattice soft body matching Rapier `SoftBodyDesc.cuboid`.

| Member | Required | Type |
|---|---|---|
| `center` | yes | `PhysicsVector` |
| `halfExtents` | yes | `PhysicsVector` |
| `nx` | yes | `number` |
| `ny` | yes | `number` |
| `nz` | yes | `number` |
| `naturalFrequency` | no | `number` |
| `dampingRatio` | no | `number` |
| `particleMass` | no | `number` |
| `particleRadius` | no | `number` |
| `linearDamping` | no | `number` |
| `gravityScale` | no | `number` |
| `volumePreservation` | no | `boolean` |
| `volumeFactor` | no | `number` |
| `cellModel` | no | `SoftBodyCellModelName` |
| `solver` | no | `SoftBodySolverName` |
| `selfContacts` | no | `boolean` |
| `material` | no | `SoftBodyMaterialDesc` |
| `friction` | no | `number` |
| `restitution` | no | `number` |
| `collisionGroups` | no | `number` |
| `solverGroups` | no | `number` |
| `pinnedParticles` | no | `readonly number[]` |

### SoftBodyImpulseDesc

- **Kind**: `interface`
- **Signature**: `interface SoftBodyImpulseDesc { body }`
- **Summary**: Impulse applied to a low-level SoftBodyRef.

| Member | Required | Type |
|---|---|---|
| `body` | yes | `SoftBodyRef` |

### SoftBodyImpulseInput

- **Kind**: `interface`
- **Signature**: `interface SoftBodyImpulseInput { impulse; point?; falloffRadius? }`
- **Summary**: Impulse parameters for an ECS deformable entity.

| Member | Required | Type |
|---|---|---|
| `impulse` | yes | `PhysicsVector` |
| `point` | no | `PhysicsVector` |
| `falloffRadius` | no | `number` |

### SoftBodyKinematicTargetsDesc

- **Kind**: `interface`
- **Signature**: `interface SoftBodyKinematicTargetsDesc { body }`
- **Summary**: Low-level kinematic targets targeting a SoftBodyRef.

| Member | Required | Type |
|---|---|---|
| `body` | yes | `SoftBodyRef` |

### SoftBodyKinematicTargetsInput

- **Kind**: `interface`
- **Signature**: `interface SoftBodyKinematicTargetsInput { indices; positions; holdMode? }`
- **Summary**: Primary kinematic particle target channel for an ECS deformable entity.

| Member | Required | Type |
|---|---|---|
| `indices` | yes | `readonly number[]` |
| `positions` | yes | `readonly PhysicsVector[]` |
| `holdMode` | no | `'hard' \| 'kinematic-only'` |

### SoftBodyMaterialDesc

- **Kind**: `interface`
- **Signature**: `interface SoftBodyMaterialDesc { edgeSoftness?; bendSoftness?; volumeSoftness?; shapeMatchingSoftness?; youngModulus?; poissonRatio?; elasticDampingRatio?; plasticYield?, … (+7) }`
- **Summary**: Rapier 0.36+ soft-body material properties (elasticity, plasticity, tearing).

| Member | Required | Type |
|---|---|---|
| `edgeSoftness` | no | `SoftBodySpringCoefficients` |
| `bendSoftness` | no | `SoftBodySpringCoefficients` |
| `volumeSoftness` | no | `SoftBodySpringCoefficients` |
| `shapeMatchingSoftness` | no | `SoftBodySpringCoefficients` |
| `youngModulus` | no | `number` |
| `poissonRatio` | no | `number` |
| `elasticDampingRatio` | no | `number` |
| `plasticYield` | no | `number` |
| `plasticCreep` | no | `number` |
| `plasticMax` | no | `number` |
| `deformationDamping` | no | `number` |
| `tearStrain` | no | `number \| null` |
| `tearForce` | no | `number \| null` |
| `tearSmoothing` | no | `number` |
| `maxTearsPerStep` | no | `number` |

### SoftBodyParticleHit

- **Kind**: `interface`
- **Signature**: `interface SoftBodyParticleHit { index; position; distance }`
- **Summary**: One picked particle hit returned by `pickDeformableParticles`.

| Member | Required | Type |
|---|---|---|
| `index` | yes | `number` |
| `position` | yes | `PhysicsVector` |
| `distance` | yes | `number` |

### SoftBodyParticleImpulsesDesc

- **Kind**: `interface`
- **Signature**: `interface SoftBodyParticleImpulsesDesc { body }`
- **Summary**: Per-particle impulses for a low-level SoftBodyRef.

| Member | Required | Type |
|---|---|---|
| `body` | yes | `SoftBodyRef` |

### SoftBodyParticleImpulsesInput

- **Kind**: `interface`
- **Signature**: `interface SoftBodyParticleImpulsesInput { impulses; indices? }`
- **Summary**: Per-particle impulses for an ECS deformable entity (wind, localized forces).

| Member | Required | Type |
|---|---|---|
| `impulses` | yes | `Float32Array` |
| `indices` | no | `readonly number[]` |

### SoftBodyParticleSnapshot

- **Kind**: `interface`
- **Signature**: `interface SoftBodyParticleSnapshot { count; positions; velocities }`
- **Summary**: Detached particle buffer owned by the caller after each read.

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `positions` | yes | `Float32Array` |
| `velocities` | yes | `Float32Array` |

### SoftBodyParticlesResult

- **Kind**: `type`
- **Signature**: `type SoftBodyParticlesResult = Result<SoftBodyParticleSnapshot, ManagedPhysicsFailure>`

### SoftBodyPickQuery

- **Kind**: `interface`
- **Signature**: `interface SoftBodyPickQuery { origin; direction?; radius; depthWindow?; excludePinned? }`
- **Summary**: Point-sphere or ray-tube particle pick query on an ECS deformable entity.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `PhysicsVector` |
| `direction` | no | `PhysicsVector` |
| `radius` | yes | `number` |
| `depthWindow` | no | `number` |
| `excludePinned` | no | `boolean` |

### SoftBodyRef

- **Kind**: `interface`
- **Signature**: `interface SoftBodyRef { handle }`
- **Summary**: Opaque low-level soft-body identity.

| Member | Required | Type |
|---|---|---|
| `handle` | yes | `number` |

### SoftBodyShiftDesc

- **Kind**: `interface`
- **Signature**: `interface SoftBodyShiftDesc { body; delta }`
- **Summary**: Translate every SoftBody particle by a world-space delta.

| Member | Required | Type |
|---|---|---|
| `body` | yes | `SoftBodyRef` |
| `delta` | yes | `PhysicsVector` |

### SoftBodySolverName

- **Kind**: `type`
- **Signature**: `type SoftBodySolverName = 'constraints' | 'fem'`
- **Summary**: Solver strategy for soft-body cell elasticity.

### SoftBodySpringCoefficients

- **Kind**: `interface`
- **Signature**: `interface SoftBodySpringCoefficients { naturalFrequency; dampingRatio }`
- **Summary**: Spring stiffness expressed as natural frequency (Hz) and damping ratio.

| Member | Required | Type |
|---|---|---|
| `naturalFrequency` | yes | `number` |
| `dampingRatio` | yes | `number` |

### SoftBodyTearEventSnapshot

- **Kind**: `interface`
- **Signature**: `interface SoftBodyTearEventSnapshot { softBody; topologyVersion }`
- **Summary**: Tear/cut event published after a completed soft-body topology change.

| Member | Required | Type |
|---|---|---|
| `softBody` | yes | `number` |
| `topologyVersion` | yes | `number` |

### SoftBodyTearEventsResult

- **Kind**: `type`
- **Signature**: `type SoftBodyTearEventsResult = Result< readonly SoftBodyTearEventSnapshot[], ManagedPhysicsFailure >`

### SoftBodyTetrahedraDesc

- **Kind**: `interface`
- **Signature**: `interface SoftBodyTetrahedraDesc { vertices; tetrahedra; naturalFrequency?; dampingRatio?; particleMass?; particleRadius?; linearDamping?; gravityScale?, … (+11) }`
- **Summary**: General tetrahedral soft body whose particles match `vertices` 1:1.

| Member | Required | Type |
|---|---|---|
| `vertices` | yes | `Float32Array` |
| `tetrahedra` | yes | `Uint32Array` |
| `naturalFrequency` | no | `number` |
| `dampingRatio` | no | `number` |
| `particleMass` | no | `number` |
| `particleRadius` | no | `number` |
| `linearDamping` | no | `number` |
| `gravityScale` | no | `number` |
| `volumePreservation` | no | `boolean` |
| `volumeFactor` | no | `number` |
| `cellModel` | no | `SoftBodyCellModelName` |
| `solver` | no | `SoftBodySolverName` |
| `selfContacts` | no | `boolean` |
| `material` | no | `SoftBodyMaterialDesc` |
| `friction` | no | `number` |
| `restitution` | no | `number` |
| `collisionGroups` | no | `number` |
| `solverGroups` | no | `number` |
| `pinnedParticles` | no | `readonly number[]` |

### SoftBodyTopologyResult

- **Kind**: `type`
- **Signature**: `type SoftBodyTopologyResult = Result<SoftBodyTopologySnapshot, ManagedPhysicsFailure>`

### SoftBodyTopologySnapshot

- **Kind**: `interface`
- **Signature**: `interface SoftBodyTopologySnapshot { topologyVersion; boundary; edges; edgeStress; cells; cellStress; pieces }`
- **Summary**: Detached topology and stress snapshot for diagnostics.

| Member | Required | Type |
|---|---|---|
| `topologyVersion` | yes | `number` |
| `boundary` | yes | `Uint32Array` |
| `edges` | yes | `Uint32Array` |
| `edgeStress` | yes | `Float32Array` |
| `cells` | yes | `Uint32Array` |
| `cellStress` | yes | `Float32Array` |
| `pieces` | yes | `readonly number[]` |

### SoftBodyTrimeshDesc

- **Kind**: `interface`
- **Signature**: `interface SoftBodyTrimeshDesc { vertices; indices; bendEdges?; edges?; softEdgeCount?; softEdgeSoftness?; naturalFrequency?; dampingRatio?, … (+14) }`
- **Summary**: Triangle-mesh soft body whose particles match `vertices` 1:1.

| Member | Required | Type |
|---|---|---|
| `vertices` | yes | `Float32Array` |
| `indices` | yes | `Uint32Array` |
| `bendEdges` | no | `Uint32Array` |
| `edges` | no | `Uint32Array` |
| `softEdgeCount` | no | `number` |
| `softEdgeSoftness` | no | `SoftBodySpringCoefficients` |
| `naturalFrequency` | no | `number` |
| `dampingRatio` | no | `number` |
| `particleMass` | no | `number` |
| `particleRadius` | no | `number` |
| `linearDamping` | no | `number` |
| `gravityScale` | no | `number` |
| `selfContacts` | no | `boolean` |
| `tensionOnly` | no | `boolean` |
| `shapeMatching` | no | `boolean` |
| `material` | no | `SoftBodyMaterialDesc` |
| `volumePreservation` | no | `boolean` |
| `friction` | no | `number` |
| `restitution` | no | `number` |
| `collisionGroups` | no | `number` |
| `solverGroups` | no | `number` |
| `pinnedParticles` | no | `readonly number[]` |

### SoftBodyVoidResult

- **Kind**: `type`
- **Signature**: `type SoftBodyVoidResult = Result<void, ManagedPhysicsFailure>`

### SphereSweepHit

- **Kind**: `interface`
- **Signature**: `interface SphereSweepHit { entity; colliderId; timeOfImpact; point; normal; initialOverlap }`
- **Summary**: Detached hit of a sphere moving from start to end; TOI is in [0, 1].

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `colliderId` | yes | `number` |
| `timeOfImpact` | yes | `number` |
| `point` | yes | `Vec3` |
| `normal` | yes | `Vec3` |
| `initialOverlap` | yes | `boolean` |

### stepCharacterMotor

- **Kind**: `function`
- **Signature**: `(world: World, physics: PhysicsWorld, entity: EntityHandle, intent: CharacterMotorIntent, dt: number) => Vec3`
- **Summary**: Advance one character by one fixed step and return the displacement applied.

### TerrainColliderOwner

- **Kind**: `interface`
- **Signature**: `interface TerrainColliderOwner { replace; remove }`

| Member | Required | Type |
|---|---|---|
| `replace` | yes | `(entity: EntityHandle, asset: number) => void` |
| `remove` | yes | `(entity: EntityHandle) => void` |

### TriangleMeshShapeInput

- **Kind**: `interface`
- **Signature**: `interface TriangleMeshShapeInput { kind; vertices; indices }`
- **Summary**: Static indexed triangle mesh retained as one Rapier trimesh collider.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'trimesh'` |
| `vertices` | yes | `Float32Array` |
| `indices` | yes | `Uint32Array` |

### unitPhysicsQuaternion

- **Kind**: `function`
- **Signature**: `(value: readonly number[]) => boolean`

### validateAdditionalSolverIterations

- **Kind**: `function`
- **Signature**: `(value: number) => number`
- **Summary**: Validate bounded authored solver precision before a backend mutates native state.

### validateAsyncResultsInterpolation

- **Kind**: `function`
- **Signature**: `(value?: boolean) => boolean`

### validateManagedJoints

- **Kind**: `function`
- **Signature**: `(inputs: readonly ManagedJointInput[]) => Result<void, ManagedPhysicsFailure>`

### validateMassProperties

- **Kind**: `function`
- **Signature**: `(properties: PhysicsMassProperties | undefined) => Result<PhysicsMassProperties | undefined, DerivedPhysicsError>`
- **Summary**: Validate explicit mass/inertia values before touching the backend.

### validateProfileNativeStepTimings

- **Kind**: `function`
- **Signature**: `(value?: boolean) => boolean`

### validateSolverIterations

- **Kind**: `function`
- **Signature**: `(value?: number) => number`
- **Summary**: Validate before allocating a native World; never silently clamp authored precision.

### validJointDrive

- **Kind**: `function`
- **Signature**: `(drive: JointDrive | undefined) => boolean`
- **Summary**: Structural validity of a drive; shared by creation and retargeting.

### validPrimitiveDimensions

- **Kind**: `function`
- **Signature**: `(shape: { readonly kind: "sphere"; readonly radius: number; } | { readonly kind: "cuboid"; readonly halfExtents: PhysicsVector; } | { readonly kind: "capsule"; readonly radius: number; readonly halfH…`
- **Summary**: Validate native f32 primitive shape dimensions shared by derived shapes and sweeps.

### VoxelShapeInput

- **Kind**: `interface`
- **Signature**: `interface VoxelShapeInput { kind; regions; voxelSize }`
- **Summary**: Union of half-open integer boxes in a uniform local voxel grid.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'voxels'` |
| `regions` | yes | `Int32Array` |
| `voxelSize` | yes | `PhysicsVector` |

### Wind

- **Kind**: `resource`
- **Signature**: `Resource<Wind>`
- **Summary**: Application-owned wind.

### writebackCollisionPairs

- **Kind**: `function`
- **Signature**: `(pairs: Pairs, world: World, component: Component) => void`
