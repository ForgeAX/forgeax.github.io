# @forgeax/engine/pack

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 217 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack';
```

## 导出符号

### ANIMATION_CLIP_SAMPLES_ARTIFACT

- **类型**: `const`
- **签名**: `"animation-clip/samples.bin"`
- **说明**: Artifact key holding every numeric sampler array of one animation clip.

### AnimationClipSampleWindow

- **类型**: `interface`
- **签名**: `interface AnimationClipSampleWindow { offset; count }`
- **说明**: Element window into the clip's little-endian f32 samples artifact.

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `count` | 是 | `number` |

### AnyScriptablePackDefinition

- **类型**: `type`
- **签名**: `type AnyScriptablePackDefinition = | ScriptablePackDefinition<PackParameterList> | ScriptablePackDefinition<undefined>`
- **说明**: Union used only at orchestration boundaries that accept either source form.

### ArtifactPathContext

- **类型**: `interface`
- **签名**: `interface ArtifactPathContext { packageRoot; guid; artifactKey }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageRoot` | 是 | `string` |
| `guid` | 是 | `string` |
| `artifactKey` | 是 | `string` |

### AssetGuid

- **类型**: `const`
- **签名**: `{ readonly parse: (dashForm: string) => GuidResult<AssetGuid, PackError>; readonly format: (guid: AssetGuid) => string; readonly equals: (a: AssetGuid, b: AssetGuid) => boolean; readonly random: () =…`
- **说明**: Asset byte identity is declared by the realm-neutral Types contract.

### AssetReader

- **类型**: `interface`
- **签名**: `interface AssetReader { readByGuid }`
- **说明**: AssetReader is intentionally a small, realm-neutral source boundary.

| 成员 | 必填 | 类型 |
|---|---|---|
| `readByGuid` | 是 | `(guid: AssetGuidBrand) => Promise<Result<TAsset, ScriptablePackReadError>>` |

### buildClusterLodStreamingPackage

- **类型**: `function`
- **签名**: `(asset: ClusterLodAsset, options?: ClusterLodStreamingPackageBuildOptions) => BuiltClusterLodStreamingPackage`
- **说明**: Splits a cooked `ClusterLodAsset` into an independently drawable binary Root Pack (`FXCR`) containing only coarsest root clusters `R` + page directory, plus independent binary Detail Pages (`FXCP`) ca

### buildFallbackSubmeshesFromClusterSubset

- **类型**: `function`
- **签名**: `(args: { readonly clusterSlices: readonly { readonly clusterId: number; readonly firstIndex: number; readonly indexCount: number; }[]; readonly sourceIndices: Uint32Array; readonly clusterMaterialRan…`
- **说明**: Groups the triangles of a subset of clusters (such as coarsest root clusters) by canonical material section `0 ..

### BuiltClusterLodStreamingPackage

- **类型**: `interface`
- **签名**: `interface BuiltClusterLodStreamingPackage { rootPackBytes; detailPageBlobs; pagesBlob; rootPack; compressionMode; gridStep }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rootPackBytes` | 是 | `Uint8Array` |
| `detailPageBlobs` | 是 | `readonly Uint8Array[]` |
| `pagesBlob` | 是 | `Uint8Array` |
| `rootPack` | 是 | `ClusterLodRootPack` |
| `compressionMode` | 是 | `ClusterLodPageCompressionMode` |
| `gridStep` | 是 | `number` |

### checkMaterialProgramSetDigest

- **类型**: `function`
- **签名**: `<RecordType extends CookedMaterialRecord | SourceCookedMaterialRecord>(record: RecordType) => Result<RecordType, MaterialCookRecordError>`
- **说明**: Recompute a record's program-set digest against its resolved passes.

### classifyClusterLodRaster

- **类型**: `function`
- **签名**: `(tables: ClusterLodRasterTables, clusterIndex: number, view: ClusterLodRasterView) => ClusterLodRasterCandidate`
- **说明**: Geometry-only reference for a selected, visible, static cluster.

### CLUSTER_LOD_BIN_HEADER_BYTES

- **类型**: `const`
- **签名**: `304`

### CLUSTER_LOD_BIN_MAGIC

- **类型**: `const`
- **签名**: `1279481926`
- **说明**: Little-endian `'FXCL'` (`0x46, 0x58, 0x43, 0x4C`).

### CLUSTER_LOD_BIN_VERSION

- **类型**: `const`
- **签名**: `1`

### CLUSTER_LOD_BIN_VERSION_MULTI_MATERIAL

- **类型**: `const`
- **签名**: `2`

### CLUSTER_LOD_CLUSTER_STRIDE_BYTES

- **类型**: `const`
- **签名**: `32`

### CLUSTER_LOD_DEFAULT_MIN_PIXELS_PER_EDGE_HW

- **类型**: `const`
- **签名**: `32`

### CLUSTER_LOD_DETAIL_PAGE_COMPRESSED_VERSION

- **类型**: `const`
- **签名**: `2`

### CLUSTER_LOD_DETAIL_PAGE_MAGIC

- **类型**: `const`
- **签名**: `1346590790`
- **说明**: Little-endian `'FXCP'` (ForgeAX Cluster Detail Page).

### CLUSTER_LOD_DIGEST_BYTES

- **类型**: `const`
- **签名**: `72`

### CLUSTER_LOD_FINEST_SENTINEL

- **类型**: `const`
- **签名**: `0`
- **说明**: Decision slot 0 is always accepted (`accept[0] = 1`).

### CLUSTER_LOD_GROUP_STRIDE_BYTES

- **类型**: `const`
- **签名**: `32`

### CLUSTER_LOD_HEADER_FLAG_HAS_FALLBACK

- **类型**: `const`
- **签名**: `number`
- **说明**: Flag bits stored in `ClusterLodBinHeader.flags`.

### CLUSTER_LOD_HEADER_FLAG_LOCKED_HARD_EDGES

- **类型**: `const`
- **签名**: `number`

### CLUSTER_LOD_HEADER_FLAG_LOCKED_OPEN_BOUNDARY

- **类型**: `const`
- **签名**: `number`

### CLUSTER_LOD_HEADER_FLAG_MULTI_MATERIAL

- **类型**: `const`
- **签名**: `number`

### CLUSTER_LOD_HEADER_FLAG_RASTER_BOUNDS

- **类型**: `const`
- **签名**: `number`
- **说明**: Opt in to final-index raster bounds immediately following the fixed header.

### CLUSTER_LOD_INPUT_STRIDE_BYTES

- **类型**: `const`
- **签名**: `4`

### CLUSTER_LOD_LEVEL_STRIDE_BYTES

- **类型**: `const`
- **签名**: `8`

### CLUSTER_LOD_RASTER_BOUNDS_STRIDE_BYTES

- **类型**: `const`
- **签名**: `28`

### CLUSTER_LOD_ROOT_PACK_MAGIC

- **类型**: `const`
- **签名**: `1380145222`
- **说明**: Little-endian `'FXCR'` (ForgeAX Cluster Root Pack).

### CLUSTER_LOD_STREAMING_PACK_VERSION

- **类型**: `const`
- **签名**: `1`

### CLUSTER_LOD_STREAMING_PACK_VERSION_MULTI_MATERIAL

- **类型**: `const`
- **签名**: `2`

### ClusterLodAsset

- **类型**: `interface`
- **签名**: `interface ClusterLodAsset { header; groups; levels; clusters; inputs; vertexBytes; indices; fallbackIndices, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `header` | 是 | `ClusterLodBinHeader` |
| `groups` | 是 | `readonly ClusterLodGroupRecord[]` |
| `levels` | 是 | `readonly ClusterLodLevelRecord[]` |
| `clusters` | 是 | `readonly ClusterLodClusterRecord[]` |
| `inputs` | 是 | `Uint32Array` |
| `vertexBytes` | 是 | `Uint8Array` |
| `indices` | 是 | `Uint32Array` |
| `fallbackIndices` | 是 | `Uint32Array` |
| `groupsBytes` | 是 | `Uint8Array` |
| `levelsBytes` | 是 | `Uint8Array` |
| `clustersBytes` | 是 | `Uint8Array` |
| `rasterBoundsBytes` | 否 | `Uint8Array \| undefined` |
| `inputsBytes` | 是 | `Uint8Array` |
| `materialSlots` | 是 | `readonly number[]` |
| `fallbackSubmeshes` | 是 | `readonly ClusterLodFallbackSubmesh[]` |
| `clusterMaterialRanges` | 是 | `readonly (readonly ClusterLodMaterialRange[])[]` |

### ClusterLodAssetPositionGrid

- **类型**: `interface`
- **签名**: `interface ClusterLodAssetPositionGrid { quantShift; gridStep }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `quantShift` | 是 | `number` |
| `gridStep` | 是 | `number` |

### clusterLodBeyondRootSentinel

- **类型**: `function`
- **签名**: `(groupCount: number) => number`
- **说明**: Decision slot `groupCount + 1` is never accepted (`accept[groupCount + 1] = 0`).

### ClusterLodBinHeader

- **类型**: `interface`
- **签名**: `interface ClusterLodBinHeader { magic; version; flags; vertexStrideBytes; vertexCount; indexCount; clusterCount; groupCount, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `magic` | 是 | `typeof CLUSTER_LOD_BIN_MAGIC` |
| `version` | 是 | `typeof CLUSTER_LOD_BIN_VERSION \| typeof CLUSTER_LOD_BIN_VERSION_MULTI_MATERIAL` |
| `flags` | 是 | `number` |
| `vertexStrideBytes` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `clusterCount` | 是 | `number` |
| `groupCount` | 是 | `number` |
| `levelCount` | 是 | `number` |
| `inputCount` | 是 | `number` |
| `fallbackIndexCount` | 是 | `number` |
| `attributeMask` | 是 | `number` |
| `materialSectionCount` | 否 | `number \| undefined` |
| `materialRangeCount` | 否 | `number \| undefined` |
| `sourceGeometryDigest` | 是 | `string` |
| `builderConfigDigest` | 是 | `string` |
| `boundsSphere` | 是 | `readonly [number, number, number, number]` |
| `boundsMin` | 是 | `readonly [number, number, number]` |
| `boundsMax` | 是 | `readonly [number, number, number]` |
| `sections` | 是 | `ClusterLodSectionDirectory` |

### ClusterLodClusterRecord

- **类型**: `interface`
- **签名**: `interface ClusterLodClusterRecord { producer; consumer; firstIndex; indexCount; bounds }`
- **说明**: 32-byte GPU-ready candidate cluster record.

| 成员 | 必填 | 类型 |
|---|---|---|
| `producer` | 是 | `number` |
| `consumer` | 是 | `number` |
| `firstIndex` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `bounds` | 是 | `readonly [number, number, number, number]` |

### ClusterLodCompressionVerificationReport

- **类型**: `interface`
- **签名**: `interface ClusterLodCompressionVerificationReport { mode; gridStep; downloadDetailBytes; gpuExpandedDetailBytes; downloadSavingsPct; maxPositionError; maxNormalAngleDeg; maxUvError, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `ClusterLodPageCompressionMode` |
| `gridStep` | 是 | `number` |
| `downloadDetailBytes` | 是 | `number` |
| `gpuExpandedDetailBytes` | 是 | `number` |
| `downloadSavingsPct` | 是 | `number` |
| `maxPositionError` | 是 | `number` |
| `maxNormalAngleDeg` | 是 | `number` |
| `maxUvError` | 是 | `number` |
| `tangentSignMismatches` | 是 | `number` |
| `crossPageSeamPairCount` | 是 | `number` |
| `crossPageSeamMaxCrack` | 是 | `number` |
| `maxBoundsDrift` | 是 | `number` |

### ClusterLodCpuEvalRequest

- **类型**: `interface`
- **签名**: `interface ClusterLodCpuEvalRequest { view; instance?; indexCapacity?; groupScaleOverrides?; groupThresholdOverrides?; groupAllowMask?; isClusterVisible? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `ClusterLodViewProjection` |
| `instance` | 否 | `ClusterLodInstanceTransform` |
| `indexCapacity` | 否 | `number` |
| `groupScaleOverrides` | 否 | `Readonly<Record<number, number>>` |
| `groupThresholdOverrides` | 否 | `Readonly<Record<number, number>>` |
| `groupAllowMask` | 否 | `Readonly<Record<number, boolean>>` |
| `isClusterVisible` | 否 | `(cluster: ClusterLodClusterRecord, clusterIndex: number) => boolean` |

### ClusterLodCpuEvalResult

- **类型**: `interface`
- **签名**: `interface ClusterLodCpuEvalResult { accept; selectedClusterIds; selectedIndices; selectedIndicesByMaterial; totalTriangles; activeLevels; overflowed; usedIndexCount, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `accept` | 是 | `Uint32Array` |
| `selectedClusterIds` | 是 | `Uint32Array` |
| `selectedIndices` | 是 | `Uint32Array` |
| `selectedIndicesByMaterial` | 是 | `readonly Uint32Array[]` |
| `totalTriangles` | 是 | `number` |
| `activeLevels` | 是 | `readonly number[]` |
| `overflowed` | 是 | `boolean` |
| `usedIndexCount` | 是 | `number` |
| `drawPair` | 是 | `Uint32Array` |

### ClusterLodDetailPage

- **类型**: `interface`
- **签名**: `interface ClusterLodDetailPage { version; generation; pageId; vertexStrideBytes; vertexCount; indexCount; checksum; clusters, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `typeof CLUSTER_LOD_STREAMING_PACK_VERSION` |
| `generation` | 是 | `number` |
| `pageId` | 是 | `number` |
| `vertexStrideBytes` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `checksum` | 是 | `number` |
| `clusters` | 是 | `readonly ClusterLodDetailPageClusterEntry[]` |
| `vertexBytes` | 是 | `Uint8Array` |
| `indices` | 是 | `Uint32Array` |

### ClusterLodDetailPageClusterEntry

- **类型**: `interface`
- **签名**: `interface ClusterLodDetailPageClusterEntry { clusterId; localFirstIndex; indexCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clusterId` | 是 | `number` |
| `localFirstIndex` | 是 | `number` |
| `indexCount` | 是 | `number` |

### ClusterLodDetailPageDirectoryEntry

- **类型**: `interface`
- **签名**: `interface ClusterLodDetailPageDirectoryEntry { pageId; byteOffset; byteLength; checksum; vertexCount; indexCount; clusterCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pageId` | 是 | `number` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |
| `checksum` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `clusterCount` | 是 | `number` |

### ClusterLodEncodeInput

- **类型**: `interface`
- **签名**: `interface ClusterLodEncodeInput { flags?; attributeMask?; vertexStrideBytes; vertexCount; sourceGeometryDigest; builderConfigDigest; boundsSphere; boundsMin, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `flags` | 否 | `number` |
| `attributeMask` | 否 | `number` |
| `vertexStrideBytes` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `sourceGeometryDigest` | 是 | `string` |
| `builderConfigDigest` | 是 | `string` |
| `boundsSphere` | 是 | `readonly [number, number, number, number]` |
| `boundsMin` | 是 | `readonly [number, number, number]` |
| `boundsMax` | 是 | `readonly [number, number, number]` |
| `groups` | 是 | `readonly ClusterLodGroupRecord[]` |
| `levels` | 是 | `readonly ClusterLodLevelRecord[]` |
| `clusters` | 是 | `readonly ClusterLodClusterRecord[]` |
| `inputs` | 是 | `Uint32Array \| readonly number[]` |
| `vertexBytes` | 是 | `Uint8Array` |
| `indices` | 是 | `Uint32Array \| readonly number[]` |
| `fallbackIndices` | 是 | `Uint32Array \| readonly number[]` |
| `materialSlots` | 否 | `readonly number[] \| undefined` |
| `fallbackSubmeshes` | 否 | `readonly ClusterLodFallbackSubmesh[] \| undefined` |
| `clusterMaterialRanges` | 否 | `readonly (readonly ClusterLodMaterialRange[])[] \| undefined` |
| `forceVersion2` | 否 | `boolean \| undefined` |

### ClusterLodEvalError

- **类型**: `interface`
- **签名**: `interface ClusterLodEvalError { code; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'cluster-lod-eval-invalid-view'` |
| `reason` | 是 | `string` |

### ClusterLodFallbackSubmesh

- **类型**: `interface`
- **签名**: `interface ClusterLodFallbackSubmesh { firstIndex; indexCount; materialSlot }`
- **说明**: Canonical fallback submesh slice inside `fallbackIndices` (`[firstIndex, firstIndex + indexCount)`), mapped to the asset's `materialSlot` index in `MeshRenderer.materials`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `firstIndex` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `materialSlot` | 是 | `number` |

### ClusterLodGroupRecord

- **类型**: `interface`
- **签名**: `interface ClusterLodGroupRecord { sphere; error; inputFirst; inputCount; flags }`
- **说明**: 32-byte GPU-ready replacement group record (`decisionSlot = groupIndex + 1`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `sphere` | 是 | `readonly [number, number, number, number]` |
| `error` | 是 | `number` |
| `inputFirst` | 是 | `number` |
| `inputCount` | 是 | `number` |
| `flags` | 是 | `number` |

### ClusterLodInstanceTransform

- **类型**: `interface`
- **签名**: `interface ClusterLodInstanceTransform { uniformScale?; worldMatrix? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uniformScale` | 否 | `number` |
| `worldMatrix` | 否 | `ArrayLike<number>` |

### ClusterLodLevelRecord

- **类型**: `interface`
- **签名**: `interface ClusterLodLevelRecord { firstGroup; groupCount }`
- **说明**: 8-byte GPU-ready topological dispatch level record (`[firstGroup, groupCount]`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `firstGroup` | 是 | `number` |
| `groupCount` | 是 | `number` |

### ClusterLodMaterialRange

- **类型**: `interface`
- **签名**: `interface ClusterLodMaterialRange { materialIndex; firstTriangle; triangleCount }`
- **说明**: Contiguous local triangle interval `[firstTriangle, firstTriangle + triangleCount)` inside one cluster belonging to canonical material section `materialIndex` (`0 ..

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialIndex` | 是 | `number` |
| `firstTriangle` | 是 | `number` |
| `triangleCount` | 是 | `number` |

### ClusterLodMaterialTables

- **类型**: `interface`
- **签名**: `interface ClusterLodMaterialTables { materialSlots; fallbackSubmeshes; clusterMaterialRanges }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialSlots` | 是 | `readonly number[]` |
| `fallbackSubmeshes` | 是 | `readonly ClusterLodFallbackSubmesh[]` |
| `clusterMaterialRanges` | 是 | `readonly (readonly ClusterLodMaterialRange[])[]` |

### ClusterLodPageCompressionMode

- **类型**: `type`
- **签名**: `type ClusterLodPageCompressionMode = | 'uncompressed' | 'quantized-pos' | 'quantized-pos-oct-normal'`

### ClusterLodProjectedScale

- **类型**: `interface`
- **签名**: `interface ClusterLodProjectedScale { minScale; maxScale }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `minScale` | 是 | `number` |
| `maxScale` | 是 | `number` |

### ClusterLodRasterBounds

- **类型**: `interface`
- **签名**: `interface ClusterLodRasterBounds { center; extent; edgeLength; lodError; lodSphere }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `center` | 是 | `readonly [number, number, number]` |
| `extent` | 是 | `readonly [number, number, number]` |
| `edgeLength` | 是 | `number` |
| `lodError` | 是 | `number` |
| `lodSphere` | 是 | `readonly [number, number, number, number]` |

### ClusterLodRasterCandidate

- **类型**: `type`
- **签名**: `type ClusterLodRasterCandidate = | 'hardware-missing-bounds' | 'hardware-invalid-view' | 'hardware-clipping' | 'hardware-size' | 'software-candidate'`

### ClusterLodRasterTables

- **类型**: `type`
- **签名**: `type ClusterLodRasterTables = Pick< ClusterLodAsset, 'groupsBytes' | 'clustersBytes' | 'rasterBoundsBytes' >`
- **说明**: Accepts either a validated static asset or its expanded runtime tables.

### ClusterLodRasterView

- **类型**: `interface`
- **签名**: `interface ClusterLodRasterView { localToView; viewportHeightPx; projMatrixYScale; near; far; isOrthographic? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `localToView` | 是 | `ArrayLike<number>` |
| `viewportHeightPx` | 是 | `number` |
| `projMatrixYScale` | 是 | `number` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |
| `isOrthographic` | 否 | `boolean` |

### ClusterLodRootClusterEntry

- **类型**: `interface`
- **签名**: `interface ClusterLodRootClusterEntry { clusterId; producer; consumer; localFirstIndex; indexCount; bounds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clusterId` | 是 | `number` |
| `producer` | 是 | `number` |
| `consumer` | 是 | `number` |
| `localFirstIndex` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `bounds` | 是 | `readonly [number, number, number, number]` |

### ClusterLodRootPack

- **类型**: `interface`
- **签名**: `interface ClusterLodRootPack { version; generation; vertexStrideBytes; boundsMin; boundsMax; boundsSphere; groupCount; levelCount, … (+18) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `\| typeof CLUSTER_LOD_STREAMING_PACK_VERSION \| typeof CLUSTER_LOD_STREAMING_PACK_VERSION_MULTI_MATER…` |
| `generation` | 是 | `number` |
| `vertexStrideBytes` | 是 | `number` |
| `boundsMin` | 是 | `readonly [number, number, number]` |
| `boundsMax` | 是 | `readonly [number, number, number]` |
| `boundsSphere` | 是 | `readonly [number, number, number, number]` |
| `groupCount` | 是 | `number` |
| `levelCount` | 是 | `number` |
| `totalClusterCount` | 是 | `number` |
| `inputCount` | 是 | `number` |
| `rootVertexCount` | 是 | `number` |
| `rootIndexCount` | 是 | `number` |
| `rootClusters` | 是 | `readonly ClusterLodRootClusterEntry[]` |
| `rootVertexBytes` | 是 | `Uint8Array` |
| `rootIndices` | 是 | `Uint32Array` |
| `groups` | 是 | `readonly ClusterLodGroupRecord[]` |
| `levels` | 是 | `readonly ClusterLodLevelRecord[]` |
| `clusters` | 是 | `readonly ClusterLodClusterRecord[]` |
| `inputs` | 是 | `Uint32Array` |
| `pageDirectory` | 是 | `readonly ClusterLodDetailPageDirectoryEntry[]` |
| `groupRequiredPages` | 是 | `readonly (readonly number[])[]` |
| `clusterPageIds` | 是 | `Int32Array` |
| `materialSlots` | 否 | `readonly number[] \| undefined` |
| `rootFallbackIndices` | 否 | `Uint32Array \| undefined` |
| `rootFallbackSubmeshes` | 否 | `readonly ClusterLodFallbackSubmesh[] \| undefined` |
| `clusterMaterialRanges` | 否 | `readonly (readonly ClusterLodMaterialRange[])[] \| undefined` |

### ClusterLodSectionDirectory

- **类型**: `interface`
- **签名**: `interface ClusterLodSectionDirectory { rasterBounds?; groups; levels; clusters; inputs; vertices; indices; fallbackIndices, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rasterBounds` | 否 | `ClusterLodSectionSpan \| undefined` |
| `groups` | 是 | `ClusterLodSectionSpan` |
| `levels` | 是 | `ClusterLodSectionSpan` |
| `clusters` | 是 | `ClusterLodSectionSpan` |
| `inputs` | 是 | `ClusterLodSectionSpan` |
| `vertices` | 是 | `ClusterLodSectionSpan` |
| `indices` | 是 | `ClusterLodSectionSpan` |
| `fallbackIndices` | 是 | `ClusterLodSectionSpan` |
| `materials` | 否 | `ClusterLodSectionSpan \| undefined` |

### ClusterLodSectionSpan

- **类型**: `interface`
- **签名**: `interface ClusterLodSectionSpan { byteOffset; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |

### ClusterLodStreamingPackageBuildOptions

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingPackageBuildOptions { generation?; targetDetailPages?; partitionOrder?; maxPageBytes?; compressionMode?; targetQuantShift? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 否 | `number \| undefined` |
| `targetDetailPages` | 否 | `number \| undefined` |
| `partitionOrder` | 否 | `'dag-consumer' \| 'spatial-x' \| 'lod-coarse-first' \| undefined` |
| `maxPageBytes` | 否 | `number \| undefined` |
| `compressionMode` | 否 | `ClusterLodPageCompressionMode \| undefined` |
| `targetQuantShift` | 否 | `number \| undefined` |

### ClusterLodStreamingPackError

- **类型**: `interface`
- **签名**: `interface ClusterLodStreamingPackError { code; message }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `ClusterLodStreamingPackErrorCode` |
| `message` | 是 | `string` |

### ClusterLodStreamingPackErrorCode

- **类型**: `type`
- **签名**: `type ClusterLodStreamingPackErrorCode = | 'cluster-lod-root-pack-truncated' | 'cluster-lod-root-pack-magic-mismatch' | 'cluster-lod-root-pack-version-unsupported' | 'cluster-lod-root-pack-checksum-mi…`

### ClusterLodValidateOptions

- **类型**: `interface`
- **签名**: `interface ClusterLodValidateOptions { sourceKey?; verifyVertexBounds? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceKey` | 否 | `string` |
| `verifyVertexBounds` | 否 | `boolean` |

### ClusterLodValidationError

- **类型**: `interface`
- **签名**: `interface ClusterLodValidationError { code; subject; sourceKey; expected; actual }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `ClusterLodValidationErrorCode` |
| `subject` | 是 | `'cluster-lod-bin'` |
| `sourceKey` | 是 | `string` |
| `expected` | 是 | `string` |
| `actual` | 是 | `string` |

### ClusterLodValidationErrorCode

- **类型**: `type`
- **签名**: `type ClusterLodValidationErrorCode = | 'cluster-lod-header-truncated' | 'cluster-lod-magic-mismatch' | 'cluster-lod-version-unsupported' | 'cluster-lod-header-invalid' | 'cluster-lod-section-out-of-b…`

### ClusterLodValidationSummary

- **类型**: `interface`
- **签名**: `interface ClusterLodValidationSummary { clusterCount; groupCount; levelCount; finestTriangleCount; coarsestTriangleCount; totalHierarchyIndexCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clusterCount` | 是 | `number` |
| `groupCount` | 是 | `number` |
| `levelCount` | 是 | `number` |
| `finestTriangleCount` | 是 | `number` |
| `coarsestTriangleCount` | 是 | `number` |
| `totalHierarchyIndexCount` | 是 | `number` |

### ClusterLodViewProjection

- **类型**: `interface`
- **签名**: `interface ClusterLodViewProjection { lodScale; near?; isOrthographic?; viewMatrix? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lodScale` | 是 | `number` |
| `near` | 否 | `number` |
| `isOrthographic` | 否 | `boolean` |
| `viewMatrix` | 否 | `ArrayLike<number>` |

### collectMaterialCookRefs

- **类型**: `function`
- **签名**: `(material: Partial<MaterialAsset>) => MaterialCookRefs`

### CompactCatalogWire

- **类型**: `interface`
- **签名**: `interface CompactCatalogWire { schemaVersion; entries; publications; projections }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'pack-index-tables/1'` |
| `entries` | 是 | `readonly (Omit<CatalogEntry, 'publication' \| 'projection'> & { readonly publicationIndex?: number; …` |
| `publications` | 是 | `readonly AssetPublicationEnvelope[]` |
| `projections` | 是 | `readonly CatalogProjection[]` |

### computeAssetPositionGrid

- **类型**: `function`
- **签名**: `(boundsMin: readonly [number, number, number], boundsMax: readonly [number, number, number], targetQuantShift?: number) => ClusterLodAssetPositionGrid`
- **说明**: Computes one uniform asset-level power-of-two position grid step so every vertex across all pages and LOD levels quantizes to the exact same signed-i32 integer lattice (`Math.round(p / step)`), while 

### computeClusterLodScale

- **类型**: `function`
- **签名**: `(viewportHeightPx: number, projMatrixYScale: number, targetErrorPixels?: number) => number`
- **说明**: Computes Section 05 base `lodScale = (0.5 * viewportHeightPx * projYScale) / targetErrorPixels`.

### CookedMaterialRecord

- **类型**: `interface`
- **签名**: `interface CookedMaterialRecord { schemaVersion; guid; authored?; materialGuid?; publicationGeneration?; specializationKey?; programs; artifactDigest?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'material-cook/5'` |
| `guid` | 是 | `string` |
| `authored` | 否 | `MaterialAsset` |
| `materialGuid` | 否 | `string` |
| `publicationGeneration` | 否 | `number` |
| `specializationKey` | 否 | `string` |
| `programs` | 是 | `readonly MaterialCookProgram[]` |
| `artifactDigest` | 否 | `string` |
| `sourceClosure` | 否 | `readonly string[]` |
| `parameterContract` | 否 | `MaterialParameterContract` |
| `resolved` | 是 | `{ readonly passes: readonly MaterialPass[]; readonly parameters: readonly MaterialParameter[]; read…` |
| `refs` | 是 | `MaterialCookRefs` |
| `receipt` | 是 | `MaterialCookReceipt` |

### createMaterialArtifactDigest

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => string`

### createMaterialCookIdentity

- **类型**: `function`
- **签名**: `(input: MaterialCookIdentityInput) => MaterialCookIdentity`

### createMaterialProgramSetDigest

- **类型**: `function`
- **签名**: `(programs: readonly MaterialCookProgram<MaterialCookArtifactIdentity>[], passes: readonly MaterialPass[]) => string`
- **说明**: Covers every selection and artifact while excluding transport copies of the bytes.

### decodeAnimationClipSamples

- **类型**: `function`
- **签名**: `(payload: Record<string, unknown>, bytes: Uint8Array) => Result<Record<string, unknown>, string>`
- **说明**: Resolve sample windows into Float32Array views of a verified samples artifact.

### decodeCatalogWire

- **类型**: `function`
- **签名**: `(raw: unknown) => Result<readonly CatalogEntry[], AssetError>`
- **说明**: Restore existing readonly rows before ordinary Catalog validation.

### decodeClusterLodBin

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, options?: ClusterLodValidateOptions) => Result<ClusterLodAsset, ClusterLodValidationError>`
- **说明**: Decodes and strictly validates a static FXCL payload into GPU-ready views.

### decodeClusterLodDetailPage

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<ClusterLodDetailPage, ClusterLodStreamingPackError>`

### decodeClusterLodHeader

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, sourceKey?: string) => Result<ClusterLodBinHeader, ClusterLodValidationError>`
- **说明**: Decodes and validates the 304-byte `ClusterLodBin v1` header without reading payload tables.

### decodeClusterLodMaterialSectionBytes

- **类型**: `function`
- **签名**: `(args: { readonly bytes: Uint8Array; readonly byteOffset: number; readonly byteLength: number; readonly materialSectionCount: number; readonly materialRangeCount: number; readonly clusterIndexCounts:…`

### decodeClusterLodRootPack

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<ClusterLodRootPack, ClusterLodStreamingPackError>`

### decodeCompressedDetailPageBinary

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => ClusterLodDetailPage | undefined`
- **说明**: Decodes an `FXCP` v2 compressed detail page into standard 48-byte vertex / u32 index buffers.

### decodeMaterialProgramWire

- **类型**: `function`
- **签名**: `(value: unknown) => Result<unknown, PackV2Error>`
- **说明**: Restore sharing before ordinary envelope, publication and material integrity validation.

### decodeMeshBinHeader

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, sourceKey?: string) => MeshBinHeaderResult`

### decodeMeshBinMorphs

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, vertexCount: number, masks: unknown) => ReadonlyArray<Record<string, Float32Array>> | undefined`
- **说明**: Decode v5 morph lanes into private arrays; both mesh readers use this wire contract.

### definePack

- **类型**: `function`
- **签名**: `{ (definition: NoParameterPackInput): ScriptablePackDefinition<undefined>; <const TParameters extends NonEmptyParameters>(definition: ScriptablePackDefinitionInput<TParameters>): ScriptablePackDefini…`
- **说明**: Define the only executable authoring shape.

### definePackageId

- **类型**: `function`
- **签名**: `(value: string | PackageId) => PackageId`
- **说明**: Convert a UUID literal into the distinct Pack-level identity brand.

### diffTopology

- **类型**: `function`
- **签名**: `(previous: readonly ImportedOutputDeclaration[], next: readonly ImportedOutputDeclaration[]) => TopologyDiff`
- **说明**: Match importer output declarations without treating sourceIndex or array position as identity.

### DirectPackAssetProjection

- **类型**: `interface`
- **签名**: `interface DirectPackAssetProjection { guid; sourceKey }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `sourceKey` | 是 | `string` |

### DirectPackJson

- **类型**: `interface`
- **签名**: `interface DirectPackJson { schemaVersion; packageId; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof PACK_SOURCE_JSON_VERSION` |
| `packageId` | 是 | `string` |
| `assets` | 是 | `Readonly< Record<string, Omit<DirectPackJsonAsset, 'refs'> & { readonly refs?: readonly string[] }>…` |

### DirectPackJsonAsset

- **类型**: `interface`
- **签名**: `interface DirectPackJsonAsset { kind; payload; refs; name?; artifacts? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `payload` | 是 | `Readonly<Record<string, unknown>>` |
| `refs` | 是 | `readonly string[]` |
| `name` | 否 | `string` |
| `artifacts` | 否 | `Readonly<Record<string, Readonly<Record<string, unknown>>>>` |

### DirectPackProjection

- **类型**: `interface`
- **签名**: `interface DirectPackProjection { packageId; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `string` |
| `assets` | 是 | `readonly DirectPackAssetProjection[]` |

### encodeAnimationClipSamples

- **类型**: `function`
- **签名**: `(payload: Record<string, unknown>) => { readonly payload: Record<string, unknown>; readonly bytes: Uint8Array; } | undefined`
- **说明**: Move numeric sampler arrays into one f32 artifact so the Pack document keeps only channel structure.

### encodeCatalogWire

- **类型**: `function`
- **签名**: `(catalog: RuntimeCatalogSnapshot | readonly CatalogEntry[]) => RuntimeCatalogWire | CompactCatalogWire | readonly CatalogEntry[]`
- **说明**: Transport only: keep every producer field and complete publication tuple.

### encodeClusterLodBin

- **类型**: `function`
- **签名**: `(input: ClusterLodEncodeInput, options?: ClusterLodValidateOptions) => Result<Uint8Array, ClusterLodValidationError>`
- **说明**: Validates and serializes a `ClusterLodAsset` into 16-byte aligned `ClusterLodBin v1` wire bytes.

### encodeClusterLodMaterialSectionBytes

- **类型**: `function`
- **签名**: `(tables: ClusterLodMaterialTables) => { readonly bytes: Uint8Array; readonly materialSectionCount: number; readonly materialRangeCount: number; }`
- **说明**: Binary layout of `sections.materials`: - `M` x 12B fallback submeshes: `[firstIndex: u32, indexCount: u32, materialSlot: u32]` - `clusterCount` x 8B directory: `[firstRange: u32, rangeCount: u32]` - `

### encodeCompressedDetailPageBinary

- **类型**: `function`
- **签名**: `(args: { readonly generation: number; readonly pageId: number; readonly vertexStrideBytes: number; readonly vertexCount: number; readonly vertexBytes: Uint8Array; readonly indices: Uint32Array; reado…`
- **说明**: Encodes a detail page in `FXCP` v2 compressed format using the shared asset-level integer position grid + optional octahedral 16-bit normal/tangent compression + 16-bit local indices.

### encodeMaterialProgramWire

- **类型**: `function`
- **签名**: `(value: unknown) => unknown`
- **说明**: Transport sharing ends at the package boundary; every material keeps its complete record.

### evaluateClusterLodCutCpu

- **类型**: `function`
- **签名**: `(asset: ClusterLodAsset, request: ClusterLodCpuEvalRequest) => Result<ClusterLodCpuEvalResult, ClusterLodEvalError>`

### expectedMaterialSectionByteLength

- **类型**: `function`
- **签名**: `(materialSectionCount: number, clusterCount: number, materialRangeCount: number) => number | undefined`

### fnv1a32

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, start?: number, end?: number) => number`

### isScriptablePackAssetKind

- **类型**: `function`
- **签名**: `(value: string) => value is ScriptablePackAssetKind`

### isStandardMaterialRecord

- **类型**: `function`
- **签名**: `(record: Pick<CookedMaterialRecord, "resolved">) => boolean`

### isStandardRootModule

- **类型**: `function`
- **签名**: `(module: string) => boolean`
- **说明**: Shared ownership predicate for Standard authoring and publication.

### isTrivialSingleSlotZeroMaterialTables

- **类型**: `function`
- **签名**: `(tables: { readonly materialSlots?: readonly number[] | undefined; readonly fallbackSubmeshes?: readonly ClusterLodFallbackSubmesh[] | undefined; readonly clusterMaterialRanges?: readonly (readonly C…`

### isValidPackSourceKey

- **类型**: `function`
- **签名**: `(value: unknown) => value is string`

### MaterialCookArtifact

- **类型**: `interface`
- **签名**: `interface MaterialCookArtifact { bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |

### MaterialCookIdentity

- **类型**: `interface`
- **签名**: `interface MaterialCookIdentity { materialContractDigest; sourceRevision; sourceClosureDigest; layoutIdentity; programIdentity; pipelineIdentity; materialPublicationIdentity; cookIdentity, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialContractDigest` | 是 | `string` |
| `sourceRevision` | 是 | `string` |
| `sourceClosureDigest` | 是 | `string` |
| `layoutIdentity` | 是 | `string` |
| `programIdentity` | 是 | `string` |
| `pipelineIdentity` | 是 | `string` |
| `materialPublicationIdentity` | 是 | `string` |
| `cookIdentity` | 是 | `string` |
| `compilerFingerprint` | 是 | `string` |
| `wasm` | 是 | `MaterialCookWasmProvenance` |
| `artifactDigest` | 是 | `string` |
| `valueGeneration` | 是 | `number` |
| `dependencyGeneration` | 是 | `number` |
| `cookGeneration` | 是 | `number` |

### MaterialCookIdentityExpectation

- **类型**: `interface`
- **签名**: `interface MaterialCookIdentityExpectation { layoutIdentity?; artifactDigest?; inputDigest? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `layoutIdentity` | 否 | `string` |
| `artifactDigest` | 否 | `string` |
| `inputDigest` | 否 | `string` |

### MaterialCookIdentityInput

- **类型**: `type`
- **签名**: `type MaterialCookIdentityInput = Omit<MaterialCookIdentity, 'cookIdentity'>`

### MaterialCookProgram

- **类型**: `interface`
- **签名**: `interface MaterialCookProgram { specializationKey; artifact; selections }`
- **说明**: Programs are derived artifacts, never independently authored assets.

| 成员 | 必填 | 类型 |
|---|---|---|
| `specializationKey` | 是 | `string` |
| `artifact` | 是 | `Artifact` |
| `selections` | 是 | `readonly { readonly pass: string; readonly context: MaterialCookProgramContext; readonly address?: …` |

### MaterialCookProgramContext

- **类型**: `type`
- **签名**: `type MaterialCookProgramContext = MaterialCookRasterContext | MaterialCookRayContext`

### MaterialCookRasterContext

- **类型**: `interface`
- **签名**: `interface MaterialCookRasterContext { backend; capability; pipeline; visibleSurface?; viewClipping?; lodCoverage?; inlineReflection?; geometry, … (+4) }`
- **说明**: Domain-owned inputs used to select a raster material program.

| 成员 | 必填 | 类型 |
|---|---|---|
| `backend` | 是 | `'webgpu' \| 'webgl2' \| 'wgpu-native'` |
| `capability` | 是 | `\| 'storage-buffer-minimum' \| 'storage-buffer-projector' \| 'storage-buffer' \| 'storage-buffer-atmosp…` |
| `pipeline` | 是 | `'forward' \| 'deferred'` |
| `visibleSurface` | 否 | `true` |
| `viewClipping` | 否 | `true` |
| `lodCoverage` | 否 | `true` |
| `inlineReflection` | 否 | `true` |
| `geometry` | 是 | `'mesh' \| 'skinned' \| 'terrain'` |
| `pass` | 是 | `'forward' \| 'shadow' \| 'depth'` |
| `profile` | 是 | `'forgeax-material-wgsl-v1'` |
| `toolchain` | 是 | `'naga-oil'` |
| `instrumentation` | 是 | `'none' \| 'validation'` |

### MaterialCookRayContext

- **类型**: `type`
- **签名**: `type MaterialCookRayContext = { readonly backend: 'webgpu' | 'wgpu-native'; readonly capability: 'storage-buffer'; readonly pipeline: 'ray'; readonly geometry: 'mesh'; readonly toolchain: 'naga-oil';…`
- **说明**: The authored Surface evaluated at a ray hit or Card capture.

### MaterialCookReceipt

- **类型**: `interface`
- **签名**: `interface MaterialCookReceipt { schemaVersion; sourceClosure; profile; compilerVersion; identity; derivedInterface }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'material-cook/5'` |
| `sourceClosure` | 是 | `readonly string[]` |
| `profile` | 是 | `string` |
| `compilerVersion` | 是 | `string` |
| `identity` | 是 | `MaterialCookIdentity` |
| `derivedInterface` | 是 | `{ readonly layoutIdentity: string; readonly layerPlanIdentity?: string; }` |

### MaterialCookRecordError

- **类型**: `interface`
- **签名**: `interface MaterialCookRecordError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-cook-record-invalid'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly field: string; readonly actual?: unknown; readonly action: string; }` |

### MaterialCookRefs

- **类型**: `interface`
- **签名**: `interface MaterialCookRefs { parent; textures; samplers; modules }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parent` | 是 | `readonly string[]` |
| `textures` | 是 | `readonly string[]` |
| `samplers` | 是 | `readonly string[]` |
| `modules` | 是 | `readonly string[]` |

### MaterialCookWasmProvenance

- **类型**: `interface`
- **签名**: `interface MaterialCookWasmProvenance { sourceContentKey; artifactSha256; glueSha256 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceContentKey` | 是 | `string` |
| `artifactSha256` | 是 | `string` |
| `glueSha256` | 是 | `string` |

### materialLayerPlanIdentity

- **类型**: `function`
- **签名**: `(record: Pick<CookedMaterialRecord, "resolved">) => string | undefined`
- **说明**: Recompute the Standard layer identity from the admitted resolved root.

### materialProgramContextKey

- **类型**: `function`
- **签名**: `(context: MaterialCookProgramContext) => string`
- **说明**: Canonical context key shared by publication validation and runtime selection.

### MESH_BIN_DIGEST_BYTES

- **类型**: `const`
- **签名**: `32`

### MESH_BIN_HEADER_BYTES

- **类型**: `const`
- **签名**: `80`

### MESH_BIN_MORPH_CHANNELS

- **类型**: `const`
- **签名**: `readonly [{ readonly key: "position"; readonly mask: 1; readonly components: 3; }, { readonly key: "normal"; readonly mask: 2; readonly components: 3; }, { readonly key: "tangent"; readonly mask: 4; …`
- **说明**: Low bits declare channels; corresponding bits shifted by three elide all-positive-zero lanes.

### MESH_BIN_PROJECTION_VERSION

- **类型**: `const`
- **签名**: `1`

### MESH_BIN_VERSION

- **类型**: `const`
- **签名**: `8`
- **说明**: Canonical mesh binary wire facts shared by build-time and runtime owners.

### MeshBinContractError

- **类型**: `interface`
- **签名**: `interface MeshBinContractError { code; subject; sourceKey; expected; actual; recovery }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'mesh-bin-header-truncated' \| 'mesh-bin-version-unsupported' \| 'mesh-bin-header-invalid'` |
| `subject` | 是 | `'mesh-bin'` |
| `sourceKey` | 是 | `string` |
| `expected` | 是 | `string` |
| `actual` | 是 | `string` |
| `recovery` | 是 | `string` |

### MeshBinHeader

- **类型**: `interface`
- **签名**: `interface MeshBinHeader { version; projectionVersion; mask; digest; stride; vertexCount; vertexBytes; indexCount, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `4 \| 5 \| 6 \| 7 \| 8` |
| `projectionVersion` | 是 | `1` |
| `mask` | 是 | `number` |
| `digest` | 是 | `string` |
| `stride` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `vertexBytes` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `indexWidth` | 是 | `0 \| 2 \| 4` |
| `indexBytes` | 是 | `number` |
| `jsonBytes` | 是 | `number` |
| `morphBytes` | 是 | `number` |

### MeshBinHeaderResult

- **类型**: `type`
- **签名**: `type MeshBinHeaderResult = | { readonly ok: true; readonly value: MeshBinHeader } | { readonly ok: false; readonly error: MeshBinContractError }`

### normalizeParameterValue

- **类型**: `function`
- **签名**: `(parameter: PackParameterDefinition, value: unknown, propertyPath: string) => Result<PackParameterValue, PackAuthoringError>`

### PACK_AUTHORING_OPERATION_DESCRIPTORS

- **类型**: `const`
- **签名**: `readonly [{ readonly id: "asset.list"; readonly domain: "asset"; readonly readOnly: true; readonly requiresRevision: false; }, { readonly id: "asset.inspect"; readonly domain: "asset"; readonly readO…`
- **说明**: Operation semantics are owned here; adapters derive discovery from these facts.

### PACK_AUTHORING_OPERATION_IDS

- **类型**: `const`
- **签名**: `("asset.list" | "asset.inspect" | "asset.resolve" | "asset.verify" | "asset.source.create" | "asset.source.clone" | "asset.source.import" | "asset.source.instance.create" | "asset.source.values.apply…`

### PACK_PARAMETER_TYPES

- **类型**: `const`
- **签名**: `readonly ["bool", "u32", "i32", "f32", "f64", "string", "enum", "vec2", "vec3", "vec4", "color", "asset-guid"]`

### PACK_SOURCE_KEY_RE

- **类型**: `const`
- **签名**: `RegExp`
- **说明**: Stable author-owned output identity.

### PackageId

- **类型**: `const`
- **签名**: `{ readonly parse: (dashForm: string) => GuidResult<PackageId, PackError>; readonly format: (value: PackageId) => string; readonly random: () => PackageId; }`
- **说明**: Pack-level identity.

### PackAuthoringError

- **类型**: `interface`
- **签名**: `interface PackAuthoringError { code; expected; hint; actual?; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `PackAuthoringErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `actual` | 否 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### PackAuthoringErrorCode

- **类型**: `type`
- **签名**: `type PackAuthoringErrorCode = | 'pack-module-not-found' | 'pack-package-id-invalid' | 'pack-package-id-collision' | 'pack-source-key-invalid' | 'pack-guid-collision' | 'pack-parent-not-found' | 'pack…`

### PackAuthoringGatewayPort

- **类型**: `interface`
- **签名**: `interface PackAuthoringGatewayPort { execute; dispose? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `execute` | 是 | `(operation: PackAuthoringOperation) => Promise<Result<TResult, PackAuthoringError>>` |
| `dispose` | 否 | `() => void` |

### PackAuthoringOperation

- **类型**: `interface`
- **签名**: `interface PackAuthoringOperation { parametersOnly?; draft?; requestId; expectedRevision?; operation; subject?; sourcePath?; sourceRoot?, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parametersOnly` | 否 | `boolean` |
| `draft` | 否 | `PackDraftRequest` |
| `requestId` | 是 | `string` |
| `expectedRevision` | 否 | `string` |
| `operation` | 是 | `PackAuthoringOperationId` |
| `subject` | 否 | `string` |
| `sourcePath` | 否 | `string` |
| `sourceRoot` | 否 | `string` |
| `targetPath` | 否 | `string` |
| `packageId` | 否 | `string` |
| `parentPackageId` | 否 | `string` |
| `parent` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `values` | 否 | `Readonly<Record<string, unknown>>` |
| `format` | 否 | `'pack.ts' \| 'pack.json'` |
| `initialAssets` | 否 | `Readonly<Record<string, DirectPackJsonAsset>>` |
| `parameters` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `require` | 否 | `'identity' \| 'present' \| 'ready'` |

### PackAuthoringOperationId

- **类型**: `type`
- **签名**: `type PackAuthoringOperationId = (typeof PACK_AUTHORING_OPERATION_DESCRIPTORS)[number]['id']`

### PackAuthoringOperationResult

- **类型**: `interface`
- **签名**: `interface PackAuthoringOperationResult { draft?; operation; requestId; schemaVersion?; sourcePath?; targetPath?; revision?; packageId?, … (+19) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `draft` | 否 | `PackDraftSnapshot \| PackDraftUpdate \| { readonly closed: string }` |
| `operation` | 是 | `PackAuthoringOperationId` |
| `requestId` | 是 | `string` |
| `schemaVersion` | 否 | `AssetVerificationReport['schemaVersion']` |
| `sourcePath` | 否 | `string` |
| `targetPath` | 否 | `string` |
| `revision` | 否 | `string` |
| `packageId` | 否 | `string` |
| `parentPackageId` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `guid` | 否 | `string` |
| `format` | 否 | `'pack.ts' \| 'pack.json' \| 'direct' \| 'instance'` |
| `status` | 否 | `PackAuthoringResolutionStatus` |
| `kind` | 否 | `string` |
| `parameters` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `values` | 否 | `Readonly<Record<string, unknown>>` |
| `payload` | 否 | `Readonly<Record<string, unknown>>` |
| `catalogSubject` | 否 | `Readonly<Record<string, unknown>>` |
| `effectiveValues` | 否 | `Readonly<Record<string, unknown>>` |
| `parentChain` | 否 | `readonly string[]` |
| `assets` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `sources` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `diagnostics` | 否 | `readonly { readonly sourcePath: string; readonly error: PackAuthoringError; }[]` |
| `capabilities` | 否 | `readonly PackAuthoringOperationId[]` |
| `snapshot` | 否 | `{ readonly sourceCount: number; readonly assetCount: number; }` |
| `scope` | 否 | `AssetVerificationReport['scope']` |
| `summary` | 否 | `AssetVerificationReport['summary']` |

### PackAuthoringResolutionStatus

- **类型**: `type`
- **签名**: `type PackAuthoringResolutionStatus = 'identity' | 'present' | 'ready'`

### PackBuildContextWithoutParameters

- **类型**: `interface`
- **签名**: `interface PackBuildContextWithoutParameters { packageId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |

### PackBuildContextWithParameters

- **类型**: `interface`
- **签名**: `interface PackBuildContextWithParameters { packageId; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |
| `values` | 是 | `PackBuildParameterValues<TParameters>` |

### PackBuildParameterValues

- **类型**: `type`
- **签名**: `type PackBuildParameterValues = PackParameterValues<Exclude<T[number], { readonly apply: PackParameterBinding }>[]>`

### PackBuildReadContext

- **类型**: `interface`
- **签名**: `interface PackBuildReadContext { task?; readByGuid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `task` | 否 | `Pick<TaskContext, 'aborted' \| 'yield'>` |
| `readByGuid` | 是 | `(guid: AssetGuid) => Promise<Result<TAsset, unknown>>` |

### PackBuildResult

- **类型**: `type`
- **签名**: `type PackBuildResult = | Result<PackOutputMap, TError> | Promise<Result<PackOutputMap, TError>>`

### packClusterLodGpuMaterialRangeWords

- **类型**: `function`
- **签名**: `(clusterMaterialRanges: readonly (readonly ClusterLodMaterialRange[])[]) => Uint32Array`
- **说明**: Packs per-cluster material ranges into `u32` words appended directly after `indices` inside GPU `s_src_indices` (consuming zero extra storage buffer bindings): - `[0 ..

### packClusterLodGroupFlags

- **类型**: `function`
- **签名**: `(lodLevel: number, highFlags?: number) => number`
- **说明**: Packs 16-bit `lodLevel` (low 16 bits) and 16-bit `highFlags` (high 16 bits) into `Group.flags`.

### PackCookSource

- **类型**: `interface`
- **签名**: `interface PackCookSource { kind; execution; source }`
- **说明**: Build-only custom source.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `execution` | 是 | `'cooked'` |
| `source` | 是 | `unknown` |

### PackDirectSubject

- **类型**: `interface`
- **签名**: `interface PackDirectSubject { format; packageId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'direct'` |
| `packageId` | 是 | `PackageId` |

### PackInstanceJson

- **类型**: `interface`
- **签名**: `interface PackInstanceJson { schemaVersion; packageId; parent; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof PACK_SOURCE_JSON_VERSION` |
| `packageId` | 是 | `string` |
| `parent` | 是 | `string` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |

### PackOutput

- **类型**: `type`
- **签名**: `type PackOutput = Asset | PluginAssetSource | ParticleEffectAssetSource | PackCookSource`

### PackOutputMap

- **类型**: `type`
- **签名**: `type PackOutputMap = Readonly<Record<string, PackOutput>>`

### PackParameterBinding

- **类型**: `interface`
- **签名**: `interface PackParameterBinding { asset; path }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `string` |
| `path` | 是 | `readonly string[]` |

### PackParameterDefinition

- **类型**: `interface`
- **签名**: `interface PackParameterDefinition { name; type; default; minimum?; maximum?; values?; kind?; apply? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `TName` |
| `type` | 是 | `TType` |
| `default` | 是 | `TDefault` |
| `minimum` | 否 | `number` |
| `maximum` | 否 | `number` |
| `values` | 否 | `readonly PackParameterScalar[]` |
| `kind` | 否 | `Asset['kind']` |
| `apply` | 否 | `'build' \| PackParameterBinding` |

### PackParameterInheritanceSubject

- **类型**: `type`
- **签名**: `type PackParameterInheritanceSubject = | PackParameterRootSubject | PackParameterInstanceSubject | PackDirectSubject`

### PackParameterInstanceSubject

- **类型**: `interface`
- **签名**: `interface PackParameterInstanceSubject { format; packageId; parent; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'instance'` |
| `packageId` | 是 | `PackageId` |
| `parent` | 是 | `PackageId` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |

### PackParameterList

- **类型**: `type`
- **签名**: `type PackParameterList = readonly [PackParameterDefinition, ...PackParameterDefinition[]]`

### PackParameterRootSubject

- **类型**: `interface`
- **签名**: `interface PackParameterRootSubject { format; packageId; parameters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'source'` |
| `packageId` | 是 | `PackageId` |
| `parameters` | 是 | `readonly PackParameterDefinition[]` |

### PackParameterScalar

- **类型**: `type`
- **签名**: `type PackParameterScalar = boolean | number | string`
- **说明**: Values deliberately stay finite and serialisable at the authoring boundary.

### PackParameterSubjectReader

- **类型**: `type`
- **签名**: `type PackParameterSubjectReader = ( packageId: PackageId, ) => | PackParameterInheritanceSubject | undefined | Promise<PackParameterInheritanceSubject | undefined>`

### PackParameterType

- **类型**: `type`
- **签名**: `type PackParameterType = (typeof PACK_PARAMETER_TYPES)[number]`

### PackParameterValue

- **类型**: `type`
- **签名**: `type PackParameterValue = PackParameterScalar | readonly number[] | AssetGuid`

### PackParameterValueFor

- **类型**: `type`
- **签名**: `type PackParameterValueFor = T extends 'bool' ? boolean : T extends 'u32' | 'i32' | 'f32' | 'f64' ? number : T extends 'string' | 'enum' ? string : T extends 'vec2' ? readonly [number, number] : T ex…`

### PackParameterValues

- **类型**: `type`
- **签名**: `type PackParameterValues = Readonly<{ [TParameter in TParameters[number] as TParameter['name']]: TParameter extends { readonly type: infer TType extends PackParameterType; } ? TType extends 'enum' ? …`

### ParsedDirectPackJson

- **类型**: `interface`
- **签名**: `interface ParsedDirectPackJson { format; schemaVersion; packageId; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'direct'` |
| `schemaVersion` | 是 | `typeof PACK_SOURCE_JSON_VERSION` |
| `packageId` | 是 | `PackageId` |
| `assets` | 是 | `Readonly<Record<string, DirectPackJsonAsset>>` |

### ParsedPackInstanceJson

- **类型**: `interface`
- **签名**: `interface ParsedPackInstanceJson { format; schemaVersion; packageId; parent; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'instance'` |
| `schemaVersion` | 是 | `typeof PACK_SOURCE_JSON_VERSION` |
| `packageId` | 是 | `PackageId` |
| `parent` | 是 | `PackageId` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |

### ParsedPackJson

- **类型**: `type`
- **签名**: `type ParsedPackJson = ParsedDirectPackJson | ParsedPackInstanceJson`

### parsePackSourceJson

- **类型**: `function`
- **签名**: `(value: unknown) => Result<ParsedPackJson, PackAuthoringError>`
- **说明**: Parse the two mutually exclusive v3 pack.json branches.

### parsePackV2

- **类型**: `function`
- **签名**: `(value: unknown) => Result<PackV2, PackV2Error>`

### ParticleEffectAssetSource

- **类型**: `interface`
- **签名**: `interface ParticleEffectAssetSource { kind; source }`
- **说明**: Built-in particle authoring data; its standard producer owns Native Cook.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'particle-effect'` |
| `source` | 是 | `unknown` |

### projectDirectPackJson

- **类型**: `function`
- **签名**: `(value: ParsedDirectPackJson) => DirectPackProjection`
- **说明**: Add the computed GUIDs needed by the ordinary Pack v2 publication path.

### projectLodSphere

- **类型**: `function`
- **签名**: `(sphere: readonly [number, number, number, number], instance: ClusterLodInstanceTransform, view: ClusterLodViewProjection) => ClusterLodProjectedScale`
- **说明**: Exact Section 05 off-axis perspective LOD sphere projection: - Orthographic views return `{ minScale: 1, maxScale: 1 }`.

### projectScriptablePackMeta

- **类型**: `function`
- **签名**: `(definition: AnyScriptablePackDefinition, sourcePath: string) => ScriptablePackSourceMeta`
- **说明**: Ephemeral scan evidence; it intentionally contains no output GUID table.

### projectScriptablePackRuntimeOutputs

- **类型**: `function`
- **签名**: `(definition: Pick<AnyScriptablePackDefinition, "packageId" | "runtime">) => readonly { readonly guid: string; readonly sourceKey: string; readonly kind: string; }[]`

### projectScriptablePackSceneComponents

- **类型**: `function`
- **签名**: `(components: readonly ScriptablePackSceneComponentInput[] | undefined) => readonly ScriptablePackSceneComponent[]`

### readClusterLodRasterBounds

- **类型**: `function`
- **签名**: `(tables: ClusterLodRasterTables, clusterIndex: number) => ClusterLodRasterBounds | undefined`

### resolveClusterTriangleMaterialIndex

- **类型**: `function`
- **签名**: `(ranges: readonly ClusterLodMaterialRange[], localTriangle: number) => number`

### ResolvedPackParameterInheritance

- **类型**: `interface`
- **签名**: `interface ResolvedPackParameterInheritance { packageId; rootPackageId; values; parentChain; parameters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |
| `rootPackageId` | 是 | `PackageId` |
| `values` | 是 | `Readonly<Record<string, PackParameterValue>>` |
| `parentChain` | 是 | `readonly string[]` |
| `parameters` | 是 | `readonly PackParameterDefinition[]` |

### resolvePackParameterInheritance

- **类型**: `function`
- **签名**: `(subject: PackParameterInheritanceSubject, readParent: PackParameterSubjectReader) => Promise<Result<ResolvedPackParameterInheritance, PackAuthoringError>>`
- **说明**: Resolve one finite parent chain.

### resolvePackParameterValues

- **类型**: `function`
- **签名**: `(definition: ScriptablePackDefinition<NonEmptyParameters>, overrides?: unknown, inheritedValues?: Readonly<Record<string, PackParameterValue>>) => Result<PackParameterValues<NonEmptyParameters>, Pack…`
- **说明**: Resolve defaults plus a sparse instance override with shallow replacement.

### RuntimeCatalogWire

- **类型**: `interface`
- **签名**: `interface RuntimeCatalogWire { entries }`
- **说明**: Scoped identity stays outside the existing publication-table transport.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entries` | 是 | `CompactCatalogWire \| readonly CatalogEntry[]` |

### SCRIPTABLE_PACK_ASSET_KINDS

- **类型**: `const`
- **签名**: `readonly ["plugin", "mesh", "material", "scene", "texture", "texture-generator", "gpu-texture", "equirect", "sampler", "font", "render-pipeline", "video", "skeleton", "cloth", "flesh", "skin", "anima…`

### ScriptablePackAssetKind

- **类型**: `type`
- **签名**: `type ScriptablePackAssetKind = Asset['kind']`
- **说明**: Pack discovery and producers expose the same ordered vocabulary as built-in assets.

### ScriptablePackDefinition

- **类型**: `type`
- **签名**: `type ScriptablePackDefinition = PackDefinitionBase & (TParameters extends readonly PackParameterDefinition[] ? { readonly parameters: TParameters; readonly build: (context: PackBuildContextWithParame…`

### ScriptablePackReadError

- **类型**: `interface`
- **签名**: `interface ScriptablePackReadError { code; expected; hint; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `unknown` |

### ScriptablePackRuntime

- **类型**: `type`
- **签名**: `type ScriptablePackRuntime = ScriptablePackRuntimeBase & ( | { readonly execution?: 'task-worker'; readonly outputs?: never; readonly export?: never; } | { readonly execution?: 'task-worker'; readonl…`

### ScriptablePackRuntimeOutputs

- **类型**: `type`
- **签名**: `type ScriptablePackRuntimeOutputs = Readonly< Record<string, Exclude<Asset['kind'], 'plugin'>> >`

### ScriptablePackSceneComponent

- **类型**: `interface`
- **签名**: `interface ScriptablePackSceneComponent { name; fields }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `fields` | 是 | `Readonly<Record<string, string>>` |

### ScriptablePackSceneComponentInput

- **类型**: `interface`
- **签名**: `interface ScriptablePackSceneComponentInput { name; fields }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `fields` | 是 | `Readonly<Record<string, string \| { readonly type: string }>>` |

### ScriptablePackSourceClosureEntry

- **类型**: `interface`
- **签名**: `interface ScriptablePackSourceClosureEntry { path; digest }`
- **说明**: Source closure evidence used to fence one isolated build generation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `digest` | 是 | `string` |

### ScriptablePackSourceMeta

- **类型**: `interface`
- **签名**: `interface ScriptablePackSourceMeta { schemaVersion; kind; packageId; source; plugins?; parameters?; runtime? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'2.0.0'` |
| `kind` | 是 | `'scriptable-pack-source'` |
| `packageId` | 是 | `string` |
| `source` | 是 | `string` |
| `plugins` | 否 | `true` |
| `parameters` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `runtime` | 否 | `ScriptablePackRuntime` |

### serializeCookedMaterialRecord

- **类型**: `function`
- **签名**: `(record: CookedMaterialRecord) => string`

### serializeMaterialCookReceipt

- **类型**: `function`
- **签名**: `(receipt: MaterialCookReceipt) => string`

### serializeMetaJson

- **类型**: `function`
- **签名**: `(meta: unknown) => string`

### snapVertexBufferToAssetGrid

- **类型**: `function`
- **签名**: `(vertexBytes: Uint8Array, vertexCount: number, vertexStrideBytes: number, gridStep: number) => Uint8Array`
- **说明**: Snaps all vertex positions in a 48-byte vertex buffer onto the shared asset integer grid.

### synthesizeSingleSlotMaterialTables

- **类型**: `function`
- **签名**: `(clusterIndexCounts: readonly number[], fallbackIndexCount: number, materialSlot?: number) => ClusterLodMaterialTables`

### unpackClusterLodGroupHighFlags

- **类型**: `function`
- **签名**: `(flags: number) => number`

### unpackClusterLodGroupLevel

- **类型**: `function`
- **签名**: `(flags: number) => number`

### validateArtifactPath

- **类型**: `function`
- **签名**: `(locator: string, context: ArtifactPathContext) => Result<string, AssetArtifactError>`

### validateClusterLodAsset

- **类型**: `function`
- **签名**: `(asset: ClusterLodAsset, options?: ClusterLodValidateOptions) => Result<ClusterLodValidationSummary, ClusterLodValidationError>`
- **说明**: Validates topology before accessing any triangle, including when sphere checks are disabled.

### validateClusterLodMaterialTables

- **类型**: `function`
- **签名**: `(args: { readonly materialSlots: readonly number[]; readonly fallbackSubmeshes: readonly ClusterLodFallbackSubmesh[]; readonly clusterMaterialRanges: readonly (readonly ClusterLodMaterialRange[])[]; …`

### validateCookedMaterialRecord

- **类型**: `function`
- **签名**: `(value: unknown, externalBytes?: (path: string, digest: string) => Uint8Array | undefined) => Result<CookedMaterialRecord, MaterialCookRecordError>`

### validateMaterialCookProgramContext

- **类型**: `function`
- **签名**: `(value: unknown) => Result<MaterialCookProgramContext, MaterialCookRecordError>`

### validateMaterialCookReceipt

- **类型**: `function`
- **签名**: `(value: unknown, expected?: MaterialCookIdentityExpectation) => Result<MaterialCookReceipt, MaterialCookRecordError>`

### validateMeta

- **类型**: `const`
- **签名**: `ValidateFunction`

### validatePackDefinition

- **类型**: `function`
- **签名**: `(value: unknown, sourcePath?: string) => Result<AnyScriptablePackDefinition, PackAuthoringError>`
- **说明**: Runtime validation used by the isolated module loader and source scanner.

### validatePackV2

- **类型**: `function`
- **签名**: `(value: unknown) => value is PackV2`

### validateParameterDefinitions

- **类型**: `function`
- **签名**: `(parameters: unknown, propertyPath?: string) => Result<readonly PackParameterDefinition[], PackAuthoringError>`

### validateProducerContract

- **类型**: `function`
- **签名**: `(value: unknown) => ProducerContractResult<ProducerObject>`
- **说明**: Validate one package or imported-output producer declaration.

### validateProducerOutputs

- **类型**: `function`
- **签名**: `(outputs: readonly ImportedOutputDeclaration[]) => ProducerContractResult<readonly ImportedOutputDeclaration[]>`
- **说明**: Validate output topology without ever treating `sourceIndex` as identity.

### verifyClusterLodStreamingCompression

- **类型**: `function`
- **签名**: `(sourceAsset: ClusterLodAsset, rootPack: ClusterLodRootPack, decodedPages: readonly ClusterLodDetailPage[], encodedDetailBlobs: readonly Uint8Array[], mode: ClusterLodPageCompressionMode, gridStep: n…`
- **说明**: Verifies decoded streaming pages against the source `ClusterLodAsset`: checks position error, normal angle error, UV preservation, mirrored-UV tangent sign, bounds drift, and exact cross-page seam cra

### writeMeshBinHeader

- **类型**: `function`
- **签名**: `(header: MeshBinHeader, out: Uint8Array) => void`
