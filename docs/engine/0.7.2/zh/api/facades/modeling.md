# @forgeax/engine/modeling

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 347 个导出

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling';
```

## 导出符号

### Affine

- **类型**: `type`
- **签名**: `type Affine = readonly number[]`
- **说明**: Row-major 3x4 rigid transform: `[r00 r01 r02 tx r10 r11 r12 ty r20 r21 r22 tz]`.

### AffineMatrix

- **类型**: `type`
- **签名**: `type AffineMatrix = | ArrayLike<number> | readonly [ readonly [number, number, number, number], readonly [number, number, number, number], readonly [number, number, number, number], ]`
- **说明**: Affine 3D transform accepted by `Model.transform`: - 16-element column-major matrix (`@forgeax/engine/math` `Mat4` layout, bottom row `[0, 0, 0, 1]`), - 12-element row-major 3x4 affine array `[m00, m0

### Angles

- **类型**: `type`
- **签名**: `type Angles = Readonly<Partial<Record<Axis, number>>>`
- **说明**: Degrees about the parent-space axes, applied x first, then y, then z (`Rz * Ry * Rx`).

### ApplyDraftOptions

- **类型**: `interface`
- **签名**: `interface ApplyDraftOptions { angle; direction; neutral; label?; tag? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `angle` | 是 | `number` |
| `direction` | 是 | `Tuple3` |
| `neutral` | 是 | `FaceSelector` |
| `label` | 否 | `string` |
| `tag` | 否 | `string` |

### ArapHandle

- **类型**: `interface`
- **签名**: `interface ArapHandle { selector; translate?; to?; rotate? }`
- **说明**: Vertices moved rigidly to a target: rotated about the rotation origin, then shifted by `translate`, or so the centroid lands on `to`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `selector` | 是 | `Selector<'face' \| 'edge' \| 'vert'>` |
| `translate` | 否 | `Tuple3` |
| `to` | 否 | `Tuple3` |
| `rotate` | 否 | `HandleRotation` |

### ArapOptions

- **类型**: `interface`
- **签名**: `interface ArapOptions { handles; iterations?; pin?; solver? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `handles` | 是 | `readonly ArapHandle[]` |
| `iterations` | 否 | `number` |
| `pin` | 否 | `PinRule \| readonly PinRule[]` |
| `solver` | 否 | `DeformSolverOptions` |

### AssetMaterialUv

- **类型**: `interface`
- **签名**: `interface AssetMaterialUv { material; triangles; uvCoverage?; uvOverlap? }`
- **说明**: Facts of one used material slot, namespaced per part as `${partId}/${slotName}`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `triangles` | 是 | `number` |
| `uvCoverage` | 否 | `number` |
| `uvOverlap` | 否 | `number` |

### AssetPart

- **类型**: `interface`
- **签名**: `interface AssetPart { id; mesh }`
- **说明**: One exported mesh of an asset, identified by a stable part id.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `mesh` | 是 | `MeshAsset` |

### assetStats

- **类型**: `function`
- **签名**: `(parts: readonly AssetPart[], options?: AssetStatsOptions) => Result<AssetStats, ModelingError>`
- **说明**: Measures a finished asset made of one or more exported parts.

### AssetStats

- **类型**: `interface`
- **签名**: `interface AssetStats { parts; triangles; vertices; materials; perMaterial; rawBytes; degenerateTriangles?; uvCoverage?, … (+4) }`
- **说明**: Measured facts of a finished asset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `number` |
| `triangles` | 是 | `number` |
| `vertices` | 是 | `number` |
| `materials` | 是 | `number` |
| `perMaterial` | 是 | `readonly AssetMaterialUv[]` |
| `rawBytes` | 是 | `number` |
| `degenerateTriangles` | 否 | `number` |
| `uvCoverage` | 否 | `number` |
| `uvOverlap` | 否 | `number` |
| `uvOutOfRange` | 否 | `number` |
| `texelSpread` | 否 | `number` |
| `uvDegenerateTriangles` | 否 | `number` |

### AssetStatsOptions

- **类型**: `interface`
- **签名**: `interface AssetStatsOptions { uvGridSize?; checkDegenerate? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uvGridSize` | 否 | `number` |
| `checkDegenerate` | 否 | `boolean` |

### AttributeChanges

- **类型**: `type`
- **签名**: `type AttributeChanges = FaceAttributeChanges | EdgeAttributeChanges`

### AutoUvOptions

- **类型**: `interface`
- **签名**: `interface AutoUvOptions { maxCharts?; maxDistortion?; maxNormalDeviation?; respectSharp?; method?; refine?; resolution; padding, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxCharts` | 否 | `number` |
| `maxDistortion` | 否 | `number` |
| `maxNormalDeviation` | 否 | `number` |
| `respectSharp` | 否 | `boolean \| NormalMode` |
| `method` | 否 | `UnwrapMethod` |
| `refine` | 否 | `'slim'` |
| `resolution` | 是 | `number` |
| `padding` | 是 | `UvPadding` |
| `pack` | 否 | `Pick<PackOptions, 'method' \| 'rotate' \| 'orient' \| 'stack' \| 'snap' \| 'density'>` |
| `channel` | 否 | `UvChannel` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### AutoWeightOptions

- **类型**: `interface`
- **签名**: `interface AutoWeightOptions { part?; resolution?; stiffness?; smoothing?; smoothingStrength?; maxInfluences?; prune? }`
- **说明**: Settings of `bindAuto` (defaults in brackets).

| 成员 | 必填 | 类型 |
|---|---|---|
| `part` | 否 | `string` |
| `resolution` | 否 | `number` |
| `stiffness` | 否 | `number` |
| `smoothing` | 否 | `number` |
| `smoothingStrength` | 否 | `number` |
| `maxInfluences` | 否 | `number` |
| `prune` | 否 | `number` |

### Axis

- **类型**: `type`
- **签名**: `type Axis = 'x' | 'y' | 'z'`

### AxisRange

- **类型**: `interface`
- **签名**: `interface AxisRange { axis; range?; origin? }`
- **说明**: Shared parameterization of bend, twist and taper.

| 成员 | 必填 | 类型 |
|---|---|---|
| `axis` | 是 | `Axis` |
| `range` | 否 | `readonly [number, number]` |
| `origin` | 否 | `Tuple3` |

### BakeCheck

- **类型**: `type`
- **签名**: `type BakeCheck = | 'sharp-not-seam' | 'subpixel-bevel' | 'ray-miss' | 'steep-wall' | 'mip-bleed' | 'stack-conflict' | 'opacity-coverage' | 'cage-clip' | 'stray-detail' | 'tangent-seam' | 'analytic-mi…`
- **说明**: The BK-V check catalogue, one union over two stages.

### BakeGroupsOptions

- **类型**: `interface`
- **签名**: `interface BakeGroupsOptions { parts; prefix?; roles? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `readonly (string \| PartGroup)[]` |
| `prefix` | 否 | `string` |
| `roles` | 否 | `readonly PartRole[]` |

### BakeValidateOptions

- **类型**: `interface`
- **签名**: `interface BakeValidateOptions { checks?; normals?; view?; outcome? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `checks` | 否 | `readonly (typeof BAKE_CHECKS)[number][]` |
| `normals` | 否 | `NormalMode` |
| `view` | 否 | `{ readonly distance: number; readonly fov?: number; readonly height?: number }` |
| `outcome` | 否 | `Pick<BakeResult, 'issues'>` |

### BatchedMeshDelivery

- **类型**: `interface`
- **签名**: `interface BatchedMeshDelivery { mesh; preBatchRanges; partRanges; rangeMap }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mesh` | 是 | `MeshAsset` |
| `preBatchRanges` | 是 | `readonly MeshPartRange[]` |
| `partRanges` | 是 | `readonly MeshPartRange[]` |
| `rangeMap` | 是 | `readonly MeshBatchRangeMapping[]` |

### batchMeshDeliveryParts

- **类型**: `function`
- **签名**: `(parts: readonly MeshDeliveryPartInput[]) => Result<BatchedMeshDelivery, ModelingError>`
- **说明**: Batches multiple validated static part `MeshAsset`s into one material-grouped `MeshAsset`, verifying local source indices, `triangle-list` topology, slot binding compatibility and sourceKey uniqueness

### BendOptions

- **类型**: `interface`
- **签名**: `interface BendOptions { toward; angle }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `toward` | 是 | `SignedAxis` |
| `angle` | 是 | `number` |

### BevelOptions

- **类型**: `interface`
- **签名**: `interface BevelOptions { width; segments }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number \| readonly { readonly edges: EdgeSelector; readonly width: number }[]` |
| `segments` | 是 | `number` |

### BindReport

- **类型**: `interface`
- **签名**: `interface BindReport { status; part; joint; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `OpStatus` |
| `part` | 是 | `string` |
| `joint` | 是 | `string` |
| `error` | 否 | `ModelingError` |

### BooleanOperation

- **类型**: `type`
- **签名**: `type BooleanOperation = 'union' | 'difference' | 'intersection' | 'split'`
- **说明**: Compute jobs (design 4.1): heavy numeric work behind one contract with a required TypeScript baseline and an optional native backend.

### BooleanOptions

- **类型**: `interface`
- **签名**: `interface BooleanOptions { label?; tag?; material?; translate?; compute?; onPartial?; budget?; slivers?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string` |
| `tag` | 否 | `string` |
| `material` | 否 | `string` |
| `translate` | 否 | `Tuple3` |
| `compute` | 否 | `ComputePolicy` |
| `onPartial` | 否 | `'error' \| 'accept'` |
| `budget` | 否 | `number` |
| `slivers` | 否 | `number` |
| `details` | 否 | `'weld' \| 'float' \| 'omit'` |

### BoundaryChain

- **类型**: `interface`
- **签名**: `interface BoundaryChain { id; kind; part; edges; length; closed; designed?; gap, … (+3) }`
- **说明**: A maximal chain of free or outer edges of one part with one classification.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |
| `kind` | 是 | `ChainKind` |
| `part` | 是 | `string` |
| `edges` | 是 | `number` |
| `length` | 是 | `number` |
| `closed` | 是 | `boolean` |
| `designed` | 否 | `DesignedBoundary` |
| `gap` | 是 | `number \| null` |
| `partner` | 是 | `{ readonly part: string; readonly chain: number } \| null` |
| `at` | 是 | `Tuple3` |
| `bounds` | 是 | `readonly [Tuple3, Tuple3]` |

### BoxOptions

- **类型**: `interface`
- **签名**: `interface BoxOptions { size; center?; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `Tuple3` |
| `center` | 否 | `Tuple3` |
| `segments` | 否 | `readonly [number, number, number]` |

### CageOptions

- **类型**: `interface`
- **签名**: `interface CageOptions { cage; deformed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cage` | 是 | `{ readonly points: readonly Tuple3[]; readonly faces: readonly (readonly number[])[]; }` |
| `deformed` | 是 | `readonly Tuple3[]` |

### Cardinality

- **类型**: `type`
- **签名**: `type Cardinality = | { readonly kind: 'nonEmpty' } | { readonly kind: 'exactly'; readonly count: number } | { readonly kind: 'atLeast'; readonly count: number }`

### ChainCounts

- **类型**: `interface`
- **签名**: `interface ChainCounts { designed; undesigned; undesignedLength; seams; holes; longest; widest }`
- **说明**: Chain counts of one kind in a part.

| 成员 | 必填 | 类型 |
|---|---|---|
| `designed` | 是 | `Readonly<Record<DesignedBoundary, number>>` |
| `undesigned` | 是 | `number` |
| `undesignedLength` | 是 | `number` |
| `seams` | 是 | `number` |
| `holes` | 是 | `number` |
| `longest` | 是 | `number \| null` |
| `widest` | 是 | `number \| null` |

### ChainKind

- **类型**: `type`
- **签名**: `type ChainKind = 'free' | 'rim'`
- **说明**: `free`: edges with one face (naked edges).

### ChannelOp

- **类型**: `type`
- **签名**: `type ChannelOp = (typeof CHANNEL_OPS)[number]`

### ChannelOptions

- **类型**: `interface`
- **签名**: `interface ChannelOptions { op; from?; to? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `op` | 是 | `ChannelOp` |
| `from` | 否 | `CornerChannelName` |
| `to` | 否 | `CornerChannelName` |

### Checkpoint

- **类型**: `interface`
- **签名**: `interface Checkpoint { name; opIndex; snapshot; faces; vertices; source? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `opIndex` | 是 | `number` |
| `snapshot` | 是 | `Uint8Array` |
| `faces` | 是 | `number` |
| `vertices` | 是 | `number` |
| `source` | 否 | `SourceSite` |

### ClaimConflict

- **类型**: `interface`
- **签名**: `interface ClaimConflict { kind; phases; parts }`
- **说明**: Cells two parts both claim: `static` a part moving in a phase sweeps through a part standing still during it, `concurrent` two parts moving relative to each other in the same phase (one id in `phases`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'static' \| 'concurrent'` |
| `phases` | 是 | `readonly string[]` |
| `parts` | 是 | `readonly [string, string]` |

### Clamp

- **类型**: `interface`
- **签名**: `interface Clamp { joint; axis?; requested; applied; solved? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joint` | 是 | `string` |
| `axis` | 否 | `Axis` |
| `requested` | 是 | `number` |
| `applied` | 是 | `number` |
| `solved` | 否 | `true` |

### ClipReport

- **类型**: `interface`
- **签名**: `interface ClipReport { name; key; loop; duration; frames }`
- **说明**: One clip a rig export wrote.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `key` | 是 | `string` |
| `loop` | 是 | `boolean` |
| `duration` | 是 | `number` |
| `frames` | 是 | `number` |

### ComputeBackend

- **类型**: `interface`
- **签名**: `interface ComputeBackend { name; identity; supports; quality; run }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `ComputeBackendName` |
| `identity` | 是 | `string` |
| `supports` | 是 | `(kind: ComputeJobKind) => boolean` |
| `quality` | 是 | `(kind: ComputeJobKind) => ComputeQuality` |
| `run` | 是 | `(request: ComputeJobRequest<K>, work: WorkMeter) => Result<BackendOutput<K>, ModelingError>` |

### ComputeBackendName

- **类型**: `type`
- **签名**: `type ComputeBackendName = 'ts' | 'native'`

### ComputeJobKind

- **类型**: `type`
- **签名**: `type ComputeJobKind = keyof ComputeJobParams`

### ComputeJobParams

- **类型**: `interface`
- **签名**: `interface ComputeJobParams { boolean; 'uv.chart'; bake; 'solve.sparse'; 'uv.unwrap'; 'uv.pack'; 'uv.straighten'; region, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `boolean` | 是 | `BooleanJobParams` |
| `'uv.chart'` | 是 | `UvChartJobParams` |
| `bake` | 是 | `BakeJobParams` |
| `'solve.sparse'` | 是 | `SolveSparseParams` |
| `'uv.unwrap'` | 是 | `UvUnwrapJobParams` |
| `'uv.pack'` | 是 | `UvPackJobParams` |
| `'uv.straighten'` | 是 | `UvStraightenJobParams` |
| `region` | 是 | `RegionJobParams` |
| `subdivide` | 是 | `SubdivideJobParams` |
| `voxel` | 是 | `VoxelJobParams` |
| `remesh` | 是 | `RemeshJobParams` |
| `'skin.bind'` | 是 | `SkinBindJobParams` |

### ComputeJobProvenance

- **类型**: `interface`
- **签名**: `interface ComputeJobProvenance { boolean; region; subdivide; 'solve.sparse'; 'uv.unwrap'; 'uv.pack'; 'uv.straighten'; voxel, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `boolean` | 是 | `readonly FaceProvenance[]` |
| `region` | 是 | `readonly EdgeProvenance[]` |
| `subdivide` | 是 | `readonly SourceFaceProvenance[]` |
| `'solve.sparse'` | 是 | `null` |
| `'uv.unwrap'` | 是 | `UvIslandProvenance` |
| `'uv.pack'` | 是 | `UvPackProvenance` |
| `'uv.straighten'` | 是 | `UvStraightenProvenance` |
| `voxel` | 是 | `readonly SourceFaceProvenance[]` |
| `remesh` | 是 | `readonly SourceFaceProvenance[]` |
| `'skin.bind'` | 是 | `null` |
| `'uv.chart'` | 是 | `UvChartProvenance` |
| `bake` | 是 | `BakeProvenance` |

### ComputeJobReport

- **类型**: `interface`
- **签名**: `interface ComputeJobReport { backend; backendIdentity; quality; cacheKey; metrics }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `backend` | 是 | `ComputeBackendName` |
| `backendIdentity` | 是 | `string` |
| `quality` | 是 | `ComputeQuality` |
| `cacheKey` | 是 | `string` |
| `metrics` | 是 | `Readonly<Record<string, number>>` |

### ComputeJobRequest

- **类型**: `interface`
- **签名**: `interface ComputeJobRequest { kind; inputs; params }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `K` |
| `inputs` | 是 | `readonly Uint8Array[]` |
| `params` | 是 | `ComputeJobParams[K]` |

### ComputeJobResult

- **类型**: `interface`
- **签名**: `interface ComputeJobResult { report }`
- **说明**: Status `failed` is the error branch of the Result (a `ModelingError` whose detail carries the backend); `ok` and `partial` carry outputs.

| 成员 | 必填 | 类型 |
|---|---|---|
| `report` | 是 | `ComputeJobReport` |

### ComputeLocation

- **类型**: `interface`
- **签名**: `interface ComputeLocation { reason; position; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `ComputeLocationReason` |
| `position` | 是 | `Tuple3` |
| `detail` | 否 | `Readonly<Record<string, unknown>>` |

### ComputeLocationReason

- **类型**: `type`
- **签名**: `type ComputeLocationReason = | 'open-edge' | 'non-manifold-edge' | 'unmapped-face' | 'volume' | 'merge' | 'unreached'`
- **说明**: Why part of a `partial` result is wrong, and where.

### ComputeOptions

- **类型**: `interface`
- **签名**: `interface ComputeOptions { policy?; native?; signal?; budget?; cache? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `policy` | 否 | `ComputePolicy` |
| `native` | 否 | `ComputeBackend` |
| `signal` | 否 | `{ readonly aborted: boolean }` |
| `budget` | 否 | `number` |
| `cache` | 否 | `ByteCache` |

### ComputePolicy

- **类型**: `type`
- **签名**: `type ComputePolicy = 'auto' | 'ts' | 'native'`

### ComputeQuality

- **类型**: `type`
- **签名**: `type ComputeQuality = 'baseline' | 'production'`

### ConeOptions

- **类型**: `type`
- **签名**: `type ConeOptions = { readonly radius: number; readonly height: number; readonly heightSegments?: number; readonly openEnded?: boolean; readonly center?: Tuple3; } & MetricUv & SegmentsOrTolerance<{ r…`

### ConnectivityOptions

- **类型**: `interface`
- **签名**: `interface ConnectivityOptions { gap?; hardware?; roots? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gap` | 否 | `number` |
| `hardware` | 否 | `(part: string, faces: readonly number[]) => boolean` |
| `roots` | 否 | `readonly string[]` |

### ConnectivityPose

- **类型**: `interface`
- **签名**: `interface ConnectivityPose { index; floating; detached; unlinked }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `index` | 是 | `number` |
| `floating` | 是 | `readonly FloatingPart[]` |
| `detached` | 是 | `readonly (readonly string[])[]` |
| `unlinked` | 是 | `readonly string[]` |

### ConnectivityReport

- **类型**: `interface`
- **签名**: `interface ConnectivityReport { attached; gap; roots; poses; floating }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `attached` | 是 | `boolean` |
| `gap` | 是 | `number` |
| `roots` | 是 | `readonly string[]` |
| `poses` | 是 | `readonly ConnectivityPose[]` |
| `floating` | 是 | `readonly string[]` |

### ConstraintLevel

- **类型**: `type`
- **签名**: `type ConstraintLevel = 'free' | 'slide' | 'pin'`
- **说明**: Design 5.6 constraint level of one feature class: change freely, slide along it, or pin it.

### CornerChannelName

- **类型**: `type`
- **签名**: `type CornerChannelName = | 'uv0' | 'uv1' | 'uv2' | 'uv3' | 'uv4' | 'uv5' | 'uv6' | 'uv7' | 'color' | 'domain'`
- **说明**: Corner channels share one closed vocabulary that maps onto runtime vertex slots.

### CornerChannelView

- **类型**: `interface`
- **签名**: `interface CornerChannelView { dim; values; set }`
- **说明**: Zero-copy view of one per-corner attribute channel (uv0..uv7 / color).

| 成员 | 必填 | 类型 |
|---|---|---|
| `dim` | 是 | `number` |
| `values` | 是 | `Float32Array` |
| `set` | 是 | `Uint8Array` |

### CoverageReference

- **类型**: `interface`
- **签名**: `interface CoverageReference { surface; tolerance; spacing? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `Model \| Uint8Array` |
| `tolerance` | 是 | `number` |
| `spacing` | 否 | `number` |

### CoverageReport

- **类型**: `interface`
- **签名**: `interface CoverageReport { tolerance; spacing; samples; area; interior; covered; uncovered; excluded }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 是 | `number` |
| `spacing` | 是 | `number` |
| `samples` | 是 | `number` |
| `area` | 是 | `number` |
| `interior` | 是 | `{ readonly p50: number; readonly p95: number; readonly max: number }` |
| `covered` | 是 | `CoveredDistances & { readonly parts: readonly (CoveredDistances & { readonly part: string \| null })…` |
| `uncovered` | 是 | `number` |
| `excluded` | 是 | `readonly { readonly reason: DesignedBoundary; readonly row?: string; readonly area: number; readonl…` |

### CrossPart

- **类型**: `interface`
- **签名**: `interface CrossPart { parts; designed?; gap; lengths; worst }`
- **说明**: Two parts whose chains face each other (sampled partners within `radius`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `readonly [string, string]` |
| `designed` | 否 | `'shut-line' \| 'clearance'` |
| `gap` | 是 | `{ readonly min: number; readonly median: number; readonly max: number }` |
| `lengths` | 是 | `readonly [number, number]` |
| `worst` | 是 | `Tuple3` |

### CurveDeformOptions

- **类型**: `interface`
- **签名**: `interface CurveDeformOptions { path; axis; origin?; frame?; up?; stretch? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `PathInput` |
| `axis` | 是 | `Axis` |
| `origin` | 否 | `Tuple3` |
| `frame` | 否 | `FrameMode` |
| `up` | 否 | `Tuple3` |
| `stretch` | 否 | `boolean` |

### CutPlane

- **类型**: `interface`
- **签名**: `interface CutPlane { point; normal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 是 | `Tuple3` |
| `normal` | 是 | `Tuple3` |

### CutPlaneKeepBoth

- **类型**: `type`
- **签名**: `type CutPlaneKeepBoth = CutPlane & { readonly keep: 'both'; readonly label?: string; readonly fillHoles?: never; readonly tag?: never; readonly material?: never; }`
- **说明**: Plane cut options discriminated by `keep`: - `keep: 'both'` splits crossed faces along the plane without removing either side or capping.

### CutPlaneKeepSide

- **类型**: `type`
- **签名**: `type CutPlaneKeepSide = CutPlane & { readonly keep: 'positive' | 'negative'; readonly fillHoles?: boolean; readonly label?: string; readonly tag?: string; readonly material?: string; }`

### CutPlaneOptions

- **类型**: `type`
- **签名**: `type CutPlaneOptions = CutPlaneKeepBoth | CutPlaneKeepSide`

### CylinderOptions

- **类型**: `type`
- **签名**: `type CylinderOptions = { readonly radiusTop: number; readonly radiusBottom: number; readonly height: number; readonly heightSegments?: number; readonly openEnded?: boolean; readonly center?: Tuple3; …`

### DeformBounds

- **类型**: `interface`
- **签名**: `interface DeformBounds { min; max }`
- **说明**: Axis-aligned box `{ min, max }` in meters.

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `Tuple3` |
| `max` | 是 | `Tuple3` |

### DeformSolverOptions

- **类型**: `interface`
- **签名**: `interface DeformSolverOptions { tolerance?; maxIterations?; compute?; budget? }`
- **说明**: The linear solves (solve.sparse jobs) of an assembled deformer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `maxIterations` | 否 | `number` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### DesignedBoundary

- **类型**: `type`
- **签名**: `type DesignedBoundary = 'trim' | 'shut-line' | 'clearance' | 'open'`
- **说明**: What declares an open boundary: a trim or opening loop, a DTS shut line (gap row) or clearance row between two parts, or the `open` selector.

### DesignedContact

- **类型**: `interface`
- **签名**: `interface DesignedContact { parts; kind?; tolerance?; gap? }`
- **说明**: A pair of parts designed to touch or nearly touch, exempt from the clearance check.

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `readonly [string, string]` |
| `kind` | 否 | `'seat' \| 'fit'` |
| `tolerance` | 否 | `number` |
| `gap` | 否 | `readonly [number, number]` |

### Domain

- **类型**: `type`
- **签名**: `type Domain = 'face' | 'edge' | 'vert'`

### DomainAttachmentMatch

- **类型**: `interface`
- **签名**: `interface DomainAttachmentMatch { point; normal; triangle; patchId; role?; barycentric }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 是 | `Tuple3` |
| `normal` | 是 | `Tuple3` |
| `triangle` | 是 | `number` |
| `patchId` | 是 | `number` |
| `role` | 否 | `string` |
| `barycentric` | 是 | `readonly [number, number, number]` |

### DomainRegion

- **类型**: `type`
- **签名**: `type DomainRegion = ( | { readonly uv: RegionInput } | { readonly view: OrthoView; readonly region: RegionInput } ) & { readonly ring?: number; }`
- **说明**: A region of a patch's parameter domain: `uv` in normalized domain coordinates ([0, 1] x [0, 1] covers the patch), or `view`: an outline in that orthographic view (view meters) projected along the view

### EdgeAttributeChanges

- **类型**: `interface`
- **签名**: `interface EdgeAttributeChanges { sharp?; crease?; seam? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sharp` | 否 | `boolean` |
| `crease` | 否 | `number` |
| `seam` | 否 | `boolean` |

### EdgeProvenance

- **类型**: `interface`
- **签名**: `interface EdgeProvenance { operand; ring; edge }`
- **说明**: Per output ring (shapes in order, outline first): for each edge the input operand, the ring of that operand (outlines and holes in input order) and its edge, or -1 for edges an offset join or cap crea

| 成员 | 必填 | 类型 |
|---|---|---|
| `operand` | 是 | `Uint8Array` |
| `ring` | 是 | `Int32Array` |
| `edge` | 是 | `Int32Array` |

### EdgeSelector

- **类型**: `type`
- **签名**: `type EdgeSelector = Selector<'edge'>`

### EditMeshSoaViews

- **类型**: `interface`
- **签名**: `interface EditMeshSoaViews { memoryGeneration; vertexHighWater; halfHighWater; faceHighWater; tagWords; pos; vGen; hVert, … (+12) }`
- **说明**: Zero-copy SoA views over the editable half-edge mesh.

| 成员 | 必填 | 类型 |
|---|---|---|
| `memoryGeneration` | 是 | `number` |
| `vertexHighWater` | 是 | `number` |
| `halfHighWater` | 是 | `number` |
| `faceHighWater` | 是 | `number` |
| `tagWords` | 是 | `number` |
| `pos` | 是 | `Float64Array` |
| `vGen` | 是 | `Uint32Array` |
| `hVert` | 是 | `Int32Array` |
| `hNext` | 是 | `Int32Array` |
| `hPrev` | 是 | `Int32Array` |
| `hFace` | 是 | `Int32Array` |
| `eFlags` | 是 | `Uint8Array` |
| `fHalf` | 是 | `Int32Array` |
| `fLen` | 是 | `Int32Array` |
| `fGen` | 是 | `Uint32Array` |
| `fMaterial` | 是 | `Int32Array` |
| `fLabel` | 是 | `Int32Array` |
| `fRole` | 是 | `Int32Array` |
| `fFlags` | 是 | `Uint8Array` |
| `fTags` | 是 | `Uint32Array` |

### EditMeshStore

- **类型**: `interface`
- **签名**: `interface EditMeshStore { backend; topologyStamp; shapeStamp; vertexCount; faceCount; edgeCount; views; channelViews, … (+18) }`
- **说明**: Unified storage abstraction for editable half-edge meshes.

| 成员 | 必填 | 类型 |
|---|---|---|
| `backend` | 是 | `'rust' \| 'ts'` |
| `topologyStamp` | 是 | `number` |
| `shapeStamp` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `faceCount` | 是 | `number` |
| `edgeCount` | 是 | `number` |
| `views` | 是 | `() => EditMeshSoaViews` |
| `channelViews` | 是 | `(name: CornerChannelName) => CornerChannelView \| undefined` |
| `bumpShapeStamp` | 是 | `() => void` |
| `addVertex` | 是 | `(x: number, y: number, z: number) => number` |
| `removeVertex` | 是 | `(v: number) => void` |
| `setPosition` | 是 | `(v: number, x: number, y: number, z: number) => void` |
| `addFace` | 是 | `(loop: readonly number[], material?: number) => Result<number, ModelingError>` |
| `removeFace` | 是 | `(f: number) => void` |
| `findHalf` | 是 | `(a: number, b: number) => number` |
| `ensureChannel` | 是 | `(name: CornerChannelName) => void` |
| `deleteChannel` | 是 | `(name: CornerChannelName) => void` |
| `setCorner` | 是 | `(name: CornerChannelName, h: number, value: ArrayLike<number>) => void` |
| `internTag` | 是 | `(name: string, create: boolean) => number` |
| `internLabel` | 是 | `(name: string) => number` |
| `internRole` | 是 | `(name: string) => number` |
| `internMaterial` | 是 | `(name: string) => number` |
| `takeSnapshot` | 是 | `() => MeshSnapshotToken` |
| `restoreSnapshot` | 是 | `(token: MeshSnapshotToken) => void` |
| `releaseSnapshot` | 是 | `(token: MeshSnapshotToken) => void` |
| `dispose` | 是 | `() => void` |

### ExportOptions

- **类型**: `interface`
- **签名**: `interface ExportOptions { normals?; checkTopology?; surface?; attributeStorage?; surfaces?; domain? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `normals` | 否 | `NormalMode` |
| `checkTopology` | 否 | `boolean` |
| `surface` | 否 | `SurfaceContract` |
| `attributeStorage` | 否 | `'interleaved'` |
| `surfaces` | 否 | `readonly { readonly name: string; readonly surface: NurbsSurface }[]` |
| `domain` | 否 | `CornerChannelName` |

### ExportReport

- **类型**: `interface`
- **签名**: `interface ExportReport { faces; triangles; gpuVertices; materialSlots; aabb; slivers; topology?; exactNormals?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `number` |
| `triangles` | 是 | `number` |
| `gpuVertices` | 是 | `number` |
| `materialSlots` | 是 | `readonly string[]` |
| `aabb` | 是 | `readonly [number, number, number, number, number, number]` |
| `slivers` | 是 | `number` |
| `topology` | 否 | `ExportTopology` |
| `exactNormals` | 否 | `readonly [number, number]` |
| `normalDomain` | 否 | `CornerChannelName` |
| `diagnostics` | 否 | `readonly OpDiagnostic[]` |

### ExportResult

- **类型**: `interface`
- **签名**: `interface ExportResult { mesh; report; sidecar }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mesh` | 是 | `MeshAsset` |
| `report` | 是 | `ExportReport` |
| `sidecar` | 是 | `ExportSidecar` |

### ExportSidecar

- **类型**: `interface`
- **签名**: `interface ExportSidecar { vertexCorner; triangleFace; triangleEdge; faceLabel; faceRole; faceFlags; faceTags; tagWords, … (+6) }`
- **说明**: Author attributes of an export beside its GPU buffers (BK47): the provenance maps from render elements to the compacted source mesh, and that mesh's per-face and per-edge tables, so consumers re-attac

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexCorner` | 是 | `Int32Array` |
| `triangleFace` | 是 | `Int32Array` |
| `triangleEdge` | 是 | `Int32Array` |
| `faceLabel` | 是 | `Int32Array` |
| `faceRole` | 是 | `Int32Array` |
| `faceFlags` | 是 | `Uint8Array` |
| `faceTags` | 是 | `Uint32Array` |
| `tagWords` | 是 | `number` |
| `edgeFlags` | 是 | `Uint8Array` |
| `tagNames` | 是 | `readonly string[]` |
| `labelNames` | 是 | `readonly string[]` |
| `roleNames` | 是 | `readonly string[]` |
| `vertexDomain` | 否 | `Float32Array` |
| `cornerDomain` | 否 | `Float32Array` |

### ExportTopology

- **类型**: `interface`
- **签名**: `interface ExportTopology { freeEdges; nonManifoldEdges; components }`
- **说明**: Edge and shell counts of a mesh after welding positions at distance 0.

| 成员 | 必填 | 类型 |
|---|---|---|
| `freeEdges` | 是 | `number` |
| `nonManifoldEdges` | 是 | `number` |
| `components` | 是 | `number` |

### ExtrudePolygonOptions

- **类型**: `interface`
- **签名**: `interface ExtrudePolygonOptions { points; holes?; depth; steps? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `readonly Point2[]` |
| `holes` | 否 | `readonly (readonly Point2[])[]` |
| `depth` | 是 | `number` |
| `steps` | 否 | `number` |

### FaceAttributeChanges

- **类型**: `interface`
- **签名**: `interface FaceAttributeChanges { tag?; material?; color?; role?; float?; bakeGroups? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tag` | 否 | `string \| readonly string[]` |
| `material` | 否 | `string` |
| `color` | 否 | `readonly number[]` |
| `role` | 否 | `PartRole` |
| `float` | 否 | `boolean` |
| `bakeGroups` | 否 | `BakeGroupsOptions` |

### FaceProvenance

- **类型**: `interface`
- **签名**: `interface FaceProvenance { operand; face; triangle }`
- **说明**: Per output face (in the output's FXEM face order): the input operand, the face of that operand's FXEM and the triangle of the face's canonical triangulation (`jobTriangles`) the output face lies in.

| 成员 | 必填 | 类型 |
|---|---|---|
| `operand` | 是 | `Uint8Array` |
| `face` | 是 | `Int32Array` |
| `triangle` | 是 | `Int32Array` |

### FaceSelector

- **类型**: `type`
- **签名**: `type FaceSelector = Selector<'face'>`

### Falloff

- **类型**: `interface`
- **签名**: `interface Falloff { radius; curve?; distance? }`
- **说明**: Soft selection: selected vertices have weight 1; other vertices closer than `radius` to a selected vertex get `curve(1 - d / radius)`, all others 0.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `curve` | 否 | `FalloffCurve` |
| `distance` | 否 | `FalloffDistance` |

### FalloffCurve

- **类型**: `type`
- **签名**: `type FalloffCurve = 'smooth' | 'linear' | 'sharp' | 'constant'`
- **说明**: Weight profile over the normalized distance `x = 1 - d / radius`.

### FalloffDistance

- **类型**: `type`
- **签名**: `type FalloffDistance = 'euclidean' | 'connected'`
- **说明**: `euclidean`: straight-line distance; `connected`: shortest path along edges (surface-geodesic).

### FeatureLine

- **类型**: `interface`
- **签名**: `interface FeatureLine { name; curve; continuity?; inflections? }`
- **说明**: A styling feature line.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `curve` | 是 | `NurbsCurve` |
| `continuity` | 否 | `Continuity` |
| `inflections` | 否 | `readonly (readonly [number, number])[]` |

### FinishOptions

- **类型**: `interface`
- **签名**: `interface FinishOptions { key }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |

### FitCheck

- **类型**: `interface`
- **签名**: `interface FitCheck { parts; gap; min; max; at?; pass }`
- **说明**: A fit's declared band against the closest distance measured (at one pose, or along a path).

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `readonly [string, string]` |
| `gap` | 是 | `readonly [number, number]` |
| `min` | 是 | `number` |
| `max` | 是 | `number` |
| `at` | 否 | `number` |
| `pass` | 是 | `boolean` |

### FloatingPart

- **类型**: `interface`
- **签名**: `interface FloatingPart { faces?; part; joint; nearest? }`
- **说明**: A part not connected to the root through touching kinematic neighbours.

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 否 | `readonly number[]` |
| `part` | 是 | `string` |
| `joint` | 是 | `string` |
| `nearest` | 否 | `{ readonly part: string; readonly distance: number }` |

### Flow

- **类型**: `type`
- **签名**: `type Flow = | { readonly along: Tuple3 } | { readonly around: { readonly axis: Tuple3; readonly center: Tuple3 } } | { readonly from: Tuple3 } | { readonly curve: readonly Tuple3[] }`
- **说明**: The direction a remesh's long edges follow on a surface: a fixed direction (`along`), circles about an axis (`around`), rays from a point (`from`) or the tangent of the nearest point of a polyline (`c

### FlowGuide

- **类型**: `interface`
- **签名**: `interface FlowGuide { faces?; flow; anisotropy?; border? }`
- **说明**: A flow over the faces `faces` selects (every face without it); the first guide covering a face wins.

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 否 | `FaceSelector` |
| `flow` | 是 | `Flow` |
| `anisotropy` | 否 | `number` |
| `border` | 否 | `{ readonly crossing: number }` |

### Frame

- **类型**: `interface`
- **签名**: `interface Frame { point; tangent; x; y; s; turn; miterAxis; miter, … (+1) }`
- **说明**: A cross-section frame at one path station; `x`, `y` and `tangent` are right-handed (`x = y x tangent`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 是 | `Tuple3` |
| `tangent` | 是 | `Tuple3` |
| `x` | 是 | `Tuple3` |
| `y` | 是 | `Tuple3` |
| `s` | 是 | `number` |
| `turn` | 是 | `number` |
| `miterAxis` | 是 | `Tuple3` |
| `miter` | 是 | `number` |
| `corner` | 否 | `boolean` |

### FrameAtOptions

- **类型**: `interface`
- **签名**: `interface FrameAtOptions { side? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `side` | 否 | `'in' \| 'out'` |

### FrameMode

- **类型**: `type`
- **签名**: `type FrameMode = 'rmf' | 'up'`

### FromPatchOptions

- **类型**: `interface`
- **签名**: `interface FromPatchOptions { channel?; mode; zone?; period? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `channel` | 否 | `UvChannel` |
| `mode` | 是 | `PatchUvMode` |
| `zone` | 否 | `readonly [number, number]` |
| `period` | 否 | `number` |

### HandleRotation

- **类型**: `interface`
- **签名**: `interface HandleRotation { axis; angle; origin? }`
- **说明**: A rotation about `axis` through `origin` (default: the handle's centroid).

| 成员 | 必填 | 类型 |
|---|---|---|
| `axis` | 是 | `Tuple3` |
| `angle` | 是 | `number` |
| `origin` | 否 | `Tuple3` |

### HitRule

- **类型**: `type`
- **签名**: `type HitRule = 'all' | 'centroid' | 'any'`
- **说明**: Which face vertices decide a geometric predicate.

### HoleCutOptions

- **类型**: `type`
- **签名**: `type HoleCutOptions = HoleShape & { readonly depth: number | 'through'; readonly centers: readonly Point2[]; readonly label?: string; readonly tag?: string; readonly material?: string; } & ( | { read…`

### HoleKind

- **类型**: `type`
- **签名**: `type HoleKind = 'simple' | 'counterbore' | 'countersink' | 'tapped'`

### ImplicitSmoothOptions

- **类型**: `interface`
- **签名**: `interface ImplicitSmoothOptions { lambda; iterations?; pin?; preserveVolume?; solver? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lambda` | 是 | `number` |
| `iterations` | 否 | `number` |
| `pin` | 否 | `PinRule \| readonly PinRule[]` |
| `preserveVolume` | 否 | `boolean` |
| `solver` | 否 | `DeformSolverOptions` |

### Inclusion

- **类型**: `type`
- **签名**: `type Inclusion = 'touching' | 'contained'`
- **说明**: Face, edge or vertex rule used by inclusion conversions.

### InterferenceBasis

- **类型**: `type`
- **签名**: `type InterferenceBasis = 'depth' | 'reach'`
- **说明**: What decided a pair's `depth`: the surface penetration of two closed parts (`depth`), or, when either part has an open edge, the local `reach` of the crossing triangles (`reach`).

### InterferenceOptions

- **类型**: `interface`
- **签名**: `interface InterferenceOptions { tolerance?; contacts? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `contacts` | 否 | `readonly DesignedContact[]` |

### InterferencePair

- **类型**: `interface`
- **签名**: `interface InterferencePair { parts; status; reason; basis; depth; reach; triangles; faces, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `readonly [string, string]` |
| `status` | 是 | `InterferenceStatus` |
| `reason` | 是 | `InterferenceReason` |
| `basis` | 是 | `InterferenceBasis` |
| `depth` | 是 | `number` |
| `reach` | 是 | `number` |
| `triangles` | 是 | `number` |
| `faces` | 是 | `readonly [readonly number[], readonly number[]]` |
| `at` | 是 | `Tuple3` |
| `suggestedMove` | 否 | `Tuple3` |

### InterferenceReason

- **类型**: `type`
- **签名**: `type InterferenceReason = 'penetration' | 'contained' | 'contact' | 'through'`
- **说明**: `through`: closed parts slicing through each other, each with an edge that enters one face of the other and leaves the opposite face (depth stops at half the thinner part's thickness there, so no tole

### InterferenceReport

- **类型**: `interface`
- **签名**: `interface InterferenceReport { pass; confirmed; candidates; designed; tested; pairs; clamped; fits? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `confirmed` | 是 | `number` |
| `candidates` | 是 | `number` |
| `designed` | 是 | `number` |
| `tested` | 是 | `number` |
| `pairs` | 是 | `readonly InterferencePair[]` |
| `clamped` | 是 | `readonly Clamp[]` |
| `fits` | 否 | `readonly FitCheck[]` |

### InterferenceStatus

- **类型**: `type`
- **签名**: `type InterferenceStatus = 'confirmed' | 'candidate' | 'designed'`
- **说明**: `confirmed`: the parts penetrate deeper than the tolerance, one lies inside the other, or closed parts pass through each other (reason `through`, whatever the tolerance); `candidate`: they touch withi

### Issue

- **类型**: `interface`
- **签名**: `interface Issue { code; severity; detail }`
- **说明**: One finding of a check report (validate, edge flow, surface quality, layout, pose, motion): its code from the report's closed union, its severity and the measured facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `C` |
| `severity` | 是 | `Severity` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### JointEffort

- **类型**: `interface`
- **签名**: `interface JointEffort { joint; axis?; kind; effort; rating?; atStop?; exceeded }`
- **说明**: The effort one joint coordinate holds against gravity at a pose.

| 成员 | 必填 | 类型 |
|---|---|---|
| `joint` | 是 | `string` |
| `axis` | 否 | `Axis` |
| `kind` | 是 | `'revolute' \| 'prismatic' \| 'spherical'` |
| `effort` | 是 | `number` |
| `rating` | 否 | `number` |
| `atStop` | 否 | `'min' \| 'max'` |
| `exceeded` | 是 | `boolean` |

### JointKind

- **类型**: `type`
- **签名**: `type JointKind = 'fixed' | 'revolute' | 'prismatic' | 'spherical'`
- **说明**: `fixed` has no value; `revolute` turns about `axis` (degrees); `prismatic` slides along `axis` (meters); `spherical` turns by `Angles`.

### JointPose

- **类型**: `interface`
- **签名**: `interface JointPose { name; value; world }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `value` | 是 | `JointValue \| null` |
| `world` | 是 | `Affine` |

### JointSpec

- **类型**: `interface`
- **签名**: `interface JointSpec { name; parent; position; rotation?; kind?; axis?; limits?; stops?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `parent` | 是 | `string \| null` |
| `position` | 是 | `Tuple3` |
| `rotation` | 否 | `Angles` |
| `kind` | 否 | `JointKind` |
| `axis` | 否 | `Axis \| Tuple3` |
| `limits` | 否 | `Range \| Readonly<Partial<Record<Axis, Range>>>` |
| `stops` | 否 | `{ readonly min?: JointStop; readonly max?: JointStop }` |
| `mimic` | 否 | `{ readonly joint: string; readonly ratio: number; readonly offset?: number }` |

### JointStop

- **类型**: `interface`
- **签名**: `interface JointStop { stop; against? }`
- **说明**: A hard stop: the part a joint's end lands on, and the moving part that lands on it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `stop` | 是 | `string` |
| `against` | 否 | `string` |

### JointValue

- **类型**: `type`
- **签名**: `type JointValue = number | Angles`
- **说明**: A number for revolute and prismatic joints, `Angles` for spherical joints.

### JournalEntry

- **类型**: `interface`
- **签名**: `interface JournalEntry { args; topologyStamp; durationMs; source?; selectors?; selectorsTruncated? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `args` | 是 | `unknown` |
| `topologyStamp` | 是 | `readonly [number, number]` |
| `durationMs` | 是 | `number` |
| `source` | 否 | `SourceSite` |
| `selectors` | 否 | `readonly SelectorUse[]` |
| `selectorsTruncated` | 否 | `true` |

### KnifeOptions

- **类型**: `interface`
- **签名**: `interface KnifeOptions { points; direction?; closed?; through?; snap?; sharp?; seam? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `readonly Tuple3[]` |
| `direction` | 否 | `Tuple3` |
| `closed` | 否 | `boolean` |
| `through` | 否 | `boolean` |
| `snap` | 否 | `number` |
| `sharp` | 否 | `boolean` |
| `seam` | 否 | `boolean` |

### LatticeOptions

- **类型**: `interface`
- **签名**: `interface LatticeOptions { resolution; bounds?; offsets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `readonly [number, number, number]` |
| `bounds` | 否 | `DeformBounds` |
| `offsets` | 是 | `readonly { readonly index: readonly [number, number, number]; readonly offset: Tuple3; }[]` |

### LayerOptions

- **类型**: `interface`
- **签名**: `interface LayerOptions { offset; thickness?; rim?; conform?; clamp?; taper? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `thickness` | 否 | `number` |
| `rim` | 否 | `'closed' \| 'open'` |
| `conform` | 否 | `boolean` |
| `clamp` | 否 | `boolean` |
| `taper` | 否 | `number` |

### LightmapOptions

- **类型**: `interface`
- **签名**: `interface LightmapOptions { resolution; padding?; from?; pack? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `number` |
| `padding` | 否 | `PackOptions['padding']` |
| `from` | 否 | `'uv0'` |
| `pack` | 否 | `Pick<PackOptions, 'method' \| 'rotate' \| 'snap'>` |

### LimitKind

- **类型**: `type`
- **签名**: `type LimitKind = 'smooth' | 'crease' | 'corner'`
- **说明**: Limit class of a vertex under the Catmull-Clark rules `subdivide` applies, after every half-sharp crease has decayed: `smooth` has no infinite crease edge, `crease` two (a cubic B-spline curve along t

### LimitMode

- **类型**: `type`
- **签名**: `type LimitMode = 'clamp' | 'reject'`
- **说明**: `clamp` (default) applies the nearest limit and reports it; `reject` fails instead.

### LimitOptions

- **类型**: `interface`
- **签名**: `interface LimitOptions { vertices?; boundary?; budget?; creaseSharpness? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertices` | 否 | `readonly number[]` |
| `boundary` | 否 | `SubdivisionBoundary` |
| `budget` | 否 | `number` |
| `creaseSharpness` | 否 | `number` |

### LimitSurface

- **类型**: `interface`
- **签名**: `interface LimitSurface { vertices; position; normal; kind; valence }`
- **说明**: Limit positions and normals of a Catmull-Clark cage, parallel arrays in ascending vertex id order.

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertices` | 是 | `Int32Array` |
| `position` | 是 | `Float64Array` |
| `normal` | 是 | `Float64Array` |
| `kind` | 是 | `readonly LimitKind[]` |
| `valence` | 是 | `Int32Array` |

### loadModelingKernel

- **类型**: `value`
- **签名**: `any`

### loadModelingKernelPoly

- **类型**: `value`
- **签名**: `any`

### LoftMatch

- **类型**: `type`
- **签名**: `type LoftMatch = 'index' | 'arclength'`

### LoftOptions

- **类型**: `interface`
- **签名**: `interface LoftOptions { profiles; closed?; caps?; match?; segments?; sharpAngle? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profiles` | 是 | `readonly (readonly Tuple3[])[]` |
| `closed` | 否 | `boolean` |
| `caps` | 否 | `boolean` |
| `match` | 否 | `LoftMatch` |
| `segments` | 否 | `number` |
| `sharpAngle` | 否 | `number` |

### LoopClosure

- **类型**: `type`
- **签名**: `type LoopClosure = 'pin' | 'ball' | 'slide'`
- **说明**: How two bodies of a rig meet where a closed loop is cut: `pin` (a revolute closure, coincident points and parallel axes), `ball` (coincident points) or `slide` (a prismatic closure: the point stays on

### LoopCutOptions

- **类型**: `interface`
- **签名**: `interface LoopCutOptions { cuts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cuts` | 是 | `number` |

### LoopSolution

- **类型**: `interface`
- **签名**: `interface LoopSolution { pose; drivers; solved; residual; iterations; conditioning; branchGap; branchRisk }`
- **说明**: A pose with its loops closed: the full pose, the driven and solved joints and the fit.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pose` | 是 | `Pose` |
| `drivers` | 是 | `readonly string[]` |
| `solved` | 是 | `readonly string[]` |
| `residual` | 是 | `number` |
| `iterations` | 是 | `number` |
| `conditioning` | 是 | `number` |
| `branchGap` | 是 | `number` |
| `branchRisk` | 是 | `boolean` |

### LoopSpec

- **类型**: `interface`
- **签名**: `interface LoopSpec { name; a; b; kind; at; axis? }`
- **说明**: One closed loop: joint `b`'s body meets joint `a`'s body at `at` (rest model space), where the tree is cut.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `a` | 是 | `string` |
| `b` | 是 | `string` |
| `kind` | 是 | `LoopClosure` |
| `at` | 是 | `Tuple3` |
| `axis` | 否 | `Axis \| Tuple3` |

### MaterialFinishOptions

- **类型**: `interface`
- **签名**: `interface MaterialFinishOptions { packageId; materials }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |
| `materials` | 是 | `Readonly<Record<string, MaterialAsset \| string>>` |

### MeshBatchRangeMapping

- **类型**: `interface`
- **签名**: `interface MeshBatchRangeMapping { part; segment?; material; preIndexRange; postIndexRange }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `part` | 是 | `string` |
| `segment` | 否 | `string` |
| `material` | 是 | `string` |
| `preIndexRange` | 是 | `readonly [number, number]` |
| `postIndexRange` | 是 | `readonly [number, number]` |

### MeshDeliveryPartInput

- **类型**: `interface`
- **签名**: `interface MeshDeliveryPartInput { part; mesh; ranges? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `part` | 是 | `string` |
| `mesh` | 是 | `MeshAsset` |
| `ranges` | 否 | `readonly Omit<MeshPartRange, 'part'>[]` |

### MeshPartRange

- **类型**: `interface`
- **签名**: `interface MeshPartRange { part; segment?; indexOffset; indexCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `part` | 是 | `string` |
| `segment` | 否 | `string` |
| `indexOffset` | 是 | `number` |
| `indexCount` | 是 | `number` |

### MeshQualityLimits

- **类型**: `interface`
- **签名**: `interface MeshQualityLimits { aspectP50; aspectP90; over6; minAngleP10; badValence; sizeRatioP95; flowP75; flowSkipped, … (+1) }`
- **说明**: Triangle tiling quality: how even, well shaped and regularly connected a triangulated region is.

| 成员 | 必填 | 类型 |
|---|---|---|
| `aspectP50` | 是 | `number` |
| `aspectP90` | 是 | `number` |
| `over6` | 是 | `number` |
| `minAngleP10` | 是 | `number` |
| `badValence` | 是 | `number` |
| `sizeRatioP95` | 是 | `number` |
| `flowP75` | 是 | `number` |
| `flowSkipped` | 是 | `number` |
| `flowBorderShare` | 是 | `number` |

### MeshQualityReport

- **类型**: `interface`
- **签名**: `interface MeshQualityReport { triangles; ngons; area; density; aspect; minAngle; valence; sizeRatio, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `triangles` | 是 | `number` |
| `ngons` | 是 | `number` |
| `area` | 是 | `number` |
| `density` | 是 | `number` |
| `aspect` | 是 | `{ readonly p50: number; readonly p90: number; readonly max: number; readonly over6: number; }` |
| `minAngle` | 是 | `{ readonly p10: number; readonly min: number }` |
| `valence` | 是 | `{ readonly interior: number; readonly bad: number; readonly byValence: Readonly<Record<string, numb…` |
| `sizeRatio` | 是 | `{ readonly p95: number; readonly max: number }` |
| `flow` | 否 | `{ readonly p50: number; readonly p75: number; readonly measured: number; readonly skipped: number; …` |
| `limits` | 是 | `Partial<MeshQualityLimits>` |
| `failed` | 是 | `readonly (keyof MeshQualityLimits)[]` |

### MeshSnapshotToken

- **类型**: `interface`
- **签名**: `interface MeshSnapshotToken { id }`
- **说明**: Opaque handle to a point-in-time mesh snapshot owned by an EditMeshStore.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |

### MobilityReport

- **类型**: `interface`
- **签名**: `interface MobilityReport { coordinates; constraints; rank; mobility; grubler; planar; idle; idleJoints, … (+3) }`
- **说明**: Degrees of freedom by formula and by the rank of the closure Jacobian.

| 成员 | 必填 | 类型 |
|---|---|---|
| `coordinates` | 是 | `number` |
| `constraints` | 是 | `number` |
| `rank` | 是 | `number` |
| `mobility` | 是 | `number` |
| `grubler` | 是 | `number` |
| `planar` | 是 | `boolean` |
| `idle` | 是 | `number` |
| `idleJoints` | 是 | `readonly string[]` |
| `overconstrained` | 是 | `boolean` |
| `redundant` | 是 | `number` |
| `actuation` | 否 | `{ readonly drivers: readonly string[]; readonly free: number; readonly underactuated: boolean; read…` |

### model

- **类型**: `function`
- **签名**: `(options?: ModelOptions) => Model`

### Model

- **类型**: `class`
- **签名**: `class Model { checkpoint(), diagnostics(), analyticSource(), readSnapshot(), select(), importMesh(), #validateSnapshotSource(), editSnapshot() }`

### ModelBoundSelection

- **类型**: `interface`
- **签名**: `interface ModelBoundSelection { kind; modelId; version; domain; ids; description }`
- **说明**: Version- and session-bound resolved selection token rejecting cross-model or stale writes.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'bound-selection'` |
| `modelId` | 是 | `number` |
| `version` | 是 | `number` |
| `domain` | 是 | `D` |
| `ids` | 是 | `readonly number[]` |
| `description` | 是 | `string` |

### ModelDiagnostics

- **类型**: `interface`
- **签名**: `interface ModelDiagnostics { inspection; validation; snapshot; checkpoints; steps; stepsTruncated; drawings; contours, … (+3) }`
- **说明**: Build-only diagnostic companion of a captured session.

| 成员 | 必填 | 类型 |
|---|---|---|
| `inspection` | 是 | `ModelInspection` |
| `validation` | 是 | `ValidationReport` |
| `snapshot` | 是 | `Uint8Array` |
| `checkpoints` | 是 | `readonly Checkpoint[]` |
| `steps` | 是 | `readonly StepSnapshot[]` |
| `stepsTruncated` | 是 | `boolean` |
| `drawings` | 是 | `readonly ResolvedDrawing[]` |
| `contours` | 是 | `readonly Contour[]` |
| `surfaces` | 是 | `readonly NamedSurface[]` |
| `featureLines` | 是 | `readonly FeatureLine[]` |
| `provenance` | 否 | `ExportSidecar` |

### ModelingError

- **类型**: `class`
- **签名**: `class ModelingError`

### ModelingErrorCode

- **类型**: `type`
- **签名**: `type ModelingErrorCode = | 'model-selection-empty' | 'model-selection-cardinality' | 'model-invalid-argument' | 'model-precondition' | 'model-degenerate' | 'model-op-no-effect' | 'model-solver-diverg…`
- **说明**: Closed failure vocabulary of the modeling kernel.

### ModelingErrorDetail

- **类型**: `interface`
- **签名**: `interface ModelingErrorDetail { site? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `site` | 否 | `ModelingSite` |

### ModelingSite

- **类型**: `interface`
- **签名**: `interface ModelingSite { op; opIndex; label? }`
- **说明**: Where an operation was requested: the label (when authored) and operation sequence.

| 成员 | 必填 | 类型 |
|---|---|---|
| `op` | 是 | `string` |
| `opIndex` | 是 | `number` |
| `label` | 否 | `string` |

### ModelInspection

- **类型**: `interface`
- **签名**: `interface ModelInspection { faces; edges; vertices; tags; labels; materials; roles; output?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `number` |
| `edges` | 是 | `number` |
| `vertices` | 是 | `number` |
| `tags` | 是 | `readonly string[]` |
| `labels` | 是 | `readonly { readonly label: string; readonly roles: Readonly<Record<string, number>>; }[]` |
| `materials` | 是 | `readonly string[]` |
| `roles` | 是 | `Readonly<Record<PartRole, number>> & { readonly float: number }` |
| `output` | 否 | `string` |
| `normals` | 否 | `NormalMode` |
| `poisoned` | 否 | `ModelingError` |
| `journal` | 是 | `readonly JournalEntry[]` |

### ModelOptions

- **类型**: `interface`
- **签名**: `interface ModelOptions { tolerance?; signal?; budget?; compute?; native?; rollbackOnInternal? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `signal` | 否 | `{ readonly aborted: boolean }` |
| `budget` | 否 | `{ readonly faces?: number; readonly work?: number }` |
| `compute` | 否 | `ComputePolicy` |
| `native` | 否 | `ComputeBackend` |
| `rollbackOnInternal` | 否 | `boolean` |

### ModelSnapshot

- **类型**: `type`
- **签名**: `type ModelSnapshot = EditMesh & { readonly modelId: number; readonly version: number; readonly requestedAttributes: readonly CornerChannelName[]; }`
- **说明**: Independent, read-only `EditMesh` projection of a `Model` session at a fixed mutation version.

### MotionReport

- **类型**: `interface`
- **签名**: `interface MotionReport { fps; frames; groups; concurrency; holds; readPoints }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fps` | 是 | `number` |
| `frames` | 是 | `number` |
| `groups` | 是 | `Readonly<Record<string, readonly (readonly [number, number])[]>>` |
| `concurrency` | 是 | `number` |
| `holds` | 是 | `readonly (readonly [number, number])[]` |
| `readPoints` | 是 | `readonly { readonly phase: string; readonly at: number; readonly held: number; }[]` |

### MotionReportOptions

- **类型**: `interface`
- **签名**: `interface MotionReportOptions { groups; main?; duration; fps?; still?; readPoints? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `groups` | 是 | `Readonly<Record<string, readonly string[]>>` |
| `main` | 否 | `readonly string[]` |
| `duration` | 是 | `number` |
| `fps` | 否 | `number` |
| `still` | 否 | `number` |
| `readPoints` | 否 | `readonly { readonly phase: string; readonly at: number }[]` |

### NamedSurface

- **类型**: `interface`
- **签名**: `interface NamedSurface { name; surface; inflections?; transition?; trims?; seams?; chord?; angle? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `surface` | 是 | `NurbsSurface` |
| `inflections` | 否 | `{ readonly u?: number; readonly v?: number }` |
| `transition` | 否 | `PatchTransition` |
| `trims` | 否 | `readonly (readonly Point2[])[]` |
| `seams` | 否 | `readonly SurfaceSeam[]` |
| `chord` | 否 | `number` |
| `angle` | 否 | `number` |

### NormalMode

- **类型**: `type`
- **签名**: `type NormalMode = NormalShading & { readonly split?: 'seams'; }`
- **说明**: Export normal mode.

### OffsetOptions

- **类型**: `type`
- **签名**: `type OffsetOptions = RegionOptions & Pick<RegionJobParams, 'join' | 'cap' | 'miterLimit' | 'arcTolerance'>`

### OpDiagnostic

- **类型**: `interface`
- **签名**: `interface OpDiagnostic { severity; message; detail? }`
- **说明**: Non-fatal fact an operation reports alongside its result.

| 成员 | 必填 | 类型 |
|---|---|---|
| `severity` | 是 | `'info' \| 'warn'` |
| `message` | 是 | `string` |
| `detail` | 否 | `Readonly<Record<string, unknown>>` |

### OpReport

- **类型**: `interface`
- **签名**: `interface OpReport { op; opIndex; label?; status; roles; faces; vertices; error?, … (+2) }`
- **说明**: What one operation call did; returned to the author and recorded in the journal.

| 成员 | 必填 | 类型 |
|---|---|---|
| `op` | 是 | `string` |
| `opIndex` | 是 | `number` |
| `label` | 否 | `string` |
| `status` | 是 | `OpStatus` |
| `roles` | 是 | `Readonly<RoleCounts>` |
| `faces` | 是 | `number` |
| `vertices` | 是 | `number` |
| `error` | 否 | `ModelingError` |
| `diagnostics` | 否 | `readonly OpDiagnostic[]` |
| `repair` | 否 | `RepairReport` |

### OpStatus

- **类型**: `type`
- **签名**: `type OpStatus = 'ok' | 'skipped' | 'failed'`

### PackOptions

- **类型**: `interface`
- **签名**: `interface PackOptions { resolution; padding; rotate?; orient?; normalize?; method?; stack?; snap?, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `number` |
| `padding` | 是 | `UvPadding` |
| `rotate` | 否 | `boolean \| { readonly step: 90 \| 45 }` |
| `orient` | 否 | `'minimal' \| 'straight' \| 'worldUp'` |
| `normalize` | 否 | `boolean` |
| `method` | 否 | `'skyline' \| 'raster'` |
| `stack` | 否 | `boolean \| 'mirrored'` |
| `snap` | 否 | `boolean` |
| `groups` | 否 | `readonly string[]` |
| `fill` | 否 | `'proportional' \| 'tight'` |
| `tiles` | 否 | `{ readonly across: number; readonly down?: number; readonly by: 'group' \| 'zone' \| 'fit'; readonly …` |
| `priority` | 否 | `Readonly<Record<string, number>>` |
| `density` | 否 | `{ readonly target?: number; readonly tolerance?: number; readonly parts?: Readonly<Record<string, n…` |
| `resolveOverlaps` | 否 | `number` |
| `with` | 否 | `readonly Model[]` |
| `channel` | 否 | `UvChannel` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### ParametricCurveOptions

- **类型**: `interface`
- **签名**: `interface ParametricCurveOptions { domain?; tolerance?; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `domain` | 否 | `readonly [number, number]` |
| `tolerance` | 否 | `number` |
| `segments` | 否 | `number` |

### ParametricSurfaceFn

- **类型**: `type`
- **签名**: `type ParametricSurfaceFn = (u: number, v: number) => ParametricSurfacePoint`

### ParametricSurfacePoint

- **类型**: `type`
- **签名**: `type ParametricSurfacePoint = Tuple3 | SurfaceSample`

### PartGroup

- **类型**: `interface`
- **签名**: `interface PartGroup { tag; group?; where? }`
- **说明**: One part of a bake group map: faces carrying `tag` (inside `where`) bake as group `group` (default: the tag).

| 成员 | 必填 | 类型 |
|---|---|---|
| `tag` | 是 | `string` |
| `group` | 否 | `string` |
| `where` | 否 | `FaceSelector` |

### PartRole

- **类型**: `type`
- **签名**: `type PartRole = 'form' | 'detail' | 'tool'`
- **说明**: What a part is for: `form` makes up the body the low keeps, `detail` (bolts, vents, recesses) is left to the bake, `tool` (cutters, blank profiles) shapes a form.

### PartVisibility

- **类型**: `interface`
- **签名**: `interface PartVisibility { part; role; faces; area; visible; views; tags }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `part` | 是 | `number` |
| `role` | 是 | `PartRole` |
| `faces` | 是 | `number` |
| `area` | 是 | `number` |
| `visible` | 是 | `number` |
| `views` | 是 | `number` |
| `tags` | 是 | `readonly string[]` |

### PatchLayoutSpec

- **类型**: `interface`
- **签名**: `interface PatchLayoutSpec { name?; patches; featureLines?; blends?; corners? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `patches` | 是 | `readonly LayoutPatch[]` |
| `featureLines` | 否 | `readonly string[]` |
| `blends` | 否 | `readonly SurfaceBlend[]` |
| `corners` | 否 | `readonly SurfaceCorner[]` |

### PatchUvMode

- **类型**: `type`
- **签名**: `type PatchUvMode = (typeof PATCH_UV_MODES)[number]`

### path

- **类型**: `const`
- **签名**: `{ polyline: (points: readonly Tuple3[], bend?: PathBend) => PathSpec; catmullRom: (points: readonly Tuple3[], segmentsOrOptions?: number | { readonly segments?: number; readonly tolerance?: number; }…`
- **说明**: Builders and shared arc-length sampler for 3D paths.

### PathBend

- **类型**: `type`
- **签名**: `type PathBend = { readonly radius: number; } & SegmentsOrTolerance<{ readonly segments?: number; }>`
- **说明**: Corner rounding of a polyline: each corner becomes a circular arc of `radius`.

### PathExtrudeOptions

- **类型**: `interface`
- **签名**: `interface PathExtrudeOptions { path; frame?; up?; scale?; twist? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `PathInput` |
| `frame` | 否 | `FrameMode` |
| `up` | 否 | `Tuple3` |
| `scale` | 否 | `number \| readonly number[]` |
| `twist` | 否 | `number \| readonly number[]` |

### PathInput

- **类型**: `type`
- **签名**: `type PathInput = PathSpec | readonly Tuple3[] | SampledPath`
- **说明**: A path input: a declarative spec, a bare point list (polyline), or an already-sampled `SampledPath`.

### PathInterpolation

- **类型**: `type`
- **签名**: `type PathInterpolation = 'linear' | 'smooth' | 'step' | 'hermite'`
- **说明**: `smooth` eases in and out of every key (zero joint velocity at keys); `hermite` passes through keys with velocity (Steffen's monotone cubic: no overshoot between keys, zero velocity only at each joint

### PathSampleOptions

- **类型**: `interface`
- **签名**: `interface PathSampleOptions { closed?; frame?; up?; rail?; tolerance? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `closed` | 否 | `boolean` |
| `frame` | 否 | `FrameMode` |
| `up` | 否 | `Tuple3` |
| `rail` | 否 | `PathInput` |
| `tolerance` | 否 | `number` |

### PathSpec

- **类型**: `type`
- **签名**: `type PathSpec = | { readonly kind: 'polyline'; readonly points: readonly Tuple3[]; readonly bend?: PathBend; } | { readonly kind: 'catmullRom'; readonly points: readonly Tuple3[]; readonly segments?:…`
- **说明**: A 3D path specification.

### PathStationsOptions

- **类型**: `type`
- **签名**: `type PathStationsOptions = | { readonly count: number; readonly start?: number; readonly end?: number; readonly side?: 'in' | 'out'; } | { readonly spacing: number; readonly start?: number; readonly …`

### PhaseClaim

- **类型**: `interface`
- **签名**: `interface PhaseClaim { phase; u; parts; unclaimed; count; volume; bounds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `string` |
| `u` | 是 | `readonly [number, number]` |
| `parts` | 是 | `readonly string[]` |
| `unclaimed` | 是 | `readonly string[]` |
| `count` | 是 | `number` |
| `volume` | 是 | `number` |
| `bounds` | 是 | `readonly [Tuple3, Tuple3] \| null` |

### PhaseClaimsCode

- **类型**: `type`
- **签名**: `type PhaseClaimsCode = 'static-conflict' | 'concurrent-conflict' | 'nothing-checked'`

### PhaseClaimsOptions

- **类型**: `interface`
- **签名**: `interface PhaseClaimsOptions { voxel; phases; contacts? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `voxel` | 是 | `number` |
| `phases` | 是 | `readonly { readonly id: string; readonly u: readonly [number, number]; readonly joints?: readonly s…` |
| `contacts` | 否 | `readonly DesignedContact[]` |

### PhaseClaimsReport

- **类型**: `interface`
- **签名**: `interface PhaseClaimsReport { voxel; claims; conflicts; pass; issues; coverage }`
- **说明**: `issues` holds one entry per conflict, plus `nothing-checked` when no part was evaluated.

| 成员 | 必填 | 类型 |
|---|---|---|
| `voxel` | 是 | `number` |
| `claims` | 是 | `readonly PhaseClaim[]` |
| `conflicts` | 是 | `readonly ClaimConflict[]` |
| `pass` | 是 | `boolean` |
| `issues` | 是 | `readonly Issue<PhaseClaimsCode>[]` |
| `coverage` | 是 | `Coverage<PhaseClaimsCode>` |

### PinRule

- **类型**: `type`
- **签名**: `type PinRule = 'boundary' | 'sharp' | Selector<'face' | 'edge' | 'vert'>`
- **说明**: Vertices a solve keeps in place: mesh-boundary vertices, vertices on sharp edges, or the vertices of a face, edge or vertex selection.

### PlaneCutOptions

- **类型**: `interface`
- **签名**: `interface PlaneCutOptions { keep; fillHoles? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `keep` | 是 | `'positive' \| 'negative'` |
| `fillHoles` | 否 | `boolean` |

### PlaneOptions

- **类型**: `interface`
- **签名**: `interface PlaneOptions { width; height; widthSegments?; heightSegments?; center? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `widthSegments` | 否 | `number` |
| `heightSegments` | 否 | `number` |
| `center` | 否 | `Tuple3` |

### Point2

- **类型**: `type`
- **签名**: `type Point2 = readonly [number, number]`
- **说明**: A 2D point: `[x, y]` for outlines, `[radius, y]` for revolve profiles.

### PolygonOptions

- **类型**: `interface`
- **签名**: `interface PolygonOptions { points }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `readonly Tuple3[]` |

### Pose

- **类型**: `type`
- **签名**: `type Pose = Readonly<Record<string, JointValue>>`
- **说明**: Joint values by name; joints left out stay at rest (0).

### PoseKey

- **类型**: `interface`
- **签名**: `interface PoseKey { u; pose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `u` | 是 | `number` |
| `pose` | 是 | `Pose` |

### PoseOptions

- **类型**: `interface`
- **签名**: `interface PoseOptions { limits? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `limits` | 否 | `LimitMode` |

### PosePath

- **类型**: `interface`
- **签名**: `interface PosePath { keys; interpolation? }`
- **说明**: A transformation path: keyed poses over u in [0, 1].

| 成员 | 必填 | 类型 |
|---|---|---|
| `keys` | 是 | `readonly PoseKey[]` |
| `interpolation` | 否 | `PathInterpolation` |

### PoseReport

- **类型**: `interface`
- **签名**: `interface PoseReport { hips?; shoulders?; counterTilt?; centroid; support; margin?; feet; silhouette, … (+3) }`
- **说明**: Objective geometric and physical measurements of a posed rig.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hips` | 否 | `number` |
| `shoulders` | 否 | `number` |
| `counterTilt` | 否 | `number` |
| `centroid` | 是 | `Tuple3` |
| `support` | 是 | `readonly Point2[]` |
| `margin` | 否 | `number` |
| `feet` | 是 | `readonly { readonly part: string; readonly gap: number; readonly grounded: boolean; }[]` |
| `silhouette` | 是 | `{ readonly fill: number; readonly width: number; readonly height: number; readonly negativeSpace: n…` |
| `lineOfAction` | 是 | `{ readonly deviation: number; readonly left: number; readonly right: number; }` |
| `massless` | 是 | `readonly string[]` |
| `clamped` | 是 | `readonly Clamp[]` |

### PoseReportOptions

- **类型**: `interface`
- **签名**: `interface PoseReportOptions { front?; ground?; up?; hips?; shoulders?; feet?; contact?; density?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `front` | 否 | `Tuple3` |
| `ground` | 否 | `number` |
| `up` | 否 | `Tuple3` |
| `hips` | 否 | `readonly [string, string]` |
| `shoulders` | 否 | `readonly [string, string]` |
| `feet` | 否 | `readonly string[]` |
| `contact` | 否 | `number` |
| `density` | 否 | `number \| Readonly<Record<string, number>>` |
| `limits` | 否 | `LimitMode` |

### PoseResult

- **类型**: `interface`
- **签名**: `interface PoseResult { joints; clamped }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joints` | 是 | `readonly JointPose[]` |
| `clamped` | 是 | `readonly Clamp[]` |

### PreserveLevel

- **类型**: `type`
- **签名**: `type PreserveLevel = boolean | 'pin'`
- **说明**: How a feature class constrains simplify and remesh (design 5.6): `true` keeps its curves (vertices slide along them, curve ends stay), `'pin'` also freezes every vertex and edge on them, `false` lets 

### PreserveOptions

- **类型**: `interface`
- **签名**: `interface PreserveOptions { boundaries?; sharp?; labels?; uvSeams?; materials? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `boundaries` | 否 | `PreserveLevel` |
| `sharp` | 否 | `PreserveLevel` |
| `labels` | 否 | `PreserveLevel` |
| `uvSeams` | 否 | `PreserveLevel` |
| `materials` | 否 | `PreserveLevel` |

### ProjectionMode

- **类型**: `type`
- **签名**: `type ProjectionMode = 'box' | 'planar' | 'cylinder'`

### ProjectOptions

- **类型**: `interface`
- **签名**: `interface ProjectOptions { mode; axis?; scale; channel? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `ProjectionMode` |
| `axis` | 否 | `Axis` |
| `scale` | 是 | `number` |
| `channel` | 否 | `'uv0' \| 'uv1'` |

### QuadMetrics

- **类型**: `interface`
- **签名**: `interface QuadMetrics { quads; triangles; polygons; quadAreaRatio; planarityP99; regularValence; highValence }`
- **说明**: Quad-dominance facts of faces: quad share of the area, quad planarity p99 and vertex valence.

| 成员 | 必填 | 类型 |
|---|---|---|
| `quads` | 是 | `number` |
| `triangles` | 是 | `number` |
| `polygons` | 是 | `number` |
| `quadAreaRatio` | 是 | `number` |
| `planarityP99` | 是 | `number` |
| `regularValence` | 是 | `number` |
| `highValence` | 是 | `number` |

### QuadOptions

- **类型**: `interface`
- **签名**: `interface QuadOptions { maxAngle?; maxPlanarity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxAngle` | 否 | `number` |
| `maxPlanarity` | 否 | `number` |

### QuadricKind

- **类型**: `type`
- **签名**: `type QuadricKind = 'plane' | 'volume' | 'attribute'`
- **说明**: QEM error terms: plane quadrics, plus a volume-preserving constraint, plus a vertex-normal attribute quadric.

### Range

- **类型**: `type`
- **签名**: `type Range = readonly [number, number]`

### Region2

- **类型**: `type`
- **签名**: `type Region2 = readonly Shape2[]`
- **说明**: A region: disjoint shapes, each an outline with holes.

### region2d

- **类型**: `const`
- **签名**: `{ union: (a: RegionInput, b: RegionInput, options?: RegionOptions) => Result<RegionResult, ModelingError>; difference: (a: RegionInput, b: RegionInput, options?: RegionOptions) => Result<RegionResult…`
- **说明**: 2D regions (design 13): outlines with holes for contours, text and panel layouts.

### RegionInput

- **类型**: `type`
- **签名**: `type RegionInput = Region2 | Shape2 | readonly Point2[]`
- **说明**: A region, one shape, or one counter-clockwise outline.

### RegionJobParams

- **类型**: `interface`
- **签名**: `interface RegionJobParams { operation; tolerance; delta?; join?; cap?; miterLimit?; arcTolerance? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `RegionOperation` |
| `tolerance` | 是 | `number` |
| `delta` | 否 | `number` |
| `join` | 否 | `'round' \| 'miter' \| 'bevel'` |
| `cap` | 否 | `'round' \| 'butt' \| 'square'` |
| `miterLimit` | 否 | `number` |
| `arcTolerance` | 否 | `number` |

### RegionMode

- **类型**: `type`
- **签名**: `type RegionMode = (typeof REGION_MODES)[number]`

### RegionOperation

- **类型**: `type`
- **签名**: `type RegionOperation = 'union' | 'difference' | 'intersection' | 'xor' | 'offset' | 'stroke'`
- **说明**: 2D region operations: booleans of two regions, or offset/stroke of one.

### RegionOptions

- **类型**: `interface`
- **签名**: `interface RegionOptions { tolerance?; compute? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `compute` | 否 | `ComputeOptions` |

### RegionResult

- **类型**: `type`
- **签名**: `type RegionResult = Omit<ComputeJobResult<'region'>, 'outputs'> & { readonly region: Region2; }`
- **说明**: A region result with the job report and per-ring edge provenance.

### ReleaseFace

- **类型**: `interface`
- **签名**: `interface ReleaseFace { neighbour; gap }`
- **说明**: A face of the released part beside a neighbour, its draft against the part's motion.

| 成员 | 必填 | 类型 |
|---|---|---|
| `neighbour` | 是 | `string` |
| `gap` | 是 | `number` |

### ReleaseOptions

- **类型**: `interface`
- **签名**: `interface ReleaseOptions { u?; near?; warn? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `u` | 否 | `number` |
| `near` | 否 | `number` |
| `warn` | 否 | `number` |

### ReleaseReport

- **类型**: `interface`
- **签名**: `interface ReleaseReport { part; u; faces; critical; undercut }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `part` | 是 | `string` |
| `u` | 是 | `number` |
| `faces` | 是 | `readonly ReleaseFace[]` |
| `critical` | 是 | `readonly number[]` |
| `undercut` | 是 | `readonly number[]` |

### RemeshConstraints

- **类型**: `interface`
- **签名**: `interface RemeshConstraints { boundary; sharp; seam; material; label }`
- **说明**: Feature classes of the shared constraint generator (design 5.6 `constrain`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `boundary` | 是 | `ConstraintLevel` |
| `sharp` | 是 | `ConstraintLevel` |
| `seam` | 是 | `ConstraintLevel` |
| `material` | 是 | `ConstraintLevel` |
| `label` | 是 | `ConstraintLevel` |

### RemeshJobParams

- **类型**: `interface`
- **签名**: `interface RemeshJobParams { operation; faces; constraints; targetFaces?; maxError?; quadric?; clearance?; maxAspect?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `RemeshOperation` |
| `faces` | 是 | `readonly number[] \| 'all'` |
| `constraints` | 是 | `RemeshConstraints` |
| `targetFaces` | 否 | `number` |
| `maxError` | 否 | `number` |
| `quadric` | 否 | `QuadricKind` |
| `clearance` | 否 | `number` |
| `maxAspect` | 否 | `number` |
| `maxValence` | 否 | `number` |
| `silhouette` | 否 | `{ readonly eyes: readonly Tuple3[]; readonly weight: number }` |
| `targetEdgeLength` | 否 | `number` |
| `adaptive` | 否 | `{ readonly error: number; readonly minEdge: number }` |
| `iterations` | 否 | `number` |
| `smoothing` | 否 | `number` |
| `direction` | 否 | `RemeshDirection` |

### RemeshOperation

- **类型**: `type`
- **签名**: `type RemeshOperation = 'simplify' | 'isotropic' | 'tiling'`
- **说明**: `simplify` collapses edges by quadric error; `isotropic` splits, collapses, flips and smooths toward one edge length.

### RemeshOptions

- **类型**: `interface`
- **签名**: `interface RemeshOptions { targetEdgeLength; iterations; smoothing?; clearance?; adaptive?; direction?; preserve?; compute?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `targetEdgeLength` | 是 | `number` |
| `iterations` | 是 | `number` |
| `smoothing` | 否 | `number` |
| `clearance` | 否 | `number` |
| `adaptive` | 否 | `{ readonly error: number; readonly minEdge: number }` |
| `direction` | 否 | `{ readonly guides: readonly FlowGuide[] \| 'principal'; readonly anisotropy?: number; readonly const…` |
| `preserve` | 否 | `PreserveOptions` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### RepairReport

- **类型**: `type`
- **签名**: `type RepairReport = | (RepairBase & { readonly op: 'weld'; readonly collapsedFaces: number }) | (RepairBase & { readonly op: 'resolveTJunctions' }) | (RepairBase & { readonly op: 'weldEdgeSequence'; …`
- **说明**: What a repair operation changed; `sites[0]` is its largest departure from the input.

### RepairSite

- **类型**: `interface`
- **签名**: `interface RepairSite { at; deviation }`
- **说明**: One repair event: where it happened and how far the result departs from the input, in meters.

| 成员 | 必填 | 类型 |
|---|---|---|
| `at` | 是 | `Tuple3` |
| `deviation` | 是 | `number` |

### RevolveOptions

- **类型**: `interface`
- **签名**: `interface RevolveOptions { points; segments; angle? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `readonly Point2[]` |
| `segments` | 是 | `number` |
| `angle` | 否 | `number` |

### rig

- **类型**: `function`
- **签名**: `(source: Model, spec: RigSpec) => Rig`
- **说明**: A rig over `source` (see `Rig`).

### Rig

- **类型**: `class`
- **签名**: `class Rig { partFaces(), bindRigid(), bindAuto(), weights(), parts(), pose(), solve(), mobility() }`
- **说明**: A rig over one modeling session: the joint table plus rigid part bindings.

### RigClipSpec

- **类型**: `interface`
- **签名**: `interface RigClipSpec { name; path; duration; frameRate?; loop? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `path` | 是 | `PosePath` |
| `duration` | 是 | `number` |
| `frameRate` | 否 | `number` |
| `loop` | 否 | `boolean` |

### RigExportForm

- **类型**: `type`
- **签名**: `type RigExportForm = 'rigid' | 'skinned'`
- **说明**: `rigid` (default): one mesh per part in its joint's rest frame, parented under joint entities (no `bindAuto` regions).

### RigFinishOptions

- **类型**: `interface`
- **签名**: `interface RigFinishOptions { key; packageId; form?; normals?; path?; clips?; materials?; duration?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `packageId` | 是 | `PackageId` |
| `form` | 否 | `RigExportForm` |
| `normals` | 否 | `NormalMode` |
| `path` | 否 | `PosePath` |
| `clips` | 否 | `readonly RigClipSpec[]` |
| `materials` | 否 | `Readonly<Record<string, string>>` |
| `duration` | 否 | `number` |
| `frameRate` | 否 | `number` |

### RigPart

- **类型**: `interface`
- **签名**: `interface RigPart { name; joint; faces; closed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `joint` | 是 | `string` |
| `faces` | 是 | `number` |
| `closed` | 是 | `boolean` |

### RigSpec

- **类型**: `interface`
- **签名**: `interface RigSpec { joints; contacts?; loops? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joints` | 是 | `readonly JointSpec[]` |
| `contacts` | 否 | `readonly DesignedContact[]` |
| `loops` | 否 | `readonly LoopSpec[]` |

### RigSweepOptions

- **类型**: `interface`
- **签名**: `interface RigSweepOptions { voxel; parts?; u? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `voxel` | 是 | `number` |
| `parts` | 否 | `readonly string[]` |
| `u` | 否 | `readonly [number, number]` |

### RoleCounts

- **类型**: `type`
- **签名**: `type RoleCounts = Record<string, number>`
- **说明**: Number of faces an operation produced or moved, per role.

### SampledPath

- **类型**: `interface`
- **签名**: `interface SampledPath { kind; length; closed; tolerance; mode; up; smooth; frames, … (+3) }`
- **说明**: Reusable sampled path evaluation table holding cumulative arc length `s`, positions, tangents and orthonormal section frames `(x, y, tangent)` for shared consumption by `model().sweep` and project par

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'sampled'` |
| `length` | 是 | `number` |
| `closed` | 是 | `boolean` |
| `tolerance` | 是 | `number` |
| `mode` | 是 | `FrameMode` |
| `up` | 是 | `Tuple3` |
| `smooth` | 是 | `boolean` |
| `frames` | 是 | `readonly Frame[]` |
| `rail` | 否 | `SampledPath` |
| `frameAt` | 是 | `(distance: number, options?: FrameAtOptions) => Result<Frame, ModelingError>` |
| `stations` | 是 | `(options: PathStationsOptions) => Result<Frame[], ModelingError>` |

### ScanOptions

- **类型**: `interface`
- **签名**: `interface ScanOptions { step?; maxTravel?; refine?; clearance? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `step` | 否 | `number` |
| `maxTravel` | 否 | `number` |
| `refine` | 否 | `number` |
| `clearance` | 否 | `number` |

### ScanPair

- **类型**: `interface`
- **签名**: `interface ScanPair { parts; status; firstContact; firstConfirmed?; maxDepth; maxDepthAt; maxReach; basis, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `readonly [string, string]` |
| `status` | 是 | `ScanStatus` |
| `firstContact` | 是 | `number` |
| `firstConfirmed` | 否 | `number` |
| `maxDepth` | 是 | `number` |
| `maxDepthAt` | 是 | `number` |
| `maxReach` | 是 | `number` |
| `basis` | 是 | `InterferenceBasis` |
| `minDistance` | 否 | `number` |
| `minDistanceAt` | 否 | `number` |

### ScanReport

- **类型**: `interface`
- **签名**: `interface ScanReport { pass; step; maxTravel; clearance?; samples; evaluated; pairs; clamped, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `step` | 是 | `number` |
| `maxTravel` | 是 | `number` |
| `clearance` | 否 | `number` |
| `samples` | 是 | `readonly ScanSample[]` |
| `evaluated` | 是 | `number` |
| `pairs` | 是 | `readonly ScanPair[]` |
| `clamped` | 是 | `readonly (Clamp & { readonly u: number })[]` |
| `fits` | 否 | `readonly FitCheck[]` |

### ScanSample

- **类型**: `interface`
- **签名**: `interface ScanSample { u; confirmed; candidates; designed; clearances? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `u` | 是 | `number` |
| `confirmed` | 是 | `number` |
| `candidates` | 是 | `number` |
| `designed` | 是 | `number` |
| `clearances` | 否 | `number` |

### ScanStatus

- **类型**: `type`
- **签名**: `type ScanStatus = InterferenceStatus | 'clearance'`
- **说明**: The DMU classes along a path: `confirmed` (clash) and `candidate` (undesigned contact) as at a pose, `clearance` (closer than the threshold, never touching) and `designed`.

### SeamSource

- **类型**: `type`
- **签名**: `type SeamSource = 'marked' | 'sharp' | EdgeSelector`
- **说明**: Seam source of an unwrap: marked seams, marked seams plus sharp edges, or marked seams plus a selection.

### SeamVisibilityOptions

- **类型**: `interface`
- **签名**: `interface SeamVisibilityOptions { channel?; views?; occluders?; minHidden?; resolution? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `channel` | 否 | `CornerChannelName` |
| `views` | 否 | `number` |
| `occluders` | 否 | `readonly PartRole[]` |
| `minHidden` | 否 | `number` |
| `resolution` | 否 | `number` |

### SeamVisibilityReport

- **类型**: `interface`
- **签名**: `interface SeamVisibilityReport { views; seams; length; hiddenScore; visibleLength; chains; exposed; byIsland }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `views` | 是 | `number` |
| `seams` | 是 | `number` |
| `length` | 是 | `number` |
| `hiddenScore` | 是 | `number` |
| `visibleLength` | 是 | `number` |
| `chains` | 是 | `readonly SeamChain[]` |
| `exposed` | 是 | `number` |
| `byIsland` | 是 | `readonly SeamIslandScore[]` |

### sel

- **类型**: `const`
- **签名**: `{ edges: { all(): EdgeSelector; dihedral(compare: ">" | "<", degrees: number): EdgeSelector; meshBoundary(): EdgeSelector; parallel(axis: Axis, degrees?: number): EdgeSelector; perpendicular(axis: Ax…`
- **说明**: The `sel` namespace authors write against.

### Selector

- **类型**: `class`
- **签名**: `class Selector { isPureAst(), encode(), invalid(), evaluate(), and(), or(), minus(), not() }`
- **说明**: Selector expression.

### SelectorAst

- **类型**: `type`
- **签名**: `type SelectorAst = | { readonly op: 'all'; readonly domain: Domain } | { readonly op: 'tag'; readonly name: string } | { readonly op: 'createdBy'; readonly label: string; readonly role?: string } | {…`
- **说明**: Pure-data selector AST (serializable across JS <-> Rust/WASM without closures).

### SelectorUse

- **类型**: `interface`
- **签名**: `interface SelectorUse { text; domain; matched; assert; provenance; signature }`
- **说明**: One resolved selector argument of an operation: its text, what it matched and what it asserted.

| 成员 | 必填 | 类型 |
|---|---|---|
| `text` | 是 | `string` |
| `domain` | 是 | `Domain` |
| `matched` | 是 | `number` |
| `assert` | 是 | `Cardinality` |
| `provenance` | 是 | `readonly string[]` |
| `signature` | 是 | `string` |

### Severity

- **类型**: `type`
- **签名**: `type Severity = 'error' | 'warn' | 'info'`
- **说明**: How much a reported issue matters: `error` and `warn` fail a check, `info` records a fact.

### Shape2

- **类型**: `interface`
- **签名**: `interface Shape2 { outer; holes? }`
- **说明**: A shape: one counter-clockwise outline and clockwise holes (any input order is normalized).

| 成员 | 必填 | 类型 |
|---|---|---|
| `outer` | 是 | `readonly Point2[]` |
| `holes` | 否 | `readonly (readonly Point2[])[]` |

### ShellDirection

- **类型**: `type`
- **签名**: `type ShellDirection = 'in' | 'out' | 'both'`
- **说明**: Which side of the selected surface the wall grows to: against its normals, along them, or half each.

### ShellFlange

- **类型**: `interface`
- **签名**: `interface ShellFlange { reach; depth; radius?; round? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reach` | 是 | `number` |
| `depth` | 是 | `number` |
| `radius` | 否 | `number` |
| `round` | 否 | `number` |

### ShellOptions

- **类型**: `interface`
- **签名**: `interface ShellOptions { thickness; direction?; clamp?; flange?; taper? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `thickness` | 是 | `number` |
| `direction` | 否 | `ShellDirection` |
| `clamp` | 否 | `boolean` |
| `flange` | 否 | `ShellFlange \| readonly ShellFlange[]` |
| `taper` | 否 | `number` |

### ShrinkwrapMode

- **类型**: `type`
- **签名**: `type ShrinkwrapMode = 'nearest' | 'project'`
- **说明**: How a wrapped vertex finds its surface point.

### ShrinkwrapOptions

- **类型**: `interface`
- **签名**: `interface ShrinkwrapOptions { mode?; direction?; offset?; maxDistance?; falloff? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 否 | `ShrinkwrapMode` |
| `direction` | 否 | `Tuple3 \| 'normal'` |
| `offset` | 否 | `number` |
| `maxDistance` | 否 | `number` |
| `falloff` | 否 | `Falloff` |

### SignedAxis

- **类型**: `type`
- **签名**: `type SignedAxis = '+x' | '-x' | '+y' | '-y' | '+z' | '-z'`

### SimplifyOptions

- **类型**: `interface`
- **签名**: `interface SimplifyOptions { targetFaces?; maxError?; quadric?; clearance?; maxAspect?; maxValence?; silhouette?; preserve?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `targetFaces` | 否 | `number` |
| `maxError` | 否 | `number` |
| `quadric` | 否 | `QuadricKind` |
| `clearance` | 否 | `number` |
| `maxAspect` | 否 | `number` |
| `maxValence` | 否 | `number` |
| `silhouette` | 否 | `{ readonly views: readonly PerspectiveView[]; readonly weight: number }` |
| `preserve` | 否 | `PreserveOptions` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### sketch

- **类型**: `const`
- **签名**: `{ solve(spec: SketchSpec, options?: SketchOptions): Result<SketchSolution, ModelingError>; }`
- **说明**: Constraint sketch: named points, line and arc curves and geometric relations solve together by Levenberg-Marquardt (the rig-loop `leastSquares`), starting from the given coordinates, into the closed p

### SketchConstraint

- **类型**: `type`
- **签名**: `type SketchConstraint = | { readonly kind: 'coincident'; readonly a: string; readonly b: string } | { readonly kind: 'fix'; readonly point: string; readonly at?: Point2 } | { readonly kind: 'horizont…`
- **说明**: One geometric relation.

### SketchCurve

- **类型**: `type`
- **签名**: `type SketchCurve = | { readonly kind: 'line'; readonly a: string; readonly b: string } | { readonly kind: 'arc'; readonly center: string; readonly from: string; readonly to: string }`
- **说明**: A profile edge between named points.

### SketchOptions

- **类型**: `interface`
- **签名**: `interface SketchOptions { tolerance?; arcTolerance? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `arcTolerance` | 否 | `number` |

### SketchSolution

- **类型**: `interface`
- **签名**: `interface SketchSolution { region; points; residual; dof; free }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `Region2` |
| `points` | 是 | `Readonly<Record<string, Point2>>` |
| `residual` | 是 | `number` |
| `dof` | 是 | `number` |
| `free` | 是 | `readonly string[]` |

### SketchSpec

- **类型**: `interface`
- **签名**: `interface SketchSpec { points; curves; constraints }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `Readonly<Record<string, Point2>>` |
| `curves` | 是 | `Readonly<Record<string, SketchCurve>>` |
| `constraints` | 是 | `readonly SketchConstraint[]` |

### SkinBindJobParams

- **类型**: `interface`
- **签名**: `interface SkinBindJobParams { bones; resolution; stiffness; smoothing; smoothingStrength; maxInfluences; prune; pins? }`
- **说明**: Automatic skin weights (geodesic voxel route, then cotan smoothing and cleanup).

| 成员 | 必填 | 类型 |
|---|---|---|
| `bones` | 是 | `readonly SkinBone[]` |
| `resolution` | 是 | `number` |
| `stiffness` | 是 | `number` |
| `smoothing` | 是 | `number` |
| `smoothingStrength` | 是 | `number` |
| `maxInfluences` | 是 | `number` |
| `prune` | 是 | `number` |
| `pins` | 否 | `readonly number[]` |

### SkinBone

- **类型**: `interface`
- **签名**: `interface SkinBone { root; tips }`
- **说明**: One influence of `skin.bind`: a bone fan from its root to every child joint (or the root alone).

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `Tuple3` |
| `tips` | 是 | `readonly Tuple3[]` |

### SkinWeights

- **类型**: `interface`
- **签名**: `interface SkinWeights { part; vertices; joints; weights; status; report; locations }`
- **说明**: The automatic weights of one `bindAuto` region, from the `skin.bind` compute job.

| 成员 | 必填 | 类型 |
|---|---|---|
| `part` | 是 | `string` |
| `vertices` | 是 | `Int32Array` |
| `joints` | 是 | `Uint16Array` |
| `weights` | 是 | `Float32Array` |
| `status` | 是 | `'ok' \| 'partial'` |
| `report` | 是 | `ComputeJobReport` |
| `locations` | 是 | `readonly ComputeLocation[]` |

### SmoothOperation

- **类型**: `interface`
- **签名**: `interface SmoothOperation { implicit }`
- **说明**: `m.smooth(...)` (Taubin) with its solved variant `m.smooth.implicit(...)`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `implicit` | 是 | `(target: FaceSelector \| VertSelector \| undefined, options: ImplicitSmoothOptions) => OpReport` |

### SmoothOptions

- **类型**: `interface`
- **签名**: `interface SmoothOptions { iterations; lambda?; mu?; pin? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `iterations` | 是 | `number` |
| `lambda` | 否 | `number` |
| `mu` | 否 | `number` |
| `pin` | 否 | `{ readonly boundary?: boolean; readonly sharp?: boolean }` |

### SnapshotReadOptions

- **类型**: `interface`
- **签名**: `interface SnapshotReadOptions { attributes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `attributes` | 否 | `readonly CornerChannelName[]` |

### SoftOptions

- **类型**: `interface`
- **签名**: `interface SoftOptions { falloff?; symmetry? }`
- **说明**: Options of `translate`, `rotate` and `scale` that turn them into soft (proportional) edits.

| 成员 | 必填 | 类型 |
|---|---|---|
| `falloff` | 否 | `Falloff` |
| `symmetry` | 否 | `'x'` |

### SolveMethod

- **类型**: `type`
- **签名**: `type SolveMethod = 'cg' | 'pcg-jacobi' | 'cgls'`

### SolveSparseParams

- **类型**: `interface`
- **签名**: `interface SolveSparseParams { method; tolerance?; maxIterations?; precondition? }`
- **说明**: Sparse linear solve: `cg` / `pcg-jacobi` take a symmetric positive definite matrix, `cgls` solves min ||A x - b|| without forming A^T A.

| 成员 | 必填 | 类型 |
|---|---|---|
| `method` | 是 | `SolveMethod` |
| `tolerance` | 否 | `number` |
| `maxIterations` | 否 | `number` |
| `precondition` | 否 | `'jacobi' \| 'none'` |

### SourceFaceProvenance

- **类型**: `interface`
- **签名**: `interface SourceFaceProvenance { face }`
- **说明**: Per output face (in the output's FXEM face order): the input FXEM face it refines.

| 成员 | 必填 | 类型 |
|---|---|---|
| `face` | 是 | `Int32Array` |

### SourceSite

- **类型**: `interface`
- **签名**: `interface SourceSite { path; line; column }`
- **说明**: Author source location of a journal entry or checkpoint (captured sessions only).

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `line` | 是 | `number` |
| `column` | 是 | `number` |

### SphereOptions

- **类型**: `type`
- **签名**: `type SphereOptions = { readonly radius: number; readonly center?: Tuple3; } & MetricUv & SegmentsOrTolerance<{ readonly widthSegments: number; readonly heightSegments: number; }>`

### SpherizeOptions

- **类型**: `interface`
- **签名**: `interface SpherizeOptions { factor; center?; radii?; falloff? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `factor` | 是 | `number` |
| `center` | 否 | `Tuple3` |
| `radii` | 否 | `Tuple3` |
| `falloff` | 否 | `Falloff` |

### StepSnapshot

- **类型**: `interface`
- **签名**: `interface StepSnapshot { opIndex; snapshot }`
- **说明**: FXEM snapshot of a session right after one operation (captured step replay).

| 成员 | 必填 | 类型 |
|---|---|---|
| `opIndex` | 是 | `number` |
| `snapshot` | 是 | `Uint8Array` |

### StopCheck

- **类型**: `interface`
- **签名**: `interface StopCheck { joint; end; stop; against; value; gap; depth; travelGap, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joint` | 是 | `string` |
| `end` | 是 | `'min' \| 'max'` |
| `stop` | 是 | `string` |
| `against` | 是 | `readonly string[]` |
| `value` | 是 | `number` |
| `gap` | 是 | `number \| null` |
| `depth` | 是 | `number \| null` |
| `travelGap` | 是 | `number \| null` |
| `finding` | 是 | `StopFinding` |

### StopFinding

- **类型**: `type`
- **签名**: `type StopFinding = 'landed' | 'open' | 'through' | 'early' | 'missing' | 'unreachable'`
- **说明**: One stop at one end: `landed` (gap at the limit within `contact`, no deeper overlap, clear at mid-travel), `open` (the end does not reach its stop), `through` (the end runs into its stop deeper than `

### StopReport

- **类型**: `interface`
- **签名**: `interface StopReport { checks; unstopped; pass }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `checks` | 是 | `readonly StopCheck[]` |
| `unstopped` | 是 | `readonly string[]` |
| `pass` | 是 | `boolean` |

### StopReportOptions

- **类型**: `interface`
- **签名**: `interface StopReportOptions { pose?; contact? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pose` | 否 | `Pose` |
| `contact` | 否 | `number` |

### StraightenOptions

- **类型**: `interface`
- **签名**: `interface StraightenOptions { edges?; maxAngle?; maxStretch?; channel?; compute?; budget? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `edges` | 否 | `EdgeSelector` |
| `maxAngle` | 否 | `number` |
| `maxStretch` | 否 | `number` |
| `channel` | 否 | `UvChannel` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### SubdivideJobParams

- **类型**: `interface`
- **签名**: `interface SubdivideJobParams { scheme; boundary; levels; faces; creaseSharpness? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scheme` | 是 | `SubdivisionScheme` |
| `boundary` | 是 | `SubdivisionBoundary` |
| `levels` | 是 | `number` |
| `faces` | 是 | `readonly number[] \| 'all'` |
| `creaseSharpness` | 否 | `number` |

### SubdivideOptions

- **类型**: `interface`
- **签名**: `interface SubdivideOptions { levels; scheme?; boundary?; creaseSharpness?; compute?; budget? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `levels` | 是 | `number` |
| `scheme` | 否 | `SubdivisionScheme` |
| `boundary` | 否 | `SubdivisionBoundary` |
| `creaseSharpness` | 否 | `number` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### SubdivisionBoundary

- **类型**: `type`
- **签名**: `type SubdivisionBoundary = 'edgeOnly' | 'edgeAndCorner'`
- **说明**: OpenSubdiv boundary interpolation: `edgeAndCorner` also keeps valence-2 boundary corners.

### SubdivisionScheme

- **类型**: `type`
- **签名**: `type SubdivisionScheme = 'catmullClark' | 'simple'`

### SurfaceChannel

- **类型**: `type`
- **签名**: `type SurfaceChannel = 'color' | 'uv0' | 'uv1'`

### SurfaceCheck

- **类型**: `type`
- **签名**: `type SurfaceCheck = (typeof SURFACE_CHECKS)[number]`

### SurfaceContract

- **类型**: `interface`
- **签名**: `interface SurfaceContract { zones?; tiling?; need?; uniqueUv1? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `zones` | 否 | `Readonly<Record<string, readonly [number, number]>>` |
| `tiling` | 否 | `readonly string[]` |
| `need` | 否 | `readonly SurfaceChannel[]` |
| `uniqueUv1` | 否 | `boolean` |

### SurfaceImprint

- **类型**: `interface`
- **签名**: `interface SurfaceImprint { region; role?; tag?; material? }`
- **说明**: Faces of a patch inside a region, kept as their own role, tag and material slot.

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `DomainRegion` |
| `role` | 否 | `string` |
| `tag` | 否 | `string` |
| `material` | 否 | `string` |

### SurfaceOptions

- **类型**: `interface`
- **签名**: `interface SurfaceOptions { patches; chord?; angle?; maxSegments?; weld?; snap?; sew?; nonPlanar?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `patches` | 是 | `readonly SurfacePatch[]` |
| `chord` | 否 | `number` |
| `angle` | 否 | `number` |
| `maxSegments` | 否 | `number` |
| `weld` | 否 | `number` |
| `snap` | 否 | `number` |
| `sew` | 否 | `number` |
| `nonPlanar` | 否 | `'split' \| 'keep'` |
| `spacing` | 否 | `'adaptive' \| 'even'` |
| `trimRing` | 否 | `number` |
| `blends` | 否 | `readonly SurfaceBlend[]` |
| `corners` | 否 | `readonly SurfaceCorner[]` |

### SurfacePatch

- **类型**: `interface`
- **签名**: `interface SurfacePatch { surface; name?; trims?; imprints?; flip?; inflections?; transition?; support? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `NurbsSurface` |
| `name` | 否 | `string` |
| `trims` | 否 | `readonly DomainRegion[]` |
| `imprints` | 否 | `readonly SurfaceImprint[]` |
| `flip` | 否 | `boolean` |
| `inflections` | 否 | `{ readonly u?: number; readonly v?: number }` |
| `transition` | 否 | `PatchTransition` |
| `support` | 否 | `{ readonly sides: readonly ('u0' \| 'u1' \| 'v0' \| 'v1')[]; readonly offset: number \| readonly number…` |

### SurfaceSample

- **类型**: `interface`
- **签名**: `interface SurfaceSample { point; du?; dv?; normal?; uv? }`
- **说明**: Optional analytic derivatives, explicit normal and UV override returned by `P(u, v)`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 是 | `Tuple3` |
| `du` | 否 | `Tuple3` |
| `dv` | 否 | `Tuple3` |
| `normal` | 否 | `Tuple3` |
| `uv` | 否 | `readonly [number, number]` |

### SurfaceSeam

- **类型**: `interface`
- **签名**: `interface SurfaceSeam { a; sideA; b; sideB; gap; weldMove; weldAt? }`
- **说明**: One seam of a surface call, as `m.diagnostics().surfaces` and the surface diagnostic report it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `string` |
| `sideA` | 是 | `PatchSide` |
| `b` | 是 | `string` |
| `sideB` | 是 | `PatchSide \| `trim${number}`` |
| `gap` | 是 | `number` |
| `weldMove` | 是 | `number` |
| `weldAt` | 否 | `Tuple3` |

### SwatchUvOptions

- **类型**: `interface`
- **签名**: `interface SwatchUvOptions { region; channel? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `TrimRegion` |
| `channel` | 否 | `UvChannel` |

### SweepOptions

- **类型**: `interface`
- **签名**: `interface SweepOptions { profile; path; frame?; up?; rail?; twist?; scale?; closed?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `readonly Point2[] \| readonly (readonly Point2[])[]` |
| `path` | 是 | `PathInput` |
| `frame` | 否 | `FrameMode` |
| `up` | 否 | `Tuple3` |
| `rail` | 否 | `PathInput` |
| `twist` | 否 | `number \| readonly [number, number]` |
| `scale` | 否 | `number \| readonly [number, number]` |
| `closed` | 否 | `boolean` |
| `caps` | 否 | `boolean` |
| `segments` | 否 | `number` |
| `steps` | 否 | `number` |
| `sharpAngle` | 否 | `number` |

### TaperOptions

- **类型**: `interface`
- **签名**: `interface TaperOptions { factor; axes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `factor` | 是 | `number` |
| `axes` | 否 | `readonly Axis[]` |

### TessellateOptions

- **类型**: `interface`
- **签名**: `interface TessellateOptions { across?; along?; domainU?; domainV?; closedU?; closedV?; flip?; poleNormal?, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `across` | 否 | `number` |
| `along` | 否 | `number` |
| `domainU` | 否 | `readonly [number, number]` |
| `domainV` | 否 | `readonly [number, number]` |
| `closedU` | 否 | `boolean` |
| `closedV` | 否 | `boolean` |
| `flip` | 否 | `boolean` |
| `poleNormal` | 否 | `(u: number, v: number) => Tuple3 \| undefined` |
| `uv` | 否 | `(u: number, v: number) => readonly [number, number]` |
| `color` | 否 | `(u: number, v: number) => readonly number[]` |
| `thickness` | 否 | `number \| ((u: number, v: number) => number)` |
| `shellOffset` | 否 | `TessellateShellOffset` |
| `mask` | 否 | `(u: number, v: number) => boolean \| number` |
| `trackDomain` | 否 | `boolean` |
| `label` | 否 | `string` |
| `tag` | 否 | `string` |
| `material` | 否 | `string` |

### TessellateShellOffset

- **类型**: `type`
- **签名**: `type TessellateShellOffset = 'inward' | 'centered' | 'outward'`

### textureBytes

- **类型**: `function`
- **签名**: `(width: number, height: number, mips: boolean) => number`
- **说明**: Bytes of one baked map: RGBA8 texels, the packed mip chain counted with the same halving as the texture writer.

### ThreadSpec

- **类型**: `interface`
- **签名**: `interface ThreadSpec { major; pitch; tapDrill; flankAngle? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `major` | 是 | `number` |
| `pitch` | 是 | `number` |
| `tapDrill` | 是 | `number` |
| `flankAngle` | 否 | `number` |

### TilingOptions

- **类型**: `interface`
- **签名**: `interface TilingOptions { maxAspect?; maxError; iterations?; clearance?; direction?; preserve?; compute?; budget? }`
- **说明**: `cleanup.tiling`: flips toward Delaunay and needle collapses on a triangulated surface.

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxAspect` | 否 | `number` |
| `maxError` | 是 | `number` |
| `iterations` | 否 | `number` |
| `clearance` | 否 | `number` |
| `direction` | 否 | `RemeshOptions['direction']` |
| `preserve` | 否 | `PreserveOptions` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### TorusOptions

- **类型**: `type`
- **签名**: `type TorusOptions = { readonly radius: number; readonly tube: number; readonly angle?: number; readonly center?: Tuple3; } & MetricUv & SegmentsOrTolerance<{ readonly radialSegments: number; readonly…`

### TransformOptions

- **类型**: `interface`
- **签名**: `interface TransformOptions { pivot? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pivot` | 否 | `Tuple3` |

### TrimFit

- **类型**: `type`
- **签名**: `type TrimFit = 'metric' | 'fit' | 'tile'`
- **说明**: How an instance's extent along one region axis becomes UVs.

### TrimRegion

- **类型**: `interface`
- **签名**: `interface TrimRegion { sheet; id; family; scale; variant; resolution; rect; uv, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sheet` | 是 | `string` |
| `id` | 是 | `string` |
| `family` | 是 | `string` |
| `scale` | 是 | `number` |
| `variant` | 是 | `number` |
| `resolution` | 是 | `number` |
| `rect` | 是 | `readonly [number, number, number, number]` |
| `uv` | 是 | `readonly [number, number, number, number]` |
| `size` | 是 | `readonly [number, number]` |
| `density` | 是 | `readonly [number, number]` |
| `tiling` | 是 | `TrimTiling` |
| `period` | 否 | `number` |
| `key` | 否 | `string` |
| `inset` | 是 | `number` |

### TrimTiling

- **类型**: `type`
- **签名**: `type TrimTiling = 'none' | 'u'`

### TrimUvOptions

- **类型**: `interface`
- **签名**: `interface TrimUvOptions { region; axis?; fit?; offset?; anchor?; split?; variation?; tolerance?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `TrimRegion \| readonly TrimRegion[]` |
| `axis` | 否 | `'longest' \| Tuple3` |
| `fit` | 否 | `{ readonly u?: TrimFit; readonly v?: Exclude<TrimFit, 'tile'> }` |
| `offset` | 否 | `readonly [number, number]` |
| `anchor` | 否 | `'instance' \| 'world'` |
| `split` | 否 | `number` |
| `variation` | 否 | `TrimVariation` |
| `tolerance` | 否 | `number` |
| `channel` | 否 | `UvChannel` |

### TrimVariation

- **类型**: `interface`
- **签名**: `interface TrimVariation { variant?; rotate?; mirror?; phase?; seed?; hashTo? }`
- **说明**: Per-instance variation (clone breaking), all from a deterministic instance hash.

| 成员 | 必填 | 类型 |
|---|---|---|
| `variant` | 否 | `'hash' \| number` |
| `rotate` | 否 | `'hash' \| 0 \| 90 \| 180 \| 270` |
| `mirror` | 否 | `'hash' \| boolean` |
| `phase` | 否 | `'hash'` |
| `seed` | 否 | `number` |
| `hashTo` | 否 | `boolean` |

### Tuple3

- **类型**: `type`
- **签名**: `type Tuple3 = [number, number, number]`

### TwistOptions

- **类型**: `interface`
- **签名**: `interface TwistOptions { angle }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `angle` | 是 | `number` |

### UnwrapMethod

- **类型**: `type`
- **签名**: `type UnwrapMethod = 'lscm' | 'expmap' | 'rectify'`
- **说明**: 'lscm' least-squares conformal, 'expmap' geodesic polar, 'rectify' quad grids mapped to straight rows and columns (LSCM for islands that are not quad grids).

### UnwrapOptions

- **类型**: `interface`
- **签名**: `interface UnwrapOptions { method?; seams?; pins?; channel?; tolerance?; maxIterations?; refine?; compute?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `method` | 否 | `UnwrapMethod` |
| `seams` | 否 | `SeamSource` |
| `pins` | 否 | `UvPinRule` |
| `channel` | 否 | `UvChannel` |
| `tolerance` | 否 | `number` |
| `maxIterations` | 否 | `number` |
| `refine` | 否 | `'slim'` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### UvChannel

- **类型**: `type`
- **签名**: `type UvChannel = 'uv0' | 'uv1'`

### UvChartJobParams

- **类型**: `interface`
- **签名**: `interface UvChartJobParams { maxCharts; maxDistortion; maxNormalDeviation }`
- **说明**: Automatic charting: normal-weighted farthest-point seeds grow into patches, and neighbors merge while their joint ExpMap stays within the distortion and normal limits.

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxCharts` | 是 | `number` |
| `maxDistortion` | 是 | `number` |
| `maxNormalDeviation` | 是 | `number` |

### UvChartMetrics

- **类型**: `interface`
- **签名**: `interface UvChartMetrics { faces; area3d; meanDistortion }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `number` |
| `area3d` | 是 | `number` |
| `meanDistortion` | 是 | `number` |

### UvChartProvenance

- **类型**: `interface`
- **签名**: `interface UvChartProvenance { faceChart; charts }`
- **说明**: Per job face (FXEM face order): its chart; per chart facts in chart order.

| 成员 | 必填 | 类型 |
|---|---|---|
| `faceChart` | 是 | `Int32Array` |
| `charts` | 是 | `readonly UvChartMetrics[]` |

### UvIslandMetrics

- **类型**: `interface`
- **签名**: `interface UvIslandMetrics { faces; area3d; areaUv; stretchL2; stretchLinf; areaDistortion; flipped; zeroArea, … (+8) }`
- **说明**: Distortion of one UV island against its 3D surface.

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `number` |
| `area3d` | 是 | `number` |
| `areaUv` | 是 | `number` |
| `stretchL2` | 是 | `number` |
| `stretchLinf` | 是 | `number` |
| `areaDistortion` | 是 | `number` |
| `flipped` | 是 | `number` |
| `zeroArea` | 是 | `number` |
| `iterations` | 是 | `number` |
| `residual` | 是 | `number` |
| `overlaps` | 否 | `number` |
| `refineStatus` | 否 | `UvRefineStatus` |
| `refineIterations` | 否 | `number` |
| `flippedBefore` | 否 | `number` |
| `energyBefore` | 否 | `number` |
| `energyAfter` | 否 | `number` |

### UvIslandProvenance

- **类型**: `interface`
- **签名**: `interface UvIslandProvenance { faceIsland; islands }`
- **说明**: Per job face (FXEM face order): its island; plus per island facts in island order.

| 成员 | 必填 | 类型 |
|---|---|---|
| `faceIsland` | 是 | `Int32Array` |
| `islands` | 是 | `readonly UvIslandMetrics[]` |

### UvPackJobParams

- **类型**: `interface`
- **签名**: `interface UvPackJobParams { resolution; padding; rotate; normalize; method?; rotateStep?; stack?; mirrorTolerance?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `number` |
| `padding` | 是 | `number` |
| `rotate` | 是 | `boolean` |
| `normalize` | 是 | `boolean` |
| `method` | 否 | `'skyline' \| 'raster'` |
| `rotateStep` | 否 | `90 \| 45` |
| `stack` | 否 | `boolean \| 'mirrored'` |
| `mirrorTolerance` | 否 | `number` |
| `orient` | 否 | `'minimal' \| 'straight' \| 'worldUp'` |
| `snap` | 否 | `boolean` |
| `groups` | 否 | `readonly string[]` |
| `fill` | 否 | `'proportional' \| 'tight'` |
| `tiles` | 否 | `{ readonly across: number; readonly down?: number; readonly by: 'group' \| 'zone' \| 'fit'; readonly …` |
| `priority` | 否 | `readonly (readonly [string, number])[]` |
| `density` | 否 | `{ readonly target?: number; readonly tolerance: number; readonly parts?: readonly (readonly [string…` |

### UvPackProvenance

- **类型**: `interface`
- **签名**: `interface UvPackProvenance { faceIsland; placements }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faceIsland` | 是 | `Int32Array` |
| `placements` | 是 | `readonly UvPlacement[]` |

### UvPadding

- **类型**: `type`
- **签名**: `type UvPadding = number | { readonly mips: number }`
- **说明**: Island spacing: texels, or `{ mips: k }` for 2^(k+1) texels (separate charts down to mip k).

### UvPinRule

- **类型**: `type`
- **签名**: `type UvPinRule = 'boundary' | 'extent'`
- **说明**: Where LSCM pins an island: the two farthest-apart elements of its longest boundary loop (`boundary`), or of the whole island (`extent`).

### UvPlacement

- **类型**: `interface`
- **签名**: `interface UvPlacement { x; y; width; height; turned; angle?; leader?; mirrored?, … (+1) }`
- **说明**: Where pack put an island: texel rectangle (padding included) and quarter turns.

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `turned` | 是 | `boolean` |
| `angle` | 否 | `number` |
| `leader` | 否 | `number` |
| `mirrored` | 否 | `boolean` |
| `tile` | 否 | `number` |

### UvRefineStatus

- **类型**: `type`
- **签名**: `type UvRefineStatus = | 'accepted' | 'flipped' | 'no-gain' | 'overlap' | 'density' | 'unavailable' | 'rectified'`
- **说明**: accepted: refined layout kept; the others name the gate that kept the start (`unavailable`: SLIM could not run).

### UvStraightenIsland

- **类型**: `interface`
- **签名**: `interface UvStraightenIsland { faces; chains; straightened; status; angleBefore; maxAngleError; stretchBefore; stretchAfter }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `number` |
| `chains` | 是 | `number` |
| `straightened` | 是 | `number` |
| `status` | 是 | `UvStraightenStatus` |
| `angleBefore` | 是 | `number` |
| `maxAngleError` | 是 | `number` |
| `stretchBefore` | 是 | `number` |
| `stretchAfter` | 是 | `number` |

### UvStraightenJobParams

- **类型**: `interface`
- **签名**: `interface UvStraightenJobParams { maxAngle; maxStretch; selected? }`
- **说明**: Straighten the boundary chains of the UV islands of one FXEM (uv0): every chain between corners (a turn above `maxAngle` degrees) whose edges stay within `maxAngle` of its chord moves onto the chord a

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxAngle` | 是 | `number` |
| `maxStretch` | 是 | `number` |
| `selected` | 否 | `boolean` |

### UvStraightenProvenance

- **类型**: `interface`
- **签名**: `interface UvStraightenProvenance { faceIsland; islands }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faceIsland` | 是 | `Int32Array` |
| `islands` | 是 | `readonly UvStraightenIsland[]` |

### UvStraightenStatus

- **类型**: `type`
- **签名**: `type UvStraightenStatus = | 'accepted' | 'partial' | 'none' | 'flipped' | 'blocked' | 'stretch' | 'overlap' | 'unavailable'`
- **说明**: accepted: every chain straightened; partial: only some; none: no chain to straighten; the others name why the island kept its UVs: flipped (a folded, mixed-orientation or zero-area triangle in the inp

### UvUnwrapJobParams

- **类型**: `interface`
- **签名**: `interface UvUnwrapJobParams { method; pins; tolerance; maxIterations?; start?; refine? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `method` | 是 | `UnwrapMethod` |
| `pins` | 是 | `UvPinRule` |
| `tolerance` | 是 | `number` |
| `maxIterations` | 否 | `number` |
| `start` | 否 | `'expmap'` |
| `refine` | 否 | `'slim'` |

### ValidateOptions

- **类型**: `interface`
- **签名**: `interface ValidateOptions { strict?; minThickness?; slivers?; shells?; uniqueUv?; contacts?; surfaceQuality?; layout?, … (+7) }`
- **说明**: Opt-in checks whose threshold or intent depends on the asset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `strict` | 否 | `boolean \| readonly ValidationCode[]` |
| `minThickness` | 否 | `number` |
| `slivers` | 否 | `{ readonly width: number; readonly part?: string }` |
| `shells` | 否 | `{ readonly expected?: number }` |
| `uniqueUv` | 否 | `boolean` |
| `contacts` | 否 | `readonly DesignedContact[]` |
| `surfaceQuality` | 否 | `boolean \| SurfaceQualityOptions` |
| `layout` | 否 | `boolean \| LayoutCheckOptions` |
| `watertight` | 否 | `true \| WatertightOptions` |
| `drawing` | 否 | `boolean \| DrawingCheckOptions` |
| `edgeFlow` | 否 | `boolean \| (EdgeFlowOptions & { readonly lines?: readonly FeatureLine[] })` |
| `bake` | 否 | `true \| BakeValidateOptions` |
| `surface` | 否 | `SurfaceContract` |
| `quality` | 否 | `readonly { readonly part: string; readonly limits?: Partial<MeshQualityLimits>; }[]` |
| `texelDensity` | 否 | `{ readonly resolution: number; readonly target: number; readonly tolerance?: number; readonly chann…` |

### ValidationCode

- **类型**: `type`
- **签名**: `type ValidationCode = | 'topology-twin' | 'topology-loop' | 'topology-dead-reference' | 'face-degenerate' | 'face-nonplanar' | 'mesh-open' | 'mesh-inverted' | 'face-flipped' | 'self-intersection' | '…`

### ValidationReport

- **类型**: `interface`
- **签名**: `interface ValidationReport { pass; faces; edges; vertices; boundaryEdges; closed; volume; solid?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `faces` | 是 | `number` |
| `edges` | 是 | `number` |
| `vertices` | 是 | `number` |
| `boundaryEdges` | 是 | `number` |
| `closed` | 是 | `boolean` |
| `volume` | 是 | `number` |
| `solid` | 否 | `MeshSolidReport` |
| `issues` | 是 | `readonly Issue<ValidationCode>[]` |
| `coverage` | 是 | `Coverage<ValidationCode>` |
| `watertight` | 否 | `WatertightReport` |

### VertSelector

- **类型**: `type`
- **签名**: `type VertSelector = Selector<'vert'>`

### VisibilityAudit

- **类型**: `interface`
- **签名**: `interface VisibilityAudit { views; parts; findings; byRole }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `views` | 是 | `number` |
| `parts` | 是 | `readonly PartVisibility[]` |
| `findings` | 是 | `readonly VisibilityFinding[]` |
| `byRole` | 是 | `Readonly<Record<PartRole, { parts: number; area: number; visibleArea: number }>>` |

### VisibilityFinding

- **类型**: `interface`
- **签名**: `interface VisibilityFinding { code; part; role; visible; faces; hint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `VisibilityFindingCode` |
| `part` | 是 | `number` |
| `role` | 是 | `PartRole` |
| `visible` | 是 | `number` |
| `faces` | 是 | `readonly number[]` |
| `hint` | 是 | `string` |

### VisibilityFindingCode

- **类型**: `type`
- **签名**: `type VisibilityFindingCode = (typeof VISIBILITY_FINDINGS)[number]`

### VisibilityOptions

- **类型**: `interface`
- **签名**: `interface VisibilityOptions { views?; occluders?; samples?; minVisible? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `views` | 否 | `number` |
| `occluders` | 否 | `readonly PartRole[]` |
| `samples` | 否 | `1 \| 4` |
| `minVisible` | 否 | `number` |

### VoxelFillOptions

- **类型**: `type`
- **签名**: `type VoxelFillOptions = VoxelFieldOptions`

### VoxelizeOptions

- **类型**: `interface`
- **签名**: `interface VoxelizeOptions { voxelSize; band; sign?; compute?; budget? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `voxelSize` | 是 | `number` |
| `band` | 是 | `number` |
| `sign` | 否 | `VoxelSign` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### VoxelJobParams

- **类型**: `interface`
- **签名**: `interface VoxelJobParams { operation; faces; voxelSize; band; sign; radius?; distance?; iso?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `VoxelOperation` |
| `faces` | 是 | `readonly number[] \| 'all'` |
| `voxelSize` | 是 | `number` |
| `band` | 是 | `number` |
| `sign` | 是 | `VoxelSign` |
| `radius` | 否 | `number` |
| `distance` | 否 | `number` |
| `iso` | 否 | `number` |
| `smooth` | 否 | `number` |
| `sharp` | 否 | `boolean` |

### VoxelMeshOptions

- **类型**: `interface`
- **签名**: `interface VoxelMeshOptions { iso? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `iso` | 否 | `number` |

### VoxelOffsetOptions

- **类型**: `interface`
- **签名**: `interface VoxelOffsetOptions { distance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `distance` | 是 | `number` |

### VoxelOperation

- **类型**: `type`
- **签名**: `type VoxelOperation = 'sdf' | 'mesh' | 'union' | 'offset' | 'fill'`
- **说明**: Voxel operations: `sdf` builds a signed distance grid from mesh faces, `mesh` extracts a grid's iso surface (Surface Nets), and `union` / `offset` / `fill` run both: the (smooth) union of the faces' c

### VoxelSign

- **类型**: `type`
- **签名**: `type VoxelSign = 'winding' | 'parity'`
- **说明**: Inside test of the distance grid: generalized winding number >= 1/2, or 3-axis ray crossings.

### VoxelSurfaceOptions

- **类型**: `interface`
- **签名**: `interface VoxelSurfaceOptions { smooth?; sharp?; compute?; budget? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `smooth` | 否 | `number` |
| `sharp` | 否 | `boolean` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |

### VoxelUnionOptions

- **类型**: `interface`
- **签名**: `interface VoxelUnionOptions { radius }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |

### WatertightOptions

- **类型**: `interface`
- **签名**: `interface WatertightOptions { open?; radius?; table?; shutReach?; reference? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `open` | 否 | `EdgeSelector` |
| `radius` | 否 | `number` |
| `table` | 否 | `readonly DesignedSeamPair[]` |
| `shutReach` | 否 | `number` |
| `reference` | 否 | `CoverageReference` |

### WatertightPart

- **类型**: `interface`
- **签名**: `interface WatertightPart { part; free; rim; tJunctions }`
- **说明**: Per part (a `part:` face tag, else a connected component `component:<n>`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `part` | 是 | `string` |
| `free` | 是 | `ChainCounts` |
| `rim` | 是 | `ChainCounts` |
| `tJunctions` | 是 | `number` |

### WatertightReport

- **类型**: `interface`
- **签名**: `interface WatertightReport { radius; chains; parts; crossPart; coverage? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `chains` | 是 | `readonly BoundaryChain[]` |
| `parts` | 是 | `readonly WatertightPart[]` |
| `crossPart` | 是 | `readonly CrossPart[]` |
| `coverage` | 否 | `CoverageReport` |
