# @forgeax/engine/modeling

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 1089 个导出

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling';
```

## 导出符号

### Affine

- **类型**: `type`
- **签名**: `type Affine = readonly number[]`
- **说明**: Row-major 3x4 rigid transform: `[r00 r01 r02 tx r10 r11 r12 ty r20 r21 r22 tz]`.

### AnalyticFallback

- **类型**: `type`
- **签名**: `type AnalyticFallback = | 'no-patches' | 'detail-not-patches' | 'tiled-detail' | 'detail-moved' | 'mismatch'`
- **说明**: Why a group is ray-baked in an analytic bake.

### AnalyticMap

- **类型**: `type`
- **签名**: `type AnalyticMap = 'position' | 'normal' | 'height'`
- **说明**: The analytic maps whose deviation from the ray bake is measured.

### AnalyticOptions

- **类型**: `interface`
- **签名**: `interface AnalyticOptions { verify?; patches?; domain? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `verify` | 否 | `AnalyticVerify` |
| `patches` | 否 | `readonly AnalyticPatch[]` |
| `domain` | 否 | `CornerChannelName` |

### AnalyticPatch

- **类型**: `interface`
- **签名**: `interface AnalyticPatch { kind; name; surface; chord; angle }`
- **说明**: A patch the analytic bake (BK63) evaluates exactly.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'nurbs'` |
| `name` | 是 | `string` |
| `surface` | 是 | `NurbsSurface` |
| `chord` | 是 | `number` |
| `angle` | 是 | `number` |

### AnalyticVerify

- **类型**: `type`
- **签名**: `type AnalyticVerify = 'off' | 'sample' | 'all'`
- **说明**: How many analytic texels the ray bake re-derives: none, a stratified sample, or all of them.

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

### ApproximateOptions

- **类型**: `interface`
- **签名**: `interface ApproximateOptions { controlPoints }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `controlPoints` | 是 | `number` |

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

### ArrayOptions

- **类型**: `type`
- **签名**: `type ArrayOptions = | { readonly linear: { readonly count: number; readonly offset: Tuple3 } } | { readonly radial: { readonly count: number; readonly axis: Axis | Tuple3; readonly angle?: number; re…`
- **说明**: Copy placement.

### ASSET_OUTPUT_PROFILES

- **类型**: `const`
- **签名**: `Readonly<Record<AssetOutputProfileId, AssetOutputProfile>>`
- **说明**: Initial estimates, not calibrated on devices or frame budgets.

### AssetBudgetCode

- **类型**: `type`
- **签名**: `type AssetBudgetCode = | 'budget-triangles' | 'budget-vertices' | 'budget-materials' | 'uv-coverage-low' | 'uv-overlap' | 'uv-out-of-range' | 'budget-texel-spread' | 'budget-degenerate' | 'budget-tex…`

### AssetMaterialUv

- **类型**: `interface`
- **签名**: `interface AssetMaterialUv { material; triangles; uvCoverage; uvOverlap }`
- **说明**: UV facts of one material slot, namespaced per part as `${partId}/${slotName}`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `triangles` | 是 | `number` |
| `uvCoverage` | 是 | `number` |
| `uvOverlap` | 是 | `number` |

### AssetOutputProfile

- **类型**: `interface`
- **签名**: `interface AssetOutputProfile { maxTriangles; maxVertices; maxMaterials; maxTextureBytes?; uniqueUv; minUvCoverage; maxUvOverlap; maxUvOutOfRange, … (+2) }`
- **说明**: Budget of one exported output form.

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxTriangles` | 是 | `number` |
| `maxVertices` | 是 | `number` |
| `maxMaterials` | 是 | `number` |
| `maxTextureBytes` | 否 | `number` |
| `uniqueUv` | 是 | `boolean` |
| `minUvCoverage` | 是 | `number` |
| `maxUvOverlap` | 是 | `number` |
| `maxUvOutOfRange` | 是 | `number` |
| `maxTexelSpread` | 是 | `number` |
| `maxDegenerate` | 是 | `number` |

### AssetOutputProfileId

- **类型**: `type`
- **签名**: `type AssetOutputProfileId = | 'mobile-hero' | 'mobile-prop' | 'mobile-scenery' | 'desktop-hero'`

### AssetPart

- **类型**: `interface`
- **签名**: `interface AssetPart { id; mesh }`
- **说明**: One exported mesh of an asset, identified by a stable part id.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `mesh` | 是 | `MeshAsset` |

### AssetsJob

- **类型**: `interface`
- **签名**: `interface AssetsJob { kind; name; module?; fingerprint?; build }`
- **说明**: A program whose outputs are ordinary assets under Pack output keys (a Pack build that outgrows the Pack budget: meshes, LODs, baked textures, materials).

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'assets'` |
| `name` | 是 | `string` |
| `module` | 否 | `string` |
| `fingerprint` | 否 | `JsonValue` |
| `build` | 是 | `( params: P, context: { readonly packageId: PackageId; readonly cache?: ByteCache }, ) => \| Result<…` |

### AssetsJobError

- **类型**: `interface`
- **签名**: `interface AssetsJobError { code; expected }`
- **说明**: The failure of an assets job: its outputs come from several owners (modeling, LOD generation, materials), so any structured error; the cooker reports `code: expected`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |

### assetsJobOutputs

- **类型**: `function`
- **签名**: `<P extends object>(job: AssetsJob<P>, options: { readonly key: string; readonly packageId: PackageId; readonly params: P; }) => Promise<Result<readonly string[], ModelingError | AssetsJobError>>`
- **说明**: The output keys of an assets job, by running it once (offline, like `rigJobOutputs`).

### assetsJobSources

- **类型**: `function`
- **签名**: `<P extends object>(job: AssetsJob<P>, options: SetSourceOptions<P>) => Promise<Result<Readonly<Record<string, PackCookSource | Asset>>, ModelingError | AssetsJobError>>`
- **说明**: Pack outputs of an assets job as `modeling-mesh-job` PackCookSources, one per key in `outputs` (from `assetsJobOutputs`, written next to the Pack): the build returns at once and the cooker builds the 

### assetStats

- **类型**: `function`
- **签名**: `(parts: readonly AssetPart[], options?: AssetStatsOptions) => Result<AssetStats, ModelingError>`
- **说明**: Measures a finished asset made of one or more exported parts.

### AssetStats

- **类型**: `interface`
- **签名**: `interface AssetStats { parts; triangles; vertices; materials; uvCoverage; uvOverlap; uvOutOfRange; perMaterial, … (+4) }`
- **说明**: Measured facts of a finished asset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `number` |
| `triangles` | 是 | `number` |
| `vertices` | 是 | `number` |
| `materials` | 是 | `number` |
| `uvCoverage` | 是 | `number` |
| `uvOverlap` | 是 | `number` |
| `uvOutOfRange` | 是 | `number` |
| `perMaterial` | 是 | `readonly AssetMaterialUv[]` |
| `texelSpread` | 是 | `number` |
| `degenerateTriangles` | 是 | `number` |
| `rawBytes` | 是 | `number` |
| `quantizedBytes` | 是 | `number` |

### AssetStatsOptions

- **类型**: `interface`
- **签名**: `interface AssetStatsOptions { uvGridSize? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uvGridSize` | 否 | `number` |

### atlasBleedReport

- **类型**: `function`
- **签名**: `(owner: Int32Array, chart: Uint8Array, grid: AtlasGrid, protectMip?: number) => AtlasBleedReport`

### AtlasBleedReport

- **类型**: `interface`
- **签名**: `interface AtlasBleedReport { levels; protectMip; protectedBleed; pass }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `levels` | 是 | `readonly number[]` |
| `protectMip` | 是 | `number` |
| `protectedBleed` | 是 | `number` |
| `pass` | 是 | `boolean` |

### AtlasGrid

- **类型**: `interface`
- **签名**: `interface AtlasGrid { w; h; u; v }`
- **说明**: Shared 2D UV atlas operators: owner-aware chart dilation (nearest/ring gutter fill), mip-bleed verification, and standalone TextureAsset atlas dilation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `w` | 是 | `number` |
| `h` | 是 | `number` |
| `u` | 是 | `boolean` |
| `v` | 是 | `boolean` |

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

### BackendOutput

- **类型**: `interface`
- **签名**: `interface BackendOutput { status; outputs; provenance; metrics; locations }`
- **说明**: What a backend returns; the job runner adds the report identity fields.

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'ok' \| 'partial'` |
| `outputs` | 是 | `readonly Uint8Array[]` |
| `provenance` | 是 | `ComputeJobProvenance[K]` |
| `metrics` | 是 | `Readonly<Record<string, number>>` |
| `locations` | 是 | `readonly ComputeLocation[]` |

### BAKE_CHECKS

- **类型**: `const`
- **签名**: `readonly ["sharp-not-seam", "subpixel-bevel"]`
- **说明**: The mesh-time checks `validate({ bake })` runs (default all of them).

### BAKE_COOK_KIND

- **类型**: `const`
- **签名**: `"modeling-bake"`
- **说明**: Pack custom-source kind and NativeCooker key of a deferred bake.

### BAKE_MAP_KINDS

- **类型**: `const`
- **签名**: `readonly BakeMapKind[]`

### BAKE_TILE

- **类型**: `const`
- **签名**: `32`
- **说明**: Texels per side of a bake tile.

### BakeAnalyticParams

- **类型**: `interface`
- **签名**: `interface BakeAnalyticParams { verify; domain; detailDomain; patches }`
- **说明**: The analytic bake of a job: exact position, normal and height where the base carries the patch domain.

| 成员 | 必填 | 类型 |
|---|---|---|
| `verify` | 是 | `AnalyticVerify` |
| `domain` | 是 | `CornerChannelName` |
| `detailDomain` | 是 | `CornerChannelName` |
| `patches` | 是 | `readonly AnalyticPatch[]` |

### BakeAnalyticReport

- **类型**: `interface`
- **签名**: `interface BakeAnalyticReport { verify; analyticSamples; raySamples; maps; groups; mismatches }`
- **说明**: Report of an analytic bake (BK63).

| 成员 | 必填 | 类型 |
|---|---|---|
| `verify` | 是 | `AnalyticVerify` |
| `analyticSamples` | 是 | `number` |
| `raySamples` | 是 | `number` |
| `maps` | 是 | `readonly { readonly map: AnalyticMap; readonly verified: number; readonly max: number; readonly p99…` |
| `groups` | 是 | `readonly { readonly id: string; readonly patches: readonly string[]; readonly analytic: boolean; re…` |
| `mismatches` | 是 | `readonly { readonly group: string; readonly patch: string; readonly map: AnalyticMap; readonly wors…` |

### BakeBounds

- **类型**: `interface`
- **签名**: `interface BakeBounds { min; max }`
- **说明**: Axis-aligned box in the bake's units (meters).

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `readonly [number, number, number]` |
| `max` | 是 | `readonly [number, number, number]` |

### BakeCage

- **类型**: `interface`
- **签名**: `interface BakeCage { offset; maxRay }`
- **说明**: Cage extent of a group: rays start `offset` meters outside the base along the direction field and travel at most `maxRay` meters (so they reach `maxRay - offset` below it).

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number \| 'auto'` |
| `maxRay` | 是 | `number \| 'auto'` |

### BakeCageGroupPlan

- **类型**: `interface`
- **签名**: `interface BakeCageGroupPlan { id; offset; maxRay; aoDistance; thicknessDistance; direction; detailTriangles; steepArea, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `offset` | 是 | `number` |
| `maxRay` | 是 | `number` |
| `aoDistance` | 是 | `number` |
| `thicknessDistance` | 是 | `number` |
| `direction` | 是 | `BakeDirection` |
| `detailTriangles` | 是 | `number` |
| `steepArea` | 是 | `number` |
| `strayParts` | 是 | `number` |
| `strayGap` | 是 | `number` |
| `strayInfo` | 是 | `readonly BakeCageStrayPart[]` |

### BakeCageOptions

- **类型**: `interface`
- **签名**: `interface BakeCageOptions { base; detail; cage?; direction?; tags?; groups?; normals?; detailNormals?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `base` | 是 | `Model \| Uint8Array` |
| `detail` | 是 | `Model \| Uint8Array` |
| `cage` | 否 | `Partial<BakeCage>` |
| `direction` | 否 | `BakeDirection` |
| `tags` | 否 | `{ readonly groupPrefix?: string; readonly floater?: string }` |
| `groups` | 否 | `Readonly<Record<string, BakeGroupSettings>>` |
| `normals` | 否 | `NormalMode` |
| `detailNormals` | 否 | `NormalMode` |
| `ao` | 否 | `BakeSettings['ao']` |
| `thickness` | 否 | `BakeSettings['thickness']` |
| `height` | 否 | `BakeSettings['height']` |
| `position` | 否 | `BakeSettings['position']` |
| `wrap` | 否 | `BakeSettings['wrap']` |
| `backend` | 否 | `'auto' \| 'rust' \| 'ts'` |

### BakeCagePlan

- **类型**: `interface`
- **签名**: `interface BakeCagePlan { diagonal; heightRange; positionBounds; emissiveScale; uvReady; groups; strayParts; maxSteepArea, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `diagonal` | 是 | `number` |
| `heightRange` | 是 | `readonly [number, number]` |
| `positionBounds` | 是 | `BakeBounds` |
| `emissiveScale` | 是 | `number` |
| `uvReady` | 是 | `boolean` |
| `groups` | 是 | `readonly BakeCageGroupPlan[]` |
| `strayParts` | 是 | `number` |
| `maxSteepArea` | 是 | `number` |
| `issues` | 是 | `readonly Issue<BakeTimeCheck>[]` |
| `pass` | 是 | `boolean` |

### BakeCageStrayPart

- **类型**: `interface`
- **签名**: `interface BakeCageStrayPart { gap; faces; bounds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gap` | 是 | `number` |
| `faces` | 是 | `readonly number[]` |
| `bounds` | 是 | `BakeBounds` |

### BakeCheck

- **类型**: `type`
- **签名**: `type BakeCheck = | 'sharp-not-seam' | 'subpixel-bevel' | 'ray-miss' | 'steep-wall' | 'mip-bleed' | 'stack-conflict' | 'opacity-coverage' | 'cage-clip' | 'stray-detail' | 'tangent-seam' | 'analytic-mi…`
- **说明**: The BK-V check catalogue, one union over two stages.

### BakeClipCluster

- **类型**: `interface`
- **签名**: `interface BakeClipCluster { side; samples; worst; bounds; baseFaces; baseFaceCount; detailFaces; detailFaceCount }`
- **说明**: Clipped samples of one feature (audit A1).

| 成员 | 必填 | 类型 |
|---|---|---|
| `side` | 是 | `'above' \| 'below'` |
| `samples` | 是 | `number` |
| `worst` | 是 | `number` |
| `bounds` | 是 | `BakeBounds` |
| `baseFaces` | 是 | `readonly number[]` |
| `baseFaceCount` | 是 | `number` |
| `detailFaces` | 是 | `readonly number[]` |
| `detailFaceCount` | 是 | `number` |

### BakeCookInput

- **类型**: `interface`
- **签名**: `interface BakeCookInput { guid; source }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `source` | 是 | `unknown` |

### BakeCookSource

- **类型**: `interface`
- **签名**: `interface BakeCookSource { version; map; params; mips; base; detail }`
- **说明**: The serialized source of one deferred map: JSON only, so every transport keeps it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `typeof SOURCE_VERSION` |
| `map` | 是 | `BakeMapKind` |
| `params` | 是 | `BakeJobParams` |
| `mips` | 是 | `boolean` |
| `base` | 是 | `string` |
| `detail` | 是 | `string` |

### bakeCorrespond

- **类型**: `function`
- **签名**: `(options: BakeCorrespondOptions) => Result<BakeCorrespondence, ModelingError>`
- **说明**: Resolve base-to-detail primary correspondence once on CPU via the Rust kernel, producing an immutable `BakeCorrespondence` reusable across any `evaluateBakeMaps` passes.

### BakeCorrespondence

- **类型**: `interface`
- **签名**: `interface BakeCorrespondence { version; backend; resolution; samples; covered; coverage; rayHits; nearest, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `1` |
| `backend` | 是 | `'ts' \| 'rust' \| 'webgpu'` |
| `resolution` | 是 | `readonly [number, number]` |
| `samples` | 是 | `1 \| 4 \| 9 \| 16` |
| `covered` | 是 | `number` |
| `coverage` | 是 | `number` |
| `rayHits` | 是 | `number` |
| `nearest` | 是 | `number` |
| `heightRange` | 是 | `readonly [number, number]` |
| `positionBounds` | 是 | `BakeBounds` |
| `stack` | 是 | `BakeStack` |
| `handedness` | 是 | `BakeHandedness` |
| `groups` | 是 | `readonly BakeGroupReport[]` |
| `issues` | 是 | `readonly Issue<BakeTimeCheck>[]` |
| `pass` | 是 | `boolean` |
| `cacheKey` | 是 | `string` |
| `_state` | 是 | `{ readonly sourceOptions: BakeOptions; readonly baseRequest: ComputeJobRequest<'bake'>; readonly wo…` |

### BakeCorrespondOptions

- **类型**: `interface`
- **签名**: `interface BakeCorrespondOptions { base; detail; resolution; cage?; direction?; tags?; groups?; samples?, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `base` | 是 | `Model \| Uint8Array` |
| `detail` | 是 | `Model \| Uint8Array` |
| `resolution` | 是 | `number \| readonly [number, number]` |
| `cage` | 否 | `Partial<BakeCage>` |
| `direction` | 否 | `BakeDirection` |
| `tags` | 否 | `{ readonly groupPrefix?: string; readonly floater?: string }` |
| `groups` | 否 | `Readonly<Record<string, BakeGroupSettings>>` |
| `samples` | 否 | `1 \| 4 \| 9 \| 16` |
| `normals` | 否 | `NormalMode` |
| `detailNormals` | 否 | `NormalMode` |
| `height` | 否 | `BakeSettings['height']` |
| `position` | 否 | `BakeSettings['position']` |
| `wrap` | 否 | `BakeSettings['wrap']` |
| `rawCage` | 否 | `boolean` |
| `analytic` | 否 | `BakeSettings['analytic']` |
| `ao` | 否 | `BakeSettings['ao']` |
| `thickness` | 否 | `BakeSettings['thickness']` |
| `compute` | 否 | `ComputePolicy` |
| `backend` | 否 | `'auto' \| 'rust' \| 'ts'` |
| `budget` | 否 | `number` |
| `signal` | 否 | `{ readonly aborted: boolean }` |

### bakeCorrespondWithGpu

- **类型**: `function`
- **签名**: `(options: BakeCorrespondOptions, device: GPUDevice) => Promise<Result<BakeCorrespondence, ModelingError>>`
- **说明**: Resolve base-to-detail primary correspondence once on WebGPU (WASM batch SAH BVH + single-submission `correspondOnly` compute pass), falling back to CPU `bakeCorrespond` for `samples > 1`, wrapped UVs

### BakeDirection

- **类型**: `type`
- **签名**: `type BakeDirection = | 'averaged' | 'shading' | 'face' | { readonly face: string } | { readonly blend: number }`
- **说明**: Ray direction field of the correspondence: `averaged` casts along the position-welded, angle-weighted vertex normals of each group (smooth cage: continuous across hard edges), `shading` along the base

### BakedMeshMapSet

- **类型**: `interface`
- **签名**: `interface BakedMeshMapSet { width; height; coveredTexels; ao?; curvature?; normal?; materialMask?; position?, … (+2) }`
- **说明**: Structural contract for the set of baked float images returned by `bakeMeshMaps`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `coveredTexels` | 是 | `number` |
| `ao` | 否 | `RustImageBuffer` |
| `curvature` | 否 | `RustImageBuffer` |
| `normal` | 否 | `RustImageBuffer` |
| `materialMask` | 否 | `RustImageBuffer` |
| `position` | 否 | `RustImageBuffer` |
| `worldNormal` | 否 | `RustImageBuffer` |
| `dispose` | 是 | `() => void` |

### BakedSurface

- **类型**: `interface`
- **签名**: `interface BakedSurface { size; coveredTexels; ao; curvature; normal; position; worldNormal }`
- **说明**: The mesh-driven maps of one atlas, each `size` square.

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `number` |
| `coveredTexels` | 是 | `number` |
| `ao` | 是 | `SurfaceImage` |
| `curvature` | 是 | `SurfaceImage` |
| `normal` | 是 | `SurfaceImage` |
| `position` | 是 | `SurfaceImage` |
| `worldNormal` | 是 | `SurfaceImage` |

### BakeEvalOptions

- **类型**: `interface`
- **签名**: `interface BakeEvalOptions { maps; filter?; gutter?; protectMip?; ao?; thickness?; slots?; edgeWear?, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maps` | 是 | `readonly BakeMapKind[]` |
| `filter` | 否 | `'bspline' \| 'none'` |
| `gutter` | 否 | `number \| 'fill'` |
| `protectMip` | 否 | `number` |
| `ao` | 否 | `BakeSettings['ao']` |
| `thickness` | 否 | `BakeSettings['thickness']` |
| `slots` | 否 | `BakeSettings['slots']` |
| `edgeWear` | 否 | `BakeSettings['edgeWear']` |
| `cavity` | 否 | `BakeSettings['cavity']` |
| `height` | 否 | `BakeSettings['height']` |
| `position` | 否 | `BakeSettings['position']` |
| `opacity` | 否 | `BakeSettings['opacity']` |
| `resample` | 否 | `TextureAsset` |
| `mips` | 否 | `boolean` |
| `texture` | 否 | `TextureSink` |
| `key` | 否 | `string` |
| `budget` | 否 | `number` |
| `signal` | 否 | `{ readonly aborted: boolean }` |

### BakeExecutor

- **类型**: `type`
- **签名**: `type BakeExecutor = ( request: ComputeJobRequest<'bake'>, rows: readonly number[], options: { readonly budget: number; readonly signal?: { readonly aborted: boolean } }, ) => Promise< | { readonly ok…`
- **说明**: Samples tile rows of one bake elsewhere, such as Worker threads (`bakeWorkers` in `@forgeax/engine-modeling/tools`): every tile row of `rows` once, each prepared from the same request, so the parts as

### BakeFailure

- **类型**: `interface`
- **签名**: `interface BakeFailure { code; expected; detail; hint }`
- **说明**: A failure crossing a thread boundary as plain data; `bakeMapsParallel` rebuilds the `ModelingError`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `ModelingErrorCode` |
| `expected` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |
| `hint` | 是 | `string` |

### BakeGroupReport

- **类型**: `interface`
- **签名**: `interface BakeGroupReport { id; offset; maxRay; samples; branches; rayHits; nearest; clipped, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `offset` | 是 | `number` |
| `maxRay` | 是 | `number` |
| `samples` | 是 | `number` |
| `branches` | 是 | `BranchCounts` |
| `rayHits` | 是 | `number` |
| `nearest` | 是 | `number` |
| `clipped` | 是 | `number` |
| `clipClusters` | 是 | `readonly BakeClipCluster[]` |
| `missClusters` | 是 | `readonly BakeMissCluster[]` |
| `stray` | 是 | `{ readonly parts: number; readonly gap: number; readonly samples: number; readonly clusters: readon…` |
| `detailTriangles` | 是 | `number` |
| `aoDistance` | 是 | `number` |
| `thicknessDistance` | 是 | `number` |
| `steepArea` | 是 | `number` |

### BakeGroupSettings

- **类型**: `interface`
- **签名**: `interface BakeGroupSettings { cage?; direction? }`
- **说明**: Per-group overrides of the bake-wide cage and direction.

| 成员 | 必填 | 类型 |
|---|---|---|
| `cage` | 否 | `Partial<BakeCage>` |
| `direction` | 否 | `BakeDirection` |

### BakeGroupsOptions

- **类型**: `interface`
- **签名**: `interface BakeGroupsOptions { parts; prefix?; roles? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `readonly (string \| PartGroup)[]` |
| `prefix` | 否 | `string` |
| `roles` | 否 | `readonly PartRole[]` |

### BakeJobNormals

- **类型**: `type`
- **签名**: `type BakeJobNormals = | Exclude<NormalMode, { readonly mode: 'transfer' }> | { readonly mode: 'transfer'; readonly from: string; readonly sourceNormals?: Exclude<NormalMode, { readonly mode: 'transfe…`
- **说明**: A normal mode in job params (JSON): a transfer source travels as base64 FXEM.

### BakeJobParams

- **类型**: `interface`
- **签名**: `interface BakeJobParams { maps; target; resolution; cage; direction; rawCage?; tags?; groups?, … (+17) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maps` | 是 | `readonly BakeMapKind[]` |
| `target` | 是 | `'texture' \| 'vertex'` |
| `resolution` | 是 | `number \| readonly [number, number]` |
| `cage` | 是 | `BakeCage` |
| `direction` | 是 | `BakeDirection` |
| `rawCage` | 否 | `true` |
| `tags` | 否 | `{ readonly groupPrefix?: string; readonly floater?: string }` |
| `groups` | 否 | `Readonly<Record<string, BakeGroupSettings>>` |
| `gutter` | 是 | `number \| 'fill'` |
| `protectMip` | 是 | `number` |
| `samples` | 是 | `number` |
| `filter` | 是 | `'bspline' \| 'none'` |
| `baseNormals` | 是 | `BakeJobNormals` |
| `detailNormals` | 是 | `BakeJobNormals` |
| `ao` | 是 | `{ readonly rays: number; readonly bias: number; readonly distance: number \| 'auto'; readonly scope:…` |
| `height` | 是 | `{ readonly bits: 8 \| 16; readonly range?: readonly [number, number] }` |
| `position` | 是 | `{ readonly bounds: 'box' \| 'sphere' }` |
| `thickness` | 是 | `{ readonly rays: number; readonly distance: number \| 'auto' }` |
| `slots` | 是 | `Readonly<Record<string, BakeSlot>>` |
| `edgeWear` | 是 | `{ readonly range: readonly [number, number]; readonly noise: { readonly scale: number; readonly amo…` |
| `cavity` | 是 | `{ readonly range: readonly [number, number] }` |
| `opacity` | 是 | `{ readonly cutoff: number }` |
| `wrap` | 否 | `{ readonly u?: true \| Tuple3; readonly v?: true \| Tuple3 }` |
| `resample` | 否 | `{ readonly width: number; readonly height: number }` |
| `analytic` | 否 | `BakeAnalyticParams` |

### bakeLowpoly

- **类型**: `function`
- **签名**: `(options: BakeLowpolyOptions) => Result<BakeLowpolyResult, ModelingError>`
- **说明**: End-to-end non-destructive high-to-low authoring pipeline (CPU): derives low-poly `base` (unless explicitly supplied) preserving `bake:<id>` groups and dropping `detail`/`tool`/`floater` faces -> alig

### BakeLowpolyOptions

- **类型**: `interface`
- **签名**: `interface BakeLowpolyOptions { detail; base?; key?; lowpoly?; maps?; resolution?; normals?; detailNormals?, … (+24) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `detail` | 是 | `Model` |
| `base` | 否 | `Model` |
| `key` | 否 | `string` |
| `lowpoly` | 否 | `Omit<LowpolyOptions, 'uv'>` |
| `maps` | 否 | `readonly BakeMapKind[]` |
| `resolution` | 否 | `number \| readonly [number, number]` |
| `normals` | 否 | `NormalMode` |
| `detailNormals` | 否 | `NormalMode` |
| `tags` | 否 | `{ readonly groupPrefix?: string; readonly floater?: string }` |
| `groups` | 否 | `Readonly<Record<string, BakeGroupSettings>>` |
| `cage` | 否 | `Partial<BakeCage>` |
| `direction` | 否 | `BakeDirection` |
| `gutter` | 否 | `number \| 'fill'` |
| `protectMip` | 否 | `number` |
| `samples` | 否 | `1 \| 4 \| 9 \| 16` |
| `filter` | 否 | `'bspline' \| 'none'` |
| `ao` | 否 | `BakeSettings['ao']` |
| `thickness` | 否 | `BakeSettings['thickness']` |
| `slots` | 否 | `BakeSettings['slots']` |
| `edgeWear` | 否 | `BakeSettings['edgeWear']` |
| `cavity` | 否 | `BakeSettings['cavity']` |
| `height` | 否 | `BakeSettings['height']` |
| `position` | 否 | `BakeSettings['position']` |
| `opacity` | 否 | `BakeSettings['opacity']` |
| `wrap` | 否 | `BakeSettings['wrap']` |
| `mips` | 否 | `boolean` |
| `view` | 否 | `{ readonly distance: number; readonly fov?: number; readonly height?: number }` |
| `texture` | 否 | `TextureSink` |
| `compute` | 否 | `ComputePolicy` |
| `backend` | 否 | `'auto' \| 'rust' \| 'ts'` |
| `budget` | 否 | `number` |
| `signal` | 否 | `{ readonly aborted: boolean }` |

### BakeLowpolyResult

- **类型**: `interface`
- **签名**: `interface BakeLowpolyResult { base; mesh; assetKey; textures; references; cagePlan; correspondence; validation, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `base` | 是 | `Model` |
| `mesh` | 是 | `MeshAsset` |
| `assetKey` | 是 | `string` |
| `textures` | 是 | `Partial<Record<BakeMapKind, TextureAsset>>` |
| `references` | 是 | `Partial<Record<BakeMapKind, TextureReference>>` |
| `cagePlan` | 是 | `BakeCagePlan` |
| `correspondence` | 是 | `BakeCorrespondence` |
| `validation` | 是 | `ValidationReport` |
| `bake` | 是 | `BakeResult` |
| `pass` | 是 | `boolean` |
| `issues` | 是 | `readonly (Issue<ValidationCode> \| Issue<BakeTimeCheck>)[]` |
| `diagnostics` | 是 | `readonly OpDiagnostic[]` |

### bakeLowpolyWithGpu

- **类型**: `function`
- **签名**: `(options: BakeLowpolyOptions, device: GPUDevice) => Promise<Result<BakeLowpolyResult, ModelingError>>`
- **说明**: End-to-end non-destructive high-to-low authoring pipeline executed on WebGPU (`bakeCorrespondWithGpu` + `evaluateBakeMapsWithGpu`) with exact CPU tangent/validation/export semantics.

### BakeMapKind

- **类型**: `type`
- **签名**: `type BakeMapKind = | 'normal' | 'normalObject' | 'ao' | 'curvature' | 'cavity' | 'edgeWear' | 'height' | 'position' | 'thickness' | 'opacity' | 'ormh' | 'materialId' | 'baseColor' | 'emissive' | 'res…`
- **说明**: Maps of one bake (design 13): one correspondence pass feeds every evaluator.

### bakeMaps

- **类型**: `function`
- **签名**: `(options: BakeOptions) => Result<BakeResult, ModelingError>`
- **说明**: Bake `maps` from `detail` onto `base` in place (CPU Rust WASM `bake` job).

### bakeMapsParallel

- **类型**: `function`
- **签名**: `(options: BakeOptions, executor: BakeExecutor) => Promise<Result<BakeResult, ModelingError>>`
- **说明**: `bakeMaps` with its tile rows sampled by `executor`: the texture target splits across Workers and assembles byte-identical to the serial bake (rows are independent and every part is merged by position

### bakeMapsWithGpu

- **类型**: `function`
- **签名**: `(options: BakeOptions, device: GPUDevice) => Promise<Result<BakeResult, ModelingError>>`
- **说明**: Bake with host-owned WebGPU texture filtering.

### BakeMeshMapsOptions

- **类型**: `interface`
- **签名**: `interface BakeMeshMapsOptions { width; height; ao?; curvature?; normal?; materialMask?; position?; worldNormal?, … (+9) }`
- **说明**: Structural contract for `@forgeax/modeling-kernel`'s UV-space mesh map baker.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `ao` | 否 | `boolean` |
| `curvature` | 否 | `boolean` |
| `normal` | 否 | `boolean` |
| `materialMask` | 否 | `boolean` |
| `position` | 否 | `boolean` |
| `worldNormal` | 否 | `boolean` |
| `slots` | 否 | `readonly number[]` |
| `aoSamples` | 否 | `number` |
| `aoMaxDistance` | 否 | `number` |
| `aoBias` | 否 | `number` |
| `curvatureGain` | 否 | `number` |
| `curvatureWidth` | 否 | `number` |
| `gutterPadding` | 否 | `number` |
| `materialSlot` | 否 | `number` |
| `smoothAngle` | 否 | `number` |

### BakeMissCluster

- **类型**: `interface`
- **签名**: `interface BakeMissCluster { samples; worst; bounds; baseFaces; baseFaceCount; detailFaces; detailFaceCount }`
- **说明**: Base samples of one feature whose ray found no detail and took the nearest point (M-B2): `worst` is the largest distance to that fallback point, `bounds` boxes the samples, `baseFaces` and `detailFace

| 成员 | 必填 | 类型 |
|---|---|---|
| `samples` | 是 | `number` |
| `worst` | 是 | `number` |
| `bounds` | 是 | `BakeBounds` |
| `baseFaces` | 是 | `readonly number[]` |
| `baseFaceCount` | 是 | `number` |
| `detailFaces` | 是 | `readonly number[]` |
| `detailFaceCount` | 是 | `number` |

### bakeModelMaps

- **类型**: `function`
- **签名**: `(source: Model | EditMesh, options: BakeModelMapsOptions) => Result<BakedMeshMapSet, ModelingError>`
- **说明**: Bake mesh-driven maps (`ao`, `curvature`, tangent-space `normal`, `materialMask`) directly from a `Model` or `EditMesh` using the Rust WASM UV-space BVH baker.

### BakeModelMapsOptions

- **类型**: `interface`
- **签名**: `interface BakeModelMapsOptions { materialSlotName?; slotNames? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialSlotName` | 否 | `string` |
| `slotNames` | 否 | `readonly string[]` |

### BakeOptions

- **类型**: `interface`
- **签名**: `interface BakeOptions { base; detail; resample?; signal?; native?; cache?; texture?; key? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `base` | 是 | `Model \| Uint8Array` |
| `detail` | 是 | `Model \| Uint8Array` |
| `resample` | 否 | `TextureAsset` |
| `signal` | 否 | `{ readonly aborted: boolean }` |
| `native` | 否 | `ComputeBackend` |
| `cache` | 否 | `ByteCache` |
| `texture` | 否 | `TextureSink` |
| `key` | 否 | `string` |

### bakePhases

- **类型**: `const`
- **签名**: `{ readonly prepare: (request: ComputeJobRequest<"bake">, work: WorkMeter) => Result<PreparedBake, ModelingError>; readonly rows: (prepared: PreparedBake, rows: readonly number[], work: WorkMeter, occ…`

### BakeProvenance

- **类型**: `interface`
- **签名**: `interface BakeProvenance { covered; rayHits; nearest; groups; materials; curvatureRange; heightRange; positionBounds, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `covered` | 是 | `number` |
| `rayHits` | 是 | `number` |
| `nearest` | 是 | `number` |
| `groups` | 是 | `readonly BakeGroupReport[]` |
| `materials` | 是 | `readonly { readonly slot: string; readonly color: readonly number[] }[]` |
| `curvatureRange` | 是 | `number` |
| `heightRange` | 是 | `readonly [number, number]` |
| `positionBounds` | 是 | `{ readonly min: Tuple3; readonly max: Tuple3 }` |
| `emissiveScale` | 是 | `number` |
| `analytic` | 否 | `BakeAnalyticReport` |
| `bleed` | 是 | `readonly number[]` |
| `stack` | 是 | `BakeStack` |
| `handedness` | 是 | `BakeHandedness` |

### BakeResult

- **类型**: `interface`
- **签名**: `interface BakeResult { textures; references; vertexColors; colored?; report; provenance; pass; issues, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textures` | 是 | `Partial<Record<BakeMapKind, TextureAsset>>` |
| `references` | 是 | `Partial<Record<BakeMapKind, TextureReference>>` |
| `vertexColors` | 是 | `Partial<Record<BakeMapKind, Float32Array>>` |
| `colored` | 否 | `Uint8Array` |
| `report` | 是 | `ComputeJobReport` |
| `provenance` | 是 | `BakeProvenance` |
| `pass` | 是 | `boolean` |
| `issues` | 是 | `readonly Issue<BakeTimeCheck>[]` |
| `diagnostics` | 是 | `readonly OpDiagnostic[]` |

### BakeRows

- **类型**: `interface`
- **签名**: `interface BakeRows { rows; sums; weight; island; point; normal; hits; counts, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rows` | 是 | `readonly number[]` |
| `sums` | 是 | `readonly Float64Array[]` |
| `weight` | 是 | `Float64Array` |
| `island` | 是 | `Int32Array` |
| `point` | 是 | `Float64Array` |
| `normal` | 是 | `Float64Array` |
| `hits` | 是 | `Float64Array` |
| `counts` | 是 | `Float64Array` |
| `findings` | 是 | `Float64Array` |
| `stack` | 是 | `Float64Array` |

### BakeSettings

- **类型**: `interface`
- **签名**: `interface BakeSettings { maps; resolution?; target?; cage?; direction?; tags?; groups?; gutter?, … (+19) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maps` | 是 | `readonly BakeMapKind[]` |
| `resolution` | 否 | `number \| readonly [number, number]` |
| `target` | 否 | `BakeTarget` |
| `cage` | 否 | `Partial<BakeCage>` |
| `direction` | 否 | `BakeDirection` |
| `tags` | 否 | `{ readonly groupPrefix?: string; readonly floater?: string }` |
| `groups` | 否 | `Readonly<Record<string, BakeGroupSettings>>` |
| `gutter` | 否 | `number \| 'fill'` |
| `protectMip` | 否 | `number` |
| `samples` | 否 | `1 \| 4 \| 9 \| 16` |
| `filter` | 否 | `'bspline' \| 'none'` |
| `normals` | 否 | `NormalMode` |
| `detailNormals` | 否 | `NormalMode` |
| `ao` | 否 | `{ readonly rays?: number; readonly bias?: number; readonly distance?: number; readonly scope?: 'gro…` |
| `height` | 否 | `{ readonly bits?: 8 \| 16; readonly range?: readonly [number, number] }` |
| `position` | 否 | `{ readonly bounds?: 'box' \| 'sphere' }` |
| `thickness` | 否 | `{ readonly rays?: number; readonly distance?: number }` |
| `slots` | 否 | `Readonly<Record<string, BakeSlot>>` |
| `edgeWear` | 否 | `{ readonly range?: readonly [number, number]; readonly noise?: { readonly scale?: number; readonly …` |
| `cavity` | 否 | `{ readonly range?: readonly [number, number] }` |
| `opacity` | 否 | `{ readonly cutoff?: number }` |
| `wrap` | 否 | `{ readonly u?: true \| Tuple3; readonly v?: true \| Tuple3 }` |
| `mips` | 否 | `boolean` |
| `analytic` | 否 | `true \| AnalyticOptions` |
| `compute` | 否 | `ComputePolicy` |
| `backend` | 否 | `'auto' \| 'rust' \| 'ts'` |
| `budget` | 否 | `number` |

### BakeSlot

- **类型**: `interface`
- **签名**: `interface BakeSlot { materialId?; baseColor?; roughness?; metallic?; emissive?; emissiveIntensity? }`
- **说明**: Surface of one detail material slot, the one table every slot-driven map reads: `ormh` (roughness, metallic), `baseColor` (sRGB RGBA; its alpha also scales `opacity`) and `emissive` (linear RGB times 

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialId` | 否 | `readonly [number, number, number]` |
| `baseColor` | 否 | `readonly [number, number, number, number]` |
| `roughness` | 否 | `number` |
| `metallic` | 否 | `number` |
| `emissive` | 否 | `readonly [number, number, number]` |
| `emissiveIntensity` | 否 | `number` |

### BakeSourceOptions

- **类型**: `interface`
- **签名**: `interface BakeSourceOptions { base; detail; key }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `base` | 是 | `Model \| Uint8Array` |
| `detail` | 是 | `Model \| Uint8Array` |
| `key` | 是 | `string` |

### bakeSources

- **类型**: `function`
- **签名**: `(options: BakeSourceOptions) => Result<Record<string, PackCookSource>, ModelingError>`
- **说明**: Pack outputs that bake `maps` at cook time: `texture/<key>-<map>` -> a `modeling-bake` PackCookSource.

### BakeStrayCluster

- **类型**: `interface`
- **签名**: `interface BakeStrayCluster { part; samples; gap; bounds; baseFaces; baseFaceCount; detailFaces; detailFaceCount }`
- **说明**: Samples that landed on one hovering detail part (audit A3).

| 成员 | 必填 | 类型 |
|---|---|---|
| `part` | 是 | `number` |
| `samples` | 是 | `number` |
| `gap` | 是 | `number` |
| `bounds` | 是 | `BakeBounds` |
| `baseFaces` | 是 | `readonly number[]` |
| `baseFaceCount` | 是 | `number` |
| `detailFaces` | 是 | `readonly number[]` |
| `detailFaceCount` | 是 | `number` |

### bakeSurface

- **类型**: `function`
- **签名**: `(mesh: EditMesh, normals: NormalMode | BakeJobNormals) => Result<BakeSurface, ModelingError>`

### BakeSurface

- **类型**: `interface`
- **签名**: `interface BakeSurface { position; normal; tangent; uv; indices; vertexCorner; triangleSlot; triangleFace, … (+1) }`
- **说明**: An exported triangle surface: the exact vertex data the Renderer receives.

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `Float32Array` |
| `normal` | 是 | `Float32Array` |
| `tangent` | 是 | `Float32Array` |
| `uv` | 是 | `Float32Array` |
| `indices` | 是 | `Uint32Array` |
| `vertexCorner` | 是 | `Int32Array` |
| `triangleSlot` | 是 | `Int32Array` |
| `triangleFace` | 是 | `Int32Array` |
| `slots` | 是 | `readonly string[]` |

### BakeTarget

- **类型**: `type`
- **签名**: `type BakeTarget = 'texture' | 'vertex'`
- **说明**: Baking (bake groups, cage and ray directions, B20) from a detail mesh onto a base mesh with uv0: one correspondence pass per bake group feeds the normal, AO, curvature, height, material-id and resampl

### bakeTrimSheet

- **类型**: `function`
- **签名**: `(sheet: TrimSheet, settings: TrimBakeSettings) => Result<TrimBakeResult, ModelingError>`
- **说明**: Bake a trim sheet: mesh modules through one `bakeMaps` job (each module isolated on its own plane, so AO holds only self-occlusion; 'u' strips see copies of their detail one length either side, so the

### BakeValidateOptions

- **类型**: `interface`
- **签名**: `interface BakeValidateOptions { checks?; normals?; view?; outcome? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `checks` | 否 | `readonly (typeof BAKE_CHECKS)[number][]` |
| `normals` | 否 | `NormalMode` |
| `view` | 否 | `{ readonly distance: number; readonly fov?: number; readonly height?: number }` |
| `outcome` | 否 | `Pick<BakeResult, 'issues'>` |

### BALL_BEARING_RANGES

- **类型**: `const`
- **签名**: `{ readonly bore: readonly [0.003, 0.3]; readonly outerBores: readonly [1.6, 3.2]; readonly widthSections: readonly [0.65, 1.4]; readonly segments: readonly [24, 96]; }`
- **说明**: Declared ranges; `outer` is a multiple of the bore and `width` of the radial section.

### BallBearingOptions

- **类型**: `interface`
- **签名**: `interface BallBearingOptions { bore; outer; width; balls?; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bore` | 是 | `number` |
| `outer` | 是 | `number` |
| `width` | 是 | `number` |
| `balls` | 否 | `number` |
| `segments` | 否 | `number` |

### BaseView

- **类型**: `type`
- **签名**: `type BaseView = | { readonly id: string; readonly ortho: OrthoView } | { readonly id: string; readonly section: { readonly axis: 'x' | 'y' | 'z'; readonly at: number }; } | { readonly id: string; rea…`

### Beat

- **类型**: `interface`
- **签名**: `interface Beat { span; anticipate?; overshoot?; within? }`
- **说明**: One phase's timing (seconds on the clip): its window, and the curve its joints follow from their `from` to their `to` values.

| 成员 | 必填 | 类型 |
|---|---|---|
| `span` | 是 | `readonly [number, number]` |
| `anticipate` | 否 | `number` |
| `overshoot` | 否 | `number` |
| `within` | 否 | `Readonly<Record<string, readonly [number, number]>>` |

### BendForming

- **类型**: `interface`
- **签名**: `interface BendForming { index; angle; radius; minRadius; springback; toolAngle; toolRadius; allowance }`
- **说明**: Calculated tooling values for one designed bend.

| 成员 | 必填 | 类型 |
|---|---|---|
| `index` | 是 | `number` |
| `angle` | 是 | `number` |
| `radius` | 是 | `number` |
| `minRadius` | 是 | `number` |
| `springback` | 是 | `number` |
| `toolAngle` | 是 | `number` |
| `toolRadius` | 是 | `number` |
| `allowance` | 是 | `number` |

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

### BirailOptions

- **类型**: `interface`
- **签名**: `interface BirailOptions { scale? }`
- **说明**: Options for a two-rail sweep.

| 成员 | 必填 | 类型 |
|---|---|---|
| `scale` | 否 | `'uniform' \| 'width'` |

### BirailResult

- **类型**: `interface`
- **签名**: `interface BirailResult { railGap }`
- **说明**: A two-rail sweep and the maximum sampled mismatch at each rail.

| 成员 | 必填 | 类型 |
|---|---|---|
| `railGap` | 是 | `readonly [number, number]` |

### BlendOptions

- **类型**: `interface`
- **签名**: `interface BlendOptions { radius; continuity?; sides?; stations?; controlPoints?; tolerance? }`
- **说明**: Surface fillet and blend: a rolling-ball blend between two patches that meet at a crease along a shared side.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number \| readonly (readonly [number, number])[]` |
| `continuity` | 否 | `'G1' \| 'G2'` |
| `sides` | 否 | `readonly [PatchSide, PatchSide]` |
| `stations` | 否 | `number` |
| `controlPoints` | 否 | `number` |
| `tolerance` | 否 | `number` |

### BlendResult

- **类型**: `interface`
- **签名**: `interface BlendResult { trimA; trimB; blend; setback; gap; sides }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `trimA` | 是 | `readonly Point2[]` |
| `trimB` | 是 | `readonly Point2[]` |
| `blend` | 是 | `NurbsSurface` |
| `setback` | 是 | `readonly [number, number]` |
| `gap` | 是 | `number` |
| `sides` | 是 | `readonly [PatchSide, PatchSide]` |

### blendSurfaces

- **类型**: `function`
- **签名**: `(a: NurbsSurface, b: NurbsSurface, options: BlendOptions) => Result<BlendResult, ModelingError>`
- **说明**: Fillet the crease where `a` and `b` share a side (see the module comment).

### BLIND_RIVET_RANGES

- **类型**: `const`
- **签名**: `{ readonly diameter: readonly [0.0024, 0.0064]; readonly gripDiameters: readonly [0.5, 20]; readonly headDiameterRatios: readonly [1.5, 3]; readonly headHeightRatios: readonly [0.2, 1]; readonly bulb…`
- **说明**: Blind-rivet dimensions and supported body sizes (meters unless noted).

### BlindRivetOptions

- **类型**: `interface`
- **签名**: `interface BlindRivetOptions { diameter; grip; headDiameter?; headHeight?; bulbDiameter?; segments? }`
- **说明**: Options for a set blind rivet represented in its installed state (meters).

| 成员 | 必填 | 类型 |
|---|---|---|
| `diameter` | 是 | `number` |
| `grip` | 是 | `number` |
| `headDiameter` | 否 | `number` |
| `headHeight` | 否 | `number` |
| `bulbDiameter` | 否 | `number` |
| `segments` | 否 | `number` |

### BoltHexOptions

- **类型**: `interface`
- **签名**: `interface BoltHexOptions { across; height; chamfer?; rotation?; washer?; margin?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `across` | 是 | `number` |
| `height` | 是 | `number` |
| `chamfer` | 否 | `number` |
| `rotation` | 否 | `number` |
| `washer` | 否 | `{ readonly diameter: number; readonly height: number }` |
| `margin` | 否 | `number` |
| `material` | 否 | `string` |

### bom

- **类型**: `function`
- **签名**: `(items: readonly BomItem[]) => Result<BomReport, ModelingError>`
- **说明**: Build a deterministic bill of materials with mass, quantity and centroid roll-up.

### BomCode

- **类型**: `type`
- **签名**: `type BomCode = | 'bom-open-solid' | 'bom-missing-material' | 'bom-unknown-parent' | 'bom-cycle' | 'bom-duplicate-id'`
- **说明**: Structural and material findings reported by {@link bom}.

### BomGeometry

- **类型**: `type`
- **签名**: `type BomGeometry = | { readonly solid: EditMesh } | { readonly sheet: EditMesh; readonly gauge: number } | { readonly mass: number }`
- **说明**: Geometry from which one item's mass can be estimated.

### BomItem

- **类型**: `interface`
- **签名**: `interface BomItem { id; name?; parent?; process?; quantity?; material?; geometry? }`
- **说明**: One item in a product tree.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `name` | 否 | `string` |
| `parent` | 否 | `string` |
| `process` | 否 | `string` |
| `quantity` | 否 | `number` |
| `material` | 否 | `BomMaterial` |
| `geometry` | 否 | `BomGeometry` |

### BomMaterial

- **类型**: `interface`
- **签名**: `interface BomMaterial { name; density }`
- **说明**: Material data used to estimate a part's mass.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `density` | 是 | `number` |

### BomReport

- **类型**: `interface`
- **签名**: `interface BomReport { pass; rows; totals; issues }`
- **说明**: Mass report, parts summary and per-material/process breakdown.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `rows` | 是 | `readonly BomRow[]` |
| `totals` | 是 | `{ readonly mass: number; readonly parts: number; readonly byMaterial: readonly { readonly name: str…` |
| `issues` | 是 | `readonly Issue<BomCode>[]` |

### BomRow

- **类型**: `interface`
- **签名**: `interface BomRow { id; name; parent?; process?; depth; quantity; count; material?, … (+6) }`
- **说明**: One item with its own and rolled-up mass properties.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `name` | 是 | `string` |
| `parent` | 否 | `string` |
| `process` | 否 | `string` |
| `depth` | 是 | `number` |
| `quantity` | 是 | `number` |
| `count` | 是 | `number` |
| `material` | 否 | `string` |
| `gauge` | 否 | `number` |
| `area` | 否 | `number` |
| `volume` | 否 | `number` |
| `unitMass` | 是 | `number` |
| `mass` | 是 | `number` |
| `centroid` | 否 | `Tuple3` |

### bomTable

- **类型**: `function`
- **签名**: `(report: BomReport) => string[][]`
- **说明**: Render a BOM report as a header row and fixed-order string cells.

### BooleanJobParams

- **类型**: `interface`
- **签名**: `interface BooleanJobParams { operation; tolerance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `BooleanOperation` |
| `tolerance` | 是 | `number` |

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

### Bounds3

- **类型**: `interface`
- **签名**: `interface Bounds3 { min; max }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `Tuple3` |
| `max` | 是 | `Tuple3` |

### BoxOptions

- **类型**: `interface`
- **签名**: `interface BoxOptions { size; center?; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `Tuple3` |
| `center` | 否 | `Tuple3` |
| `segments` | 否 | `readonly [number, number, number]` |

### buildMeshJobSet

- **类型**: `function`
- **签名**: `(job: RigJob<never> | AssetsJob<never>, options: { readonly key: string; readonly packageId: string; readonly params: object; readonly cache?: ByteCache; }) => Promise<MeshJobSetResult>`
- **说明**: One build of a rig or assets job: the build the `modeling-mesh-job` cooker runs for every output of a Pack, and what a `MeshJobExecutor` runs for it elsewhere.

### BUSHING_RANGES

- **类型**: `const`
- **签名**: `{ readonly d: readonly [0.003, 0.18]; readonly outerDiameters: readonly [1.05, 2]; readonly lengthDiameters: readonly [0.25, 2]; readonly segments: readonly [12, 512]; }`

### BushingOptions

- **类型**: `interface`
- **签名**: `interface BushingOptions { d; fit?; outer?; length?; flange?; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `d` | 是 | `number` |
| `fit` | 否 | `FitClass` |
| `outer` | 否 | `number` |
| `length` | 否 | `number` |
| `flange` | 否 | `{ readonly diameter: number; readonly thickness: number }` |
| `segments` | 否 | `number` |

### CABLE_RANGES

- **类型**: `const`
- **签名**: `{ readonly samples: readonly [2, 257]; readonly radius: readonly [0.0005, 0.2]; readonly strands: readonly [1, 19]; readonly pitch: readonly [0.002, 2]; readonly segments: readonly [8, 48]; readonly …`
- **说明**: Cable recipe limits; lengths and radii are in meters.

### CableFitting

- **类型**: `interface`
- **签名**: `interface CableFitting { kind; length?; radius? }`
- **说明**: Optional sleeve (`ferrule`) or tapered strain relief (`boot`) at a cable end.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'ferrule' \| 'boot' \| 'none'` |
| `length` | 否 | `number` |
| `radius` | 否 | `number` |

### CableOptions

- **类型**: `interface`
- **签名**: `interface CableOptions { path; radius; strands?; wrap?; fittings?; segments? }`
- **说明**: A round cable bundle, optional helical strands/wrap, and annular end fittings.

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `readonly Tuple3[]` |
| `radius` | 是 | `number` |
| `strands` | 否 | `{ readonly count: number; readonly pitch: number }` |
| `wrap` | 否 | `{ readonly width: number; readonly pitch: number; readonly thickness: number }` |
| `fittings` | 否 | `{ readonly start?: CableFitting; readonly end?: CableFitting }` |
| `segments` | 否 | `number` |

### CageOptions

- **类型**: `interface`
- **签名**: `interface CageOptions { cage; deformed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cage` | 是 | `{ readonly points: readonly Tuple3[]; readonly faces: readonly (readonly number[])[]; }` |
| `deformed` | 是 | `readonly Tuple3[]` |

### CAI_GRADE_RANGE

- **类型**: `const`
- **签名**: `readonly [1, 8]`

### CAI_GRADES

- **类型**: `const`
- **签名**: `{ readonly 1: { readonly width: 9; readonly depth: 6; }; readonly 2: { readonly width: 8.25; readonly depth: 5.5; }; readonly 3: { readonly width: 7.5; readonly depth: 5; }; readonly 4: { readonly wi…`
- **说明**: Song-dynasty cai (timber section) grades, Yingzao Fashi vol.

### caiFen

- **类型**: `function`
- **签名**: `(grade: number) => Result<CaiFen, ModelingError>`
- **说明**: Fen length and member sizes of one cai grade in meters.

### CaiFen

- **类型**: `interface`
- **签名**: `interface CaiFen { grade; fen; width; depth; xieWidth; xieDepth; zuCai }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `grade` | 是 | `CaiGrade` |
| `fen` | 是 | `number` |
| `width` | 是 | `number` |
| `depth` | 是 | `number` |
| `xieWidth` | 是 | `number` |
| `xieDepth` | 是 | `number` |
| `zuCai` | 是 | `number` |

### CaiGrade

- **类型**: `type`
- **签名**: `type CaiGrade = keyof typeof CAI_GRADES`

### cam

- **类型**: `function`
- **签名**: `(options: CamOptions) => Result<RecipePart, ModelingError>`
- **说明**: A translating cam about +Z.

### CAM_GUIDE_RANGES

- **类型**: `const`
- **签名**: `{ readonly stemRadius: readonly [0.0005, 0.02]; readonly clearance: readonly [0.00001, 0.001]; }`
- **说明**: Declared ranges for the follower guide, meters.

### CAM_RANGES

- **类型**: `const`
- **签名**: `{ readonly baseRadius: readonly [0.005, 0.2]; readonly lift: readonly [0.0005, 0.1]; readonly motionShare: readonly [0.2, 0.45]; readonly width: readonly [0.0005, 0.2]; readonly rollerRadius: readonl…`
- **说明**: Declared ranges.

### camFollowerGuide

- **类型**: `function`
- **签名**: `(options: CamFollowerGuideOptions) => Result<RecipePart, ModelingError>`
- **说明**: Follower stem sliding in a fixed guide block, both on the follower axis (+X).

### CamFollowerGuideOptions

- **类型**: `interface`
- **签名**: `interface CamFollowerGuideOptions { baseRadius; lift; rollerRadius; stemRadius; clearance; stemLength; guideStart; guideLength, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseRadius` | 是 | `number` |
| `lift` | 是 | `number` |
| `rollerRadius` | 是 | `number` |
| `stemRadius` | 是 | `number` |
| `clearance` | 是 | `number` |
| `stemLength` | 是 | `number` |
| `guideStart` | 是 | `number` |
| `guideLength` | 是 | `number` |
| `guideHalfWidth` | 是 | `number` |

### CamOptions

- **类型**: `interface`
- **签名**: `interface CamOptions { baseRadius; lift; motionShare; width; follower; rollerRadius?; maxPressureAngle?; bore? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseRadius` | 是 | `number` |
| `lift` | 是 | `number` |
| `motionShare` | 是 | `number` |
| `width` | 是 | `number` |
| `follower` | 是 | `'flat' \| 'roller'` |
| `rollerRadius` | 否 | `number` |
| `maxPressureAngle` | 否 | `number` |
| `bore` | 否 | `number` |

### captureModels

- **类型**: `function`
- **签名**: `<T>(body: () => T | Promise<T>, options?: CaptureOptions) => Promise<Result<{ readonly value: T; readonly sessions: readonly Model[]; readonly rigs: readonly Rig[]; }, ModelingError>>`
- **说明**: Run `body` (typically a Pack build) and return every modeling session and rig it created.

### CaptureOptions

- **类型**: `interface`
- **签名**: `interface CaptureOptions { steps? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `steps` | 否 | `boolean` |

### CarbonFiberOptions

- **类型**: `interface`
- **签名**: `interface CarbonFiberOptions { texture; tow?; weave?; color?; clearcoat?; placement?; key? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `TextureSink` |
| `tow` | 否 | `number` |
| `weave` | 否 | `'twill' \| 'plain'` |
| `color` | 否 | `Color` |
| `clearcoat` | 否 | `number` |
| `placement` | 否 | `Omit<TexturePlacement, 'tile'>` |
| `key` | 否 | `string` |

### Cardinality

- **类型**: `type`
- **签名**: `type Cardinality = | { readonly kind: 'nonEmpty' } | { readonly kind: 'exactly'; readonly count: number } | { readonly kind: 'atLeast'; readonly count: number }`

### CarPaintOptions

- **类型**: `interface`
- **签名**: `interface CarPaintOptions { color; texture; metallic?; roughness?; flake?; flakeCells?; clearcoatRoughness?; placement?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `color` | 是 | `Color` |
| `texture` | 是 | `TextureSink` |
| `metallic` | 否 | `number` |
| `roughness` | 否 | `number` |
| `flake` | 否 | `number` |
| `flakeCells` | 否 | `number` |
| `clearcoatRoughness` | 否 | `number` |
| `placement` | 否 | `TexturePlacement` |
| `seed` | 否 | `number` |
| `key` | 否 | `string` |

### catenary

- **类型**: `function`
- **签名**: `(a: Tuple3, b: Tuple3, shape: { readonly sag: number; } | { readonly length: number; }, options?: { readonly down?: Tuple3; readonly samples?: number; }) => Result<Catenary, ModelingError>`
- **说明**: Cable endpoints can be set by either positive sag below their chord or cable length.

### Catenary

- **类型**: `interface`
- **签名**: `interface Catenary { points; length; sag; lowest; parameter }`
- **说明**: Catenary points, analytic length and sag, its lowest point, and constant `a = H / w` in meters.

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `Tuple3[]` |
| `length` | 是 | `number` |
| `sag` | 是 | `number` |
| `lowest` | 是 | `Tuple3` |
| `parameter` | 是 | `number` |

### CHAIN_LINK_RANGES

- **类型**: `const`
- **签名**: `{ readonly pitch: readonly [0.0005, 0.1]; readonly rollerPitches: readonly [0.3, 0.6]; readonly widthPitches: readonly [0.3, 2]; readonly plateThicknessPitches: readonly [0.05, 0.15]; }`
- **说明**: Declared ranges for the chain link (pitch-relative).

### chainClosure

- **类型**: `function`
- **签名**: `(placements: readonly ChainPlacement[]) => number`
- **说明**: Largest mismatch, in model units, between each link's far pin and the next link's near pin, including the wrap from the last link to the first.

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

### chainLink

- **类型**: `function`
- **签名**: `(options: ChainLinkOptions) => Result<RecipePart, ModelingError>`
- **说明**: One chain link along +X with pins at +-pitch / 2.

### ChainLinkOptions

- **类型**: `interface`
- **签名**: `interface ChainLinkOptions { pitch; kind; rollerDiameter?; width; plateThickness? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pitch` | 是 | `number` |
| `kind` | 是 | `'outer' \| 'inner'` |
| `rollerDiameter` | 否 | `number` |
| `width` | 是 | `number` |
| `plateThickness` | 否 | `number` |

### ChainPlacement

- **类型**: `interface`
- **签名**: `interface ChainPlacement { index; center; angle; pinA; pinB }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `index` | 是 | `number` |
| `center` | 是 | `Tuple3` |
| `angle` | 是 | `number` |
| `pinA` | 是 | `Tuple3` |
| `pinB` | 是 | `Tuple3` |

### chainPlacements

- **类型**: `function`
- **签名**: `(options: { readonly links: number; readonly pitch: number; }) => Result<ChainPlacement[], ModelingError>`
- **说明**: Placements of a closed chain of `links` links at `pitch` wrapped on a sprocket with the same tooth count: pins sit on the regular polygon of circumradius pitch / (2 sin(pi / links)), which is the spro

### CHANNEL_OPS

- **类型**: `const`
- **签名**: `readonly ["copy", "swap", "delete"]`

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

### checkAssetBudget

- **类型**: `function`
- **签名**: `(stats: AssetStats, profile: AssetOutputProfileId | AssetOutputProfile, textures?: { readonly bytes: number; }) => { readonly ok: boolean; readonly issues: readonly Issue<AssetBudgetCode>[]; }`
- **说明**: Compares measured stats with one output profile, given by id or as a caller-declared object.

### checkEdgeFlow

- **类型**: `function`
- **签名**: `(mesh: EditMesh, lines: readonly FeatureLine[], options?: EdgeFlowOptions) => Result<EdgeFlowReport, ModelingError>`
- **说明**: Measure edge flow on `faces` of `mesh` against the feature lines.

### checkInvariants

- **类型**: `function`
- **签名**: `(enabled: boolean) => void`
- **说明**: Make every session run `debugValidate` after each successful operation and throw on a violation (a kernel bug, never an author error).

### checkLayout

- **类型**: `function`
- **签名**: `(layout: ResolvedLayout, lines: readonly FeatureLine[], options?: LayoutCheckOptions, state?: LayoutState) => Issue<LayoutCode>[]`
- **说明**: Check a layout: the plan (rows each side needs, primary nets, matched degrees, placed feature lines) and, for built patches, every declared side as measured: shared and mirror sides against their cont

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

### checkSurfaceQuality

- **类型**: `function`
- **签名**: `(input: SurfaceQualityInput, options?: SurfaceQualityOptions) => Result<SurfaceQualityReport, ModelingError>`
- **说明**: Check a surface model: control-net density of every patch, continuity along every shared edge (G0 gap, G1 kink, G2 cross-edge curvature jump, against what the edge requires), and the fairness of every

### Choreography

- **类型**: `interface`
- **签名**: `interface Choreography { path; readPoints; extremes; clamped; spans }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `PosePath` |
| `readPoints` | 是 | `readonly ReadPoint[]` |
| `extremes` | 是 | `Readonly<Record<string, Readonly<Record<string, readonly [number, number]>>>>` |
| `clamped` | 是 | `readonly Clamp[]` |
| `spans` | 是 | `readonly { readonly id: string; readonly u: readonly [number, number]; readonly joints: readonly st…` |

### ChoreographyOptions

- **类型**: `interface`
- **签名**: `interface ChoreographyOptions { phases; duration; keyStep?; stagger?; interpolation?; extra?; limits? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phases` | 是 | `readonly ChoreographyPhase[]` |
| `duration` | 是 | `number` |
| `keyStep` | 否 | `number` |
| `stagger` | 否 | `readonly { readonly joints: readonly string[]; readonly offset: number }[]` |
| `interpolation` | 否 | `PathInterpolation` |
| `extra` | 否 | `(pose: Pose, phase: string) => Pose` |
| `limits` | 否 | `LimitMode` |

### ChoreographyPhase

- **类型**: `interface`
- **签名**: `interface ChoreographyPhase { id; from; to; joints?; beat }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `from` | 是 | `Pose` |
| `to` | 是 | `Pose` |
| `joints` | 否 | `readonly string[]` |
| `beat` | 是 | `Beat` |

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

### clearanceRadius

- **类型**: `function`
- **签名**: `(r: number, segments: number, clearance?: number) => number`
- **说明**: Radius of a clearance hole that an N-gon of radius `r` passes without touching.

### ClevisOptions

- **类型**: `interface`
- **签名**: `interface ClevisOptions { d; fit?; e?; wall?; slot?; shear?; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `d` | 是 | `number` |
| `fit` | 否 | `FitClass` |
| `e` | 否 | `number` |
| `wall` | 否 | `number` |
| `slot` | 否 | `number` |
| `shear` | 否 | `'double' \| 'single'` |
| `segments` | 否 | `number` |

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

### COIL_SPRING_RANGES

- **类型**: `const`
- **签名**: `{ readonly radius: readonly [0.002, 0.5]; readonly wireRadii: readonly [0.05, 0.4]; readonly pitchWires: readonly [1.15, 6]; readonly turns: readonly [0.5, 20]; readonly segments: readonly [8, 24]; r…`
- **说明**: Declared ranges; `wire` is a fraction of the coil radius and `pitch` a multiple of the wire.

### CoilSpringOptions

- **类型**: `interface`
- **签名**: `interface CoilSpringOptions { radius; wire; pitch; turns; segments?; wireSegments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `wire` | 是 | `number` |
| `pitch` | 是 | `number` |
| `turns` | 是 | `number` |
| `segments` | 否 | `number` |
| `wireSegments` | 否 | `number` |

### coloredMesh

- **类型**: `function`
- **签名**: `(colored: ColoredTriangles) => Result<MeshAsset, ModelingError>`
- **说明**: Colored triangles as a MeshAsset (one `analysis` slot) for an unlit vertex-color material.

### ColoredTriangles

- **类型**: `interface`
- **签名**: `interface ColoredTriangles { positions; colors; triangles }`
- **说明**: Triangles with per-vertex RGBA, ready for an unlit vertex-color material.

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float32Array` |
| `colors` | 是 | `Float32Array` |
| `triangles` | 是 | `number` |

### CombOptions

- **类型**: `interface`
- **签名**: `interface CombOptions { samples?; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `samples` | 否 | `number` |
| `scale` | 否 | `number` |

### composeSurface

- **类型**: `function`
- **签名**: `<T>(body: (surface: SurfaceSession) => T) => Result<T, ModelingError>`
- **说明**: Compose textures from baked maps, masks and material layers.

### COMPUTE_JOB_KINDS

- **类型**: `const`
- **签名**: `readonly (keyof ComputeJobParams)[]`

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

### computeCacheKey

- **类型**: `function`
- **签名**: `(request: ComputeJobRequest, backendIdentity: string) => string`
- **说明**: DDC key of a job on one backend (design 4.1 cache row).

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

### Continuity

- **类型**: `type`
- **签名**: `type Continuity = keyof typeof CONTINUITY_ORDER`

### ContinuityEdge

- **类型**: `interface`
- **签名**: `interface ContinuityEdge { a; sideA; trim?; b; sideB; range; samples; skipped, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `string` |
| `sideA` | 是 | `PatchSide \| 'trim'` |
| `trim` | 否 | `number` |
| `b` | 是 | `string` |
| `sideB` | 是 | `PatchSide` |
| `range` | 是 | `readonly [number, number]` |
| `samples` | 是 | `number` |
| `skipped` | 是 | `number` |
| `gap` | 是 | `Worst` |
| `angle` | 是 | `Worst` |
| `curvature` | 是 | `Worst` |
| `rate` | 是 | `Worst` |
| `class` | 是 | `EdgeClass` |
| `achieved` | 是 | `Continuity \| 'none'` |
| `required` | 是 | `Continuity` |
| `feature` | 否 | `string` |
| `designedBreak` | 是 | `boolean` |
| `pass` | 是 | `boolean` |

### Contour

- **类型**: `interface`
- **签名**: `interface Contour { id; view }`
- **说明**: A curve item extruded or intersected by a session (`diagnostics().contours`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `view` | 是 | `OrthoView` |

### CORNER_CHANNEL_DIMENSIONS

- **类型**: `const`
- **签名**: `Readonly<Record<CornerChannelName, number>>`

### CornerChannelName

- **类型**: `type`
- **签名**: `type CornerChannelName = | 'uv0' | 'uv1' | 'uv2' | 'uv3' | 'uv4' | 'uv5' | 'uv6' | 'uv7' | 'color'`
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

### coverage

- **类型**: `function`
- **签名**: `(input: RegionInput, width: number, height: number, rect: readonly [number, number, number, number], supersample?: number) => Float32Array`
- **说明**: Coverage in [0, 1] per texel of a region drawn into `rect` = [x0, y0, x1, y1] (region units).

### CoverageReference

- **类型**: `interface`
- **签名**: `interface CoverageReference { surface; tolerance; spacing? }`
- **说明**: The design surface the skin must cover (`watertight.reference`): a model or FXEM snapshot, every face.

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

### CREASE_INFINITE

- **类型**: `const`
- **签名**: `10`
- **说明**: Sharpness at or above this is infinite, as in OpenSubdiv.

### CREASE_STEPS

- **类型**: `const`
- **签名**: `4`
- **说明**: Half-sharp crease strength lives in the edge flag byte next to the intent bits: bit 0 is `EDGE_SHARP`, bit 1 the seam, bits 2..7 a level code `c`.

### createBakeCooker

- **类型**: `function`
- **签名**: `(options?: { readonly budget?: number; readonly executor?: BakeExecutor; }) => NativeCooker<TextureAsset, BakeCookInput>`
- **说明**: The `modeling-bake` NativeCooker: decodes a `bakeSources` entry, runs the bake job on the TS backend (one run per distinct base, detail and settings; later maps of the same bake reuse it) and returns 

### createEditMeshStore

- **类型**: `function`
- **签名**: `(policy?: KernelPolicy) => Result<EditMeshStore, ModelingError>`
- **说明**: Create an `EditMeshStore` honoring `policy` (`'auto' | 'rust' | 'ts'`).

### createMeshJobCooker

- **类型**: `function`
- **签名**: `(jobs: readonly (MeshJob<never> | SetJob<never>)[], options?: { readonly timeoutMs?: number; readonly executor?: MeshJobExecutor; }) => NativeCooker<Asset, MeshJobCookInput>`
- **说明**: The `modeling-mesh-job` NativeCooker over the registered jobs: decodes a `meshJobSources` entry, runs its job and returns the export as an ordinary mesh payload.

### createModelPbrSurface

- **类型**: `function`
- **签名**: `(width: number, height: number) => Result<RustPbrSurface, ModelingError>`
- **说明**: Create a Rust WASM f32 PBR layer stack that compiles down to standard 8-bit game PBR textures (`baseColor` sRGB, `normal` linear, `orm` linear R=AO/G=Roughness/B=Metallic, optional `emissive` sRGB).

### crossedEdges

- **类型**: `function`
- **签名**: `(mesh: EditMesh, faces: readonly number[], channel: UvChannel, flags: number) => number`
- **说明**: Edges carrying any of `flags` between two of `faces` whose corner values in `channel` agree on both sides, so no UV island boundary runs along them.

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

### CsrMatrix

- **类型**: `interface`
- **签名**: `interface CsrMatrix { rows; cols; rowPtr; colIdx; values }`
- **说明**: Compressed sparse rows: columns ascend within each row and duplicates are summed.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rows` | 是 | `number` |
| `cols` | 是 | `number` |
| `rowPtr` | 是 | `Int32Array` |
| `colIdx` | 是 | `Int32Array` |
| `values` | 是 | `Float64Array` |

### curvatureComb

- **类型**: `function`
- **签名**: `(curve: NurbsCurve, options?: CombOptions) => Result<CurvatureComb, ModelingError>`
- **说明**: Curvature comb of a curve: at each sample a tooth from the curve away from its center of curvature, of length curvature x `scale`, and the envelope through the tooth tips.

### CurvatureComb

- **类型**: `interface`
- **签名**: `interface CurvatureComb { positions; colors; scale; maxCurvature }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float32Array` |
| `colors` | 是 | `Float32Array` |
| `scale` | 是 | `number` |
| `maxCurvature` | 是 | `number` |

### CurvatureKind

- **类型**: `type`
- **签名**: `type CurvatureKind = 'gaussian' | 'mean'`

### curvatureShading

- **类型**: `function`
- **签名**: `(field: SurfaceField, options: CurvatureShadingOptions) => Result<ColoredTriangles & { readonly range: number; readonly kind: CurvatureKind; }, ModelingError>`
- **说明**: Curvature-shaded triangles and the range the colors span.

### CurvatureShadingOptions

- **类型**: `interface`
- **签名**: `interface CurvatureShadingOptions { kind; range? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `CurvatureKind` |
| `range` | 否 | `number` |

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

### curveFairness

- **类型**: `function`
- **签名**: `(line: FeatureLine, options?: FairnessOptions) => Result<CurveFairness, ModelingError>`
- **说明**: Arc length, curvature and fairness facts of one feature curve.

### CurveFairness

- **类型**: `interface`
- **签名**: `interface CurveFairness { name; length; maxCurvature; inflections; designed; spikes; curvatureRate; rateRatio, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `length` | 是 | `number` |
| `maxCurvature` | 是 | `number` |
| `inflections` | 是 | `readonly CurvePlace[]` |
| `designed` | 是 | `readonly CurvePlace[]` |
| `spikes` | 是 | `readonly (CurvePlace & { readonly curvature: number; readonly prominence: number; })[]` |
| `curvatureRate` | 是 | `number` |
| `rateRatio` | 是 | `number` |
| `rateAt` | 是 | `CurvePlace` |
| `pass` | 是 | `boolean` |

### CurvePlace

- **类型**: `interface`
- **签名**: `interface CurvePlace { t; point }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `t` | 是 | `number` |
| `point` | 是 | `Tuple3` |

### CurveSpec

- **类型**: `type`
- **签名**: `type CurveSpec = | (ContourKind & { readonly points: readonly Point2[] }) | { readonly kind: 'arc'; readonly center: Point2; readonly radius: number; readonly from: number; readonly to: number; } | {…`
- **说明**: A 2D curve (open or closed): points as a polyline, an interpolating spline or a fit of dense samples, a circular arc (radians, counter-clockwise from `from` to `to`), or a planar NURBS curve (z = 0).

### CutPlane

- **类型**: `interface`
- **签名**: `interface CutPlane { point; normal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 是 | `Tuple3` |
| `normal` | 是 | `Tuple3` |

### CylinderOptions

- **类型**: `type`
- **签名**: `type CylinderOptions = { readonly radiusTop: number; readonly radiusBottom: number; readonly height: number; readonly heightSegments?: number; readonly openEnded?: boolean; readonly center?: Tuple3; …`

### D09_CLASSES

- **类型**: `const`
- **签名**: `Readonly<Record<EdgeClass, Required<EdgeLimits>>>`
- **说明**: Surface-quality limits: G2 edges between primary and secondary surfaces 0.01 mm / 0.1 degree / 2 % (G3 rate within 10 %), fillet edges 5 % with no G3 requirement, trim edges as primary.

### debugValidate

- **类型**: `function`
- **签名**: `(mesh: EditMesh, since?: Generations) => InvariantViolation[]`
- **说明**: Check the half-edge invariants of design 15 exhaustively: twin symmetry (`twin(h) = h ^ 1` joins the end of `h` to the start of `next(h)`), closed face loops of at least 3 distinct vertices with consi

### DecalLayer

- **类型**: `interface`
- **签名**: `interface DecalLayer { region; color }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `RegionInput` |
| `color` | 是 | `Rgba` |

### decalTexture

- **类型**: `function`
- **签名**: `(options: DecalTextureOptions) => Result<TextureAsset, ModelingError>`
- **说明**: A decal sheet: anti-aliased regions composited over a background (sRGB by default).

### DecalTextureOptions

- **类型**: `interface`
- **签名**: `interface DecalTextureOptions { width; height; background; layers; rect?; supersample? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `background` | 是 | `Rgba` |
| `layers` | 是 | `readonly DecalLayer[]` |
| `rect` | 否 | `readonly [number, number, number, number]` |
| `supersample` | 否 | `number` |

### decodeSdf

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<SdfData, ModelingError>`

### decodeSelectorAst

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<{ readonly ast: SelectorAst; readonly cardinality: Cardinality; }, ModelingError>`
- **说明**: Decode FXSL v1 selector bytes back into a pure-data SelectorAst and cardinality.

### decodeSnapshot

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<EditMesh, ModelingError>`
- **说明**: Decode a snapshot by replaying its faces, then restoring attributes, flags and corner values.

### decodeVector

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Float64Array`

### DEFAULT_WORK_BUDGET

- **类型**: `const`
- **签名**: `200000000`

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

### deliverAsset

- **类型**: `function`
- **签名**: `(source: DeliverySource, profile: AssetOutputProfileId | AssetOutputProfile, options: DeliverOptions) => Result<DeliveredAsset, DeliveryError>`

### DeliverBake

- **类型**: `interface`
- **签名**: `interface DeliverBake { resolution; maps }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `number` |
| `maps` | 是 | `readonly ('normal' \| 'ao')[]` |

### DeliveredAsset

- **类型**: `interface`
- **签名**: `interface DeliveredAsset { mesh; model; lods; textures; report }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mesh` | 是 | `MeshAsset` |
| `model` | 是 | `Model` |
| `lods` | 是 | `readonly MeshAsset[]` |
| `textures` | 是 | `BakeResult['textures'] & { readonly albedo?: TextureAsset }` |
| `report` | 是 | `DeliveryReport` |

### DeliverOptions

- **类型**: `interface`
- **签名**: `interface DeliverOptions { exact; sizes; merge?; detailSize?; bake?; lods?; albedo? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `exact` | 是 | `ExactStage` |
| `sizes` | 是 | `readonly number[]` |
| `merge` | 否 | `Readonly<Record<string, string>>` |
| `detailSize` | 否 | `number` |
| `bake` | 否 | `DeliverBake` |
| `lods` | 否 | `readonly number[]` |
| `albedo` | 否 | `AlbedoAtlas` |

### DELIVERY_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<DeliveryErrorCode, string>>`

### DeliveryAttempt

- **类型**: `interface`
- **签名**: `interface DeliveryAttempt { size; triangles; vertices; materials; issues }`
- **说明**: One size of the search: its measured counts and the issue codes its verdict raised.

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `number` |
| `triangles` | 是 | `number` |
| `vertices` | 是 | `number` |
| `materials` | 是 | `number` |
| `issues` | 是 | `readonly AssetBudgetCode[]` |

### DeliveryBakeReport

- **类型**: `interface`
- **签名**: `interface DeliveryBakeReport { maps; detailSize; bytes; pass; issues; groups; baseNormals; refusal? }`
- **说明**: The bake of the delivered base against its detail.

| 成员 | 必填 | 类型 |
|---|---|---|
| `maps` | 是 | `DeliverBake['maps']` |
| `detailSize` | 是 | `number` |
| `bytes` | 是 | `number` |
| `pass` | 是 | `boolean` |
| `issues` | 是 | `BakeResult['issues']` |
| `groups` | 是 | `readonly BakeGroupReport[]` |
| `baseNormals` | 是 | `typeof BASE_CREASE_NORMALS` |
| `refusal` | 否 | `{ readonly code: string; readonly expected: string; readonly hint: string }` |

### DeliveryError

- **类型**: `interface`
- **签名**: `interface DeliveryError { code; expected; hint; detail }`
- **说明**: Expected failure of a delivery: a value, never a throw.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `DeliveryErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### DeliveryErrorCode

- **类型**: `type`
- **签名**: `type DeliveryErrorCode = | 'delivery-invalid-argument' | 'delivery-part-refused' | 'delivery-no-size-fits' | 'delivery-kernel-failed'`

### DeliveryLayout

- **类型**: `type`
- **签名**: `type DeliveryLayout = 'normal' | 'ormh' | 'color' | 'mask'`
- **说明**: Channel layout of a delivery texture: `normal` keeps tangent-space X and Y (Z is rebuilt by the shader), `ormh` packs occlusion, roughness, metalness and height (glTF order, linear), `color` is a base

### DeliveryPart

- **类型**: `interface`
- **签名**: `interface DeliveryPart { name; shape; material }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `shape` | 是 | `Shape` |
| `material` | 是 | `string` |

### DeliveryReport

- **类型**: `interface`
- **签名**: `interface DeliveryReport { profile; size; attempts; stats; budget; uv; steps; bake? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `string` |
| `size` | 是 | `number` |
| `attempts` | 是 | `readonly DeliveryAttempt[]` |
| `stats` | 是 | `AssetStats` |
| `budget` | 是 | `{ readonly ok: true; readonly issues: readonly Issue<AssetBudgetCode>[] }` |
| `uv` | 是 | `{ readonly islands: number; readonly coverage: number; readonly exactOverlapPairs: number; readonly…` |
| `steps` | 是 | `readonly DeliveryStepReport[]` |
| `bake` | 否 | `DeliveryBakeReport` |

### DeliverySource

- **类型**: `interface`
- **签名**: `interface DeliverySource { parts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `readonly DeliveryPart[]` |

### DeliveryStep

- **类型**: `type`
- **签名**: `type DeliveryStep = | 'quad' | 'assign' | 'seams' | 'unwrap' | 'pack' | 'bake' | 'atlas' | 'lod' | 'budget'`

### DeliveryStepReport

- **类型**: `interface`
- **签名**: `interface DeliveryStepReport { step; status; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `step` | 是 | `DeliveryStep` |
| `status` | 是 | `'ok' \| 'skipped' \| 'failed'` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### Delta

- **类型**: `interface`
- **签名**: `interface Delta { a; b; delta }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `number` |
| `b` | 是 | `number` |
| `delta` | 是 | `number` |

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

### DetailView

- **类型**: `interface`
- **签名**: `interface DetailView { id; of; detail }`
- **说明**: An enlarged window of another view: `box` is [minU, minV, maxU, maxV] in the parent's coordinates (meters) and `scale` the sheet millimeters per meter the detail is drawn at (1:2 is 500).

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `of` | 是 | `string` |
| `detail` | 是 | `{ readonly box: readonly [number, number, number, number]; readonly scale: number; readonly label?:…` |

### DeviationCode

- **类型**: `type`
- **签名**: `type DeviationCode = 'deviation-exceeded' | 'nothing-checked'`
- **说明**: Closed findings emitted by a deviation report.

### DeviationOptions

- **类型**: `interface`
- **签名**: `interface DeviationOptions { tolerance?; samples?; bands? }`
- **说明**: Sampling density, pass tolerance and absolute-distance bands for a deviation report.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `samples` | 否 | `number` |
| `bands` | 否 | `readonly number[]` |

### DeviationReport

- **类型**: `interface`
- **签名**: `interface DeviationReport { pass; tolerance; toSurfaces; toTarget?; issues }`
- **说明**: Bidirectional sampled deviation and its tolerance findings.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `tolerance` | 是 | `number` |
| `toSurfaces` | 是 | `DeviationSide` |
| `toTarget` | 否 | `DeviationSide` |
| `issues` | 是 | `readonly Issue<DeviationCode>[]` |

### DeviationSide

- **类型**: `interface`
- **签名**: `interface DeviationSide { count; max; mean; rms; p95; signed; worst; bands }`
- **说明**: Summary statistics for one direction of a deviation measurement.

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `max` | 是 | `number` |
| `mean` | 是 | `number` |
| `rms` | 是 | `number` |
| `p95` | 是 | `number` |
| `signed` | 是 | `readonly [number, number]` |
| `worst` | 是 | `DeviationPlace` |
| `bands` | 是 | `readonly { readonly limit: number; readonly share: number }[]` |

### DeviationTarget

- **类型**: `type`
- **签名**: `type DeviationTarget = | { readonly points: readonly Tuple3[] } | { readonly mesh: { readonly positions: ArrayLike<number>; readonly indices: ArrayLike<number> }; } | { readonly surfaces: readonly Nu…`
- **说明**: Target geometry compared against the measured NURBS patches.

### DiffElement

- **类型**: `interface`
- **签名**: `interface DiffElement { face; centroid; label?; role? }`
- **说明**: A face of one side, located by its canonical (compacted) id.

| 成员 | 必填 | 类型 |
|---|---|---|
| `face` | 是 | `number` |
| `centroid` | 是 | `Tuple3` |
| `label` | 否 | `string` |
| `role` | 否 | `string` |

### diffMeshes

- **类型**: `function`
- **签名**: `(sideA: Side, sideB: Side, options?: DiffOptions) => Result<MeshDiff, ModelingError>`
- **说明**: Structured difference between two mesh states (sessions, checkpoints or FXEM snapshots; design 11.2 `model.diff`): counts, closedness, volume, area and bounds deltas, per-provenance face matching (unc

### DiffOptions

- **类型**: `interface`
- **签名**: `interface DiffOptions { tolerance?; limit?; work? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `limit` | 否 | `number` |
| `work` | 否 | `number` |

### dilateAtlas

- **类型**: `function`
- **签名**: `(options: DilateAtlasOptions) => Result<DilateAtlasResult, ModelingError>`
- **说明**: Dilate 2D atlas `TextureAsset` buffers on CPU via the Rust kernel (`mk_atlas_dilate`).

### DilateAtlasOptions

- **类型**: `interface`
- **签名**: `interface DilateAtlasOptions { textures; mask?; owner?; frame?; categorical?; gutter?; wrap?; protectMip?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textures` | 是 | `Readonly<Record<string, TextureAsset>>` |
| `mask` | 否 | `Uint8Array` |
| `owner` | 否 | `Int32Array` |
| `frame` | 否 | `Int32Array` |
| `categorical` | 否 | `readonly string[]` |
| `gutter` | 否 | `number \| 'fill'` |
| `wrap` | 否 | `{ readonly u?: boolean; readonly v?: boolean }` |
| `protectMip` | 否 | `number` |
| `mips` | 否 | `boolean` |
| `alphaCutoff` | 否 | `number` |
| `backend` | 否 | `'auto' \| 'rust' \| 'ts'` |

### DilateAtlasResult

- **类型**: `interface`
- **签名**: `interface DilateAtlasResult { textures; bleed; backend }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textures` | 是 | `Readonly<Record<string, TextureAsset>>` |
| `bleed` | 是 | `AtlasBleedReport` |
| `backend` | 是 | `'ts' \| 'rust' \| 'webgpu'` |

### dilateAtlasWithGpu

- **类型**: `function`
- **签名**: `(options: DilateAtlasOptions, device: GPUDevice) => Promise<Result<DilateAtlasResult, ModelingError>>`
- **说明**: Dilate 2D atlas `TextureAsset` maps on WebGPU reusing the bake JFA + ring dilation + RGBA8 pack pipelines.

### Distribution

- **类型**: `interface`
- **签名**: `interface Distribution { max; p50; p95; over; limit }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `max` | 是 | `number` |
| `p50` | 是 | `number` |
| `p95` | 是 | `number` |
| `over` | 是 | `number` |
| `limit` | 是 | `number` |

### divergingColor

- **类型**: `function`
- **签名**: `(x: number) => Tuple3`
- **说明**: Diverging blue-white-red color of `x` in [-1, 1], as linear RGB for a vertex-color material: the display color is interpolated, then squared (gamma 2 into linear).

### Domain

- **类型**: `type`
- **签名**: `type Domain = 'face' | 'edge' | 'vert'`

### DomainRegion

- **类型**: `type`
- **签名**: `type DomainRegion = ( | { readonly uv: RegionInput } | { readonly view: OrthoView; readonly region: RegionInput } ) & { readonly ring?: number; }`
- **说明**: A region of a patch's parameter domain: `uv` in normalized domain coordinates ([0, 1] x [0, 1] covers the patch), or `view`: an outline in that orthographic view (view meters) projected along the view

### dougong

- **类型**: `function`
- **签名**: `(options?: DougongOptions) => Result<RecipePart, ModelingError>`
- **说明**: jixinzao (double-chao) bracket set on a ludou, built from one table of continuous members and dous.

### DOUGONG_RANGES

- **类型**: `const`
- **签名**: `{ readonly puzuo: readonly [4, 5]; readonly curlFacets: readonly [2, 8]; readonly curlRunFen: readonly [2, 12]; readonly curlDropFen: readonly [1, 10]; readonly armThicknessFen: readonly [6, 14]; }`

### DougongOptions

- **类型**: `interface`
- **签名**: `interface DougongOptions { puzuo?; grade?; curl?; curlFacets?; curlRunFen?; curlDropFen?; armThicknessFen? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `puzuo` | 否 | `DougongPuzuo` |
| `grade` | 否 | `number` |
| `curl` | 否 | `DougongCurl` |
| `curlFacets` | 否 | `number` |
| `curlRunFen` | 否 | `number` |
| `curlDropFen` | 否 | `number` |
| `armThicknessFen` | 否 | `number` |

### DougongPuzuo

- **类型**: `type`
- **签名**: `type DougongPuzuo = 4 | 5`

### draft

- **类型**: `function`
- **签名**: `(source: { readonly editMesh: EditMesh; readonly poisoned?: ModelingError | undefined; }, options: DraftOptions) => Result<DraftReport, ModelingError>`
- **说明**: Draft against a pull direction: each face's angle to the direction and its class, and the faces a ray along the direction finds hidden behind other faces.

### DraftClass

- **类型**: `type`
- **签名**: `type DraftClass = 'safe' | 'critical' | 'undercut'`
- **说明**: Stamping within `warn` of the direction is safe, up to 90 critical, beyond an undercut.

### DraftFace

- **类型**: `interface`
- **签名**: `interface DraftFace { face; angle; class }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `face` | 是 | `number` |
| `angle` | 是 | `number` |
| `class` | 是 | `DraftClass` |

### DraftOptions

- **类型**: `interface`
- **签名**: `interface DraftOptions { direction; faces?; warn? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `direction` | 是 | `Tuple3` |
| `faces` | 否 | `FaceSelector` |
| `warn` | 否 | `number` |

### DraftReport

- **类型**: `interface`
- **签名**: `interface DraftReport { faces; critical; undercut; shadowed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `readonly DraftFace[]` |
| `critical` | 是 | `readonly number[]` |
| `undercut` | 是 | `readonly number[]` |
| `shadowed` | 是 | `readonly number[]` |

### Drawing

- **类型**: `interface`
- **签名**: `interface Drawing { name; sources?; views; items }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `sources` | 否 | `readonly DrawingSource[]` |
| `views` | 是 | `readonly DrawingView[]` |
| `items` | 是 | `readonly DrawingItem[]` |

### DRAWING_ROLES

- **类型**: `const`
- **签名**: `readonly DrawingRole[]`

### drawingBaseView

- **类型**: `function`
- **签名**: `(view: DrawingView, views: readonly DrawingView[]) => BaseView`
- **说明**: The view whose plane `view` shows: itself, or a detail's parent.

### DrawingCheck

- **类型**: `type`
- **签名**: `type DrawingCheck = 'section' | 'silhouette' | 'feature' | 'dimension' | 'material'`
- **说明**: 3D against the session's design drawings (`validate({ drawing })`): drawn sections against the state cut at their station, closed silhouettes against the state's projection (IoU), feature curves again

### DrawingCheckOptions

- **类型**: `interface`
- **签名**: `interface DrawingCheckOptions { reach?; coverage? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reach` | 否 | `number` |
| `coverage` | 否 | `number` |

### drawingCurve3

- **类型**: `function`
- **签名**: `(d: ResolvedDrawing, link: string, options?: DrawingCurve3Options) => Result<NurbsCurve, ModelingError>`
- **说明**: The space curve of a link drawn in two ortho views that share one world axis (side and plan share z, front and side y, front and plan x): each view's curve is read along the shared axis, the third coo

### DrawingCurve3Options

- **类型**: `interface`
- **签名**: `interface DrawingCurve3Options { tolerance?; controlPoints? }`
- **说明**: Options of `drawingCurve3`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `controlPoints` | 否 | `number` |

### drawingDxf

- **类型**: `function`
- **签名**: `(d: ResolvedDrawing, options?: SheetOptions) => Result<string, ModelingError>`
- **说明**: The drawing as DXF R12 (AC1009) in millimeters: views laid out like the SVG sheet.

### DrawingFinding

- **类型**: `interface`
- **签名**: `interface DrawingFinding { check; drawing; item; view; tolerance; max?; back?; outside?, … (+6) }`
- **说明**: One failed drawing check, in the `detail` of a `drawing` validation warning.

| 成员 | 必填 | 类型 |
|---|---|---|
| `check` | 是 | `DrawingCheck` |
| `drawing` | 是 | `string` |
| `item` | 是 | `string` |
| `view` | 是 | `string` |
| `tolerance` | 是 | `number` |
| `max` | 否 | `number` |
| `back` | 否 | `number` |
| `outside` | 否 | `number` |
| `coverage` | 否 | `number` |
| `iou` | 否 | `number` |
| `measured` | 否 | `number` |
| `value` | 否 | `number` |
| `expected` | 否 | `string` |
| `found` | 否 | `string` |

### DrawingItem

- **类型**: `type`
- **签名**: `type DrawingItem = DrawnPoint | DrawnLine | DrawnDimension | DrawnNote | DrawnTable`

### drawingPng

- **类型**: `function`
- **签名**: `(d: ResolvedDrawing, options?: RasterOptions) => Result<Uint8Array, ModelingError>`
- **说明**: The raster as a deterministic PNG file (`drawingRaster` encoded).

### drawingRaster

- **类型**: `function`
- **签名**: `(d: ResolvedDrawing, options?: RasterOptions) => Result<RasterImage, ModelingError>`
- **说明**: Render a resolved drawing to an RGBA image with the layout of `drawingSvg`: the SVG is the layout of record, and this paints it.

### DrawingRole

- **类型**: `type`
- **签名**: `type DrawingRole = | 'package' | 'silhouette' | 'visible' | 'hidden' | 'feature' | 'section' | 'break' | 'pivot' | 'linkage' | 'structure' | 'guide' | 'construction' | 'material'`
- **说明**: What an item is for; export layers and line types derive from it.

### DrawingSource

- **类型**: `interface`
- **签名**: `interface DrawingSource { title; url?; note? }`
- **说明**: Where a drawing fact comes from; drawings store links and notes, never images.

| 成员 | 必填 | 类型 |
|---|---|---|
| `title` | 是 | `string` |
| `url` | 否 | `string` |
| `note` | 否 | `string` |

### drawingSvg

- **类型**: `function`
- **签名**: `(d: ResolvedDrawing, options?: SheetOptions) => Result<string, ModelingError>`
- **说明**: The drawing as an SVG sheet (sizes in millimeters).

### drawingTable

- **类型**: `function`
- **签名**: `(id: string, view: string, source: TableSource) => Result<DrawnTable, ModelingError>`
- **说明**: A table item derived from its owner: DTS rows (zone defaults merged with row limits, and the gauge status when a report is given), joints in the order given (parents first), or the bill of exploded pa

### DrawingView

- **类型**: `type`
- **签名**: `type DrawingView = BaseView | DetailView | ExplodeView`

### drawingViewFrame

- **类型**: `function`
- **签名**: `(view: BaseView) => { readonly frame: ViewFrame; readonly depth: number; }`
- **说明**: The frame of a drawing view and the depth of its plane: section planes read like the matching ortho view and sit at their station along its toward axis, so `fromView(frame, p, depth)` is the world poi

### DrawnDimension

- **类型**: `interface`
- **签名**: `interface DrawnDimension { kind; measure; refs; value }`
- **说明**: A measured value.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'dimension'` |
| `measure` | 是 | `'distance' \| 'dx' \| 'dy' \| 'angle' \| 'radius'` |
| `refs` | 是 | `readonly string[]` |
| `value` | 是 | `number` |

### DrawnLine

- **类型**: `interface`
- **签名**: `interface DrawnLine { kind; curve; closed?; continuity?; inset? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'curve'` |
| `curve` | 是 | `CurveSpec` |
| `closed` | 否 | `boolean` |
| `continuity` | 否 | `'G0' \| 'G1' \| 'G2'` |
| `inset` | 否 | `number` |

### DrawnNote

- **类型**: `interface`
- **签名**: `interface DrawnNote { kind; refs; text; at?; balloon?; deviation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'note'` |
| `refs` | 是 | `readonly string[]` |
| `text` | 是 | `string` |
| `at` | 否 | `Point2` |
| `balloon` | 否 | `boolean` |
| `deviation` | 否 | `number` |

### DrawnPoint

- **类型**: `interface`
- **签名**: `interface DrawnPoint { kind; at; depth? }`
- **说明**: A hard point or pivot; `depth` (along the view's toward axis) makes it a 3D point.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'point'` |
| `at` | 是 | `Point2` |
| `depth` | 否 | `number` |

### DrawnTable

- **类型**: `interface`
- **签名**: `interface DrawnTable { kind; columns; rows }`
- **说明**: A table listed under its view like notes.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'table'` |
| `columns` | 是 | `readonly string[]` |
| `rows` | 是 | `readonly (readonly (string \| number)[])[]` |

### DTS_ZONES

- **类型**: `const`
- **签名**: `Readonly<Record<ShutLineZone, ShutLineLimits>>`
- **说明**: Zones (nominal gap 3.5 mm): A visible upper and side panels, B bumpers, intakes, lamps and arch lips, C the underside.

### DtsRow

- **类型**: `interface`
- **签名**: `interface DtsRow { id; parts; zone?; limits?; mirror?; break?; exception?; clearance? }`
- **说明**: One DTS row: a seam between two panels, named by their face tags.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `parts` | 是 | `readonly [string, string]` |
| `zone` | 否 | `ShutLineZone` |
| `limits` | 否 | `Partial<ShutLineLimits>` |
| `mirror` | 否 | `string` |
| `break` | 否 | `{ readonly drawing: string; readonly item: string }` |
| `exception` | 否 | `ShutLineException` |
| `clearance` | 否 | `{ readonly min: number }` |

### EDGE_KIND

- **类型**: `const`
- **签名**: `{ readonly boundary: 1; readonly seam: 2; readonly hard: 4; readonly crease: 8; readonly smooth: 16; }`
- **说明**: Bits of `edgeKinds`.

### EDGE_SEAM

- **类型**: `const`
- **签名**: `2`

### EDGE_SHARP

- **类型**: `const`
- **签名**: `1`
- **说明**: Edge intent flags.

### EdgeClass

- **类型**: `type`
- **签名**: `type EdgeClass = 'primary' | 'blend' | 'trim'`
- **说明**: Which limits an edge is judged by: patch sides, edges of a transition patch, trim edges.

### EdgeFlowCode

- **类型**: `type`
- **签名**: `type EdgeFlowCode = | 'feature-loop' | 'aspect' | 'size-ratio' | 'trim-aspect' | 'trim-size-ratio' | 'triangles' | 'poles'`

### EdgeFlowOptions

- **类型**: `interface`
- **签名**: `interface EdgeFlowOptions { faces?; tolerance?; coverage?; maxAspect?; maxSizeRatio?; maxTrimAspect?; maxTrimSizeRatio?; limit? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 否 | `readonly number[]` |
| `tolerance` | 否 | `number` |
| `coverage` | 否 | `number` |
| `maxAspect` | 否 | `number` |
| `maxSizeRatio` | 否 | `number` |
| `maxTrimAspect` | 否 | `number` |
| `maxTrimSizeRatio` | 否 | `number` |
| `limit` | 否 | `number` |

### EdgeFlowReport

- **类型**: `interface`
- **签名**: `interface EdgeFlowReport { pass; faces; quads; triangles; ngons; aspect; sizeRatio; trim, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `faces` | 是 | `number` |
| `quads` | 是 | `number` |
| `triangles` | 是 | `number` |
| `ngons` | 是 | `number` |
| `aspect` | 是 | `Distribution` |
| `sizeRatio` | 是 | `Distribution` |
| `trim` | 是 | `{ readonly faces: number; readonly triangles: number; readonly aspect: Distribution; readonly sizeR…` |
| `poles` | 是 | `{ readonly count: number; readonly byValence: Readonly<Record<string, number>> }` |
| `featureLoops` | 是 | `readonly FeatureLoop[]` |
| `issues` | 是 | `readonly Issue<EdgeFlowCode>[]` |

### edgeKinds

- **类型**: `function`
- **签名**: `(mesh: EditMesh, normals: NormalMode) => Uint8Array`
- **说明**: The derived per-edge classification (`EDGE_KIND` bits, indexed by edge id) under the export normal mode, for inspection and tests: the export normal groups and the UV planners read its single-edge que

### EdgeLimits

- **类型**: `interface`
- **签名**: `interface EdgeLimits { position?; angle?; curvatureRatio?; rateRatio? }`
- **说明**: Per-class limits: gap (m), kink (degrees), curvature and curvature-rate jumps relative to the larger side.

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `number` |
| `angle` | 否 | `number` |
| `curvatureRatio` | 否 | `number` |
| `rateRatio` | 否 | `number` |

### EdgeProvenance

- **类型**: `interface`
- **签名**: `interface EdgeProvenance { operand; ring; edge }`
- **说明**: Per output ring (shapes in order, outline first): for each edge the input operand, the ring of that operand (outlines and holes in input order) and its edge, or -1 for edges an offset join or cap crea

| 成员 | 必填 | 类型 |
|---|---|---|
| `operand` | 是 | `Uint8Array` |
| `ring` | 是 | `Int32Array` |
| `edge` | 是 | `Int32Array` |

### EdgeResidual

- **类型**: `interface`
- **签名**: `interface EdgeResidual { gap; angle; curvature; curvatureRatio; rate; rateRatio; samples }`
- **说明**: Worst cross-edge deviations along one known pair of sides (`measureEdge`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `gap` | 是 | `number` |
| `angle` | 是 | `number` |
| `curvature` | 是 | `number` |
| `curvatureRatio` | 是 | `number` |
| `rate` | 是 | `number` |
| `rateRatio` | 是 | `number` |
| `samples` | 是 | `number` |

### edgeSel

- **类型**: `const`
- **签名**: `{ all(): EdgeSelector; dihedral(compare: ">" | "<", degrees: number): EdgeSelector; meshBoundary(): EdgeSelector; parallel(axis: Axis, degrees?: number): EdgeSelector; perpendicular(axis: Axis, degre…`
- **说明**: Edge selector constructors.

### EdgeSelector

- **类型**: `type`
- **签名**: `type EdgeSelector = Selector<'edge'>`

### edgeSharpness

- **类型**: `function`
- **签名**: `(mesh: EditMesh, e: number, fallback?: number) => number`
- **说明**: Crease strength of an edge: infinite on an open boundary, 0 when smooth.

### EditMesh

- **类型**: `class`
- **签名**: `class EditMesh { reserve(), isVertexAlive(), isFaceAlive(), isEdgeAlive(), addVertex(), removeVertex(), setPosition(), findHalf() }`
- **说明**: Editable manifold polygon mesh: paired half-edges (twin = h ^ 1, edge = h >> 1), n-gon faces and per-corner channels.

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
- **签名**: `interface EditMeshStore { backend; topologyStamp; shapeStamp; vertexCount; faceCount; edgeCount; views; channelViews, … (+17) }`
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
| `setCorner` | 是 | `(name: CornerChannelName, h: number, value: ArrayLike<number>) => void` |
| `internTag` | 是 | `(name: string, create: boolean) => number` |
| `internLabel` | 是 | `(name: string) => number` |
| `internRole` | 是 | `(name: string) => number` |
| `internMaterial` | 是 | `(name: string) => number` |
| `takeSnapshot` | 是 | `() => MeshSnapshotToken` |
| `restoreSnapshot` | 是 | `(token: MeshSnapshotToken) => void` |
| `releaseSnapshot` | 是 | `(token: MeshSnapshotToken) => void` |
| `dispose` | 是 | `() => void` |

### EmissiveOptions

- **类型**: `interface`
- **签名**: `interface EmissiveOptions { color; intensity?; segments?; placement?; key? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `color` | 是 | `Color` |
| `intensity` | 否 | `number` |
| `segments` | 否 | `{ readonly count: number; readonly gap: number; readonly texture: TextureSink; }` |
| `placement` | 否 | `TexturePlacement` |
| `key` | 否 | `string` |

### encodeCsr

- **类型**: `function`
- **签名**: `(a: CsrMatrix) => Uint8Array`
- **说明**: Canonical CSR bytes of a solve.sparse input: header (magic, rows, cols, nnz as little-endian int32), rowPtr and colIdx (int32), values (float64), all little-endian.

### encodeSdf

- **类型**: `function`
- **签名**: `(grid: SdfData) => Uint8Array`
- **说明**: Canonical little-endian bytes of a grid (the `voxel` job's grid input and output).

### encodeSelectorAst

- **类型**: `function`
- **签名**: `(ast: SelectorAst, cardinality?: Cardinality) => Result<Uint8Array, ModelingError>`
- **说明**: Encode a pure-data SelectorAst and cardinality into compact FXSL v1 bytes.

### encodeSnapshot

- **类型**: `function`
- **签名**: `(source: EditMesh) => Uint8Array`
- **说明**: Encode the canonical (compacted) form of a mesh.

### encodeVector

- **类型**: `function`
- **签名**: `(v: Float64Array) => Uint8Array`

### ESCAPEMENT_RANGES

- **类型**: `const`
- **签名**: `{ readonly hubTips: readonly [0.1, 0.8]; readonly spokeWidthTips: readonly [0.02, 0.4]; readonly leverTips: readonly [2.5, 3.5]; }`
- **说明**: Declared ranges, relative to the tip radius.

### escapementReleaseAngle

- **类型**: `function`
- **签名**: `(options: SteelyardStopOptions) => Result<number, ModelingError>`
- **说明**: Lever joint angle (degrees, zero at the built seat) that lifts the nose clear of the tooth tips, out to `tip * (1 + RELEASE_MARGIN)`.

### escapementStopAngle

- **类型**: `function`
- **签名**: `(options: SteelyardStopOptions, wheelAngle: number) => Result<number, ModelingError>`
- **说明**: Stop joint angle (degrees, zero at the built seat) at which the nose rests on the wheel turned by `wheelAngle` (degrees).

### escapementWheel

- **类型**: `function`
- **签名**: `(options: EscapementWheelOptions) => Result<RecipePart, ModelingError>`
- **说明**: Single-lever detent: the steelyard stop lifts, passes one tooth, and drops, so it locks and releases one tooth per lift.

### EscapementWheelOptions

- **类型**: `interface`
- **签名**: `interface EscapementWheelOptions { hubRadius; spokeWidth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hubRadius` | 是 | `number` |
| `spokeWidth` | 是 | `number` |

### evaluateBakeMaps

- **类型**: `function`
- **签名**: `(correspondence: BakeCorrespondence, options: BakeEvalOptions) => Result<BakeResult, ModelingError>`
- **说明**: Evaluate arbitrary maps (`normal`, `ao`, `curvature`, `edgeWear`, `cavity`, `ormh`, `slots`, etc.) on CPU via the Rust kernel from an existing `BakeCorrespondence` without repeating UV rasterization o

### evaluateBakeMapsWithGpu

- **类型**: `function`
- **签名**: `(correspondence: BakeCorrespondence, options: BakeEvalOptions, device: GPUDevice) => Promise<Result<BakeResult, ModelingError>>`
- **说明**: Evaluate arbitrary maps on WebGPU from an existing `BakeCorrespondence` without rebuilding BVHs, rasterizing base UVs, or re-running primary correspondence rays (when AO is omitted, no BVH buffers are

### evaluateSelectorAst

- **类型**: `function`
- **签名**: `(mesh: EditMesh, ast: SelectorAst) => number[]`
- **说明**: Evaluate a SelectorAst in ascending id order against an EditMesh.

### evenOddFill

- **类型**: `function`
- **签名**: `(segments: readonly Segment2[]) => Result<Point2[], ModelingError>`
- **说明**: Even-odd fill of a set of closed outlines given as unordered segments, as counter-clockwise triangles (flattened `[a, b, c, ...]`).

### evenOddHatch

- **类型**: `function`
- **签名**: `(segments: readonly Segment2[], spacing: number, angle: number) => Result<Segment2[], ModelingError>`
- **说明**: Hatch lines (`spacing` apart, at `angle` degrees) clipped to the even-odd interior.

### ExplodedPart

- **类型**: `interface`
- **签名**: `interface ExplodedPart { name; faces; centroid; offset; authored; order }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `faces` | 是 | `number` |
| `centroid` | 是 | `Tuple3` |
| `offset` | 是 | `Tuple3` |
| `authored` | 是 | `boolean` |
| `order` | 是 | `number` |

### explodeDrawing

- **类型**: `function`
- **签名**: `(mesh: EditMesh, d: Drawing) => Result<Drawing, ModelingError>`
- **说明**: Fill every explode view of the drawing from the mesh: per part, its front-facing outline (painted back to front) and sharp creases, a numbered balloon, and one bill of materials.

### ExplodeGrouping

- **类型**: `type`
- **签名**: `type ExplodeGrouping = 'tag' | 'label' | 'material' | 'island'`
- **说明**: How faces group into explode parts.

### explodeMesh

- **类型**: `function`
- **签名**: `(mesh: EditMesh, options: ExplodeOptions) => Result<{ readonly mesh: EditMesh; readonly parts: readonly ExplodedPart[]; }, ModelingError>`
- **说明**: Copy the mesh with every part moved along its direction: authored directions win, others point from the area-weighted subject center to the part center.

### ExplodeOptions

- **类型**: `interface`
- **签名**: `interface ExplodeOptions { by; distance; directions?; order? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `by` | 是 | `ExplodeGrouping` |
| `distance` | 是 | `number` |
| `directions` | 否 | `Readonly<Record<string, readonly [number, number, number]>>` |
| `order` | 否 | `readonly (readonly string[])[]` |

### ExplodeView

- **类型**: `interface`
- **签名**: `interface ExplodeView { id; of; explode }`
- **说明**: The parent view's plane with its parts moved apart by `explodeDrawing`: the view's items are derived (outlines painted back to front, balloons, bill of materials) and it holds no hidden-line removal.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `of` | 是 | `string` |
| `explode` | 是 | `ExplodeOptions` |

### exportMesh

- **类型**: `function`
- **签名**: `(mesh: EditMesh, options?: ExportOptions) => Result<ExportResult, ModelingError>`
- **说明**: Export a compacted mesh to an immutable MeshAsset.

### ExportOptions

- **类型**: `interface`
- **签名**: `interface ExportOptions { normals?; checkTopology?; surface?; surfaces?; domain? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `normals` | 否 | `NormalMode` |
| `checkTopology` | 否 | `boolean` |
| `surface` | 否 | `SurfaceContract` |
| `surfaces` | 否 | `readonly { readonly name: string; readonly surface: NurbsSurface }[]` |
| `domain` | 否 | `CornerChannelName` |

### exportPbrTextureAssets

- **类型**: `function`
- **签名**: `(surface: RustPbrSurface, options?: { readonly heightNormalStrength?: number; readonly mips?: boolean; readonly dispose?: boolean; }) => Result<PbrTextureAssets, ModelingError>`
- **说明**: Export a `RustPbrSurface` stack directly into `TextureAsset`s packed with canonical `mipChain` filtering (`srgb` albedo/emissive, unit-renormalized `normal`, linear `orm`).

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
- **签名**: `interface ExportSidecar { vertexCorner; triangleFace; triangleEdge; faceLabel; faceRole; faceFlags; faceTags; tagWords, … (+4) }`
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

### ExportTopology

- **类型**: `interface`
- **签名**: `interface ExportTopology { freeEdges; nonManifoldEdges; components }`
- **说明**: Edge and shell counts of a mesh after welding positions at distance 0.

| 成员 | 必填 | 类型 |
|---|---|---|
| `freeEdges` | 是 | `number` |
| `nonManifoldEdges` | 是 | `number` |
| `components` | 是 | `number` |

### ExtendOptions

- **类型**: `interface`
- **签名**: `interface ExtendOptions { continuity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `continuity` | 否 | `'G1' \| 'G2'` |

### ExtrudeContourOptions

- **类型**: `interface`
- **签名**: `interface ExtrudeContourOptions { depth; grow? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `depth` | 是 | `readonly [number, number]` |
| `grow` | 否 | `number` |

### ExtrudePolygonOptions

- **类型**: `interface`
- **签名**: `interface ExtrudePolygonOptions { points; holes?; depth; steps? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `readonly Point2[]` |
| `holes` | 否 | `readonly (readonly Point2[])[]` |
| `depth` | 是 | `number` |
| `steps` | 否 | `number` |

### FACE_EDGE_ROUND

- **类型**: `const`
- **签名**: `2`
- **说明**: Edge treatment (a bevel's round or chamfer, a surface blend band): not panel skin.

### FACE_FLOAT

- **类型**: `const`
- **签名**: `16`
- **说明**: A floating detail shell: booleans carry it untouched, the bake reads it as a floater.

### FACE_MIRRORED

- **类型**: `const`
- **签名**: `1`
- **说明**: Face flags.

### FACE_SURFACE_TRIM

- **类型**: `const`
- **签名**: `32`
- **说明**: A cell `m.surface` cut along a trim loop.

### faceAspect

- **类型**: `function`
- **签名**: `(points: readonly Tuple3[], normal: Tuple3) => number`
- **说明**: Aspect ratio of a face: the ratio of the principal extents of its corners in its plane.

### FacePick

- **类型**: `interface`
- **签名**: `interface FacePick { faces?; rays?; boxes? }`
- **说明**: Element picks of a human: face ids, rays (clicks) and box selects; the result is their union.

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 否 | `readonly number[]` |
| `rays` | 否 | `readonly PickRay[]` |
| `boxes` | 否 | `readonly PickBox[]` |

### FaceProvenance

- **类型**: `interface`
- **签名**: `interface FaceProvenance { operand; face; triangle }`
- **说明**: Per output face (in the output's FXEM face order): the input operand, the face of that operand's FXEM and the triangle of the face's canonical triangulation (`jobTriangles`) the output face lies in.

| 成员 | 必填 | 类型 |
|---|---|---|
| `operand` | 是 | `Uint8Array` |
| `face` | 是 | `Int32Array` |
| `triangle` | 是 | `Int32Array` |

### faceSel

- **类型**: `const`
- **签名**: `{ all(): FaceSelector; tag(name: string): FaceSelector; createdBy(label: string, role?: string): FaceSelector; material(slot: string): FaceSelector; mirrored(): FaceSelector; role(role: PartRole): Fa…`
- **说明**: Face selector constructors and modifiers.

### FaceSelector

- **类型**: `type`
- **签名**: `type FaceSelector = Selector<'face'>`

### FairnessOptions

- **类型**: `interface`
- **签名**: `interface FairnessOptions { samples?; maxInflections?; spike?; maxCurvatureRate?; maxRateRatio? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `samples` | 否 | `number` |
| `maxInflections` | 否 | `number` |
| `spike` | 否 | `number` |
| `maxCurvatureRate` | 否 | `number` |
| `maxRateRatio` | 否 | `number` |

### FairSurfaceOptions

- **类型**: `interface`
- **签名**: `interface FairSurfaceOptions { fair; keep? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fair` | 是 | `{ readonly stretch?: number; readonly bend?: number; readonly rate?: number }` |
| `keep` | 否 | `'boundary' \| 'none'` |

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

### FeatureLoop

- **类型**: `interface`
- **签名**: `interface FeatureLoop { name; length; coverage; edges; chains; gaps; pass }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `length` | 是 | `number` |
| `coverage` | 是 | `number` |
| `edges` | 是 | `number` |
| `chains` | 是 | `number` |
| `gaps` | 是 | `readonly { readonly range: readonly [number, number]; readonly point: Tuple3 }[]` |
| `pass` | 是 | `boolean` |

### FILL_WORK_LIMIT

- **类型**: `const`
- **签名**: `4000000`
- **说明**: Work bound of the scanline fill (slabs x crossing segments).

### FillBoundary

- **类型**: `type`
- **签名**: `type FillBoundary = | { readonly surface: NurbsSurface; readonly side: PatchSide; readonly range?: readonly [number, number]; } | { readonly curve: NurbsCurve }`
- **说明**: N-sided hole filling by the midpoint scheme, solved as one plate: the center O sits on the boundary's normal, n quads [O, e(k-1), c(k), e(k)] join the side midpoints e and hole corners c, and all quad

### FillResidual

- **类型**: `interface`
- **签名**: `interface FillResidual { edge; index }`
- **说明**: Residual of one outer side (against its neighbours) or spoke (between two quads).

| 成员 | 必填 | 类型 |
|---|---|---|
| `edge` | 是 | `'side' \| 'spoke'` |
| `index` | 是 | `number` |

### FinishOptions

- **类型**: `interface`
- **签名**: `interface FinishOptions { key }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |

### FIT_CLASSES

- **类型**: `const`
- **签名**: `readonly FitClass[]`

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

### FitClass

- **类型**: `type`
- **签名**: `type FitClass = 'H7/h6' | 'H7/g6' | 'H8/f7' | 'H11/c11'`
- **说明**: ISO 286 clearance fits, hole basis: locating, sliding, precision running, loose running.

### fitSegments

- **类型**: `function`
- **签名**: `(r: number, g: number, min?: number) => number`
- **说明**: The fewest segments (a multiple of 4, at least `min`) for which a pin of flat radius `r` turned against its bore loses at most half the radial gap `g`: its vertices stand `r (1 / cos(pi / n) - 1)` bey

### FitSurfaceOptions

- **类型**: `interface`
- **签名**: `interface FitSurfaceOptions { degree?; net; maxError?; maxNet?; fair?; boundaries?; parametrization?; parameters? }`
- **说明**: Least-squares surface fitting with variational fairing terms: a grid of points is approximated by a control net much smaller than the grid, optionally with fixed boundary curves, and the net can grow 

| 成员 | 必填 | 类型 |
|---|---|---|
| `degree` | 否 | `readonly [number, number]` |
| `net` | 是 | `readonly [number, number] \| 'auto'` |
| `maxError` | 否 | `number` |
| `maxNet` | 否 | `readonly [number, number]` |
| `fair` | 否 | `{ readonly stretch?: number; readonly bend?: number; readonly rate?: number }` |
| `boundaries` | 否 | `Partial<Readonly<Record<PatchSide, NurbsCurve>>>` |
| `parametrization` | 否 | `Parametrization` |
| `parameters` | 否 | `{ readonly u: readonly number[]; readonly v: readonly number[] }` |

### FitSurfaceResult

- **类型**: `interface`
- **签名**: `interface FitSurfaceResult { surface; rms; max; at; net; converged }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `NurbsSurface` |
| `rms` | 是 | `number` |
| `max` | 是 | `number` |
| `at` | 是 | `{ readonly i: number; readonly j: number; readonly point: Tuple3 }` |
| `net` | 是 | `readonly [number, number]` |
| `converged` | 是 | `boolean` |

### flagSharpness

- **类型**: `function`
- **签名**: `(flags: number, fallback?: number) => number`
- **说明**: The sharpness a flag byte stores (`fallback` for a flagged edge with no level, 0 for a smooth edge).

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

### FontErrorReason

- **类型**: `type`
- **签名**: `type FontErrorReason = | 'not-sfnt' | 'collection' | 'cff-outlines' | 'variable-font' | 'point-matching-composite' | 'missing-vertical-metrics' | 'truncated' | 'missing-table' | 'malformed-table' | '…`
- **说明**: Real TrueType outlines for modeling text, backed by `@forgeax/modeling-kernel`.

### fontRegion

- **类型**: `function`
- **签名**: `(font: TrueTypeFont, text: string, options?: FontRegionOptions) => Result<FontRegionResult, ModelingError>`
- **说明**: Lays out text with a parsed TrueType face into closed region shapes (outer loops CCW, holes CW).

### FontRegionOptions

- **类型**: `interface`
- **签名**: `interface FontRegionOptions { size?; direction?; tracking?; lineSpacing?; align?; tolerance? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 否 | `number` |
| `direction` | 否 | `'horizontal' \| 'vertical'` |
| `tracking` | 否 | `number` |
| `lineSpacing` | 否 | `number` |
| `align` | 否 | `'start' \| 'center'` |
| `tolerance` | 否 | `number` |

### FontRegionResult

- **类型**: `interface`
- **签名**: `interface FontRegionResult { region; missing }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `Region2` |
| `missing` | 是 | `readonly string[]` |

### FormingCode

- **类型**: `type`
- **签名**: `type FormingCode = | 'bend-radius-below-minimum' | 'flange-too-short' | 'hole-near-bend' | 'springback-large'`
- **说明**: Sheet-forming warning codes.

### FormingReport

- **类型**: `interface`
- **签名**: `interface FormingReport { pass; material; bends; issues }`
- **说明**: Sheet-forming calculations and warnings.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `material` | 是 | `string` |
| `bends` | 是 | `readonly BendForming[]` |
| `issues` | 是 | `readonly Issue<FormingCode>[]` |

### fractalNoise

- **类型**: `function`
- **签名**: `(u: number, v: number, period: number, octaves: number, seed?: number) => number`
- **说明**: Sum of octaves of value noise, normalized to [0, 1].

### FrameMode

- **类型**: `type`
- **签名**: `type FrameMode = 'rmf' | 'up'`

### FromPatchOptions

- **类型**: `interface`
- **签名**: `interface FromPatchOptions { mode; zone?; period? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `PatchUvMode` |
| `zone` | 否 | `readonly [number, number]` |
| `period` | 否 | `number` |

### fromPlane

- **类型**: `function`
- **签名**: `(frame: PlaneFrame, p: Point2, lift?: number) => Tuple3`

### fromView

- **类型**: `function`
- **签名**: `(view: OrthoView | ViewFrame, uv: Point2, w: number) => Tuple3`
- **说明**: World point of view coordinates `(u, v)` at depth `w`.

### FXEM_VERSION

- **类型**: `const`
- **签名**: `1`
- **说明**: FXEM snapshot format version written into the header.

### GEAR_RANGES

- **类型**: `const`
- **签名**: `{ readonly module: readonly [0.0005, 0.02]; readonly teeth: readonly [8, 150]; readonly widthModules: readonly [2, 30]; readonly pressureAngle: readonly [14.5, 25]; readonly webHoles: readonly [0, 12…`
- **说明**: Declared ranges; `width` is given in modules here, `bore` is limited by the root circle.

### GearOptions

- **类型**: `interface`
- **签名**: `interface GearOptions { module; teeth; width; bore?; pressureAngle?; webHoles?; flankSegments?; chamfer?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `module` | 是 | `number` |
| `teeth` | 是 | `number` |
| `width` | 是 | `number` |
| `bore` | 否 | `number` |
| `pressureAngle` | 否 | `number` |
| `webHoles` | 否 | `number` |
| `flankSegments` | 否 | `number` |
| `chamfer` | 否 | `number` |
| `hubLength` | 否 | `number` |
| `hubDiameter` | 否 | `number` |

### gearOutline

- **类型**: `function`
- **签名**: `(module: number, teeth: number, pressureAngle: number, flankSegments: number) => Result<{ points: Point2[]; pitch: number; base: number; outer: number; root: number; tipLand: number; }, ModelingError>`
- **说明**: Involute spur gear outline (counter-clockwise): standard addendum m and dedendum 1.25 m, radial flanks below the base circle, flat tip and root arcs.

### generateBrick

- **类型**: `value`
- **签名**: `any`

### generateBrushed

- **类型**: `value`
- **签名**: `any`

### generatePerlinFbm

- **类型**: `value`
- **签名**: `any`

### generateWood

- **类型**: `value`
- **签名**: `any`

### generateWorley

- **类型**: `value`
- **签名**: `any`

### Generations

- **类型**: `interface`
- **签名**: `interface Generations { vertices; faces; replaceEpoch }`
- **说明**: Slot allocation counts of a mesh at one point in time, for the monotonic check.

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertices` | 是 | `Uint32Array` |
| `faces` | 是 | `Uint32Array` |
| `replaceEpoch` | 是 | `number` |

### generationsOf

- **类型**: `function`
- **签名**: `(mesh: EditMesh) => Generations`

### GlassOptions

- **类型**: `interface`
- **签名**: `interface GlassOptions { tint?; ior?; roughness?; thickness? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tint` | 否 | `readonly [number, number, number]` |
| `ior` | 否 | `number` |
| `roughness` | 否 | `number` |
| `thickness` | 否 | `number` |

### GlyphInfo

- **类型**: `interface`
- **签名**: `interface GlyphInfo { advance; verticalAdvance; verticalOrigin; bounds? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `advance` | 是 | `number` |
| `verticalAdvance` | 是 | `number` |
| `verticalOrigin` | 是 | `number` |
| `bounds` | 否 | `readonly [number, number, number, number]` |

### GROMMET_RANGES

- **类型**: `const`
- **签名**: `{ readonly holeDiameter: readonly [0.004, 0.06]; readonly panelThickness: readonly [0.0005, 0.01]; readonly boreHoleRatios: readonly [0, 1]; readonly flangeDiameterRatios: readonly [1.3, 3.5]; readon…`
- **说明**: Rubber grommet hole, panel, flange and tessellation ranges (meters unless noted).

### GrommetOptions

- **类型**: `interface`
- **签名**: `interface GrommetOptions { holeDiameter; panelThickness; bore; flangeDiameter?; flangeThickness?; segments? }`
- **说明**: Options for a rubber panel grommet or zero-bore blanking plug (meters).

| 成员 | 必填 | 类型 |
|---|---|---|
| `holeDiameter` | 是 | `number` |
| `panelThickness` | 是 | `number` |
| `bore` | 是 | `number` |
| `flangeDiameter` | 否 | `number` |
| `flangeThickness` | 否 | `number` |
| `segments` | 否 | `number` |

### GrooveOptions

- **类型**: `interface`
- **签名**: `interface GrooveOptions { width; depth; profile?; band?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `depth` | 是 | `number` |
| `profile` | 否 | `'v' \| 'u'` |
| `band` | 否 | `number` |
| `material` | 否 | `string` |

### growOutline

- **类型**: `function`
- **签名**: `(points: readonly Point2[], distance: number) => Point2[]`
- **说明**: Offset a counter-clockwise outline outward by `distance` (miter joins, each miter limited to 4x the distance).

### HandleRotation

- **类型**: `interface`
- **签名**: `interface HandleRotation { axis; angle; origin? }`
- **说明**: A rotation about `axis` through `origin` (default: the handle's centroid).

| 成员 | 必填 | 类型 |
|---|---|---|
| `axis` | 是 | `Tuple3` |
| `angle` | 是 | `number` |
| `origin` | 否 | `Tuple3` |

### HardwareElement

- **类型**: `type`
- **签名**: `type HardwareElement = 'hinge' | 'ball' | 'slide'`
- **说明**: The hardware family a joint kind gets: revolute and fixed `hinge`, spherical `ball`, prismatic `slide`.

### hash2

- **类型**: `function`
- **签名**: `(x: number, y: number, seed?: number) => number`
- **说明**: Hash of an integer lattice point and seed to [0, 1).

### hatchSpacing

- **类型**: `function`
- **签名**: `(segments: readonly Segment2[]) => number`
- **说明**: Hatch spacing of a section: one fortieth of its larger extent.

### HEX_BOLT_RANGES

- **类型**: `const`
- **签名**: `{ readonly lengthDiameters: readonly [1.5, 20]; readonly segments: readonly [12, 48]; }`

### HexBoltOptions

- **类型**: `interface`
- **签名**: `interface HexBoltOptions { size; length; thread?; segments?; threadGeometry? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `MetricSize` |
| `length` | 是 | `number` |
| `thread` | 否 | `number` |
| `segments` | 否 | `number` |
| `threadGeometry` | 否 | `ThreadGeometry` |

### HexNutOptions

- **类型**: `interface`
- **签名**: `interface HexNutOptions { size; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `MetricSize` |
| `segments` | 否 | `number` |

### HighlightLine

- **类型**: `interface`
- **签名**: `interface HighlightLine { curve; level; patches }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `curve` | 是 | `NurbsCurve` |
| `level` | 是 | `number` |
| `patches` | 是 | `readonly number[]` |

### highlightLines

- **类型**: `function`
- **签名**: `(surfaces: readonly NurbsSurface[], options: HighlightOptions) => Result<{ readonly lines: readonly HighlightLine[]; }, ModelingError>`
- **说明**: Extract the highlight lines of `surfaces` as fitted curves (see `HighlightOptions`).

### HighlightOptions

- **类型**: `type`
- **签名**: `type HighlightOptions = ( | ({ readonly field: 'reflection' } & ZebraOptions) | { readonly field: 'isophote'; readonly direction: Tuple3; readonly step: number; } | { readonly field: 'section'; reado…`
- **说明**: Which highlight lines to extract.

### HINGE_RANGES

- **类型**: `const`
- **签名**: `{ readonly length: readonly [0.02, 1]; readonly leafWidthLengths: readonly [0.25, 1]; readonly thicknessLengths: readonly [0.01, 0.05]; readonly pinLengths: readonly [0.02, 0.12]; readonly knuckles: …`
- **说明**: Declared ranges; leaf sizes and the pin scale with the length.

### HingeOptions

- **类型**: `interface`
- **签名**: `interface HingeOptions { length; leafWidth; thickness; pin; knuckles?; holes?; openAngle?; pinOverhang?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `length` | 是 | `number` |
| `leafWidth` | 是 | `number` |
| `thickness` | 是 | `number` |
| `pin` | 是 | `number` |
| `knuckles` | 否 | `number` |
| `holes` | 否 | `number` |
| `openAngle` | 否 | `number` |
| `pinOverhang` | 否 | `number` |
| `segments` | 否 | `number` |

### HitRule

- **类型**: `type`
- **签名**: `type HitRule = 'all' | 'centroid' | 'any'`
- **说明**: Which face vertices decide a geometric predicate.

### HLR_CREASE_ANGLE

- **类型**: `const`
- **签名**: `30`
- **说明**: Turning angle (degrees) from which an edge between two faces is a crease.

### HLR_WORK_LIMIT

- **类型**: `const`
- **签名**: `20000000`
- **说明**: Work bound of one hidden-line pass: grid cells visited plus edge-triangle tests.

### HoleCutOptions

- **类型**: `type`
- **签名**: `type HoleCutOptions = HoleShape & { readonly depth: number | 'through'; readonly centers: readonly Point2[]; readonly label?: string; readonly tag?: string; readonly material?: string; } & ( | { read…`

### HoleKind

- **类型**: `type`
- **签名**: `type HoleKind = 'simple' | 'counterbore' | 'countersink' | 'tapped'`

### HoleOptions

- **类型**: `interface`
- **签名**: `interface HoleOptions { diameter; depth; chamfer?; margin?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `diameter` | 是 | `number` |
| `depth` | 是 | `number` |
| `chamfer` | 否 | `number` |
| `margin` | 否 | `number` |
| `material` | 否 | `string` |

### HYDRAULIC_CYLINDER_RANGES

- **类型**: `const`
- **签名**: `{ readonly bore: readonly [0.01, 0.3]; readonly rodBores: readonly [0.3, 0.7]; readonly strokeBores: readonly [1, 20]; readonly extension: readonly [0, 1]; readonly segments: readonly [12, 64]; }`
- **说明**: Declared ranges; `rod` and `stroke` are given as multiples of the bore.

### HydraulicCylinderOptions

- **类型**: `interface`
- **签名**: `interface HydraulicCylinderOptions { bore; rod; stroke; extension?; pin?; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bore` | 是 | `number` |
| `rod` | 是 | `number` |
| `stroke` | 是 | `number` |
| `extension` | 否 | `number` |
| `pin` | 否 | `number` |
| `segments` | 否 | `number` |

### idMap

- **类型**: `function`
- **签名**: `(mesh: EditMesh, options?: IdMapOptions) => Result<IdMap, ModelingError>`
- **说明**: Group ID map (Painter polygroup ID precedent): the UV layout of `channel` painted with one flat color per bake group (`<prefix><id>` tag, groups in id order), transparent outside every island and for 

### IdMap

- **类型**: `interface`
- **签名**: `interface IdMap { texture; groups }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `TextureAsset` |
| `groups` | 是 | `readonly IdMapGroup[]` |

### IdMapGroup

- **类型**: `interface`
- **签名**: `interface IdMapGroup { id; color; faces }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `color` | 是 | `readonly [number, number, number]` |
| `faces` | 是 | `number` |

### IdMapOptions

- **类型**: `interface`
- **签名**: `interface IdMapOptions { prefix?; channel?; size? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prefix` | 否 | `string` |
| `channel` | 否 | `CornerChannelName` |
| `size` | 否 | `number` |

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

### InterpolateOptions

- **类型**: `interface`
- **签名**: `interface InterpolateOptions { degree?; parametrization?; parameters? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `degree` | 否 | `number` |
| `parametrization` | 否 | `Parametrization` |
| `parameters` | 否 | `readonly number[]` |

### InvariantCode

- **类型**: `type`
- **签名**: `type InvariantCode = | 'twin' | 'face-loop' | 'edge-index' | 'dead-reference' | 'free-list' | 'corner-storage' | 'generation'`
- **说明**: Kernel invariant families checked by `debugValidate` (design 15).

### InvariantError

- **类型**: `class`
- **签名**: `class InvariantError`
- **说明**: Thrown only while `checkInvariants(true)`: an operation broke a kernel invariant.

### InvariantViolation

- **类型**: `interface`
- **签名**: `interface InvariantViolation { code; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `InvariantCode` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### isoFit

- **类型**: `function`
- **签名**: `(d: number, fit: FitClass) => Result<IsoFit, ModelingError>`
- **说明**: The ISO 286 limits of `fit` at nominal diameter `d` (meters, 1 mm to 180 mm).

### IsoFit

- **类型**: `interface`
- **签名**: `interface IsoFit { fit; nominal; hole; shaft; clearance; holeMid; shaftMid; clearanceMid }`
- **说明**: One ISO 286 fit at a nominal size, in meters: diameters as [min, max], clearance diametral.

| 成员 | 必填 | 类型 |
|---|---|---|
| `fit` | 是 | `FitClass` |
| `nominal` | 是 | `number` |
| `hole` | 是 | `readonly [number, number]` |
| `shaft` | 是 | `readonly [number, number]` |
| `clearance` | 是 | `readonly [number, number]` |
| `holeMid` | 是 | `number` |
| `shaftMid` | 是 | `number` |
| `clearanceMid` | 是 | `number` |

### isoparm

- **类型**: `function`
- **签名**: `(s: NurbsSurface, along: "u" | "v", f: number) => NurbsCurve`
- **说明**: The exact isoparm of `s` at normalized `f` across direction `along` ('u' runs along u, v fixed).

### isOrthoView

- **类型**: `function`
- **签名**: `(value: unknown) => value is OrthoView`

### isPureSelectorAst

- **类型**: `function`
- **签名**: `(ast: SelectorAst) => boolean`
- **说明**: Whether an AST contains only serializable built-in nodes (no custom JS closures).

### Issue

- **类型**: `interface`
- **签名**: `interface Issue { code; severity; detail }`
- **说明**: One finding of a check report (validate, edge flow, surface quality, layout, pose, motion): its code from the report's closed union, its severity and the measured facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `C` |
| `severity` | 是 | `Severity` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### jaccard

- **类型**: `function`
- **签名**: `(a: Iterable<number>, b: Iterable<number>) => number`
- **说明**: Jaccard index of two id sets; two empty sets are equal (1).

### jobTriangles

- **类型**: `function`
- **签名**: `(mesh: EditMesh) => (number[][] | undefined)[]`
- **说明**: Canonical triangulation of every face of a decoded FXEM mesh, as triples of half-edges: the same ear-clipping rule export uses, from each face's first (canonical) corner.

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

### jointTreeOfPaths

- **类型**: `function`
- **签名**: `(jointPaths: readonly string[]) => SkinLodSkeleton`
- **说明**: Names and parents of a `SkinAsset.jointPaths` list (a path whose parent path is absent is a root).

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

### JUZHE_ROOF_RANGES

- **类型**: `const`
- **签名**: `{ readonly run: readonly [0.2, 6]; readonly spans: readonly [1, 8]; readonly length: readonly [0.2, 30]; }`
- **说明**: Declared ranges of the numeric options; `kind` is a closed union checked on entry.

### JuzheKind

- **类型**: `type`
- **签名**: `type JuzheKind = 'pavilion' | 'hall'`

### JuzhePurlin

- **类型**: `interface`
- **签名**: `interface JuzhePurlin { run; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `run` | 是 | `number` |
| `height` | 是 | `number` |

### juzhePurlins

- **类型**: `function`
- **签名**: `(ridgeHeight: number, run: number, spans: number) => JuzhePurlin[]`
- **说明**: Purlin points of a juzhe roof with `spans` equal horizontal runs, from the ridge (run 0) to the eave (run `run`, height 0).

### juzheRoof

- **类型**: `function`
- **签名**: `(options?: JuzheRoofOptions) => Result<RecipePart, ModelingError>`
- **说明**: A straight-ridged juzhe roof: a prism over the purlin polyline, extruded along the ridge.

### JuzheRoofOptions

- **类型**: `interface`
- **签名**: `interface JuzheRoofOptions { kind?; run?; spans?; length? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 否 | `JuzheKind` |
| `run` | 否 | `number` |
| `spans` | 否 | `number` |
| `length` | 否 | `number` |

### kernelErrorToModelingError

- **类型**: `function`
- **签名**: `(error: KernelError) => ModelingError`

### KernelPolicy

- **类型**: `type`
- **签名**: `type KernelPolicy = 'auto' | 'rust' | 'ts'`
- **说明**: Execution backend policy shared by modeling sessions and operators.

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

### KnurlOptions

- **类型**: `interface`
- **签名**: `interface KnurlOptions { pitch; depth; angle?; rows?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pitch` | 是 | `number` |
| `depth` | 是 | `number` |
| `angle` | 否 | `number` |
| `rows` | 否 | `number` |
| `material` | 否 | `string` |

### LATTICE_PATTERN_RANGES

- **类型**: `const`
- **签名**: `{ readonly width: readonly [0.1, 3]; readonly height: readonly [0.1, 3]; readonly thickness: readonly [0.005, 0.2]; readonly cell: readonly [0.03, 1]; readonly bar: readonly [0.003, 0.1]; readonly bo…`
- **说明**: Declared ranges.

### LATTICE_PATTERNS

- **类型**: `const`
- **签名**: `readonly ["bubujin", "guibeijin", "binglie", "huiwen"]`

### LatticeOptions

- **类型**: `interface`
- **签名**: `interface LatticeOptions { resolution; bounds?; offsets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `readonly [number, number, number]` |
| `bounds` | 否 | `DeformBounds` |
| `offsets` | 是 | `readonly { readonly index: readonly [number, number, number]; readonly offset: Tuple3; }[]` |

### latticePattern

- **类型**: `function`
- **签名**: `(options?: LatticePatternOptions) => Result<RecipePart, ModelingError>`
- **说明**: A rectangular panel pierced by one lattice pattern, extruded along +Z from z = 0.

### LatticePattern

- **类型**: `type`
- **签名**: `type LatticePattern = (typeof LATTICE_PATTERNS)[number]`

### LatticePatternOptions

- **类型**: `interface`
- **签名**: `interface LatticePatternOptions { pattern?; width?; height?; thickness?; cell?; bar?; border?; seed? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pattern` | 否 | `LatticePattern` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `thickness` | 否 | `number` |
| `cell` | 否 | `number` |
| `bar` | 否 | `number` |
| `border` | 否 | `number` |
| `seed` | 否 | `number` |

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

### LayoutCheckOptions

- **类型**: `interface`
- **签名**: `interface LayoutCheckOptions { position?; angle?; curvature?; transitionCurvature?; rate?; featureTolerance?; fitTolerance?; highlight?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `number` |
| `angle` | 否 | `number` |
| `curvature` | 否 | `number` |
| `transitionCurvature` | 否 | `number` |
| `rate` | 否 | `number` |
| `featureTolerance` | 否 | `number` |
| `fitTolerance` | 否 | `number` |
| `highlight` | 否 | `{ readonly parallel?: number; readonly across?: number }` |
| `cornerAngle` | 否 | `number` |
| `shortSide` | 否 | `number` |

### LayoutCode

- **类型**: `type`
- **签名**: `type LayoutCode = | 'layout-unbuilt' | 'layout-fit' | 'layout-rows' | 'layout-net' | 'layout-degree' | 'layout-feature-unplaced' | 'layout-continuity' | 'layout-highlight' | 'layout-degenerate-corner'`

### LayoutEdge

- **类型**: `interface`
- **签名**: `interface LayoutEdge { a; sideA; b; sideB; continuity; partial }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `string` |
| `sideA` | 是 | `PatchSide` |
| `b` | 是 | `string` |
| `sideB` | 是 | `PatchSide` |
| `continuity` | 是 | `MatchLevel` |
| `partial` | 是 | `boolean` |

### LayoutFit

- **类型**: `interface`
- **签名**: `interface LayoutFit { rms; max; converged; maxError? }`
- **说明**: How a fitted layout patch matches its points.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rms` | 是 | `number` |
| `max` | 是 | `number` |
| `converged` | 是 | `boolean` |
| `maxError` | 否 | `number` |

### LayoutPatch

- **类型**: `interface`
- **签名**: `interface LayoutPatch { id; role; degree?; net?; panel?; surface?; fit?; sides? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `role` | 是 | `PatchRole` |
| `degree` | 否 | `readonly [number, number]` |
| `net` | 否 | `readonly [number, number]` |
| `panel` | 否 | `string` |
| `surface` | 否 | `NurbsSurface` |
| `fit` | 否 | `{ readonly points: readonly (readonly Tuple3[])[] } & Omit< FitSurfaceOptions, 'degree' \| 'net' >` |
| `sides` | 否 | `Partial<Readonly<Record<PatchSide, LayoutSide>>>` |

### LayoutSide

- **类型**: `type`
- **签名**: `type LayoutSide = | { readonly to: SideRef | readonly SideRef[]; readonly continuity: MatchLevel; readonly feature?: string; } | { readonly feature: string } | { readonly mirror: 'x' | 'y' | 'z'; rea…`

### LayoutState

- **类型**: `interface`
- **签名**: `interface LayoutState { built?; fits?; corners? }`
- **说明**: What a built layout holds for its checks.

| 成员 | 必填 | 类型 |
|---|---|---|
| `built` | 否 | `ReadonlyMap<string, NurbsSurface>` |
| `fits` | 否 | `ReadonlyMap<string, LayoutFit>` |
| `corners` | 否 | `ReadonlyMap<string, readonly NurbsSurface[]>` |

### liftedFaceTriangles

- **类型**: `function`
- **签名**: `(mesh: EditMesh, faces: readonly number[], lift: number) => number[]`
- **说明**: Triangle-list positions of the faces, lifted `lift` meters along each face normal so an overlay drawn over the mesh wins the depth test (selection highlights).

### LightmapOptions

- **类型**: `interface`
- **签名**: `interface LightmapOptions { resolution; padding?; from?; pack?; domain? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `number` |
| `padding` | 否 | `PackOptions['padding']` |
| `from` | 否 | `'uv0'` |
| `pack` | 否 | `Pick<PackOptions, 'method' \| 'rotate' \| 'snap'>` |
| `domain` | 否 | `'copyTo-uv2'` |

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

### LodTopology

- **类型**: `interface`
- **签名**: `interface LodTopology { lod; freeChains; nonManifoldEdges; boundarySetEqualsLod0 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lod` | 是 | `number` |
| `freeChains` | 是 | `number` |
| `nonManifoldEdges` | 是 | `number` |
| `boundarySetEqualsLod0` | 是 | `boolean` |

### lodTopologyReport

- **类型**: `function`
- **签名**: `(lods: readonly MeshAsset[]) => LodTopology[]`
- **说明**: Topology of each LOD after welding bitwise-equal positions, so seams that only split vertices (normals, UVs, sections) stay closed.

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

### LoftSurfaceOptions

- **类型**: `interface`
- **签名**: `interface LoftSurfaceOptions { degree?; parametrization?; parameters? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `degree` | 否 | `number` |
| `parametrization` | 否 | `Parametrization` |
| `parameters` | 否 | `readonly number[]` |

### lookFrame

- **类型**: `function`
- **签名**: `(toward: Tuple3, up?: Tuple3) => ViewFrame | undefined`
- **说明**: The right-handed frame of a viewer standing on the `toward` side of the subject, its image up as close to `up` (default +Y) as the direction allows; undefined when `toward` is zero, not finite or para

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

### LowpolyIssueCode

- **类型**: `type`
- **签名**: `type LowpolyIssueCode = | 'not-closed' | 'deviation' | 'silhouette' | 'quad-ratio' | 'valence' | 'planarity' | 'over-budget'`

### LowpolyLost

- **类型**: `interface`
- **签名**: `interface LowpolyLost { labels; materials; corners; roles; seams; bySource }`
- **说明**: What the voxel union rebuilt away, as a net count (input minus rebuilt output).

| 成员 | 必填 | 类型 |
|---|---|---|
| `labels` | 是 | `Readonly<Record<string, number>>` |
| `materials` | 是 | `Readonly<Record<string, number>>` |
| `corners` | 是 | `Readonly<Record<string, number>>` |
| `roles` | 是 | `Readonly<Record<string, number>>` |
| `seams` | 是 | `number` |
| `bySource` | 是 | `Readonly< Record< string, { readonly labels: number; readonly materials: number; readonly corners: …` |

### LowpolyOptions

- **类型**: `interface`
- **签名**: `interface LowpolyOptions { union?; targetFaces; hardAngle?; silhouette?; slivers?; quads?; uv?; tags?, … (+1) }`
- **说明**: `m.lowpoly`: one unioned, simplified, mostly-quad shell per rigid part set.

| 成员 | 必填 | 类型 |
|---|---|---|
| `union` | 否 | `{ readonly mode?: 'auto' \| 'exact' \| 'voxel'; readonly voxelSize?: number }` |
| `targetFaces` | 是 | `number` |
| `hardAngle` | 否 | `number` |
| `silhouette` | 否 | `{ readonly views: readonly PerspectiveView[]; readonly weight?: number; }` |
| `slivers` | 否 | `number` |
| `quads` | 否 | `QuadOptions \| false` |
| `uv` | 否 | `Omit<AutoUvOptions, 'respectSharp'>` |
| `tags` | 否 | `{ readonly groupPrefix: string; readonly preserveGroups?: boolean }` |
| `roles` | 否 | `'form'` |

### LowpolySlivers

- **类型**: `interface`
- **签名**: `interface LowpolySlivers { width; found; removed; kept; maxMove; volumeChange }`
- **说明**: What the sliver pass did: found before, removed, left, the largest move and the volume change.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `found` | 是 | `number` |
| `removed` | 是 | `number` |
| `kept` | 是 | `number` |
| `maxMove` | 是 | `number` |
| `volumeChange` | 是 | `number` |

### LugOptions

- **类型**: `interface`
- **签名**: `interface LugOptions { d; fit?; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `d` | 是 | `number` |
| `fit` | 否 | `FitClass` |
| `segments` | 否 | `number` |

### LugShape

- **类型**: `interface`
- **签名**: `interface LugShape { e?; thickness?; length? }`
- **说明**: Lug proportions (USAF stress manual §9): edge distance and plate thickness.

| 成员 | 必填 | 类型 |
|---|---|---|
| `e` | 否 | `number` |
| `thickness` | 否 | `number` |
| `length` | 否 | `number` |

### maskIoU

- **类型**: `function`
- **签名**: `(a: Uint8Array, b: Uint8Array) => Result<MaskIoU, ModelingError>`
- **说明**: Intersection over union of two boolean masks of equal size; two empty masks score 1.

### MaskIoU

- **类型**: `interface`
- **签名**: `interface MaskIoU { iou; onlyA; onlyB }`
- **说明**: Overlap of two equal-size boolean masks (nonzero = inside): IoU and the cells only one holds.

| 成员 | 必填 | 类型 |
|---|---|---|
| `iou` | 是 | `number` |
| `onlyA` | 是 | `number` |
| `onlyB` | 是 | `number` |

### massProperties

- **类型**: `function`
- **签名**: `(source: { readonly editMesh: EditMesh; readonly poisoned?: ModelingError | undefined; }, options: { readonly density: number; readonly faces?: FaceSelector; }) => Result<MassProperties, ModelingErro…`
- **说明**: Volume, mass, centre of mass and inertia (about the centre of mass) of a session's closed solid at uniform `density` (kg/m^3), or of the closed shells the `faces` select.

### MassProperties

- **类型**: `interface`
- **签名**: `interface MassProperties { volume; area; mass; centroid; inertia; shells }`
- **说明**: Mass properties of a closed solid at uniform density.

| 成员 | 必填 | 类型 |
|---|---|---|
| `volume` | 是 | `number` |
| `area` | 是 | `number` |
| `mass` | 是 | `number` |
| `centroid` | 是 | `Tuple3` |
| `inertia` | 是 | `readonly [Tuple3, Tuple3, Tuple3]` |
| `shells` | 是 | `number` |

### MatchLevel

- **类型**: `type`
- **签名**: `type MatchLevel = Continuity`
- **说明**: Boundary matching (G0 to G3 matching): move the control rows of patch `a` next to `sideA` so it meets `b`'s `sideB` with G0 to G3 continuity.

### MatchOptions

- **类型**: `interface`
- **签名**: `interface MatchOptions { level; modify?; lockPosition?; opposite?; influence?; samples?; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `MatchLevel` |
| `modify` | 否 | `'a' \| 'both'` |
| `lockPosition` | 否 | `boolean` |
| `opposite` | 否 | `MatchLevel \| 'none'` |
| `influence` | 否 | `number` |
| `samples` | 否 | `number` |
| `scale` | 否 | `'fit' \| 'ends'` |

### MatchResult

- **类型**: `interface`
- **签名**: `interface MatchResult { a; b; residual; rows }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `NurbsSurface` |
| `b` | 是 | `NurbsSurface` |
| `residual` | 是 | `EdgeResidual` |
| `rows` | 是 | `number` |

### MATERIAL_ID_PALETTE

- **类型**: `const`
- **签名**: `readonly (readonly [number, number, number])[]`
- **说明**: Material-id colors in slot order (linear RGB), cycled past the end.

### MaterialFinishOptions

- **类型**: `interface`
- **签名**: `interface MaterialFinishOptions { packageId; materials }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |
| `materials` | 是 | `Readonly<Record<string, MaterialAsset \| string>>` |

### MAX_CHECKPOINTS

- **类型**: `const`
- **签名**: `8`
- **说明**: Checkpoints retained per captured session.

### MAX_STEP_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Step snapshots retained per captured session, in FXEM bytes.

### meanCurvatures

- **类型**: `function`
- **签名**: `(mesh: EditMesh, vertices: readonly number[]) => Result<number[], ModelingError>`
- **说明**: Mean curvature |H| of vertices (cotangent Laplacian over twice the lumped area of the surrounding triangles); used by smooth.implicit's report and its tests.

### measureEdge

- **类型**: `function`
- **签名**: `(a: NurbsSurface, sideA: PatchSide, b: NurbsSurface, sideB: PatchSide, samples?: number) => Result<EdgeResidual, ModelingError>`
- **说明**: Measure the edge between `a`'s `sideA` and `b`'s `sideB`: each sample of `a`'s side is paired with the closest point of `b`'s side (no adjacency guess), and the worst gap, kink, curvature jump and cur

### measureSeamVisibility

- **类型**: `function`
- **签名**: `(mesh: EditMesh, options?: SeamVisibilityOptions) => Result<SeamVisibilityReport, ModelingError>`
- **说明**: Proxy for how well the UV seams are hidden: for each seam edge (interior edge whose two sides disagree on a corner value of the channel) the share of the viewpoints that face it and cannot see its mid

### measureShutLines

- **类型**: `function`
- **签名**: `(mesh: EditMesh, options: ShutLineOptions, drawings?: readonly ResolvedDrawing[]) => Result<ShutLineReport, ModelingError>`

### measureUv

- **类型**: `function`
- **签名**: `(mesh: EditMesh, channel?: CornerChannelName) => Result<UvMeasurement, ModelingError>`
- **说明**: Measure a UV channel using the Rust WASM kernel.

### MESH_JOB_COOK_KIND

- **类型**: `const`
- **签名**: `"modeling-mesh-job"`
- **说明**: Pack custom-source kind and NativeCooker key of a deferred mesh job.

### MESH_QUALITY_LIMITS

- **类型**: `const`
- **签名**: `MeshQualityLimits`
- **说明**: Thresholds.

### MeshDiff

- **类型**: `interface`
- **签名**: `interface MeshDiff { identical; counts; closed; volume; area; bounds; hausdorff; faces, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identical` | 是 | `boolean` |
| `counts` | 是 | `{ readonly faces: Delta; readonly edges: Delta; readonly vertices: Delta; readonly triangles: Delta…` |
| `closed` | 是 | `{ readonly a: boolean; readonly b: boolean }` |
| `volume` | 是 | `Delta` |
| `area` | 是 | `Delta` |
| `bounds` | 是 | `{ readonly a: readonly number[]; readonly b: readonly number[]; readonly frame: readonly number[]; }` |
| `hausdorff` | 是 | `{ readonly ab: number; readonly ba: number; readonly max: number; readonly sampled: boolean; }` |
| `faces` | 是 | `{ readonly unchanged: number; readonly moved: number; readonly added: number; readonly removed: num…` |
| `provenance` | 是 | `readonly ProvenanceDiff[]` |
| `tags` | 是 | `readonly ({ readonly tag: string } & Delta)[]` |
| `materials` | 是 | `readonly ({ readonly material: string } & Delta)[]` |
| `differences` | 是 | `readonly MeshDifference[]` |
| `differencesTotal` | 是 | `number` |

### MeshDifference

- **类型**: `interface`
- **签名**: `interface MeshDifference { reason; detail; elementA?; elementB? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `MeshDiffReason` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |
| `elementA` | 否 | `DiffElement` |
| `elementB` | 否 | `DiffElement` |

### MeshDiffReason

- **类型**: `type`
- **签名**: `type MeshDiffReason = | 'count' | 'closed' | 'volume' | 'bounds' | 'group' | 'tag' | 'material' | 'face-added' | 'face-removed' | 'face-moved'`
- **说明**: Why two mesh states differ; one entry per fact.

### MeshJob

- **类型**: `interface`
- **签名**: `interface MeshJob { name; fingerprint?; build; export? }`
- **说明**: Heavy mesh programs as Pack cook sources (design 10.4): a session whose voxel, remesh or simplify work would crowd the 15 s Pack build runs in the `modeling-mesh-job` NativeCooker instead, and its exp

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `fingerprint` | 否 | `JsonValue` |
| `build` | 是 | `(params: P) => Model` |
| `export` | 否 | `ExportOptions` |

### MeshJobCookInput

- **类型**: `interface`
- **签名**: `interface MeshJobCookInput { guid; source }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `source` | 是 | `unknown` |

### MeshJobCookSource

- **类型**: `interface`
- **签名**: `interface MeshJobCookSource { version; job; key; params; set? }`
- **说明**: The serialized source of one deferred job: JSON only, so every transport keeps it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `typeof SOURCE_VERSION` |
| `job` | 是 | `string` |
| `key` | 是 | `string` |
| `params` | 是 | `Readonly<Record<string, number \| string \| boolean>>` |
| `set` | 否 | `{ readonly packageId: string; readonly output: string; readonly outputs: string }` |

### MeshJobExecutor

- **类型**: `type`
- **签名**: `type MeshJobExecutor = ( request: MeshJobRequest, context: { readonly cache?: ByteCache }, ) => Promise<MeshJobSetResult | undefined>`
- **说明**: Runs a job build elsewhere, such as Worker threads (`meshJobWorkers` in `@forgeax/engine-modeling/tools`): the result must equal `buildMeshJobSet` of the same job and request.

### MeshJobFingerprint

- **类型**: `type`
- **签名**: `type JsonValue = | null | boolean | number | string | readonly JsonValue[] | { readonly [key: string]: JsonValue }`
- **说明**: A JSON value: the form a job declares its non-textual inputs in.

### MeshJobRequest

- **类型**: `interface`
- **签名**: `interface MeshJobRequest { module; job; key; packageId; params; identity }`
- **说明**: A rig or assets job build for an executor: plain data naming the job's module.

| 成员 | 必填 | 类型 |
|---|---|---|
| `module` | 是 | `string` |
| `job` | 是 | `string` |
| `key` | 是 | `string` |
| `packageId` | 是 | `string` |
| `params` | 是 | `Readonly<Record<string, number \| string \| boolean>>` |
| `identity` | 是 | `string` |

### MeshJobSetResult

- **类型**: `type`
- **签名**: `type MeshJobSetResult = Result< Readonly<Record<string, Asset>>, ModelingError | AssetsJobError >`
- **说明**: Outputs of one rig or assets job build, or its first failure.

### meshJobSources

- **类型**: `function`
- **签名**: `<P extends object>(job: MeshJob<P>, options: { readonly key: string; readonly params: P; }) => Result<Readonly<Record<string, MeshAsset | PackCookSource>>, ModelingError>`
- **说明**: Pack output `mesh/<key>` of `job` as a `modeling-mesh-job` PackCookSource: the build returns at once and the cooker runs the job outside the build timeout.

### meshQuality

- **类型**: `function`
- **签名**: `(mesh: EditMesh, faces: readonly number[], limits?: Partial<MeshQualityLimits>, flow?: readonly ResolvedFlowGuide[]) => Result<MeshQualityReport, ModelingError>`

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
| `limits` | 是 | `MeshQualityLimits` |
| `failed` | 是 | `readonly (keyof MeshQualityLimits)[]` |

### MeshSnapshotToken

- **类型**: `interface`
- **签名**: `interface MeshSnapshotToken { id }`
- **说明**: Opaque handle to a point-in-time mesh snapshot owned by an EditMeshStore.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |

### meshViewEdges

- **类型**: `function`
- **签名**: `(mesh: EditMesh, frame: ViewFrame) => Point2[][]`
- **说明**: Front-facing contour, boundary and sharp edges of the mesh in the frame's view coordinates (meters), chained into polylines.

### meshViewLines

- **类型**: `function`
- **签名**: `(mesh: EditMesh, view: OrthoView | ViewFrame, options: ViewLinesOptions) => Result<DrawnLine[], ModelingError>`
- **说明**: Contour, crease and boundary edges of the mesh in an orthographic view, split exactly into visible and hidden runs and returned as `visible` / `hidden` polylines in view coordinates (meters), ready to

### meshVolume

- **类型**: `function`
- **签名**: `(mesh: EditMesh) => number`
- **说明**: Signed volume of a closed, consistently oriented mesh (outward normals give a positive value).

### MetalOptions

- **类型**: `interface`
- **签名**: `interface MetalOptions { finish; texture?; color?; direction?; placement?; key? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `finish` | 是 | `'chrome' \| 'brushed' \| 'satin'` |
| `texture` | 否 | `TextureSink` |
| `color` | 否 | `Color` |
| `direction` | 否 | `number` |
| `placement` | 否 | `TexturePlacement` |
| `key` | 否 | `string` |

### metric

- **类型**: `function`
- **签名**: `(size: MetricSize) => { readonly d: number; readonly pitch: number; readonly s: number; readonly k: number; readonly m: number; }`
- **说明**: Fastener sizes in meters.

### METRIC_SIZES

- **类型**: `const`
- **签名**: `{ readonly M3: { readonly s: 5.5; readonly k: 2; readonly m: 2.4; }; readonly M4: { readonly s: 7; readonly k: 2.8; readonly m: 3.2; }; readonly M5: { readonly s: 8; readonly k: 3.5; readonly m: 4.7;…`
- **说明**: Hex head and nut dimensions (mm) by ISO metric coarse size; thread diameter and pitch come from `threads`.

### MetricSize

- **类型**: `type`
- **签名**: `type MetricSize = keyof typeof METRIC_SIZES`

### mipChain

- **类型**: `function`
- **签名**: `(texture: TextureAsset, options: MipChainOptions) => Result<MipChain, ModelingError>`
- **说明**: The delivery mip chain of a baked or procedural texture, filtered in float from its level 0 by the same Rust filter as every packed TextureAsset: normals average the unit level-0 normals and renormali

### MipChain

- **类型**: `interface`
- **签名**: `interface MipChain { layout; width; height; levels; channels; colorSpace; policy }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `layout` | 是 | `DeliveryLayout` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `levels` | 是 | `readonly Uint8Array[]` |
| `channels` | 是 | `'rg' \| 'rgba'` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |
| `policy` | 是 | `string` |

### MipChainOptions

- **类型**: `interface`
- **签名**: `interface MipChainOptions { layout; roughnessFromNormal?; alphaCutoff? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `layout` | 是 | `DeliveryLayout` |
| `roughnessFromNormal` | 否 | `TextureAsset` |
| `alphaCutoff` | 否 | `number` |

### mipChainWithGpu

- **类型**: `function`
- **签名**: `(texture: TextureAsset, options: MipChainOptions, device: GPUDevice | WebGpuDeviceLike | undefined) => Promise<Result<MipChain, ModelingError>>`
- **说明**: WebGPU Compute-accelerated delivery mip chain generator matching `mipChain()`.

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
- **签名**: `class Model { checkpoint(), diagnostics(), analyticSource(), isExposedMeshDirty(), swapRustStore(), dispose(), retainRustSnapshot(), releaseRustSnapshot() }`
- **说明**: Mutable modeling session that owns one editable mesh.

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

### MODELING_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<ModelingErrorCode, string>>`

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
- **签名**: `interface ModelOptions { tolerance?; signal?; budget?; compute?; native?; exact?; backend?; rollbackOnInternal? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `signal` | 否 | `{ readonly aborted: boolean }` |
| `budget` | 否 | `{ readonly faces?: number; readonly work?: number }` |
| `compute` | 否 | `ComputePolicy` |
| `native` | 否 | `ComputeBackend` |
| `exact` | 否 | `ExactStage` |
| `backend` | 否 | `KernelPolicy` |
| `rollbackOnInternal` | 否 | `boolean` |

### MotionCode

- **类型**: `type`
- **签名**: `type MotionCode = 'concurrent' | 'short-hold'`
- **说明**: Readability of a motion: `concurrent` when fewer than 90 % of the frames move at most one main group, `short-hold` when a read point is not followed by a still hold.

### MotionReport

- **类型**: `interface`
- **签名**: `interface MotionReport { fps; frames; groups; concurrency; holds; readPoints; issues }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fps` | 是 | `number` |
| `frames` | 是 | `number` |
| `groups` | 是 | `Readonly<Record<string, readonly (readonly [number, number])[]>>` |
| `concurrency` | 是 | `number` |
| `holds` | 是 | `readonly (readonly [number, number])[]` |
| `readPoints` | 是 | `readonly { readonly phase: string; readonly at: number; readonly held: number; }[]` |
| `issues` | 是 | `readonly Issue<MotionCode>[]` |

### MotionReportOptions

- **类型**: `interface`
- **签名**: `interface MotionReportOptions { groups; main?; duration; fps?; still?; readPoints?; hold? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `groups` | 是 | `Readonly<Record<string, readonly string[]>>` |
| `main` | 否 | `readonly string[]` |
| `duration` | 是 | `number` |
| `fps` | 否 | `number` |
| `still` | 否 | `number` |
| `readPoints` | 否 | `readonly { readonly phase: string; readonly at: number }[]` |
| `hold` | 否 | `number` |

### MountedJoint

- **类型**: `interface`
- **签名**: `interface MountedJoint { joint; element?; part; pieces; arms; standoffs; reach }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joint` | 是 | `string` |
| `element` | 否 | `HardwareElement` |
| `part` | 是 | `string` |
| `pieces` | 是 | `number` |
| `arms` | 是 | `number` |
| `standoffs` | 是 | `number` |
| `reach` | 是 | `number` |

### MountHardwareOptions

- **类型**: `interface`
- **签名**: `interface MountHardwareOptions { metal?; frame?; clearance?; seat?; size?; gap?; reach?; hardware?, … (+4) }`
- **说明**: Settings of `rig.mountHardware` (defaults in brackets).

| 成员 | 必填 | 类型 |
|---|---|---|
| `metal` | 否 | `string` |
| `frame` | 否 | `string` |
| `clearance` | 否 | `number` |
| `seat` | 否 | `number` |
| `size` | 否 | `{ readonly fraction?: number; readonly min?: number; readonly max?: number }` |
| `gap` | 否 | `number` |
| `reach` | 否 | `number` |
| `hardware` | 否 | `(part: string) => boolean` |
| `roots` | 否 | `readonly string[]` |
| `within` | 否 | `{ readonly min: Tuple3; readonly max: Tuple3 }` |
| `poses` | 否 | `readonly Pose[]` |
| `limits` | 否 | `LimitMode` |

### MountHardwareReport

- **类型**: `interface`
- **签名**: `interface MountHardwareReport { status; joints; pieces; triangles; embedded; unroutable; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'ok' \| 'failed' \| 'skipped'` |
| `joints` | 是 | `readonly MountedJoint[]` |
| `pieces` | 是 | `number` |
| `triangles` | 是 | `number` |
| `embedded` | 是 | `number` |
| `unroutable` | 是 | `readonly UnroutableMount[]` |
| `error` | 否 | `ModelingError` |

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

### NearestPoint

- **类型**: `interface`
- **签名**: `interface NearestPoint { triangle; u; v; distanceSquared }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `triangle` | 是 | `number` |
| `u` | 是 | `number` |
| `v` | 是 | `number` |
| `distanceSquared` | 是 | `number` |

### NetworkOptions

- **类型**: `interface`
- **签名**: `interface NetworkOptions { degree?; samples?; tolerance? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `degree` | 否 | `number` |
| `samples` | 否 | `number` |
| `tolerance` | 否 | `number` |

### NONE

- **类型**: `const`
- **签名**: `-1`
- **说明**: Absent element reference in every topology array.

### normalFromHeight

- **类型**: `function`
- **签名**: `(width: number, height: number, heightAt: (x: number, y: number) => number, strength: number, options?: Pick<TextureOptions, "mips">) => Result<TextureAsset, ModelingError>`
- **说明**: Tangent-space normal map (glTF convention: +X right, +Y toward increasing v) from a tileable height field in texels; `strength` scales the slope.

### NormalMode

- **类型**: `type`
- **签名**: `type NormalMode = NormalShading & { readonly split?: 'seams'; }`
- **说明**: Export normal mode.

### normalTexture

- **类型**: `function`
- **签名**: `(width: number, height: number, normalAt: (x: number, y: number) => readonly [number, number, number], options?: Pick<TextureOptions, "mips">) => Result<TextureAsset, ModelingError>`
- **说明**: Tangent-space normal map from unit normals per texel (each mip level renormalized).

### nurbs

- **类型**: `const`
- **签名**: `{ check: (curve: NurbsCurve) => Result<NurbsCurve, ModelingError>; checkSurface: (s: NurbsSurface) => Result<NurbsSurface, ModelingError>; point: (curve: NurbsCurve, t: number) => Tuple3; derivatives…`
- **说明**: Builders and evaluators; everything here is pure.

### NurbsCurve

- **类型**: `interface`
- **签名**: `interface NurbsCurve { degree; points; weights?; knots }`
- **说明**: NURBS curves and tensor-product surfaces (The NURBS Book, Piegl and Tiller): basis functions, rational points and derivatives, knot insertion and refinement, degree elevation, and construction by inte

| 成员 | 必填 | 类型 |
|---|---|---|
| `degree` | 是 | `number` |
| `points` | 是 | `readonly Tuple3[]` |
| `weights` | 否 | `readonly number[]` |
| `knots` | 是 | `readonly number[]` |

### NurbsSurface

- **类型**: `interface`
- **签名**: `interface NurbsSurface { degreeU; degreeV; points; weights?; knotsU; knotsV }`
- **说明**: Control net `points[i][j]`: i runs along u, j along v.

| 成员 | 必填 | 类型 |
|---|---|---|
| `degreeU` | 是 | `number` |
| `degreeV` | 是 | `number` |
| `points` | 是 | `readonly (readonly Tuple3[])[]` |
| `weights` | 否 | `readonly (readonly number[])[]` |
| `knotsU` | 是 | `readonly number[]` |
| `knotsV` | 是 | `readonly number[]` |

### OffsetOptions

- **类型**: `type`
- **签名**: `type OffsetOptions = RegionOptions & Pick<RegionJobParams, 'join' | 'cap' | 'miterLimit' | 'arcTolerance'>`

### OffsetSurfaceOptions

- **类型**: `interface`
- **签名**: `interface OffsetSurfaceOptions { tolerance?; maxNet? }`
- **说明**: Approximation controls for a free-form surface offset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `maxNet` | 否 | `readonly [number, number]` |

### OffsetSurfaceResult

- **类型**: `interface`
- **签名**: `interface OffsetSurfaceResult { surface; max; rms; net; converged; minRadius }`
- **说明**: Fitted offset and independently measured geometric error.

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `NurbsSurface` |
| `max` | 是 | `number` |
| `rms` | 是 | `number` |
| `net` | 是 | `readonly [number, number]` |
| `converged` | 是 | `boolean` |
| `minRadius` | 是 | `number` |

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

### ORTHO_VIEW_NAMES

- **类型**: `const`
- **签名**: `readonly OrthoView[]`

### ORTHO_VIEWS

- **类型**: `const`
- **签名**: `Readonly<Record<OrthoView, ViewFrame>>`
- **说明**: Frames of the orthographic views; `model.render` orients its cameras with them.

### OrthoView

- **类型**: `type`
- **签名**: `type OrthoView = 'front' | 'back' | 'right' | 'left' | 'top' | 'bottom'`
- **说明**: The six orthographic views of a drawing sheet (Y up, the subject's front faces +Z).

### outlineDeviation

- **类型**: `function`
- **签名**: `(samples: readonly Point2[], outline: readonly Point2[], closed?: boolean) => number`
- **说明**: Largest distance from any sample to the outline (closed, default) or line (open).

### OutlineStampOptions

- **类型**: `interface`
- **签名**: `interface OutlineStampOptions { region; depth; margin?; edge?; samplesPerMeter?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `Region2` |
| `depth` | 是 | `number` |
| `margin` | 否 | `number` |
| `edge` | 否 | `number` |
| `samplesPerMeter` | 否 | `number` |
| `material` | 否 | `string` |

### OVER_CENTER_LOCK_RANGES

- **类型**: `const`
- **签名**: `{ readonly span: readonly [0.02, 2]; readonly overCentreSpans: readonly [0.005, 0.2]; readonly widthSpans: readonly [0.03, 0.3]; readonly thicknessSpans: readonly [0.01, 0.15]; readonly stopGap: read…`
- **说明**: Declared ranges; link sizes scale with the span.

### OverCenterLockOptions

- **类型**: `interface`
- **签名**: `interface OverCenterLockOptions { span; overCentre; width; thickness; stopGap? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `span` | 是 | `number` |
| `overCentre` | 是 | `number` |
| `width` | 是 | `number` |
| `thickness` | 是 | `number` |
| `stopGap` | 否 | `number` |

### Overlay

- **类型**: `interface`
- **签名**: `interface Overlay { kind; mesh; legend }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `OverlayKind` |
| `mesh` | 是 | `MeshAsset` |
| `legend` | 是 | `readonly OverlayLegendEntry[]` |

### OVERLAY_KINDS

- **类型**: `const`
- **签名**: `readonly OverlayKind[]`

### OverlayKind

- **类型**: `type`
- **签名**: `type OverlayKind = 'tags' | 'roles' | 'elementIds' | 'sharp' | 'seams' | 'normals' | 'edges'`
- **说明**: Closed set of overlay projections derived from an editable mesh.

### OverlayLegendEntry

- **类型**: `interface`
- **签名**: `interface OverlayLegendEntry { label; color; faces }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 是 | `string` |
| `color` | 是 | `readonly [number, number, number, number]` |
| `faces` | 是 | `number` |

### overlayMesh

- **类型**: `function`
- **签名**: `(attributes: VertexAttributeMap, topology: "triangle-list" | "line-list", options?: { readonly indices?: readonly number[]; readonly slot?: string; }) => Result<MeshAsset, ModelingError>`
- **说明**: A vertex-colored overlay mesh in the Engine's canonical vertex layout: every attribute of Geometry's default map that the overlay lacks (normal, uv, tangent) is zero-filled from that map's projection,

### packFloat32Texture

- **类型**: `function`
- **签名**: `(width: number, height: number, values: Float32Array, options?: TextureOptions, content?: "color" | "normal" | "id") => Result<TextureAsset, ModelingError>`
- **说明**: Fast texture pack directly from flat linear RGBA Float32Array via `@forgeax/modeling-kernel`.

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

### packTextureWithGpuMips

- **类型**: `function`
- **签名**: `(texture: TextureAsset, options: MipChainOptions, device: GPUDevice | WebGpuDeviceLike | undefined) => Promise<Result<TextureAsset, ModelingError>>`
- **说明**: Pack a `TextureAsset` with a GPU-generated mip chain (single packed RGBA8 buffer).

### paddingTexels

- **类型**: `function`
- **签名**: `(padding: UvPadding) => number`
- **说明**: Padding in texels: `{ mips: k }` is 2^(k+1); NaN when malformed.

### PanelLineOptions

- **类型**: `interface`
- **签名**: `interface PanelLineOptions { width; depth; profile? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `depth` | 是 | `number` |
| `profile` | 否 | `PanelProfile` |

### PanelProfile

- **类型**: `type`
- **签名**: `type PanelProfile = 'square' | 'v' | 'u'`
- **说明**: Cross-section of a panel line: flat floor and walls, a V, or a rounded U.

### Parametrization

- **类型**: `type`
- **签名**: `type Parametrization = 'uniform' | 'chord' | 'centripetal'`

### parseTrueTypeFont

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<TrueTypeFont, ModelingError>`
- **说明**: Parses one static TrueType face; every read is bounds-checked and failures are structured.

### PART_ROLES

- **类型**: `const`
- **签名**: `readonly PartRole[]`

### PartGroup

- **类型**: `interface`
- **签名**: `interface PartGroup { tag; group?; where? }`
- **说明**: One part of a bake group map: faces carrying `tag` (inside `where`) bake as group `group` (default: the tag).

| 成员 | 必填 | 类型 |
|---|---|---|
| `tag` | 是 | `string` |
| `group` | 否 | `string` |
| `where` | 否 | `FaceSelector` |

### partRole

- **类型**: `function`
- **签名**: `(mesh: EditMesh, f: number) => PartRole`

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

### PATCH_UV_MODES

- **类型**: `const`
- **签名**: `readonly ["intrinsic", "conformalScaled"]`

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

### PatchRole

- **类型**: `type`
- **签名**: `type PatchRole = 'primary' | 'secondary' | 'transition' | 'corner' | 'glass'`
- **说明**: Patch layout: the plan of a surface before it is built, as data.

### PatchSide

- **类型**: `type`
- **签名**: `type PatchSide = (typeof PATCH_SIDES)[number]`

### PatchTransition

- **类型**: `interface`
- **签名**: `interface PatchTransition { kind; continuity; gap? }`
- **说明**: What makes a patch a transition: `kind` 'blend' a fillet or blend band, 'corner' a quad of a setback corner fill; `continuity` what it holds at its contact edges (the blend's or corner's continuity op

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'blend' \| 'corner'` |
| `continuity` | 是 | `'G1' \| 'G2'` |
| `gap` | 否 | `number` |

### PatchUvMode

- **类型**: `type`
- **签名**: `type PatchUvMode = (typeof PATCH_UV_MODES)[number]`

### path

- **类型**: `const`
- **签名**: `{ polyline: (points: readonly Tuple3[], bend?: PathBend) => PathSpec; catmullRom: (points: readonly Tuple3[], segments: number) => PathSpec; arc: (options: Omit<Extract<PathSpec, { kind: "arc"; }>, "…`
- **说明**: Builders for path specs; plain objects, so they serialize into the journal.

### PathBend

- **类型**: `interface`
- **签名**: `interface PathBend { radius; segments }`
- **说明**: Corner rounding of a polyline: each corner becomes a circular arc of `radius`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `segments` | 是 | `number` |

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
- **签名**: `type PathInput = PathSpec | readonly Tuple3[]`
- **说明**: A path: a spec, or a bare point list meaning a polyline.

### PathInterpolation

- **类型**: `type`
- **签名**: `type PathInterpolation = 'linear' | 'smooth' | 'step' | 'hermite'`
- **说明**: `smooth` eases in and out of every key (zero joint velocity at keys); `hermite` passes through keys with velocity (Steffen's monotone cubic: no overshoot between keys, zero velocity only at each joint

### PathSpec

- **类型**: `type`
- **签名**: `type PathSpec = | { readonly kind: 'polyline'; readonly points: readonly Tuple3[]; readonly bend?: PathBend; } | { readonly kind: 'catmullRom'; readonly points: readonly Tuple3[]; readonly segments: …`
- **说明**: A 3D path, sampled into a polyline before use.

### pawl

- **类型**: `function`
- **签名**: `(options: PawlOptions) => Result<RecipePart, ModelingError>`
- **说明**: A pawl bar in its own frame: pivot boss at the origin, bar along +X to the engaging end at `length`, centred on Y and Z.

### PAWL_RANGES

- **类型**: `const`
- **签名**: `{ readonly width: readonly [0.0001, 0.2]; readonly lengthWidths: readonly [2, 50]; readonly thicknessWidths: readonly [0.1, 50]; readonly pivotWidths: readonly [0.6, 1.5]; }`
- **说明**: Declared ranges, relative to the bar width (absolute for the width itself).

### PawlOptions

- **类型**: `interface`
- **签名**: `interface PawlOptions { length; width; thickness; pivotRadius? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `length` | 是 | `number` |
| `width` | 是 | `number` |
| `thickness` | 是 | `number` |
| `pivotRadius` | 否 | `number` |

### PbrLayerOptions

- **类型**: `value`
- **签名**: `any`

### PbrTextureAssets

- **类型**: `interface`
- **签名**: `interface PbrTextureAssets { width; height; baseColor; normal; orm; emissive? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `baseColor` | 是 | `TextureAsset` |
| `normal` | 是 | `TextureAsset` |
| `orm` | 是 | `TextureAsset` |
| `emissive` | 否 | `TextureAsset` |

### PerforationOptions

- **类型**: `interface`
- **签名**: `interface PerforationOptions { diameter; pitch; depth; pattern?; rows?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `diameter` | 是 | `number` |
| `pitch` | 是 | `number` |
| `depth` | 是 | `number` |
| `pattern` | 否 | `'square' \| 'staggered'` |
| `rows` | 否 | `number` |
| `material` | 否 | `string` |

### PerspectiveView

- **类型**: `interface`
- **签名**: `interface PerspectiveView { eye; target; up?; fovY?; pixels? }`
- **说明**: A pinhole camera at `eye` looking at `target` (gameplay views): `up` (default +Y) orients the image, `fovY` is the vertical field of view in degrees (default 50), and the image is `pixels` square (def

| 成员 | 必填 | 类型 |
|---|---|---|
| `eye` | 是 | `Tuple3` |
| `target` | 是 | `Tuple3` |
| `up` | 否 | `Tuple3` |
| `fovY` | 否 | `number` |
| `pixels` | 否 | `number` |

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

### PickBox

- **类型**: `interface`
- **签名**: `interface PickBox { center; right; up; halfWidth; halfHeight; direction; visible? }`
- **说明**: A box select in a view: the rectangle `center +- right * halfWidth +- up * halfHeight` swept along the view `direction`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `center` | 是 | `Tuple3` |
| `right` | 是 | `Tuple3` |
| `up` | 是 | `Tuple3` |
| `halfWidth` | 是 | `number` |
| `halfHeight` | 是 | `number` |
| `direction` | 是 | `Tuple3` |
| `visible` | 否 | `boolean` |

### pickFaces

- **类型**: `function`
- **签名**: `(mesh: EditMesh, pick: FacePick) => Result<number[], ModelingError>`
- **说明**: Resolve human picks to face ids of `mesh` (ascending): listed ids, the first face each ray hits, and the faces inside each box select.

### PickRay

- **类型**: `interface`
- **签名**: `interface PickRay { origin; direction }`
- **说明**: A world-space ray; the first face it hits is picked.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `Tuple3` |
| `direction` | 是 | `Tuple3` |

### PIN_JOINT_RANGES

- **类型**: `const`
- **签名**: `{ readonly d: readonly [0.003, 0.18]; readonly e: readonly [1.5, 4]; readonly thicknessDiameters: readonly [0.25, 2]; readonly wallDiameters: readonly [0.25, 1.5]; readonly gapDiameters: readonly [0,…`

### PinJointOptions

- **类型**: `interface`
- **签名**: `interface PinJointOptions { d; fit?; shear?; lug?; wall?; gap?; retainer?; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `d` | 是 | `number` |
| `fit` | 否 | `FitClass` |
| `shear` | 否 | `'double' \| 'single'` |
| `lug` | 否 | `LugShape` |
| `wall` | 否 | `number` |
| `gap` | 否 | `number` |
| `retainer` | 否 | `'ring' \| 'none'` |
| `segments` | 否 | `number` |

### PinRule

- **类型**: `type`
- **签名**: `type PinRule = 'boundary' | 'sharp' | Selector<'face' | 'edge' | 'vert'>`
- **说明**: Vertices a solve keeps in place: mesh-boundary vertices, vertices on sharp edges, or the vertices of a face, edge or vertex selection.

### PipeBendOptions

- **类型**: `interface`
- **签名**: `interface PipeBendOptions { radius; segments?; nodes? }`
- **说明**: Circular elbows at the degree-two nodes of a pipe network.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `segments` | 否 | `number` |
| `nodes` | 否 | `readonly number[]` |

### PipeNetworkOptions

- **类型**: `interface`
- **签名**: `interface PipeNetworkOptions { nodes; edges; radius; nodeRadius?; edgeRadius?; ringSegments?; strutSegments?; levels?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nodes` | 是 | `readonly Tuple3[]` |
| `edges` | 是 | `readonly (readonly [number, number])[]` |
| `radius` | 是 | `number` |
| `nodeRadius` | 否 | `readonly number[]` |
| `edgeRadius` | 否 | `readonly (number \| readonly [number, number])[]` |
| `ringSegments` | 否 | `number` |
| `strutSegments` | 否 | `number` |
| `levels` | 否 | `number` |
| `weld` | 否 | `PipeWeldOptions` |
| `bend` | 否 | `PipeBendOptions` |

### PipeWeldOptions

- **类型**: `interface`
- **签名**: `interface PipeWeldOptions { radius; segments?; end? }`
- **说明**: Hard joint: tubes unioned by exact boolean, rolling-ball fillet along each intersection curve.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `segments` | 否 | `number` |
| `end` | 否 | `'miter' \| 'cope'` |

### PlaneCutOptions

- **类型**: `interface`
- **签名**: `interface PlaneCutOptions { keep; fillHoles? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `keep` | 是 | `'positive' \| 'negative'` |
| `fillHoles` | 否 | `boolean` |

### planeFrame

- **类型**: `function`
- **签名**: `(point: Tuple3, normal: Tuple3) => PlaneFrame`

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

### PoseCode

- **类型**: `type`
- **签名**: `type PoseCode = | 'no-contrapposto' | 'unbalanced' | 'not-grounded' | 'thin-silhouette' | 'no-negative-space' | 'straight-line-of-action' | 'massless'`
- **说明**: What a pose report's issues name: `no-contrapposto` (hip and shoulder lines do not counter-tilt 5-15 degrees), `unbalanced` (the centre of mass projects outside the support polygon), `not-grounded` (a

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
- **签名**: `interface PoseReport { hips?; shoulders?; counterTilt?; contrapposto?; centroid; support; margin?; feet, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hips` | 否 | `number` |
| `shoulders` | 否 | `number` |
| `counterTilt` | 否 | `number` |
| `contrapposto` | 否 | `boolean` |
| `centroid` | 是 | `Tuple3` |
| `support` | 是 | `readonly Point2[]` |
| `margin` | 否 | `number` |
| `feet` | 是 | `readonly { readonly part: string; readonly gap: number; readonly grounded: boolean; }[]` |
| `silhouette` | 是 | `{ readonly fill: number; readonly width: number; readonly height: number; readonly negativeSpace: n…` |
| `lineOfAction` | 是 | `{ readonly deviation: number; readonly shape: 'straight' \| 'C' \| 'S' }` |
| `massless` | 是 | `readonly string[]` |
| `clamped` | 是 | `readonly Clamp[]` |
| `coverage` | 是 | `Coverage<PoseCode>` |
| `pass` | 是 | `boolean` |
| `issues` | 是 | `readonly Issue<PoseCode>[]` |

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

### poseRigManifest

- **类型**: `function`
- **签名**: `(manifest: RigManifest, values: Readonly<Record<string, RigPoseValue>>, options?: RigPoseOptions) => Result<RigPose, RigPoseError>`
- **说明**: Poses a manifest in model space, without the Rig class.

### PreparedBake

- **类型**: `interface`
- **签名**: `interface PreparedBake { params; baker; groups; base; detailSlots; detailTriangles; directions; triangles, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `params` | 是 | `BakeJobParams` |
| `baker` | 是 | `Baker` |
| `groups` | 是 | `readonly GroupBake[]` |
| `base` | 是 | `EditMesh` |
| `detailSlots` | 是 | `readonly string[]` |
| `detailTriangles` | 是 | `number` |
| `directions` | 是 | `readonly BakeDirection[]` |
| `triangles` | 是 | `BaseTriangles` |
| `hardEdgesCount` | 是 | `number` |
| `encoding` | 是 | `Encoding` |
| `analytic` | 否 | `AnalyticRun` |
| `atlas` | 否 | `{ readonly surface: BakeSurface; readonly islands: Int32Array; readonly charts: Int32Array; readonl…` |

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

### proceduralMaterials

- **类型**: `const`
- **签名**: `{ carPaint: (o: CarPaintOptions) => Result<StandardMaterialOptions, ModelingError>; carbonFiber: (o: CarbonFiberOptions) => Result<StandardMaterialOptions, ModelingError>; metal: (o: MetalOptions) =>…`
- **说明**: Procedural surface recipes; textures stay deterministic TypeScript output.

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

### projectOverlay

- **类型**: `function`
- **签名**: `(mesh: EditMesh, kind: OverlayKind, bounds?: readonly number[]) => Result<Overlay, ModelingError>`
- **说明**: Project author facts that a MeshAsset cannot carry (tags, roles, element ids, edge intent, face normals) into ordinary vertex-colored or line-list meshes a preview can draw over the exported mesh.

### ProvenanceDiff

- **类型**: `interface`
- **签名**: `interface ProvenanceDiff { label; role; tags; a; b; unchanged; moved; added, … (+1) }`
- **说明**: Faces of one provenance (label and role, or tag set when unlabeled) on both sides.

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 是 | `string` |
| `role` | 是 | `string` |
| `tags` | 是 | `readonly string[]` |
| `a` | 是 | `number` |
| `b` | 是 | `number` |
| `unchanged` | 是 | `number` |
| `moved` | 是 | `number` |
| `added` | 是 | `number` |
| `removed` | 是 | `number` |

### PUSH_CLIP_RANGES

- **类型**: `const`
- **签名**: `{ readonly headDiameter: readonly [0.006, 0.05]; readonly headThickness: readonly [0.0005, 0.008]; readonly stemDiameter: readonly [0.002, 0.015]; readonly stemLength: readonly [0.006, 0.2]; readonly…`
- **说明**: Fir-tree push clip sizes and supported tessellation counts (meters unless noted).

### PushClipOptions

- **类型**: `interface`
- **签名**: `interface PushClipOptions { headDiameter; headThickness; stemDiameter; stemLength; barbs; barbDiameter; segments? }`
- **说明**: Options for a one-piece fir-tree trim clip (meters).

| 成员 | 必填 | 类型 |
|---|---|---|
| `headDiameter` | 是 | `number` |
| `headThickness` | 是 | `number` |
| `stemDiameter` | 是 | `number` |
| `stemLength` | 是 | `number` |
| `barbs` | 是 | `number` |
| `barbDiameter` | 是 | `number` |
| `segments` | 否 | `number` |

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

### Quat

- **类型**: `type`
- **签名**: `type Quat = readonly [number, number, number, number]`

### RACK_RANGES

- **类型**: `const`
- **签名**: `{ readonly module: readonly [0.0005, 0.02]; readonly teeth: readonly [2, 400]; readonly widthModules: readonly [2, 30]; readonly heightModules: readonly [1, 20]; readonly pressureAngle: readonly [14.…`
- **说明**: Declared ranges; `width`, `height`, `backlash` and `chamfer` are given in modules.

### RackOptions

- **类型**: `interface`
- **签名**: `interface RackOptions { module; teeth; width; height?; pressureAngle?; backlash?; chamfer? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `module` | 是 | `number` |
| `teeth` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 否 | `number` |
| `pressureAngle` | 否 | `number` |
| `backlash` | 否 | `number` |
| `chamfer` | 否 | `number` |

### RailSweepOptions

- **类型**: `interface`
- **签名**: `interface RailSweepOptions { parameters?; frame?; tolerance?; maxStations?; degree? }`
- **说明**: Options for an arc-length rail sweep.

| 成员 | 必填 | 类型 |
|---|---|---|
| `parameters` | 否 | `readonly number[]` |
| `frame` | 否 | `'rmf' \| { readonly up: Tuple3 }` |
| `tolerance` | 否 | `number` |
| `maxStations` | 否 | `number` |
| `degree` | 否 | `number` |

### RailSweepResult

- **类型**: `interface`
- **签名**: `interface RailSweepResult { surface; stations; deviation; converged }`
- **说明**: A rail-sweep surface and its between-station convergence evidence.

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `NurbsSurface` |
| `stations` | 是 | `number` |
| `deviation` | 是 | `number` |
| `converged` | 是 | `boolean` |

### Range

- **类型**: `type`
- **签名**: `type Range = readonly [number, number]`

### RASTER_PIXEL_LIMIT

- **类型**: `const`
- **签名**: `25000000`
- **说明**: Supersampled pixel budget of one raster (width * height * supersample^2).

### RasterImage

- **类型**: `interface`
- **签名**: `interface RasterImage { width; height; rgba; report }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `rgba` | 是 | `Uint8Array` |
| `report` | 是 | `{ readonly smallText: readonly SmallText[] }` |

### RasterOptions

- **类型**: `interface`
- **签名**: `interface RasterOptions { pixelsPerMm?; width?; background?; view?; supersample?; font?; minTextPx? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pixelsPerMm` | 否 | `number` |
| `width` | 否 | `number` |
| `background` | 否 | `string` |
| `view` | 否 | `string` |
| `supersample` | 否 | `number` |
| `font` | 否 | `TrueTypeFont` |
| `minTextPx` | 否 | `number` |

### ratchet

- **类型**: `function`
- **签名**: `(options: RatchetOptions) => Result<RecipePart, ModelingError>`
- **说明**: A ratchet wheel and its pawl.

### RATCHET_RANGES

- **类型**: `const`
- **签名**: `{ readonly teeth: readonly [8, 16]; readonly toothDepthTips: readonly [0.05, 0.25]; readonly widthTips: readonly [0.2, 1]; readonly toothLandPitches: readonly [0, 0.15]; readonly boreRootDiameters: r…`
- **说明**: Declared ranges; tooth depth and width scale with the tip radius.

### RatchetOptions

- **类型**: `type`
- **签名**: `type RatchetOptions = LockingOptions`
- **说明**: A ratchet wheel and its pawl; the same options as the locking tooth geometry.

### ratchetPawlAngle

- **类型**: `function`
- **签名**: `(options: RatchetOptions, wheelAngle: number) => Result<number, ModelingError>`
- **说明**: Pawl joint angle (degrees, ccw about the pivot; zero is the built seat) at which the pawl rests on the wheel when the wheel is at `wheelAngle` (degrees, ccw).

### RayHit

- **类型**: `interface`
- **签名**: `interface RayHit { triangle; t; u; v }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `triangle` | 是 | `number` |
| `t` | 是 | `number` |
| `u` | 是 | `number` |
| `v` | 是 | `number` |

### ReadPoint

- **类型**: `interface`
- **签名**: `interface ReadPoint { phase; at; u; hold }`
- **说明**: A moment the viewer should read: a phase's end, held until the next phase starts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `string` |
| `at` | 是 | `number` |
| `u` | 是 | `number` |
| `hold` | 是 | `number` |

### readRigManifest

- **类型**: `function`
- **签名**: `(value: unknown) => Result<RigManifest, RigManifestError>`
- **说明**: Validates an untrusted manifest value (for example `JSON.parse` output).

### RecipeNaming

- **类型**: `interface`
- **签名**: `interface RecipeNaming { name? }`
- **说明**: Every recipe names its labels `<name>` and `<name>-<feature>` and tags all faces `<name>`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |

### RecipePart

- **类型**: `interface`
- **签名**: `interface RecipePart { model; anchors; dimensions; contacts? }`
- **说明**: A recipe result: an ordinary modeling session holding the part, named points for assembly (pin axes, mounting faces) and the derived dimensions of the part.

| 成员 | 必填 | 类型 |
|---|---|---|
| `model` | 是 | `Model` |
| `anchors` | 是 | `Readonly<Record<string, Tuple3>>` |
| `dimensions` | 是 | `Readonly<Record<string, number>>` |
| `contacts` | 否 | `readonly DesignedContact[]` |

### recipes

- **类型**: `const`
- **签名**: `{ readonly gear: (options: GearOptions) => Result<RecipePart, ModelingError>; readonly hydraulicCylinder: (options: HydraulicCylinderOptions) => Result<RecipePart, ModelingError>; readonly ballBearin…`
- **说明**: Parametric mechanical parts.

### reduceSkinForLod

- **类型**: `function`
- **签名**: `(input: SkinLodInput, options: SkinLodOptions) => Result<SkinLodResult, ModelingError>`
- **说明**: Reduces a skinned rig for a lower LOD: leaves merge into their parent, lowest weight mass first (a merged leaf adds its mass to the parent), until the budget is met, and a parent only after its childr

### regen

- **类型**: `function`
- **签名**: `<P>(job: (params: P) => Model, paramSets: readonly P[], options?: RegenOptions) => Result<RegenReport, ModelingError>`
- **说明**: Rebuild gate: run `job` once per parameter set and compare every run with the first.

### RegenFinding

- **类型**: `interface`
- **签名**: `interface RegenFinding { step; opIndex; op; label?; paramSet; reason; expected; actual, … (+1) }`
- **说明**: One unstable step: located by journal index, with the baseline and the observed fact.

| 成员 | 必填 | 类型 |
|---|---|---|
| `step` | 是 | `number` |
| `opIndex` | 是 | `number` |
| `op` | 是 | `string` |
| `label` | 否 | `string` |
| `paramSet` | 是 | `number` |
| `reason` | 是 | `RegenReason` |
| `expected` | 是 | `string` |
| `actual` | 是 | `string` |
| `message` | 是 | `string` |

### RegenOptions

- **类型**: `interface`
- **签名**: `interface RegenOptions { scaling? }`
- **说明**: Optional declarations of what may legitimately change between parameter sets.

| 成员 | 必填 | 类型 |
|---|---|---|
| `scaling` | 否 | `readonly string[]` |

### RegenReason

- **类型**: `type`
- **签名**: `type RegenReason = | 'op-sequence' | 'op-status' | 'selector-text' | 'selector-count' | 'selector-provenance' | 'selector-signature' | 'selector-truncated' | 'run-failed' | 'diff-failed' | 'provenanc…`
- **说明**: Why a step is named unstably between the baseline run and another parameter set.

### RegenReport

- **类型**: `interface`
- **签名**: `interface RegenReport { pass; runs; selectorCounts; findings }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `runs` | 是 | `readonly RegenRun[]` |
| `selectorCounts` | 是 | `readonly { readonly opIndex: number; readonly matched: readonly number[]; }[]` |
| `findings` | 是 | `readonly RegenFinding[]` |

### RegenRun

- **类型**: `interface`
- **签名**: `interface RegenRun { paramSet; operations; faces; poisoned? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `paramSet` | 是 | `number` |
| `operations` | 是 | `number` |
| `faces` | 是 | `number` |
| `poisoned` | 否 | `string` |

### REGION_MODES

- **类型**: `const`
- **签名**: `readonly ["merged", "perFace", "perIsland"]`
- **说明**: How selected faces group: one region, one per face, or one per edge-connected island.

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

### resolveBackend

- **类型**: `function`
- **签名**: `(kind: ComputeJobKind, policy: ComputePolicy, ts: ComputeBackend, native: ComputeBackend | undefined) => Result<ComputeBackend, ModelingError>`
- **说明**: Resolve the backend for a policy: `ts` always takes the baseline, `native` requires the native backend (`model-capability-unavailable` otherwise), `auto` prefers native when it is available and suppor

### resolveBakeCages

- **类型**: `function`
- **签名**: `(options: BakeCageOptions) => Result<BakeCagePlan, ModelingError>`
- **说明**: Preflight cage distances, direction fields, stray floating parts, and steep-wall fractions per bake group before running UV rasterization or raycasting.

### resolveCurveSpec

- **类型**: `function`
- **签名**: `(spec: CurveSpec, options?: { readonly closed?: boolean; readonly tolerance?: number; }) => Result<ResolvedCurve, ModelingError>`
- **说明**: Resolve a curve spec to points, open or `closed`, within `tolerance` (default 2 mm): `polyline` keeps its points, `spline` samples the centripetal Catmull-Rom through them until the chord error is wit

### ResolvedCurve

- **类型**: `interface`
- **签名**: `interface ResolvedCurve { kind; closed; points; deviation; tolerance; bounds }`
- **说明**: A resolved curve: its points (counter-clockwise when closed) and how far they stay from the input.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `CurveSpec['kind']` |
| `closed` | 是 | `boolean` |
| `points` | 是 | `readonly Point2[]` |
| `deviation` | 是 | `number` |
| `tolerance` | 是 | `number` |
| `bounds` | 是 | `readonly [number, number, number, number]` |

### ResolvedDrawing

- **类型**: `interface`
- **签名**: `interface ResolvedDrawing { name; sources; views; items; curves; hatches; dimensions }`
- **说明**: A drawing with every curve sampled in its view and every dimension's drawn span.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `sources` | 是 | `readonly DrawingSource[]` |
| `views` | 是 | `readonly DrawingView[]` |
| `items` | 是 | `readonly DrawingItem[]` |
| `curves` | 是 | `readonly { readonly id: string; readonly view: string; readonly role: DrawingRole; readonly closed:…` |
| `hatches` | 是 | `readonly { readonly view: string; readonly segments: readonly Segment2[] }[]` |
| `dimensions` | 是 | `readonly { readonly id: string; readonly view: string; readonly measure: DrawnDimension['measure'];…` |

### ResolvedLayout

- **类型**: `interface`
- **签名**: `interface ResolvedLayout { name; spec; edges }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `spec` | 是 | `PatchLayoutSpec` |
| `edges` | 是 | `readonly LayoutEdge[]` |

### resolveDrawing

- **类型**: `function`
- **签名**: `(d: Drawing) => Result<ResolvedDrawing, ModelingError>`
- **说明**: Validate a drawing (unique ids, known views and refs, links on distinct views, closed unions, finite geometry) and sample its curves.

### resolveLayout

- **类型**: `function`
- **签名**: `(spec: PatchLayoutSpec) => Result<ResolvedLayout, ModelingError>`
- **说明**: Check a layout's structure: ids, roles, side declarations and references.

### RevolveOptions

- **类型**: `interface`
- **签名**: `interface RevolveOptions { points; segments; angle? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `readonly Point2[]` |
| `segments` | 是 | `number` |
| `angle` | 否 | `number` |

### Rgba

- **类型**: `type`
- **签名**: `type Rgba = readonly [number, number, number, number]`
- **说明**: Linear RGBA in [0, 1].

### rig

- **类型**: `function`
- **签名**: `(source: Model, spec: RigSpec) => Rig`
- **说明**: A rig over `source` (see `Rig`).

### Rig

- **类型**: `class`
- **签名**: `class Rig { manifest(), partFaces(), bindRigid(), bindAuto(), weights(), parts(), pose(), solve() }`
- **说明**: A rig over one modeling session: the joint table plus rigid part bindings.

### RIG_MANIFEST_HINT

- **类型**: `const`
- **签名**: `"regenerate the document with rig.manifest(), or correct the fields listed in detail.issues"`

### RIG_MANIFEST_SCHEMA

- **类型**: `const`
- **签名**: `"forgeax.rig-manifest/1"`

### RIG_POSE_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<RigPoseErrorCode, string>>`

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

### RigJob

- **类型**: `interface`
- **签名**: `interface RigJob { kind; name; module?; fingerprint?; build }`
- **说明**: A rig program as a deferred job: the rig and its finish options (key and packageId come from the source).

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'rig'` |
| `name` | 是 | `string` |
| `module` | 否 | `string` |
| `fingerprint` | 否 | `JsonValue` |
| `build` | 是 | `(params: P) => { readonly rig: Rig; readonly finish: Omit<RigFinishOptions, 'key' \| 'packageId'>; }` |

### rigJobOutputs

- **类型**: `function`
- **签名**: `<P extends object>(job: RigJob<P>, options: { readonly key: string; readonly params: P; }) => Result<readonly string[], ModelingError>`
- **说明**: The output keys of a rig job, by building its rig once without exporting it (offline: a script or test writes them next to the Pack, which must list its outputs without running the job).

### rigJobSources

- **类型**: `function`
- **签名**: `<P extends object>(job: RigJob<P>, options: SetSourceOptions<P>) => Result<Readonly<Record<string, PackCookSource | RigOutputValue>>, ModelingError>`
- **说明**: Pack outputs of a rig job as `modeling-mesh-job` PackCookSources, one per key in `outputs` (from `rigJobOutputs`): the build returns at once and the cooker builds the rig once for all of them.

### RigLeader

- **类型**: `interface`
- **签名**: `interface RigLeader { joint; ratio; offset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joint` | 是 | `string` |
| `ratio` | 是 | `number` |
| `offset` | 是 | `number` |

### RigManifest

- **类型**: `interface`
- **签名**: `interface RigManifest { schema; key?; units; joints; parts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof RIG_MANIFEST_SCHEMA` |
| `key` | 否 | `string` |
| `units` | 是 | `{ readonly length: 'm'; readonly angle: 'deg' }` |
| `joints` | 是 | `readonly RigManifestJoint[]` |
| `parts` | 是 | `readonly RigManifestPart[]` |

### RigManifestIssue

- **类型**: `interface`
- **签名**: `interface RigManifestIssue { code; path; expected }`
- **说明**: One problem of a manifest: the closed code and the path of the offending field.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `RigManifestIssueCode` |
| `path` | 是 | `string` |
| `expected` | 是 | `string` |

### RigManifestIssueCode

- **类型**: `type`
- **签名**: `type RigManifestIssueCode = | 'manifest-schema' | 'manifest-units' | 'manifest-wrong-type' | 'manifest-unknown-field' | 'manifest-joint-name' | 'manifest-root' | 'manifest-parent-order' | 'manifest-k…`

### RigManifestJoint

- **类型**: `interface`
- **签名**: `interface RigManifestJoint { name; parent; kind; axis?; limits?; reach?; stops?; mimic?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `parent` | 是 | `string \| null` |
| `kind` | 是 | `JointKind` |
| `axis` | 否 | `Tuple3` |
| `limits` | 否 | `RigRange \| RigSphericalLimits` |
| `reach` | 否 | `RigRange` |
| `stops` | 否 | `{ readonly min?: RigStopEnd; readonly max?: RigStopEnd }` |
| `mimic` | 否 | `RigLeader` |
| `leader` | 否 | `RigLeader` |
| `driven` | 是 | `boolean` |
| `rest` | 是 | `RigTransform` |
| `restLocal` | 是 | `RigTransform` |

### rigManifestJson

- **类型**: `function`
- **签名**: `(manifest: RigManifest) => string`
- **说明**: Canonical JSON: sorted keys, numbers rounded to 1e-9, a trailing newline.

### RigManifestPart

- **类型**: `type`
- **签名**: `type RigManifestPart = | { readonly name: string; readonly joint: string; readonly skinned: false; readonly sourceKey?: string; } | { readonly name: string; readonly joints: readonly string[]; readon…`
- **说明**: A rigid part (its mesh lies in its joint's rest frame) or a `bindAuto` region (skinned, no matrix).

### RigPart

- **类型**: `interface`
- **签名**: `interface RigPart { name; joint; faces; closed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `joint` | 是 | `string` |
| `faces` | 是 | `number` |
| `closed` | 是 | `boolean` |

### RigPose

- **类型**: `interface`
- **签名**: `interface RigPose { joints; parts; clamped }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joints` | 是 | `Readonly<Record<string, number[]>>` |
| `parts` | 是 | `Readonly<Record<string, number[]>>` |
| `clamped` | 是 | `readonly RigPoseClamp[]` |

### RigPoseClamp

- **类型**: `interface`
- **签名**: `interface RigPoseClamp { joint; axis?; requested; applied }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joint` | 是 | `string` |
| `axis` | 否 | `Axis` |
| `requested` | 是 | `number` |
| `applied` | 是 | `number` |

### RigPoseError

- **类型**: `interface`
- **签名**: `interface RigPoseError { code; expected; hint; detail }`
- **说明**: Expected failure of a pose: the first offending value; never a throw.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `RigPoseErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### RigPoseErrorCode

- **类型**: `type`
- **签名**: `type RigPoseErrorCode = | 'pose-unknown-joint' | 'pose-fixed-joint' | 'pose-follower-driven' | 'pose-value-shape' | 'pose-out-of-range'`

### RigPoseOptions

- **类型**: `interface`
- **签名**: `interface RigPoseOptions { clamp? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clamp` | 否 | `boolean` |

### RigPoseValue

- **类型**: `type`
- **签名**: `type RigPoseValue = number | Tuple3`
- **说明**: A joint value: a number (revolute degrees, prismatic meters) or `[x, y, z]` degrees for spherical joints.

### RigQuat

- **类型**: `type`
- **签名**: `type RigQuat = readonly [number, number, number, number]`
- **说明**: Unit quaternion `[x, y, z, w]`, w >= 0 (the Engine's quaternion order).

### RigRange

- **类型**: `type`
- **签名**: `type RigRange = readonly [number, number]`
- **说明**: `[min, max]`: degrees for revolute joints, meters for prismatic joints.

### RigSpec

- **类型**: `interface`
- **签名**: `interface RigSpec { joints; contacts?; loops? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joints` | 是 | `readonly JointSpec[]` |
| `contacts` | 否 | `readonly DesignedContact[]` |
| `loops` | 否 | `readonly LoopSpec[]` |

### RigSphericalLimits

- **类型**: `interface`
- **签名**: `interface RigSphericalLimits { x; y; z }`
- **说明**: Spherical limits in degrees per axis; every axis has a range (an unlisted axis is locked at 0).

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `RigRange` |
| `y` | 是 | `RigRange` |
| `z` | 是 | `RigRange` |

### RigStopEnd

- **类型**: `interface`
- **签名**: `interface RigStopEnd { stop; against? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stop` | 是 | `string` |
| `against` | 否 | `string` |

### RigSweepOptions

- **类型**: `interface`
- **签名**: `interface RigSweepOptions { voxel; parts?; u? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `voxel` | 是 | `number` |
| `parts` | 否 | `readonly string[]` |
| `u` | 否 | `readonly [number, number]` |

### RigTransform

- **类型**: `interface`
- **签名**: `interface RigTransform { position; rotation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `Tuple3` |
| `rotation` | 是 | `RigQuat` |

### RivetOptions

- **类型**: `interface`
- **签名**: `interface RivetOptions { diameter; height?; margin?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `diameter` | 是 | `number` |
| `height` | 否 | `number` |
| `margin` | 否 | `number` |
| `material` | 否 | `string` |

### ROD_END_RANGES

- **类型**: `const`
- **签名**: `{ readonly d: readonly [0.003, 0.06]; readonly clearance: readonly [0.00001, 0.0005]; readonly shankDiameters: readonly [0.5, 10]; }`

### RodEndOptions

- **类型**: `interface`
- **签名**: `interface RodEndOptions { d; fit?; clearance?; shank? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `d` | 是 | `number` |
| `fit` | 否 | `FitClass` |
| `clearance` | 否 | `number` |
| `shank` | 否 | `number` |

### RoleCounts

- **类型**: `type`
- **签名**: `type RoleCounts = Record<string, number>`
- **说明**: Number of faces an operation produced or moved, per role.

### runComputeJob

- **类型**: `function`
- **签名**: `<K extends ComputeJobKind>(request: ComputeJobRequest<K>, ts: ComputeBackend, options?: ComputeOptions) => Result<ComputeJobResult<K>, ModelingError>`
- **说明**: Run one compute job on the resolved backend under its budget and signal.

### RustEditMeshStore

- **类型**: `class`
- **签名**: `class RustEditMeshStore { views(), channelViews(), bumpShapeStamp(), addVertex(), removeVertex(), setPosition(), addFace(), removeFace() }`
- **说明**: Rust/WASM-backed `EditMeshStore` implementing the unified storage contract with zero-copy SoA views directly into WASM linear memory.

### RustImageBuffer

- **类型**: `value`
- **签名**: `any`

### rustImageToTextureAsset

- **类型**: `function`
- **签名**: `(image: RustImageBuffer, options?: TextureOptions & { readonly content?: "color" | "normal" | "id"; }) => Result<TextureAsset, ModelingError>`
- **说明**: Convert a retained Rust `f32` image buffer (1, 3, or 4 channels) into a standard `TextureAsset` with full `mipChain` filtering (`packFloat32Texture`).

### RustPbrSurface

- **类型**: `value`
- **签名**: `any`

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

### SCENE_MANIFEST_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<SceneManifestErrorCode, string>>`

### SCENE_OUTPUT_PROFILES

- **类型**: `const`
- **签名**: `Readonly<Record<"mobile-scene", SceneOutputProfile>>`
- **说明**: Proposal values, not calibrated on devices or frame budgets; revise them against measured device evidence before they gate anything.

### SceneAsset

- **类型**: `interface`
- **签名**: `interface SceneAsset { id; asset; lodDistances? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `asset` | 是 | `Pick<DeliveredAsset, 'mesh' \| 'lods' \| 'textures'>` |
| `lodDistances` | 否 | `readonly number[]` |

### SceneBudgetCode

- **类型**: `type`
- **签名**: `type SceneBudgetCode = | 'scene-too-many-triangles' | 'scene-too-many-draw-calls' | 'scene-texture-bytes-over' | 'scene-mesh-bytes-over'`

### sceneManifest

- **类型**: `function`
- **签名**: `(assets: readonly SceneAsset[], placements: readonly ScenePlacement[], profile: SceneOutputProfileId | SceneOutputProfile) => Result<SceneManifest, SceneManifestError>`
- **说明**: Measures a scene of delivered assets placed by `placements` and checks it against `profile` (an id or a caller-declared profile).

### SceneManifest

- **类型**: `interface`
- **签名**: `interface SceneManifest { version; units; profile; assets; instances; totals; budget; warnings }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `1` |
| `units` | 是 | `'m'` |
| `profile` | 是 | `string` |
| `assets` | 是 | `readonly SceneManifestAsset[]` |
| `instances` | 是 | `readonly SceneManifestInstance[]` |
| `totals` | 是 | `SceneManifestTotals` |
| `budget` | 是 | `{ readonly ok: boolean; readonly issues: readonly Issue<SceneBudgetCode>[] }` |
| `warnings` | 是 | `readonly Issue<SceneWarningCode>[]` |

### SceneManifestAsset

- **类型**: `interface`
- **签名**: `interface SceneManifestAsset { id; triangles; vertices; materials; lods; textures; bounds; meshBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `triangles` | 是 | `number` |
| `vertices` | 是 | `number` |
| `materials` | 是 | `number` |
| `lods` | 是 | `readonly SceneManifestLod[]` |
| `textures` | 是 | `readonly SceneManifestTexture[]` |
| `bounds` | 是 | `Bounds3` |
| `meshBytes` | 是 | `number` |

### SceneManifestError

- **类型**: `interface`
- **签名**: `interface SceneManifestError { code; expected; hint; detail }`
- **说明**: Expected failure of a manifest: a value, never a throw.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `SceneManifestErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### SceneManifestErrorCode

- **类型**: `type`
- **签名**: `type SceneManifestErrorCode = | 'scene-no-assets' | 'scene-no-placements' | 'scene-duplicate-asset-id' | 'scene-duplicate-placement-name' | 'scene-unknown-asset' | 'scene-invalid-position' | 'scene-i…`

### SceneManifestInstance

- **类型**: `interface`
- **签名**: `interface SceneManifestInstance { asset; name?; position; rotation; scale; mirrored; bounds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `string` |
| `name` | 否 | `string` |
| `position` | 是 | `Tuple3` |
| `rotation` | 是 | `Quat` |
| `scale` | 是 | `Tuple3` |
| `mirrored` | 是 | `boolean` |
| `bounds` | 是 | `Bounds3` |

### SceneManifestLod

- **类型**: `interface`
- **签名**: `interface SceneManifestLod { triangles; vertices; distance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `triangles` | 是 | `number` |
| `vertices` | 是 | `number` |
| `distance` | 是 | `number` |

### SceneManifestTexture

- **类型**: `interface`
- **签名**: `interface SceneManifestTexture { kind; width; height; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `bytes` | 是 | `number` |

### SceneManifestTotals

- **类型**: `interface`
- **签名**: `interface SceneManifestTotals { instances; uniqueAssets; trianglesLod0; trianglesLowest; trianglesUnique; drawCallsPerInstance; drawCallsInstanced; textureBytes, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instances` | 是 | `number` |
| `uniqueAssets` | 是 | `number` |
| `trianglesLod0` | 是 | `number` |
| `trianglesLowest` | 是 | `number` |
| `trianglesUnique` | 是 | `number` |
| `drawCallsPerInstance` | 是 | `number` |
| `drawCallsInstanced` | 是 | `number` |
| `textureBytes` | 是 | `number` |
| `meshBytes` | 是 | `number` |
| `bounds` | 是 | `Bounds3` |

### SceneOutputProfile

- **类型**: `interface`
- **签名**: `interface SceneOutputProfile { maxTriangles; maxDrawCalls; instancing; maxTextureBytes; maxMeshBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxTriangles` | 是 | `number` |
| `maxDrawCalls` | 是 | `number` |
| `instancing` | 是 | `boolean` |
| `maxTextureBytes` | 是 | `number` |
| `maxMeshBytes` | 是 | `number` |

### SceneOutputProfileId

- **类型**: `type`
- **签名**: `type SceneOutputProfileId = 'mobile-scene'`

### ScenePlacement

- **类型**: `interface`
- **签名**: `interface ScenePlacement { asset; name?; position; rotation?; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `string` |
| `name` | 否 | `string` |
| `position` | 是 | `Tuple3` |
| `rotation` | 否 | `Quat` |
| `scale` | 否 | `number \| Tuple3` |

### sceneTrianglesAt

- **类型**: `function`
- **签名**: `(manifest: SceneManifest, camera: Tuple3) => number`
- **说明**: Triangles drawn from `camera` when every placement picks its LOD by the distance to the centre of its world box: the last LOD whose distance is at most that distance.

### SceneWarningCode

- **类型**: `type`
- **签名**: `type SceneWarningCode = 'scene-asset-unused'`

### SdfData

- **类型**: `interface`
- **签名**: `interface SdfData { origin; voxelSize; dims; band; values; nearest }`
- **说明**: Distance grid: samples at origin + (i, j, k) * voxelSize, x fastest.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `Tuple3` |
| `voxelSize` | 是 | `number` |
| `dims` | 是 | `readonly [number, number, number]` |
| `band` | 是 | `number` |
| `values` | 是 | `Float64Array` |
| `nearest` | 是 | `Int32Array` |

### SdfGrid

- **类型**: `class`
- **签名**: `class SdfGrid { sample() }`
- **说明**: Signed distance grid from `m.voxel.fromMesh`: samples at origin + (i, j, k) * voxelSize (x fastest), negative inside, exact within `band` voxels of the surface and clamped beyond.

### SeamChain

- **类型**: `interface`
- **签名**: `interface SeamChain { edges; length; hidden; islands; worst }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `edges` | 是 | `readonly number[]` |
| `length` | 是 | `number` |
| `hidden` | 是 | `number` |
| `islands` | 是 | `readonly [number, number]` |
| `worst` | 是 | `Tuple3` |

### SeamIslandScore

- **类型**: `interface`
- **签名**: `interface SeamIslandScore { island; faces; border; hidden; thin }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `island` | 是 | `number` |
| `faces` | 是 | `number` |
| `border` | 是 | `number` |
| `hidden` | 是 | `number` |
| `thin` | 是 | `boolean` |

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

### sectionSegments

- **类型**: `function`
- **签名**: `(mesh: EditMesh, frame: PlaneFrame, tolerance: number) => Segment2[]`
- **说明**: Boundary edges of `mesh` that lie on the plane (both ends within `tolerance`), in plane coordinates: after a plane cut they outline the section.

### Segment2

- **类型**: `type`
- **签名**: `type Segment2 = readonly [Point2, Point2]`
- **说明**: A 2D segment `[a, b]`.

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

### SelectorSynthesis

- **类型**: `interface`
- **签名**: `interface SelectorSynthesis { expression; jaccard; picked; matched; common; atoms; fallback; alternatives }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `expression` | 是 | `string` |
| `jaccard` | 是 | `number` |
| `picked` | 是 | `number` |
| `matched` | 是 | `number` |
| `common` | 是 | `number` |
| `atoms` | 是 | `readonly SynthesisAtom[]` |
| `fallback` | 是 | `boolean` |
| `alternatives` | 是 | `readonly { readonly expression: string; readonly jaccard: number }[]` |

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

### sheet

- **类型**: `const`
- **签名**: `{ bendAllowance: (angle: number, radius: number, thickness: number, kFactor?: number) => number; flat(spec: SheetMetalSpec): Result<Region2, ModelingError>; drawing(spec: SheetMetalSpec): Result<Draw…`
- **说明**: Flat-pattern queries: the pattern is the primary data, so none of them folds anything.

### SHEET_MATERIALS

- **类型**: `const`
- **签名**: `Readonly<Record<"mild-steel" | "high-strength-steel" | "aluminium-5xxx" | "aluminium-6xxx" | "stainless-304", SheetMaterial>>`
- **说明**: Typical room-temperature values for first checks; replace them with the supplier's data.

### SheetBend

- **类型**: `interface`
- **签名**: `interface SheetBend { line; angle; radius }`
- **说明**: One straight bend across the flat pattern.

| 成员 | 必填 | 类型 |
|---|---|---|
| `line` | 是 | `readonly [Point2, Point2]` |
| `angle` | 是 | `number` |
| `radius` | 是 | `number` |

### sheetForming

- **类型**: `function`
- **签名**: `(spec: SheetMetalSpec, material: SheetMaterial, options?: SheetFormingOptions) => Result<FormingReport, ModelingError>`
- **说明**: Check bend radius, flange and hole clearances, and springback.

### SheetFormingOptions

- **类型**: `interface`
- **签名**: `interface SheetFormingOptions { minFlange?; holeClearance?; maxSpringback? }`
- **说明**: Shop limits used by {@link sheetForming}.

| 成员 | 必填 | 类型 |
|---|---|---|
| `minFlange` | 否 | `number` |
| `holeClearance` | 否 | `readonly [number, number]` |
| `maxSpringback` | 否 | `number` |

### SheetMaterial

- **类型**: `interface`
- **签名**: `interface SheetMaterial { name; youngsModulus; yieldStrength; minBendRatio }`
- **说明**: Sheet material properties in pascals and minimum inside-radius/thickness ratio.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `youngsModulus` | 是 | `number` |
| `yieldStrength` | 是 | `number` |
| `minBendRatio` | 是 | `number` |

### SheetMetalSpec

- **类型**: `interface`
- **签名**: `interface SheetMetalSpec { thickness; kFactor?; outline; bends }`
- **说明**: A sheet-metal part as its flat pattern; `m.sheet` derives the folded solid and never unfolds one back.

| 成员 | 必填 | 类型 |
|---|---|---|
| `thickness` | 是 | `number` |
| `kFactor` | 否 | `number` |
| `outline` | 是 | `RegionInput` |
| `bends` | 是 | `readonly SheetBend[]` |

### SheetOptions

- **类型**: `interface`
- **签名**: `interface SheetOptions { views?; columns?; scale?; measured?; sheet?; grid?; projection?; layers? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `views` | 否 | `readonly string[]` |
| `columns` | 否 | `number` |
| `scale` | 否 | `number` |
| `measured` | 否 | `Readonly<Record<string, readonly (readonly Point2[])[]>>` |
| `sheet` | 否 | `SheetSpec` |
| `grid` | 否 | `number` |
| `projection` | 否 | `'first' \| 'third'` |
| `layers` | 否 | `boolean` |

### SheetSize

- **类型**: `type`
- **签名**: `type SheetSize = 'A0' | 'A1' | 'A2' | 'A3' | 'A4'`

### SheetSpec

- **类型**: `interface`
- **签名**: `interface SheetSpec { size; orientation?; title? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `SheetSize` |
| `orientation` | 否 | `'landscape' \| 'portrait'` |
| `title` | 否 | `SheetTitle` |

### SheetTitle

- **类型**: `interface`
- **签名**: `interface SheetTitle { number?; revision?; author?; date? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `number` | 否 | `string` |
| `revision` | 否 | `string` |
| `author` | 否 | `string` |
| `date` | 否 | `string` |

### SHELL_WALL_ROLES

- **类型**: `const`
- **签名**: `readonly ["inner", "rim", "flange"]`
- **说明**: Roles of the faces a shell adds: its wall, never part of the panel's skin.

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

### ShutLineCheck

- **类型**: `type`
- **签名**: `type ShutLineCheck = | 'unmeasured' | 'clearance' | 'gap' | 'flush' | 'parallelism' | 'symmetry' | 'break' | 'coverage' | 'visual-gap'`

### ShutLineException

- **类型**: `interface`
- **签名**: `interface ShutLineException { limits; reason; date }`
- **说明**: Looser bounds accepted for a row, with the reason and the ISO date (yyyy-mm-dd) of the decision.

| 成员 | 必填 | 类型 |
|---|---|---|
| `limits` | 是 | `Partial<ShutLineLimits>` |
| `reason` | 是 | `string` |
| `date` | 是 | `string` |

### ShutLineLimits

- **类型**: `interface`
- **签名**: `interface ShutLineLimits { gap; flush; parallelism; symmetry; visualGap }`
- **说明**: Limits of a seam (meters): gap band, largest flush step, parallelism and symmetry deltas, and the largest visual gap.

| 成员 | 必填 | 类型 |
|---|---|---|
| `gap` | 是 | `readonly [number, number]` |
| `flush` | 是 | `number` |
| `parallelism` | 是 | `number` |
| `symmetry` | 是 | `number` |
| `visualGap` | 是 | `number` |

### ShutLineOptions

- **类型**: `interface`
- **签名**: `interface ShutLineOptions { table; step?; reach?; ends? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `table` | 是 | `readonly DtsRow[]` |
| `step` | 否 | `number` |
| `reach` | 否 | `number` |
| `ends` | 否 | `number` |

### ShutLineReport

- **类型**: `interface`
- **签名**: `interface ShutLineReport { rows; pass; counts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rows` | 是 | `readonly ShutLineRow[]` |
| `pass` | 是 | `boolean` |
| `counts` | 是 | `Readonly<Record<ShutLineStatus, number>>` |

### ShutLineRow

- **类型**: `interface`
- **签名**: `interface ShutLineRow { id; parts; zone; limits; samples; skipped; coverage; declaredLength?, … (+14) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `parts` | 是 | `readonly [string, string]` |
| `zone` | 是 | `ShutLineZone` |
| `limits` | 是 | `ShutLineLimits` |
| `samples` | 是 | `number` |
| `skipped` | 是 | `number` |
| `coverage` | 是 | `number` |
| `declaredLength` | 否 | `number` |
| `measuredLength` | 否 | `number` |
| `uncovered` | 否 | `readonly ShutLineUncovered[]` |
| `gap` | 否 | `ShutLineStats` |
| `visualGap` | 否 | `ShutLineStats` |
| `flush` | 否 | `number` |
| `parallelism` | 否 | `number` |
| `symmetryDelta` | 否 | `number` |
| `worst` | 否 | `{ readonly at: Tuple3; readonly gap: number; readonly flush: number }` |
| `break` | 否 | `{ readonly max: number; readonly back: number; readonly coverage: number }` |
| `failures` | 是 | `readonly ShutLineCheck[]` |
| `excepted` | 是 | `readonly ShutLineCheck[]` |
| `exception` | 否 | `ShutLineException` |
| `clearance` | 否 | `{ readonly min: number; readonly distance: number; readonly at: Tuple3 }` |
| `status` | 是 | `ShutLineStatus` |

### ShutLineStats

- **类型**: `interface`
- **签名**: `interface ShutLineStats { min; max; mean; p10; median; p90 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `number` |
| `max` | 是 | `number` |
| `mean` | 是 | `number` |
| `p10` | 是 | `number` |
| `median` | 是 | `number` |
| `p90` | 是 | `number` |

### ShutLineStatus

- **类型**: `type`
- **签名**: `type ShutLineStatus = 'pass' | 'fail' | 'excepted' | 'unmeasured'`
- **说明**: 'fail' with any non-excepted failure, 'excepted' when every deviation is excepted.

### ShutLineZone

- **类型**: `type`
- **签名**: `type ShutLineZone = 'A' | 'B' | 'C'`
- **说明**: Shut-line gauge: every seam of a dimensional technical specification row is measured between two panels (face tags) along their outer edges.

### SideRef

- **类型**: `type`
- **签名**: `type SideRef = `${string}:${PatchSide}``
- **说明**: `'P02:u0'`: side `u0` of patch `P02`.

### SignedAxis

- **类型**: `type`
- **签名**: `type SignedAxis = '+x' | '-x' | '+y' | '-y' | '+z' | '-z'`

### silhouetteIoU

- **类型**: `function`
- **签名**: `(subject: Model | Uint8Array, view: OrthoView | PerspectiveView, reference: readonly Point2[] | Model | Uint8Array, cell?: number) => Result<MaskIoU, ModelingError>`
- **说明**: Silhouette overlap of a session (or FXEM snapshot) with a reference: an outline drawn in an ortho view, or another session or snapshot (the high a low is checked against).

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

### SKIN_INFLUENCES

- **类型**: `const`
- **签名**: `4`
- **说明**: Weights per vertex in the output (the Skinning kernel's four influences).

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

### SkinLodInput

- **类型**: `interface`
- **签名**: `interface SkinLodInput { inverseBind; skinIndex; skinWeight }`
- **说明**: What `rig.finish({ form: 'skinned' })` writes, with the joint tree of its `SkinAsset`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `inverseBind` | 是 | `Float32Array` |
| `skinIndex` | 是 | `Uint16Array` |
| `skinWeight` | 是 | `Float32Array` |

### SkinLodMerge

- **类型**: `interface`
- **签名**: `interface SkinLodMerge { joint; into }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joint` | 是 | `string` |
| `into` | 是 | `string` |

### SkinLodOptions

- **类型**: `interface`
- **签名**: `interface SkinLodOptions { budget?; minMass?; keep?; positions?; poses? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `budget` | 否 | `number` |
| `minMass` | 否 | `number` |
| `keep` | 否 | `readonly string[]` |
| `positions` | 否 | `Float32Array` |
| `poses` | 否 | `readonly Float32Array[]` |

### SkinLodReport

- **类型**: `interface`
- **签名**: `interface SkinLodReport { before; after; merged; maxDisplacement? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `before` | 是 | `number` |
| `after` | 是 | `number` |
| `merged` | 是 | `readonly SkinLodMerge[]` |
| `maxDisplacement` | 否 | `number` |

### SkinLodResult

- **类型**: `interface`
- **签名**: `interface SkinLodResult { joints; remap; inverseBind; skinIndex; skinWeight; report }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joints` | 是 | `readonly number[]` |
| `remap` | 是 | `Uint16Array` |
| `inverseBind` | 是 | `Float32Array` |
| `skinIndex` | 是 | `Uint16Array` |
| `skinWeight` | 是 | `Float32Array` |
| `report` | 是 | `SkinLodReport` |

### SkinLodSkeleton

- **类型**: `interface`
- **签名**: `interface SkinLodSkeleton { names; parents }`
- **说明**: A joint tree: parents precede children, one root (`-1`), unique names.

| 成员 | 必填 | 类型 |
|---|---|---|
| `names` | 是 | `readonly string[]` |
| `parents` | 是 | `ArrayLike<number>` |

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

### SLIDE_RAIL_RANGES

- **类型**: `const`
- **签名**: `{ readonly width: readonly [0.005, 0.1]; readonly lengthWidths: readonly [4, 200]; readonly heightWidths: readonly [0.6, 1.2]; readonly carriageWidths: readonly [1.2, 4]; readonly position: readonly …`
- **说明**: Declared ranges; the other sizes scale with the rail width.

### SlideRailOptions

- **类型**: `interface`
- **签名**: `interface SlideRailOptions { length; width; height?; carriage?; position?; holePitch? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `length` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 否 | `number` |
| `carriage` | 否 | `number` |
| `position` | 否 | `number` |
| `holePitch` | 否 | `number` |

### SlotOptions

- **类型**: `interface`
- **签名**: `interface SlotOptions { length; width; depth; chamfer?; margin?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `length` | 是 | `number` |
| `width` | 是 | `number` |
| `depth` | 是 | `number` |
| `chamfer` | 否 | `number` |
| `margin` | 否 | `number` |
| `material` | 否 | `string` |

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

### solveSparse

- **类型**: `function`
- **签名**: `(a: CsrMatrix, b: Float64Array, params: SolveSparseParams, work: WorkMeter, initial?: Float64Array) => Result<SolveOutcome, ModelingError>`
- **说明**: Solve A x = b (SPD A) by conjugate gradients / Jacobi-PCG, or min ||A x - b|| by CGLS, executed in the Rust WASM kernel with exact work-budget metering.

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

### splitAlong

- **类型**: `function`
- **签名**: `(patch: SurfacePatch, cut: SplitCut, options: SplitAlongOptions) => Result<SplitAlongResult, ModelingError>`
- **说明**: Split a patch along a shut line into two named patches with a constant gap: an isoparm cut splits the surface exactly and trims each half back by gap / 2; a curve cut keeps the whole surface in each h

### SplitAlongOptions

- **类型**: `interface`
- **签名**: `interface SplitAlongOptions { gap; names; ring? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gap` | 是 | `number` |
| `names` | 是 | `readonly [string, string]` |
| `ring` | 否 | `number` |

### SplitAlongResult

- **类型**: `interface`
- **签名**: `interface SplitAlongResult { a; b; deviation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `SurfacePatch` |
| `b` | 是 | `SurfacePatch` |
| `deviation` | 是 | `number` |

### SplitCut

- **类型**: `type`
- **签名**: `type SplitCut = | { readonly iso: 'u' | 'v'; readonly t: number } | { readonly curve: NurbsCurve; readonly tolerance?: number }`
- **说明**: Where `splitAlong` cuts: an isoparm (`t` in the surface's own parameters) or a 3D curve on the patch.

### sprocket

- **类型**: `function`
- **签名**: `(options: SprocketOptions) => Result<RecipePart, ModelingError>`
- **说明**: Sprocket about +Z with ISO 606 proportions.

### SPROCKET_RANGES

- **类型**: `const`
- **签名**: `{ readonly teeth: readonly [6, 40]; readonly pitch: readonly [0.0005, 0.1]; readonly rollerPitches: readonly [0.3, 0.6]; readonly widthPitches: readonly [0.2, 2]; }`
- **说明**: Declared ranges; roller and width scale with the chain pitch.

### SprocketOptions

- **类型**: `interface`
- **签名**: `interface SprocketOptions { teeth; pitch; rollerDiameter?; width; bore? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `teeth` | 是 | `number` |
| `pitch` | 是 | `number` |
| `rollerDiameter` | 否 | `number` |
| `width` | 是 | `number` |
| `bore` | 否 | `number` |

### stamp

- **类型**: `const`
- **签名**: `{ readonly boltHex: (options: BoltHexOptions) => Result<Stamp, ModelingError>; readonly rivet: (options: RivetOptions) => Result<Stamp, ModelingError>; readonly hole: (options: HoleOptions) => Result…`
- **说明**: The stamp library.

### Stamp

- **类型**: `interface`
- **签名**: `interface Stamp { size; tiling?; period?; source; signature }`
- **说明**: Module fields a stamp produces.

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `readonly [number, number]` |
| `tiling` | 否 | `TrimTiling` |
| `period` | 否 | `number` |
| `source` | 是 | `TrimAnalyticSource` |
| `signature` | 是 | `TrimSignature` |

### StandardMaterialOptions

- **类型**: `type`
- **签名**: `type StandardMaterialOptions = Extract< Parameters<typeof Materials.standard>[0], { readonly baseColor: unknown } >`
- **说明**: Procedural materials (design 13, F1 S6): options for the Engine's `Materials.standard` with every texture generated here, so a Pack ships no image files.

### StandardPbrTextureSet

- **类型**: `value`
- **签名**: `any`

### STEEL_DENSITY

- **类型**: `const`
- **签名**: `7850`
- **说明**: Steel, the default density of `actuation` (kg/m^3).

### steelyardStop

- **类型**: `function`
- **签名**: `(options: SteelyardStopOptions) => Result<RecipePart, ModelingError>`
- **说明**: Steelyard stop: a lever whose nose rests on the locking face of `escapementWheel`, built in the wheel's frame.

### SteelyardStopOptions

- **类型**: `interface`
- **签名**: `interface SteelyardStopOptions { leverTips?; torque }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `leverTips` | 否 | `number` |
| `torque` | 是 | `number` |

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

### StrandsOptions

- **类型**: `interface`
- **签名**: `interface StrandsOptions { count; path; comb; combFrame?; rootFaces?; scale?; vary?; seed? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `path` | 是 | `readonly Tuple3[]` |
| `comb` | 是 | `Tuple3` |
| `combFrame` | 否 | `'surface' \| 'world'` |
| `rootFaces` | 否 | `number` |
| `scale` | 否 | `number \| readonly number[]` |
| `vary` | 否 | `{ readonly length?: readonly [number, number]; readonly turn?: number }` |
| `seed` | 否 | `number` |

### studioEnvironment

- **类型**: `function`
- **签名**: `(options?: StudioEnvironmentOptions) => Result<EquirectAsset, ModelingError>`
- **说明**: A procedural HDR studio for image-based lighting (rgba16float equirect): a dark floor, graded walls, a soft top light and two long soft boxes, so metals and clear coats have something to reflect witho

### StudioEnvironmentOptions

- **类型**: `interface`
- **签名**: `interface StudioEnvironmentOptions { width?; softbox?; wall?; floor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 否 | `number` |
| `softbox` | 否 | `number` |
| `wall` | 否 | `number` |
| `floor` | 否 | `number` |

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

### subdivisionLimit

- **类型**: `function`
- **签名**: `(mesh: EditMesh, options?: LimitOptions) => Result<LimitSurface, ModelingError>`
- **说明**: Closed-form Catmull-Clark limit positions and normals at the requested vertices (or every vertex used by a face), backed by the Rust modeling kernel.

### SubdivisionScheme

- **类型**: `type`
- **签名**: `type SubdivisionScheme = 'catmullClark' | 'simple'`

### SupportLoopOptions

- **类型**: `interface`
- **签名**: `interface SupportLoopOptions { offset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number \| readonly number[]` |

### SURFACE_CHECKS

- **类型**: `const`
- **签名**: `readonly ["color-range", "channel-missing", "zone-straddle", "zone-unknown", "uv0-range", "uv1-range", "uv1-overlap"]`
- **说明**: P2-S1 SurfaceContract: what the exported game mesh carries per corner.

### SurfaceBakeOptions

- **类型**: `interface`
- **签名**: `interface SurfaceBakeOptions { size; slots?; ao?; curvatureGain?; curvatureWidth?; smoothAngle?; padding? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `number` |
| `slots` | 否 | `readonly string[]` |
| `ao` | 否 | `{ readonly size?: number; readonly samples?: number; readonly distance?: number; readonly bias?: nu…` |
| `curvatureGain` | 否 | `number` |
| `curvatureWidth` | 否 | `number` |
| `smoothAngle` | 否 | `number` |
| `padding` | 否 | `number` |

### SurfaceBlend

- **类型**: `interface`
- **签名**: `interface SurfaceBlend { between; name? }`
- **说明**: A fillet between two named patches of one `m.surface` call.

| 成员 | 必填 | 类型 |
|---|---|---|
| `between` | 是 | `readonly [string, string]` |
| `name` | 否 | `string` |

### SurfaceBlendModeName

- **类型**: `value`
- **签名**: `any`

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

### SurfaceCorner

- **类型**: `interface`
- **签名**: `interface SurfaceCorner { blends; setback; continuity?; name? }`
- **说明**: A setback corner: the named blends (n >= 3) meet at one vertex.

| 成员 | 必填 | 类型 |
|---|---|---|
| `blends` | 是 | `readonly string[]` |
| `setback` | 是 | `number` |
| `continuity` | 否 | `'G1' \| 'G2'` |
| `name` | 否 | `string` |

### SurfaceCurvature

- **类型**: `interface`
- **签名**: `interface SurfaceCurvature { point; su; sv; normal; first; second; gaussian; mean, … (+2) }`
- **说明**: Differential geometry of a surface point (Do Carmo 3.3): unit normal along Su x Sv.

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 是 | `Tuple3` |
| `su` | 是 | `Tuple3` |
| `sv` | 是 | `Tuple3` |
| `normal` | 是 | `Tuple3` |
| `first` | 是 | `readonly [number, number, number]` |
| `second` | 是 | `readonly [number, number, number]` |
| `gaussian` | 是 | `number` |
| `mean` | 是 | `number` |
| `k1` | 是 | `number` |
| `k2` | 是 | `number` |

### SurfaceDensity

- **类型**: `interface`
- **签名**: `interface SurfaceDensity { name; net; pass }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `net` | 是 | `readonly [number, number]` |
| `pass` | 是 | `boolean` |

### surfaceDeviation

- **类型**: `function`
- **签名**: `(surfaces: readonly NurbsSurface[], target: DeviationTarget, options?: DeviationOptions) => Result<DeviationReport, ModelingError>`
- **说明**: Compare target samples with NURBS patches and, for meshes/surfaces, sample the reverse direction too.

### SurfaceDirection

- **类型**: `type`
- **签名**: `type SurfaceDirection = 'u' | 'v'`
- **说明**: Surface algebra (The NURBS Book chapter 5 applied per direction): knot insertion, refinement, degree elevation, isoparametric split, extension and compatibility.

### surfaceField

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, surfaces?: readonly NurbsSurface[], options?: SurfaceFieldOptions) => Result<SurfaceField, ModelingError>`
- **说明**: Normals and curvatures of every render vertex.

### SurfaceField

- **类型**: `interface`
- **签名**: `interface SurfaceField { positions; normals; indices; gaussian; mean; patch; parameters; exactVertices }`
- **说明**: Surface-quality views: zebra stripes, Gaussian and mean curvature shading and curvature combs.

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float64Array` |
| `normals` | 是 | `Float64Array` |
| `indices` | 是 | `Uint32Array` |
| `gaussian` | 是 | `Float64Array` |
| `mean` | 是 | `Float64Array` |
| `patch` | 是 | `Int32Array` |
| `parameters` | 是 | `Float64Array` |
| `exactVertices` | 是 | `number` |

### SurfaceFieldOptions

- **类型**: `interface`
- **签名**: `interface SurfaceFieldOptions { tolerance?; domain? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `domain` | 否 | `'uv1' \| 'uv2' \| 'uv3' \| 'uv4' \| 'uv5' \| 'uv6' \| 'uv7'` |

### SurfaceImage

- **类型**: `class`
- **签名**: `class SurfaceImage { derive(), requireChannels(), requireSize(), range(), remap(), invert(), resize(), blur() }`
- **说明**: One float image of a surface composition: a mask, a baked map or a generated pattern.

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

### SurfaceLayer

- **类型**: `interface`
- **签名**: `interface SurfaceLayer { color; roughness; metallic?; height?; emissive?; mask?; heightMap?; roughnessMap?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `color` | 是 | `readonly [number, number, number]` |
| `roughness` | 是 | `number` |
| `metallic` | 否 | `number` |
| `height` | 否 | `number` |
| `emissive` | 否 | `readonly [number, number, number]` |
| `mask` | 否 | `SurfaceImage` |
| `heightMap` | 否 | `SurfaceImage` |
| `roughnessMap` | 否 | `SurfaceImage` |
| `opacity` | 否 | `number` |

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

### SurfacePoint

- **类型**: `interface`
- **签名**: `interface SurfacePoint { point; normal; distance; face }`
- **说明**: A surface point with its interpolated outward unit normal and the face it lies on.

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 是 | `Tuple3` |
| `normal` | 是 | `Tuple3` |
| `distance` | 是 | `number` |
| `face` | 是 | `number` |

### SurfaceQualityCode

- **类型**: `type`
- **签名**: `type SurfaceQualityCode = | 'surface-density' | 'surface-continuity' | 'curve-inflection' | 'curve-spike' | 'curve-curvature-rate' | 'surface-fairness' | 'highlight' | 'nothing-checked'`

### SurfaceQualityInput

- **类型**: `interface`
- **签名**: `interface SurfaceQualityInput { surfaces?; curves? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surfaces` | 否 | `readonly NamedSurface[]` |
| `curves` | 否 | `readonly FeatureLine[]` |

### SurfaceQualityOptions

- **类型**: `interface`
- **签名**: `interface SurfaceQualityOptions { position?; angle?; curvature?; curvatureFloor?; rate?; classes?; continuity?; adjacency?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `number` |
| `angle` | 否 | `number` |
| `curvature` | 否 | `number` |
| `curvatureFloor` | 否 | `number` |
| `rate` | 否 | `number` |
| `classes` | 否 | `Partial<Readonly<Record<EdgeClass, EdgeLimits>>>` |
| `continuity` | 否 | `Continuity` |
| `adjacency` | 否 | `number` |
| `reach` | 否 | `number` |
| `samples` | 否 | `number` |
| `maxNet` | 否 | `readonly [number, number]` |
| `fairness` | 否 | `FairnessOptions` |
| `isoparms` | 否 | `number` |
| `highlights` | 否 | `HighlightOptions` |

### SurfaceQualityReport

- **类型**: `interface`
- **签名**: `interface SurfaceQualityReport { pass; thresholds; surfaces; edges; curves; issues; coverage }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `thresholds` | 是 | `{ readonly position: number; readonly angle: number; readonly curvature?: number; readonly rate: nu…` |
| `surfaces` | 是 | `readonly SurfaceDensity[]` |
| `edges` | 是 | `readonly ContinuityEdge[]` |
| `curves` | 是 | `readonly CurveFairness[]` |
| `issues` | 是 | `readonly Issue<SurfaceQualityCode>[]` |
| `coverage` | 是 | `Coverage<SurfaceQualityCode>` |

### SurfaceQuery

- **类型**: `class`
- **签名**: `class SurfaceQuery { surfaceNormals(), of(), surfacePoint(), occluded(), nearest(), below(), cast(), project() }`
- **说明**: Closest-point and ray queries against faces of a mesh: the faces' export triangulation in a TriangleBvh, with angle-weighted vertex normals interpolated barycentrically, so offsets follow a faceted su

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

### SurfaceSession

- **类型**: `interface`
- **签名**: `interface SurfaceSession { bake; slotMask; stack; fbm; worley; brushed }`
- **说明**: The operations available inside `composeSurface`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bake` | 是 | `(source: Model \| EditMesh, options: SurfaceBakeOptions) => BakedSurface` |
| `slotMask` | 是 | `(source: Model \| EditMesh, options: { readonly size: number; readonly slot: stri…) => SurfaceImage` |
| `stack` | 是 | `(size: number) => SurfaceStack` |
| `fbm` | 是 | `(options: Parameters<typeof generatePerlinFbm>[0]) => SurfaceImage` |
| `worley` | 是 | `(options: Parameters<typeof generateWorley>[0]) => SurfaceImage` |
| `brushed` | 是 | `(options: Parameters<typeof generateBrushed>[0]) => SurfaceImage` |

### SurfaceStack

- **类型**: `class`
- **签名**: `class SurfaceStack { requireSize(), layer(), occlusion(), baseNormal(), textures() }`
- **说明**: A stack of material layers that exports the standard texture set.

### SurfaceTextures

- **类型**: `interface`
- **签名**: `interface SurfaceTextures { baseColor; normal; orm; emissive? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseColor` | 是 | `TextureAsset` |
| `normal` | 是 | `TextureAsset` |
| `orm` | 是 | `TextureAsset` |
| `emissive` | 否 | `TextureAsset` |

### SwatchUvOptions

- **类型**: `interface`
- **签名**: `interface SwatchUvOptions { region; channel? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `TrimRegion` |
| `channel` | 否 | `UvChannel` |

### SweepOptions

- **类型**: `interface`
- **签名**: `interface SweepOptions { profile; path; frame?; up?; twist?; scale?; closed?; caps?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `readonly Point2[] \| readonly (readonly Point2[])[]` |
| `path` | 是 | `PathInput` |
| `frame` | 否 | `FrameMode` |
| `up` | 否 | `Tuple3` |
| `twist` | 否 | `number \| readonly [number, number]` |
| `scale` | 否 | `number \| readonly [number, number]` |
| `closed` | 否 | `boolean` |
| `caps` | 否 | `boolean` |
| `segments` | 否 | `number` |
| `sharpAngle` | 否 | `number` |

### sweepOverlap

- **类型**: `function`
- **签名**: `(a: SweptVolume, b: SweptVolume) => Result<SweepOverlap, ModelingError>`
- **说明**: The cells two sweeps of one voxel size share.

### SweepOverlap

- **类型**: `interface`
- **签名**: `interface SweepOverlap { count; volume; bounds; centroid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `volume` | 是 | `number` |
| `bounds` | 是 | `readonly [Tuple3, Tuple3] \| null` |
| `centroid` | 是 | `Tuple3 \| null` |

### SweptVolume

- **类型**: `class`
- **签名**: `class SweptVolume { has(), union(), sdf() }`
- **说明**: The space parts occupy along a motion: the cells of the world lattice of spacing `voxel` (cell (i, j, k) is the cube from (i, j, k) * voxel to (i + 1, j + 1, k + 1) * voxel).

### syncRustToTs

- **类型**: `function`
- **签名**: `(source: RustEditMeshStore, target: EditMesh) => Result<void, ModelingError>`
- **说明**: Copy a `RustEditMeshStore`'s live SoA state into an existing TS `EditMesh`.

### syncTsToRust

- **类型**: `function`
- **签名**: `(source: EditMesh, selection?: MeshSelectionMapping) => Result<RustEditMeshStore, ModelingError>`
- **说明**: Copy a TS `EditMesh` into a fresh `RustEditMeshStore` (lossless topology, attributes & corners).

### SynthesisAtom

- **类型**: `interface`
- **签名**: `interface SynthesisAtom { kind; expression }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `SynthesisAtomKind` |
| `expression` | 是 | `string` |

### SynthesisAtomKind

- **类型**: `type`
- **签名**: `type SynthesisAtomKind = 'tag' | 'role' | 'material' | 'mirrored' | 'region' | 'direction'`
- **说明**: Stability class of an atom, cheapest first: the rank decides between equal results.

### SynthesisOptions

- **类型**: `interface`
- **签名**: `interface SynthesisOptions { maxAtoms?; beam? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxAtoms` | 否 | `number` |
| `beam` | 否 | `number` |

### synthesizeSelector

- **类型**: `function`
- **签名**: `(mesh: EditMesh, faces: readonly number[], options?: SynthesisOptions) => Result<SelectorSynthesis, ModelingError>`
- **说明**: Synthesize the shortest `sel.*` expression whose result equals the picked faces (design 12): atoms are the picks' tags, createdBy roles, materials, mirroring, direction extremes and facings, and sharp

### TABLE_CELL_LIMIT

- **类型**: `const`
- **签名**: `4000`
- **说明**: Cells (headers included) of all tables of one drawing.

### TableSource

- **类型**: `type`
- **签名**: `type TableSource = | { readonly kind: 'dts'; readonly rows: readonly DtsRow[]; readonly report?: ShutLineReport } | { readonly kind: 'joints'; readonly joints: readonly JointSpec[] } | { readonly kin…`
- **说明**: Where a table's rows come from: DTS rows (with their gauge report), joints, or exploded parts.

### TaperOptions

- **类型**: `interface`
- **签名**: `interface TaperOptions { factor; axes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `factor` | 是 | `number` |
| `axes` | 否 | `readonly Axis[]` |

### TEXT_CHARACTERS

- **类型**: `const`
- **签名**: `string`
- **说明**: Characters the stroke font draws (lowercase letters map to capitals).

### TextOptions

- **类型**: `interface`
- **签名**: `interface TextOptions { height?; weight?; tracking?; align?; slant? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `height` | 否 | `number` |
| `weight` | 否 | `number` |
| `tracking` | 否 | `number` |
| `align` | 否 | `'left' \| 'center'` |
| `slant` | 否 | `number` |

### textRegion

- **类型**: `function`
- **签名**: `(text: string, options?: TextOptions & Pick<OffsetOptions, "tolerance" | "compute" | "arcTolerance">) => Result<RegionResult, ModelingError>`
- **说明**: Filled outlines of one line of text (`region2d.stroke` of its strokes, round ends).

### TextStampOptions

- **类型**: `interface`
- **签名**: `interface TextStampOptions { text; height; depth; weight?; tracking?; margin?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `text` | 是 | `string` |
| `height` | 是 | `number` |
| `depth` | 是 | `number` |
| `weight` | 否 | `number` |
| `tracking` | 否 | `number` |
| `margin` | 否 | `number` |
| `material` | 否 | `string` |

### textStrokes

- **类型**: `function`
- **签名**: `(text: string, options?: TextOptions) => Result<Point2[][], ModelingError>`
- **说明**: Stroke polylines of one line of text; the baseline is y = 0.

### textureAssetToRustImage

- **类型**: `function`
- **签名**: `(texture: TextureAsset, options?: { readonly channels?: 1 | 3 | 4; readonly signedNormal?: boolean; }) => Result<RustImageBuffer, ModelingError>`
- **说明**: Upload level 0 of an uncompressed 2D `TextureAsset` (`rgba8unorm`, `rgba8unorm-srgb`, or `r16unorm`) into a Rust WASM `f32` `RustImageBuffer` for `PbrSurfaceStack` composition or filtering.

### textureFrom

- **类型**: `function`
- **签名**: `(width: number, height: number, texel: (x: number, y: number) => Rgba, options?: TextureOptions) => Result<TextureAsset, ModelingError>`
- **说明**: Pack per-texel colors into a texture; `texel(x, y)` returns linear RGBA.

### TextureOptions

- **类型**: `interface`
- **签名**: `interface TextureOptions { colorSpace?; mips?; alphaCutoff? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `colorSpace` | 否 | `'srgb' \| 'linear'` |
| `mips` | 否 | `boolean` |
| `alphaCutoff` | 否 | `number` |

### TexturePlacement

- **类型**: `interface`
- **签名**: `interface TexturePlacement { mips?; set?; tile?; rotation? }`
- **说明**: Where a tiling texture lands: a coordinate set and the meters one tile covers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `mips` | 否 | `boolean` |
| `set` | 否 | `0 \| 1` |
| `tile` | 否 | `number` |
| `rotation` | 否 | `number` |

### TextureReference

- **类型**: `type`
- **签名**: `type TextureReference = TextureValue['texture']`

### TextureSink

- **类型**: `type`
- **签名**: `type TextureSink = (key: string, texture: TextureAsset) => TextureReference`
- **说明**: Stores a generated texture and returns how a material refers to it.

### thinHole

- **类型**: `function`
- **签名**: `(options: ThinHoleOptions) => Result<ThinHolePlan, ModelingError>`
- **说明**: Plan a thin-hole tile: the perforated detail plate, the flat base quad with tile uv0 and the bake settings that follow the C-401 rule.

### thinHoleCheck

- **类型**: `function`
- **签名**: `(result: Pick<BakeResult, "textures">, plan: ThinHolePlan, tolerance?: number) => ThinHoleReport`
- **说明**: Judge a thin-hole bake against its plan.

### ThinHoleOptions

- **类型**: `interface`
- **签名**: `interface ThinHoleOptions { width; height; diameter; pitch; pattern?; thickness; mode?; depth?, … (+4) }`
- **说明**: Thin grille and vent holes as opacity or height recesses (C-401 rule): a hole in a plate a few millimeters thick is not worth real through-geometry in the runtime mesh.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `diameter` | 是 | `number` |
| `pitch` | 是 | `number` |
| `pattern` | 否 | `'square' \| 'hex'` |
| `thickness` | 是 | `number` |
| `mode` | 否 | `'opacity' \| 'recess'` |
| `depth` | 否 | `number` |
| `segments` | 否 | `number` |
| `resolution` | 是 | `number \| readonly [number, number]` |
| `cutoff` | 否 | `number` |
| `maps` | 否 | `readonly BakeMapKind[]` |

### ThinHolePlan

- **类型**: `interface`
- **签名**: `interface ThinHolePlan { detail; base; settings; mode; width; height; holes; openFraction, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `detail` | 是 | `Model` |
| `base` | 是 | `Model` |
| `settings` | 是 | `BakeSettings & { readonly maps: readonly BakeMapKind[] }` |
| `mode` | 是 | `'opacity' \| 'recess'` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `holes` | 是 | `readonly (readonly Point2[])[]` |
| `openFraction` | 是 | `number` |
| `cutoff` | 是 | `number` |

### ThinHoleReport

- **类型**: `interface`
- **签名**: `interface ThinHoleReport { pass; mode; expected; measured; maxError; tolerance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `mode` | 是 | `'opacity' \| 'recess'` |
| `expected` | 是 | `number` |
| `measured` | 是 | `readonly number[]` |
| `maxError` | 是 | `number` |
| `tolerance` | 是 | `number` |

### ThreadDesignation

- **类型**: `type`
- **签名**: `type ThreadDesignation = | keyof typeof METRIC_COARSE | keyof typeof UNC_ROWS | keyof typeof UNF_ROWS | `G${PipeSize}` | `Rp${PipeSize}``
- **说明**: A catalogue key: `M8`, `1/4-20` (UNC), `1/4-28` (UNF), `#10-32`, `G1/8`, `Rp1/8`.

### ThreadFamily

- **类型**: `type`
- **签名**: `type ThreadFamily = 'metric' | 'unc' | 'unf' | 'g' | 'rp'`

### threads

- **类型**: `const`
- **签名**: `{ readonly lookup: (designation: ThreadDesignation) => Result<ThreadSpec, ModelingError>; readonly all: () => readonly ThreadDesignation[]; }`

### ThreadSpec

- **类型**: `interface`
- **签名**: `interface ThreadSpec { family; designation; major; pitch; tapDrill; flankAngle }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `family` | 是 | `ThreadFamily` |
| `designation` | 是 | `ThreadDesignation` |
| `major` | 是 | `number` |
| `pitch` | 是 | `number` |
| `tapDrill` | 是 | `number` |
| `flankAngle` | 是 | `55 \| 60` |

### ThreeViewOptions

- **类型**: `interface`
- **签名**: `interface ThreeViewOptions { margin?; clearance?; label?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `margin` | 否 | `number` |
| `clearance` | 否 | `number` |
| `label` | 否 | `string` |
| `material` | 否 | `string` |

### TILE_ROWS_RANGES

- **类型**: `const`
- **签名**: `{ readonly length: readonly [0.2, 30]; readonly tileWidth: readonly [0.02, 1]; readonly exposure: readonly [0.05, 1]; readonly lap: readonly [0, 0.5]; readonly thickness: readonly [0.005, 0.05]; read…`
- **说明**: Declared ranges.

### tileRows

- **类型**: `function`
- **签名**: `(options: TileRowsOptions) => Result<RecipePart, ModelingError>`
- **说明**: Tile rows on both slopes of a juzhe roof, from closed-form geometry only.

### TileRowsOptions

- **类型**: `interface`
- **签名**: `interface TileRowsOptions { purlins; length?; tileWidth?; exposure?; lap?; thickness?; ridgeHalf?; ridgeHeight?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `purlins` | 是 | `readonly JuzhePurlin[]` |
| `length` | 否 | `number` |
| `tileWidth` | 否 | `number` |
| `exposure` | 否 | `number` |
| `lap` | 否 | `number` |
| `thickness` | 否 | `number` |
| `ridgeHalf` | 否 | `number` |
| `ridgeHeight` | 否 | `number` |
| `coverWidth` | 否 | `number` |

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

### TIMBER_JOINT_RANGES

- **类型**: `const`
- **签名**: `{ readonly postWidth: readonly [0.05, 0.3]; readonly beamHeightPosts: readonly [1, 3]; readonly tenonLengthPosts: readonly [0.3, 0.9]; readonly clearance: readonly [0.0002, 0.002]; readonly protrusio…`
- **说明**: Declared ranges.

### timberJoint

- **类型**: `function`
- **签名**: `(options: TimberJointOptions) => Result<RecipePart, ModelingError>`
- **说明**: A mortise-and-tenon joint with a shouldered beam and an optional peg.

### TimberJointKind

- **类型**: `type`
- **签名**: `type TimberJointKind = 'through' | 'blind'`

### TimberJointOptions

- **类型**: `interface`
- **签名**: `interface TimberJointOptions { kind?; postWidth; beamHeight?; tenonLength?; protrusion?; clearance?; pegDiameter? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 否 | `TimberJointKind` |
| `postWidth` | 是 | `number` |
| `beamHeight` | 否 | `number` |
| `tenonLength` | 否 | `number` |
| `protrusion` | 否 | `number` |
| `clearance` | 否 | `number` |
| `pegDiameter` | 否 | `number` |

### TireOptions

- **类型**: `interface`
- **签名**: `interface TireOptions { texture; pattern?; pitch?; depth?; placement?; key? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `TextureSink` |
| `pattern` | 否 | `'chevron' \| 'blocks' \| 'ribs'` |
| `pitch` | 否 | `number` |
| `depth` | 否 | `number` |
| `placement` | 否 | `Omit<TexturePlacement, 'tile'>` |
| `key` | 否 | `string` |

### toRegion

- **类型**: `function`
- **签名**: `(input: RegionInput) => Region2`
- **说明**: The region an input names.

### TorusOptions

- **类型**: `type`
- **签名**: `type TorusOptions = { readonly radius: number; readonly tube: number; readonly angle?: number; readonly center?: Tuple3; } & MetricUv & SegmentsOrTolerance<{ readonly radialSegments: number; readonly…`

### toView

- **类型**: `function`
- **签名**: `(view: OrthoView | ViewFrame, p: readonly number[]) => Tuple3`
- **说明**: `[u, v, w]` of a world point in a view.

### transferSelection

- **类型**: `function`
- **签名**: `(reference: EditMesh, faces: readonly number[], target: EditMesh) => { readonly faces: number[]; readonly lost: number; }`
- **说明**: Carry picked faces of a reference state to another build of the same Pack (other parameter values) for the stability check.

### TreadPlateOptions

- **类型**: `interface`
- **签名**: `interface TreadPlateOptions { pitch; height?; lug?; rows?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pitch` | 是 | `number` |
| `height` | 否 | `number` |
| `lug` | 否 | `{ readonly length: number; readonly width: number }` |
| `rows` | 否 | `number` |
| `material` | 否 | `string` |

### TriangleBvh

- **类型**: `class`
- **签名**: `class TriangleBvh { resetVisits(), dispose(), [Symbol.dispose](), raycast(), nearest(), nearestFiltered() }`

### TRIM_MAP_KINDS

- **类型**: `const`
- **签名**: `readonly ["normal", "ao", "height", "curvature", "materialId", "baseColor", "emissive"]`
- **说明**: The bake map kinds a trim sheet produces for every source kind (a subset of `BakeMapKind`).

### TrimAnalyticSource

- **类型**: `interface`
- **签名**: `interface TrimAnalyticSource { kind; height; normal?; material? }`
- **说明**: A height field stamped directly into the region: no rays, no cage (milliseconds).

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'analytic'` |
| `height` | 是 | `(s: number, t: number) => number` |
| `normal` | 否 | `(s: number, t: number) => readonly [number, number, number]` |
| `material` | 否 | `string \| ((s: number, t: number) => string)` |

### TrimBakeReport

- **类型**: `interface`
- **签名**: `interface TrimBakeReport { bake?; cage; heightRange; emissiveScale; aoDistance; coveredTexels; utilization; sources, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bake` | 否 | `ComputeJobReport` |
| `cage` | 是 | `{ readonly offset: number; readonly maxRay: number }` |
| `heightRange` | 是 | `number` |
| `emissiveScale` | 是 | `number` |
| `aoDistance` | 是 | `number` |
| `coveredTexels` | 是 | `number` |
| `utilization` | 是 | `number` |
| `sources` | 是 | `Readonly<Record<string, TrimSource['kind']>>` |
| `cacheKey` | 否 | `string` |

### TrimBakeResult

- **类型**: `interface`
- **签名**: `interface TrimBakeResult { textures; references; materials; report; pass; issues; diagnostics }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textures` | 是 | `Partial<Record<TrimMapKind, TextureAsset>>` |
| `references` | 是 | `Partial<Record<TrimMapKind, TextureReference>>` |
| `materials` | 是 | `readonly { readonly slot: string; readonly color: readonly number[] }[]` |
| `report` | 是 | `TrimBakeReport` |
| `pass` | 是 | `boolean` |
| `issues` | 是 | `BakeResult['issues']` |
| `diagnostics` | 是 | `readonly OpDiagnostic[]` |

### TrimBakeSettings

- **类型**: `interface`
- **签名**: `interface TrimBakeSettings { maps; samples?; cage?; ao?; slots?; detailNormals?; filter?; mips?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maps` | 是 | `readonly TrimMapKind[]` |
| `samples` | 否 | `1 \| 4 \| 9 \| 16` |
| `cage` | 否 | `{ readonly offset?: number; readonly maxRay?: number }` |
| `ao` | 否 | `{ readonly rays?: number; readonly bias?: number; readonly distance?: number }` |
| `slots` | 否 | `Readonly<Record<string, BakeSlot>>` |
| `detailNormals` | 否 | `NormalMode` |
| `filter` | 否 | `'bspline' \| 'none'` |
| `mips` | 否 | `boolean` |
| `texture` | 否 | `TextureSink` |
| `compute` | 否 | `ComputePolicy` |
| `budget` | 否 | `number` |
| `signal` | 否 | `{ readonly aborted: boolean }` |

### TrimCode

- **类型**: `type`
- **签名**: `type TrimCode = 'trim-clones' | 'trim-break-even' | 'trim-unused'`
- **说明**: What a trim report's issues name.

### TrimFamilyUse

- **类型**: `interface`
- **签名**: `interface TrimFamilyUse { id; instances; regions; regionsUsed; texels; clones; breakEven? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `instances` | 是 | `number` |
| `regions` | 是 | `number` |
| `regionsUsed` | 是 | `number` |
| `texels` | 是 | `number` |
| `clones` | 是 | `boolean` |
| `breakEven` | 否 | `{ readonly savedBytes: number; readonly regionBytes: number; readonly instancesNeeded: number; read…` |

### TrimFit

- **类型**: `type`
- **签名**: `type TrimFit = 'metric' | 'fit' | 'tile'`
- **说明**: How an instance's extent along one region axis becomes UVs.

### TrimFlatSource

- **类型**: `interface`
- **签名**: `interface TrimFlatSource { kind; material? }`
- **说明**: A flat region (recess filler, color swatch): the plane itself.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'flat'` |
| `material` | 否 | `string` |

### TrimMapKind

- **类型**: `type`
- **签名**: `type TrimMapKind = (typeof TRIM_MAP_KINDS)[number]`

### TrimMember

- **类型**: `interface`
- **签名**: `interface TrimMember { region; source; alias? }`
- **说明**: A placed family member with its resolved source (what the bake renders).

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `string` |
| `source` | 是 | `TrimSource` |
| `alias` | 否 | `string` |

### TrimMeshSource

- **类型**: `interface`
- **签名**: `interface TrimMeshSource { kind; detail; backing? }`
- **说明**: A high-poly detail baked onto the module plane (the `bake` job through `bakeMaps`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'mesh'` |
| `detail` | 是 | `Model \| Uint8Array` |
| `backing` | 否 | `boolean \| { readonly material: string }` |

### TrimModule

- **类型**: `interface`
- **签名**: `interface TrimModule { id; size; tiling?; period?; density?; rect?; source?; signature?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `size` | 是 | `readonly [number, number]` |
| `tiling` | 否 | `TrimTiling` |
| `period` | 否 | `number` |
| `density` | 否 | `number` |
| `rect` | 否 | `readonly [number, number, number, number]` |
| `source` | 否 | `TrimSource \| ((context: TrimSourceContext) => TrimSource)` |
| `signature` | 否 | `TrimSignature` |
| `scales` | 否 | `readonly number[]` |
| `variants` | 否 | `number` |

### TrimRegion

- **类型**: `interface`
- **签名**: `interface TrimRegion { sheet; id; family; scale; variant; resolution; rect; uv, … (+6) }`
- **说明**: One declared region: plain data, safe to hand to generators and journals.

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

### TrimRegionUse

- **类型**: `interface`
- **签名**: `interface TrimRegionUse { id; family; scale; variant; instances; faces; mirrored; utilization, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `family` | 是 | `string` |
| `scale` | 是 | `number` |
| `variant` | 是 | `number` |
| `instances` | 是 | `number` |
| `faces` | 是 | `number` |
| `mirrored` | 是 | `number` |
| `utilization` | 是 | `number` |
| `density` | 是 | `{ readonly min: number; readonly max: number; readonly mean: number }` |
| `densitySpread` | 是 | `number` |
| `scaleRange` | 是 | `readonly [number, number]` |

### trimReport

- **类型**: `function`
- **签名**: `(sheet: TrimSheet, meshes: readonly (Model | Uint8Array)[], options?: TrimReportOptions) => Result<TrimReport, ModelingError>`
- **说明**: How meshes use a trim sheet: UV islands are attributed to the region holding their UV centroid (a strip by its band), then reported per region (instances, utilization, density spread, scale range, mir

### TrimReport

- **类型**: `interface`
- **签名**: `interface TrimReport { pass; regions; families; sheet; issues }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `regions` | 是 | `readonly TrimRegionUse[]` |
| `families` | 是 | `readonly TrimFamilyUse[]` |
| `sheet` | 是 | `{ readonly coverage: number; readonly used: number; readonly instances: number; readonly outside: n…` |
| `issues` | 是 | `readonly Issue<TrimCode>[]` |

### TrimReportOptions

- **类型**: `interface`
- **签名**: `interface TrimReportOptions { channel?; cloneLimit?; replaced?; bytesPerTriangle?; bytesPerTexel? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `channel` | 否 | `'uv0' \| 'uv1'` |
| `cloneLimit` | 否 | `number` |
| `replaced` | 否 | `Readonly<Record<string, number>>` |
| `bytesPerTriangle` | 否 | `number` |
| `bytesPerTexel` | 否 | `number` |

### trimSheet

- **类型**: `function`
- **签名**: `(options: TrimSheetOptions) => Result<TrimSheet, ModelingError>`
- **说明**: Declare a trim sheet: validate the modules, expand their families (scale buckets x variants), merge members with one dedupe key, and place their regions (strips across the width in declaration order, 

### TrimSheet

- **类型**: `interface`
- **签名**: `interface TrimSheet { key; size; padding; block; regions; families; modules; members, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `size` | 是 | `number` |
| `padding` | 是 | `number` |
| `block` | 是 | `number` |
| `regions` | 是 | `Readonly<Record<string, TrimRegion>>` |
| `families` | 是 | `Readonly<Record<string, readonly TrimRegion[]>>` |
| `modules` | 是 | `readonly TrimModule[]` |
| `members` | 是 | `readonly TrimMember[]` |
| `metrics` | 是 | `TrimSheetMetrics` |

### TrimSheetMetrics

- **类型**: `interface`
- **签名**: `interface TrimSheetMetrics { utilization; reserved; fillScale; densitySpread; regions; strips; families; dedupeHits, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `utilization` | 是 | `number` |
| `reserved` | 是 | `number` |
| `fillScale` | 是 | `number` |
| `densitySpread` | 是 | `number` |
| `regions` | 是 | `number` |
| `strips` | 是 | `number` |
| `families` | 是 | `number` |
| `dedupeHits` | 是 | `number` |
| `dedupeMisses` | 是 | `number` |

### TrimSheetOptions

- **类型**: `interface`
- **签名**: `interface TrimSheetOptions { key; size; density; modules; padding?; inset?; block?; fill? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `size` | 是 | `number` |
| `density` | 是 | `number` |
| `modules` | 是 | `readonly TrimModule[]` |
| `padding` | 否 | `UvPadding` |
| `inset` | 否 | `number` |
| `block` | 否 | `number` |
| `fill` | 否 | `boolean \| { readonly grow: number }` |

### TrimSignature

- **类型**: `interface`
- **签名**: `interface TrimSignature { id; params }`
- **说明**: Canonical identity of a module's detail: a generator id and its parameters.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `params` | 是 | `Readonly<Record<string, number \| string \| boolean>>` |

### TrimSource

- **类型**: `type`
- **签名**: `type TrimSource = TrimMeshSource | TrimAnalyticSource | TrimFlatSource`

### TrimSourceContext

- **类型**: `interface`
- **签名**: `interface TrimSourceContext { variant; scale }`
- **说明**: Which family member a source factory builds.

| 成员 | 必填 | 类型 |
|---|---|---|
| `variant` | 是 | `number` |
| `scale` | 是 | `number` |

### TrimTiling

- **类型**: `type`
- **签名**: `type TrimTiling = 'none' | 'u'`
- **说明**: 'none': a cell; 'u': a strip spanning the sheet width that repeats along u (sample with repeat addressing).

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

### TripletList

- **类型**: `class`
- **签名**: `class TripletList { add(), toCsr() }`
- **说明**: Coordinate triplets collected by an assembler before compression.

### TrueTypeFont

- **类型**: `interface`
- **签名**: `interface TrueTypeFont { unitsPerEm; glyphCount; variable; hasVerticalMetrics; ascender; descender; glyphId; glyphInfo, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `unitsPerEm` | 是 | `number` |
| `glyphCount` | 是 | `number` |
| `variable` | 是 | `boolean` |
| `hasVerticalMetrics` | 是 | `boolean` |
| `ascender` | 是 | `number` |
| `descender` | 是 | `number` |
| `glyphId` | 是 | `(codePoint: number) => Result<number, ModelingError>` |
| `glyphInfo` | 是 | `(glyphId: number) => Result<GlyphInfo, ModelingError>` |
| `glyphRings` | 是 | `(glyphId: number, tolerance: number) => Result<readonly (readonly Point2[])[], ModelingError>` |

### TS_BACKEND_IDENTITY

- **类型**: `const`
- **签名**: `"forgeax-modeling-ts@823868a64f88a132"`
- **说明**: Cache identity of the built-in backend, derived from its source (see kernel-digest.ts).

### tsBackend

- **类型**: `const`
- **签名**: `ComputeBackend`
- **说明**: Built-in `boolean` (Rust BSP CSG) and `region` compute backend.

### tsBakeBackend

- **类型**: `const`
- **签名**: `ComputeBackend`
- **说明**: CPU bake compute backend (single-authority Rust WASM execution).

### TsEditMeshStore

- **类型**: `class`
- **签名**: `class TsEditMeshStore { views(), channelViews(), bumpShapeStamp(), addVertex(), removeVertex(), setPosition(), addFace(), removeFace() }`
- **说明**: Pure TypeScript EditMeshStore backing (full TS fallback and differential baseline).

### tsProcessBackend

- **类型**: `const`
- **签名**: `ComputeBackend`
- **说明**: TypeScript baseline of the mesh-processing jobs: `voxel` (narrow-band SDF and Surface Nets) and `remesh` (QEM simplification and isotropic remeshing).

### tsSkinBackend

- **类型**: `const`
- **签名**: `ComputeBackend`
- **说明**: Built-in `skin.bind` compute backend backed directly by the Rust FXEM kernel.

### tsSubdivideBackend

- **类型**: `const`
- **签名**: `ComputeBackend`
- **说明**: Built-in `subdivide` compute backend backed directly by the Rust FXEM kernel.

### tsUvBackend

- **类型**: `const`
- **签名**: `ComputeBackend`
- **说明**: TypeScript baseline of the solve and UV jobs: CG / Jacobi-PCG / CGLS sparse solves, per-seam LSCM or ExpMap unwrap, skyline pack and PatchBuilder-style charting.

### Tuple3

- **类型**: `type`
- **签名**: `type Tuple3 = [number, number, number]`

### TwistOptions

- **类型**: `interface`
- **签名**: `interface TwistOptions { angle }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `angle` | 是 | `number` |

### TYRE_RANGES

- **类型**: `const`
- **签名**: `{ readonly treadFraction: readonly [0.5, 1]; readonly grooves: readonly [0, 6]; readonly grooveDepth: readonly [0.001, 0.02]; readonly grooveWidth: readonly [0.001, 0.025]; readonly shoulderRadius: r…`
- **说明**: Tyre recipe limits; tread and bead dimensions have dependent limits.

### TYRE_SIZE_RANGES

- **类型**: `const`
- **签名**: `{ readonly sectionWidth: readonly [0.05, 0.6]; readonly aspectRatio: readonly [0.1, 1]; readonly rimDiameter: readonly [0.2, 0.8]; readonly loadIndex: readonly [1, 999]; }`
- **说明**: Accepted base magnitudes for an ISO metric tyre designation.

### TyreDimensions

- **类型**: `type`
- **签名**: `type TyreDimensions = Pick<TyreSize, 'sectionWidth' | 'aspectRatio' | 'rimDiameter'>`
- **说明**: A tyre given by its measurements (meters; aspect ratio as a fraction) instead of a code.

### TyreOptions

- **类型**: `interface`
- **签名**: `interface TyreOptions { size; treadWidth?; grooves?; grooveDepth?; grooveWidth?; shoulderRadius?; rimWidth?; segments? }`
- **说明**: Meridional revolved tyre, with its axle on +Y and its contact at -Z.

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `string \| TyreDimensions` |
| `treadWidth` | 否 | `number` |
| `grooves` | 否 | `number` |
| `grooveDepth` | 否 | `number` |
| `grooveWidth` | 否 | `number` |
| `shoulderRadius` | 否 | `number` |
| `rimWidth` | 否 | `number` |
| `segments` | 否 | `number` |

### tyreSize

- **类型**: `function`
- **签名**: `(code: string) => Result<TyreSize, ModelingError>`
- **说明**: Parse an ISO metric tyre code such as `225/45R17` into meters.

### TyreSize

- **类型**: `interface`
- **签名**: `interface TyreSize { sectionWidth; aspectRatio; construction; rimDiameter; sidewall; overallDiameter; circumference; loadIndex?, … (+1) }`
- **说明**: ISO metric tyre measurements, converted to meters.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sectionWidth` | 是 | `number` |
| `aspectRatio` | 是 | `number` |
| `construction` | 是 | `'R' \| 'D' \| 'B'` |
| `rimDiameter` | 是 | `number` |
| `sidewall` | 是 | `number` |
| `overallDiameter` | 是 | `number` |
| `circumference` | 是 | `number` |
| `loadIndex` | 否 | `number` |
| `speedSymbol` | 否 | `string` |

### UnroutableMount

- **类型**: `interface`
- **签名**: `interface UnroutableMount { joint; what; parts }`
- **说明**: A place the hardware could not reach without passing through a part or other hardware.

| 成员 | 必填 | 类型 |
|---|---|---|
| `joint` | 是 | `string` |
| `what` | 是 | `'element' \| 'arm' \| 'standoff'` |
| `parts` | 是 | `readonly string[]` |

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

### UvCheckerOptions

- **类型**: `interface`
- **签名**: `interface UvCheckerOptions { size?; cells? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 否 | `number` |
| `cells` | 否 | `number` |

### uvCheckerTexture

- **类型**: `function`
- **签名**: `(options?: UvCheckerOptions) => Result<TextureAsset, ModelingError>`
- **说明**: UV test texture: `cells` x `cells` checker squares whose light squares are tinted by position (red grows with u, green with v), so mirroring, rotation and stretching are visible.

### UvHeatmapOptions

- **类型**: `interface`
- **签名**: `interface UvHeatmapOptions { metric; size?; limit?; channel? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `metric` | 是 | `'density' \| 'stretch'` |
| `size` | 否 | `number` |
| `limit` | 否 | `number` |
| `channel` | 否 | `CornerChannelName` |

### uvHeatmapTexture

- **类型**: `function`
- **签名**: `(mesh: EditMesh, options: UvHeatmapOptions) => Result<TextureAsset, ModelingError>`
- **说明**: Density or stretch heat map of a UV channel, read from `measureUv` (no second metric pass).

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

### UvMeasurement

- **类型**: `interface`
- **签名**: `interface UvMeasurement { faceIsland; faceStretch; faceDensity; islands; stretchL2; stretchLinf; areaDistortion; texelDensityDispersion, … (+2) }`
- **说明**: Distortion facts of a whole UV channel (islands from equal corner values).

| 成员 | 必填 | 类型 |
|---|---|---|
| `faceIsland` | 是 | `Int32Array` |
| `faceStretch` | 是 | `Float32Array` |
| `faceDensity` | 是 | `Float32Array` |
| `islands` | 是 | `readonly Omit<UvIslandMetrics, 'iterations' \| 'residual'>[]` |
| `stretchL2` | 是 | `number` |
| `stretchLinf` | 是 | `number` |
| `areaDistortion` | 是 | `number` |
| `texelDensityDispersion` | 是 | `number` |
| `flipped` | 是 | `number` |
| `zeroArea` | 是 | `number` |

### uvOverlapPairs

- **类型**: `function`
- **签名**: `(mesh: EditMesh, faces: readonly number[], channel?: CornerChannelName) => [number, number][]`
- **说明**: Pairs of different faces whose `channel` triangles overlap in their interiors (exact 2D predicates, sweep over u).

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

### validateMesh

- **类型**: `function`
- **签名**: `(mesh: EditMesh, tolerance: number, options?: ValidateOptions) => ValidationReport`
- **说明**: Check the half-edge invariants and the geometric facts that the modeling contract relies on.

### ValidateOptions

- **类型**: `interface`
- **签名**: `interface ValidateOptions { strict?; minThickness?; slivers?; shells?; uniqueUv?; contacts?; surfaceQuality?; layout?, … (+8) }`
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
| `shutLines` | 否 | `ShutLineOptions` |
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

### valueNoise

- **类型**: `function`
- **签名**: `(u: number, v: number, period: number, seed?: number) => number`
- **说明**: Tileable value noise with `period` lattice cells per tile, at tile coordinates in [0, 1).

### VertSelector

- **类型**: `type`
- **签名**: `type VertSelector = Selector<'vert'>`

### ViewFrame

- **类型**: `interface`
- **签名**: `interface ViewFrame { right; up; toward }`
- **说明**: Right-handed view frame: `right` and `up` span the drawing plane, `toward` points from the subject to the viewer (`right x up = toward`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `right` | 是 | `Tuple3` |
| `up` | 是 | `Tuple3` |
| `toward` | 是 | `Tuple3` |

### ViewLinesOptions

- **类型**: `interface`
- **签名**: `interface ViewLinesOptions { id; creaseAngle?; sharp?; workLimit? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `creaseAngle` | 否 | `number` |
| `sharp` | 否 | `boolean` |
| `workLimit` | 否 | `number` |

### VISIBILITY_FINDINGS

- **类型**: `const`
- **签名**: `readonly ["detail-seen", "tool-seen", "form-hidden"]`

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

### WasherOptions

- **类型**: `interface`
- **签名**: `interface WasherOptions { size; segments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `MetricSize` |
| `segments` | 否 | `number` |

### WatertightOptions

- **类型**: `interface`
- **签名**: `interface WatertightOptions { open?; radius?; table?; reference? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `open` | 否 | `EdgeSelector` |
| `radius` | 否 | `number` |
| `table` | 否 | `readonly DtsRow[]` |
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

### WebGpuDeviceLike

- **类型**: `value`
- **签名**: `any`

### WebGpuSurfaceAccelerator

- **类型**: `value`
- **签名**: `any`

### WELD_NUT_RANGES

- **类型**: `const`
- **签名**: `{ readonly size: readonly [0.003, 0.024]; readonly acrossFlats: readonly [0.0055, 0.036]; readonly height: readonly [0.001, 0.04]; readonly pilotDiameter: readonly [0.003, 0.035]; readonly pilotHeigh…`
- **说明**: Projection weld-nut size and feature ranges (meters unless noted).

### WeldBeadOptions

- **类型**: `interface`
- **签名**: `interface WeldBeadOptions { width; height?; ripple?; band?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 否 | `number` |
| `ripple` | 否 | `{ readonly pitch: number; readonly depth: number }` |
| `band` | 否 | `number` |
| `material` | 否 | `string` |

### WeldNutOptions

- **类型**: `interface`
- **签名**: `interface WeldNutOptions { size; shape; height?; pilot?; projections?; segments? }`
- **说明**: Options for a hexagonal or square metric projection weld nut.

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `MetricSize` |
| `shape` | 是 | `'hex' \| 'square'` |
| `height` | 否 | `number` |
| `pilot` | 否 | `WeldNutPilot` |
| `projections` | 否 | `number` |
| `segments` | 否 | `number` |

### WeldNutPilot

- **类型**: `interface`
- **签名**: `interface WeldNutPilot { diameter; height }`
- **说明**: Optional locating collar dimensions for a projection weld nut (meters).

| 成员 | 必填 | 类型 |
|---|---|---|
| `diameter` | 是 | `number` |
| `height` | 是 | `number` |

### WHEEL_RIM_RANGES

- **类型**: `const`
- **签名**: `{ readonly diameter: readonly [0.25, 0.8]; readonly width: readonly [0.08, 0.45]; readonly offset: readonly [-0.25, 0.25]; readonly pcd: readonly [0.04, 0.3]; readonly bolts: readonly [3, 8]; readonl…`
- **说明**: Declared rim limits; hole fit and spoke clearance are checked against the hub geometry.

### WheelRimOptions

- **类型**: `interface`
- **签名**: `interface WheelRimOptions { diameter; width; offset; pcd; bolts; boltHole?; centerBore; spokes, … (+5) }`
- **说明**: Wheel barrel about +Y: positive ET and the street/outboard side point toward +Y.

| 成员 | 必填 | 类型 |
|---|---|---|
| `diameter` | 是 | `number` |
| `width` | 是 | `number` |
| `offset` | 是 | `number` |
| `pcd` | 是 | `number` |
| `bolts` | 是 | `number` |
| `boltHole` | 否 | `number` |
| `centerBore` | 是 | `number` |
| `spokes` | 是 | `number` |
| `spokeWidth` | 否 | `number` |
| `hubDiameter` | 否 | `number` |
| `flangeHeight` | 否 | `number` |
| `barrelThickness` | 否 | `number` |
| `segments` | 否 | `number` |

### WorkMeter

- **类型**: `class`
- **签名**: `class WorkMeter { slice(), absorb(), spend() }`
- **说明**: Work budget and cooperative cancellation shared by every backend loop.

### WorleyModeName

- **类型**: `value`
- **签名**: `any`

### Worst

- **类型**: `interface`
- **签名**: `interface Worst { value; t; point }`
- **说明**: Where the largest deviation of one measure occurs: side parameter (normalized) and point.

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `number` |
| `t` | 是 | `number` |
| `point` | 是 | `Tuple3` |

### WovenClothOptions

- **类型**: `interface`
- **签名**: `interface WovenClothOptions { ground; stripe; texture; placement?; key? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ground` | 是 | `readonly [number, number, number]` |
| `stripe` | 是 | `readonly [number, number, number]` |
| `texture` | 是 | `TextureSink` |
| `placement` | 否 | `TexturePlacement` |
| `key` | 否 | `string` |

### ZebraOptions

- **类型**: `interface`
- **签名**: `interface ZebraOptions { eye?; direction?; right; up; width?; orientation?; refine? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `eye` | 否 | `Tuple3` |
| `direction` | 否 | `Tuple3` |
| `right` | 是 | `Tuple3` |
| `up` | 是 | `Tuple3` |
| `width` | 否 | `number` |
| `orientation` | 否 | `number` |
| `refine` | 否 | `number` |

### zebraStripes

- **类型**: `function`
- **签名**: `(field: SurfaceField, surfaces: readonly NurbsSurface[], options: ZebraOptions) => Result<ColoredTriangles, ModelingError>`
- **说明**: Zebra stripes: each point reflects the view ray about its normal, and the reflected direction's angle around the stripe axis picks a stripe of a cylinder of parallel light tubes.
