# @forgeax/engine/physics-rapier3d/native

> ForgeAX Engine 0.7.2 · Tier: `game` · 2 exports

Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier3d/native';
```

## Exports

### initializeNativeRapier3D

- **Kind**: `const`
- **Signature**: `(host?: PhysicsWasmHost) => Promise<Rapier3DModule | PhysicsError>`

### loadRapier3D

- **Kind**: `const`
- **Signature**: `() => Promise<Rapier3DModule | PhysicsError>`
- **Summary**: Selected by the explicit forgeax-native build condition.
