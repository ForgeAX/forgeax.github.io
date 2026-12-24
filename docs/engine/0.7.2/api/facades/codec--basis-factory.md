# @forgeax/engine/codec/basis-factory

> ForgeAX Engine 0.7.2 · Tier: `game` · 1 exports

Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline.

```ts
import { ... } from '@forgeax/engine/codec/basis-factory';
```

## Exports

### compileBasisWasm

- **Kind**: `function`
- **Signature**: `() => Promise<WebAssembly.Module | undefined>`
- **Summary**: Compile the transcoder WASM once so realms that run it can share the module.
