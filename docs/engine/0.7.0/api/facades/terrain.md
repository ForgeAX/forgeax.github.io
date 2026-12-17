# @forgeax/engine/terrain

> ForgeAX Engine 0.7.0 · Tier: `game` · 31 exports

Landscape heightfield authoring, queries and deterministic section kernels.

```ts
import { ... } from '@forgeax/engine/terrain';
```

## Exports

### createTerrainLayerPlan

- **Kind**: `function`
- **Signature**: `(source: TerrainSource, assets: Readonly<Record<string, Asset>>, active: ReadonlySet<number>) => ResultErr<TerrainError> | ResultOk<{ layers: TerrainMaterialChannels[]; textures: Map<string, TextureA…`
- **Summary**: Validate ordinary sources once; the Renderer samples shared original images.

### decodeTerrainHeight

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, offset: number) => number`

### encodeTerrainHeight

- **Kind**: `function`
- **Signature**: `(height: number) => readonly number[]`
- **Summary**: RGBA carries little-endian f32 bytes, sampled only through textureLoad.

### Terrain

- **Kind**: `component`
- **Signature**: `Component<"Terrain", { readonly asset: "asset<terrain>"; readonly lod0Diameter: "f32"; readonly forcedLod: "f32"; }>`
- **Summary**: Terrain pose is supplied by the ordinary Scene Transform.

### TERRAIN_CHANNEL_TEXTURES

- **Kind**: `const`
- **Signature**: `readonly ["baseColorTexture", "normalTexture", "metallicRoughnessTexture", "occlusionTexture", "emissiveTexture"]`

### TerrainAsset

- **Kind**: `interface`
- **Signature**: `interface TerrainAsset { kind; materialEncoding; heightRange; sections; grids }`
- **Summary**: Controlled-size Landscape closure; per-view state never enters this asset.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'terrain'` |
| `materialEncoding` | yes | `TerrainMaterialEncoding` |
| `heightRange` | yes | `readonly [number, number]` |
| `sections` | yes | `readonly TerrainSection[]` |
| `grids` | yes | `readonly TerrainReference<'mesh'>[]` |

### terrainAxisEndpoint

- **Kind**: `function`
- **Signature**: `(offset: number, width: number) => number`
- **Summary**: Actual two-stage f32 section endpoint, shared by bounds and pose admission.

### terrainDerivedClosureFailure

- **Kind**: `function`
- **Signature**: `(root: TerrainAsset, closure: ReadonlyMap<string, Asset>) => string | undefined`
- **Summary**: Names the first admission stage a derived closure fails, or undefined when it is valid.

### terrainDerivedClosureValid

- **Kind**: `function`
- **Signature**: `(root: TerrainAsset, closure: ReadonlyMap<string, Asset>) => boolean`

### terrainDerivedLayoutValid

- **Kind**: `function`
- **Signature**: `(terrain: TerrainAsset) => boolean`
- **Summary**: Derived grid count and X-fast section roster are shared by every admission route.

### TerrainError

- **Kind**: `interface`
- **Signature**: `interface TerrainError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `TerrainErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly field: string; readonly actual?: unknown }` |

### TerrainErrorCode

- **Kind**: `type`
- **Signature**: `type TerrainErrorCode = | 'terrain-input-invalid' | 'terrain-layer-invalid' | 'terrain-layer-budget-exceeded' | 'terrain-pose-unsupported' | 'terrain-query-unavailable'`

### terrainHeight

- **Kind**: `function`
- **Signature**: `(source: TerrainSource, x: number, z: number) => number | undefined`
- **Summary**: The 10->01 diagonal is shared by mesh, gameplay queries and heightfield conversion.

### terrainHeightAtlas

- **Kind**: `function`
- **Signature**: `(source: Pick<TerrainSource, "columns" | "rows" | "subsectionVertices">) => { columns: number; rows: number; tileColumns: number; tileRows: number; width: number; height: number; }`
- **Summary**: Power-of-two tile width keeps every hardware mip aligned to the same section roster.

### terrainHeightBounds

- **Kind**: `function`
- **Signature**: `(min: number, max: number) => readonly [number, number]`
- **Summary**: Raw f32 storage is exact; morph, world addition and AABB storage still round.

### terrainHeightfield

- **Kind**: `function`
- **Signature**: `(source: TerrainSource) => { readonly rows: number; readonly columns: number; readonly heights: Float32Array; readonly scale: readonly [number, number, number]; readonly origin: readonly [number, num…`
- **Summary**: Rapier's height matrix is Z-fast column-major, unlike author X-fast input.

### terrainHeightMipOffset

- **Kind**: `function`
- **Signature**: `(width: number, height: number, mip: number) => number`
- **Summary**: Ordinary packed texture mip offset; each level retains the same tile count.

### TerrainLayer

- **Kind**: `type`
- **Signature**: `type TerrainLayer = | (TerrainLayerSurface & { readonly blend: 'weight' | 'alpha' }) | (TerrainLayerSurface & { readonly blend: 'height'; readonly height: TerrainReference<'texture'>; readonly height…`
- **Summary**: Ordered Landscape layer semantics; alpha layers composite after the weight group.

### terrainLod

- **Kind**: `function`
- **Signature**: `(projectedDiameter: number, lod0Diameter: number, maxLod: number) => number`
- **Summary**: Continuous screen-size selection, bounded by the actually resident mip range.

### terrainMaterialChannels

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset) => Result<TerrainMaterialChannels, TerrainError>`
- **Summary**: One material projection, reused by all Terrain layers that refer to it.

### TerrainMaterialChannels

- **Kind**: `interface`
- **Signature**: `interface TerrainMaterialChannels { values; textures }`
- **Summary**: Shared scalar facts.

| Member | Required | Type |
|---|---|---|
| `values` | yes | `Float32Array` |
| `textures` | yes | `readonly (string \| undefined)[]` |

### TerrainMaterialEncoding

- **Kind**: `type`
- **Signature**: `type TerrainMaterialEncoding = | { readonly kind: 'weights' } | { readonly kind: 'ids'; readonly maxWeightError: number }`
- **Summary**: Cook policy; compact controls are derived data, never the author painting format.

### terrainSampleHeight

- **Kind**: `function`
- **Signature**: `(source: TerrainSource, u: number, v: number, read?: (index: number) => number) => number | undefined`
- **Summary**: Cook and closure admission sample author triangles without a metres round trip.

### TerrainSection

- **Kind**: `interface`
- **Signature**: `interface TerrainSection { x; z; minHeight; maxHeight; activeLayers; heightTexture; weightTexture; material }`
- **Summary**: Cooked subsection.

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `z` | yes | `number` |
| `minHeight` | yes | `number` |
| `maxHeight` | yes | `number` |
| `activeLayers` | yes | `readonly number[]` |
| `heightTexture` | yes | `TerrainReference<'texture'>` |
| `weightTexture` | yes | `TerrainReference<'texture'>` |
| `material` | yes | `TerrainReference<'material'>` |

### TerrainSource

- **Kind**: `interface`
- **Signature**: `interface TerrainSource { columns; rows; spacing; subsectionVertices; heights; weights; layers; weightDetail? }`
- **Summary**: Author input.

| Member | Required | Type |
|---|---|---|
| `columns` | yes | `number` |
| `rows` | yes | `number` |
| `spacing` | yes | `number` |
| `subsectionVertices` | yes | `number` |
| `heights` | yes | `Float32Array` |
| `weights` | yes | `Float32Array` |
| `layers` | yes | `readonly TerrainLayer[]` |
| `weightDetail` | no | `{ readonly texture: TerrainReference<'texture' \| 'gpu-texture'>; readonly period: number; readonly …` |

### TerrainSurface

- **Kind**: `interface`
- **Signature**: `interface TerrainSurface { vertices; width; lod; neighbors; textureWidth; textureHeight; sectionIndex; heights }`
- **Summary**: Frozen geometry facts of one drawn subsection; packed bytes use the cooked mip order.

| Member | Required | Type |
|---|---|---|
| `vertices` | yes | `number` |
| `width` | yes | `number` |
| `lod` | yes | `number` |
| `neighbors` | yes | `readonly number[]` |
| `textureWidth` | yes | `number` |
| `textureHeight` | yes | `number` |
| `sectionIndex` | yes | `number` |
| `heights` | yes | `Uint8Array` |

### terrainSurfaceHeight

- **Kind**: `function`
- **Signature**: `(surface: TerrainSurface, x: number, z: number, sectionOrigin?: readonly [number, number], translation?: readonly [number, number, number]) => number | undefined`
- **Summary**: Canonical height on the submitted topology/mips/pose, subject to shader f32 arithmetic error.

### terrainSurfaceVertex

- **Kind**: `function`
- **Signature**: `(surface: TerrainSurface, x: number, z: number, sectionOrigin?: readonly [number, number], translation?: readonly [number, number, number]) => readonly [number, number, number]`
- **Summary**: Reconstruct the same two-mip XZ/height morph as the cooked vertex shader.

### terrainTranslationValid

- **Kind**: `function`
- **Signature**: `(asset: Pick<TerrainAsset, "heightRange" | "columns" | "rows" | "subsectionVertices" | "spacing">, matrix: ArrayLike<number>) => boolean`
- **Summary**: Both consumers admit only the translation applied by the submitted-surface query.

### terrainVertexCoordinates

- **Kind**: `function`
- **Signature**: `(x: number, z: number, vertices: number, drawLod: number, vertexLod: number) => { readonly x: number; readonly z: number; readonly currentX: number; readonly currentZ: number; readonly nextX: number;…`
- **Summary**: UE-style grid remap: both horizontal position and sampled height morph.

### validateTerrain

- **Kind**: `function`
- **Signature**: `(source: TerrainSource) => Result<TerrainSource, TerrainError>`
- **Summary**: Validate bounded, finite, hole-free author input before allocating derived data.
