# @forgeax/engine/rhi-debug

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 313 个导出

Single-file RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/rhi-debug';
```

## 导出符号

### AccelerationStructureBuildPreference

- **类型**: `type`
- **签名**: `type AccelerationStructureBuildPreference = 'fast-trace' | 'fast-build'`

### AccelerationStructureUpdateMode

- **类型**: `type`
- **签名**: `type AccelerationStructureUpdateMode = 'rebuild' | 'refit'`

### analyzeConvergence

- **类型**: `function`
- **签名**: `(entries: readonly { readonly frameIndex: number; readonly frame: RgbaFrameView; }[], reference: { readonly frameIndex: number; readonly frame: RgbaFrameView; }) => ConvergenceReport`
- **说明**: Measure temporal convergence (anti-ghosting) of labeled frames against a settled reference.

### analyzeSparseRcStats

- **类型**: `function`
- **签名**: `(samples: readonly SparseRcFrameCounters[]) => SparseRcStatsReport`
- **说明**: Analyze Sparse Indirection Radiance Cache probe-pool counters across frames: utilization, overflow count, free-list conservation (`active + free === maxProbes`), allocation/free churn during camera mo

### analyzeTemporalStability

- **类型**: `function`
- **签名**: `(frames: readonly RgbaFrameView[]) => TemporalStabilityReport`
- **说明**: Analyze temporal stability across consecutive static-camera RGBA8 frames, exposing both per-pixel diffs and 8x8/16x16 macro-block flicker spikes.

### AtlasTile

- **类型**: `interface`
- **签名**: `interface AtlasTile { tileWidth; tileHeight; index; border?; columns? }`
- **说明**: One tile of a row-major atlas, e.g.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tileWidth` | 是 | `number` |
| `tileHeight` | 是 | `number` |
| `index` | 是 | `number` |
| `border` | 否 | `number` |
| `columns` | 否 | `number` |

### attachGpuDeviceRecorder

- **类型**: `function`
- **签名**: `(device: GPUDevice, options?: RecorderOptions & { readonly surface?: GPUCanvasContext; }) => Promise<Result<RecorderAttachment, RhiDebugError>>`
- **说明**: Records every call made on `device` (including optional wgpu Ray Query extensions `createBlas`, `createTlas`, and `encoder.buildAccelerationStructures`) directly.

### BatchReadRequest

- **类型**: `interface`
- **签名**: `interface BatchReadRequest { resourceId; workIndex?; subresource? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resourceId` | 是 | `string` |
| `workIndex` | 否 | `number` |
| `subresource` | 否 | `ReadbackSubresource` |

### BatchReadResults

- **类型**: `type`
- **签名**: `type BatchReadResults = readonly Result<ReplayReadbackResult, RhiDebugError>[]`

### BenchmarkConvergence

- **类型**: `interface`
- **签名**: `interface BenchmarkConvergence { metric; targetNanoseconds; widthNanoseconds; met }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `metric` | 是 | `'base-union-p50' \| 'delta-union-p50'` |
| `targetNanoseconds` | 是 | `number` |
| `widthNanoseconds` | 是 | `number` |
| `met` | 是 | `boolean` |

### BindingAccess

- **类型**: `type`
- **签名**: `type BindingAccess = 'read' | 'write' | 'read-write' | 'unknown'`
- **说明**: How a work may touch one bound resource.

### bindingReadRequest

- **类型**: `function`
- **签名**: `(work: WorkEntry, group: number, binding: number) => Result<BatchReadRequest, RhiDebugError>`
- **说明**: The read request for what one work bound at `@group(group)

### BLAS_INPUT_BUFFER_USAGE

- **类型**: `const`
- **签名**: `1024`
- **说明**: Buffer usage bit of a BLAS build input (`BufferUsages::BLAS_INPUT`, `1 << 10`).

### BlasDescriptor

- **类型**: `interface`
- **签名**: `interface BlasDescriptor { label?; geometries; preference?; updateMode? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string \| undefined` |
| `geometries` | 是 | `readonly BlasTriangleGeometrySize[]` |
| `preference` | 否 | `AccelerationStructureBuildPreference \| undefined` |
| `updateMode` | 否 | `AccelerationStructureUpdateMode \| undefined` |

### BlasTriangleGeometrySize

- **类型**: `interface`
- **签名**: `interface BlasTriangleGeometrySize { vertexFormat; vertexCount; opaque?; index? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexFormat` | 是 | `BlasVertexFormat` |
| `vertexCount` | 是 | `number` |
| `opaque` | 否 | `boolean \| undefined` |
| `index` | 否 | `{ readonly format: GPUIndexFormat; readonly count: number } \| undefined` |

### BlasVertexFormat

- **类型**: `type`
- **签名**: `type BlasVertexFormat = 'float32x3'`

### bootstrapMedianInterval

- **类型**: `function`
- **签名**: `(values: readonly number[]) => ConfidenceInterval`
- **说明**: Percentile bootstrap of the median with a fixed seed, so reruns on the same samples agree.

### BootstrapResource

- **类型**: `interface`
- **签名**: `interface BootstrapResource { handleId; kind; create; initialData; seed? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `handleId` | 是 | `string` |
| `kind` | 是 | `ResourceKind` |
| `create` | 是 | `Record<string, unknown>` |
| `initialData` | 是 | `readonly InitialDataSlice[]` |
| `seed` | 否 | `'omitted' \| 'written'` |

### BufferFieldType

- **类型**: `type`
- **签名**: `type BufferFieldType = 'f32' | 'u32' | 'i32' | 'f16'`
- **说明**: `f16` reads IEEE half floats (packed `vec2<f16>` / `pack2x16float` payloads).

### BufferRecordLayout

- **类型**: `interface`
- **签名**: `interface BufferRecordLayout { stride; fields }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stride` | 是 | `number` |
| `fields` | 是 | `readonly { readonly name: string; readonly offset: number; readonly type: BufferFieldType; readonly…` |

### BufferRecords

- **类型**: `interface`
- **签名**: `interface BufferRecords { provenance; records }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `provenance` | 是 | `ReplayReadbackResult['provenance']` |
| `records` | 是 | `readonly { readonly index: number; readonly fields: Readonly<Record<string, readonly BufferScalar[]…` |

### BufferScalar

- **类型**: `type`
- **签名**: `type BufferScalar = number | 'NaN' | '+Infinity' | '-Infinity'`

### buildFrameModel

- **类型**: `function`
- **签名**: `(tape: Tape) => FrameModel`

### buildPixelStage234Trace

- **类型**: `function`
- **签名**: `(args: { readonly params: TsrDecodedParams; readonly inW: number; readonly outW: number; readonly histW: number; readonly historyUnseeded: boolean; readonly kernelLerpFactor: number; readonly hdrNorm…`

### buildPixelStage235Trace

- **类型**: `function`
- **签名**: `(args: { readonly params: TsrDecodedParams; readonly thinParams?: TsrDecodedThinParams | null | undefined; readonly inPxX: number; readonly inPxY: number; readonly dilatedStage?: TsrReplayedStageTexe…`

### buildResourceLifecycle

- **类型**: `function`
- **签名**: `(tape: Pick<Tape, "bootstrap" | "events">) => ResourceLifecycleSummary`
- **说明**: Join initial v7 ownership to frame events; bootstrap creation has no frame event index.

### buildTapeIndex

- **类型**: `function`
- **签名**: `(tape: Tape) => TapeIndex`

### buildTsrStageAudit

- **类型**: `function`
- **签名**: `(input: BuildTsrStageAuditInput) => readonly TsrStageStepAudit[]`

### bytesPerTexel

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat | undefined) => number | undefined`
- **说明**: Bytes per texel for uncompressed color formats and depth32float.

### CaptureFrameOptions

- **类型**: `interface`
- **签名**: `interface CaptureFrameOptions { snapshotTimeoutMs?; byteBudget?; signal?; seed? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `snapshotTimeoutMs` | 否 | `number` |
| `byteBudget` | 否 | `number` |
| `signal` | 否 | `AbortSignal` |
| `seed` | 否 | `{ readonly maxResourceBytes?: number }` |

### categoryFor

- **类型**: `function`
- **签名**: `(kind: EventKind) => EventCategory`

### ChannelType

- **类型**: `type`
- **签名**: `type ChannelType = 'unorm' | 'snorm' | 'uint' | 'sint' | 'float' | 'ufloat'`
- **说明**: How a channel's bits are interpreted (drives the host-side decode-to-RGBA8).

### CHUNK_DIGEST_HEADER

- **类型**: `const`
- **签名**: `"x-forgeax-chunk-digest"`

### classifyTsrTrajectoryDegradation

- **类型**: `function`
- **签名**: `(validation: TsrTrajectoryValidation, ghosting: TsrGhostingMetrics, sharpness: TsrSharpnessMetrics, flicker: TsrFlickerMetrics, convergence: readonly TsrConvergenceEventMetrics[], totalFrames: number…`

### CommandEntry

- **类型**: `interface`
- **签名**: `interface CommandEntry { eventIndex; passIndex; kind; category; isWork; params; group; marker? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `eventIndex` | 是 | `number` |
| `passIndex` | 是 | `number` |
| `kind` | 是 | `string` |
| `category` | 是 | `EventCategory` |
| `isWork` | 是 | `boolean` |
| `params` | 是 | `JsonValue` |
| `group` | 是 | `readonly string[]` |
| `marker` | 否 | `string` |

### ComparedPass

- **类型**: `interface`
- **签名**: `interface ComparedPass { label; occurrence; baselinePassIndex; candidatePassIndex; baselineP50; candidateP50; deltaP50 }`
- **说明**: A pass present in both tapes, matched by label and occurrence.

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 是 | `string \| null` |
| `occurrence` | 是 | `number` |
| `baselinePassIndex` | 是 | `number` |
| `candidatePassIndex` | 是 | `number` |
| `baselineP50` | 是 | `number \| null` |
| `candidateP50` | 是 | `number \| null` |
| `deltaP50` | 是 | `number \| null` |

### ComparedReplay

- **类型**: `interface`
- **签名**: `interface ComparedReplay { restore; timestampCoverage; passes; benchmark }`
- **说明**: One side of a comparison: its own restore mode, passes and frame distribution.

| 成员 | 必填 | 类型 |
|---|---|---|
| `restore` | 是 | `ReplayRestore` |
| `timestampCoverage` | 是 | `TimestampCoverage` |
| `passes` | 是 | `readonly PassBenchmark[]` |
| `benchmark` | 是 | `ReplayVariantBenchmark` |

### compareTapes

- **类型**: `function`
- **签名**: `(baseline: TapeDiffSource, candidate: TapeDiffSource, options?: TapeDiffOptions, signal?: AbortSignal) => Promise<Result<TapeDiffResult, RhiDebugError>>`
- **说明**: Compare two tapes pass-by-pass by aligning normalized pass keys and reading back each pass's primary image output at its final work item.

### computeDiagHistoryUpdateQuota

- **类型**: `function`
- **签名**: `(actualHistoryWidth: number, outputWidth: number, maxSampleCount?: number) => TsrDiagHistoryUpdateQuota`

### computeJacobianUpscaleFactor

- **类型**: `function`
- **签名**: `(j: readonly [number, number, number, number]) => number`

### ConfidenceInterval

- **类型**: `interface`
- **签名**: `interface ConfidenceInterval { confidence; low; high; width }`
- **说明**: Two-sided confidence interval of a median, in the unit of the samples.

| 成员 | 必填 | 类型 |
|---|---|---|
| `confidence` | 是 | `number` |
| `low` | 是 | `number` |
| `high` | 是 | `number` |
| `width` | 是 | `number` |

### ConvergenceReport

- **类型**: `interface`
- **签名**: `interface ConvergenceReport { referenceFrameIndex; referenceMeanLuma; samples }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `referenceFrameIndex` | 是 | `number` |
| `referenceMeanLuma` | 是 | `number` |
| `samples` | 是 | `readonly ConvergenceSample[]` |

### ConvergenceSample

- **类型**: `interface`
- **签名**: `interface ConvergenceSample { frameIndex; madVsRef; maxDiffVsRef; pctGt15VsRef; meanLuma }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameIndex` | 是 | `number` |
| `madVsRef` | 是 | `number` |
| `maxDiffVsRef` | 是 | `number` |
| `pctGt15VsRef` | 是 | `number` |
| `meanLuma` | 是 | `number` |

### createdHandles

- **类型**: `function`
- **签名**: `(event: RhiCallEvent) => readonly string[]`

### createKernelJournalRecorder

- **类型**: `function`
- **签名**: `(read: KernelJournalReader) => RecorderAttachment`
- **说明**: The capture of a renderer that has no WebGPU device to record: a WebGL2 kernel on a host without WebGPU.

### createRecorderSession

- **类型**: `function`
- **签名**: `(recorder: DebugGpuRecorder, options?: RecorderOptions) => RecorderAttachment`

### createRhiDebugError

- **类型**: `function`
- **签名**: `<C extends RhiDebugErrorCode>(code: C, detail: RhiDebugDetailByCode[C]) => RhiDebugErrorFor<C>`

### decodeBufferRecords

- **类型**: `function`
- **签名**: `(read: ReplayReadbackResult, layout: BufferRecordLayout, range: { readonly first: number; readonly count: number; }) => Result<BufferRecords, RhiDebugError>`
- **说明**: Preserve mixed integer/floating fields and nonfinite values without converting IDs to floats.

### decodeEncodedBoundaryWord

- **类型**: `function`
- **签名**: `(encoded: number) => { readonly offset: readonly [number, number]; readonly boundary: readonly [number, number]; }`

### decodeEncodedJacobianWord

- **类型**: `function`
- **签名**: `(encoded: number) => readonly [number, number, number, number]`

### decodeEncodedVelocityWord

- **类型**: `function`
- **签名**: `(word: number) => readonly [number, number] | null`

### decodeHoleFillPolarVelocity

- **类型**: `function`
- **签名**: `(encoded18: number) => readonly [number, number]`

### decodeImage

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, layout: ImageLayout) => Result<FloatImage, RhiDebugError>`

### decodePackedSecondaryQualityWord

- **类型**: `function`
- **签名**: `(word: number) => { readonly hasSecondary: boolean; readonly updateQuality: TsrDiagUpdateQuality; readonly spatialAaQuality: 0 | 1 | 2; readonly spatialAaIterations: 0 | 3 | 8; readonly maxSampleCoun…`

### decodeTape

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<Tape, TapeInvalid>`

### decodeTapeContainerIndex

- **类型**: `function`
- **签名**: `(prefix: Uint8Array, byteLength: number) => Result<TapeContainerIndex, TapeInvalid>`
- **说明**: Decodes and structurally validates the container index without touching blob payloads.

### decodeTexelRaw

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, format: string, width: number, height: number, texelX: number, texelY: number) => [number, number, number, number] | null`
- **说明**: Decode a single texel from tight raw GPU bytes into raw float RGBA values without the display clamp (D-4: raw byte bypass for HDR fidelity).

### decodeThinCoverageByte

- **类型**: `function`
- **签名**: `(byteVal: number, useIntensityLine: boolean, useTranslucencyBit: boolean) => { readonly coverage: number; readonly highContrastLine: boolean; readonly hadTranslucency: boolean; }`

### decodeThinGeometryEncodedByte

- **类型**: `function`
- **签名**: `(byteVal: number) => { readonly weight: number; readonly isClusterHoleRegion: boolean; }`

### decodeThinMaterialClassCode

- **类型**: `function`
- **签名**: `(code: number) => TsrDiagMaterialClassLabel`

### decodeThinParamsBuffer

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, bindingsVerified?: boolean) => TsrDecodedThinParams | null`

### decodeToRgba8

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, format: string, width: number, height: number, aspect?: GPUTextureAspect) => Uint8ClampedArray<ArrayBuffer> | null`
- **说明**: Decode tight raw GPU bytes of a supported color or depth/stencil plane into RGBA8 the canvas can paint via putImageData.

### decodeTsrFeatureFlagsMask

- **类型**: `function`
- **签名**: `(rawMask: number) => TsrDecodedFeatureFlags`

### decodeTsrParamsBuffer

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => TsrDecodedParams`

### depthImage

- **类型**: `function`
- **签名**: `(image: FloatImage, projection?: DepthProjection) => FloatImage`
- **说明**: A depth readback as a grey image: the raw [0,1] depth, or with `projection` the linear view distance, broadcast to RGB with alpha 1.

### DepthProjection

- **类型**: `interface`
- **签名**: `interface DepthProjection { near; far; reverseZ?; orthographic? }`
- **说明**: The camera that wrote a depth plane.

| 成员 | 必填 | 类型 |
|---|---|---|
| `near` | 是 | `number` |
| `far` | 是 | `number` |
| `reverseZ` | 否 | `boolean` |
| `orthographic` | 否 | `boolean` |

### deriveRayQueryCaps

- **类型**: `function`
- **签名**: `(extension: boolean, hasFeature: boolean, limits: Readonly<Record<string, unknown>>) => RhiRayQueryCaps`

### detectSpatialCheckerboard

- **类型**: `function`
- **签名**: `(frame: RgbaFrameView, options?: { readonly blockSize?: number; readonly threshold?: number; }) => SpatialCheckerboardReport`
- **说明**: Detect coherent 2x2 Nyquist checkerboard / Bayer stipple artifacts via per-block 2D alternating-sign DFT bin (pi, pi).

### deviceTimestampPeriodNanoseconds

- **类型**: `function`
- **签名**: `(device: GPUDevice) => number | null`
- **说明**: Nanoseconds per resolved timestamp tick on `device`, or `null` when `timestamp-query` is disabled.

### DisplayOptions

- **类型**: `interface`
- **签名**: `interface DisplayOptions { exposure?; range?; tonemap? }`
- **说明**: Display mapping: `exposure` scales RGB (default 1), then `range` remaps linearly to 0..1 (default [0, 1]; 'auto' spans the finite exposed RGB min..max), then `tonemap` 'reinhard' compresses HDR or 'cl

| 成员 | 必填 | 类型 |
|---|---|---|
| `exposure` | 否 | `number` |
| `range` | 否 | `readonly [number, number] \| 'auto'` |
| `tonemap` | 否 | `'clamp' \| 'reinhard'` |

### driftStats

- **类型**: `function`
- **签名**: `(values: readonly number[]) => DriftStats`

### DriftStats

- **类型**: `interface`
- **签名**: `interface DriftStats { slopePerSample; relativeDrift; firstHalfP50; secondHalfP50; halfShift; lag1Autocorrelation; stable }`
- **说明**: Trend of a measured quantity across consecutive replays.

| 成员 | 必填 | 类型 |
|---|---|---|
| `slopePerSample` | 是 | `number` |
| `relativeDrift` | 是 | `number` |
| `firstHalfP50` | 是 | `number` |
| `secondHalfP50` | 是 | `number` |
| `halfShift` | 是 | `number` |
| `lag1Autocorrelation` | 是 | `number` |
| `stable` | 是 | `boolean` |

### EncodedTape

- **类型**: `interface`
- **签名**: `interface EncodedTape { tape }`
- **说明**: One captured container; decoding is lazy so ordinary uploads retain no raw blob pool.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tape` | 是 | `Tape` |

### encodeTape

- **类型**: `function`
- **签名**: `(tape: Tape, options?: TapeEncodeOptions) => Result<Uint8Array, TapeInvalid>`

### estimateSnapshotBytes

- **类型**: `function`
- **签名**: `(recorder: DebugGpuRecorder, maxResourceBytes?: number) => number`

### evaluateTsrCiExecutionLedger

- **类型**: `function`
- **签名**: `(lanes: readonly TsrCiLaneRecord[]) => TsrCiExecutionLedgerReport`

### evaluateTsrConvergence

- **类型**: `function`
- **签名**: `(frames: readonly TsrTrajectoryFrameInput[], options?: TsrTrajectoryEvaluationOptions) => readonly TsrConvergenceEventMetrics[]`

### evaluateTsrFlicker

- **类型**: `function`
- **签名**: `(frames: readonly TsrTrajectoryFrameInput[], regionHits?: Map<string, TsrWorstRegionSummary>) => TsrFlickerMetrics`

### evaluateTsrGhosting

- **类型**: `function`
- **签名**: `(frames: readonly TsrTrajectoryFrameInput[], options?: TsrGhostingThresholds, regionHits?: Map<string, TsrWorstRegionSummary>) => TsrGhostingMetrics`

### evaluateTsrSharpness

- **类型**: `function`
- **签名**: `(frames: readonly TsrTrajectoryFrameInput[], overshootEpsilon?: number, regionHits?: Map<string, TsrWorstRegionSummary>) => TsrSharpnessMetrics`

### evaluateTsrTrajectory

- **类型**: `function`
- **签名**: `(frames: readonly TsrTrajectoryFrameInput[], options?: TsrTrajectoryEvaluationOptions) => TsrTrajectoryReport`

### EventCategory

- **类型**: `type`
- **签名**: `type EventCategory = 'resource' | 'pass' | 'state' | 'work' | 'copy' | 'submit' | 'marker'`

### eventKinds

- **类型**: `const`
- **签名**: `readonly ["frameMark", "createBuffer", "createTexture", "createQuerySet", "destroyBuffer", "destroyTexture", "destroyQuerySet", "createBlas", "createTlas", "destroyBlas", "destroyTlas", "createTextur…`

### extractTile

- **类型**: `function`
- **签名**: `(image: FloatImage, tile: AtlasTile) => Result<FloatImage, RhiDebugError>`

### FloatImage

- **类型**: `interface`
- **签名**: `interface FloatImage { width; height; data }`
- **说明**: Raw decoded RGBA texels, row-major from the top-left texel.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `data` | 是 | `Float32Array` |

### formatInfo

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat | string | undefined) => FormatInfo | undefined`
- **说明**: Per-channel layout of an uncompressed color format for host-side decode.

### FormatInfo

- **类型**: `interface`
- **签名**: `interface FormatInfo { channels; channelType; bgra?; packed? }`
- **说明**: Per-channel layout of an uncompressed color format, enough to decode its raw GPU bytes into displayable RGBA8 on the host (no GPU).

| 成员 | 必填 | 类型 |
|---|---|---|
| `channels` | 是 | `1 \| 2 \| 3 \| 4` |
| `channelType` | 是 | `ChannelType` |
| `bgra` | 否 | `boolean` |
| `packed` | 否 | `'rgb10a2unorm' \| 'rg11b10ufloat' \| 'rgb9e5ufloat'` |

### formatTapeDiffTable

- **类型**: `function`
- **签名**: `(diff: TapeDiffResult) => string`
- **说明**: Render a compact, human-readable CLI table for a `TapeDiffResult`.

### FrameBenchmark

- **类型**: `interface`
- **签名**: `interface FrameBenchmark { sum; union; envelope }`
- **说明**: Sum, union and envelope distributions over measured replays, in nanoseconds.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sum` | 是 | `TimingStats` |
| `union` | 是 | `TimingStats` |
| `envelope` | 是 | `TimingStats` |

### FrameModel

- **类型**: `interface`
- **签名**: `interface FrameModel { unseededResources; commands; passes; resources; resourceLifecycle; works }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `unseededResources` | 是 | `readonly UnseededResource[]` |
| `commands` | 是 | `readonly CommandEntry[]` |
| `passes` | 是 | `readonly FramePass[]` |
| `resources` | 是 | `readonly ResourceEntry[]` |
| `resourceLifecycle` | 是 | `ResourceLifecycleSummary` |
| `works` | 是 | `readonly WorkEntry[]` |

### FramePass

- **类型**: `interface`
- **签名**: `interface FramePass { endEventIndex; commandIndices; colorAttachmentViewHandleIds; colorAttachmentResolveViewHandleIds; colorAttachmentDepthSlices; depthStencilViewHandleId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endEventIndex` | 是 | `number \| null` |
| `commandIndices` | 是 | `readonly number[]` |
| `colorAttachmentViewHandleIds` | 是 | `readonly string[]` |
| `colorAttachmentResolveViewHandleIds` | 是 | `readonly (string \| null)[]` |
| `colorAttachmentDepthSlices` | 是 | `readonly (number \| null)[]` |
| `depthStencilViewHandleId` | 是 | `string \| null` |

### FrameSummary

- **类型**: `type`
- **签名**: `type FrameSummary = ReturnType<typeof summarizeFrame>`

### FrameTimes

- **类型**: `interface`
- **签名**: `interface FrameTimes { sum; union; envelope }`
- **说明**: Whole-frame GPU time of one replay, three ways.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sum` | 是 | `number` |
| `union` | 是 | `number` |
| `envelope` | 是 | `number` |

### FrameTiming

- **类型**: `interface`
- **签名**: `interface FrameTiming { passes; totalGpuNanoseconds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passes` | 是 | `readonly PassTiming[]` |
| `totalGpuNanoseconds` | 是 | `number` |

### GPUAccelerationStructure

- **类型**: `interface`
- **签名**: `interface GPUAccelerationStructure { label?; destroy }`
- **说明**: Acceleration structure handle exposed by wgpu's WebGPU Ray Query extension.

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string` |
| `destroy` | 是 | `() => void` |

### GPUBlas

- **类型**: `type`
- **签名**: `type GPUBlas = GPUAccelerationStructure`

### GPUBlasBuildEntry

- **类型**: `interface`
- **签名**: `interface GPUBlasBuildEntry { blas; geometries }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `blas` | 是 | `GPUBlas` |
| `geometries` | 是 | `readonly GPUBlasTriangleGeometry[]` |

### GPUBlasTriangleGeometry

- **类型**: `interface`
- **签名**: `interface GPUBlasTriangleGeometry { vertexBuffer; firstVertex?; vertexStride; index? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexBuffer` | 是 | `GPUBuffer` |
| `firstVertex` | 否 | `number \| undefined` |
| `vertexStride` | 是 | `number` |
| `index` | 否 | `\| { readonly buffer: GPUBuffer; readonly firstIndex?: number \| undefined } \| undefined` |

### GPURayQueryDeviceExtensions

- **类型**: `interface`
- **签名**: `interface GPURayQueryDeviceExtensions { timestampPeriod?; createBlas?; createTlas? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `timestampPeriod` | 否 | `number \| undefined` |
| `createBlas` | 否 | `(descriptor: BlasDescriptor) => GPUBlas` |
| `createTlas` | 否 | `(descriptor: TlasDescriptor) => GPUTlas` |

### GPURayQueryEncoderExtensions

- **类型**: `interface`
- **签名**: `interface GPURayQueryEncoderExtensions { buildAccelerationStructures? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `buildAccelerationStructures` | 否 | `(blas: readonly GPUBlasBuildEntry[], tlas: readonly GPUTlasBuildEntry[]) => void` |

### GpuReplay

- **类型**: `interface`
- **签名**: `interface GpuReplay { replay; device; dispose }`
- **说明**: One replay session together with the fresh device it runs on.

| 成员 | 必填 | 类型 |
|---|---|---|
| `replay` | 是 | `ReplaySession` |
| `device` | 是 | `GPUDevice` |
| `dispose` | 是 | `() => Promise<Result<void, RhiDebugError>>` |

### GpuReplayBackend

- **类型**: `interface`
- **签名**: `interface GpuReplayBackend { gpuDevice; dispose }`
- **说明**: A fresh WebGPU device for replay.

| 成员 | 必填 | 类型 |
|---|---|---|
| `gpuDevice` | 是 | `GPUDevice` |
| `dispose` | 是 | `() => void` |

### GPUTlas

- **类型**: `type`
- **签名**: `type GPUTlas = GPUAccelerationStructure`

### GPUTlasBuildEntry

- **类型**: `interface`
- **签名**: `interface GPUTlasBuildEntry { tlas; instances }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tlas` | 是 | `GPUTlas` |
| `instances` | 是 | `readonly GPUTlasInstance[]` |

### GPUTlasInstance

- **类型**: `interface`
- **签名**: `interface GPUTlasInstance { blas; transform; customIndex; mask }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `blas` | 是 | `GPUBlas` |
| `transform` | 是 | `ArrayLike<number>` |
| `customIndex` | 是 | `number` |
| `mask` | 是 | `number` |

### handleAccess

- **类型**: `function`
- **签名**: `(event: RhiCallEvent) => HandleAccess`
- **说明**: Handles an event names, which must therefore be declared before it (`read`), and the subset whose contents it changes (`written`).

### hasRayQueryExtension

- **类型**: `function`
- **签名**: `(device: GPUDevice) => device is GPUDevice & Required<Pick<GPURayQueryDeviceExtensions, "createBlas" | "createTlas">>`

### hydrateTsrRunManifest

- **类型**: `function`
- **签名**: `(manifest: TsrPersistedRunManifest, cliRunPath: string, readRelativeBytes: (relPath: string) => Promise<Uint8Array | null>) => Promise<TsrRunBundle>`

### ImageLayout

- **类型**: `interface`
- **签名**: `interface ImageLayout { format; width; height; offset?; bytesPerRow? }`
- **说明**: How texels sit in a byte range.

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `offset` | 否 | `number` |
| `bytesPerRow` | 否 | `number` |

### imageStats

- **类型**: `function`
- **签名**: `(image: FloatImage) => ImageStats`

### ImageStats

- **类型**: `interface`
- **签名**: `interface ImageStats { min; max; mean; nonFinite }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `readonly [number, number, number, number]` |
| `max` | 是 | `readonly [number, number, number, number]` |
| `mean` | 是 | `readonly [number, number, number, number]` |
| `nonFinite` | 是 | `number` |

### InitialDataSlice

- **类型**: `interface`
- **签名**: `interface InitialDataSlice { hash; byteOffset; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hash` | 是 | `string` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |

### inspectBufferRecords

- **类型**: `function`
- **签名**: `(session: ReplaySession, resourceId: string, workIndex: number, layout: BufferRecordLayout, range: { readonly first: number; readonly count: number; }, signal?: AbortSignal) => Promise<Result<BufferR…`
- **说明**: Explicit layout interpretation of one bounded post-work buffer range; no second artifact.

### InspectField

- **类型**: `type`
- **签名**: `type InspectField = 'bindings' | 'pipeline' | 'pixels' | 'outputs'`

### isHistoryPixelWithinOffsetBoundaryCpu

- **类型**: `function`
- **签名**: `(dInputKO: readonly [number, number], boundary: readonly [number, number], historyToInputFactor: number) => boolean`

### isWorkEvent

- **类型**: `function`
- **签名**: `(kind: EventKind) => kind is (typeof workEventKinds)[number]`

### JsonValue

- **类型**: `type`
- **签名**: `type JsonValue = | JsonPrimitive | readonly JsonValue[] | { readonly [key: string]: JsonValue }`

### kernelDeviceRecorder

- **类型**: `function`
- **签名**: `(surface?: GPUCanvasContext) => { readonly observer: { deviceCreated(device: GPUDevice): Promise<void>; }; readonly recorder: RecorderAttachment; dispose(): Promise<void>; }`
- **说明**: RHI Debug on the WebGPU device a renderer's kernel creates for itself.

### KernelJournalReader

- **类型**: `type`
- **签名**: `type KernelJournalReader = () => | { readonly ok: true; readonly bytes: Uint8Array } | { readonly ok: false; readonly reason: string }`

### MacroBlockTemporalStats

- **类型**: `interface`
- **签名**: `interface MacroBlockTemporalStats { blockSize; blockCount; meanStd; p95Std; p99Std; maxStd; maxSpan; maxSingleFrameJump, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `blockSize` | 是 | `number` |
| `blockCount` | 是 | `number` |
| `meanStd` | 是 | `number` |
| `p95Std` | 是 | `number` |
| `p99Std` | 是 | `number` |
| `maxStd` | 是 | `number` |
| `maxSpan` | 是 | `number` |
| `maxSingleFrameJump` | 是 | `number` |
| `worstBlockPx` | 是 | `readonly [number, number]` |
| `worstBlockSeries` | 是 | `readonly number[]` |

### medianInterval

- **类型**: `function`
- **签名**: `(values: readonly number[]) => ConfidenceInterval`
- **说明**: Distribution-free interval of the median from order statistics (normal approximation to the binomial ranks).

### MissingPassTimestamps

- **类型**: `interface`
- **签名**: `interface MissingPassTimestamps { passIndex; label; kind; variant; reason; replays }`
- **说明**: An executed pass that lacked a usable interval in some measured replays.

| 成员 | 必填 | 类型 |
|---|---|---|
| `passIndex` | 是 | `number` |
| `label` | 是 | `string \| null` |
| `kind` | 是 | `'render' \| 'compute'` |
| `variant` | 是 | `'base' \| 'ablated'` |
| `reason` | 是 | `MissingTimestampReason` |
| `replays` | 是 | `number` |

### MissingTimestampReason

- **类型**: `type`
- **签名**: `type MissingTimestampReason = 'unwritten' | 'zero' | 'inverted'`

### openDriverReplay

- **类型**: `function`
- **签名**: `(tape: Tape, driver: ReplayDriver) => Result<ReplaySession, RhiDebugError>`

### openReplay

- **类型**: `function`
- **签名**: `(tape: Tape, backendOrDevice: ReplayBackend | GPUDevice) => Promise<Result<ReplaySession, RhiDebugError>>`

### openReplayOnGpu

- **类型**: `function`
- **签名**: `(tape: Tape, gpu: GpuLike, options?: { readonly powerPreference?: GPUPowerPreference; readonly beforeReplay?: (device: GPUDevice) => void; }) => Promise<Result<GpuReplay, RhiDebugError>>`
- **说明**: `requestReplayBackend` followed by `openReplay`, for a caller that opens one session.

### pairedDeltaVerdict

- **类型**: `function`
- **签名**: `(deltas: readonly number[]) => PairedDeltaVerdict`

### PairedDeltaVerdict

- **类型**: `interface`
- **签名**: `interface PairedDeltaVerdict { ci; significant }`
- **说明**: A paired difference with a bootstrap interval of its median.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ci` | 是 | `ConfidenceInterval` |
| `significant` | 是 | `boolean` |

### PassBenchmark

- **类型**: `interface`
- **签名**: `interface PassBenchmark { passIndex; kind; label; workIndices; gpu; ablatedGpu?; skipped }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passIndex` | 是 | `number` |
| `kind` | 是 | `'render' \| 'compute'` |
| `label` | 是 | `string \| null` |
| `workIndices` | 是 | `readonly number[]` |
| `gpu` | 是 | `TimingStats \| null` |
| `ablatedGpu` | 否 | `TimingStats \| null` |
| `skipped` | 是 | `boolean` |

### PassDiffEntry

- **类型**: `interface`
- **签名**: `interface PassDiffEntry { key; label; occurrence; kind; baselinePassIndex; candidatePassIndex; baselineWorkIndex; candidateWorkIndex, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `label` | 是 | `string \| null` |
| `occurrence` | 是 | `number` |
| `kind` | 是 | `PassSummary['kind']` |
| `baselinePassIndex` | 是 | `number` |
| `candidatePassIndex` | 是 | `number` |
| `baselineWorkIndex` | 是 | `number \| null` |
| `candidateWorkIndex` | 是 | `number \| null` |
| `outputName` | 是 | `string \| null` |
| `status` | 是 | `PassDiffStatus` |
| `diverged` | 是 | `boolean` |
| `baselineStats` | 否 | `ImageStats` |
| `candidateStats` | 否 | `ImageStats` |
| `metrics` | 否 | `PassDiffMetrics` |
| `baselineExtent` | 否 | `readonly [number, number]` |
| `candidateExtent` | 否 | `readonly [number, number]` |
| `error` | 否 | `string` |
| `heatmapRgba8` | 否 | `Uint8ClampedArray` |

### PassDiffMetrics

- **类型**: `interface`
- **签名**: `interface PassDiffMetrics { width; height; mae; maxAbsDiff; p95AbsDiff; p99AbsDiff; brightnessRatio; baselineNonFinite, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `mae` | 是 | `number` |
| `maxAbsDiff` | 是 | `number` |
| `p95AbsDiff` | 是 | `number` |
| `p99AbsDiff` | 是 | `number` |
| `brightnessRatio` | 是 | `number` |
| `baselineNonFinite` | 是 | `number` |
| `candidateNonFinite` | 是 | `number` |

### PassDiffStatus

- **类型**: `type`
- **签名**: `type PassDiffStatus = | 'compared' | 'no-work' | 'no-readable-output' | 'dimension-mismatch' | 'readback-failed'`

### passLine

- **类型**: `function`
- **签名**: `(pass: PassSummary) => string`
- **说明**: One scannable line per pass; the same facts as `PassSummary`, for terminals and agents.

### PassPipelineCount

- **类型**: `interface`
- **签名**: `interface PassPipelineCount { label; count }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 是 | `string` |
| `count` | 是 | `number` |

### PassSummary

- **类型**: `interface`
- **签名**: `interface PassSummary { passIndex; kind; label; colorTargets; depthTarget; workCounts; workRange; pipelines }`
- **说明**: One render or compute pass: what it draws or dispatches, and into which targets.

| 成员 | 必填 | 类型 |
|---|---|---|
| `passIndex` | 是 | `number` |
| `kind` | 是 | `FramePass['kind']` |
| `label` | 是 | `string \| null` |
| `colorTargets` | 是 | `readonly PassTargetSummary[]` |
| `depthTarget` | 是 | `PassTargetSummary \| null` |
| `workCounts` | 是 | `Readonly<Record<string, number>>` |
| `workRange` | 是 | `readonly [number, number] \| null` |
| `pipelines` | 是 | `readonly PassPipelineCount[]` |

### PassTargetSummary

- **类型**: `interface`
- **签名**: `interface PassTargetSummary { viewId; textureId; label; width; height; format }`
- **说明**: A color or depth attachment resolved through its view to the texture it renders into.

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 是 | `string` |
| `textureId` | 是 | `string \| null` |
| `label` | 是 | `string \| null` |
| `width` | 是 | `number \| null` |
| `height` | 是 | `number \| null` |
| `format` | 是 | `string \| null` |

### PassTiming

- **类型**: `interface`
- **签名**: `interface PassTiming { passIndex; kind; label; workIndices; gpuNanoseconds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passIndex` | 是 | `number` |
| `kind` | 是 | `'render' \| 'compute'` |
| `label` | 是 | `string \| null` |
| `workIndices` | 是 | `readonly number[]` |
| `gpuNanoseconds` | 是 | `number \| null` |

### prevAtomicBufferIndexCpu

- **类型**: `function`
- **签名**: `(px: number, py: number, slice: number, extW: number, extH: number) => number`

### RAW_TAPE_ROUTE

- **类型**: `const`
- **签名**: `"/__forgeax-debug/tape"`

### RawTapeArtifactRef

- **类型**: `interface`
- **签名**: `interface RawTapeArtifactRef { kind; digest; path; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'rhi-tape'` |
| `digest` | 是 | `string` |
| `path` | 是 | `string` |
| `bytes` | 是 | `number` |

### RAY_QUERY_BACKEND_UNSUPPORTED

- **类型**: `const`
- **签名**: `RhiRayQueryCaps`

### RAY_QUERY_FEATURE

- **类型**: `const`
- **签名**: `"wgpu-ray-query"`
- **说明**: Device feature name of wgpu's experimental Ray Query extension (`Features::EXPERIMENTAL_RAY_QUERY`).

### RAY_QUERY_WGSL_ENABLE

- **类型**: `const`
- **签名**: `"enable wgpu_ray_query;"`
- **说明**: WGSL enable directive for wgpu's Ray Query extension.

### readbackImage

- **类型**: `function`
- **签名**: `(read: ReplayReadbackResult, layout?: Partial<ImageLayout>) => Result<FloatImage, RhiDebugError>`
- **说明**: Decode a readback; textures use their recorded format and extent unless overridden.

### ReadbackSubresource

- **类型**: `type`
- **签名**: `type ReadbackSubresource = TextureSubresource | BufferReadbackRange`

### readbackTexturePixels

- **类型**: `function`
- **签名**: `(device: GPUDevice, texture: GPUTexture, texWidth: number, texHeight: number, opts?: { bytesPerTexel?: number; bytesPerBlock?: number; blockWidth?: number; blockHeight?: number; mipLevel?: number; ba…`
- **说明**: Read one tightly packed slice.

### readTapePreamble

- **类型**: `function`
- **签名**: `(preamble: Uint8Array) => Result<{ readonly indexEnd: number; readonly byteLength: number; }, TapeInvalid>`
- **说明**: Reads the preamble and returns where the index ends and how long the container is.

### RecordableGPUCommandEncoder

- **类型**: `type`
- **签名**: `type RecordableGPUCommandEncoder = GPUCommandEncoder & GPURayQueryEncoderExtensions`

### RecordableGPUDevice

- **类型**: `type`
- **签名**: `type RecordableGPUDevice = GPUDevice & GPURayQueryDeviceExtensions`

### RecorderAttachment

- **类型**: `interface`
- **签名**: `interface RecorderAttachment { captureGeneration; isRecordingCapture; readPipelineReference; captureFrame; captureFrames?; frameBoundary; deviceLost; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `captureGeneration` | 是 | `number` |
| `isRecordingCapture` | 是 | `(generation: number) => boolean` |
| `readPipelineReference` | 是 | `(device: GPUDevice, pipeline: GPURenderPipeline, generation: number) => { readonly captureGeneration: number; readonly handleId: st…` |
| `captureFrame` | 是 | `(options?: CaptureFrameOptions) => Promise<Result<EncodedTape, RhiDebugError>>` |
| `captureFrames` | 否 | `(frames: number, options?: CaptureFrameOptions) => Promise<Result<EncodedTape, RhiDebugError>>` |
| `frameBoundary` | 是 | `() => Promise<Result<void, RhiDebugError>>` |
| `deviceLost` | 是 | `() => void` |
| `dispose` | 是 | `() => Promise<Result<void, RhiDebugError>>` |

### RecorderOptions

- **类型**: `interface`
- **签名**: `interface RecorderOptions { snapshotTimeoutMs?; byteBudget? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `snapshotTimeoutMs` | 否 | `number` |
| `byteBudget` | 否 | `number` |

### renderTsrDiagnosticViews

- **类型**: `function`
- **签名**: `(grid: TsrFrameDiagnosticGrid, frameEntry: TsrCapturedFrameEntry | undefined, trace: TsrPixelTraceOutput, selectedLayers?: readonly TsrDiagnosticLayerName[]) => TsrVisualizationBundle`

### ReplayAblation

- **类型**: `interface`
- **签名**: `interface ReplayAblation { passIndices; workIndices; delta; unionVerdict }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passIndices` | 是 | `readonly number[]` |
| `workIndices` | 是 | `readonly number[]` |
| `delta` | 是 | `FrameBenchmark` |
| `unionVerdict` | 是 | `PairedDeltaVerdict` |

### ReplayBackend

- **类型**: `interface`
- **签名**: `interface ReplayBackend { device; createShaderModule? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `device` | 是 | `GPUDevice` |
| `createShaderModule` | 否 | `ReplayShaderCompiler \| undefined` |

### ReplayBenchmark

- **类型**: `interface`
- **签名**: `interface ReplayBenchmark { warmup; repeat; isolate; restore; convergence?; timestampCoverage; passes; base, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `warmup` | 是 | `number` |
| `repeat` | 是 | `number` |
| `isolate` | 是 | `boolean` |
| `restore` | 是 | `ReplayRestore` |
| `convergence` | 否 | `BenchmarkConvergence` |
| `timestampCoverage` | 是 | `TimestampCoverage` |
| `passes` | 是 | `readonly PassBenchmark[]` |
| `base` | 是 | `ReplayVariantBenchmark` |
| `ablated` | 否 | `ReplayAblation` |

### ReplayBenchmarkOptions

- **类型**: `interface`
- **签名**: `interface ReplayBenchmarkOptions { warmup?; repeat?; isolate?; skip?; restore?; pipelineDepth?; ciTargetNanoseconds?; maxRepeat? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `warmup` | 否 | `number` |
| `repeat` | 否 | `number` |
| `isolate` | 否 | `boolean` |
| `skip` | 否 | `ReplaySkip` |
| `restore` | 否 | `ReplayRestoreMode` |
| `pipelineDepth` | 否 | `number` |
| `ciTargetNanoseconds` | 否 | `number` |
| `maxRepeat` | 否 | `number` |

### ReplayComparison

- **类型**: `interface`
- **签名**: `interface ReplayComparison { warmup; repeat; isolate; chunk; convergence?; baseline; candidate; delta, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `warmup` | 是 | `number` |
| `repeat` | 是 | `number` |
| `isolate` | 是 | `boolean` |
| `chunk` | 是 | `number` |
| `convergence` | 否 | `BenchmarkConvergence` |
| `baseline` | 是 | `ComparedReplay` |
| `candidate` | 是 | `ComparedReplay` |
| `delta` | 是 | `FrameBenchmark` |
| `unionVerdict` | 是 | `PairedDeltaVerdict` |
| `passes` | 是 | `readonly ComparedPass[]` |
| `unmatchedPasses` | 是 | `{ readonly baseline: readonly string[]; readonly candidate: readonly string[]; }` |

### ReplayComparisonOptions

- **类型**: `type`
- **签名**: `type ReplayComparisonOptions = Omit<ReplayBenchmarkOptions, 'skip'>`
- **说明**: Options of `compareReplays`; a comparison times whole frames, so it takes no skip.

### replayDeviceRequest

- **类型**: `function`
- **签名**: `(tape: Tape, adapterFeatures: ReadonlySet<string>, adapterLimits: Readonly<Record<string, number>>) => GPUDeviceDescriptor`
- **说明**: Build the strongest fresh WebGPU device the current adapter can provide for a recorded tape.

### ReplayDriver

- **类型**: `interface`
- **签名**: `interface ReplayDriver { generation; ensureWork?; enterSteady?; leaveSteady?; readAtWorks; replayTimedTicks; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `() => number` |
| `ensureWork` | 否 | `( workIndex: number, signal?: AbortSignal, ) => Promise<Result<void, RhiDebugError>>` |
| `enterSteady` | 否 | `() => Promise<Result<SteadyEntry, RhiDebugError>>` |
| `leaveSteady` | 否 | `() => Result<void, RhiDebugError>` |
| `readAtWorks` | 是 | `( requests: readonly BatchReadRequest[], signal?: AbortSignal, ) => Promise<Result<BatchReadResults…` |
| `replayTimedTicks` | 是 | `( options: ReplayDriverTimedRunOptions, signal?: AbortSignal, ) => Promise<Result<ReplayDriverTimed…` |
| `dispose` | 是 | `() => Promise<Result<void, RhiDebugError>>` |

### ReplayDriverTimedRunOptions

- **类型**: `interface`
- **签名**: `interface ReplayDriverTimedRunOptions { isolate?; skipPassIndices?; skipEventIndices?; steady? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `isolate` | 否 | `boolean` |
| `skipPassIndices` | 否 | `readonly number[]` |
| `skipEventIndices` | 否 | `readonly number[]` |
| `steady` | 否 | `boolean` |

### ReplayDriverTimedTicks

- **类型**: `interface`
- **签名**: `interface ReplayDriverTimedTicks { periodNanoseconds; ticks }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `periodNanoseconds` | 是 | `number` |
| `ticks` | 是 | `BigUint64Array` |

### ReplayReadbackResult

- **类型**: `interface`
- **签名**: `interface ReplayReadbackResult { resourceId; kind; format?; width?; height?; bytes; provenance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resourceId` | 是 | `string` |
| `kind` | 是 | `'buffer' \| 'texture'` |
| `format` | 否 | `string` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `bytes` | 是 | `Uint8Array` |
| `provenance` | 是 | `ReplayReadbackProvenance` |

### ReplayRestore

- **类型**: `interface`
- **签名**: `interface ReplayRestore { mode; fallbackReason?; steady?; pipelineDepth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `ReplayRestoreMode` |
| `fallbackReason` | 否 | `string` |
| `steady` | 否 | `SteadyRestoreSummary` |
| `pipelineDepth` | 是 | `number` |

### ReplayRestoreMode

- **类型**: `type`
- **签名**: `type ReplayRestoreMode = 'steady' | 'reload'`

### ReplaySession

- **类型**: `interface`
- **签名**: `interface ReplaySession { generation; inspectWork; readResource; readResourceAtWork; readAtWorks; timePasses; benchmarkPasses; compareWith, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `inspectWork` | 是 | `(workIndex: number, fields?: readonly InspectField[], signal?: AbortSignal) => Promise<Result<WorkInspection, RhiDebugError>>` |
| `readResource` | 是 | `(resourceId: string, subresource?: ReadbackSubresource, signal?: AbortSignal) => Promise<Result<ReplayReadbackResult, RhiDebugError>>` |
| `readResourceAtWork` | 是 | `(resourceId: string, workIndex: number, subresource?: ReadbackSubresource, signa…) => Promise<Result<ReplayReadbackResult, RhiDebugError>>` |
| `readAtWorks` | 是 | `(requests: readonly BatchReadRequest[], signal?: AbortSignal) => Promise<Result<BatchReadResults, RhiDebugError>>` |
| `timePasses` | 是 | `(signal?: AbortSignal) => Promise<Result<FrameTiming, RhiDebugError>>` |
| `benchmarkPasses` | 是 | `(options?: ReplayBenchmarkOptions, signal?: AbortSignal) => Promise<Result<ReplayBenchmark, RhiDebugError>>` |
| `compareWith` | 是 | `(candidate: ReplaySession, options?: ReplayComparisonOptions, signal?: AbortSign…) => Promise<Result<ReplayComparison, RhiDebugError>>` |
| `dispose` | 是 | `() => Promise<Result<void, RhiDebugError>>` |

### ReplaySkip

- **类型**: `interface`
- **签名**: `interface ReplaySkip { passLabel?; passIndices?; workIndices? }`
- **说明**: Work a replay leaves out to estimate its cost.

| 成员 | 必填 | 类型 |
|---|---|---|
| `passLabel` | 否 | `string` |
| `passIndices` | 否 | `readonly number[]` |
| `workIndices` | 否 | `readonly number[]` |

### replayStage235ThinParams

- **类型**: `function`
- **签名**: `(model: FrameModel, session: ReplaySession) => Promise<TsrDecodedThinParams | null>`

### replayTsrDiagnosticGrid

- **类型**: `function`
- **签名**: `(tape: Tape, session: ReplaySession) => Promise<TsrFrameDiagnosticGrid>`

### ReplayVariantBenchmark

- **类型**: `interface`
- **签名**: `interface ReplayVariantBenchmark { frame; unionP50Interval; drift; samples }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frame` | 是 | `FrameBenchmark` |
| `unionP50Interval` | 是 | `ConfidenceInterval` |
| `drift` | 是 | `DriftStats` |
| `samples` | 是 | `readonly FrameTimes[]` |

### requestReplayBackend

- **类型**: `function`
- **签名**: `(tape: Tape, gpu: GpuLike, options?: { readonly powerPreference?: GPUPowerPreference; }) => Promise<Result<GpuReplayBackend, RhiDebugError>>`
- **说明**: Requests a device from `gpu` with the features and limits `tape` recorded.

### ResourceByteEstimate

- **类型**: `type`
- **签名**: `type ResourceByteEstimate = | { readonly status: 'known'; readonly bytes: number; readonly basis: 'buffer-descriptor' | 'texture-tight-layout'; } | { readonly status: 'unavailable'; readonly reason: …`
- **说明**: A byte estimate that distinguishes known descriptor size from unavailable GPU facts.

### ResourceConsumer

- **类型**: `interface`
- **签名**: `interface ResourceConsumer { eventIndex; workIndex; access }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `eventIndex` | 是 | `number` |
| `workIndex` | 是 | `number \| null` |
| `access` | 是 | `'read' \| 'write'` |

### ResourceEntry

- **类型**: `interface`
- **签名**: `interface ResourceEntry { resourceId; kind; origin; createEventIndex; destroyEventIndex; descriptor; consumers; lifecycle }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resourceId` | 是 | `string` |
| `kind` | 是 | `string` |
| `origin` | 是 | `'bootstrap' \| 'frame'` |
| `createEventIndex` | 是 | `number \| null` |
| `destroyEventIndex` | 是 | `number \| null` |
| `descriptor` | 是 | `JsonValue \| null` |
| `consumers` | 是 | `readonly ResourceConsumer[]` |
| `lifecycle` | 是 | `{ readonly state: 'live' \| 'destroyed' \| 'unavailable'; readonly byteEstimate: ResourceByteEstimate…` |

### ResourceKind

- **类型**: `type`
- **签名**: `type ResourceKind = | 'buffer' | 'texture' | 'texture-view' | 'sampler' | 'bind-group-layout' | 'bind-group' | 'pipeline-layout' | 'render-pipeline' | 'compute-pipeline' | 'shader-module'`

### resourceKindForEvent

- **类型**: `function`
- **签名**: `(kind: EventKind) => ResourceKind | undefined`

### ResourceLifecycleEntry

- **类型**: `interface`
- **签名**: `interface ResourceLifecycleEntry { handleId; kind; origin; state; createdEventIndex; destroyedEventIndex?; byteEstimate }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `handleId` | 是 | `HandleId` |
| `kind` | 是 | `ResourceKind` |
| `origin` | 是 | `ResourceOrigin` |
| `state` | 是 | `'live' \| 'destroyed'` |
| `createdEventIndex` | 是 | `number \| null` |
| `destroyedEventIndex` | 否 | `number` |
| `byteEstimate` | 是 | `ResourceByteEstimate` |

### ResourceLifecycleSummary

- **类型**: `interface`
- **签名**: `interface ResourceLifecycleSummary { scope; counts; bytes; originBreakdown; availability; resources }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scope` | 是 | `'captured-tape-resource-closure'` |
| `counts` | 是 | `{ readonly created: number; readonly destroyed: number; readonly live: number; readonly peakLive: n…` |
| `bytes` | 是 | `{ readonly knownCreated: number; readonly knownDestroyed: number; readonly knownLive: number; reado…` |
| `originBreakdown` | 是 | `Readonly< Record< ResourceOrigin, { readonly created: number; readonly destroyed: number; readonly …` |
| `availability` | 是 | `{ readonly destroy: 'observed-buffer-texture'; readonly retire: 'unavailable'; readonly driverAlloc…` |
| `resources` | 是 | `readonly ResourceLifecycleEntry[]` |

### ResourceSummary

- **类型**: `interface`
- **签名**: `interface ResourceSummary { resourceId; kind; label; width; height; format }`
- **说明**: A labelled resource row for `--label` lookups.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resourceId` | 是 | `string` |
| `kind` | 是 | `string` |
| `label` | 是 | `string \| null` |
| `width` | 是 | `number \| null` |
| `height` | 是 | `number \| null` |
| `format` | 是 | `string \| null` |

### retiredHandles

- **类型**: `function`
- **签名**: `(event: RhiCallEvent) => readonly string[]`

### RgbaFrameView

- **类型**: `interface`
- **签名**: `interface RgbaFrameView { width; height; pixels }`
- **说明**: Generalized image-sequence temporal stability, convergence, and spatial artifact (2x2 Nyquist checkerboard / Bayer stipple) analyzers for RGBA8 frame readbacks and replay outputs.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `pixels` | 是 | `Uint8Array` |

### RhiCallEvent

- **类型**: `type`
- **签名**: `type RhiCallEvent = | { readonly kind: 'frameMark'; readonly frameIdx: number; } | RhiCallEventCreateBuffer | RhiCallEventCreateTexture | { readonly kind: 'destroyBuffer'; readonly handleId: HandleId…`
- **说明**: Closed union of all recordable RHI call events.

### RhiCapsRecorded

- **类型**: `interface`
- **签名**: `interface RhiCapsRecorded {  }`

### RhiDebugError

- **类型**: `type`
- **签名**: `type RhiDebugError = { [C in RhiDebugErrorCode]: RhiDebugErrorFor<C>; }[RhiDebugErrorCode]`

### RhiDebugErrorCode

- **类型**: `type`
- **签名**: `type RhiDebugErrorCode = keyof RhiDebugDetailByCode`
- **说明**: The only error vocabulary crossing the RHI-debug core boundary.

### RhiDebugErrorFor

- **类型**: `type`
- **签名**: `type RhiDebugErrorFor = { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: RhiDebugDetailByCode[C]; }`

### RhiRayQueryCaps

- **类型**: `type`
- **签名**: `type RhiRayQueryCaps = | { readonly supported: false; readonly reason: RhiRayQueryUnsupportedReason } | ({ readonly supported: true } & RhiRayQueryLimits)`
- **说明**: Ray Query capability summary derived from a WebGPU/wgpu device.

### RhiRayQueryLimits

- **类型**: `interface`
- **签名**: `interface RhiRayQueryLimits { maxBlasGeometryCount; maxBlasPrimitiveCount; maxTlasInstanceCount; maxAccelerationStructuresPerShaderStage }`
- **说明**: Admitted acceleration-structure limits of a Ray Query device.

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxBlasGeometryCount` | 是 | `number` |
| `maxBlasPrimitiveCount` | 是 | `number` |
| `maxTlasInstanceCount` | 是 | `number` |
| `maxAccelerationStructuresPerShaderStage` | 是 | `number` |

### RhiRayQueryUnsupportedReason

- **类型**: `type`
- **签名**: `type RhiRayQueryUnsupportedReason = 'backend-has-no-ray-query' | 'adapter-lacks-feature'`

### RHITAPE_MIME

- **类型**: `const`
- **签名**: `"application/x-forgeax-rhitape"`

### serializeTsrRunManifest

- **类型**: `function`
- **签名**: `(bundle: TsrRunBundle, options?: { readonly inlineBuffers?: boolean; readonly frameFileNames?: (frame: number) => { readonly outputFile: string; readonly referenceFile: string; readonly tapeFile?: st…`

### snapshotFrame

- **类型**: `function`
- **签名**: `(recorder: DebugGpuRecorder, options: { readonly snapshotTimeoutMs: number; readonly byteBudget: number; readonly maxResourceBytes?: number; }) => Promise<Result<void, RhiDebugError>>`

### SparseRcFrameCounters

- **类型**: `interface`
- **签名**: `interface SparseRcFrameCounters { frameIndex; maxProbes; activeProbes; freeProbes; allocatedThisFrame; freedThisFrame; tracedThisFrame; overflowCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameIndex` | 是 | `number` |
| `maxProbes` | 是 | `number` |
| `activeProbes` | 是 | `number` |
| `freeProbes` | 是 | `number` |
| `allocatedThisFrame` | 是 | `number` |
| `freedThisFrame` | 是 | `number` |
| `tracedThisFrame` | 是 | `number` |
| `overflowCount` | 是 | `number` |

### SparseRcStatsReport

- **类型**: `interface`
- **签名**: `interface SparseRcStatsReport { frameCount; maxProbes; meanUtilization; peakUtilization; peakActiveProbes; totalOverflows; overflowFrameCount; conservationViolations, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameCount` | 是 | `number` |
| `maxProbes` | 是 | `number` |
| `meanUtilization` | 是 | `number` |
| `peakUtilization` | 是 | `number` |
| `peakActiveProbes` | 是 | `number` |
| `totalOverflows` | 是 | `number` |
| `overflowFrameCount` | 是 | `number` |
| `conservationViolations` | 是 | `number` |
| `avgAllocatedPerFrame` | 是 | `number` |
| `maxAllocatedPerFrame` | 是 | `number` |
| `avgFreedPerFrame` | 是 | `number` |
| `maxFreedPerFrame` | 是 | `number` |
| `avgTracedPerFrame` | 是 | `number` |
| `maxTracedPerFrame` | 是 | `number` |

### SpatialCheckerboardReport

- **类型**: `interface`
- **签名**: `interface SpatialCheckerboardReport { blockSize; meanNyquistEnergy; p99NyquistEnergy; maxNyquistEnergy; worstBlockPx; flaggedBlockCount; flaggedBlockPct }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `blockSize` | 是 | `number` |
| `meanNyquistEnergy` | 是 | `number` |
| `p99NyquistEnergy` | 是 | `number` |
| `maxNyquistEnergy` | 是 | `number` |
| `worstBlockPx` | 是 | `readonly [number, number]` |
| `flaggedBlockCount` | 是 | `number` |
| `flaggedBlockPct` | 是 | `number` |

### SteadyEntry

- **类型**: `type`
- **签名**: `type SteadyEntry = | { readonly steady: true; readonly summary: SteadyRestoreSummary } | { readonly steady: false; readonly reason: string }`

### SteadyRestoreSummary

- **类型**: `interface`
- **签名**: `interface SteadyRestoreSummary { buffers; textures; bytes; unrestored }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `buffers` | 是 | `number` |
| `textures` | 是 | `number` |
| `bytes` | 是 | `number` |
| `unrestored` | 是 | `readonly string[]` |

### summarizeFrame

- **类型**: `function`
- **签名**: `(model: FrameModel) => { commandCount: number; passCount: number; resourceCount: number; passes: readonly PassSummary[]; unseededResources: readonly UnseededResource[]; works: { workIndex: number; ev…`
- **说明**: A bounded per-pass and per-work inventory with pipeline and target labels.

### summarizePasses

- **类型**: `function`
- **签名**: `(model: FrameModel) => readonly PassSummary[]`
- **说明**: One row per render/compute pass, in submission order.

### summarizeResources

- **类型**: `function`
- **签名**: `(model: FrameModel, pattern: RegExp) => readonly ResourceSummary[]`
- **说明**: Textures, buffers and views whose own or source label matches `pattern`.

### summarizeTsrRun

- **类型**: `function`
- **签名**: `(bundle: TsrRunBundle, requestedView?: string) => TsrRunSummaryOutput`

### Tape

- **类型**: `interface`
- **签名**: `interface Tape { header; bootstrap; events; blobs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `header` | 是 | `{ readonly rhiCaps: RhiCapsRecorded; readonly eventCount: number; readonly blobCount: number; }` |
| `bootstrap` | 是 | `readonly BootstrapResource[]` |
| `events` | 是 | `readonly RhiCallEvent[]` |
| `blobs` | 是 | `readonly TapeBlob[]` |

### TAPE_MAGIC

- **类型**: `const`
- **签名**: `"RHITAPE"`

### TAPE_PREAMBLE_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Fixed container preamble: magic, index length, payload length.

### tapeArtifact

- **类型**: `function`
- **签名**: `(parts: readonly Uint8Array[], byteLength?: number) => TapeArtifact`
- **说明**: Wrap container parts (or one contiguous container) without copying them.

### TapeArtifact

- **类型**: `interface`
- **签名**: `interface TapeArtifact { byteLength; digest; bytes; chunks }`
- **说明**: A streamable `.rhitape` container.

| 成员 | 必填 | 类型 |
|---|---|---|
| `byteLength` | 是 | `number` |
| `digest` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |
| `chunks` | 是 | `(chunkBytes: number) => Iterable<{ readonly offset: number; readonly bytes: Uint8Ar…` |

### TapeBlob

- **类型**: `interface`
- **签名**: `interface TapeBlob { hash; bytes; compression }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hash` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |
| `compression` | 是 | `TapeBlobCompression` |

### TapeBlobCompression

- **类型**: `type`
- **签名**: `type TapeBlobCompression = 'none' | 'gzip'`

### TapeBlobEntry

- **类型**: `interface`
- **签名**: `interface TapeBlobEntry { hash; offset; length; compression; digest }`
- **说明**: One blob-table row: where a payload lives in the container and its SHA-256.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hash` | 是 | `string` |
| `offset` | 是 | `number` |
| `length` | 是 | `number` |
| `compression` | 是 | `TapeBlobCompression` |
| `digest` | 是 | `string` |

### TapeChunk

- **类型**: `interface`
- **签名**: `interface TapeChunk { offset; length; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `length` | 是 | `number` |
| `digest` | 是 | `string` |

### TapeContainerIndex

- **类型**: `interface`
- **签名**: `interface TapeContainerIndex { header; bootstrap; events; blobs; payloadStart; byteLength }`
- **说明**: The validated container index; blob payloads are located, not resident.

| 成员 | 必填 | 类型 |
|---|---|---|
| `header` | 是 | `Tape['header']` |
| `bootstrap` | 是 | `Tape['bootstrap']` |
| `events` | 是 | `readonly RhiCallEvent[]` |
| `blobs` | 是 | `readonly TapeBlobEntry[]` |
| `payloadStart` | 是 | `number` |
| `byteLength` | 是 | `number` |

### TapeDiffOptions

- **类型**: `interface`
- **签名**: `interface TapeDiffOptions { label?; maeThreshold?; maxPasses?; includeHeatmap?; heatmapScale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string` |
| `maeThreshold` | 否 | `number` |
| `maxPasses` | 否 | `number` |
| `includeHeatmap` | 否 | `boolean` |
| `heatmapScale` | 否 | `number` |

### TapeDiffResult

- **类型**: `interface`
- **签名**: `interface TapeDiffResult { summary; passes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `summary` | 是 | `TapeDiffSummary` |
| `passes` | 是 | `readonly PassDiffEntry[]` |

### TapeDiffSource

- **类型**: `interface`
- **签名**: `interface TapeDiffSource { model; session }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `model` | 是 | `FrameModel` |
| `session` | 是 | `Pick<ReplaySession, 'readResourceAtWork'>` |

### TapeDiffSummary

- **类型**: `interface`
- **签名**: `interface TapeDiffSummary { matchedPassCount; comparedPassCount; divergedPassCount; baselineOnlyPasses; candidateOnlyPasses; firstDivergingPass; maeThreshold }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `matchedPassCount` | 是 | `number` |
| `comparedPassCount` | 是 | `number` |
| `divergedPassCount` | 是 | `number` |
| `baselineOnlyPasses` | 是 | `readonly string[]` |
| `candidateOnlyPasses` | 是 | `readonly string[]` |
| `firstDivergingPass` | 是 | `PassDiffEntry \| null` |
| `maeThreshold` | 是 | `number` |

### tapeDigest

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => string`

### TapeEncodeOptions

- **类型**: `interface`
- **签名**: `interface TapeEncodeOptions { compression? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `compression` | 否 | `TapeBlobCompression \| 'auto'` |

### TapeIndex

- **类型**: `interface`
- **签名**: `interface TapeIndex { passes; works; resources; eventKinds; passIndexByEvent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passes` | 是 | `readonly TapePassEntry[]` |
| `works` | 是 | `readonly TapeWorkEntry[]` |
| `resources` | 是 | `readonly TapeResourceEntry[]` |
| `eventKinds` | 是 | `readonly EventKind[]` |
| `passIndexByEvent` | 是 | `readonly number[]` |

### TapePassEntry

- **类型**: `interface`
- **签名**: `interface TapePassEntry { passIndex; kind; beginEventIndex; endEventIndex; workIndices }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passIndex` | 是 | `number` |
| `kind` | 是 | `'render' \| 'compute'` |
| `beginEventIndex` | 是 | `number` |
| `endEventIndex` | 是 | `number \| undefined` |
| `workIndices` | 是 | `readonly number[]` |

### TapeResourceEntry

- **类型**: `interface`
- **签名**: `interface TapeResourceEntry { resourceId; kind; origin; createEventIndex; destroyEventIndex }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resourceId` | 是 | `string` |
| `kind` | 是 | `ResourceKind` |
| `origin` | 是 | `'bootstrap' \| 'frame'` |
| `createEventIndex` | 是 | `number \| undefined` |
| `destroyEventIndex` | 是 | `number \| undefined` |

### TapeWorkEntry

- **类型**: `interface`
- **签名**: `interface TapeWorkEntry { workIndex; eventIndex; passIndex; kind }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `workIndex` | 是 | `number` |
| `eventIndex` | 是 | `number` |
| `passIndex` | 是 | `number` |
| `kind` | 是 | `(typeof workEventKinds)[number]` |

### TemporalStabilityReport

- **类型**: `interface`
- **签名**: `interface TemporalStabilityReport { frameCount; avgMad; maxMad; maxPixelDiff; pctGt5Max; pctGt15Max; meanLumaSpan; macro8, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameCount` | 是 | `number` |
| `avgMad` | 是 | `number` |
| `maxMad` | 是 | `number` |
| `maxPixelDiff` | 是 | `number` |
| `pctGt5Max` | 是 | `number` |
| `pctGt15Max` | 是 | `number` |
| `meanLumaSpan` | 是 | `number` |
| `macro8` | 是 | `MacroBlockTemporalStats` |
| `macro16` | 是 | `MacroBlockTemporalStats` |

### TextureSubresource

- **类型**: `interface`
- **签名**: `interface TextureSubresource { mipLevel; arrayLayer; aspect? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mipLevel` | 是 | `number` |
| `arrayLayer` | 是 | `number` |
| `aspect` | 否 | `GPUTextureAspect` |

### TimestampCoverage

- **类型**: `interface`
- **签名**: `interface TimestampCoverage { complete; missingPasses }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `complete` | 是 | `boolean` |
| `missingPasses` | 是 | `readonly MissingPassTimestamps[]` |

### TimingStats

- **类型**: `interface`
- **签名**: `interface TimingStats { count; min; p50; p95; max; mean; stddev }`
- **说明**: Distribution of one measured quantity over the measured replays, in nanoseconds.

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `min` | 是 | `number` |
| `p50` | 是 | `number` |
| `p95` | 是 | `number` |
| `max` | 是 | `number` |
| `mean` | 是 | `number` |
| `stddev` | 是 | `number` |

### TlasDescriptor

- **类型**: `interface`
- **签名**: `interface TlasDescriptor { label?; maxInstances; preference?; updateMode? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string \| undefined` |
| `maxInstances` | 是 | `number` |
| `preference` | 否 | `AccelerationStructureBuildPreference \| undefined` |
| `updateMode` | 否 | `AccelerationStructureUpdateMode \| undefined` |

### toRgba8

- **类型**: `function`
- **签名**: `(image: FloatImage, options?: DisplayOptions) => Uint8Array`

### traceSinglePixelOnGrid

- **类型**: `function`
- **签名**: `(grid: TsrFrameDiagnosticGrid, frameEntry: TsrCapturedFrameEntry | undefined, submittedFrame: number, view: string, x: number, y: number) => TsrPixelTraceRecord`

### traceTsrPixel

- **类型**: `function`
- **签名**: `(bundle: TsrRunBundle, options: TraceTsrPixelOptions) => Promise<TsrPixelTraceOutput>`

### TraceTsrPixelOptions

- **类型**: `interface`
- **签名**: `interface TraceTsrPixelOptions { view?; submittedFrame; outputXY; patchRadius?; trackFrames?; openGridForFrame }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 否 | `string` |
| `submittedFrame` | 是 | `number` |
| `outputXY` | 是 | `readonly [number, number]` |
| `patchRadius` | 否 | `number` |
| `trackFrames` | 否 | `number` |
| `openGridForFrame` | 是 | `( frame: number, entry: TsrCapturedFrameEntry \| undefined, ) => Promise<TsrFrameDiagnosticGrid \| nu…` |

### TSR_DIAG_ENCODED_NO_BOUNDARY

- **类型**: `const`
- **签名**: `67092485`

### TSR_DIAG_IDENTITY_JACOBIAN

- **类型**: `const`
- **签名**: `2139062143`

### TSR_DIAG_RF_FLAG_DISOCCLUDED

- **类型**: `const`
- **签名**: `134217728`

### TSR_DIAG_RF_FLAG_HOLE_FILLED

- **类型**: `const`
- **签名**: `536870912`

### TSR_DIAG_RF_FLAG_OFFSCREEN

- **类型**: `const`
- **签名**: `67108864`

### TSR_DIAG_RF_FLAG_PIXEL_ANIM

- **类型**: `const`
- **签名**: `268435456`

### TSR_DIAG_RF_FLAG_RESURRECTED

- **类型**: `const`
- **签名**: `1073741824`

### TSR_DIAG_RF_FLAG_TRUSTED_JACOBIAN

- **类型**: `const`
- **签名**: `2147483648`

### TSR_DIAG_ZERO_JACOBIAN

- **类型**: `const`
- **签名**: `2139062143`

### TSR_DIAGNOSTIC_LAYERS

- **类型**: `const`
- **签名**: `readonly TsrDiagnosticLayerName[]`

### TSR_FEATURE_FLAG_INPUT_DILATED_PREV

- **类型**: `const`
- **签名**: `1`

### TSR_FEATURE_FLAG_PIXEL_ANIMATION_CLAMP

- **类型**: `const`
- **签名**: `8`

### TSR_FEATURE_FLAG_REPROJECTION_FIELD

- **类型**: `const`
- **签名**: `2`

### TSR_FEATURE_FLAG_THIN_GEOMETRY

- **类型**: `const`
- **签名**: `4`

### TsrAttributedValue

- **类型**: `interface`
- **签名**: `interface TsrAttributedValue { value; provenance; workIndex; passLabel; pipelineEntryPoint; resourceId; textureLabel; binding, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `T \| null` |
| `provenance` | 是 | `TsrValueProvenance` |
| `workIndex` | 是 | `number \| null` |
| `passLabel` | 是 | `string \| null` |
| `pipelineEntryPoint` | 是 | `string \| null` |
| `resourceId` | 是 | `string \| null` |
| `textureLabel` | 是 | `string \| null` |
| `binding` | 是 | `{ readonly group: number; readonly binding: number } \| null` |
| `channels` | 是 | `string` |
| `reason` | 否 | `string` |

### TsrCapturedFrameEntry

- **类型**: `interface`
- **签名**: `interface TsrCapturedFrameEntry { view?; tapeBytes?; historyStripped?; measuredBlend? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 否 | `string` |
| `tapeBytes` | 否 | `Uint8Array` |
| `historyStripped` | 否 | `boolean` |
| `measuredBlend` | 否 | `TsrMeasuredBlendFrame` |

### TsrCiExecutionLedgerReport

- **类型**: `interface`
- **签名**: `interface TsrCiExecutionLedgerReport { passed; executedCount; skippedCount; fallbackCount; failures; lanes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passed` | 是 | `boolean` |
| `executedCount` | 是 | `number` |
| `skippedCount` | 是 | `number` |
| `fallbackCount` | 是 | `number` |
| `failures` | 是 | `readonly string[]` |
| `lanes` | 是 | `readonly TsrCiLaneRecord[]` |

### TsrCiLaneRecord

- **类型**: `interface`
- **签名**: `interface TsrCiLaneRecord { id; execution; executionChannel?; required; status; antialiasMode; expectedFrames; completedFrames, … (+15) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `execution` | 是 | `'compute' \| 'raster' \| 'host'` |
| `executionChannel` | 否 | `'compute' \| 'raster' \| 'host'` |
| `required` | 是 | `boolean` |
| `status` | 是 | `'executed' \| 'skipped' \| 'fallback'` |
| `antialiasMode` | 是 | `TsrReportedAntialiasMode` |
| `expectedFrames` | 是 | `number` |
| `completedFrames` | 是 | `number` |
| `reason` | 否 | `string` |
| `jobName` | 否 | `string` |
| `commitSha` | 否 | `string` |
| `deviceBackend` | 否 | `string` |
| `gpuBackend` | 否 | `string` |
| `expectedEntryPoints` | 否 | `readonly string[]` |
| `shaderEntryPoints` | 否 | `readonly string[]` |
| `bindingSummary` | 否 | `string` |
| `gpuSubmissions` | 否 | `number` |
| `expectedDrawSubmissions` | 否 | `number` |
| `drawSubmissions` | 否 | `number` |
| `readbackSubmissions` | 否 | `number` |
| `expectedReadbacks` | 否 | `number` |
| `completedReadbacks` | 否 | `number` |
| `requireStructuredMetadata` | 否 | `boolean` |

### TsrConvergenceEventMetrics

- **类型**: `interface`
- **签名**: `interface TsrConvergenceEventMetrics { trigger; startFrame; observedFrames; converged; firstConvergedOffset; firstConvergedFrame; convergenceMs; secondaryRegression, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `trigger` | 是 | `TsrConvergenceTrigger` |
| `startFrame` | 是 | `number` |
| `observedFrames` | 是 | `number` |
| `converged` | 是 | `boolean` |
| `firstConvergedOffset` | 是 | `number \| null` |
| `firstConvergedFrame` | 是 | `number \| null` |
| `convergenceMs` | 是 | `number \| null` |
| `secondaryRegression` | 是 | `boolean` |
| `initialMeanMae` | 是 | `number` |
| `settledMeanMae` | 是 | `number` |
| `settledP95Error` | 是 | `number` |
| `settledP99Error` | 是 | `number` |
| `settledWorstTileMae` | 是 | `number` |
| `settledWorstTileOrigin` | 是 | `readonly [number, number]` |

### TsrConvergenceTrigger

- **类型**: `type`
- **签名**: `type TsrConvergenceTrigger = 'motion-stop' | 'camera-cut' | 'resolution-jump'`

### TsrDecodedFeatureFlags

- **类型**: `interface`
- **签名**: `interface TsrDecodedFeatureFlags { rawMask; inputDilatedPrev; reprojectionFieldEnabled; thinGeometryEnabled; pixelAnimationClampEnabled }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rawMask` | 是 | `number` |
| `inputDilatedPrev` | 是 | `boolean` |
| `reprojectionFieldEnabled` | 是 | `boolean` |
| `thinGeometryEnabled` | 是 | `boolean` |
| `pixelAnimationClampEnabled` | 是 | `boolean` |

### TsrDecodedParams

- **类型**: `interface`
- **签名**: `interface TsrDecodedParams { jitterUv; previousJitterUv; inputSize; previousInputSize; historyValid; analysisValid; frameIndex; hasSecondary, … (+25) }`

### TsrDecodedThinParams

- **类型**: `interface`
- **签名**: `interface TsrDecodedThinParams { inputWidth; inputHeight; prevInputWidth; prevInputHeight; shadingRangeCode; gbufferMode; flags; frameRandom, … (+19) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `inputWidth` | 是 | `number` |
| `inputHeight` | 是 | `number` |
| `prevInputWidth` | 是 | `number` |
| `prevInputHeight` | 是 | `number` |
| `shadingRangeCode` | 是 | `number` |
| `gbufferMode` | 是 | `number` |
| `flags` | 是 | `number` |
| `frameRandom` | 是 | `number` |
| `historyValid` | 是 | `boolean` |
| `useIntensityLine` | 是 | `boolean` |
| `useTranslucencyBit` | 是 | `boolean` |
| `hasSeparateTranslucency` | 是 | `boolean` |
| `hasMaterialInput` | 是 | `boolean` |
| `prevUseIntensityLine` | 是 | `boolean` |
| `prevUseTranslucencyBit` | 是 | `boolean` |
| `hasSeparateOpaque` | 是 | `boolean` |
| `coverageBitWidth` | 是 | `6 \| 7 \| 8` |
| `maxRelaxationWeight` | 是 | `number` |
| `minKeepLineContrast` | 是 | `number` |
| `highContrastLineWeight` | 是 | `number` |
| `errorMultiplier` | 是 | `number` |
| `lineFadeRate` | 是 | `number` |
| `lineFadeRateInsideRegion` | 是 | `number` |
| `translucencyRejectionThreshold` | 是 | `number` |
| `exposureScale` | 是 | `number` |
| `transValidRect` | 是 | `readonly [number, number, number, number]` |
| `bindingsVerified` | 是 | `boolean` |

### TsrDegradationClassificationOptions

- **类型**: `interface`
- **签名**: `interface TsrDegradationClassificationOptions { overshootPeakCeiling? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `overshootPeakCeiling` | 否 | `number` |

### TsrDegradationKind

- **类型**: `type`
- **签名**: `type TsrDegradationKind = | 'healthy' | 'wrong-velocity' | 'stale-history' | 'rejected-all-history' | 'extra-blur' | 'overshoot-sharpening' | 'incomplete-or-mode-mismatch'`

### TsrDiagHistoryUpdateQuota

- **类型**: `interface`
- **签名**: `interface TsrDiagHistoryUpdateQuota { actualHistoryRatio; maxSampleCount; sampleQuotaN; hysteresisH; velocityClampAmplitude; invVelocityThreshold; rejectionFactor }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `actualHistoryRatio` | 是 | `number` |
| `maxSampleCount` | 是 | `number` |
| `sampleQuotaN` | 是 | `number` |
| `hysteresisH` | 是 | `number` |
| `velocityClampAmplitude` | 是 | `number` |
| `invVelocityThreshold` | 是 | `number` |
| `rejectionFactor` | 是 | `number` |

### TsrDiagMaterialClassLabel

- **类型**: `type`
- **签名**: `type TsrDiagMaterialClassLabel = | 'none' | 'unlit' | 'regular-lit' | 'two-sided-foliage' | 'hair' | 'unclassified-custom' | 'missing'`

### TsrDiagnosticFailureCode

- **类型**: `type`
- **签名**: `type TsrDiagnosticFailureCode = | 'none' | 'wrong-velocity' | 'stale-history' | 'rejected-all-history' | 'extra-blur' | 'overshoot-sharpening' | 'missing-history-attribution-limited' | 'incomplete-or…`

### TsrDiagnosticLayerImage

- **类型**: `interface`
- **签名**: `interface TsrDiagnosticLayerImage { layer; width; height; rgba8 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `layer` | 是 | `TsrDiagnosticLayerName` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `rgba8` | 是 | `Uint8Array` |

### TsrDiagnosticLayerName

- **类型**: `type`
- **签名**: `type TsrDiagnosticLayerName = | 'overview' | 'accumulated-samples' | 'parallax-disocclusion' | 'rejection-mask' | 'clamp-mask' | 'resurrection-mask' | 'spatial-aa-mask' | 'flicker-heuristic' | 'repro…`

### TsrDiagUpdateQuality

- **类型**: `type`
- **签名**: `type TsrDiagUpdateQuality = 'low' | 'medium' | 'high' | 'epic'`

### TsrFirstDeviationStep

- **类型**: `type`
- **签名**: `type TsrFirstDeviationStep = | 'none' | 'reference-unavailable' | 'history-missing-unseeded' | 'input-velocity-or-dilate' | 'reprojection-or-disocclusion' | 'moire-anti-flicker' | 'shading-rejection-…`

### TsrFlickerMetrics

- **类型**: `interface`
- **签名**: `interface TsrFlickerMetrics { trackedPairs; meanErrorDelta; p95ErrorDelta; worstTileMeanDelta; worstTileOrigin; alternatingRatio; peakErrorDelta; worstFrame, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `trackedPairs` | 是 | `number` |
| `meanErrorDelta` | 是 | `number` |
| `p95ErrorDelta` | 是 | `number` |
| `worstTileMeanDelta` | 是 | `number` |
| `worstTileOrigin` | 是 | `readonly [number, number] \| null` |
| `alternatingRatio` | 是 | `number` |
| `peakErrorDelta` | 是 | `number` |
| `worstFrame` | 是 | `number \| null` |
| `worstPixel` | 是 | `readonly [number, number] \| null` |

### TsrFrameDiagnosticGrid

- **类型**: `interface`
- **签名**: `interface TsrFrameDiagnosticGrid { params; model; unseededIds; scene; dilated; dilateEdge; reprojectionField; inputGcs, … (+26) }`

### TsrGhostingMetrics

- **类型**: `interface`
- **签名**: `interface TsrGhostingMetrics { status; recovered; evaluatedPixelFrames; lowContrastExcludedCount; peakResidual; peakFrame; peakPixel; exceedPixelFrames, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'clean' \| 'recovered' \| 'unrecovered'` |
| `recovered` | 是 | `boolean` |
| `evaluatedPixelFrames` | 是 | `number` |
| `lowContrastExcludedCount` | 是 | `number` |
| `peakResidual` | 是 | `number` |
| `peakFrame` | 是 | `number \| null` |
| `peakPixel` | 是 | `readonly [number, number] \| null` |
| `exceedPixelFrames` | 是 | `number` |
| `peakExceedAreaRatio` | 是 | `number` |
| `firstExceedFrame` | 是 | `number \| null` |
| `lastExceedFrame` | 是 | `number \| null` |
| `maxConsecutiveFrames` | 是 | `number` |
| `recoveryFrames` | 是 | `number \| null` |
| `recoveryMs` | 是 | `number \| null` |

### TsrGhostingThresholds

- **类型**: `interface`
- **签名**: `interface TsrGhostingThresholds { minColorDelta?; residualTolerance? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `minColorDelta` | 否 | `number` |
| `residualTolerance` | 否 | `number` |

### TsrMeasuredBlendFrame

- **类型**: `interface`
- **签名**: `interface TsrMeasuredBlendFrame { width; height; regionOrigin?; regionSize?; pixels }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `regionOrigin` | 否 | `readonly [number, number]` |
| `regionSize` | 否 | `readonly [number, number]` |
| `pixels` | 是 | `\| ReadonlyMap<string, TsrMeasuredBlendPixel> \| Readonly<Record<string, TsrMeasuredBlendPixel>>` |

### TsrMeasuredBlendPixel

- **类型**: `interface`
- **签名**: `interface TsrMeasuredBlendPixel { currentFilteredRgb; rawHistoryRgb; clampedHistoryRgb; blendedHistoryRgb; normalizedHistoryWeight; normalizedCurrentWeight; finalOutputRgb; disoccluded?, … (+5) }`
- **说明**: Optional bounded GPU diagnostic blend record captured directly during diagnostic mode.

| 成员 | 必填 | 类型 |
|---|---|---|
| `currentFilteredRgb` | 是 | `readonly [number, number, number]` |
| `rawHistoryRgb` | 是 | `readonly [number, number, number]` |
| `clampedHistoryRgb` | 是 | `readonly [number, number, number]` |
| `blendedHistoryRgb` | 是 | `readonly [number, number, number]` |
| `normalizedHistoryWeight` | 是 | `number` |
| `normalizedCurrentWeight` | 是 | `number` |
| `finalOutputRgb` | 是 | `readonly [number, number, number]` |
| `disoccluded` | 否 | `boolean` |
| `historySampleValid` | 否 | `boolean` |
| `resurrected` | 否 | `boolean` |
| `workIndex` | 否 | `number` |
| `resourceId` | 否 | `string` |
| `textureLabel` | 否 | `string` |

### TsrPersistedFrameManifest

- **类型**: `interface`
- **签名**: `interface TsrPersistedFrameManifest { submittedFrame; view?; deltaSeconds; phase; antialiasMode; renderScale; inputWidth; inputHeight, … (+19) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `submittedFrame` | 是 | `number` |
| `view` | 否 | `string` |
| `deltaSeconds` | 是 | `number` |
| `phase` | 是 | `TsrTrajectoryPhase` |
| `antialiasMode` | 是 | `TsrReportedAntialiasMode` |
| `renderScale` | 是 | `number` |
| `inputWidth` | 是 | `number` |
| `inputHeight` | 是 | `number` |
| `outputWidth` | 是 | `number` |
| `outputHeight` | 是 | `number` |
| `jitterPixels` | 是 | `readonly [number, number]` |
| `seed` | 是 | `number` |
| `channels` | 是 | `3 \| 4` |
| `outputLinearFile` | 否 | `string` |
| `outputLinearInline` | 否 | `readonly number[]` |
| `referenceLinearFile` | 否 | `string` |
| `referenceLinearInline` | 否 | `readonly number[]` |
| `disoccludedMaskInline` | 否 | `readonly number[]` |
| `oldForegroundRgbInline` | 否 | `readonly number[]` |
| `movingRoiMaskInline` | 否 | `readonly number[]` |
| `thinLineMaskInline` | 否 | `readonly number[]` |
| `trackedSurfaces` | 否 | `readonly TsrTrackedSurfaceSample[]` |
| `convergenceTrigger` | 否 | `TsrConvergenceTrigger` |
| `tapePath` | 否 | `string` |
| `tapeDigest` | 否 | `string` |
| `historyStripped` | 否 | `boolean` |
| `measuredBlend` | 否 | `{ readonly width: number; readonly height: number; readonly pixels: Readonly<Record<string, TsrMeas…` |

### TsrPersistedRunManifest

- **类型**: `interface`
- **签名**: `interface TsrPersistedRunManifest { schemaVersion; runId; backend; execution; defaultView?; evaluationOptions?; frames }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'tsr-run/1'` |
| `runId` | 是 | `string` |
| `backend` | 是 | `string` |
| `execution` | 是 | `'compute' \| 'raster'` |
| `defaultView` | 否 | `string` |
| `evaluationOptions` | 否 | `TsrTrajectoryEvaluationOptions` |
| `frames` | 是 | `readonly TsrPersistedFrameManifest[]` |

### TsrPixelAddressingTrace

- **类型**: `interface`
- **签名**: `interface TsrPixelAddressingTrace { rawFeatureFlagsMask; flags; validRects; physicalTextureSizes; appliedPreviousJitterUv; previousTemporalVelocityScale; velocityScaleDomain; analyzeStage, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rawFeatureFlagsMask` | 是 | `number` |
| `flags` | 是 | `TsrDecodedFeatureFlags` |
| `validRects` | 是 | `{ readonly input: readonly [0, 0, number, number]; readonly previousInput: readonly [0, 0, number, …` |
| `physicalTextureSizes` | 是 | `{ readonly scene: readonly [number, number] \| null; readonly previousTemporal: readonly [number, nu…` |
| `appliedPreviousJitterUv` | 是 | `readonly [number, number]` |
| `previousTemporalVelocityScale` | 是 | `readonly [number, number]` |
| `velocityScaleDomain` | 是 | `'output-extent' \| 'previous-temporal-texture-extent'` |
| `analyzeStage` | 是 | `TsrTemporalTapFootprint & { readonly previousGuideUv: readonly [number, number]; readonly previousM…` |
| `reconstructStage` | 是 | `TsrTemporalTapFootprint & { readonly parallaxAccepted: boolean \| null; readonly parallaxAcceptedPro…` |
| `bitMatch` | 是 | `{ readonly layoutBitMatchesSecondaryCoverageContract: boolean \| null; readonly previousTemporalPhys…` |

### TsrPixelOcclusionReprojectionTrace

- **类型**: `interface`
- **签名**: `interface TsrPixelOcclusionReprojectionTrace { atomicPathActive; atomicInputExtent; prevAtomicsByteLength; winningAtomicWordSlice0; winningAtomicWordSlice1; winningPrevClosestDeviceZ; decodedHoleFillPixelVelocity; originalDilatedVectorEncoded, … (+20) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `atomicPathActive` | 是 | `boolean` |
| `atomicInputExtent` | 是 | `readonly [number, number] \| null` |
| `prevAtomicsByteLength` | 是 | `number \| null` |
| `winningAtomicWordSlice0` | 是 | `number \| null` |
| `winningAtomicWordSlice1` | 是 | `number \| null` |
| `winningPrevClosestDeviceZ` | 是 | `number \| null` |
| `decodedHoleFillPixelVelocity` | 是 | `readonly [number, number] \| null` |
| `originalDilatedVectorEncoded` | 是 | `number \| null` |
| `originalDilatedMotionUv` | 是 | `readonly [number, number] \| null` |
| `consumedVectorEncoded` | 是 | `number \| null` |
| `consumedBaseMotionUv` | 是 | `readonly [number, number] \| null` |
| `holeFillActive` | 是 | `boolean \| null` |
| `parallaxDisoccluded` | 是 | `boolean \| null` |
| `resurrectedFieldOverridden` | 是 | `boolean \| null` |
| `trustedJacobian` | 是 | `boolean \| null` |
| `consumedEncodedJacobian` | 是 | `number \| null` |
| `decodedJacobian2x2` | 是 | `readonly [number, number, number, number] \| null` |
| `consumedEncodedBoundary` | 是 | `number \| null` |
| `decodedBoundaryOffset` | 是 | `readonly [number, number] \| null` |
| `decodedBoundaryVector` | 是 | `readonly [number, number] \| null` |
| `appliedBoundaryDilateOffset` | 是 | `readonly [number, number]` |
| `shiftedInputPixel` | 是 | `readonly [number, number]` |
| `correctedPreviousUv` | 是 | `readonly [number, number]` |
| `kernelUpscaleCorrection` | 是 | `number` |
| `effectiveInputToHistoryFactor` | 是 | `number` |
| `guidePreviousUv` | 是 | `readonly [number, number]` |
| `moirePreviousXY` | 是 | `readonly [number, number] \| null` |
| `coverageInputPixel` | 是 | `readonly [number, number] \| null` |

### TsrPixelStage233Trace

- **类型**: `interface`
- **签名**: `interface TsrPixelStage233Trace { candidateTileOrigin; candidateTileTriggered; candidateTileTriggerProvenance; pixelWinner; resurrectionDecisionBit; projectionUsed; sampledColorSource; snapshotSlotIndex, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateTileOrigin` | 是 | `readonly [number, number]` |
| `candidateTileTriggered` | 是 | `boolean \| null` |
| `candidateTileTriggerProvenance` | 是 | `TsrValueProvenance` |
| `pixelWinner` | 是 | `'resurrection' \| 'previous-frame' \| 'current-only' \| 'missing'` |
| `resurrectionDecisionBit` | 是 | `boolean` |
| `projectionUsed` | 是 | `\| 'resurrection-clip' \| 'reprojection-field' \| 'dilated-motion' \| 'missing'` |
| `sampledColorSource` | 是 | `\| 'resurrected-color' \| 'previous-color' \| 'current-filtered-only' \| 'missing'` |
| `snapshotSlotIndex` | 是 | `0 \| 1 \| null` |
| `snapshotAgeFrames` | 是 | `number \| null` |
| `prevPreExposureRatio` | 是 | `number` |
| `resurrectionPreExposureRatio` | 是 | `number` |
| `pixelAnimationActive` | 是 | `boolean` |
| `pixelAnimationSource` | 是 | `\| 'reprojection-field-bit' \| 'decimate-mask-bit' \| 'disabled-by-flag' \| 'none'` |
| `translucencyInputState` | 是 | `\| 'separate-translucency-composed' \| 'in-place-transparent-no-separate-input' \| 'opaque-only'` |
| `translucencyValidRect` | 是 | `readonly [number, number, number, number]` |

### TsrPixelStage234Trace

- **类型**: `interface`
- **签名**: `interface TsrPixelStage234Trace { actualHistoryRatio; inputResolutionFraction; maxSampleCount; sampleQuotaN; hysteresisH; velocityClampAmplitude; invVelocityThreshold; rejectionFactor, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `actualHistoryRatio` | 是 | `number` |
| `inputResolutionFraction` | 是 | `number` |
| `maxSampleCount` | 是 | `number` |
| `sampleQuotaN` | 是 | `number` |
| `hysteresisH` | 是 | `number` |
| `velocityClampAmplitude` | 是 | `number` |
| `invVelocityThreshold` | 是 | `number` |
| `rejectionFactor` | 是 | `number` |
| `theoricRejectionBlend` | 是 | `number` |
| `updateQuality` | 是 | `TsrDiagUpdateQuality` |
| `samplePattern` | 是 | `'plus-5tap' \| 'plus-move-far'` |
| `spatialAaQuality` | 是 | `0 \| 1 \| 2` |
| `spatialAaIterations` | 是 | `0 \| 3 \| 8` |
| `selectedKernelType` | 是 | `'coarse' \| 'blended' \| 'ideal-fine'` |
| `kernelLerpFactor` | 是 | `number` |
| `hdrNormalizedCurrentShare` | 是 | `number \| null` |
| `colorShareProvenance` | 是 | `TsrValueProvenance` |
| `unweightedValiditySum` | 是 | `number \| null` |
| `quantized8BitValidityByte` | 是 | `number \| null` |
| `quantized8BitValidity` | 是 | `number \| null` |
| `validityProvenance` | 是 | `TsrValueProvenance` |

### TsrPixelStage235FieldProvenance

- **类型**: `interface`
- **签名**: `interface TsrPixelStage235FieldProvenance { currentCoverage; previousCoverageLanding; previousCoverage; historyCoverageOutput; thinGeometry; clampBox }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `currentCoverage` | 是 | `TsrValueProvenance` |
| `previousCoverageLanding` | 是 | `TsrValueProvenance` |
| `previousCoverage` | 是 | `TsrValueProvenance` |
| `historyCoverageOutput` | 是 | `TsrValueProvenance` |
| `thinGeometry` | 是 | `TsrValueProvenance` |
| `clampBox` | 是 | `TsrValueProvenance` |

### TsrPixelStage235Trace

- **类型**: `interface`
- **签名**: `interface TsrPixelStage235Trace { thinGeometryActive; thinGeometryState; materialClassCode; materialClassLabel; encodedMaterialCoverage; currentDilatedCoverage; previousCoverageSamplePx; previousCoverageOffScreen, … (+17) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `thinGeometryActive` | 是 | `boolean` |
| `thinGeometryState` | 是 | `'feature-disabled' \| 'active-measured' \| 'active-evidence-missing'` |
| `materialClassCode` | 是 | `number \| null` |
| `materialClassLabel` | 是 | `TsrDiagMaterialClassLabel` |
| `encodedMaterialCoverage` | 是 | `number \| null` |
| `currentDilatedCoverage` | 是 | `number \| null` |
| `previousCoverageSamplePx` | 是 | `readonly [number, number] \| null` |
| `previousCoverageOffScreen` | 是 | `boolean \| null` |
| `previousCoverageRawByte` | 是 | `number \| null` |
| `previousCoverageDecoded` | 是 | `number \| null` |
| `updatedHistoryCoverageRawByte` | 是 | `number \| null` |
| `updatedHistoryCoverage` | 是 | `number \| null` |
| `auxiliaryUnpackedCoverageG` | 是 | `number \| null` |
| `hadTranslucencyBit` | 是 | `boolean \| null` |
| `highContrastLineBit` | 是 | `boolean \| null` |
| `sameDistribution` | 是 | `boolean \| null` |
| `pixelAnimationExcluded` | 是 | `boolean \| null` |
| `historyRelaxationWeight` | 是 | `number \| null` |
| `relaxationAboveGate` | 是 | `boolean \| null` |
| `isClusterHoleRegion` | 是 | `boolean \| null` |
| `clampBoxEnergyRgb` | 是 | `readonly [number, number, number] \| null` |
| `clampMinFactor` | 是 | `number \| null` |
| `clampDeltaRgb` | 是 | `readonly [number, number, number] \| null` |
| `fieldProvenance` | 是 | `TsrPixelStage235FieldProvenance` |
| `provenance` | 是 | `TsrValueProvenance` |

### TsrPixelTraceOutput

- **类型**: `interface`
- **签名**: `interface TsrPixelTraceOutput { kind; runId; backend; view; submittedFrame; outputXY; failureCode; replayCommand, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'tsr-pixel-trace'` |
| `runId` | 是 | `string` |
| `backend` | 是 | `string` |
| `view` | 是 | `string` |
| `submittedFrame` | 是 | `number` |
| `outputXY` | 是 | `readonly [number, number]` |
| `failureCode` | 是 | `TsrDiagnosticFailureCode` |
| `replayCommand` | 是 | `string` |
| `viewLink` | 是 | `string` |
| `center` | 是 | `TsrPixelTraceRecord` |
| `patch` | 是 | `readonly TsrPixelTraceRecord[]` |
| `surfaceTrack` | 是 | `readonly { readonly submittedFrame: number; readonly trackedOutputXY: readonly [number, number]; re…` |

### TsrPixelTraceRecord

- **类型**: `interface`
- **签名**: `interface TsrPixelTraceRecord { submittedFrame; view; outputXY; dimensions; jitter; velocity; depth; landing, … (+16) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `submittedFrame` | 是 | `number` |
| `view` | 是 | `string` |
| `outputXY` | 是 | `readonly [number, number]` |
| `dimensions` | 是 | `{ readonly inputWidth: number; readonly inputHeight: number; readonly previousInputWidth: number; r…` |
| `jitter` | 是 | `{ readonly currentUv: readonly [number, number]; readonly currentInputPixels: readonly [number, num…` |
| `velocity` | 是 | `{ readonly units: 'uv-and-output-pixels'; readonly dilatedMotionUv: readonly [number, number]; read…` |
| `depth` | 是 | `{ readonly viewDepth: number; readonly validDepth: boolean; readonly depthEdge: boolean; }` |
| `landing` | 是 | `{ readonly outputUv: readonly [number, number]; readonly jitteredInputUv: readonly [number, number]…` |
| `addressing` | 是 | `TsrPixelAddressingTrace` |
| `occlusionAndReprojectionField` | 否 | `TsrPixelOcclusionReprojectionTrace` |
| `stage231` | 否 | `TsrPixelAddressingTrace` |
| `stage232` | 否 | `TsrPixelOcclusionReprojectionTrace` |
| `stage233` | 否 | `TsrPixelStage233Trace` |
| `stage234` | 否 | `TsrPixelStage234Trace` |
| `stage235` | 否 | `TsrPixelStage235Trace` |
| `stageAudit` | 否 | `readonly TsrStageStepAudit[]` |
| `validityAndRejection` | 是 | `{ readonly historyValidParam: boolean; readonly analysisValidParam: boolean; readonly disoccluded: …` |
| `antiFlicker` | 是 | `{ readonly moireLuma: number; readonly moireGradient: number; readonly moireTotalVariation: number;…` |
| `accumulation` | 是 | `{ readonly previousValidity: TsrAttributedValue<number>; readonly clampedPrevValidity: TsrAttribute…` |
| `historySource` | 是 | `{ readonly kind: \| 'previous-frame' \| 'resurrection-snapshot' \| 'rejected-current-only' \| 'missing-…` |
| `finalBlend` | 是 | `{ readonly currentFilteredColor: TsrAttributedValue<readonly [number, number, number]>; readonly ra…` |
| `attributionLimited` | 是 | `boolean` |
| `attributionLimitedStep` | 是 | `string \| null` |
| `firstDeviation` | 是 | `{ readonly step: TsrFirstDeviationStep; readonly detail: string; }` |

### TsrReplayedStageTexels

- **类型**: `interface`
- **签名**: `interface TsrReplayedStageTexels { width; height; format; resourceId; textureLabel; workIndex; passLabel; entryPoint, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `string` |
| `resourceId` | 是 | `string` |
| `textureLabel` | 是 | `string` |
| `workIndex` | 是 | `number` |
| `passLabel` | 是 | `string` |
| `entryPoint` | 是 | `string` |
| `binding` | 是 | `{ readonly group: number; readonly binding: number } \| null` |
| `unseeded` | 是 | `boolean` |
| `rgba` | 是 | `Float32Array` |

### TsrReportedAntialiasMode

- **类型**: `type`
- **签名**: `type TsrReportedAntialiasMode = | 'tsr' | 'taa' | 'taau' | 'fxaa' | 'msaa' | 'none' | 'fallback'`

### TsrRunBundle

- **类型**: `interface`
- **签名**: `interface TsrRunBundle { runId; backend; execution; defaultView?; cliRunPath?; frames; evaluationOptions? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 是 | `string` |
| `backend` | 是 | `string` |
| `execution` | 是 | `'compute' \| 'raster'` |
| `defaultView` | 否 | `string` |
| `cliRunPath` | 否 | `string` |
| `frames` | 是 | `readonly TsrCapturedFrameEntry[]` |
| `evaluationOptions` | 否 | `TsrTrajectoryEvaluationOptions` |

### TsrRunSummaryOutput

- **类型**: `interface`
- **签名**: `interface TsrRunSummaryOutput { kind; runId; backend; execution; view; antialiasMode; submittedFrameCount; frameRange, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'tsr-run-summary'` |
| `runId` | 是 | `string` |
| `backend` | 是 | `string` |
| `execution` | 是 | `'compute' \| 'raster'` |
| `view` | 是 | `string` |
| `antialiasMode` | 是 | `TsrReportedAntialiasMode` |
| `submittedFrameCount` | 是 | `number` |
| `frameRange` | 是 | `readonly [number, number] \| null` |
| `failureCode` | 是 | `TsrDiagnosticFailureCode` |
| `attributionLimited` | 是 | `boolean` |
| `attributionLimitedFrames` | 是 | `readonly number[]` |
| `firstAnomalyFrame` | 是 | `number \| null` |
| `peakFrame` | 是 | `number \| null` |
| `recoveryFrame` | 是 | `number \| null` |
| `worstRegions` | 是 | `readonly (TsrWorstRegionSummary & { readonly replayCommand: string; readonly viewLink: string; })[]` |
| `trajectoryMetrics` | 是 | `{ readonly ghostingPeakResidual: number; readonly ghostingStatus: TsrTrajectoryReport['ghosting']['…` |
| `digests` | 是 | `{ readonly referenceDigest: string; readonly captures: readonly { readonly submittedFrame: number; …` |
| `replayCommands` | 是 | `readonly string[]` |

### TsrSharpnessMetrics

- **类型**: `interface`
- **签名**: `interface TsrSharpnessMetrics { evaluatedFrames; edgeContrastRatio; minFrameEdgeContrastRatio; thinLineBreakRate; maxFrameThinLineBreakRate; referenceMae; referenceP95; overshootPeak, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `evaluatedFrames` | 是 | `number` |
| `edgeContrastRatio` | 是 | `number` |
| `minFrameEdgeContrastRatio` | 是 | `number` |
| `thinLineBreakRate` | 是 | `number` |
| `maxFrameThinLineBreakRate` | 是 | `number` |
| `referenceMae` | 是 | `number` |
| `referenceP95` | 是 | `number` |
| `overshootPeak` | 是 | `number` |
| `overshootRatio` | 是 | `number` |
| `worstFrame` | 是 | `number \| null` |
| `worstPixel` | 是 | `readonly [number, number] \| null` |

### TsrStage232BufferReadbacks

- **类型**: `interface`
- **签名**: `interface TsrStage232BufferReadbacks { atomicPathActive; atomicInputExtent; prevAtomicsByteLength; prevAtomicsWords; dilateReprojectionFieldWords; consumedReprojectionFieldWords; analyzeParams; analyzePrevTemporalResourceId, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `atomicPathActive` | 是 | `boolean` |
| `atomicInputExtent` | 是 | `readonly [number, number] \| null` |
| `prevAtomicsByteLength` | 是 | `number \| null` |
| `prevAtomicsWords` | 是 | `Uint32Array \| null` |
| `dilateReprojectionFieldWords` | 是 | `Uint32Array \| null` |
| `consumedReprojectionFieldWords` | 是 | `Uint32Array \| null` |
| `analyzeParams` | 是 | `TsrDecodedParams \| null` |
| `analyzePrevTemporalResourceId` | 是 | `string \| null` |
| `reconstructPrevTemporalResourceId` | 是 | `string \| null` |
| `reprojectionFieldStage` | 是 | `TsrReplayedStageTexels \| null` |

### TsrStage233SnapshotContext

- **类型**: `interface`
- **签名**: `interface TsrStage233SnapshotContext { activeSourceSlot; snapshotAgeFrames; snapshotStoredAtFrame }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `activeSourceSlot` | 是 | `0 \| 1 \| null` |
| `snapshotAgeFrames` | 是 | `number \| null` |
| `snapshotStoredAtFrame` | 是 | `number \| null` |

### TsrStageDownstreamConsumer

- **类型**: `interface`
- **签名**: `interface TsrStageDownstreamConsumer { workIndex; passLabel; entryPoint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `workIndex` | 是 | `number` |
| `passLabel` | 是 | `string \| null` |
| `entryPoint` | 是 | `string \| null` |

### TsrStageResourceBinding

- **类型**: `interface`
- **签名**: `interface TsrStageResourceBinding { role; resourceId; label; workIndex; passLabel; entryPoint; unseeded }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `role` | 是 | `string` |
| `resourceId` | 是 | `string \| null` |
| `label` | 是 | `string \| null` |
| `workIndex` | 是 | `number \| null` |
| `passLabel` | 是 | `string \| null` |
| `entryPoint` | 是 | `string \| null` |
| `unseeded` | 是 | `boolean` |

### TsrStageStepAudit

- **类型**: `interface`
- **签名**: `interface TsrStageStepAudit { stage; provenance; missingReason; isFirstDeviation; deviationDetail; workIndex; passLabel; entryPoint, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `TsrStageStepId` |
| `provenance` | 是 | `TsrValueProvenance` |
| `missingReason` | 是 | `string \| null` |
| `isFirstDeviation` | 是 | `boolean` |
| `deviationDetail` | 是 | `string \| null` |
| `workIndex` | 是 | `number \| null` |
| `passLabel` | 是 | `string \| null` |
| `entryPoint` | 是 | `string \| null` |
| `resources` | 是 | `readonly TsrStageResourceBinding[]` |
| `downstreamConsumers` | 是 | `readonly TsrStageDownstreamConsumer[]` |

### TsrStageStepId

- **类型**: `type`
- **签名**: `type TsrStageStepId = | 'stage231' | 'stage232' | 'stage233' | 'stage234' | 'stage235' | 'final-blend'`

### TsrTemporalTapFootprint

- **类型**: `interface`
- **签名**: `interface TsrTemporalTapFootprint { uv; motionUv; previousUv; texelPosition; baseXY; nearestXY; bilinearTapsXY }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uv` | 是 | `readonly [number, number]` |
| `motionUv` | 是 | `readonly [number, number]` |
| `previousUv` | 是 | `readonly [number, number]` |
| `texelPosition` | 是 | `readonly [number, number]` |
| `baseXY` | 是 | `readonly [number, number]` |
| `nearestXY` | 是 | `readonly [number, number]` |
| `bilinearTapsXY` | 是 | `readonly [ readonly [number, number], readonly [number, number], readonly [number, number], readonl…` |

### TsrTrackedSurfaceSample

- **类型**: `interface`
- **签名**: `interface TsrTrackedSurfaceSample { surfaceId; x; y; visible }`
- **说明**: One tracked persistent surface sample across frames (follows reprojected coordinates).

| 成员 | 必填 | 类型 |
|---|---|---|
| `surfaceId` | 是 | `number` |
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `visible` | 是 | `boolean` |

### TsrTrajectoryEvaluationOptions

- **类型**: `interface`
- **签名**: `interface TsrTrajectoryEvaluationOptions { expectedFrames?; requireTsrMode?; convergenceMeanTolerance?; convergenceP95Tolerance?; convergenceWorstTileTolerance?; convergenceHoldFrames?; overshootEpsilon?; maxWorstRegions? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `expectedFrames` | 否 | `number` |
| `requireTsrMode` | 否 | `boolean` |
| `convergenceMeanTolerance` | 否 | `number` |
| `convergenceP95Tolerance` | 否 | `number` |
| `convergenceWorstTileTolerance` | 否 | `number` |
| `convergenceHoldFrames` | 否 | `number` |
| `overshootEpsilon` | 否 | `number` |
| `maxWorstRegions` | 否 | `number` |

### TsrTrajectoryFrameInput

- **类型**: `interface`
- **签名**: `interface TsrTrajectoryFrameInput { submittedFrame; deltaSeconds; phase; antialiasMode; renderScale; inputWidth; inputHeight; outputWidth, … (+14) }`
- **说明**: Deterministic per-frame ground truth and observed linear HDR/LDR RGB buffers (3 or 4 channels).

| 成员 | 必填 | 类型 |
|---|---|---|
| `submittedFrame` | 是 | `number` |
| `deltaSeconds` | 是 | `number` |
| `phase` | 是 | `TsrTrajectoryPhase` |
| `antialiasMode` | 是 | `TsrReportedAntialiasMode` |
| `renderScale` | 是 | `number` |
| `inputWidth` | 是 | `number` |
| `inputHeight` | 是 | `number` |
| `outputWidth` | 是 | `number` |
| `outputHeight` | 是 | `number` |
| `jitterPixels` | 是 | `readonly [number, number]` |
| `seed` | 是 | `number` |
| `outputLinear` | 是 | `Float32Array \| readonly number[]` |
| `referenceLinear` | 是 | `Float32Array \| readonly number[]` |
| `channels` | 否 | `3 \| 4` |
| `disoccludedMask` | 否 | `Uint8Array \| readonly boolean[]` |
| `oldForegroundRgb` | 否 | `Float32Array \| readonly number[]` |
| `movingRoiMask` | 否 | `Uint8Array \| readonly boolean[]` |
| `thinLineMask` | 否 | `Uint8Array \| readonly boolean[]` |
| `trackedSurfaces` | 否 | `readonly TsrTrackedSurfaceSample[]` |
| `convergenceTrigger` | 否 | `TsrConvergenceTrigger` |
| `tapeDigest` | 否 | `string` |
| `tapePath` | 否 | `string` |

### TsrTrajectoryPhase

- **类型**: `type`
- **签名**: `type TsrTrajectoryPhase = | 'warmup' | 'accelerate' | 'constant-velocity' | 'disocclusion' | 'decelerate' | 'motion-stop' | 'camera-cut' | 'resolution-jump'`

### TsrTrajectoryReport

- **类型**: `interface`
- **签名**: `interface TsrTrajectoryReport { validation; ghosting; sharpness; flicker; convergence; worstRegions; degradation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `validation` | 是 | `TsrTrajectoryValidation` |
| `ghosting` | 是 | `TsrGhostingMetrics` |
| `sharpness` | 是 | `TsrSharpnessMetrics` |
| `flicker` | 是 | `TsrFlickerMetrics` |
| `convergence` | 是 | `readonly TsrConvergenceEventMetrics[]` |
| `worstRegions` | 是 | `readonly TsrWorstRegionSummary[]` |
| `degradation` | 是 | `{ readonly kind: TsrDegradationKind; readonly firstAnomalyFrame: number \| null; readonly peakFrame:…` |

### TsrTrajectoryValidation

- **类型**: `interface`
- **签名**: `interface TsrTrajectoryValidation { valid; expectedFrames; observedFrames; failureReasons }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `valid` | 是 | `boolean` |
| `expectedFrames` | 是 | `number` |
| `observedFrames` | 是 | `number` |
| `failureReasons` | 是 | `readonly string[]` |

### TsrValueProvenance

- **类型**: `type`
- **签名**: `type TsrValueProvenance = 'measured' | 'derived' | 'missing'`

### TsrVisualizationBundle

- **类型**: `interface`
- **签名**: `interface TsrVisualizationBundle { submittedFrame; view; focusXY; viewLink; layers; inspectedPixel; html }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `submittedFrame` | 是 | `number` |
| `view` | 是 | `string` |
| `focusXY` | 是 | `readonly [number, number]` |
| `viewLink` | 是 | `string` |
| `layers` | 是 | `readonly TsrDiagnosticLayerImage[]` |
| `inspectedPixel` | 是 | `TsrPixelTraceOutput['center']` |
| `html` | 是 | `string` |

### TsrWorstRegionSummary

- **类型**: `interface`
- **签名**: `interface TsrWorstRegionSummary { tileOrigin; tileSize; peakPixel; peakFrame; firstFrame; lastFrame; recoveryFrame; peakScore, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tileOrigin` | 是 | `readonly [number, number]` |
| `tileSize` | 是 | `readonly [number, number]` |
| `peakPixel` | 是 | `readonly [number, number]` |
| `peakFrame` | 是 | `number` |
| `firstFrame` | 是 | `number` |
| `lastFrame` | 是 | `number` |
| `recoveryFrame` | 是 | `number \| null` |
| `peakScore` | 是 | `number` |
| `metric` | 是 | `'ghosting' \| 'sharpness' \| 'flicker' \| 'convergence'` |

### UnseededResource

- **类型**: `interface`
- **签名**: `interface UnseededResource { resourceId; kind; format; sampleCount; omitted }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resourceId` | 是 | `string` |
| `kind` | 是 | `'buffer' \| 'texture'` |
| `format` | 是 | `string \| null` |
| `sampleCount` | 是 | `number` |
| `omitted` | 是 | `boolean` |

### usesAccelerationStructures

- **类型**: `function`
- **签名**: `(tape: Tape) => boolean`
- **说明**: Whether replaying the tape creates or builds acceleration structures.

### validateTsrTrajectoryCompleteness

- **类型**: `function`
- **签名**: `(frames: readonly TsrTrajectoryFrameInput[], expectedFrames?: number, requireTsrMode?: boolean) => TsrTrajectoryValidation`

### webgpuRayQueryCaps

- **类型**: `function`
- **签名**: `(device: GPUDevice) => RhiRayQueryCaps`

### wgslEnablesRayQuery

- **类型**: `function`
- **签名**: `(code: string) => boolean`
- **说明**: Whether WGSL source enables the `wgpu_ray_query` extension.

### WorkAccelerationStructure

- **类型**: `interface`
- **签名**: `interface WorkAccelerationStructure { tlasHandleId; label; status; instanceCount; blasHandleIds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tlasHandleId` | 是 | `string` |
| `label` | 是 | `string \| null` |
| `status` | 是 | `'built' \| 'unbuilt'` |
| `instanceCount` | 是 | `number` |
| `blasHandleIds` | 是 | `readonly string[]` |

### WorkBinding

- **类型**: `interface`
- **签名**: `interface WorkBinding { groupIndex; binding; bindGroupId; resourceId; resourceKind; bufferOffset; bufferSize; dynamicOffset, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `groupIndex` | 是 | `number` |
| `binding` | 是 | `number` |
| `bindGroupId` | 是 | `string` |
| `resourceId` | 是 | `string \| null` |
| `resourceKind` | 是 | `string \| null` |
| `bufferOffset` | 是 | `number \| null` |
| `bufferSize` | 是 | `number \| null` |
| `dynamicOffset` | 是 | `number \| null` |
| `access` | 是 | `BindingAccess` |
| `accelerationStructure` | 否 | `WorkAccelerationStructure` |

### WorkEntry

- **类型**: `interface`
- **签名**: `interface WorkEntry { commandIndex; drawCall; pipeline; bindings; vertexBuffers; indexBuffer; attachments }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `commandIndex` | 是 | `number` |
| `drawCall` | 是 | `JsonValue` |
| `pipeline` | 是 | `WorkPipeline` |
| `bindings` | 是 | `readonly WorkBinding[]` |
| `vertexBuffers` | 是 | `readonly { readonly slot: number; readonly bufferHandleId: string; readonly offset: number; readonl…` |
| `indexBuffer` | 是 | `{ readonly bufferHandleId: string; readonly format: string; readonly offset: number; readonly size:…` |
| `attachments` | 是 | `{ readonly colorViewHandleIds: readonly string[]; readonly colorResolveViewHandleIds: readonly (str…` |

### workEventKinds

- **类型**: `const`
- **签名**: `readonly ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "dispatchWorkgroups", "dispatchWorkgroupsIndirect"]`

### WorkInspection

- **类型**: `interface`
- **签名**: `interface WorkInspection { workIndex; eventIndex; passIndex; attachment; outputs?; shaders?; resourceIds? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `workIndex` | 是 | `number` |
| `eventIndex` | 是 | `number` |
| `passIndex` | 是 | `number` |
| `attachment` | 是 | `ReplayReadbackResult \| undefined` |
| `outputs` | 否 | `readonly WorkOutputRead[]` |
| `shaders` | 否 | `WorkPipeline['shaders']` |
| `resourceIds` | 否 | `readonly string[]` |

### WorkOutput

- **类型**: `interface`
- **签名**: `interface WorkOutput { name; role; request }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `role` | 是 | `'color' \| 'depth' \| 'storage-buffer' \| 'storage-texture'` |
| `request` | 是 | `BatchReadRequest` |

### WorkOutputRead

- **类型**: `interface`
- **签名**: `interface WorkOutputRead { result }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `result` | 是 | `Result<ReplayReadbackResult, RhiDebugError>` |

### workOutputs

- **类型**: `function`
- **签名**: `(work: WorkEntry) => readonly WorkOutput[]`

### WorkPipeline

- **类型**: `type`
- **签名**: `type WorkPipeline = | { readonly status: 'available'; readonly pipelineHandleId: string; readonly kind: 'render' | 'compute'; readonly descriptor: JsonValue; readonly shaders: readonly { readonly sta…`
