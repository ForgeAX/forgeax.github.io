# @forgeax/engine/image/parse-image

> ForgeAX Engine 0.7.2 · Tier: `game` · 2 exports

Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union.

```ts
import { ... } from '@forgeax/engine/image/parse-image';
```

## Exports

### parseImage

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, mime: string, opts?: ParseImageOptions) => Result<DecodedImage, ImageError>`
- **Summary**: Pure synchronous image decoder.

### ParseImageOptions

- **Kind**: `interface`
- **Signature**: `interface ParseImageOptions { maxDimension?; downscaleMaxDimension?; colorSpace?; mipmap?; path? }`

| Member | Required | Type |
|---|---|---|
| `maxDimension` | no | `number` |
| `downscaleMaxDimension` | no | `number` |
| `colorSpace` | no | `ImageColorSpace` |
| `mipmap` | no | `boolean` |
| `path` | no | `string` |
