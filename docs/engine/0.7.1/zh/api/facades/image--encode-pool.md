# @forgeax/engine/image/encode-pool

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 2 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/image/encode-pool';
```

## 导出符号

### createNodeImageEncoderPool

- **类型**: `function`
- **签名**: `(options?: { readonly maxWorkers?: number; readonly memoryBudgetBytes?: number; }) => NodeImageEncoderPool`
- **说明**: Node-only producer owner.

### NodeImageEncoderPool

- **类型**: `interface`
- **签名**: `interface NodeImageEncoderPool { maxWorkers; maxObservedHeapBytes; encode; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxWorkers` | 是 | `number` |
| `maxObservedHeapBytes` | 是 | `number` |
| `encode` | 是 | `(pixels: Uint8Array, options: BasisEncodeOptions, request?: { readonly signal?: …) => Promise<ImageEncodeResult>` |
| `dispose` | 是 | `() => Promise<void>` |
