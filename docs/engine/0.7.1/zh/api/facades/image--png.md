# @forgeax/engine/image/png

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 1 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/image/png';
```

## 导出符号

### encodePng

- **类型**: `function`
- **签名**: `(width: number, height: number, rgba: Uint8Array) => Uint8Array`
- **说明**: Deterministic RGBA8 PNG (filter 0, zlib level 6); no browser canvas required.
