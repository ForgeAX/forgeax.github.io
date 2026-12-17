# @forgeax/engine/three/addons/loaders/XYZLoader.js

> ForgeAX Engine 0.7.1 · 层级：`compat` · 共 1 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/loaders/XYZLoader.js';
```

## 导出符号

### XYZLoader

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new (manager?: LoadingManager): XYZLoader; readonly prototype: XYZLoader; }`
- **说明**: r187 parse is synchronous; the pinned declarations invent an onLoad argument.
