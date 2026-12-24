# @forgeax/engine/terrain

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 32 个导出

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

### terrainHeight

- **类型**: `function`
- **签名**: `(source: TerrainSource, x: number, z: number) => number | undefined`
- **说明**: The 10->01 diagonal is shared by mesh, gameplay queries and heightfield conversion.

### terrainHeightAtlas

- **类型**: `function`
- **签名**: `(source: Pick<TerrainSource, "columns" | "rows" | "subsectionVertices">) => { columns: number; rows: number; tileColumns: number; tileRows: number; width: number; height: number; }`
- **说明**: Power-of-two tile width keeps every hardware mip aligned to the same section roster.

### TerrainHeightAtlasError

- **类型**: `type`
- **签名**: `type TerrainHeightAtlasError = Readonly<{ code: | 'terrain-atlas-stale-generation' | 'terrain-atlas-stale-step' | 'terrain-atlas-stale-time' | 'terrain-atlas-invalid-tile' | 'terrain-atlas-capacity-e…`

### TerrainHeightAtlasInspection

- **类型**: `interface`
- **签名**: `interface TerrainHeightAtlasInspection { generation; sourceTimeSeconds; simulationStep; residentTileCount; retiringTileCount; residentBytes; retiringBytes; concurrentBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `sourceTimeSeconds` | 是 | `number` |
| `simulationStep` | 是 | `number` |
| `residentTileCount` | 是 | `number` |
| `retiringTileCount` | 是 | `number` |
| `residentBytes` | 是 | `number` |
| `retiringBytes` | 是 | `number` |
| `concurrentBytes` | 是 | `number` |

### TerrainHeightAtlasPublication

- **类型**: `interface`
- **签名**: `interface TerrainHeightAtlasPublication { sourceGeneration; sourceTimeSeconds; simulationStep; lastUseFence; tiles }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceGeneration` | 是 | `number` |
| `sourceTimeSeconds` | 是 | `number` |
| `simulationStep` | 是 | `number` |
| `lastUseFence` | 是 | `number` |
| `tiles` | 是 | `readonly Omit< TerrainHeightAtlasTile, 'sourceGeneration' \| 'sourceTimeSeconds' \| 'simulationStep' …` |

### TerrainHeightAtlasResidency

- **类型**: `class`
- **签名**: `class TerrainHeightAtlasResidency { publish(), completeFence(), tile(), inspect() }`
- **说明**: Generation-bound terrain height-atlas tile residency.

### TerrainHeightAtlasTile

- **类型**: `interface`
- **签名**: `interface TerrainHeightAtlasTile { sectionIndex; sourceGeneration; sourceTimeSeconds; simulationStep; width; height; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sectionIndex` | 是 | `number` |
| `sourceGeneration` | 是 | `number` |
| `sourceTimeSeconds` | 是 | `number` |
| `simulationStep` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `bytes` | 是 | `Uint8Array` |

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

### terrainLod

- **类型**: `function`
- **签名**: `(projectedDiameter: number, lod0Diameter: number, maxLod: number) => number`
- **说明**: Continuous screen-size selection, bounded by the actually resident mip range.

### TerrainMaterialChannels

- **类型**: `interface`
- **签名**: `interface TerrainMaterialChannels { values; textures }`
- **说明**: Shared scalar facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `values` | 是 | `Float32Array` |
| `textures` | 是 | `readonly (string \| undefined)[]` |

### terrainSampleHeight

- **类型**: `function`
- **签名**: `(source: TerrainSource, u: number, v: number, read?: (index: number) => number) => number | undefined`
- **说明**: Cook and closure admission sample author triangles without a metres round trip.

### TerrainSubmittedSampleError

- **类型**: `type`
- **签名**: `type TerrainSubmittedSampleError = Readonly<{ code: | 'terrain-surface-unsubmitted' | 'terrain-surface-stale-generation' | 'terrain-surface-view-mismatch' | 'terrain-surface-branch-mismatch' | 'terra…`

### terrainSubmittedSurfaceHeight

- **类型**: `function`
- **签名**: `(surface: TerrainSurface, x: number, z: number, expected: TerrainSurfaceIdentity, sectionOrigin?: readonly [number, number], translation?: readonly [number, number, number]) => Result<number, Terrain…`
- **说明**: Sample a submitted terrain subsection only when its generation, view, branch and step match.

### TerrainSurface

- **类型**: `interface`
- **签名**: `interface TerrainSurface { vertices; width; lod; neighbors; textureWidth; textureHeight; sectionIndex; heights, … (+1) }`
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
| `identity` | 否 | `TerrainSurfaceIdentity` |

### terrainSurfaceComparison

- **类型**: `function`
- **签名**: `(authored: TerrainSource, surface: TerrainSurface, x: number, z: number, sectionOrigin?: readonly [number, number], translation?: readonly [number, number, number]) => TerrainSurfaceComparison | unde…`
- **说明**: Compare authored CPU height against the submitted LOD surface in explicit world metres.

### TerrainSurfaceComparison

- **类型**: `interface`
- **签名**: `interface TerrainSurfaceComparison { unit; authoredHeightM; submittedHeightM; signedErrorM; absErrorM; lod }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `unit` | 是 | `'m'` |
| `authoredHeightM` | 是 | `number` |
| `submittedHeightM` | 是 | `number` |
| `signedErrorM` | 是 | `number` |
| `absErrorM` | 是 | `number` |
| `lod` | 是 | `number` |

### terrainSurfaceHeight

- **类型**: `function`
- **签名**: `(surface: TerrainSurface, x: number, z: number, sectionOrigin?: readonly [number, number], translation?: readonly [number, number, number]) => number | undefined`
- **说明**: Canonical height on the submitted topology/mips/pose, subject to shader f32 arithmetic error.

### TerrainSurfaceIdentity

- **类型**: `interface`
- **签名**: `interface TerrainSurfaceIdentity { sourceGeneration; viewIdentity; branch; sourceTimeSeconds?; simulationStep? }`
- **说明**: Submission identity binding a visible terrain surface to one source generation, view and branch.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceGeneration` | 是 | `number` |
| `viewIdentity` | 是 | `string` |
| `branch` | 是 | `string` |
| `sourceTimeSeconds` | 否 | `number` |
| `simulationStep` | 否 | `number` |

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
