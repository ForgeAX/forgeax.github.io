# @forgeax/engine/terrain/cook

> ForgeAX Engine 0.7.2 · Tier: `game` · 4 exports

Landscape heightfield authoring, queries and deterministic section kernels.

```ts
import { ... } from '@forgeax/engine/terrain/cook';
```

## Exports

### buildTerrainAssets

- **Kind**: `function`
- **Signature**: `(source: TerrainSource, guid: (key: string) => string, assets: Readonly<Record<string, Asset>>, materialEncoding?: TerrainMaterialEncoding) => Result<Readonly<Record<string, Asset>>, TerrainError>`
- **Summary**: Build an ordinary Pack output closure.

### CookedTerrain

- **Kind**: `interface`
- **Signature**: `interface CookedTerrain { height; sections }`

| Member | Required | Type |
|---|---|---|
| `height` | yes | `TextureAsset` |
| `sections` | yes | `readonly CookedTerrainSection[]` |

### CookedTerrainSection

- **Kind**: `interface`
- **Signature**: `interface CookedTerrainSection { weights }`

| Member | Required | Type |
|---|---|---|
| `weights` | yes | `TextureAsset` |

### cookTerrain

- **Kind**: `function`
- **Signature**: `(source: TerrainSource, materialEncoding?: TerrainMaterialEncoding) => Result<CookedTerrain, TerrainError>`
- **Summary**: Deterministic bounded derivation; stable identities are supplied by Pack, not this kernel.
