# @forgeax/engine/physics-rapier2d

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 6 个导出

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

### Rapier2DCollisionEvent

- **类型**: `type`
- **签名**: `type Rapier2DCollisionEvent = CollisionEventRecord`

### Rapier2DModule

- **类型**: `type`
- **签名**: `type Rapier2DModule = any`
- **说明**: The RAPIER module namespace — all constructors, types, and helpers exposed by the package-local Rapier WASM after init().

### RapierPhysicsWorld2D

- **类型**: `class`
- **签名**: `class RapierPhysicsWorld2D { resetFfiCallCount(), getNativeCapabilities(), takeNativeSnapshot(), restoreNativeSnapshot(), setGravity(), getGravity(), raycast(), castShape() }`

### registerPhysicsSystems2D

- **类型**: `function`
- **签名**: `(world: World) => () => void`
