# @forgeax/engine/three/addons/loaders/PVRLoader.js

> ForgeAX Engine 0.7.1 · Tier: `compat` · 2 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/loaders/PVRLoader.js';
```

## Exports

### PVR

- **Kind**: `value`
- **Signature**: `any`

### PVRLoader

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new (manager?: LoadingManager): PVRLoader; readonly prototype: PVRLoader; }`
- **Summary**: An unrecognized PVR header returns undefined instead of a texture descriptor.
