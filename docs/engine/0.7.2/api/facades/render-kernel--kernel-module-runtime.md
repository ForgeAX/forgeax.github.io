# @forgeax/engine/render-kernel/kernel-module-runtime

> ForgeAX Engine 0.7.2 · Tier: `game` · 1 exports

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel/kernel-module-runtime';
```

## Exports

### initializeKernelModule

- **Kind**: `function`
- **Signature**: `() => Promise<unknown>`
- **Summary**: Browser, Worker and Node load the packaged render-wasm payload through its one owner.
