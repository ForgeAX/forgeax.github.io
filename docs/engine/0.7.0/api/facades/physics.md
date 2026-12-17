# @forgeax/engine/physics

> ForgeAX Engine 0.7.0 · Tier: `game` · 151 exports

Physics component schemas, resource contracts, and backend-neutral plugin lifetime.

```ts
import { ... } from '@forgeax/engine/physics';
```

## Exports

### addCollisionPair

- **Kind**: `function`
- **Signature**: `(pairs: Pairs, a: number, b: number) => boolean`
- **Summary**: Add both directions once; backends own retirement and empty writeback rows.

### BodyMassProperties

- **Kind**: `interface`
- **Signature**: `interface BodyMassProperties { mass; inverseMass; centerOfMass; effectiveInverseMass; inverseInertia }`
- **Summary**: Detached native mass response; effective values include current body type and axis locks.

| Member | Required | Type |
|---|---|---|
| `mass` | yes | `number` |
| `inverseMass` | yes | `number` |
| `centerOfMass` | yes | `PhysicsVector` |
| `effectiveInverseMass` | yes | `PhysicsVector` |
| `inverseInertia` | yes | `readonly [ number, number, number, number, number, number, number, number, number, ]` |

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

### clonePhysicsConstraintInput

- **Kind**: `function`
- **Signature**: `(input: PhysicsConstraintInput) => PhysicsConstraintInput`
- **Summary**: Immutable owned POD, including nested endpoint, limit and motor facts.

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

### CollisionEvent

- **Kind**: `const`
- **Signature**: `"__CollisionEvent__"`
- **Summary**: CollisionEvent constant — identifies the collision event type.

### CollisionEventPayload

- **Kind**: `interface`
- **Signature**: `interface CollisionEventPayload { type; entityA; entityB; contactPoint; contactNormal }`
- **Summary**: Collision event payload — per-contact-pair event emitted during Writeback.

| Member | Required | Type |
|---|---|---|
| `type` | yes | `'started' \| 'stopped'` |
| `entityA` | yes | `number` |
| `entityB` | yes | `number` |
| `contactPoint` | yes | `Vec3` |
| `contactNormal` | yes | `Vec3` |

### ConvexCompoundShapeInput

- **Kind**: `interface`
- **Signature**: `interface ConvexCompoundShapeInput { kind; pieces; nativeLayout? }`
- **Summary**: One logical shape composed of convex point sets in its local frame.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'convex-compound'` |
| `pieces` | yes | `readonly Float32Array[]` |
| `nativeLayout` | no | `'spatial-groups-16'` |

### createTerrainHeightfieldSync

- **Kind**: `function`
- **Signature**: `(world: World, owner: TerrainColliderOwner) => () => void`
- **Summary**: Lifecycle/pose work is driven only by the existing ECS mutation projection.

### definePhysicsPlugin

- **Kind**: `function`
- **Signature**: `<T extends PhysicsWorld | PhysicsWorld2D>(backend: PhysicsPluginBackend<T>) => Plugin.Object<PhysicsOptions | undefined>`
- **Summary**: Share native lifetime and failure handling after the caller statically selects a backend.

### DERIVED_PHYSICS_LIMITS

- **Kind**: `const`
- **Signature**: `Readonly<{ maxCandidates: 32; maxBatchCandidates: 4096; maxShapesPerCandidate: 64; maxConstraintsPerCandidate: 64; maxConvexPiecesPerCandidate: 65536; maxHeightfieldSamples: 262144; maxCandidateBytes…`
- **Summary**: Bounded derived-physics preparation envelope.

### DerivedBodyTypeCandidateInput

- **Kind**: `interface`
- **Signature**: `interface DerivedBodyTypeCandidateInput { publication; bodyType }`
- **Summary**: Reuse the current owned shape publication while changing only native motion type.

| Member | Required | Type |
|---|---|---|
| `publication` | yes | `DerivedPhysicsPublication` |
| `bodyType` | yes | `RigidBodyType` |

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
- **Signature**: `interface DerivedPhysicsCandidateInput { entity; revision; sourceKey; inputDigest?; shapes; bodyType?; massProperties?; velocityPolicy?, … (+4) }`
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
| `constraints` | no | `readonly PhysicsConstraintInput[]` |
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
- **Signature**: `interface DerivedPhysicsErrorDetail { code; entity?; candidateId?; shapeId?; constraintId?; expected?; actual?; reason? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `DerivedPhysicsErrorCode` |
| `entity` | no | `number` |
| `candidateId` | no | `string` |
| `shapeId` | no | `string` |
| `constraintId` | no | `string` |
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

### DerivedPhysicsSnapshot

- **Kind**: `interface`
- **Signature**: `interface DerivedPhysicsSnapshot { generation; fixedStep; bodies }`
- **Summary**: Portable recovery input produced from a committed derived state.

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `fixedStep` | yes | `number` |
| `bodies` | yes | `readonly (Omit< DerivedPhysicsCandidateInput, 'inputDigest' \| 'worldIdentity' \| 'constraints' > & {…` |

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
- **Signature**: `(world: PhysicsWorld | undefined) => { version: 1; pointForce: boolean; bodyDynamics: boolean; sphereSweepAll: boolean; sensorOverlap: boolean; solverParticipant: boolean; solverClock: boolean; }`
- **Summary**: Interface availability only; per-body and completed-step Results remain authoritative.

### ManagedJointBinding

- **Kind**: `interface`
- **Signature**: `interface ManagedJointBinding { dispose }`

| Member | Required | Type |
|---|---|---|
| `dispose` | yes | `() => void` |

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

### normalizeConvexCompoundShapeInput

- **Kind**: `function`
- **Signature**: `(input: ConvexCompoundShapeInput) => Result<NormalizedDerivedShapeInput, DerivedPhysicsError>`
- **Summary**: Snapshot ordinary convex geometry before native resources are created.

### NormalizedDerivedShapeInput

- **Kind**: `type`
- **Signature**: `type NormalizedDerivedShapeInput = DerivedShapeInput & { readonly origin: PhysicsVector; readonly rotation: PhysicsQuaternion; }`

### normalizeHeightfieldShapeInput

- **Kind**: `function`
- **Signature**: `(input: HeightfieldShapeInput) => Result<NormalizedDerivedShapeInput, DerivedPhysicsError>`
- **Summary**: Reject holes and malformed matrices before allocating any native collider.

### normalizePrimitiveShapeInput

- **Kind**: `function`
- **Signature**: `(input: PrimitiveShapeInput) => Result<NormalizedDerivedShapeInput, DerivedPhysicsError>`
- **Summary**: Copy native primitive metadata, rejecting dimensions that vanish or overflow in f32.

### normalizeTriangleMeshShapeInput

- **Kind**: `function`
- **Signature**: `(input: TriangleMeshShapeInput) => Result<NormalizedDerivedShapeInput, DerivedPhysicsError>`
- **Summary**: Reject holes and malformed matrices before allocating any native collider.

### normalizeVoxelShapeInput

- **Kind**: `function`
- **Signature**: `(input: VoxelShapeInput) => Result<NormalizedDerivedShapeInput, DerivedPhysicsError>`

### PairIsolationError

- **Kind**: `class`
- **Signature**: `class PairIsolationError { fail() }`

### PairIsolationErrorCode

- **Kind**: `type`
- **Signature**: `type PairIsolationErrorCode = keyof typeof PAIR_ISOLATION_DEFAULTS`

### PairIsolationInput

- **Kind**: `interface`
- **Signature**: `interface PairIsolationInput { worldIdentity; entityA; entityB }`
- **Summary**: The exact owning ECS World and complete generation-bearing entity handles.

| Member | Required | Type |
|---|---|---|
| `worldIdentity` | yes | `object` |
| `entityA` | yes | `number` |
| `entityB` | yes | `number` |

### PairIsolationLease

- **Kind**: `interface`
- **Signature**: `interface PairIsolationLease { release }`
- **Summary**: One bounded reference to an exact body pair; repeated release is harmless.

| Member | Required | Type |
|---|---|---|
| `release` | yes | `() => Result<void, PairIsolationError>` |

### PHYSICS_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"wasm-load-failed" | "wasm-simd-unsupported" | "step-failed" | "invalid-body-config" | "body-not-found" | "collider-not-found" | "backend-not-registered" | "controller-requires-kinema…`
- **Summary**: Per-code `.hint` string literals SSOT (plan-strategy D-5 lock-in).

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

### PhysicsConstraintBodyDependency

- **Kind**: `interface`
- **Signature**: `interface PhysicsConstraintBodyDependency { sourceKey; revision }`
- **Summary**: Stable producer identity and revision for one constraint endpoint.

| Member | Required | Type |
|---|---|---|
| `sourceKey` | yes | `string` |
| `revision` | yes | `number` |

### PhysicsConstraintInput

- **Kind**: `type`
- **Signature**: `type PhysicsConstraintInput = { readonly id: string; readonly revision: number; readonly bodyA: number; readonly bodyB: number; readonly bodyASource: PhysicsConstraintBodyDependency; readonly bodyBSo…`
- **Summary**: Stable, consumer-owned constraint input.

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

### PhysicsContactObservation

- **Kind**: `interface`
- **Signature**: `interface PhysicsContactObservation { phase; fixedStep; entityA; entityB; shapeA?; shapeB?; point?; normal? }`
- **Summary**: Real backend contact observation, including stable shape identity when known.

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `'started' \| 'stopped'` |
| `fixedStep` | yes | `number` |
| `entityA` | yes | `number` |
| `entityB` | yes | `number` |
| `shapeA` | no | `string` |
| `shapeB` | no | `string` |
| `point` | no | `PhysicsVector` |
| `normal` | no | `PhysicsVector` |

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

### PhysicsError

- **Kind**: `class`
- **Signature**: `class PhysicsError { fromDetail() }`
- **Summary**: Structured physics error -- four-field surface (`.code` / `.expected` / `.hint` / `.detail`) structurally parallel to `@forgeax/engine-types` `AssetError` + `AudioError` + `GltfError` (charter P4 cons

### PhysicsErrorCode

- **Kind**: `type`
- **Signature**: `type PhysicsErrorCode = PhysicsErrorDetail['code']`
- **Summary**: Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11).

### PhysicsErrorDetail

- **Kind**: `type`
- **Signature**: `type PhysicsErrorDetail = | PhysicsWasmLoadFailedDetail | PhysicsWasmSimdUnsupportedDetail | PhysicsStepFailedDetail | PhysicsInvalidBodyConfigDetail | PhysicsBodyNotFoundDetail | PhysicsColliderNotF…`
- **Summary**: Discriminated detail union for `PhysicsError`, narrowed per `PhysicsError.code`.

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
- **Signature**: `interface PhysicsOptions { solverIterations?; asyncResultsInterpolation?; profileNativeStepTimings? }`
- **Summary**: Startup configuration shared by the 2D and 3D physics plugins.

| Member | Required | Type |
|---|---|---|
| `solverIterations` | no | `number` |
| `asyncResultsInterpolation` | no | `boolean` |
| `profileNativeStepTimings` | no | `boolean` |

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

- **Kind**: `class`
- **Signature**: `class PhysicsQueryError`

### PhysicsQueryErrorCode

- **Kind**: `type`
- **Signature**: `type PhysicsQueryErrorCode = keyof PhysicsQueryDetails`

### PhysicsQueryFailure

- **Kind**: `type`
- **Signature**: `type PhysicsQueryFailure = { [Code in PhysicsQueryErrorCode]: PhysicsQueryError<Code>; }[PhysicsQueryErrorCode]`

### PhysicsQueryField

- **Kind**: `type`
- **Signature**: `type PhysicsQueryField = keyof PhysicsSweepQuery | 'radius' | 'shape' | 'rotation' | 'query'`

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

### PhysicsSweepQuery

- **Kind**: `interface`
- **Signature**: `interface PhysicsSweepQuery { origin; motion; maxHits; filterMask?; excludeEntities?; includeSensors?; initialOverlap? }`
- **Summary**: Shared read-only 3D volume query policy.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `PhysicsVector` |
| `motion` | yes | `PhysicsVector` |
| `maxHits` | yes | `number` |
| `filterMask` | no | `number` |
| `excludeEntities` | no | `readonly number[]` |
| `includeSensors` | no | `boolean` |
| `initialOverlap` | no | `'report' \| 'ignore'` |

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
- **Signature**: `interface PhysicsWorld { sweepSphere?; sweepShape?; observeNativeStepTiming?; getSolverClock?; createSolverParticipant?; getSensorOverlaps?; getCommittedBodyDynamics?; getCommittedColliderPrimitives?, … (+62) }`
- **Summary**: PhysicsWorld Resource interface — the engine-side API surface for physics operations.

### PhysicsWorld2D

- **Kind**: `interface`
- **Signature**: `interface PhysicsWorld2D { dispose; setGravity; getGravity; raycast; teleport; moveAndSlide; step; getBodyCount, … (+1) }`
- **Summary**: 2D PhysicsWorld Resource interface.

| Member | Required | Type |
|---|---|---|
| `dispose` | yes | `() => void` |
| `setGravity` | yes | `(gravity: Vec2) => void` |
| `getGravity` | yes | `() => Vec2` |
| `raycast` | yes | `(origin: Vec2, direction: Vec2, maxDist: number, filterMask?: number) => RaycastHit2D \| undefined` |
| `teleport` | yes | `(entity: number, position: Vec2, rotation: number) => void` |
| `moveAndSlide` | yes | `(entity: number, desiredDelta: Vec2) => Vec2` |
| `step` | yes | `(deltaTime: number) => void` |
| `getBodyCount` | yes | `() => number` |
| `hasBody` | yes | `(entity: number) => boolean` |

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

### ShapeSweepContact

- **Kind**: `interface`
- **Signature**: `interface ShapeSweepContact { entity; point; normal; fraction }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `point` | yes | `PhysicsVector` |
| `normal` | yes | `PhysicsVector` |
| `fraction` | yes | `number` |

### ShapeSweepQuery

- **Kind**: `interface`
- **Signature**: `interface ShapeSweepQuery { shape; rotation? }`

| Member | Required | Type |
|---|---|---|
| `shape` | yes | `SweepShape` |
| `rotation` | no | `PhysicsQuaternion` |

### ShapeSweepResult

- **Kind**: `interface`
- **Signature**: `interface ShapeSweepResult { hits; truncated }`

| Member | Required | Type |
|---|---|---|
| `hits` | yes | `readonly ShapeSweepContact[]` |
| `truncated` | yes | `boolean` |

### snapshotCollider

- **Kind**: `function`
- **Signature**: `(data: ColliderData) => ColliderSnapshot`

### snapshotCollisionPairs

- **Kind**: `function`
- **Signature**: `(pairs: Pairs) => Pairs`

### SphereSweepContact

- **Kind**: `interface`
- **Signature**: `interface SphereSweepContact {  }`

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

### SphereSweepQuery

- **Kind**: `interface`
- **Signature**: `interface SphereSweepQuery { radius }`
- **Summary**: A sphere sweep uses the same first-impact batch and detached contact witnesses.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |

### SphereSweepResult

- **Kind**: `interface`
- **Signature**: `interface SphereSweepResult { hits }`

| Member | Required | Type |
|---|---|---|
| `hits` | yes | `readonly SphereSweepContact[]` |

### SweepShape

- **Kind**: `type`
- **Signature**: `type SweepShape = | { readonly kind: 'sphere'; readonly radius: number } | { readonly kind: 'cuboid'; readonly halfExtents: PhysicsVector } | { readonly kind: 'capsule'; readonly radius: number; read…`
- **Summary**: Convex primitive geometry in local axes; capsule/cylinder use the local Y axis.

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

### validatePhysicsSweepQuery

- **Kind**: `function`
- **Signature**: `(input: PhysicsSweepQuery) => Result<void, PhysicsQueryFailure>`

### validateProfileNativeStepTimings

- **Kind**: `function`
- **Signature**: `(value?: boolean) => boolean`

### validateShapeSweepQuery

- **Kind**: `function`
- **Signature**: `(input: ShapeSweepQuery) => Result<void, PhysicsQueryFailure>`

### validateSolverIterations

- **Kind**: `function`
- **Signature**: `(value?: number) => number`
- **Summary**: Validate before allocating a native World; never silently clamp authored precision.

### validateSphereSweepQuery

- **Kind**: `function`
- **Signature**: `(input: SphereSweepQuery) => Result<void, PhysicsQueryFailure>`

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

### writebackCollisionPairs

- **Kind**: `function`
- **Signature**: `(pairs: Pairs, world: World, component: Component) => void`
