# @forgeax/engine/three/host

> ForgeAX Engine 0.7.0 · 层级：`compat` · 共 4 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/host';
```

## 导出符号

### getGpuAdapterInfo

- **类型**: `function`
- **签名**: `(renderer?: ThreeHostRendererLike | null) => Promise<ThreeGpuAdapterInfo>`
- **说明**: Query GPU adapter identity from a ForgeAX Three-compatible renderer (via RHI / WebGPU `adapter.info`) or fall back to standard Three.js WebGL2 debug renderer info when called with a vanilla `THREE.Web

### ThreeGpuAdapterInfo

- **类型**: `interface`
- **签名**: `interface ThreeGpuAdapterInfo { backend; vendor; renderer; architecture; isFallback }`

### ThreeHostBackendKind

- **类型**: `type`
- **签名**: `type ThreeHostBackendKind = 'webgl2' | 'webgpu' | 'wgpu-native' | 'unknown'`

### ThreeHostRendererLike

- **类型**: `interface`
- **签名**: `interface ThreeHostRendererLike { getContext?; init? }`
