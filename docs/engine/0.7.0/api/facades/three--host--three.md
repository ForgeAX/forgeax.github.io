# @forgeax/engine/three/host/three

> ForgeAX Engine 0.7.0 · Tier: `compat` · 1 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/host/three';
```

## Exports

### getGpuAdapterInfo

- **Kind**: `function`
- **Signature**: `(renderer?: ThreeHostRendererLike | null) => Promise<ThreeGpuAdapterInfo>`
- **Summary**: Query GPU adapter identity from a standard Three.js `WebGLRenderer` without exposing WebGL context details to caller gameplay code.
