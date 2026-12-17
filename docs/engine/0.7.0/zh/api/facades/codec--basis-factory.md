# @forgeax/engine/codec/basis-factory

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 1 个导出

Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline.

```ts
import { ... } from '@forgeax/engine/codec/basis-factory';
```

## 导出符号

### compileBasisWasm

- **类型**: `function`
- **签名**: `() => Promise<WebAssembly.Module | undefined>`
- **说明**: Compile the transcoder WASM once so realms that run it can share the module.
