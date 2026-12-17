# @forgeax/engine/render-wasm

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 3 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render-wasm';
```

## 导出符号

### ensureReady

- **类型**: `const`
- **签名**: `() => Promise<WgpuWasm>`

### getCompilerFingerprint

- **类型**: `const`
- **签名**: `() => Promise<string>`
- **说明**: Identity of the successfully initialized native compiler, never a disk-only claim.

### WgpuWasm

- **类型**: `type`
- **签名**: `type WgpuWasm = typeof wasm`
- **说明**: The typed wasm namespace surface (camelCase per wasm-bindgen `js_name` rewrites).
