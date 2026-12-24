# @forgeax/engine/image/ktx2-encode

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 10 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/image/ktx2-encode';
```

## 导出符号

### BasisEncodeParams

- **类型**: `type`
- **签名**: `type BasisEncodeParams = Omit<BasisEncodeOptions, 'width' | 'height'>`

### basisEncodeParamsFor

- **类型**: `function`
- **签名**: `(mode: CompressionMode, source: EncodeSourceInfo) => BasisEncodeParams | null`
- **说明**: Resolve sidecar controls once; null keeps the ordinary uncompressed path.

### CompressionMode

- **类型**: `type`
- **签名**: `type CompressionMode = NonNullable<ImageMetadata['compressionMode']>`
- **说明**: The sidecar control-plane value (ImageMetadata.compressionMode).

### EncodedTexture

- **类型**: `interface`
- **签名**: `interface EncodedTexture { ktx2; mode; levelCount }`
- **说明**: A successful encode result: KTX2 bytes + the resolved delivery encoding.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ktx2` | 是 | `Uint8Array` |
| `mode` | 是 | `BasisEncodeMode` |
| `levelCount` | 是 | `number` |

### EncodeFailure

- **类型**: `interface`
- **签名**: `interface EncodeFailure { code; mode; reason }`
- **说明**: Failure result carrying a short reason (encoder-side or invalid request).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'ktx2-encode-failed' \| 'codec-init-failed' \| 'ktx2-encode-source-too-large'` |
| `mode` | 是 | `BasisEncodeMode` |
| `reason` | 是 | `string` |

### EncodeSourceInfo

- **类型**: `interface`
- **签名**: `interface EncodeSourceInfo { colorSpace; isHdr; mipmap }`
- **说明**: Source signals that drive 'auto' derivation (D-12) and encoder params.

| 成员 | 必填 | 类型 |
|---|---|---|
| `colorSpace` | 是 | `'srgb' \| 'linear'` |
| `isHdr` | 是 | `boolean` |
| `mipmap` | 是 | `boolean` |

### EncodeTextureResult

- **类型**: `type`
- **签名**: `type EncodeTextureResult = | { readonly ok: true; readonly value: EncodedTexture } | { readonly ok: false; readonly error: EncodeFailure }`

### encodeTextureToKtx2

- **类型**: `function`
- **签名**: `(pixels: Uint8Array, width: number, height: number, params: BasisEncodeParams, encode?: ImageBasisEncoder) => Promise<EncodeTextureResult>`
- **说明**: Encode tight RGBA8/RGBA16F pixels using the already resolved image policy.

### ImageBasisEncoder

- **类型**: `type`
- **签名**: `type ImageBasisEncoder = typeof basisEncode`
- **说明**: Image policy fills every codec option except the source dimensions.

### MAX_ENCODE_SOURCE_PIXELS

- **类型**: `const`
- **签名**: `number`
- **说明**: Maximum source pixels the wasm32 Basis encoder accepts (4096x4096 = 16.78 Mpx = 1024*1024*16).
