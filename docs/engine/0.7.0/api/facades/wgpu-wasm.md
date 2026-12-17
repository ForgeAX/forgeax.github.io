# @forgeax/engine/wgpu-wasm

> ForgeAX Engine 0.7.0 · Tier: `game` · 3 exports

Merged wgpu 30 + naga 30 wasm-bindgen crate exposing RHI + shader-pipeline raw bindings to JS; consumed by @forgeax/engine-rhi-wgpu + @forgeax/engine-naga thin shells. AI engine users do not import this package directly.

```ts
import { ... } from '@forgeax/engine/wgpu-wasm';
```

## Exports

### ensureReady

- **Kind**: `const`
- **Signature**: `() => Promise<WgpuWasm>`

### getCompilerFingerprint

- **Kind**: `const`
- **Signature**: `() => Promise<string>`
- **Summary**: Identity of the successfully initialized native compiler, never a disk-only claim.

### WgpuWasm

- **Kind**: `type`
- **Signature**: `type WgpuWasm = typeof wasm`
- **Summary**: The typed wasm namespace surface (camelCase per wasm-bindgen `js_name` rewrites).
