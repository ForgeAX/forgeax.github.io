# @forgeax/engine/codec/encode

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 9 个导出

Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline.

```ts
import { ... } from '@forgeax/engine/codec/encode';
```

## 导出符号

### _setBasisEncoderImporter

- **类型**: `function`
- **签名**: `(next?: EncoderImporter) => void`
- **说明**: Test-only: reset the lazy singleton and optionally override the importer.

### _setZstdEncoderImporter

- **类型**: `function`
- **签名**: `(next?: ZstdImporter) => void`

### basisEncode

- **类型**: `function`
- **签名**: `(pixels: Uint8Array, options: BasisEncodeOptions) => Promise<CodecResult<Uint8Array>>`
- **说明**: Encode raw pixels into a Basis KTX2 container.

### BasisEncodeMode

- **类型**: `type`
- **签名**: `type BasisEncodeMode = TranscodeModel`
- **说明**: Which delivery encoding to produce.

### BasisEncodeOptions

- **类型**: `interface`
- **签名**: `interface BasisEncodeOptions { mode; width; height; srgb; perceptual; uastcSupercompression; mipGen; levels?, … (+3) }`
- **说明**: Encode options -- pixel layout + delivery encoding + transfer / mip flags.

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `BasisEncodeMode` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `srgb` | 是 | `boolean` |
| `perceptual` | 是 | `boolean` |
| `uastcSupercompression` | 是 | `boolean` |
| `mipGen` | 是 | `boolean` |
| `levels` | 否 | `readonly Uint8Array[]` |
| `channels` | 否 | `TranscodeChannels` |
| `uastcRdo` | 否 | `number` |
| `uastcLevel` | 否 | `0 \| 1 \| 2 \| 3 \| 4` |

### compressZstd

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, options?: { readonly level?: number; }) => Promise<CodecResult<Uint8Array>>`

### encodeKtx2Native

- **类型**: `function`
- **签名**: `(options: Ktx2NativeEncodeOptions) => Promise<CodecResult<Uint8Array>>`

### initBasisEncoder

- **类型**: `function`
- **签名**: `() => Promise<BasisEncoderModule>`
- **说明**: Lazy-init the Basis encoder WASM module (D-10 main-thread singleton).

### Ktx2NativeEncodeOptions

- **类型**: `interface`
- **签名**: `interface Ktx2NativeEncodeOptions { format; width; height; levels; supercompression? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `Ktx2NativeFormat` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `levels` | 是 | `readonly Uint8Array[]` |
| `supercompression` | 否 | `'none' \| 'zstd'` |
