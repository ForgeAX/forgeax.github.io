# @forgeax/engine/modeling

> ForgeAX Engine 0.7.2 · Tier: `game` · 347 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling';
```

## Exports

### Affine

- **Kind**: `type`
- **Signature**: `type Affine = readonly number[]`
- **Summary**: Row-major 3x4 rigid transform: `[r00 r01 r02 tx r10 r11 r12 ty r20 r21 r22 tz]`.

### AffineMatrix

- **Kind**: `type`
- **Signature**: `type AffineMatrix = | ArrayLike<number> | readonly [ readonly [number, number, number, number], readonly [number, number, number, number], readonly [number, number, number, number], ]`
- **Summary**: Affine 3D transform accepted by `Model.transform`: - 16-element column-major matrix (`@forgeax/engine/math` `Mat4` layout, bottom row `[0, 0, 0, 1]`), - 12-element row-major 3x4 affine array `[m00, m0

### Angles

- **Kind**: `type`
- **Signature**: `type Angles = Readonly<Partial<Record<Axis, number>>>`
- **Summary**: Degrees about the parent-space axes, applied x first, then y, then z (`Rz * Ry * Rx`).

### ApplyDraftOptions

- **Kind**: `interface`
- **Signature**: `interface ApplyDraftOptions { angle; direction; neutral; label?; tag? }`

| Member | Required | Type |
|---|---|---|
| `angle` | yes | `number` |
| `direction` | yes | `Tuple3` |
| `neutral` | yes | `FaceSelector` |
| `label` | no | `string` |
| `tag` | no | `string` |

### ArapHandle

- **Kind**: `interface`
- **Signature**: `interface ArapHandle { selector; translate?; to?; rotate? }`
- **Summary**: Vertices moved rigidly to a target: rotated about the rotation origin, then shifted by `translate`, or so the centroid lands on `to`.

| Member | Required | Type |
|---|---|---|
| `selector` | yes | `Selector<'face' \| 'edge' \| 'vert'>` |
| `translate` | no | `Tuple3` |
| `to` | no | `Tuple3` |
| `rotate` | no | `HandleRotation` |

### ArapOptions

- **Kind**: `interface`
- **Signature**: `interface ArapOptions { handles; iterations?; pin?; solver? }`

| Member | Required | Type |
|---|---|---|
| `handles` | yes | `readonly ArapHandle[]` |
| `iterations` | no | `number` |
| `pin` | no | `PinRule \| readonly PinRule[]` |
| `solver` | no | `DeformSolverOptions` |

### AssetMaterialUv

- **Kind**: `interface`
- **Signature**: `interface AssetMaterialUv { material; triangles; uvCoverage?; uvOverlap? }`
- **Summary**: Facts of one used material slot, namespaced per part as `${partId}/${slotName}`.

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `triangles` | yes | `number` |
| `uvCoverage` | no | `number` |
| `uvOverlap` | no | `number` |

### AssetPart

- **Kind**: `interface`
- **Signature**: `interface AssetPart { id; mesh }`
- **Summary**: One exported mesh of an asset, identified by a stable part id.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `mesh` | yes | `MeshAsset` |

### assetStats

- **Kind**: `function`
- **Signature**: `(parts: readonly AssetPart[], options?: AssetStatsOptions) => Result<AssetStats, ModelingError>`
- **Summary**: Measures a finished asset made of one or more exported parts.

### AssetStats

- **Kind**: `interface`
- **Signature**: `interface AssetStats { parts; triangles; vertices; materials; perMaterial; rawBytes; degenerateTriangles?; uvCoverage?, … (+4) }`
- **Summary**: Measured facts of a finished asset.

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `number` |
| `triangles` | yes | `number` |
| `vertices` | yes | `number` |
| `materials` | yes | `number` |
| `perMaterial` | yes | `readonly AssetMaterialUv[]` |
| `rawBytes` | yes | `number` |
| `degenerateTriangles` | no | `number` |
| `uvCoverage` | no | `number` |
| `uvOverlap` | no | `number` |
| `uvOutOfRange` | no | `number` |
| `texelSpread` | no | `number` |
| `uvDegenerateTriangles` | no | `number` |

### AssetStatsOptions

- **Kind**: `interface`
- **Signature**: `interface AssetStatsOptions { uvGridSize?; checkDegenerate? }`

| Member | Required | Type |
|---|---|---|
| `uvGridSize` | no | `number` |
| `checkDegenerate` | no | `boolean` |

### AttributeChanges

- **Kind**: `type`
- **Signature**: `type AttributeChanges = FaceAttributeChanges | EdgeAttributeChanges`

### AutoUvOptions

- **Kind**: `interface`
- **Signature**: `interface AutoUvOptions { maxCharts?; maxDistortion?; maxNormalDeviation?; respectSharp?; method?; refine?; resolution; padding, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `maxCharts` | no | `number` |
| `maxDistortion` | no | `number` |
| `maxNormalDeviation` | no | `number` |
| `respectSharp` | no | `boolean \| NormalMode` |
| `method` | no | `UnwrapMethod` |
| `refine` | no | `'slim'` |
| `resolution` | yes | `number` |
| `padding` | yes | `UvPadding` |
| `pack` | no | `Pick<PackOptions, 'method' \| 'rotate' \| 'orient' \| 'stack' \| 'snap' \| 'density'>` |
| `channel` | no | `UvChannel` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### AutoWeightOptions

- **Kind**: `interface`
- **Signature**: `interface AutoWeightOptions { part?; resolution?; stiffness?; smoothing?; smoothingStrength?; maxInfluences?; prune? }`
- **Summary**: Settings of `bindAuto` (defaults in brackets).

| Member | Required | Type |
|---|---|---|
| `part` | no | `string` |
| `resolution` | no | `number` |
| `stiffness` | no | `number` |
| `smoothing` | no | `number` |
| `smoothingStrength` | no | `number` |
| `maxInfluences` | no | `number` |
| `prune` | no | `number` |

### Axis

- **Kind**: `type`
- **Signature**: `type Axis = 'x' | 'y' | 'z'`

### AxisRange

- **Kind**: `interface`
- **Signature**: `interface AxisRange { axis; range?; origin? }`
- **Summary**: Shared parameterization of bend, twist and taper.

| Member | Required | Type |
|---|---|---|
| `axis` | yes | `Axis` |
| `range` | no | `readonly [number, number]` |
| `origin` | no | `Tuple3` |

### BakeCheck

- **Kind**: `type`
- **Signature**: `type BakeCheck = | 'sharp-not-seam' | 'subpixel-bevel' | 'ray-miss' | 'steep-wall' | 'mip-bleed' | 'stack-conflict' | 'opacity-coverage' | 'cage-clip' | 'stray-detail' | 'tangent-seam' | 'analytic-mi…`
- **Summary**: The BK-V check catalogue, one union over two stages.

### BakeGroupsOptions

- **Kind**: `interface`
- **Signature**: `interface BakeGroupsOptions { parts; prefix?; roles? }`

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `readonly (string \| PartGroup)[]` |
| `prefix` | no | `string` |
| `roles` | no | `readonly PartRole[]` |

### BakeValidateOptions

- **Kind**: `interface`
- **Signature**: `interface BakeValidateOptions { checks?; normals?; view?; outcome? }`

| Member | Required | Type |
|---|---|---|
| `checks` | no | `readonly (typeof BAKE_CHECKS)[number][]` |
| `normals` | no | `NormalMode` |
| `view` | no | `{ readonly distance: number; readonly fov?: number; readonly height?: number }` |
| `outcome` | no | `Pick<BakeResult, 'issues'>` |

### BatchedMeshDelivery

- **Kind**: `interface`
- **Signature**: `interface BatchedMeshDelivery { mesh; preBatchRanges; partRanges; rangeMap }`

| Member | Required | Type |
|---|---|---|
| `mesh` | yes | `MeshAsset` |
| `preBatchRanges` | yes | `readonly MeshPartRange[]` |
| `partRanges` | yes | `readonly MeshPartRange[]` |
| `rangeMap` | yes | `readonly MeshBatchRangeMapping[]` |

### batchMeshDeliveryParts

- **Kind**: `function`
- **Signature**: `(parts: readonly MeshDeliveryPartInput[]) => Result<BatchedMeshDelivery, ModelingError>`
- **Summary**: Batches multiple validated static part `MeshAsset`s into one material-grouped `MeshAsset`, verifying local source indices, `triangle-list` topology, slot binding compatibility and sourceKey uniqueness

### BendOptions

- **Kind**: `interface`
- **Signature**: `interface BendOptions { toward; angle }`

| Member | Required | Type |
|---|---|---|
| `toward` | yes | `SignedAxis` |
| `angle` | yes | `number` |

### BevelOptions

- **Kind**: `interface`
- **Signature**: `interface BevelOptions { width; segments }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number \| readonly { readonly edges: EdgeSelector; readonly width: number }[]` |
| `segments` | yes | `number` |

### BindReport

- **Kind**: `interface`
- **Signature**: `interface BindReport { status; part; joint; error? }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `OpStatus` |
| `part` | yes | `string` |
| `joint` | yes | `string` |
| `error` | no | `ModelingError` |

### BooleanOperation

- **Kind**: `type`
- **Signature**: `type BooleanOperation = 'union' | 'difference' | 'intersection' | 'split'`
- **Summary**: Compute jobs (design 4.1): heavy numeric work behind one contract with a required TypeScript baseline and an optional native backend.

### BooleanOptions

- **Kind**: `interface`
- **Signature**: `interface BooleanOptions { label?; tag?; material?; translate?; compute?; onPartial?; budget?; slivers?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `label` | no | `string` |
| `tag` | no | `string` |
| `material` | no | `string` |
| `translate` | no | `Tuple3` |
| `compute` | no | `ComputePolicy` |
| `onPartial` | no | `'error' \| 'accept'` |
| `budget` | no | `number` |
| `slivers` | no | `number` |
| `details` | no | `'weld' \| 'float' \| 'omit'` |

### BoundaryChain

- **Kind**: `interface`
- **Signature**: `interface BoundaryChain { id; kind; part; edges; length; closed; designed?; gap, … (+3) }`
- **Summary**: A maximal chain of free or outer edges of one part with one classification.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |
| `kind` | yes | `ChainKind` |
| `part` | yes | `string` |
| `edges` | yes | `number` |
| `length` | yes | `number` |
| `closed` | yes | `boolean` |
| `designed` | no | `DesignedBoundary` |
| `gap` | yes | `number \| null` |
| `partner` | yes | `{ readonly part: string; readonly chain: number } \| null` |
| `at` | yes | `Tuple3` |
| `bounds` | yes | `readonly [Tuple3, Tuple3]` |

### BoxOptions

- **Kind**: `interface`
- **Signature**: `interface BoxOptions { size; center?; segments? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `Tuple3` |
| `center` | no | `Tuple3` |
| `segments` | no | `readonly [number, number, number]` |

### CageOptions

- **Kind**: `interface`
- **Signature**: `interface CageOptions { cage; deformed }`

| Member | Required | Type |
|---|---|---|
| `cage` | yes | `{ readonly points: readonly Tuple3[]; readonly faces: readonly (readonly number[])[]; }` |
| `deformed` | yes | `readonly Tuple3[]` |

### Cardinality

- **Kind**: `type`
- **Signature**: `type Cardinality = | { readonly kind: 'nonEmpty' } | { readonly kind: 'exactly'; readonly count: number } | { readonly kind: 'atLeast'; readonly count: number }`

### ChainCounts

- **Kind**: `interface`
- **Signature**: `interface ChainCounts { designed; undesigned; undesignedLength; seams; holes; longest; widest }`
- **Summary**: Chain counts of one kind in a part.

| Member | Required | Type |
|---|---|---|
| `designed` | yes | `Readonly<Record<DesignedBoundary, number>>` |
| `undesigned` | yes | `number` |
| `undesignedLength` | yes | `number` |
| `seams` | yes | `number` |
| `holes` | yes | `number` |
| `longest` | yes | `number \| null` |
| `widest` | yes | `number \| null` |

### ChainKind

- **Kind**: `type`
- **Signature**: `type ChainKind = 'free' | 'rim'`
- **Summary**: `free`: edges with one face (naked edges).

### ChannelOp

- **Kind**: `type`
- **Signature**: `type ChannelOp = (typeof CHANNEL_OPS)[number]`

### ChannelOptions

- **Kind**: `interface`
- **Signature**: `interface ChannelOptions { op; from?; to? }`

| Member | Required | Type |
|---|---|---|
| `op` | yes | `ChannelOp` |
| `from` | no | `CornerChannelName` |
| `to` | no | `CornerChannelName` |

### Checkpoint

- **Kind**: `interface`
- **Signature**: `interface Checkpoint { name; opIndex; snapshot; faces; vertices; source? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `opIndex` | yes | `number` |
| `snapshot` | yes | `Uint8Array` |
| `faces` | yes | `number` |
| `vertices` | yes | `number` |
| `source` | no | `SourceSite` |

### ClaimConflict

- **Kind**: `interface`
- **Signature**: `interface ClaimConflict { kind; phases; parts }`
- **Summary**: Cells two parts both claim: `static` a part moving in a phase sweeps through a part standing still during it, `concurrent` two parts moving relative to each other in the same phase (one id in `phases`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'static' \| 'concurrent'` |
| `phases` | yes | `readonly string[]` |
| `parts` | yes | `readonly [string, string]` |

### Clamp

- **Kind**: `interface`
- **Signature**: `interface Clamp { joint; axis?; requested; applied; solved? }`

| Member | Required | Type |
|---|---|---|
| `joint` | yes | `string` |
| `axis` | no | `Axis` |
| `requested` | yes | `number` |
| `applied` | yes | `number` |
| `solved` | no | `true` |

### ClipReport

- **Kind**: `interface`
- **Signature**: `interface ClipReport { name; key; loop; duration; frames }`
- **Summary**: One clip a rig export wrote.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `key` | yes | `string` |
| `loop` | yes | `boolean` |
| `duration` | yes | `number` |
| `frames` | yes | `number` |

### ComputeBackend

- **Kind**: `interface`
- **Signature**: `interface ComputeBackend { name; identity; supports; quality; run }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `ComputeBackendName` |
| `identity` | yes | `string` |
| `supports` | yes | `(kind: ComputeJobKind) => boolean` |
| `quality` | yes | `(kind: ComputeJobKind) => ComputeQuality` |
| `run` | yes | `(request: ComputeJobRequest<K>, work: WorkMeter) => Result<BackendOutput<K>, ModelingError>` |

### ComputeBackendName

- **Kind**: `type`
- **Signature**: `type ComputeBackendName = 'ts' | 'native'`

### ComputeJobKind

- **Kind**: `type`
- **Signature**: `type ComputeJobKind = keyof ComputeJobParams`

### ComputeJobParams

- **Kind**: `interface`
- **Signature**: `interface ComputeJobParams { boolean; 'uv.chart'; bake; 'solve.sparse'; 'uv.unwrap'; 'uv.pack'; 'uv.straighten'; region, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `boolean` | yes | `BooleanJobParams` |
| `'uv.chart'` | yes | `UvChartJobParams` |
| `bake` | yes | `BakeJobParams` |
| `'solve.sparse'` | yes | `SolveSparseParams` |
| `'uv.unwrap'` | yes | `UvUnwrapJobParams` |
| `'uv.pack'` | yes | `UvPackJobParams` |
| `'uv.straighten'` | yes | `UvStraightenJobParams` |
| `region` | yes | `RegionJobParams` |
| `subdivide` | yes | `SubdivideJobParams` |
| `voxel` | yes | `VoxelJobParams` |
| `remesh` | yes | `RemeshJobParams` |
| `'skin.bind'` | yes | `SkinBindJobParams` |

### ComputeJobProvenance

- **Kind**: `interface`
- **Signature**: `interface ComputeJobProvenance { boolean; region; subdivide; 'solve.sparse'; 'uv.unwrap'; 'uv.pack'; 'uv.straighten'; voxel, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `boolean` | yes | `readonly FaceProvenance[]` |
| `region` | yes | `readonly EdgeProvenance[]` |
| `subdivide` | yes | `readonly SourceFaceProvenance[]` |
| `'solve.sparse'` | yes | `null` |
| `'uv.unwrap'` | yes | `UvIslandProvenance` |
| `'uv.pack'` | yes | `UvPackProvenance` |
| `'uv.straighten'` | yes | `UvStraightenProvenance` |
| `voxel` | yes | `readonly SourceFaceProvenance[]` |
| `remesh` | yes | `readonly SourceFaceProvenance[]` |
| `'skin.bind'` | yes | `null` |
| `'uv.chart'` | yes | `UvChartProvenance` |
| `bake` | yes | `BakeProvenance` |

### ComputeJobReport

- **Kind**: `interface`
- **Signature**: `interface ComputeJobReport { backend; backendIdentity; quality; cacheKey; metrics }`

| Member | Required | Type |
|---|---|---|
| `backend` | yes | `ComputeBackendName` |
| `backendIdentity` | yes | `string` |
| `quality` | yes | `ComputeQuality` |
| `cacheKey` | yes | `string` |
| `metrics` | yes | `Readonly<Record<string, number>>` |

### ComputeJobRequest

- **Kind**: `interface`
- **Signature**: `interface ComputeJobRequest { kind; inputs; params }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `K` |
| `inputs` | yes | `readonly Uint8Array[]` |
| `params` | yes | `ComputeJobParams[K]` |

### ComputeJobResult

- **Kind**: `interface`
- **Signature**: `interface ComputeJobResult { report }`
- **Summary**: Status `failed` is the error branch of the Result (a `ModelingError` whose detail carries the backend); `ok` and `partial` carry outputs.

| Member | Required | Type |
|---|---|---|
| `report` | yes | `ComputeJobReport` |

### ComputeLocation

- **Kind**: `interface`
- **Signature**: `interface ComputeLocation { reason; position; detail? }`

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `ComputeLocationReason` |
| `position` | yes | `Tuple3` |
| `detail` | no | `Readonly<Record<string, unknown>>` |

### ComputeLocationReason

- **Kind**: `type`
- **Signature**: `type ComputeLocationReason = | 'open-edge' | 'non-manifold-edge' | 'unmapped-face' | 'volume' | 'merge' | 'unreached'`
- **Summary**: Why part of a `partial` result is wrong, and where.

### ComputeOptions

- **Kind**: `interface`
- **Signature**: `interface ComputeOptions { policy?; native?; signal?; budget?; cache? }`

| Member | Required | Type |
|---|---|---|
| `policy` | no | `ComputePolicy` |
| `native` | no | `ComputeBackend` |
| `signal` | no | `{ readonly aborted: boolean }` |
| `budget` | no | `number` |
| `cache` | no | `ByteCache` |

### ComputePolicy

- **Kind**: `type`
- **Signature**: `type ComputePolicy = 'auto' | 'ts' | 'native'`

### ComputeQuality

- **Kind**: `type`
- **Signature**: `type ComputeQuality = 'baseline' | 'production'`

### ConeOptions

- **Kind**: `type`
- **Signature**: `type ConeOptions = { readonly radius: number; readonly height: number; readonly heightSegments?: number; readonly openEnded?: boolean; readonly center?: Tuple3; } & MetricUv & SegmentsOrTolerance<{ r…`

### ConnectivityOptions

- **Kind**: `interface`
- **Signature**: `interface ConnectivityOptions { gap?; hardware?; roots? }`

| Member | Required | Type |
|---|---|---|
| `gap` | no | `number` |
| `hardware` | no | `(part: string, faces: readonly number[]) => boolean` |
| `roots` | no | `readonly string[]` |

### ConnectivityPose

- **Kind**: `interface`
- **Signature**: `interface ConnectivityPose { index; floating; detached; unlinked }`

| Member | Required | Type |
|---|---|---|
| `index` | yes | `number` |
| `floating` | yes | `readonly FloatingPart[]` |
| `detached` | yes | `readonly (readonly string[])[]` |
| `unlinked` | yes | `readonly string[]` |

### ConnectivityReport

- **Kind**: `interface`
- **Signature**: `interface ConnectivityReport { attached; gap; roots; poses; floating }`

| Member | Required | Type |
|---|---|---|
| `attached` | yes | `boolean` |
| `gap` | yes | `number` |
| `roots` | yes | `readonly string[]` |
| `poses` | yes | `readonly ConnectivityPose[]` |
| `floating` | yes | `readonly string[]` |

### ConstraintLevel

- **Kind**: `type`
- **Signature**: `type ConstraintLevel = 'free' | 'slide' | 'pin'`
- **Summary**: Design 5.6 constraint level of one feature class: change freely, slide along it, or pin it.

### CornerChannelName

- **Kind**: `type`
- **Signature**: `type CornerChannelName = | 'uv0' | 'uv1' | 'uv2' | 'uv3' | 'uv4' | 'uv5' | 'uv6' | 'uv7' | 'color' | 'domain'`
- **Summary**: Corner channels share one closed vocabulary that maps onto runtime vertex slots.

### CornerChannelView

- **Kind**: `interface`
- **Signature**: `interface CornerChannelView { dim; values; set }`
- **Summary**: Zero-copy view of one per-corner attribute channel (uv0..uv7 / color).

| Member | Required | Type |
|---|---|---|
| `dim` | yes | `number` |
| `values` | yes | `Float32Array` |
| `set` | yes | `Uint8Array` |

### CoverageReference

- **Kind**: `interface`
- **Signature**: `interface CoverageReference { surface; tolerance; spacing? }`

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `Model \| Uint8Array` |
| `tolerance` | yes | `number` |
| `spacing` | no | `number` |

### CoverageReport

- **Kind**: `interface`
- **Signature**: `interface CoverageReport { tolerance; spacing; samples; area; interior; covered; uncovered; excluded }`

| Member | Required | Type |
|---|---|---|
| `tolerance` | yes | `number` |
| `spacing` | yes | `number` |
| `samples` | yes | `number` |
| `area` | yes | `number` |
| `interior` | yes | `{ readonly p50: number; readonly p95: number; readonly max: number }` |
| `covered` | yes | `CoveredDistances & { readonly parts: readonly (CoveredDistances & { readonly part: string \| null })…` |
| `uncovered` | yes | `number` |
| `excluded` | yes | `readonly { readonly reason: DesignedBoundary; readonly row?: string; readonly area: number; readonl…` |

### CrossPart

- **Kind**: `interface`
- **Signature**: `interface CrossPart { parts; designed?; gap; lengths; worst }`
- **Summary**: Two parts whose chains face each other (sampled partners within `radius`).

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `readonly [string, string]` |
| `designed` | no | `'shut-line' \| 'clearance'` |
| `gap` | yes | `{ readonly min: number; readonly median: number; readonly max: number }` |
| `lengths` | yes | `readonly [number, number]` |
| `worst` | yes | `Tuple3` |

### CurveDeformOptions

- **Kind**: `interface`
- **Signature**: `interface CurveDeformOptions { path; axis; origin?; frame?; up?; stretch? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `PathInput` |
| `axis` | yes | `Axis` |
| `origin` | no | `Tuple3` |
| `frame` | no | `FrameMode` |
| `up` | no | `Tuple3` |
| `stretch` | no | `boolean` |

### CutPlane

- **Kind**: `interface`
- **Signature**: `interface CutPlane { point; normal }`

| Member | Required | Type |
|---|---|---|
| `point` | yes | `Tuple3` |
| `normal` | yes | `Tuple3` |

### CutPlaneKeepBoth

- **Kind**: `type`
- **Signature**: `type CutPlaneKeepBoth = CutPlane & { readonly keep: 'both'; readonly label?: string; readonly fillHoles?: never; readonly tag?: never; readonly material?: never; }`
- **Summary**: Plane cut options discriminated by `keep`: - `keep: 'both'` splits crossed faces along the plane without removing either side or capping.

### CutPlaneKeepSide

- **Kind**: `type`
- **Signature**: `type CutPlaneKeepSide = CutPlane & { readonly keep: 'positive' | 'negative'; readonly fillHoles?: boolean; readonly label?: string; readonly tag?: string; readonly material?: string; }`

### CutPlaneOptions

- **Kind**: `type`
- **Signature**: `type CutPlaneOptions = CutPlaneKeepBoth | CutPlaneKeepSide`

### CylinderOptions

- **Kind**: `type`
- **Signature**: `type CylinderOptions = { readonly radiusTop: number; readonly radiusBottom: number; readonly height: number; readonly heightSegments?: number; readonly openEnded?: boolean; readonly center?: Tuple3; …`

### DeformBounds

- **Kind**: `interface`
- **Signature**: `interface DeformBounds { min; max }`
- **Summary**: Axis-aligned box `{ min, max }` in meters.

| Member | Required | Type |
|---|---|---|
| `min` | yes | `Tuple3` |
| `max` | yes | `Tuple3` |

### DeformSolverOptions

- **Kind**: `interface`
- **Signature**: `interface DeformSolverOptions { tolerance?; maxIterations?; compute?; budget? }`
- **Summary**: The linear solves (solve.sparse jobs) of an assembled deformer.

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `maxIterations` | no | `number` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### DesignedBoundary

- **Kind**: `type`
- **Signature**: `type DesignedBoundary = 'trim' | 'shut-line' | 'clearance' | 'open'`
- **Summary**: What declares an open boundary: a trim or opening loop, a DTS shut line (gap row) or clearance row between two parts, or the `open` selector.

### DesignedContact

- **Kind**: `interface`
- **Signature**: `interface DesignedContact { parts; kind?; tolerance?; gap? }`
- **Summary**: A pair of parts designed to touch or nearly touch, exempt from the clearance check.

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `readonly [string, string]` |
| `kind` | no | `'seat' \| 'fit'` |
| `tolerance` | no | `number` |
| `gap` | no | `readonly [number, number]` |

### Domain

- **Kind**: `type`
- **Signature**: `type Domain = 'face' | 'edge' | 'vert'`

### DomainAttachmentMatch

- **Kind**: `interface`
- **Signature**: `interface DomainAttachmentMatch { point; normal; triangle; patchId; role?; barycentric }`

| Member | Required | Type |
|---|---|---|
| `point` | yes | `Tuple3` |
| `normal` | yes | `Tuple3` |
| `triangle` | yes | `number` |
| `patchId` | yes | `number` |
| `role` | no | `string` |
| `barycentric` | yes | `readonly [number, number, number]` |

### DomainRegion

- **Kind**: `type`
- **Signature**: `type DomainRegion = ( | { readonly uv: RegionInput } | { readonly view: OrthoView; readonly region: RegionInput } ) & { readonly ring?: number; }`
- **Summary**: A region of a patch's parameter domain: `uv` in normalized domain coordinates ([0, 1] x [0, 1] covers the patch), or `view`: an outline in that orthographic view (view meters) projected along the view

### EdgeAttributeChanges

- **Kind**: `interface`
- **Signature**: `interface EdgeAttributeChanges { sharp?; crease?; seam? }`

| Member | Required | Type |
|---|---|---|
| `sharp` | no | `boolean` |
| `crease` | no | `number` |
| `seam` | no | `boolean` |

### EdgeProvenance

- **Kind**: `interface`
- **Signature**: `interface EdgeProvenance { operand; ring; edge }`
- **Summary**: Per output ring (shapes in order, outline first): for each edge the input operand, the ring of that operand (outlines and holes in input order) and its edge, or -1 for edges an offset join or cap crea

| Member | Required | Type |
|---|---|---|
| `operand` | yes | `Uint8Array` |
| `ring` | yes | `Int32Array` |
| `edge` | yes | `Int32Array` |

### EdgeSelector

- **Kind**: `type`
- **Signature**: `type EdgeSelector = Selector<'edge'>`

### EditMeshSoaViews

- **Kind**: `interface`
- **Signature**: `interface EditMeshSoaViews { memoryGeneration; vertexHighWater; halfHighWater; faceHighWater; tagWords; pos; vGen; hVert, … (+12) }`
- **Summary**: Zero-copy SoA views over the editable half-edge mesh.

| Member | Required | Type |
|---|---|---|
| `memoryGeneration` | yes | `number` |
| `vertexHighWater` | yes | `number` |
| `halfHighWater` | yes | `number` |
| `faceHighWater` | yes | `number` |
| `tagWords` | yes | `number` |
| `pos` | yes | `Float64Array` |
| `vGen` | yes | `Uint32Array` |
| `hVert` | yes | `Int32Array` |
| `hNext` | yes | `Int32Array` |
| `hPrev` | yes | `Int32Array` |
| `hFace` | yes | `Int32Array` |
| `eFlags` | yes | `Uint8Array` |
| `fHalf` | yes | `Int32Array` |
| `fLen` | yes | `Int32Array` |
| `fGen` | yes | `Uint32Array` |
| `fMaterial` | yes | `Int32Array` |
| `fLabel` | yes | `Int32Array` |
| `fRole` | yes | `Int32Array` |
| `fFlags` | yes | `Uint8Array` |
| `fTags` | yes | `Uint32Array` |

### EditMeshStore

- **Kind**: `interface`
- **Signature**: `interface EditMeshStore { backend; topologyStamp; shapeStamp; vertexCount; faceCount; edgeCount; views; channelViews, … (+18) }`
- **Summary**: Unified storage abstraction for editable half-edge meshes.

| Member | Required | Type |
|---|---|---|
| `backend` | yes | `'rust' \| 'ts'` |
| `topologyStamp` | yes | `number` |
| `shapeStamp` | yes | `number` |
| `vertexCount` | yes | `number` |
| `faceCount` | yes | `number` |
| `edgeCount` | yes | `number` |
| `views` | yes | `() => EditMeshSoaViews` |
| `channelViews` | yes | `(name: CornerChannelName) => CornerChannelView \| undefined` |
| `bumpShapeStamp` | yes | `() => void` |
| `addVertex` | yes | `(x: number, y: number, z: number) => number` |
| `removeVertex` | yes | `(v: number) => void` |
| `setPosition` | yes | `(v: number, x: number, y: number, z: number) => void` |
| `addFace` | yes | `(loop: readonly number[], material?: number) => Result<number, ModelingError>` |
| `removeFace` | yes | `(f: number) => void` |
| `findHalf` | yes | `(a: number, b: number) => number` |
| `ensureChannel` | yes | `(name: CornerChannelName) => void` |
| `deleteChannel` | yes | `(name: CornerChannelName) => void` |
| `setCorner` | yes | `(name: CornerChannelName, h: number, value: ArrayLike<number>) => void` |
| `internTag` | yes | `(name: string, create: boolean) => number` |
| `internLabel` | yes | `(name: string) => number` |
| `internRole` | yes | `(name: string) => number` |
| `internMaterial` | yes | `(name: string) => number` |
| `takeSnapshot` | yes | `() => MeshSnapshotToken` |
| `restoreSnapshot` | yes | `(token: MeshSnapshotToken) => void` |
| `releaseSnapshot` | yes | `(token: MeshSnapshotToken) => void` |
| `dispose` | yes | `() => void` |

### ExportOptions

- **Kind**: `interface`
- **Signature**: `interface ExportOptions { normals?; checkTopology?; surface?; attributeStorage?; surfaces?; domain? }`

| Member | Required | Type |
|---|---|---|
| `normals` | no | `NormalMode` |
| `checkTopology` | no | `boolean` |
| `surface` | no | `SurfaceContract` |
| `attributeStorage` | no | `'interleaved'` |
| `surfaces` | no | `readonly { readonly name: string; readonly surface: NurbsSurface }[]` |
| `domain` | no | `CornerChannelName` |

### ExportReport

- **Kind**: `interface`
- **Signature**: `interface ExportReport { faces; triangles; gpuVertices; materialSlots; aabb; slivers; topology?; exactNormals?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `number` |
| `triangles` | yes | `number` |
| `gpuVertices` | yes | `number` |
| `materialSlots` | yes | `readonly string[]` |
| `aabb` | yes | `readonly [number, number, number, number, number, number]` |
| `slivers` | yes | `number` |
| `topology` | no | `ExportTopology` |
| `exactNormals` | no | `readonly [number, number]` |
| `normalDomain` | no | `CornerChannelName` |
| `diagnostics` | no | `readonly OpDiagnostic[]` |

### ExportResult

- **Kind**: `interface`
- **Signature**: `interface ExportResult { mesh; report; sidecar }`

| Member | Required | Type |
|---|---|---|
| `mesh` | yes | `MeshAsset` |
| `report` | yes | `ExportReport` |
| `sidecar` | yes | `ExportSidecar` |

### ExportSidecar

- **Kind**: `interface`
- **Signature**: `interface ExportSidecar { vertexCorner; triangleFace; triangleEdge; faceLabel; faceRole; faceFlags; faceTags; tagWords, … (+6) }`
- **Summary**: Author attributes of an export beside its GPU buffers (BK47): the provenance maps from render elements to the compacted source mesh, and that mesh's per-face and per-edge tables, so consumers re-attac

| Member | Required | Type |
|---|---|---|
| `vertexCorner` | yes | `Int32Array` |
| `triangleFace` | yes | `Int32Array` |
| `triangleEdge` | yes | `Int32Array` |
| `faceLabel` | yes | `Int32Array` |
| `faceRole` | yes | `Int32Array` |
| `faceFlags` | yes | `Uint8Array` |
| `faceTags` | yes | `Uint32Array` |
| `tagWords` | yes | `number` |
| `edgeFlags` | yes | `Uint8Array` |
| `tagNames` | yes | `readonly string[]` |
| `labelNames` | yes | `readonly string[]` |
| `roleNames` | yes | `readonly string[]` |
| `vertexDomain` | no | `Float32Array` |
| `cornerDomain` | no | `Float32Array` |

### ExportTopology

- **Kind**: `interface`
- **Signature**: `interface ExportTopology { freeEdges; nonManifoldEdges; components }`
- **Summary**: Edge and shell counts of a mesh after welding positions at distance 0.

| Member | Required | Type |
|---|---|---|
| `freeEdges` | yes | `number` |
| `nonManifoldEdges` | yes | `number` |
| `components` | yes | `number` |

### ExtrudePolygonOptions

- **Kind**: `interface`
- **Signature**: `interface ExtrudePolygonOptions { points; holes?; depth; steps? }`

| Member | Required | Type |
|---|---|---|
| `points` | yes | `readonly Point2[]` |
| `holes` | no | `readonly (readonly Point2[])[]` |
| `depth` | yes | `number` |
| `steps` | no | `number` |

### FaceAttributeChanges

- **Kind**: `interface`
- **Signature**: `interface FaceAttributeChanges { tag?; material?; color?; role?; float?; bakeGroups? }`

| Member | Required | Type |
|---|---|---|
| `tag` | no | `string \| readonly string[]` |
| `material` | no | `string` |
| `color` | no | `readonly number[]` |
| `role` | no | `PartRole` |
| `float` | no | `boolean` |
| `bakeGroups` | no | `BakeGroupsOptions` |

### FaceProvenance

- **Kind**: `interface`
- **Signature**: `interface FaceProvenance { operand; face; triangle }`
- **Summary**: Per output face (in the output's FXEM face order): the input operand, the face of that operand's FXEM and the triangle of the face's canonical triangulation (`jobTriangles`) the output face lies in.

| Member | Required | Type |
|---|---|---|
| `operand` | yes | `Uint8Array` |
| `face` | yes | `Int32Array` |
| `triangle` | yes | `Int32Array` |

### FaceSelector

- **Kind**: `type`
- **Signature**: `type FaceSelector = Selector<'face'>`

### Falloff

- **Kind**: `interface`
- **Signature**: `interface Falloff { radius; curve?; distance? }`
- **Summary**: Soft selection: selected vertices have weight 1; other vertices closer than `radius` to a selected vertex get `curve(1 - d / radius)`, all others 0.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `curve` | no | `FalloffCurve` |
| `distance` | no | `FalloffDistance` |

### FalloffCurve

- **Kind**: `type`
- **Signature**: `type FalloffCurve = 'smooth' | 'linear' | 'sharp' | 'constant'`
- **Summary**: Weight profile over the normalized distance `x = 1 - d / radius`.

### FalloffDistance

- **Kind**: `type`
- **Signature**: `type FalloffDistance = 'euclidean' | 'connected'`
- **Summary**: `euclidean`: straight-line distance; `connected`: shortest path along edges (surface-geodesic).

### FeatureLine

- **Kind**: `interface`
- **Signature**: `interface FeatureLine { name; curve; continuity?; inflections? }`
- **Summary**: A styling feature line.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `curve` | yes | `NurbsCurve` |
| `continuity` | no | `Continuity` |
| `inflections` | no | `readonly (readonly [number, number])[]` |

### FinishOptions

- **Kind**: `interface`
- **Signature**: `interface FinishOptions { key }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |

### FitCheck

- **Kind**: `interface`
- **Signature**: `interface FitCheck { parts; gap; min; max; at?; pass }`
- **Summary**: A fit's declared band against the closest distance measured (at one pose, or along a path).

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `readonly [string, string]` |
| `gap` | yes | `readonly [number, number]` |
| `min` | yes | `number` |
| `max` | yes | `number` |
| `at` | no | `number` |
| `pass` | yes | `boolean` |

### FloatingPart

- **Kind**: `interface`
- **Signature**: `interface FloatingPart { faces?; part; joint; nearest? }`
- **Summary**: A part not connected to the root through touching kinematic neighbours.

| Member | Required | Type |
|---|---|---|
| `faces` | no | `readonly number[]` |
| `part` | yes | `string` |
| `joint` | yes | `string` |
| `nearest` | no | `{ readonly part: string; readonly distance: number }` |

### Flow

- **Kind**: `type`
- **Signature**: `type Flow = | { readonly along: Tuple3 } | { readonly around: { readonly axis: Tuple3; readonly center: Tuple3 } } | { readonly from: Tuple3 } | { readonly curve: readonly Tuple3[] }`
- **Summary**: The direction a remesh's long edges follow on a surface: a fixed direction (`along`), circles about an axis (`around`), rays from a point (`from`) or the tangent of the nearest point of a polyline (`c

### FlowGuide

- **Kind**: `interface`
- **Signature**: `interface FlowGuide { faces?; flow; anisotropy?; border? }`
- **Summary**: A flow over the faces `faces` selects (every face without it); the first guide covering a face wins.

| Member | Required | Type |
|---|---|---|
| `faces` | no | `FaceSelector` |
| `flow` | yes | `Flow` |
| `anisotropy` | no | `number` |
| `border` | no | `{ readonly crossing: number }` |

### Frame

- **Kind**: `interface`
- **Signature**: `interface Frame { point; tangent; x; y; s; turn; miterAxis; miter, … (+1) }`
- **Summary**: A cross-section frame at one path station; `x`, `y` and `tangent` are right-handed (`x = y x tangent`).

| Member | Required | Type |
|---|---|---|
| `point` | yes | `Tuple3` |
| `tangent` | yes | `Tuple3` |
| `x` | yes | `Tuple3` |
| `y` | yes | `Tuple3` |
| `s` | yes | `number` |
| `turn` | yes | `number` |
| `miterAxis` | yes | `Tuple3` |
| `miter` | yes | `number` |
| `corner` | no | `boolean` |

### FrameAtOptions

- **Kind**: `interface`
- **Signature**: `interface FrameAtOptions { side? }`

| Member | Required | Type |
|---|---|---|
| `side` | no | `'in' \| 'out'` |

### FrameMode

- **Kind**: `type`
- **Signature**: `type FrameMode = 'rmf' | 'up'`

### FromPatchOptions

- **Kind**: `interface`
- **Signature**: `interface FromPatchOptions { channel?; mode; zone?; period? }`

| Member | Required | Type |
|---|---|---|
| `channel` | no | `UvChannel` |
| `mode` | yes | `PatchUvMode` |
| `zone` | no | `readonly [number, number]` |
| `period` | no | `number` |

### HandleRotation

- **Kind**: `interface`
- **Signature**: `interface HandleRotation { axis; angle; origin? }`
- **Summary**: A rotation about `axis` through `origin` (default: the handle's centroid).

| Member | Required | Type |
|---|---|---|
| `axis` | yes | `Tuple3` |
| `angle` | yes | `number` |
| `origin` | no | `Tuple3` |

### HitRule

- **Kind**: `type`
- **Signature**: `type HitRule = 'all' | 'centroid' | 'any'`
- **Summary**: Which face vertices decide a geometric predicate.

### HoleCutOptions

- **Kind**: `type`
- **Signature**: `type HoleCutOptions = HoleShape & { readonly depth: number | 'through'; readonly centers: readonly Point2[]; readonly label?: string; readonly tag?: string; readonly material?: string; } & ( | { read…`

### HoleKind

- **Kind**: `type`
- **Signature**: `type HoleKind = 'simple' | 'counterbore' | 'countersink' | 'tapped'`

### ImplicitSmoothOptions

- **Kind**: `interface`
- **Signature**: `interface ImplicitSmoothOptions { lambda; iterations?; pin?; preserveVolume?; solver? }`

| Member | Required | Type |
|---|---|---|
| `lambda` | yes | `number` |
| `iterations` | no | `number` |
| `pin` | no | `PinRule \| readonly PinRule[]` |
| `preserveVolume` | no | `boolean` |
| `solver` | no | `DeformSolverOptions` |

### Inclusion

- **Kind**: `type`
- **Signature**: `type Inclusion = 'touching' | 'contained'`
- **Summary**: Face, edge or vertex rule used by inclusion conversions.

### InterferenceBasis

- **Kind**: `type`
- **Signature**: `type InterferenceBasis = 'depth' | 'reach'`
- **Summary**: What decided a pair's `depth`: the surface penetration of two closed parts (`depth`), or, when either part has an open edge, the local `reach` of the crossing triangles (`reach`).

### InterferenceOptions

- **Kind**: `interface`
- **Signature**: `interface InterferenceOptions { tolerance?; contacts? }`

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `contacts` | no | `readonly DesignedContact[]` |

### InterferencePair

- **Kind**: `interface`
- **Signature**: `interface InterferencePair { parts; status; reason; basis; depth; reach; triangles; faces, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `readonly [string, string]` |
| `status` | yes | `InterferenceStatus` |
| `reason` | yes | `InterferenceReason` |
| `basis` | yes | `InterferenceBasis` |
| `depth` | yes | `number` |
| `reach` | yes | `number` |
| `triangles` | yes | `number` |
| `faces` | yes | `readonly [readonly number[], readonly number[]]` |
| `at` | yes | `Tuple3` |
| `suggestedMove` | no | `Tuple3` |

### InterferenceReason

- **Kind**: `type`
- **Signature**: `type InterferenceReason = 'penetration' | 'contained' | 'contact' | 'through'`
- **Summary**: `through`: closed parts slicing through each other, each with an edge that enters one face of the other and leaves the opposite face (depth stops at half the thinner part's thickness there, so no tole

### InterferenceReport

- **Kind**: `interface`
- **Signature**: `interface InterferenceReport { pass; confirmed; candidates; designed; tested; pairs; clamped; fits? }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `confirmed` | yes | `number` |
| `candidates` | yes | `number` |
| `designed` | yes | `number` |
| `tested` | yes | `number` |
| `pairs` | yes | `readonly InterferencePair[]` |
| `clamped` | yes | `readonly Clamp[]` |
| `fits` | no | `readonly FitCheck[]` |

### InterferenceStatus

- **Kind**: `type`
- **Signature**: `type InterferenceStatus = 'confirmed' | 'candidate' | 'designed'`
- **Summary**: `confirmed`: the parts penetrate deeper than the tolerance, one lies inside the other, or closed parts pass through each other (reason `through`, whatever the tolerance); `candidate`: they touch withi

### Issue

- **Kind**: `interface`
- **Signature**: `interface Issue { code; severity; detail }`
- **Summary**: One finding of a check report (validate, edge flow, surface quality, layout, pose, motion): its code from the report's closed union, its severity and the measured facts.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `C` |
| `severity` | yes | `Severity` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### JointEffort

- **Kind**: `interface`
- **Signature**: `interface JointEffort { joint; axis?; kind; effort; rating?; atStop?; exceeded }`
- **Summary**: The effort one joint coordinate holds against gravity at a pose.

| Member | Required | Type |
|---|---|---|
| `joint` | yes | `string` |
| `axis` | no | `Axis` |
| `kind` | yes | `'revolute' \| 'prismatic' \| 'spherical'` |
| `effort` | yes | `number` |
| `rating` | no | `number` |
| `atStop` | no | `'min' \| 'max'` |
| `exceeded` | yes | `boolean` |

### JointKind

- **Kind**: `type`
- **Signature**: `type JointKind = 'fixed' | 'revolute' | 'prismatic' | 'spherical'`
- **Summary**: `fixed` has no value; `revolute` turns about `axis` (degrees); `prismatic` slides along `axis` (meters); `spherical` turns by `Angles`.

### JointPose

- **Kind**: `interface`
- **Signature**: `interface JointPose { name; value; world }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `value` | yes | `JointValue \| null` |
| `world` | yes | `Affine` |

### JointSpec

- **Kind**: `interface`
- **Signature**: `interface JointSpec { name; parent; position; rotation?; kind?; axis?; limits?; stops?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `parent` | yes | `string \| null` |
| `position` | yes | `Tuple3` |
| `rotation` | no | `Angles` |
| `kind` | no | `JointKind` |
| `axis` | no | `Axis \| Tuple3` |
| `limits` | no | `Range \| Readonly<Partial<Record<Axis, Range>>>` |
| `stops` | no | `{ readonly min?: JointStop; readonly max?: JointStop }` |
| `mimic` | no | `{ readonly joint: string; readonly ratio: number; readonly offset?: number }` |

### JointStop

- **Kind**: `interface`
- **Signature**: `interface JointStop { stop; against? }`
- **Summary**: A hard stop: the part a joint's end lands on, and the moving part that lands on it.

| Member | Required | Type |
|---|---|---|
| `stop` | yes | `string` |
| `against` | no | `string` |

### JointValue

- **Kind**: `type`
- **Signature**: `type JointValue = number | Angles`
- **Summary**: A number for revolute and prismatic joints, `Angles` for spherical joints.

### JournalEntry

- **Kind**: `interface`
- **Signature**: `interface JournalEntry { args; topologyStamp; durationMs; source?; selectors?; selectorsTruncated? }`

| Member | Required | Type |
|---|---|---|
| `args` | yes | `unknown` |
| `topologyStamp` | yes | `readonly [number, number]` |
| `durationMs` | yes | `number` |
| `source` | no | `SourceSite` |
| `selectors` | no | `readonly SelectorUse[]` |
| `selectorsTruncated` | no | `true` |

### KnifeOptions

- **Kind**: `interface`
- **Signature**: `interface KnifeOptions { points; direction?; closed?; through?; snap?; sharp?; seam? }`

| Member | Required | Type |
|---|---|---|
| `points` | yes | `readonly Tuple3[]` |
| `direction` | no | `Tuple3` |
| `closed` | no | `boolean` |
| `through` | no | `boolean` |
| `snap` | no | `number` |
| `sharp` | no | `boolean` |
| `seam` | no | `boolean` |

### LatticeOptions

- **Kind**: `interface`
- **Signature**: `interface LatticeOptions { resolution; bounds?; offsets }`

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `readonly [number, number, number]` |
| `bounds` | no | `DeformBounds` |
| `offsets` | yes | `readonly { readonly index: readonly [number, number, number]; readonly offset: Tuple3; }[]` |

### LayerOptions

- **Kind**: `interface`
- **Signature**: `interface LayerOptions { offset; thickness?; rim?; conform?; clamp?; taper? }`

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `thickness` | no | `number` |
| `rim` | no | `'closed' \| 'open'` |
| `conform` | no | `boolean` |
| `clamp` | no | `boolean` |
| `taper` | no | `number` |

### LightmapOptions

- **Kind**: `interface`
- **Signature**: `interface LightmapOptions { resolution; padding?; from?; pack? }`

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `number` |
| `padding` | no | `PackOptions['padding']` |
| `from` | no | `'uv0'` |
| `pack` | no | `Pick<PackOptions, 'method' \| 'rotate' \| 'snap'>` |

### LimitKind

- **Kind**: `type`
- **Signature**: `type LimitKind = 'smooth' | 'crease' | 'corner'`
- **Summary**: Limit class of a vertex under the Catmull-Clark rules `subdivide` applies, after every half-sharp crease has decayed: `smooth` has no infinite crease edge, `crease` two (a cubic B-spline curve along t

### LimitMode

- **Kind**: `type`
- **Signature**: `type LimitMode = 'clamp' | 'reject'`
- **Summary**: `clamp` (default) applies the nearest limit and reports it; `reject` fails instead.

### LimitOptions

- **Kind**: `interface`
- **Signature**: `interface LimitOptions { vertices?; boundary?; budget?; creaseSharpness? }`

| Member | Required | Type |
|---|---|---|
| `vertices` | no | `readonly number[]` |
| `boundary` | no | `SubdivisionBoundary` |
| `budget` | no | `number` |
| `creaseSharpness` | no | `number` |

### LimitSurface

- **Kind**: `interface`
- **Signature**: `interface LimitSurface { vertices; position; normal; kind; valence }`
- **Summary**: Limit positions and normals of a Catmull-Clark cage, parallel arrays in ascending vertex id order.

| Member | Required | Type |
|---|---|---|
| `vertices` | yes | `Int32Array` |
| `position` | yes | `Float64Array` |
| `normal` | yes | `Float64Array` |
| `kind` | yes | `readonly LimitKind[]` |
| `valence` | yes | `Int32Array` |

### loadModelingKernel

- **Kind**: `value`
- **Signature**: `any`

### loadModelingKernelPoly

- **Kind**: `value`
- **Signature**: `any`

### LoftMatch

- **Kind**: `type`
- **Signature**: `type LoftMatch = 'index' | 'arclength'`

### LoftOptions

- **Kind**: `interface`
- **Signature**: `interface LoftOptions { profiles; closed?; caps?; match?; segments?; sharpAngle? }`

| Member | Required | Type |
|---|---|---|
| `profiles` | yes | `readonly (readonly Tuple3[])[]` |
| `closed` | no | `boolean` |
| `caps` | no | `boolean` |
| `match` | no | `LoftMatch` |
| `segments` | no | `number` |
| `sharpAngle` | no | `number` |

### LoopClosure

- **Kind**: `type`
- **Signature**: `type LoopClosure = 'pin' | 'ball' | 'slide'`
- **Summary**: How two bodies of a rig meet where a closed loop is cut: `pin` (a revolute closure, coincident points and parallel axes), `ball` (coincident points) or `slide` (a prismatic closure: the point stays on

### LoopCutOptions

- **Kind**: `interface`
- **Signature**: `interface LoopCutOptions { cuts }`

| Member | Required | Type |
|---|---|---|
| `cuts` | yes | `number` |

### LoopSolution

- **Kind**: `interface`
- **Signature**: `interface LoopSolution { pose; drivers; solved; residual; iterations; conditioning; branchGap; branchRisk }`
- **Summary**: A pose with its loops closed: the full pose, the driven and solved joints and the fit.

| Member | Required | Type |
|---|---|---|
| `pose` | yes | `Pose` |
| `drivers` | yes | `readonly string[]` |
| `solved` | yes | `readonly string[]` |
| `residual` | yes | `number` |
| `iterations` | yes | `number` |
| `conditioning` | yes | `number` |
| `branchGap` | yes | `number` |
| `branchRisk` | yes | `boolean` |

### LoopSpec

- **Kind**: `interface`
- **Signature**: `interface LoopSpec { name; a; b; kind; at; axis? }`
- **Summary**: One closed loop: joint `b`'s body meets joint `a`'s body at `at` (rest model space), where the tree is cut.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `a` | yes | `string` |
| `b` | yes | `string` |
| `kind` | yes | `LoopClosure` |
| `at` | yes | `Tuple3` |
| `axis` | no | `Axis \| Tuple3` |

### MaterialFinishOptions

- **Kind**: `interface`
- **Signature**: `interface MaterialFinishOptions { packageId; materials }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |
| `materials` | yes | `Readonly<Record<string, MaterialAsset \| string>>` |

### MeshBatchRangeMapping

- **Kind**: `interface`
- **Signature**: `interface MeshBatchRangeMapping { part; segment?; material; preIndexRange; postIndexRange }`

| Member | Required | Type |
|---|---|---|
| `part` | yes | `string` |
| `segment` | no | `string` |
| `material` | yes | `string` |
| `preIndexRange` | yes | `readonly [number, number]` |
| `postIndexRange` | yes | `readonly [number, number]` |

### MeshDeliveryPartInput

- **Kind**: `interface`
- **Signature**: `interface MeshDeliveryPartInput { part; mesh; ranges? }`

| Member | Required | Type |
|---|---|---|
| `part` | yes | `string` |
| `mesh` | yes | `MeshAsset` |
| `ranges` | no | `readonly Omit<MeshPartRange, 'part'>[]` |

### MeshPartRange

- **Kind**: `interface`
- **Signature**: `interface MeshPartRange { part; segment?; indexOffset; indexCount }`

| Member | Required | Type |
|---|---|---|
| `part` | yes | `string` |
| `segment` | no | `string` |
| `indexOffset` | yes | `number` |
| `indexCount` | yes | `number` |

### MeshQualityLimits

- **Kind**: `interface`
- **Signature**: `interface MeshQualityLimits { aspectP50; aspectP90; over6; minAngleP10; badValence; sizeRatioP95; flowP75; flowSkipped, … (+1) }`
- **Summary**: Triangle tiling quality: how even, well shaped and regularly connected a triangulated region is.

| Member | Required | Type |
|---|---|---|
| `aspectP50` | yes | `number` |
| `aspectP90` | yes | `number` |
| `over6` | yes | `number` |
| `minAngleP10` | yes | `number` |
| `badValence` | yes | `number` |
| `sizeRatioP95` | yes | `number` |
| `flowP75` | yes | `number` |
| `flowSkipped` | yes | `number` |
| `flowBorderShare` | yes | `number` |

### MeshQualityReport

- **Kind**: `interface`
- **Signature**: `interface MeshQualityReport { triangles; ngons; area; density; aspect; minAngle; valence; sizeRatio, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `triangles` | yes | `number` |
| `ngons` | yes | `number` |
| `area` | yes | `number` |
| `density` | yes | `number` |
| `aspect` | yes | `{ readonly p50: number; readonly p90: number; readonly max: number; readonly over6: number; }` |
| `minAngle` | yes | `{ readonly p10: number; readonly min: number }` |
| `valence` | yes | `{ readonly interior: number; readonly bad: number; readonly byValence: Readonly<Record<string, numb…` |
| `sizeRatio` | yes | `{ readonly p95: number; readonly max: number }` |
| `flow` | no | `{ readonly p50: number; readonly p75: number; readonly measured: number; readonly skipped: number; …` |
| `limits` | yes | `Partial<MeshQualityLimits>` |
| `failed` | yes | `readonly (keyof MeshQualityLimits)[]` |

### MeshSnapshotToken

- **Kind**: `interface`
- **Signature**: `interface MeshSnapshotToken { id }`
- **Summary**: Opaque handle to a point-in-time mesh snapshot owned by an EditMeshStore.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |

### MobilityReport

- **Kind**: `interface`
- **Signature**: `interface MobilityReport { coordinates; constraints; rank; mobility; grubler; planar; idle; idleJoints, … (+3) }`
- **Summary**: Degrees of freedom by formula and by the rank of the closure Jacobian.

| Member | Required | Type |
|---|---|---|
| `coordinates` | yes | `number` |
| `constraints` | yes | `number` |
| `rank` | yes | `number` |
| `mobility` | yes | `number` |
| `grubler` | yes | `number` |
| `planar` | yes | `boolean` |
| `idle` | yes | `number` |
| `idleJoints` | yes | `readonly string[]` |
| `overconstrained` | yes | `boolean` |
| `redundant` | yes | `number` |
| `actuation` | no | `{ readonly drivers: readonly string[]; readonly free: number; readonly underactuated: boolean; read…` |

### model

- **Kind**: `function`
- **Signature**: `(options?: ModelOptions) => Model`

### Model

- **Kind**: `class`
- **Signature**: `class Model { checkpoint(), diagnostics(), analyticSource(), readSnapshot(), select(), importMesh(), #validateSnapshotSource(), editSnapshot() }`

### ModelBoundSelection

- **Kind**: `interface`
- **Signature**: `interface ModelBoundSelection { kind; modelId; version; domain; ids; description }`
- **Summary**: Version- and session-bound resolved selection token rejecting cross-model or stale writes.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'bound-selection'` |
| `modelId` | yes | `number` |
| `version` | yes | `number` |
| `domain` | yes | `D` |
| `ids` | yes | `readonly number[]` |
| `description` | yes | `string` |

### ModelDiagnostics

- **Kind**: `interface`
- **Signature**: `interface ModelDiagnostics { inspection; validation; snapshot; checkpoints; steps; stepsTruncated; drawings; contours, … (+3) }`
- **Summary**: Build-only diagnostic companion of a captured session.

| Member | Required | Type |
|---|---|---|
| `inspection` | yes | `ModelInspection` |
| `validation` | yes | `ValidationReport` |
| `snapshot` | yes | `Uint8Array` |
| `checkpoints` | yes | `readonly Checkpoint[]` |
| `steps` | yes | `readonly StepSnapshot[]` |
| `stepsTruncated` | yes | `boolean` |
| `drawings` | yes | `readonly ResolvedDrawing[]` |
| `contours` | yes | `readonly Contour[]` |
| `surfaces` | yes | `readonly NamedSurface[]` |
| `featureLines` | yes | `readonly FeatureLine[]` |
| `provenance` | no | `ExportSidecar` |

### ModelingError

- **Kind**: `class`
- **Signature**: `class ModelingError`

### ModelingErrorCode

- **Kind**: `type`
- **Signature**: `type ModelingErrorCode = | 'model-selection-empty' | 'model-selection-cardinality' | 'model-invalid-argument' | 'model-precondition' | 'model-degenerate' | 'model-op-no-effect' | 'model-solver-diverg…`
- **Summary**: Closed failure vocabulary of the modeling kernel.

### ModelingErrorDetail

- **Kind**: `interface`
- **Signature**: `interface ModelingErrorDetail { site? }`

| Member | Required | Type |
|---|---|---|
| `site` | no | `ModelingSite` |

### ModelingSite

- **Kind**: `interface`
- **Signature**: `interface ModelingSite { op; opIndex; label? }`
- **Summary**: Where an operation was requested: the label (when authored) and operation sequence.

| Member | Required | Type |
|---|---|---|
| `op` | yes | `string` |
| `opIndex` | yes | `number` |
| `label` | no | `string` |

### ModelInspection

- **Kind**: `interface`
- **Signature**: `interface ModelInspection { faces; edges; vertices; tags; labels; materials; roles; output?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `number` |
| `edges` | yes | `number` |
| `vertices` | yes | `number` |
| `tags` | yes | `readonly string[]` |
| `labels` | yes | `readonly { readonly label: string; readonly roles: Readonly<Record<string, number>>; }[]` |
| `materials` | yes | `readonly string[]` |
| `roles` | yes | `Readonly<Record<PartRole, number>> & { readonly float: number }` |
| `output` | no | `string` |
| `normals` | no | `NormalMode` |
| `poisoned` | no | `ModelingError` |
| `journal` | yes | `readonly JournalEntry[]` |

### ModelOptions

- **Kind**: `interface`
- **Signature**: `interface ModelOptions { tolerance?; signal?; budget?; compute?; native?; rollbackOnInternal? }`

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `signal` | no | `{ readonly aborted: boolean }` |
| `budget` | no | `{ readonly faces?: number; readonly work?: number }` |
| `compute` | no | `ComputePolicy` |
| `native` | no | `ComputeBackend` |
| `rollbackOnInternal` | no | `boolean` |

### ModelSnapshot

- **Kind**: `type`
- **Signature**: `type ModelSnapshot = EditMesh & { readonly modelId: number; readonly version: number; readonly requestedAttributes: readonly CornerChannelName[]; }`
- **Summary**: Independent, read-only `EditMesh` projection of a `Model` session at a fixed mutation version.

### MotionReport

- **Kind**: `interface`
- **Signature**: `interface MotionReport { fps; frames; groups; concurrency; holds; readPoints }`

| Member | Required | Type |
|---|---|---|
| `fps` | yes | `number` |
| `frames` | yes | `number` |
| `groups` | yes | `Readonly<Record<string, readonly (readonly [number, number])[]>>` |
| `concurrency` | yes | `number` |
| `holds` | yes | `readonly (readonly [number, number])[]` |
| `readPoints` | yes | `readonly { readonly phase: string; readonly at: number; readonly held: number; }[]` |

### MotionReportOptions

- **Kind**: `interface`
- **Signature**: `interface MotionReportOptions { groups; main?; duration; fps?; still?; readPoints? }`

| Member | Required | Type |
|---|---|---|
| `groups` | yes | `Readonly<Record<string, readonly string[]>>` |
| `main` | no | `readonly string[]` |
| `duration` | yes | `number` |
| `fps` | no | `number` |
| `still` | no | `number` |
| `readPoints` | no | `readonly { readonly phase: string; readonly at: number }[]` |

### NamedSurface

- **Kind**: `interface`
- **Signature**: `interface NamedSurface { name; surface; inflections?; transition?; trims?; seams?; chord?; angle? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `surface` | yes | `NurbsSurface` |
| `inflections` | no | `{ readonly u?: number; readonly v?: number }` |
| `transition` | no | `PatchTransition` |
| `trims` | no | `readonly (readonly Point2[])[]` |
| `seams` | no | `readonly SurfaceSeam[]` |
| `chord` | no | `number` |
| `angle` | no | `number` |

### NormalMode

- **Kind**: `type`
- **Signature**: `type NormalMode = NormalShading & { readonly split?: 'seams'; }`
- **Summary**: Export normal mode.

### OffsetOptions

- **Kind**: `type`
- **Signature**: `type OffsetOptions = RegionOptions & Pick<RegionJobParams, 'join' | 'cap' | 'miterLimit' | 'arcTolerance'>`

### OpDiagnostic

- **Kind**: `interface`
- **Signature**: `interface OpDiagnostic { severity; message; detail? }`
- **Summary**: Non-fatal fact an operation reports alongside its result.

| Member | Required | Type |
|---|---|---|
| `severity` | yes | `'info' \| 'warn'` |
| `message` | yes | `string` |
| `detail` | no | `Readonly<Record<string, unknown>>` |

### OpReport

- **Kind**: `interface`
- **Signature**: `interface OpReport { op; opIndex; label?; status; roles; faces; vertices; error?, … (+2) }`
- **Summary**: What one operation call did; returned to the author and recorded in the journal.

| Member | Required | Type |
|---|---|---|
| `op` | yes | `string` |
| `opIndex` | yes | `number` |
| `label` | no | `string` |
| `status` | yes | `OpStatus` |
| `roles` | yes | `Readonly<RoleCounts>` |
| `faces` | yes | `number` |
| `vertices` | yes | `number` |
| `error` | no | `ModelingError` |
| `diagnostics` | no | `readonly OpDiagnostic[]` |
| `repair` | no | `RepairReport` |

### OpStatus

- **Kind**: `type`
- **Signature**: `type OpStatus = 'ok' | 'skipped' | 'failed'`

### PackOptions

- **Kind**: `interface`
- **Signature**: `interface PackOptions { resolution; padding; rotate?; orient?; normalize?; method?; stack?; snap?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `number` |
| `padding` | yes | `UvPadding` |
| `rotate` | no | `boolean \| { readonly step: 90 \| 45 }` |
| `orient` | no | `'minimal' \| 'straight' \| 'worldUp'` |
| `normalize` | no | `boolean` |
| `method` | no | `'skyline' \| 'raster'` |
| `stack` | no | `boolean \| 'mirrored'` |
| `snap` | no | `boolean` |
| `groups` | no | `readonly string[]` |
| `fill` | no | `'proportional' \| 'tight'` |
| `tiles` | no | `{ readonly across: number; readonly down?: number; readonly by: 'group' \| 'zone' \| 'fit'; readonly …` |
| `priority` | no | `Readonly<Record<string, number>>` |
| `density` | no | `{ readonly target?: number; readonly tolerance?: number; readonly parts?: Readonly<Record<string, n…` |
| `resolveOverlaps` | no | `number` |
| `with` | no | `readonly Model[]` |
| `channel` | no | `UvChannel` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### ParametricCurveOptions

- **Kind**: `interface`
- **Signature**: `interface ParametricCurveOptions { domain?; tolerance?; segments? }`

| Member | Required | Type |
|---|---|---|
| `domain` | no | `readonly [number, number]` |
| `tolerance` | no | `number` |
| `segments` | no | `number` |

### ParametricSurfaceFn

- **Kind**: `type`
- **Signature**: `type ParametricSurfaceFn = (u: number, v: number) => ParametricSurfacePoint`

### ParametricSurfacePoint

- **Kind**: `type`
- **Signature**: `type ParametricSurfacePoint = Tuple3 | SurfaceSample`

### PartGroup

- **Kind**: `interface`
- **Signature**: `interface PartGroup { tag; group?; where? }`
- **Summary**: One part of a bake group map: faces carrying `tag` (inside `where`) bake as group `group` (default: the tag).

| Member | Required | Type |
|---|---|---|
| `tag` | yes | `string` |
| `group` | no | `string` |
| `where` | no | `FaceSelector` |

### PartRole

- **Kind**: `type`
- **Signature**: `type PartRole = 'form' | 'detail' | 'tool'`
- **Summary**: What a part is for: `form` makes up the body the low keeps, `detail` (bolts, vents, recesses) is left to the bake, `tool` (cutters, blank profiles) shapes a form.

### PartVisibility

- **Kind**: `interface`
- **Signature**: `interface PartVisibility { part; role; faces; area; visible; views; tags }`

| Member | Required | Type |
|---|---|---|
| `part` | yes | `number` |
| `role` | yes | `PartRole` |
| `faces` | yes | `number` |
| `area` | yes | `number` |
| `visible` | yes | `number` |
| `views` | yes | `number` |
| `tags` | yes | `readonly string[]` |

### PatchLayoutSpec

- **Kind**: `interface`
- **Signature**: `interface PatchLayoutSpec { name?; patches; featureLines?; blends?; corners? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `patches` | yes | `readonly LayoutPatch[]` |
| `featureLines` | no | `readonly string[]` |
| `blends` | no | `readonly SurfaceBlend[]` |
| `corners` | no | `readonly SurfaceCorner[]` |

### PatchUvMode

- **Kind**: `type`
- **Signature**: `type PatchUvMode = (typeof PATCH_UV_MODES)[number]`

### path

- **Kind**: `const`
- **Signature**: `{ polyline: (points: readonly Tuple3[], bend?: PathBend) => PathSpec; catmullRom: (points: readonly Tuple3[], segmentsOrOptions?: number | { readonly segments?: number; readonly tolerance?: number; }…`
- **Summary**: Builders and shared arc-length sampler for 3D paths.

### PathBend

- **Kind**: `type`
- **Signature**: `type PathBend = { readonly radius: number; } & SegmentsOrTolerance<{ readonly segments?: number; }>`
- **Summary**: Corner rounding of a polyline: each corner becomes a circular arc of `radius`.

### PathExtrudeOptions

- **Kind**: `interface`
- **Signature**: `interface PathExtrudeOptions { path; frame?; up?; scale?; twist? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `PathInput` |
| `frame` | no | `FrameMode` |
| `up` | no | `Tuple3` |
| `scale` | no | `number \| readonly number[]` |
| `twist` | no | `number \| readonly number[]` |

### PathInput

- **Kind**: `type`
- **Signature**: `type PathInput = PathSpec | readonly Tuple3[] | SampledPath`
- **Summary**: A path input: a declarative spec, a bare point list (polyline), or an already-sampled `SampledPath`.

### PathInterpolation

- **Kind**: `type`
- **Signature**: `type PathInterpolation = 'linear' | 'smooth' | 'step' | 'hermite'`
- **Summary**: `smooth` eases in and out of every key (zero joint velocity at keys); `hermite` passes through keys with velocity (Steffen's monotone cubic: no overshoot between keys, zero velocity only at each joint

### PathSampleOptions

- **Kind**: `interface`
- **Signature**: `interface PathSampleOptions { closed?; frame?; up?; rail?; tolerance? }`

| Member | Required | Type |
|---|---|---|
| `closed` | no | `boolean` |
| `frame` | no | `FrameMode` |
| `up` | no | `Tuple3` |
| `rail` | no | `PathInput` |
| `tolerance` | no | `number` |

### PathSpec

- **Kind**: `type`
- **Signature**: `type PathSpec = | { readonly kind: 'polyline'; readonly points: readonly Tuple3[]; readonly bend?: PathBend; } | { readonly kind: 'catmullRom'; readonly points: readonly Tuple3[]; readonly segments?:…`
- **Summary**: A 3D path specification.

### PathStationsOptions

- **Kind**: `type`
- **Signature**: `type PathStationsOptions = | { readonly count: number; readonly start?: number; readonly end?: number; readonly side?: 'in' | 'out'; } | { readonly spacing: number; readonly start?: number; readonly …`

### PhaseClaim

- **Kind**: `interface`
- **Signature**: `interface PhaseClaim { phase; u; parts; unclaimed; count; volume; bounds }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `string` |
| `u` | yes | `readonly [number, number]` |
| `parts` | yes | `readonly string[]` |
| `unclaimed` | yes | `readonly string[]` |
| `count` | yes | `number` |
| `volume` | yes | `number` |
| `bounds` | yes | `readonly [Tuple3, Tuple3] \| null` |

### PhaseClaimsCode

- **Kind**: `type`
- **Signature**: `type PhaseClaimsCode = 'static-conflict' | 'concurrent-conflict' | 'nothing-checked'`

### PhaseClaimsOptions

- **Kind**: `interface`
- **Signature**: `interface PhaseClaimsOptions { voxel; phases; contacts? }`

| Member | Required | Type |
|---|---|---|
| `voxel` | yes | `number` |
| `phases` | yes | `readonly { readonly id: string; readonly u: readonly [number, number]; readonly joints?: readonly s…` |
| `contacts` | no | `readonly DesignedContact[]` |

### PhaseClaimsReport

- **Kind**: `interface`
- **Signature**: `interface PhaseClaimsReport { voxel; claims; conflicts; pass; issues; coverage }`
- **Summary**: `issues` holds one entry per conflict, plus `nothing-checked` when no part was evaluated.

| Member | Required | Type |
|---|---|---|
| `voxel` | yes | `number` |
| `claims` | yes | `readonly PhaseClaim[]` |
| `conflicts` | yes | `readonly ClaimConflict[]` |
| `pass` | yes | `boolean` |
| `issues` | yes | `readonly Issue<PhaseClaimsCode>[]` |
| `coverage` | yes | `Coverage<PhaseClaimsCode>` |

### PinRule

- **Kind**: `type`
- **Signature**: `type PinRule = 'boundary' | 'sharp' | Selector<'face' | 'edge' | 'vert'>`
- **Summary**: Vertices a solve keeps in place: mesh-boundary vertices, vertices on sharp edges, or the vertices of a face, edge or vertex selection.

### PlaneCutOptions

- **Kind**: `interface`
- **Signature**: `interface PlaneCutOptions { keep; fillHoles? }`

| Member | Required | Type |
|---|---|---|
| `keep` | yes | `'positive' \| 'negative'` |
| `fillHoles` | no | `boolean` |

### PlaneOptions

- **Kind**: `interface`
- **Signature**: `interface PlaneOptions { width; height; widthSegments?; heightSegments?; center? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `widthSegments` | no | `number` |
| `heightSegments` | no | `number` |
| `center` | no | `Tuple3` |

### Point2

- **Kind**: `type`
- **Signature**: `type Point2 = readonly [number, number]`
- **Summary**: A 2D point: `[x, y]` for outlines, `[radius, y]` for revolve profiles.

### PolygonOptions

- **Kind**: `interface`
- **Signature**: `interface PolygonOptions { points }`

| Member | Required | Type |
|---|---|---|
| `points` | yes | `readonly Tuple3[]` |

### Pose

- **Kind**: `type`
- **Signature**: `type Pose = Readonly<Record<string, JointValue>>`
- **Summary**: Joint values by name; joints left out stay at rest (0).

### PoseKey

- **Kind**: `interface`
- **Signature**: `interface PoseKey { u; pose }`

| Member | Required | Type |
|---|---|---|
| `u` | yes | `number` |
| `pose` | yes | `Pose` |

### PoseOptions

- **Kind**: `interface`
- **Signature**: `interface PoseOptions { limits? }`

| Member | Required | Type |
|---|---|---|
| `limits` | no | `LimitMode` |

### PosePath

- **Kind**: `interface`
- **Signature**: `interface PosePath { keys; interpolation? }`
- **Summary**: A transformation path: keyed poses over u in [0, 1].

| Member | Required | Type |
|---|---|---|
| `keys` | yes | `readonly PoseKey[]` |
| `interpolation` | no | `PathInterpolation` |

### PoseReport

- **Kind**: `interface`
- **Signature**: `interface PoseReport { hips?; shoulders?; counterTilt?; centroid; support; margin?; feet; silhouette, … (+3) }`
- **Summary**: Objective geometric and physical measurements of a posed rig.

| Member | Required | Type |
|---|---|---|
| `hips` | no | `number` |
| `shoulders` | no | `number` |
| `counterTilt` | no | `number` |
| `centroid` | yes | `Tuple3` |
| `support` | yes | `readonly Point2[]` |
| `margin` | no | `number` |
| `feet` | yes | `readonly { readonly part: string; readonly gap: number; readonly grounded: boolean; }[]` |
| `silhouette` | yes | `{ readonly fill: number; readonly width: number; readonly height: number; readonly negativeSpace: n…` |
| `lineOfAction` | yes | `{ readonly deviation: number; readonly left: number; readonly right: number; }` |
| `massless` | yes | `readonly string[]` |
| `clamped` | yes | `readonly Clamp[]` |

### PoseReportOptions

- **Kind**: `interface`
- **Signature**: `interface PoseReportOptions { front?; ground?; up?; hips?; shoulders?; feet?; contact?; density?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `front` | no | `Tuple3` |
| `ground` | no | `number` |
| `up` | no | `Tuple3` |
| `hips` | no | `readonly [string, string]` |
| `shoulders` | no | `readonly [string, string]` |
| `feet` | no | `readonly string[]` |
| `contact` | no | `number` |
| `density` | no | `number \| Readonly<Record<string, number>>` |
| `limits` | no | `LimitMode` |

### PoseResult

- **Kind**: `interface`
- **Signature**: `interface PoseResult { joints; clamped }`

| Member | Required | Type |
|---|---|---|
| `joints` | yes | `readonly JointPose[]` |
| `clamped` | yes | `readonly Clamp[]` |

### PreserveLevel

- **Kind**: `type`
- **Signature**: `type PreserveLevel = boolean | 'pin'`
- **Summary**: How a feature class constrains simplify and remesh (design 5.6): `true` keeps its curves (vertices slide along them, curve ends stay), `'pin'` also freezes every vertex and edge on them, `false` lets 

### PreserveOptions

- **Kind**: `interface`
- **Signature**: `interface PreserveOptions { boundaries?; sharp?; labels?; uvSeams?; materials? }`

| Member | Required | Type |
|---|---|---|
| `boundaries` | no | `PreserveLevel` |
| `sharp` | no | `PreserveLevel` |
| `labels` | no | `PreserveLevel` |
| `uvSeams` | no | `PreserveLevel` |
| `materials` | no | `PreserveLevel` |

### ProjectionMode

- **Kind**: `type`
- **Signature**: `type ProjectionMode = 'box' | 'planar' | 'cylinder'`

### ProjectOptions

- **Kind**: `interface`
- **Signature**: `interface ProjectOptions { mode; axis?; scale; channel? }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `ProjectionMode` |
| `axis` | no | `Axis` |
| `scale` | yes | `number` |
| `channel` | no | `'uv0' \| 'uv1'` |

### QuadMetrics

- **Kind**: `interface`
- **Signature**: `interface QuadMetrics { quads; triangles; polygons; quadAreaRatio; planarityP99; regularValence; highValence }`
- **Summary**: Quad-dominance facts of faces: quad share of the area, quad planarity p99 and vertex valence.

| Member | Required | Type |
|---|---|---|
| `quads` | yes | `number` |
| `triangles` | yes | `number` |
| `polygons` | yes | `number` |
| `quadAreaRatio` | yes | `number` |
| `planarityP99` | yes | `number` |
| `regularValence` | yes | `number` |
| `highValence` | yes | `number` |

### QuadOptions

- **Kind**: `interface`
- **Signature**: `interface QuadOptions { maxAngle?; maxPlanarity? }`

| Member | Required | Type |
|---|---|---|
| `maxAngle` | no | `number` |
| `maxPlanarity` | no | `number` |

### QuadricKind

- **Kind**: `type`
- **Signature**: `type QuadricKind = 'plane' | 'volume' | 'attribute'`
- **Summary**: QEM error terms: plane quadrics, plus a volume-preserving constraint, plus a vertex-normal attribute quadric.

### Range

- **Kind**: `type`
- **Signature**: `type Range = readonly [number, number]`

### Region2

- **Kind**: `type`
- **Signature**: `type Region2 = readonly Shape2[]`
- **Summary**: A region: disjoint shapes, each an outline with holes.

### region2d

- **Kind**: `const`
- **Signature**: `{ union: (a: RegionInput, b: RegionInput, options?: RegionOptions) => Result<RegionResult, ModelingError>; difference: (a: RegionInput, b: RegionInput, options?: RegionOptions) => Result<RegionResult…`
- **Summary**: 2D regions (design 13): outlines with holes for contours, text and panel layouts.

### RegionInput

- **Kind**: `type`
- **Signature**: `type RegionInput = Region2 | Shape2 | readonly Point2[]`
- **Summary**: A region, one shape, or one counter-clockwise outline.

### RegionJobParams

- **Kind**: `interface`
- **Signature**: `interface RegionJobParams { operation; tolerance; delta?; join?; cap?; miterLimit?; arcTolerance? }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `RegionOperation` |
| `tolerance` | yes | `number` |
| `delta` | no | `number` |
| `join` | no | `'round' \| 'miter' \| 'bevel'` |
| `cap` | no | `'round' \| 'butt' \| 'square'` |
| `miterLimit` | no | `number` |
| `arcTolerance` | no | `number` |

### RegionMode

- **Kind**: `type`
- **Signature**: `type RegionMode = (typeof REGION_MODES)[number]`

### RegionOperation

- **Kind**: `type`
- **Signature**: `type RegionOperation = 'union' | 'difference' | 'intersection' | 'xor' | 'offset' | 'stroke'`
- **Summary**: 2D region operations: booleans of two regions, or offset/stroke of one.

### RegionOptions

- **Kind**: `interface`
- **Signature**: `interface RegionOptions { tolerance?; compute? }`

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `compute` | no | `ComputeOptions` |

### RegionResult

- **Kind**: `type`
- **Signature**: `type RegionResult = Omit<ComputeJobResult<'region'>, 'outputs'> & { readonly region: Region2; }`
- **Summary**: A region result with the job report and per-ring edge provenance.

### ReleaseFace

- **Kind**: `interface`
- **Signature**: `interface ReleaseFace { neighbour; gap }`
- **Summary**: A face of the released part beside a neighbour, its draft against the part's motion.

| Member | Required | Type |
|---|---|---|
| `neighbour` | yes | `string` |
| `gap` | yes | `number` |

### ReleaseOptions

- **Kind**: `interface`
- **Signature**: `interface ReleaseOptions { u?; near?; warn? }`

| Member | Required | Type |
|---|---|---|
| `u` | no | `number` |
| `near` | no | `number` |
| `warn` | no | `number` |

### ReleaseReport

- **Kind**: `interface`
- **Signature**: `interface ReleaseReport { part; u; faces; critical; undercut }`

| Member | Required | Type |
|---|---|---|
| `part` | yes | `string` |
| `u` | yes | `number` |
| `faces` | yes | `readonly ReleaseFace[]` |
| `critical` | yes | `readonly number[]` |
| `undercut` | yes | `readonly number[]` |

### RemeshConstraints

- **Kind**: `interface`
- **Signature**: `interface RemeshConstraints { boundary; sharp; seam; material; label }`
- **Summary**: Feature classes of the shared constraint generator (design 5.6 `constrain`).

| Member | Required | Type |
|---|---|---|
| `boundary` | yes | `ConstraintLevel` |
| `sharp` | yes | `ConstraintLevel` |
| `seam` | yes | `ConstraintLevel` |
| `material` | yes | `ConstraintLevel` |
| `label` | yes | `ConstraintLevel` |

### RemeshJobParams

- **Kind**: `interface`
- **Signature**: `interface RemeshJobParams { operation; faces; constraints; targetFaces?; maxError?; quadric?; clearance?; maxAspect?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `RemeshOperation` |
| `faces` | yes | `readonly number[] \| 'all'` |
| `constraints` | yes | `RemeshConstraints` |
| `targetFaces` | no | `number` |
| `maxError` | no | `number` |
| `quadric` | no | `QuadricKind` |
| `clearance` | no | `number` |
| `maxAspect` | no | `number` |
| `maxValence` | no | `number` |
| `silhouette` | no | `{ readonly eyes: readonly Tuple3[]; readonly weight: number }` |
| `targetEdgeLength` | no | `number` |
| `adaptive` | no | `{ readonly error: number; readonly minEdge: number }` |
| `iterations` | no | `number` |
| `smoothing` | no | `number` |
| `direction` | no | `RemeshDirection` |

### RemeshOperation

- **Kind**: `type`
- **Signature**: `type RemeshOperation = 'simplify' | 'isotropic' | 'tiling'`
- **Summary**: `simplify` collapses edges by quadric error; `isotropic` splits, collapses, flips and smooths toward one edge length.

### RemeshOptions

- **Kind**: `interface`
- **Signature**: `interface RemeshOptions { targetEdgeLength; iterations; smoothing?; clearance?; adaptive?; direction?; preserve?; compute?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `targetEdgeLength` | yes | `number` |
| `iterations` | yes | `number` |
| `smoothing` | no | `number` |
| `clearance` | no | `number` |
| `adaptive` | no | `{ readonly error: number; readonly minEdge: number }` |
| `direction` | no | `{ readonly guides: readonly FlowGuide[] \| 'principal'; readonly anisotropy?: number; readonly const…` |
| `preserve` | no | `PreserveOptions` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### RepairReport

- **Kind**: `type`
- **Signature**: `type RepairReport = | (RepairBase & { readonly op: 'weld'; readonly collapsedFaces: number }) | (RepairBase & { readonly op: 'resolveTJunctions' }) | (RepairBase & { readonly op: 'weldEdgeSequence'; …`
- **Summary**: What a repair operation changed; `sites[0]` is its largest departure from the input.

### RepairSite

- **Kind**: `interface`
- **Signature**: `interface RepairSite { at; deviation }`
- **Summary**: One repair event: where it happened and how far the result departs from the input, in meters.

| Member | Required | Type |
|---|---|---|
| `at` | yes | `Tuple3` |
| `deviation` | yes | `number` |

### RevolveOptions

- **Kind**: `interface`
- **Signature**: `interface RevolveOptions { points; segments; angle? }`

| Member | Required | Type |
|---|---|---|
| `points` | yes | `readonly Point2[]` |
| `segments` | yes | `number` |
| `angle` | no | `number` |

### rig

- **Kind**: `function`
- **Signature**: `(source: Model, spec: RigSpec) => Rig`
- **Summary**: A rig over `source` (see `Rig`).

### Rig

- **Kind**: `class`
- **Signature**: `class Rig { partFaces(), bindRigid(), bindAuto(), weights(), parts(), pose(), solve(), mobility() }`
- **Summary**: A rig over one modeling session: the joint table plus rigid part bindings.

### RigClipSpec

- **Kind**: `interface`
- **Signature**: `interface RigClipSpec { name; path; duration; frameRate?; loop? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `path` | yes | `PosePath` |
| `duration` | yes | `number` |
| `frameRate` | no | `number` |
| `loop` | no | `boolean` |

### RigExportForm

- **Kind**: `type`
- **Signature**: `type RigExportForm = 'rigid' | 'skinned'`
- **Summary**: `rigid` (default): one mesh per part in its joint's rest frame, parented under joint entities (no `bindAuto` regions).

### RigFinishOptions

- **Kind**: `interface`
- **Signature**: `interface RigFinishOptions { key; packageId; form?; normals?; path?; clips?; materials?; duration?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `packageId` | yes | `PackageId` |
| `form` | no | `RigExportForm` |
| `normals` | no | `NormalMode` |
| `path` | no | `PosePath` |
| `clips` | no | `readonly RigClipSpec[]` |
| `materials` | no | `Readonly<Record<string, string>>` |
| `duration` | no | `number` |
| `frameRate` | no | `number` |

### RigPart

- **Kind**: `interface`
- **Signature**: `interface RigPart { name; joint; faces; closed }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `joint` | yes | `string` |
| `faces` | yes | `number` |
| `closed` | yes | `boolean` |

### RigSpec

- **Kind**: `interface`
- **Signature**: `interface RigSpec { joints; contacts?; loops? }`

| Member | Required | Type |
|---|---|---|
| `joints` | yes | `readonly JointSpec[]` |
| `contacts` | no | `readonly DesignedContact[]` |
| `loops` | no | `readonly LoopSpec[]` |

### RigSweepOptions

- **Kind**: `interface`
- **Signature**: `interface RigSweepOptions { voxel; parts?; u? }`

| Member | Required | Type |
|---|---|---|
| `voxel` | yes | `number` |
| `parts` | no | `readonly string[]` |
| `u` | no | `readonly [number, number]` |

### RoleCounts

- **Kind**: `type`
- **Signature**: `type RoleCounts = Record<string, number>`
- **Summary**: Number of faces an operation produced or moved, per role.

### SampledPath

- **Kind**: `interface`
- **Signature**: `interface SampledPath { kind; length; closed; tolerance; mode; up; smooth; frames, … (+3) }`
- **Summary**: Reusable sampled path evaluation table holding cumulative arc length `s`, positions, tangents and orthonormal section frames `(x, y, tangent)` for shared consumption by `model().sweep` and project par

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'sampled'` |
| `length` | yes | `number` |
| `closed` | yes | `boolean` |
| `tolerance` | yes | `number` |
| `mode` | yes | `FrameMode` |
| `up` | yes | `Tuple3` |
| `smooth` | yes | `boolean` |
| `frames` | yes | `readonly Frame[]` |
| `rail` | no | `SampledPath` |
| `frameAt` | yes | `(distance: number, options?: FrameAtOptions) => Result<Frame, ModelingError>` |
| `stations` | yes | `(options: PathStationsOptions) => Result<Frame[], ModelingError>` |

### ScanOptions

- **Kind**: `interface`
- **Signature**: `interface ScanOptions { step?; maxTravel?; refine?; clearance? }`

| Member | Required | Type |
|---|---|---|
| `step` | no | `number` |
| `maxTravel` | no | `number` |
| `refine` | no | `number` |
| `clearance` | no | `number` |

### ScanPair

- **Kind**: `interface`
- **Signature**: `interface ScanPair { parts; status; firstContact; firstConfirmed?; maxDepth; maxDepthAt; maxReach; basis, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `readonly [string, string]` |
| `status` | yes | `ScanStatus` |
| `firstContact` | yes | `number` |
| `firstConfirmed` | no | `number` |
| `maxDepth` | yes | `number` |
| `maxDepthAt` | yes | `number` |
| `maxReach` | yes | `number` |
| `basis` | yes | `InterferenceBasis` |
| `minDistance` | no | `number` |
| `minDistanceAt` | no | `number` |

### ScanReport

- **Kind**: `interface`
- **Signature**: `interface ScanReport { pass; step; maxTravel; clearance?; samples; evaluated; pairs; clamped, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `step` | yes | `number` |
| `maxTravel` | yes | `number` |
| `clearance` | no | `number` |
| `samples` | yes | `readonly ScanSample[]` |
| `evaluated` | yes | `number` |
| `pairs` | yes | `readonly ScanPair[]` |
| `clamped` | yes | `readonly (Clamp & { readonly u: number })[]` |
| `fits` | no | `readonly FitCheck[]` |

### ScanSample

- **Kind**: `interface`
- **Signature**: `interface ScanSample { u; confirmed; candidates; designed; clearances? }`

| Member | Required | Type |
|---|---|---|
| `u` | yes | `number` |
| `confirmed` | yes | `number` |
| `candidates` | yes | `number` |
| `designed` | yes | `number` |
| `clearances` | no | `number` |

### ScanStatus

- **Kind**: `type`
- **Signature**: `type ScanStatus = InterferenceStatus | 'clearance'`
- **Summary**: The DMU classes along a path: `confirmed` (clash) and `candidate` (undesigned contact) as at a pose, `clearance` (closer than the threshold, never touching) and `designed`.

### SeamSource

- **Kind**: `type`
- **Signature**: `type SeamSource = 'marked' | 'sharp' | EdgeSelector`
- **Summary**: Seam source of an unwrap: marked seams, marked seams plus sharp edges, or marked seams plus a selection.

### SeamVisibilityOptions

- **Kind**: `interface`
- **Signature**: `interface SeamVisibilityOptions { channel?; views?; occluders?; minHidden?; resolution? }`

| Member | Required | Type |
|---|---|---|
| `channel` | no | `CornerChannelName` |
| `views` | no | `number` |
| `occluders` | no | `readonly PartRole[]` |
| `minHidden` | no | `number` |
| `resolution` | no | `number` |

### SeamVisibilityReport

- **Kind**: `interface`
- **Signature**: `interface SeamVisibilityReport { views; seams; length; hiddenScore; visibleLength; chains; exposed; byIsland }`

| Member | Required | Type |
|---|---|---|
| `views` | yes | `number` |
| `seams` | yes | `number` |
| `length` | yes | `number` |
| `hiddenScore` | yes | `number` |
| `visibleLength` | yes | `number` |
| `chains` | yes | `readonly SeamChain[]` |
| `exposed` | yes | `number` |
| `byIsland` | yes | `readonly SeamIslandScore[]` |

### sel

- **Kind**: `const`
- **Signature**: `{ edges: { all(): EdgeSelector; dihedral(compare: ">" | "<", degrees: number): EdgeSelector; meshBoundary(): EdgeSelector; parallel(axis: Axis, degrees?: number): EdgeSelector; perpendicular(axis: Ax…`
- **Summary**: The `sel` namespace authors write against.

### Selector

- **Kind**: `class`
- **Signature**: `class Selector { isPureAst(), encode(), invalid(), evaluate(), and(), or(), minus(), not() }`
- **Summary**: Selector expression.

### SelectorAst

- **Kind**: `type`
- **Signature**: `type SelectorAst = | { readonly op: 'all'; readonly domain: Domain } | { readonly op: 'tag'; readonly name: string } | { readonly op: 'createdBy'; readonly label: string; readonly role?: string } | {…`
- **Summary**: Pure-data selector AST (serializable across JS <-> Rust/WASM without closures).

### SelectorUse

- **Kind**: `interface`
- **Signature**: `interface SelectorUse { text; domain; matched; assert; provenance; signature }`
- **Summary**: One resolved selector argument of an operation: its text, what it matched and what it asserted.

| Member | Required | Type |
|---|---|---|
| `text` | yes | `string` |
| `domain` | yes | `Domain` |
| `matched` | yes | `number` |
| `assert` | yes | `Cardinality` |
| `provenance` | yes | `readonly string[]` |
| `signature` | yes | `string` |

### Severity

- **Kind**: `type`
- **Signature**: `type Severity = 'error' | 'warn' | 'info'`
- **Summary**: How much a reported issue matters: `error` and `warn` fail a check, `info` records a fact.

### Shape2

- **Kind**: `interface`
- **Signature**: `interface Shape2 { outer; holes? }`
- **Summary**: A shape: one counter-clockwise outline and clockwise holes (any input order is normalized).

| Member | Required | Type |
|---|---|---|
| `outer` | yes | `readonly Point2[]` |
| `holes` | no | `readonly (readonly Point2[])[]` |

### ShellDirection

- **Kind**: `type`
- **Signature**: `type ShellDirection = 'in' | 'out' | 'both'`
- **Summary**: Which side of the selected surface the wall grows to: against its normals, along them, or half each.

### ShellFlange

- **Kind**: `interface`
- **Signature**: `interface ShellFlange { reach; depth; radius?; round? }`

| Member | Required | Type |
|---|---|---|
| `reach` | yes | `number` |
| `depth` | yes | `number` |
| `radius` | no | `number` |
| `round` | no | `number` |

### ShellOptions

- **Kind**: `interface`
- **Signature**: `interface ShellOptions { thickness; direction?; clamp?; flange?; taper? }`

| Member | Required | Type |
|---|---|---|
| `thickness` | yes | `number` |
| `direction` | no | `ShellDirection` |
| `clamp` | no | `boolean` |
| `flange` | no | `ShellFlange \| readonly ShellFlange[]` |
| `taper` | no | `number` |

### ShrinkwrapMode

- **Kind**: `type`
- **Signature**: `type ShrinkwrapMode = 'nearest' | 'project'`
- **Summary**: How a wrapped vertex finds its surface point.

### ShrinkwrapOptions

- **Kind**: `interface`
- **Signature**: `interface ShrinkwrapOptions { mode?; direction?; offset?; maxDistance?; falloff? }`

| Member | Required | Type |
|---|---|---|
| `mode` | no | `ShrinkwrapMode` |
| `direction` | no | `Tuple3 \| 'normal'` |
| `offset` | no | `number` |
| `maxDistance` | no | `number` |
| `falloff` | no | `Falloff` |

### SignedAxis

- **Kind**: `type`
- **Signature**: `type SignedAxis = '+x' | '-x' | '+y' | '-y' | '+z' | '-z'`

### SimplifyOptions

- **Kind**: `interface`
- **Signature**: `interface SimplifyOptions { targetFaces?; maxError?; quadric?; clearance?; maxAspect?; maxValence?; silhouette?; preserve?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `targetFaces` | no | `number` |
| `maxError` | no | `number` |
| `quadric` | no | `QuadricKind` |
| `clearance` | no | `number` |
| `maxAspect` | no | `number` |
| `maxValence` | no | `number` |
| `silhouette` | no | `{ readonly views: readonly PerspectiveView[]; readonly weight: number }` |
| `preserve` | no | `PreserveOptions` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### sketch

- **Kind**: `const`
- **Signature**: `{ solve(spec: SketchSpec, options?: SketchOptions): Result<SketchSolution, ModelingError>; }`
- **Summary**: Constraint sketch: named points, line and arc curves and geometric relations solve together by Levenberg-Marquardt (the rig-loop `leastSquares`), starting from the given coordinates, into the closed p

### SketchConstraint

- **Kind**: `type`
- **Signature**: `type SketchConstraint = | { readonly kind: 'coincident'; readonly a: string; readonly b: string } | { readonly kind: 'fix'; readonly point: string; readonly at?: Point2 } | { readonly kind: 'horizont…`
- **Summary**: One geometric relation.

### SketchCurve

- **Kind**: `type`
- **Signature**: `type SketchCurve = | { readonly kind: 'line'; readonly a: string; readonly b: string } | { readonly kind: 'arc'; readonly center: string; readonly from: string; readonly to: string }`
- **Summary**: A profile edge between named points.

### SketchOptions

- **Kind**: `interface`
- **Signature**: `interface SketchOptions { tolerance?; arcTolerance? }`

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `arcTolerance` | no | `number` |

### SketchSolution

- **Kind**: `interface`
- **Signature**: `interface SketchSolution { region; points; residual; dof; free }`

| Member | Required | Type |
|---|---|---|
| `region` | yes | `Region2` |
| `points` | yes | `Readonly<Record<string, Point2>>` |
| `residual` | yes | `number` |
| `dof` | yes | `number` |
| `free` | yes | `readonly string[]` |

### SketchSpec

- **Kind**: `interface`
- **Signature**: `interface SketchSpec { points; curves; constraints }`

| Member | Required | Type |
|---|---|---|
| `points` | yes | `Readonly<Record<string, Point2>>` |
| `curves` | yes | `Readonly<Record<string, SketchCurve>>` |
| `constraints` | yes | `readonly SketchConstraint[]` |

### SkinBindJobParams

- **Kind**: `interface`
- **Signature**: `interface SkinBindJobParams { bones; resolution; stiffness; smoothing; smoothingStrength; maxInfluences; prune; pins? }`
- **Summary**: Automatic skin weights (geodesic voxel route, then cotan smoothing and cleanup).

| Member | Required | Type |
|---|---|---|
| `bones` | yes | `readonly SkinBone[]` |
| `resolution` | yes | `number` |
| `stiffness` | yes | `number` |
| `smoothing` | yes | `number` |
| `smoothingStrength` | yes | `number` |
| `maxInfluences` | yes | `number` |
| `prune` | yes | `number` |
| `pins` | no | `readonly number[]` |

### SkinBone

- **Kind**: `interface`
- **Signature**: `interface SkinBone { root; tips }`
- **Summary**: One influence of `skin.bind`: a bone fan from its root to every child joint (or the root alone).

| Member | Required | Type |
|---|---|---|
| `root` | yes | `Tuple3` |
| `tips` | yes | `readonly Tuple3[]` |

### SkinWeights

- **Kind**: `interface`
- **Signature**: `interface SkinWeights { part; vertices; joints; weights; status; report; locations }`
- **Summary**: The automatic weights of one `bindAuto` region, from the `skin.bind` compute job.

| Member | Required | Type |
|---|---|---|
| `part` | yes | `string` |
| `vertices` | yes | `Int32Array` |
| `joints` | yes | `Uint16Array` |
| `weights` | yes | `Float32Array` |
| `status` | yes | `'ok' \| 'partial'` |
| `report` | yes | `ComputeJobReport` |
| `locations` | yes | `readonly ComputeLocation[]` |

### SmoothOperation

- **Kind**: `interface`
- **Signature**: `interface SmoothOperation { implicit }`
- **Summary**: `m.smooth(...)` (Taubin) with its solved variant `m.smooth.implicit(...)`.

| Member | Required | Type |
|---|---|---|
| `implicit` | yes | `(target: FaceSelector \| VertSelector \| undefined, options: ImplicitSmoothOptions) => OpReport` |

### SmoothOptions

- **Kind**: `interface`
- **Signature**: `interface SmoothOptions { iterations; lambda?; mu?; pin? }`

| Member | Required | Type |
|---|---|---|
| `iterations` | yes | `number` |
| `lambda` | no | `number` |
| `mu` | no | `number` |
| `pin` | no | `{ readonly boundary?: boolean; readonly sharp?: boolean }` |

### SnapshotReadOptions

- **Kind**: `interface`
- **Signature**: `interface SnapshotReadOptions { attributes? }`

| Member | Required | Type |
|---|---|---|
| `attributes` | no | `readonly CornerChannelName[]` |

### SoftOptions

- **Kind**: `interface`
- **Signature**: `interface SoftOptions { falloff?; symmetry? }`
- **Summary**: Options of `translate`, `rotate` and `scale` that turn them into soft (proportional) edits.

| Member | Required | Type |
|---|---|---|
| `falloff` | no | `Falloff` |
| `symmetry` | no | `'x'` |

### SolveMethod

- **Kind**: `type`
- **Signature**: `type SolveMethod = 'cg' | 'pcg-jacobi' | 'cgls'`

### SolveSparseParams

- **Kind**: `interface`
- **Signature**: `interface SolveSparseParams { method; tolerance?; maxIterations?; precondition? }`
- **Summary**: Sparse linear solve: `cg` / `pcg-jacobi` take a symmetric positive definite matrix, `cgls` solves min ||A x - b|| without forming A^T A.

| Member | Required | Type |
|---|---|---|
| `method` | yes | `SolveMethod` |
| `tolerance` | no | `number` |
| `maxIterations` | no | `number` |
| `precondition` | no | `'jacobi' \| 'none'` |

### SourceFaceProvenance

- **Kind**: `interface`
- **Signature**: `interface SourceFaceProvenance { face }`
- **Summary**: Per output face (in the output's FXEM face order): the input FXEM face it refines.

| Member | Required | Type |
|---|---|---|
| `face` | yes | `Int32Array` |

### SourceSite

- **Kind**: `interface`
- **Signature**: `interface SourceSite { path; line; column }`
- **Summary**: Author source location of a journal entry or checkpoint (captured sessions only).

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `line` | yes | `number` |
| `column` | yes | `number` |

### SphereOptions

- **Kind**: `type`
- **Signature**: `type SphereOptions = { readonly radius: number; readonly center?: Tuple3; } & MetricUv & SegmentsOrTolerance<{ readonly widthSegments: number; readonly heightSegments: number; }>`

### SpherizeOptions

- **Kind**: `interface`
- **Signature**: `interface SpherizeOptions { factor; center?; radii?; falloff? }`

| Member | Required | Type |
|---|---|---|
| `factor` | yes | `number` |
| `center` | no | `Tuple3` |
| `radii` | no | `Tuple3` |
| `falloff` | no | `Falloff` |

### StepSnapshot

- **Kind**: `interface`
- **Signature**: `interface StepSnapshot { opIndex; snapshot }`
- **Summary**: FXEM snapshot of a session right after one operation (captured step replay).

| Member | Required | Type |
|---|---|---|
| `opIndex` | yes | `number` |
| `snapshot` | yes | `Uint8Array` |

### StopCheck

- **Kind**: `interface`
- **Signature**: `interface StopCheck { joint; end; stop; against; value; gap; depth; travelGap, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `joint` | yes | `string` |
| `end` | yes | `'min' \| 'max'` |
| `stop` | yes | `string` |
| `against` | yes | `readonly string[]` |
| `value` | yes | `number` |
| `gap` | yes | `number \| null` |
| `depth` | yes | `number \| null` |
| `travelGap` | yes | `number \| null` |
| `finding` | yes | `StopFinding` |

### StopFinding

- **Kind**: `type`
- **Signature**: `type StopFinding = 'landed' | 'open' | 'through' | 'early' | 'missing' | 'unreachable'`
- **Summary**: One stop at one end: `landed` (gap at the limit within `contact`, no deeper overlap, clear at mid-travel), `open` (the end does not reach its stop), `through` (the end runs into its stop deeper than `

### StopReport

- **Kind**: `interface`
- **Signature**: `interface StopReport { checks; unstopped; pass }`

| Member | Required | Type |
|---|---|---|
| `checks` | yes | `readonly StopCheck[]` |
| `unstopped` | yes | `readonly string[]` |
| `pass` | yes | `boolean` |

### StopReportOptions

- **Kind**: `interface`
- **Signature**: `interface StopReportOptions { pose?; contact? }`

| Member | Required | Type |
|---|---|---|
| `pose` | no | `Pose` |
| `contact` | no | `number` |

### StraightenOptions

- **Kind**: `interface`
- **Signature**: `interface StraightenOptions { edges?; maxAngle?; maxStretch?; channel?; compute?; budget? }`

| Member | Required | Type |
|---|---|---|
| `edges` | no | `EdgeSelector` |
| `maxAngle` | no | `number` |
| `maxStretch` | no | `number` |
| `channel` | no | `UvChannel` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### SubdivideJobParams

- **Kind**: `interface`
- **Signature**: `interface SubdivideJobParams { scheme; boundary; levels; faces; creaseSharpness? }`

| Member | Required | Type |
|---|---|---|
| `scheme` | yes | `SubdivisionScheme` |
| `boundary` | yes | `SubdivisionBoundary` |
| `levels` | yes | `number` |
| `faces` | yes | `readonly number[] \| 'all'` |
| `creaseSharpness` | no | `number` |

### SubdivideOptions

- **Kind**: `interface`
- **Signature**: `interface SubdivideOptions { levels; scheme?; boundary?; creaseSharpness?; compute?; budget? }`

| Member | Required | Type |
|---|---|---|
| `levels` | yes | `number` |
| `scheme` | no | `SubdivisionScheme` |
| `boundary` | no | `SubdivisionBoundary` |
| `creaseSharpness` | no | `number` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### SubdivisionBoundary

- **Kind**: `type`
- **Signature**: `type SubdivisionBoundary = 'edgeOnly' | 'edgeAndCorner'`
- **Summary**: OpenSubdiv boundary interpolation: `edgeAndCorner` also keeps valence-2 boundary corners.

### SubdivisionScheme

- **Kind**: `type`
- **Signature**: `type SubdivisionScheme = 'catmullClark' | 'simple'`

### SurfaceChannel

- **Kind**: `type`
- **Signature**: `type SurfaceChannel = 'color' | 'uv0' | 'uv1'`

### SurfaceCheck

- **Kind**: `type`
- **Signature**: `type SurfaceCheck = (typeof SURFACE_CHECKS)[number]`

### SurfaceContract

- **Kind**: `interface`
- **Signature**: `interface SurfaceContract { zones?; tiling?; need?; uniqueUv1? }`

| Member | Required | Type |
|---|---|---|
| `zones` | no | `Readonly<Record<string, readonly [number, number]>>` |
| `tiling` | no | `readonly string[]` |
| `need` | no | `readonly SurfaceChannel[]` |
| `uniqueUv1` | no | `boolean` |

### SurfaceImprint

- **Kind**: `interface`
- **Signature**: `interface SurfaceImprint { region; role?; tag?; material? }`
- **Summary**: Faces of a patch inside a region, kept as their own role, tag and material slot.

| Member | Required | Type |
|---|---|---|
| `region` | yes | `DomainRegion` |
| `role` | no | `string` |
| `tag` | no | `string` |
| `material` | no | `string` |

### SurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface SurfaceOptions { patches; chord?; angle?; maxSegments?; weld?; snap?; sew?; nonPlanar?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `patches` | yes | `readonly SurfacePatch[]` |
| `chord` | no | `number` |
| `angle` | no | `number` |
| `maxSegments` | no | `number` |
| `weld` | no | `number` |
| `snap` | no | `number` |
| `sew` | no | `number` |
| `nonPlanar` | no | `'split' \| 'keep'` |
| `spacing` | no | `'adaptive' \| 'even'` |
| `trimRing` | no | `number` |
| `blends` | no | `readonly SurfaceBlend[]` |
| `corners` | no | `readonly SurfaceCorner[]` |

### SurfacePatch

- **Kind**: `interface`
- **Signature**: `interface SurfacePatch { surface; name?; trims?; imprints?; flip?; inflections?; transition?; support? }`

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `NurbsSurface` |
| `name` | no | `string` |
| `trims` | no | `readonly DomainRegion[]` |
| `imprints` | no | `readonly SurfaceImprint[]` |
| `flip` | no | `boolean` |
| `inflections` | no | `{ readonly u?: number; readonly v?: number }` |
| `transition` | no | `PatchTransition` |
| `support` | no | `{ readonly sides: readonly ('u0' \| 'u1' \| 'v0' \| 'v1')[]; readonly offset: number \| readonly number…` |

### SurfaceSample

- **Kind**: `interface`
- **Signature**: `interface SurfaceSample { point; du?; dv?; normal?; uv? }`
- **Summary**: Optional analytic derivatives, explicit normal and UV override returned by `P(u, v)`.

| Member | Required | Type |
|---|---|---|
| `point` | yes | `Tuple3` |
| `du` | no | `Tuple3` |
| `dv` | no | `Tuple3` |
| `normal` | no | `Tuple3` |
| `uv` | no | `readonly [number, number]` |

### SurfaceSeam

- **Kind**: `interface`
- **Signature**: `interface SurfaceSeam { a; sideA; b; sideB; gap; weldMove; weldAt? }`
- **Summary**: One seam of a surface call, as `m.diagnostics().surfaces` and the surface diagnostic report it.

| Member | Required | Type |
|---|---|---|
| `a` | yes | `string` |
| `sideA` | yes | `PatchSide` |
| `b` | yes | `string` |
| `sideB` | yes | `PatchSide \| `trim${number}`` |
| `gap` | yes | `number` |
| `weldMove` | yes | `number` |
| `weldAt` | no | `Tuple3` |

### SwatchUvOptions

- **Kind**: `interface`
- **Signature**: `interface SwatchUvOptions { region; channel? }`

| Member | Required | Type |
|---|---|---|
| `region` | yes | `TrimRegion` |
| `channel` | no | `UvChannel` |

### SweepOptions

- **Kind**: `interface`
- **Signature**: `interface SweepOptions { profile; path; frame?; up?; rail?; twist?; scale?; closed?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `readonly Point2[] \| readonly (readonly Point2[])[]` |
| `path` | yes | `PathInput` |
| `frame` | no | `FrameMode` |
| `up` | no | `Tuple3` |
| `rail` | no | `PathInput` |
| `twist` | no | `number \| readonly [number, number]` |
| `scale` | no | `number \| readonly [number, number]` |
| `closed` | no | `boolean` |
| `caps` | no | `boolean` |
| `segments` | no | `number` |
| `steps` | no | `number` |
| `sharpAngle` | no | `number` |

### TaperOptions

- **Kind**: `interface`
- **Signature**: `interface TaperOptions { factor; axes? }`

| Member | Required | Type |
|---|---|---|
| `factor` | yes | `number` |
| `axes` | no | `readonly Axis[]` |

### TessellateOptions

- **Kind**: `interface`
- **Signature**: `interface TessellateOptions { across?; along?; domainU?; domainV?; closedU?; closedV?; flip?; poleNormal?, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `across` | no | `number` |
| `along` | no | `number` |
| `domainU` | no | `readonly [number, number]` |
| `domainV` | no | `readonly [number, number]` |
| `closedU` | no | `boolean` |
| `closedV` | no | `boolean` |
| `flip` | no | `boolean` |
| `poleNormal` | no | `(u: number, v: number) => Tuple3 \| undefined` |
| `uv` | no | `(u: number, v: number) => readonly [number, number]` |
| `color` | no | `(u: number, v: number) => readonly number[]` |
| `thickness` | no | `number \| ((u: number, v: number) => number)` |
| `shellOffset` | no | `TessellateShellOffset` |
| `mask` | no | `(u: number, v: number) => boolean \| number` |
| `trackDomain` | no | `boolean` |
| `label` | no | `string` |
| `tag` | no | `string` |
| `material` | no | `string` |

### TessellateShellOffset

- **Kind**: `type`
- **Signature**: `type TessellateShellOffset = 'inward' | 'centered' | 'outward'`

### textureBytes

- **Kind**: `function`
- **Signature**: `(width: number, height: number, mips: boolean) => number`
- **Summary**: Bytes of one baked map: RGBA8 texels, the packed mip chain counted with the same halving as the texture writer.

### ThreadSpec

- **Kind**: `interface`
- **Signature**: `interface ThreadSpec { major; pitch; tapDrill; flankAngle? }`

| Member | Required | Type |
|---|---|---|
| `major` | yes | `number` |
| `pitch` | yes | `number` |
| `tapDrill` | yes | `number` |
| `flankAngle` | no | `number` |

### TilingOptions

- **Kind**: `interface`
- **Signature**: `interface TilingOptions { maxAspect?; maxError; iterations?; clearance?; direction?; preserve?; compute?; budget? }`
- **Summary**: `cleanup.tiling`: flips toward Delaunay and needle collapses on a triangulated surface.

| Member | Required | Type |
|---|---|---|
| `maxAspect` | no | `number` |
| `maxError` | yes | `number` |
| `iterations` | no | `number` |
| `clearance` | no | `number` |
| `direction` | no | `RemeshOptions['direction']` |
| `preserve` | no | `PreserveOptions` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### TorusOptions

- **Kind**: `type`
- **Signature**: `type TorusOptions = { readonly radius: number; readonly tube: number; readonly angle?: number; readonly center?: Tuple3; } & MetricUv & SegmentsOrTolerance<{ readonly radialSegments: number; readonly…`

### TransformOptions

- **Kind**: `interface`
- **Signature**: `interface TransformOptions { pivot? }`

| Member | Required | Type |
|---|---|---|
| `pivot` | no | `Tuple3` |

### TrimFit

- **Kind**: `type`
- **Signature**: `type TrimFit = 'metric' | 'fit' | 'tile'`
- **Summary**: How an instance's extent along one region axis becomes UVs.

### TrimRegion

- **Kind**: `interface`
- **Signature**: `interface TrimRegion { sheet; id; family; scale; variant; resolution; rect; uv, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `sheet` | yes | `string` |
| `id` | yes | `string` |
| `family` | yes | `string` |
| `scale` | yes | `number` |
| `variant` | yes | `number` |
| `resolution` | yes | `number` |
| `rect` | yes | `readonly [number, number, number, number]` |
| `uv` | yes | `readonly [number, number, number, number]` |
| `size` | yes | `readonly [number, number]` |
| `density` | yes | `readonly [number, number]` |
| `tiling` | yes | `TrimTiling` |
| `period` | no | `number` |
| `key` | no | `string` |
| `inset` | yes | `number` |

### TrimTiling

- **Kind**: `type`
- **Signature**: `type TrimTiling = 'none' | 'u'`

### TrimUvOptions

- **Kind**: `interface`
- **Signature**: `interface TrimUvOptions { region; axis?; fit?; offset?; anchor?; split?; variation?; tolerance?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `region` | yes | `TrimRegion \| readonly TrimRegion[]` |
| `axis` | no | `'longest' \| Tuple3` |
| `fit` | no | `{ readonly u?: TrimFit; readonly v?: Exclude<TrimFit, 'tile'> }` |
| `offset` | no | `readonly [number, number]` |
| `anchor` | no | `'instance' \| 'world'` |
| `split` | no | `number` |
| `variation` | no | `TrimVariation` |
| `tolerance` | no | `number` |
| `channel` | no | `UvChannel` |

### TrimVariation

- **Kind**: `interface`
- **Signature**: `interface TrimVariation { variant?; rotate?; mirror?; phase?; seed?; hashTo? }`
- **Summary**: Per-instance variation (clone breaking), all from a deterministic instance hash.

| Member | Required | Type |
|---|---|---|
| `variant` | no | `'hash' \| number` |
| `rotate` | no | `'hash' \| 0 \| 90 \| 180 \| 270` |
| `mirror` | no | `'hash' \| boolean` |
| `phase` | no | `'hash'` |
| `seed` | no | `number` |
| `hashTo` | no | `boolean` |

### Tuple3

- **Kind**: `type`
- **Signature**: `type Tuple3 = [number, number, number]`

### TwistOptions

- **Kind**: `interface`
- **Signature**: `interface TwistOptions { angle }`

| Member | Required | Type |
|---|---|---|
| `angle` | yes | `number` |

### UnwrapMethod

- **Kind**: `type`
- **Signature**: `type UnwrapMethod = 'lscm' | 'expmap' | 'rectify'`
- **Summary**: 'lscm' least-squares conformal, 'expmap' geodesic polar, 'rectify' quad grids mapped to straight rows and columns (LSCM for islands that are not quad grids).

### UnwrapOptions

- **Kind**: `interface`
- **Signature**: `interface UnwrapOptions { method?; seams?; pins?; channel?; tolerance?; maxIterations?; refine?; compute?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `method` | no | `UnwrapMethod` |
| `seams` | no | `SeamSource` |
| `pins` | no | `UvPinRule` |
| `channel` | no | `UvChannel` |
| `tolerance` | no | `number` |
| `maxIterations` | no | `number` |
| `refine` | no | `'slim'` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### UvChannel

- **Kind**: `type`
- **Signature**: `type UvChannel = 'uv0' | 'uv1'`

### UvChartJobParams

- **Kind**: `interface`
- **Signature**: `interface UvChartJobParams { maxCharts; maxDistortion; maxNormalDeviation }`
- **Summary**: Automatic charting: normal-weighted farthest-point seeds grow into patches, and neighbors merge while their joint ExpMap stays within the distortion and normal limits.

| Member | Required | Type |
|---|---|---|
| `maxCharts` | yes | `number` |
| `maxDistortion` | yes | `number` |
| `maxNormalDeviation` | yes | `number` |

### UvChartMetrics

- **Kind**: `interface`
- **Signature**: `interface UvChartMetrics { faces; area3d; meanDistortion }`

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `number` |
| `area3d` | yes | `number` |
| `meanDistortion` | yes | `number` |

### UvChartProvenance

- **Kind**: `interface`
- **Signature**: `interface UvChartProvenance { faceChart; charts }`
- **Summary**: Per job face (FXEM face order): its chart; per chart facts in chart order.

| Member | Required | Type |
|---|---|---|
| `faceChart` | yes | `Int32Array` |
| `charts` | yes | `readonly UvChartMetrics[]` |

### UvIslandMetrics

- **Kind**: `interface`
- **Signature**: `interface UvIslandMetrics { faces; area3d; areaUv; stretchL2; stretchLinf; areaDistortion; flipped; zeroArea, … (+8) }`
- **Summary**: Distortion of one UV island against its 3D surface.

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `number` |
| `area3d` | yes | `number` |
| `areaUv` | yes | `number` |
| `stretchL2` | yes | `number` |
| `stretchLinf` | yes | `number` |
| `areaDistortion` | yes | `number` |
| `flipped` | yes | `number` |
| `zeroArea` | yes | `number` |
| `iterations` | yes | `number` |
| `residual` | yes | `number` |
| `overlaps` | no | `number` |
| `refineStatus` | no | `UvRefineStatus` |
| `refineIterations` | no | `number` |
| `flippedBefore` | no | `number` |
| `energyBefore` | no | `number` |
| `energyAfter` | no | `number` |

### UvIslandProvenance

- **Kind**: `interface`
- **Signature**: `interface UvIslandProvenance { faceIsland; islands }`
- **Summary**: Per job face (FXEM face order): its island; plus per island facts in island order.

| Member | Required | Type |
|---|---|---|
| `faceIsland` | yes | `Int32Array` |
| `islands` | yes | `readonly UvIslandMetrics[]` |

### UvPackJobParams

- **Kind**: `interface`
- **Signature**: `interface UvPackJobParams { resolution; padding; rotate; normalize; method?; rotateStep?; stack?; mirrorTolerance?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `number` |
| `padding` | yes | `number` |
| `rotate` | yes | `boolean` |
| `normalize` | yes | `boolean` |
| `method` | no | `'skyline' \| 'raster'` |
| `rotateStep` | no | `90 \| 45` |
| `stack` | no | `boolean \| 'mirrored'` |
| `mirrorTolerance` | no | `number` |
| `orient` | no | `'minimal' \| 'straight' \| 'worldUp'` |
| `snap` | no | `boolean` |
| `groups` | no | `readonly string[]` |
| `fill` | no | `'proportional' \| 'tight'` |
| `tiles` | no | `{ readonly across: number; readonly down?: number; readonly by: 'group' \| 'zone' \| 'fit'; readonly …` |
| `priority` | no | `readonly (readonly [string, number])[]` |
| `density` | no | `{ readonly target?: number; readonly tolerance: number; readonly parts?: readonly (readonly [string…` |

### UvPackProvenance

- **Kind**: `interface`
- **Signature**: `interface UvPackProvenance { faceIsland; placements }`

| Member | Required | Type |
|---|---|---|
| `faceIsland` | yes | `Int32Array` |
| `placements` | yes | `readonly UvPlacement[]` |

### UvPadding

- **Kind**: `type`
- **Signature**: `type UvPadding = number | { readonly mips: number }`
- **Summary**: Island spacing: texels, or `{ mips: k }` for 2^(k+1) texels (separate charts down to mip k).

### UvPinRule

- **Kind**: `type`
- **Signature**: `type UvPinRule = 'boundary' | 'extent'`
- **Summary**: Where LSCM pins an island: the two farthest-apart elements of its longest boundary loop (`boundary`), or of the whole island (`extent`).

### UvPlacement

- **Kind**: `interface`
- **Signature**: `interface UvPlacement { x; y; width; height; turned; angle?; leader?; mirrored?, … (+1) }`
- **Summary**: Where pack put an island: texel rectangle (padding included) and quarter turns.

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `turned` | yes | `boolean` |
| `angle` | no | `number` |
| `leader` | no | `number` |
| `mirrored` | no | `boolean` |
| `tile` | no | `number` |

### UvRefineStatus

- **Kind**: `type`
- **Signature**: `type UvRefineStatus = | 'accepted' | 'flipped' | 'no-gain' | 'overlap' | 'density' | 'unavailable' | 'rectified'`
- **Summary**: accepted: refined layout kept; the others name the gate that kept the start (`unavailable`: SLIM could not run).

### UvStraightenIsland

- **Kind**: `interface`
- **Signature**: `interface UvStraightenIsland { faces; chains; straightened; status; angleBefore; maxAngleError; stretchBefore; stretchAfter }`

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `number` |
| `chains` | yes | `number` |
| `straightened` | yes | `number` |
| `status` | yes | `UvStraightenStatus` |
| `angleBefore` | yes | `number` |
| `maxAngleError` | yes | `number` |
| `stretchBefore` | yes | `number` |
| `stretchAfter` | yes | `number` |

### UvStraightenJobParams

- **Kind**: `interface`
- **Signature**: `interface UvStraightenJobParams { maxAngle; maxStretch; selected? }`
- **Summary**: Straighten the boundary chains of the UV islands of one FXEM (uv0): every chain between corners (a turn above `maxAngle` degrees) whose edges stay within `maxAngle` of its chord moves onto the chord a

| Member | Required | Type |
|---|---|---|
| `maxAngle` | yes | `number` |
| `maxStretch` | yes | `number` |
| `selected` | no | `boolean` |

### UvStraightenProvenance

- **Kind**: `interface`
- **Signature**: `interface UvStraightenProvenance { faceIsland; islands }`

| Member | Required | Type |
|---|---|---|
| `faceIsland` | yes | `Int32Array` |
| `islands` | yes | `readonly UvStraightenIsland[]` |

### UvStraightenStatus

- **Kind**: `type`
- **Signature**: `type UvStraightenStatus = | 'accepted' | 'partial' | 'none' | 'flipped' | 'blocked' | 'stretch' | 'overlap' | 'unavailable'`
- **Summary**: accepted: every chain straightened; partial: only some; none: no chain to straighten; the others name why the island kept its UVs: flipped (a folded, mixed-orientation or zero-area triangle in the inp

### UvUnwrapJobParams

- **Kind**: `interface`
- **Signature**: `interface UvUnwrapJobParams { method; pins; tolerance; maxIterations?; start?; refine? }`

| Member | Required | Type |
|---|---|---|
| `method` | yes | `UnwrapMethod` |
| `pins` | yes | `UvPinRule` |
| `tolerance` | yes | `number` |
| `maxIterations` | no | `number` |
| `start` | no | `'expmap'` |
| `refine` | no | `'slim'` |

### ValidateOptions

- **Kind**: `interface`
- **Signature**: `interface ValidateOptions { strict?; minThickness?; slivers?; shells?; uniqueUv?; contacts?; surfaceQuality?; layout?, … (+7) }`
- **Summary**: Opt-in checks whose threshold or intent depends on the asset.

| Member | Required | Type |
|---|---|---|
| `strict` | no | `boolean \| readonly ValidationCode[]` |
| `minThickness` | no | `number` |
| `slivers` | no | `{ readonly width: number; readonly part?: string }` |
| `shells` | no | `{ readonly expected?: number }` |
| `uniqueUv` | no | `boolean` |
| `contacts` | no | `readonly DesignedContact[]` |
| `surfaceQuality` | no | `boolean \| SurfaceQualityOptions` |
| `layout` | no | `boolean \| LayoutCheckOptions` |
| `watertight` | no | `true \| WatertightOptions` |
| `drawing` | no | `boolean \| DrawingCheckOptions` |
| `edgeFlow` | no | `boolean \| (EdgeFlowOptions & { readonly lines?: readonly FeatureLine[] })` |
| `bake` | no | `true \| BakeValidateOptions` |
| `surface` | no | `SurfaceContract` |
| `quality` | no | `readonly { readonly part: string; readonly limits?: Partial<MeshQualityLimits>; }[]` |
| `texelDensity` | no | `{ readonly resolution: number; readonly target: number; readonly tolerance?: number; readonly chann…` |

### ValidationCode

- **Kind**: `type`
- **Signature**: `type ValidationCode = | 'topology-twin' | 'topology-loop' | 'topology-dead-reference' | 'face-degenerate' | 'face-nonplanar' | 'mesh-open' | 'mesh-inverted' | 'face-flipped' | 'self-intersection' | '…`

### ValidationReport

- **Kind**: `interface`
- **Signature**: `interface ValidationReport { pass; faces; edges; vertices; boundaryEdges; closed; volume; solid?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `faces` | yes | `number` |
| `edges` | yes | `number` |
| `vertices` | yes | `number` |
| `boundaryEdges` | yes | `number` |
| `closed` | yes | `boolean` |
| `volume` | yes | `number` |
| `solid` | no | `MeshSolidReport` |
| `issues` | yes | `readonly Issue<ValidationCode>[]` |
| `coverage` | yes | `Coverage<ValidationCode>` |
| `watertight` | no | `WatertightReport` |

### VertSelector

- **Kind**: `type`
- **Signature**: `type VertSelector = Selector<'vert'>`

### VisibilityAudit

- **Kind**: `interface`
- **Signature**: `interface VisibilityAudit { views; parts; findings; byRole }`

| Member | Required | Type |
|---|---|---|
| `views` | yes | `number` |
| `parts` | yes | `readonly PartVisibility[]` |
| `findings` | yes | `readonly VisibilityFinding[]` |
| `byRole` | yes | `Readonly<Record<PartRole, { parts: number; area: number; visibleArea: number }>>` |

### VisibilityFinding

- **Kind**: `interface`
- **Signature**: `interface VisibilityFinding { code; part; role; visible; faces; hint }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `VisibilityFindingCode` |
| `part` | yes | `number` |
| `role` | yes | `PartRole` |
| `visible` | yes | `number` |
| `faces` | yes | `readonly number[]` |
| `hint` | yes | `string` |

### VisibilityFindingCode

- **Kind**: `type`
- **Signature**: `type VisibilityFindingCode = (typeof VISIBILITY_FINDINGS)[number]`

### VisibilityOptions

- **Kind**: `interface`
- **Signature**: `interface VisibilityOptions { views?; occluders?; samples?; minVisible? }`

| Member | Required | Type |
|---|---|---|
| `views` | no | `number` |
| `occluders` | no | `readonly PartRole[]` |
| `samples` | no | `1 \| 4` |
| `minVisible` | no | `number` |

### VoxelFillOptions

- **Kind**: `type`
- **Signature**: `type VoxelFillOptions = VoxelFieldOptions`

### VoxelizeOptions

- **Kind**: `interface`
- **Signature**: `interface VoxelizeOptions { voxelSize; band; sign?; compute?; budget? }`

| Member | Required | Type |
|---|---|---|
| `voxelSize` | yes | `number` |
| `band` | yes | `number` |
| `sign` | no | `VoxelSign` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### VoxelJobParams

- **Kind**: `interface`
- **Signature**: `interface VoxelJobParams { operation; faces; voxelSize; band; sign; radius?; distance?; iso?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `VoxelOperation` |
| `faces` | yes | `readonly number[] \| 'all'` |
| `voxelSize` | yes | `number` |
| `band` | yes | `number` |
| `sign` | yes | `VoxelSign` |
| `radius` | no | `number` |
| `distance` | no | `number` |
| `iso` | no | `number` |
| `smooth` | no | `number` |
| `sharp` | no | `boolean` |

### VoxelMeshOptions

- **Kind**: `interface`
- **Signature**: `interface VoxelMeshOptions { iso? }`

| Member | Required | Type |
|---|---|---|
| `iso` | no | `number` |

### VoxelOffsetOptions

- **Kind**: `interface`
- **Signature**: `interface VoxelOffsetOptions { distance }`

| Member | Required | Type |
|---|---|---|
| `distance` | yes | `number` |

### VoxelOperation

- **Kind**: `type`
- **Signature**: `type VoxelOperation = 'sdf' | 'mesh' | 'union' | 'offset' | 'fill'`
- **Summary**: Voxel operations: `sdf` builds a signed distance grid from mesh faces, `mesh` extracts a grid's iso surface (Surface Nets), and `union` / `offset` / `fill` run both: the (smooth) union of the faces' c

### VoxelSign

- **Kind**: `type`
- **Signature**: `type VoxelSign = 'winding' | 'parity'`
- **Summary**: Inside test of the distance grid: generalized winding number >= 1/2, or 3-axis ray crossings.

### VoxelSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface VoxelSurfaceOptions { smooth?; sharp?; compute?; budget? }`

| Member | Required | Type |
|---|---|---|
| `smooth` | no | `number` |
| `sharp` | no | `boolean` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |

### VoxelUnionOptions

- **Kind**: `interface`
- **Signature**: `interface VoxelUnionOptions { radius }`

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |

### WatertightOptions

- **Kind**: `interface`
- **Signature**: `interface WatertightOptions { open?; radius?; table?; shutReach?; reference? }`

| Member | Required | Type |
|---|---|---|
| `open` | no | `EdgeSelector` |
| `radius` | no | `number` |
| `table` | no | `readonly DesignedSeamPair[]` |
| `shutReach` | no | `number` |
| `reference` | no | `CoverageReference` |

### WatertightPart

- **Kind**: `interface`
- **Signature**: `interface WatertightPart { part; free; rim; tJunctions }`
- **Summary**: Per part (a `part:` face tag, else a connected component `component:<n>`).

| Member | Required | Type |
|---|---|---|
| `part` | yes | `string` |
| `free` | yes | `ChainCounts` |
| `rim` | yes | `ChainCounts` |
| `tJunctions` | yes | `number` |

### WatertightReport

- **Kind**: `interface`
- **Signature**: `interface WatertightReport { radius; chains; parts; crossPart; coverage? }`

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `chains` | yes | `readonly BoundaryChain[]` |
| `parts` | yes | `readonly WatertightPart[]` |
| `crossPart` | yes | `readonly CrossPart[]` |
| `coverage` | no | `CoverageReport` |
