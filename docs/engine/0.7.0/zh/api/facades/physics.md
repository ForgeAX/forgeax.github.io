# @forgeax/engine/physics

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 151 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/physics';
```

## 导出符号

### addCollisionPair

- **类型**: `function`
- **签名**: `(pairs: Pairs, a: number, b: number) => boolean`
- **说明**: Add both directions once; backends own retirement and empty writeback rows.

### BodyMassProperties

- **类型**: `interface`
- **签名**: `interface BodyMassProperties { mass; inverseMass; centerOfMass; effectiveInverseMass; inverseInertia }`
- **说明**: Detached native mass response; effective values include current body type and axis locks.

| 成员 | 必填 | 类型 |
|---|---|---|
| `mass` | 是 | `number` |
| `inverseMass` | 是 | `number` |
| `centerOfMass` | 是 | `PhysicsVector` |
| `effectiveInverseMass` | 是 | `PhysicsVector` |
| `inverseInertia` | 是 | `readonly [ number, number, number, number, number, number, number, number, number, ]` |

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

### clonePhysicsConstraintInput

- **类型**: `function`
- **签名**: `(input: PhysicsConstraintInput) => PhysicsConstraintInput`
- **说明**: Immutable owned POD, including nested endpoint, limit and motor facts.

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

### CollisionEvent

- **类型**: `const`
- **签名**: `"__CollisionEvent__"`
- **说明**: CollisionEvent constant — identifies the collision event type.

### CollisionEventPayload

- **类型**: `interface`
- **签名**: `interface CollisionEventPayload { type; entityA; entityB; contactPoint; contactNormal }`
- **说明**: Collision event payload — per-contact-pair event emitted during Writeback.

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'started' \| 'stopped'` |
| `entityA` | 是 | `number` |
| `entityB` | 是 | `number` |
| `contactPoint` | 是 | `Vec3` |
| `contactNormal` | 是 | `Vec3` |

### ConvexCompoundShapeInput

- **类型**: `interface`
- **签名**: `interface ConvexCompoundShapeInput { kind; pieces; nativeLayout? }`
- **说明**: One logical shape composed of convex point sets in its local frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'convex-compound'` |
| `pieces` | 是 | `readonly Float32Array[]` |
| `nativeLayout` | 否 | `'spatial-groups-16'` |

### createTerrainHeightfieldSync

- **类型**: `function`
- **签名**: `(world: World, owner: TerrainColliderOwner) => () => void`
- **说明**: Lifecycle/pose work is driven only by the existing ECS mutation projection.

### definePhysicsPlugin

- **类型**: `function`
- **签名**: `<T extends PhysicsWorld | PhysicsWorld2D>(backend: PhysicsPluginBackend<T>) => Plugin.Object<PhysicsOptions | undefined>`
- **说明**: Share native lifetime and failure handling after the caller statically selects a backend.

### DERIVED_PHYSICS_LIMITS

- **类型**: `const`
- **签名**: `Readonly<{ maxCandidates: 32; maxBatchCandidates: 4096; maxShapesPerCandidate: 64; maxConstraintsPerCandidate: 64; maxConvexPiecesPerCandidate: 65536; maxHeightfieldSamples: 262144; maxCandidateBytes…`
- **说明**: Bounded derived-physics preparation envelope.

### DerivedBodyTypeCandidateInput

- **类型**: `interface`
- **签名**: `interface DerivedBodyTypeCandidateInput { publication; bodyType }`
- **说明**: Reuse the current owned shape publication while changing only native motion type.

| 成员 | 必填 | 类型 |
|---|---|---|
| `publication` | 是 | `DerivedPhysicsPublication` |
| `bodyType` | 是 | `RigidBodyType` |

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
- **签名**: `interface DerivedPhysicsCandidateInput { entity; revision; sourceKey; inputDigest?; shapes; bodyType?; massProperties?; velocityPolicy?, … (+4) }`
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
| `constraints` | 否 | `readonly PhysicsConstraintInput[]` |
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
- **签名**: `interface DerivedPhysicsErrorDetail { code; entity?; candidateId?; shapeId?; constraintId?; expected?; actual?; reason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `DerivedPhysicsErrorCode` |
| `entity` | 否 | `number` |
| `candidateId` | 否 | `string` |
| `shapeId` | 否 | `string` |
| `constraintId` | 否 | `string` |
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

### DerivedPhysicsSnapshot

- **类型**: `interface`
- **签名**: `interface DerivedPhysicsSnapshot { generation; fixedStep; bodies }`
- **说明**: Portable recovery input produced from a committed derived state.

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `fixedStep` | 是 | `number` |
| `bodies` | 是 | `readonly (Omit< DerivedPhysicsCandidateInput, 'inputDigest' \| 'worldIdentity' \| 'constraints' > & {…` |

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
- **签名**: `(world: PhysicsWorld | undefined) => { version: 1; pointForce: boolean; bodyDynamics: boolean; sphereSweepAll: boolean; sensorOverlap: boolean; solverParticipant: boolean; solverClock: boolean; }`
- **说明**: Interface availability only; per-body and completed-step Results remain authoritative.

### ManagedJointBinding

- **类型**: `interface`
- **签名**: `interface ManagedJointBinding { dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dispose` | 是 | `() => void` |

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

### normalizeConvexCompoundShapeInput

- **类型**: `function`
- **签名**: `(input: ConvexCompoundShapeInput) => Result<NormalizedDerivedShapeInput, DerivedPhysicsError>`
- **说明**: Snapshot ordinary convex geometry before native resources are created.

### NormalizedDerivedShapeInput

- **类型**: `type`
- **签名**: `type NormalizedDerivedShapeInput = DerivedShapeInput & { readonly origin: PhysicsVector; readonly rotation: PhysicsQuaternion; }`

### normalizeHeightfieldShapeInput

- **类型**: `function`
- **签名**: `(input: HeightfieldShapeInput) => Result<NormalizedDerivedShapeInput, DerivedPhysicsError>`
- **说明**: Reject holes and malformed matrices before allocating any native collider.

### normalizePrimitiveShapeInput

- **类型**: `function`
- **签名**: `(input: PrimitiveShapeInput) => Result<NormalizedDerivedShapeInput, DerivedPhysicsError>`
- **说明**: Copy native primitive metadata, rejecting dimensions that vanish or overflow in f32.

### normalizeTriangleMeshShapeInput

- **类型**: `function`
- **签名**: `(input: TriangleMeshShapeInput) => Result<NormalizedDerivedShapeInput, DerivedPhysicsError>`
- **说明**: Reject holes and malformed matrices before allocating any native collider.

### normalizeVoxelShapeInput

- **类型**: `function`
- **签名**: `(input: VoxelShapeInput) => Result<NormalizedDerivedShapeInput, DerivedPhysicsError>`

### PairIsolationError

- **类型**: `class`
- **签名**: `class PairIsolationError { fail() }`

### PairIsolationErrorCode

- **类型**: `type`
- **签名**: `type PairIsolationErrorCode = keyof typeof PAIR_ISOLATION_DEFAULTS`

### PairIsolationInput

- **类型**: `interface`
- **签名**: `interface PairIsolationInput { worldIdentity; entityA; entityB }`
- **说明**: The exact owning ECS World and complete generation-bearing entity handles.

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldIdentity` | 是 | `object` |
| `entityA` | 是 | `number` |
| `entityB` | 是 | `number` |

### PairIsolationLease

- **类型**: `interface`
- **签名**: `interface PairIsolationLease { release }`
- **说明**: One bounded reference to an exact body pair; repeated release is harmless.

| 成员 | 必填 | 类型 |
|---|---|---|
| `release` | 是 | `() => Result<void, PairIsolationError>` |

### PHYSICS_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<"wasm-load-failed" | "wasm-simd-unsupported" | "step-failed" | "invalid-body-config" | "body-not-found" | "collider-not-found" | "backend-not-registered" | "controller-requires-kinema…`
- **说明**: Per-code `.hint` string literals SSOT (plan-strategy D-5 lock-in).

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

### PhysicsConstraintBodyDependency

- **类型**: `interface`
- **签名**: `interface PhysicsConstraintBodyDependency { sourceKey; revision }`
- **说明**: Stable producer identity and revision for one constraint endpoint.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceKey` | 是 | `string` |
| `revision` | 是 | `number` |

### PhysicsConstraintInput

- **类型**: `type`
- **签名**: `type PhysicsConstraintInput = { readonly id: string; readonly revision: number; readonly bodyA: number; readonly bodyB: number; readonly bodyASource: PhysicsConstraintBodyDependency; readonly bodyBSo…`
- **说明**: Stable, consumer-owned constraint input.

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

### PhysicsContactObservation

- **类型**: `interface`
- **签名**: `interface PhysicsContactObservation { phase; fixedStep; entityA; entityB; shapeA?; shapeB?; point?; normal? }`
- **说明**: Real backend contact observation, including stable shape identity when known.

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `'started' \| 'stopped'` |
| `fixedStep` | 是 | `number` |
| `entityA` | 是 | `number` |
| `entityB` | 是 | `number` |
| `shapeA` | 否 | `string` |
| `shapeB` | 否 | `string` |
| `point` | 否 | `PhysicsVector` |
| `normal` | 否 | `PhysicsVector` |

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

### PhysicsError

- **类型**: `class`
- **签名**: `class PhysicsError { fromDetail() }`
- **说明**: Structured physics error -- four-field surface (`.code` / `.expected` / `.hint` / `.detail`) structurally parallel to `@forgeax/engine-types` `AssetError` + `AudioError` + `GltfError` (charter P4 cons

### PhysicsErrorCode

- **类型**: `type`
- **签名**: `type PhysicsErrorCode = PhysicsErrorDetail['code']`
- **说明**: Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11).

### PhysicsErrorDetail

- **类型**: `type`
- **签名**: `type PhysicsErrorDetail = | PhysicsWasmLoadFailedDetail | PhysicsWasmSimdUnsupportedDetail | PhysicsStepFailedDetail | PhysicsInvalidBodyConfigDetail | PhysicsBodyNotFoundDetail | PhysicsColliderNotF…`
- **说明**: Discriminated detail union for `PhysicsError`, narrowed per `PhysicsError.code`.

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
- **签名**: `interface PhysicsOptions { solverIterations?; asyncResultsInterpolation?; profileNativeStepTimings? }`
- **说明**: Startup configuration shared by the 2D and 3D physics plugins.

| 成员 | 必填 | 类型 |
|---|---|---|
| `solverIterations` | 否 | `number` |
| `asyncResultsInterpolation` | 否 | `boolean` |
| `profileNativeStepTimings` | 否 | `boolean` |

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

- **类型**: `class`
- **签名**: `class PhysicsQueryError`

### PhysicsQueryErrorCode

- **类型**: `type`
- **签名**: `type PhysicsQueryErrorCode = keyof PhysicsQueryDetails`

### PhysicsQueryFailure

- **类型**: `type`
- **签名**: `type PhysicsQueryFailure = { [Code in PhysicsQueryErrorCode]: PhysicsQueryError<Code>; }[PhysicsQueryErrorCode]`

### PhysicsQueryField

- **类型**: `type`
- **签名**: `type PhysicsQueryField = keyof PhysicsSweepQuery | 'radius' | 'shape' | 'rotation' | 'query'`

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

### PhysicsSweepQuery

- **类型**: `interface`
- **签名**: `interface PhysicsSweepQuery { origin; motion; maxHits; filterMask?; excludeEntities?; includeSensors?; initialOverlap? }`
- **说明**: Shared read-only 3D volume query policy.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `PhysicsVector` |
| `motion` | 是 | `PhysicsVector` |
| `maxHits` | 是 | `number` |
| `filterMask` | 否 | `number` |
| `excludeEntities` | 否 | `readonly number[]` |
| `includeSensors` | 否 | `boolean` |
| `initialOverlap` | 否 | `'report' \| 'ignore'` |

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
- **签名**: `interface PhysicsWorld { sweepSphere?; sweepShape?; observeNativeStepTiming?; getSolverClock?; createSolverParticipant?; getSensorOverlaps?; getCommittedBodyDynamics?; getCommittedColliderPrimitives?, … (+62) }`
- **说明**: PhysicsWorld Resource interface — the engine-side API surface for physics operations.

### PhysicsWorld2D

- **类型**: `interface`
- **签名**: `interface PhysicsWorld2D { dispose; setGravity; getGravity; raycast; teleport; moveAndSlide; step; getBodyCount, … (+1) }`
- **说明**: 2D PhysicsWorld Resource interface.

| 成员 | 必填 | 类型 |
|---|---|---|
| `dispose` | 是 | `() => void` |
| `setGravity` | 是 | `(gravity: Vec2) => void` |
| `getGravity` | 是 | `() => Vec2` |
| `raycast` | 是 | `(origin: Vec2, direction: Vec2, maxDist: number, filterMask?: number) => RaycastHit2D \| undefined` |
| `teleport` | 是 | `(entity: number, position: Vec2, rotation: number) => void` |
| `moveAndSlide` | 是 | `(entity: number, desiredDelta: Vec2) => Vec2` |
| `step` | 是 | `(deltaTime: number) => void` |
| `getBodyCount` | 是 | `() => number` |
| `hasBody` | 是 | `(entity: number) => boolean` |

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

### ShapeSweepContact

- **类型**: `interface`
- **签名**: `interface ShapeSweepContact { entity; point; normal; fraction }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `point` | 是 | `PhysicsVector` |
| `normal` | 是 | `PhysicsVector` |
| `fraction` | 是 | `number` |

### ShapeSweepQuery

- **类型**: `interface`
- **签名**: `interface ShapeSweepQuery { shape; rotation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shape` | 是 | `SweepShape` |
| `rotation` | 否 | `PhysicsQuaternion` |

### ShapeSweepResult

- **类型**: `interface`
- **签名**: `interface ShapeSweepResult { hits; truncated }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hits` | 是 | `readonly ShapeSweepContact[]` |
| `truncated` | 是 | `boolean` |

### snapshotCollider

- **类型**: `function`
- **签名**: `(data: ColliderData) => ColliderSnapshot`

### snapshotCollisionPairs

- **类型**: `function`
- **签名**: `(pairs: Pairs) => Pairs`

### SphereSweepContact

- **类型**: `interface`
- **签名**: `interface SphereSweepContact {  }`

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

### SphereSweepQuery

- **类型**: `interface`
- **签名**: `interface SphereSweepQuery { radius }`
- **说明**: A sphere sweep uses the same first-impact batch and detached contact witnesses.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |

### SphereSweepResult

- **类型**: `interface`
- **签名**: `interface SphereSweepResult { hits }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hits` | 是 | `readonly SphereSweepContact[]` |

### SweepShape

- **类型**: `type`
- **签名**: `type SweepShape = | { readonly kind: 'sphere'; readonly radius: number } | { readonly kind: 'cuboid'; readonly halfExtents: PhysicsVector } | { readonly kind: 'capsule'; readonly radius: number; read…`
- **说明**: Convex primitive geometry in local axes; capsule/cylinder use the local Y axis.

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

### validatePhysicsSweepQuery

- **类型**: `function`
- **签名**: `(input: PhysicsSweepQuery) => Result<void, PhysicsQueryFailure>`

### validateProfileNativeStepTimings

- **类型**: `function`
- **签名**: `(value?: boolean) => boolean`

### validateShapeSweepQuery

- **类型**: `function`
- **签名**: `(input: ShapeSweepQuery) => Result<void, PhysicsQueryFailure>`

### validateSolverIterations

- **类型**: `function`
- **签名**: `(value?: number) => number`
- **说明**: Validate before allocating a native World; never silently clamp authored precision.

### validateSphereSweepQuery

- **类型**: `function`
- **签名**: `(input: SphereSweepQuery) => Result<void, PhysicsQueryFailure>`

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

### writebackCollisionPairs

- **类型**: `function`
- **签名**: `(pairs: Pairs, world: World, component: Component) => void`
