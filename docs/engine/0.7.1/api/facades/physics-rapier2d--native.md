# @forgeax/engine/physics-rapier2d/native

> ForgeAX Engine 0.7.1 · Tier: `game` · 2 exports

Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier2d/native';
```

## Exports

### initializeNativeRapier2D

- **Kind**: `const`
- **Signature**: `(host?: PhysicsWasmHost) => Promise<Rapier2DModule | PhysicsError>`

### loadRapier2D

- **Kind**: `const`
- **Signature**: `() => Promise<Rapier2DModule | PhysicsError>`
- **Summary**: Selected by the explicit forgeax-native build condition.
