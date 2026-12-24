# @forgeax/engine/physics-rapier3d

> ForgeAX Engine 0.7.2 · Tier: `game` · 15 exports

Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier3d';
```

## Exports

### createRapier3DPhysicsWorld

- **Kind**: `function`
- **Signature**: `(rapier: Rapier3DModule, options?: PhysicsOptions) => RapierPhysicsWorld3D`

### loadRapier3D

- **Kind**: `function`
- **Signature**: `() => Promise<Rapier3DModule | PhysicsError>`
- **Summary**: Load the Rapier 3D WASM module and initialise it.

### PhysicsCollisionSync

- **Kind**: `const`
- **Signature**: `System<readonly []>`

### PhysicsStepSimulation

- **Kind**: `const`
- **Signature**: `System<readonly []>`

### PhysicsSyncBackend

- **Kind**: `system`
- **Signature**: `System<readonly []>`

### Rapier3DCollisionEvent

- **Kind**: `interface`
- **Signature**: `interface Rapier3DCollisionEvent { fixedStep?; shapeA?; shapeB? }`

| Member | Required | Type |
|---|---|---|
| `fixedStep` | no | `number` |
| `shapeA` | no | `string` |
| `shapeB` | no | `string` |

### Rapier3DModule

- **Kind**: `type`
- **Signature**: `type Rapier3DModule = any`
- **Summary**: The RAPIER module namespace — all constructors, types, and helpers exposed by the pinned, locally rebuilt Rapier bindings after init().

### RapierPhysicsWorld3D

- **Kind**: `class`
- **Signature**: `class RapierPhysicsWorld3D { beginStaticResidency(), inspectStaticResidency(), resetFfiCallCount(), getNativeCapabilities(), takeNativeSnapshot(), restoreNativeSnapshot(), observeNativeStepTiming(), publishNativeStepTiming() }`

### registerPhysicsSystems

- **Kind**: `function`
- **Signature**: `(world: World) => () => void`

### runRapierSolverWorker

- **Kind**: `function`
- **Signature**: `(preSimulate: NonNullable<PhysicsSolverParticipantInput["preSimulate"]>) => Promise<void>`
- **Summary**: Install backend code inside a module Worker.

### StaticPhysicsGroup

- **Kind**: `interface`
- **Signature**: `interface StaticPhysicsGroup { isCurrent; prepareStep; accept; retireStep; inspect }`

| Member | Required | Type |
|---|---|---|
| `isCurrent` | yes | `() => boolean` |
| `prepareStep` | yes | `() => Result<StaticResidencyStatus, StaticResidencyError>` |
| `accept` | yes | `(active: boolean, acceptSource: () => Result<void, unknown>) => Result<void, StaticResidencyError>` |
| `retireStep` | yes | `() => Result<StaticResidencyStatus, StaticResidencyError>` |
| `inspect` | yes | `() => StaticResidencyStatus` |

### StaticResidencyError

- **Kind**: `class`
- **Signature**: `class StaticResidencyError`

### StaticResidencyErrorCode

- **Kind**: `type`
- **Signature**: `type StaticResidencyErrorCode = | 'static-residency-invalid' | 'static-residency-stale' | 'static-residency-closed' | 'static-residency-fault'`

### StaticResidencyStatus

- **Kind**: `interface`
- **Signature**: `interface StaticResidencyStatus { phase; participation; prepared; remaining }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `\| 'preparing' \| 'prepared' \| 'active' \| 'retiring' \| 'retired' \| 'closed' \| 'failed'` |
| `participation` | yes | `'inactive' \| 'active' \| 'unconfirmed'` |
| `prepared` | yes | `number` |
| `remaining` | yes | `number` |

### StaticResidentMember

- **Kind**: `interface`
- **Signature**: `interface StaticResidentMember { entity; participates }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `EntityHandle` |
| `participates` | yes | `boolean` |
