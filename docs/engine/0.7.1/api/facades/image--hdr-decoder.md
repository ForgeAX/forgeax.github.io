# @forgeax/engine/image/hdr-decoder

> ForgeAX Engine 0.7.1 · Tier: `game` · 2 exports

Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union.

```ts
import { ... } from '@forgeax/engine/image/hdr-decoder';
```

## Exports

### decodeHdr

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<HdrDecoded, ImageError>`
- **Summary**: Decode a Radiance RGBE (.hdr) byte stream into linear RGBA float pixels.

### HdrDecoded

- **Kind**: `interface`
- **Signature**: `interface HdrDecoded { width; height; data }`
- **Summary**: Decoded HDR image POD.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `data` | yes | `Float32Array` |
