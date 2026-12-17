# @forgeax/engine/three/addons/misc/Volume.js

> ForgeAX Engine 0.7.1 · 层级：`compat` · 共 2 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/misc/Volume.js';
```

## 导出符号

### Volume

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new (xLength?: number, yLength?: number, zLength?: number, type?: string, data?: ArrayBuffer | ArrayLike<number>): Volume; readonly prototype: Volume; }`
- **说明**: NRRD supplies orientation/window metadata before extracting slices.

### VolumePlane

- **类型**: `interface`
- **签名**: `interface VolumePlane { iLength; jLength; planeWidth; planeHeight; sliceAccess; matrix }`
