# @forgeax/engine/codec/encode

> ForgeAX Engine 0.7.1 · Tier: `game` · 9 exports

Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline.

```ts
import { ... } from '@forgeax/engine/codec/encode';
```

## Exports

### _setBasisEncoderImporter

- **Kind**: `function`
- **Signature**: `(next?: EncoderImporter) => void`
- **Summary**: Test-only: reset the lazy singleton and optionally override the importer.

### _setZstdEncoderImporter

- **Kind**: `function`
- **Signature**: `(next?: ZstdImporter) => void`

### basisEncode

- **Kind**: `function`
- **Signature**: `(pixels: Uint8Array, options: BasisEncodeOptions) => Promise<CodecResult<Uint8Array>>`
- **Summary**: Encode raw pixels into a Basis KTX2 container.

### BasisEncodeMode

- **Kind**: `type`
- **Signature**: `type BasisEncodeMode = TranscodeModel`
- **Summary**: Which delivery encoding to produce.

### BasisEncodeOptions

- **Kind**: `interface`
- **Signature**: `interface BasisEncodeOptions { mode; width; height; srgb; perceptual; uastcSupercompression; mipGen; levels?, … (+3) }`
- **Summary**: Encode options -- pixel layout + delivery encoding + transfer / mip flags.

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `BasisEncodeMode` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `srgb` | yes | `boolean` |
| `perceptual` | yes | `boolean` |
| `uastcSupercompression` | yes | `boolean` |
| `mipGen` | yes | `boolean` |
| `levels` | no | `readonly Uint8Array[]` |
| `channels` | no | `TranscodeChannels` |
| `uastcRdo` | no | `number` |
| `uastcLevel` | no | `0 \| 1 \| 2 \| 3 \| 4` |

### compressZstd

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, options?: { readonly level?: number; }) => Promise<CodecResult<Uint8Array>>`

### encodeKtx2Native

- **Kind**: `function`
- **Signature**: `(options: Ktx2NativeEncodeOptions) => Promise<CodecResult<Uint8Array>>`

### initBasisEncoder

- **Kind**: `function`
- **Signature**: `() => Promise<BasisEncoderModule>`
- **Summary**: Lazy-init the Basis encoder WASM module (D-10 main-thread singleton).

### Ktx2NativeEncodeOptions

- **Kind**: `interface`
- **Signature**: `interface Ktx2NativeEncodeOptions { format; width; height; levels; supercompression? }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `Ktx2NativeFormat` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `levels` | yes | `readonly Uint8Array[]` |
| `supercompression` | no | `'none' \| 'zstd'` |
