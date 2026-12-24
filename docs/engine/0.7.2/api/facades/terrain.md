# @forgeax/engine/terrain

> ForgeAX Engine 0.7.2 · Tier: `game` · 32 exports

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

### terrainHeight

- **Kind**: `function`
- **Signature**: `(source: TerrainSource, x: number, z: number) => number | undefined`
- **Summary**: The 10->01 diagonal is shared by mesh, gameplay queries and heightfield conversion.

### terrainHeightAtlas

- **Kind**: `function`
- **Signature**: `(source: Pick<TerrainSource, "columns" | "rows" | "subsectionVertices">) => { columns: number; rows: number; tileColumns: number; tileRows: number; width: number; height: number; }`
- **Summary**: Power-of-two tile width keeps every hardware mip aligned to the same section roster.

### TerrainHeightAtlasError

- **Kind**: `type`
- **Signature**: `type TerrainHeightAtlasError = Readonly<{ code: | 'terrain-atlas-stale-generation' | 'terrain-atlas-stale-step' | 'terrain-atlas-stale-time' | 'terrain-atlas-invalid-tile' | 'terrain-atlas-capacity-e…`

### TerrainHeightAtlasInspection

- **Kind**: `interface`
- **Signature**: `interface TerrainHeightAtlasInspection { generation; sourceTimeSeconds; simulationStep; residentTileCount; retiringTileCount; residentBytes; retiringBytes; concurrentBytes }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `sourceTimeSeconds` | yes | `number` |
| `simulationStep` | yes | `number` |
| `residentTileCount` | yes | `number` |
| `retiringTileCount` | yes | `number` |
| `residentBytes` | yes | `number` |
| `retiringBytes` | yes | `number` |
| `concurrentBytes` | yes | `number` |

### TerrainHeightAtlasPublication

- **Kind**: `interface`
- **Signature**: `interface TerrainHeightAtlasPublication { sourceGeneration; sourceTimeSeconds; simulationStep; lastUseFence; tiles }`

| Member | Required | Type |
|---|---|---|
| `sourceGeneration` | yes | `number` |
| `sourceTimeSeconds` | yes | `number` |
| `simulationStep` | yes | `number` |
| `lastUseFence` | yes | `number` |
| `tiles` | yes | `readonly Omit< TerrainHeightAtlasTile, 'sourceGeneration' \| 'sourceTimeSeconds' \| 'simulationStep' …` |

### TerrainHeightAtlasResidency

- **Kind**: `class`
- **Signature**: `class TerrainHeightAtlasResidency { publish(), completeFence(), tile(), inspect() }`
- **Summary**: Generation-bound terrain height-atlas tile residency.

### TerrainHeightAtlasTile

- **Kind**: `interface`
- **Signature**: `interface TerrainHeightAtlasTile { sectionIndex; sourceGeneration; sourceTimeSeconds; simulationStep; width; height; bytes }`

| Member | Required | Type |
|---|---|---|
| `sectionIndex` | yes | `number` |
| `sourceGeneration` | yes | `number` |
| `sourceTimeSeconds` | yes | `number` |
| `simulationStep` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `bytes` | yes | `Uint8Array` |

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

### terrainLod

- **Kind**: `function`
- **Signature**: `(projectedDiameter: number, lod0Diameter: number, maxLod: number) => number`
- **Summary**: Continuous screen-size selection, bounded by the actually resident mip range.

### TerrainMaterialChannels

- **Kind**: `interface`
- **Signature**: `interface TerrainMaterialChannels { values; textures }`
- **Summary**: Shared scalar facts.

| Member | Required | Type |
|---|---|---|
| `values` | yes | `Float32Array` |
| `textures` | yes | `readonly (string \| undefined)[]` |

### terrainSampleHeight

- **Kind**: `function`
- **Signature**: `(source: TerrainSource, u: number, v: number, read?: (index: number) => number) => number | undefined`
- **Summary**: Cook and closure admission sample author triangles without a metres round trip.

### TerrainSubmittedSampleError

- **Kind**: `type`
- **Signature**: `type TerrainSubmittedSampleError = Readonly<{ code: | 'terrain-surface-unsubmitted' | 'terrain-surface-stale-generation' | 'terrain-surface-view-mismatch' | 'terrain-surface-branch-mismatch' | 'terra…`

### terrainSubmittedSurfaceHeight

- **Kind**: `function`
- **Signature**: `(surface: TerrainSurface, x: number, z: number, expected: TerrainSurfaceIdentity, sectionOrigin?: readonly [number, number], translation?: readonly [number, number, number]) => Result<number, Terrain…`
- **Summary**: Sample a submitted terrain subsection only when its generation, view, branch and step match.

### TerrainSurface

- **Kind**: `interface`
- **Signature**: `interface TerrainSurface { vertices; width; lod; neighbors; textureWidth; textureHeight; sectionIndex; heights, … (+1) }`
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
| `identity` | no | `TerrainSurfaceIdentity` |

### terrainSurfaceComparison

- **Kind**: `function`
- **Signature**: `(authored: TerrainSource, surface: TerrainSurface, x: number, z: number, sectionOrigin?: readonly [number, number], translation?: readonly [number, number, number]) => TerrainSurfaceComparison | unde…`
- **Summary**: Compare authored CPU height against the submitted LOD surface in explicit world metres.

### TerrainSurfaceComparison

- **Kind**: `interface`
- **Signature**: `interface TerrainSurfaceComparison { unit; authoredHeightM; submittedHeightM; signedErrorM; absErrorM; lod }`

| Member | Required | Type |
|---|---|---|
| `unit` | yes | `'m'` |
| `authoredHeightM` | yes | `number` |
| `submittedHeightM` | yes | `number` |
| `signedErrorM` | yes | `number` |
| `absErrorM` | yes | `number` |
| `lod` | yes | `number` |

### terrainSurfaceHeight

- **Kind**: `function`
- **Signature**: `(surface: TerrainSurface, x: number, z: number, sectionOrigin?: readonly [number, number], translation?: readonly [number, number, number]) => number | undefined`
- **Summary**: Canonical height on the submitted topology/mips/pose, subject to shader f32 arithmetic error.

### TerrainSurfaceIdentity

- **Kind**: `interface`
- **Signature**: `interface TerrainSurfaceIdentity { sourceGeneration; viewIdentity; branch; sourceTimeSeconds?; simulationStep? }`
- **Summary**: Submission identity binding a visible terrain surface to one source generation, view and branch.

| Member | Required | Type |
|---|---|---|
| `sourceGeneration` | yes | `number` |
| `viewIdentity` | yes | `string` |
| `branch` | yes | `string` |
| `sourceTimeSeconds` | no | `number` |
| `simulationStep` | no | `number` |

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
