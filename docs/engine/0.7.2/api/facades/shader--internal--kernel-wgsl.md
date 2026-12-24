# @forgeax/engine/shader/internal/kernel-wgsl

> ForgeAX Engine 0.7.2 · Tier: `game` · 2 exports

Runtime shader registry — content-addressable manifest lookup → rhi.createShaderModule. Physically isolated from the build-time pair @forgeax/engine-shader-compiler (including ./naga) / @forgeax/engine-render-wasm (AC-06 三重闸门 grep 守护).

```ts
import { ... } from '@forgeax/engine/shader/internal/kernel-wgsl';
```

## Exports

### kernelLightingWgsl

- **Kind**: `const`
- **Signature**: `typeof import("./lighting-wgsl.js")`

### kernelLumenWgsl

- **Kind**: `const`
- **Signature**: `typeof import("./lumen-wgsl.js")`
