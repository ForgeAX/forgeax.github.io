# @forgeax/engine/physics-rapier3d/wasm-runtime

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 2 个导出

Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier3d/wasm-runtime';
```

## 导出符号

### loadRapier3D

- **类型**: `function`
- **签名**: `() => Promise<Rapier3DModule | PhysicsError>`
- **说明**: Load the Rapier 3D WASM module and initialise it.

### Rapier3DModule

- **类型**: `type`
- **签名**: `type Rapier3DModule = any`
- **说明**: The RAPIER module namespace — all constructors, types, and helpers exposed by the pinned, locally rebuilt Rapier bindings after init().
