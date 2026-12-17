# @forgeax/engine/three/host/three

> ForgeAX Engine 0.7.1 · 层级：`compat` · 共 1 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/host/three';
```

## 导出符号

### getGpuAdapterInfo

- **类型**: `function`
- **签名**: `(renderer?: ThreeHostRendererLike | null) => Promise<ThreeGpuAdapterInfo>`
- **说明**: Query GPU adapter identity from a standard Three.js `WebGLRenderer` without exposing WebGL context details to caller gameplay code.
