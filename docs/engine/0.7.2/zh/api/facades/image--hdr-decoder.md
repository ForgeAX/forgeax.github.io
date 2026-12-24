# @forgeax/engine/image/hdr-decoder

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 2 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/image/hdr-decoder';
```

## 导出符号

### decodeHdr

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<HdrDecoded, ImageError>`
- **说明**: Decode a Radiance RGBE (.hdr) byte stream into linear RGBA float pixels.

### HdrDecoded

- **类型**: `interface`
- **签名**: `interface HdrDecoded { width; height; data }`
- **说明**: Decoded HDR image POD.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `data` | 是 | `Float32Array` |
