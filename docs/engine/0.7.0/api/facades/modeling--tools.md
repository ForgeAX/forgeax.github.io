# @forgeax/engine/modeling/tools

> ForgeAX Engine 0.7.0 · Tier: `game` · 130 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/tools';
```

## Exports

### accept

- **Kind**: `function`
- **Signature**: `(contract: readonly ContractEntry[], results: readonly GateResult[], build: string) => ModelAcceptReport`

### ACCEPT_LEVELS

- **Kind**: `const`
- **Signature**: `readonly ["L0", "L1", "L2", "L3", "L4"]`
- **Summary**: Design levels in order of increasing detail (design-methodology).

### AcceptCode

- **Kind**: `type`
- **Signature**: `type AcceptCode = 'gate-failed' | 'gate-unmeasured' | 'gate-stale' | 'level-blocked'`

### AcceptLevel

- **Kind**: `type`
- **Signature**: `type AcceptLevel = (typeof ACCEPT_LEVELS)[number]`

### AnalyticSurface

- **Kind**: `interface`
- **Signature**: `interface AnalyticSurface { sdf; normal; convex }`
- **Summary**: An analytic closed surface: signed distance (negative inside) and its unit normal.

| Member | Required | Type |
|---|---|---|
| `sdf` | yes | `(p: V3) => number` |
| `normal` | yes | `(p: V3) => V3` |
| `convex` | yes | `boolean` |

### BAKE_COMPARE_VIEWS

- **Kind**: `const`
- **Signature**: `readonly [{ readonly name: "front"; readonly yaw: 0; readonly pitch: 0; }, { readonly name: "three-quarter"; readonly yaw: 35; readonly pitch: 25; }, { readonly name: "top"; readonly yaw: 0; readonly…`
- **Summary**: The camera matrix of `--compare`: front, three-quarter, top-down and grazing.

### BakeCompareView

- **Kind**: `interface`
- **Signature**: `interface BakeCompareView { view; high; low }`
- **Summary**: `model.render` arguments of one compare view (evidence only: the low side renders without maps).

| Member | Required | Type |
|---|---|---|
| `view` | yes | `{ readonly name: string; readonly yaw: number; readonly pitch: number }` |
| `high` | yes | `{ readonly checkpoint?: string; readonly source: string; readonly session: number; readonly values:…` |
| `low` | yes | `{ readonly checkpoint?: string; readonly source: string; readonly session: number; readonly values:…` |

### BakeMapStats

- **Kind**: `interface`
- **Signature**: `interface BakeMapStats { covered; mean; min; max }`
- **Summary**: Statistics of one map over every atlas texel, gutter included (channel 0..3 means, 0..1); `covered` counts those texels.

| Member | Required | Type |
|---|---|---|
| `covered` | yes | `number` |
| `mean` | yes | `readonly number[]` |
| `min` | yes | `readonly number[]` |
| `max` | yes | `readonly number[]` |

### BakeSide

- **Kind**: `interface`
- **Signature**: `interface BakeSide { session; checkpoint?; output? }`
- **Summary**: One baked side: the captured session and the output it exported.

| Member | Required | Type |
|---|---|---|
| `session` | yes | `number` |
| `checkpoint` | no | `string` |
| `output` | no | `string` |

### bakeWorkers

- **Kind**: `function`
- **Signature**: `(options: BakeWorkersOptions) => BakeExecutor`
- **Summary**: Worker-thread executor of `bakeMapsParallel` (U38, Node only; the bake twin of `runCapture`'s capture Worker): `workers` threads each prepare the bake once and take tile rows from a shared queue, one 

### BakeWorkersOptions

- **Kind**: `interface`
- **Signature**: `interface BakeWorkersOptions { workers; timeoutMs?; maxHeapMb? }`

| Member | Required | Type |
|---|---|---|
| `workers` | yes | `number` |
| `timeoutMs` | no | `number` |
| `maxHeapMb` | no | `number` |

### CAPTURE_HEAP_ARG

- **Kind**: `const`
- **Signature**: `{ readonly type: "integer"; readonly minimum: 256; readonly maximum: 16384; readonly description: "Capture Worker heap limit in MiB (default: a quarter of admitted system memory, 1024-8192); raise it…`
- **Summary**: `--heap-mb`: per-call capture Worker heap; composers spread it like `timeoutMs`.

### CAPTURE_HEAP_LIMIT_MB

- **Kind**: `const`
- **Signature**: `16384`

### CAPTURE_TIMEOUT_ARG

- **Kind**: `const`
- **Signature**: `{ readonly type: "integer"; readonly minimum: 1000; readonly maximum: 600000; readonly description: "Upper bound in milliseconds for each Pack rebuild of this call (default 60000); raise it for large…`
- **Summary**: `--timeout-ms`: per-call capture budget; composers such as DevKit's `model.render` spread it.

### CAPTURE_TIMEOUT_LIMIT_MS

- **Kind**: `const`
- **Signature**: `600000`
- **Summary**: Largest per-call capture budget a caller may ask for.

### CaptureFailure

- **Kind**: `interface`
- **Signature**: `interface CaptureFailure { code; expected; hint; detail? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | no | `unknown` |

### CaptureReport

- **Kind**: `interface`
- **Signature**: `interface CaptureReport { timing; build; sessions; session?; selected?; overlays?; history?; render?, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `timing` | yes | `CaptureTiming` |
| `build` | yes | `{ readonly ok: boolean; readonly outputs: readonly string[]; readonly error?: CaptureFailure; }` |
| `sessions` | yes | `readonly SessionSummary[]` |
| `session` | no | `number` |
| `selected` | no | `SelectionReport` |
| `overlays` | no | `readonly OverlayPayload[]` |
| `history` | no | `readonly SessionHistory[]` |
| `render` | no | `RenderPayload` |
| `replay` | no | `ReplayPayload` |
| `materials` | no | `PackMaterials` |
| `state` | no | `StatePayload` |
| `rigs` | no | `readonly RigSummary[]` |
| `pose` | no | `PoseReport` |
| `scan` | no | `ScanPayload` |
| `synthesis` | no | `SynthesisPayload` |
| `verified` | no | `VerifyPayload` |

### captureRequest

- **Kind**: `function`
- **Signature**: `(projectRoot: string, args: Readonly<Record<string, unknown>>) => CaptureRequest | { readonly ok: false; readonly error: CaptureFailure; }`
- **Summary**: Validate the shared `source`/`values`/`session`/`checkpoint`/`selector` arguments and confine `source` to the project.

### CaptureRequest

- **Kind**: `interface`
- **Signature**: `interface CaptureRequest { sourcePath; timeoutMs?; heapMb?; values?; timingRuns?; session?; checkpoint?; step?, … (+16) }`
- **Summary**: One capture request executed by the modeling capture Worker.

| Member | Required | Type |
|---|---|---|
| `sourcePath` | yes | `string` |
| `timeoutMs` | no | `number` |
| `heapMb` | no | `number` |
| `values` | no | `Readonly<Record<string, unknown>>` |
| `timingRuns` | no | `{ readonly local?: Readonly<Record<string, unknown>> }` |
| `session` | no | `number` |
| `checkpoint` | no | `string` |
| `step` | no | `number` |
| `replay` | no | `readonly number[] \| 'all'` |
| `selector` | no | `string` |
| `xray` | no | `string` |
| `explode` | no | `ExplodeOptions` |
| `section` | no | `SectionRequest` |
| `validate` | no | `Omit<ValidateOptions, 'watertight'> & { readonly watertight?: \| true \| (Omit<WatertightOptions, 'op…` |
| `overlays` | no | `readonly OverlayKind[]` |
| `overlayBounds` | no | `readonly number[]` |
| `history` | no | `boolean` |
| `render` | no | `boolean` |
| `snapshot` | no | `boolean` |
| `pose` | no | `PoseRequest` |
| `scan` | no | `ScanRequest` |
| `synthesize` | no | `{ readonly pick: FacePick; readonly maxAtoms?: number }` |
| `verify` | no | `VerifyRequest` |
| `highlight` | no | `boolean` |

### CheckpointSummary

- **Kind**: `interface`
- **Signature**: `interface CheckpointSummary { name; opIndex; faces; vertices; source? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `opIndex` | yes | `number` |
| `faces` | yes | `number` |
| `vertices` | yes | `number` |
| `source` | no | `SourceSite` |

### colorImage

- **Kind**: `function`
- **Signature**: `(width: number, height: number, rgba: Uint8Array) => ColorImage`
- **Summary**: RGBA8 pixels (a render readback, a PNG) to a ColorImage; alpha is dropped.

### ColorImage

- **Kind**: `interface`
- **Signature**: `interface ColorImage { width; height; rgb }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `rgb` | yes | `Float32Array` |

### CompareCode

- **Kind**: `type`
- **Signature**: `type CompareCode = | 'mask-unreliable' | 'silhouette-mismatch' | 'scale-mismatch' | 'palette-mismatch' | 'hue-zone-mismatch' | 'signal-below-bound' | 'fidelity-below-target'`

### compareImages

- **Kind**: `function`
- **Signature**: `(reference: { readonly image: ColorImage; readonly alpha?: Uint8Array; }, render: { readonly image: ColorImage; readonly alpha?: Uint8Array; }, options?: CompareOptions) => CompareResult`
- **Summary**: Compare a render with a reference image; both are PNG-decoded, any sizes.

### CompareOptions

- **Kind**: `interface`
- **Signature**: `interface CompareOptions { size?; target?; minIoU?; maxScaleDelta?; band? }`

| Member | Required | Type |
|---|---|---|
| `size` | no | `number` |
| `target` | no | `number` |
| `minIoU` | no | `number` |
| `maxScaleDelta` | no | `number` |
| `band` | no | `readonly [number, number]` |

### CompareResult

- **Kind**: `interface`
- **Signature**: `interface CompareResult { report; sheet; heatmap }`

| Member | Required | Type |
|---|---|---|
| `report` | yes | `ModelCompareReport` |
| `sheet` | yes | `Uint8Array` |
| `heatmap` | yes | `Uint8Array` |

### CompareVerdict

- **Kind**: `type`
- **Signature**: `type CompareVerdict = 'pass' | 'reject' | 'low-confidence' | 'unverifiable'`

### confineToRoot

- **Kind**: `function`
- **Signature**: `(projectRoot: string, path: string) => string | undefined`
- **Summary**: Resolve `path` against `projectRoot` and return its absolute form only when the lexical path and its symlink-resolved location (through the deepest existing ancestor) both stay inside the root.

### ContractEntry

- **Kind**: `interface`
- **Signature**: `interface ContractEntry { level; part; gates }`
- **Summary**: One part of one level and the gates it must clear (for example `silhouette`, `validate`).

| Member | Required | Type |
|---|---|---|
| `level` | yes | `AcceptLevel` |
| `part` | yes | `string` |
| `gates` | yes | `readonly string[]` |

### converge

- **Kind**: `function`
- **Signature**: `(history: readonly ConvergeEntry[], options?: ConvergeOptions) => ModelConvergeReport`

### ConvergeAction

- **Kind**: `type`
- **Signature**: `type ConvergeAction = | 'continue-iterating' | 'refine-code' | 'refine-spec' | 'request-input' | 'accept'`

### ConvergeCode

- **Kind**: `type`
- **Signature**: `type ConvergeCode = | 'hard-gate' | 'pending-review' | 'repeated-defect' | 'oscillation' | 'plateau' | 'ceiling'`

### ConvergeEntry

- **Kind**: `interface`
- **Signature**: `interface ConvergeEntry { fidelity; defectTags; reverted; hardGateFailures?; verdict? }`

| Member | Required | Type |
|---|---|---|
| `fidelity` | yes | `number` |
| `defectTags` | yes | `readonly string[]` |
| `reverted` | yes | `boolean` |
| `hardGateFailures` | no | `readonly string[]` |
| `verdict` | no | `string` |

### ConvergeOptions

- **Kind**: `interface`
- **Signature**: `interface ConvergeOptions { target?; maxIter?; minDelta? }`

| Member | Required | Type |
|---|---|---|
| `target` | no | `number` |
| `maxIter` | no | `number` |
| `minDelta` | no | `number` |

### ConvergeRule

- **Kind**: `type`
- **Signature**: `type ConvergeRule = | 'empty' | 'hard-gate' | 'pending-review' | 'success' | 'repeated-defect' | 'oscillation' | 'plateau' | 'ceiling' | 'improving'`

### createModelingTools

- **Kind**: `function`
- **Signature**: `(options: ModelingToolOptions) => readonly ToolContribution[]`
- **Summary**: ToolRuntime contributions for modeling inspection.

### defaultCaptureHeapMb

- **Kind**: `function`
- **Signature**: `() => number`
- **Summary**: Default capture Worker heap: a quarter of admitted system memory, clamped to 1-8 GiB.

### deltaE2000

- **Kind**: `function`
- **Signature**: `(p: Lab, q: Lab) => number`
- **Summary**: CIEDE2000 color difference (kL = kC = kH = 1).

### DiffRenderArgs

- **Kind**: `interface`
- **Signature**: `interface DiffRenderArgs { source; values; session; checkpoint?; frame }`
- **Summary**: `model.render` arguments that draw one side inside the shared frame.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `values` | yes | `Readonly<Record<string, unknown>>` |
| `session` | yes | `number` |
| `checkpoint` | no | `string` |
| `frame` | yes | `readonly number[]` |

### DiffSide

- **Kind**: `interface`
- **Signature**: `interface DiffSide { source; values; session; checkpoint?; output?; build }`
- **Summary**: One compared side: the request that selected it and what its build produced.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `values` | yes | `Readonly<Record<string, unknown>>` |
| `session` | yes | `number` |
| `checkpoint` | no | `string` |
| `output` | no | `string` |
| `build` | yes | `CaptureReport['build']` |

### EncodedKtx2

- **Kind**: `interface`
- **Signature**: `interface EncodedKtx2 { texture; keys; report }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `TextureAsset` |
| `keys` | yes | `{ readonly source: string; readonly encode: string }` |
| `report` | yes | `{ readonly layout: DeliveryLayout; readonly policy: string; readonly levels: number; readonly bytes…` |

### encodeKey

- **Kind**: `function`
- **Signature**: `(sourceKey: string, chain: Pick<MipChain, "policy" | "colorSpace" | "width" | "height">, alphaCutoff: number | undefined, rdo: number | undefined) => string`
- **Summary**: The encode key: source key + mip policy + the chain facts the source bytes do not carry (output color space, extent, mask cutoff) + Basis parameters + encoder digest.

### encodeKtx2

- **Kind**: `function`
- **Signature**: `(texture: TextureAsset, options: EncodeKtx2Options) => Promise<Result<EncodedKtx2, ModelingError>>`
- **Summary**: Encode a texture's delivery mip chain to KTX2 (UASTC, zstd, offline levels).

### EncodeKtx2Options

- **Kind**: `interface`
- **Signature**: `interface EncodeKtx2Options { layout; roughnessFromNormal?; rdo?; alphaCutoff?; sourceKey? }`
- **Summary**: KTX2 delivery encoding of procedural and baked textures: the kernel builds the mip chain in float (`mipChain`: renormalized normals, Toksvig roughness), and Basis UASTC encodes every level as given, w

| Member | Required | Type |
|---|---|---|
| `layout` | yes | `DeliveryLayout` |
| `roughnessFromNormal` | no | `TextureAsset` |
| `rdo` | no | `number` |
| `alphaCutoff` | no | `number` |
| `sourceKey` | no | `string` |

### evaluateTurntable

- **Kind**: `function`
- **Signature**: `(captures: readonly TurntableCapture[], options?: TurntableOptions) => ModelTurntableReport`

### Feature

- **Kind**: `interface`
- **Signature**: `interface Feature { id; tier; roi; minimumScore?; concave?; mask? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `tier` | yes | `FeatureTier` |
| `roi` | yes | `readonly [number, number, number, number]` |
| `minimumScore` | no | `number` |
| `concave` | no | `boolean` |
| `mask` | no | `Uint8Array` |

### FeatureScore

- **Kind**: `interface`
- **Signature**: `interface FeatureScore { id; tier; minimumScore; status; score?; pass; patches; referencePixels, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `tier` | yes | `FeatureTier` |
| `minimumScore` | yes | `number` |
| `status` | yes | `'scored' \| MicroscopeCode` |
| `score` | no | `number` |
| `pass` | yes | `boolean` |
| `patches` | yes | `number` |
| `referencePixels` | yes | `number` |
| `worst` | no | `PatchScore` |
| `shift` | no | `readonly [number, number]` |

### FeatureTier

- **Kind**: `type`
- **Signature**: `type FeatureTier = 'critical' | 'important' | 'detail'`

### flip

- **Kind**: `function`
- **Signature**: `(reference: ColorImage, test: ColorImage, options?: FlipOptions) => FlipResult`
- **Summary**: LDR FLIP between a reference and a test image of the same size.

### FLIP_DEFAULT_PPD

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: 0.7 m * (3840 px / 0.7 m) * pi / 180.

### FlipOptions

- **Kind**: `interface`
- **Signature**: `interface FlipOptions { ppd? }`

| Member | Required | Type |
|---|---|---|
| `ppd` | no | `number` |

### FlipResult

- **Kind**: `interface`
- **Signature**: `interface FlipResult { mean; p95; map }`

| Member | Required | Type |
|---|---|---|
| `mean` | yes | `number` |
| `p95` | yes | `number` |
| `map` | yes | `Float32Array` |

### GateResult

- **Kind**: `interface`
- **Signature**: `interface GateResult { level; part; gate; pass; build; evidence? }`
- **Summary**: One measured gate: what ran, whether it held, and the build hash it ran against.

| Member | Required | Type |
|---|---|---|
| `level` | yes | `AcceptLevel` |
| `part` | yes | `string` |
| `gate` | yes | `string` |
| `pass` | yes | `boolean` |
| `build` | yes | `string` |
| `evidence` | no | `string` |

### GateRow

- **Kind**: `interface`
- **Signature**: `interface GateRow { gate; status; evidence? }`

| Member | Required | Type |
|---|---|---|
| `gate` | yes | `string` |
| `status` | yes | `GateStatus` |
| `evidence` | no | `string` |

### GateStatus

- **Kind**: `type`
- **Signature**: `type GateStatus = 'pass' | 'fail' | 'unmeasured' | 'stale'`

### GOLDEN_SURFACES

- **Kind**: `const`
- **Signature**: `Readonly<Record<GoldenShape, AnalyticSurface>>`
- **Summary**: Analytic surfaces of the golden shapes (dimensions match `goldenCase`).

### GoldenAo

- **Kind**: `interface`
- **Signature**: `interface GoldenAo { bias; distance; attenuation? }`
- **Summary**: The bake's AO cone and reach (degrees, meters) and its occluder attenuation.

| Member | Required | Type |
|---|---|---|
| `bias` | yes | `number` |
| `distance` | yes | `number` |
| `attenuation` | no | `'linear' \| 'none'` |

### goldenCase

- **Kind**: `function`
- **Signature**: `(shape: GoldenShape, uv?: number) => GoldenCase`
- **Summary**: The low/high pair of a golden shape; `uv` is the base's `uv.auto` resolution.

### GoldenCase

- **Kind**: `interface`
- **Signature**: `interface GoldenCase { shape; base; detail; surface; normals }`

| Member | Required | Type |
|---|---|---|
| `shape` | yes | `GoldenShape` |
| `base` | yes | `Model` |
| `detail` | yes | `Model` |
| `surface` | yes | `AnalyticSurface` |
| `normals` | yes | `NormalMode` |

### goldenReport

- **Kind**: `function`
- **Signature**: `(golden: GoldenCase, bake: BakeResult, settings: GoldenSettings, thresholds?: GoldenThresholds) => GoldenReport`
- **Summary**: Measure a bake of `golden.base` from `golden.detail` against the analytic truth.

### GoldenReport

- **Kind**: `interface`
- **Signature**: `interface GoldenReport { pass; shape; texels; normal?; ao?; issues }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `shape` | yes | `GoldenShape` |
| `texels` | yes | `number` |
| `normal` | no | `{ readonly p50: number; readonly p95: number; readonly p99: number; readonly max: number; }` |
| `ao` | no | `{ readonly mae: number; readonly max: number }` |
| `issues` | yes | `readonly Issue<ValidationCode>[]` |

### GoldenSettings

- **Kind**: `interface`
- **Signature**: `interface GoldenSettings { resolution; distance; ao? }`

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `number` |
| `distance` | yes | `number` |
| `ao` | no | `GoldenAo` |

### GoldenShape

- **Kind**: `type`
- **Signature**: `type GoldenShape = 'sphere' | 'cylinder' | 'bevelledBox' | 'torus'`

### GoldenThresholds

- **Kind**: `interface`
- **Signature**: `interface GoldenThresholds { p95?; p99?; aoMae? }`

| Member | Required | Type |
|---|---|---|
| `p95` | no | `number` |
| `p99` | no | `number` |
| `aoMae` | no | `number` |

### heatmapPng

- **Kind**: `function`
- **Signature**: `(map: ArrayLike<number>, width: number, height: number, max: number, mask?: PixelMask) => Uint8Array`
- **Summary**: A per-pixel error map as an RGBA8 PNG heatmap: 0 dark blue to `max` dark red; masked-out pixels gray.

### HIGHLIGHT_SLOT

- **Kind**: `const`
- **Signature**: `"highlight"`
- **Summary**: Material slot that `render` assigns to the selected faces.

### HistoryStep

- **Kind**: `interface`
- **Signature**: `interface HistoryStep { opIndex; op; label?; args; status; roles; faces; vertices, … (+5) }`
- **Summary**: One recorded operation of a captured session, in call order.

| Member | Required | Type |
|---|---|---|
| `opIndex` | yes | `number` |
| `op` | yes | `string` |
| `label` | no | `string` |
| `args` | yes | `unknown` |
| `status` | yes | `string` |
| `roles` | yes | `Readonly<Record<string, number>>` |
| `faces` | yes | `number` |
| `vertices` | yes | `number` |
| `durationMs` | yes | `number` |
| `source` | no | `SourceSite` |
| `diagnostics` | no | `readonly unknown[]` |
| `repair` | no | `RepairReport` |
| `error` | no | `CaptureFailure` |

### imageDeltaE

- **Kind**: `function`
- **Signature**: `(reference: ColorImage, test: ColorImage, mask?: PixelMask) => { readonly mean: number; readonly p95: number; readonly map: Float32Array; }`
- **Summary**: Per-pixel CIEDE2000 between two images: mean and p95 over the image or `mask`, and the map.

### initModelingKernel

- **Kind**: `function`
- **Signature**: `() => Result<void, ModelingError>`
- **Summary**: Load the modeling kernel payload into this Node process, once.

### Lab

- **Kind**: `type`
- **Signature**: `type Lab = readonly [number, number, number]`

### LevelRow

- **Kind**: `interface`
- **Signature**: `interface LevelRow { level; status; blockedBy?; pass; parts }`

| Member | Required | Type |
|---|---|---|
| `level` | yes | `AcceptLevel` |
| `status` | yes | `LevelStatus` |
| `blockedBy` | no | `AcceptLevel` |
| `pass` | yes | `boolean` |
| `parts` | yes | `readonly PartRow[]` |

### LevelStatus

- **Kind**: `type`
- **Signature**: `type LevelStatus = 'pass' | 'fail' | 'unmeasured'`

### meshJobWorkers

- **Kind**: `function`
- **Signature**: `(options?: MeshJobWorkersOptions) => MeshJobExecutor`
- **Summary**: Worker-thread executor of `createMeshJobCooker` (Node only): up to `maxJobs` Workers each build one rig or assets job at a time, importing the job's `module` and returning the outputs `buildMeshJobSet

### MeshJobWorkersOptions

- **Kind**: `interface`
- **Signature**: `interface MeshJobWorkersOptions { maxJobs?; minFreeGb?; defaultPeakGb?; maxHeapMb?; jobTimeoutMs?; maxQueue?; moduleRoots?; cacheWaitMs?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `maxJobs` | no | `number` |
| `minFreeGb` | no | `number` |
| `defaultPeakGb` | no | `number` |
| `maxHeapMb` | no | `number` |
| `jobTimeoutMs` | no | `number` |
| `maxQueue` | no | `number` |
| `moduleRoots` | no | `readonly string[]` |
| `cacheWaitMs` | no | `number` |
| `memAvailable` | no | `() => number` |
| `log` | no | `(message: string) => void` |

### MicroscopeCode

- **Kind**: `type`
- **Signature**: `type MicroscopeCode = | 'mask-unreliable' | 'feature-below-minimum' | 'insufficient-reference-resolution' | 'no-reference-signal'`

### MODEL_ACCEPT_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.accept/1"`
- **Summary**: Version tag of the `model.accept` report.

### MODEL_BAKE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.bake/1"`
- **Summary**: Version tag of the `model.bake` report.

### MODEL_COMPARE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.compare/1"`
- **Summary**: Version tag of the `model.compare` report.

### MODEL_CONVERGE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.converge/1"`
- **Summary**: Version tag of the `model.converge` report.

### MODEL_DIFF_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.diff/1"`
- **Summary**: Version tag of the `model.diff` report.

### MODEL_MICROSCOPE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.microscope/1"`
- **Summary**: Version tag of the `model.microscope` report.

### MODEL_SYNTHESIZE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.synthesize/1"`
- **Summary**: Version tag of the `model.synthesize` report.

### MODEL_TURNTABLE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.turntable/1"`
- **Summary**: Version tag of the `model.turntable` report.

### MODEL_VALIDATE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.validate/2"`
- **Summary**: Version tag of the `model.validate` report.

### MODEL_VALIDATE_REPORT_SCHEMA

- **Kind**: `const`
- **Signature**: `ToolJsonSchema`
- **Summary**: JSON schema of {@link ModelValidateReport} in the ToolRuntime schema vocabulary.

### ModelAcceptReport

- **Kind**: `interface`
- **Signature**: `interface ModelAcceptReport { schema; environment; build; pass; reached?; levels; issues }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_ACCEPT_REPORT` |
| `environment` | yes | `ToolEnvironment` |
| `build` | yes | `string` |
| `pass` | yes | `boolean` |
| `reached` | no | `AcceptLevel` |
| `levels` | yes | `readonly LevelRow[]` |
| `issues` | yes | `readonly Issue<AcceptCode>[]` |

### ModelBakeReport

- **Kind**: `interface`
- **Signature**: `interface ModelBakeReport { schema; environment; pass; base; detail; settings; metrics; maps, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_BAKE_REPORT` |
| `environment` | yes | `ToolEnvironment` |
| `pass` | yes | `boolean` |
| `base` | yes | `BakeSide` |
| `detail` | yes | `BakeSide` |
| `settings` | yes | `Readonly<Record<string, unknown>>` |
| `metrics` | yes | `Readonly<Record<string, unknown>>` |
| `maps` | yes | `Readonly<Partial<Record<BakeMapKind, BakeMapStats>>>` |
| `issues` | yes | `readonly Issue<ValidationCode>[]` |
| `artifacts` | yes | `readonly string[]` |
| `compare` | no | `readonly BakeCompareView[]` |

### ModelCompareReport

- **Kind**: `interface`
- **Signature**: `interface ModelCompareReport { schema; environment; pass; verdict; issues; hard; signals?; fidelity?, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_COMPARE_REPORT` |
| `environment` | yes | `ToolEnvironment` |
| `pass` | yes | `boolean` |
| `verdict` | yes | `CompareVerdict` |
| `issues` | yes | `readonly Issue<CompareCode>[]` |
| `hard` | yes | `{ readonly silhouetteIoU?: number; readonly scaleDelta?: number; readonly paletteDeltaE?: number; r…` |
| `signals` | no | `Readonly<Record<SignalName, Signal>>` |
| `fidelity` | no | `number` |
| `spread` | no | `number` |
| `weights` | yes | `Readonly<Record<SignalName, number>>` |
| `hueZones` | no | `readonly HueZone[]` |
| `hueZoneBound` | yes | `number` |
| `hueZoneGate` | yes | `number` |
| `interior` | no | `InteriorDifference` |
| `deltaE` | no | `{ readonly mean: number; readonly p95: number }` |
| `thresholds` | yes | `{ readonly size: number; readonly target: number; readonly minIoU: number; readonly maxScaleDelta: …` |
| `artifacts` | no | `readonly string[]` |

### ModelConvergeReport

- **Kind**: `interface`
- **Signature**: `interface ModelConvergeReport { schema; environment; stop; action; rule; reason; iterations; fidelity?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_CONVERGE_REPORT` |
| `environment` | yes | `ToolEnvironment` |
| `stop` | yes | `boolean` |
| `action` | yes | `ConvergeAction` |
| `rule` | yes | `ConvergeRule` |
| `reason` | yes | `string` |
| `iterations` | yes | `number` |
| `fidelity` | no | `number` |
| `best` | no | `number` |
| `issues` | yes | `readonly Issue<ConvergeCode>[]` |
| `thresholds` | yes | `{ readonly target: number; readonly maxIter: number; readonly minDelta: number; }` |

### ModelDiffReport

- **Kind**: `interface`
- **Signature**: `interface ModelDiffReport { schema; environment; a; b; diff; render }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_DIFF_REPORT` |
| `environment` | yes | `ToolEnvironment` |
| `a` | yes | `DiffSide` |
| `b` | yes | `DiffSide` |
| `diff` | yes | `MeshDiff` |
| `render` | yes | `{ readonly frame: readonly number[]; readonly a: DiffRenderArgs; readonly b: DiffRenderArgs; }` |

### MODELING_OPERATION_IDS

- **Kind**: `const`
- **Signature**: `readonly ["model.inspect", "model.select", "model.validate", "model.overlay", "model.history", "model.diff", "model.pose", "model.interference", "model.synthesize", "model.bake", "model.compare", "mo…`
- **Summary**: Operations exposed by the modeling tools; CLI paths and MCP names derive from these ids.

### ModelingToolOptions

- **Kind**: `interface`
- **Signature**: `interface ModelingToolOptions { projectRoot; timeoutMs? }`

| Member | Required | Type |
|---|---|---|
| `projectRoot` | yes | `string` |
| `timeoutMs` | no | `number` |

### ModelMicroscopeReport

- **Kind**: `interface`
- **Signature**: `interface ModelMicroscopeReport { schema; environment; pass; issues; features; weights; size; maxShift }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_MICROSCOPE_REPORT` |
| `environment` | yes | `ToolEnvironment` |
| `pass` | yes | `boolean` |
| `issues` | yes | `readonly Issue<MicroscopeCode>[]` |
| `features` | yes | `readonly FeatureScore[]` |
| `weights` | yes | `typeof PATCH_WEIGHTS` |
| `size` | yes | `number` |
| `maxShift` | yes | `number` |

### ModelSynthesizeReport

- **Kind**: `interface`
- **Signature**: `interface ModelSynthesizeReport { schema; environment; source; values; session; checkpoint?; step?; pickedIds, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_SYNTHESIZE_REPORT` |
| `environment` | yes | `ToolEnvironment` |
| `source` | yes | `string` |
| `values` | yes | `Readonly<Record<string, unknown>>` |
| `session` | yes | `number` |
| `checkpoint` | no | `string` |
| `step` | no | `number` |
| `pickedIds` | yes | `readonly number[]` |
| `stability` | yes | `SelectorStability` |
| `checks` | yes | `readonly StabilityCheck[]` |
| `parameters` | yes | `readonly ParameterRange[]` |
| `highlight` | yes | `OverlayPayload` |

### ModelTurntableReport

- **Kind**: `interface`
- **Signature**: `interface ModelTurntableReport { schema; environment; pass; issues; views; required; thresholds }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_TURNTABLE_REPORT` |
| `environment` | yes | `ToolEnvironment` |
| `pass` | yes | `boolean` |
| `issues` | yes | `readonly Issue<TurntableCode>[]` |
| `views` | yes | `readonly ViewFacts[]` |
| `required` | yes | `readonly number[]` |
| `thresholds` | yes | `{ readonly tolerance: number; readonly minAreaRatio: number; readonly allowHoles: boolean; }` |

### ModelValidateReport

- **Kind**: `interface`
- **Signature**: `interface ModelValidateReport { schema; environment; source; values; status; build; sessions }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_VALIDATE_REPORT` |
| `environment` | yes | `ToolEnvironment` |
| `source` | yes | `string` |
| `values` | yes | `Readonly<Record<string, unknown>>` |
| `status` | yes | `ValidateStatus` |
| `build` | yes | `CaptureReport['build']` |
| `sessions` | yes | `readonly { readonly index: number; readonly output?: string; readonly status: ValidateStatus; reado…` |

### moduleDigest

- **Kind**: `function`
- **Signature**: `(entry: string) => string`
- **Summary**: Digest (first 16 hex digits of sha256) of a job module and the relative-import closure it reads: the value for `MeshJob.fingerprint`, so editing a helper module the build imports misses the DDC.

### OverlayPayload

- **Kind**: `interface`
- **Signature**: `interface OverlayPayload { kind; topology; positions; colors; legend }`
- **Summary**: JSON transport of a preview overlay mesh (see engine.preview.display.set `overlays`).

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `OverlayKind \| 'selection'` |
| `topology` | yes | `'triangle-list' \| 'line-list'` |
| `positions` | yes | `readonly number[]` |
| `colors` | yes | `readonly number[]` |
| `legend` | yes | `readonly { readonly label: string; readonly color: readonly number[]; readonly faces: number; }[]` |

### ParameterRange

- **Kind**: `interface`
- **Signature**: `interface ParameterRange { name; type; value; minimum; maximum }`
- **Summary**: A declared Pack parameter with a numeric range: the stability check rebuilds at both ends.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `string` |
| `value` | yes | `number` |
| `minimum` | yes | `number` |
| `maximum` | yes | `number` |

### PartRow

- **Kind**: `interface`
- **Signature**: `interface PartRow { part; pass; gates }`

| Member | Required | Type |
|---|---|---|
| `part` | yes | `string` |
| `pass` | yes | `boolean` |
| `gates` | yes | `readonly GateRow[]` |

### PixelMask

- **Kind**: `type`
- **Signature**: `type PixelMask = Uint8Array`
- **Summary**: A per-pixel selection (1 = in), rows top to bottom.

### POSE_ARGS

- **Kind**: `const`
- **Signature**: `{ readonly rig: { readonly type: "integer"; readonly minimum: 0; readonly description: "Captured rig() index; default is the only rig, else the one whose finish() produced an output"; }; readonly u: …`
- **Summary**: `--rig`, `--u`, `--pose`, `--limits`: pose a captured rig.

### readPng

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => { image: ColorImage; alpha: Uint8Array; }`
- **Summary**: Decode a PNG (Engine image decoder) to a ColorImage and its alpha.

### relativeSources

- **Kind**: `function`
- **Signature**: `<T>(value: T, projectRoot: string) => T`
- **Summary**: Rewrite every `source.path` / `path` of a SourceSite inside the project to a project-relative path.

### RenderPayload

- **Kind**: `interface`
- **Signature**: `interface RenderPayload { session; checkpoint?; mesh; faces; triangles; gpuVertices; bounds; uvProjected, … (+4) }`
- **Summary**: A renderable export of one session state (structured-clone transport, so typed arrays survive).

| Member | Required | Type |
|---|---|---|
| `session` | yes | `number` |
| `checkpoint` | no | `string` |
| `mesh` | yes | `MeshAsset` |
| `faces` | yes | `number` |
| `triangles` | yes | `number` |
| `gpuVertices` | yes | `number` |
| `bounds` | yes | `readonly [number, number, number, number, number, number]` |
| `uvProjected` | yes | `boolean` |
| `drawing` | yes | `{ readonly drawings: readonly ResolvedDrawing[]; readonly contours: readonly Contour[]; readonly su…` |
| `explode` | no | `{ readonly by: string; readonly parts: readonly ExplodedPart[] }` |
| `section` | no | `{ readonly point: readonly number[]; readonly normal: readonly number[]; readonly cap: readonly num…` |
| `xray` | no | `{ readonly selector: string; readonly faces: number }` |

### REPLAY_LIMIT

- **Kind**: `const`
- **Signature**: `64`

### ReplayPayload

- **Kind**: `interface`
- **Signature**: `interface ReplayPayload { session; operations; frames; stepsTruncated }`
- **Summary**: Step replay of one session: each frame is the state right after its operation.

| Member | Required | Type |
|---|---|---|
| `session` | yes | `number` |
| `operations` | yes | `number` |
| `frames` | yes | `readonly (RenderPayload & { readonly opIndex: number; readonly op: string; readonly label?: string;…` |
| `stepsTruncated` | yes | `boolean` |

### runCapture

- **Kind**: `function`
- **Signature**: `(request: CaptureRequest, fallbackMs?: number) => Promise<CaptureResponse>`
- **Summary**: Run one capture in a dedicated Worker so Pack code never executes in the tool process.

### scoreFeatures

- **Kind**: `function`
- **Signature**: `(reference: { readonly image: ColorImage; readonly alpha?: Uint8Array; }, render: { readonly image: ColorImage; readonly alpha?: Uint8Array; }, features: readonly Feature[], options?: { readonly size…`

### SectionRequest

- **Kind**: `interface`
- **Signature**: `interface SectionRequest { point; normal; spacing?; angle? }`
- **Summary**: A section view: cut at the plane, keep the side opposite `normal`, cap and hatch the cut.

| Member | Required | Type |
|---|---|---|
| `point` | yes | `readonly [number, number, number]` |
| `normal` | yes | `readonly [number, number, number]` |
| `spacing` | no | `number` |
| `angle` | no | `number` |

### SelectionReport

- **Kind**: `interface`
- **Signature**: `interface SelectionReport { session; checkpoint?; selector; domain; count; ids; bounds?; highlight? }`

| Member | Required | Type |
|---|---|---|
| `session` | yes | `number` |
| `checkpoint` | no | `string` |
| `selector` | yes | `string` |
| `domain` | yes | `string` |
| `count` | yes | `number` |
| `ids` | yes | `readonly number[]` |
| `bounds` | no | `readonly [number, number, number, number, number, number]` |
| `highlight` | no | `OverlayPayload` |

### SelectorStability

- **Kind**: `type`
- **Signature**: `type SelectorStability = 'stable' | 'unstable' | 'unchecked'`
- **Summary**: `stable`: every rebuild at a ranged parameter's minimum and maximum verified J = 1; `unstable`: a verified rebuild missed (J < 1), or the result is not exact or is the positional `near` fallback; `unc

### SessionHistory

- **Kind**: `interface`
- **Signature**: `interface SessionHistory { index; output?; steps; stepsTruncated; checkpoints }`

| Member | Required | Type |
|---|---|---|
| `index` | yes | `number` |
| `output` | no | `string` |
| `steps` | yes | `readonly HistoryStep[]` |
| `stepsTruncated` | yes | `boolean` |
| `checkpoints` | yes | `readonly CheckpointSummary[]` |

### SessionSummary

- **Kind**: `interface`
- **Signature**: `interface SessionSummary { index; output?; faces; edges; vertices; tags; labels; materials, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `index` | yes | `number` |
| `output` | no | `string` |
| `faces` | yes | `number` |
| `edges` | yes | `number` |
| `vertices` | yes | `number` |
| `tags` | yes | `readonly string[]` |
| `labels` | yes | `readonly { readonly label: string; readonly roles: Readonly<Record<string, number>>; }[]` |
| `materials` | yes | `readonly string[]` |
| `checkpoints` | yes | `readonly CheckpointSummary[]` |
| `operations` | yes | `number` |
| `poisoned` | no | `CaptureFailure & { readonly source?: SourceSite }` |
| `validation` | no | `SessionValidation` |

### shimmer

- **Kind**: `function`
- **Signature**: `(frames: readonly ColorImage[], mask?: PixelMask) => { readonly meanTemporalStd: number; readonly map: Float32Array; }`
- **Summary**: Temporal shimmer proxy (BK-V6): frames rendered at sub-pixel camera offsets of a still view; the per-pixel standard deviation of luma (0..1) across them, averaged over `mask`.

### srgbToLab

- **Kind**: `function`
- **Signature**: `(r: number, g: number, b: number) => Lab`
- **Summary**: sRGB-encoded RGB in [0, 1] to CIELAB (D65 white, the sRGB primaries).

### ssim

- **Kind**: `function`
- **Signature**: `(reference: ColorImage, test: ColorImage, mask?: PixelMask) => { readonly mean: number; readonly map: Float32Array; }`
- **Summary**: SSIM on luma: Gaussian window sigma 1.5 (11 taps), K1 = 0.01, K2 = 0.03, dynamic range 1.

### StabilityCheck

- **Kind**: `interface`
- **Signature**: `interface StabilityCheck { parameter; value; jaccard; expected; matched; lost; error? }`
- **Summary**: One rebuild of the stability check: a ranged parameter at one end of its range.

| Member | Required | Type |
|---|---|---|
| `parameter` | yes | `string` |
| `value` | yes | `number` |
| `jaccard` | yes | `number` |
| `expected` | yes | `number` |
| `matched` | yes | `number` |
| `lost` | yes | `number` |
| `error` | no | `CaptureFailure` |

### StatePayload

- **Kind**: `interface`
- **Signature**: `interface StatePayload { session; checkpoint?; snapshot }`
- **Summary**: FXEM snapshot of the target session state (structured-clone transport).

| Member | Required | Type |
|---|---|---|
| `session` | yes | `number` |
| `checkpoint` | no | `string` |
| `snapshot` | yes | `Uint8Array` |

### STEP_ARG

- **Kind**: `const`
- **Signature**: `{ readonly type: "integer"; readonly minimum: 0; readonly description: "State right after this operation (opIndex from model.history); excludes checkpoint"; }`
- **Summary**: `--step`: the state right after one operation, for tools that read a session state.

### SynthesisPayload

- **Kind**: `interface`
- **Signature**: `interface SynthesisPayload { session; checkpoint?; step?; picked; synthesis; highlight; reference; faces, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `session` | yes | `number` |
| `checkpoint` | no | `string` |
| `step` | no | `number` |
| `picked` | yes | `readonly number[]` |
| `synthesis` | yes | `SelectorSynthesis` |
| `highlight` | yes | `OverlayPayload` |
| `reference` | yes | `Uint8Array` |
| `faces` | yes | `readonly number[]` |
| `parameters` | yes | `readonly ParameterRange[]` |

### TurntableCapture

- **Kind**: `interface`
- **Signature**: `interface TurntableCapture { azimuth; image; alpha? }`

| Member | Required | Type |
|---|---|---|
| `azimuth` | yes | `number` |
| `image` | yes | `ColorImage` |
| `alpha` | no | `Uint8Array` |

### TurntableCode

- **Kind**: `type`
- **Signature**: `type TurntableCode = | 'mask-unreliable' | 'azimuth-missing' | 'silhouette-collapse' | 'through-hole'`

### TurntableOptions

- **Kind**: `interface`
- **Signature**: `interface TurntableOptions { required?; tolerance?; minAreaRatio?; allowHoles? }`

| Member | Required | Type |
|---|---|---|
| `required` | no | `readonly number[]` |
| `tolerance` | no | `number` |
| `minAreaRatio` | no | `number` |
| `allowHoles` | no | `boolean` |

### validateReport

- **Kind**: `function`
- **Signature**: `(capture: CaptureReport, source: string, values: Readonly<Record<string, unknown>>) => ModelValidateReport`

### ValidateStatus

- **Kind**: `type`
- **Signature**: `type ValidateStatus = 'pass' | 'warn' | 'fail'`

### ValidationFinding

- **Kind**: `interface`
- **Signature**: `interface ValidationFinding { code; severity; certainty; location; detail }`
- **Summary**: One validation finding located on geometry and, through its creating label, on source.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `severity` | yes | `'error' \| 'warn' \| 'info'` |
| `certainty` | yes | `'confirmed' \| 'candidate'` |
| `location` | yes | `{ readonly faces?: readonly number[]; readonly vertices?: readonly number[]; readonly point?: reado…` |
| `detail` | yes | `unknown` |

### VerifyPayload

- **Kind**: `interface`
- **Signature**: `interface VerifyPayload { session; expected; matched; common; lost; jaccard }`

| Member | Required | Type |
|---|---|---|
| `session` | yes | `number` |
| `expected` | yes | `number` |
| `matched` | yes | `number` |
| `common` | yes | `number` |
| `lost` | yes | `number` |
| `jaccard` | yes | `number` |

### VerifyRequest

- **Kind**: `interface`
- **Signature**: `interface VerifyRequest { selector; reference; faces }`
- **Summary**: A synthesized selector checked on another build (stability check).

| Member | Required | Type |
|---|---|---|
| `selector` | yes | `string` |
| `reference` | yes | `Uint8Array` |
| `faces` | yes | `readonly number[]` |

### XRAY_SLOT

- **Kind**: `const`
- **Signature**: `"xray"`
- **Summary**: Material slot of the faces a render shows see-through (`xray`).
