# @forgeax/engine/three/addons/loaders/PVRLoader.js

> ForgeAX Engine 0.7.1 · 层级：`compat` · 共 2 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/loaders/PVRLoader.js';
```

## 导出符号

### PVR

- **类型**: `value`
- **签名**: `any`

### PVRLoader

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new (manager?: LoadingManager): PVRLoader; readonly prototype: PVRLoader; }`
- **说明**: An unrecognized PVR header returns undefined instead of a texture descriptor.
