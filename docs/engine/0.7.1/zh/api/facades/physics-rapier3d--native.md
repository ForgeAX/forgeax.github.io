# @forgeax/engine/physics-rapier3d/native

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 2 个导出

Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier3d/native';
```

## 导出符号

### initializeNativeRapier3D

- **类型**: `const`
- **签名**: `(host?: PhysicsWasmHost) => Promise<Rapier3DModule | PhysicsError>`

### loadRapier3D

- **类型**: `const`
- **签名**: `() => Promise<Rapier3DModule | PhysicsError>`
- **说明**: Selected by the explicit forgeax-native build condition.
