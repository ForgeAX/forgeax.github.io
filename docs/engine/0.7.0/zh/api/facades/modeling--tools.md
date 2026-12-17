# @forgeax/engine/modeling/tools

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 130 个导出

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/tools';
```

## 导出符号

### accept

- **类型**: `function`
- **签名**: `(contract: readonly ContractEntry[], results: readonly GateResult[], build: string) => ModelAcceptReport`

### ACCEPT_LEVELS

- **类型**: `const`
- **签名**: `readonly ["L0", "L1", "L2", "L3", "L4"]`
- **说明**: Design levels in order of increasing detail (design-methodology).

### AcceptCode

- **类型**: `type`
- **签名**: `type AcceptCode = 'gate-failed' | 'gate-unmeasured' | 'gate-stale' | 'level-blocked'`

### AcceptLevel

- **类型**: `type`
- **签名**: `type AcceptLevel = (typeof ACCEPT_LEVELS)[number]`

### AnalyticSurface

- **类型**: `interface`
- **签名**: `interface AnalyticSurface { sdf; normal; convex }`
- **说明**: An analytic closed surface: signed distance (negative inside) and its unit normal.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sdf` | 是 | `(p: V3) => number` |
| `normal` | 是 | `(p: V3) => V3` |
| `convex` | 是 | `boolean` |

### BAKE_COMPARE_VIEWS

- **类型**: `const`
- **签名**: `readonly [{ readonly name: "front"; readonly yaw: 0; readonly pitch: 0; }, { readonly name: "three-quarter"; readonly yaw: 35; readonly pitch: 25; }, { readonly name: "top"; readonly yaw: 0; readonly…`
- **说明**: The camera matrix of `--compare`: front, three-quarter, top-down and grazing.

### BakeCompareView

- **类型**: `interface`
- **签名**: `interface BakeCompareView { view; high; low }`
- **说明**: `model.render` arguments of one compare view (evidence only: the low side renders without maps).

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `{ readonly name: string; readonly yaw: number; readonly pitch: number }` |
| `high` | 是 | `{ readonly checkpoint?: string; readonly source: string; readonly session: number; readonly values:…` |
| `low` | 是 | `{ readonly checkpoint?: string; readonly source: string; readonly session: number; readonly values:…` |

### BakeMapStats

- **类型**: `interface`
- **签名**: `interface BakeMapStats { covered; mean; min; max }`
- **说明**: Statistics of one map over every atlas texel, gutter included (channel 0..3 means, 0..1); `covered` counts those texels.

| 成员 | 必填 | 类型 |
|---|---|---|
| `covered` | 是 | `number` |
| `mean` | 是 | `readonly number[]` |
| `min` | 是 | `readonly number[]` |
| `max` | 是 | `readonly number[]` |

### BakeSide

- **类型**: `interface`
- **签名**: `interface BakeSide { session; checkpoint?; output? }`
- **说明**: One baked side: the captured session and the output it exported.

| 成员 | 必填 | 类型 |
|---|---|---|
| `session` | 是 | `number` |
| `checkpoint` | 否 | `string` |
| `output` | 否 | `string` |

### bakeWorkers

- **类型**: `function`
- **签名**: `(options: BakeWorkersOptions) => BakeExecutor`
- **说明**: Worker-thread executor of `bakeMapsParallel` (U38, Node only; the bake twin of `runCapture`'s capture Worker): `workers` threads each prepare the bake once and take tile rows from a shared queue, one 

### BakeWorkersOptions

- **类型**: `interface`
- **签名**: `interface BakeWorkersOptions { workers; timeoutMs?; maxHeapMb? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `workers` | 是 | `number` |
| `timeoutMs` | 否 | `number` |
| `maxHeapMb` | 否 | `number` |

### CAPTURE_HEAP_ARG

- **类型**: `const`
- **签名**: `{ readonly type: "integer"; readonly minimum: 256; readonly maximum: 16384; readonly description: "Capture Worker heap limit in MiB (default: a quarter of admitted system memory, 1024-8192); raise it…`
- **说明**: `--heap-mb`: per-call capture Worker heap; composers spread it like `timeoutMs`.

### CAPTURE_HEAP_LIMIT_MB

- **类型**: `const`
- **签名**: `16384`

### CAPTURE_TIMEOUT_ARG

- **类型**: `const`
- **签名**: `{ readonly type: "integer"; readonly minimum: 1000; readonly maximum: 600000; readonly description: "Upper bound in milliseconds for each Pack rebuild of this call (default 60000); raise it for large…`
- **说明**: `--timeout-ms`: per-call capture budget; composers such as DevKit's `model.render` spread it.

### CAPTURE_TIMEOUT_LIMIT_MS

- **类型**: `const`
- **签名**: `600000`
- **说明**: Largest per-call capture budget a caller may ask for.

### CaptureFailure

- **类型**: `interface`
- **签名**: `interface CaptureFailure { code; expected; hint; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `unknown` |

### CaptureReport

- **类型**: `interface`
- **签名**: `interface CaptureReport { timing; build; sessions; session?; selected?; overlays?; history?; render?, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `timing` | 是 | `CaptureTiming` |
| `build` | 是 | `{ readonly ok: boolean; readonly outputs: readonly string[]; readonly error?: CaptureFailure; }` |
| `sessions` | 是 | `readonly SessionSummary[]` |
| `session` | 否 | `number` |
| `selected` | 否 | `SelectionReport` |
| `overlays` | 否 | `readonly OverlayPayload[]` |
| `history` | 否 | `readonly SessionHistory[]` |
| `render` | 否 | `RenderPayload` |
| `replay` | 否 | `ReplayPayload` |
| `materials` | 否 | `PackMaterials` |
| `state` | 否 | `StatePayload` |
| `rigs` | 否 | `readonly RigSummary[]` |
| `pose` | 否 | `PoseReport` |
| `scan` | 否 | `ScanPayload` |
| `synthesis` | 否 | `SynthesisPayload` |
| `verified` | 否 | `VerifyPayload` |

### captureRequest

- **类型**: `function`
- **签名**: `(projectRoot: string, args: Readonly<Record<string, unknown>>) => CaptureRequest | { readonly ok: false; readonly error: CaptureFailure; }`
- **说明**: Validate the shared `source`/`values`/`session`/`checkpoint`/`selector` arguments and confine `source` to the project.

### CaptureRequest

- **类型**: `interface`
- **签名**: `interface CaptureRequest { sourcePath; timeoutMs?; heapMb?; values?; timingRuns?; session?; checkpoint?; step?, … (+16) }`
- **说明**: One capture request executed by the modeling capture Worker.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `timeoutMs` | 否 | `number` |
| `heapMb` | 否 | `number` |
| `values` | 否 | `Readonly<Record<string, unknown>>` |
| `timingRuns` | 否 | `{ readonly local?: Readonly<Record<string, unknown>> }` |
| `session` | 否 | `number` |
| `checkpoint` | 否 | `string` |
| `step` | 否 | `number` |
| `replay` | 否 | `readonly number[] \| 'all'` |
| `selector` | 否 | `string` |
| `xray` | 否 | `string` |
| `explode` | 否 | `ExplodeOptions` |
| `section` | 否 | `SectionRequest` |
| `validate` | 否 | `Omit<ValidateOptions, 'watertight'> & { readonly watertight?: \| true \| (Omit<WatertightOptions, 'op…` |
| `overlays` | 否 | `readonly OverlayKind[]` |
| `overlayBounds` | 否 | `readonly number[]` |
| `history` | 否 | `boolean` |
| `render` | 否 | `boolean` |
| `snapshot` | 否 | `boolean` |
| `pose` | 否 | `PoseRequest` |
| `scan` | 否 | `ScanRequest` |
| `synthesize` | 否 | `{ readonly pick: FacePick; readonly maxAtoms?: number }` |
| `verify` | 否 | `VerifyRequest` |
| `highlight` | 否 | `boolean` |

### CheckpointSummary

- **类型**: `interface`
- **签名**: `interface CheckpointSummary { name; opIndex; faces; vertices; source? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `opIndex` | 是 | `number` |
| `faces` | 是 | `number` |
| `vertices` | 是 | `number` |
| `source` | 否 | `SourceSite` |

### colorImage

- **类型**: `function`
- **签名**: `(width: number, height: number, rgba: Uint8Array) => ColorImage`
- **说明**: RGBA8 pixels (a render readback, a PNG) to a ColorImage; alpha is dropped.

### ColorImage

- **类型**: `interface`
- **签名**: `interface ColorImage { width; height; rgb }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `rgb` | 是 | `Float32Array` |

### CompareCode

- **类型**: `type`
- **签名**: `type CompareCode = | 'mask-unreliable' | 'silhouette-mismatch' | 'scale-mismatch' | 'palette-mismatch' | 'hue-zone-mismatch' | 'signal-below-bound' | 'fidelity-below-target'`

### compareImages

- **类型**: `function`
- **签名**: `(reference: { readonly image: ColorImage; readonly alpha?: Uint8Array; }, render: { readonly image: ColorImage; readonly alpha?: Uint8Array; }, options?: CompareOptions) => CompareResult`
- **说明**: Compare a render with a reference image; both are PNG-decoded, any sizes.

### CompareOptions

- **类型**: `interface`
- **签名**: `interface CompareOptions { size?; target?; minIoU?; maxScaleDelta?; band? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 否 | `number` |
| `target` | 否 | `number` |
| `minIoU` | 否 | `number` |
| `maxScaleDelta` | 否 | `number` |
| `band` | 否 | `readonly [number, number]` |

### CompareResult

- **类型**: `interface`
- **签名**: `interface CompareResult { report; sheet; heatmap }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `report` | 是 | `ModelCompareReport` |
| `sheet` | 是 | `Uint8Array` |
| `heatmap` | 是 | `Uint8Array` |

### CompareVerdict

- **类型**: `type`
- **签名**: `type CompareVerdict = 'pass' | 'reject' | 'low-confidence' | 'unverifiable'`

### confineToRoot

- **类型**: `function`
- **签名**: `(projectRoot: string, path: string) => string | undefined`
- **说明**: Resolve `path` against `projectRoot` and return its absolute form only when the lexical path and its symlink-resolved location (through the deepest existing ancestor) both stay inside the root.

### ContractEntry

- **类型**: `interface`
- **签名**: `interface ContractEntry { level; part; gates }`
- **说明**: One part of one level and the gates it must clear (for example `silhouette`, `validate`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `AcceptLevel` |
| `part` | 是 | `string` |
| `gates` | 是 | `readonly string[]` |

### converge

- **类型**: `function`
- **签名**: `(history: readonly ConvergeEntry[], options?: ConvergeOptions) => ModelConvergeReport`

### ConvergeAction

- **类型**: `type`
- **签名**: `type ConvergeAction = | 'continue-iterating' | 'refine-code' | 'refine-spec' | 'request-input' | 'accept'`

### ConvergeCode

- **类型**: `type`
- **签名**: `type ConvergeCode = | 'hard-gate' | 'pending-review' | 'repeated-defect' | 'oscillation' | 'plateau' | 'ceiling'`

### ConvergeEntry

- **类型**: `interface`
- **签名**: `interface ConvergeEntry { fidelity; defectTags; reverted; hardGateFailures?; verdict? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fidelity` | 是 | `number` |
| `defectTags` | 是 | `readonly string[]` |
| `reverted` | 是 | `boolean` |
| `hardGateFailures` | 否 | `readonly string[]` |
| `verdict` | 否 | `string` |

### ConvergeOptions

- **类型**: `interface`
- **签名**: `interface ConvergeOptions { target?; maxIter?; minDelta? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 否 | `number` |
| `maxIter` | 否 | `number` |
| `minDelta` | 否 | `number` |

### ConvergeRule

- **类型**: `type`
- **签名**: `type ConvergeRule = | 'empty' | 'hard-gate' | 'pending-review' | 'success' | 'repeated-defect' | 'oscillation' | 'plateau' | 'ceiling' | 'improving'`

### createModelingTools

- **类型**: `function`
- **签名**: `(options: ModelingToolOptions) => readonly ToolContribution[]`
- **说明**: ToolRuntime contributions for modeling inspection.

### defaultCaptureHeapMb

- **类型**: `function`
- **签名**: `() => number`
- **说明**: Default capture Worker heap: a quarter of admitted system memory, clamped to 1-8 GiB.

### deltaE2000

- **类型**: `function`
- **签名**: `(p: Lab, q: Lab) => number`
- **说明**: CIEDE2000 color difference (kL = kC = kH = 1).

### DiffRenderArgs

- **类型**: `interface`
- **签名**: `interface DiffRenderArgs { source; values; session; checkpoint?; frame }`
- **说明**: `model.render` arguments that draw one side inside the shared frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |
| `session` | 是 | `number` |
| `checkpoint` | 否 | `string` |
| `frame` | 是 | `readonly number[]` |

### DiffSide

- **类型**: `interface`
- **签名**: `interface DiffSide { source; values; session; checkpoint?; output?; build }`
- **说明**: One compared side: the request that selected it and what its build produced.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |
| `session` | 是 | `number` |
| `checkpoint` | 否 | `string` |
| `output` | 否 | `string` |
| `build` | 是 | `CaptureReport['build']` |

### EncodedKtx2

- **类型**: `interface`
- **签名**: `interface EncodedKtx2 { texture; keys; report }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `TextureAsset` |
| `keys` | 是 | `{ readonly source: string; readonly encode: string }` |
| `report` | 是 | `{ readonly layout: DeliveryLayout; readonly policy: string; readonly levels: number; readonly bytes…` |

### encodeKey

- **类型**: `function`
- **签名**: `(sourceKey: string, chain: Pick<MipChain, "policy" | "colorSpace" | "width" | "height">, alphaCutoff: number | undefined, rdo: number | undefined) => string`
- **说明**: The encode key: source key + mip policy + the chain facts the source bytes do not carry (output color space, extent, mask cutoff) + Basis parameters + encoder digest.

### encodeKtx2

- **类型**: `function`
- **签名**: `(texture: TextureAsset, options: EncodeKtx2Options) => Promise<Result<EncodedKtx2, ModelingError>>`
- **说明**: Encode a texture's delivery mip chain to KTX2 (UASTC, zstd, offline levels).

### EncodeKtx2Options

- **类型**: `interface`
- **签名**: `interface EncodeKtx2Options { layout; roughnessFromNormal?; rdo?; alphaCutoff?; sourceKey? }`
- **说明**: KTX2 delivery encoding of procedural and baked textures: the kernel builds the mip chain in float (`mipChain`: renormalized normals, Toksvig roughness), and Basis UASTC encodes every level as given, w

| 成员 | 必填 | 类型 |
|---|---|---|
| `layout` | 是 | `DeliveryLayout` |
| `roughnessFromNormal` | 否 | `TextureAsset` |
| `rdo` | 否 | `number` |
| `alphaCutoff` | 否 | `number` |
| `sourceKey` | 否 | `string` |

### evaluateTurntable

- **类型**: `function`
- **签名**: `(captures: readonly TurntableCapture[], options?: TurntableOptions) => ModelTurntableReport`

### Feature

- **类型**: `interface`
- **签名**: `interface Feature { id; tier; roi; minimumScore?; concave?; mask? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `tier` | 是 | `FeatureTier` |
| `roi` | 是 | `readonly [number, number, number, number]` |
| `minimumScore` | 否 | `number` |
| `concave` | 否 | `boolean` |
| `mask` | 否 | `Uint8Array` |

### FeatureScore

- **类型**: `interface`
- **签名**: `interface FeatureScore { id; tier; minimumScore; status; score?; pass; patches; referencePixels, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `tier` | 是 | `FeatureTier` |
| `minimumScore` | 是 | `number` |
| `status` | 是 | `'scored' \| MicroscopeCode` |
| `score` | 否 | `number` |
| `pass` | 是 | `boolean` |
| `patches` | 是 | `number` |
| `referencePixels` | 是 | `number` |
| `worst` | 否 | `PatchScore` |
| `shift` | 否 | `readonly [number, number]` |

### FeatureTier

- **类型**: `type`
- **签名**: `type FeatureTier = 'critical' | 'important' | 'detail'`

### flip

- **类型**: `function`
- **签名**: `(reference: ColorImage, test: ColorImage, options?: FlipOptions) => FlipResult`
- **说明**: LDR FLIP between a reference and a test image of the same size.

### FLIP_DEFAULT_PPD

- **类型**: `const`
- **签名**: `number`
- **说明**: 0.7 m * (3840 px / 0.7 m) * pi / 180.

### FlipOptions

- **类型**: `interface`
- **签名**: `interface FlipOptions { ppd? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ppd` | 否 | `number` |

### FlipResult

- **类型**: `interface`
- **签名**: `interface FlipResult { mean; p95; map }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mean` | 是 | `number` |
| `p95` | 是 | `number` |
| `map` | 是 | `Float32Array` |

### GateResult

- **类型**: `interface`
- **签名**: `interface GateResult { level; part; gate; pass; build; evidence? }`
- **说明**: One measured gate: what ran, whether it held, and the build hash it ran against.

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `AcceptLevel` |
| `part` | 是 | `string` |
| `gate` | 是 | `string` |
| `pass` | 是 | `boolean` |
| `build` | 是 | `string` |
| `evidence` | 否 | `string` |

### GateRow

- **类型**: `interface`
- **签名**: `interface GateRow { gate; status; evidence? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gate` | 是 | `string` |
| `status` | 是 | `GateStatus` |
| `evidence` | 否 | `string` |

### GateStatus

- **类型**: `type`
- **签名**: `type GateStatus = 'pass' | 'fail' | 'unmeasured' | 'stale'`

### GOLDEN_SURFACES

- **类型**: `const`
- **签名**: `Readonly<Record<GoldenShape, AnalyticSurface>>`
- **说明**: Analytic surfaces of the golden shapes (dimensions match `goldenCase`).

### GoldenAo

- **类型**: `interface`
- **签名**: `interface GoldenAo { bias; distance; attenuation? }`
- **说明**: The bake's AO cone and reach (degrees, meters) and its occluder attenuation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bias` | 是 | `number` |
| `distance` | 是 | `number` |
| `attenuation` | 否 | `'linear' \| 'none'` |

### goldenCase

- **类型**: `function`
- **签名**: `(shape: GoldenShape, uv?: number) => GoldenCase`
- **说明**: The low/high pair of a golden shape; `uv` is the base's `uv.auto` resolution.

### GoldenCase

- **类型**: `interface`
- **签名**: `interface GoldenCase { shape; base; detail; surface; normals }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shape` | 是 | `GoldenShape` |
| `base` | 是 | `Model` |
| `detail` | 是 | `Model` |
| `surface` | 是 | `AnalyticSurface` |
| `normals` | 是 | `NormalMode` |

### goldenReport

- **类型**: `function`
- **签名**: `(golden: GoldenCase, bake: BakeResult, settings: GoldenSettings, thresholds?: GoldenThresholds) => GoldenReport`
- **说明**: Measure a bake of `golden.base` from `golden.detail` against the analytic truth.

### GoldenReport

- **类型**: `interface`
- **签名**: `interface GoldenReport { pass; shape; texels; normal?; ao?; issues }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `shape` | 是 | `GoldenShape` |
| `texels` | 是 | `number` |
| `normal` | 否 | `{ readonly p50: number; readonly p95: number; readonly p99: number; readonly max: number; }` |
| `ao` | 否 | `{ readonly mae: number; readonly max: number }` |
| `issues` | 是 | `readonly Issue<ValidationCode>[]` |

### GoldenSettings

- **类型**: `interface`
- **签名**: `interface GoldenSettings { resolution; distance; ao? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `number` |
| `distance` | 是 | `number` |
| `ao` | 否 | `GoldenAo` |

### GoldenShape

- **类型**: `type`
- **签名**: `type GoldenShape = 'sphere' | 'cylinder' | 'bevelledBox' | 'torus'`

### GoldenThresholds

- **类型**: `interface`
- **签名**: `interface GoldenThresholds { p95?; p99?; aoMae? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `p95` | 否 | `number` |
| `p99` | 否 | `number` |
| `aoMae` | 否 | `number` |

### heatmapPng

- **类型**: `function`
- **签名**: `(map: ArrayLike<number>, width: number, height: number, max: number, mask?: PixelMask) => Uint8Array`
- **说明**: A per-pixel error map as an RGBA8 PNG heatmap: 0 dark blue to `max` dark red; masked-out pixels gray.

### HIGHLIGHT_SLOT

- **类型**: `const`
- **签名**: `"highlight"`
- **说明**: Material slot that `render` assigns to the selected faces.

### HistoryStep

- **类型**: `interface`
- **签名**: `interface HistoryStep { opIndex; op; label?; args; status; roles; faces; vertices, … (+5) }`
- **说明**: One recorded operation of a captured session, in call order.

| 成员 | 必填 | 类型 |
|---|---|---|
| `opIndex` | 是 | `number` |
| `op` | 是 | `string` |
| `label` | 否 | `string` |
| `args` | 是 | `unknown` |
| `status` | 是 | `string` |
| `roles` | 是 | `Readonly<Record<string, number>>` |
| `faces` | 是 | `number` |
| `vertices` | 是 | `number` |
| `durationMs` | 是 | `number` |
| `source` | 否 | `SourceSite` |
| `diagnostics` | 否 | `readonly unknown[]` |
| `repair` | 否 | `RepairReport` |
| `error` | 否 | `CaptureFailure` |

### imageDeltaE

- **类型**: `function`
- **签名**: `(reference: ColorImage, test: ColorImage, mask?: PixelMask) => { readonly mean: number; readonly p95: number; readonly map: Float32Array; }`
- **说明**: Per-pixel CIEDE2000 between two images: mean and p95 over the image or `mask`, and the map.

### initModelingKernel

- **类型**: `function`
- **签名**: `() => Result<void, ModelingError>`
- **说明**: Load the modeling kernel payload into this Node process, once.

### Lab

- **类型**: `type`
- **签名**: `type Lab = readonly [number, number, number]`

### LevelRow

- **类型**: `interface`
- **签名**: `interface LevelRow { level; status; blockedBy?; pass; parts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `AcceptLevel` |
| `status` | 是 | `LevelStatus` |
| `blockedBy` | 否 | `AcceptLevel` |
| `pass` | 是 | `boolean` |
| `parts` | 是 | `readonly PartRow[]` |

### LevelStatus

- **类型**: `type`
- **签名**: `type LevelStatus = 'pass' | 'fail' | 'unmeasured'`

### meshJobWorkers

- **类型**: `function`
- **签名**: `(options?: MeshJobWorkersOptions) => MeshJobExecutor`
- **说明**: Worker-thread executor of `createMeshJobCooker` (Node only): up to `maxJobs` Workers each build one rig or assets job at a time, importing the job's `module` and returning the outputs `buildMeshJobSet

### MeshJobWorkersOptions

- **类型**: `interface`
- **签名**: `interface MeshJobWorkersOptions { maxJobs?; minFreeGb?; defaultPeakGb?; maxHeapMb?; jobTimeoutMs?; maxQueue?; moduleRoots?; cacheWaitMs?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxJobs` | 否 | `number` |
| `minFreeGb` | 否 | `number` |
| `defaultPeakGb` | 否 | `number` |
| `maxHeapMb` | 否 | `number` |
| `jobTimeoutMs` | 否 | `number` |
| `maxQueue` | 否 | `number` |
| `moduleRoots` | 否 | `readonly string[]` |
| `cacheWaitMs` | 否 | `number` |
| `memAvailable` | 否 | `() => number` |
| `log` | 否 | `(message: string) => void` |

### MicroscopeCode

- **类型**: `type`
- **签名**: `type MicroscopeCode = | 'mask-unreliable' | 'feature-below-minimum' | 'insufficient-reference-resolution' | 'no-reference-signal'`

### MODEL_ACCEPT_REPORT

- **类型**: `const`
- **签名**: `"forgeax.model.accept/1"`
- **说明**: Version tag of the `model.accept` report.

### MODEL_BAKE_REPORT

- **类型**: `const`
- **签名**: `"forgeax.model.bake/1"`
- **说明**: Version tag of the `model.bake` report.

### MODEL_COMPARE_REPORT

- **类型**: `const`
- **签名**: `"forgeax.model.compare/1"`
- **说明**: Version tag of the `model.compare` report.

### MODEL_CONVERGE_REPORT

- **类型**: `const`
- **签名**: `"forgeax.model.converge/1"`
- **说明**: Version tag of the `model.converge` report.

### MODEL_DIFF_REPORT

- **类型**: `const`
- **签名**: `"forgeax.model.diff/1"`
- **说明**: Version tag of the `model.diff` report.

### MODEL_MICROSCOPE_REPORT

- **类型**: `const`
- **签名**: `"forgeax.model.microscope/1"`
- **说明**: Version tag of the `model.microscope` report.

### MODEL_SYNTHESIZE_REPORT

- **类型**: `const`
- **签名**: `"forgeax.model.synthesize/1"`
- **说明**: Version tag of the `model.synthesize` report.

### MODEL_TURNTABLE_REPORT

- **类型**: `const`
- **签名**: `"forgeax.model.turntable/1"`
- **说明**: Version tag of the `model.turntable` report.

### MODEL_VALIDATE_REPORT

- **类型**: `const`
- **签名**: `"forgeax.model.validate/2"`
- **说明**: Version tag of the `model.validate` report.

### MODEL_VALIDATE_REPORT_SCHEMA

- **类型**: `const`
- **签名**: `ToolJsonSchema`
- **说明**: JSON schema of {@link ModelValidateReport} in the ToolRuntime schema vocabulary.

### ModelAcceptReport

- **类型**: `interface`
- **签名**: `interface ModelAcceptReport { schema; environment; build; pass; reached?; levels; issues }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof MODEL_ACCEPT_REPORT` |
| `environment` | 是 | `ToolEnvironment` |
| `build` | 是 | `string` |
| `pass` | 是 | `boolean` |
| `reached` | 否 | `AcceptLevel` |
| `levels` | 是 | `readonly LevelRow[]` |
| `issues` | 是 | `readonly Issue<AcceptCode>[]` |

### ModelBakeReport

- **类型**: `interface`
- **签名**: `interface ModelBakeReport { schema; environment; pass; base; detail; settings; metrics; maps, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof MODEL_BAKE_REPORT` |
| `environment` | 是 | `ToolEnvironment` |
| `pass` | 是 | `boolean` |
| `base` | 是 | `BakeSide` |
| `detail` | 是 | `BakeSide` |
| `settings` | 是 | `Readonly<Record<string, unknown>>` |
| `metrics` | 是 | `Readonly<Record<string, unknown>>` |
| `maps` | 是 | `Readonly<Partial<Record<BakeMapKind, BakeMapStats>>>` |
| `issues` | 是 | `readonly Issue<ValidationCode>[]` |
| `artifacts` | 是 | `readonly string[]` |
| `compare` | 否 | `readonly BakeCompareView[]` |

### ModelCompareReport

- **类型**: `interface`
- **签名**: `interface ModelCompareReport { schema; environment; pass; verdict; issues; hard; signals?; fidelity?, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof MODEL_COMPARE_REPORT` |
| `environment` | 是 | `ToolEnvironment` |
| `pass` | 是 | `boolean` |
| `verdict` | 是 | `CompareVerdict` |
| `issues` | 是 | `readonly Issue<CompareCode>[]` |
| `hard` | 是 | `{ readonly silhouetteIoU?: number; readonly scaleDelta?: number; readonly paletteDeltaE?: number; r…` |
| `signals` | 否 | `Readonly<Record<SignalName, Signal>>` |
| `fidelity` | 否 | `number` |
| `spread` | 否 | `number` |
| `weights` | 是 | `Readonly<Record<SignalName, number>>` |
| `hueZones` | 否 | `readonly HueZone[]` |
| `hueZoneBound` | 是 | `number` |
| `hueZoneGate` | 是 | `number` |
| `interior` | 否 | `InteriorDifference` |
| `deltaE` | 否 | `{ readonly mean: number; readonly p95: number }` |
| `thresholds` | 是 | `{ readonly size: number; readonly target: number; readonly minIoU: number; readonly maxScaleDelta: …` |
| `artifacts` | 否 | `readonly string[]` |

### ModelConvergeReport

- **类型**: `interface`
- **签名**: `interface ModelConvergeReport { schema; environment; stop; action; rule; reason; iterations; fidelity?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof MODEL_CONVERGE_REPORT` |
| `environment` | 是 | `ToolEnvironment` |
| `stop` | 是 | `boolean` |
| `action` | 是 | `ConvergeAction` |
| `rule` | 是 | `ConvergeRule` |
| `reason` | 是 | `string` |
| `iterations` | 是 | `number` |
| `fidelity` | 否 | `number` |
| `best` | 否 | `number` |
| `issues` | 是 | `readonly Issue<ConvergeCode>[]` |
| `thresholds` | 是 | `{ readonly target: number; readonly maxIter: number; readonly minDelta: number; }` |

### ModelDiffReport

- **类型**: `interface`
- **签名**: `interface ModelDiffReport { schema; environment; a; b; diff; render }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof MODEL_DIFF_REPORT` |
| `environment` | 是 | `ToolEnvironment` |
| `a` | 是 | `DiffSide` |
| `b` | 是 | `DiffSide` |
| `diff` | 是 | `MeshDiff` |
| `render` | 是 | `{ readonly frame: readonly number[]; readonly a: DiffRenderArgs; readonly b: DiffRenderArgs; }` |

### MODELING_OPERATION_IDS

- **类型**: `const`
- **签名**: `readonly ["model.inspect", "model.select", "model.validate", "model.overlay", "model.history", "model.diff", "model.pose", "model.interference", "model.synthesize", "model.bake", "model.compare", "mo…`
- **说明**: Operations exposed by the modeling tools; CLI paths and MCP names derive from these ids.

### ModelingToolOptions

- **类型**: `interface`
- **签名**: `interface ModelingToolOptions { projectRoot; timeoutMs? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `projectRoot` | 是 | `string` |
| `timeoutMs` | 否 | `number` |

### ModelMicroscopeReport

- **类型**: `interface`
- **签名**: `interface ModelMicroscopeReport { schema; environment; pass; issues; features; weights; size; maxShift }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof MODEL_MICROSCOPE_REPORT` |
| `environment` | 是 | `ToolEnvironment` |
| `pass` | 是 | `boolean` |
| `issues` | 是 | `readonly Issue<MicroscopeCode>[]` |
| `features` | 是 | `readonly FeatureScore[]` |
| `weights` | 是 | `typeof PATCH_WEIGHTS` |
| `size` | 是 | `number` |
| `maxShift` | 是 | `number` |

### ModelSynthesizeReport

- **类型**: `interface`
- **签名**: `interface ModelSynthesizeReport { schema; environment; source; values; session; checkpoint?; step?; pickedIds, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof MODEL_SYNTHESIZE_REPORT` |
| `environment` | 是 | `ToolEnvironment` |
| `source` | 是 | `string` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |
| `session` | 是 | `number` |
| `checkpoint` | 否 | `string` |
| `step` | 否 | `number` |
| `pickedIds` | 是 | `readonly number[]` |
| `stability` | 是 | `SelectorStability` |
| `checks` | 是 | `readonly StabilityCheck[]` |
| `parameters` | 是 | `readonly ParameterRange[]` |
| `highlight` | 是 | `OverlayPayload` |

### ModelTurntableReport

- **类型**: `interface`
- **签名**: `interface ModelTurntableReport { schema; environment; pass; issues; views; required; thresholds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof MODEL_TURNTABLE_REPORT` |
| `environment` | 是 | `ToolEnvironment` |
| `pass` | 是 | `boolean` |
| `issues` | 是 | `readonly Issue<TurntableCode>[]` |
| `views` | 是 | `readonly ViewFacts[]` |
| `required` | 是 | `readonly number[]` |
| `thresholds` | 是 | `{ readonly tolerance: number; readonly minAreaRatio: number; readonly allowHoles: boolean; }` |

### ModelValidateReport

- **类型**: `interface`
- **签名**: `interface ModelValidateReport { schema; environment; source; values; status; build; sessions }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof MODEL_VALIDATE_REPORT` |
| `environment` | 是 | `ToolEnvironment` |
| `source` | 是 | `string` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |
| `status` | 是 | `ValidateStatus` |
| `build` | 是 | `CaptureReport['build']` |
| `sessions` | 是 | `readonly { readonly index: number; readonly output?: string; readonly status: ValidateStatus; reado…` |

### moduleDigest

- **类型**: `function`
- **签名**: `(entry: string) => string`
- **说明**: Digest (first 16 hex digits of sha256) of a job module and the relative-import closure it reads: the value for `MeshJob.fingerprint`, so editing a helper module the build imports misses the DDC.

### OverlayPayload

- **类型**: `interface`
- **签名**: `interface OverlayPayload { kind; topology; positions; colors; legend }`
- **说明**: JSON transport of a preview overlay mesh (see engine.preview.display.set `overlays`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `OverlayKind \| 'selection'` |
| `topology` | 是 | `'triangle-list' \| 'line-list'` |
| `positions` | 是 | `readonly number[]` |
| `colors` | 是 | `readonly number[]` |
| `legend` | 是 | `readonly { readonly label: string; readonly color: readonly number[]; readonly faces: number; }[]` |

### ParameterRange

- **类型**: `interface`
- **签名**: `interface ParameterRange { name; type; value; minimum; maximum }`
- **说明**: A declared Pack parameter with a numeric range: the stability check rebuilds at both ends.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `string` |
| `value` | 是 | `number` |
| `minimum` | 是 | `number` |
| `maximum` | 是 | `number` |

### PartRow

- **类型**: `interface`
- **签名**: `interface PartRow { part; pass; gates }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `part` | 是 | `string` |
| `pass` | 是 | `boolean` |
| `gates` | 是 | `readonly GateRow[]` |

### PixelMask

- **类型**: `type`
- **签名**: `type PixelMask = Uint8Array`
- **说明**: A per-pixel selection (1 = in), rows top to bottom.

### POSE_ARGS

- **类型**: `const`
- **签名**: `{ readonly rig: { readonly type: "integer"; readonly minimum: 0; readonly description: "Captured rig() index; default is the only rig, else the one whose finish() produced an output"; }; readonly u: …`
- **说明**: `--rig`, `--u`, `--pose`, `--limits`: pose a captured rig.

### readPng

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => { image: ColorImage; alpha: Uint8Array; }`
- **说明**: Decode a PNG (Engine image decoder) to a ColorImage and its alpha.

### relativeSources

- **类型**: `function`
- **签名**: `<T>(value: T, projectRoot: string) => T`
- **说明**: Rewrite every `source.path` / `path` of a SourceSite inside the project to a project-relative path.

### RenderPayload

- **类型**: `interface`
- **签名**: `interface RenderPayload { session; checkpoint?; mesh; faces; triangles; gpuVertices; bounds; uvProjected, … (+4) }`
- **说明**: A renderable export of one session state (structured-clone transport, so typed arrays survive).

| 成员 | 必填 | 类型 |
|---|---|---|
| `session` | 是 | `number` |
| `checkpoint` | 否 | `string` |
| `mesh` | 是 | `MeshAsset` |
| `faces` | 是 | `number` |
| `triangles` | 是 | `number` |
| `gpuVertices` | 是 | `number` |
| `bounds` | 是 | `readonly [number, number, number, number, number, number]` |
| `uvProjected` | 是 | `boolean` |
| `drawing` | 是 | `{ readonly drawings: readonly ResolvedDrawing[]; readonly contours: readonly Contour[]; readonly su…` |
| `explode` | 否 | `{ readonly by: string; readonly parts: readonly ExplodedPart[] }` |
| `section` | 否 | `{ readonly point: readonly number[]; readonly normal: readonly number[]; readonly cap: readonly num…` |
| `xray` | 否 | `{ readonly selector: string; readonly faces: number }` |

### REPLAY_LIMIT

- **类型**: `const`
- **签名**: `64`

### ReplayPayload

- **类型**: `interface`
- **签名**: `interface ReplayPayload { session; operations; frames; stepsTruncated }`
- **说明**: Step replay of one session: each frame is the state right after its operation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `session` | 是 | `number` |
| `operations` | 是 | `number` |
| `frames` | 是 | `readonly (RenderPayload & { readonly opIndex: number; readonly op: string; readonly label?: string;…` |
| `stepsTruncated` | 是 | `boolean` |

### runCapture

- **类型**: `function`
- **签名**: `(request: CaptureRequest, fallbackMs?: number) => Promise<CaptureResponse>`
- **说明**: Run one capture in a dedicated Worker so Pack code never executes in the tool process.

### scoreFeatures

- **类型**: `function`
- **签名**: `(reference: { readonly image: ColorImage; readonly alpha?: Uint8Array; }, render: { readonly image: ColorImage; readonly alpha?: Uint8Array; }, features: readonly Feature[], options?: { readonly size…`

### SectionRequest

- **类型**: `interface`
- **签名**: `interface SectionRequest { point; normal; spacing?; angle? }`
- **说明**: A section view: cut at the plane, keep the side opposite `normal`, cap and hatch the cut.

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 是 | `readonly [number, number, number]` |
| `normal` | 是 | `readonly [number, number, number]` |
| `spacing` | 否 | `number` |
| `angle` | 否 | `number` |

### SelectionReport

- **类型**: `interface`
- **签名**: `interface SelectionReport { session; checkpoint?; selector; domain; count; ids; bounds?; highlight? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `session` | 是 | `number` |
| `checkpoint` | 否 | `string` |
| `selector` | 是 | `string` |
| `domain` | 是 | `string` |
| `count` | 是 | `number` |
| `ids` | 是 | `readonly number[]` |
| `bounds` | 否 | `readonly [number, number, number, number, number, number]` |
| `highlight` | 否 | `OverlayPayload` |

### SelectorStability

- **类型**: `type`
- **签名**: `type SelectorStability = 'stable' | 'unstable' | 'unchecked'`
- **说明**: `stable`: every rebuild at a ranged parameter's minimum and maximum verified J = 1; `unstable`: a verified rebuild missed (J < 1), or the result is not exact or is the positional `near` fallback; `unc

### SessionHistory

- **类型**: `interface`
- **签名**: `interface SessionHistory { index; output?; steps; stepsTruncated; checkpoints }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `index` | 是 | `number` |
| `output` | 否 | `string` |
| `steps` | 是 | `readonly HistoryStep[]` |
| `stepsTruncated` | 是 | `boolean` |
| `checkpoints` | 是 | `readonly CheckpointSummary[]` |

### SessionSummary

- **类型**: `interface`
- **签名**: `interface SessionSummary { index; output?; faces; edges; vertices; tags; labels; materials, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `index` | 是 | `number` |
| `output` | 否 | `string` |
| `faces` | 是 | `number` |
| `edges` | 是 | `number` |
| `vertices` | 是 | `number` |
| `tags` | 是 | `readonly string[]` |
| `labels` | 是 | `readonly { readonly label: string; readonly roles: Readonly<Record<string, number>>; }[]` |
| `materials` | 是 | `readonly string[]` |
| `checkpoints` | 是 | `readonly CheckpointSummary[]` |
| `operations` | 是 | `number` |
| `poisoned` | 否 | `CaptureFailure & { readonly source?: SourceSite }` |
| `validation` | 否 | `SessionValidation` |

### shimmer

- **类型**: `function`
- **签名**: `(frames: readonly ColorImage[], mask?: PixelMask) => { readonly meanTemporalStd: number; readonly map: Float32Array; }`
- **说明**: Temporal shimmer proxy (BK-V6): frames rendered at sub-pixel camera offsets of a still view; the per-pixel standard deviation of luma (0..1) across them, averaged over `mask`.

### srgbToLab

- **类型**: `function`
- **签名**: `(r: number, g: number, b: number) => Lab`
- **说明**: sRGB-encoded RGB in [0, 1] to CIELAB (D65 white, the sRGB primaries).

### ssim

- **类型**: `function`
- **签名**: `(reference: ColorImage, test: ColorImage, mask?: PixelMask) => { readonly mean: number; readonly map: Float32Array; }`
- **说明**: SSIM on luma: Gaussian window sigma 1.5 (11 taps), K1 = 0.01, K2 = 0.03, dynamic range 1.

### StabilityCheck

- **类型**: `interface`
- **签名**: `interface StabilityCheck { parameter; value; jaccard; expected; matched; lost; error? }`
- **说明**: One rebuild of the stability check: a ranged parameter at one end of its range.

| 成员 | 必填 | 类型 |
|---|---|---|
| `parameter` | 是 | `string` |
| `value` | 是 | `number` |
| `jaccard` | 是 | `number` |
| `expected` | 是 | `number` |
| `matched` | 是 | `number` |
| `lost` | 是 | `number` |
| `error` | 否 | `CaptureFailure` |

### StatePayload

- **类型**: `interface`
- **签名**: `interface StatePayload { session; checkpoint?; snapshot }`
- **说明**: FXEM snapshot of the target session state (structured-clone transport).

| 成员 | 必填 | 类型 |
|---|---|---|
| `session` | 是 | `number` |
| `checkpoint` | 否 | `string` |
| `snapshot` | 是 | `Uint8Array` |

### STEP_ARG

- **类型**: `const`
- **签名**: `{ readonly type: "integer"; readonly minimum: 0; readonly description: "State right after this operation (opIndex from model.history); excludes checkpoint"; }`
- **说明**: `--step`: the state right after one operation, for tools that read a session state.

### SynthesisPayload

- **类型**: `interface`
- **签名**: `interface SynthesisPayload { session; checkpoint?; step?; picked; synthesis; highlight; reference; faces, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `session` | 是 | `number` |
| `checkpoint` | 否 | `string` |
| `step` | 否 | `number` |
| `picked` | 是 | `readonly number[]` |
| `synthesis` | 是 | `SelectorSynthesis` |
| `highlight` | 是 | `OverlayPayload` |
| `reference` | 是 | `Uint8Array` |
| `faces` | 是 | `readonly number[]` |
| `parameters` | 是 | `readonly ParameterRange[]` |

### TurntableCapture

- **类型**: `interface`
- **签名**: `interface TurntableCapture { azimuth; image; alpha? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `azimuth` | 是 | `number` |
| `image` | 是 | `ColorImage` |
| `alpha` | 否 | `Uint8Array` |

### TurntableCode

- **类型**: `type`
- **签名**: `type TurntableCode = | 'mask-unreliable' | 'azimuth-missing' | 'silhouette-collapse' | 'through-hole'`

### TurntableOptions

- **类型**: `interface`
- **签名**: `interface TurntableOptions { required?; tolerance?; minAreaRatio?; allowHoles? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `required` | 否 | `readonly number[]` |
| `tolerance` | 否 | `number` |
| `minAreaRatio` | 否 | `number` |
| `allowHoles` | 否 | `boolean` |

### validateReport

- **类型**: `function`
- **签名**: `(capture: CaptureReport, source: string, values: Readonly<Record<string, unknown>>) => ModelValidateReport`

### ValidateStatus

- **类型**: `type`
- **签名**: `type ValidateStatus = 'pass' | 'warn' | 'fail'`

### ValidationFinding

- **类型**: `interface`
- **签名**: `interface ValidationFinding { code; severity; certainty; location; detail }`
- **说明**: One validation finding located on geometry and, through its creating label, on source.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `severity` | 是 | `'error' \| 'warn' \| 'info'` |
| `certainty` | 是 | `'confirmed' \| 'candidate'` |
| `location` | 是 | `{ readonly faces?: readonly number[]; readonly vertices?: readonly number[]; readonly point?: reado…` |
| `detail` | 是 | `unknown` |

### VerifyPayload

- **类型**: `interface`
- **签名**: `interface VerifyPayload { session; expected; matched; common; lost; jaccard }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `session` | 是 | `number` |
| `expected` | 是 | `number` |
| `matched` | 是 | `number` |
| `common` | 是 | `number` |
| `lost` | 是 | `number` |
| `jaccard` | 是 | `number` |

### VerifyRequest

- **类型**: `interface`
- **签名**: `interface VerifyRequest { selector; reference; faces }`
- **说明**: A synthesized selector checked on another build (stability check).

| 成员 | 必填 | 类型 |
|---|---|---|
| `selector` | 是 | `string` |
| `reference` | 是 | `Uint8Array` |
| `faces` | 是 | `readonly number[]` |

### XRAY_SLOT

- **类型**: `const`
- **签名**: `"xray"`
- **说明**: Material slot of the faces a render shows see-through (`xray`).
