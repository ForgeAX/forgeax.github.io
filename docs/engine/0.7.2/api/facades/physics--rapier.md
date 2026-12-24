# @forgeax/engine/physics/rapier

> ForgeAX Engine 0.7.2 · Tier: `game` · 67 exports

Physics component schemas, resource contracts, and backend-neutral plugin lifetime.

```ts
import { ... } from '@forgeax/engine/physics/rapier';
```

## Exports

### align4

- **Kind**: `function`
- **Signature**: `(n: number) => number`

### CharacterUpVector

- **Kind**: `interface`
- **Signature**: `interface CharacterUpVector { x; y; z }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `z` | yes | `number` |

### configureRapierRigidBodyDesc

- **Kind**: `function`
- **Signature**: `<F extends RapierBodyDescFactory<RapierBodyDescLike>>(factory: F, rigidBody: PhysicsRigidBodyConfig) => { readonly desc: ReturnType<F["fixed"]>; readonly bodyType: RigidBodyType; }`
- **Summary**: Configure RigidBodyDesc policy for Rapier 3D.

### createFfiCallCounters

- **Kind**: `function`
- **Signature**: `() => Fxp1FfiCallCounters`

### createFxp1RapierModule

- **Kind**: `function`
- **Signature**: `(dim?: 3) => Readonly<{ isFxp1Module: true; dim: 3; init: () => Promise<void>; version: () => string; reserveMemory: (_bytes?: number) => void; World: Fxp1WorldConstructor; RigidBody: typeof Fxp1Rigi…`

### createNativeRapierLoader

- **Kind**: `function`
- **Signature**: `<M>(label: string, loadBinding: () => Promise<{ initialize(host: PhysicsWasmHost): Promise<M>; }>) => { initialize(host: PhysicsWasmHost): Promise<M | PhysicsError>; load(): Promise<M | PhysicsError>…`

### decodeUtf8

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => string`

### DEFAULT_CHARACTER_UP

- **Kind**: `const`
- **Signature**: `CharacterUpVector`

### definePhysicsCollisionSyncSystem

- **Kind**: `function`
- **Signature**: `<W extends { writebackCollidingEntities(world: World, component: Component): void; finalizeDerivedFixedStep?: () => void; }>(name: string, after: System<readonly []>, writebackSet: SystemSet | undefi…`

### definePhysicsStepSystem

- **Kind**: `function`
- **Signature**: `(name: string, after: System<readonly []>, simulationSet: SystemSet, runIf: (world: World) => boolean, getWorld: (world: World) => { step(dt: number): void; } | undefined) => System<readonly []>`

### encodeUtf8

- **Kind**: `function`
- **Signature**: `(str: string) => Uint8Array`

### FXP1_FLAG

- **Kind**: `const`
- **Signature**: `{ readonly EMIT_COUNTERS: number; readonly EMIT_SOFT_VERTICES: number; readonly EMIT_ACTIVE_VELOCITIES: number; readonly EMIT_CONTACT_EVENTS: number; readonly EMIT_SLEEP_TRANSITIONS: number; readonly…`

### FXP1_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `16`

### FXP1_MAGIC

- **Kind**: `const`
- **Signature**: `827349062`

### FXP1_OP

- **Kind**: `const`
- **Signature**: `{ readonly SET_WORLD_CONFIG: 1; readonly UPSERT_RIGID_BODY: 2; readonly REMOVE_RIGID_BODY: 3; readonly SET_BODY_POSE_VEL_BATCH: 4; readonly APPLY_FORCES_IMPULSES_BATCH: 5; readonly UPSERT_SHARED_GEOM…`

### FXP1_VERSION

- **Kind**: `const`
- **Signature**: `1`

### Fxp1FfiCallCounters

- **Kind**: `interface`
- **Signature**: `interface Fxp1FfiCallCounters { execCalls; queryCalls; snapshotCalls; restoreCalls; totalCalls }`

| Member | Required | Type |
|---|---|---|
| `execCalls` | yes | `number` |
| `queryCalls` | yes | `number` |
| `snapshotCalls` | yes | `number` |
| `restoreCalls` | yes | `number` |
| `totalCalls` | yes | `number` |

### Fxp1RapierModule

- **Kind**: `type`
- **Signature**: `type Fxp1RapierModule = ReturnType<typeof createFxp1RapierModule>`

### Fxp1StepCounters

- **Kind**: `interface`
- **Signature**: `interface Fxp1StepCounters { stepTotalMs; broadPhaseMs; narrowPhaseMs; islandMs; solverMs; ccdMs; userSyncMs; usedParallel }`

| Member | Required | Type |
|---|---|---|
| `stepTotalMs` | yes | `number` |
| `broadPhaseMs` | yes | `number` |
| `narrowPhaseMs` | yes | `number` |
| `islandMs` | yes | `number` |
| `solverMs` | yes | `number` |
| `ccdMs` | yes | `number` |
| `userSyncMs` | yes | `number` |
| `usedParallel` | yes | `boolean` |

### Fxp1StreamEncoder

- **Kind**: `class`
- **Signature**: `class Fxp1StreamEncoder { reset(), addStreamFlags(), ensure(), beginRecord(), endRecord(), patchU32(), putU8(), putI8() }`
- **Summary**: Reusable zero-allocation binary encoder for both FXP1 command streams and FXPQ query streams.

### Fxp1World

- **Kind**: `class`
- **Signature**: `class Fxp1World { resetFfiCallCount(), configureNativeOptions(), pickCapNum(), pickCapBool(), pickCapOptionalStrings(), getNativeCapabilities(), buildWorldConfig(), allocHandle() }`

### Fxp1WorldConstructor

- **Kind**: `interface`
- **Signature**: `interface Fxp1WorldConstructor { restoreSnapshot }`

| Member | Required | Type |
|---|---|---|
| `restoreSnapshot` | yes | `(data: Uint8Array) => Fxp1World` |

### Fxp1WorldInitOptions

- **Kind**: `interface`
- **Signature**: `interface Fxp1WorldInitOptions { batchMode?; deterministic?; simdMode?; softSimdQuads?; parallelThreads?; parallelBodyThreshold?; solverIterations?; dt?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `batchMode` | no | `PhysicsBatchMode \| undefined` |
| `deterministic` | no | `boolean \| undefined` |
| `simdMode` | no | `PhysicsNativeSimdMode \| undefined` |
| `softSimdQuads` | no | `boolean \| undefined` |
| `parallelThreads` | no | `number \| undefined` |
| `parallelBodyThreshold` | no | `number \| undefined` |
| `solverIterations` | no | `number \| undefined` |
| `dt` | no | `number \| undefined` |
| `existingNativeHandle` | no | `bigint \| undefined` |

### FXPQ_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `16`

### FXPQ_MAGIC

- **Kind**: `const`
- **Signature**: `1364219974`

### FXPQ_OP

- **Kind**: `const`
- **Signature**: `{ readonly RAYCAST: 1; readonly RAYCAST_ALL: 2; readonly CAST_SHAPE: 3; readonly OVERLAP_SHAPE: 4; readonly CLOSEST_POINT: 5; readonly POINT_PROJECTION: 6; readonly SWEEP_SPHERE_ALL: 7; readonly CONT…`

### FXPQ_VERSION

- **Kind**: `const`
- **Signature**: `1`

### FXPR_EVENT_KIND

- **Kind**: `const`
- **Signature**: `{ readonly COLLISION_STARTED: 1; readonly COLLISION_STOPPED: 2; readonly SENSOR_ENTERED: 3; readonly SENSOR_EXITED: 4; readonly CONTACT_FORCE: 5; readonly SOFT_BODY_TEAR: 6; }`

### FXPR_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `32`

### FXPR_MAGIC

- **Kind**: `const`
- **Signature**: `1380997190`

### FXPR_SECTION

- **Kind**: `const`
- **Signature**: `{ readonly POSES: number; readonly VELOCITIES: number; readonly SLEEP_TRANSITIONS: number; readonly EVENTS: number; readonly SOFT_VERTICES: number; readonly COUNTERS: number; readonly MANIFOLDS: numb…`

### FXPR_VERSION

- **Kind**: `const`
- **Signature**: `1`

### FxprResponseReader

- **Kind**: `class`
- **Signature**: `class FxprResponseReader { read(), readCountersInto() }`

### FXQR_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `16`

### FXQR_MAGIC

- **Kind**: `const`
- **Signature**: `1381062726`

### FXQR_VERSION

- **Kind**: `const`
- **Signature**: `1`

### FxqrResponseReader

- **Kind**: `class`
- **Signature**: `class FxqrResponseReader { read() }`

### FXTS_MAGIC

- **Kind**: `const`
- **Signature**: `1398036550`

### getFxp1Rapier3DModule

- **Kind**: `function`
- **Signature**: `() => Fxp1RapierModule`

### getNativePhysicsHost

- **Kind**: `function`
- **Signature**: `() => NativePhysicsCAbiHost | undefined`

### getPhysicsBackendPreference

- **Kind**: `function`
- **Signature**: `() => PhysicsBackendMode`

### hasNativePhysicsHost

- **Kind**: `function`
- **Signature**: `() => boolean`

### isFxp1World

- **Kind**: `function`
- **Signature**: `(world: unknown) => world is Fxp1World`

### NATIVE_PHYSICS_HOST_SYMBOL

- **Kind**: `const`
- **Signature**: `typeof NATIVE_PHYSICS_HOST_SYMBOL`

### NativePhysicsCAbiHost

- **Kind**: `interface`
- **Signature**: `interface NativePhysicsCAbiHost { physicsCreateWorld; physicsDisposeWorld; physicsExecBatchFxp1; physicsQueryFxp1; physicsSnapshot; physicsRestore; physicsCapabilitiesJson }`

| Member | Required | Type |
|---|---|---|
| `physicsCreateWorld` | yes | `(dim: number, configJson: string) => bigint` |
| `physicsDisposeWorld` | yes | `(world: bigint) => void` |
| `physicsExecBatchFxp1` | yes | `(world: bigint, cmdBytes: Uint8Array) => Uint8Array` |
| `physicsQueryFxp1` | yes | `(world: bigint, queryBytes: Uint8Array) => Uint8Array` |
| `physicsSnapshot` | yes | `(world: bigint) => Uint8Array` |
| `physicsRestore` | yes | `(world: bigint, bytes: Uint8Array) => boolean` |
| `physicsCapabilitiesJson` | yes | `(world: bigint) => string` |

### NativePhysicsCapabilities

- **Kind**: `interface`
- **Signature**: `interface NativePhysicsCapabilities { backend; dim; arch?; os?; simdEnabled; simdIsa?; simdWidth; softSimdQuads, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `backend` | yes | `'native-rust' \| 'wasm-rapier'` |
| `dim` | yes | `3` |
| `arch` | no | `string` |
| `os` | no | `string` |
| `simdEnabled` | yes | `boolean` |
| `simdIsa` | no | `string` |
| `simdWidth` | yes | `number` |
| `softSimdQuads` | yes | `boolean` |
| `avx2Supported` | no | `boolean` |
| `parallelCompiled` | yes | `boolean` |
| `parallelEnabled` | yes | `boolean` |
| `poolThreads` | yes | `number` |
| `parallelThreshold` | yes | `number` |
| `deterministic` | yes | `boolean` |
| `lastStepUsedParallel` | yes | `boolean` |
| `fxp1Version` | yes | `number` |
| `totalFfiExecCalls` | yes | `number` |
| `totalFfiQueryCalls` | yes | `number` |

### NativePhysicsWorldConfig

- **Kind**: `interface`
- **Signature**: `interface NativePhysicsWorldConfig { gravity; dt; solverIterations; deterministic; simdMode; softSimdQuads; parallelThreads; parallelBodyThreshold }`

| Member | Required | Type |
|---|---|---|
| `gravity` | yes | `readonly [number, number, number]` |
| `dt` | yes | `number` |
| `solverIterations` | yes | `number` |
| `deterministic` | yes | `boolean` |
| `simdMode` | yes | `PhysicsNativeSimdMode` |
| `softSimdQuads` | yes | `boolean` |
| `parallelThreads` | yes | `number` |
| `parallelBodyThreshold` | yes | `number` |

### PHYSICS_BACKEND_PREF_SYMBOL

- **Kind**: `const`
- **Signature**: `typeof PHYSICS_BACKEND_PREF_SYMBOL`

### PHYSICS_DT_MAX

- **Kind**: `const`
- **Signature**: `0.1`
- **Summary**: dt upper bound (plan-strategy D-4): skip step if dt exceeds this.

### PhysicsBackendMode

- **Kind**: `type`
- **Signature**: `type PhysicsBackendMode = 'auto' | 'wasm' | 'native'`

### PhysicsBatchMode

- **Kind**: `type`
- **Signature**: `type PhysicsBatchMode = 'fxp1' | 'fine-grained'`

### PhysicsHooksLike

- **Kind**: `interface`
- **Signature**: `interface PhysicsHooksLike { filterContactPair?; filterIntersectionPair? }`

| Member | Required | Type |
|---|---|---|
| `filterContactPair` | no | `( c1: number, c2: number, b1: number \| undefined, b2: number \| undefined, ) => number \| null` |
| `filterIntersectionPair` | no | `( c1: number, c2: number, b1: number \| undefined, b2: number \| undefined, ) => boolean` |

### PhysicsNativeSimdMode

- **Kind**: `type`
- **Signature**: `type PhysicsNativeSimdMode = 'auto' | 'scalar' | 'simd4' | 'simd8'`

### PhysicsRigidBodyConfig

- **Kind**: `interface`
- **Signature**: `interface PhysicsRigidBodyConfig { type; mass; linearDamping; angularDamping; gravityScale; ccdEnabled; canSleep?; lockRotation?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `type` | yes | `number` |
| `mass` | yes | `number` |
| `linearDamping` | yes | `number` |
| `angularDamping` | yes | `number` |
| `gravityScale` | yes | `number` |
| `ccdEnabled` | yes | `number` |
| `canSleep` | no | `boolean` |
| `lockRotation` | no | `boolean` |
| `translationAxes` | no | `number` |
| `rotationAxes` | no | `number` |
| `additionalSolverIterations` | no | `number` |

### pruneMissingEntityRecords

- **Kind**: `function`
- **Signature**: `(entities: ReadonlyMap<number, unknown>, active: ReadonlySet<number>, removeEntity: (entity: number) => void) => void`

### rapierBodyTypeFromString

- **Kind**: `function`
- **Signature**: `(rapier: RapierBodyTypes, type: RigidBodyType) => number`

### rapierBodyTypeToString

- **Kind**: `function`
- **Signature**: `(rapier: RapierBodyTypes, type: number) => RigidBodyType`

### RapierCharacterControllers

- **Kind**: `class`
- **Signature**: `class RapierCharacterControllers { create(), configure(), reconcile(), removeFrom(), clear(), states() }`
- **Summary**: The world is supplied at use time because worker snapshot acceptance replaces the native world.

### RapierCollisionLedger

- **Kind**: `class`
- **Signature**: `class RapierCollisionLedger { addPair(), removePair(), hasPair(), push(), beginStep(), eventsAfter(), drain(), removeEvents() }`
- **Summary**: Collision-pair and event ledger used by the Rapier 3D world.

### rapierQueryFilter

- **Kind**: `function`
- **Signature**: `<C extends { parent(): { userData?: unknown; } | null; }>(filter: QueryFilter | undefined) => { readonly flags: number; readonly groups: number | undefined; readonly predicate: (collider: C) => boole…`
- **Summary**: Native form of a scene-query filter, or the name of its invalid field.

### registerNativePhysicsHost

- **Kind**: `function`
- **Signature**: `(host: NativePhysicsCAbiHost | RawPhysicsBindingCandidate | undefined) => void`

### registerRapierSystems

- **Kind**: `function`
- **Signature**: `(world: World, physicsSet: SystemSet, registerComponents: (world: World) => () => void, systems: readonly System<readonly []>[], getWorld: (world: World) => { setMoveContext(world: World, transform: …`

### requireCharacterBody

- **Kind**: `function`
- **Signature**: `<B extends { numColliders(): number; bodyType(): number; }>(entity: number, body: B | null | undefined, rapier: RapierBodyTypes) => B`

### resetFfiCallCounters

- **Kind**: `function`
- **Signature**: `(counters: Fxp1FfiCallCounters) => void`

### setPhysicsBackendPreference

- **Kind**: `function`
- **Signature**: `(mode: PhysicsBackendMode) => void`

### shouldUseNativeFxp1Backend

- **Kind**: `function`
- **Signature**: `(explicitMode?: PhysicsBackendMode) => boolean`

### STATIC_RIGID_BODY_DEFAULTS

- **Kind**: `const`
- **Signature**: `PhysicsRigidBodyConfig`
