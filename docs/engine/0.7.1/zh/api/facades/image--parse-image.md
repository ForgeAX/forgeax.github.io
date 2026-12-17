# @forgeax/engine/image/parse-image

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 2 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/image/parse-image';
```

## 导出符号

### parseImage

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, mime: string, opts?: ParseImageOptions) => Result<DecodedImage, ImageError>`
- **说明**: Pure synchronous image decoder.

### ParseImageOptions

- **类型**: `interface`
- **签名**: `interface ParseImageOptions { maxDimension?; downscaleMaxDimension?; colorSpace?; mipmap?; path? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxDimension` | 否 | `number` |
| `downscaleMaxDimension` | 否 | `number` |
| `colorSpace` | 否 | `ImageColorSpace` |
| `mipmap` | 否 | `boolean` |
| `path` | 否 | `string` |
