# @forgeax/engine/three/addons/loaders/MD2Loader.js

> ForgeAX Engine 0.7.0 · 层级：`compat` · 共 2 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/loaders/MD2Loader.js';
```

## 导出符号

### MD2Geometry

- **类型**: `interface`
- **签名**: `interface MD2Geometry { animations }`

### MD2Loader

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new (manager?: LoadingManager): MD2Loader; readonly prototype: MD2Loader; }`
- **说明**: Rejected headers or file-size mismatches return undefined in the original parser.
