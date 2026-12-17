# @forgeax/engine/physics-rapier2d/wasm-runtime

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 2 个导出

Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier2d/wasm-runtime';
```

## 导出符号

### loadRapier2D

- **类型**: `function`
- **签名**: `() => Promise<Rapier2DModule | PhysicsError>`

### Rapier2DModule

- **类型**: `type`
- **签名**: `type Rapier2DModule = any`
- **说明**: The RAPIER module namespace — all constructors, types, and helpers exposed by the package-local Rapier WASM after init().
