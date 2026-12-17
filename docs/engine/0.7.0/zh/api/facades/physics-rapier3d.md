# @forgeax/engine/physics-rapier3d

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 12 个导出

Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier3d';
```

## 导出符号

### createRapier3DPhysicsWorld

- **类型**: `function`
- **签名**: `(rapier: Rapier3DModule, options?: PhysicsOptions) => RapierPhysicsWorld3D`

### loadRapier3D

- **类型**: `function`
- **签名**: `() => Promise<Rapier3DModule | PhysicsError>`
- **说明**: Load the Rapier 3D WASM module and initialise it.

### PhysicsCollisionSync

- **类型**: `system`
- **签名**: `System<readonly []>`
- **说明**: `physicsCollisionSync` system token — writes the drained overlap set into each entity's `CollidingEntities` component (the contact/sensor set-query path).

### PhysicsStepSimulation

- **类型**: `const`
- **签名**: `System<readonly []>`

### PhysicsSyncBackend

- **类型**: `system`
- **签名**: `System<readonly []>`

### Rapier3DCollisionEvent

- **类型**: `interface`
- **签名**: `interface Rapier3DCollisionEvent { type; entityA; entityB; fixedStep?; shapeA?; shapeB? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'started' \| 'stopped'` |
| `entityA` | 是 | `number` |
| `entityB` | 是 | `number` |
| `fixedStep` | 否 | `number` |
| `shapeA` | 否 | `string` |
| `shapeB` | 否 | `string` |

### Rapier3DModule

- **类型**: `type`
- **签名**: `type Rapier3DModule = any`
- **说明**: The RAPIER module namespace — all constructors, types, and helpers exposed by the pinned, locally rebuilt Rapier bindings after init().

### RapierPhysicsWorld3D

- **类型**: `class`
- **签名**: `class RapierPhysicsWorld3D { onBodyMotionChange(), observeNativeStepTiming(), publishNativeStepTiming(), getSolverClock(), finishCompletedStep(), completeSolverTime(), createSolverParticipant(), validateIsolationEntity() }`

### registerPhysicsSystems

- **类型**: `function`
- **签名**: `(world: World) => () => void`

### runRapierSolverWorker

- **类型**: `function`
- **签名**: `(preSimulate: NonNullable<PhysicsSolverParticipantInput["preSimulate"]>) => Promise<void>`
- **说明**: Install backend code inside a module Worker.

### StaticPhysicsGroup

- **类型**: `interface`
- **签名**: `interface StaticPhysicsGroup { isCurrent; prepareStep; accept; retireStep; inspect }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `isCurrent` | 是 | `() => boolean` |
| `prepareStep` | 是 | `() => Result<StaticResidencyStatus, StaticResidencyError>` |
| `accept` | 是 | `(active: boolean, acceptSource: () => Result<void, unknown>) => Result<void, StaticResidencyError>` |
| `retireStep` | 是 | `() => Result<StaticResidencyStatus, StaticResidencyError>` |
| `inspect` | 是 | `() => StaticResidencyStatus` |

### StaticResidencyStatus

- **类型**: `interface`
- **签名**: `interface StaticResidencyStatus { phase; participation; prepared; remaining }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `\| 'preparing' \| 'prepared' \| 'active' \| 'retiring' \| 'retired' \| 'closed' \| 'failed'` |
| `participation` | 是 | `'inactive' \| 'active' \| 'unconfirmed'` |
| `prepared` | 是 | `number` |
| `remaining` | 是 | `number` |
