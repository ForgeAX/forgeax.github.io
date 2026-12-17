# @forgeax/engine/rhi-debug

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 209 个导出

Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine.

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
| `seed` | 否 | `'omitted'` |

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
- **签名**: `(tape: V7Tape) => FrameModel`

### buildResourceLifecycle

- **类型**: `function`
- **签名**: `(tape: Pick<V7Tape, "bootstrap" | "events">) => ResourceLifecycleSummary`
- **说明**: Join initial v7 ownership to frame events; bootstrap creation has no frame event index.

### buildTapeIndex

- **类型**: `function`
- **签名**: `(tape: Tape) => TapeIndex`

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

### decodeImage

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, layout: ImageLayout) => Result<FloatImage, RhiDebugError>`

### decodeTape

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<Tape, TapeDecodeError>`

### decodeTapeContainerIndex

- **类型**: `function`
- **签名**: `(prefix: Uint8Array, byteLength: number) => Result<TapeContainerIndex, TapeDecodeError>`
- **说明**: Decodes and structurally validates the container index without touching blob payloads.

### decodeTexelRaw

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, format: string, width: number, height: number, texelX: number, texelY: number) => [number, number, number, number] | null`
- **说明**: Decode a single texel from tight raw GPU bytes into raw float RGBA values without the display clamp (D-4: raw byte bypass for HDR fidelity).

### decodeToRgba8

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, format: string, width: number, height: number, aspect?: GPUTextureAspect) => Uint8ClampedArray<ArrayBuffer> | null`
- **说明**: Decode tight raw GPU bytes of a supported color or depth/stencil plane into RGBA8 the canvas can paint via putImageData.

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
| `tape` | 是 | `V7Tape` |

### encodeTape

- **类型**: `function`
- **签名**: `(tape: Tape, options?: TapeEncodeOptions) => Result<Uint8Array, TapeInvalid>`

### estimateSnapshotBytes

- **类型**: `function`
- **签名**: `(recorder: DebugGpuRecorder, maxResourceBytes?: number) => number`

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

### readTapePreamble

- **类型**: `function`
- **签名**: `(preamble: Uint8Array) => Result<{ readonly indexEnd: number; readonly byteLength: number; }, TapeDecodeError>`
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
- **签名**: `interface ReplayDriver { generation; ensureWork?; readAtWorks; replayTimedTicks; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `() => number` |
| `ensureWork` | 否 | `( workIndex: number, signal?: AbortSignal, ) => Promise<Result<void, RhiDebugError>>` |
| `readAtWorks` | 是 | `( requests: readonly BatchReadRequest[], signal?: AbortSignal, ) => Promise<Result<BatchReadResults…` |
| `replayTimedTicks` | 是 | `( options: ReplayDriverTimedRunOptions, signal?: AbortSignal, ) => Promise<Result<ReplayDriverTimed…` |
| `dispose` | 是 | `() => Promise<Result<void, RhiDebugError>>` |

### ReplayDriverTimedRunOptions

- **类型**: `interface`
- **签名**: `interface ReplayDriverTimedRunOptions { isolate?; skipPassIndices?; skipEventIndices? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `isolate` | 否 | `boolean` |
| `skipPassIndices` | 否 | `readonly number[]` |
| `skipEventIndices` | 否 | `readonly number[]` |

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

### TAPE_MAGIC

- **类型**: `const`
- **签名**: `"RHITAPE"`

### TAPE_PREAMBLE_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Fixed container preamble: magic, version, index length, payload length.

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

### V7_TAPE_FORMAT_VERSION

- **类型**: `const`
- **签名**: `7`

### V7RhiCallEvent

- **类型**: `type`
- **签名**: `type RhiCallEvent = LegacyRhiCallEvent`

### V7RhiCapsRecorded

- **类型**: `interface`
- **签名**: `interface RhiCapsRecorded {  }`

### V7Tape

- **类型**: `interface`
- **签名**: `interface Tape { header; bootstrap; events; blobs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `header` | 是 | `{ readonly formatVersion: typeof TAPE_FORMAT_VERSION; readonly rhiCaps: RhiCapsRecorded; readonly e…` |
| `bootstrap` | 是 | `readonly BootstrapResource[]` |
| `events` | 是 | `readonly RhiCallEvent[]` |
| `blobs` | 是 | `readonly TapeBlob[]` |

### V7TapeBlob

- **类型**: `interface`
- **签名**: `interface TapeBlob { hash; bytes; compression }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hash` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |
| `compression` | 是 | `TapeBlobCompression` |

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
