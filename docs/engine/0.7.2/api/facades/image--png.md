# @forgeax/engine/image/png

> ForgeAX Engine 0.7.2 · Tier: `game` · 1 exports

Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union.

```ts
import { ... } from '@forgeax/engine/image/png';
```

## Exports

### encodePng

- **Kind**: `function`
- **Signature**: `(width: number, height: number, rgba: Uint8Array) => Uint8Array`
- **Summary**: Deterministic RGBA8 PNG (filter 0, zlib level 6); no browser canvas required.
