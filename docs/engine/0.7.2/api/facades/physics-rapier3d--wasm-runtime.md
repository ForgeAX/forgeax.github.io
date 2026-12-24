# @forgeax/engine/physics-rapier3d/wasm-runtime

> ForgeAX Engine 0.7.2 · Tier: `game` · 2 exports

Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier3d/wasm-runtime';
```

## Exports

### loadRapier3D

- **Kind**: `function`
- **Signature**: `() => Promise<Rapier3DModule | PhysicsError>`
- **Summary**: Load the Rapier 3D WASM module and initialise it.

### Rapier3DModule

- **Kind**: `type`
- **Signature**: `type Rapier3DModule = any`
- **Summary**: The RAPIER module namespace — all constructors, types, and helpers exposed by the pinned, locally rebuilt Rapier bindings after init().
