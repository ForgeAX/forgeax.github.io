# @forgeax/engine/three/addons/loaders/VTKLoader.js

> ForgeAX Engine 0.7.0 · 层级：`compat` · 共 1 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/loaders/VTKLoader.js';
```

## 导出符号

### VTKLoader

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new (manager?: LoadingManager): VTKLoader; readonly prototype: VTKLoader; }`
- **说明**: r187 reads an ArrayBuffer; it does not consume a path argument.
