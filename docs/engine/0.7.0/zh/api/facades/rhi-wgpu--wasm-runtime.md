# @forgeax/engine/rhi-wgpu/wasm-runtime

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 1 个导出

TS-only thin shell implementation of @forgeax/engine-rhi — depends on @forgeax/engine-wgpu-wasm for the merged wgpu 30 + naga 30 wasm bindings; spec-aligned wasm-bindgen surface, math-free.

```ts
import { ... } from '@forgeax/engine/rhi-wgpu/wasm-runtime';
```

## 导出符号

### initializeWgpu

- **类型**: `function`
- **签名**: `() => Promise<unknown>`
- **说明**: Default browser/Node route retains the single wgpu-wasm initialization owner.
