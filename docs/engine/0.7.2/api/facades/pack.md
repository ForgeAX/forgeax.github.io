# @forgeax/engine/pack

> ForgeAX Engine 0.7.2 · Tier: `game` · 217 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack';
```

## Exports

### ANIMATION_CLIP_SAMPLES_ARTIFACT

- **Kind**: `const`
- **Signature**: `"animation-clip/samples.bin"`
- **Summary**: Artifact key holding every numeric sampler array of one animation clip.

### AnimationClipSampleWindow

- **Kind**: `interface`
- **Signature**: `interface AnimationClipSampleWindow { offset; count }`
- **Summary**: Element window into the clip's little-endian f32 samples artifact.

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `count` | yes | `number` |

### AnyScriptablePackDefinition

- **Kind**: `type`
- **Signature**: `type AnyScriptablePackDefinition = | ScriptablePackDefinition<PackParameterList> | ScriptablePackDefinition<undefined>`
- **Summary**: Union used only at orchestration boundaries that accept either source form.

### ArtifactPathContext

- **Kind**: `interface`
- **Signature**: `interface ArtifactPathContext { packageRoot; guid; artifactKey }`

| Member | Required | Type |
|---|---|---|
| `packageRoot` | yes | `string` |
| `guid` | yes | `string` |
| `artifactKey` | yes | `string` |

### AssetGuid

- **Kind**: `const`
- **Signature**: `{ readonly parse: (dashForm: string) => GuidResult<AssetGuid, PackError>; readonly format: (guid: AssetGuid) => string; readonly equals: (a: AssetGuid, b: AssetGuid) => boolean; readonly random: () =…`
- **Summary**: Asset byte identity is declared by the realm-neutral Types contract.

### AssetReader

- **Kind**: `interface`
- **Signature**: `interface AssetReader { readByGuid }`
- **Summary**: AssetReader is intentionally a small, realm-neutral source boundary.

| Member | Required | Type |
|---|---|---|
| `readByGuid` | yes | `(guid: AssetGuidBrand) => Promise<Result<TAsset, ScriptablePackReadError>>` |

### buildClusterLodStreamingPackage

- **Kind**: `function`
- **Signature**: `(asset: ClusterLodAsset, options?: ClusterLodStreamingPackageBuildOptions) => BuiltClusterLodStreamingPackage`
- **Summary**: Splits a cooked `ClusterLodAsset` into an independently drawable binary Root Pack (`FXCR`) containing only coarsest root clusters `R` + page directory, plus independent binary Detail Pages (`FXCP`) ca

### buildFallbackSubmeshesFromClusterSubset

- **Kind**: `function`
- **Signature**: `(args: { readonly clusterSlices: readonly { readonly clusterId: number; readonly firstIndex: number; readonly indexCount: number; }[]; readonly sourceIndices: Uint32Array; readonly clusterMaterialRan…`
- **Summary**: Groups the triangles of a subset of clusters (such as coarsest root clusters) by canonical material section `0 ..

### BuiltClusterLodStreamingPackage

- **Kind**: `interface`
- **Signature**: `interface BuiltClusterLodStreamingPackage { rootPackBytes; detailPageBlobs; pagesBlob; rootPack; compressionMode; gridStep }`

| Member | Required | Type |
|---|---|---|
| `rootPackBytes` | yes | `Uint8Array` |
| `detailPageBlobs` | yes | `readonly Uint8Array[]` |
| `pagesBlob` | yes | `Uint8Array` |
| `rootPack` | yes | `ClusterLodRootPack` |
| `compressionMode` | yes | `ClusterLodPageCompressionMode` |
| `gridStep` | yes | `number` |

### checkMaterialProgramSetDigest

- **Kind**: `function`
- **Signature**: `<RecordType extends CookedMaterialRecord | SourceCookedMaterialRecord>(record: RecordType) => Result<RecordType, MaterialCookRecordError>`
- **Summary**: Recompute a record's program-set digest against its resolved passes.

### classifyClusterLodRaster

- **Kind**: `function`
- **Signature**: `(tables: ClusterLodRasterTables, clusterIndex: number, view: ClusterLodRasterView) => ClusterLodRasterCandidate`
- **Summary**: Geometry-only reference for a selected, visible, static cluster.

### CLUSTER_LOD_BIN_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `304`

### CLUSTER_LOD_BIN_MAGIC

- **Kind**: `const`
- **Signature**: `1279481926`
- **Summary**: Little-endian `'FXCL'` (`0x46, 0x58, 0x43, 0x4C`).

### CLUSTER_LOD_BIN_VERSION

- **Kind**: `const`
- **Signature**: `1`

### CLUSTER_LOD_BIN_VERSION_MULTI_MATERIAL

- **Kind**: `const`
- **Signature**: `2`

### CLUSTER_LOD_CLUSTER_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `32`

### CLUSTER_LOD_DEFAULT_MIN_PIXELS_PER_EDGE_HW

- **Kind**: `const`
- **Signature**: `32`

### CLUSTER_LOD_DETAIL_PAGE_COMPRESSED_VERSION

- **Kind**: `const`
- **Signature**: `2`

### CLUSTER_LOD_DETAIL_PAGE_MAGIC

- **Kind**: `const`
- **Signature**: `1346590790`
- **Summary**: Little-endian `'FXCP'` (ForgeAX Cluster Detail Page).

### CLUSTER_LOD_DIGEST_BYTES

- **Kind**: `const`
- **Signature**: `72`

### CLUSTER_LOD_FINEST_SENTINEL

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Decision slot 0 is always accepted (`accept[0] = 1`).

### CLUSTER_LOD_GROUP_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `32`

### CLUSTER_LOD_HEADER_FLAG_HAS_FALLBACK

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Flag bits stored in `ClusterLodBinHeader.flags`.

### CLUSTER_LOD_HEADER_FLAG_LOCKED_HARD_EDGES

- **Kind**: `const`
- **Signature**: `number`

### CLUSTER_LOD_HEADER_FLAG_LOCKED_OPEN_BOUNDARY

- **Kind**: `const`
- **Signature**: `number`

### CLUSTER_LOD_HEADER_FLAG_MULTI_MATERIAL

- **Kind**: `const`
- **Signature**: `number`

### CLUSTER_LOD_HEADER_FLAG_RASTER_BOUNDS

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Opt in to final-index raster bounds immediately following the fixed header.

### CLUSTER_LOD_INPUT_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `4`

### CLUSTER_LOD_LEVEL_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `8`

### CLUSTER_LOD_RASTER_BOUNDS_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `28`

### CLUSTER_LOD_ROOT_PACK_MAGIC

- **Kind**: `const`
- **Signature**: `1380145222`
- **Summary**: Little-endian `'FXCR'` (ForgeAX Cluster Root Pack).

### CLUSTER_LOD_STREAMING_PACK_VERSION

- **Kind**: `const`
- **Signature**: `1`

### CLUSTER_LOD_STREAMING_PACK_VERSION_MULTI_MATERIAL

- **Kind**: `const`
- **Signature**: `2`

### ClusterLodAsset

- **Kind**: `interface`
- **Signature**: `interface ClusterLodAsset { header; groups; levels; clusters; inputs; vertexBytes; indices; fallbackIndices, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `header` | yes | `ClusterLodBinHeader` |
| `groups` | yes | `readonly ClusterLodGroupRecord[]` |
| `levels` | yes | `readonly ClusterLodLevelRecord[]` |
| `clusters` | yes | `readonly ClusterLodClusterRecord[]` |
| `inputs` | yes | `Uint32Array` |
| `vertexBytes` | yes | `Uint8Array` |
| `indices` | yes | `Uint32Array` |
| `fallbackIndices` | yes | `Uint32Array` |
| `groupsBytes` | yes | `Uint8Array` |
| `levelsBytes` | yes | `Uint8Array` |
| `clustersBytes` | yes | `Uint8Array` |
| `rasterBoundsBytes` | no | `Uint8Array \| undefined` |
| `inputsBytes` | yes | `Uint8Array` |
| `materialSlots` | yes | `readonly number[]` |
| `fallbackSubmeshes` | yes | `readonly ClusterLodFallbackSubmesh[]` |
| `clusterMaterialRanges` | yes | `readonly (readonly ClusterLodMaterialRange[])[]` |

### ClusterLodAssetPositionGrid

- **Kind**: `interface`
- **Signature**: `interface ClusterLodAssetPositionGrid { quantShift; gridStep }`

| Member | Required | Type |
|---|---|---|
| `quantShift` | yes | `number` |
| `gridStep` | yes | `number` |

### clusterLodBeyondRootSentinel

- **Kind**: `function`
- **Signature**: `(groupCount: number) => number`
- **Summary**: Decision slot `groupCount + 1` is never accepted (`accept[groupCount + 1] = 0`).

### ClusterLodBinHeader

- **Kind**: `interface`
- **Signature**: `interface ClusterLodBinHeader { magic; version; flags; vertexStrideBytes; vertexCount; indexCount; clusterCount; groupCount, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `magic` | yes | `typeof CLUSTER_LOD_BIN_MAGIC` |
| `version` | yes | `typeof CLUSTER_LOD_BIN_VERSION \| typeof CLUSTER_LOD_BIN_VERSION_MULTI_MATERIAL` |
| `flags` | yes | `number` |
| `vertexStrideBytes` | yes | `number` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `clusterCount` | yes | `number` |
| `groupCount` | yes | `number` |
| `levelCount` | yes | `number` |
| `inputCount` | yes | `number` |
| `fallbackIndexCount` | yes | `number` |
| `attributeMask` | yes | `number` |
| `materialSectionCount` | no | `number \| undefined` |
| `materialRangeCount` | no | `number \| undefined` |
| `sourceGeometryDigest` | yes | `string` |
| `builderConfigDigest` | yes | `string` |
| `boundsSphere` | yes | `readonly [number, number, number, number]` |
| `boundsMin` | yes | `readonly [number, number, number]` |
| `boundsMax` | yes | `readonly [number, number, number]` |
| `sections` | yes | `ClusterLodSectionDirectory` |

### ClusterLodClusterRecord

- **Kind**: `interface`
- **Signature**: `interface ClusterLodClusterRecord { producer; consumer; firstIndex; indexCount; bounds }`
- **Summary**: 32-byte GPU-ready candidate cluster record.

| Member | Required | Type |
|---|---|---|
| `producer` | yes | `number` |
| `consumer` | yes | `number` |
| `firstIndex` | yes | `number` |
| `indexCount` | yes | `number` |
| `bounds` | yes | `readonly [number, number, number, number]` |

### ClusterLodCompressionVerificationReport

- **Kind**: `interface`
- **Signature**: `interface ClusterLodCompressionVerificationReport { mode; gridStep; downloadDetailBytes; gpuExpandedDetailBytes; downloadSavingsPct; maxPositionError; maxNormalAngleDeg; maxUvError, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `ClusterLodPageCompressionMode` |
| `gridStep` | yes | `number` |
| `downloadDetailBytes` | yes | `number` |
| `gpuExpandedDetailBytes` | yes | `number` |
| `downloadSavingsPct` | yes | `number` |
| `maxPositionError` | yes | `number` |
| `maxNormalAngleDeg` | yes | `number` |
| `maxUvError` | yes | `number` |
| `tangentSignMismatches` | yes | `number` |
| `crossPageSeamPairCount` | yes | `number` |
| `crossPageSeamMaxCrack` | yes | `number` |
| `maxBoundsDrift` | yes | `number` |

### ClusterLodCpuEvalRequest

- **Kind**: `interface`
- **Signature**: `interface ClusterLodCpuEvalRequest { view; instance?; indexCapacity?; groupScaleOverrides?; groupThresholdOverrides?; groupAllowMask?; isClusterVisible? }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `ClusterLodViewProjection` |
| `instance` | no | `ClusterLodInstanceTransform` |
| `indexCapacity` | no | `number` |
| `groupScaleOverrides` | no | `Readonly<Record<number, number>>` |
| `groupThresholdOverrides` | no | `Readonly<Record<number, number>>` |
| `groupAllowMask` | no | `Readonly<Record<number, boolean>>` |
| `isClusterVisible` | no | `(cluster: ClusterLodClusterRecord, clusterIndex: number) => boolean` |

### ClusterLodCpuEvalResult

- **Kind**: `interface`
- **Signature**: `interface ClusterLodCpuEvalResult { accept; selectedClusterIds; selectedIndices; selectedIndicesByMaterial; totalTriangles; activeLevels; overflowed; usedIndexCount, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `accept` | yes | `Uint32Array` |
| `selectedClusterIds` | yes | `Uint32Array` |
| `selectedIndices` | yes | `Uint32Array` |
| `selectedIndicesByMaterial` | yes | `readonly Uint32Array[]` |
| `totalTriangles` | yes | `number` |
| `activeLevels` | yes | `readonly number[]` |
| `overflowed` | yes | `boolean` |
| `usedIndexCount` | yes | `number` |
| `drawPair` | yes | `Uint32Array` |

### ClusterLodDetailPage

- **Kind**: `interface`
- **Signature**: `interface ClusterLodDetailPage { version; generation; pageId; vertexStrideBytes; vertexCount; indexCount; checksum; clusters, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `typeof CLUSTER_LOD_STREAMING_PACK_VERSION` |
| `generation` | yes | `number` |
| `pageId` | yes | `number` |
| `vertexStrideBytes` | yes | `number` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `checksum` | yes | `number` |
| `clusters` | yes | `readonly ClusterLodDetailPageClusterEntry[]` |
| `vertexBytes` | yes | `Uint8Array` |
| `indices` | yes | `Uint32Array` |

### ClusterLodDetailPageClusterEntry

- **Kind**: `interface`
- **Signature**: `interface ClusterLodDetailPageClusterEntry { clusterId; localFirstIndex; indexCount }`

| Member | Required | Type |
|---|---|---|
| `clusterId` | yes | `number` |
| `localFirstIndex` | yes | `number` |
| `indexCount` | yes | `number` |

### ClusterLodDetailPageDirectoryEntry

- **Kind**: `interface`
- **Signature**: `interface ClusterLodDetailPageDirectoryEntry { pageId; byteOffset; byteLength; checksum; vertexCount; indexCount; clusterCount }`

| Member | Required | Type |
|---|---|---|
| `pageId` | yes | `number` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |
| `checksum` | yes | `number` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `clusterCount` | yes | `number` |

### ClusterLodEncodeInput

- **Kind**: `interface`
- **Signature**: `interface ClusterLodEncodeInput { flags?; attributeMask?; vertexStrideBytes; vertexCount; sourceGeometryDigest; builderConfigDigest; boundsSphere; boundsMin, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `flags` | no | `number` |
| `attributeMask` | no | `number` |
| `vertexStrideBytes` | yes | `number` |
| `vertexCount` | yes | `number` |
| `sourceGeometryDigest` | yes | `string` |
| `builderConfigDigest` | yes | `string` |
| `boundsSphere` | yes | `readonly [number, number, number, number]` |
| `boundsMin` | yes | `readonly [number, number, number]` |
| `boundsMax` | yes | `readonly [number, number, number]` |
| `groups` | yes | `readonly ClusterLodGroupRecord[]` |
| `levels` | yes | `readonly ClusterLodLevelRecord[]` |
| `clusters` | yes | `readonly ClusterLodClusterRecord[]` |
| `inputs` | yes | `Uint32Array \| readonly number[]` |
| `vertexBytes` | yes | `Uint8Array` |
| `indices` | yes | `Uint32Array \| readonly number[]` |
| `fallbackIndices` | yes | `Uint32Array \| readonly number[]` |
| `materialSlots` | no | `readonly number[] \| undefined` |
| `fallbackSubmeshes` | no | `readonly ClusterLodFallbackSubmesh[] \| undefined` |
| `clusterMaterialRanges` | no | `readonly (readonly ClusterLodMaterialRange[])[] \| undefined` |
| `forceVersion2` | no | `boolean \| undefined` |

### ClusterLodEvalError

- **Kind**: `interface`
- **Signature**: `interface ClusterLodEvalError { code; reason }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'cluster-lod-eval-invalid-view'` |
| `reason` | yes | `string` |

### ClusterLodFallbackSubmesh

- **Kind**: `interface`
- **Signature**: `interface ClusterLodFallbackSubmesh { firstIndex; indexCount; materialSlot }`
- **Summary**: Canonical fallback submesh slice inside `fallbackIndices` (`[firstIndex, firstIndex + indexCount)`), mapped to the asset's `materialSlot` index in `MeshRenderer.materials`.

| Member | Required | Type |
|---|---|---|
| `firstIndex` | yes | `number` |
| `indexCount` | yes | `number` |
| `materialSlot` | yes | `number` |

### ClusterLodGroupRecord

- **Kind**: `interface`
- **Signature**: `interface ClusterLodGroupRecord { sphere; error; inputFirst; inputCount; flags }`
- **Summary**: 32-byte GPU-ready replacement group record (`decisionSlot = groupIndex + 1`).

| Member | Required | Type |
|---|---|---|
| `sphere` | yes | `readonly [number, number, number, number]` |
| `error` | yes | `number` |
| `inputFirst` | yes | `number` |
| `inputCount` | yes | `number` |
| `flags` | yes | `number` |

### ClusterLodInstanceTransform

- **Kind**: `interface`
- **Signature**: `interface ClusterLodInstanceTransform { uniformScale?; worldMatrix? }`

| Member | Required | Type |
|---|---|---|
| `uniformScale` | no | `number` |
| `worldMatrix` | no | `ArrayLike<number>` |

### ClusterLodLevelRecord

- **Kind**: `interface`
- **Signature**: `interface ClusterLodLevelRecord { firstGroup; groupCount }`
- **Summary**: 8-byte GPU-ready topological dispatch level record (`[firstGroup, groupCount]`).

| Member | Required | Type |
|---|---|---|
| `firstGroup` | yes | `number` |
| `groupCount` | yes | `number` |

### ClusterLodMaterialRange

- **Kind**: `interface`
- **Signature**: `interface ClusterLodMaterialRange { materialIndex; firstTriangle; triangleCount }`
- **Summary**: Contiguous local triangle interval `[firstTriangle, firstTriangle + triangleCount)` inside one cluster belonging to canonical material section `materialIndex` (`0 ..

| Member | Required | Type |
|---|---|---|
| `materialIndex` | yes | `number` |
| `firstTriangle` | yes | `number` |
| `triangleCount` | yes | `number` |

### ClusterLodMaterialTables

- **Kind**: `interface`
- **Signature**: `interface ClusterLodMaterialTables { materialSlots; fallbackSubmeshes; clusterMaterialRanges }`

| Member | Required | Type |
|---|---|---|
| `materialSlots` | yes | `readonly number[]` |
| `fallbackSubmeshes` | yes | `readonly ClusterLodFallbackSubmesh[]` |
| `clusterMaterialRanges` | yes | `readonly (readonly ClusterLodMaterialRange[])[]` |

### ClusterLodPageCompressionMode

- **Kind**: `type`
- **Signature**: `type ClusterLodPageCompressionMode = | 'uncompressed' | 'quantized-pos' | 'quantized-pos-oct-normal'`

### ClusterLodProjectedScale

- **Kind**: `interface`
- **Signature**: `interface ClusterLodProjectedScale { minScale; maxScale }`

| Member | Required | Type |
|---|---|---|
| `minScale` | yes | `number` |
| `maxScale` | yes | `number` |

### ClusterLodRasterBounds

- **Kind**: `interface`
- **Signature**: `interface ClusterLodRasterBounds { center; extent; edgeLength; lodError; lodSphere }`

| Member | Required | Type |
|---|---|---|
| `center` | yes | `readonly [number, number, number]` |
| `extent` | yes | `readonly [number, number, number]` |
| `edgeLength` | yes | `number` |
| `lodError` | yes | `number` |
| `lodSphere` | yes | `readonly [number, number, number, number]` |

### ClusterLodRasterCandidate

- **Kind**: `type`
- **Signature**: `type ClusterLodRasterCandidate = | 'hardware-missing-bounds' | 'hardware-invalid-view' | 'hardware-clipping' | 'hardware-size' | 'software-candidate'`

### ClusterLodRasterTables

- **Kind**: `type`
- **Signature**: `type ClusterLodRasterTables = Pick< ClusterLodAsset, 'groupsBytes' | 'clustersBytes' | 'rasterBoundsBytes' >`
- **Summary**: Accepts either a validated static asset or its expanded runtime tables.

### ClusterLodRasterView

- **Kind**: `interface`
- **Signature**: `interface ClusterLodRasterView { localToView; viewportHeightPx; projMatrixYScale; near; far; isOrthographic? }`

| Member | Required | Type |
|---|---|---|
| `localToView` | yes | `ArrayLike<number>` |
| `viewportHeightPx` | yes | `number` |
| `projMatrixYScale` | yes | `number` |
| `near` | yes | `number` |
| `far` | yes | `number` |
| `isOrthographic` | no | `boolean` |

### ClusterLodRootClusterEntry

- **Kind**: `interface`
- **Signature**: `interface ClusterLodRootClusterEntry { clusterId; producer; consumer; localFirstIndex; indexCount; bounds }`

| Member | Required | Type |
|---|---|---|
| `clusterId` | yes | `number` |
| `producer` | yes | `number` |
| `consumer` | yes | `number` |
| `localFirstIndex` | yes | `number` |
| `indexCount` | yes | `number` |
| `bounds` | yes | `readonly [number, number, number, number]` |

### ClusterLodRootPack

- **Kind**: `interface`
- **Signature**: `interface ClusterLodRootPack { version; generation; vertexStrideBytes; boundsMin; boundsMax; boundsSphere; groupCount; levelCount, … (+18) }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `\| typeof CLUSTER_LOD_STREAMING_PACK_VERSION \| typeof CLUSTER_LOD_STREAMING_PACK_VERSION_MULTI_MATER…` |
| `generation` | yes | `number` |
| `vertexStrideBytes` | yes | `number` |
| `boundsMin` | yes | `readonly [number, number, number]` |
| `boundsMax` | yes | `readonly [number, number, number]` |
| `boundsSphere` | yes | `readonly [number, number, number, number]` |
| `groupCount` | yes | `number` |
| `levelCount` | yes | `number` |
| `totalClusterCount` | yes | `number` |
| `inputCount` | yes | `number` |
| `rootVertexCount` | yes | `number` |
| `rootIndexCount` | yes | `number` |
| `rootClusters` | yes | `readonly ClusterLodRootClusterEntry[]` |
| `rootVertexBytes` | yes | `Uint8Array` |
| `rootIndices` | yes | `Uint32Array` |
| `groups` | yes | `readonly ClusterLodGroupRecord[]` |
| `levels` | yes | `readonly ClusterLodLevelRecord[]` |
| `clusters` | yes | `readonly ClusterLodClusterRecord[]` |
| `inputs` | yes | `Uint32Array` |
| `pageDirectory` | yes | `readonly ClusterLodDetailPageDirectoryEntry[]` |
| `groupRequiredPages` | yes | `readonly (readonly number[])[]` |
| `clusterPageIds` | yes | `Int32Array` |
| `materialSlots` | no | `readonly number[] \| undefined` |
| `rootFallbackIndices` | no | `Uint32Array \| undefined` |
| `rootFallbackSubmeshes` | no | `readonly ClusterLodFallbackSubmesh[] \| undefined` |
| `clusterMaterialRanges` | no | `readonly (readonly ClusterLodMaterialRange[])[] \| undefined` |

### ClusterLodSectionDirectory

- **Kind**: `interface`
- **Signature**: `interface ClusterLodSectionDirectory { rasterBounds?; groups; levels; clusters; inputs; vertices; indices; fallbackIndices, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `rasterBounds` | no | `ClusterLodSectionSpan \| undefined` |
| `groups` | yes | `ClusterLodSectionSpan` |
| `levels` | yes | `ClusterLodSectionSpan` |
| `clusters` | yes | `ClusterLodSectionSpan` |
| `inputs` | yes | `ClusterLodSectionSpan` |
| `vertices` | yes | `ClusterLodSectionSpan` |
| `indices` | yes | `ClusterLodSectionSpan` |
| `fallbackIndices` | yes | `ClusterLodSectionSpan` |
| `materials` | no | `ClusterLodSectionSpan \| undefined` |

### ClusterLodSectionSpan

- **Kind**: `interface`
- **Signature**: `interface ClusterLodSectionSpan { byteOffset; byteLength }`

| Member | Required | Type |
|---|---|---|
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |

### ClusterLodStreamingPackageBuildOptions

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingPackageBuildOptions { generation?; targetDetailPages?; partitionOrder?; maxPageBytes?; compressionMode?; targetQuantShift? }`

| Member | Required | Type |
|---|---|---|
| `generation` | no | `number \| undefined` |
| `targetDetailPages` | no | `number \| undefined` |
| `partitionOrder` | no | `'dag-consumer' \| 'spatial-x' \| 'lod-coarse-first' \| undefined` |
| `maxPageBytes` | no | `number \| undefined` |
| `compressionMode` | no | `ClusterLodPageCompressionMode \| undefined` |
| `targetQuantShift` | no | `number \| undefined` |

### ClusterLodStreamingPackError

- **Kind**: `interface`
- **Signature**: `interface ClusterLodStreamingPackError { code; message }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `ClusterLodStreamingPackErrorCode` |
| `message` | yes | `string` |

### ClusterLodStreamingPackErrorCode

- **Kind**: `type`
- **Signature**: `type ClusterLodStreamingPackErrorCode = | 'cluster-lod-root-pack-truncated' | 'cluster-lod-root-pack-magic-mismatch' | 'cluster-lod-root-pack-version-unsupported' | 'cluster-lod-root-pack-checksum-mi…`

### ClusterLodValidateOptions

- **Kind**: `interface`
- **Signature**: `interface ClusterLodValidateOptions { sourceKey?; verifyVertexBounds? }`

| Member | Required | Type |
|---|---|---|
| `sourceKey` | no | `string` |
| `verifyVertexBounds` | no | `boolean` |

### ClusterLodValidationError

- **Kind**: `interface`
- **Signature**: `interface ClusterLodValidationError { code; subject; sourceKey; expected; actual }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `ClusterLodValidationErrorCode` |
| `subject` | yes | `'cluster-lod-bin'` |
| `sourceKey` | yes | `string` |
| `expected` | yes | `string` |
| `actual` | yes | `string` |

### ClusterLodValidationErrorCode

- **Kind**: `type`
- **Signature**: `type ClusterLodValidationErrorCode = | 'cluster-lod-header-truncated' | 'cluster-lod-magic-mismatch' | 'cluster-lod-version-unsupported' | 'cluster-lod-header-invalid' | 'cluster-lod-section-out-of-b…`

### ClusterLodValidationSummary

- **Kind**: `interface`
- **Signature**: `interface ClusterLodValidationSummary { clusterCount; groupCount; levelCount; finestTriangleCount; coarsestTriangleCount; totalHierarchyIndexCount }`

| Member | Required | Type |
|---|---|---|
| `clusterCount` | yes | `number` |
| `groupCount` | yes | `number` |
| `levelCount` | yes | `number` |
| `finestTriangleCount` | yes | `number` |
| `coarsestTriangleCount` | yes | `number` |
| `totalHierarchyIndexCount` | yes | `number` |

### ClusterLodViewProjection

- **Kind**: `interface`
- **Signature**: `interface ClusterLodViewProjection { lodScale; near?; isOrthographic?; viewMatrix? }`

| Member | Required | Type |
|---|---|---|
| `lodScale` | yes | `number` |
| `near` | no | `number` |
| `isOrthographic` | no | `boolean` |
| `viewMatrix` | no | `ArrayLike<number>` |

### collectMaterialCookRefs

- **Kind**: `function`
- **Signature**: `(material: Partial<MaterialAsset>) => MaterialCookRefs`

### CompactCatalogWire

- **Kind**: `interface`
- **Signature**: `interface CompactCatalogWire { schemaVersion; entries; publications; projections }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'pack-index-tables/1'` |
| `entries` | yes | `readonly (Omit<CatalogEntry, 'publication' \| 'projection'> & { readonly publicationIndex?: number; …` |
| `publications` | yes | `readonly AssetPublicationEnvelope[]` |
| `projections` | yes | `readonly CatalogProjection[]` |

### computeAssetPositionGrid

- **Kind**: `function`
- **Signature**: `(boundsMin: readonly [number, number, number], boundsMax: readonly [number, number, number], targetQuantShift?: number) => ClusterLodAssetPositionGrid`
- **Summary**: Computes one uniform asset-level power-of-two position grid step so every vertex across all pages and LOD levels quantizes to the exact same signed-i32 integer lattice (`Math.round(p / step)`), while 

### computeClusterLodScale

- **Kind**: `function`
- **Signature**: `(viewportHeightPx: number, projMatrixYScale: number, targetErrorPixels?: number) => number`
- **Summary**: Computes Section 05 base `lodScale = (0.5 * viewportHeightPx * projYScale) / targetErrorPixels`.

### CookedMaterialRecord

- **Kind**: `interface`
- **Signature**: `interface CookedMaterialRecord { schemaVersion; guid; authored?; materialGuid?; publicationGeneration?; specializationKey?; programs; artifactDigest?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'material-cook/5'` |
| `guid` | yes | `string` |
| `authored` | no | `MaterialAsset` |
| `materialGuid` | no | `string` |
| `publicationGeneration` | no | `number` |
| `specializationKey` | no | `string` |
| `programs` | yes | `readonly MaterialCookProgram[]` |
| `artifactDigest` | no | `string` |
| `sourceClosure` | no | `readonly string[]` |
| `parameterContract` | no | `MaterialParameterContract` |
| `resolved` | yes | `{ readonly passes: readonly MaterialPass[]; readonly parameters: readonly MaterialParameter[]; read…` |
| `refs` | yes | `MaterialCookRefs` |
| `receipt` | yes | `MaterialCookReceipt` |

### createMaterialArtifactDigest

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => string`

### createMaterialCookIdentity

- **Kind**: `function`
- **Signature**: `(input: MaterialCookIdentityInput) => MaterialCookIdentity`

### createMaterialProgramSetDigest

- **Kind**: `function`
- **Signature**: `(programs: readonly MaterialCookProgram<MaterialCookArtifactIdentity>[], passes: readonly MaterialPass[]) => string`
- **Summary**: Covers every selection and artifact while excluding transport copies of the bytes.

### decodeAnimationClipSamples

- **Kind**: `function`
- **Signature**: `(payload: Record<string, unknown>, bytes: Uint8Array) => Result<Record<string, unknown>, string>`
- **Summary**: Resolve sample windows into Float32Array views of a verified samples artifact.

### decodeCatalogWire

- **Kind**: `function`
- **Signature**: `(raw: unknown) => Result<readonly CatalogEntry[], AssetError>`
- **Summary**: Restore existing readonly rows before ordinary Catalog validation.

### decodeClusterLodBin

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, options?: ClusterLodValidateOptions) => Result<ClusterLodAsset, ClusterLodValidationError>`
- **Summary**: Decodes and strictly validates a static FXCL payload into GPU-ready views.

### decodeClusterLodDetailPage

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<ClusterLodDetailPage, ClusterLodStreamingPackError>`

### decodeClusterLodHeader

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, sourceKey?: string) => Result<ClusterLodBinHeader, ClusterLodValidationError>`
- **Summary**: Decodes and validates the 304-byte `ClusterLodBin v1` header without reading payload tables.

### decodeClusterLodMaterialSectionBytes

- **Kind**: `function`
- **Signature**: `(args: { readonly bytes: Uint8Array; readonly byteOffset: number; readonly byteLength: number; readonly materialSectionCount: number; readonly materialRangeCount: number; readonly clusterIndexCounts:…`

### decodeClusterLodRootPack

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<ClusterLodRootPack, ClusterLodStreamingPackError>`

### decodeCompressedDetailPageBinary

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => ClusterLodDetailPage | undefined`
- **Summary**: Decodes an `FXCP` v2 compressed detail page into standard 48-byte vertex / u32 index buffers.

### decodeMaterialProgramWire

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<unknown, PackV2Error>`
- **Summary**: Restore sharing before ordinary envelope, publication and material integrity validation.

### decodeMeshBinHeader

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, sourceKey?: string) => MeshBinHeaderResult`

### decodeMeshBinMorphs

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, vertexCount: number, masks: unknown) => ReadonlyArray<Record<string, Float32Array>> | undefined`
- **Summary**: Decode v5 morph lanes into private arrays; both mesh readers use this wire contract.

### definePack

- **Kind**: `function`
- **Signature**: `{ (definition: NoParameterPackInput): ScriptablePackDefinition<undefined>; <const TParameters extends NonEmptyParameters>(definition: ScriptablePackDefinitionInput<TParameters>): ScriptablePackDefini…`
- **Summary**: Define the only executable authoring shape.

### definePackageId

- **Kind**: `function`
- **Signature**: `(value: string | PackageId) => PackageId`
- **Summary**: Convert a UUID literal into the distinct Pack-level identity brand.

### diffTopology

- **Kind**: `function`
- **Signature**: `(previous: readonly ImportedOutputDeclaration[], next: readonly ImportedOutputDeclaration[]) => TopologyDiff`
- **Summary**: Match importer output declarations without treating sourceIndex or array position as identity.

### DirectPackAssetProjection

- **Kind**: `interface`
- **Signature**: `interface DirectPackAssetProjection { guid; sourceKey }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `sourceKey` | yes | `string` |

### DirectPackJson

- **Kind**: `interface`
- **Signature**: `interface DirectPackJson { schemaVersion; packageId; assets }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof PACK_SOURCE_JSON_VERSION` |
| `packageId` | yes | `string` |
| `assets` | yes | `Readonly< Record<string, Omit<DirectPackJsonAsset, 'refs'> & { readonly refs?: readonly string[] }>…` |

### DirectPackJsonAsset

- **Kind**: `interface`
- **Signature**: `interface DirectPackJsonAsset { kind; payload; refs; name?; artifacts? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `payload` | yes | `Readonly<Record<string, unknown>>` |
| `refs` | yes | `readonly string[]` |
| `name` | no | `string` |
| `artifacts` | no | `Readonly<Record<string, Readonly<Record<string, unknown>>>>` |

### DirectPackProjection

- **Kind**: `interface`
- **Signature**: `interface DirectPackProjection { packageId; assets }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `string` |
| `assets` | yes | `readonly DirectPackAssetProjection[]` |

### encodeAnimationClipSamples

- **Kind**: `function`
- **Signature**: `(payload: Record<string, unknown>) => { readonly payload: Record<string, unknown>; readonly bytes: Uint8Array; } | undefined`
- **Summary**: Move numeric sampler arrays into one f32 artifact so the Pack document keeps only channel structure.

### encodeCatalogWire

- **Kind**: `function`
- **Signature**: `(catalog: RuntimeCatalogSnapshot | readonly CatalogEntry[]) => RuntimeCatalogWire | CompactCatalogWire | readonly CatalogEntry[]`
- **Summary**: Transport only: keep every producer field and complete publication tuple.

### encodeClusterLodBin

- **Kind**: `function`
- **Signature**: `(input: ClusterLodEncodeInput, options?: ClusterLodValidateOptions) => Result<Uint8Array, ClusterLodValidationError>`
- **Summary**: Validates and serializes a `ClusterLodAsset` into 16-byte aligned `ClusterLodBin v1` wire bytes.

### encodeClusterLodMaterialSectionBytes

- **Kind**: `function`
- **Signature**: `(tables: ClusterLodMaterialTables) => { readonly bytes: Uint8Array; readonly materialSectionCount: number; readonly materialRangeCount: number; }`
- **Summary**: Binary layout of `sections.materials`: - `M` x 12B fallback submeshes: `[firstIndex: u32, indexCount: u32, materialSlot: u32]` - `clusterCount` x 8B directory: `[firstRange: u32, rangeCount: u32]` - `

### encodeCompressedDetailPageBinary

- **Kind**: `function`
- **Signature**: `(args: { readonly generation: number; readonly pageId: number; readonly vertexStrideBytes: number; readonly vertexCount: number; readonly vertexBytes: Uint8Array; readonly indices: Uint32Array; reado…`
- **Summary**: Encodes a detail page in `FXCP` v2 compressed format using the shared asset-level integer position grid + optional octahedral 16-bit normal/tangent compression + 16-bit local indices.

### encodeMaterialProgramWire

- **Kind**: `function`
- **Signature**: `(value: unknown) => unknown`
- **Summary**: Transport sharing ends at the package boundary; every material keeps its complete record.

### evaluateClusterLodCutCpu

- **Kind**: `function`
- **Signature**: `(asset: ClusterLodAsset, request: ClusterLodCpuEvalRequest) => Result<ClusterLodCpuEvalResult, ClusterLodEvalError>`

### expectedMaterialSectionByteLength

- **Kind**: `function`
- **Signature**: `(materialSectionCount: number, clusterCount: number, materialRangeCount: number) => number | undefined`

### fnv1a32

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, start?: number, end?: number) => number`

### isScriptablePackAssetKind

- **Kind**: `function`
- **Signature**: `(value: string) => value is ScriptablePackAssetKind`

### isStandardMaterialRecord

- **Kind**: `function`
- **Signature**: `(record: Pick<CookedMaterialRecord, "resolved">) => boolean`

### isStandardRootModule

- **Kind**: `function`
- **Signature**: `(module: string) => boolean`
- **Summary**: Shared ownership predicate for Standard authoring and publication.

### isTrivialSingleSlotZeroMaterialTables

- **Kind**: `function`
- **Signature**: `(tables: { readonly materialSlots?: readonly number[] | undefined; readonly fallbackSubmeshes?: readonly ClusterLodFallbackSubmesh[] | undefined; readonly clusterMaterialRanges?: readonly (readonly C…`

### isValidPackSourceKey

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is string`

### MaterialCookArtifact

- **Kind**: `interface`
- **Signature**: `interface MaterialCookArtifact { bytes }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |

### MaterialCookIdentity

- **Kind**: `interface`
- **Signature**: `interface MaterialCookIdentity { materialContractDigest; sourceRevision; sourceClosureDigest; layoutIdentity; programIdentity; pipelineIdentity; materialPublicationIdentity; cookIdentity, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `materialContractDigest` | yes | `string` |
| `sourceRevision` | yes | `string` |
| `sourceClosureDigest` | yes | `string` |
| `layoutIdentity` | yes | `string` |
| `programIdentity` | yes | `string` |
| `pipelineIdentity` | yes | `string` |
| `materialPublicationIdentity` | yes | `string` |
| `cookIdentity` | yes | `string` |
| `compilerFingerprint` | yes | `string` |
| `wasm` | yes | `MaterialCookWasmProvenance` |
| `artifactDigest` | yes | `string` |
| `valueGeneration` | yes | `number` |
| `dependencyGeneration` | yes | `number` |
| `cookGeneration` | yes | `number` |

### MaterialCookIdentityExpectation

- **Kind**: `interface`
- **Signature**: `interface MaterialCookIdentityExpectation { layoutIdentity?; artifactDigest?; inputDigest? }`

| Member | Required | Type |
|---|---|---|
| `layoutIdentity` | no | `string` |
| `artifactDigest` | no | `string` |
| `inputDigest` | no | `string` |

### MaterialCookIdentityInput

- **Kind**: `type`
- **Signature**: `type MaterialCookIdentityInput = Omit<MaterialCookIdentity, 'cookIdentity'>`

### MaterialCookProgram

- **Kind**: `interface`
- **Signature**: `interface MaterialCookProgram { specializationKey; artifact; selections }`
- **Summary**: Programs are derived artifacts, never independently authored assets.

| Member | Required | Type |
|---|---|---|
| `specializationKey` | yes | `string` |
| `artifact` | yes | `Artifact` |
| `selections` | yes | `readonly { readonly pass: string; readonly context: MaterialCookProgramContext; readonly address?: …` |

### MaterialCookProgramContext

- **Kind**: `type`
- **Signature**: `type MaterialCookProgramContext = MaterialCookRasterContext | MaterialCookRayContext`

### MaterialCookRasterContext

- **Kind**: `interface`
- **Signature**: `interface MaterialCookRasterContext { backend; capability; pipeline; visibleSurface?; viewClipping?; lodCoverage?; inlineReflection?; geometry, … (+4) }`
- **Summary**: Domain-owned inputs used to select a raster material program.

| Member | Required | Type |
|---|---|---|
| `backend` | yes | `'webgpu' \| 'webgl2' \| 'wgpu-native'` |
| `capability` | yes | `\| 'storage-buffer-minimum' \| 'storage-buffer-projector' \| 'storage-buffer' \| 'storage-buffer-atmosp…` |
| `pipeline` | yes | `'forward' \| 'deferred'` |
| `visibleSurface` | no | `true` |
| `viewClipping` | no | `true` |
| `lodCoverage` | no | `true` |
| `inlineReflection` | no | `true` |
| `geometry` | yes | `'mesh' \| 'skinned' \| 'terrain'` |
| `pass` | yes | `'forward' \| 'shadow' \| 'depth'` |
| `profile` | yes | `'forgeax-material-wgsl-v1'` |
| `toolchain` | yes | `'naga-oil'` |
| `instrumentation` | yes | `'none' \| 'validation'` |

### MaterialCookRayContext

- **Kind**: `type`
- **Signature**: `type MaterialCookRayContext = { readonly backend: 'webgpu' | 'wgpu-native'; readonly capability: 'storage-buffer'; readonly pipeline: 'ray'; readonly geometry: 'mesh'; readonly toolchain: 'naga-oil';…`
- **Summary**: The authored Surface evaluated at a ray hit or Card capture.

### MaterialCookReceipt

- **Kind**: `interface`
- **Signature**: `interface MaterialCookReceipt { schemaVersion; sourceClosure; profile; compilerVersion; identity; derivedInterface }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'material-cook/5'` |
| `sourceClosure` | yes | `readonly string[]` |
| `profile` | yes | `string` |
| `compilerVersion` | yes | `string` |
| `identity` | yes | `MaterialCookIdentity` |
| `derivedInterface` | yes | `{ readonly layoutIdentity: string; readonly layerPlanIdentity?: string; }` |

### MaterialCookRecordError

- **Kind**: `interface`
- **Signature**: `interface MaterialCookRecordError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-cook-record-invalid'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly field: string; readonly actual?: unknown; readonly action: string; }` |

### MaterialCookRefs

- **Kind**: `interface`
- **Signature**: `interface MaterialCookRefs { parent; textures; samplers; modules }`

| Member | Required | Type |
|---|---|---|
| `parent` | yes | `readonly string[]` |
| `textures` | yes | `readonly string[]` |
| `samplers` | yes | `readonly string[]` |
| `modules` | yes | `readonly string[]` |

### MaterialCookWasmProvenance

- **Kind**: `interface`
- **Signature**: `interface MaterialCookWasmProvenance { sourceContentKey; artifactSha256; glueSha256 }`

| Member | Required | Type |
|---|---|---|
| `sourceContentKey` | yes | `string` |
| `artifactSha256` | yes | `string` |
| `glueSha256` | yes | `string` |

### materialLayerPlanIdentity

- **Kind**: `function`
- **Signature**: `(record: Pick<CookedMaterialRecord, "resolved">) => string | undefined`
- **Summary**: Recompute the Standard layer identity from the admitted resolved root.

### materialProgramContextKey

- **Kind**: `function`
- **Signature**: `(context: MaterialCookProgramContext) => string`
- **Summary**: Canonical context key shared by publication validation and runtime selection.

### MESH_BIN_DIGEST_BYTES

- **Kind**: `const`
- **Signature**: `32`

### MESH_BIN_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `80`

### MESH_BIN_MORPH_CHANNELS

- **Kind**: `const`
- **Signature**: `readonly [{ readonly key: "position"; readonly mask: 1; readonly components: 3; }, { readonly key: "normal"; readonly mask: 2; readonly components: 3; }, { readonly key: "tangent"; readonly mask: 4; …`
- **Summary**: Low bits declare channels; corresponding bits shifted by three elide all-positive-zero lanes.

### MESH_BIN_PROJECTION_VERSION

- **Kind**: `const`
- **Signature**: `1`

### MESH_BIN_VERSION

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Canonical mesh binary wire facts shared by build-time and runtime owners.

### MeshBinContractError

- **Kind**: `interface`
- **Signature**: `interface MeshBinContractError { code; subject; sourceKey; expected; actual; recovery }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'mesh-bin-header-truncated' \| 'mesh-bin-version-unsupported' \| 'mesh-bin-header-invalid'` |
| `subject` | yes | `'mesh-bin'` |
| `sourceKey` | yes | `string` |
| `expected` | yes | `string` |
| `actual` | yes | `string` |
| `recovery` | yes | `string` |

### MeshBinHeader

- **Kind**: `interface`
- **Signature**: `interface MeshBinHeader { version; projectionVersion; mask; digest; stride; vertexCount; vertexBytes; indexCount, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `4 \| 5 \| 6 \| 7 \| 8` |
| `projectionVersion` | yes | `1` |
| `mask` | yes | `number` |
| `digest` | yes | `string` |
| `stride` | yes | `number` |
| `vertexCount` | yes | `number` |
| `vertexBytes` | yes | `number` |
| `indexCount` | yes | `number` |
| `indexWidth` | yes | `0 \| 2 \| 4` |
| `indexBytes` | yes | `number` |
| `jsonBytes` | yes | `number` |
| `morphBytes` | yes | `number` |

### MeshBinHeaderResult

- **Kind**: `type`
- **Signature**: `type MeshBinHeaderResult = | { readonly ok: true; readonly value: MeshBinHeader } | { readonly ok: false; readonly error: MeshBinContractError }`

### normalizeParameterValue

- **Kind**: `function`
- **Signature**: `(parameter: PackParameterDefinition, value: unknown, propertyPath: string) => Result<PackParameterValue, PackAuthoringError>`

### PACK_AUTHORING_OPERATION_DESCRIPTORS

- **Kind**: `const`
- **Signature**: `readonly [{ readonly id: "asset.list"; readonly domain: "asset"; readonly readOnly: true; readonly requiresRevision: false; }, { readonly id: "asset.inspect"; readonly domain: "asset"; readonly readO…`
- **Summary**: Operation semantics are owned here; adapters derive discovery from these facts.

### PACK_AUTHORING_OPERATION_IDS

- **Kind**: `const`
- **Signature**: `("asset.list" | "asset.inspect" | "asset.resolve" | "asset.verify" | "asset.source.create" | "asset.source.clone" | "asset.source.import" | "asset.source.instance.create" | "asset.source.values.apply…`

### PACK_PARAMETER_TYPES

- **Kind**: `const`
- **Signature**: `readonly ["bool", "u32", "i32", "f32", "f64", "string", "enum", "vec2", "vec3", "vec4", "color", "asset-guid"]`

### PACK_SOURCE_KEY_RE

- **Kind**: `const`
- **Signature**: `RegExp`
- **Summary**: Stable author-owned output identity.

### PackageId

- **Kind**: `const`
- **Signature**: `{ readonly parse: (dashForm: string) => GuidResult<PackageId, PackError>; readonly format: (value: PackageId) => string; readonly random: () => PackageId; }`
- **Summary**: Pack-level identity.

### PackAuthoringError

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringError { code; expected; hint; actual?; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `PackAuthoringErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `actual` | no | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### PackAuthoringErrorCode

- **Kind**: `type`
- **Signature**: `type PackAuthoringErrorCode = | 'pack-module-not-found' | 'pack-package-id-invalid' | 'pack-package-id-collision' | 'pack-source-key-invalid' | 'pack-guid-collision' | 'pack-parent-not-found' | 'pack…`

### PackAuthoringGatewayPort

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringGatewayPort { execute; dispose? }`

| Member | Required | Type |
|---|---|---|
| `execute` | yes | `(operation: PackAuthoringOperation) => Promise<Result<TResult, PackAuthoringError>>` |
| `dispose` | no | `() => void` |

### PackAuthoringOperation

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringOperation { parametersOnly?; draft?; requestId; expectedRevision?; operation; subject?; sourcePath?; sourceRoot?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `parametersOnly` | no | `boolean` |
| `draft` | no | `PackDraftRequest` |
| `requestId` | yes | `string` |
| `expectedRevision` | no | `string` |
| `operation` | yes | `PackAuthoringOperationId` |
| `subject` | no | `string` |
| `sourcePath` | no | `string` |
| `sourceRoot` | no | `string` |
| `targetPath` | no | `string` |
| `packageId` | no | `string` |
| `parentPackageId` | no | `string` |
| `parent` | no | `string` |
| `sourceKey` | no | `string` |
| `values` | no | `Readonly<Record<string, unknown>>` |
| `format` | no | `'pack.ts' \| 'pack.json'` |
| `initialAssets` | no | `Readonly<Record<string, DirectPackJsonAsset>>` |
| `parameters` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `require` | no | `'identity' \| 'present' \| 'ready'` |

### PackAuthoringOperationId

- **Kind**: `type`
- **Signature**: `type PackAuthoringOperationId = (typeof PACK_AUTHORING_OPERATION_DESCRIPTORS)[number]['id']`

### PackAuthoringOperationResult

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringOperationResult { draft?; operation; requestId; schemaVersion?; sourcePath?; targetPath?; revision?; packageId?, … (+19) }`

| Member | Required | Type |
|---|---|---|
| `draft` | no | `PackDraftSnapshot \| PackDraftUpdate \| { readonly closed: string }` |
| `operation` | yes | `PackAuthoringOperationId` |
| `requestId` | yes | `string` |
| `schemaVersion` | no | `AssetVerificationReport['schemaVersion']` |
| `sourcePath` | no | `string` |
| `targetPath` | no | `string` |
| `revision` | no | `string` |
| `packageId` | no | `string` |
| `parentPackageId` | no | `string` |
| `sourceKey` | no | `string` |
| `guid` | no | `string` |
| `format` | no | `'pack.ts' \| 'pack.json' \| 'direct' \| 'instance'` |
| `status` | no | `PackAuthoringResolutionStatus` |
| `kind` | no | `string` |
| `parameters` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `values` | no | `Readonly<Record<string, unknown>>` |
| `payload` | no | `Readonly<Record<string, unknown>>` |
| `catalogSubject` | no | `Readonly<Record<string, unknown>>` |
| `effectiveValues` | no | `Readonly<Record<string, unknown>>` |
| `parentChain` | no | `readonly string[]` |
| `assets` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `sources` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `diagnostics` | no | `readonly { readonly sourcePath: string; readonly error: PackAuthoringError; }[]` |
| `capabilities` | no | `readonly PackAuthoringOperationId[]` |
| `snapshot` | no | `{ readonly sourceCount: number; readonly assetCount: number; }` |
| `scope` | no | `AssetVerificationReport['scope']` |
| `summary` | no | `AssetVerificationReport['summary']` |

### PackAuthoringResolutionStatus

- **Kind**: `type`
- **Signature**: `type PackAuthoringResolutionStatus = 'identity' | 'present' | 'ready'`

### PackBuildContextWithoutParameters

- **Kind**: `interface`
- **Signature**: `interface PackBuildContextWithoutParameters { packageId }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |

### PackBuildContextWithParameters

- **Kind**: `interface`
- **Signature**: `interface PackBuildContextWithParameters { packageId; values }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |
| `values` | yes | `PackBuildParameterValues<TParameters>` |

### PackBuildParameterValues

- **Kind**: `type`
- **Signature**: `type PackBuildParameterValues = PackParameterValues<Exclude<T[number], { readonly apply: PackParameterBinding }>[]>`

### PackBuildReadContext

- **Kind**: `interface`
- **Signature**: `interface PackBuildReadContext { task?; readByGuid }`

| Member | Required | Type |
|---|---|---|
| `task` | no | `Pick<TaskContext, 'aborted' \| 'yield'>` |
| `readByGuid` | yes | `(guid: AssetGuid) => Promise<Result<TAsset, unknown>>` |

### PackBuildResult

- **Kind**: `type`
- **Signature**: `type PackBuildResult = | Result<PackOutputMap, TError> | Promise<Result<PackOutputMap, TError>>`

### packClusterLodGpuMaterialRangeWords

- **Kind**: `function`
- **Signature**: `(clusterMaterialRanges: readonly (readonly ClusterLodMaterialRange[])[]) => Uint32Array`
- **Summary**: Packs per-cluster material ranges into `u32` words appended directly after `indices` inside GPU `s_src_indices` (consuming zero extra storage buffer bindings): - `[0 ..

### packClusterLodGroupFlags

- **Kind**: `function`
- **Signature**: `(lodLevel: number, highFlags?: number) => number`
- **Summary**: Packs 16-bit `lodLevel` (low 16 bits) and 16-bit `highFlags` (high 16 bits) into `Group.flags`.

### PackCookSource

- **Kind**: `interface`
- **Signature**: `interface PackCookSource { kind; execution; source }`
- **Summary**: Build-only custom source.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `execution` | yes | `'cooked'` |
| `source` | yes | `unknown` |

### PackDirectSubject

- **Kind**: `interface`
- **Signature**: `interface PackDirectSubject { format; packageId }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'direct'` |
| `packageId` | yes | `PackageId` |

### PackInstanceJson

- **Kind**: `interface`
- **Signature**: `interface PackInstanceJson { schemaVersion; packageId; parent; values }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof PACK_SOURCE_JSON_VERSION` |
| `packageId` | yes | `string` |
| `parent` | yes | `string` |
| `values` | yes | `Readonly<Record<string, unknown>>` |

### PackOutput

- **Kind**: `type`
- **Signature**: `type PackOutput = Asset | PluginAssetSource | ParticleEffectAssetSource | PackCookSource`

### PackOutputMap

- **Kind**: `type`
- **Signature**: `type PackOutputMap = Readonly<Record<string, PackOutput>>`

### PackParameterBinding

- **Kind**: `interface`
- **Signature**: `interface PackParameterBinding { asset; path }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `string` |
| `path` | yes | `readonly string[]` |

### PackParameterDefinition

- **Kind**: `interface`
- **Signature**: `interface PackParameterDefinition { name; type; default; minimum?; maximum?; values?; kind?; apply? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `TName` |
| `type` | yes | `TType` |
| `default` | yes | `TDefault` |
| `minimum` | no | `number` |
| `maximum` | no | `number` |
| `values` | no | `readonly PackParameterScalar[]` |
| `kind` | no | `Asset['kind']` |
| `apply` | no | `'build' \| PackParameterBinding` |

### PackParameterInheritanceSubject

- **Kind**: `type`
- **Signature**: `type PackParameterInheritanceSubject = | PackParameterRootSubject | PackParameterInstanceSubject | PackDirectSubject`

### PackParameterInstanceSubject

- **Kind**: `interface`
- **Signature**: `interface PackParameterInstanceSubject { format; packageId; parent; values }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'instance'` |
| `packageId` | yes | `PackageId` |
| `parent` | yes | `PackageId` |
| `values` | yes | `Readonly<Record<string, unknown>>` |

### PackParameterList

- **Kind**: `type`
- **Signature**: `type PackParameterList = readonly [PackParameterDefinition, ...PackParameterDefinition[]]`

### PackParameterRootSubject

- **Kind**: `interface`
- **Signature**: `interface PackParameterRootSubject { format; packageId; parameters }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'source'` |
| `packageId` | yes | `PackageId` |
| `parameters` | yes | `readonly PackParameterDefinition[]` |

### PackParameterScalar

- **Kind**: `type`
- **Signature**: `type PackParameterScalar = boolean | number | string`
- **Summary**: Values deliberately stay finite and serialisable at the authoring boundary.

### PackParameterSubjectReader

- **Kind**: `type`
- **Signature**: `type PackParameterSubjectReader = ( packageId: PackageId, ) => | PackParameterInheritanceSubject | undefined | Promise<PackParameterInheritanceSubject | undefined>`

### PackParameterType

- **Kind**: `type`
- **Signature**: `type PackParameterType = (typeof PACK_PARAMETER_TYPES)[number]`

### PackParameterValue

- **Kind**: `type`
- **Signature**: `type PackParameterValue = PackParameterScalar | readonly number[] | AssetGuid`

### PackParameterValueFor

- **Kind**: `type`
- **Signature**: `type PackParameterValueFor = T extends 'bool' ? boolean : T extends 'u32' | 'i32' | 'f32' | 'f64' ? number : T extends 'string' | 'enum' ? string : T extends 'vec2' ? readonly [number, number] : T ex…`

### PackParameterValues

- **Kind**: `type`
- **Signature**: `type PackParameterValues = Readonly<{ [TParameter in TParameters[number] as TParameter['name']]: TParameter extends { readonly type: infer TType extends PackParameterType; } ? TType extends 'enum' ? …`

### ParsedDirectPackJson

- **Kind**: `interface`
- **Signature**: `interface ParsedDirectPackJson { format; schemaVersion; packageId; assets }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'direct'` |
| `schemaVersion` | yes | `typeof PACK_SOURCE_JSON_VERSION` |
| `packageId` | yes | `PackageId` |
| `assets` | yes | `Readonly<Record<string, DirectPackJsonAsset>>` |

### ParsedPackInstanceJson

- **Kind**: `interface`
- **Signature**: `interface ParsedPackInstanceJson { format; schemaVersion; packageId; parent; values }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'instance'` |
| `schemaVersion` | yes | `typeof PACK_SOURCE_JSON_VERSION` |
| `packageId` | yes | `PackageId` |
| `parent` | yes | `PackageId` |
| `values` | yes | `Readonly<Record<string, unknown>>` |

### ParsedPackJson

- **Kind**: `type`
- **Signature**: `type ParsedPackJson = ParsedDirectPackJson | ParsedPackInstanceJson`

### parsePackSourceJson

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<ParsedPackJson, PackAuthoringError>`
- **Summary**: Parse the two mutually exclusive v3 pack.json branches.

### parsePackV2

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<PackV2, PackV2Error>`

### ParticleEffectAssetSource

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectAssetSource { kind; source }`
- **Summary**: Built-in particle authoring data; its standard producer owns Native Cook.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'particle-effect'` |
| `source` | yes | `unknown` |

### projectDirectPackJson

- **Kind**: `function`
- **Signature**: `(value: ParsedDirectPackJson) => DirectPackProjection`
- **Summary**: Add the computed GUIDs needed by the ordinary Pack v2 publication path.

### projectLodSphere

- **Kind**: `function`
- **Signature**: `(sphere: readonly [number, number, number, number], instance: ClusterLodInstanceTransform, view: ClusterLodViewProjection) => ClusterLodProjectedScale`
- **Summary**: Exact Section 05 off-axis perspective LOD sphere projection: - Orthographic views return `{ minScale: 1, maxScale: 1 }`.

### projectScriptablePackMeta

- **Kind**: `function`
- **Signature**: `(definition: AnyScriptablePackDefinition, sourcePath: string) => ScriptablePackSourceMeta`
- **Summary**: Ephemeral scan evidence; it intentionally contains no output GUID table.

### projectScriptablePackRuntimeOutputs

- **Kind**: `function`
- **Signature**: `(definition: Pick<AnyScriptablePackDefinition, "packageId" | "runtime">) => readonly { readonly guid: string; readonly sourceKey: string; readonly kind: string; }[]`

### projectScriptablePackSceneComponents

- **Kind**: `function`
- **Signature**: `(components: readonly ScriptablePackSceneComponentInput[] | undefined) => readonly ScriptablePackSceneComponent[]`

### readClusterLodRasterBounds

- **Kind**: `function`
- **Signature**: `(tables: ClusterLodRasterTables, clusterIndex: number) => ClusterLodRasterBounds | undefined`

### resolveClusterTriangleMaterialIndex

- **Kind**: `function`
- **Signature**: `(ranges: readonly ClusterLodMaterialRange[], localTriangle: number) => number`

### ResolvedPackParameterInheritance

- **Kind**: `interface`
- **Signature**: `interface ResolvedPackParameterInheritance { packageId; rootPackageId; values; parentChain; parameters }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |
| `rootPackageId` | yes | `PackageId` |
| `values` | yes | `Readonly<Record<string, PackParameterValue>>` |
| `parentChain` | yes | `readonly string[]` |
| `parameters` | yes | `readonly PackParameterDefinition[]` |

### resolvePackParameterInheritance

- **Kind**: `function`
- **Signature**: `(subject: PackParameterInheritanceSubject, readParent: PackParameterSubjectReader) => Promise<Result<ResolvedPackParameterInheritance, PackAuthoringError>>`
- **Summary**: Resolve one finite parent chain.

### resolvePackParameterValues

- **Kind**: `function`
- **Signature**: `(definition: ScriptablePackDefinition<NonEmptyParameters>, overrides?: unknown, inheritedValues?: Readonly<Record<string, PackParameterValue>>) => Result<PackParameterValues<NonEmptyParameters>, Pack…`
- **Summary**: Resolve defaults plus a sparse instance override with shallow replacement.

### RuntimeCatalogWire

- **Kind**: `interface`
- **Signature**: `interface RuntimeCatalogWire { entries }`
- **Summary**: Scoped identity stays outside the existing publication-table transport.

| Member | Required | Type |
|---|---|---|
| `entries` | yes | `CompactCatalogWire \| readonly CatalogEntry[]` |

### SCRIPTABLE_PACK_ASSET_KINDS

- **Kind**: `const`
- **Signature**: `readonly ["plugin", "mesh", "material", "scene", "texture", "texture-generator", "gpu-texture", "equirect", "sampler", "font", "render-pipeline", "video", "skeleton", "cloth", "flesh", "skin", "anima…`

### ScriptablePackAssetKind

- **Kind**: `type`
- **Signature**: `type ScriptablePackAssetKind = Asset['kind']`
- **Summary**: Pack discovery and producers expose the same ordered vocabulary as built-in assets.

### ScriptablePackDefinition

- **Kind**: `type`
- **Signature**: `type ScriptablePackDefinition = PackDefinitionBase & (TParameters extends readonly PackParameterDefinition[] ? { readonly parameters: TParameters; readonly build: (context: PackBuildContextWithParame…`

### ScriptablePackReadError

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackReadError { code; expected; hint; detail? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | no | `unknown` |

### ScriptablePackRuntime

- **Kind**: `type`
- **Signature**: `type ScriptablePackRuntime = ScriptablePackRuntimeBase & ( | { readonly execution?: 'task-worker'; readonly outputs?: never; readonly export?: never; } | { readonly execution?: 'task-worker'; readonl…`

### ScriptablePackRuntimeOutputs

- **Kind**: `type`
- **Signature**: `type ScriptablePackRuntimeOutputs = Readonly< Record<string, Exclude<Asset['kind'], 'plugin'>> >`

### ScriptablePackSceneComponent

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSceneComponent { name; fields }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `fields` | yes | `Readonly<Record<string, string>>` |

### ScriptablePackSceneComponentInput

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSceneComponentInput { name; fields }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `fields` | yes | `Readonly<Record<string, string \| { readonly type: string }>>` |

### ScriptablePackSourceClosureEntry

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSourceClosureEntry { path; digest }`
- **Summary**: Source closure evidence used to fence one isolated build generation.

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `digest` | yes | `string` |

### ScriptablePackSourceMeta

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSourceMeta { schemaVersion; kind; packageId; source; plugins?; parameters?; runtime? }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'2.0.0'` |
| `kind` | yes | `'scriptable-pack-source'` |
| `packageId` | yes | `string` |
| `source` | yes | `string` |
| `plugins` | no | `true` |
| `parameters` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `runtime` | no | `ScriptablePackRuntime` |

### serializeCookedMaterialRecord

- **Kind**: `function`
- **Signature**: `(record: CookedMaterialRecord) => string`

### serializeMaterialCookReceipt

- **Kind**: `function`
- **Signature**: `(receipt: MaterialCookReceipt) => string`

### serializeMetaJson

- **Kind**: `function`
- **Signature**: `(meta: unknown) => string`

### snapVertexBufferToAssetGrid

- **Kind**: `function`
- **Signature**: `(vertexBytes: Uint8Array, vertexCount: number, vertexStrideBytes: number, gridStep: number) => Uint8Array`
- **Summary**: Snaps all vertex positions in a 48-byte vertex buffer onto the shared asset integer grid.

### synthesizeSingleSlotMaterialTables

- **Kind**: `function`
- **Signature**: `(clusterIndexCounts: readonly number[], fallbackIndexCount: number, materialSlot?: number) => ClusterLodMaterialTables`

### unpackClusterLodGroupHighFlags

- **Kind**: `function`
- **Signature**: `(flags: number) => number`

### unpackClusterLodGroupLevel

- **Kind**: `function`
- **Signature**: `(flags: number) => number`

### validateArtifactPath

- **Kind**: `function`
- **Signature**: `(locator: string, context: ArtifactPathContext) => Result<string, AssetArtifactError>`

### validateClusterLodAsset

- **Kind**: `function`
- **Signature**: `(asset: ClusterLodAsset, options?: ClusterLodValidateOptions) => Result<ClusterLodValidationSummary, ClusterLodValidationError>`
- **Summary**: Validates topology before accessing any triangle, including when sphere checks are disabled.

### validateClusterLodMaterialTables

- **Kind**: `function`
- **Signature**: `(args: { readonly materialSlots: readonly number[]; readonly fallbackSubmeshes: readonly ClusterLodFallbackSubmesh[]; readonly clusterMaterialRanges: readonly (readonly ClusterLodMaterialRange[])[]; …`

### validateCookedMaterialRecord

- **Kind**: `function`
- **Signature**: `(value: unknown, externalBytes?: (path: string, digest: string) => Uint8Array | undefined) => Result<CookedMaterialRecord, MaterialCookRecordError>`

### validateMaterialCookProgramContext

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<MaterialCookProgramContext, MaterialCookRecordError>`

### validateMaterialCookReceipt

- **Kind**: `function`
- **Signature**: `(value: unknown, expected?: MaterialCookIdentityExpectation) => Result<MaterialCookReceipt, MaterialCookRecordError>`

### validateMeta

- **Kind**: `const`
- **Signature**: `ValidateFunction`

### validatePackDefinition

- **Kind**: `function`
- **Signature**: `(value: unknown, sourcePath?: string) => Result<AnyScriptablePackDefinition, PackAuthoringError>`
- **Summary**: Runtime validation used by the isolated module loader and source scanner.

### validatePackV2

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is PackV2`

### validateParameterDefinitions

- **Kind**: `function`
- **Signature**: `(parameters: unknown, propertyPath?: string) => Result<readonly PackParameterDefinition[], PackAuthoringError>`

### validateProducerContract

- **Kind**: `function`
- **Signature**: `(value: unknown) => ProducerContractResult<ProducerObject>`
- **Summary**: Validate one package or imported-output producer declaration.

### validateProducerOutputs

- **Kind**: `function`
- **Signature**: `(outputs: readonly ImportedOutputDeclaration[]) => ProducerContractResult<readonly ImportedOutputDeclaration[]>`
- **Summary**: Validate output topology without ever treating `sourceIndex` as identity.

### verifyClusterLodStreamingCompression

- **Kind**: `function`
- **Signature**: `(sourceAsset: ClusterLodAsset, rootPack: ClusterLodRootPack, decodedPages: readonly ClusterLodDetailPage[], encodedDetailBlobs: readonly Uint8Array[], mode: ClusterLodPageCompressionMode, gridStep: n…`
- **Summary**: Verifies decoded streaming pages against the source `ClusterLodAsset`: checks position error, normal angle error, UV preservation, mirrored-UV tangent sign, bounds drift, and exact cross-page seam cra

### writeMeshBinHeader

- **Kind**: `function`
- **Signature**: `(header: MeshBinHeader, out: Uint8Array) => void`
