# @forgeax/engine/rhi-wgpu/wasm-runtime

> ForgeAX Engine 0.7.0 · Tier: `game` · 1 exports

TS-only thin shell implementation of @forgeax/engine-rhi — depends on @forgeax/engine-wgpu-wasm for the merged wgpu 30 + naga 30 wasm bindings; spec-aligned wasm-bindgen surface, math-free.

```ts
import { ... } from '@forgeax/engine/rhi-wgpu/wasm-runtime';
```

## Exports

### initializeWgpu

- **Kind**: `function`
- **Signature**: `() => Promise<unknown>`
- **Summary**: Default browser/Node route retains the single wgpu-wasm initialization owner.
