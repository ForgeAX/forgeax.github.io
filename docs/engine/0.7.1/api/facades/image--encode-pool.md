# @forgeax/engine/image/encode-pool

> ForgeAX Engine 0.7.1 · Tier: `game` · 2 exports

Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union.

```ts
import { ... } from '@forgeax/engine/image/encode-pool';
```

## Exports

### createNodeImageEncoderPool

- **Kind**: `function`
- **Signature**: `(options?: { readonly maxWorkers?: number; readonly memoryBudgetBytes?: number; }) => NodeImageEncoderPool`
- **Summary**: Node-only producer owner.

### NodeImageEncoderPool

- **Kind**: `interface`
- **Signature**: `interface NodeImageEncoderPool { maxWorkers; maxObservedHeapBytes; encode; dispose }`

| Member | Required | Type |
|---|---|---|
| `maxWorkers` | yes | `number` |
| `maxObservedHeapBytes` | yes | `number` |
| `encode` | yes | `(pixels: Uint8Array, options: BasisEncodeOptions, request?: { readonly signal?: …) => Promise<ImageEncodeResult>` |
| `dispose` | yes | `() => Promise<void>` |
