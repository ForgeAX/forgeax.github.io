# @forgeax/engine/modeling/bake

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 143 个导出

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/bake';
```

## 导出符号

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
- **签名**: `interface BakeCagePlan { diagonal; heightRange; positionBounds; emissiveScale; uvReady; groups; strayParts; maxSteepArea, … (+1) }`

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

### BakeCageStrayPart

- **类型**: `interface`
- **签名**: `interface BakeCageStrayPart { gap; faces; bounds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gap` | 是 | `number` |
| `faces` | 是 | `readonly number[]` |
| `bounds` | 是 | `BakeBounds` |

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
- **签名**: `interface BakeCorrespondence { version; backend; resolution; samples; covered; coverage; rayHits; nearest, … (+8) }`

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

- **类型**: `value`
- **签名**: `any`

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
- **签名**: `interface BakeLowpolyResult { base; mesh; assetKey; textures; references; cagePlan; correspondence; validation, … (+3) }`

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

- **类型**: `value`
- **签名**: `any`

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
- **签名**: `interface BakeResult { textures; references; vertexColors; colored?; report; provenance; issues; diagnostics }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textures` | 是 | `Partial<Record<BakeMapKind, TextureAsset>>` |
| `references` | 是 | `Partial<Record<BakeMapKind, TextureReference>>` |
| `vertexColors` | 是 | `Partial<Record<BakeMapKind, Float32Array>>` |
| `colored` | 否 | `Uint8Array` |
| `report` | 是 | `ComputeJobReport` |
| `provenance` | 是 | `BakeProvenance` |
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

### CHANNEL_OPS

- **类型**: `const`
- **签名**: `readonly ["copy", "swap", "delete"]`

### composeSurface

- **类型**: `function`
- **签名**: `<T>(body: (surface: SurfaceSession) => T) => Result<T, ModelingError>`
- **说明**: Compose textures from baked maps, masks and material layers.

### coverage

- **类型**: `function`
- **签名**: `(input: RegionInput, width: number, height: number, rect: readonly [number, number, number, number], supersample?: number) => Float32Array`
- **说明**: Coverage in [0, 1] per texel of a region drawn into `rect` = [x0, y0, x1, y1] (region units).

### createBakeCooker

- **类型**: `function`
- **签名**: `(options?: { readonly budget?: number; readonly executor?: BakeExecutor; }) => NativeCooker<TextureAsset, BakeCookInput>`
- **说明**: The `modeling-bake` NativeCooker: decodes a `bakeSources` entry, runs the bake job on the bundled Rust/WASM kernel (one run per distinct base, detail and settings; later maps of the same bake reuse it

### createModelPbrSurface

- **类型**: `function`
- **签名**: `(width: number, height: number) => Result<RustPbrSurface, ModelingError>`
- **说明**: Create a Rust WASM f32 PBR layer stack that compiles down to standard 8-bit game PBR textures (`baseColor` sRGB, `normal` linear, `orm` linear R=AO/G=Roughness/B=Metallic, optional `emissive` sRGB).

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

### DeliveryLayout

- **类型**: `type`
- **签名**: `type DeliveryLayout = 'normal' | 'ormh' | 'color' | 'mask'`
- **说明**: Channel layout of a delivery texture: `normal` keeps tangent-space X and Y (Z is rebuilt by the shader), `ormh` packs occlusion, roughness, metalness and height (glTF order, linear), `color` is a base

### dilateAtlas

- **类型**: `function`
- **签名**: `(options: DilateAtlasOptions) => Result<DilateAtlasResult, ModelingError>`
- **说明**: Dilate 2D atlas `TextureAsset` buffers on CPU via the Rust kernel (`mk_atlas_dilate`).

### DilateAtlasOptions

- **类型**: `interface`
- **签名**: `interface DilateAtlasOptions { textures; mask?; owner?; frame?; categorical?; gutter?; wrap?; protectMip?, … (+2) }`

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

### evaluateBakeMaps

- **类型**: `function`
- **签名**: `(correspondence: BakeCorrespondence, options: BakeEvalOptions) => Result<BakeResult, ModelingError>`
- **说明**: Evaluate arbitrary maps (`normal`, `ao`, `curvature`, `edgeWear`, `cavity`, `ormh`, `slots`, etc.) on CPU via the Rust kernel from an existing `BakeCorrespondence` without repeating UV rasterization o

### evaluateBakeMapsWithGpu

- **类型**: `function`
- **签名**: `(correspondence: BakeCorrespondence, options: BakeEvalOptions, device: GPUDevice) => Promise<Result<BakeResult, ModelingError>>`
- **说明**: Evaluate arbitrary maps on WebGPU from an existing `BakeCorrespondence` without rebuilding BVHs, rasterizing base UVs, or re-running primary correspondence rays (when AO is omitted, no BVH buffers are

### exportPbrTextureAssets

- **类型**: `function`
- **签名**: `(surface: RustPbrSurface, options?: { readonly heightNormalStrength?: number; readonly mips?: boolean; readonly dispose?: boolean; }) => Result<PbrTextureAssets, ModelingError>`
- **说明**: Export a `RustPbrSurface` stack directly into `TextureAsset`s packed with canonical `mipChain` filtering (`srgb` albedo/emissive, unit-renormalized `normal`, linear `orm`).

### fractalNoise

- **类型**: `function`
- **签名**: `(u: number, v: number, period: number, octaves: number, seed?: number) => number`
- **说明**: Sum of octaves of value noise, normalized to [0, 1].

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

### GlassOptions

- **类型**: `interface`
- **签名**: `interface GlassOptions { tint?; ior?; roughness?; thickness? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tint` | 否 | `readonly [number, number, number]` |
| `ior` | 否 | `number` |
| `roughness` | 否 | `number` |
| `thickness` | 否 | `number` |

### hash2

- **类型**: `function`
- **签名**: `(x: number, y: number, seed?: number) => number`
- **说明**: Hash of an integer lattice point and seed to [0, 1).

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

### MATERIAL_ID_PALETTE

- **类型**: `const`
- **签名**: `readonly (readonly [number, number, number])[]`
- **说明**: Material-id colors in slot order (linear RGB), cycled past the end.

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

### normalFromHeight

- **类型**: `function`
- **签名**: `(width: number, height: number, heightAt: (x: number, y: number) => number, strength: number, options?: Pick<TextureOptions, "mips">) => Result<TextureAsset, ModelingError>`
- **说明**: Tangent-space normal map (glTF convention: +X right, +Y toward increasing v) from a tileable height field in texels; `strength` scales the slope.

### normalTexture

- **类型**: `function`
- **签名**: `(width: number, height: number, normalAt: (x: number, y: number) => readonly [number, number, number], options?: Pick<TextureOptions, "mips">) => Result<TextureAsset, ModelingError>`
- **说明**: Tangent-space normal map from unit normals per texel (each mip level renormalized).

### packFloat32Texture

- **类型**: `function`
- **签名**: `(width: number, height: number, values: Float32Array, options?: TextureOptions, content?: "color" | "normal" | "id") => Result<TextureAsset, ModelingError>`
- **说明**: Fast texture pack directly from flat linear RGBA Float32Array via `@forgeax/modeling-kernel`.

### packTextureWithGpuMips

- **类型**: `function`
- **签名**: `(texture: TextureAsset, options: MipChainOptions, device: GPUDevice | WebGpuDeviceLike | undefined) => Promise<Result<TextureAsset, ModelingError>>`
- **说明**: Pack a `TextureAsset` with a GPU-generated mip chain (single packed RGBA8 buffer).

### paddingTexels

- **类型**: `function`
- **签名**: `(padding: UvPadding) => number`
- **说明**: Padding in texels: `{ mips: k }` is 2^(k+1); NaN when malformed.

### PATCH_UV_MODES

- **类型**: `const`
- **签名**: `readonly ["intrinsic", "conformalScaled"]`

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

### PreparedBake

- **类型**: `interface`
- **签名**: `interface PreparedBake { params; baker; groups; base; detailSlots; detailTriangles; triangles; hardEdgesCount, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `params` | 是 | `BakeJobParams` |
| `baker` | 是 | `Baker` |
| `groups` | 是 | `readonly GroupBake[]` |
| `base` | 是 | `EditMesh` |
| `detailSlots` | 是 | `readonly string[]` |
| `detailTriangles` | 是 | `number` |
| `triangles` | 是 | `BaseTriangles` |
| `hardEdgesCount` | 是 | `number` |
| `encoding` | 是 | `Encoding` |
| `analytic` | 否 | `AnalyticRun` |
| `atlas` | 否 | `{ readonly surface: BakeSurface; readonly islands: Int32Array; readonly charts: Int32Array; readonl…` |

### proceduralMaterials

- **类型**: `const`
- **签名**: `{ carPaint: (o: CarPaintOptions) => Result<StandardMaterialOptions, ModelingError>; carbonFiber: (o: CarbonFiberOptions) => Result<StandardMaterialOptions, ModelingError>; metal: (o: MetalOptions) =>…`
- **说明**: Procedural surface recipes; textures stay deterministic TypeScript output.

### resolveBakeCages

- **类型**: `function`
- **签名**: `(options: BakeCageOptions) => Result<BakeCagePlan, ModelingError>`
- **说明**: Preflight cage distances, direction fields, stray floating parts, and steep-wall fractions per bake group before running UV rasterization or raycasting.

### Rgba

- **类型**: `type`
- **签名**: `type Rgba = readonly [number, number, number, number]`
- **说明**: Linear RGBA in [0, 1].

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

### StandardMaterialOptions

- **类型**: `type`
- **签名**: `type StandardMaterialOptions = Extract< Parameters<typeof Materials.standard>[0], { readonly baseColor: unknown } >`
- **说明**: Procedural materials (design 13, F1 S6): options for the Engine's `Materials.standard` with every texture generated here, so a Pack ships no image files.

### StandardPbrTextureSet

- **类型**: `value`
- **签名**: `any`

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

### SurfaceBlendModeName

- **类型**: `value`
- **签名**: `any`

### SurfaceImage

- **类型**: `class`
- **签名**: `class SurfaceImage { derive(), requireChannels(), requireSize(), range(), remap(), invert(), resize(), blur() }`
- **说明**: One float image of a surface composition: a mask, a baked map or a generated pattern.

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

### tsBakeBackend

- **类型**: `const`
- **签名**: `ComputeBackend`
- **说明**: CPU bake compute backend (single-authority Rust WASM execution).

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

### valueNoise

- **类型**: `function`
- **签名**: `(u: number, v: number, period: number, seed?: number) => number`
- **说明**: Tileable value noise with `period` lattice cells per tile, at tile coordinates in [0, 1).

### WebGpuDeviceLike

- **类型**: `value`
- **签名**: `any`

### WebGpuSurfaceAccelerator

- **类型**: `value`
- **签名**: `any`

### WorkMeter

- **类型**: `class`
- **签名**: `class WorkMeter { slice(), absorb(), spend() }`
- **说明**: Work budget and cooperative cancellation shared by every backend loop.

### WorleyModeName

- **类型**: `value`
- **签名**: `any`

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
