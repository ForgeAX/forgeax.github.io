# @forgeax/engine/render-kernel/kernel-module-runtime

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 1 个导出

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel/kernel-module-runtime';
```

## 导出符号

### initializeKernelModule

- **类型**: `function`
- **签名**: `() => Promise<unknown>`
- **说明**: Browser, Worker and Node load the packaged render-wasm payload through its one owner.
