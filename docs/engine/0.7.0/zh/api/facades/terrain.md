# @forgeax/engine/terrain

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 31 个导出

Landscape heightfield authoring, queries and deterministic section kernels.

```ts
import { ... } from '@forgeax/engine/terrain';
```

## 导出符号

### createTerrainLayerPlan

- **类型**: `function`
- **签名**: `(source: TerrainSource, assets: Readonly<Record<string, Asset>>, active: ReadonlySet<number>) => ResultErr<TerrainError> | ResultOk<{ layers: TerrainMaterialChannels[]; textures: Map<string, TextureA…`
- **说明**: Validate ordinary sources once; the Renderer samples shared original images.

### decodeTerrainHeight

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, offset: number) => number`

### encodeTerrainHeight

- **类型**: `function`
- **签名**: `(height: number) => readonly number[]`
- **说明**: RGBA carries little-endian f32 bytes, sampled only through textureLoad.

### Terrain

- **类型**: `component`
- **签名**: `Component<"Terrain", { readonly asset: "asset<terrain>"; readonly lod0Diameter: "f32"; readonly forcedLod: "f32"; }>`
- **说明**: Terrain pose is supplied by the ordinary Scene Transform.

### TERRAIN_CHANNEL_TEXTURES

- **类型**: `const`
- **签名**: `readonly ["baseColorTexture", "normalTexture", "metallicRoughnessTexture", "occlusionTexture", "emissiveTexture"]`

### TerrainAsset

- **类型**: `interface`
- **签名**: `interface TerrainAsset { kind; materialEncoding; heightRange; sections; grids }`
- **说明**: Controlled-size Landscape closure; per-view state never enters this asset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'terrain'` |
| `materialEncoding` | 是 | `TerrainMaterialEncoding` |
| `heightRange` | 是 | `readonly [number, number]` |
| `sections` | 是 | `readonly TerrainSection[]` |
| `grids` | 是 | `readonly TerrainReference<'mesh'>[]` |

### terrainAxisEndpoint

- **类型**: `function`
- **签名**: `(offset: number, width: number) => number`
- **说明**: Actual two-stage f32 section endpoint, shared by bounds and pose admission.

### terrainDerivedClosureFailure

- **类型**: `function`
- **签名**: `(root: TerrainAsset, closure: ReadonlyMap<string, Asset>) => string | undefined`
- **说明**: Names the first admission stage a derived closure fails, or undefined when it is valid.

### terrainDerivedClosureValid

- **类型**: `function`
- **签名**: `(root: TerrainAsset, closure: ReadonlyMap<string, Asset>) => boolean`

### terrainDerivedLayoutValid

- **类型**: `function`
- **签名**: `(terrain: TerrainAsset) => boolean`
- **说明**: Derived grid count and X-fast section roster are shared by every admission route.

### TerrainError

- **类型**: `interface`
- **签名**: `interface TerrainError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `TerrainErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly field: string; readonly actual?: unknown }` |

### TerrainErrorCode

- **类型**: `type`
- **签名**: `type TerrainErrorCode = | 'terrain-input-invalid' | 'terrain-layer-invalid' | 'terrain-layer-budget-exceeded' | 'terrain-pose-unsupported' | 'terrain-query-unavailable'`

### terrainHeight

- **类型**: `function`
- **签名**: `(source: TerrainSource, x: number, z: number) => number | undefined`
- **说明**: The 10->01 diagonal is shared by mesh, gameplay queries and heightfield conversion.

### terrainHeightAtlas

- **类型**: `function`
- **签名**: `(source: Pick<TerrainSource, "columns" | "rows" | "subsectionVertices">) => { columns: number; rows: number; tileColumns: number; tileRows: number; width: number; height: number; }`
- **说明**: Power-of-two tile width keeps every hardware mip aligned to the same section roster.

### terrainHeightBounds

- **类型**: `function`
- **签名**: `(min: number, max: number) => readonly [number, number]`
- **说明**: Raw f32 storage is exact; morph, world addition and AABB storage still round.

### terrainHeightfield

- **类型**: `function`
- **签名**: `(source: TerrainSource) => { readonly rows: number; readonly columns: number; readonly heights: Float32Array; readonly scale: readonly [number, number, number]; readonly origin: readonly [number, num…`
- **说明**: Rapier's height matrix is Z-fast column-major, unlike author X-fast input.

### terrainHeightMipOffset

- **类型**: `function`
- **签名**: `(width: number, height: number, mip: number) => number`
- **说明**: Ordinary packed texture mip offset; each level retains the same tile count.

### TerrainLayer

- **类型**: `type`
- **签名**: `type TerrainLayer = | (TerrainLayerSurface & { readonly blend: 'weight' | 'alpha' }) | (TerrainLayerSurface & { readonly blend: 'height'; readonly height: TerrainReference<'texture'>; readonly height…`
- **说明**: Ordered Landscape layer semantics; alpha layers composite after the weight group.

### terrainLod

- **类型**: `function`
- **签名**: `(projectedDiameter: number, lod0Diameter: number, maxLod: number) => number`
- **说明**: Continuous screen-size selection, bounded by the actually resident mip range.

### terrainMaterialChannels

- **类型**: `function`
- **签名**: `(material: MaterialAsset) => Result<TerrainMaterialChannels, TerrainError>`
- **说明**: One material projection, reused by all Terrain layers that refer to it.

### TerrainMaterialChannels

- **类型**: `interface`
- **签名**: `interface TerrainMaterialChannels { values; textures }`
- **说明**: Shared scalar facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `values` | 是 | `Float32Array` |
| `textures` | 是 | `readonly (string \| undefined)[]` |

### TerrainMaterialEncoding

- **类型**: `type`
- **签名**: `type TerrainMaterialEncoding = | { readonly kind: 'weights' } | { readonly kind: 'ids'; readonly maxWeightError: number }`
- **说明**: Cook policy; compact controls are derived data, never the author painting format.

### terrainSampleHeight

- **类型**: `function`
- **签名**: `(source: TerrainSource, u: number, v: number, read?: (index: number) => number) => number | undefined`
- **说明**: Cook and closure admission sample author triangles without a metres round trip.

### TerrainSection

- **类型**: `interface`
- **签名**: `interface TerrainSection { x; z; minHeight; maxHeight; activeLayers; heightTexture; weightTexture; material }`
- **说明**: Cooked subsection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `z` | 是 | `number` |
| `minHeight` | 是 | `number` |
| `maxHeight` | 是 | `number` |
| `activeLayers` | 是 | `readonly number[]` |
| `heightTexture` | 是 | `TerrainReference<'texture'>` |
| `weightTexture` | 是 | `TerrainReference<'texture'>` |
| `material` | 是 | `TerrainReference<'material'>` |

### TerrainSource

- **类型**: `interface`
- **签名**: `interface TerrainSource { columns; rows; spacing; subsectionVertices; heights; weights; layers; weightDetail? }`
- **说明**: Author input.

| 成员 | 必填 | 类型 |
|---|---|---|
| `columns` | 是 | `number` |
| `rows` | 是 | `number` |
| `spacing` | 是 | `number` |
| `subsectionVertices` | 是 | `number` |
| `heights` | 是 | `Float32Array` |
| `weights` | 是 | `Float32Array` |
| `layers` | 是 | `readonly TerrainLayer[]` |
| `weightDetail` | 否 | `{ readonly texture: TerrainReference<'texture' \| 'gpu-texture'>; readonly period: number; readonly …` |

### TerrainSurface

- **类型**: `interface`
- **签名**: `interface TerrainSurface { vertices; width; lod; neighbors; textureWidth; textureHeight; sectionIndex; heights }`
- **说明**: Frozen geometry facts of one drawn subsection; packed bytes use the cooked mip order.

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertices` | 是 | `number` |
| `width` | 是 | `number` |
| `lod` | 是 | `number` |
| `neighbors` | 是 | `readonly number[]` |
| `textureWidth` | 是 | `number` |
| `textureHeight` | 是 | `number` |
| `sectionIndex` | 是 | `number` |
| `heights` | 是 | `Uint8Array` |

### terrainSurfaceHeight

- **类型**: `function`
- **签名**: `(surface: TerrainSurface, x: number, z: number, sectionOrigin?: readonly [number, number], translation?: readonly [number, number, number]) => number | undefined`
- **说明**: Canonical height on the submitted topology/mips/pose, subject to shader f32 arithmetic error.

### terrainSurfaceVertex

- **类型**: `function`
- **签名**: `(surface: TerrainSurface, x: number, z: number, sectionOrigin?: readonly [number, number], translation?: readonly [number, number, number]) => readonly [number, number, number]`
- **说明**: Reconstruct the same two-mip XZ/height morph as the cooked vertex shader.

### terrainTranslationValid

- **类型**: `function`
- **签名**: `(asset: Pick<TerrainAsset, "heightRange" | "columns" | "rows" | "subsectionVertices" | "spacing">, matrix: ArrayLike<number>) => boolean`
- **说明**: Both consumers admit only the translation applied by the submitted-surface query.

### terrainVertexCoordinates

- **类型**: `function`
- **签名**: `(x: number, z: number, vertices: number, drawLod: number, vertexLod: number) => { readonly x: number; readonly z: number; readonly currentX: number; readonly currentZ: number; readonly nextX: number;…`
- **说明**: UE-style grid remap: both horizontal position and sampled height morph.

### validateTerrain

- **类型**: `function`
- **签名**: `(source: TerrainSource) => Result<TerrainSource, TerrainError>`
- **说明**: Validate bounded, finite, hole-free author input before allocating derived data.
