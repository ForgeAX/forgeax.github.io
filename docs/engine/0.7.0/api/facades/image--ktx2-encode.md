# @forgeax/engine/image/ktx2-encode

> ForgeAX Engine 0.7.0 · Tier: `game` · 10 exports

Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union.

```ts
import { ... } from '@forgeax/engine/image/ktx2-encode';
```

## Exports

### BasisEncodeParams

- **Kind**: `type`
- **Signature**: `type BasisEncodeParams = Omit<BasisEncodeOptions, 'width' | 'height'>`

### basisEncodeParamsFor

- **Kind**: `function`
- **Signature**: `(mode: CompressionMode, source: EncodeSourceInfo) => BasisEncodeParams | null`
- **Summary**: Resolve sidecar controls once; null keeps the ordinary uncompressed path.

### CompressionMode

- **Kind**: `type`
- **Signature**: `type CompressionMode = NonNullable<ImageMetadata['compressionMode']>`
- **Summary**: The sidecar control-plane value (ImageMetadata.compressionMode).

### EncodedTexture

- **Kind**: `interface`
- **Signature**: `interface EncodedTexture { ktx2; mode; levelCount }`
- **Summary**: A successful encode result: KTX2 bytes + the resolved delivery encoding.

| Member | Required | Type |
|---|---|---|
| `ktx2` | yes | `Uint8Array` |
| `mode` | yes | `BasisEncodeMode` |
| `levelCount` | yes | `number` |

### EncodeFailure

- **Kind**: `interface`
- **Signature**: `interface EncodeFailure { code; mode; reason }`
- **Summary**: Failure result carrying a short reason (encoder-side or invalid request).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'ktx2-encode-failed' \| 'codec-init-failed' \| 'ktx2-encode-source-too-large'` |
| `mode` | yes | `BasisEncodeMode` |
| `reason` | yes | `string` |

### EncodeSourceInfo

- **Kind**: `interface`
- **Signature**: `interface EncodeSourceInfo { colorSpace; isHdr; mipmap }`
- **Summary**: Source signals that drive 'auto' derivation (D-12) and encoder params.

| Member | Required | Type |
|---|---|---|
| `colorSpace` | yes | `'srgb' \| 'linear'` |
| `isHdr` | yes | `boolean` |
| `mipmap` | yes | `boolean` |

### EncodeTextureResult

- **Kind**: `type`
- **Signature**: `type EncodeTextureResult = | { readonly ok: true; readonly value: EncodedTexture } | { readonly ok: false; readonly error: EncodeFailure }`

### encodeTextureToKtx2

- **Kind**: `function`
- **Signature**: `(pixels: Uint8Array, width: number, height: number, params: BasisEncodeParams, encode?: ImageBasisEncoder) => Promise<EncodeTextureResult>`
- **Summary**: Encode tight RGBA8/RGBA16F pixels using the already resolved image policy.

### ImageBasisEncoder

- **Kind**: `type`
- **Signature**: `type ImageBasisEncoder = typeof basisEncode`
- **Summary**: Image policy fills every codec option except the source dimensions.

### MAX_ENCODE_SOURCE_PIXELS

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Maximum source pixels the wasm32 Basis encoder accepts (4096x4096 = 16.78 Mpx = 1024*1024*16).
