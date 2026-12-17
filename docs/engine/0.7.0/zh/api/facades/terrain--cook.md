# @forgeax/engine/terrain/cook

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 4 个导出

Landscape heightfield authoring, queries and deterministic section kernels.

```ts
import { ... } from '@forgeax/engine/terrain/cook';
```

## 导出符号

### buildTerrainAssets

- **类型**: `function`
- **签名**: `(source: TerrainSource, guid: (key: string) => string, assets: Readonly<Record<string, Asset>>, materialEncoding?: TerrainMaterialEncoding) => Result<Readonly<Record<string, Asset>>, TerrainError>`
- **说明**: Build an ordinary Pack output closure.

### CookedTerrain

- **类型**: `interface`
- **签名**: `interface CookedTerrain { height; sections }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `height` | 是 | `TextureAsset` |
| `sections` | 是 | `readonly CookedTerrainSection[]` |

### CookedTerrainSection

- **类型**: `interface`
- **签名**: `interface CookedTerrainSection { weights }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `weights` | 是 | `TextureAsset` |

### cookTerrain

- **类型**: `function`
- **签名**: `(source: TerrainSource, materialEncoding?: TerrainMaterialEncoding) => Result<CookedTerrain, TerrainError>`
- **说明**: Deterministic bounded derivation; stable identities are supplied by Pack, not this kernel.
