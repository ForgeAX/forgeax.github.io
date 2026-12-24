# @forgeax/engine/physics/rapier

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 67 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/physics/rapier';
```

## 导出符号

### align4

- **类型**: `function`
- **签名**: `(n: number) => number`

### CharacterUpVector

- **类型**: `interface`
- **签名**: `interface CharacterUpVector { x; y; z }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `z` | 是 | `number` |

### configureRapierRigidBodyDesc

- **类型**: `function`
- **签名**: `<F extends RapierBodyDescFactory<RapierBodyDescLike>>(factory: F, rigidBody: PhysicsRigidBodyConfig) => { readonly desc: ReturnType<F["fixed"]>; readonly bodyType: RigidBodyType; }`
- **说明**: Configure RigidBodyDesc policy for Rapier 3D.

### createFfiCallCounters

- **类型**: `function`
- **签名**: `() => Fxp1FfiCallCounters`

### createFxp1RapierModule

- **类型**: `function`
- **签名**: `(dim?: 3) => Readonly<{ isFxp1Module: true; dim: 3; init: () => Promise<void>; version: () => string; reserveMemory: (_bytes?: number) => void; World: Fxp1WorldConstructor; RigidBody: typeof Fxp1Rigi…`

### createNativeRapierLoader

- **类型**: `function`
- **签名**: `<M>(label: string, loadBinding: () => Promise<{ initialize(host: PhysicsWasmHost): Promise<M>; }>) => { initialize(host: PhysicsWasmHost): Promise<M | PhysicsError>; load(): Promise<M | PhysicsError>…`

### decodeUtf8

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => string`

### DEFAULT_CHARACTER_UP

- **类型**: `const`
- **签名**: `CharacterUpVector`

### definePhysicsCollisionSyncSystem

- **类型**: `function`
- **签名**: `<W extends { writebackCollidingEntities(world: World, component: Component): void; finalizeDerivedFixedStep?: () => void; }>(name: string, after: System<readonly []>, writebackSet: SystemSet | undefi…`

### definePhysicsStepSystem

- **类型**: `function`
- **签名**: `(name: string, after: System<readonly []>, simulationSet: SystemSet, runIf: (world: World) => boolean, getWorld: (world: World) => { step(dt: number): void; } | undefined) => System<readonly []>`

### encodeUtf8

- **类型**: `function`
- **签名**: `(str: string) => Uint8Array`

### FXP1_FLAG

- **类型**: `const`
- **签名**: `{ readonly EMIT_COUNTERS: number; readonly EMIT_SOFT_VERTICES: number; readonly EMIT_ACTIVE_VELOCITIES: number; readonly EMIT_CONTACT_EVENTS: number; readonly EMIT_SLEEP_TRANSITIONS: number; readonly…`

### FXP1_HEADER_BYTES

- **类型**: `const`
- **签名**: `16`

### FXP1_MAGIC

- **类型**: `const`
- **签名**: `827349062`

### FXP1_OP

- **类型**: `const`
- **签名**: `{ readonly SET_WORLD_CONFIG: 1; readonly UPSERT_RIGID_BODY: 2; readonly REMOVE_RIGID_BODY: 3; readonly SET_BODY_POSE_VEL_BATCH: 4; readonly APPLY_FORCES_IMPULSES_BATCH: 5; readonly UPSERT_SHARED_GEOM…`

### FXP1_VERSION

- **类型**: `const`
- **签名**: `1`

### Fxp1FfiCallCounters

- **类型**: `interface`
- **签名**: `interface Fxp1FfiCallCounters { execCalls; queryCalls; snapshotCalls; restoreCalls; totalCalls }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `execCalls` | 是 | `number` |
| `queryCalls` | 是 | `number` |
| `snapshotCalls` | 是 | `number` |
| `restoreCalls` | 是 | `number` |
| `totalCalls` | 是 | `number` |

### Fxp1RapierModule

- **类型**: `type`
- **签名**: `type Fxp1RapierModule = ReturnType<typeof createFxp1RapierModule>`

### Fxp1StepCounters

- **类型**: `interface`
- **签名**: `interface Fxp1StepCounters { stepTotalMs; broadPhaseMs; narrowPhaseMs; islandMs; solverMs; ccdMs; userSyncMs; usedParallel }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stepTotalMs` | 是 | `number` |
| `broadPhaseMs` | 是 | `number` |
| `narrowPhaseMs` | 是 | `number` |
| `islandMs` | 是 | `number` |
| `solverMs` | 是 | `number` |
| `ccdMs` | 是 | `number` |
| `userSyncMs` | 是 | `number` |
| `usedParallel` | 是 | `boolean` |

### Fxp1StreamEncoder

- **类型**: `class`
- **签名**: `class Fxp1StreamEncoder { reset(), addStreamFlags(), ensure(), beginRecord(), endRecord(), patchU32(), putU8(), putI8() }`
- **说明**: Reusable zero-allocation binary encoder for both FXP1 command streams and FXPQ query streams.

### Fxp1World

- **类型**: `class`
- **签名**: `class Fxp1World { resetFfiCallCount(), configureNativeOptions(), pickCapNum(), pickCapBool(), pickCapOptionalStrings(), getNativeCapabilities(), buildWorldConfig(), allocHandle() }`

### Fxp1WorldConstructor

- **类型**: `interface`
- **签名**: `interface Fxp1WorldConstructor { restoreSnapshot }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `restoreSnapshot` | 是 | `(data: Uint8Array) => Fxp1World` |

### Fxp1WorldInitOptions

- **类型**: `interface`
- **签名**: `interface Fxp1WorldInitOptions { batchMode?; deterministic?; simdMode?; softSimdQuads?; parallelThreads?; parallelBodyThreshold?; solverIterations?; dt?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `batchMode` | 否 | `PhysicsBatchMode \| undefined` |
| `deterministic` | 否 | `boolean \| undefined` |
| `simdMode` | 否 | `PhysicsNativeSimdMode \| undefined` |
| `softSimdQuads` | 否 | `boolean \| undefined` |
| `parallelThreads` | 否 | `number \| undefined` |
| `parallelBodyThreshold` | 否 | `number \| undefined` |
| `solverIterations` | 否 | `number \| undefined` |
| `dt` | 否 | `number \| undefined` |
| `existingNativeHandle` | 否 | `bigint \| undefined` |

### FXPQ_HEADER_BYTES

- **类型**: `const`
- **签名**: `16`

### FXPQ_MAGIC

- **类型**: `const`
- **签名**: `1364219974`

### FXPQ_OP

- **类型**: `const`
- **签名**: `{ readonly RAYCAST: 1; readonly RAYCAST_ALL: 2; readonly CAST_SHAPE: 3; readonly OVERLAP_SHAPE: 4; readonly CLOSEST_POINT: 5; readonly POINT_PROJECTION: 6; readonly SWEEP_SPHERE_ALL: 7; readonly CONT…`

### FXPQ_VERSION

- **类型**: `const`
- **签名**: `1`

### FXPR_EVENT_KIND

- **类型**: `const`
- **签名**: `{ readonly COLLISION_STARTED: 1; readonly COLLISION_STOPPED: 2; readonly SENSOR_ENTERED: 3; readonly SENSOR_EXITED: 4; readonly CONTACT_FORCE: 5; readonly SOFT_BODY_TEAR: 6; }`

### FXPR_HEADER_BYTES

- **类型**: `const`
- **签名**: `32`

### FXPR_MAGIC

- **类型**: `const`
- **签名**: `1380997190`

### FXPR_SECTION

- **类型**: `const`
- **签名**: `{ readonly POSES: number; readonly VELOCITIES: number; readonly SLEEP_TRANSITIONS: number; readonly EVENTS: number; readonly SOFT_VERTICES: number; readonly COUNTERS: number; readonly MANIFOLDS: numb…`

### FXPR_VERSION

- **类型**: `const`
- **签名**: `1`

### FxprResponseReader

- **类型**: `class`
- **签名**: `class FxprResponseReader { read(), readCountersInto() }`

### FXQR_HEADER_BYTES

- **类型**: `const`
- **签名**: `16`

### FXQR_MAGIC

- **类型**: `const`
- **签名**: `1381062726`

### FXQR_VERSION

- **类型**: `const`
- **签名**: `1`

### FxqrResponseReader

- **类型**: `class`
- **签名**: `class FxqrResponseReader { read() }`

### FXTS_MAGIC

- **类型**: `const`
- **签名**: `1398036550`

### getFxp1Rapier3DModule

- **类型**: `function`
- **签名**: `() => Fxp1RapierModule`

### getNativePhysicsHost

- **类型**: `function`
- **签名**: `() => NativePhysicsCAbiHost | undefined`

### getPhysicsBackendPreference

- **类型**: `function`
- **签名**: `() => PhysicsBackendMode`

### hasNativePhysicsHost

- **类型**: `function`
- **签名**: `() => boolean`

### isFxp1World

- **类型**: `function`
- **签名**: `(world: unknown) => world is Fxp1World`

### NATIVE_PHYSICS_HOST_SYMBOL

- **类型**: `const`
- **签名**: `typeof NATIVE_PHYSICS_HOST_SYMBOL`

### NativePhysicsCAbiHost

- **类型**: `interface`
- **签名**: `interface NativePhysicsCAbiHost { physicsCreateWorld; physicsDisposeWorld; physicsExecBatchFxp1; physicsQueryFxp1; physicsSnapshot; physicsRestore; physicsCapabilitiesJson }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `physicsCreateWorld` | 是 | `(dim: number, configJson: string) => bigint` |
| `physicsDisposeWorld` | 是 | `(world: bigint) => void` |
| `physicsExecBatchFxp1` | 是 | `(world: bigint, cmdBytes: Uint8Array) => Uint8Array` |
| `physicsQueryFxp1` | 是 | `(world: bigint, queryBytes: Uint8Array) => Uint8Array` |
| `physicsSnapshot` | 是 | `(world: bigint) => Uint8Array` |
| `physicsRestore` | 是 | `(world: bigint, bytes: Uint8Array) => boolean` |
| `physicsCapabilitiesJson` | 是 | `(world: bigint) => string` |

### NativePhysicsCapabilities

- **类型**: `interface`
- **签名**: `interface NativePhysicsCapabilities { backend; dim; arch?; os?; simdEnabled; simdIsa?; simdWidth; softSimdQuads, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `backend` | 是 | `'native-rust' \| 'wasm-rapier'` |
| `dim` | 是 | `3` |
| `arch` | 否 | `string` |
| `os` | 否 | `string` |
| `simdEnabled` | 是 | `boolean` |
| `simdIsa` | 否 | `string` |
| `simdWidth` | 是 | `number` |
| `softSimdQuads` | 是 | `boolean` |
| `avx2Supported` | 否 | `boolean` |
| `parallelCompiled` | 是 | `boolean` |
| `parallelEnabled` | 是 | `boolean` |
| `poolThreads` | 是 | `number` |
| `parallelThreshold` | 是 | `number` |
| `deterministic` | 是 | `boolean` |
| `lastStepUsedParallel` | 是 | `boolean` |
| `fxp1Version` | 是 | `number` |
| `totalFfiExecCalls` | 是 | `number` |
| `totalFfiQueryCalls` | 是 | `number` |

### NativePhysicsWorldConfig

- **类型**: `interface`
- **签名**: `interface NativePhysicsWorldConfig { gravity; dt; solverIterations; deterministic; simdMode; softSimdQuads; parallelThreads; parallelBodyThreshold }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gravity` | 是 | `readonly [number, number, number]` |
| `dt` | 是 | `number` |
| `solverIterations` | 是 | `number` |
| `deterministic` | 是 | `boolean` |
| `simdMode` | 是 | `PhysicsNativeSimdMode` |
| `softSimdQuads` | 是 | `boolean` |
| `parallelThreads` | 是 | `number` |
| `parallelBodyThreshold` | 是 | `number` |

### PHYSICS_BACKEND_PREF_SYMBOL

- **类型**: `const`
- **签名**: `typeof PHYSICS_BACKEND_PREF_SYMBOL`

### PHYSICS_DT_MAX

- **类型**: `const`
- **签名**: `0.1`
- **说明**: dt upper bound (plan-strategy D-4): skip step if dt exceeds this.

### PhysicsBackendMode

- **类型**: `type`
- **签名**: `type PhysicsBackendMode = 'auto' | 'wasm' | 'native'`

### PhysicsBatchMode

- **类型**: `type`
- **签名**: `type PhysicsBatchMode = 'fxp1' | 'fine-grained'`

### PhysicsHooksLike

- **类型**: `interface`
- **签名**: `interface PhysicsHooksLike { filterContactPair?; filterIntersectionPair? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `filterContactPair` | 否 | `( c1: number, c2: number, b1: number \| undefined, b2: number \| undefined, ) => number \| null` |
| `filterIntersectionPair` | 否 | `( c1: number, c2: number, b1: number \| undefined, b2: number \| undefined, ) => boolean` |

### PhysicsNativeSimdMode

- **类型**: `type`
- **签名**: `type PhysicsNativeSimdMode = 'auto' | 'scalar' | 'simd4' | 'simd8'`

### PhysicsRigidBodyConfig

- **类型**: `interface`
- **签名**: `interface PhysicsRigidBodyConfig { type; mass; linearDamping; angularDamping; gravityScale; ccdEnabled; canSleep?; lockRotation?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `number` |
| `mass` | 是 | `number` |
| `linearDamping` | 是 | `number` |
| `angularDamping` | 是 | `number` |
| `gravityScale` | 是 | `number` |
| `ccdEnabled` | 是 | `number` |
| `canSleep` | 否 | `boolean` |
| `lockRotation` | 否 | `boolean` |
| `translationAxes` | 否 | `number` |
| `rotationAxes` | 否 | `number` |
| `additionalSolverIterations` | 否 | `number` |

### pruneMissingEntityRecords

- **类型**: `function`
- **签名**: `(entities: ReadonlyMap<number, unknown>, active: ReadonlySet<number>, removeEntity: (entity: number) => void) => void`

### rapierBodyTypeFromString

- **类型**: `function`
- **签名**: `(rapier: RapierBodyTypes, type: RigidBodyType) => number`

### rapierBodyTypeToString

- **类型**: `function`
- **签名**: `(rapier: RapierBodyTypes, type: number) => RigidBodyType`

### RapierCharacterControllers

- **类型**: `class`
- **签名**: `class RapierCharacterControllers { create(), configure(), reconcile(), removeFrom(), clear(), states() }`
- **说明**: The world is supplied at use time because worker snapshot acceptance replaces the native world.

### RapierCollisionLedger

- **类型**: `class`
- **签名**: `class RapierCollisionLedger { addPair(), removePair(), hasPair(), push(), beginStep(), eventsAfter(), drain(), removeEvents() }`
- **说明**: Collision-pair and event ledger used by the Rapier 3D world.

### rapierQueryFilter

- **类型**: `function`
- **签名**: `<C extends { parent(): { userData?: unknown; } | null; }>(filter: QueryFilter | undefined) => { readonly flags: number; readonly groups: number | undefined; readonly predicate: (collider: C) => boole…`
- **说明**: Native form of a scene-query filter, or the name of its invalid field.

### registerNativePhysicsHost

- **类型**: `function`
- **签名**: `(host: NativePhysicsCAbiHost | RawPhysicsBindingCandidate | undefined) => void`

### registerRapierSystems

- **类型**: `function`
- **签名**: `(world: World, physicsSet: SystemSet, registerComponents: (world: World) => () => void, systems: readonly System<readonly []>[], getWorld: (world: World) => { setMoveContext(world: World, transform: …`

### requireCharacterBody

- **类型**: `function`
- **签名**: `<B extends { numColliders(): number; bodyType(): number; }>(entity: number, body: B | null | undefined, rapier: RapierBodyTypes) => B`

### resetFfiCallCounters

- **类型**: `function`
- **签名**: `(counters: Fxp1FfiCallCounters) => void`

### setPhysicsBackendPreference

- **类型**: `function`
- **签名**: `(mode: PhysicsBackendMode) => void`

### shouldUseNativeFxp1Backend

- **类型**: `function`
- **签名**: `(explicitMode?: PhysicsBackendMode) => boolean`

### STATIC_RIGID_BODY_DEFAULTS

- **类型**: `const`
- **签名**: `PhysicsRigidBodyConfig`
