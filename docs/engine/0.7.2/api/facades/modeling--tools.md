# @forgeax/engine/modeling/tools

> ForgeAX Engine 0.7.2 · Tier: `game` · 108 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/tools';
```

## Exports

### AlignedMaskFacts

- **Kind**: `interface`
- **Signature**: `interface AlignedMaskFacts { referencePixels; renderPixels; unionPixels }`

| Member | Required | Type |
|---|---|---|
| `referencePixels` | yes | `number` |
| `renderPixels` | yes | `number` |
| `unionPixels` | yes | `number` |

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

### buildMeshJobSet

- **Kind**: `function`
- **Signature**: `(job: RigJob<never> | AssetsJob<never>, options: { readonly key: string; readonly packageId: string; readonly params: object; readonly cache?: ByteCache; }) => Promise<MeshJobSetResult>`
- **Summary**: One build of a rig or assets job: the build the `modeling-mesh-job` cooker runs for every output of a Pack, and what a `MeshJobExecutor` runs for it elsewhere.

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
| `build` | yes | `{ readonly ok: boolean; readonly outputs: readonly string[]; readonly meshOutputs?: readonly MeshOu…` |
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
| `render` | no | `boolean \| 'surface'` |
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

### compareImages

- **Kind**: `function`
- **Signature**: `(reference: { readonly image: ColorImage; readonly alpha?: Uint8Array; }, render: { readonly image: ColorImage; readonly alpha?: Uint8Array; }, options?: CompareOptions) => CompareResult`
- **Summary**: Align two PNG-decoded images onto a common subject-bbox grid and measure objective visual differences (silhouette IoU, frame share delta, SSIM, CIEDE2000 heatmap, and 4-panel comparison sheet) without

### CompareOptions

- **Kind**: `interface`
- **Signature**: `interface CompareOptions { size? }`

| Member | Required | Type |
|---|---|---|
| `size` | no | `number` |

### CompareResult

- **Kind**: `interface`
- **Signature**: `interface CompareResult { report; sheet; heatmap }`

| Member | Required | Type |
|---|---|---|
| `report` | yes | `ModelCompareReport` |
| `sheet` | yes | `Uint8Array` |
| `heatmap` | yes | `Uint8Array` |

### confineToRoot

- **Kind**: `function`
- **Signature**: `(projectRoot: string, path: string) => string | undefined`
- **Summary**: Resolve `path` against `projectRoot` and return its absolute form only when the lexical path and its symlink-resolved location (through the deepest existing ancestor) both stay inside the root.

### createMeshJobCooker

- **Kind**: `function`
- **Signature**: `(jobs: readonly (MeshJob<never> | SetJob<never>)[], options?: { readonly timeoutMs?: number; readonly executor?: MeshJobExecutor; }) => NativeCooker<Asset, MeshJobCookInput>`
- **Summary**: The `modeling-mesh-job` NativeCooker over the registered jobs: decodes a `meshJobSources` entry, runs its job and returns the export as an ordinary mesh payload.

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

### ExplodeGrouping

- **Kind**: `type`
- **Signature**: `type ExplodeGrouping = 'tag' | 'label' | 'material' | 'island'`
- **Summary**: How faces group into explode parts.

### explodeMesh

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options: ExplodeOptions) => Result<{ readonly mesh: EditMesh; readonly parts: readonly ExplodedPart[]; }, ModelingError>`

### ExplodeOptions

- **Kind**: `interface`
- **Signature**: `interface ExplodeOptions { by; distance; directions?; order? }`

| Member | Required | Type |
|---|---|---|
| `by` | yes | `ExplodeGrouping` |
| `distance` | yes | `number` |
| `directions` | no | `Readonly<Record<string, readonly [number, number, number]>>` |
| `order` | no | `readonly (readonly string[])[]` |

### hatchSpacing

- **Kind**: `function`
- **Signature**: `(segments: readonly Segment2[]) => number`
- **Summary**: Default section hatch spacing from segment bounds (extent / 40).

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

### MaskFacts

- **Kind**: `interface`
- **Signature**: `interface MaskFacts { source; pixels; total; coverage; borderUniformity?; reliable; reason?; bbox? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `Foreground['source']` |
| `pixels` | yes | `number` |
| `total` | yes | `number` |
| `coverage` | yes | `number` |
| `borderUniformity` | no | `number` |
| `reliable` | yes | `boolean` |
| `reason` | no | `Foreground['reason']` |
| `bbox` | no | `Foreground['bbox']` |

### MESH_JOB_COOK_KIND

- **Kind**: `const`
- **Signature**: `"modeling-mesh-job"`
- **Summary**: Pack custom-source kind and NativeCooker key of a deferred mesh job.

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

### MeshOutputSummary

- **Kind**: `interface`
- **Signature**: `interface MeshOutputSummary { key; vertices?; triangles; rawBytes; indexed; attributes; bounds?; materialSlots, … (+2) }`
- **Summary**: Lightweight facts of one finished `MeshAsset` produced by the Pack build, distinct from edit-state `SessionSummary` counts (no extra build or UV rasterization).

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `vertices` | no | `number` |
| `triangles` | yes | `number` |
| `rawBytes` | yes | `number` |
| `indexed` | yes | `boolean` |
| `attributes` | yes | `readonly string[]` |
| `bounds` | no | `readonly [number, number, number, number, number, number]` |
| `materialSlots` | yes | `readonly string[]` |
| `usedSlots` | yes | `readonly string[]` |
| `submeshes` | yes | `readonly OutputSubmeshSummary[]` |

### MODEL_BAKE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.bake/2"`
- **Summary**: Version tag of the `model.bake` report.

### MODEL_COMPARE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.compare/2"`
- **Summary**: Version tag of the objective `model.compare` report.

### MODEL_DIFF_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.diff/1"`
- **Summary**: Version tag of the `model.diff` report.

### MODEL_SYNTHESIZE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.synthesize/1"`
- **Summary**: Version tag of the `model.synthesize` report.

### MODEL_VALIDATE_REPORT

- **Kind**: `const`
- **Signature**: `"forgeax.model.validate/2"`
- **Summary**: Version tag of the `model.validate` report.

### MODEL_VALIDATE_REPORT_SCHEMA

- **Kind**: `const`
- **Signature**: `ToolJsonSchema`
- **Summary**: JSON schema of {@link ModelValidateReport} in the ToolRuntime schema vocabulary.

### ModelBakeReport

- **Kind**: `interface`
- **Signature**: `interface ModelBakeReport { schema; environment; base; detail; settings; metrics; maps; issues, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_BAKE_REPORT` |
| `environment` | yes | `ToolEnvironment` |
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
- **Signature**: `interface ModelCompareReport { schema; environment; size; masks; aligned?; unmeasuredReason?; silhouetteIoU?; onlyReference?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof MODEL_COMPARE_REPORT` |
| `environment` | yes | `ToolEnvironment` |
| `size` | yes | `number` |
| `masks` | yes | `{ readonly reference: MaskFacts; readonly render: MaskFacts; }` |
| `aligned` | no | `AlignedMaskFacts` |
| `unmeasuredReason` | no | `'aligned-foreground-empty'` |
| `silhouetteIoU` | no | `number` |
| `onlyReference` | no | `number` |
| `onlyRender` | no | `number` |
| `scaleDelta` | no | `number` |
| `referenceShare` | no | `number` |
| `renderShare` | no | `number` |
| `ssim` | no | `number` |
| `deltaE` | no | `{ readonly mean: number; readonly p95: number }` |
| `artifacts` | no | `readonly string[]` |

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
- **Signature**: `readonly ["model.inspect", "model.select", "model.validate", "model.overlay", "model.history", "model.diff", "model.pose", "model.interference", "model.synthesize", "model.bake", "model.reference", "…`
- **Summary**: Operations exposed by the modeling tools; CLI paths and MCP names derive from these ids.

### ModelingToolOptions

- **Kind**: `interface`
- **Signature**: `interface ModelingToolOptions { projectRoot; timeoutMs? }`

| Member | Required | Type |
|---|---|---|
| `projectRoot` | yes | `string` |
| `timeoutMs` | no | `number` |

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

### OutputSubmeshSummary

- **Kind**: `interface`
- **Signature**: `interface OutputSubmeshSummary { materialSlot; slotName?; topology; triangles; indexCount?; vertexCount }`

| Member | Required | Type |
|---|---|---|
| `materialSlot` | yes | `number` |
| `slotName` | no | `string` |
| `topology` | yes | `string` |
| `triangles` | yes | `number` |
| `indexCount` | no | `number` |
| `vertexCount` | yes | `number` |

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
- **Signature**: `interface RenderPayload { session; checkpoint?; mesh; vertexDomain?; faces; triangles; gpuVertices; bounds, … (+5) }`
- **Summary**: A renderable export of one session state (structured-clone transport, so typed arrays survive).

| Member | Required | Type |
|---|---|---|
| `session` | yes | `number` |
| `checkpoint` | no | `string` |
| `mesh` | yes | `MeshAsset` |
| `vertexDomain` | no | `Float32Array` |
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

### runCapture

- **Kind**: `function`
- **Signature**: `(request: CaptureRequest, fallbackMs?: number) => Promise<CaptureResponse>`
- **Summary**: Run one capture in a dedicated Worker so Pack code never executes in the tool process.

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
