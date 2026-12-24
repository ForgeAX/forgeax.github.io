# @forgeax/engine/assets-runtime/terrain

> ForgeAX Engine 0.7.2 · Tier: `game` · 5 exports

Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/assets-runtime/terrain';
```

## Exports

### createTerrainContribution

- **Kind**: `function`
- **Signature**: `(builder?: TerrainOutputsBuilder) => AssetDecoderContribution<TerrainAsset, "terrain">`
- **Summary**: Create a Terrain decoder contribution that also enables synchronous runtime `AssetRegistry.create({ kind: 'terrain', ...

### terrainContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<TerrainAsset, "terrain">`
- **Summary**: Selectable Terrain decoder + runtime generation producer.

### TerrainHeightRange

- **Kind**: `interface`
- **Signature**: `interface TerrainHeightRange { origin; size; heights }`
- **Summary**: A packed, X-fast rectangle in the existing Terrain author sample grid.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `{ readonly x: number; readonly z: number }` |
| `size` | yes | `{ readonly columns: number; readonly rows: number }` |
| `heights` | yes | `Float32Array` |

### TerrainInput

- **Kind**: `type`
- **Signature**: `type TerrainInput = TerrainSource & { readonly kind: 'terrain'; readonly materialEncoding?: TerrainMaterialEncoding; }`
- **Summary**: Author data can create a Terrain directly; the runtime owns its derived closure.

### TerrainOutputsBuilder

- **Kind**: `type`
- **Signature**: `type TerrainOutputsBuilder = ( source: TerrainSource, guid: (key: string) => string, assets: Readonly<Record<string, Asset>>, materialEncoding?: TerrainMaterialEncoding, ) => Result<Readonly<Record<s…`
- **Summary**: Optional synchronous terrain cooker supplied by `@forgeax/engine-assets-runtime/terrain`.
