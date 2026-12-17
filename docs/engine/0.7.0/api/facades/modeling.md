# @forgeax/engine/modeling

> ForgeAX Engine 0.7.0 · Tier: `game` · 1089 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling';
```

## Exports

### Affine

- **Kind**: `type`
- **Signature**: `type Affine = readonly number[]`
- **Summary**: Row-major 3x4 rigid transform: `[r00 r01 r02 tx r10 r11 r12 ty r20 r21 r22 tz]`.

### AnalyticFallback

- **Kind**: `type`
- **Signature**: `type AnalyticFallback = | 'no-patches' | 'detail-not-patches' | 'tiled-detail' | 'detail-moved' | 'mismatch'`
- **Summary**: Why a group is ray-baked in an analytic bake.

### AnalyticMap

- **Kind**: `type`
- **Signature**: `type AnalyticMap = 'position' | 'normal' | 'height'`
- **Summary**: The analytic maps whose deviation from the ray bake is measured.

### AnalyticOptions

- **Kind**: `interface`
- **Signature**: `interface AnalyticOptions { verify?; patches?; domain? }`

| Member | Required | Type |
|---|---|---|
| `verify` | no | `AnalyticVerify` |
| `patches` | no | `readonly AnalyticPatch[]` |
| `domain` | no | `CornerChannelName` |

### AnalyticPatch

- **Kind**: `interface`
- **Signature**: `interface AnalyticPatch { kind; name; surface; chord; angle }`
- **Summary**: A patch the analytic bake (BK63) evaluates exactly.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'nurbs'` |
| `name` | yes | `string` |
| `surface` | yes | `NurbsSurface` |
| `chord` | yes | `number` |
| `angle` | yes | `number` |

### AnalyticVerify

- **Kind**: `type`
- **Signature**: `type AnalyticVerify = 'off' | 'sample' | 'all'`
- **Summary**: How many analytic texels the ray bake re-derives: none, a stratified sample, or all of them.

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

### ApproximateOptions

- **Kind**: `interface`
- **Signature**: `interface ApproximateOptions { controlPoints }`

| Member | Required | Type |
|---|---|---|
| `controlPoints` | yes | `number` |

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

### ArrayOptions

- **Kind**: `type`
- **Signature**: `type ArrayOptions = | { readonly linear: { readonly count: number; readonly offset: Tuple3 } } | { readonly radial: { readonly count: number; readonly axis: Axis | Tuple3; readonly angle?: number; re…`
- **Summary**: Copy placement.

### ASSET_OUTPUT_PROFILES

- **Kind**: `const`
- **Signature**: `Readonly<Record<AssetOutputProfileId, AssetOutputProfile>>`
- **Summary**: Initial estimates, not calibrated on devices or frame budgets.

### AssetBudgetCode

- **Kind**: `type`
- **Signature**: `type AssetBudgetCode = | 'budget-triangles' | 'budget-vertices' | 'budget-materials' | 'uv-coverage-low' | 'uv-overlap' | 'uv-out-of-range' | 'budget-texel-spread' | 'budget-degenerate' | 'budget-tex…`

### AssetMaterialUv

- **Kind**: `interface`
- **Signature**: `interface AssetMaterialUv { material; triangles; uvCoverage; uvOverlap }`
- **Summary**: UV facts of one material slot, namespaced per part as `${partId}/${slotName}`.

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `triangles` | yes | `number` |
| `uvCoverage` | yes | `number` |
| `uvOverlap` | yes | `number` |

### AssetOutputProfile

- **Kind**: `interface`
- **Signature**: `interface AssetOutputProfile { maxTriangles; maxVertices; maxMaterials; maxTextureBytes?; uniqueUv; minUvCoverage; maxUvOverlap; maxUvOutOfRange, … (+2) }`
- **Summary**: Budget of one exported output form.

| Member | Required | Type |
|---|---|---|
| `maxTriangles` | yes | `number` |
| `maxVertices` | yes | `number` |
| `maxMaterials` | yes | `number` |
| `maxTextureBytes` | no | `number` |
| `uniqueUv` | yes | `boolean` |
| `minUvCoverage` | yes | `number` |
| `maxUvOverlap` | yes | `number` |
| `maxUvOutOfRange` | yes | `number` |
| `maxTexelSpread` | yes | `number` |
| `maxDegenerate` | yes | `number` |

### AssetOutputProfileId

- **Kind**: `type`
- **Signature**: `type AssetOutputProfileId = | 'mobile-hero' | 'mobile-prop' | 'mobile-scenery' | 'desktop-hero'`

### AssetPart

- **Kind**: `interface`
- **Signature**: `interface AssetPart { id; mesh }`
- **Summary**: One exported mesh of an asset, identified by a stable part id.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `mesh` | yes | `MeshAsset` |

### AssetsJob

- **Kind**: `interface`
- **Signature**: `interface AssetsJob { kind; name; module?; fingerprint?; build }`
- **Summary**: A program whose outputs are ordinary assets under Pack output keys (a Pack build that outgrows the Pack budget: meshes, LODs, baked textures, materials).

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'assets'` |
| `name` | yes | `string` |
| `module` | no | `string` |
| `fingerprint` | no | `JsonValue` |
| `build` | yes | `( params: P, context: { readonly packageId: PackageId; readonly cache?: ByteCache }, ) => \| Result<…` |

### AssetsJobError

- **Kind**: `interface`
- **Signature**: `interface AssetsJobError { code; expected }`
- **Summary**: The failure of an assets job: its outputs come from several owners (modeling, LOD generation, materials), so any structured error; the cooker reports `code: expected`.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |

### assetsJobOutputs

- **Kind**: `function`
- **Signature**: `<P extends object>(job: AssetsJob<P>, options: { readonly key: string; readonly packageId: PackageId; readonly params: P; }) => Promise<Result<readonly string[], ModelingError | AssetsJobError>>`
- **Summary**: The output keys of an assets job, by running it once (offline, like `rigJobOutputs`).

### assetsJobSources

- **Kind**: `function`
- **Signature**: `<P extends object>(job: AssetsJob<P>, options: SetSourceOptions<P>) => Promise<Result<Readonly<Record<string, PackCookSource | Asset>>, ModelingError | AssetsJobError>>`
- **Summary**: Pack outputs of an assets job as `modeling-mesh-job` PackCookSources, one per key in `outputs` (from `assetsJobOutputs`, written next to the Pack): the build returns at once and the cooker builds the 

### assetStats

- **Kind**: `function`
- **Signature**: `(parts: readonly AssetPart[], options?: AssetStatsOptions) => Result<AssetStats, ModelingError>`
- **Summary**: Measures a finished asset made of one or more exported parts.

### AssetStats

- **Kind**: `interface`
- **Signature**: `interface AssetStats { parts; triangles; vertices; materials; uvCoverage; uvOverlap; uvOutOfRange; perMaterial, … (+4) }`
- **Summary**: Measured facts of a finished asset.

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `number` |
| `triangles` | yes | `number` |
| `vertices` | yes | `number` |
| `materials` | yes | `number` |
| `uvCoverage` | yes | `number` |
| `uvOverlap` | yes | `number` |
| `uvOutOfRange` | yes | `number` |
| `perMaterial` | yes | `readonly AssetMaterialUv[]` |
| `texelSpread` | yes | `number` |
| `degenerateTriangles` | yes | `number` |
| `rawBytes` | yes | `number` |
| `quantizedBytes` | yes | `number` |

### AssetStatsOptions

- **Kind**: `interface`
- **Signature**: `interface AssetStatsOptions { uvGridSize? }`

| Member | Required | Type |
|---|---|---|
| `uvGridSize` | no | `number` |

### atlasBleedReport

- **Kind**: `function`
- **Signature**: `(owner: Int32Array, chart: Uint8Array, grid: AtlasGrid, protectMip?: number) => AtlasBleedReport`

### AtlasBleedReport

- **Kind**: `interface`
- **Signature**: `interface AtlasBleedReport { levels; protectMip; protectedBleed; pass }`

| Member | Required | Type |
|---|---|---|
| `levels` | yes | `readonly number[]` |
| `protectMip` | yes | `number` |
| `protectedBleed` | yes | `number` |
| `pass` | yes | `boolean` |

### AtlasGrid

- **Kind**: `interface`
- **Signature**: `interface AtlasGrid { w; h; u; v }`
- **Summary**: Shared 2D UV atlas operators: owner-aware chart dilation (nearest/ring gutter fill), mip-bleed verification, and standalone TextureAsset atlas dilation.

| Member | Required | Type |
|---|---|---|
| `w` | yes | `number` |
| `h` | yes | `number` |
| `u` | yes | `boolean` |
| `v` | yes | `boolean` |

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

### BackendOutput

- **Kind**: `interface`
- **Signature**: `interface BackendOutput { status; outputs; provenance; metrics; locations }`
- **Summary**: What a backend returns; the job runner adds the report identity fields.

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'ok' \| 'partial'` |
| `outputs` | yes | `readonly Uint8Array[]` |
| `provenance` | yes | `ComputeJobProvenance[K]` |
| `metrics` | yes | `Readonly<Record<string, number>>` |
| `locations` | yes | `readonly ComputeLocation[]` |

### BAKE_CHECKS

- **Kind**: `const`
- **Signature**: `readonly ["sharp-not-seam", "subpixel-bevel"]`
- **Summary**: The mesh-time checks `validate({ bake })` runs (default all of them).

### BAKE_COOK_KIND

- **Kind**: `const`
- **Signature**: `"modeling-bake"`
- **Summary**: Pack custom-source kind and NativeCooker key of a deferred bake.

### BAKE_MAP_KINDS

- **Kind**: `const`
- **Signature**: `readonly BakeMapKind[]`

### BAKE_TILE

- **Kind**: `const`
- **Signature**: `32`
- **Summary**: Texels per side of a bake tile.

### BakeAnalyticParams

- **Kind**: `interface`
- **Signature**: `interface BakeAnalyticParams { verify; domain; detailDomain; patches }`
- **Summary**: The analytic bake of a job: exact position, normal and height where the base carries the patch domain.

| Member | Required | Type |
|---|---|---|
| `verify` | yes | `AnalyticVerify` |
| `domain` | yes | `CornerChannelName` |
| `detailDomain` | yes | `CornerChannelName` |
| `patches` | yes | `readonly AnalyticPatch[]` |

### BakeAnalyticReport

- **Kind**: `interface`
- **Signature**: `interface BakeAnalyticReport { verify; analyticSamples; raySamples; maps; groups; mismatches }`
- **Summary**: Report of an analytic bake (BK63).

| Member | Required | Type |
|---|---|---|
| `verify` | yes | `AnalyticVerify` |
| `analyticSamples` | yes | `number` |
| `raySamples` | yes | `number` |
| `maps` | yes | `readonly { readonly map: AnalyticMap; readonly verified: number; readonly max: number; readonly p99…` |
| `groups` | yes | `readonly { readonly id: string; readonly patches: readonly string[]; readonly analytic: boolean; re…` |
| `mismatches` | yes | `readonly { readonly group: string; readonly patch: string; readonly map: AnalyticMap; readonly wors…` |

### BakeBounds

- **Kind**: `interface`
- **Signature**: `interface BakeBounds { min; max }`
- **Summary**: Axis-aligned box in the bake's units (meters).

| Member | Required | Type |
|---|---|---|
| `min` | yes | `readonly [number, number, number]` |
| `max` | yes | `readonly [number, number, number]` |

### BakeCage

- **Kind**: `interface`
- **Signature**: `interface BakeCage { offset; maxRay }`
- **Summary**: Cage extent of a group: rays start `offset` meters outside the base along the direction field and travel at most `maxRay` meters (so they reach `maxRay - offset` below it).

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number \| 'auto'` |
| `maxRay` | yes | `number \| 'auto'` |

### BakeCageGroupPlan

- **Kind**: `interface`
- **Signature**: `interface BakeCageGroupPlan { id; offset; maxRay; aoDistance; thicknessDistance; direction; detailTriangles; steepArea, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `offset` | yes | `number` |
| `maxRay` | yes | `number` |
| `aoDistance` | yes | `number` |
| `thicknessDistance` | yes | `number` |
| `direction` | yes | `BakeDirection` |
| `detailTriangles` | yes | `number` |
| `steepArea` | yes | `number` |
| `strayParts` | yes | `number` |
| `strayGap` | yes | `number` |
| `strayInfo` | yes | `readonly BakeCageStrayPart[]` |

### BakeCageOptions

- **Kind**: `interface`
- **Signature**: `interface BakeCageOptions { base; detail; cage?; direction?; tags?; groups?; normals?; detailNormals?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `base` | yes | `Model \| Uint8Array` |
| `detail` | yes | `Model \| Uint8Array` |
| `cage` | no | `Partial<BakeCage>` |
| `direction` | no | `BakeDirection` |
| `tags` | no | `{ readonly groupPrefix?: string; readonly floater?: string }` |
| `groups` | no | `Readonly<Record<string, BakeGroupSettings>>` |
| `normals` | no | `NormalMode` |
| `detailNormals` | no | `NormalMode` |
| `ao` | no | `BakeSettings['ao']` |
| `thickness` | no | `BakeSettings['thickness']` |
| `height` | no | `BakeSettings['height']` |
| `position` | no | `BakeSettings['position']` |
| `wrap` | no | `BakeSettings['wrap']` |
| `backend` | no | `'auto' \| 'rust' \| 'ts'` |

### BakeCagePlan

- **Kind**: `interface`
- **Signature**: `interface BakeCagePlan { diagonal; heightRange; positionBounds; emissiveScale; uvReady; groups; strayParts; maxSteepArea, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `diagonal` | yes | `number` |
| `heightRange` | yes | `readonly [number, number]` |
| `positionBounds` | yes | `BakeBounds` |
| `emissiveScale` | yes | `number` |
| `uvReady` | yes | `boolean` |
| `groups` | yes | `readonly BakeCageGroupPlan[]` |
| `strayParts` | yes | `number` |
| `maxSteepArea` | yes | `number` |
| `issues` | yes | `readonly Issue<BakeTimeCheck>[]` |
| `pass` | yes | `boolean` |

### BakeCageStrayPart

- **Kind**: `interface`
- **Signature**: `interface BakeCageStrayPart { gap; faces; bounds }`

| Member | Required | Type |
|---|---|---|
| `gap` | yes | `number` |
| `faces` | yes | `readonly number[]` |
| `bounds` | yes | `BakeBounds` |

### BakeCheck

- **Kind**: `type`
- **Signature**: `type BakeCheck = | 'sharp-not-seam' | 'subpixel-bevel' | 'ray-miss' | 'steep-wall' | 'mip-bleed' | 'stack-conflict' | 'opacity-coverage' | 'cage-clip' | 'stray-detail' | 'tangent-seam' | 'analytic-mi…`
- **Summary**: The BK-V check catalogue, one union over two stages.

### BakeClipCluster

- **Kind**: `interface`
- **Signature**: `interface BakeClipCluster { side; samples; worst; bounds; baseFaces; baseFaceCount; detailFaces; detailFaceCount }`
- **Summary**: Clipped samples of one feature (audit A1).

| Member | Required | Type |
|---|---|---|
| `side` | yes | `'above' \| 'below'` |
| `samples` | yes | `number` |
| `worst` | yes | `number` |
| `bounds` | yes | `BakeBounds` |
| `baseFaces` | yes | `readonly number[]` |
| `baseFaceCount` | yes | `number` |
| `detailFaces` | yes | `readonly number[]` |
| `detailFaceCount` | yes | `number` |

### BakeCookInput

- **Kind**: `interface`
- **Signature**: `interface BakeCookInput { guid; source }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `source` | yes | `unknown` |

### BakeCookSource

- **Kind**: `interface`
- **Signature**: `interface BakeCookSource { version; map; params; mips; base; detail }`
- **Summary**: The serialized source of one deferred map: JSON only, so every transport keeps it.

| Member | Required | Type |
|---|---|---|
| `version` | yes | `typeof SOURCE_VERSION` |
| `map` | yes | `BakeMapKind` |
| `params` | yes | `BakeJobParams` |
| `mips` | yes | `boolean` |
| `base` | yes | `string` |
| `detail` | yes | `string` |

### bakeCorrespond

- **Kind**: `function`
- **Signature**: `(options: BakeCorrespondOptions) => Result<BakeCorrespondence, ModelingError>`
- **Summary**: Resolve base-to-detail primary correspondence once on CPU via the Rust kernel, producing an immutable `BakeCorrespondence` reusable across any `evaluateBakeMaps` passes.

### BakeCorrespondence

- **Kind**: `interface`
- **Signature**: `interface BakeCorrespondence { version; backend; resolution; samples; covered; coverage; rayHits; nearest, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `1` |
| `backend` | yes | `'ts' \| 'rust' \| 'webgpu'` |
| `resolution` | yes | `readonly [number, number]` |
| `samples` | yes | `1 \| 4 \| 9 \| 16` |
| `covered` | yes | `number` |
| `coverage` | yes | `number` |
| `rayHits` | yes | `number` |
| `nearest` | yes | `number` |
| `heightRange` | yes | `readonly [number, number]` |
| `positionBounds` | yes | `BakeBounds` |
| `stack` | yes | `BakeStack` |
| `handedness` | yes | `BakeHandedness` |
| `groups` | yes | `readonly BakeGroupReport[]` |
| `issues` | yes | `readonly Issue<BakeTimeCheck>[]` |
| `pass` | yes | `boolean` |
| `cacheKey` | yes | `string` |
| `_state` | yes | `{ readonly sourceOptions: BakeOptions; readonly baseRequest: ComputeJobRequest<'bake'>; readonly wo…` |

### BakeCorrespondOptions

- **Kind**: `interface`
- **Signature**: `interface BakeCorrespondOptions { base; detail; resolution; cage?; direction?; tags?; groups?; samples?, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `base` | yes | `Model \| Uint8Array` |
| `detail` | yes | `Model \| Uint8Array` |
| `resolution` | yes | `number \| readonly [number, number]` |
| `cage` | no | `Partial<BakeCage>` |
| `direction` | no | `BakeDirection` |
| `tags` | no | `{ readonly groupPrefix?: string; readonly floater?: string }` |
| `groups` | no | `Readonly<Record<string, BakeGroupSettings>>` |
| `samples` | no | `1 \| 4 \| 9 \| 16` |
| `normals` | no | `NormalMode` |
| `detailNormals` | no | `NormalMode` |
| `height` | no | `BakeSettings['height']` |
| `position` | no | `BakeSettings['position']` |
| `wrap` | no | `BakeSettings['wrap']` |
| `rawCage` | no | `boolean` |
| `analytic` | no | `BakeSettings['analytic']` |
| `ao` | no | `BakeSettings['ao']` |
| `thickness` | no | `BakeSettings['thickness']` |
| `compute` | no | `ComputePolicy` |
| `backend` | no | `'auto' \| 'rust' \| 'ts'` |
| `budget` | no | `number` |
| `signal` | no | `{ readonly aborted: boolean }` |

### bakeCorrespondWithGpu

- **Kind**: `function`
- **Signature**: `(options: BakeCorrespondOptions, device: GPUDevice) => Promise<Result<BakeCorrespondence, ModelingError>>`
- **Summary**: Resolve base-to-detail primary correspondence once on WebGPU (WASM batch SAH BVH + single-submission `correspondOnly` compute pass), falling back to CPU `bakeCorrespond` for `samples > 1`, wrapped UVs

### BakeDirection

- **Kind**: `type`
- **Signature**: `type BakeDirection = | 'averaged' | 'shading' | 'face' | { readonly face: string } | { readonly blend: number }`
- **Summary**: Ray direction field of the correspondence: `averaged` casts along the position-welded, angle-weighted vertex normals of each group (smooth cage: continuous across hard edges), `shading` along the base

### BakedMeshMapSet

- **Kind**: `interface`
- **Signature**: `interface BakedMeshMapSet { width; height; coveredTexels; ao?; curvature?; normal?; materialMask?; position?, … (+2) }`
- **Summary**: Structural contract for the set of baked float images returned by `bakeMeshMaps`.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `coveredTexels` | yes | `number` |
| `ao` | no | `RustImageBuffer` |
| `curvature` | no | `RustImageBuffer` |
| `normal` | no | `RustImageBuffer` |
| `materialMask` | no | `RustImageBuffer` |
| `position` | no | `RustImageBuffer` |
| `worldNormal` | no | `RustImageBuffer` |
| `dispose` | yes | `() => void` |

### BakedSurface

- **Kind**: `interface`
- **Signature**: `interface BakedSurface { size; coveredTexels; ao; curvature; normal; position; worldNormal }`
- **Summary**: The mesh-driven maps of one atlas, each `size` square.

| Member | Required | Type |
|---|---|---|
| `size` | yes | `number` |
| `coveredTexels` | yes | `number` |
| `ao` | yes | `SurfaceImage` |
| `curvature` | yes | `SurfaceImage` |
| `normal` | yes | `SurfaceImage` |
| `position` | yes | `SurfaceImage` |
| `worldNormal` | yes | `SurfaceImage` |

### BakeEvalOptions

- **Kind**: `interface`
- **Signature**: `interface BakeEvalOptions { maps; filter?; gutter?; protectMip?; ao?; thickness?; slots?; edgeWear?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `maps` | yes | `readonly BakeMapKind[]` |
| `filter` | no | `'bspline' \| 'none'` |
| `gutter` | no | `number \| 'fill'` |
| `protectMip` | no | `number` |
| `ao` | no | `BakeSettings['ao']` |
| `thickness` | no | `BakeSettings['thickness']` |
| `slots` | no | `BakeSettings['slots']` |
| `edgeWear` | no | `BakeSettings['edgeWear']` |
| `cavity` | no | `BakeSettings['cavity']` |
| `height` | no | `BakeSettings['height']` |
| `position` | no | `BakeSettings['position']` |
| `opacity` | no | `BakeSettings['opacity']` |
| `resample` | no | `TextureAsset` |
| `mips` | no | `boolean` |
| `texture` | no | `TextureSink` |
| `key` | no | `string` |
| `budget` | no | `number` |
| `signal` | no | `{ readonly aborted: boolean }` |

### BakeExecutor

- **Kind**: `type`
- **Signature**: `type BakeExecutor = ( request: ComputeJobRequest<'bake'>, rows: readonly number[], options: { readonly budget: number; readonly signal?: { readonly aborted: boolean } }, ) => Promise< | { readonly ok…`
- **Summary**: Samples tile rows of one bake elsewhere, such as Worker threads (`bakeWorkers` in `@forgeax/engine-modeling/tools`): every tile row of `rows` once, each prepared from the same request, so the parts as

### BakeFailure

- **Kind**: `interface`
- **Signature**: `interface BakeFailure { code; expected; detail; hint }`
- **Summary**: A failure crossing a thread boundary as plain data; `bakeMapsParallel` rebuilds the `ModelingError`.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `ModelingErrorCode` |
| `expected` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |
| `hint` | yes | `string` |

### BakeGroupReport

- **Kind**: `interface`
- **Signature**: `interface BakeGroupReport { id; offset; maxRay; samples; branches; rayHits; nearest; clipped, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `offset` | yes | `number` |
| `maxRay` | yes | `number` |
| `samples` | yes | `number` |
| `branches` | yes | `BranchCounts` |
| `rayHits` | yes | `number` |
| `nearest` | yes | `number` |
| `clipped` | yes | `number` |
| `clipClusters` | yes | `readonly BakeClipCluster[]` |
| `missClusters` | yes | `readonly BakeMissCluster[]` |
| `stray` | yes | `{ readonly parts: number; readonly gap: number; readonly samples: number; readonly clusters: readon…` |
| `detailTriangles` | yes | `number` |
| `aoDistance` | yes | `number` |
| `thicknessDistance` | yes | `number` |
| `steepArea` | yes | `number` |

### BakeGroupSettings

- **Kind**: `interface`
- **Signature**: `interface BakeGroupSettings { cage?; direction? }`
- **Summary**: Per-group overrides of the bake-wide cage and direction.

| Member | Required | Type |
|---|---|---|
| `cage` | no | `Partial<BakeCage>` |
| `direction` | no | `BakeDirection` |

### BakeGroupsOptions

- **Kind**: `interface`
- **Signature**: `interface BakeGroupsOptions { parts; prefix?; roles? }`

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `readonly (string \| PartGroup)[]` |
| `prefix` | no | `string` |
| `roles` | no | `readonly PartRole[]` |

### BakeJobNormals

- **Kind**: `type`
- **Signature**: `type BakeJobNormals = | Exclude<NormalMode, { readonly mode: 'transfer' }> | { readonly mode: 'transfer'; readonly from: string; readonly sourceNormals?: Exclude<NormalMode, { readonly mode: 'transfe…`
- **Summary**: A normal mode in job params (JSON): a transfer source travels as base64 FXEM.

### BakeJobParams

- **Kind**: `interface`
- **Signature**: `interface BakeJobParams { maps; target; resolution; cage; direction; rawCage?; tags?; groups?, … (+17) }`

| Member | Required | Type |
|---|---|---|
| `maps` | yes | `readonly BakeMapKind[]` |
| `target` | yes | `'texture' \| 'vertex'` |
| `resolution` | yes | `number \| readonly [number, number]` |
| `cage` | yes | `BakeCage` |
| `direction` | yes | `BakeDirection` |
| `rawCage` | no | `true` |
| `tags` | no | `{ readonly groupPrefix?: string; readonly floater?: string }` |
| `groups` | no | `Readonly<Record<string, BakeGroupSettings>>` |
| `gutter` | yes | `number \| 'fill'` |
| `protectMip` | yes | `number` |
| `samples` | yes | `number` |
| `filter` | yes | `'bspline' \| 'none'` |
| `baseNormals` | yes | `BakeJobNormals` |
| `detailNormals` | yes | `BakeJobNormals` |
| `ao` | yes | `{ readonly rays: number; readonly bias: number; readonly distance: number \| 'auto'; readonly scope:…` |
| `height` | yes | `{ readonly bits: 8 \| 16; readonly range?: readonly [number, number] }` |
| `position` | yes | `{ readonly bounds: 'box' \| 'sphere' }` |
| `thickness` | yes | `{ readonly rays: number; readonly distance: number \| 'auto' }` |
| `slots` | yes | `Readonly<Record<string, BakeSlot>>` |
| `edgeWear` | yes | `{ readonly range: readonly [number, number]; readonly noise: { readonly scale: number; readonly amo…` |
| `cavity` | yes | `{ readonly range: readonly [number, number] }` |
| `opacity` | yes | `{ readonly cutoff: number }` |
| `wrap` | no | `{ readonly u?: true \| Tuple3; readonly v?: true \| Tuple3 }` |
| `resample` | no | `{ readonly width: number; readonly height: number }` |
| `analytic` | no | `BakeAnalyticParams` |

### bakeLowpoly

- **Kind**: `function`
- **Signature**: `(options: BakeLowpolyOptions) => Result<BakeLowpolyResult, ModelingError>`
- **Summary**: End-to-end non-destructive high-to-low authoring pipeline (CPU): derives low-poly `base` (unless explicitly supplied) preserving `bake:<id>` groups and dropping `detail`/`tool`/`floater` faces -> alig

### BakeLowpolyOptions

- **Kind**: `interface`
- **Signature**: `interface BakeLowpolyOptions { detail; base?; key?; lowpoly?; maps?; resolution?; normals?; detailNormals?, … (+24) }`

| Member | Required | Type |
|---|---|---|
| `detail` | yes | `Model` |
| `base` | no | `Model` |
| `key` | no | `string` |
| `lowpoly` | no | `Omit<LowpolyOptions, 'uv'>` |
| `maps` | no | `readonly BakeMapKind[]` |
| `resolution` | no | `number \| readonly [number, number]` |
| `normals` | no | `NormalMode` |
| `detailNormals` | no | `NormalMode` |
| `tags` | no | `{ readonly groupPrefix?: string; readonly floater?: string }` |
| `groups` | no | `Readonly<Record<string, BakeGroupSettings>>` |
| `cage` | no | `Partial<BakeCage>` |
| `direction` | no | `BakeDirection` |
| `gutter` | no | `number \| 'fill'` |
| `protectMip` | no | `number` |
| `samples` | no | `1 \| 4 \| 9 \| 16` |
| `filter` | no | `'bspline' \| 'none'` |
| `ao` | no | `BakeSettings['ao']` |
| `thickness` | no | `BakeSettings['thickness']` |
| `slots` | no | `BakeSettings['slots']` |
| `edgeWear` | no | `BakeSettings['edgeWear']` |
| `cavity` | no | `BakeSettings['cavity']` |
| `height` | no | `BakeSettings['height']` |
| `position` | no | `BakeSettings['position']` |
| `opacity` | no | `BakeSettings['opacity']` |
| `wrap` | no | `BakeSettings['wrap']` |
| `mips` | no | `boolean` |
| `view` | no | `{ readonly distance: number; readonly fov?: number; readonly height?: number }` |
| `texture` | no | `TextureSink` |
| `compute` | no | `ComputePolicy` |
| `backend` | no | `'auto' \| 'rust' \| 'ts'` |
| `budget` | no | `number` |
| `signal` | no | `{ readonly aborted: boolean }` |

### BakeLowpolyResult

- **Kind**: `interface`
- **Signature**: `interface BakeLowpolyResult { base; mesh; assetKey; textures; references; cagePlan; correspondence; validation, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `base` | yes | `Model` |
| `mesh` | yes | `MeshAsset` |
| `assetKey` | yes | `string` |
| `textures` | yes | `Partial<Record<BakeMapKind, TextureAsset>>` |
| `references` | yes | `Partial<Record<BakeMapKind, TextureReference>>` |
| `cagePlan` | yes | `BakeCagePlan` |
| `correspondence` | yes | `BakeCorrespondence` |
| `validation` | yes | `ValidationReport` |
| `bake` | yes | `BakeResult` |
| `pass` | yes | `boolean` |
| `issues` | yes | `readonly (Issue<ValidationCode> \| Issue<BakeTimeCheck>)[]` |
| `diagnostics` | yes | `readonly OpDiagnostic[]` |

### bakeLowpolyWithGpu

- **Kind**: `function`
- **Signature**: `(options: BakeLowpolyOptions, device: GPUDevice) => Promise<Result<BakeLowpolyResult, ModelingError>>`
- **Summary**: End-to-end non-destructive high-to-low authoring pipeline executed on WebGPU (`bakeCorrespondWithGpu` + `evaluateBakeMapsWithGpu`) with exact CPU tangent/validation/export semantics.

### BakeMapKind

- **Kind**: `type`
- **Signature**: `type BakeMapKind = | 'normal' | 'normalObject' | 'ao' | 'curvature' | 'cavity' | 'edgeWear' | 'height' | 'position' | 'thickness' | 'opacity' | 'ormh' | 'materialId' | 'baseColor' | 'emissive' | 'res…`
- **Summary**: Maps of one bake (design 13): one correspondence pass feeds every evaluator.

### bakeMaps

- **Kind**: `function`
- **Signature**: `(options: BakeOptions) => Result<BakeResult, ModelingError>`
- **Summary**: Bake `maps` from `detail` onto `base` in place (CPU Rust WASM `bake` job).

### bakeMapsParallel

- **Kind**: `function`
- **Signature**: `(options: BakeOptions, executor: BakeExecutor) => Promise<Result<BakeResult, ModelingError>>`
- **Summary**: `bakeMaps` with its tile rows sampled by `executor`: the texture target splits across Workers and assembles byte-identical to the serial bake (rows are independent and every part is merged by position

### bakeMapsWithGpu

- **Kind**: `function`
- **Signature**: `(options: BakeOptions, device: GPUDevice) => Promise<Result<BakeResult, ModelingError>>`
- **Summary**: Bake with host-owned WebGPU texture filtering.

### BakeMeshMapsOptions

- **Kind**: `interface`
- **Signature**: `interface BakeMeshMapsOptions { width; height; ao?; curvature?; normal?; materialMask?; position?; worldNormal?, … (+9) }`
- **Summary**: Structural contract for `@forgeax/modeling-kernel`'s UV-space mesh map baker.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `ao` | no | `boolean` |
| `curvature` | no | `boolean` |
| `normal` | no | `boolean` |
| `materialMask` | no | `boolean` |
| `position` | no | `boolean` |
| `worldNormal` | no | `boolean` |
| `slots` | no | `readonly number[]` |
| `aoSamples` | no | `number` |
| `aoMaxDistance` | no | `number` |
| `aoBias` | no | `number` |
| `curvatureGain` | no | `number` |
| `curvatureWidth` | no | `number` |
| `gutterPadding` | no | `number` |
| `materialSlot` | no | `number` |
| `smoothAngle` | no | `number` |

### BakeMissCluster

- **Kind**: `interface`
- **Signature**: `interface BakeMissCluster { samples; worst; bounds; baseFaces; baseFaceCount; detailFaces; detailFaceCount }`
- **Summary**: Base samples of one feature whose ray found no detail and took the nearest point (M-B2): `worst` is the largest distance to that fallback point, `bounds` boxes the samples, `baseFaces` and `detailFace

| Member | Required | Type |
|---|---|---|
| `samples` | yes | `number` |
| `worst` | yes | `number` |
| `bounds` | yes | `BakeBounds` |
| `baseFaces` | yes | `readonly number[]` |
| `baseFaceCount` | yes | `number` |
| `detailFaces` | yes | `readonly number[]` |
| `detailFaceCount` | yes | `number` |

### bakeModelMaps

- **Kind**: `function`
- **Signature**: `(source: Model | EditMesh, options: BakeModelMapsOptions) => Result<BakedMeshMapSet, ModelingError>`
- **Summary**: Bake mesh-driven maps (`ao`, `curvature`, tangent-space `normal`, `materialMask`) directly from a `Model` or `EditMesh` using the Rust WASM UV-space BVH baker.

### BakeModelMapsOptions

- **Kind**: `interface`
- **Signature**: `interface BakeModelMapsOptions { materialSlotName?; slotNames? }`

| Member | Required | Type |
|---|---|---|
| `materialSlotName` | no | `string` |
| `slotNames` | no | `readonly string[]` |

### BakeOptions

- **Kind**: `interface`
- **Signature**: `interface BakeOptions { base; detail; resample?; signal?; native?; cache?; texture?; key? }`

| Member | Required | Type |
|---|---|---|
| `base` | yes | `Model \| Uint8Array` |
| `detail` | yes | `Model \| Uint8Array` |
| `resample` | no | `TextureAsset` |
| `signal` | no | `{ readonly aborted: boolean }` |
| `native` | no | `ComputeBackend` |
| `cache` | no | `ByteCache` |
| `texture` | no | `TextureSink` |
| `key` | no | `string` |

### bakePhases

- **Kind**: `const`
- **Signature**: `{ readonly prepare: (request: ComputeJobRequest<"bake">, work: WorkMeter) => Result<PreparedBake, ModelingError>; readonly rows: (prepared: PreparedBake, rows: readonly number[], work: WorkMeter, occ…`

### BakeProvenance

- **Kind**: `interface`
- **Signature**: `interface BakeProvenance { covered; rayHits; nearest; groups; materials; curvatureRange; heightRange; positionBounds, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `covered` | yes | `number` |
| `rayHits` | yes | `number` |
| `nearest` | yes | `number` |
| `groups` | yes | `readonly BakeGroupReport[]` |
| `materials` | yes | `readonly { readonly slot: string; readonly color: readonly number[] }[]` |
| `curvatureRange` | yes | `number` |
| `heightRange` | yes | `readonly [number, number]` |
| `positionBounds` | yes | `{ readonly min: Tuple3; readonly max: Tuple3 }` |
| `emissiveScale` | yes | `number` |
| `analytic` | no | `BakeAnalyticReport` |
| `bleed` | yes | `readonly number[]` |
| `stack` | yes | `BakeStack` |
| `handedness` | yes | `BakeHandedness` |

### BakeResult

- **Kind**: `interface`
- **Signature**: `interface BakeResult { textures; references; vertexColors; colored?; report; provenance; pass; issues, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `textures` | yes | `Partial<Record<BakeMapKind, TextureAsset>>` |
| `references` | yes | `Partial<Record<BakeMapKind, TextureReference>>` |
| `vertexColors` | yes | `Partial<Record<BakeMapKind, Float32Array>>` |
| `colored` | no | `Uint8Array` |
| `report` | yes | `ComputeJobReport` |
| `provenance` | yes | `BakeProvenance` |
| `pass` | yes | `boolean` |
| `issues` | yes | `readonly Issue<BakeTimeCheck>[]` |
| `diagnostics` | yes | `readonly OpDiagnostic[]` |

### BakeRows

- **Kind**: `interface`
- **Signature**: `interface BakeRows { rows; sums; weight; island; point; normal; hits; counts, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `rows` | yes | `readonly number[]` |
| `sums` | yes | `readonly Float64Array[]` |
| `weight` | yes | `Float64Array` |
| `island` | yes | `Int32Array` |
| `point` | yes | `Float64Array` |
| `normal` | yes | `Float64Array` |
| `hits` | yes | `Float64Array` |
| `counts` | yes | `Float64Array` |
| `findings` | yes | `Float64Array` |
| `stack` | yes | `Float64Array` |

### BakeSettings

- **Kind**: `interface`
- **Signature**: `interface BakeSettings { maps; resolution?; target?; cage?; direction?; tags?; groups?; gutter?, … (+19) }`

| Member | Required | Type |
|---|---|---|
| `maps` | yes | `readonly BakeMapKind[]` |
| `resolution` | no | `number \| readonly [number, number]` |
| `target` | no | `BakeTarget` |
| `cage` | no | `Partial<BakeCage>` |
| `direction` | no | `BakeDirection` |
| `tags` | no | `{ readonly groupPrefix?: string; readonly floater?: string }` |
| `groups` | no | `Readonly<Record<string, BakeGroupSettings>>` |
| `gutter` | no | `number \| 'fill'` |
| `protectMip` | no | `number` |
| `samples` | no | `1 \| 4 \| 9 \| 16` |
| `filter` | no | `'bspline' \| 'none'` |
| `normals` | no | `NormalMode` |
| `detailNormals` | no | `NormalMode` |
| `ao` | no | `{ readonly rays?: number; readonly bias?: number; readonly distance?: number; readonly scope?: 'gro…` |
| `height` | no | `{ readonly bits?: 8 \| 16; readonly range?: readonly [number, number] }` |
| `position` | no | `{ readonly bounds?: 'box' \| 'sphere' }` |
| `thickness` | no | `{ readonly rays?: number; readonly distance?: number }` |
| `slots` | no | `Readonly<Record<string, BakeSlot>>` |
| `edgeWear` | no | `{ readonly range?: readonly [number, number]; readonly noise?: { readonly scale?: number; readonly …` |
| `cavity` | no | `{ readonly range?: readonly [number, number] }` |
| `opacity` | no | `{ readonly cutoff?: number }` |
| `wrap` | no | `{ readonly u?: true \| Tuple3; readonly v?: true \| Tuple3 }` |
| `mips` | no | `boolean` |
| `analytic` | no | `true \| AnalyticOptions` |
| `compute` | no | `ComputePolicy` |
| `backend` | no | `'auto' \| 'rust' \| 'ts'` |
| `budget` | no | `number` |

### BakeSlot

- **Kind**: `interface`
- **Signature**: `interface BakeSlot { materialId?; baseColor?; roughness?; metallic?; emissive?; emissiveIntensity? }`
- **Summary**: Surface of one detail material slot, the one table every slot-driven map reads: `ormh` (roughness, metallic), `baseColor` (sRGB RGBA; its alpha also scales `opacity`) and `emissive` (linear RGB times 

| Member | Required | Type |
|---|---|---|
| `materialId` | no | `readonly [number, number, number]` |
| `baseColor` | no | `readonly [number, number, number, number]` |
| `roughness` | no | `number` |
| `metallic` | no | `number` |
| `emissive` | no | `readonly [number, number, number]` |
| `emissiveIntensity` | no | `number` |

### BakeSourceOptions

- **Kind**: `interface`
- **Signature**: `interface BakeSourceOptions { base; detail; key }`

| Member | Required | Type |
|---|---|---|
| `base` | yes | `Model \| Uint8Array` |
| `detail` | yes | `Model \| Uint8Array` |
| `key` | yes | `string` |

### bakeSources

- **Kind**: `function`
- **Signature**: `(options: BakeSourceOptions) => Result<Record<string, PackCookSource>, ModelingError>`
- **Summary**: Pack outputs that bake `maps` at cook time: `texture/<key>-<map>` -> a `modeling-bake` PackCookSource.

### BakeStrayCluster

- **Kind**: `interface`
- **Signature**: `interface BakeStrayCluster { part; samples; gap; bounds; baseFaces; baseFaceCount; detailFaces; detailFaceCount }`
- **Summary**: Samples that landed on one hovering detail part (audit A3).

| Member | Required | Type |
|---|---|---|
| `part` | yes | `number` |
| `samples` | yes | `number` |
| `gap` | yes | `number` |
| `bounds` | yes | `BakeBounds` |
| `baseFaces` | yes | `readonly number[]` |
| `baseFaceCount` | yes | `number` |
| `detailFaces` | yes | `readonly number[]` |
| `detailFaceCount` | yes | `number` |

### bakeSurface

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, normals: NormalMode | BakeJobNormals) => Result<BakeSurface, ModelingError>`

### BakeSurface

- **Kind**: `interface`
- **Signature**: `interface BakeSurface { position; normal; tangent; uv; indices; vertexCorner; triangleSlot; triangleFace, … (+1) }`
- **Summary**: An exported triangle surface: the exact vertex data the Renderer receives.

| Member | Required | Type |
|---|---|---|
| `position` | yes | `Float32Array` |
| `normal` | yes | `Float32Array` |
| `tangent` | yes | `Float32Array` |
| `uv` | yes | `Float32Array` |
| `indices` | yes | `Uint32Array` |
| `vertexCorner` | yes | `Int32Array` |
| `triangleSlot` | yes | `Int32Array` |
| `triangleFace` | yes | `Int32Array` |
| `slots` | yes | `readonly string[]` |

### BakeTarget

- **Kind**: `type`
- **Signature**: `type BakeTarget = 'texture' | 'vertex'`
- **Summary**: Baking (bake groups, cage and ray directions, B20) from a detail mesh onto a base mesh with uv0: one correspondence pass per bake group feeds the normal, AO, curvature, height, material-id and resampl

### bakeTrimSheet

- **Kind**: `function`
- **Signature**: `(sheet: TrimSheet, settings: TrimBakeSettings) => Result<TrimBakeResult, ModelingError>`
- **Summary**: Bake a trim sheet: mesh modules through one `bakeMaps` job (each module isolated on its own plane, so AO holds only self-occlusion; 'u' strips see copies of their detail one length either side, so the

### BakeValidateOptions

- **Kind**: `interface`
- **Signature**: `interface BakeValidateOptions { checks?; normals?; view?; outcome? }`

| Member | Required | Type |
|---|---|---|
| `checks` | no | `readonly (typeof BAKE_CHECKS)[number][]` |
| `normals` | no | `NormalMode` |
| `view` | no | `{ readonly distance: number; readonly fov?: number; readonly height?: number }` |
| `outcome` | no | `Pick<BakeResult, 'issues'>` |

### BALL_BEARING_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly bore: readonly [0.003, 0.3]; readonly outerBores: readonly [1.6, 3.2]; readonly widthSections: readonly [0.65, 1.4]; readonly segments: readonly [24, 96]; }`
- **Summary**: Declared ranges; `outer` is a multiple of the bore and `width` of the radial section.

### BallBearingOptions

- **Kind**: `interface`
- **Signature**: `interface BallBearingOptions { bore; outer; width; balls?; segments? }`

| Member | Required | Type |
|---|---|---|
| `bore` | yes | `number` |
| `outer` | yes | `number` |
| `width` | yes | `number` |
| `balls` | no | `number` |
| `segments` | no | `number` |

### BaseView

- **Kind**: `type`
- **Signature**: `type BaseView = | { readonly id: string; readonly ortho: OrthoView } | { readonly id: string; readonly section: { readonly axis: 'x' | 'y' | 'z'; readonly at: number }; } | { readonly id: string; rea…`

### Beat

- **Kind**: `interface`
- **Signature**: `interface Beat { span; anticipate?; overshoot?; within? }`
- **Summary**: One phase's timing (seconds on the clip): its window, and the curve its joints follow from their `from` to their `to` values.

| Member | Required | Type |
|---|---|---|
| `span` | yes | `readonly [number, number]` |
| `anticipate` | no | `number` |
| `overshoot` | no | `number` |
| `within` | no | `Readonly<Record<string, readonly [number, number]>>` |

### BendForming

- **Kind**: `interface`
- **Signature**: `interface BendForming { index; angle; radius; minRadius; springback; toolAngle; toolRadius; allowance }`
- **Summary**: Calculated tooling values for one designed bend.

| Member | Required | Type |
|---|---|---|
| `index` | yes | `number` |
| `angle` | yes | `number` |
| `radius` | yes | `number` |
| `minRadius` | yes | `number` |
| `springback` | yes | `number` |
| `toolAngle` | yes | `number` |
| `toolRadius` | yes | `number` |
| `allowance` | yes | `number` |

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

### BirailOptions

- **Kind**: `interface`
- **Signature**: `interface BirailOptions { scale? }`
- **Summary**: Options for a two-rail sweep.

| Member | Required | Type |
|---|---|---|
| `scale` | no | `'uniform' \| 'width'` |

### BirailResult

- **Kind**: `interface`
- **Signature**: `interface BirailResult { railGap }`
- **Summary**: A two-rail sweep and the maximum sampled mismatch at each rail.

| Member | Required | Type |
|---|---|---|
| `railGap` | yes | `readonly [number, number]` |

### BlendOptions

- **Kind**: `interface`
- **Signature**: `interface BlendOptions { radius; continuity?; sides?; stations?; controlPoints?; tolerance? }`
- **Summary**: Surface fillet and blend: a rolling-ball blend between two patches that meet at a crease along a shared side.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number \| readonly (readonly [number, number])[]` |
| `continuity` | no | `'G1' \| 'G2'` |
| `sides` | no | `readonly [PatchSide, PatchSide]` |
| `stations` | no | `number` |
| `controlPoints` | no | `number` |
| `tolerance` | no | `number` |

### BlendResult

- **Kind**: `interface`
- **Signature**: `interface BlendResult { trimA; trimB; blend; setback; gap; sides }`

| Member | Required | Type |
|---|---|---|
| `trimA` | yes | `readonly Point2[]` |
| `trimB` | yes | `readonly Point2[]` |
| `blend` | yes | `NurbsSurface` |
| `setback` | yes | `readonly [number, number]` |
| `gap` | yes | `number` |
| `sides` | yes | `readonly [PatchSide, PatchSide]` |

### blendSurfaces

- **Kind**: `function`
- **Signature**: `(a: NurbsSurface, b: NurbsSurface, options: BlendOptions) => Result<BlendResult, ModelingError>`
- **Summary**: Fillet the crease where `a` and `b` share a side (see the module comment).

### BLIND_RIVET_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly diameter: readonly [0.0024, 0.0064]; readonly gripDiameters: readonly [0.5, 20]; readonly headDiameterRatios: readonly [1.5, 3]; readonly headHeightRatios: readonly [0.2, 1]; readonly bulb…`
- **Summary**: Blind-rivet dimensions and supported body sizes (meters unless noted).

### BlindRivetOptions

- **Kind**: `interface`
- **Signature**: `interface BlindRivetOptions { diameter; grip; headDiameter?; headHeight?; bulbDiameter?; segments? }`
- **Summary**: Options for a set blind rivet represented in its installed state (meters).

| Member | Required | Type |
|---|---|---|
| `diameter` | yes | `number` |
| `grip` | yes | `number` |
| `headDiameter` | no | `number` |
| `headHeight` | no | `number` |
| `bulbDiameter` | no | `number` |
| `segments` | no | `number` |

### BoltHexOptions

- **Kind**: `interface`
- **Signature**: `interface BoltHexOptions { across; height; chamfer?; rotation?; washer?; margin?; material? }`

| Member | Required | Type |
|---|---|---|
| `across` | yes | `number` |
| `height` | yes | `number` |
| `chamfer` | no | `number` |
| `rotation` | no | `number` |
| `washer` | no | `{ readonly diameter: number; readonly height: number }` |
| `margin` | no | `number` |
| `material` | no | `string` |

### bom

- **Kind**: `function`
- **Signature**: `(items: readonly BomItem[]) => Result<BomReport, ModelingError>`
- **Summary**: Build a deterministic bill of materials with mass, quantity and centroid roll-up.

### BomCode

- **Kind**: `type`
- **Signature**: `type BomCode = | 'bom-open-solid' | 'bom-missing-material' | 'bom-unknown-parent' | 'bom-cycle' | 'bom-duplicate-id'`
- **Summary**: Structural and material findings reported by {@link bom}.

### BomGeometry

- **Kind**: `type`
- **Signature**: `type BomGeometry = | { readonly solid: EditMesh } | { readonly sheet: EditMesh; readonly gauge: number } | { readonly mass: number }`
- **Summary**: Geometry from which one item's mass can be estimated.

### BomItem

- **Kind**: `interface`
- **Signature**: `interface BomItem { id; name?; parent?; process?; quantity?; material?; geometry? }`
- **Summary**: One item in a product tree.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `name` | no | `string` |
| `parent` | no | `string` |
| `process` | no | `string` |
| `quantity` | no | `number` |
| `material` | no | `BomMaterial` |
| `geometry` | no | `BomGeometry` |

### BomMaterial

- **Kind**: `interface`
- **Signature**: `interface BomMaterial { name; density }`
- **Summary**: Material data used to estimate a part's mass.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `density` | yes | `number` |

### BomReport

- **Kind**: `interface`
- **Signature**: `interface BomReport { pass; rows; totals; issues }`
- **Summary**: Mass report, parts summary and per-material/process breakdown.

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `rows` | yes | `readonly BomRow[]` |
| `totals` | yes | `{ readonly mass: number; readonly parts: number; readonly byMaterial: readonly { readonly name: str…` |
| `issues` | yes | `readonly Issue<BomCode>[]` |

### BomRow

- **Kind**: `interface`
- **Signature**: `interface BomRow { id; name; parent?; process?; depth; quantity; count; material?, … (+6) }`
- **Summary**: One item with its own and rolled-up mass properties.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `name` | yes | `string` |
| `parent` | no | `string` |
| `process` | no | `string` |
| `depth` | yes | `number` |
| `quantity` | yes | `number` |
| `count` | yes | `number` |
| `material` | no | `string` |
| `gauge` | no | `number` |
| `area` | no | `number` |
| `volume` | no | `number` |
| `unitMass` | yes | `number` |
| `mass` | yes | `number` |
| `centroid` | no | `Tuple3` |

### bomTable

- **Kind**: `function`
- **Signature**: `(report: BomReport) => string[][]`
- **Summary**: Render a BOM report as a header row and fixed-order string cells.

### BooleanJobParams

- **Kind**: `interface`
- **Signature**: `interface BooleanJobParams { operation; tolerance }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `BooleanOperation` |
| `tolerance` | yes | `number` |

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

### Bounds3

- **Kind**: `interface`
- **Signature**: `interface Bounds3 { min; max }`

| Member | Required | Type |
|---|---|---|
| `min` | yes | `Tuple3` |
| `max` | yes | `Tuple3` |

### BoxOptions

- **Kind**: `interface`
- **Signature**: `interface BoxOptions { size; center?; segments? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `Tuple3` |
| `center` | no | `Tuple3` |
| `segments` | no | `readonly [number, number, number]` |

### buildMeshJobSet

- **Kind**: `function`
- **Signature**: `(job: RigJob<never> | AssetsJob<never>, options: { readonly key: string; readonly packageId: string; readonly params: object; readonly cache?: ByteCache; }) => Promise<MeshJobSetResult>`
- **Summary**: One build of a rig or assets job: the build the `modeling-mesh-job` cooker runs for every output of a Pack, and what a `MeshJobExecutor` runs for it elsewhere.

### BUSHING_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly d: readonly [0.003, 0.18]; readonly outerDiameters: readonly [1.05, 2]; readonly lengthDiameters: readonly [0.25, 2]; readonly segments: readonly [12, 512]; }`

### BushingOptions

- **Kind**: `interface`
- **Signature**: `interface BushingOptions { d; fit?; outer?; length?; flange?; segments? }`

| Member | Required | Type |
|---|---|---|
| `d` | yes | `number` |
| `fit` | no | `FitClass` |
| `outer` | no | `number` |
| `length` | no | `number` |
| `flange` | no | `{ readonly diameter: number; readonly thickness: number }` |
| `segments` | no | `number` |

### CABLE_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly samples: readonly [2, 257]; readonly radius: readonly [0.0005, 0.2]; readonly strands: readonly [1, 19]; readonly pitch: readonly [0.002, 2]; readonly segments: readonly [8, 48]; readonly …`
- **Summary**: Cable recipe limits; lengths and radii are in meters.

### CableFitting

- **Kind**: `interface`
- **Signature**: `interface CableFitting { kind; length?; radius? }`
- **Summary**: Optional sleeve (`ferrule`) or tapered strain relief (`boot`) at a cable end.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'ferrule' \| 'boot' \| 'none'` |
| `length` | no | `number` |
| `radius` | no | `number` |

### CableOptions

- **Kind**: `interface`
- **Signature**: `interface CableOptions { path; radius; strands?; wrap?; fittings?; segments? }`
- **Summary**: A round cable bundle, optional helical strands/wrap, and annular end fittings.

| Member | Required | Type |
|---|---|---|
| `path` | yes | `readonly Tuple3[]` |
| `radius` | yes | `number` |
| `strands` | no | `{ readonly count: number; readonly pitch: number }` |
| `wrap` | no | `{ readonly width: number; readonly pitch: number; readonly thickness: number }` |
| `fittings` | no | `{ readonly start?: CableFitting; readonly end?: CableFitting }` |
| `segments` | no | `number` |

### CageOptions

- **Kind**: `interface`
- **Signature**: `interface CageOptions { cage; deformed }`

| Member | Required | Type |
|---|---|---|
| `cage` | yes | `{ readonly points: readonly Tuple3[]; readonly faces: readonly (readonly number[])[]; }` |
| `deformed` | yes | `readonly Tuple3[]` |

### CAI_GRADE_RANGE

- **Kind**: `const`
- **Signature**: `readonly [1, 8]`

### CAI_GRADES

- **Kind**: `const`
- **Signature**: `{ readonly 1: { readonly width: 9; readonly depth: 6; }; readonly 2: { readonly width: 8.25; readonly depth: 5.5; }; readonly 3: { readonly width: 7.5; readonly depth: 5; }; readonly 4: { readonly wi…`
- **Summary**: Song-dynasty cai (timber section) grades, Yingzao Fashi vol.

### caiFen

- **Kind**: `function`
- **Signature**: `(grade: number) => Result<CaiFen, ModelingError>`
- **Summary**: Fen length and member sizes of one cai grade in meters.

### CaiFen

- **Kind**: `interface`
- **Signature**: `interface CaiFen { grade; fen; width; depth; xieWidth; xieDepth; zuCai }`

| Member | Required | Type |
|---|---|---|
| `grade` | yes | `CaiGrade` |
| `fen` | yes | `number` |
| `width` | yes | `number` |
| `depth` | yes | `number` |
| `xieWidth` | yes | `number` |
| `xieDepth` | yes | `number` |
| `zuCai` | yes | `number` |

### CaiGrade

- **Kind**: `type`
- **Signature**: `type CaiGrade = keyof typeof CAI_GRADES`

### cam

- **Kind**: `function`
- **Signature**: `(options: CamOptions) => Result<RecipePart, ModelingError>`
- **Summary**: A translating cam about +Z.

### CAM_GUIDE_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly stemRadius: readonly [0.0005, 0.02]; readonly clearance: readonly [0.00001, 0.001]; }`
- **Summary**: Declared ranges for the follower guide, meters.

### CAM_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly baseRadius: readonly [0.005, 0.2]; readonly lift: readonly [0.0005, 0.1]; readonly motionShare: readonly [0.2, 0.45]; readonly width: readonly [0.0005, 0.2]; readonly rollerRadius: readonl…`
- **Summary**: Declared ranges.

### camFollowerGuide

- **Kind**: `function`
- **Signature**: `(options: CamFollowerGuideOptions) => Result<RecipePart, ModelingError>`
- **Summary**: Follower stem sliding in a fixed guide block, both on the follower axis (+X).

### CamFollowerGuideOptions

- **Kind**: `interface`
- **Signature**: `interface CamFollowerGuideOptions { baseRadius; lift; rollerRadius; stemRadius; clearance; stemLength; guideStart; guideLength, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `baseRadius` | yes | `number` |
| `lift` | yes | `number` |
| `rollerRadius` | yes | `number` |
| `stemRadius` | yes | `number` |
| `clearance` | yes | `number` |
| `stemLength` | yes | `number` |
| `guideStart` | yes | `number` |
| `guideLength` | yes | `number` |
| `guideHalfWidth` | yes | `number` |

### CamOptions

- **Kind**: `interface`
- **Signature**: `interface CamOptions { baseRadius; lift; motionShare; width; follower; rollerRadius?; maxPressureAngle?; bore? }`

| Member | Required | Type |
|---|---|---|
| `baseRadius` | yes | `number` |
| `lift` | yes | `number` |
| `motionShare` | yes | `number` |
| `width` | yes | `number` |
| `follower` | yes | `'flat' \| 'roller'` |
| `rollerRadius` | no | `number` |
| `maxPressureAngle` | no | `number` |
| `bore` | no | `number` |

### captureModels

- **Kind**: `function`
- **Signature**: `<T>(body: () => T | Promise<T>, options?: CaptureOptions) => Promise<Result<{ readonly value: T; readonly sessions: readonly Model[]; readonly rigs: readonly Rig[]; }, ModelingError>>`
- **Summary**: Run `body` (typically a Pack build) and return every modeling session and rig it created.

### CaptureOptions

- **Kind**: `interface`
- **Signature**: `interface CaptureOptions { steps? }`

| Member | Required | Type |
|---|---|---|
| `steps` | no | `boolean` |

### CarbonFiberOptions

- **Kind**: `interface`
- **Signature**: `interface CarbonFiberOptions { texture; tow?; weave?; color?; clearcoat?; placement?; key? }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `TextureSink` |
| `tow` | no | `number` |
| `weave` | no | `'twill' \| 'plain'` |
| `color` | no | `Color` |
| `clearcoat` | no | `number` |
| `placement` | no | `Omit<TexturePlacement, 'tile'>` |
| `key` | no | `string` |

### Cardinality

- **Kind**: `type`
- **Signature**: `type Cardinality = | { readonly kind: 'nonEmpty' } | { readonly kind: 'exactly'; readonly count: number } | { readonly kind: 'atLeast'; readonly count: number }`

### CarPaintOptions

- **Kind**: `interface`
- **Signature**: `interface CarPaintOptions { color; texture; metallic?; roughness?; flake?; flakeCells?; clearcoatRoughness?; placement?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `color` | yes | `Color` |
| `texture` | yes | `TextureSink` |
| `metallic` | no | `number` |
| `roughness` | no | `number` |
| `flake` | no | `number` |
| `flakeCells` | no | `number` |
| `clearcoatRoughness` | no | `number` |
| `placement` | no | `TexturePlacement` |
| `seed` | no | `number` |
| `key` | no | `string` |

### catenary

- **Kind**: `function`
- **Signature**: `(a: Tuple3, b: Tuple3, shape: { readonly sag: number; } | { readonly length: number; }, options?: { readonly down?: Tuple3; readonly samples?: number; }) => Result<Catenary, ModelingError>`
- **Summary**: Cable endpoints can be set by either positive sag below their chord or cable length.

### Catenary

- **Kind**: `interface`
- **Signature**: `interface Catenary { points; length; sag; lowest; parameter }`
- **Summary**: Catenary points, analytic length and sag, its lowest point, and constant `a = H / w` in meters.

| Member | Required | Type |
|---|---|---|
| `points` | yes | `Tuple3[]` |
| `length` | yes | `number` |
| `sag` | yes | `number` |
| `lowest` | yes | `Tuple3` |
| `parameter` | yes | `number` |

### CHAIN_LINK_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly pitch: readonly [0.0005, 0.1]; readonly rollerPitches: readonly [0.3, 0.6]; readonly widthPitches: readonly [0.3, 2]; readonly plateThicknessPitches: readonly [0.05, 0.15]; }`
- **Summary**: Declared ranges for the chain link (pitch-relative).

### chainClosure

- **Kind**: `function`
- **Signature**: `(placements: readonly ChainPlacement[]) => number`
- **Summary**: Largest mismatch, in model units, between each link's far pin and the next link's near pin, including the wrap from the last link to the first.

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

### chainLink

- **Kind**: `function`
- **Signature**: `(options: ChainLinkOptions) => Result<RecipePart, ModelingError>`
- **Summary**: One chain link along +X with pins at +-pitch / 2.

### ChainLinkOptions

- **Kind**: `interface`
- **Signature**: `interface ChainLinkOptions { pitch; kind; rollerDiameter?; width; plateThickness? }`

| Member | Required | Type |
|---|---|---|
| `pitch` | yes | `number` |
| `kind` | yes | `'outer' \| 'inner'` |
| `rollerDiameter` | no | `number` |
| `width` | yes | `number` |
| `plateThickness` | no | `number` |

### ChainPlacement

- **Kind**: `interface`
- **Signature**: `interface ChainPlacement { index; center; angle; pinA; pinB }`

| Member | Required | Type |
|---|---|---|
| `index` | yes | `number` |
| `center` | yes | `Tuple3` |
| `angle` | yes | `number` |
| `pinA` | yes | `Tuple3` |
| `pinB` | yes | `Tuple3` |

### chainPlacements

- **Kind**: `function`
- **Signature**: `(options: { readonly links: number; readonly pitch: number; }) => Result<ChainPlacement[], ModelingError>`
- **Summary**: Placements of a closed chain of `links` links at `pitch` wrapped on a sprocket with the same tooth count: pins sit on the regular polygon of circumradius pitch / (2 sin(pi / links)), which is the spro

### CHANNEL_OPS

- **Kind**: `const`
- **Signature**: `readonly ["copy", "swap", "delete"]`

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

### checkAssetBudget

- **Kind**: `function`
- **Signature**: `(stats: AssetStats, profile: AssetOutputProfileId | AssetOutputProfile, textures?: { readonly bytes: number; }) => { readonly ok: boolean; readonly issues: readonly Issue<AssetBudgetCode>[]; }`
- **Summary**: Compares measured stats with one output profile, given by id or as a caller-declared object.

### checkEdgeFlow

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, lines: readonly FeatureLine[], options?: EdgeFlowOptions) => Result<EdgeFlowReport, ModelingError>`
- **Summary**: Measure edge flow on `faces` of `mesh` against the feature lines.

### checkInvariants

- **Kind**: `function`
- **Signature**: `(enabled: boolean) => void`
- **Summary**: Make every session run `debugValidate` after each successful operation and throw on a violation (a kernel bug, never an author error).

### checkLayout

- **Kind**: `function`
- **Signature**: `(layout: ResolvedLayout, lines: readonly FeatureLine[], options?: LayoutCheckOptions, state?: LayoutState) => Issue<LayoutCode>[]`
- **Summary**: Check a layout: the plan (rows each side needs, primary nets, matched degrees, placed feature lines) and, for built patches, every declared side as measured: shared and mirror sides against their cont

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

### checkSurfaceQuality

- **Kind**: `function`
- **Signature**: `(input: SurfaceQualityInput, options?: SurfaceQualityOptions) => Result<SurfaceQualityReport, ModelingError>`
- **Summary**: Check a surface model: control-net density of every patch, continuity along every shared edge (G0 gap, G1 kink, G2 cross-edge curvature jump, against what the edge requires), and the fairness of every

### Choreography

- **Kind**: `interface`
- **Signature**: `interface Choreography { path; readPoints; extremes; clamped; spans }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `PosePath` |
| `readPoints` | yes | `readonly ReadPoint[]` |
| `extremes` | yes | `Readonly<Record<string, Readonly<Record<string, readonly [number, number]>>>>` |
| `clamped` | yes | `readonly Clamp[]` |
| `spans` | yes | `readonly { readonly id: string; readonly u: readonly [number, number]; readonly joints: readonly st…` |

### ChoreographyOptions

- **Kind**: `interface`
- **Signature**: `interface ChoreographyOptions { phases; duration; keyStep?; stagger?; interpolation?; extra?; limits? }`

| Member | Required | Type |
|---|---|---|
| `phases` | yes | `readonly ChoreographyPhase[]` |
| `duration` | yes | `number` |
| `keyStep` | no | `number` |
| `stagger` | no | `readonly { readonly joints: readonly string[]; readonly offset: number }[]` |
| `interpolation` | no | `PathInterpolation` |
| `extra` | no | `(pose: Pose, phase: string) => Pose` |
| `limits` | no | `LimitMode` |

### ChoreographyPhase

- **Kind**: `interface`
- **Signature**: `interface ChoreographyPhase { id; from; to; joints?; beat }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `from` | yes | `Pose` |
| `to` | yes | `Pose` |
| `joints` | no | `readonly string[]` |
| `beat` | yes | `Beat` |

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

### clearanceRadius

- **Kind**: `function`
- **Signature**: `(r: number, segments: number, clearance?: number) => number`
- **Summary**: Radius of a clearance hole that an N-gon of radius `r` passes without touching.

### ClevisOptions

- **Kind**: `interface`
- **Signature**: `interface ClevisOptions { d; fit?; e?; wall?; slot?; shear?; segments? }`

| Member | Required | Type |
|---|---|---|
| `d` | yes | `number` |
| `fit` | no | `FitClass` |
| `e` | no | `number` |
| `wall` | no | `number` |
| `slot` | no | `number` |
| `shear` | no | `'double' \| 'single'` |
| `segments` | no | `number` |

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

### COIL_SPRING_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly radius: readonly [0.002, 0.5]; readonly wireRadii: readonly [0.05, 0.4]; readonly pitchWires: readonly [1.15, 6]; readonly turns: readonly [0.5, 20]; readonly segments: readonly [8, 24]; r…`
- **Summary**: Declared ranges; `wire` is a fraction of the coil radius and `pitch` a multiple of the wire.

### CoilSpringOptions

- **Kind**: `interface`
- **Signature**: `interface CoilSpringOptions { radius; wire; pitch; turns; segments?; wireSegments? }`

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `wire` | yes | `number` |
| `pitch` | yes | `number` |
| `turns` | yes | `number` |
| `segments` | no | `number` |
| `wireSegments` | no | `number` |

### coloredMesh

- **Kind**: `function`
- **Signature**: `(colored: ColoredTriangles) => Result<MeshAsset, ModelingError>`
- **Summary**: Colored triangles as a MeshAsset (one `analysis` slot) for an unlit vertex-color material.

### ColoredTriangles

- **Kind**: `interface`
- **Signature**: `interface ColoredTriangles { positions; colors; triangles }`
- **Summary**: Triangles with per-vertex RGBA, ready for an unlit vertex-color material.

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `Float32Array` |
| `colors` | yes | `Float32Array` |
| `triangles` | yes | `number` |

### CombOptions

- **Kind**: `interface`
- **Signature**: `interface CombOptions { samples?; scale? }`

| Member | Required | Type |
|---|---|---|
| `samples` | no | `number` |
| `scale` | no | `number` |

### composeSurface

- **Kind**: `function`
- **Signature**: `<T>(body: (surface: SurfaceSession) => T) => Result<T, ModelingError>`
- **Summary**: Compose textures from baked maps, masks and material layers.

### COMPUTE_JOB_KINDS

- **Kind**: `const`
- **Signature**: `readonly (keyof ComputeJobParams)[]`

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

### computeCacheKey

- **Kind**: `function`
- **Signature**: `(request: ComputeJobRequest, backendIdentity: string) => string`
- **Summary**: DDC key of a job on one backend (design 4.1 cache row).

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

### Continuity

- **Kind**: `type`
- **Signature**: `type Continuity = keyof typeof CONTINUITY_ORDER`

### ContinuityEdge

- **Kind**: `interface`
- **Signature**: `interface ContinuityEdge { a; sideA; trim?; b; sideB; range; samples; skipped, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `string` |
| `sideA` | yes | `PatchSide \| 'trim'` |
| `trim` | no | `number` |
| `b` | yes | `string` |
| `sideB` | yes | `PatchSide` |
| `range` | yes | `readonly [number, number]` |
| `samples` | yes | `number` |
| `skipped` | yes | `number` |
| `gap` | yes | `Worst` |
| `angle` | yes | `Worst` |
| `curvature` | yes | `Worst` |
| `rate` | yes | `Worst` |
| `class` | yes | `EdgeClass` |
| `achieved` | yes | `Continuity \| 'none'` |
| `required` | yes | `Continuity` |
| `feature` | no | `string` |
| `designedBreak` | yes | `boolean` |
| `pass` | yes | `boolean` |

### Contour

- **Kind**: `interface`
- **Signature**: `interface Contour { id; view }`
- **Summary**: A curve item extruded or intersected by a session (`diagnostics().contours`).

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `view` | yes | `OrthoView` |

### CORNER_CHANNEL_DIMENSIONS

- **Kind**: `const`
- **Signature**: `Readonly<Record<CornerChannelName, number>>`

### CornerChannelName

- **Kind**: `type`
- **Signature**: `type CornerChannelName = | 'uv0' | 'uv1' | 'uv2' | 'uv3' | 'uv4' | 'uv5' | 'uv6' | 'uv7' | 'color'`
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

### coverage

- **Kind**: `function`
- **Signature**: `(input: RegionInput, width: number, height: number, rect: readonly [number, number, number, number], supersample?: number) => Float32Array`
- **Summary**: Coverage in [0, 1] per texel of a region drawn into `rect` = [x0, y0, x1, y1] (region units).

### CoverageReference

- **Kind**: `interface`
- **Signature**: `interface CoverageReference { surface; tolerance; spacing? }`
- **Summary**: The design surface the skin must cover (`watertight.reference`): a model or FXEM snapshot, every face.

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

### CREASE_INFINITE

- **Kind**: `const`
- **Signature**: `10`
- **Summary**: Sharpness at or above this is infinite, as in OpenSubdiv.

### CREASE_STEPS

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Half-sharp crease strength lives in the edge flag byte next to the intent bits: bit 0 is `EDGE_SHARP`, bit 1 the seam, bits 2..7 a level code `c`.

### createBakeCooker

- **Kind**: `function`
- **Signature**: `(options?: { readonly budget?: number; readonly executor?: BakeExecutor; }) => NativeCooker<TextureAsset, BakeCookInput>`
- **Summary**: The `modeling-bake` NativeCooker: decodes a `bakeSources` entry, runs the bake job on the TS backend (one run per distinct base, detail and settings; later maps of the same bake reuse it) and returns 

### createEditMeshStore

- **Kind**: `function`
- **Signature**: `(policy?: KernelPolicy) => Result<EditMeshStore, ModelingError>`
- **Summary**: Create an `EditMeshStore` honoring `policy` (`'auto' | 'rust' | 'ts'`).

### createMeshJobCooker

- **Kind**: `function`
- **Signature**: `(jobs: readonly (MeshJob<never> | SetJob<never>)[], options?: { readonly timeoutMs?: number; readonly executor?: MeshJobExecutor; }) => NativeCooker<Asset, MeshJobCookInput>`
- **Summary**: The `modeling-mesh-job` NativeCooker over the registered jobs: decodes a `meshJobSources` entry, runs its job and returns the export as an ordinary mesh payload.

### createModelPbrSurface

- **Kind**: `function`
- **Signature**: `(width: number, height: number) => Result<RustPbrSurface, ModelingError>`
- **Summary**: Create a Rust WASM f32 PBR layer stack that compiles down to standard 8-bit game PBR textures (`baseColor` sRGB, `normal` linear, `orm` linear R=AO/G=Roughness/B=Metallic, optional `emissive` sRGB).

### crossedEdges

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, faces: readonly number[], channel: UvChannel, flags: number) => number`
- **Summary**: Edges carrying any of `flags` between two of `faces` whose corner values in `channel` agree on both sides, so no UV island boundary runs along them.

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

### CsrMatrix

- **Kind**: `interface`
- **Signature**: `interface CsrMatrix { rows; cols; rowPtr; colIdx; values }`
- **Summary**: Compressed sparse rows: columns ascend within each row and duplicates are summed.

| Member | Required | Type |
|---|---|---|
| `rows` | yes | `number` |
| `cols` | yes | `number` |
| `rowPtr` | yes | `Int32Array` |
| `colIdx` | yes | `Int32Array` |
| `values` | yes | `Float64Array` |

### curvatureComb

- **Kind**: `function`
- **Signature**: `(curve: NurbsCurve, options?: CombOptions) => Result<CurvatureComb, ModelingError>`
- **Summary**: Curvature comb of a curve: at each sample a tooth from the curve away from its center of curvature, of length curvature x `scale`, and the envelope through the tooth tips.

### CurvatureComb

- **Kind**: `interface`
- **Signature**: `interface CurvatureComb { positions; colors; scale; maxCurvature }`

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `Float32Array` |
| `colors` | yes | `Float32Array` |
| `scale` | yes | `number` |
| `maxCurvature` | yes | `number` |

### CurvatureKind

- **Kind**: `type`
- **Signature**: `type CurvatureKind = 'gaussian' | 'mean'`

### curvatureShading

- **Kind**: `function`
- **Signature**: `(field: SurfaceField, options: CurvatureShadingOptions) => Result<ColoredTriangles & { readonly range: number; readonly kind: CurvatureKind; }, ModelingError>`
- **Summary**: Curvature-shaded triangles and the range the colors span.

### CurvatureShadingOptions

- **Kind**: `interface`
- **Signature**: `interface CurvatureShadingOptions { kind; range? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `CurvatureKind` |
| `range` | no | `number` |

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

### curveFairness

- **Kind**: `function`
- **Signature**: `(line: FeatureLine, options?: FairnessOptions) => Result<CurveFairness, ModelingError>`
- **Summary**: Arc length, curvature and fairness facts of one feature curve.

### CurveFairness

- **Kind**: `interface`
- **Signature**: `interface CurveFairness { name; length; maxCurvature; inflections; designed; spikes; curvatureRate; rateRatio, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `length` | yes | `number` |
| `maxCurvature` | yes | `number` |
| `inflections` | yes | `readonly CurvePlace[]` |
| `designed` | yes | `readonly CurvePlace[]` |
| `spikes` | yes | `readonly (CurvePlace & { readonly curvature: number; readonly prominence: number; })[]` |
| `curvatureRate` | yes | `number` |
| `rateRatio` | yes | `number` |
| `rateAt` | yes | `CurvePlace` |
| `pass` | yes | `boolean` |

### CurvePlace

- **Kind**: `interface`
- **Signature**: `interface CurvePlace { t; point }`

| Member | Required | Type |
|---|---|---|
| `t` | yes | `number` |
| `point` | yes | `Tuple3` |

### CurveSpec

- **Kind**: `type`
- **Signature**: `type CurveSpec = | (ContourKind & { readonly points: readonly Point2[] }) | { readonly kind: 'arc'; readonly center: Point2; readonly radius: number; readonly from: number; readonly to: number; } | {…`
- **Summary**: A 2D curve (open or closed): points as a polyline, an interpolating spline or a fit of dense samples, a circular arc (radians, counter-clockwise from `from` to `to`), or a planar NURBS curve (z = 0).

### CutPlane

- **Kind**: `interface`
- **Signature**: `interface CutPlane { point; normal }`

| Member | Required | Type |
|---|---|---|
| `point` | yes | `Tuple3` |
| `normal` | yes | `Tuple3` |

### CylinderOptions

- **Kind**: `type`
- **Signature**: `type CylinderOptions = { readonly radiusTop: number; readonly radiusBottom: number; readonly height: number; readonly heightSegments?: number; readonly openEnded?: boolean; readonly center?: Tuple3; …`

### D09_CLASSES

- **Kind**: `const`
- **Signature**: `Readonly<Record<EdgeClass, Required<EdgeLimits>>>`
- **Summary**: Surface-quality limits: G2 edges between primary and secondary surfaces 0.01 mm / 0.1 degree / 2 % (G3 rate within 10 %), fillet edges 5 % with no G3 requirement, trim edges as primary.

### debugValidate

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, since?: Generations) => InvariantViolation[]`
- **Summary**: Check the half-edge invariants of design 15 exhaustively: twin symmetry (`twin(h) = h ^ 1` joins the end of `h` to the start of `next(h)`), closed face loops of at least 3 distinct vertices with consi

### DecalLayer

- **Kind**: `interface`
- **Signature**: `interface DecalLayer { region; color }`

| Member | Required | Type |
|---|---|---|
| `region` | yes | `RegionInput` |
| `color` | yes | `Rgba` |

### decalTexture

- **Kind**: `function`
- **Signature**: `(options: DecalTextureOptions) => Result<TextureAsset, ModelingError>`
- **Summary**: A decal sheet: anti-aliased regions composited over a background (sRGB by default).

### DecalTextureOptions

- **Kind**: `interface`
- **Signature**: `interface DecalTextureOptions { width; height; background; layers; rect?; supersample? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `background` | yes | `Rgba` |
| `layers` | yes | `readonly DecalLayer[]` |
| `rect` | no | `readonly [number, number, number, number]` |
| `supersample` | no | `number` |

### decodeSdf

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<SdfData, ModelingError>`

### decodeSelectorAst

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<{ readonly ast: SelectorAst; readonly cardinality: Cardinality; }, ModelingError>`
- **Summary**: Decode FXSL v1 selector bytes back into a pure-data SelectorAst and cardinality.

### decodeSnapshot

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<EditMesh, ModelingError>`
- **Summary**: Decode a snapshot by replaying its faces, then restoring attributes, flags and corner values.

### decodeVector

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Float64Array`

### DEFAULT_WORK_BUDGET

- **Kind**: `const`
- **Signature**: `200000000`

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

### deliverAsset

- **Kind**: `function`
- **Signature**: `(source: DeliverySource, profile: AssetOutputProfileId | AssetOutputProfile, options: DeliverOptions) => Result<DeliveredAsset, DeliveryError>`

### DeliverBake

- **Kind**: `interface`
- **Signature**: `interface DeliverBake { resolution; maps }`

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `number` |
| `maps` | yes | `readonly ('normal' \| 'ao')[]` |

### DeliveredAsset

- **Kind**: `interface`
- **Signature**: `interface DeliveredAsset { mesh; model; lods; textures; report }`

| Member | Required | Type |
|---|---|---|
| `mesh` | yes | `MeshAsset` |
| `model` | yes | `Model` |
| `lods` | yes | `readonly MeshAsset[]` |
| `textures` | yes | `BakeResult['textures'] & { readonly albedo?: TextureAsset }` |
| `report` | yes | `DeliveryReport` |

### DeliverOptions

- **Kind**: `interface`
- **Signature**: `interface DeliverOptions { exact; sizes; merge?; detailSize?; bake?; lods?; albedo? }`

| Member | Required | Type |
|---|---|---|
| `exact` | yes | `ExactStage` |
| `sizes` | yes | `readonly number[]` |
| `merge` | no | `Readonly<Record<string, string>>` |
| `detailSize` | no | `number` |
| `bake` | no | `DeliverBake` |
| `lods` | no | `readonly number[]` |
| `albedo` | no | `AlbedoAtlas` |

### DELIVERY_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<DeliveryErrorCode, string>>`

### DeliveryAttempt

- **Kind**: `interface`
- **Signature**: `interface DeliveryAttempt { size; triangles; vertices; materials; issues }`
- **Summary**: One size of the search: its measured counts and the issue codes its verdict raised.

| Member | Required | Type |
|---|---|---|
| `size` | yes | `number` |
| `triangles` | yes | `number` |
| `vertices` | yes | `number` |
| `materials` | yes | `number` |
| `issues` | yes | `readonly AssetBudgetCode[]` |

### DeliveryBakeReport

- **Kind**: `interface`
- **Signature**: `interface DeliveryBakeReport { maps; detailSize; bytes; pass; issues; groups; baseNormals; refusal? }`
- **Summary**: The bake of the delivered base against its detail.

| Member | Required | Type |
|---|---|---|
| `maps` | yes | `DeliverBake['maps']` |
| `detailSize` | yes | `number` |
| `bytes` | yes | `number` |
| `pass` | yes | `boolean` |
| `issues` | yes | `BakeResult['issues']` |
| `groups` | yes | `readonly BakeGroupReport[]` |
| `baseNormals` | yes | `typeof BASE_CREASE_NORMALS` |
| `refusal` | no | `{ readonly code: string; readonly expected: string; readonly hint: string }` |

### DeliveryError

- **Kind**: `interface`
- **Signature**: `interface DeliveryError { code; expected; hint; detail }`
- **Summary**: Expected failure of a delivery: a value, never a throw.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `DeliveryErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### DeliveryErrorCode

- **Kind**: `type`
- **Signature**: `type DeliveryErrorCode = | 'delivery-invalid-argument' | 'delivery-part-refused' | 'delivery-no-size-fits' | 'delivery-kernel-failed'`

### DeliveryLayout

- **Kind**: `type`
- **Signature**: `type DeliveryLayout = 'normal' | 'ormh' | 'color' | 'mask'`
- **Summary**: Channel layout of a delivery texture: `normal` keeps tangent-space X and Y (Z is rebuilt by the shader), `ormh` packs occlusion, roughness, metalness and height (glTF order, linear), `color` is a base

### DeliveryPart

- **Kind**: `interface`
- **Signature**: `interface DeliveryPart { name; shape; material }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `shape` | yes | `Shape` |
| `material` | yes | `string` |

### DeliveryReport

- **Kind**: `interface`
- **Signature**: `interface DeliveryReport { profile; size; attempts; stats; budget; uv; steps; bake? }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `string` |
| `size` | yes | `number` |
| `attempts` | yes | `readonly DeliveryAttempt[]` |
| `stats` | yes | `AssetStats` |
| `budget` | yes | `{ readonly ok: true; readonly issues: readonly Issue<AssetBudgetCode>[] }` |
| `uv` | yes | `{ readonly islands: number; readonly coverage: number; readonly exactOverlapPairs: number; readonly…` |
| `steps` | yes | `readonly DeliveryStepReport[]` |
| `bake` | no | `DeliveryBakeReport` |

### DeliverySource

- **Kind**: `interface`
- **Signature**: `interface DeliverySource { parts }`

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `readonly DeliveryPart[]` |

### DeliveryStep

- **Kind**: `type`
- **Signature**: `type DeliveryStep = | 'quad' | 'assign' | 'seams' | 'unwrap' | 'pack' | 'bake' | 'atlas' | 'lod' | 'budget'`

### DeliveryStepReport

- **Kind**: `interface`
- **Signature**: `interface DeliveryStepReport { step; status; detail }`

| Member | Required | Type |
|---|---|---|
| `step` | yes | `DeliveryStep` |
| `status` | yes | `'ok' \| 'skipped' \| 'failed'` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### Delta

- **Kind**: `interface`
- **Signature**: `interface Delta { a; b; delta }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `number` |
| `b` | yes | `number` |
| `delta` | yes | `number` |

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

### DetailView

- **Kind**: `interface`
- **Signature**: `interface DetailView { id; of; detail }`
- **Summary**: An enlarged window of another view: `box` is [minU, minV, maxU, maxV] in the parent's coordinates (meters) and `scale` the sheet millimeters per meter the detail is drawn at (1:2 is 500).

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `of` | yes | `string` |
| `detail` | yes | `{ readonly box: readonly [number, number, number, number]; readonly scale: number; readonly label?:…` |

### DeviationCode

- **Kind**: `type`
- **Signature**: `type DeviationCode = 'deviation-exceeded' | 'nothing-checked'`
- **Summary**: Closed findings emitted by a deviation report.

### DeviationOptions

- **Kind**: `interface`
- **Signature**: `interface DeviationOptions { tolerance?; samples?; bands? }`
- **Summary**: Sampling density, pass tolerance and absolute-distance bands for a deviation report.

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `samples` | no | `number` |
| `bands` | no | `readonly number[]` |

### DeviationReport

- **Kind**: `interface`
- **Signature**: `interface DeviationReport { pass; tolerance; toSurfaces; toTarget?; issues }`
- **Summary**: Bidirectional sampled deviation and its tolerance findings.

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `tolerance` | yes | `number` |
| `toSurfaces` | yes | `DeviationSide` |
| `toTarget` | no | `DeviationSide` |
| `issues` | yes | `readonly Issue<DeviationCode>[]` |

### DeviationSide

- **Kind**: `interface`
- **Signature**: `interface DeviationSide { count; max; mean; rms; p95; signed; worst; bands }`
- **Summary**: Summary statistics for one direction of a deviation measurement.

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `max` | yes | `number` |
| `mean` | yes | `number` |
| `rms` | yes | `number` |
| `p95` | yes | `number` |
| `signed` | yes | `readonly [number, number]` |
| `worst` | yes | `DeviationPlace` |
| `bands` | yes | `readonly { readonly limit: number; readonly share: number }[]` |

### DeviationTarget

- **Kind**: `type`
- **Signature**: `type DeviationTarget = | { readonly points: readonly Tuple3[] } | { readonly mesh: { readonly positions: ArrayLike<number>; readonly indices: ArrayLike<number> }; } | { readonly surfaces: readonly Nu…`
- **Summary**: Target geometry compared against the measured NURBS patches.

### DiffElement

- **Kind**: `interface`
- **Signature**: `interface DiffElement { face; centroid; label?; role? }`
- **Summary**: A face of one side, located by its canonical (compacted) id.

| Member | Required | Type |
|---|---|---|
| `face` | yes | `number` |
| `centroid` | yes | `Tuple3` |
| `label` | no | `string` |
| `role` | no | `string` |

### diffMeshes

- **Kind**: `function`
- **Signature**: `(sideA: Side, sideB: Side, options?: DiffOptions) => Result<MeshDiff, ModelingError>`
- **Summary**: Structured difference between two mesh states (sessions, checkpoints or FXEM snapshots; design 11.2 `model.diff`): counts, closedness, volume, area and bounds deltas, per-provenance face matching (unc

### DiffOptions

- **Kind**: `interface`
- **Signature**: `interface DiffOptions { tolerance?; limit?; work? }`

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `limit` | no | `number` |
| `work` | no | `number` |

### dilateAtlas

- **Kind**: `function`
- **Signature**: `(options: DilateAtlasOptions) => Result<DilateAtlasResult, ModelingError>`
- **Summary**: Dilate 2D atlas `TextureAsset` buffers on CPU via the Rust kernel (`mk_atlas_dilate`).

### DilateAtlasOptions

- **Kind**: `interface`
- **Signature**: `interface DilateAtlasOptions { textures; mask?; owner?; frame?; categorical?; gutter?; wrap?; protectMip?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `textures` | yes | `Readonly<Record<string, TextureAsset>>` |
| `mask` | no | `Uint8Array` |
| `owner` | no | `Int32Array` |
| `frame` | no | `Int32Array` |
| `categorical` | no | `readonly string[]` |
| `gutter` | no | `number \| 'fill'` |
| `wrap` | no | `{ readonly u?: boolean; readonly v?: boolean }` |
| `protectMip` | no | `number` |
| `mips` | no | `boolean` |
| `alphaCutoff` | no | `number` |
| `backend` | no | `'auto' \| 'rust' \| 'ts'` |

### DilateAtlasResult

- **Kind**: `interface`
- **Signature**: `interface DilateAtlasResult { textures; bleed; backend }`

| Member | Required | Type |
|---|---|---|
| `textures` | yes | `Readonly<Record<string, TextureAsset>>` |
| `bleed` | yes | `AtlasBleedReport` |
| `backend` | yes | `'ts' \| 'rust' \| 'webgpu'` |

### dilateAtlasWithGpu

- **Kind**: `function`
- **Signature**: `(options: DilateAtlasOptions, device: GPUDevice) => Promise<Result<DilateAtlasResult, ModelingError>>`
- **Summary**: Dilate 2D atlas `TextureAsset` maps on WebGPU reusing the bake JFA + ring dilation + RGBA8 pack pipelines.

### Distribution

- **Kind**: `interface`
- **Signature**: `interface Distribution { max; p50; p95; over; limit }`

| Member | Required | Type |
|---|---|---|
| `max` | yes | `number` |
| `p50` | yes | `number` |
| `p95` | yes | `number` |
| `over` | yes | `number` |
| `limit` | yes | `number` |

### divergingColor

- **Kind**: `function`
- **Signature**: `(x: number) => Tuple3`
- **Summary**: Diverging blue-white-red color of `x` in [-1, 1], as linear RGB for a vertex-color material: the display color is interpolated, then squared (gamma 2 into linear).

### Domain

- **Kind**: `type`
- **Signature**: `type Domain = 'face' | 'edge' | 'vert'`

### DomainRegion

- **Kind**: `type`
- **Signature**: `type DomainRegion = ( | { readonly uv: RegionInput } | { readonly view: OrthoView; readonly region: RegionInput } ) & { readonly ring?: number; }`
- **Summary**: A region of a patch's parameter domain: `uv` in normalized domain coordinates ([0, 1] x [0, 1] covers the patch), or `view`: an outline in that orthographic view (view meters) projected along the view

### dougong

- **Kind**: `function`
- **Signature**: `(options?: DougongOptions) => Result<RecipePart, ModelingError>`
- **Summary**: jixinzao (double-chao) bracket set on a ludou, built from one table of continuous members and dous.

### DOUGONG_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly puzuo: readonly [4, 5]; readonly curlFacets: readonly [2, 8]; readonly curlRunFen: readonly [2, 12]; readonly curlDropFen: readonly [1, 10]; readonly armThicknessFen: readonly [6, 14]; }`

### DougongOptions

- **Kind**: `interface`
- **Signature**: `interface DougongOptions { puzuo?; grade?; curl?; curlFacets?; curlRunFen?; curlDropFen?; armThicknessFen? }`

| Member | Required | Type |
|---|---|---|
| `puzuo` | no | `DougongPuzuo` |
| `grade` | no | `number` |
| `curl` | no | `DougongCurl` |
| `curlFacets` | no | `number` |
| `curlRunFen` | no | `number` |
| `curlDropFen` | no | `number` |
| `armThicknessFen` | no | `number` |

### DougongPuzuo

- **Kind**: `type`
- **Signature**: `type DougongPuzuo = 4 | 5`

### draft

- **Kind**: `function`
- **Signature**: `(source: { readonly editMesh: EditMesh; readonly poisoned?: ModelingError | undefined; }, options: DraftOptions) => Result<DraftReport, ModelingError>`
- **Summary**: Draft against a pull direction: each face's angle to the direction and its class, and the faces a ray along the direction finds hidden behind other faces.

### DraftClass

- **Kind**: `type`
- **Signature**: `type DraftClass = 'safe' | 'critical' | 'undercut'`
- **Summary**: Stamping within `warn` of the direction is safe, up to 90 critical, beyond an undercut.

### DraftFace

- **Kind**: `interface`
- **Signature**: `interface DraftFace { face; angle; class }`

| Member | Required | Type |
|---|---|---|
| `face` | yes | `number` |
| `angle` | yes | `number` |
| `class` | yes | `DraftClass` |

### DraftOptions

- **Kind**: `interface`
- **Signature**: `interface DraftOptions { direction; faces?; warn? }`

| Member | Required | Type |
|---|---|---|
| `direction` | yes | `Tuple3` |
| `faces` | no | `FaceSelector` |
| `warn` | no | `number` |

### DraftReport

- **Kind**: `interface`
- **Signature**: `interface DraftReport { faces; critical; undercut; shadowed }`

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `readonly DraftFace[]` |
| `critical` | yes | `readonly number[]` |
| `undercut` | yes | `readonly number[]` |
| `shadowed` | yes | `readonly number[]` |

### Drawing

- **Kind**: `interface`
- **Signature**: `interface Drawing { name; sources?; views; items }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `sources` | no | `readonly DrawingSource[]` |
| `views` | yes | `readonly DrawingView[]` |
| `items` | yes | `readonly DrawingItem[]` |

### DRAWING_ROLES

- **Kind**: `const`
- **Signature**: `readonly DrawingRole[]`

### drawingBaseView

- **Kind**: `function`
- **Signature**: `(view: DrawingView, views: readonly DrawingView[]) => BaseView`
- **Summary**: The view whose plane `view` shows: itself, or a detail's parent.

### DrawingCheck

- **Kind**: `type`
- **Signature**: `type DrawingCheck = 'section' | 'silhouette' | 'feature' | 'dimension' | 'material'`
- **Summary**: 3D against the session's design drawings (`validate({ drawing })`): drawn sections against the state cut at their station, closed silhouettes against the state's projection (IoU), feature curves again

### DrawingCheckOptions

- **Kind**: `interface`
- **Signature**: `interface DrawingCheckOptions { reach?; coverage? }`

| Member | Required | Type |
|---|---|---|
| `reach` | no | `number` |
| `coverage` | no | `number` |

### drawingCurve3

- **Kind**: `function`
- **Signature**: `(d: ResolvedDrawing, link: string, options?: DrawingCurve3Options) => Result<NurbsCurve, ModelingError>`
- **Summary**: The space curve of a link drawn in two ortho views that share one world axis (side and plan share z, front and side y, front and plan x): each view's curve is read along the shared axis, the third coo

### DrawingCurve3Options

- **Kind**: `interface`
- **Signature**: `interface DrawingCurve3Options { tolerance?; controlPoints? }`
- **Summary**: Options of `drawingCurve3`.

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `controlPoints` | no | `number` |

### drawingDxf

- **Kind**: `function`
- **Signature**: `(d: ResolvedDrawing, options?: SheetOptions) => Result<string, ModelingError>`
- **Summary**: The drawing as DXF R12 (AC1009) in millimeters: views laid out like the SVG sheet.

### DrawingFinding

- **Kind**: `interface`
- **Signature**: `interface DrawingFinding { check; drawing; item; view; tolerance; max?; back?; outside?, … (+6) }`
- **Summary**: One failed drawing check, in the `detail` of a `drawing` validation warning.

| Member | Required | Type |
|---|---|---|
| `check` | yes | `DrawingCheck` |
| `drawing` | yes | `string` |
| `item` | yes | `string` |
| `view` | yes | `string` |
| `tolerance` | yes | `number` |
| `max` | no | `number` |
| `back` | no | `number` |
| `outside` | no | `number` |
| `coverage` | no | `number` |
| `iou` | no | `number` |
| `measured` | no | `number` |
| `value` | no | `number` |
| `expected` | no | `string` |
| `found` | no | `string` |

### DrawingItem

- **Kind**: `type`
- **Signature**: `type DrawingItem = DrawnPoint | DrawnLine | DrawnDimension | DrawnNote | DrawnTable`

### drawingPng

- **Kind**: `function`
- **Signature**: `(d: ResolvedDrawing, options?: RasterOptions) => Result<Uint8Array, ModelingError>`
- **Summary**: The raster as a deterministic PNG file (`drawingRaster` encoded).

### drawingRaster

- **Kind**: `function`
- **Signature**: `(d: ResolvedDrawing, options?: RasterOptions) => Result<RasterImage, ModelingError>`
- **Summary**: Render a resolved drawing to an RGBA image with the layout of `drawingSvg`: the SVG is the layout of record, and this paints it.

### DrawingRole

- **Kind**: `type`
- **Signature**: `type DrawingRole = | 'package' | 'silhouette' | 'visible' | 'hidden' | 'feature' | 'section' | 'break' | 'pivot' | 'linkage' | 'structure' | 'guide' | 'construction' | 'material'`
- **Summary**: What an item is for; export layers and line types derive from it.

### DrawingSource

- **Kind**: `interface`
- **Signature**: `interface DrawingSource { title; url?; note? }`
- **Summary**: Where a drawing fact comes from; drawings store links and notes, never images.

| Member | Required | Type |
|---|---|---|
| `title` | yes | `string` |
| `url` | no | `string` |
| `note` | no | `string` |

### drawingSvg

- **Kind**: `function`
- **Signature**: `(d: ResolvedDrawing, options?: SheetOptions) => Result<string, ModelingError>`
- **Summary**: The drawing as an SVG sheet (sizes in millimeters).

### drawingTable

- **Kind**: `function`
- **Signature**: `(id: string, view: string, source: TableSource) => Result<DrawnTable, ModelingError>`
- **Summary**: A table item derived from its owner: DTS rows (zone defaults merged with row limits, and the gauge status when a report is given), joints in the order given (parents first), or the bill of exploded pa

### DrawingView

- **Kind**: `type`
- **Signature**: `type DrawingView = BaseView | DetailView | ExplodeView`

### drawingViewFrame

- **Kind**: `function`
- **Signature**: `(view: BaseView) => { readonly frame: ViewFrame; readonly depth: number; }`
- **Summary**: The frame of a drawing view and the depth of its plane: section planes read like the matching ortho view and sit at their station along its toward axis, so `fromView(frame, p, depth)` is the world poi

### DrawnDimension

- **Kind**: `interface`
- **Signature**: `interface DrawnDimension { kind; measure; refs; value }`
- **Summary**: A measured value.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'dimension'` |
| `measure` | yes | `'distance' \| 'dx' \| 'dy' \| 'angle' \| 'radius'` |
| `refs` | yes | `readonly string[]` |
| `value` | yes | `number` |

### DrawnLine

- **Kind**: `interface`
- **Signature**: `interface DrawnLine { kind; curve; closed?; continuity?; inset? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'curve'` |
| `curve` | yes | `CurveSpec` |
| `closed` | no | `boolean` |
| `continuity` | no | `'G0' \| 'G1' \| 'G2'` |
| `inset` | no | `number` |

### DrawnNote

- **Kind**: `interface`
- **Signature**: `interface DrawnNote { kind; refs; text; at?; balloon?; deviation? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'note'` |
| `refs` | yes | `readonly string[]` |
| `text` | yes | `string` |
| `at` | no | `Point2` |
| `balloon` | no | `boolean` |
| `deviation` | no | `number` |

### DrawnPoint

- **Kind**: `interface`
- **Signature**: `interface DrawnPoint { kind; at; depth? }`
- **Summary**: A hard point or pivot; `depth` (along the view's toward axis) makes it a 3D point.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'point'` |
| `at` | yes | `Point2` |
| `depth` | no | `number` |

### DrawnTable

- **Kind**: `interface`
- **Signature**: `interface DrawnTable { kind; columns; rows }`
- **Summary**: A table listed under its view like notes.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'table'` |
| `columns` | yes | `readonly string[]` |
| `rows` | yes | `readonly (readonly (string \| number)[])[]` |

### DTS_ZONES

- **Kind**: `const`
- **Signature**: `Readonly<Record<ShutLineZone, ShutLineLimits>>`
- **Summary**: Zones (nominal gap 3.5 mm): A visible upper and side panels, B bumpers, intakes, lamps and arch lips, C the underside.

### DtsRow

- **Kind**: `interface`
- **Signature**: `interface DtsRow { id; parts; zone?; limits?; mirror?; break?; exception?; clearance? }`
- **Summary**: One DTS row: a seam between two panels, named by their face tags.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `parts` | yes | `readonly [string, string]` |
| `zone` | no | `ShutLineZone` |
| `limits` | no | `Partial<ShutLineLimits>` |
| `mirror` | no | `string` |
| `break` | no | `{ readonly drawing: string; readonly item: string }` |
| `exception` | no | `ShutLineException` |
| `clearance` | no | `{ readonly min: number }` |

### EDGE_KIND

- **Kind**: `const`
- **Signature**: `{ readonly boundary: 1; readonly seam: 2; readonly hard: 4; readonly crease: 8; readonly smooth: 16; }`
- **Summary**: Bits of `edgeKinds`.

### EDGE_SEAM

- **Kind**: `const`
- **Signature**: `2`

### EDGE_SHARP

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Edge intent flags.

### EdgeClass

- **Kind**: `type`
- **Signature**: `type EdgeClass = 'primary' | 'blend' | 'trim'`
- **Summary**: Which limits an edge is judged by: patch sides, edges of a transition patch, trim edges.

### EdgeFlowCode

- **Kind**: `type`
- **Signature**: `type EdgeFlowCode = | 'feature-loop' | 'aspect' | 'size-ratio' | 'trim-aspect' | 'trim-size-ratio' | 'triangles' | 'poles'`

### EdgeFlowOptions

- **Kind**: `interface`
- **Signature**: `interface EdgeFlowOptions { faces?; tolerance?; coverage?; maxAspect?; maxSizeRatio?; maxTrimAspect?; maxTrimSizeRatio?; limit? }`

| Member | Required | Type |
|---|---|---|
| `faces` | no | `readonly number[]` |
| `tolerance` | no | `number` |
| `coverage` | no | `number` |
| `maxAspect` | no | `number` |
| `maxSizeRatio` | no | `number` |
| `maxTrimAspect` | no | `number` |
| `maxTrimSizeRatio` | no | `number` |
| `limit` | no | `number` |

### EdgeFlowReport

- **Kind**: `interface`
- **Signature**: `interface EdgeFlowReport { pass; faces; quads; triangles; ngons; aspect; sizeRatio; trim, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `faces` | yes | `number` |
| `quads` | yes | `number` |
| `triangles` | yes | `number` |
| `ngons` | yes | `number` |
| `aspect` | yes | `Distribution` |
| `sizeRatio` | yes | `Distribution` |
| `trim` | yes | `{ readonly faces: number; readonly triangles: number; readonly aspect: Distribution; readonly sizeR…` |
| `poles` | yes | `{ readonly count: number; readonly byValence: Readonly<Record<string, number>> }` |
| `featureLoops` | yes | `readonly FeatureLoop[]` |
| `issues` | yes | `readonly Issue<EdgeFlowCode>[]` |

### edgeKinds

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, normals: NormalMode) => Uint8Array`
- **Summary**: The derived per-edge classification (`EDGE_KIND` bits, indexed by edge id) under the export normal mode, for inspection and tests: the export normal groups and the UV planners read its single-edge que

### EdgeLimits

- **Kind**: `interface`
- **Signature**: `interface EdgeLimits { position?; angle?; curvatureRatio?; rateRatio? }`
- **Summary**: Per-class limits: gap (m), kink (degrees), curvature and curvature-rate jumps relative to the larger side.

| Member | Required | Type |
|---|---|---|
| `position` | no | `number` |
| `angle` | no | `number` |
| `curvatureRatio` | no | `number` |
| `rateRatio` | no | `number` |

### EdgeProvenance

- **Kind**: `interface`
- **Signature**: `interface EdgeProvenance { operand; ring; edge }`
- **Summary**: Per output ring (shapes in order, outline first): for each edge the input operand, the ring of that operand (outlines and holes in input order) and its edge, or -1 for edges an offset join or cap crea

| Member | Required | Type |
|---|---|---|
| `operand` | yes | `Uint8Array` |
| `ring` | yes | `Int32Array` |
| `edge` | yes | `Int32Array` |

### EdgeResidual

- **Kind**: `interface`
- **Signature**: `interface EdgeResidual { gap; angle; curvature; curvatureRatio; rate; rateRatio; samples }`
- **Summary**: Worst cross-edge deviations along one known pair of sides (`measureEdge`).

| Member | Required | Type |
|---|---|---|
| `gap` | yes | `number` |
| `angle` | yes | `number` |
| `curvature` | yes | `number` |
| `curvatureRatio` | yes | `number` |
| `rate` | yes | `number` |
| `rateRatio` | yes | `number` |
| `samples` | yes | `number` |

### edgeSel

- **Kind**: `const`
- **Signature**: `{ all(): EdgeSelector; dihedral(compare: ">" | "<", degrees: number): EdgeSelector; meshBoundary(): EdgeSelector; parallel(axis: Axis, degrees?: number): EdgeSelector; perpendicular(axis: Axis, degre…`
- **Summary**: Edge selector constructors.

### EdgeSelector

- **Kind**: `type`
- **Signature**: `type EdgeSelector = Selector<'edge'>`

### edgeSharpness

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, e: number, fallback?: number) => number`
- **Summary**: Crease strength of an edge: infinite on an open boundary, 0 when smooth.

### EditMesh

- **Kind**: `class`
- **Signature**: `class EditMesh { reserve(), isVertexAlive(), isFaceAlive(), isEdgeAlive(), addVertex(), removeVertex(), setPosition(), findHalf() }`
- **Summary**: Editable manifold polygon mesh: paired half-edges (twin = h ^ 1, edge = h >> 1), n-gon faces and per-corner channels.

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
- **Signature**: `interface EditMeshStore { backend; topologyStamp; shapeStamp; vertexCount; faceCount; edgeCount; views; channelViews, … (+17) }`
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
| `setCorner` | yes | `(name: CornerChannelName, h: number, value: ArrayLike<number>) => void` |
| `internTag` | yes | `(name: string, create: boolean) => number` |
| `internLabel` | yes | `(name: string) => number` |
| `internRole` | yes | `(name: string) => number` |
| `internMaterial` | yes | `(name: string) => number` |
| `takeSnapshot` | yes | `() => MeshSnapshotToken` |
| `restoreSnapshot` | yes | `(token: MeshSnapshotToken) => void` |
| `releaseSnapshot` | yes | `(token: MeshSnapshotToken) => void` |
| `dispose` | yes | `() => void` |

### EmissiveOptions

- **Kind**: `interface`
- **Signature**: `interface EmissiveOptions { color; intensity?; segments?; placement?; key? }`

| Member | Required | Type |
|---|---|---|
| `color` | yes | `Color` |
| `intensity` | no | `number` |
| `segments` | no | `{ readonly count: number; readonly gap: number; readonly texture: TextureSink; }` |
| `placement` | no | `TexturePlacement` |
| `key` | no | `string` |

### encodeCsr

- **Kind**: `function`
- **Signature**: `(a: CsrMatrix) => Uint8Array`
- **Summary**: Canonical CSR bytes of a solve.sparse input: header (magic, rows, cols, nnz as little-endian int32), rowPtr and colIdx (int32), values (float64), all little-endian.

### encodeSdf

- **Kind**: `function`
- **Signature**: `(grid: SdfData) => Uint8Array`
- **Summary**: Canonical little-endian bytes of a grid (the `voxel` job's grid input and output).

### encodeSelectorAst

- **Kind**: `function`
- **Signature**: `(ast: SelectorAst, cardinality?: Cardinality) => Result<Uint8Array, ModelingError>`
- **Summary**: Encode a pure-data SelectorAst and cardinality into compact FXSL v1 bytes.

### encodeSnapshot

- **Kind**: `function`
- **Signature**: `(source: EditMesh) => Uint8Array`
- **Summary**: Encode the canonical (compacted) form of a mesh.

### encodeVector

- **Kind**: `function`
- **Signature**: `(v: Float64Array) => Uint8Array`

### ESCAPEMENT_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly hubTips: readonly [0.1, 0.8]; readonly spokeWidthTips: readonly [0.02, 0.4]; readonly leverTips: readonly [2.5, 3.5]; }`
- **Summary**: Declared ranges, relative to the tip radius.

### escapementReleaseAngle

- **Kind**: `function`
- **Signature**: `(options: SteelyardStopOptions) => Result<number, ModelingError>`
- **Summary**: Lever joint angle (degrees, zero at the built seat) that lifts the nose clear of the tooth tips, out to `tip * (1 + RELEASE_MARGIN)`.

### escapementStopAngle

- **Kind**: `function`
- **Signature**: `(options: SteelyardStopOptions, wheelAngle: number) => Result<number, ModelingError>`
- **Summary**: Stop joint angle (degrees, zero at the built seat) at which the nose rests on the wheel turned by `wheelAngle` (degrees).

### escapementWheel

- **Kind**: `function`
- **Signature**: `(options: EscapementWheelOptions) => Result<RecipePart, ModelingError>`
- **Summary**: Single-lever detent: the steelyard stop lifts, passes one tooth, and drops, so it locks and releases one tooth per lift.

### EscapementWheelOptions

- **Kind**: `interface`
- **Signature**: `interface EscapementWheelOptions { hubRadius; spokeWidth }`

| Member | Required | Type |
|---|---|---|
| `hubRadius` | yes | `number` |
| `spokeWidth` | yes | `number` |

### evaluateBakeMaps

- **Kind**: `function`
- **Signature**: `(correspondence: BakeCorrespondence, options: BakeEvalOptions) => Result<BakeResult, ModelingError>`
- **Summary**: Evaluate arbitrary maps (`normal`, `ao`, `curvature`, `edgeWear`, `cavity`, `ormh`, `slots`, etc.) on CPU via the Rust kernel from an existing `BakeCorrespondence` without repeating UV rasterization o

### evaluateBakeMapsWithGpu

- **Kind**: `function`
- **Signature**: `(correspondence: BakeCorrespondence, options: BakeEvalOptions, device: GPUDevice) => Promise<Result<BakeResult, ModelingError>>`
- **Summary**: Evaluate arbitrary maps on WebGPU from an existing `BakeCorrespondence` without rebuilding BVHs, rasterizing base UVs, or re-running primary correspondence rays (when AO is omitted, no BVH buffers are

### evaluateSelectorAst

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, ast: SelectorAst) => number[]`
- **Summary**: Evaluate a SelectorAst in ascending id order against an EditMesh.

### evenOddFill

- **Kind**: `function`
- **Signature**: `(segments: readonly Segment2[]) => Result<Point2[], ModelingError>`
- **Summary**: Even-odd fill of a set of closed outlines given as unordered segments, as counter-clockwise triangles (flattened `[a, b, c, ...]`).

### evenOddHatch

- **Kind**: `function`
- **Signature**: `(segments: readonly Segment2[], spacing: number, angle: number) => Result<Segment2[], ModelingError>`
- **Summary**: Hatch lines (`spacing` apart, at `angle` degrees) clipped to the even-odd interior.

### ExplodedPart

- **Kind**: `interface`
- **Signature**: `interface ExplodedPart { name; faces; centroid; offset; authored; order }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `faces` | yes | `number` |
| `centroid` | yes | `Tuple3` |
| `offset` | yes | `Tuple3` |
| `authored` | yes | `boolean` |
| `order` | yes | `number` |

### explodeDrawing

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, d: Drawing) => Result<Drawing, ModelingError>`
- **Summary**: Fill every explode view of the drawing from the mesh: per part, its front-facing outline (painted back to front) and sharp creases, a numbered balloon, and one bill of materials.

### ExplodeGrouping

- **Kind**: `type`
- **Signature**: `type ExplodeGrouping = 'tag' | 'label' | 'material' | 'island'`
- **Summary**: How faces group into explode parts.

### explodeMesh

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options: ExplodeOptions) => Result<{ readonly mesh: EditMesh; readonly parts: readonly ExplodedPart[]; }, ModelingError>`
- **Summary**: Copy the mesh with every part moved along its direction: authored directions win, others point from the area-weighted subject center to the part center.

### ExplodeOptions

- **Kind**: `interface`
- **Signature**: `interface ExplodeOptions { by; distance; directions?; order? }`

| Member | Required | Type |
|---|---|---|
| `by` | yes | `ExplodeGrouping` |
| `distance` | yes | `number` |
| `directions` | no | `Readonly<Record<string, readonly [number, number, number]>>` |
| `order` | no | `readonly (readonly string[])[]` |

### ExplodeView

- **Kind**: `interface`
- **Signature**: `interface ExplodeView { id; of; explode }`
- **Summary**: The parent view's plane with its parts moved apart by `explodeDrawing`: the view's items are derived (outlines painted back to front, balloons, bill of materials) and it holds no hidden-line removal.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `of` | yes | `string` |
| `explode` | yes | `ExplodeOptions` |

### exportMesh

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options?: ExportOptions) => Result<ExportResult, ModelingError>`
- **Summary**: Export a compacted mesh to an immutable MeshAsset.

### ExportOptions

- **Kind**: `interface`
- **Signature**: `interface ExportOptions { normals?; checkTopology?; surface?; surfaces?; domain? }`

| Member | Required | Type |
|---|---|---|
| `normals` | no | `NormalMode` |
| `checkTopology` | no | `boolean` |
| `surface` | no | `SurfaceContract` |
| `surfaces` | no | `readonly { readonly name: string; readonly surface: NurbsSurface }[]` |
| `domain` | no | `CornerChannelName` |

### exportPbrTextureAssets

- **Kind**: `function`
- **Signature**: `(surface: RustPbrSurface, options?: { readonly heightNormalStrength?: number; readonly mips?: boolean; readonly dispose?: boolean; }) => Result<PbrTextureAssets, ModelingError>`
- **Summary**: Export a `RustPbrSurface` stack directly into `TextureAsset`s packed with canonical `mipChain` filtering (`srgb` albedo/emissive, unit-renormalized `normal`, linear `orm`).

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
- **Signature**: `interface ExportSidecar { vertexCorner; triangleFace; triangleEdge; faceLabel; faceRole; faceFlags; faceTags; tagWords, … (+4) }`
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

### ExportTopology

- **Kind**: `interface`
- **Signature**: `interface ExportTopology { freeEdges; nonManifoldEdges; components }`
- **Summary**: Edge and shell counts of a mesh after welding positions at distance 0.

| Member | Required | Type |
|---|---|---|
| `freeEdges` | yes | `number` |
| `nonManifoldEdges` | yes | `number` |
| `components` | yes | `number` |

### ExtendOptions

- **Kind**: `interface`
- **Signature**: `interface ExtendOptions { continuity? }`

| Member | Required | Type |
|---|---|---|
| `continuity` | no | `'G1' \| 'G2'` |

### ExtrudeContourOptions

- **Kind**: `interface`
- **Signature**: `interface ExtrudeContourOptions { depth; grow? }`

| Member | Required | Type |
|---|---|---|
| `depth` | yes | `readonly [number, number]` |
| `grow` | no | `number` |

### ExtrudePolygonOptions

- **Kind**: `interface`
- **Signature**: `interface ExtrudePolygonOptions { points; holes?; depth; steps? }`

| Member | Required | Type |
|---|---|---|
| `points` | yes | `readonly Point2[]` |
| `holes` | no | `readonly (readonly Point2[])[]` |
| `depth` | yes | `number` |
| `steps` | no | `number` |

### FACE_EDGE_ROUND

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Edge treatment (a bevel's round or chamfer, a surface blend band): not panel skin.

### FACE_FLOAT

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: A floating detail shell: booleans carry it untouched, the bake reads it as a floater.

### FACE_MIRRORED

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Face flags.

### FACE_SURFACE_TRIM

- **Kind**: `const`
- **Signature**: `32`
- **Summary**: A cell `m.surface` cut along a trim loop.

### faceAspect

- **Kind**: `function`
- **Signature**: `(points: readonly Tuple3[], normal: Tuple3) => number`
- **Summary**: Aspect ratio of a face: the ratio of the principal extents of its corners in its plane.

### FacePick

- **Kind**: `interface`
- **Signature**: `interface FacePick { faces?; rays?; boxes? }`
- **Summary**: Element picks of a human: face ids, rays (clicks) and box selects; the result is their union.

| Member | Required | Type |
|---|---|---|
| `faces` | no | `readonly number[]` |
| `rays` | no | `readonly PickRay[]` |
| `boxes` | no | `readonly PickBox[]` |

### FaceProvenance

- **Kind**: `interface`
- **Signature**: `interface FaceProvenance { operand; face; triangle }`
- **Summary**: Per output face (in the output's FXEM face order): the input operand, the face of that operand's FXEM and the triangle of the face's canonical triangulation (`jobTriangles`) the output face lies in.

| Member | Required | Type |
|---|---|---|
| `operand` | yes | `Uint8Array` |
| `face` | yes | `Int32Array` |
| `triangle` | yes | `Int32Array` |

### faceSel

- **Kind**: `const`
- **Signature**: `{ all(): FaceSelector; tag(name: string): FaceSelector; createdBy(label: string, role?: string): FaceSelector; material(slot: string): FaceSelector; mirrored(): FaceSelector; role(role: PartRole): Fa…`
- **Summary**: Face selector constructors and modifiers.

### FaceSelector

- **Kind**: `type`
- **Signature**: `type FaceSelector = Selector<'face'>`

### FairnessOptions

- **Kind**: `interface`
- **Signature**: `interface FairnessOptions { samples?; maxInflections?; spike?; maxCurvatureRate?; maxRateRatio? }`

| Member | Required | Type |
|---|---|---|
| `samples` | no | `number` |
| `maxInflections` | no | `number` |
| `spike` | no | `number` |
| `maxCurvatureRate` | no | `number` |
| `maxRateRatio` | no | `number` |

### FairSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface FairSurfaceOptions { fair; keep? }`

| Member | Required | Type |
|---|---|---|
| `fair` | yes | `{ readonly stretch?: number; readonly bend?: number; readonly rate?: number }` |
| `keep` | no | `'boundary' \| 'none'` |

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

### FeatureLoop

- **Kind**: `interface`
- **Signature**: `interface FeatureLoop { name; length; coverage; edges; chains; gaps; pass }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `length` | yes | `number` |
| `coverage` | yes | `number` |
| `edges` | yes | `number` |
| `chains` | yes | `number` |
| `gaps` | yes | `readonly { readonly range: readonly [number, number]; readonly point: Tuple3 }[]` |
| `pass` | yes | `boolean` |

### FILL_WORK_LIMIT

- **Kind**: `const`
- **Signature**: `4000000`
- **Summary**: Work bound of the scanline fill (slabs x crossing segments).

### FillBoundary

- **Kind**: `type`
- **Signature**: `type FillBoundary = | { readonly surface: NurbsSurface; readonly side: PatchSide; readonly range?: readonly [number, number]; } | { readonly curve: NurbsCurve }`
- **Summary**: N-sided hole filling by the midpoint scheme, solved as one plate: the center O sits on the boundary's normal, n quads [O, e(k-1), c(k), e(k)] join the side midpoints e and hole corners c, and all quad

### FillResidual

- **Kind**: `interface`
- **Signature**: `interface FillResidual { edge; index }`
- **Summary**: Residual of one outer side (against its neighbours) or spoke (between two quads).

| Member | Required | Type |
|---|---|---|
| `edge` | yes | `'side' \| 'spoke'` |
| `index` | yes | `number` |

### FinishOptions

- **Kind**: `interface`
- **Signature**: `interface FinishOptions { key }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |

### FIT_CLASSES

- **Kind**: `const`
- **Signature**: `readonly FitClass[]`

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

### FitClass

- **Kind**: `type`
- **Signature**: `type FitClass = 'H7/h6' | 'H7/g6' | 'H8/f7' | 'H11/c11'`
- **Summary**: ISO 286 clearance fits, hole basis: locating, sliding, precision running, loose running.

### fitSegments

- **Kind**: `function`
- **Signature**: `(r: number, g: number, min?: number) => number`
- **Summary**: The fewest segments (a multiple of 4, at least `min`) for which a pin of flat radius `r` turned against its bore loses at most half the radial gap `g`: its vertices stand `r (1 / cos(pi / n) - 1)` bey

### FitSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface FitSurfaceOptions { degree?; net; maxError?; maxNet?; fair?; boundaries?; parametrization?; parameters? }`
- **Summary**: Least-squares surface fitting with variational fairing terms: a grid of points is approximated by a control net much smaller than the grid, optionally with fixed boundary curves, and the net can grow 

| Member | Required | Type |
|---|---|---|
| `degree` | no | `readonly [number, number]` |
| `net` | yes | `readonly [number, number] \| 'auto'` |
| `maxError` | no | `number` |
| `maxNet` | no | `readonly [number, number]` |
| `fair` | no | `{ readonly stretch?: number; readonly bend?: number; readonly rate?: number }` |
| `boundaries` | no | `Partial<Readonly<Record<PatchSide, NurbsCurve>>>` |
| `parametrization` | no | `Parametrization` |
| `parameters` | no | `{ readonly u: readonly number[]; readonly v: readonly number[] }` |

### FitSurfaceResult

- **Kind**: `interface`
- **Signature**: `interface FitSurfaceResult { surface; rms; max; at; net; converged }`

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `NurbsSurface` |
| `rms` | yes | `number` |
| `max` | yes | `number` |
| `at` | yes | `{ readonly i: number; readonly j: number; readonly point: Tuple3 }` |
| `net` | yes | `readonly [number, number]` |
| `converged` | yes | `boolean` |

### flagSharpness

- **Kind**: `function`
- **Signature**: `(flags: number, fallback?: number) => number`
- **Summary**: The sharpness a flag byte stores (`fallback` for a flagged edge with no level, 0 for a smooth edge).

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

### FontErrorReason

- **Kind**: `type`
- **Signature**: `type FontErrorReason = | 'not-sfnt' | 'collection' | 'cff-outlines' | 'variable-font' | 'point-matching-composite' | 'missing-vertical-metrics' | 'truncated' | 'missing-table' | 'malformed-table' | '…`
- **Summary**: Real TrueType outlines for modeling text, backed by `@forgeax/modeling-kernel`.

### fontRegion

- **Kind**: `function`
- **Signature**: `(font: TrueTypeFont, text: string, options?: FontRegionOptions) => Result<FontRegionResult, ModelingError>`
- **Summary**: Lays out text with a parsed TrueType face into closed region shapes (outer loops CCW, holes CW).

### FontRegionOptions

- **Kind**: `interface`
- **Signature**: `interface FontRegionOptions { size?; direction?; tracking?; lineSpacing?; align?; tolerance? }`

| Member | Required | Type |
|---|---|---|
| `size` | no | `number` |
| `direction` | no | `'horizontal' \| 'vertical'` |
| `tracking` | no | `number` |
| `lineSpacing` | no | `number` |
| `align` | no | `'start' \| 'center'` |
| `tolerance` | no | `number` |

### FontRegionResult

- **Kind**: `interface`
- **Signature**: `interface FontRegionResult { region; missing }`

| Member | Required | Type |
|---|---|---|
| `region` | yes | `Region2` |
| `missing` | yes | `readonly string[]` |

### FormingCode

- **Kind**: `type`
- **Signature**: `type FormingCode = | 'bend-radius-below-minimum' | 'flange-too-short' | 'hole-near-bend' | 'springback-large'`
- **Summary**: Sheet-forming warning codes.

### FormingReport

- **Kind**: `interface`
- **Signature**: `interface FormingReport { pass; material; bends; issues }`
- **Summary**: Sheet-forming calculations and warnings.

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `material` | yes | `string` |
| `bends` | yes | `readonly BendForming[]` |
| `issues` | yes | `readonly Issue<FormingCode>[]` |

### fractalNoise

- **Kind**: `function`
- **Signature**: `(u: number, v: number, period: number, octaves: number, seed?: number) => number`
- **Summary**: Sum of octaves of value noise, normalized to [0, 1].

### FrameMode

- **Kind**: `type`
- **Signature**: `type FrameMode = 'rmf' | 'up'`

### FromPatchOptions

- **Kind**: `interface`
- **Signature**: `interface FromPatchOptions { mode; zone?; period? }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `PatchUvMode` |
| `zone` | no | `readonly [number, number]` |
| `period` | no | `number` |

### fromPlane

- **Kind**: `function`
- **Signature**: `(frame: PlaneFrame, p: Point2, lift?: number) => Tuple3`

### fromView

- **Kind**: `function`
- **Signature**: `(view: OrthoView | ViewFrame, uv: Point2, w: number) => Tuple3`
- **Summary**: World point of view coordinates `(u, v)` at depth `w`.

### FXEM_VERSION

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: FXEM snapshot format version written into the header.

### GEAR_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly module: readonly [0.0005, 0.02]; readonly teeth: readonly [8, 150]; readonly widthModules: readonly [2, 30]; readonly pressureAngle: readonly [14.5, 25]; readonly webHoles: readonly [0, 12…`
- **Summary**: Declared ranges; `width` is given in modules here, `bore` is limited by the root circle.

### GearOptions

- **Kind**: `interface`
- **Signature**: `interface GearOptions { module; teeth; width; bore?; pressureAngle?; webHoles?; flankSegments?; chamfer?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `module` | yes | `number` |
| `teeth` | yes | `number` |
| `width` | yes | `number` |
| `bore` | no | `number` |
| `pressureAngle` | no | `number` |
| `webHoles` | no | `number` |
| `flankSegments` | no | `number` |
| `chamfer` | no | `number` |
| `hubLength` | no | `number` |
| `hubDiameter` | no | `number` |

### gearOutline

- **Kind**: `function`
- **Signature**: `(module: number, teeth: number, pressureAngle: number, flankSegments: number) => Result<{ points: Point2[]; pitch: number; base: number; outer: number; root: number; tipLand: number; }, ModelingError>`
- **Summary**: Involute spur gear outline (counter-clockwise): standard addendum m and dedendum 1.25 m, radial flanks below the base circle, flat tip and root arcs.

### generateBrick

- **Kind**: `value`
- **Signature**: `any`

### generateBrushed

- **Kind**: `value`
- **Signature**: `any`

### generatePerlinFbm

- **Kind**: `value`
- **Signature**: `any`

### generateWood

- **Kind**: `value`
- **Signature**: `any`

### generateWorley

- **Kind**: `value`
- **Signature**: `any`

### Generations

- **Kind**: `interface`
- **Signature**: `interface Generations { vertices; faces; replaceEpoch }`
- **Summary**: Slot allocation counts of a mesh at one point in time, for the monotonic check.

| Member | Required | Type |
|---|---|---|
| `vertices` | yes | `Uint32Array` |
| `faces` | yes | `Uint32Array` |
| `replaceEpoch` | yes | `number` |

### generationsOf

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh) => Generations`

### GlassOptions

- **Kind**: `interface`
- **Signature**: `interface GlassOptions { tint?; ior?; roughness?; thickness? }`

| Member | Required | Type |
|---|---|---|
| `tint` | no | `readonly [number, number, number]` |
| `ior` | no | `number` |
| `roughness` | no | `number` |
| `thickness` | no | `number` |

### GlyphInfo

- **Kind**: `interface`
- **Signature**: `interface GlyphInfo { advance; verticalAdvance; verticalOrigin; bounds? }`

| Member | Required | Type |
|---|---|---|
| `advance` | yes | `number` |
| `verticalAdvance` | yes | `number` |
| `verticalOrigin` | yes | `number` |
| `bounds` | no | `readonly [number, number, number, number]` |

### GROMMET_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly holeDiameter: readonly [0.004, 0.06]; readonly panelThickness: readonly [0.0005, 0.01]; readonly boreHoleRatios: readonly [0, 1]; readonly flangeDiameterRatios: readonly [1.3, 3.5]; readon…`
- **Summary**: Rubber grommet hole, panel, flange and tessellation ranges (meters unless noted).

### GrommetOptions

- **Kind**: `interface`
- **Signature**: `interface GrommetOptions { holeDiameter; panelThickness; bore; flangeDiameter?; flangeThickness?; segments? }`
- **Summary**: Options for a rubber panel grommet or zero-bore blanking plug (meters).

| Member | Required | Type |
|---|---|---|
| `holeDiameter` | yes | `number` |
| `panelThickness` | yes | `number` |
| `bore` | yes | `number` |
| `flangeDiameter` | no | `number` |
| `flangeThickness` | no | `number` |
| `segments` | no | `number` |

### GrooveOptions

- **Kind**: `interface`
- **Signature**: `interface GrooveOptions { width; depth; profile?; band?; material? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `depth` | yes | `number` |
| `profile` | no | `'v' \| 'u'` |
| `band` | no | `number` |
| `material` | no | `string` |

### growOutline

- **Kind**: `function`
- **Signature**: `(points: readonly Point2[], distance: number) => Point2[]`
- **Summary**: Offset a counter-clockwise outline outward by `distance` (miter joins, each miter limited to 4x the distance).

### HandleRotation

- **Kind**: `interface`
- **Signature**: `interface HandleRotation { axis; angle; origin? }`
- **Summary**: A rotation about `axis` through `origin` (default: the handle's centroid).

| Member | Required | Type |
|---|---|---|
| `axis` | yes | `Tuple3` |
| `angle` | yes | `number` |
| `origin` | no | `Tuple3` |

### HardwareElement

- **Kind**: `type`
- **Signature**: `type HardwareElement = 'hinge' | 'ball' | 'slide'`
- **Summary**: The hardware family a joint kind gets: revolute and fixed `hinge`, spherical `ball`, prismatic `slide`.

### hash2

- **Kind**: `function`
- **Signature**: `(x: number, y: number, seed?: number) => number`
- **Summary**: Hash of an integer lattice point and seed to [0, 1).

### hatchSpacing

- **Kind**: `function`
- **Signature**: `(segments: readonly Segment2[]) => number`
- **Summary**: Hatch spacing of a section: one fortieth of its larger extent.

### HEX_BOLT_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly lengthDiameters: readonly [1.5, 20]; readonly segments: readonly [12, 48]; }`

### HexBoltOptions

- **Kind**: `interface`
- **Signature**: `interface HexBoltOptions { size; length; thread?; segments?; threadGeometry? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `MetricSize` |
| `length` | yes | `number` |
| `thread` | no | `number` |
| `segments` | no | `number` |
| `threadGeometry` | no | `ThreadGeometry` |

### HexNutOptions

- **Kind**: `interface`
- **Signature**: `interface HexNutOptions { size; segments? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `MetricSize` |
| `segments` | no | `number` |

### HighlightLine

- **Kind**: `interface`
- **Signature**: `interface HighlightLine { curve; level; patches }`

| Member | Required | Type |
|---|---|---|
| `curve` | yes | `NurbsCurve` |
| `level` | yes | `number` |
| `patches` | yes | `readonly number[]` |

### highlightLines

- **Kind**: `function`
- **Signature**: `(surfaces: readonly NurbsSurface[], options: HighlightOptions) => Result<{ readonly lines: readonly HighlightLine[]; }, ModelingError>`
- **Summary**: Extract the highlight lines of `surfaces` as fitted curves (see `HighlightOptions`).

### HighlightOptions

- **Kind**: `type`
- **Signature**: `type HighlightOptions = ( | ({ readonly field: 'reflection' } & ZebraOptions) | { readonly field: 'isophote'; readonly direction: Tuple3; readonly step: number; } | { readonly field: 'section'; reado…`
- **Summary**: Which highlight lines to extract.

### HINGE_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly length: readonly [0.02, 1]; readonly leafWidthLengths: readonly [0.25, 1]; readonly thicknessLengths: readonly [0.01, 0.05]; readonly pinLengths: readonly [0.02, 0.12]; readonly knuckles: …`
- **Summary**: Declared ranges; leaf sizes and the pin scale with the length.

### HingeOptions

- **Kind**: `interface`
- **Signature**: `interface HingeOptions { length; leafWidth; thickness; pin; knuckles?; holes?; openAngle?; pinOverhang?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `length` | yes | `number` |
| `leafWidth` | yes | `number` |
| `thickness` | yes | `number` |
| `pin` | yes | `number` |
| `knuckles` | no | `number` |
| `holes` | no | `number` |
| `openAngle` | no | `number` |
| `pinOverhang` | no | `number` |
| `segments` | no | `number` |

### HitRule

- **Kind**: `type`
- **Signature**: `type HitRule = 'all' | 'centroid' | 'any'`
- **Summary**: Which face vertices decide a geometric predicate.

### HLR_CREASE_ANGLE

- **Kind**: `const`
- **Signature**: `30`
- **Summary**: Turning angle (degrees) from which an edge between two faces is a crease.

### HLR_WORK_LIMIT

- **Kind**: `const`
- **Signature**: `20000000`
- **Summary**: Work bound of one hidden-line pass: grid cells visited plus edge-triangle tests.

### HoleCutOptions

- **Kind**: `type`
- **Signature**: `type HoleCutOptions = HoleShape & { readonly depth: number | 'through'; readonly centers: readonly Point2[]; readonly label?: string; readonly tag?: string; readonly material?: string; } & ( | { read…`

### HoleKind

- **Kind**: `type`
- **Signature**: `type HoleKind = 'simple' | 'counterbore' | 'countersink' | 'tapped'`

### HoleOptions

- **Kind**: `interface`
- **Signature**: `interface HoleOptions { diameter; depth; chamfer?; margin?; material? }`

| Member | Required | Type |
|---|---|---|
| `diameter` | yes | `number` |
| `depth` | yes | `number` |
| `chamfer` | no | `number` |
| `margin` | no | `number` |
| `material` | no | `string` |

### HYDRAULIC_CYLINDER_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly bore: readonly [0.01, 0.3]; readonly rodBores: readonly [0.3, 0.7]; readonly strokeBores: readonly [1, 20]; readonly extension: readonly [0, 1]; readonly segments: readonly [12, 64]; }`
- **Summary**: Declared ranges; `rod` and `stroke` are given as multiples of the bore.

### HydraulicCylinderOptions

- **Kind**: `interface`
- **Signature**: `interface HydraulicCylinderOptions { bore; rod; stroke; extension?; pin?; segments? }`

| Member | Required | Type |
|---|---|---|
| `bore` | yes | `number` |
| `rod` | yes | `number` |
| `stroke` | yes | `number` |
| `extension` | no | `number` |
| `pin` | no | `number` |
| `segments` | no | `number` |

### idMap

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options?: IdMapOptions) => Result<IdMap, ModelingError>`
- **Summary**: Group ID map (Painter polygroup ID precedent): the UV layout of `channel` painted with one flat color per bake group (`<prefix><id>` tag, groups in id order), transparent outside every island and for 

### IdMap

- **Kind**: `interface`
- **Signature**: `interface IdMap { texture; groups }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `TextureAsset` |
| `groups` | yes | `readonly IdMapGroup[]` |

### IdMapGroup

- **Kind**: `interface`
- **Signature**: `interface IdMapGroup { id; color; faces }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `color` | yes | `readonly [number, number, number]` |
| `faces` | yes | `number` |

### IdMapOptions

- **Kind**: `interface`
- **Signature**: `interface IdMapOptions { prefix?; channel?; size? }`

| Member | Required | Type |
|---|---|---|
| `prefix` | no | `string` |
| `channel` | no | `CornerChannelName` |
| `size` | no | `number` |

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

### InterpolateOptions

- **Kind**: `interface`
- **Signature**: `interface InterpolateOptions { degree?; parametrization?; parameters? }`

| Member | Required | Type |
|---|---|---|
| `degree` | no | `number` |
| `parametrization` | no | `Parametrization` |
| `parameters` | no | `readonly number[]` |

### InvariantCode

- **Kind**: `type`
- **Signature**: `type InvariantCode = | 'twin' | 'face-loop' | 'edge-index' | 'dead-reference' | 'free-list' | 'corner-storage' | 'generation'`
- **Summary**: Kernel invariant families checked by `debugValidate` (design 15).

### InvariantError

- **Kind**: `class`
- **Signature**: `class InvariantError`
- **Summary**: Thrown only while `checkInvariants(true)`: an operation broke a kernel invariant.

### InvariantViolation

- **Kind**: `interface`
- **Signature**: `interface InvariantViolation { code; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `InvariantCode` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### isoFit

- **Kind**: `function`
- **Signature**: `(d: number, fit: FitClass) => Result<IsoFit, ModelingError>`
- **Summary**: The ISO 286 limits of `fit` at nominal diameter `d` (meters, 1 mm to 180 mm).

### IsoFit

- **Kind**: `interface`
- **Signature**: `interface IsoFit { fit; nominal; hole; shaft; clearance; holeMid; shaftMid; clearanceMid }`
- **Summary**: One ISO 286 fit at a nominal size, in meters: diameters as [min, max], clearance diametral.

| Member | Required | Type |
|---|---|---|
| `fit` | yes | `FitClass` |
| `nominal` | yes | `number` |
| `hole` | yes | `readonly [number, number]` |
| `shaft` | yes | `readonly [number, number]` |
| `clearance` | yes | `readonly [number, number]` |
| `holeMid` | yes | `number` |
| `shaftMid` | yes | `number` |
| `clearanceMid` | yes | `number` |

### isoparm

- **Kind**: `function`
- **Signature**: `(s: NurbsSurface, along: "u" | "v", f: number) => NurbsCurve`
- **Summary**: The exact isoparm of `s` at normalized `f` across direction `along` ('u' runs along u, v fixed).

### isOrthoView

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is OrthoView`

### isPureSelectorAst

- **Kind**: `function`
- **Signature**: `(ast: SelectorAst) => boolean`
- **Summary**: Whether an AST contains only serializable built-in nodes (no custom JS closures).

### Issue

- **Kind**: `interface`
- **Signature**: `interface Issue { code; severity; detail }`
- **Summary**: One finding of a check report (validate, edge flow, surface quality, layout, pose, motion): its code from the report's closed union, its severity and the measured facts.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `C` |
| `severity` | yes | `Severity` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### jaccard

- **Kind**: `function`
- **Signature**: `(a: Iterable<number>, b: Iterable<number>) => number`
- **Summary**: Jaccard index of two id sets; two empty sets are equal (1).

### jobTriangles

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh) => (number[][] | undefined)[]`
- **Summary**: Canonical triangulation of every face of a decoded FXEM mesh, as triples of half-edges: the same ear-clipping rule export uses, from each face's first (canonical) corner.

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

### jointTreeOfPaths

- **Kind**: `function`
- **Signature**: `(jointPaths: readonly string[]) => SkinLodSkeleton`
- **Summary**: Names and parents of a `SkinAsset.jointPaths` list (a path whose parent path is absent is a root).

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

### JUZHE_ROOF_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly run: readonly [0.2, 6]; readonly spans: readonly [1, 8]; readonly length: readonly [0.2, 30]; }`
- **Summary**: Declared ranges of the numeric options; `kind` is a closed union checked on entry.

### JuzheKind

- **Kind**: `type`
- **Signature**: `type JuzheKind = 'pavilion' | 'hall'`

### JuzhePurlin

- **Kind**: `interface`
- **Signature**: `interface JuzhePurlin { run; height }`

| Member | Required | Type |
|---|---|---|
| `run` | yes | `number` |
| `height` | yes | `number` |

### juzhePurlins

- **Kind**: `function`
- **Signature**: `(ridgeHeight: number, run: number, spans: number) => JuzhePurlin[]`
- **Summary**: Purlin points of a juzhe roof with `spans` equal horizontal runs, from the ridge (run 0) to the eave (run `run`, height 0).

### juzheRoof

- **Kind**: `function`
- **Signature**: `(options?: JuzheRoofOptions) => Result<RecipePart, ModelingError>`
- **Summary**: A straight-ridged juzhe roof: a prism over the purlin polyline, extruded along the ridge.

### JuzheRoofOptions

- **Kind**: `interface`
- **Signature**: `interface JuzheRoofOptions { kind?; run?; spans?; length? }`

| Member | Required | Type |
|---|---|---|
| `kind` | no | `JuzheKind` |
| `run` | no | `number` |
| `spans` | no | `number` |
| `length` | no | `number` |

### kernelErrorToModelingError

- **Kind**: `function`
- **Signature**: `(error: KernelError) => ModelingError`

### KernelPolicy

- **Kind**: `type`
- **Signature**: `type KernelPolicy = 'auto' | 'rust' | 'ts'`
- **Summary**: Execution backend policy shared by modeling sessions and operators.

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

### KnurlOptions

- **Kind**: `interface`
- **Signature**: `interface KnurlOptions { pitch; depth; angle?; rows?; material? }`

| Member | Required | Type |
|---|---|---|
| `pitch` | yes | `number` |
| `depth` | yes | `number` |
| `angle` | no | `number` |
| `rows` | no | `number` |
| `material` | no | `string` |

### LATTICE_PATTERN_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly width: readonly [0.1, 3]; readonly height: readonly [0.1, 3]; readonly thickness: readonly [0.005, 0.2]; readonly cell: readonly [0.03, 1]; readonly bar: readonly [0.003, 0.1]; readonly bo…`
- **Summary**: Declared ranges.

### LATTICE_PATTERNS

- **Kind**: `const`
- **Signature**: `readonly ["bubujin", "guibeijin", "binglie", "huiwen"]`

### LatticeOptions

- **Kind**: `interface`
- **Signature**: `interface LatticeOptions { resolution; bounds?; offsets }`

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `readonly [number, number, number]` |
| `bounds` | no | `DeformBounds` |
| `offsets` | yes | `readonly { readonly index: readonly [number, number, number]; readonly offset: Tuple3; }[]` |

### latticePattern

- **Kind**: `function`
- **Signature**: `(options?: LatticePatternOptions) => Result<RecipePart, ModelingError>`
- **Summary**: A rectangular panel pierced by one lattice pattern, extruded along +Z from z = 0.

### LatticePattern

- **Kind**: `type`
- **Signature**: `type LatticePattern = (typeof LATTICE_PATTERNS)[number]`

### LatticePatternOptions

- **Kind**: `interface`
- **Signature**: `interface LatticePatternOptions { pattern?; width?; height?; thickness?; cell?; bar?; border?; seed? }`

| Member | Required | Type |
|---|---|---|
| `pattern` | no | `LatticePattern` |
| `width` | no | `number` |
| `height` | no | `number` |
| `thickness` | no | `number` |
| `cell` | no | `number` |
| `bar` | no | `number` |
| `border` | no | `number` |
| `seed` | no | `number` |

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

### LayoutCheckOptions

- **Kind**: `interface`
- **Signature**: `interface LayoutCheckOptions { position?; angle?; curvature?; transitionCurvature?; rate?; featureTolerance?; fitTolerance?; highlight?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `position` | no | `number` |
| `angle` | no | `number` |
| `curvature` | no | `number` |
| `transitionCurvature` | no | `number` |
| `rate` | no | `number` |
| `featureTolerance` | no | `number` |
| `fitTolerance` | no | `number` |
| `highlight` | no | `{ readonly parallel?: number; readonly across?: number }` |
| `cornerAngle` | no | `number` |
| `shortSide` | no | `number` |

### LayoutCode

- **Kind**: `type`
- **Signature**: `type LayoutCode = | 'layout-unbuilt' | 'layout-fit' | 'layout-rows' | 'layout-net' | 'layout-degree' | 'layout-feature-unplaced' | 'layout-continuity' | 'layout-highlight' | 'layout-degenerate-corner'`

### LayoutEdge

- **Kind**: `interface`
- **Signature**: `interface LayoutEdge { a; sideA; b; sideB; continuity; partial }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `string` |
| `sideA` | yes | `PatchSide` |
| `b` | yes | `string` |
| `sideB` | yes | `PatchSide` |
| `continuity` | yes | `MatchLevel` |
| `partial` | yes | `boolean` |

### LayoutFit

- **Kind**: `interface`
- **Signature**: `interface LayoutFit { rms; max; converged; maxError? }`
- **Summary**: How a fitted layout patch matches its points.

| Member | Required | Type |
|---|---|---|
| `rms` | yes | `number` |
| `max` | yes | `number` |
| `converged` | yes | `boolean` |
| `maxError` | no | `number` |

### LayoutPatch

- **Kind**: `interface`
- **Signature**: `interface LayoutPatch { id; role; degree?; net?; panel?; surface?; fit?; sides? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `role` | yes | `PatchRole` |
| `degree` | no | `readonly [number, number]` |
| `net` | no | `readonly [number, number]` |
| `panel` | no | `string` |
| `surface` | no | `NurbsSurface` |
| `fit` | no | `{ readonly points: readonly (readonly Tuple3[])[] } & Omit< FitSurfaceOptions, 'degree' \| 'net' >` |
| `sides` | no | `Partial<Readonly<Record<PatchSide, LayoutSide>>>` |

### LayoutSide

- **Kind**: `type`
- **Signature**: `type LayoutSide = | { readonly to: SideRef | readonly SideRef[]; readonly continuity: MatchLevel; readonly feature?: string; } | { readonly feature: string } | { readonly mirror: 'x' | 'y' | 'z'; rea…`

### LayoutState

- **Kind**: `interface`
- **Signature**: `interface LayoutState { built?; fits?; corners? }`
- **Summary**: What a built layout holds for its checks.

| Member | Required | Type |
|---|---|---|
| `built` | no | `ReadonlyMap<string, NurbsSurface>` |
| `fits` | no | `ReadonlyMap<string, LayoutFit>` |
| `corners` | no | `ReadonlyMap<string, readonly NurbsSurface[]>` |

### liftedFaceTriangles

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, faces: readonly number[], lift: number) => number[]`
- **Summary**: Triangle-list positions of the faces, lifted `lift` meters along each face normal so an overlay drawn over the mesh wins the depth test (selection highlights).

### LightmapOptions

- **Kind**: `interface`
- **Signature**: `interface LightmapOptions { resolution; padding?; from?; pack?; domain? }`

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `number` |
| `padding` | no | `PackOptions['padding']` |
| `from` | no | `'uv0'` |
| `pack` | no | `Pick<PackOptions, 'method' \| 'rotate' \| 'snap'>` |
| `domain` | no | `'copyTo-uv2'` |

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

### LodTopology

- **Kind**: `interface`
- **Signature**: `interface LodTopology { lod; freeChains; nonManifoldEdges; boundarySetEqualsLod0 }`

| Member | Required | Type |
|---|---|---|
| `lod` | yes | `number` |
| `freeChains` | yes | `number` |
| `nonManifoldEdges` | yes | `number` |
| `boundarySetEqualsLod0` | yes | `boolean` |

### lodTopologyReport

- **Kind**: `function`
- **Signature**: `(lods: readonly MeshAsset[]) => LodTopology[]`
- **Summary**: Topology of each LOD after welding bitwise-equal positions, so seams that only split vertices (normals, UVs, sections) stay closed.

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

### LoftSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface LoftSurfaceOptions { degree?; parametrization?; parameters? }`

| Member | Required | Type |
|---|---|---|
| `degree` | no | `number` |
| `parametrization` | no | `Parametrization` |
| `parameters` | no | `readonly number[]` |

### lookFrame

- **Kind**: `function`
- **Signature**: `(toward: Tuple3, up?: Tuple3) => ViewFrame | undefined`
- **Summary**: The right-handed frame of a viewer standing on the `toward` side of the subject, its image up as close to `up` (default +Y) as the direction allows; undefined when `toward` is zero, not finite or para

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

### LowpolyIssueCode

- **Kind**: `type`
- **Signature**: `type LowpolyIssueCode = | 'not-closed' | 'deviation' | 'silhouette' | 'quad-ratio' | 'valence' | 'planarity' | 'over-budget'`

### LowpolyLost

- **Kind**: `interface`
- **Signature**: `interface LowpolyLost { labels; materials; corners; roles; seams; bySource }`
- **Summary**: What the voxel union rebuilt away, as a net count (input minus rebuilt output).

| Member | Required | Type |
|---|---|---|
| `labels` | yes | `Readonly<Record<string, number>>` |
| `materials` | yes | `Readonly<Record<string, number>>` |
| `corners` | yes | `Readonly<Record<string, number>>` |
| `roles` | yes | `Readonly<Record<string, number>>` |
| `seams` | yes | `number` |
| `bySource` | yes | `Readonly< Record< string, { readonly labels: number; readonly materials: number; readonly corners: …` |

### LowpolyOptions

- **Kind**: `interface`
- **Signature**: `interface LowpolyOptions { union?; targetFaces; hardAngle?; silhouette?; slivers?; quads?; uv?; tags?, … (+1) }`
- **Summary**: `m.lowpoly`: one unioned, simplified, mostly-quad shell per rigid part set.

| Member | Required | Type |
|---|---|---|
| `union` | no | `{ readonly mode?: 'auto' \| 'exact' \| 'voxel'; readonly voxelSize?: number }` |
| `targetFaces` | yes | `number` |
| `hardAngle` | no | `number` |
| `silhouette` | no | `{ readonly views: readonly PerspectiveView[]; readonly weight?: number; }` |
| `slivers` | no | `number` |
| `quads` | no | `QuadOptions \| false` |
| `uv` | no | `Omit<AutoUvOptions, 'respectSharp'>` |
| `tags` | no | `{ readonly groupPrefix: string; readonly preserveGroups?: boolean }` |
| `roles` | no | `'form'` |

### LowpolySlivers

- **Kind**: `interface`
- **Signature**: `interface LowpolySlivers { width; found; removed; kept; maxMove; volumeChange }`
- **Summary**: What the sliver pass did: found before, removed, left, the largest move and the volume change.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `found` | yes | `number` |
| `removed` | yes | `number` |
| `kept` | yes | `number` |
| `maxMove` | yes | `number` |
| `volumeChange` | yes | `number` |

### LugOptions

- **Kind**: `interface`
- **Signature**: `interface LugOptions { d; fit?; segments? }`

| Member | Required | Type |
|---|---|---|
| `d` | yes | `number` |
| `fit` | no | `FitClass` |
| `segments` | no | `number` |

### LugShape

- **Kind**: `interface`
- **Signature**: `interface LugShape { e?; thickness?; length? }`
- **Summary**: Lug proportions (USAF stress manual §9): edge distance and plate thickness.

| Member | Required | Type |
|---|---|---|
| `e` | no | `number` |
| `thickness` | no | `number` |
| `length` | no | `number` |

### maskIoU

- **Kind**: `function`
- **Signature**: `(a: Uint8Array, b: Uint8Array) => Result<MaskIoU, ModelingError>`
- **Summary**: Intersection over union of two boolean masks of equal size; two empty masks score 1.

### MaskIoU

- **Kind**: `interface`
- **Signature**: `interface MaskIoU { iou; onlyA; onlyB }`
- **Summary**: Overlap of two equal-size boolean masks (nonzero = inside): IoU and the cells only one holds.

| Member | Required | Type |
|---|---|---|
| `iou` | yes | `number` |
| `onlyA` | yes | `number` |
| `onlyB` | yes | `number` |

### massProperties

- **Kind**: `function`
- **Signature**: `(source: { readonly editMesh: EditMesh; readonly poisoned?: ModelingError | undefined; }, options: { readonly density: number; readonly faces?: FaceSelector; }) => Result<MassProperties, ModelingErro…`
- **Summary**: Volume, mass, centre of mass and inertia (about the centre of mass) of a session's closed solid at uniform `density` (kg/m^3), or of the closed shells the `faces` select.

### MassProperties

- **Kind**: `interface`
- **Signature**: `interface MassProperties { volume; area; mass; centroid; inertia; shells }`
- **Summary**: Mass properties of a closed solid at uniform density.

| Member | Required | Type |
|---|---|---|
| `volume` | yes | `number` |
| `area` | yes | `number` |
| `mass` | yes | `number` |
| `centroid` | yes | `Tuple3` |
| `inertia` | yes | `readonly [Tuple3, Tuple3, Tuple3]` |
| `shells` | yes | `number` |

### MatchLevel

- **Kind**: `type`
- **Signature**: `type MatchLevel = Continuity`
- **Summary**: Boundary matching (G0 to G3 matching): move the control rows of patch `a` next to `sideA` so it meets `b`'s `sideB` with G0 to G3 continuity.

### MatchOptions

- **Kind**: `interface`
- **Signature**: `interface MatchOptions { level; modify?; lockPosition?; opposite?; influence?; samples?; scale? }`

| Member | Required | Type |
|---|---|---|
| `level` | yes | `MatchLevel` |
| `modify` | no | `'a' \| 'both'` |
| `lockPosition` | no | `boolean` |
| `opposite` | no | `MatchLevel \| 'none'` |
| `influence` | no | `number` |
| `samples` | no | `number` |
| `scale` | no | `'fit' \| 'ends'` |

### MatchResult

- **Kind**: `interface`
- **Signature**: `interface MatchResult { a; b; residual; rows }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `NurbsSurface` |
| `b` | yes | `NurbsSurface` |
| `residual` | yes | `EdgeResidual` |
| `rows` | yes | `number` |

### MATERIAL_ID_PALETTE

- **Kind**: `const`
- **Signature**: `readonly (readonly [number, number, number])[]`
- **Summary**: Material-id colors in slot order (linear RGB), cycled past the end.

### MaterialFinishOptions

- **Kind**: `interface`
- **Signature**: `interface MaterialFinishOptions { packageId; materials }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |
| `materials` | yes | `Readonly<Record<string, MaterialAsset \| string>>` |

### MAX_CHECKPOINTS

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Checkpoints retained per captured session.

### MAX_STEP_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Step snapshots retained per captured session, in FXEM bytes.

### meanCurvatures

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, vertices: readonly number[]) => Result<number[], ModelingError>`
- **Summary**: Mean curvature |H| of vertices (cotangent Laplacian over twice the lumped area of the surrounding triangles); used by smooth.implicit's report and its tests.

### measureEdge

- **Kind**: `function`
- **Signature**: `(a: NurbsSurface, sideA: PatchSide, b: NurbsSurface, sideB: PatchSide, samples?: number) => Result<EdgeResidual, ModelingError>`
- **Summary**: Measure the edge between `a`'s `sideA` and `b`'s `sideB`: each sample of `a`'s side is paired with the closest point of `b`'s side (no adjacency guess), and the worst gap, kink, curvature jump and cur

### measureSeamVisibility

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options?: SeamVisibilityOptions) => Result<SeamVisibilityReport, ModelingError>`
- **Summary**: Proxy for how well the UV seams are hidden: for each seam edge (interior edge whose two sides disagree on a corner value of the channel) the share of the viewpoints that face it and cannot see its mid

### measureShutLines

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options: ShutLineOptions, drawings?: readonly ResolvedDrawing[]) => Result<ShutLineReport, ModelingError>`

### measureUv

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, channel?: CornerChannelName) => Result<UvMeasurement, ModelingError>`
- **Summary**: Measure a UV channel using the Rust WASM kernel.

### MESH_JOB_COOK_KIND

- **Kind**: `const`
- **Signature**: `"modeling-mesh-job"`
- **Summary**: Pack custom-source kind and NativeCooker key of a deferred mesh job.

### MESH_QUALITY_LIMITS

- **Kind**: `const`
- **Signature**: `MeshQualityLimits`
- **Summary**: Thresholds.

### MeshDiff

- **Kind**: `interface`
- **Signature**: `interface MeshDiff { identical; counts; closed; volume; area; bounds; hausdorff; faces, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `identical` | yes | `boolean` |
| `counts` | yes | `{ readonly faces: Delta; readonly edges: Delta; readonly vertices: Delta; readonly triangles: Delta…` |
| `closed` | yes | `{ readonly a: boolean; readonly b: boolean }` |
| `volume` | yes | `Delta` |
| `area` | yes | `Delta` |
| `bounds` | yes | `{ readonly a: readonly number[]; readonly b: readonly number[]; readonly frame: readonly number[]; }` |
| `hausdorff` | yes | `{ readonly ab: number; readonly ba: number; readonly max: number; readonly sampled: boolean; }` |
| `faces` | yes | `{ readonly unchanged: number; readonly moved: number; readonly added: number; readonly removed: num…` |
| `provenance` | yes | `readonly ProvenanceDiff[]` |
| `tags` | yes | `readonly ({ readonly tag: string } & Delta)[]` |
| `materials` | yes | `readonly ({ readonly material: string } & Delta)[]` |
| `differences` | yes | `readonly MeshDifference[]` |
| `differencesTotal` | yes | `number` |

### MeshDifference

- **Kind**: `interface`
- **Signature**: `interface MeshDifference { reason; detail; elementA?; elementB? }`

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `MeshDiffReason` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |
| `elementA` | no | `DiffElement` |
| `elementB` | no | `DiffElement` |

### MeshDiffReason

- **Kind**: `type`
- **Signature**: `type MeshDiffReason = | 'count' | 'closed' | 'volume' | 'bounds' | 'group' | 'tag' | 'material' | 'face-added' | 'face-removed' | 'face-moved'`
- **Summary**: Why two mesh states differ; one entry per fact.

### MeshJob

- **Kind**: `interface`
- **Signature**: `interface MeshJob { name; fingerprint?; build; export? }`
- **Summary**: Heavy mesh programs as Pack cook sources (design 10.4): a session whose voxel, remesh or simplify work would crowd the 15 s Pack build runs in the `modeling-mesh-job` NativeCooker instead, and its exp

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `fingerprint` | no | `JsonValue` |
| `build` | yes | `(params: P) => Model` |
| `export` | no | `ExportOptions` |

### MeshJobCookInput

- **Kind**: `interface`
- **Signature**: `interface MeshJobCookInput { guid; source }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `source` | yes | `unknown` |

### MeshJobCookSource

- **Kind**: `interface`
- **Signature**: `interface MeshJobCookSource { version; job; key; params; set? }`
- **Summary**: The serialized source of one deferred job: JSON only, so every transport keeps it.

| Member | Required | Type |
|---|---|---|
| `version` | yes | `typeof SOURCE_VERSION` |
| `job` | yes | `string` |
| `key` | yes | `string` |
| `params` | yes | `Readonly<Record<string, number \| string \| boolean>>` |
| `set` | no | `{ readonly packageId: string; readonly output: string; readonly outputs: string }` |

### MeshJobExecutor

- **Kind**: `type`
- **Signature**: `type MeshJobExecutor = ( request: MeshJobRequest, context: { readonly cache?: ByteCache }, ) => Promise<MeshJobSetResult | undefined>`
- **Summary**: Runs a job build elsewhere, such as Worker threads (`meshJobWorkers` in `@forgeax/engine-modeling/tools`): the result must equal `buildMeshJobSet` of the same job and request.

### MeshJobFingerprint

- **Kind**: `type`
- **Signature**: `type JsonValue = | null | boolean | number | string | readonly JsonValue[] | { readonly [key: string]: JsonValue }`
- **Summary**: A JSON value: the form a job declares its non-textual inputs in.

### MeshJobRequest

- **Kind**: `interface`
- **Signature**: `interface MeshJobRequest { module; job; key; packageId; params; identity }`
- **Summary**: A rig or assets job build for an executor: plain data naming the job's module.

| Member | Required | Type |
|---|---|---|
| `module` | yes | `string` |
| `job` | yes | `string` |
| `key` | yes | `string` |
| `packageId` | yes | `string` |
| `params` | yes | `Readonly<Record<string, number \| string \| boolean>>` |
| `identity` | yes | `string` |

### MeshJobSetResult

- **Kind**: `type`
- **Signature**: `type MeshJobSetResult = Result< Readonly<Record<string, Asset>>, ModelingError | AssetsJobError >`
- **Summary**: Outputs of one rig or assets job build, or its first failure.

### meshJobSources

- **Kind**: `function`
- **Signature**: `<P extends object>(job: MeshJob<P>, options: { readonly key: string; readonly params: P; }) => Result<Readonly<Record<string, MeshAsset | PackCookSource>>, ModelingError>`
- **Summary**: Pack output `mesh/<key>` of `job` as a `modeling-mesh-job` PackCookSource: the build returns at once and the cooker runs the job outside the build timeout.

### meshQuality

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, faces: readonly number[], limits?: Partial<MeshQualityLimits>, flow?: readonly ResolvedFlowGuide[]) => Result<MeshQualityReport, ModelingError>`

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
| `limits` | yes | `MeshQualityLimits` |
| `failed` | yes | `readonly (keyof MeshQualityLimits)[]` |

### MeshSnapshotToken

- **Kind**: `interface`
- **Signature**: `interface MeshSnapshotToken { id }`
- **Summary**: Opaque handle to a point-in-time mesh snapshot owned by an EditMeshStore.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |

### meshViewEdges

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, frame: ViewFrame) => Point2[][]`
- **Summary**: Front-facing contour, boundary and sharp edges of the mesh in the frame's view coordinates (meters), chained into polylines.

### meshViewLines

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, view: OrthoView | ViewFrame, options: ViewLinesOptions) => Result<DrawnLine[], ModelingError>`
- **Summary**: Contour, crease and boundary edges of the mesh in an orthographic view, split exactly into visible and hidden runs and returned as `visible` / `hidden` polylines in view coordinates (meters), ready to

### meshVolume

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh) => number`
- **Summary**: Signed volume of a closed, consistently oriented mesh (outward normals give a positive value).

### MetalOptions

- **Kind**: `interface`
- **Signature**: `interface MetalOptions { finish; texture?; color?; direction?; placement?; key? }`

| Member | Required | Type |
|---|---|---|
| `finish` | yes | `'chrome' \| 'brushed' \| 'satin'` |
| `texture` | no | `TextureSink` |
| `color` | no | `Color` |
| `direction` | no | `number` |
| `placement` | no | `TexturePlacement` |
| `key` | no | `string` |

### metric

- **Kind**: `function`
- **Signature**: `(size: MetricSize) => { readonly d: number; readonly pitch: number; readonly s: number; readonly k: number; readonly m: number; }`
- **Summary**: Fastener sizes in meters.

### METRIC_SIZES

- **Kind**: `const`
- **Signature**: `{ readonly M3: { readonly s: 5.5; readonly k: 2; readonly m: 2.4; }; readonly M4: { readonly s: 7; readonly k: 2.8; readonly m: 3.2; }; readonly M5: { readonly s: 8; readonly k: 3.5; readonly m: 4.7;…`
- **Summary**: Hex head and nut dimensions (mm) by ISO metric coarse size; thread diameter and pitch come from `threads`.

### MetricSize

- **Kind**: `type`
- **Signature**: `type MetricSize = keyof typeof METRIC_SIZES`

### mipChain

- **Kind**: `function`
- **Signature**: `(texture: TextureAsset, options: MipChainOptions) => Result<MipChain, ModelingError>`
- **Summary**: The delivery mip chain of a baked or procedural texture, filtered in float from its level 0 by the same Rust filter as every packed TextureAsset: normals average the unit level-0 normals and renormali

### MipChain

- **Kind**: `interface`
- **Signature**: `interface MipChain { layout; width; height; levels; channels; colorSpace; policy }`

| Member | Required | Type |
|---|---|---|
| `layout` | yes | `DeliveryLayout` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `levels` | yes | `readonly Uint8Array[]` |
| `channels` | yes | `'rg' \| 'rgba'` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |
| `policy` | yes | `string` |

### MipChainOptions

- **Kind**: `interface`
- **Signature**: `interface MipChainOptions { layout; roughnessFromNormal?; alphaCutoff? }`

| Member | Required | Type |
|---|---|---|
| `layout` | yes | `DeliveryLayout` |
| `roughnessFromNormal` | no | `TextureAsset` |
| `alphaCutoff` | no | `number` |

### mipChainWithGpu

- **Kind**: `function`
- **Signature**: `(texture: TextureAsset, options: MipChainOptions, device: GPUDevice | WebGpuDeviceLike | undefined) => Promise<Result<MipChain, ModelingError>>`
- **Summary**: WebGPU Compute-accelerated delivery mip chain generator matching `mipChain()`.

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
- **Signature**: `class Model { checkpoint(), diagnostics(), analyticSource(), isExposedMeshDirty(), swapRustStore(), dispose(), retainRustSnapshot(), releaseRustSnapshot() }`
- **Summary**: Mutable modeling session that owns one editable mesh.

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

### MODELING_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<ModelingErrorCode, string>>`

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
- **Signature**: `interface ModelOptions { tolerance?; signal?; budget?; compute?; native?; exact?; backend?; rollbackOnInternal? }`

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `signal` | no | `{ readonly aborted: boolean }` |
| `budget` | no | `{ readonly faces?: number; readonly work?: number }` |
| `compute` | no | `ComputePolicy` |
| `native` | no | `ComputeBackend` |
| `exact` | no | `ExactStage` |
| `backend` | no | `KernelPolicy` |
| `rollbackOnInternal` | no | `boolean` |

### MotionCode

- **Kind**: `type`
- **Signature**: `type MotionCode = 'concurrent' | 'short-hold'`
- **Summary**: Readability of a motion: `concurrent` when fewer than 90 % of the frames move at most one main group, `short-hold` when a read point is not followed by a still hold.

### MotionReport

- **Kind**: `interface`
- **Signature**: `interface MotionReport { fps; frames; groups; concurrency; holds; readPoints; issues }`

| Member | Required | Type |
|---|---|---|
| `fps` | yes | `number` |
| `frames` | yes | `number` |
| `groups` | yes | `Readonly<Record<string, readonly (readonly [number, number])[]>>` |
| `concurrency` | yes | `number` |
| `holds` | yes | `readonly (readonly [number, number])[]` |
| `readPoints` | yes | `readonly { readonly phase: string; readonly at: number; readonly held: number; }[]` |
| `issues` | yes | `readonly Issue<MotionCode>[]` |

### MotionReportOptions

- **Kind**: `interface`
- **Signature**: `interface MotionReportOptions { groups; main?; duration; fps?; still?; readPoints?; hold? }`

| Member | Required | Type |
|---|---|---|
| `groups` | yes | `Readonly<Record<string, readonly string[]>>` |
| `main` | no | `readonly string[]` |
| `duration` | yes | `number` |
| `fps` | no | `number` |
| `still` | no | `number` |
| `readPoints` | no | `readonly { readonly phase: string; readonly at: number }[]` |
| `hold` | no | `number` |

### MountedJoint

- **Kind**: `interface`
- **Signature**: `interface MountedJoint { joint; element?; part; pieces; arms; standoffs; reach }`

| Member | Required | Type |
|---|---|---|
| `joint` | yes | `string` |
| `element` | no | `HardwareElement` |
| `part` | yes | `string` |
| `pieces` | yes | `number` |
| `arms` | yes | `number` |
| `standoffs` | yes | `number` |
| `reach` | yes | `number` |

### MountHardwareOptions

- **Kind**: `interface`
- **Signature**: `interface MountHardwareOptions { metal?; frame?; clearance?; seat?; size?; gap?; reach?; hardware?, … (+4) }`
- **Summary**: Settings of `rig.mountHardware` (defaults in brackets).

| Member | Required | Type |
|---|---|---|
| `metal` | no | `string` |
| `frame` | no | `string` |
| `clearance` | no | `number` |
| `seat` | no | `number` |
| `size` | no | `{ readonly fraction?: number; readonly min?: number; readonly max?: number }` |
| `gap` | no | `number` |
| `reach` | no | `number` |
| `hardware` | no | `(part: string) => boolean` |
| `roots` | no | `readonly string[]` |
| `within` | no | `{ readonly min: Tuple3; readonly max: Tuple3 }` |
| `poses` | no | `readonly Pose[]` |
| `limits` | no | `LimitMode` |

### MountHardwareReport

- **Kind**: `interface`
- **Signature**: `interface MountHardwareReport { status; joints; pieces; triangles; embedded; unroutable; error? }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'ok' \| 'failed' \| 'skipped'` |
| `joints` | yes | `readonly MountedJoint[]` |
| `pieces` | yes | `number` |
| `triangles` | yes | `number` |
| `embedded` | yes | `number` |
| `unroutable` | yes | `readonly UnroutableMount[]` |
| `error` | no | `ModelingError` |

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

### NearestPoint

- **Kind**: `interface`
- **Signature**: `interface NearestPoint { triangle; u; v; distanceSquared }`

| Member | Required | Type |
|---|---|---|
| `triangle` | yes | `number` |
| `u` | yes | `number` |
| `v` | yes | `number` |
| `distanceSquared` | yes | `number` |

### NetworkOptions

- **Kind**: `interface`
- **Signature**: `interface NetworkOptions { degree?; samples?; tolerance? }`

| Member | Required | Type |
|---|---|---|
| `degree` | no | `number` |
| `samples` | no | `number` |
| `tolerance` | no | `number` |

### NONE

- **Kind**: `const`
- **Signature**: `-1`
- **Summary**: Absent element reference in every topology array.

### normalFromHeight

- **Kind**: `function`
- **Signature**: `(width: number, height: number, heightAt: (x: number, y: number) => number, strength: number, options?: Pick<TextureOptions, "mips">) => Result<TextureAsset, ModelingError>`
- **Summary**: Tangent-space normal map (glTF convention: +X right, +Y toward increasing v) from a tileable height field in texels; `strength` scales the slope.

### NormalMode

- **Kind**: `type`
- **Signature**: `type NormalMode = NormalShading & { readonly split?: 'seams'; }`
- **Summary**: Export normal mode.

### normalTexture

- **Kind**: `function`
- **Signature**: `(width: number, height: number, normalAt: (x: number, y: number) => readonly [number, number, number], options?: Pick<TextureOptions, "mips">) => Result<TextureAsset, ModelingError>`
- **Summary**: Tangent-space normal map from unit normals per texel (each mip level renormalized).

### nurbs

- **Kind**: `const`
- **Signature**: `{ check: (curve: NurbsCurve) => Result<NurbsCurve, ModelingError>; checkSurface: (s: NurbsSurface) => Result<NurbsSurface, ModelingError>; point: (curve: NurbsCurve, t: number) => Tuple3; derivatives…`
- **Summary**: Builders and evaluators; everything here is pure.

### NurbsCurve

- **Kind**: `interface`
- **Signature**: `interface NurbsCurve { degree; points; weights?; knots }`
- **Summary**: NURBS curves and tensor-product surfaces (The NURBS Book, Piegl and Tiller): basis functions, rational points and derivatives, knot insertion and refinement, degree elevation, and construction by inte

| Member | Required | Type |
|---|---|---|
| `degree` | yes | `number` |
| `points` | yes | `readonly Tuple3[]` |
| `weights` | no | `readonly number[]` |
| `knots` | yes | `readonly number[]` |

### NurbsSurface

- **Kind**: `interface`
- **Signature**: `interface NurbsSurface { degreeU; degreeV; points; weights?; knotsU; knotsV }`
- **Summary**: Control net `points[i][j]`: i runs along u, j along v.

| Member | Required | Type |
|---|---|---|
| `degreeU` | yes | `number` |
| `degreeV` | yes | `number` |
| `points` | yes | `readonly (readonly Tuple3[])[]` |
| `weights` | no | `readonly (readonly number[])[]` |
| `knotsU` | yes | `readonly number[]` |
| `knotsV` | yes | `readonly number[]` |

### OffsetOptions

- **Kind**: `type`
- **Signature**: `type OffsetOptions = RegionOptions & Pick<RegionJobParams, 'join' | 'cap' | 'miterLimit' | 'arcTolerance'>`

### OffsetSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface OffsetSurfaceOptions { tolerance?; maxNet? }`
- **Summary**: Approximation controls for a free-form surface offset.

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `maxNet` | no | `readonly [number, number]` |

### OffsetSurfaceResult

- **Kind**: `interface`
- **Signature**: `interface OffsetSurfaceResult { surface; max; rms; net; converged; minRadius }`
- **Summary**: Fitted offset and independently measured geometric error.

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `NurbsSurface` |
| `max` | yes | `number` |
| `rms` | yes | `number` |
| `net` | yes | `readonly [number, number]` |
| `converged` | yes | `boolean` |
| `minRadius` | yes | `number` |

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

### ORTHO_VIEW_NAMES

- **Kind**: `const`
- **Signature**: `readonly OrthoView[]`

### ORTHO_VIEWS

- **Kind**: `const`
- **Signature**: `Readonly<Record<OrthoView, ViewFrame>>`
- **Summary**: Frames of the orthographic views; `model.render` orients its cameras with them.

### OrthoView

- **Kind**: `type`
- **Signature**: `type OrthoView = 'front' | 'back' | 'right' | 'left' | 'top' | 'bottom'`
- **Summary**: The six orthographic views of a drawing sheet (Y up, the subject's front faces +Z).

### outlineDeviation

- **Kind**: `function`
- **Signature**: `(samples: readonly Point2[], outline: readonly Point2[], closed?: boolean) => number`
- **Summary**: Largest distance from any sample to the outline (closed, default) or line (open).

### OutlineStampOptions

- **Kind**: `interface`
- **Signature**: `interface OutlineStampOptions { region; depth; margin?; edge?; samplesPerMeter?; material? }`

| Member | Required | Type |
|---|---|---|
| `region` | yes | `Region2` |
| `depth` | yes | `number` |
| `margin` | no | `number` |
| `edge` | no | `number` |
| `samplesPerMeter` | no | `number` |
| `material` | no | `string` |

### OVER_CENTER_LOCK_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly span: readonly [0.02, 2]; readonly overCentreSpans: readonly [0.005, 0.2]; readonly widthSpans: readonly [0.03, 0.3]; readonly thicknessSpans: readonly [0.01, 0.15]; readonly stopGap: read…`
- **Summary**: Declared ranges; link sizes scale with the span.

### OverCenterLockOptions

- **Kind**: `interface`
- **Signature**: `interface OverCenterLockOptions { span; overCentre; width; thickness; stopGap? }`

| Member | Required | Type |
|---|---|---|
| `span` | yes | `number` |
| `overCentre` | yes | `number` |
| `width` | yes | `number` |
| `thickness` | yes | `number` |
| `stopGap` | no | `number` |

### Overlay

- **Kind**: `interface`
- **Signature**: `interface Overlay { kind; mesh; legend }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `OverlayKind` |
| `mesh` | yes | `MeshAsset` |
| `legend` | yes | `readonly OverlayLegendEntry[]` |

### OVERLAY_KINDS

- **Kind**: `const`
- **Signature**: `readonly OverlayKind[]`

### OverlayKind

- **Kind**: `type`
- **Signature**: `type OverlayKind = 'tags' | 'roles' | 'elementIds' | 'sharp' | 'seams' | 'normals' | 'edges'`
- **Summary**: Closed set of overlay projections derived from an editable mesh.

### OverlayLegendEntry

- **Kind**: `interface`
- **Signature**: `interface OverlayLegendEntry { label; color; faces }`

| Member | Required | Type |
|---|---|---|
| `label` | yes | `string` |
| `color` | yes | `readonly [number, number, number, number]` |
| `faces` | yes | `number` |

### overlayMesh

- **Kind**: `function`
- **Signature**: `(attributes: VertexAttributeMap, topology: "triangle-list" | "line-list", options?: { readonly indices?: readonly number[]; readonly slot?: string; }) => Result<MeshAsset, ModelingError>`
- **Summary**: A vertex-colored overlay mesh in the Engine's canonical vertex layout: every attribute of Geometry's default map that the overlay lacks (normal, uv, tangent) is zero-filled from that map's projection,

### packFloat32Texture

- **Kind**: `function`
- **Signature**: `(width: number, height: number, values: Float32Array, options?: TextureOptions, content?: "color" | "normal" | "id") => Result<TextureAsset, ModelingError>`
- **Summary**: Fast texture pack directly from flat linear RGBA Float32Array via `@forgeax/modeling-kernel`.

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

### packTextureWithGpuMips

- **Kind**: `function`
- **Signature**: `(texture: TextureAsset, options: MipChainOptions, device: GPUDevice | WebGpuDeviceLike | undefined) => Promise<Result<TextureAsset, ModelingError>>`
- **Summary**: Pack a `TextureAsset` with a GPU-generated mip chain (single packed RGBA8 buffer).

### paddingTexels

- **Kind**: `function`
- **Signature**: `(padding: UvPadding) => number`
- **Summary**: Padding in texels: `{ mips: k }` is 2^(k+1); NaN when malformed.

### PanelLineOptions

- **Kind**: `interface`
- **Signature**: `interface PanelLineOptions { width; depth; profile? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `depth` | yes | `number` |
| `profile` | no | `PanelProfile` |

### PanelProfile

- **Kind**: `type`
- **Signature**: `type PanelProfile = 'square' | 'v' | 'u'`
- **Summary**: Cross-section of a panel line: flat floor and walls, a V, or a rounded U.

### Parametrization

- **Kind**: `type`
- **Signature**: `type Parametrization = 'uniform' | 'chord' | 'centripetal'`

### parseTrueTypeFont

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<TrueTypeFont, ModelingError>`
- **Summary**: Parses one static TrueType face; every read is bounds-checked and failures are structured.

### PART_ROLES

- **Kind**: `const`
- **Signature**: `readonly PartRole[]`

### PartGroup

- **Kind**: `interface`
- **Signature**: `interface PartGroup { tag; group?; where? }`
- **Summary**: One part of a bake group map: faces carrying `tag` (inside `where`) bake as group `group` (default: the tag).

| Member | Required | Type |
|---|---|---|
| `tag` | yes | `string` |
| `group` | no | `string` |
| `where` | no | `FaceSelector` |

### partRole

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, f: number) => PartRole`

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

### PATCH_UV_MODES

- **Kind**: `const`
- **Signature**: `readonly ["intrinsic", "conformalScaled"]`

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

### PatchRole

- **Kind**: `type`
- **Signature**: `type PatchRole = 'primary' | 'secondary' | 'transition' | 'corner' | 'glass'`
- **Summary**: Patch layout: the plan of a surface before it is built, as data.

### PatchSide

- **Kind**: `type`
- **Signature**: `type PatchSide = (typeof PATCH_SIDES)[number]`

### PatchTransition

- **Kind**: `interface`
- **Signature**: `interface PatchTransition { kind; continuity; gap? }`
- **Summary**: What makes a patch a transition: `kind` 'blend' a fillet or blend band, 'corner' a quad of a setback corner fill; `continuity` what it holds at its contact edges (the blend's or corner's continuity op

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'blend' \| 'corner'` |
| `continuity` | yes | `'G1' \| 'G2'` |
| `gap` | no | `number` |

### PatchUvMode

- **Kind**: `type`
- **Signature**: `type PatchUvMode = (typeof PATCH_UV_MODES)[number]`

### path

- **Kind**: `const`
- **Signature**: `{ polyline: (points: readonly Tuple3[], bend?: PathBend) => PathSpec; catmullRom: (points: readonly Tuple3[], segments: number) => PathSpec; arc: (options: Omit<Extract<PathSpec, { kind: "arc"; }>, "…`
- **Summary**: Builders for path specs; plain objects, so they serialize into the journal.

### PathBend

- **Kind**: `interface`
- **Signature**: `interface PathBend { radius; segments }`
- **Summary**: Corner rounding of a polyline: each corner becomes a circular arc of `radius`.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `segments` | yes | `number` |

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
- **Signature**: `type PathInput = PathSpec | readonly Tuple3[]`
- **Summary**: A path: a spec, or a bare point list meaning a polyline.

### PathInterpolation

- **Kind**: `type`
- **Signature**: `type PathInterpolation = 'linear' | 'smooth' | 'step' | 'hermite'`
- **Summary**: `smooth` eases in and out of every key (zero joint velocity at keys); `hermite` passes through keys with velocity (Steffen's monotone cubic: no overshoot between keys, zero velocity only at each joint

### PathSpec

- **Kind**: `type`
- **Signature**: `type PathSpec = | { readonly kind: 'polyline'; readonly points: readonly Tuple3[]; readonly bend?: PathBend; } | { readonly kind: 'catmullRom'; readonly points: readonly Tuple3[]; readonly segments: …`
- **Summary**: A 3D path, sampled into a polyline before use.

### pawl

- **Kind**: `function`
- **Signature**: `(options: PawlOptions) => Result<RecipePart, ModelingError>`
- **Summary**: A pawl bar in its own frame: pivot boss at the origin, bar along +X to the engaging end at `length`, centred on Y and Z.

### PAWL_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly width: readonly [0.0001, 0.2]; readonly lengthWidths: readonly [2, 50]; readonly thicknessWidths: readonly [0.1, 50]; readonly pivotWidths: readonly [0.6, 1.5]; }`
- **Summary**: Declared ranges, relative to the bar width (absolute for the width itself).

### PawlOptions

- **Kind**: `interface`
- **Signature**: `interface PawlOptions { length; width; thickness; pivotRadius? }`

| Member | Required | Type |
|---|---|---|
| `length` | yes | `number` |
| `width` | yes | `number` |
| `thickness` | yes | `number` |
| `pivotRadius` | no | `number` |

### PbrLayerOptions

- **Kind**: `value`
- **Signature**: `any`

### PbrTextureAssets

- **Kind**: `interface`
- **Signature**: `interface PbrTextureAssets { width; height; baseColor; normal; orm; emissive? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `baseColor` | yes | `TextureAsset` |
| `normal` | yes | `TextureAsset` |
| `orm` | yes | `TextureAsset` |
| `emissive` | no | `TextureAsset` |

### PerforationOptions

- **Kind**: `interface`
- **Signature**: `interface PerforationOptions { diameter; pitch; depth; pattern?; rows?; material? }`

| Member | Required | Type |
|---|---|---|
| `diameter` | yes | `number` |
| `pitch` | yes | `number` |
| `depth` | yes | `number` |
| `pattern` | no | `'square' \| 'staggered'` |
| `rows` | no | `number` |
| `material` | no | `string` |

### PerspectiveView

- **Kind**: `interface`
- **Signature**: `interface PerspectiveView { eye; target; up?; fovY?; pixels? }`
- **Summary**: A pinhole camera at `eye` looking at `target` (gameplay views): `up` (default +Y) orients the image, `fovY` is the vertical field of view in degrees (default 50), and the image is `pixels` square (def

| Member | Required | Type |
|---|---|---|
| `eye` | yes | `Tuple3` |
| `target` | yes | `Tuple3` |
| `up` | no | `Tuple3` |
| `fovY` | no | `number` |
| `pixels` | no | `number` |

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

### PickBox

- **Kind**: `interface`
- **Signature**: `interface PickBox { center; right; up; halfWidth; halfHeight; direction; visible? }`
- **Summary**: A box select in a view: the rectangle `center +- right * halfWidth +- up * halfHeight` swept along the view `direction`.

| Member | Required | Type |
|---|---|---|
| `center` | yes | `Tuple3` |
| `right` | yes | `Tuple3` |
| `up` | yes | `Tuple3` |
| `halfWidth` | yes | `number` |
| `halfHeight` | yes | `number` |
| `direction` | yes | `Tuple3` |
| `visible` | no | `boolean` |

### pickFaces

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, pick: FacePick) => Result<number[], ModelingError>`
- **Summary**: Resolve human picks to face ids of `mesh` (ascending): listed ids, the first face each ray hits, and the faces inside each box select.

### PickRay

- **Kind**: `interface`
- **Signature**: `interface PickRay { origin; direction }`
- **Summary**: A world-space ray; the first face it hits is picked.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `Tuple3` |
| `direction` | yes | `Tuple3` |

### PIN_JOINT_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly d: readonly [0.003, 0.18]; readonly e: readonly [1.5, 4]; readonly thicknessDiameters: readonly [0.25, 2]; readonly wallDiameters: readonly [0.25, 1.5]; readonly gapDiameters: readonly [0,…`

### PinJointOptions

- **Kind**: `interface`
- **Signature**: `interface PinJointOptions { d; fit?; shear?; lug?; wall?; gap?; retainer?; segments? }`

| Member | Required | Type |
|---|---|---|
| `d` | yes | `number` |
| `fit` | no | `FitClass` |
| `shear` | no | `'double' \| 'single'` |
| `lug` | no | `LugShape` |
| `wall` | no | `number` |
| `gap` | no | `number` |
| `retainer` | no | `'ring' \| 'none'` |
| `segments` | no | `number` |

### PinRule

- **Kind**: `type`
- **Signature**: `type PinRule = 'boundary' | 'sharp' | Selector<'face' | 'edge' | 'vert'>`
- **Summary**: Vertices a solve keeps in place: mesh-boundary vertices, vertices on sharp edges, or the vertices of a face, edge or vertex selection.

### PipeBendOptions

- **Kind**: `interface`
- **Signature**: `interface PipeBendOptions { radius; segments?; nodes? }`
- **Summary**: Circular elbows at the degree-two nodes of a pipe network.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `segments` | no | `number` |
| `nodes` | no | `readonly number[]` |

### PipeNetworkOptions

- **Kind**: `interface`
- **Signature**: `interface PipeNetworkOptions { nodes; edges; radius; nodeRadius?; edgeRadius?; ringSegments?; strutSegments?; levels?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `nodes` | yes | `readonly Tuple3[]` |
| `edges` | yes | `readonly (readonly [number, number])[]` |
| `radius` | yes | `number` |
| `nodeRadius` | no | `readonly number[]` |
| `edgeRadius` | no | `readonly (number \| readonly [number, number])[]` |
| `ringSegments` | no | `number` |
| `strutSegments` | no | `number` |
| `levels` | no | `number` |
| `weld` | no | `PipeWeldOptions` |
| `bend` | no | `PipeBendOptions` |

### PipeWeldOptions

- **Kind**: `interface`
- **Signature**: `interface PipeWeldOptions { radius; segments?; end? }`
- **Summary**: Hard joint: tubes unioned by exact boolean, rolling-ball fillet along each intersection curve.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `segments` | no | `number` |
| `end` | no | `'miter' \| 'cope'` |

### PlaneCutOptions

- **Kind**: `interface`
- **Signature**: `interface PlaneCutOptions { keep; fillHoles? }`

| Member | Required | Type |
|---|---|---|
| `keep` | yes | `'positive' \| 'negative'` |
| `fillHoles` | no | `boolean` |

### planeFrame

- **Kind**: `function`
- **Signature**: `(point: Tuple3, normal: Tuple3) => PlaneFrame`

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

### PoseCode

- **Kind**: `type`
- **Signature**: `type PoseCode = | 'no-contrapposto' | 'unbalanced' | 'not-grounded' | 'thin-silhouette' | 'no-negative-space' | 'straight-line-of-action' | 'massless'`
- **Summary**: What a pose report's issues name: `no-contrapposto` (hip and shoulder lines do not counter-tilt 5-15 degrees), `unbalanced` (the centre of mass projects outside the support polygon), `not-grounded` (a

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
- **Signature**: `interface PoseReport { hips?; shoulders?; counterTilt?; contrapposto?; centroid; support; margin?; feet, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `hips` | no | `number` |
| `shoulders` | no | `number` |
| `counterTilt` | no | `number` |
| `contrapposto` | no | `boolean` |
| `centroid` | yes | `Tuple3` |
| `support` | yes | `readonly Point2[]` |
| `margin` | no | `number` |
| `feet` | yes | `readonly { readonly part: string; readonly gap: number; readonly grounded: boolean; }[]` |
| `silhouette` | yes | `{ readonly fill: number; readonly width: number; readonly height: number; readonly negativeSpace: n…` |
| `lineOfAction` | yes | `{ readonly deviation: number; readonly shape: 'straight' \| 'C' \| 'S' }` |
| `massless` | yes | `readonly string[]` |
| `clamped` | yes | `readonly Clamp[]` |
| `coverage` | yes | `Coverage<PoseCode>` |
| `pass` | yes | `boolean` |
| `issues` | yes | `readonly Issue<PoseCode>[]` |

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

### poseRigManifest

- **Kind**: `function`
- **Signature**: `(manifest: RigManifest, values: Readonly<Record<string, RigPoseValue>>, options?: RigPoseOptions) => Result<RigPose, RigPoseError>`
- **Summary**: Poses a manifest in model space, without the Rig class.

### PreparedBake

- **Kind**: `interface`
- **Signature**: `interface PreparedBake { params; baker; groups; base; detailSlots; detailTriangles; directions; triangles, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `params` | yes | `BakeJobParams` |
| `baker` | yes | `Baker` |
| `groups` | yes | `readonly GroupBake[]` |
| `base` | yes | `EditMesh` |
| `detailSlots` | yes | `readonly string[]` |
| `detailTriangles` | yes | `number` |
| `directions` | yes | `readonly BakeDirection[]` |
| `triangles` | yes | `BaseTriangles` |
| `hardEdgesCount` | yes | `number` |
| `encoding` | yes | `Encoding` |
| `analytic` | no | `AnalyticRun` |
| `atlas` | no | `{ readonly surface: BakeSurface; readonly islands: Int32Array; readonly charts: Int32Array; readonl…` |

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

### proceduralMaterials

- **Kind**: `const`
- **Signature**: `{ carPaint: (o: CarPaintOptions) => Result<StandardMaterialOptions, ModelingError>; carbonFiber: (o: CarbonFiberOptions) => Result<StandardMaterialOptions, ModelingError>; metal: (o: MetalOptions) =>…`
- **Summary**: Procedural surface recipes; textures stay deterministic TypeScript output.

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

### projectOverlay

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, kind: OverlayKind, bounds?: readonly number[]) => Result<Overlay, ModelingError>`
- **Summary**: Project author facts that a MeshAsset cannot carry (tags, roles, element ids, edge intent, face normals) into ordinary vertex-colored or line-list meshes a preview can draw over the exported mesh.

### ProvenanceDiff

- **Kind**: `interface`
- **Signature**: `interface ProvenanceDiff { label; role; tags; a; b; unchanged; moved; added, … (+1) }`
- **Summary**: Faces of one provenance (label and role, or tag set when unlabeled) on both sides.

| Member | Required | Type |
|---|---|---|
| `label` | yes | `string` |
| `role` | yes | `string` |
| `tags` | yes | `readonly string[]` |
| `a` | yes | `number` |
| `b` | yes | `number` |
| `unchanged` | yes | `number` |
| `moved` | yes | `number` |
| `added` | yes | `number` |
| `removed` | yes | `number` |

### PUSH_CLIP_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly headDiameter: readonly [0.006, 0.05]; readonly headThickness: readonly [0.0005, 0.008]; readonly stemDiameter: readonly [0.002, 0.015]; readonly stemLength: readonly [0.006, 0.2]; readonly…`
- **Summary**: Fir-tree push clip sizes and supported tessellation counts (meters unless noted).

### PushClipOptions

- **Kind**: `interface`
- **Signature**: `interface PushClipOptions { headDiameter; headThickness; stemDiameter; stemLength; barbs; barbDiameter; segments? }`
- **Summary**: Options for a one-piece fir-tree trim clip (meters).

| Member | Required | Type |
|---|---|---|
| `headDiameter` | yes | `number` |
| `headThickness` | yes | `number` |
| `stemDiameter` | yes | `number` |
| `stemLength` | yes | `number` |
| `barbs` | yes | `number` |
| `barbDiameter` | yes | `number` |
| `segments` | no | `number` |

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

### Quat

- **Kind**: `type`
- **Signature**: `type Quat = readonly [number, number, number, number]`

### RACK_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly module: readonly [0.0005, 0.02]; readonly teeth: readonly [2, 400]; readonly widthModules: readonly [2, 30]; readonly heightModules: readonly [1, 20]; readonly pressureAngle: readonly [14.…`
- **Summary**: Declared ranges; `width`, `height`, `backlash` and `chamfer` are given in modules.

### RackOptions

- **Kind**: `interface`
- **Signature**: `interface RackOptions { module; teeth; width; height?; pressureAngle?; backlash?; chamfer? }`

| Member | Required | Type |
|---|---|---|
| `module` | yes | `number` |
| `teeth` | yes | `number` |
| `width` | yes | `number` |
| `height` | no | `number` |
| `pressureAngle` | no | `number` |
| `backlash` | no | `number` |
| `chamfer` | no | `number` |

### RailSweepOptions

- **Kind**: `interface`
- **Signature**: `interface RailSweepOptions { parameters?; frame?; tolerance?; maxStations?; degree? }`
- **Summary**: Options for an arc-length rail sweep.

| Member | Required | Type |
|---|---|---|
| `parameters` | no | `readonly number[]` |
| `frame` | no | `'rmf' \| { readonly up: Tuple3 }` |
| `tolerance` | no | `number` |
| `maxStations` | no | `number` |
| `degree` | no | `number` |

### RailSweepResult

- **Kind**: `interface`
- **Signature**: `interface RailSweepResult { surface; stations; deviation; converged }`
- **Summary**: A rail-sweep surface and its between-station convergence evidence.

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `NurbsSurface` |
| `stations` | yes | `number` |
| `deviation` | yes | `number` |
| `converged` | yes | `boolean` |

### Range

- **Kind**: `type`
- **Signature**: `type Range = readonly [number, number]`

### RASTER_PIXEL_LIMIT

- **Kind**: `const`
- **Signature**: `25000000`
- **Summary**: Supersampled pixel budget of one raster (width * height * supersample^2).

### RasterImage

- **Kind**: `interface`
- **Signature**: `interface RasterImage { width; height; rgba; report }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `rgba` | yes | `Uint8Array` |
| `report` | yes | `{ readonly smallText: readonly SmallText[] }` |

### RasterOptions

- **Kind**: `interface`
- **Signature**: `interface RasterOptions { pixelsPerMm?; width?; background?; view?; supersample?; font?; minTextPx? }`

| Member | Required | Type |
|---|---|---|
| `pixelsPerMm` | no | `number` |
| `width` | no | `number` |
| `background` | no | `string` |
| `view` | no | `string` |
| `supersample` | no | `number` |
| `font` | no | `TrueTypeFont` |
| `minTextPx` | no | `number` |

### ratchet

- **Kind**: `function`
- **Signature**: `(options: RatchetOptions) => Result<RecipePart, ModelingError>`
- **Summary**: A ratchet wheel and its pawl.

### RATCHET_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly teeth: readonly [8, 16]; readonly toothDepthTips: readonly [0.05, 0.25]; readonly widthTips: readonly [0.2, 1]; readonly toothLandPitches: readonly [0, 0.15]; readonly boreRootDiameters: r…`
- **Summary**: Declared ranges; tooth depth and width scale with the tip radius.

### RatchetOptions

- **Kind**: `type`
- **Signature**: `type RatchetOptions = LockingOptions`
- **Summary**: A ratchet wheel and its pawl; the same options as the locking tooth geometry.

### ratchetPawlAngle

- **Kind**: `function`
- **Signature**: `(options: RatchetOptions, wheelAngle: number) => Result<number, ModelingError>`
- **Summary**: Pawl joint angle (degrees, ccw about the pivot; zero is the built seat) at which the pawl rests on the wheel when the wheel is at `wheelAngle` (degrees, ccw).

### RayHit

- **Kind**: `interface`
- **Signature**: `interface RayHit { triangle; t; u; v }`

| Member | Required | Type |
|---|---|---|
| `triangle` | yes | `number` |
| `t` | yes | `number` |
| `u` | yes | `number` |
| `v` | yes | `number` |

### ReadPoint

- **Kind**: `interface`
- **Signature**: `interface ReadPoint { phase; at; u; hold }`
- **Summary**: A moment the viewer should read: a phase's end, held until the next phase starts.

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `string` |
| `at` | yes | `number` |
| `u` | yes | `number` |
| `hold` | yes | `number` |

### readRigManifest

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<RigManifest, RigManifestError>`
- **Summary**: Validates an untrusted manifest value (for example `JSON.parse` output).

### RecipeNaming

- **Kind**: `interface`
- **Signature**: `interface RecipeNaming { name? }`
- **Summary**: Every recipe names its labels `<name>` and `<name>-<feature>` and tags all faces `<name>`.

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |

### RecipePart

- **Kind**: `interface`
- **Signature**: `interface RecipePart { model; anchors; dimensions; contacts? }`
- **Summary**: A recipe result: an ordinary modeling session holding the part, named points for assembly (pin axes, mounting faces) and the derived dimensions of the part.

| Member | Required | Type |
|---|---|---|
| `model` | yes | `Model` |
| `anchors` | yes | `Readonly<Record<string, Tuple3>>` |
| `dimensions` | yes | `Readonly<Record<string, number>>` |
| `contacts` | no | `readonly DesignedContact[]` |

### recipes

- **Kind**: `const`
- **Signature**: `{ readonly gear: (options: GearOptions) => Result<RecipePart, ModelingError>; readonly hydraulicCylinder: (options: HydraulicCylinderOptions) => Result<RecipePart, ModelingError>; readonly ballBearin…`
- **Summary**: Parametric mechanical parts.

### reduceSkinForLod

- **Kind**: `function`
- **Signature**: `(input: SkinLodInput, options: SkinLodOptions) => Result<SkinLodResult, ModelingError>`
- **Summary**: Reduces a skinned rig for a lower LOD: leaves merge into their parent, lowest weight mass first (a merged leaf adds its mass to the parent), until the budget is met, and a parent only after its childr

### regen

- **Kind**: `function`
- **Signature**: `<P>(job: (params: P) => Model, paramSets: readonly P[], options?: RegenOptions) => Result<RegenReport, ModelingError>`
- **Summary**: Rebuild gate: run `job` once per parameter set and compare every run with the first.

### RegenFinding

- **Kind**: `interface`
- **Signature**: `interface RegenFinding { step; opIndex; op; label?; paramSet; reason; expected; actual, … (+1) }`
- **Summary**: One unstable step: located by journal index, with the baseline and the observed fact.

| Member | Required | Type |
|---|---|---|
| `step` | yes | `number` |
| `opIndex` | yes | `number` |
| `op` | yes | `string` |
| `label` | no | `string` |
| `paramSet` | yes | `number` |
| `reason` | yes | `RegenReason` |
| `expected` | yes | `string` |
| `actual` | yes | `string` |
| `message` | yes | `string` |

### RegenOptions

- **Kind**: `interface`
- **Signature**: `interface RegenOptions { scaling? }`
- **Summary**: Optional declarations of what may legitimately change between parameter sets.

| Member | Required | Type |
|---|---|---|
| `scaling` | no | `readonly string[]` |

### RegenReason

- **Kind**: `type`
- **Signature**: `type RegenReason = | 'op-sequence' | 'op-status' | 'selector-text' | 'selector-count' | 'selector-provenance' | 'selector-signature' | 'selector-truncated' | 'run-failed' | 'diff-failed' | 'provenanc…`
- **Summary**: Why a step is named unstably between the baseline run and another parameter set.

### RegenReport

- **Kind**: `interface`
- **Signature**: `interface RegenReport { pass; runs; selectorCounts; findings }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `runs` | yes | `readonly RegenRun[]` |
| `selectorCounts` | yes | `readonly { readonly opIndex: number; readonly matched: readonly number[]; }[]` |
| `findings` | yes | `readonly RegenFinding[]` |

### RegenRun

- **Kind**: `interface`
- **Signature**: `interface RegenRun { paramSet; operations; faces; poisoned? }`

| Member | Required | Type |
|---|---|---|
| `paramSet` | yes | `number` |
| `operations` | yes | `number` |
| `faces` | yes | `number` |
| `poisoned` | no | `string` |

### REGION_MODES

- **Kind**: `const`
- **Signature**: `readonly ["merged", "perFace", "perIsland"]`
- **Summary**: How selected faces group: one region, one per face, or one per edge-connected island.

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

### resolveBackend

- **Kind**: `function`
- **Signature**: `(kind: ComputeJobKind, policy: ComputePolicy, ts: ComputeBackend, native: ComputeBackend | undefined) => Result<ComputeBackend, ModelingError>`
- **Summary**: Resolve the backend for a policy: `ts` always takes the baseline, `native` requires the native backend (`model-capability-unavailable` otherwise), `auto` prefers native when it is available and suppor

### resolveBakeCages

- **Kind**: `function`
- **Signature**: `(options: BakeCageOptions) => Result<BakeCagePlan, ModelingError>`
- **Summary**: Preflight cage distances, direction fields, stray floating parts, and steep-wall fractions per bake group before running UV rasterization or raycasting.

### resolveCurveSpec

- **Kind**: `function`
- **Signature**: `(spec: CurveSpec, options?: { readonly closed?: boolean; readonly tolerance?: number; }) => Result<ResolvedCurve, ModelingError>`
- **Summary**: Resolve a curve spec to points, open or `closed`, within `tolerance` (default 2 mm): `polyline` keeps its points, `spline` samples the centripetal Catmull-Rom through them until the chord error is wit

### ResolvedCurve

- **Kind**: `interface`
- **Signature**: `interface ResolvedCurve { kind; closed; points; deviation; tolerance; bounds }`
- **Summary**: A resolved curve: its points (counter-clockwise when closed) and how far they stay from the input.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `CurveSpec['kind']` |
| `closed` | yes | `boolean` |
| `points` | yes | `readonly Point2[]` |
| `deviation` | yes | `number` |
| `tolerance` | yes | `number` |
| `bounds` | yes | `readonly [number, number, number, number]` |

### ResolvedDrawing

- **Kind**: `interface`
- **Signature**: `interface ResolvedDrawing { name; sources; views; items; curves; hatches; dimensions }`
- **Summary**: A drawing with every curve sampled in its view and every dimension's drawn span.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `sources` | yes | `readonly DrawingSource[]` |
| `views` | yes | `readonly DrawingView[]` |
| `items` | yes | `readonly DrawingItem[]` |
| `curves` | yes | `readonly { readonly id: string; readonly view: string; readonly role: DrawingRole; readonly closed:…` |
| `hatches` | yes | `readonly { readonly view: string; readonly segments: readonly Segment2[] }[]` |
| `dimensions` | yes | `readonly { readonly id: string; readonly view: string; readonly measure: DrawnDimension['measure'];…` |

### ResolvedLayout

- **Kind**: `interface`
- **Signature**: `interface ResolvedLayout { name; spec; edges }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `spec` | yes | `PatchLayoutSpec` |
| `edges` | yes | `readonly LayoutEdge[]` |

### resolveDrawing

- **Kind**: `function`
- **Signature**: `(d: Drawing) => Result<ResolvedDrawing, ModelingError>`
- **Summary**: Validate a drawing (unique ids, known views and refs, links on distinct views, closed unions, finite geometry) and sample its curves.

### resolveLayout

- **Kind**: `function`
- **Signature**: `(spec: PatchLayoutSpec) => Result<ResolvedLayout, ModelingError>`
- **Summary**: Check a layout's structure: ids, roles, side declarations and references.

### RevolveOptions

- **Kind**: `interface`
- **Signature**: `interface RevolveOptions { points; segments; angle? }`

| Member | Required | Type |
|---|---|---|
| `points` | yes | `readonly Point2[]` |
| `segments` | yes | `number` |
| `angle` | no | `number` |

### Rgba

- **Kind**: `type`
- **Signature**: `type Rgba = readonly [number, number, number, number]`
- **Summary**: Linear RGBA in [0, 1].

### rig

- **Kind**: `function`
- **Signature**: `(source: Model, spec: RigSpec) => Rig`
- **Summary**: A rig over `source` (see `Rig`).

### Rig

- **Kind**: `class`
- **Signature**: `class Rig { manifest(), partFaces(), bindRigid(), bindAuto(), weights(), parts(), pose(), solve() }`
- **Summary**: A rig over one modeling session: the joint table plus rigid part bindings.

### RIG_MANIFEST_HINT

- **Kind**: `const`
- **Signature**: `"regenerate the document with rig.manifest(), or correct the fields listed in detail.issues"`

### RIG_MANIFEST_SCHEMA

- **Kind**: `const`
- **Signature**: `"forgeax.rig-manifest/1"`

### RIG_POSE_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<RigPoseErrorCode, string>>`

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

### RigJob

- **Kind**: `interface`
- **Signature**: `interface RigJob { kind; name; module?; fingerprint?; build }`
- **Summary**: A rig program as a deferred job: the rig and its finish options (key and packageId come from the source).

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'rig'` |
| `name` | yes | `string` |
| `module` | no | `string` |
| `fingerprint` | no | `JsonValue` |
| `build` | yes | `(params: P) => { readonly rig: Rig; readonly finish: Omit<RigFinishOptions, 'key' \| 'packageId'>; }` |

### rigJobOutputs

- **Kind**: `function`
- **Signature**: `<P extends object>(job: RigJob<P>, options: { readonly key: string; readonly params: P; }) => Result<readonly string[], ModelingError>`
- **Summary**: The output keys of a rig job, by building its rig once without exporting it (offline: a script or test writes them next to the Pack, which must list its outputs without running the job).

### rigJobSources

- **Kind**: `function`
- **Signature**: `<P extends object>(job: RigJob<P>, options: SetSourceOptions<P>) => Result<Readonly<Record<string, PackCookSource | RigOutputValue>>, ModelingError>`
- **Summary**: Pack outputs of a rig job as `modeling-mesh-job` PackCookSources, one per key in `outputs` (from `rigJobOutputs`): the build returns at once and the cooker builds the rig once for all of them.

### RigLeader

- **Kind**: `interface`
- **Signature**: `interface RigLeader { joint; ratio; offset }`

| Member | Required | Type |
|---|---|---|
| `joint` | yes | `string` |
| `ratio` | yes | `number` |
| `offset` | yes | `number` |

### RigManifest

- **Kind**: `interface`
- **Signature**: `interface RigManifest { schema; key?; units; joints; parts }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof RIG_MANIFEST_SCHEMA` |
| `key` | no | `string` |
| `units` | yes | `{ readonly length: 'm'; readonly angle: 'deg' }` |
| `joints` | yes | `readonly RigManifestJoint[]` |
| `parts` | yes | `readonly RigManifestPart[]` |

### RigManifestIssue

- **Kind**: `interface`
- **Signature**: `interface RigManifestIssue { code; path; expected }`
- **Summary**: One problem of a manifest: the closed code and the path of the offending field.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `RigManifestIssueCode` |
| `path` | yes | `string` |
| `expected` | yes | `string` |

### RigManifestIssueCode

- **Kind**: `type`
- **Signature**: `type RigManifestIssueCode = | 'manifest-schema' | 'manifest-units' | 'manifest-wrong-type' | 'manifest-unknown-field' | 'manifest-joint-name' | 'manifest-root' | 'manifest-parent-order' | 'manifest-k…`

### RigManifestJoint

- **Kind**: `interface`
- **Signature**: `interface RigManifestJoint { name; parent; kind; axis?; limits?; reach?; stops?; mimic?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `parent` | yes | `string \| null` |
| `kind` | yes | `JointKind` |
| `axis` | no | `Tuple3` |
| `limits` | no | `RigRange \| RigSphericalLimits` |
| `reach` | no | `RigRange` |
| `stops` | no | `{ readonly min?: RigStopEnd; readonly max?: RigStopEnd }` |
| `mimic` | no | `RigLeader` |
| `leader` | no | `RigLeader` |
| `driven` | yes | `boolean` |
| `rest` | yes | `RigTransform` |
| `restLocal` | yes | `RigTransform` |

### rigManifestJson

- **Kind**: `function`
- **Signature**: `(manifest: RigManifest) => string`
- **Summary**: Canonical JSON: sorted keys, numbers rounded to 1e-9, a trailing newline.

### RigManifestPart

- **Kind**: `type`
- **Signature**: `type RigManifestPart = | { readonly name: string; readonly joint: string; readonly skinned: false; readonly sourceKey?: string; } | { readonly name: string; readonly joints: readonly string[]; readon…`
- **Summary**: A rigid part (its mesh lies in its joint's rest frame) or a `bindAuto` region (skinned, no matrix).

### RigPart

- **Kind**: `interface`
- **Signature**: `interface RigPart { name; joint; faces; closed }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `joint` | yes | `string` |
| `faces` | yes | `number` |
| `closed` | yes | `boolean` |

### RigPose

- **Kind**: `interface`
- **Signature**: `interface RigPose { joints; parts; clamped }`

| Member | Required | Type |
|---|---|---|
| `joints` | yes | `Readonly<Record<string, number[]>>` |
| `parts` | yes | `Readonly<Record<string, number[]>>` |
| `clamped` | yes | `readonly RigPoseClamp[]` |

### RigPoseClamp

- **Kind**: `interface`
- **Signature**: `interface RigPoseClamp { joint; axis?; requested; applied }`

| Member | Required | Type |
|---|---|---|
| `joint` | yes | `string` |
| `axis` | no | `Axis` |
| `requested` | yes | `number` |
| `applied` | yes | `number` |

### RigPoseError

- **Kind**: `interface`
- **Signature**: `interface RigPoseError { code; expected; hint; detail }`
- **Summary**: Expected failure of a pose: the first offending value; never a throw.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `RigPoseErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### RigPoseErrorCode

- **Kind**: `type`
- **Signature**: `type RigPoseErrorCode = | 'pose-unknown-joint' | 'pose-fixed-joint' | 'pose-follower-driven' | 'pose-value-shape' | 'pose-out-of-range'`

### RigPoseOptions

- **Kind**: `interface`
- **Signature**: `interface RigPoseOptions { clamp? }`

| Member | Required | Type |
|---|---|---|
| `clamp` | no | `boolean` |

### RigPoseValue

- **Kind**: `type`
- **Signature**: `type RigPoseValue = number | Tuple3`
- **Summary**: A joint value: a number (revolute degrees, prismatic meters) or `[x, y, z]` degrees for spherical joints.

### RigQuat

- **Kind**: `type`
- **Signature**: `type RigQuat = readonly [number, number, number, number]`
- **Summary**: Unit quaternion `[x, y, z, w]`, w >= 0 (the Engine's quaternion order).

### RigRange

- **Kind**: `type`
- **Signature**: `type RigRange = readonly [number, number]`
- **Summary**: `[min, max]`: degrees for revolute joints, meters for prismatic joints.

### RigSpec

- **Kind**: `interface`
- **Signature**: `interface RigSpec { joints; contacts?; loops? }`

| Member | Required | Type |
|---|---|---|
| `joints` | yes | `readonly JointSpec[]` |
| `contacts` | no | `readonly DesignedContact[]` |
| `loops` | no | `readonly LoopSpec[]` |

### RigSphericalLimits

- **Kind**: `interface`
- **Signature**: `interface RigSphericalLimits { x; y; z }`
- **Summary**: Spherical limits in degrees per axis; every axis has a range (an unlisted axis is locked at 0).

| Member | Required | Type |
|---|---|---|
| `x` | yes | `RigRange` |
| `y` | yes | `RigRange` |
| `z` | yes | `RigRange` |

### RigStopEnd

- **Kind**: `interface`
- **Signature**: `interface RigStopEnd { stop; against? }`

| Member | Required | Type |
|---|---|---|
| `stop` | yes | `string` |
| `against` | no | `string` |

### RigSweepOptions

- **Kind**: `interface`
- **Signature**: `interface RigSweepOptions { voxel; parts?; u? }`

| Member | Required | Type |
|---|---|---|
| `voxel` | yes | `number` |
| `parts` | no | `readonly string[]` |
| `u` | no | `readonly [number, number]` |

### RigTransform

- **Kind**: `interface`
- **Signature**: `interface RigTransform { position; rotation }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `Tuple3` |
| `rotation` | yes | `RigQuat` |

### RivetOptions

- **Kind**: `interface`
- **Signature**: `interface RivetOptions { diameter; height?; margin?; material? }`

| Member | Required | Type |
|---|---|---|
| `diameter` | yes | `number` |
| `height` | no | `number` |
| `margin` | no | `number` |
| `material` | no | `string` |

### ROD_END_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly d: readonly [0.003, 0.06]; readonly clearance: readonly [0.00001, 0.0005]; readonly shankDiameters: readonly [0.5, 10]; }`

### RodEndOptions

- **Kind**: `interface`
- **Signature**: `interface RodEndOptions { d; fit?; clearance?; shank? }`

| Member | Required | Type |
|---|---|---|
| `d` | yes | `number` |
| `fit` | no | `FitClass` |
| `clearance` | no | `number` |
| `shank` | no | `number` |

### RoleCounts

- **Kind**: `type`
- **Signature**: `type RoleCounts = Record<string, number>`
- **Summary**: Number of faces an operation produced or moved, per role.

### runComputeJob

- **Kind**: `function`
- **Signature**: `<K extends ComputeJobKind>(request: ComputeJobRequest<K>, ts: ComputeBackend, options?: ComputeOptions) => Result<ComputeJobResult<K>, ModelingError>`
- **Summary**: Run one compute job on the resolved backend under its budget and signal.

### RustEditMeshStore

- **Kind**: `class`
- **Signature**: `class RustEditMeshStore { views(), channelViews(), bumpShapeStamp(), addVertex(), removeVertex(), setPosition(), addFace(), removeFace() }`
- **Summary**: Rust/WASM-backed `EditMeshStore` implementing the unified storage contract with zero-copy SoA views directly into WASM linear memory.

### RustImageBuffer

- **Kind**: `value`
- **Signature**: `any`

### rustImageToTextureAsset

- **Kind**: `function`
- **Signature**: `(image: RustImageBuffer, options?: TextureOptions & { readonly content?: "color" | "normal" | "id"; }) => Result<TextureAsset, ModelingError>`
- **Summary**: Convert a retained Rust `f32` image buffer (1, 3, or 4 channels) into a standard `TextureAsset` with full `mipChain` filtering (`packFloat32Texture`).

### RustPbrSurface

- **Kind**: `value`
- **Signature**: `any`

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

### SCENE_MANIFEST_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<SceneManifestErrorCode, string>>`

### SCENE_OUTPUT_PROFILES

- **Kind**: `const`
- **Signature**: `Readonly<Record<"mobile-scene", SceneOutputProfile>>`
- **Summary**: Proposal values, not calibrated on devices or frame budgets; revise them against measured device evidence before they gate anything.

### SceneAsset

- **Kind**: `interface`
- **Signature**: `interface SceneAsset { id; asset; lodDistances? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `asset` | yes | `Pick<DeliveredAsset, 'mesh' \| 'lods' \| 'textures'>` |
| `lodDistances` | no | `readonly number[]` |

### SceneBudgetCode

- **Kind**: `type`
- **Signature**: `type SceneBudgetCode = | 'scene-too-many-triangles' | 'scene-too-many-draw-calls' | 'scene-texture-bytes-over' | 'scene-mesh-bytes-over'`

### sceneManifest

- **Kind**: `function`
- **Signature**: `(assets: readonly SceneAsset[], placements: readonly ScenePlacement[], profile: SceneOutputProfileId | SceneOutputProfile) => Result<SceneManifest, SceneManifestError>`
- **Summary**: Measures a scene of delivered assets placed by `placements` and checks it against `profile` (an id or a caller-declared profile).

### SceneManifest

- **Kind**: `interface`
- **Signature**: `interface SceneManifest { version; units; profile; assets; instances; totals; budget; warnings }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `1` |
| `units` | yes | `'m'` |
| `profile` | yes | `string` |
| `assets` | yes | `readonly SceneManifestAsset[]` |
| `instances` | yes | `readonly SceneManifestInstance[]` |
| `totals` | yes | `SceneManifestTotals` |
| `budget` | yes | `{ readonly ok: boolean; readonly issues: readonly Issue<SceneBudgetCode>[] }` |
| `warnings` | yes | `readonly Issue<SceneWarningCode>[]` |

### SceneManifestAsset

- **Kind**: `interface`
- **Signature**: `interface SceneManifestAsset { id; triangles; vertices; materials; lods; textures; bounds; meshBytes }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `triangles` | yes | `number` |
| `vertices` | yes | `number` |
| `materials` | yes | `number` |
| `lods` | yes | `readonly SceneManifestLod[]` |
| `textures` | yes | `readonly SceneManifestTexture[]` |
| `bounds` | yes | `Bounds3` |
| `meshBytes` | yes | `number` |

### SceneManifestError

- **Kind**: `interface`
- **Signature**: `interface SceneManifestError { code; expected; hint; detail }`
- **Summary**: Expected failure of a manifest: a value, never a throw.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `SceneManifestErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### SceneManifestErrorCode

- **Kind**: `type`
- **Signature**: `type SceneManifestErrorCode = | 'scene-no-assets' | 'scene-no-placements' | 'scene-duplicate-asset-id' | 'scene-duplicate-placement-name' | 'scene-unknown-asset' | 'scene-invalid-position' | 'scene-i…`

### SceneManifestInstance

- **Kind**: `interface`
- **Signature**: `interface SceneManifestInstance { asset; name?; position; rotation; scale; mirrored; bounds }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `string` |
| `name` | no | `string` |
| `position` | yes | `Tuple3` |
| `rotation` | yes | `Quat` |
| `scale` | yes | `Tuple3` |
| `mirrored` | yes | `boolean` |
| `bounds` | yes | `Bounds3` |

### SceneManifestLod

- **Kind**: `interface`
- **Signature**: `interface SceneManifestLod { triangles; vertices; distance }`

| Member | Required | Type |
|---|---|---|
| `triangles` | yes | `number` |
| `vertices` | yes | `number` |
| `distance` | yes | `number` |

### SceneManifestTexture

- **Kind**: `interface`
- **Signature**: `interface SceneManifestTexture { kind; width; height; bytes }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `bytes` | yes | `number` |

### SceneManifestTotals

- **Kind**: `interface`
- **Signature**: `interface SceneManifestTotals { instances; uniqueAssets; trianglesLod0; trianglesLowest; trianglesUnique; drawCallsPerInstance; drawCallsInstanced; textureBytes, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `instances` | yes | `number` |
| `uniqueAssets` | yes | `number` |
| `trianglesLod0` | yes | `number` |
| `trianglesLowest` | yes | `number` |
| `trianglesUnique` | yes | `number` |
| `drawCallsPerInstance` | yes | `number` |
| `drawCallsInstanced` | yes | `number` |
| `textureBytes` | yes | `number` |
| `meshBytes` | yes | `number` |
| `bounds` | yes | `Bounds3` |

### SceneOutputProfile

- **Kind**: `interface`
- **Signature**: `interface SceneOutputProfile { maxTriangles; maxDrawCalls; instancing; maxTextureBytes; maxMeshBytes }`

| Member | Required | Type |
|---|---|---|
| `maxTriangles` | yes | `number` |
| `maxDrawCalls` | yes | `number` |
| `instancing` | yes | `boolean` |
| `maxTextureBytes` | yes | `number` |
| `maxMeshBytes` | yes | `number` |

### SceneOutputProfileId

- **Kind**: `type`
- **Signature**: `type SceneOutputProfileId = 'mobile-scene'`

### ScenePlacement

- **Kind**: `interface`
- **Signature**: `interface ScenePlacement { asset; name?; position; rotation?; scale? }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `string` |
| `name` | no | `string` |
| `position` | yes | `Tuple3` |
| `rotation` | no | `Quat` |
| `scale` | no | `number \| Tuple3` |

### sceneTrianglesAt

- **Kind**: `function`
- **Signature**: `(manifest: SceneManifest, camera: Tuple3) => number`
- **Summary**: Triangles drawn from `camera` when every placement picks its LOD by the distance to the centre of its world box: the last LOD whose distance is at most that distance.

### SceneWarningCode

- **Kind**: `type`
- **Signature**: `type SceneWarningCode = 'scene-asset-unused'`

### SdfData

- **Kind**: `interface`
- **Signature**: `interface SdfData { origin; voxelSize; dims; band; values; nearest }`
- **Summary**: Distance grid: samples at origin + (i, j, k) * voxelSize, x fastest.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `Tuple3` |
| `voxelSize` | yes | `number` |
| `dims` | yes | `readonly [number, number, number]` |
| `band` | yes | `number` |
| `values` | yes | `Float64Array` |
| `nearest` | yes | `Int32Array` |

### SdfGrid

- **Kind**: `class`
- **Signature**: `class SdfGrid { sample() }`
- **Summary**: Signed distance grid from `m.voxel.fromMesh`: samples at origin + (i, j, k) * voxelSize (x fastest), negative inside, exact within `band` voxels of the surface and clamped beyond.

### SeamChain

- **Kind**: `interface`
- **Signature**: `interface SeamChain { edges; length; hidden; islands; worst }`

| Member | Required | Type |
|---|---|---|
| `edges` | yes | `readonly number[]` |
| `length` | yes | `number` |
| `hidden` | yes | `number` |
| `islands` | yes | `readonly [number, number]` |
| `worst` | yes | `Tuple3` |

### SeamIslandScore

- **Kind**: `interface`
- **Signature**: `interface SeamIslandScore { island; faces; border; hidden; thin }`

| Member | Required | Type |
|---|---|---|
| `island` | yes | `number` |
| `faces` | yes | `number` |
| `border` | yes | `number` |
| `hidden` | yes | `number` |
| `thin` | yes | `boolean` |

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

### sectionSegments

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, frame: PlaneFrame, tolerance: number) => Segment2[]`
- **Summary**: Boundary edges of `mesh` that lie on the plane (both ends within `tolerance`), in plane coordinates: after a plane cut they outline the section.

### Segment2

- **Kind**: `type`
- **Signature**: `type Segment2 = readonly [Point2, Point2]`
- **Summary**: A 2D segment `[a, b]`.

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

### SelectorSynthesis

- **Kind**: `interface`
- **Signature**: `interface SelectorSynthesis { expression; jaccard; picked; matched; common; atoms; fallback; alternatives }`

| Member | Required | Type |
|---|---|---|
| `expression` | yes | `string` |
| `jaccard` | yes | `number` |
| `picked` | yes | `number` |
| `matched` | yes | `number` |
| `common` | yes | `number` |
| `atoms` | yes | `readonly SynthesisAtom[]` |
| `fallback` | yes | `boolean` |
| `alternatives` | yes | `readonly { readonly expression: string; readonly jaccard: number }[]` |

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

### sheet

- **Kind**: `const`
- **Signature**: `{ bendAllowance: (angle: number, radius: number, thickness: number, kFactor?: number) => number; flat(spec: SheetMetalSpec): Result<Region2, ModelingError>; drawing(spec: SheetMetalSpec): Result<Draw…`
- **Summary**: Flat-pattern queries: the pattern is the primary data, so none of them folds anything.

### SHEET_MATERIALS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"mild-steel" | "high-strength-steel" | "aluminium-5xxx" | "aluminium-6xxx" | "stainless-304", SheetMaterial>>`
- **Summary**: Typical room-temperature values for first checks; replace them with the supplier's data.

### SheetBend

- **Kind**: `interface`
- **Signature**: `interface SheetBend { line; angle; radius }`
- **Summary**: One straight bend across the flat pattern.

| Member | Required | Type |
|---|---|---|
| `line` | yes | `readonly [Point2, Point2]` |
| `angle` | yes | `number` |
| `radius` | yes | `number` |

### sheetForming

- **Kind**: `function`
- **Signature**: `(spec: SheetMetalSpec, material: SheetMaterial, options?: SheetFormingOptions) => Result<FormingReport, ModelingError>`
- **Summary**: Check bend radius, flange and hole clearances, and springback.

### SheetFormingOptions

- **Kind**: `interface`
- **Signature**: `interface SheetFormingOptions { minFlange?; holeClearance?; maxSpringback? }`
- **Summary**: Shop limits used by {@link sheetForming}.

| Member | Required | Type |
|---|---|---|
| `minFlange` | no | `number` |
| `holeClearance` | no | `readonly [number, number]` |
| `maxSpringback` | no | `number` |

### SheetMaterial

- **Kind**: `interface`
- **Signature**: `interface SheetMaterial { name; youngsModulus; yieldStrength; minBendRatio }`
- **Summary**: Sheet material properties in pascals and minimum inside-radius/thickness ratio.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `youngsModulus` | yes | `number` |
| `yieldStrength` | yes | `number` |
| `minBendRatio` | yes | `number` |

### SheetMetalSpec

- **Kind**: `interface`
- **Signature**: `interface SheetMetalSpec { thickness; kFactor?; outline; bends }`
- **Summary**: A sheet-metal part as its flat pattern; `m.sheet` derives the folded solid and never unfolds one back.

| Member | Required | Type |
|---|---|---|
| `thickness` | yes | `number` |
| `kFactor` | no | `number` |
| `outline` | yes | `RegionInput` |
| `bends` | yes | `readonly SheetBend[]` |

### SheetOptions

- **Kind**: `interface`
- **Signature**: `interface SheetOptions { views?; columns?; scale?; measured?; sheet?; grid?; projection?; layers? }`

| Member | Required | Type |
|---|---|---|
| `views` | no | `readonly string[]` |
| `columns` | no | `number` |
| `scale` | no | `number` |
| `measured` | no | `Readonly<Record<string, readonly (readonly Point2[])[]>>` |
| `sheet` | no | `SheetSpec` |
| `grid` | no | `number` |
| `projection` | no | `'first' \| 'third'` |
| `layers` | no | `boolean` |

### SheetSize

- **Kind**: `type`
- **Signature**: `type SheetSize = 'A0' | 'A1' | 'A2' | 'A3' | 'A4'`

### SheetSpec

- **Kind**: `interface`
- **Signature**: `interface SheetSpec { size; orientation?; title? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `SheetSize` |
| `orientation` | no | `'landscape' \| 'portrait'` |
| `title` | no | `SheetTitle` |

### SheetTitle

- **Kind**: `interface`
- **Signature**: `interface SheetTitle { number?; revision?; author?; date? }`

| Member | Required | Type |
|---|---|---|
| `number` | no | `string` |
| `revision` | no | `string` |
| `author` | no | `string` |
| `date` | no | `string` |

### SHELL_WALL_ROLES

- **Kind**: `const`
- **Signature**: `readonly ["inner", "rim", "flange"]`
- **Summary**: Roles of the faces a shell adds: its wall, never part of the panel's skin.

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

### ShutLineCheck

- **Kind**: `type`
- **Signature**: `type ShutLineCheck = | 'unmeasured' | 'clearance' | 'gap' | 'flush' | 'parallelism' | 'symmetry' | 'break' | 'coverage' | 'visual-gap'`

### ShutLineException

- **Kind**: `interface`
- **Signature**: `interface ShutLineException { limits; reason; date }`
- **Summary**: Looser bounds accepted for a row, with the reason and the ISO date (yyyy-mm-dd) of the decision.

| Member | Required | Type |
|---|---|---|
| `limits` | yes | `Partial<ShutLineLimits>` |
| `reason` | yes | `string` |
| `date` | yes | `string` |

### ShutLineLimits

- **Kind**: `interface`
- **Signature**: `interface ShutLineLimits { gap; flush; parallelism; symmetry; visualGap }`
- **Summary**: Limits of a seam (meters): gap band, largest flush step, parallelism and symmetry deltas, and the largest visual gap.

| Member | Required | Type |
|---|---|---|
| `gap` | yes | `readonly [number, number]` |
| `flush` | yes | `number` |
| `parallelism` | yes | `number` |
| `symmetry` | yes | `number` |
| `visualGap` | yes | `number` |

### ShutLineOptions

- **Kind**: `interface`
- **Signature**: `interface ShutLineOptions { table; step?; reach?; ends? }`

| Member | Required | Type |
|---|---|---|
| `table` | yes | `readonly DtsRow[]` |
| `step` | no | `number` |
| `reach` | no | `number` |
| `ends` | no | `number` |

### ShutLineReport

- **Kind**: `interface`
- **Signature**: `interface ShutLineReport { rows; pass; counts }`

| Member | Required | Type |
|---|---|---|
| `rows` | yes | `readonly ShutLineRow[]` |
| `pass` | yes | `boolean` |
| `counts` | yes | `Readonly<Record<ShutLineStatus, number>>` |

### ShutLineRow

- **Kind**: `interface`
- **Signature**: `interface ShutLineRow { id; parts; zone; limits; samples; skipped; coverage; declaredLength?, … (+14) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `parts` | yes | `readonly [string, string]` |
| `zone` | yes | `ShutLineZone` |
| `limits` | yes | `ShutLineLimits` |
| `samples` | yes | `number` |
| `skipped` | yes | `number` |
| `coverage` | yes | `number` |
| `declaredLength` | no | `number` |
| `measuredLength` | no | `number` |
| `uncovered` | no | `readonly ShutLineUncovered[]` |
| `gap` | no | `ShutLineStats` |
| `visualGap` | no | `ShutLineStats` |
| `flush` | no | `number` |
| `parallelism` | no | `number` |
| `symmetryDelta` | no | `number` |
| `worst` | no | `{ readonly at: Tuple3; readonly gap: number; readonly flush: number }` |
| `break` | no | `{ readonly max: number; readonly back: number; readonly coverage: number }` |
| `failures` | yes | `readonly ShutLineCheck[]` |
| `excepted` | yes | `readonly ShutLineCheck[]` |
| `exception` | no | `ShutLineException` |
| `clearance` | no | `{ readonly min: number; readonly distance: number; readonly at: Tuple3 }` |
| `status` | yes | `ShutLineStatus` |

### ShutLineStats

- **Kind**: `interface`
- **Signature**: `interface ShutLineStats { min; max; mean; p10; median; p90 }`

| Member | Required | Type |
|---|---|---|
| `min` | yes | `number` |
| `max` | yes | `number` |
| `mean` | yes | `number` |
| `p10` | yes | `number` |
| `median` | yes | `number` |
| `p90` | yes | `number` |

### ShutLineStatus

- **Kind**: `type`
- **Signature**: `type ShutLineStatus = 'pass' | 'fail' | 'excepted' | 'unmeasured'`
- **Summary**: 'fail' with any non-excepted failure, 'excepted' when every deviation is excepted.

### ShutLineZone

- **Kind**: `type`
- **Signature**: `type ShutLineZone = 'A' | 'B' | 'C'`
- **Summary**: Shut-line gauge: every seam of a dimensional technical specification row is measured between two panels (face tags) along their outer edges.

### SideRef

- **Kind**: `type`
- **Signature**: `type SideRef = `${string}:${PatchSide}``
- **Summary**: `'P02:u0'`: side `u0` of patch `P02`.

### SignedAxis

- **Kind**: `type`
- **Signature**: `type SignedAxis = '+x' | '-x' | '+y' | '-y' | '+z' | '-z'`

### silhouetteIoU

- **Kind**: `function`
- **Signature**: `(subject: Model | Uint8Array, view: OrthoView | PerspectiveView, reference: readonly Point2[] | Model | Uint8Array, cell?: number) => Result<MaskIoU, ModelingError>`
- **Summary**: Silhouette overlap of a session (or FXEM snapshot) with a reference: an outline drawn in an ortho view, or another session or snapshot (the high a low is checked against).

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

### SKIN_INFLUENCES

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Weights per vertex in the output (the Skinning kernel's four influences).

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

### SkinLodInput

- **Kind**: `interface`
- **Signature**: `interface SkinLodInput { inverseBind; skinIndex; skinWeight }`
- **Summary**: What `rig.finish({ form: 'skinned' })` writes, with the joint tree of its `SkinAsset`.

| Member | Required | Type |
|---|---|---|
| `inverseBind` | yes | `Float32Array` |
| `skinIndex` | yes | `Uint16Array` |
| `skinWeight` | yes | `Float32Array` |

### SkinLodMerge

- **Kind**: `interface`
- **Signature**: `interface SkinLodMerge { joint; into }`

| Member | Required | Type |
|---|---|---|
| `joint` | yes | `string` |
| `into` | yes | `string` |

### SkinLodOptions

- **Kind**: `interface`
- **Signature**: `interface SkinLodOptions { budget?; minMass?; keep?; positions?; poses? }`

| Member | Required | Type |
|---|---|---|
| `budget` | no | `number` |
| `minMass` | no | `number` |
| `keep` | no | `readonly string[]` |
| `positions` | no | `Float32Array` |
| `poses` | no | `readonly Float32Array[]` |

### SkinLodReport

- **Kind**: `interface`
- **Signature**: `interface SkinLodReport { before; after; merged; maxDisplacement? }`

| Member | Required | Type |
|---|---|---|
| `before` | yes | `number` |
| `after` | yes | `number` |
| `merged` | yes | `readonly SkinLodMerge[]` |
| `maxDisplacement` | no | `number` |

### SkinLodResult

- **Kind**: `interface`
- **Signature**: `interface SkinLodResult { joints; remap; inverseBind; skinIndex; skinWeight; report }`

| Member | Required | Type |
|---|---|---|
| `joints` | yes | `readonly number[]` |
| `remap` | yes | `Uint16Array` |
| `inverseBind` | yes | `Float32Array` |
| `skinIndex` | yes | `Uint16Array` |
| `skinWeight` | yes | `Float32Array` |
| `report` | yes | `SkinLodReport` |

### SkinLodSkeleton

- **Kind**: `interface`
- **Signature**: `interface SkinLodSkeleton { names; parents }`
- **Summary**: A joint tree: parents precede children, one root (`-1`), unique names.

| Member | Required | Type |
|---|---|---|
| `names` | yes | `readonly string[]` |
| `parents` | yes | `ArrayLike<number>` |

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

### SLIDE_RAIL_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly width: readonly [0.005, 0.1]; readonly lengthWidths: readonly [4, 200]; readonly heightWidths: readonly [0.6, 1.2]; readonly carriageWidths: readonly [1.2, 4]; readonly position: readonly …`
- **Summary**: Declared ranges; the other sizes scale with the rail width.

### SlideRailOptions

- **Kind**: `interface`
- **Signature**: `interface SlideRailOptions { length; width; height?; carriage?; position?; holePitch? }`

| Member | Required | Type |
|---|---|---|
| `length` | yes | `number` |
| `width` | yes | `number` |
| `height` | no | `number` |
| `carriage` | no | `number` |
| `position` | no | `number` |
| `holePitch` | no | `number` |

### SlotOptions

- **Kind**: `interface`
- **Signature**: `interface SlotOptions { length; width; depth; chamfer?; margin?; material? }`

| Member | Required | Type |
|---|---|---|
| `length` | yes | `number` |
| `width` | yes | `number` |
| `depth` | yes | `number` |
| `chamfer` | no | `number` |
| `margin` | no | `number` |
| `material` | no | `string` |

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

### solveSparse

- **Kind**: `function`
- **Signature**: `(a: CsrMatrix, b: Float64Array, params: SolveSparseParams, work: WorkMeter, initial?: Float64Array) => Result<SolveOutcome, ModelingError>`
- **Summary**: Solve A x = b (SPD A) by conjugate gradients / Jacobi-PCG, or min ||A x - b|| by CGLS, executed in the Rust WASM kernel with exact work-budget metering.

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

### splitAlong

- **Kind**: `function`
- **Signature**: `(patch: SurfacePatch, cut: SplitCut, options: SplitAlongOptions) => Result<SplitAlongResult, ModelingError>`
- **Summary**: Split a patch along a shut line into two named patches with a constant gap: an isoparm cut splits the surface exactly and trims each half back by gap / 2; a curve cut keeps the whole surface in each h

### SplitAlongOptions

- **Kind**: `interface`
- **Signature**: `interface SplitAlongOptions { gap; names; ring? }`

| Member | Required | Type |
|---|---|---|
| `gap` | yes | `number` |
| `names` | yes | `readonly [string, string]` |
| `ring` | no | `number` |

### SplitAlongResult

- **Kind**: `interface`
- **Signature**: `interface SplitAlongResult { a; b; deviation }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `SurfacePatch` |
| `b` | yes | `SurfacePatch` |
| `deviation` | yes | `number` |

### SplitCut

- **Kind**: `type`
- **Signature**: `type SplitCut = | { readonly iso: 'u' | 'v'; readonly t: number } | { readonly curve: NurbsCurve; readonly tolerance?: number }`
- **Summary**: Where `splitAlong` cuts: an isoparm (`t` in the surface's own parameters) or a 3D curve on the patch.

### sprocket

- **Kind**: `function`
- **Signature**: `(options: SprocketOptions) => Result<RecipePart, ModelingError>`
- **Summary**: Sprocket about +Z with ISO 606 proportions.

### SPROCKET_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly teeth: readonly [6, 40]; readonly pitch: readonly [0.0005, 0.1]; readonly rollerPitches: readonly [0.3, 0.6]; readonly widthPitches: readonly [0.2, 2]; }`
- **Summary**: Declared ranges; roller and width scale with the chain pitch.

### SprocketOptions

- **Kind**: `interface`
- **Signature**: `interface SprocketOptions { teeth; pitch; rollerDiameter?; width; bore? }`

| Member | Required | Type |
|---|---|---|
| `teeth` | yes | `number` |
| `pitch` | yes | `number` |
| `rollerDiameter` | no | `number` |
| `width` | yes | `number` |
| `bore` | no | `number` |

### stamp

- **Kind**: `const`
- **Signature**: `{ readonly boltHex: (options: BoltHexOptions) => Result<Stamp, ModelingError>; readonly rivet: (options: RivetOptions) => Result<Stamp, ModelingError>; readonly hole: (options: HoleOptions) => Result…`
- **Summary**: The stamp library.

### Stamp

- **Kind**: `interface`
- **Signature**: `interface Stamp { size; tiling?; period?; source; signature }`
- **Summary**: Module fields a stamp produces.

| Member | Required | Type |
|---|---|---|
| `size` | yes | `readonly [number, number]` |
| `tiling` | no | `TrimTiling` |
| `period` | no | `number` |
| `source` | yes | `TrimAnalyticSource` |
| `signature` | yes | `TrimSignature` |

### StandardMaterialOptions

- **Kind**: `type`
- **Signature**: `type StandardMaterialOptions = Extract< Parameters<typeof Materials.standard>[0], { readonly baseColor: unknown } >`
- **Summary**: Procedural materials (design 13, F1 S6): options for the Engine's `Materials.standard` with every texture generated here, so a Pack ships no image files.

### StandardPbrTextureSet

- **Kind**: `value`
- **Signature**: `any`

### STEEL_DENSITY

- **Kind**: `const`
- **Signature**: `7850`
- **Summary**: Steel, the default density of `actuation` (kg/m^3).

### steelyardStop

- **Kind**: `function`
- **Signature**: `(options: SteelyardStopOptions) => Result<RecipePart, ModelingError>`
- **Summary**: Steelyard stop: a lever whose nose rests on the locking face of `escapementWheel`, built in the wheel's frame.

### SteelyardStopOptions

- **Kind**: `interface`
- **Signature**: `interface SteelyardStopOptions { leverTips?; torque }`

| Member | Required | Type |
|---|---|---|
| `leverTips` | no | `number` |
| `torque` | yes | `number` |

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

### StrandsOptions

- **Kind**: `interface`
- **Signature**: `interface StrandsOptions { count; path; comb; combFrame?; rootFaces?; scale?; vary?; seed? }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `path` | yes | `readonly Tuple3[]` |
| `comb` | yes | `Tuple3` |
| `combFrame` | no | `'surface' \| 'world'` |
| `rootFaces` | no | `number` |
| `scale` | no | `number \| readonly number[]` |
| `vary` | no | `{ readonly length?: readonly [number, number]; readonly turn?: number }` |
| `seed` | no | `number` |

### studioEnvironment

- **Kind**: `function`
- **Signature**: `(options?: StudioEnvironmentOptions) => Result<EquirectAsset, ModelingError>`
- **Summary**: A procedural HDR studio for image-based lighting (rgba16float equirect): a dark floor, graded walls, a soft top light and two long soft boxes, so metals and clear coats have something to reflect witho

### StudioEnvironmentOptions

- **Kind**: `interface`
- **Signature**: `interface StudioEnvironmentOptions { width?; softbox?; wall?; floor? }`

| Member | Required | Type |
|---|---|---|
| `width` | no | `number` |
| `softbox` | no | `number` |
| `wall` | no | `number` |
| `floor` | no | `number` |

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

### subdivisionLimit

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options?: LimitOptions) => Result<LimitSurface, ModelingError>`
- **Summary**: Closed-form Catmull-Clark limit positions and normals at the requested vertices (or every vertex used by a face), backed by the Rust modeling kernel.

### SubdivisionScheme

- **Kind**: `type`
- **Signature**: `type SubdivisionScheme = 'catmullClark' | 'simple'`

### SupportLoopOptions

- **Kind**: `interface`
- **Signature**: `interface SupportLoopOptions { offset }`

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number \| readonly number[]` |

### SURFACE_CHECKS

- **Kind**: `const`
- **Signature**: `readonly ["color-range", "channel-missing", "zone-straddle", "zone-unknown", "uv0-range", "uv1-range", "uv1-overlap"]`
- **Summary**: P2-S1 SurfaceContract: what the exported game mesh carries per corner.

### SurfaceBakeOptions

- **Kind**: `interface`
- **Signature**: `interface SurfaceBakeOptions { size; slots?; ao?; curvatureGain?; curvatureWidth?; smoothAngle?; padding? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `number` |
| `slots` | no | `readonly string[]` |
| `ao` | no | `{ readonly size?: number; readonly samples?: number; readonly distance?: number; readonly bias?: nu…` |
| `curvatureGain` | no | `number` |
| `curvatureWidth` | no | `number` |
| `smoothAngle` | no | `number` |
| `padding` | no | `number` |

### SurfaceBlend

- **Kind**: `interface`
- **Signature**: `interface SurfaceBlend { between; name? }`
- **Summary**: A fillet between two named patches of one `m.surface` call.

| Member | Required | Type |
|---|---|---|
| `between` | yes | `readonly [string, string]` |
| `name` | no | `string` |

### SurfaceBlendModeName

- **Kind**: `value`
- **Signature**: `any`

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

### SurfaceCorner

- **Kind**: `interface`
- **Signature**: `interface SurfaceCorner { blends; setback; continuity?; name? }`
- **Summary**: A setback corner: the named blends (n >= 3) meet at one vertex.

| Member | Required | Type |
|---|---|---|
| `blends` | yes | `readonly string[]` |
| `setback` | yes | `number` |
| `continuity` | no | `'G1' \| 'G2'` |
| `name` | no | `string` |

### SurfaceCurvature

- **Kind**: `interface`
- **Signature**: `interface SurfaceCurvature { point; su; sv; normal; first; second; gaussian; mean, … (+2) }`
- **Summary**: Differential geometry of a surface point (Do Carmo 3.3): unit normal along Su x Sv.

| Member | Required | Type |
|---|---|---|
| `point` | yes | `Tuple3` |
| `su` | yes | `Tuple3` |
| `sv` | yes | `Tuple3` |
| `normal` | yes | `Tuple3` |
| `first` | yes | `readonly [number, number, number]` |
| `second` | yes | `readonly [number, number, number]` |
| `gaussian` | yes | `number` |
| `mean` | yes | `number` |
| `k1` | yes | `number` |
| `k2` | yes | `number` |

### SurfaceDensity

- **Kind**: `interface`
- **Signature**: `interface SurfaceDensity { name; net; pass }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `net` | yes | `readonly [number, number]` |
| `pass` | yes | `boolean` |

### surfaceDeviation

- **Kind**: `function`
- **Signature**: `(surfaces: readonly NurbsSurface[], target: DeviationTarget, options?: DeviationOptions) => Result<DeviationReport, ModelingError>`
- **Summary**: Compare target samples with NURBS patches and, for meshes/surfaces, sample the reverse direction too.

### SurfaceDirection

- **Kind**: `type`
- **Signature**: `type SurfaceDirection = 'u' | 'v'`
- **Summary**: Surface algebra (The NURBS Book chapter 5 applied per direction): knot insertion, refinement, degree elevation, isoparametric split, extension and compatibility.

### surfaceField

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, surfaces?: readonly NurbsSurface[], options?: SurfaceFieldOptions) => Result<SurfaceField, ModelingError>`
- **Summary**: Normals and curvatures of every render vertex.

### SurfaceField

- **Kind**: `interface`
- **Signature**: `interface SurfaceField { positions; normals; indices; gaussian; mean; patch; parameters; exactVertices }`
- **Summary**: Surface-quality views: zebra stripes, Gaussian and mean curvature shading and curvature combs.

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `Float64Array` |
| `normals` | yes | `Float64Array` |
| `indices` | yes | `Uint32Array` |
| `gaussian` | yes | `Float64Array` |
| `mean` | yes | `Float64Array` |
| `patch` | yes | `Int32Array` |
| `parameters` | yes | `Float64Array` |
| `exactVertices` | yes | `number` |

### SurfaceFieldOptions

- **Kind**: `interface`
- **Signature**: `interface SurfaceFieldOptions { tolerance?; domain? }`

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `domain` | no | `'uv1' \| 'uv2' \| 'uv3' \| 'uv4' \| 'uv5' \| 'uv6' \| 'uv7'` |

### SurfaceImage

- **Kind**: `class`
- **Signature**: `class SurfaceImage { derive(), requireChannels(), requireSize(), range(), remap(), invert(), resize(), blur() }`
- **Summary**: One float image of a surface composition: a mask, a baked map or a generated pattern.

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

### SurfaceLayer

- **Kind**: `interface`
- **Signature**: `interface SurfaceLayer { color; roughness; metallic?; height?; emissive?; mask?; heightMap?; roughnessMap?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `color` | yes | `readonly [number, number, number]` |
| `roughness` | yes | `number` |
| `metallic` | no | `number` |
| `height` | no | `number` |
| `emissive` | no | `readonly [number, number, number]` |
| `mask` | no | `SurfaceImage` |
| `heightMap` | no | `SurfaceImage` |
| `roughnessMap` | no | `SurfaceImage` |
| `opacity` | no | `number` |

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

### SurfacePoint

- **Kind**: `interface`
- **Signature**: `interface SurfacePoint { point; normal; distance; face }`
- **Summary**: A surface point with its interpolated outward unit normal and the face it lies on.

| Member | Required | Type |
|---|---|---|
| `point` | yes | `Tuple3` |
| `normal` | yes | `Tuple3` |
| `distance` | yes | `number` |
| `face` | yes | `number` |

### SurfaceQualityCode

- **Kind**: `type`
- **Signature**: `type SurfaceQualityCode = | 'surface-density' | 'surface-continuity' | 'curve-inflection' | 'curve-spike' | 'curve-curvature-rate' | 'surface-fairness' | 'highlight' | 'nothing-checked'`

### SurfaceQualityInput

- **Kind**: `interface`
- **Signature**: `interface SurfaceQualityInput { surfaces?; curves? }`

| Member | Required | Type |
|---|---|---|
| `surfaces` | no | `readonly NamedSurface[]` |
| `curves` | no | `readonly FeatureLine[]` |

### SurfaceQualityOptions

- **Kind**: `interface`
- **Signature**: `interface SurfaceQualityOptions { position?; angle?; curvature?; curvatureFloor?; rate?; classes?; continuity?; adjacency?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `position` | no | `number` |
| `angle` | no | `number` |
| `curvature` | no | `number` |
| `curvatureFloor` | no | `number` |
| `rate` | no | `number` |
| `classes` | no | `Partial<Readonly<Record<EdgeClass, EdgeLimits>>>` |
| `continuity` | no | `Continuity` |
| `adjacency` | no | `number` |
| `reach` | no | `number` |
| `samples` | no | `number` |
| `maxNet` | no | `readonly [number, number]` |
| `fairness` | no | `FairnessOptions` |
| `isoparms` | no | `number` |
| `highlights` | no | `HighlightOptions` |

### SurfaceQualityReport

- **Kind**: `interface`
- **Signature**: `interface SurfaceQualityReport { pass; thresholds; surfaces; edges; curves; issues; coverage }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `thresholds` | yes | `{ readonly position: number; readonly angle: number; readonly curvature?: number; readonly rate: nu…` |
| `surfaces` | yes | `readonly SurfaceDensity[]` |
| `edges` | yes | `readonly ContinuityEdge[]` |
| `curves` | yes | `readonly CurveFairness[]` |
| `issues` | yes | `readonly Issue<SurfaceQualityCode>[]` |
| `coverage` | yes | `Coverage<SurfaceQualityCode>` |

### SurfaceQuery

- **Kind**: `class`
- **Signature**: `class SurfaceQuery { surfaceNormals(), of(), surfacePoint(), occluded(), nearest(), below(), cast(), project() }`
- **Summary**: Closest-point and ray queries against faces of a mesh: the faces' export triangulation in a TriangleBvh, with angle-weighted vertex normals interpolated barycentrically, so offsets follow a faceted su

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

### SurfaceSession

- **Kind**: `interface`
- **Signature**: `interface SurfaceSession { bake; slotMask; stack; fbm; worley; brushed }`
- **Summary**: The operations available inside `composeSurface`.

| Member | Required | Type |
|---|---|---|
| `bake` | yes | `(source: Model \| EditMesh, options: SurfaceBakeOptions) => BakedSurface` |
| `slotMask` | yes | `(source: Model \| EditMesh, options: { readonly size: number; readonly slot: stri…) => SurfaceImage` |
| `stack` | yes | `(size: number) => SurfaceStack` |
| `fbm` | yes | `(options: Parameters<typeof generatePerlinFbm>[0]) => SurfaceImage` |
| `worley` | yes | `(options: Parameters<typeof generateWorley>[0]) => SurfaceImage` |
| `brushed` | yes | `(options: Parameters<typeof generateBrushed>[0]) => SurfaceImage` |

### SurfaceStack

- **Kind**: `class`
- **Signature**: `class SurfaceStack { requireSize(), layer(), occlusion(), baseNormal(), textures() }`
- **Summary**: A stack of material layers that exports the standard texture set.

### SurfaceTextures

- **Kind**: `interface`
- **Signature**: `interface SurfaceTextures { baseColor; normal; orm; emissive? }`

| Member | Required | Type |
|---|---|---|
| `baseColor` | yes | `TextureAsset` |
| `normal` | yes | `TextureAsset` |
| `orm` | yes | `TextureAsset` |
| `emissive` | no | `TextureAsset` |

### SwatchUvOptions

- **Kind**: `interface`
- **Signature**: `interface SwatchUvOptions { region; channel? }`

| Member | Required | Type |
|---|---|---|
| `region` | yes | `TrimRegion` |
| `channel` | no | `UvChannel` |

### SweepOptions

- **Kind**: `interface`
- **Signature**: `interface SweepOptions { profile; path; frame?; up?; twist?; scale?; closed?; caps?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `readonly Point2[] \| readonly (readonly Point2[])[]` |
| `path` | yes | `PathInput` |
| `frame` | no | `FrameMode` |
| `up` | no | `Tuple3` |
| `twist` | no | `number \| readonly [number, number]` |
| `scale` | no | `number \| readonly [number, number]` |
| `closed` | no | `boolean` |
| `caps` | no | `boolean` |
| `segments` | no | `number` |
| `sharpAngle` | no | `number` |

### sweepOverlap

- **Kind**: `function`
- **Signature**: `(a: SweptVolume, b: SweptVolume) => Result<SweepOverlap, ModelingError>`
- **Summary**: The cells two sweeps of one voxel size share.

### SweepOverlap

- **Kind**: `interface`
- **Signature**: `interface SweepOverlap { count; volume; bounds; centroid }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `volume` | yes | `number` |
| `bounds` | yes | `readonly [Tuple3, Tuple3] \| null` |
| `centroid` | yes | `Tuple3 \| null` |

### SweptVolume

- **Kind**: `class`
- **Signature**: `class SweptVolume { has(), union(), sdf() }`
- **Summary**: The space parts occupy along a motion: the cells of the world lattice of spacing `voxel` (cell (i, j, k) is the cube from (i, j, k) * voxel to (i + 1, j + 1, k + 1) * voxel).

### syncRustToTs

- **Kind**: `function`
- **Signature**: `(source: RustEditMeshStore, target: EditMesh) => Result<void, ModelingError>`
- **Summary**: Copy a `RustEditMeshStore`'s live SoA state into an existing TS `EditMesh`.

### syncTsToRust

- **Kind**: `function`
- **Signature**: `(source: EditMesh, selection?: MeshSelectionMapping) => Result<RustEditMeshStore, ModelingError>`
- **Summary**: Copy a TS `EditMesh` into a fresh `RustEditMeshStore` (lossless topology, attributes & corners).

### SynthesisAtom

- **Kind**: `interface`
- **Signature**: `interface SynthesisAtom { kind; expression }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `SynthesisAtomKind` |
| `expression` | yes | `string` |

### SynthesisAtomKind

- **Kind**: `type`
- **Signature**: `type SynthesisAtomKind = 'tag' | 'role' | 'material' | 'mirrored' | 'region' | 'direction'`
- **Summary**: Stability class of an atom, cheapest first: the rank decides between equal results.

### SynthesisOptions

- **Kind**: `interface`
- **Signature**: `interface SynthesisOptions { maxAtoms?; beam? }`

| Member | Required | Type |
|---|---|---|
| `maxAtoms` | no | `number` |
| `beam` | no | `number` |

### synthesizeSelector

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, faces: readonly number[], options?: SynthesisOptions) => Result<SelectorSynthesis, ModelingError>`
- **Summary**: Synthesize the shortest `sel.*` expression whose result equals the picked faces (design 12): atoms are the picks' tags, createdBy roles, materials, mirroring, direction extremes and facings, and sharp

### TABLE_CELL_LIMIT

- **Kind**: `const`
- **Signature**: `4000`
- **Summary**: Cells (headers included) of all tables of one drawing.

### TableSource

- **Kind**: `type`
- **Signature**: `type TableSource = | { readonly kind: 'dts'; readonly rows: readonly DtsRow[]; readonly report?: ShutLineReport } | { readonly kind: 'joints'; readonly joints: readonly JointSpec[] } | { readonly kin…`
- **Summary**: Where a table's rows come from: DTS rows (with their gauge report), joints, or exploded parts.

### TaperOptions

- **Kind**: `interface`
- **Signature**: `interface TaperOptions { factor; axes? }`

| Member | Required | Type |
|---|---|---|
| `factor` | yes | `number` |
| `axes` | no | `readonly Axis[]` |

### TEXT_CHARACTERS

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Characters the stroke font draws (lowercase letters map to capitals).

### TextOptions

- **Kind**: `interface`
- **Signature**: `interface TextOptions { height?; weight?; tracking?; align?; slant? }`

| Member | Required | Type |
|---|---|---|
| `height` | no | `number` |
| `weight` | no | `number` |
| `tracking` | no | `number` |
| `align` | no | `'left' \| 'center'` |
| `slant` | no | `number` |

### textRegion

- **Kind**: `function`
- **Signature**: `(text: string, options?: TextOptions & Pick<OffsetOptions, "tolerance" | "compute" | "arcTolerance">) => Result<RegionResult, ModelingError>`
- **Summary**: Filled outlines of one line of text (`region2d.stroke` of its strokes, round ends).

### TextStampOptions

- **Kind**: `interface`
- **Signature**: `interface TextStampOptions { text; height; depth; weight?; tracking?; margin?; material? }`

| Member | Required | Type |
|---|---|---|
| `text` | yes | `string` |
| `height` | yes | `number` |
| `depth` | yes | `number` |
| `weight` | no | `number` |
| `tracking` | no | `number` |
| `margin` | no | `number` |
| `material` | no | `string` |

### textStrokes

- **Kind**: `function`
- **Signature**: `(text: string, options?: TextOptions) => Result<Point2[][], ModelingError>`
- **Summary**: Stroke polylines of one line of text; the baseline is y = 0.

### textureAssetToRustImage

- **Kind**: `function`
- **Signature**: `(texture: TextureAsset, options?: { readonly channels?: 1 | 3 | 4; readonly signedNormal?: boolean; }) => Result<RustImageBuffer, ModelingError>`
- **Summary**: Upload level 0 of an uncompressed 2D `TextureAsset` (`rgba8unorm`, `rgba8unorm-srgb`, or `r16unorm`) into a Rust WASM `f32` `RustImageBuffer` for `PbrSurfaceStack` composition or filtering.

### textureFrom

- **Kind**: `function`
- **Signature**: `(width: number, height: number, texel: (x: number, y: number) => Rgba, options?: TextureOptions) => Result<TextureAsset, ModelingError>`
- **Summary**: Pack per-texel colors into a texture; `texel(x, y)` returns linear RGBA.

### TextureOptions

- **Kind**: `interface`
- **Signature**: `interface TextureOptions { colorSpace?; mips?; alphaCutoff? }`

| Member | Required | Type |
|---|---|---|
| `colorSpace` | no | `'srgb' \| 'linear'` |
| `mips` | no | `boolean` |
| `alphaCutoff` | no | `number` |

### TexturePlacement

- **Kind**: `interface`
- **Signature**: `interface TexturePlacement { mips?; set?; tile?; rotation? }`
- **Summary**: Where a tiling texture lands: a coordinate set and the meters one tile covers.

| Member | Required | Type |
|---|---|---|
| `mips` | no | `boolean` |
| `set` | no | `0 \| 1` |
| `tile` | no | `number` |
| `rotation` | no | `number` |

### TextureReference

- **Kind**: `type`
- **Signature**: `type TextureReference = TextureValue['texture']`

### TextureSink

- **Kind**: `type`
- **Signature**: `type TextureSink = (key: string, texture: TextureAsset) => TextureReference`
- **Summary**: Stores a generated texture and returns how a material refers to it.

### thinHole

- **Kind**: `function`
- **Signature**: `(options: ThinHoleOptions) => Result<ThinHolePlan, ModelingError>`
- **Summary**: Plan a thin-hole tile: the perforated detail plate, the flat base quad with tile uv0 and the bake settings that follow the C-401 rule.

### thinHoleCheck

- **Kind**: `function`
- **Signature**: `(result: Pick<BakeResult, "textures">, plan: ThinHolePlan, tolerance?: number) => ThinHoleReport`
- **Summary**: Judge a thin-hole bake against its plan.

### ThinHoleOptions

- **Kind**: `interface`
- **Signature**: `interface ThinHoleOptions { width; height; diameter; pitch; pattern?; thickness; mode?; depth?, … (+4) }`
- **Summary**: Thin grille and vent holes as opacity or height recesses (C-401 rule): a hole in a plate a few millimeters thick is not worth real through-geometry in the runtime mesh.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `diameter` | yes | `number` |
| `pitch` | yes | `number` |
| `pattern` | no | `'square' \| 'hex'` |
| `thickness` | yes | `number` |
| `mode` | no | `'opacity' \| 'recess'` |
| `depth` | no | `number` |
| `segments` | no | `number` |
| `resolution` | yes | `number \| readonly [number, number]` |
| `cutoff` | no | `number` |
| `maps` | no | `readonly BakeMapKind[]` |

### ThinHolePlan

- **Kind**: `interface`
- **Signature**: `interface ThinHolePlan { detail; base; settings; mode; width; height; holes; openFraction, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `detail` | yes | `Model` |
| `base` | yes | `Model` |
| `settings` | yes | `BakeSettings & { readonly maps: readonly BakeMapKind[] }` |
| `mode` | yes | `'opacity' \| 'recess'` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `holes` | yes | `readonly (readonly Point2[])[]` |
| `openFraction` | yes | `number` |
| `cutoff` | yes | `number` |

### ThinHoleReport

- **Kind**: `interface`
- **Signature**: `interface ThinHoleReport { pass; mode; expected; measured; maxError; tolerance }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `mode` | yes | `'opacity' \| 'recess'` |
| `expected` | yes | `number` |
| `measured` | yes | `readonly number[]` |
| `maxError` | yes | `number` |
| `tolerance` | yes | `number` |

### ThreadDesignation

- **Kind**: `type`
- **Signature**: `type ThreadDesignation = | keyof typeof METRIC_COARSE | keyof typeof UNC_ROWS | keyof typeof UNF_ROWS | `G${PipeSize}` | `Rp${PipeSize}``
- **Summary**: A catalogue key: `M8`, `1/4-20` (UNC), `1/4-28` (UNF), `#10-32`, `G1/8`, `Rp1/8`.

### ThreadFamily

- **Kind**: `type`
- **Signature**: `type ThreadFamily = 'metric' | 'unc' | 'unf' | 'g' | 'rp'`

### threads

- **Kind**: `const`
- **Signature**: `{ readonly lookup: (designation: ThreadDesignation) => Result<ThreadSpec, ModelingError>; readonly all: () => readonly ThreadDesignation[]; }`

### ThreadSpec

- **Kind**: `interface`
- **Signature**: `interface ThreadSpec { family; designation; major; pitch; tapDrill; flankAngle }`

| Member | Required | Type |
|---|---|---|
| `family` | yes | `ThreadFamily` |
| `designation` | yes | `ThreadDesignation` |
| `major` | yes | `number` |
| `pitch` | yes | `number` |
| `tapDrill` | yes | `number` |
| `flankAngle` | yes | `55 \| 60` |

### ThreeViewOptions

- **Kind**: `interface`
- **Signature**: `interface ThreeViewOptions { margin?; clearance?; label?; material? }`

| Member | Required | Type |
|---|---|---|
| `margin` | no | `number` |
| `clearance` | no | `number` |
| `label` | no | `string` |
| `material` | no | `string` |

### TILE_ROWS_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly length: readonly [0.2, 30]; readonly tileWidth: readonly [0.02, 1]; readonly exposure: readonly [0.05, 1]; readonly lap: readonly [0, 0.5]; readonly thickness: readonly [0.005, 0.05]; read…`
- **Summary**: Declared ranges.

### tileRows

- **Kind**: `function`
- **Signature**: `(options: TileRowsOptions) => Result<RecipePart, ModelingError>`
- **Summary**: Tile rows on both slopes of a juzhe roof, from closed-form geometry only.

### TileRowsOptions

- **Kind**: `interface`
- **Signature**: `interface TileRowsOptions { purlins; length?; tileWidth?; exposure?; lap?; thickness?; ridgeHalf?; ridgeHeight?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `purlins` | yes | `readonly JuzhePurlin[]` |
| `length` | no | `number` |
| `tileWidth` | no | `number` |
| `exposure` | no | `number` |
| `lap` | no | `number` |
| `thickness` | no | `number` |
| `ridgeHalf` | no | `number` |
| `ridgeHeight` | no | `number` |
| `coverWidth` | no | `number` |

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

### TIMBER_JOINT_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly postWidth: readonly [0.05, 0.3]; readonly beamHeightPosts: readonly [1, 3]; readonly tenonLengthPosts: readonly [0.3, 0.9]; readonly clearance: readonly [0.0002, 0.002]; readonly protrusio…`
- **Summary**: Declared ranges.

### timberJoint

- **Kind**: `function`
- **Signature**: `(options: TimberJointOptions) => Result<RecipePart, ModelingError>`
- **Summary**: A mortise-and-tenon joint with a shouldered beam and an optional peg.

### TimberJointKind

- **Kind**: `type`
- **Signature**: `type TimberJointKind = 'through' | 'blind'`

### TimberJointOptions

- **Kind**: `interface`
- **Signature**: `interface TimberJointOptions { kind?; postWidth; beamHeight?; tenonLength?; protrusion?; clearance?; pegDiameter? }`

| Member | Required | Type |
|---|---|---|
| `kind` | no | `TimberJointKind` |
| `postWidth` | yes | `number` |
| `beamHeight` | no | `number` |
| `tenonLength` | no | `number` |
| `protrusion` | no | `number` |
| `clearance` | no | `number` |
| `pegDiameter` | no | `number` |

### TireOptions

- **Kind**: `interface`
- **Signature**: `interface TireOptions { texture; pattern?; pitch?; depth?; placement?; key? }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `TextureSink` |
| `pattern` | no | `'chevron' \| 'blocks' \| 'ribs'` |
| `pitch` | no | `number` |
| `depth` | no | `number` |
| `placement` | no | `Omit<TexturePlacement, 'tile'>` |
| `key` | no | `string` |

### toRegion

- **Kind**: `function`
- **Signature**: `(input: RegionInput) => Region2`
- **Summary**: The region an input names.

### TorusOptions

- **Kind**: `type`
- **Signature**: `type TorusOptions = { readonly radius: number; readonly tube: number; readonly angle?: number; readonly center?: Tuple3; } & MetricUv & SegmentsOrTolerance<{ readonly radialSegments: number; readonly…`

### toView

- **Kind**: `function`
- **Signature**: `(view: OrthoView | ViewFrame, p: readonly number[]) => Tuple3`
- **Summary**: `[u, v, w]` of a world point in a view.

### transferSelection

- **Kind**: `function`
- **Signature**: `(reference: EditMesh, faces: readonly number[], target: EditMesh) => { readonly faces: number[]; readonly lost: number; }`
- **Summary**: Carry picked faces of a reference state to another build of the same Pack (other parameter values) for the stability check.

### TreadPlateOptions

- **Kind**: `interface`
- **Signature**: `interface TreadPlateOptions { pitch; height?; lug?; rows?; material? }`

| Member | Required | Type |
|---|---|---|
| `pitch` | yes | `number` |
| `height` | no | `number` |
| `lug` | no | `{ readonly length: number; readonly width: number }` |
| `rows` | no | `number` |
| `material` | no | `string` |

### TriangleBvh

- **Kind**: `class`
- **Signature**: `class TriangleBvh { resetVisits(), dispose(), [Symbol.dispose](), raycast(), nearest(), nearestFiltered() }`

### TRIM_MAP_KINDS

- **Kind**: `const`
- **Signature**: `readonly ["normal", "ao", "height", "curvature", "materialId", "baseColor", "emissive"]`
- **Summary**: The bake map kinds a trim sheet produces for every source kind (a subset of `BakeMapKind`).

### TrimAnalyticSource

- **Kind**: `interface`
- **Signature**: `interface TrimAnalyticSource { kind; height; normal?; material? }`
- **Summary**: A height field stamped directly into the region: no rays, no cage (milliseconds).

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'analytic'` |
| `height` | yes | `(s: number, t: number) => number` |
| `normal` | no | `(s: number, t: number) => readonly [number, number, number]` |
| `material` | no | `string \| ((s: number, t: number) => string)` |

### TrimBakeReport

- **Kind**: `interface`
- **Signature**: `interface TrimBakeReport { bake?; cage; heightRange; emissiveScale; aoDistance; coveredTexels; utilization; sources, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `bake` | no | `ComputeJobReport` |
| `cage` | yes | `{ readonly offset: number; readonly maxRay: number }` |
| `heightRange` | yes | `number` |
| `emissiveScale` | yes | `number` |
| `aoDistance` | yes | `number` |
| `coveredTexels` | yes | `number` |
| `utilization` | yes | `number` |
| `sources` | yes | `Readonly<Record<string, TrimSource['kind']>>` |
| `cacheKey` | no | `string` |

### TrimBakeResult

- **Kind**: `interface`
- **Signature**: `interface TrimBakeResult { textures; references; materials; report; pass; issues; diagnostics }`

| Member | Required | Type |
|---|---|---|
| `textures` | yes | `Partial<Record<TrimMapKind, TextureAsset>>` |
| `references` | yes | `Partial<Record<TrimMapKind, TextureReference>>` |
| `materials` | yes | `readonly { readonly slot: string; readonly color: readonly number[] }[]` |
| `report` | yes | `TrimBakeReport` |
| `pass` | yes | `boolean` |
| `issues` | yes | `BakeResult['issues']` |
| `diagnostics` | yes | `readonly OpDiagnostic[]` |

### TrimBakeSettings

- **Kind**: `interface`
- **Signature**: `interface TrimBakeSettings { maps; samples?; cage?; ao?; slots?; detailNormals?; filter?; mips?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `maps` | yes | `readonly TrimMapKind[]` |
| `samples` | no | `1 \| 4 \| 9 \| 16` |
| `cage` | no | `{ readonly offset?: number; readonly maxRay?: number }` |
| `ao` | no | `{ readonly rays?: number; readonly bias?: number; readonly distance?: number }` |
| `slots` | no | `Readonly<Record<string, BakeSlot>>` |
| `detailNormals` | no | `NormalMode` |
| `filter` | no | `'bspline' \| 'none'` |
| `mips` | no | `boolean` |
| `texture` | no | `TextureSink` |
| `compute` | no | `ComputePolicy` |
| `budget` | no | `number` |
| `signal` | no | `{ readonly aborted: boolean }` |

### TrimCode

- **Kind**: `type`
- **Signature**: `type TrimCode = 'trim-clones' | 'trim-break-even' | 'trim-unused'`
- **Summary**: What a trim report's issues name.

### TrimFamilyUse

- **Kind**: `interface`
- **Signature**: `interface TrimFamilyUse { id; instances; regions; regionsUsed; texels; clones; breakEven? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `instances` | yes | `number` |
| `regions` | yes | `number` |
| `regionsUsed` | yes | `number` |
| `texels` | yes | `number` |
| `clones` | yes | `boolean` |
| `breakEven` | no | `{ readonly savedBytes: number; readonly regionBytes: number; readonly instancesNeeded: number; read…` |

### TrimFit

- **Kind**: `type`
- **Signature**: `type TrimFit = 'metric' | 'fit' | 'tile'`
- **Summary**: How an instance's extent along one region axis becomes UVs.

### TrimFlatSource

- **Kind**: `interface`
- **Signature**: `interface TrimFlatSource { kind; material? }`
- **Summary**: A flat region (recess filler, color swatch): the plane itself.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'flat'` |
| `material` | no | `string` |

### TrimMapKind

- **Kind**: `type`
- **Signature**: `type TrimMapKind = (typeof TRIM_MAP_KINDS)[number]`

### TrimMember

- **Kind**: `interface`
- **Signature**: `interface TrimMember { region; source; alias? }`
- **Summary**: A placed family member with its resolved source (what the bake renders).

| Member | Required | Type |
|---|---|---|
| `region` | yes | `string` |
| `source` | yes | `TrimSource` |
| `alias` | no | `string` |

### TrimMeshSource

- **Kind**: `interface`
- **Signature**: `interface TrimMeshSource { kind; detail; backing? }`
- **Summary**: A high-poly detail baked onto the module plane (the `bake` job through `bakeMaps`).

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'mesh'` |
| `detail` | yes | `Model \| Uint8Array` |
| `backing` | no | `boolean \| { readonly material: string }` |

### TrimModule

- **Kind**: `interface`
- **Signature**: `interface TrimModule { id; size; tiling?; period?; density?; rect?; source?; signature?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `size` | yes | `readonly [number, number]` |
| `tiling` | no | `TrimTiling` |
| `period` | no | `number` |
| `density` | no | `number` |
| `rect` | no | `readonly [number, number, number, number]` |
| `source` | no | `TrimSource \| ((context: TrimSourceContext) => TrimSource)` |
| `signature` | no | `TrimSignature` |
| `scales` | no | `readonly number[]` |
| `variants` | no | `number` |

### TrimRegion

- **Kind**: `interface`
- **Signature**: `interface TrimRegion { sheet; id; family; scale; variant; resolution; rect; uv, … (+6) }`
- **Summary**: One declared region: plain data, safe to hand to generators and journals.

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

### TrimRegionUse

- **Kind**: `interface`
- **Signature**: `interface TrimRegionUse { id; family; scale; variant; instances; faces; mirrored; utilization, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `family` | yes | `string` |
| `scale` | yes | `number` |
| `variant` | yes | `number` |
| `instances` | yes | `number` |
| `faces` | yes | `number` |
| `mirrored` | yes | `number` |
| `utilization` | yes | `number` |
| `density` | yes | `{ readonly min: number; readonly max: number; readonly mean: number }` |
| `densitySpread` | yes | `number` |
| `scaleRange` | yes | `readonly [number, number]` |

### trimReport

- **Kind**: `function`
- **Signature**: `(sheet: TrimSheet, meshes: readonly (Model | Uint8Array)[], options?: TrimReportOptions) => Result<TrimReport, ModelingError>`
- **Summary**: How meshes use a trim sheet: UV islands are attributed to the region holding their UV centroid (a strip by its band), then reported per region (instances, utilization, density spread, scale range, mir

### TrimReport

- **Kind**: `interface`
- **Signature**: `interface TrimReport { pass; regions; families; sheet; issues }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `regions` | yes | `readonly TrimRegionUse[]` |
| `families` | yes | `readonly TrimFamilyUse[]` |
| `sheet` | yes | `{ readonly coverage: number; readonly used: number; readonly instances: number; readonly outside: n…` |
| `issues` | yes | `readonly Issue<TrimCode>[]` |

### TrimReportOptions

- **Kind**: `interface`
- **Signature**: `interface TrimReportOptions { channel?; cloneLimit?; replaced?; bytesPerTriangle?; bytesPerTexel? }`

| Member | Required | Type |
|---|---|---|
| `channel` | no | `'uv0' \| 'uv1'` |
| `cloneLimit` | no | `number` |
| `replaced` | no | `Readonly<Record<string, number>>` |
| `bytesPerTriangle` | no | `number` |
| `bytesPerTexel` | no | `number` |

### trimSheet

- **Kind**: `function`
- **Signature**: `(options: TrimSheetOptions) => Result<TrimSheet, ModelingError>`
- **Summary**: Declare a trim sheet: validate the modules, expand their families (scale buckets x variants), merge members with one dedupe key, and place their regions (strips across the width in declaration order, 

### TrimSheet

- **Kind**: `interface`
- **Signature**: `interface TrimSheet { key; size; padding; block; regions; families; modules; members, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `size` | yes | `number` |
| `padding` | yes | `number` |
| `block` | yes | `number` |
| `regions` | yes | `Readonly<Record<string, TrimRegion>>` |
| `families` | yes | `Readonly<Record<string, readonly TrimRegion[]>>` |
| `modules` | yes | `readonly TrimModule[]` |
| `members` | yes | `readonly TrimMember[]` |
| `metrics` | yes | `TrimSheetMetrics` |

### TrimSheetMetrics

- **Kind**: `interface`
- **Signature**: `interface TrimSheetMetrics { utilization; reserved; fillScale; densitySpread; regions; strips; families; dedupeHits, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `utilization` | yes | `number` |
| `reserved` | yes | `number` |
| `fillScale` | yes | `number` |
| `densitySpread` | yes | `number` |
| `regions` | yes | `number` |
| `strips` | yes | `number` |
| `families` | yes | `number` |
| `dedupeHits` | yes | `number` |
| `dedupeMisses` | yes | `number` |

### TrimSheetOptions

- **Kind**: `interface`
- **Signature**: `interface TrimSheetOptions { key; size; density; modules; padding?; inset?; block?; fill? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `size` | yes | `number` |
| `density` | yes | `number` |
| `modules` | yes | `readonly TrimModule[]` |
| `padding` | no | `UvPadding` |
| `inset` | no | `number` |
| `block` | no | `number` |
| `fill` | no | `boolean \| { readonly grow: number }` |

### TrimSignature

- **Kind**: `interface`
- **Signature**: `interface TrimSignature { id; params }`
- **Summary**: Canonical identity of a module's detail: a generator id and its parameters.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `params` | yes | `Readonly<Record<string, number \| string \| boolean>>` |

### TrimSource

- **Kind**: `type`
- **Signature**: `type TrimSource = TrimMeshSource | TrimAnalyticSource | TrimFlatSource`

### TrimSourceContext

- **Kind**: `interface`
- **Signature**: `interface TrimSourceContext { variant; scale }`
- **Summary**: Which family member a source factory builds.

| Member | Required | Type |
|---|---|---|
| `variant` | yes | `number` |
| `scale` | yes | `number` |

### TrimTiling

- **Kind**: `type`
- **Signature**: `type TrimTiling = 'none' | 'u'`
- **Summary**: 'none': a cell; 'u': a strip spanning the sheet width that repeats along u (sample with repeat addressing).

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

### TripletList

- **Kind**: `class`
- **Signature**: `class TripletList { add(), toCsr() }`
- **Summary**: Coordinate triplets collected by an assembler before compression.

### TrueTypeFont

- **Kind**: `interface`
- **Signature**: `interface TrueTypeFont { unitsPerEm; glyphCount; variable; hasVerticalMetrics; ascender; descender; glyphId; glyphInfo, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `unitsPerEm` | yes | `number` |
| `glyphCount` | yes | `number` |
| `variable` | yes | `boolean` |
| `hasVerticalMetrics` | yes | `boolean` |
| `ascender` | yes | `number` |
| `descender` | yes | `number` |
| `glyphId` | yes | `(codePoint: number) => Result<number, ModelingError>` |
| `glyphInfo` | yes | `(glyphId: number) => Result<GlyphInfo, ModelingError>` |
| `glyphRings` | yes | `(glyphId: number, tolerance: number) => Result<readonly (readonly Point2[])[], ModelingError>` |

### TS_BACKEND_IDENTITY

- **Kind**: `const`
- **Signature**: `"forgeax-modeling-ts@823868a64f88a132"`
- **Summary**: Cache identity of the built-in backend, derived from its source (see kernel-digest.ts).

### tsBackend

- **Kind**: `const`
- **Signature**: `ComputeBackend`
- **Summary**: Built-in `boolean` (Rust BSP CSG) and `region` compute backend.

### tsBakeBackend

- **Kind**: `const`
- **Signature**: `ComputeBackend`
- **Summary**: CPU bake compute backend (single-authority Rust WASM execution).

### TsEditMeshStore

- **Kind**: `class`
- **Signature**: `class TsEditMeshStore { views(), channelViews(), bumpShapeStamp(), addVertex(), removeVertex(), setPosition(), addFace(), removeFace() }`
- **Summary**: Pure TypeScript EditMeshStore backing (full TS fallback and differential baseline).

### tsProcessBackend

- **Kind**: `const`
- **Signature**: `ComputeBackend`
- **Summary**: TypeScript baseline of the mesh-processing jobs: `voxel` (narrow-band SDF and Surface Nets) and `remesh` (QEM simplification and isotropic remeshing).

### tsSkinBackend

- **Kind**: `const`
- **Signature**: `ComputeBackend`
- **Summary**: Built-in `skin.bind` compute backend backed directly by the Rust FXEM kernel.

### tsSubdivideBackend

- **Kind**: `const`
- **Signature**: `ComputeBackend`
- **Summary**: Built-in `subdivide` compute backend backed directly by the Rust FXEM kernel.

### tsUvBackend

- **Kind**: `const`
- **Signature**: `ComputeBackend`
- **Summary**: TypeScript baseline of the solve and UV jobs: CG / Jacobi-PCG / CGLS sparse solves, per-seam LSCM or ExpMap unwrap, skyline pack and PatchBuilder-style charting.

### Tuple3

- **Kind**: `type`
- **Signature**: `type Tuple3 = [number, number, number]`

### TwistOptions

- **Kind**: `interface`
- **Signature**: `interface TwistOptions { angle }`

| Member | Required | Type |
|---|---|---|
| `angle` | yes | `number` |

### TYRE_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly treadFraction: readonly [0.5, 1]; readonly grooves: readonly [0, 6]; readonly grooveDepth: readonly [0.001, 0.02]; readonly grooveWidth: readonly [0.001, 0.025]; readonly shoulderRadius: r…`
- **Summary**: Tyre recipe limits; tread and bead dimensions have dependent limits.

### TYRE_SIZE_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly sectionWidth: readonly [0.05, 0.6]; readonly aspectRatio: readonly [0.1, 1]; readonly rimDiameter: readonly [0.2, 0.8]; readonly loadIndex: readonly [1, 999]; }`
- **Summary**: Accepted base magnitudes for an ISO metric tyre designation.

### TyreDimensions

- **Kind**: `type`
- **Signature**: `type TyreDimensions = Pick<TyreSize, 'sectionWidth' | 'aspectRatio' | 'rimDiameter'>`
- **Summary**: A tyre given by its measurements (meters; aspect ratio as a fraction) instead of a code.

### TyreOptions

- **Kind**: `interface`
- **Signature**: `interface TyreOptions { size; treadWidth?; grooves?; grooveDepth?; grooveWidth?; shoulderRadius?; rimWidth?; segments? }`
- **Summary**: Meridional revolved tyre, with its axle on +Y and its contact at -Z.

| Member | Required | Type |
|---|---|---|
| `size` | yes | `string \| TyreDimensions` |
| `treadWidth` | no | `number` |
| `grooves` | no | `number` |
| `grooveDepth` | no | `number` |
| `grooveWidth` | no | `number` |
| `shoulderRadius` | no | `number` |
| `rimWidth` | no | `number` |
| `segments` | no | `number` |

### tyreSize

- **Kind**: `function`
- **Signature**: `(code: string) => Result<TyreSize, ModelingError>`
- **Summary**: Parse an ISO metric tyre code such as `225/45R17` into meters.

### TyreSize

- **Kind**: `interface`
- **Signature**: `interface TyreSize { sectionWidth; aspectRatio; construction; rimDiameter; sidewall; overallDiameter; circumference; loadIndex?, … (+1) }`
- **Summary**: ISO metric tyre measurements, converted to meters.

| Member | Required | Type |
|---|---|---|
| `sectionWidth` | yes | `number` |
| `aspectRatio` | yes | `number` |
| `construction` | yes | `'R' \| 'D' \| 'B'` |
| `rimDiameter` | yes | `number` |
| `sidewall` | yes | `number` |
| `overallDiameter` | yes | `number` |
| `circumference` | yes | `number` |
| `loadIndex` | no | `number` |
| `speedSymbol` | no | `string` |

### UnroutableMount

- **Kind**: `interface`
- **Signature**: `interface UnroutableMount { joint; what; parts }`
- **Summary**: A place the hardware could not reach without passing through a part or other hardware.

| Member | Required | Type |
|---|---|---|
| `joint` | yes | `string` |
| `what` | yes | `'element' \| 'arm' \| 'standoff'` |
| `parts` | yes | `readonly string[]` |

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

### UvCheckerOptions

- **Kind**: `interface`
- **Signature**: `interface UvCheckerOptions { size?; cells? }`

| Member | Required | Type |
|---|---|---|
| `size` | no | `number` |
| `cells` | no | `number` |

### uvCheckerTexture

- **Kind**: `function`
- **Signature**: `(options?: UvCheckerOptions) => Result<TextureAsset, ModelingError>`
- **Summary**: UV test texture: `cells` x `cells` checker squares whose light squares are tinted by position (red grows with u, green with v), so mirroring, rotation and stretching are visible.

### UvHeatmapOptions

- **Kind**: `interface`
- **Signature**: `interface UvHeatmapOptions { metric; size?; limit?; channel? }`

| Member | Required | Type |
|---|---|---|
| `metric` | yes | `'density' \| 'stretch'` |
| `size` | no | `number` |
| `limit` | no | `number` |
| `channel` | no | `CornerChannelName` |

### uvHeatmapTexture

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options: UvHeatmapOptions) => Result<TextureAsset, ModelingError>`
- **Summary**: Density or stretch heat map of a UV channel, read from `measureUv` (no second metric pass).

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

### UvMeasurement

- **Kind**: `interface`
- **Signature**: `interface UvMeasurement { faceIsland; faceStretch; faceDensity; islands; stretchL2; stretchLinf; areaDistortion; texelDensityDispersion, … (+2) }`
- **Summary**: Distortion facts of a whole UV channel (islands from equal corner values).

| Member | Required | Type |
|---|---|---|
| `faceIsland` | yes | `Int32Array` |
| `faceStretch` | yes | `Float32Array` |
| `faceDensity` | yes | `Float32Array` |
| `islands` | yes | `readonly Omit<UvIslandMetrics, 'iterations' \| 'residual'>[]` |
| `stretchL2` | yes | `number` |
| `stretchLinf` | yes | `number` |
| `areaDistortion` | yes | `number` |
| `texelDensityDispersion` | yes | `number` |
| `flipped` | yes | `number` |
| `zeroArea` | yes | `number` |

### uvOverlapPairs

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, faces: readonly number[], channel?: CornerChannelName) => [number, number][]`
- **Summary**: Pairs of different faces whose `channel` triangles overlap in their interiors (exact 2D predicates, sweep over u).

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

### validateMesh

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, tolerance: number, options?: ValidateOptions) => ValidationReport`
- **Summary**: Check the half-edge invariants and the geometric facts that the modeling contract relies on.

### ValidateOptions

- **Kind**: `interface`
- **Signature**: `interface ValidateOptions { strict?; minThickness?; slivers?; shells?; uniqueUv?; contacts?; surfaceQuality?; layout?, … (+8) }`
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
| `shutLines` | no | `ShutLineOptions` |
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

### valueNoise

- **Kind**: `function`
- **Signature**: `(u: number, v: number, period: number, seed?: number) => number`
- **Summary**: Tileable value noise with `period` lattice cells per tile, at tile coordinates in [0, 1).

### VertSelector

- **Kind**: `type`
- **Signature**: `type VertSelector = Selector<'vert'>`

### ViewFrame

- **Kind**: `interface`
- **Signature**: `interface ViewFrame { right; up; toward }`
- **Summary**: Right-handed view frame: `right` and `up` span the drawing plane, `toward` points from the subject to the viewer (`right x up = toward`).

| Member | Required | Type |
|---|---|---|
| `right` | yes | `Tuple3` |
| `up` | yes | `Tuple3` |
| `toward` | yes | `Tuple3` |

### ViewLinesOptions

- **Kind**: `interface`
- **Signature**: `interface ViewLinesOptions { id; creaseAngle?; sharp?; workLimit? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `creaseAngle` | no | `number` |
| `sharp` | no | `boolean` |
| `workLimit` | no | `number` |

### VISIBILITY_FINDINGS

- **Kind**: `const`
- **Signature**: `readonly ["detail-seen", "tool-seen", "form-hidden"]`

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

### WasherOptions

- **Kind**: `interface`
- **Signature**: `interface WasherOptions { size; segments? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `MetricSize` |
| `segments` | no | `number` |

### WatertightOptions

- **Kind**: `interface`
- **Signature**: `interface WatertightOptions { open?; radius?; table?; reference? }`

| Member | Required | Type |
|---|---|---|
| `open` | no | `EdgeSelector` |
| `radius` | no | `number` |
| `table` | no | `readonly DtsRow[]` |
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

### WebGpuDeviceLike

- **Kind**: `value`
- **Signature**: `any`

### WebGpuSurfaceAccelerator

- **Kind**: `value`
- **Signature**: `any`

### WELD_NUT_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly size: readonly [0.003, 0.024]; readonly acrossFlats: readonly [0.0055, 0.036]; readonly height: readonly [0.001, 0.04]; readonly pilotDiameter: readonly [0.003, 0.035]; readonly pilotHeigh…`
- **Summary**: Projection weld-nut size and feature ranges (meters unless noted).

### WeldBeadOptions

- **Kind**: `interface`
- **Signature**: `interface WeldBeadOptions { width; height?; ripple?; band?; material? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | no | `number` |
| `ripple` | no | `{ readonly pitch: number; readonly depth: number }` |
| `band` | no | `number` |
| `material` | no | `string` |

### WeldNutOptions

- **Kind**: `interface`
- **Signature**: `interface WeldNutOptions { size; shape; height?; pilot?; projections?; segments? }`
- **Summary**: Options for a hexagonal or square metric projection weld nut.

| Member | Required | Type |
|---|---|---|
| `size` | yes | `MetricSize` |
| `shape` | yes | `'hex' \| 'square'` |
| `height` | no | `number` |
| `pilot` | no | `WeldNutPilot` |
| `projections` | no | `number` |
| `segments` | no | `number` |

### WeldNutPilot

- **Kind**: `interface`
- **Signature**: `interface WeldNutPilot { diameter; height }`
- **Summary**: Optional locating collar dimensions for a projection weld nut (meters).

| Member | Required | Type |
|---|---|---|
| `diameter` | yes | `number` |
| `height` | yes | `number` |

### WHEEL_RIM_RANGES

- **Kind**: `const`
- **Signature**: `{ readonly diameter: readonly [0.25, 0.8]; readonly width: readonly [0.08, 0.45]; readonly offset: readonly [-0.25, 0.25]; readonly pcd: readonly [0.04, 0.3]; readonly bolts: readonly [3, 8]; readonl…`
- **Summary**: Declared rim limits; hole fit and spoke clearance are checked against the hub geometry.

### WheelRimOptions

- **Kind**: `interface`
- **Signature**: `interface WheelRimOptions { diameter; width; offset; pcd; bolts; boltHole?; centerBore; spokes, … (+5) }`
- **Summary**: Wheel barrel about +Y: positive ET and the street/outboard side point toward +Y.

| Member | Required | Type |
|---|---|---|
| `diameter` | yes | `number` |
| `width` | yes | `number` |
| `offset` | yes | `number` |
| `pcd` | yes | `number` |
| `bolts` | yes | `number` |
| `boltHole` | no | `number` |
| `centerBore` | yes | `number` |
| `spokes` | yes | `number` |
| `spokeWidth` | no | `number` |
| `hubDiameter` | no | `number` |
| `flangeHeight` | no | `number` |
| `barrelThickness` | no | `number` |
| `segments` | no | `number` |

### WorkMeter

- **Kind**: `class`
- **Signature**: `class WorkMeter { slice(), absorb(), spend() }`
- **Summary**: Work budget and cooperative cancellation shared by every backend loop.

### WorleyModeName

- **Kind**: `value`
- **Signature**: `any`

### Worst

- **Kind**: `interface`
- **Signature**: `interface Worst { value; t; point }`
- **Summary**: Where the largest deviation of one measure occurs: side parameter (normalized) and point.

| Member | Required | Type |
|---|---|---|
| `value` | yes | `number` |
| `t` | yes | `number` |
| `point` | yes | `Tuple3` |

### WovenClothOptions

- **Kind**: `interface`
- **Signature**: `interface WovenClothOptions { ground; stripe; texture; placement?; key? }`

| Member | Required | Type |
|---|---|---|
| `ground` | yes | `readonly [number, number, number]` |
| `stripe` | yes | `readonly [number, number, number]` |
| `texture` | yes | `TextureSink` |
| `placement` | no | `TexturePlacement` |
| `key` | no | `string` |

### ZebraOptions

- **Kind**: `interface`
- **Signature**: `interface ZebraOptions { eye?; direction?; right; up; width?; orientation?; refine? }`

| Member | Required | Type |
|---|---|---|
| `eye` | no | `Tuple3` |
| `direction` | no | `Tuple3` |
| `right` | yes | `Tuple3` |
| `up` | yes | `Tuple3` |
| `width` | no | `number` |
| `orientation` | no | `number` |
| `refine` | no | `number` |

### zebraStripes

- **Kind**: `function`
- **Signature**: `(field: SurfaceField, surfaces: readonly NurbsSurface[], options: ZebraOptions) => Result<ColoredTriangles, ModelingError>`
- **Summary**: Zebra stripes: each point reflects the view ray about its normal, and the reflected direction's angle around the stripe axis picks a stripe of a cylinder of parallel light tubes.
