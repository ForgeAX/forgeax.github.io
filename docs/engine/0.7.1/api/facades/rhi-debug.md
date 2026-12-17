# @forgeax/engine/rhi-debug

> ForgeAX Engine 0.7.1 · Tier: `game` · 209 exports

Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/rhi-debug';
```

## Exports

### AccelerationStructureBuildPreference

- **Kind**: `type`
- **Signature**: `type AccelerationStructureBuildPreference = 'fast-trace' | 'fast-build'`

### AccelerationStructureUpdateMode

- **Kind**: `type`
- **Signature**: `type AccelerationStructureUpdateMode = 'rebuild' | 'refit'`

### analyzeConvergence

- **Kind**: `function`
- **Signature**: `(entries: readonly { readonly frameIndex: number; readonly frame: RgbaFrameView; }[], reference: { readonly frameIndex: number; readonly frame: RgbaFrameView; }) => ConvergenceReport`
- **Summary**: Measure temporal convergence (anti-ghosting) of labeled frames against a settled reference.

### analyzeSparseRcStats

- **Kind**: `function`
- **Signature**: `(samples: readonly SparseRcFrameCounters[]) => SparseRcStatsReport`
- **Summary**: Analyze Sparse Indirection Radiance Cache probe-pool counters across frames: utilization, overflow count, free-list conservation (`active + free === maxProbes`), allocation/free churn during camera mo

### analyzeTemporalStability

- **Kind**: `function`
- **Signature**: `(frames: readonly RgbaFrameView[]) => TemporalStabilityReport`
- **Summary**: Analyze temporal stability across consecutive static-camera RGBA8 frames, exposing both per-pixel diffs and 8x8/16x16 macro-block flicker spikes.

### AtlasTile

- **Kind**: `interface`
- **Signature**: `interface AtlasTile { tileWidth; tileHeight; index; border?; columns? }`
- **Summary**: One tile of a row-major atlas, e.g.

| Member | Required | Type |
|---|---|---|
| `tileWidth` | yes | `number` |
| `tileHeight` | yes | `number` |
| `index` | yes | `number` |
| `border` | no | `number` |
| `columns` | no | `number` |

### attachGpuDeviceRecorder

- **Kind**: `function`
- **Signature**: `(device: GPUDevice, options?: RecorderOptions & { readonly surface?: GPUCanvasContext; }) => Promise<Result<RecorderAttachment, RhiDebugError>>`
- **Summary**: Records every call made on `device` (including optional wgpu Ray Query extensions `createBlas`, `createTlas`, and `encoder.buildAccelerationStructures`) directly.

### BatchReadRequest

- **Kind**: `interface`
- **Signature**: `interface BatchReadRequest { resourceId; workIndex?; subresource? }`

| Member | Required | Type |
|---|---|---|
| `resourceId` | yes | `string` |
| `workIndex` | no | `number` |
| `subresource` | no | `ReadbackSubresource` |

### BatchReadResults

- **Kind**: `type`
- **Signature**: `type BatchReadResults = readonly Result<ReplayReadbackResult, RhiDebugError>[]`

### BenchmarkConvergence

- **Kind**: `interface`
- **Signature**: `interface BenchmarkConvergence { metric; targetNanoseconds; widthNanoseconds; met }`

| Member | Required | Type |
|---|---|---|
| `metric` | yes | `'base-union-p50' \| 'delta-union-p50'` |
| `targetNanoseconds` | yes | `number` |
| `widthNanoseconds` | yes | `number` |
| `met` | yes | `boolean` |

### BindingAccess

- **Kind**: `type`
- **Signature**: `type BindingAccess = 'read' | 'write' | 'read-write' | 'unknown'`
- **Summary**: How a work may touch one bound resource.

### bindingReadRequest

- **Kind**: `function`
- **Signature**: `(work: WorkEntry, group: number, binding: number) => Result<BatchReadRequest, RhiDebugError>`
- **Summary**: The read request for what one work bound at `@group(group)

### BLAS_INPUT_BUFFER_USAGE

- **Kind**: `const`
- **Signature**: `1024`
- **Summary**: Buffer usage bit of a BLAS build input (`BufferUsages::BLAS_INPUT`, `1 << 10`).

### BlasDescriptor

- **Kind**: `interface`
- **Signature**: `interface BlasDescriptor { label?; geometries; preference?; updateMode? }`

| Member | Required | Type |
|---|---|---|
| `label` | no | `string \| undefined` |
| `geometries` | yes | `readonly BlasTriangleGeometrySize[]` |
| `preference` | no | `AccelerationStructureBuildPreference \| undefined` |
| `updateMode` | no | `AccelerationStructureUpdateMode \| undefined` |

### BlasTriangleGeometrySize

- **Kind**: `interface`
- **Signature**: `interface BlasTriangleGeometrySize { vertexFormat; vertexCount; opaque?; index? }`

| Member | Required | Type |
|---|---|---|
| `vertexFormat` | yes | `BlasVertexFormat` |
| `vertexCount` | yes | `number` |
| `opaque` | no | `boolean \| undefined` |
| `index` | no | `{ readonly format: GPUIndexFormat; readonly count: number } \| undefined` |

### BlasVertexFormat

- **Kind**: `type`
- **Signature**: `type BlasVertexFormat = 'float32x3'`

### bootstrapMedianInterval

- **Kind**: `function`
- **Signature**: `(values: readonly number[]) => ConfidenceInterval`
- **Summary**: Percentile bootstrap of the median with a fixed seed, so reruns on the same samples agree.

### BootstrapResource

- **Kind**: `interface`
- **Signature**: `interface BootstrapResource { handleId; kind; create; initialData; seed? }`

| Member | Required | Type |
|---|---|---|
| `handleId` | yes | `string` |
| `kind` | yes | `ResourceKind` |
| `create` | yes | `Record<string, unknown>` |
| `initialData` | yes | `readonly InitialDataSlice[]` |
| `seed` | no | `'omitted'` |

### BufferFieldType

- **Kind**: `type`
- **Signature**: `type BufferFieldType = 'f32' | 'u32' | 'i32' | 'f16'`
- **Summary**: `f16` reads IEEE half floats (packed `vec2<f16>` / `pack2x16float` payloads).

### BufferRecordLayout

- **Kind**: `interface`
- **Signature**: `interface BufferRecordLayout { stride; fields }`

| Member | Required | Type |
|---|---|---|
| `stride` | yes | `number` |
| `fields` | yes | `readonly { readonly name: string; readonly offset: number; readonly type: BufferFieldType; readonly…` |

### BufferRecords

- **Kind**: `interface`
- **Signature**: `interface BufferRecords { provenance; records }`

| Member | Required | Type |
|---|---|---|
| `provenance` | yes | `ReplayReadbackResult['provenance']` |
| `records` | yes | `readonly { readonly index: number; readonly fields: Readonly<Record<string, readonly BufferScalar[]…` |

### BufferScalar

- **Kind**: `type`
- **Signature**: `type BufferScalar = number | 'NaN' | '+Infinity' | '-Infinity'`

### buildFrameModel

- **Kind**: `function`
- **Signature**: `(tape: V7Tape) => FrameModel`

### buildResourceLifecycle

- **Kind**: `function`
- **Signature**: `(tape: Pick<V7Tape, "bootstrap" | "events">) => ResourceLifecycleSummary`
- **Summary**: Join initial v7 ownership to frame events; bootstrap creation has no frame event index.

### buildTapeIndex

- **Kind**: `function`
- **Signature**: `(tape: Tape) => TapeIndex`

### bytesPerTexel

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat | undefined) => number | undefined`
- **Summary**: Bytes per texel for uncompressed color formats and depth32float.

### CaptureFrameOptions

- **Kind**: `interface`
- **Signature**: `interface CaptureFrameOptions { snapshotTimeoutMs?; byteBudget?; signal?; seed? }`

| Member | Required | Type |
|---|---|---|
| `snapshotTimeoutMs` | no | `number` |
| `byteBudget` | no | `number` |
| `signal` | no | `AbortSignal` |
| `seed` | no | `{ readonly maxResourceBytes?: number }` |

### categoryFor

- **Kind**: `function`
- **Signature**: `(kind: EventKind) => EventCategory`

### ChannelType

- **Kind**: `type`
- **Signature**: `type ChannelType = 'unorm' | 'snorm' | 'uint' | 'sint' | 'float' | 'ufloat'`
- **Summary**: How a channel's bits are interpreted (drives the host-side decode-to-RGBA8).

### CHUNK_DIGEST_HEADER

- **Kind**: `const`
- **Signature**: `"x-forgeax-chunk-digest"`

### CommandEntry

- **Kind**: `interface`
- **Signature**: `interface CommandEntry { eventIndex; passIndex; kind; category; isWork; params; group; marker? }`

| Member | Required | Type |
|---|---|---|
| `eventIndex` | yes | `number` |
| `passIndex` | yes | `number` |
| `kind` | yes | `string` |
| `category` | yes | `EventCategory` |
| `isWork` | yes | `boolean` |
| `params` | yes | `JsonValue` |
| `group` | yes | `readonly string[]` |
| `marker` | no | `string` |

### ComparedPass

- **Kind**: `interface`
- **Signature**: `interface ComparedPass { label; occurrence; baselinePassIndex; candidatePassIndex; baselineP50; candidateP50; deltaP50 }`
- **Summary**: A pass present in both tapes, matched by label and occurrence.

| Member | Required | Type |
|---|---|---|
| `label` | yes | `string \| null` |
| `occurrence` | yes | `number` |
| `baselinePassIndex` | yes | `number` |
| `candidatePassIndex` | yes | `number` |
| `baselineP50` | yes | `number \| null` |
| `candidateP50` | yes | `number \| null` |
| `deltaP50` | yes | `number \| null` |

### ComparedReplay

- **Kind**: `interface`
- **Signature**: `interface ComparedReplay { restore; timestampCoverage; passes; benchmark }`
- **Summary**: One side of a comparison: its own restore mode, passes and frame distribution.

| Member | Required | Type |
|---|---|---|
| `restore` | yes | `ReplayRestore` |
| `timestampCoverage` | yes | `TimestampCoverage` |
| `passes` | yes | `readonly PassBenchmark[]` |
| `benchmark` | yes | `ReplayVariantBenchmark` |

### compareTapes

- **Kind**: `function`
- **Signature**: `(baseline: TapeDiffSource, candidate: TapeDiffSource, options?: TapeDiffOptions, signal?: AbortSignal) => Promise<Result<TapeDiffResult, RhiDebugError>>`
- **Summary**: Compare two tapes pass-by-pass by aligning normalized pass keys and reading back each pass's primary image output at its final work item.

### ConfidenceInterval

- **Kind**: `interface`
- **Signature**: `interface ConfidenceInterval { confidence; low; high; width }`
- **Summary**: Two-sided confidence interval of a median, in the unit of the samples.

| Member | Required | Type |
|---|---|---|
| `confidence` | yes | `number` |
| `low` | yes | `number` |
| `high` | yes | `number` |
| `width` | yes | `number` |

### ConvergenceReport

- **Kind**: `interface`
- **Signature**: `interface ConvergenceReport { referenceFrameIndex; referenceMeanLuma; samples }`

| Member | Required | Type |
|---|---|---|
| `referenceFrameIndex` | yes | `number` |
| `referenceMeanLuma` | yes | `number` |
| `samples` | yes | `readonly ConvergenceSample[]` |

### ConvergenceSample

- **Kind**: `interface`
- **Signature**: `interface ConvergenceSample { frameIndex; madVsRef; maxDiffVsRef; pctGt15VsRef; meanLuma }`

| Member | Required | Type |
|---|---|---|
| `frameIndex` | yes | `number` |
| `madVsRef` | yes | `number` |
| `maxDiffVsRef` | yes | `number` |
| `pctGt15VsRef` | yes | `number` |
| `meanLuma` | yes | `number` |

### createdHandles

- **Kind**: `function`
- **Signature**: `(event: RhiCallEvent) => readonly string[]`

### createKernelJournalRecorder

- **Kind**: `function`
- **Signature**: `(read: KernelJournalReader) => RecorderAttachment`
- **Summary**: The capture of a renderer that has no WebGPU device to record: a WebGL2 kernel on a host without WebGPU.

### createRecorderSession

- **Kind**: `function`
- **Signature**: `(recorder: DebugGpuRecorder, options?: RecorderOptions) => RecorderAttachment`

### createRhiDebugError

- **Kind**: `function`
- **Signature**: `<C extends RhiDebugErrorCode>(code: C, detail: RhiDebugDetailByCode[C]) => RhiDebugErrorFor<C>`

### decodeBufferRecords

- **Kind**: `function`
- **Signature**: `(read: ReplayReadbackResult, layout: BufferRecordLayout, range: { readonly first: number; readonly count: number; }) => Result<BufferRecords, RhiDebugError>`
- **Summary**: Preserve mixed integer/floating fields and nonfinite values without converting IDs to floats.

### decodeImage

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, layout: ImageLayout) => Result<FloatImage, RhiDebugError>`

### decodeTape

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<Tape, TapeDecodeError>`

### decodeTapeContainerIndex

- **Kind**: `function`
- **Signature**: `(prefix: Uint8Array, byteLength: number) => Result<TapeContainerIndex, TapeDecodeError>`
- **Summary**: Decodes and structurally validates the container index without touching blob payloads.

### decodeTexelRaw

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, format: string, width: number, height: number, texelX: number, texelY: number) => [number, number, number, number] | null`
- **Summary**: Decode a single texel from tight raw GPU bytes into raw float RGBA values without the display clamp (D-4: raw byte bypass for HDR fidelity).

### decodeToRgba8

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, format: string, width: number, height: number, aspect?: GPUTextureAspect) => Uint8ClampedArray<ArrayBuffer> | null`
- **Summary**: Decode tight raw GPU bytes of a supported color or depth/stencil plane into RGBA8 the canvas can paint via putImageData.

### depthImage

- **Kind**: `function`
- **Signature**: `(image: FloatImage, projection?: DepthProjection) => FloatImage`
- **Summary**: A depth readback as a grey image: the raw [0,1] depth, or with `projection` the linear view distance, broadcast to RGB with alpha 1.

### DepthProjection

- **Kind**: `interface`
- **Signature**: `interface DepthProjection { near; far; reverseZ?; orthographic? }`
- **Summary**: The camera that wrote a depth plane.

| Member | Required | Type |
|---|---|---|
| `near` | yes | `number` |
| `far` | yes | `number` |
| `reverseZ` | no | `boolean` |
| `orthographic` | no | `boolean` |

### deriveRayQueryCaps

- **Kind**: `function`
- **Signature**: `(extension: boolean, hasFeature: boolean, limits: Readonly<Record<string, unknown>>) => RhiRayQueryCaps`

### detectSpatialCheckerboard

- **Kind**: `function`
- **Signature**: `(frame: RgbaFrameView, options?: { readonly blockSize?: number; readonly threshold?: number; }) => SpatialCheckerboardReport`
- **Summary**: Detect coherent 2x2 Nyquist checkerboard / Bayer stipple artifacts via per-block 2D alternating-sign DFT bin (pi, pi).

### deviceTimestampPeriodNanoseconds

- **Kind**: `function`
- **Signature**: `(device: GPUDevice) => number | null`
- **Summary**: Nanoseconds per resolved timestamp tick on `device`, or `null` when `timestamp-query` is disabled.

### DisplayOptions

- **Kind**: `interface`
- **Signature**: `interface DisplayOptions { exposure?; range?; tonemap? }`
- **Summary**: Display mapping: `exposure` scales RGB (default 1), then `range` remaps linearly to 0..1 (default [0, 1]; 'auto' spans the finite exposed RGB min..max), then `tonemap` 'reinhard' compresses HDR or 'cl

| Member | Required | Type |
|---|---|---|
| `exposure` | no | `number` |
| `range` | no | `readonly [number, number] \| 'auto'` |
| `tonemap` | no | `'clamp' \| 'reinhard'` |

### driftStats

- **Kind**: `function`
- **Signature**: `(values: readonly number[]) => DriftStats`

### DriftStats

- **Kind**: `interface`
- **Signature**: `interface DriftStats { slopePerSample; relativeDrift; firstHalfP50; secondHalfP50; halfShift; lag1Autocorrelation; stable }`
- **Summary**: Trend of a measured quantity across consecutive replays.

| Member | Required | Type |
|---|---|---|
| `slopePerSample` | yes | `number` |
| `relativeDrift` | yes | `number` |
| `firstHalfP50` | yes | `number` |
| `secondHalfP50` | yes | `number` |
| `halfShift` | yes | `number` |
| `lag1Autocorrelation` | yes | `number` |
| `stable` | yes | `boolean` |

### EncodedTape

- **Kind**: `interface`
- **Signature**: `interface EncodedTape { tape }`
- **Summary**: One captured container; decoding is lazy so ordinary uploads retain no raw blob pool.

| Member | Required | Type |
|---|---|---|
| `tape` | yes | `V7Tape` |

### encodeTape

- **Kind**: `function`
- **Signature**: `(tape: Tape, options?: TapeEncodeOptions) => Result<Uint8Array, TapeInvalid>`

### estimateSnapshotBytes

- **Kind**: `function`
- **Signature**: `(recorder: DebugGpuRecorder, maxResourceBytes?: number) => number`

### EventCategory

- **Kind**: `type`
- **Signature**: `type EventCategory = 'resource' | 'pass' | 'state' | 'work' | 'copy' | 'submit' | 'marker'`

### eventKinds

- **Kind**: `const`
- **Signature**: `readonly ["frameMark", "createBuffer", "createTexture", "createQuerySet", "destroyBuffer", "destroyTexture", "destroyQuerySet", "createBlas", "createTlas", "destroyBlas", "destroyTlas", "createTextur…`

### extractTile

- **Kind**: `function`
- **Signature**: `(image: FloatImage, tile: AtlasTile) => Result<FloatImage, RhiDebugError>`

### FloatImage

- **Kind**: `interface`
- **Signature**: `interface FloatImage { width; height; data }`
- **Summary**: Raw decoded RGBA texels, row-major from the top-left texel.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `data` | yes | `Float32Array` |

### formatInfo

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat | string | undefined) => FormatInfo | undefined`
- **Summary**: Per-channel layout of an uncompressed color format for host-side decode.

### FormatInfo

- **Kind**: `interface`
- **Signature**: `interface FormatInfo { channels; channelType; bgra?; packed? }`
- **Summary**: Per-channel layout of an uncompressed color format, enough to decode its raw GPU bytes into displayable RGBA8 on the host (no GPU).

| Member | Required | Type |
|---|---|---|
| `channels` | yes | `1 \| 2 \| 3 \| 4` |
| `channelType` | yes | `ChannelType` |
| `bgra` | no | `boolean` |
| `packed` | no | `'rgb10a2unorm' \| 'rg11b10ufloat' \| 'rgb9e5ufloat'` |

### formatTapeDiffTable

- **Kind**: `function`
- **Signature**: `(diff: TapeDiffResult) => string`
- **Summary**: Render a compact, human-readable CLI table for a `TapeDiffResult`.

### FrameBenchmark

- **Kind**: `interface`
- **Signature**: `interface FrameBenchmark { sum; union; envelope }`
- **Summary**: Sum, union and envelope distributions over measured replays, in nanoseconds.

| Member | Required | Type |
|---|---|---|
| `sum` | yes | `TimingStats` |
| `union` | yes | `TimingStats` |
| `envelope` | yes | `TimingStats` |

### FrameModel

- **Kind**: `interface`
- **Signature**: `interface FrameModel { unseededResources; commands; passes; resources; resourceLifecycle; works }`

| Member | Required | Type |
|---|---|---|
| `unseededResources` | yes | `readonly UnseededResource[]` |
| `commands` | yes | `readonly CommandEntry[]` |
| `passes` | yes | `readonly FramePass[]` |
| `resources` | yes | `readonly ResourceEntry[]` |
| `resourceLifecycle` | yes | `ResourceLifecycleSummary` |
| `works` | yes | `readonly WorkEntry[]` |

### FramePass

- **Kind**: `interface`
- **Signature**: `interface FramePass { endEventIndex; commandIndices; colorAttachmentViewHandleIds; colorAttachmentResolveViewHandleIds; colorAttachmentDepthSlices; depthStencilViewHandleId }`

| Member | Required | Type |
|---|---|---|
| `endEventIndex` | yes | `number \| null` |
| `commandIndices` | yes | `readonly number[]` |
| `colorAttachmentViewHandleIds` | yes | `readonly string[]` |
| `colorAttachmentResolveViewHandleIds` | yes | `readonly (string \| null)[]` |
| `colorAttachmentDepthSlices` | yes | `readonly (number \| null)[]` |
| `depthStencilViewHandleId` | yes | `string \| null` |

### FrameSummary

- **Kind**: `type`
- **Signature**: `type FrameSummary = ReturnType<typeof summarizeFrame>`

### FrameTimes

- **Kind**: `interface`
- **Signature**: `interface FrameTimes { sum; union; envelope }`
- **Summary**: Whole-frame GPU time of one replay, three ways.

| Member | Required | Type |
|---|---|---|
| `sum` | yes | `number` |
| `union` | yes | `number` |
| `envelope` | yes | `number` |

### FrameTiming

- **Kind**: `interface`
- **Signature**: `interface FrameTiming { passes; totalGpuNanoseconds }`

| Member | Required | Type |
|---|---|---|
| `passes` | yes | `readonly PassTiming[]` |
| `totalGpuNanoseconds` | yes | `number` |

### GPUAccelerationStructure

- **Kind**: `interface`
- **Signature**: `interface GPUAccelerationStructure { label?; destroy }`
- **Summary**: Acceleration structure handle exposed by wgpu's WebGPU Ray Query extension.

| Member | Required | Type |
|---|---|---|
| `label` | no | `string` |
| `destroy` | yes | `() => void` |

### GPUBlas

- **Kind**: `type`
- **Signature**: `type GPUBlas = GPUAccelerationStructure`

### GPUBlasBuildEntry

- **Kind**: `interface`
- **Signature**: `interface GPUBlasBuildEntry { blas; geometries }`

| Member | Required | Type |
|---|---|---|
| `blas` | yes | `GPUBlas` |
| `geometries` | yes | `readonly GPUBlasTriangleGeometry[]` |

### GPUBlasTriangleGeometry

- **Kind**: `interface`
- **Signature**: `interface GPUBlasTriangleGeometry { vertexBuffer; firstVertex?; vertexStride; index? }`

| Member | Required | Type |
|---|---|---|
| `vertexBuffer` | yes | `GPUBuffer` |
| `firstVertex` | no | `number \| undefined` |
| `vertexStride` | yes | `number` |
| `index` | no | `\| { readonly buffer: GPUBuffer; readonly firstIndex?: number \| undefined } \| undefined` |

### GPURayQueryDeviceExtensions

- **Kind**: `interface`
- **Signature**: `interface GPURayQueryDeviceExtensions { timestampPeriod?; createBlas?; createTlas? }`

| Member | Required | Type |
|---|---|---|
| `timestampPeriod` | no | `number \| undefined` |
| `createBlas` | no | `(descriptor: BlasDescriptor) => GPUBlas` |
| `createTlas` | no | `(descriptor: TlasDescriptor) => GPUTlas` |

### GPURayQueryEncoderExtensions

- **Kind**: `interface`
- **Signature**: `interface GPURayQueryEncoderExtensions { buildAccelerationStructures? }`

| Member | Required | Type |
|---|---|---|
| `buildAccelerationStructures` | no | `(blas: readonly GPUBlasBuildEntry[], tlas: readonly GPUTlasBuildEntry[]) => void` |

### GpuReplay

- **Kind**: `interface`
- **Signature**: `interface GpuReplay { replay; device; dispose }`
- **Summary**: One replay session together with the fresh device it runs on.

| Member | Required | Type |
|---|---|---|
| `replay` | yes | `ReplaySession` |
| `device` | yes | `GPUDevice` |
| `dispose` | yes | `() => Promise<Result<void, RhiDebugError>>` |

### GpuReplayBackend

- **Kind**: `interface`
- **Signature**: `interface GpuReplayBackend { gpuDevice; dispose }`
- **Summary**: A fresh WebGPU device for replay.

| Member | Required | Type |
|---|---|---|
| `gpuDevice` | yes | `GPUDevice` |
| `dispose` | yes | `() => void` |

### GPUTlas

- **Kind**: `type`
- **Signature**: `type GPUTlas = GPUAccelerationStructure`

### GPUTlasBuildEntry

- **Kind**: `interface`
- **Signature**: `interface GPUTlasBuildEntry { tlas; instances }`

| Member | Required | Type |
|---|---|---|
| `tlas` | yes | `GPUTlas` |
| `instances` | yes | `readonly GPUTlasInstance[]` |

### GPUTlasInstance

- **Kind**: `interface`
- **Signature**: `interface GPUTlasInstance { blas; transform; customIndex; mask }`

| Member | Required | Type |
|---|---|---|
| `blas` | yes | `GPUBlas` |
| `transform` | yes | `ArrayLike<number>` |
| `customIndex` | yes | `number` |
| `mask` | yes | `number` |

### handleAccess

- **Kind**: `function`
- **Signature**: `(event: RhiCallEvent) => HandleAccess`
- **Summary**: Handles an event names, which must therefore be declared before it (`read`), and the subset whose contents it changes (`written`).

### hasRayQueryExtension

- **Kind**: `function`
- **Signature**: `(device: GPUDevice) => device is GPUDevice & Required<Pick<GPURayQueryDeviceExtensions, "createBlas" | "createTlas">>`

### ImageLayout

- **Kind**: `interface`
- **Signature**: `interface ImageLayout { format; width; height; offset?; bytesPerRow? }`
- **Summary**: How texels sit in a byte range.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `offset` | no | `number` |
| `bytesPerRow` | no | `number` |

### imageStats

- **Kind**: `function`
- **Signature**: `(image: FloatImage) => ImageStats`

### ImageStats

- **Kind**: `interface`
- **Signature**: `interface ImageStats { min; max; mean; nonFinite }`

| Member | Required | Type |
|---|---|---|
| `min` | yes | `readonly [number, number, number, number]` |
| `max` | yes | `readonly [number, number, number, number]` |
| `mean` | yes | `readonly [number, number, number, number]` |
| `nonFinite` | yes | `number` |

### InitialDataSlice

- **Kind**: `interface`
- **Signature**: `interface InitialDataSlice { hash; byteOffset; byteLength }`

| Member | Required | Type |
|---|---|---|
| `hash` | yes | `string` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |

### inspectBufferRecords

- **Kind**: `function`
- **Signature**: `(session: ReplaySession, resourceId: string, workIndex: number, layout: BufferRecordLayout, range: { readonly first: number; readonly count: number; }, signal?: AbortSignal) => Promise<Result<BufferR…`
- **Summary**: Explicit layout interpretation of one bounded post-work buffer range; no second artifact.

### InspectField

- **Kind**: `type`
- **Signature**: `type InspectField = 'bindings' | 'pipeline' | 'pixels' | 'outputs'`

### isWorkEvent

- **Kind**: `function`
- **Signature**: `(kind: EventKind) => kind is (typeof workEventKinds)[number]`

### JsonValue

- **Kind**: `type`
- **Signature**: `type JsonValue = | JsonPrimitive | readonly JsonValue[] | { readonly [key: string]: JsonValue }`

### kernelDeviceRecorder

- **Kind**: `function`
- **Signature**: `(surface?: GPUCanvasContext) => { readonly observer: { deviceCreated(device: GPUDevice): Promise<void>; }; readonly recorder: RecorderAttachment; dispose(): Promise<void>; }`
- **Summary**: RHI Debug on the WebGPU device a renderer's kernel creates for itself.

### KernelJournalReader

- **Kind**: `type`
- **Signature**: `type KernelJournalReader = () => | { readonly ok: true; readonly bytes: Uint8Array } | { readonly ok: false; readonly reason: string }`

### MacroBlockTemporalStats

- **Kind**: `interface`
- **Signature**: `interface MacroBlockTemporalStats { blockSize; blockCount; meanStd; p95Std; p99Std; maxStd; maxSpan; maxSingleFrameJump, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `blockSize` | yes | `number` |
| `blockCount` | yes | `number` |
| `meanStd` | yes | `number` |
| `p95Std` | yes | `number` |
| `p99Std` | yes | `number` |
| `maxStd` | yes | `number` |
| `maxSpan` | yes | `number` |
| `maxSingleFrameJump` | yes | `number` |
| `worstBlockPx` | yes | `readonly [number, number]` |
| `worstBlockSeries` | yes | `readonly number[]` |

### medianInterval

- **Kind**: `function`
- **Signature**: `(values: readonly number[]) => ConfidenceInterval`
- **Summary**: Distribution-free interval of the median from order statistics (normal approximation to the binomial ranks).

### MissingPassTimestamps

- **Kind**: `interface`
- **Signature**: `interface MissingPassTimestamps { passIndex; label; kind; variant; reason; replays }`
- **Summary**: An executed pass that lacked a usable interval in some measured replays.

| Member | Required | Type |
|---|---|---|
| `passIndex` | yes | `number` |
| `label` | yes | `string \| null` |
| `kind` | yes | `'render' \| 'compute'` |
| `variant` | yes | `'base' \| 'ablated'` |
| `reason` | yes | `MissingTimestampReason` |
| `replays` | yes | `number` |

### MissingTimestampReason

- **Kind**: `type`
- **Signature**: `type MissingTimestampReason = 'unwritten' | 'zero' | 'inverted'`

### openDriverReplay

- **Kind**: `function`
- **Signature**: `(tape: Tape, driver: ReplayDriver) => Result<ReplaySession, RhiDebugError>`

### openReplay

- **Kind**: `function`
- **Signature**: `(tape: Tape, backendOrDevice: ReplayBackend | GPUDevice) => Promise<Result<ReplaySession, RhiDebugError>>`

### openReplayOnGpu

- **Kind**: `function`
- **Signature**: `(tape: Tape, gpu: GpuLike, options?: { readonly powerPreference?: GPUPowerPreference; readonly beforeReplay?: (device: GPUDevice) => void; }) => Promise<Result<GpuReplay, RhiDebugError>>`
- **Summary**: `requestReplayBackend` followed by `openReplay`, for a caller that opens one session.

### pairedDeltaVerdict

- **Kind**: `function`
- **Signature**: `(deltas: readonly number[]) => PairedDeltaVerdict`

### PairedDeltaVerdict

- **Kind**: `interface`
- **Signature**: `interface PairedDeltaVerdict { ci; significant }`
- **Summary**: A paired difference with a bootstrap interval of its median.

| Member | Required | Type |
|---|---|---|
| `ci` | yes | `ConfidenceInterval` |
| `significant` | yes | `boolean` |

### PassBenchmark

- **Kind**: `interface`
- **Signature**: `interface PassBenchmark { passIndex; kind; label; workIndices; gpu; ablatedGpu?; skipped }`

| Member | Required | Type |
|---|---|---|
| `passIndex` | yes | `number` |
| `kind` | yes | `'render' \| 'compute'` |
| `label` | yes | `string \| null` |
| `workIndices` | yes | `readonly number[]` |
| `gpu` | yes | `TimingStats \| null` |
| `ablatedGpu` | no | `TimingStats \| null` |
| `skipped` | yes | `boolean` |

### PassDiffEntry

- **Kind**: `interface`
- **Signature**: `interface PassDiffEntry { key; label; occurrence; kind; baselinePassIndex; candidatePassIndex; baselineWorkIndex; candidateWorkIndex, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `label` | yes | `string \| null` |
| `occurrence` | yes | `number` |
| `kind` | yes | `PassSummary['kind']` |
| `baselinePassIndex` | yes | `number` |
| `candidatePassIndex` | yes | `number` |
| `baselineWorkIndex` | yes | `number \| null` |
| `candidateWorkIndex` | yes | `number \| null` |
| `outputName` | yes | `string \| null` |
| `status` | yes | `PassDiffStatus` |
| `diverged` | yes | `boolean` |
| `baselineStats` | no | `ImageStats` |
| `candidateStats` | no | `ImageStats` |
| `metrics` | no | `PassDiffMetrics` |
| `baselineExtent` | no | `readonly [number, number]` |
| `candidateExtent` | no | `readonly [number, number]` |
| `error` | no | `string` |
| `heatmapRgba8` | no | `Uint8ClampedArray` |

### PassDiffMetrics

- **Kind**: `interface`
- **Signature**: `interface PassDiffMetrics { width; height; mae; maxAbsDiff; p95AbsDiff; p99AbsDiff; brightnessRatio; baselineNonFinite, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `mae` | yes | `number` |
| `maxAbsDiff` | yes | `number` |
| `p95AbsDiff` | yes | `number` |
| `p99AbsDiff` | yes | `number` |
| `brightnessRatio` | yes | `number` |
| `baselineNonFinite` | yes | `number` |
| `candidateNonFinite` | yes | `number` |

### PassDiffStatus

- **Kind**: `type`
- **Signature**: `type PassDiffStatus = | 'compared' | 'no-work' | 'no-readable-output' | 'dimension-mismatch' | 'readback-failed'`

### passLine

- **Kind**: `function`
- **Signature**: `(pass: PassSummary) => string`
- **Summary**: One scannable line per pass; the same facts as `PassSummary`, for terminals and agents.

### PassPipelineCount

- **Kind**: `interface`
- **Signature**: `interface PassPipelineCount { label; count }`

| Member | Required | Type |
|---|---|---|
| `label` | yes | `string` |
| `count` | yes | `number` |

### PassSummary

- **Kind**: `interface`
- **Signature**: `interface PassSummary { passIndex; kind; label; colorTargets; depthTarget; workCounts; workRange; pipelines }`
- **Summary**: One render or compute pass: what it draws or dispatches, and into which targets.

| Member | Required | Type |
|---|---|---|
| `passIndex` | yes | `number` |
| `kind` | yes | `FramePass['kind']` |
| `label` | yes | `string \| null` |
| `colorTargets` | yes | `readonly PassTargetSummary[]` |
| `depthTarget` | yes | `PassTargetSummary \| null` |
| `workCounts` | yes | `Readonly<Record<string, number>>` |
| `workRange` | yes | `readonly [number, number] \| null` |
| `pipelines` | yes | `readonly PassPipelineCount[]` |

### PassTargetSummary

- **Kind**: `interface`
- **Signature**: `interface PassTargetSummary { viewId; textureId; label; width; height; format }`
- **Summary**: A color or depth attachment resolved through its view to the texture it renders into.

| Member | Required | Type |
|---|---|---|
| `viewId` | yes | `string` |
| `textureId` | yes | `string \| null` |
| `label` | yes | `string \| null` |
| `width` | yes | `number \| null` |
| `height` | yes | `number \| null` |
| `format` | yes | `string \| null` |

### PassTiming

- **Kind**: `interface`
- **Signature**: `interface PassTiming { passIndex; kind; label; workIndices; gpuNanoseconds }`

| Member | Required | Type |
|---|---|---|
| `passIndex` | yes | `number` |
| `kind` | yes | `'render' \| 'compute'` |
| `label` | yes | `string \| null` |
| `workIndices` | yes | `readonly number[]` |
| `gpuNanoseconds` | yes | `number \| null` |

### RAW_TAPE_ROUTE

- **Kind**: `const`
- **Signature**: `"/__forgeax-debug/tape"`

### RawTapeArtifactRef

- **Kind**: `interface`
- **Signature**: `interface RawTapeArtifactRef { kind; digest; path; bytes }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'rhi-tape'` |
| `digest` | yes | `string` |
| `path` | yes | `string` |
| `bytes` | yes | `number` |

### RAY_QUERY_BACKEND_UNSUPPORTED

- **Kind**: `const`
- **Signature**: `RhiRayQueryCaps`

### RAY_QUERY_FEATURE

- **Kind**: `const`
- **Signature**: `"wgpu-ray-query"`
- **Summary**: Device feature name of wgpu's experimental Ray Query extension (`Features::EXPERIMENTAL_RAY_QUERY`).

### RAY_QUERY_WGSL_ENABLE

- **Kind**: `const`
- **Signature**: `"enable wgpu_ray_query;"`
- **Summary**: WGSL enable directive for wgpu's Ray Query extension.

### readbackImage

- **Kind**: `function`
- **Signature**: `(read: ReplayReadbackResult, layout?: Partial<ImageLayout>) => Result<FloatImage, RhiDebugError>`
- **Summary**: Decode a readback; textures use their recorded format and extent unless overridden.

### ReadbackSubresource

- **Kind**: `type`
- **Signature**: `type ReadbackSubresource = TextureSubresource | BufferReadbackRange`

### readbackTexturePixels

- **Kind**: `function`
- **Signature**: `(device: GPUDevice, texture: GPUTexture, texWidth: number, texHeight: number, opts?: { bytesPerTexel?: number; bytesPerBlock?: number; blockWidth?: number; blockHeight?: number; mipLevel?: number; ba…`

### readTapePreamble

- **Kind**: `function`
- **Signature**: `(preamble: Uint8Array) => Result<{ readonly indexEnd: number; readonly byteLength: number; }, TapeDecodeError>`
- **Summary**: Reads the preamble and returns where the index ends and how long the container is.

### RecordableGPUCommandEncoder

- **Kind**: `type`
- **Signature**: `type RecordableGPUCommandEncoder = GPUCommandEncoder & GPURayQueryEncoderExtensions`

### RecordableGPUDevice

- **Kind**: `type`
- **Signature**: `type RecordableGPUDevice = GPUDevice & GPURayQueryDeviceExtensions`

### RecorderAttachment

- **Kind**: `interface`
- **Signature**: `interface RecorderAttachment { captureGeneration; isRecordingCapture; readPipelineReference; captureFrame; captureFrames?; frameBoundary; deviceLost; dispose }`

| Member | Required | Type |
|---|---|---|
| `captureGeneration` | yes | `number` |
| `isRecordingCapture` | yes | `(generation: number) => boolean` |
| `readPipelineReference` | yes | `(device: GPUDevice, pipeline: GPURenderPipeline, generation: number) => { readonly captureGeneration: number; readonly handleId: st…` |
| `captureFrame` | yes | `(options?: CaptureFrameOptions) => Promise<Result<EncodedTape, RhiDebugError>>` |
| `captureFrames` | no | `(frames: number, options?: CaptureFrameOptions) => Promise<Result<EncodedTape, RhiDebugError>>` |
| `frameBoundary` | yes | `() => Promise<Result<void, RhiDebugError>>` |
| `deviceLost` | yes | `() => void` |
| `dispose` | yes | `() => Promise<Result<void, RhiDebugError>>` |

### RecorderOptions

- **Kind**: `interface`
- **Signature**: `interface RecorderOptions { snapshotTimeoutMs?; byteBudget? }`

| Member | Required | Type |
|---|---|---|
| `snapshotTimeoutMs` | no | `number` |
| `byteBudget` | no | `number` |

### ReplayAblation

- **Kind**: `interface`
- **Signature**: `interface ReplayAblation { passIndices; workIndices; delta; unionVerdict }`

| Member | Required | Type |
|---|---|---|
| `passIndices` | yes | `readonly number[]` |
| `workIndices` | yes | `readonly number[]` |
| `delta` | yes | `FrameBenchmark` |
| `unionVerdict` | yes | `PairedDeltaVerdict` |

### ReplayBackend

- **Kind**: `interface`
- **Signature**: `interface ReplayBackend { device; createShaderModule? }`

| Member | Required | Type |
|---|---|---|
| `device` | yes | `GPUDevice` |
| `createShaderModule` | no | `ReplayShaderCompiler \| undefined` |

### ReplayBenchmark

- **Kind**: `interface`
- **Signature**: `interface ReplayBenchmark { warmup; repeat; isolate; restore; convergence?; timestampCoverage; passes; base, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `warmup` | yes | `number` |
| `repeat` | yes | `number` |
| `isolate` | yes | `boolean` |
| `restore` | yes | `ReplayRestore` |
| `convergence` | no | `BenchmarkConvergence` |
| `timestampCoverage` | yes | `TimestampCoverage` |
| `passes` | yes | `readonly PassBenchmark[]` |
| `base` | yes | `ReplayVariantBenchmark` |
| `ablated` | no | `ReplayAblation` |

### ReplayBenchmarkOptions

- **Kind**: `interface`
- **Signature**: `interface ReplayBenchmarkOptions { warmup?; repeat?; isolate?; skip?; restore?; pipelineDepth?; ciTargetNanoseconds?; maxRepeat? }`

| Member | Required | Type |
|---|---|---|
| `warmup` | no | `number` |
| `repeat` | no | `number` |
| `isolate` | no | `boolean` |
| `skip` | no | `ReplaySkip` |
| `restore` | no | `ReplayRestoreMode` |
| `pipelineDepth` | no | `number` |
| `ciTargetNanoseconds` | no | `number` |
| `maxRepeat` | no | `number` |

### ReplayComparison

- **Kind**: `interface`
- **Signature**: `interface ReplayComparison { warmup; repeat; isolate; chunk; convergence?; baseline; candidate; delta, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `warmup` | yes | `number` |
| `repeat` | yes | `number` |
| `isolate` | yes | `boolean` |
| `chunk` | yes | `number` |
| `convergence` | no | `BenchmarkConvergence` |
| `baseline` | yes | `ComparedReplay` |
| `candidate` | yes | `ComparedReplay` |
| `delta` | yes | `FrameBenchmark` |
| `unionVerdict` | yes | `PairedDeltaVerdict` |
| `passes` | yes | `readonly ComparedPass[]` |
| `unmatchedPasses` | yes | `{ readonly baseline: readonly string[]; readonly candidate: readonly string[]; }` |

### ReplayComparisonOptions

- **Kind**: `type`
- **Signature**: `type ReplayComparisonOptions = Omit<ReplayBenchmarkOptions, 'skip'>`
- **Summary**: Options of `compareReplays`; a comparison times whole frames, so it takes no skip.

### replayDeviceRequest

- **Kind**: `function`
- **Signature**: `(tape: Tape, adapterFeatures: ReadonlySet<string>, adapterLimits: Readonly<Record<string, number>>) => GPUDeviceDescriptor`
- **Summary**: Build the strongest fresh WebGPU device the current adapter can provide for a recorded tape.

### ReplayDriver

- **Kind**: `interface`
- **Signature**: `interface ReplayDriver { generation; ensureWork?; readAtWorks; replayTimedTicks; dispose }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `() => number` |
| `ensureWork` | no | `( workIndex: number, signal?: AbortSignal, ) => Promise<Result<void, RhiDebugError>>` |
| `readAtWorks` | yes | `( requests: readonly BatchReadRequest[], signal?: AbortSignal, ) => Promise<Result<BatchReadResults…` |
| `replayTimedTicks` | yes | `( options: ReplayDriverTimedRunOptions, signal?: AbortSignal, ) => Promise<Result<ReplayDriverTimed…` |
| `dispose` | yes | `() => Promise<Result<void, RhiDebugError>>` |

### ReplayDriverTimedRunOptions

- **Kind**: `interface`
- **Signature**: `interface ReplayDriverTimedRunOptions { isolate?; skipPassIndices?; skipEventIndices? }`

| Member | Required | Type |
|---|---|---|
| `isolate` | no | `boolean` |
| `skipPassIndices` | no | `readonly number[]` |
| `skipEventIndices` | no | `readonly number[]` |

### ReplayDriverTimedTicks

- **Kind**: `interface`
- **Signature**: `interface ReplayDriverTimedTicks { periodNanoseconds; ticks }`

| Member | Required | Type |
|---|---|---|
| `periodNanoseconds` | yes | `number` |
| `ticks` | yes | `BigUint64Array` |

### ReplayReadbackResult

- **Kind**: `interface`
- **Signature**: `interface ReplayReadbackResult { resourceId; kind; format?; width?; height?; bytes; provenance }`

| Member | Required | Type |
|---|---|---|
| `resourceId` | yes | `string` |
| `kind` | yes | `'buffer' \| 'texture'` |
| `format` | no | `string` |
| `width` | no | `number` |
| `height` | no | `number` |
| `bytes` | yes | `Uint8Array` |
| `provenance` | yes | `ReplayReadbackProvenance` |

### ReplayRestore

- **Kind**: `interface`
- **Signature**: `interface ReplayRestore { mode; fallbackReason?; steady?; pipelineDepth }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `ReplayRestoreMode` |
| `fallbackReason` | no | `string` |
| `steady` | no | `SteadyRestoreSummary` |
| `pipelineDepth` | yes | `number` |

### ReplayRestoreMode

- **Kind**: `type`
- **Signature**: `type ReplayRestoreMode = 'steady' | 'reload'`

### ReplaySession

- **Kind**: `interface`
- **Signature**: `interface ReplaySession { generation; inspectWork; readResource; readResourceAtWork; readAtWorks; timePasses; benchmarkPasses; compareWith, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `inspectWork` | yes | `(workIndex: number, fields?: readonly InspectField[], signal?: AbortSignal) => Promise<Result<WorkInspection, RhiDebugError>>` |
| `readResource` | yes | `(resourceId: string, subresource?: ReadbackSubresource, signal?: AbortSignal) => Promise<Result<ReplayReadbackResult, RhiDebugError>>` |
| `readResourceAtWork` | yes | `(resourceId: string, workIndex: number, subresource?: ReadbackSubresource, signa…) => Promise<Result<ReplayReadbackResult, RhiDebugError>>` |
| `readAtWorks` | yes | `(requests: readonly BatchReadRequest[], signal?: AbortSignal) => Promise<Result<BatchReadResults, RhiDebugError>>` |
| `timePasses` | yes | `(signal?: AbortSignal) => Promise<Result<FrameTiming, RhiDebugError>>` |
| `benchmarkPasses` | yes | `(options?: ReplayBenchmarkOptions, signal?: AbortSignal) => Promise<Result<ReplayBenchmark, RhiDebugError>>` |
| `compareWith` | yes | `(candidate: ReplaySession, options?: ReplayComparisonOptions, signal?: AbortSign…) => Promise<Result<ReplayComparison, RhiDebugError>>` |
| `dispose` | yes | `() => Promise<Result<void, RhiDebugError>>` |

### ReplaySkip

- **Kind**: `interface`
- **Signature**: `interface ReplaySkip { passLabel?; passIndices?; workIndices? }`
- **Summary**: Work a replay leaves out to estimate its cost.

| Member | Required | Type |
|---|---|---|
| `passLabel` | no | `string` |
| `passIndices` | no | `readonly number[]` |
| `workIndices` | no | `readonly number[]` |

### ReplayVariantBenchmark

- **Kind**: `interface`
- **Signature**: `interface ReplayVariantBenchmark { frame; unionP50Interval; drift; samples }`

| Member | Required | Type |
|---|---|---|
| `frame` | yes | `FrameBenchmark` |
| `unionP50Interval` | yes | `ConfidenceInterval` |
| `drift` | yes | `DriftStats` |
| `samples` | yes | `readonly FrameTimes[]` |

### requestReplayBackend

- **Kind**: `function`
- **Signature**: `(tape: Tape, gpu: GpuLike, options?: { readonly powerPreference?: GPUPowerPreference; }) => Promise<Result<GpuReplayBackend, RhiDebugError>>`
- **Summary**: Requests a device from `gpu` with the features and limits `tape` recorded.

### ResourceByteEstimate

- **Kind**: `type`
- **Signature**: `type ResourceByteEstimate = | { readonly status: 'known'; readonly bytes: number; readonly basis: 'buffer-descriptor' | 'texture-tight-layout'; } | { readonly status: 'unavailable'; readonly reason: …`
- **Summary**: A byte estimate that distinguishes known descriptor size from unavailable GPU facts.

### ResourceConsumer

- **Kind**: `interface`
- **Signature**: `interface ResourceConsumer { eventIndex; workIndex; access }`

| Member | Required | Type |
|---|---|---|
| `eventIndex` | yes | `number` |
| `workIndex` | yes | `number \| null` |
| `access` | yes | `'read' \| 'write'` |

### ResourceEntry

- **Kind**: `interface`
- **Signature**: `interface ResourceEntry { resourceId; kind; origin; createEventIndex; destroyEventIndex; descriptor; consumers; lifecycle }`

| Member | Required | Type |
|---|---|---|
| `resourceId` | yes | `string` |
| `kind` | yes | `string` |
| `origin` | yes | `'bootstrap' \| 'frame'` |
| `createEventIndex` | yes | `number \| null` |
| `destroyEventIndex` | yes | `number \| null` |
| `descriptor` | yes | `JsonValue \| null` |
| `consumers` | yes | `readonly ResourceConsumer[]` |
| `lifecycle` | yes | `{ readonly state: 'live' \| 'destroyed' \| 'unavailable'; readonly byteEstimate: ResourceByteEstimate…` |

### ResourceKind

- **Kind**: `type`
- **Signature**: `type ResourceKind = | 'buffer' | 'texture' | 'texture-view' | 'sampler' | 'bind-group-layout' | 'bind-group' | 'pipeline-layout' | 'render-pipeline' | 'compute-pipeline' | 'shader-module'`

### resourceKindForEvent

- **Kind**: `function`
- **Signature**: `(kind: EventKind) => ResourceKind | undefined`

### ResourceLifecycleEntry

- **Kind**: `interface`
- **Signature**: `interface ResourceLifecycleEntry { handleId; kind; origin; state; createdEventIndex; destroyedEventIndex?; byteEstimate }`

| Member | Required | Type |
|---|---|---|
| `handleId` | yes | `HandleId` |
| `kind` | yes | `ResourceKind` |
| `origin` | yes | `ResourceOrigin` |
| `state` | yes | `'live' \| 'destroyed'` |
| `createdEventIndex` | yes | `number \| null` |
| `destroyedEventIndex` | no | `number` |
| `byteEstimate` | yes | `ResourceByteEstimate` |

### ResourceLifecycleSummary

- **Kind**: `interface`
- **Signature**: `interface ResourceLifecycleSummary { scope; counts; bytes; originBreakdown; availability; resources }`

| Member | Required | Type |
|---|---|---|
| `scope` | yes | `'captured-tape-resource-closure'` |
| `counts` | yes | `{ readonly created: number; readonly destroyed: number; readonly live: number; readonly peakLive: n…` |
| `bytes` | yes | `{ readonly knownCreated: number; readonly knownDestroyed: number; readonly knownLive: number; reado…` |
| `originBreakdown` | yes | `Readonly< Record< ResourceOrigin, { readonly created: number; readonly destroyed: number; readonly …` |
| `availability` | yes | `{ readonly destroy: 'observed-buffer-texture'; readonly retire: 'unavailable'; readonly driverAlloc…` |
| `resources` | yes | `readonly ResourceLifecycleEntry[]` |

### ResourceSummary

- **Kind**: `interface`
- **Signature**: `interface ResourceSummary { resourceId; kind; label; width; height; format }`
- **Summary**: A labelled resource row for `--label` lookups.

| Member | Required | Type |
|---|---|---|
| `resourceId` | yes | `string` |
| `kind` | yes | `string` |
| `label` | yes | `string \| null` |
| `width` | yes | `number \| null` |
| `height` | yes | `number \| null` |
| `format` | yes | `string \| null` |

### retiredHandles

- **Kind**: `function`
- **Signature**: `(event: RhiCallEvent) => readonly string[]`

### RgbaFrameView

- **Kind**: `interface`
- **Signature**: `interface RgbaFrameView { width; height; pixels }`
- **Summary**: Generalized image-sequence temporal stability, convergence, and spatial artifact (2x2 Nyquist checkerboard / Bayer stipple) analyzers for RGBA8 frame readbacks and replay outputs.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `pixels` | yes | `Uint8Array` |

### RhiDebugError

- **Kind**: `type`
- **Signature**: `type RhiDebugError = { [C in RhiDebugErrorCode]: RhiDebugErrorFor<C>; }[RhiDebugErrorCode]`

### RhiDebugErrorCode

- **Kind**: `type`
- **Signature**: `type RhiDebugErrorCode = keyof RhiDebugDetailByCode`
- **Summary**: The only error vocabulary crossing the RHI-debug core boundary.

### RhiDebugErrorFor

- **Kind**: `type`
- **Signature**: `type RhiDebugErrorFor = { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: RhiDebugDetailByCode[C]; }`

### RhiRayQueryCaps

- **Kind**: `type`
- **Signature**: `type RhiRayQueryCaps = | { readonly supported: false; readonly reason: RhiRayQueryUnsupportedReason } | ({ readonly supported: true } & RhiRayQueryLimits)`
- **Summary**: Ray Query capability summary derived from a WebGPU/wgpu device.

### RhiRayQueryLimits

- **Kind**: `interface`
- **Signature**: `interface RhiRayQueryLimits { maxBlasGeometryCount; maxBlasPrimitiveCount; maxTlasInstanceCount; maxAccelerationStructuresPerShaderStage }`
- **Summary**: Admitted acceleration-structure limits of a Ray Query device.

| Member | Required | Type |
|---|---|---|
| `maxBlasGeometryCount` | yes | `number` |
| `maxBlasPrimitiveCount` | yes | `number` |
| `maxTlasInstanceCount` | yes | `number` |
| `maxAccelerationStructuresPerShaderStage` | yes | `number` |

### RhiRayQueryUnsupportedReason

- **Kind**: `type`
- **Signature**: `type RhiRayQueryUnsupportedReason = 'backend-has-no-ray-query' | 'adapter-lacks-feature'`

### RHITAPE_MIME

- **Kind**: `const`
- **Signature**: `"application/x-forgeax-rhitape"`

### snapshotFrame

- **Kind**: `function`
- **Signature**: `(recorder: DebugGpuRecorder, options: { readonly snapshotTimeoutMs: number; readonly byteBudget: number; readonly maxResourceBytes?: number; }) => Promise<Result<void, RhiDebugError>>`

### SparseRcFrameCounters

- **Kind**: `interface`
- **Signature**: `interface SparseRcFrameCounters { frameIndex; maxProbes; activeProbes; freeProbes; allocatedThisFrame; freedThisFrame; tracedThisFrame; overflowCount }`

| Member | Required | Type |
|---|---|---|
| `frameIndex` | yes | `number` |
| `maxProbes` | yes | `number` |
| `activeProbes` | yes | `number` |
| `freeProbes` | yes | `number` |
| `allocatedThisFrame` | yes | `number` |
| `freedThisFrame` | yes | `number` |
| `tracedThisFrame` | yes | `number` |
| `overflowCount` | yes | `number` |

### SparseRcStatsReport

- **Kind**: `interface`
- **Signature**: `interface SparseRcStatsReport { frameCount; maxProbes; meanUtilization; peakUtilization; peakActiveProbes; totalOverflows; overflowFrameCount; conservationViolations, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `frameCount` | yes | `number` |
| `maxProbes` | yes | `number` |
| `meanUtilization` | yes | `number` |
| `peakUtilization` | yes | `number` |
| `peakActiveProbes` | yes | `number` |
| `totalOverflows` | yes | `number` |
| `overflowFrameCount` | yes | `number` |
| `conservationViolations` | yes | `number` |
| `avgAllocatedPerFrame` | yes | `number` |
| `maxAllocatedPerFrame` | yes | `number` |
| `avgFreedPerFrame` | yes | `number` |
| `maxFreedPerFrame` | yes | `number` |
| `avgTracedPerFrame` | yes | `number` |
| `maxTracedPerFrame` | yes | `number` |

### SpatialCheckerboardReport

- **Kind**: `interface`
- **Signature**: `interface SpatialCheckerboardReport { blockSize; meanNyquistEnergy; p99NyquistEnergy; maxNyquistEnergy; worstBlockPx; flaggedBlockCount; flaggedBlockPct }`

| Member | Required | Type |
|---|---|---|
| `blockSize` | yes | `number` |
| `meanNyquistEnergy` | yes | `number` |
| `p99NyquistEnergy` | yes | `number` |
| `maxNyquistEnergy` | yes | `number` |
| `worstBlockPx` | yes | `readonly [number, number]` |
| `flaggedBlockCount` | yes | `number` |
| `flaggedBlockPct` | yes | `number` |

### SteadyRestoreSummary

- **Kind**: `interface`
- **Signature**: `interface SteadyRestoreSummary { buffers; textures; bytes; unrestored }`

| Member | Required | Type |
|---|---|---|
| `buffers` | yes | `number` |
| `textures` | yes | `number` |
| `bytes` | yes | `number` |
| `unrestored` | yes | `readonly string[]` |

### summarizeFrame

- **Kind**: `function`
- **Signature**: `(model: FrameModel) => { commandCount: number; passCount: number; resourceCount: number; passes: readonly PassSummary[]; unseededResources: readonly UnseededResource[]; works: { workIndex: number; ev…`
- **Summary**: A bounded per-pass and per-work inventory with pipeline and target labels.

### summarizePasses

- **Kind**: `function`
- **Signature**: `(model: FrameModel) => readonly PassSummary[]`
- **Summary**: One row per render/compute pass, in submission order.

### summarizeResources

- **Kind**: `function`
- **Signature**: `(model: FrameModel, pattern: RegExp) => readonly ResourceSummary[]`
- **Summary**: Textures, buffers and views whose own or source label matches `pattern`.

### TAPE_MAGIC

- **Kind**: `const`
- **Signature**: `"RHITAPE"`

### TAPE_PREAMBLE_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Fixed container preamble: magic, version, index length, payload length.

### tapeArtifact

- **Kind**: `function`
- **Signature**: `(parts: readonly Uint8Array[], byteLength?: number) => TapeArtifact`
- **Summary**: Wrap container parts (or one contiguous container) without copying them.

### TapeArtifact

- **Kind**: `interface`
- **Signature**: `interface TapeArtifact { byteLength; digest; bytes; chunks }`
- **Summary**: A streamable `.rhitape` container.

| Member | Required | Type |
|---|---|---|
| `byteLength` | yes | `number` |
| `digest` | yes | `string` |
| `bytes` | yes | `Uint8Array` |
| `chunks` | yes | `(chunkBytes: number) => Iterable<{ readonly offset: number; readonly bytes: Uint8Ar…` |

### TapeBlobCompression

- **Kind**: `type`
- **Signature**: `type TapeBlobCompression = 'none' | 'gzip'`

### TapeBlobEntry

- **Kind**: `interface`
- **Signature**: `interface TapeBlobEntry { hash; offset; length; compression; digest }`
- **Summary**: One blob-table row: where a payload lives in the container and its SHA-256.

| Member | Required | Type |
|---|---|---|
| `hash` | yes | `string` |
| `offset` | yes | `number` |
| `length` | yes | `number` |
| `compression` | yes | `TapeBlobCompression` |
| `digest` | yes | `string` |

### TapeChunk

- **Kind**: `interface`
- **Signature**: `interface TapeChunk { offset; length; digest }`

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `length` | yes | `number` |
| `digest` | yes | `string` |

### TapeContainerIndex

- **Kind**: `interface`
- **Signature**: `interface TapeContainerIndex { header; bootstrap; events; blobs; payloadStart; byteLength }`
- **Summary**: The validated container index; blob payloads are located, not resident.

| Member | Required | Type |
|---|---|---|
| `header` | yes | `Tape['header']` |
| `bootstrap` | yes | `Tape['bootstrap']` |
| `events` | yes | `readonly RhiCallEvent[]` |
| `blobs` | yes | `readonly TapeBlobEntry[]` |
| `payloadStart` | yes | `number` |
| `byteLength` | yes | `number` |

### TapeDiffOptions

- **Kind**: `interface`
- **Signature**: `interface TapeDiffOptions { label?; maeThreshold?; maxPasses?; includeHeatmap?; heatmapScale? }`

| Member | Required | Type |
|---|---|---|
| `label` | no | `string` |
| `maeThreshold` | no | `number` |
| `maxPasses` | no | `number` |
| `includeHeatmap` | no | `boolean` |
| `heatmapScale` | no | `number` |

### TapeDiffResult

- **Kind**: `interface`
- **Signature**: `interface TapeDiffResult { summary; passes }`

| Member | Required | Type |
|---|---|---|
| `summary` | yes | `TapeDiffSummary` |
| `passes` | yes | `readonly PassDiffEntry[]` |

### TapeDiffSource

- **Kind**: `interface`
- **Signature**: `interface TapeDiffSource { model; session }`

| Member | Required | Type |
|---|---|---|
| `model` | yes | `FrameModel` |
| `session` | yes | `Pick<ReplaySession, 'readResourceAtWork'>` |

### TapeDiffSummary

- **Kind**: `interface`
- **Signature**: `interface TapeDiffSummary { matchedPassCount; comparedPassCount; divergedPassCount; baselineOnlyPasses; candidateOnlyPasses; firstDivergingPass; maeThreshold }`

| Member | Required | Type |
|---|---|---|
| `matchedPassCount` | yes | `number` |
| `comparedPassCount` | yes | `number` |
| `divergedPassCount` | yes | `number` |
| `baselineOnlyPasses` | yes | `readonly string[]` |
| `candidateOnlyPasses` | yes | `readonly string[]` |
| `firstDivergingPass` | yes | `PassDiffEntry \| null` |
| `maeThreshold` | yes | `number` |

### tapeDigest

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => string`

### TapeEncodeOptions

- **Kind**: `interface`
- **Signature**: `interface TapeEncodeOptions { compression? }`

| Member | Required | Type |
|---|---|---|
| `compression` | no | `TapeBlobCompression \| 'auto'` |

### TapeIndex

- **Kind**: `interface`
- **Signature**: `interface TapeIndex { passes; works; resources; eventKinds; passIndexByEvent }`

| Member | Required | Type |
|---|---|---|
| `passes` | yes | `readonly TapePassEntry[]` |
| `works` | yes | `readonly TapeWorkEntry[]` |
| `resources` | yes | `readonly TapeResourceEntry[]` |
| `eventKinds` | yes | `readonly EventKind[]` |
| `passIndexByEvent` | yes | `readonly number[]` |

### TapePassEntry

- **Kind**: `interface`
- **Signature**: `interface TapePassEntry { passIndex; kind; beginEventIndex; endEventIndex; workIndices }`

| Member | Required | Type |
|---|---|---|
| `passIndex` | yes | `number` |
| `kind` | yes | `'render' \| 'compute'` |
| `beginEventIndex` | yes | `number` |
| `endEventIndex` | yes | `number \| undefined` |
| `workIndices` | yes | `readonly number[]` |

### TapeResourceEntry

- **Kind**: `interface`
- **Signature**: `interface TapeResourceEntry { resourceId; kind; origin; createEventIndex; destroyEventIndex }`

| Member | Required | Type |
|---|---|---|
| `resourceId` | yes | `string` |
| `kind` | yes | `ResourceKind` |
| `origin` | yes | `'bootstrap' \| 'frame'` |
| `createEventIndex` | yes | `number \| undefined` |
| `destroyEventIndex` | yes | `number \| undefined` |

### TapeWorkEntry

- **Kind**: `interface`
- **Signature**: `interface TapeWorkEntry { workIndex; eventIndex; passIndex; kind }`

| Member | Required | Type |
|---|---|---|
| `workIndex` | yes | `number` |
| `eventIndex` | yes | `number` |
| `passIndex` | yes | `number` |
| `kind` | yes | `(typeof workEventKinds)[number]` |

### TemporalStabilityReport

- **Kind**: `interface`
- **Signature**: `interface TemporalStabilityReport { frameCount; avgMad; maxMad; maxPixelDiff; pctGt5Max; pctGt15Max; meanLumaSpan; macro8, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `frameCount` | yes | `number` |
| `avgMad` | yes | `number` |
| `maxMad` | yes | `number` |
| `maxPixelDiff` | yes | `number` |
| `pctGt5Max` | yes | `number` |
| `pctGt15Max` | yes | `number` |
| `meanLumaSpan` | yes | `number` |
| `macro8` | yes | `MacroBlockTemporalStats` |
| `macro16` | yes | `MacroBlockTemporalStats` |

### TextureSubresource

- **Kind**: `interface`
- **Signature**: `interface TextureSubresource { mipLevel; arrayLayer; aspect? }`

| Member | Required | Type |
|---|---|---|
| `mipLevel` | yes | `number` |
| `arrayLayer` | yes | `number` |
| `aspect` | no | `GPUTextureAspect` |

### TimestampCoverage

- **Kind**: `interface`
- **Signature**: `interface TimestampCoverage { complete; missingPasses }`

| Member | Required | Type |
|---|---|---|
| `complete` | yes | `boolean` |
| `missingPasses` | yes | `readonly MissingPassTimestamps[]` |

### TimingStats

- **Kind**: `interface`
- **Signature**: `interface TimingStats { count; min; p50; p95; max; mean; stddev }`
- **Summary**: Distribution of one measured quantity over the measured replays, in nanoseconds.

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `min` | yes | `number` |
| `p50` | yes | `number` |
| `p95` | yes | `number` |
| `max` | yes | `number` |
| `mean` | yes | `number` |
| `stddev` | yes | `number` |

### TlasDescriptor

- **Kind**: `interface`
- **Signature**: `interface TlasDescriptor { label?; maxInstances; preference?; updateMode? }`

| Member | Required | Type |
|---|---|---|
| `label` | no | `string \| undefined` |
| `maxInstances` | yes | `number` |
| `preference` | no | `AccelerationStructureBuildPreference \| undefined` |
| `updateMode` | no | `AccelerationStructureUpdateMode \| undefined` |

### toRgba8

- **Kind**: `function`
- **Signature**: `(image: FloatImage, options?: DisplayOptions) => Uint8Array`

### UnseededResource

- **Kind**: `interface`
- **Signature**: `interface UnseededResource { resourceId; kind; format; sampleCount; omitted }`

| Member | Required | Type |
|---|---|---|
| `resourceId` | yes | `string` |
| `kind` | yes | `'buffer' \| 'texture'` |
| `format` | yes | `string \| null` |
| `sampleCount` | yes | `number` |
| `omitted` | yes | `boolean` |

### usesAccelerationStructures

- **Kind**: `function`
- **Signature**: `(tape: Tape) => boolean`
- **Summary**: Whether replaying the tape creates or builds acceleration structures.

### V7_TAPE_FORMAT_VERSION

- **Kind**: `const`
- **Signature**: `7`

### V7RhiCallEvent

- **Kind**: `type`
- **Signature**: `type RhiCallEvent = LegacyRhiCallEvent`

### V7RhiCapsRecorded

- **Kind**: `interface`
- **Signature**: `interface RhiCapsRecorded {  }`

### V7Tape

- **Kind**: `interface`
- **Signature**: `interface Tape { header; bootstrap; events; blobs }`

| Member | Required | Type |
|---|---|---|
| `header` | yes | `{ readonly formatVersion: typeof TAPE_FORMAT_VERSION; readonly rhiCaps: RhiCapsRecorded; readonly e…` |
| `bootstrap` | yes | `readonly BootstrapResource[]` |
| `events` | yes | `readonly RhiCallEvent[]` |
| `blobs` | yes | `readonly TapeBlob[]` |

### V7TapeBlob

- **Kind**: `interface`
- **Signature**: `interface TapeBlob { hash; bytes; compression }`

| Member | Required | Type |
|---|---|---|
| `hash` | yes | `string` |
| `bytes` | yes | `Uint8Array` |
| `compression` | yes | `TapeBlobCompression` |

### webgpuRayQueryCaps

- **Kind**: `function`
- **Signature**: `(device: GPUDevice) => RhiRayQueryCaps`

### wgslEnablesRayQuery

- **Kind**: `function`
- **Signature**: `(code: string) => boolean`
- **Summary**: Whether WGSL source enables the `wgpu_ray_query` extension.

### WorkAccelerationStructure

- **Kind**: `interface`
- **Signature**: `interface WorkAccelerationStructure { tlasHandleId; label; status; instanceCount; blasHandleIds }`

| Member | Required | Type |
|---|---|---|
| `tlasHandleId` | yes | `string` |
| `label` | yes | `string \| null` |
| `status` | yes | `'built' \| 'unbuilt'` |
| `instanceCount` | yes | `number` |
| `blasHandleIds` | yes | `readonly string[]` |

### WorkBinding

- **Kind**: `interface`
- **Signature**: `interface WorkBinding { groupIndex; binding; bindGroupId; resourceId; resourceKind; bufferOffset; bufferSize; dynamicOffset, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `groupIndex` | yes | `number` |
| `binding` | yes | `number` |
| `bindGroupId` | yes | `string` |
| `resourceId` | yes | `string \| null` |
| `resourceKind` | yes | `string \| null` |
| `bufferOffset` | yes | `number \| null` |
| `bufferSize` | yes | `number \| null` |
| `dynamicOffset` | yes | `number \| null` |
| `access` | yes | `BindingAccess` |
| `accelerationStructure` | no | `WorkAccelerationStructure` |

### WorkEntry

- **Kind**: `interface`
- **Signature**: `interface WorkEntry { commandIndex; drawCall; pipeline; bindings; vertexBuffers; indexBuffer; attachments }`

| Member | Required | Type |
|---|---|---|
| `commandIndex` | yes | `number` |
| `drawCall` | yes | `JsonValue` |
| `pipeline` | yes | `WorkPipeline` |
| `bindings` | yes | `readonly WorkBinding[]` |
| `vertexBuffers` | yes | `readonly { readonly slot: number; readonly bufferHandleId: string; readonly offset: number; readonl…` |
| `indexBuffer` | yes | `{ readonly bufferHandleId: string; readonly format: string; readonly offset: number; readonly size:…` |
| `attachments` | yes | `{ readonly colorViewHandleIds: readonly string[]; readonly colorResolveViewHandleIds: readonly (str…` |

### workEventKinds

- **Kind**: `const`
- **Signature**: `readonly ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "dispatchWorkgroups", "dispatchWorkgroupsIndirect"]`

### WorkInspection

- **Kind**: `interface`
- **Signature**: `interface WorkInspection { workIndex; eventIndex; passIndex; attachment; outputs?; shaders?; resourceIds? }`

| Member | Required | Type |
|---|---|---|
| `workIndex` | yes | `number` |
| `eventIndex` | yes | `number` |
| `passIndex` | yes | `number` |
| `attachment` | yes | `ReplayReadbackResult \| undefined` |
| `outputs` | no | `readonly WorkOutputRead[]` |
| `shaders` | no | `WorkPipeline['shaders']` |
| `resourceIds` | no | `readonly string[]` |

### WorkOutput

- **Kind**: `interface`
- **Signature**: `interface WorkOutput { name; role; request }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `role` | yes | `'color' \| 'depth' \| 'storage-buffer' \| 'storage-texture'` |
| `request` | yes | `BatchReadRequest` |

### WorkOutputRead

- **Kind**: `interface`
- **Signature**: `interface WorkOutputRead { result }`

| Member | Required | Type |
|---|---|---|
| `result` | yes | `Result<ReplayReadbackResult, RhiDebugError>` |

### workOutputs

- **Kind**: `function`
- **Signature**: `(work: WorkEntry) => readonly WorkOutput[]`

### WorkPipeline

- **Kind**: `type`
- **Signature**: `type WorkPipeline = | { readonly status: 'available'; readonly pipelineHandleId: string; readonly kind: 'render' | 'compute'; readonly descriptor: JsonValue; readonly shaders: readonly { readonly sta…`
