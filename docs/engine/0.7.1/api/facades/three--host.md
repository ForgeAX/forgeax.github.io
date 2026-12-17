# @forgeax/engine/three/host

> ForgeAX Engine 0.7.1 · Tier: `compat` · 4 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/host';
```

## Exports

### getGpuAdapterInfo

- **Kind**: `function`
- **Signature**: `(renderer?: ThreeHostRendererLike | null) => Promise<ThreeGpuAdapterInfo>`
- **Summary**: Query GPU adapter identity from a ForgeAX Three-compatible renderer (via RHI / WebGPU `adapter.info`) or fall back to standard Three.js WebGL2 debug renderer info when called with a vanilla `THREE.Web

### ThreeGpuAdapterInfo

- **Kind**: `interface`
- **Signature**: `interface ThreeGpuAdapterInfo { backend; vendor; renderer; architecture; isFallback }`

### ThreeHostBackendKind

- **Kind**: `type`
- **Signature**: `type ThreeHostBackendKind = 'webgl2' | 'webgpu' | 'wgpu-native' | 'unknown'`

### ThreeHostRendererLike

- **Kind**: `interface`
- **Signature**: `interface ThreeHostRendererLike { getContext?; init? }`
