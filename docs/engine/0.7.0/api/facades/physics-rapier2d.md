# @forgeax/engine/physics-rapier2d

> ForgeAX Engine 0.7.0 · Tier: `game` · 10 exports

Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier2d';
```

## Exports

### createRapier2DPhysicsWorld

- **Kind**: `function`
- **Signature**: `(rapier: Rapier2DModule, options?: PhysicsOptions) => RapierPhysicsWorld2D`

### loadRapier2D

- **Kind**: `function`
- **Signature**: `() => Promise<Rapier2DModule | PhysicsError>`

### PhysicsCollisionSync2D

- **Kind**: `system`
- **Signature**: `System<readonly []>`

### PhysicsStepSimulation2D

- **Kind**: `const`
- **Signature**: `System<readonly []>`
- **Summary**: `physicsStepSimulation2D` system token (M2 — full resource-ification, D-4).

### PhysicsSyncBackend2D

- **Kind**: `system`
- **Signature**: `System<readonly []>`
- **Summary**: `physicsSyncBackend2D` system token (M2 — full resource-ification, D-4).

### PhysicsWriteback2D

- **Kind**: `system`
- **Signature**: `System<readonly []>`
- **Summary**: `physicsWriteback2D` system token (M2 — full resource-ification, D-4).

### Rapier2DCollisionEvent

- **Kind**: `interface`
- **Signature**: `interface Rapier2DCollisionEvent { type; entityA; entityB }`

| Member | Required | Type |
|---|---|---|
| `type` | yes | `'started' \| 'stopped'` |
| `entityA` | yes | `number` |
| `entityB` | yes | `number` |

### Rapier2DModule

- **Kind**: `type`
- **Signature**: `type Rapier2DModule = any`
- **Summary**: The RAPIER module namespace — all constructors, types, and helpers exposed by the package-local Rapier WASM after init().

### RapierPhysicsWorld2D

- **Kind**: `class`
- **Signature**: `class RapierPhysicsWorld2D { setGravity(), getGravity(), raycast(), bodyForEntity(), teleport(), step(), drainRapierCollisionEvents(), colliderHandleToEntity() }`

### registerPhysicsSystems2D

- **Kind**: `function`
- **Signature**: `(world: World) => () => void`
- **Summary**: Register three-phase physics tick systems into an ECS World (2D variant).
