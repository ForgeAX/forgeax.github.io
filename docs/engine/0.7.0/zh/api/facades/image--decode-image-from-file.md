# @forgeax/engine/image/decode-image-from-file

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 2 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/image/decode-image-from-file';
```

## 导出符号

### DecodedImageWithMeta

- **类型**: `interface`
- **签名**: `interface DecodedImageWithMeta { decoded; meta }`
- **说明**: Result envelope returned by decodeImageFromFile for PNG/JPG/HDR sources.

| 成员 | 必填 | 类型 |
|---|---|---|
| `decoded` | 是 | `DecodedImage` |
| `meta` | 是 | `ImageMeta` |

### decodeImageFromFile

- **类型**: `function`
- **签名**: `(sourcePath: string) => Promise<Result<DecodedImageWithMeta, ImageError>>`
- **说明**: Async file-system entry to the image importer (plan-strategy section 3.2 sequence A; AC-17 path (a) sidecar three-way fallback).
