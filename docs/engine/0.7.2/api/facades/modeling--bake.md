# @forgeax/engine/modeling/bake

> ForgeAX Engine 0.7.2 · Tier: `game` · 143 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/bake';
```

## Exports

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
- **Signature**: `interface BakeCagePlan { diagonal; heightRange; positionBounds; emissiveScale; uvReady; groups; strayParts; maxSteepArea, … (+1) }`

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

### BakeCageStrayPart

- **Kind**: `interface`
- **Signature**: `interface BakeCageStrayPart { gap; faces; bounds }`

| Member | Required | Type |
|---|---|---|
| `gap` | yes | `number` |
| `faces` | yes | `readonly number[]` |
| `bounds` | yes | `BakeBounds` |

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
- **Signature**: `interface BakeCorrespondence { version; backend; resolution; samples; covered; coverage; rayHits; nearest, … (+8) }`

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

- **Kind**: `value`
- **Signature**: `any`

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
- **Signature**: `interface BakeLowpolyResult { base; mesh; assetKey; textures; references; cagePlan; correspondence; validation, … (+3) }`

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

- **Kind**: `value`
- **Signature**: `any`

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
- **Signature**: `interface BakeResult { textures; references; vertexColors; colored?; report; provenance; issues; diagnostics }`

| Member | Required | Type |
|---|---|---|
| `textures` | yes | `Partial<Record<BakeMapKind, TextureAsset>>` |
| `references` | yes | `Partial<Record<BakeMapKind, TextureReference>>` |
| `vertexColors` | yes | `Partial<Record<BakeMapKind, Float32Array>>` |
| `colored` | no | `Uint8Array` |
| `report` | yes | `ComputeJobReport` |
| `provenance` | yes | `BakeProvenance` |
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

### CHANNEL_OPS

- **Kind**: `const`
- **Signature**: `readonly ["copy", "swap", "delete"]`

### composeSurface

- **Kind**: `function`
- **Signature**: `<T>(body: (surface: SurfaceSession) => T) => Result<T, ModelingError>`
- **Summary**: Compose textures from baked maps, masks and material layers.

### coverage

- **Kind**: `function`
- **Signature**: `(input: RegionInput, width: number, height: number, rect: readonly [number, number, number, number], supersample?: number) => Float32Array`
- **Summary**: Coverage in [0, 1] per texel of a region drawn into `rect` = [x0, y0, x1, y1] (region units).

### createBakeCooker

- **Kind**: `function`
- **Signature**: `(options?: { readonly budget?: number; readonly executor?: BakeExecutor; }) => NativeCooker<TextureAsset, BakeCookInput>`
- **Summary**: The `modeling-bake` NativeCooker: decodes a `bakeSources` entry, runs the bake job on the bundled Rust/WASM kernel (one run per distinct base, detail and settings; later maps of the same bake reuse it

### createModelPbrSurface

- **Kind**: `function`
- **Signature**: `(width: number, height: number) => Result<RustPbrSurface, ModelingError>`
- **Summary**: Create a Rust WASM f32 PBR layer stack that compiles down to standard 8-bit game PBR textures (`baseColor` sRGB, `normal` linear, `orm` linear R=AO/G=Roughness/B=Metallic, optional `emissive` sRGB).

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

### DeliveryLayout

- **Kind**: `type`
- **Signature**: `type DeliveryLayout = 'normal' | 'ormh' | 'color' | 'mask'`
- **Summary**: Channel layout of a delivery texture: `normal` keeps tangent-space X and Y (Z is rebuilt by the shader), `ormh` packs occlusion, roughness, metalness and height (glTF order, linear), `color` is a base

### dilateAtlas

- **Kind**: `function`
- **Signature**: `(options: DilateAtlasOptions) => Result<DilateAtlasResult, ModelingError>`
- **Summary**: Dilate 2D atlas `TextureAsset` buffers on CPU via the Rust kernel (`mk_atlas_dilate`).

### DilateAtlasOptions

- **Kind**: `interface`
- **Signature**: `interface DilateAtlasOptions { textures; mask?; owner?; frame?; categorical?; gutter?; wrap?; protectMip?, … (+2) }`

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

### evaluateBakeMaps

- **Kind**: `function`
- **Signature**: `(correspondence: BakeCorrespondence, options: BakeEvalOptions) => Result<BakeResult, ModelingError>`
- **Summary**: Evaluate arbitrary maps (`normal`, `ao`, `curvature`, `edgeWear`, `cavity`, `ormh`, `slots`, etc.) on CPU via the Rust kernel from an existing `BakeCorrespondence` without repeating UV rasterization o

### evaluateBakeMapsWithGpu

- **Kind**: `function`
- **Signature**: `(correspondence: BakeCorrespondence, options: BakeEvalOptions, device: GPUDevice) => Promise<Result<BakeResult, ModelingError>>`
- **Summary**: Evaluate arbitrary maps on WebGPU from an existing `BakeCorrespondence` without rebuilding BVHs, rasterizing base UVs, or re-running primary correspondence rays (when AO is omitted, no BVH buffers are

### exportPbrTextureAssets

- **Kind**: `function`
- **Signature**: `(surface: RustPbrSurface, options?: { readonly heightNormalStrength?: number; readonly mips?: boolean; readonly dispose?: boolean; }) => Result<PbrTextureAssets, ModelingError>`
- **Summary**: Export a `RustPbrSurface` stack directly into `TextureAsset`s packed with canonical `mipChain` filtering (`srgb` albedo/emissive, unit-renormalized `normal`, linear `orm`).

### fractalNoise

- **Kind**: `function`
- **Signature**: `(u: number, v: number, period: number, octaves: number, seed?: number) => number`
- **Summary**: Sum of octaves of value noise, normalized to [0, 1].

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

### GlassOptions

- **Kind**: `interface`
- **Signature**: `interface GlassOptions { tint?; ior?; roughness?; thickness? }`

| Member | Required | Type |
|---|---|---|
| `tint` | no | `readonly [number, number, number]` |
| `ior` | no | `number` |
| `roughness` | no | `number` |
| `thickness` | no | `number` |

### hash2

- **Kind**: `function`
- **Signature**: `(x: number, y: number, seed?: number) => number`
- **Summary**: Hash of an integer lattice point and seed to [0, 1).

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

### MATERIAL_ID_PALETTE

- **Kind**: `const`
- **Signature**: `readonly (readonly [number, number, number])[]`
- **Summary**: Material-id colors in slot order (linear RGB), cycled past the end.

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

### normalFromHeight

- **Kind**: `function`
- **Signature**: `(width: number, height: number, heightAt: (x: number, y: number) => number, strength: number, options?: Pick<TextureOptions, "mips">) => Result<TextureAsset, ModelingError>`
- **Summary**: Tangent-space normal map (glTF convention: +X right, +Y toward increasing v) from a tileable height field in texels; `strength` scales the slope.

### normalTexture

- **Kind**: `function`
- **Signature**: `(width: number, height: number, normalAt: (x: number, y: number) => readonly [number, number, number], options?: Pick<TextureOptions, "mips">) => Result<TextureAsset, ModelingError>`
- **Summary**: Tangent-space normal map from unit normals per texel (each mip level renormalized).

### packFloat32Texture

- **Kind**: `function`
- **Signature**: `(width: number, height: number, values: Float32Array, options?: TextureOptions, content?: "color" | "normal" | "id") => Result<TextureAsset, ModelingError>`
- **Summary**: Fast texture pack directly from flat linear RGBA Float32Array via `@forgeax/modeling-kernel`.

### packTextureWithGpuMips

- **Kind**: `function`
- **Signature**: `(texture: TextureAsset, options: MipChainOptions, device: GPUDevice | WebGpuDeviceLike | undefined) => Promise<Result<TextureAsset, ModelingError>>`
- **Summary**: Pack a `TextureAsset` with a GPU-generated mip chain (single packed RGBA8 buffer).

### paddingTexels

- **Kind**: `function`
- **Signature**: `(padding: UvPadding) => number`
- **Summary**: Padding in texels: `{ mips: k }` is 2^(k+1); NaN when malformed.

### PATCH_UV_MODES

- **Kind**: `const`
- **Signature**: `readonly ["intrinsic", "conformalScaled"]`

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

### PreparedBake

- **Kind**: `interface`
- **Signature**: `interface PreparedBake { params; baker; groups; base; detailSlots; detailTriangles; triangles; hardEdgesCount, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `params` | yes | `BakeJobParams` |
| `baker` | yes | `Baker` |
| `groups` | yes | `readonly GroupBake[]` |
| `base` | yes | `EditMesh` |
| `detailSlots` | yes | `readonly string[]` |
| `detailTriangles` | yes | `number` |
| `triangles` | yes | `BaseTriangles` |
| `hardEdgesCount` | yes | `number` |
| `encoding` | yes | `Encoding` |
| `analytic` | no | `AnalyticRun` |
| `atlas` | no | `{ readonly surface: BakeSurface; readonly islands: Int32Array; readonly charts: Int32Array; readonl…` |

### proceduralMaterials

- **Kind**: `const`
- **Signature**: `{ carPaint: (o: CarPaintOptions) => Result<StandardMaterialOptions, ModelingError>; carbonFiber: (o: CarbonFiberOptions) => Result<StandardMaterialOptions, ModelingError>; metal: (o: MetalOptions) =>…`
- **Summary**: Procedural surface recipes; textures stay deterministic TypeScript output.

### resolveBakeCages

- **Kind**: `function`
- **Signature**: `(options: BakeCageOptions) => Result<BakeCagePlan, ModelingError>`
- **Summary**: Preflight cage distances, direction fields, stray floating parts, and steep-wall fractions per bake group before running UV rasterization or raycasting.

### Rgba

- **Kind**: `type`
- **Signature**: `type Rgba = readonly [number, number, number, number]`
- **Summary**: Linear RGBA in [0, 1].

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

### StandardMaterialOptions

- **Kind**: `type`
- **Signature**: `type StandardMaterialOptions = Extract< Parameters<typeof Materials.standard>[0], { readonly baseColor: unknown } >`
- **Summary**: Procedural materials (design 13, F1 S6): options for the Engine's `Materials.standard` with every texture generated here, so a Pack ships no image files.

### StandardPbrTextureSet

- **Kind**: `value`
- **Signature**: `any`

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

### SurfaceBlendModeName

- **Kind**: `value`
- **Signature**: `any`

### SurfaceImage

- **Kind**: `class`
- **Signature**: `class SurfaceImage { derive(), requireChannels(), requireSize(), range(), remap(), invert(), resize(), blur() }`
- **Summary**: One float image of a surface composition: a mask, a baked map or a generated pattern.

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

### tsBakeBackend

- **Kind**: `const`
- **Signature**: `ComputeBackend`
- **Summary**: CPU bake compute backend (single-authority Rust WASM execution).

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

### valueNoise

- **Kind**: `function`
- **Signature**: `(u: number, v: number, period: number, seed?: number) => number`
- **Summary**: Tileable value noise with `period` lattice cells per tile, at tile coordinates in [0, 1).

### WebGpuDeviceLike

- **Kind**: `value`
- **Signature**: `any`

### WebGpuSurfaceAccelerator

- **Kind**: `value`
- **Signature**: `any`

### WorkMeter

- **Kind**: `class`
- **Signature**: `class WorkMeter { slice(), absorb(), spend() }`
- **Summary**: Work budget and cooperative cancellation shared by every backend loop.

### WorleyModeName

- **Kind**: `value`
- **Signature**: `any`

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
