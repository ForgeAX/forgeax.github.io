# @forgeax/engine/physics-rapier2d

> ForgeAX Engine 0.7.1 · Tier: `game` · 6 exports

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

### Rapier2DCollisionEvent

- **Kind**: `type`
- **Signature**: `type Rapier2DCollisionEvent = CollisionEventRecord`

### Rapier2DModule

- **Kind**: `type`
- **Signature**: `type Rapier2DModule = any`
- **Summary**: The RAPIER module namespace — all constructors, types, and helpers exposed by the package-local Rapier WASM after init().

### RapierPhysicsWorld2D

- **Kind**: `class`
- **Signature**: `class RapierPhysicsWorld2D { resetFfiCallCount(), getNativeCapabilities(), takeNativeSnapshot(), restoreNativeSnapshot(), setGravity(), getGravity(), raycast(), castShape() }`

### registerPhysicsSystems2D

- **Kind**: `function`
- **Signature**: `(world: World) => () => void`
