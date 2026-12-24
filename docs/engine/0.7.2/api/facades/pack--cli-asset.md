# @forgeax/engine/pack/cli-asset

> ForgeAX Engine 0.7.2 · Tier: `game` · 2 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/cli-asset';
```

## Exports

### AssetVerificationReport

- **Kind**: `interface`
- **Signature**: `interface AssetVerificationReport { schemaVersion; root; scope; assets; summary }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'asset-verification-v1'` |
| `root` | yes | `string` |
| `scope` | yes | `{ readonly sourceCount: number; readonly assetCount: number; readonly sourcePaths: readonly string[…` |
| `assets` | yes | `readonly { readonly guid: string; readonly type: string; readonly source: { readonly path: string; …` |
| `summary` | yes | `{ readonly assetCount: number; readonly emittedAssetCount: number; readonly materialCount: number; …` |

### inspectOfflineAsset

- **Kind**: `function`
- **Signature**: `(options: OfflineAssetEvidenceOptions) => Promise<Result<AssetEvidence, AssetCliError>>`
- **Summary**: Join offline source, catalog, receipt, and Pack v2 facts into one JSON result.
