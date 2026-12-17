# @forgeax/engine/physics-rapier2d

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 10 个导出

Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier2d';
```

## 导出符号

### createRapier2DPhysicsWorld

- **类型**: `function`
- **签名**: `(rapier: Rapier2DModule, options?: PhysicsOptions) => RapierPhysicsWorld2D`

### loadRapier2D

- **类型**: `function`
- **签名**: `() => Promise<Rapier2DModule | PhysicsError>`

### PhysicsCollisionSync2D

- **类型**: `system`
- **签名**: `System<readonly []>`

### PhysicsStepSimulation2D

- **类型**: `const`
- **签名**: `System<readonly []>`
- **说明**: `physicsStepSimulation2D` system token (M2 — full resource-ification, D-4).

### PhysicsSyncBackend2D

- **类型**: `system`
- **签名**: `System<readonly []>`
- **说明**: `physicsSyncBackend2D` system token (M2 — full resource-ification, D-4).

### PhysicsWriteback2D

- **类型**: `system`
- **签名**: `System<readonly []>`
- **说明**: `physicsWriteback2D` system token (M2 — full resource-ification, D-4).

### Rapier2DCollisionEvent

- **类型**: `interface`
- **签名**: `interface Rapier2DCollisionEvent { type; entityA; entityB }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'started' \| 'stopped'` |
| `entityA` | 是 | `number` |
| `entityB` | 是 | `number` |

### Rapier2DModule

- **类型**: `type`
- **签名**: `type Rapier2DModule = any`
- **说明**: The RAPIER module namespace — all constructors, types, and helpers exposed by the package-local Rapier WASM after init().

### RapierPhysicsWorld2D

- **类型**: `class`
- **签名**: `class RapierPhysicsWorld2D { setGravity(), getGravity(), raycast(), bodyForEntity(), teleport(), step(), drainRapierCollisionEvents(), colliderHandleToEntity() }`

### registerPhysicsSystems2D

- **类型**: `function`
- **签名**: `(world: World) => () => void`
- **说明**: Register three-phase physics tick systems into an ECS World (2D variant).
