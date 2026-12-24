# @forgeax/engine/profiler

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 37 个导出

CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/profiler';
```

## 导出符号

### buildProfileModel

- **类型**: `function`
- **签名**: `(value: unknown, options?: BuildProfileModelOptions) => ProfileResult<ProfileModel, ProfileArtifactError>`

### BuildProfileModelOptions

- **类型**: `interface`
- **签名**: `interface BuildProfileModelOptions { orderEvidence? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `orderEvidence` | 否 | `ProfileRecordOrderEvidence` |

### compareProfileCaptures

- **类型**: `function`
- **签名**: `(left: unknown, right: unknown) => ProfileResult<ProfileComparisonProjection, ProfileComparisonError>`
- **说明**: Compares two imported ProfileCapture artifacts without mutating either input.

### createProfileClock

- **类型**: `function`
- **签名**: `(readMicros?: () => number) => ProfileClock`

### createProfiler

- **类型**: `function`
- **签名**: `(options?: ProfilerOptions) => Profiler`

### ProfileAllocationReport

- **类型**: `interface`
- **签名**: `interface ProfileAllocationReport { profilerEventObjectAllocations }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profilerEventObjectAllocations` | 是 | `number` |

### ProfileCapture

- **类型**: `type`
- **签名**: `type ProfileCapture = { readonly schemaVersion: '1.0'; readonly captureId: string; readonly timeUnit: 'microseconds'; readonly frameLimit: number; readonly eventLimit: number; readonly phaseCatalog: …`

### ProfileComparisonError

- **类型**: `type`
- **签名**: `type ProfileComparisonError = ProfileArtifactError & { readonly detail: ProfileArtifactError['detail'] & { readonly side: 'left' | 'right'; }; }`

### ProfileComparisonPhaseDelta

- **类型**: `interface`
- **签名**: `interface ProfileComparisonPhaseDelta { count?; skipCount?; p95DurationMicros? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 否 | `number` |
| `skipCount` | 否 | `number` |
| `p95DurationMicros` | 否 | `number` |

### ProfileComparisonPhaseFact

- **类型**: `type`
- **签名**: `type ProfileComparisonPhaseFact = Pick< ProfilePhaseModel, 'count' | 'skipCount' | 'p95DurationMicros' >`

### ProfileComparisonPhaseIdentity

- **类型**: `type`
- **签名**: `type ProfileComparisonPhaseIdentity = Pick< ProfilePhaseModel, 'source' | 'phase' | 'parentSource' | 'parentPhase' >`

### ProfileComparisonPhaseRow

- **类型**: `interface`
- **签名**: `interface ProfileComparisonPhaseRow { identity; left?; right?; delta? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `ProfileComparisonPhaseIdentity` |
| `left` | 否 | `ProfileComparisonPhaseFact` |
| `right` | 否 | `ProfileComparisonPhaseFact` |
| `delta` | 否 | `ProfileComparisonPhaseDelta` |

### ProfileComparisonProjection

- **类型**: `interface`
- **签名**: `interface ProfileComparisonProjection { left; right; phases }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `left` | 是 | `ProfileComparisonSide` |
| `right` | 是 | `ProfileComparisonSide` |
| `phases` | 是 | `readonly ProfileComparisonPhaseRow[]` |

### ProfileComparisonSide

- **类型**: `type`
- **签名**: `type ProfileComparisonSide = Pick<ProfileModel, 'summary'>`

### ProfileCompleteness

- **类型**: `type`
- **签名**: `type ProfileCompleteness = { readonly status: 'complete' | 'partial' | 'overflow'; readonly retainedEventCount: number; readonly droppedEventCount: number; readonly incompleteReason?: string; readonl…`

### ProfileCompletionCpuObservation

- **类型**: `interface`
- **签名**: `interface ProfileCompletionCpuObservation { captureId; profileFrameId; receiptFrameId; deviceGeneration; callbackStatus; startMicros; endMicros; durationMicros }`
- **说明**: Synchronous App CPU work performed when a profiled receipt completion is notified.

| 成员 | 必填 | 类型 |
|---|---|---|
| `captureId` | 是 | `string` |
| `profileFrameId` | 是 | `number` |
| `receiptFrameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `callbackStatus` | 是 | `'returned' \| 'threw'` |
| `startMicros` | 是 | `number` |
| `endMicros` | 是 | `number` |
| `durationMicros` | 是 | `number` |

### ProfileDetail

- **类型**: `type`
- **签名**: `type ProfileDetail = 'owner' | 'passes' | 'nested'`

### ProfileDurationDistribution

- **类型**: `interface`
- **签名**: `interface ProfileDurationDistribution { sampleCount; totalDurationMicros; p50DurationMicros; p90DurationMicros; p95DurationMicros; p99DurationMicros; maxDurationMicros }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sampleCount` | 是 | `number` |
| `totalDurationMicros` | 是 | `number` |
| `p50DurationMicros` | 是 | `number \| null` |
| `p90DurationMicros` | 是 | `number \| null` |
| `p95DurationMicros` | 是 | `number \| null` |
| `p99DurationMicros` | 是 | `number \| null` |
| `maxDurationMicros` | 是 | `number \| null` |

### ProfileFrameModel

- **类型**: `interface`
- **签名**: `interface ProfileFrameModel { frameId; recordCount; phaseCount; skipCount; durationMicros; unionDurationMicros; selfDurationMicros; records }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `recordCount` | 是 | `number` |
| `phaseCount` | 是 | `number` |
| `skipCount` | 是 | `number` |
| `durationMicros` | 是 | `number` |
| `unionDurationMicros` | 是 | `number` |
| `selfDurationMicros` | 是 | `number \| null` |
| `records` | 是 | `readonly ProfileRecord[]` |

### ProfileFrameToken

- **类型**: `interface`
- **签名**: `interface ProfileFrameToken { captureId; frameId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `captureId` | 是 | `string` |
| `frameId` | 是 | `number` |

### ProfileModel

- **类型**: `interface`
- **签名**: `interface ProfileModel { summary; frames; phases; invocations }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `summary` | 是 | `ProfileSummaryModel` |
| `frames` | 是 | `readonly ProfileFrameModel[]` |
| `phases` | 是 | `readonly ProfilePhaseModel[]` |
| `invocations` | 是 | `readonly ProfilePhaseInvocationModel[]` |

### ProfilePhaseInvocationModel

- **类型**: `interface`
- **签名**: `interface ProfilePhaseInvocationModel { recordIndex; parentRecordIndex?; childRecordIndices; selfDurationMicros }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `recordIndex` | 是 | `number` |
| `parentRecordIndex` | 否 | `number` |
| `childRecordIndices` | 是 | `readonly number[]` |
| `selfDurationMicros` | 是 | `number \| null` |

### ProfilePhaseModel

- **类型**: `interface`
- **签名**: `interface ProfilePhaseModel { count; skipCount; totalDurationMicros; unionDurationMicros; selfDurationMicros; callDuration; frameDuration; calledFrameCount, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `skipCount` | 是 | `number` |
| `totalDurationMicros` | 是 | `number` |
| `unionDurationMicros` | 是 | `number` |
| `selfDurationMicros` | 是 | `number \| null` |
| `callDuration` | 是 | `ProfileDurationDistribution` |
| `frameDuration` | 是 | `ProfileDurationDistribution` |
| `calledFrameCount` | 是 | `number` |
| `p95DurationMicros` | 是 | `number \| null` |

### ProfilePhaseRecord

- **类型**: `type`
- **签名**: `type ProfilePhaseRecord = { readonly kind: 'phase'; readonly source: ProfileSource; readonly frameId: number; readonly phase: string; readonly parentSource?: ProfileSource; readonly parentPhase?: str…`

### Profiler

- **类型**: `interface`
- **签名**: `interface Profiler { registerPhaseCatalog; startCapture; activeCaptureId; activeSession; latestCapture; hasCompletionCpuObservers; observeCompletionCpu; observeReceiptCompletion, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `registerPhaseCatalog` | 是 | `(source: ProfilerCatalogSource, phases: readonly string[], dynamicPhases?: Profi…) => ProfilerResult<() => void>` |
| `startCapture` | 是 | `(limits: RecorderLimits) => ProfilerResult<RecorderSession>` |
| `activeCaptureId` | 是 | `() => string \| undefined` |
| `activeSession` | 是 | `() => RecorderSession \| undefined` |
| `latestCapture` | 是 | `() => ProfileCapture \| undefined` |
| `hasCompletionCpuObservers` | 是 | `() => boolean` |
| `observeCompletionCpu` | 是 | `(listener: (observation: ProfileCompletionCpuObservation) => void) => () => void` |
| `observeReceiptCompletion` | 是 | `(receipt: ProfileReceiptCompletionIdentity, callback: () => T) => T` |
| `phaseCatalog` | 是 | `RecorderPhaseCatalog` |

### ProfileReceiptCompletionIdentity

- **类型**: `interface`
- **签名**: `interface ProfileReceiptCompletionIdentity { profileFrame?; frameId; deviceGeneration }`
- **说明**: Minimal identity from the exact submitted Render receipt.

| 成员 | 必填 | 类型 |
|---|---|---|
| `profileFrame` | 否 | `ProfileFrameToken \| undefined` |
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |

### ProfileRecord

- **类型**: `type`
- **签名**: `type ProfileRecord = ProfilePhaseRecord | ProfileSkipRecord`

### ProfileRecordOrderEvidence

- **类型**: `type`
- **签名**: `type ProfileRecordOrderEvidence = 'unspecified' | 'recorder-closure'`

### ProfilerError

- **类型**: `type`
- **签名**: `type ProfilerError = | ProfilerFailure< 'capture-boundary-invalid', { readonly frameLimit: unknown; readonly eventLimit: unknown } > | ProfilerFailure<'capture-already-active', { readonly captureId: …`
- **说明**: Structured profiler failure with a code-specific detail payload.

### ProfilerErrorCode

- **类型**: `type`
- **签名**: `type ProfilerErrorCode = ProfilerError['code']`
- **说明**: Closed expected-failure vocabulary derived from the public profiler error owner.

### ProfileResult

- **类型**: `type`
- **签名**: `type ProfileResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E }`

### ProfileSink

- **类型**: `interface`
- **签名**: `interface ProfileSink { write }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `write` | 是 | `(capture: ProfileCapture) => void \| ProfileSinkWriteResult` |

### ProfileSkipRecord

- **类型**: `type`
- **签名**: `type ProfileSkipRecord = { readonly kind: 'skip'; readonly source: ProfileSource; readonly frameId: number; readonly phase: string; readonly reason: string; }`

### ProfileSource

- **类型**: `type`
- **签名**: `type ProfileSource = 'app' | 'render'`

### ProfileSummaryModel

- **类型**: `interface`
- **签名**: `interface ProfileSummaryModel { frameRange; frameCount; recordCount; phaseCount; skipCount; p95DurationMicros; frameDuration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameRange` | 是 | `{ readonly first: number; readonly last: number } \| null` |
| `frameCount` | 是 | `number` |
| `recordCount` | 是 | `number` |
| `phaseCount` | 是 | `number` |
| `skipCount` | 是 | `number` |
| `p95DurationMicros` | 是 | `number \| null` |
| `frameDuration` | 是 | `ProfileDurationDistribution` |

### RecorderSession

- **类型**: `interface`
- **签名**: `interface RecorderSession { captureId; detail; beginFrame; beginFrame; firstSourceFailure; currentFrameToken; beginPhase; beginPhase, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `captureId` | 是 | `string` |
| `detail` | 是 | `ProfileDetail` |
| `beginFrame` | 是 | `() => ProfilerResult<ProfileFrameToken>` |
| `beginFrame` | 是 | `(frameId: number) => ProfilerResult<void>` |
| `firstSourceFailure` | 是 | `() => \| Extract<ProfilerError, { readonly code: 'profile-source-f…` |
| `currentFrameToken` | 是 | `() => ProfileFrameToken \| undefined` |
| `beginPhase` | 是 | `(input: ProfilePhaseStart) => ProfilerResult<void>` |
| `beginPhase` | 是 | `(source: ProfileSource, phase: string) => ProfilerResult<void>` |
| `endPhase` | 是 | `() => ProfilerResult<void>` |
| `recordSkip` | 是 | `(input: ProfileSkipInput) => ProfilerResult<void>` |
| `endFrame` | 是 | `() => ProfilerResult<void>` |
| `finish` | 是 | `() => ProfilerResult<ProfileCapture>` |

### validateProfileCapture

- **类型**: `function`
- **签名**: `(value: unknown) => ProfileResult<ProfileCapture, ProfileArtifactError>`
