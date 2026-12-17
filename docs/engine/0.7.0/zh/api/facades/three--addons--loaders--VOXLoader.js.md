# @forgeax/engine/three/addons/loaders/VOXLoader.js

> ForgeAX Engine 0.7.0 · 层级：`compat` · 共 7 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/loaders/VOXLoader.js';
```

## 导出符号

### buildData3DTexture

- **类型**: `value`
- **签名**: `any`

### buildMesh

- **类型**: `value`
- **签名**: `any`

### Chunk

- **类型**: `value`
- **签名**: `any`

### VOXData3DTexture

- **类型**: `value`
- **签名**: `any`

### VOXLoader

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new (manager?: LoadingManager): VOXLoader; readonly prototype: VOXLoader; }`
- **说明**: Invalid headers return undefined; legacy chunks need not contain a scene graph.

### VOXLoaderResult

- **类型**: `interface`
- **签名**: `interface VOXLoaderResult { chunks; scene; length }`

### VOXMesh

- **类型**: `value`
- **签名**: `any`
