# @forgeax/engine/pack/cli-asset

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 4 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/cli-asset';
```

## 导出符号

### AssetVerificationReport

- **类型**: `interface`
- **签名**: `interface AssetVerificationReport { schemaVersion; root; scope; assets; summary }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'asset-verification-v1'` |
| `root` | 是 | `string` |
| `scope` | 是 | `{ readonly sourceCount: number; readonly assetCount: number; readonly sourcePaths: readonly string[…` |
| `assets` | 是 | `readonly { readonly guid: string; readonly type: string; readonly source: { readonly path: string; …` |
| `summary` | 是 | `{ readonly assetCount: number; readonly emittedAssetCount: number; readonly materialCount: number; …` |

### inspectOfflineAsset

- **类型**: `function`
- **签名**: `(options: OfflineAssetEvidenceOptions) => Promise<Result<AssetEvidence, AssetCliError>>`
- **说明**: Join offline source, catalog, receipt, and Pack v2 facts into one JSON result.

### runAtlas

- **类型**: `function`
- **签名**: `(rest: string[], ctx: AssetCtx) => Promise<number>`

### runAtlasCommand

- **类型**: `function`
- **签名**: `(rest: string[] | AtlasRequest, cwd: string) => Promise<{ ok: false; error: { code: "atlas-empty-input" | "atlas-size-exceeded" | "atlas-region-mismatch"; expected: string; hint: string; detail: Reco…`
- **说明**: Execute the atlas producer for callers that already own command output.
