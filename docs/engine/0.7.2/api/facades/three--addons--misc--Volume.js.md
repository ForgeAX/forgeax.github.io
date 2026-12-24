# @forgeax/engine/three/addons/misc/Volume.js

> ForgeAX Engine 0.7.2 · Tier: `compat` · 2 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/misc/Volume.js';
```

## Exports

### Volume

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new (xLength?: number, yLength?: number, zLength?: number, type?: string, data?: ArrayBuffer | ArrayLike<number>): Volume; readonly prototype: Volume; }`
- **Summary**: NRRD supplies orientation/window metadata before extracting slices.

### VolumePlane

- **Kind**: `interface`
- **Signature**: `interface VolumePlane { iLength; jLength; planeWidth; planeHeight; sliceAccess; matrix }`
