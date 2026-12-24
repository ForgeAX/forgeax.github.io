# @forgeax/engine/image/decode-image-from-file

> ForgeAX Engine 0.7.2 · Tier: `game` · 2 exports

Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union.

```ts
import { ... } from '@forgeax/engine/image/decode-image-from-file';
```

## Exports

### DecodedImageWithMeta

- **Kind**: `interface`
- **Signature**: `interface DecodedImageWithMeta { decoded; meta }`
- **Summary**: Result envelope returned by decodeImageFromFile for PNG/JPG/HDR sources.

| Member | Required | Type |
|---|---|---|
| `decoded` | yes | `DecodedImage` |
| `meta` | yes | `ImageMeta` |

### decodeImageFromFile

- **Kind**: `function`
- **Signature**: `(sourcePath: string) => Promise<Result<DecodedImageWithMeta, ImageError>>`
- **Summary**: Async file-system entry to the image importer (plan-strategy section 3.2 sequence A; AC-17 path (a) sidecar three-way fallback).
