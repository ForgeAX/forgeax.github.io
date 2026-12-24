# @forgeax/engine/assets-runtime/terrain

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 5 个导出

Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/assets-runtime/terrain';
```

## 导出符号

### createTerrainContribution

- **类型**: `function`
- **签名**: `(builder?: TerrainOutputsBuilder) => AssetDecoderContribution<TerrainAsset, "terrain">`
- **说明**: Create a Terrain decoder contribution that also enables synchronous runtime `AssetRegistry.create({ kind: 'terrain', ...

### terrainContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<TerrainAsset, "terrain">`
- **说明**: Selectable Terrain decoder + runtime generation producer.

### TerrainHeightRange

- **类型**: `interface`
- **签名**: `interface TerrainHeightRange { origin; size; heights }`
- **说明**: A packed, X-fast rectangle in the existing Terrain author sample grid.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `{ readonly x: number; readonly z: number }` |
| `size` | 是 | `{ readonly columns: number; readonly rows: number }` |
| `heights` | 是 | `Float32Array` |

### TerrainInput

- **类型**: `type`
- **签名**: `type TerrainInput = TerrainSource & { readonly kind: 'terrain'; readonly materialEncoding?: TerrainMaterialEncoding; }`
- **说明**: Author data can create a Terrain directly; the runtime owns its derived closure.

### TerrainOutputsBuilder

- **类型**: `type`
- **签名**: `type TerrainOutputsBuilder = ( source: TerrainSource, guid: (key: string) => string, assets: Readonly<Record<string, Asset>>, materialEncoding?: TerrainMaterialEncoding, ) => Result<Readonly<Record<s…`
- **说明**: Optional synchronous terrain cooker supplied by `@forgeax/engine-assets-runtime/terrain`.
