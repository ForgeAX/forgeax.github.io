# @forgeax/engine/physics-rapier2d/wasm-runtime

> ForgeAX Engine 0.7.1 · Tier: `game` · 2 exports

Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup.

```ts
import { ... } from '@forgeax/engine/physics-rapier2d/wasm-runtime';
```

## Exports

### loadRapier2D

- **Kind**: `function`
- **Signature**: `() => Promise<Rapier2DModule | PhysicsError>`

### Rapier2DModule

- **Kind**: `type`
- **Signature**: `type Rapier2DModule = any`
- **Summary**: The RAPIER module namespace — all constructors, types, and helpers exposed by the package-local Rapier WASM after init().
