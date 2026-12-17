# @forgeax/engine/profiler

> ForgeAX Engine 0.7.0 · Tier: `game` · 37 exports

CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/profiler';
```

## Exports

### buildProfileModel

- **Kind**: `function`
- **Signature**: `(value: unknown, options?: BuildProfileModelOptions) => ProfileResult<ProfileModel, ProfileArtifactError>`

### BuildProfileModelOptions

- **Kind**: `interface`
- **Signature**: `interface BuildProfileModelOptions { orderEvidence? }`

| Member | Required | Type |
|---|---|---|
| `orderEvidence` | no | `ProfileRecordOrderEvidence` |

### compareProfileCaptures

- **Kind**: `function`
- **Signature**: `(left: unknown, right: unknown) => ProfileResult<ProfileComparisonProjection, ProfileComparisonError>`
- **Summary**: Compares two imported ProfileCapture artifacts without mutating either input.

### createProfileClock

- **Kind**: `function`
- **Signature**: `(readMicros?: () => number) => ProfileClock`

### createProfiler

- **Kind**: `function`
- **Signature**: `(options?: ProfilerOptions) => Profiler`

### ProfileAllocationReport

- **Kind**: `interface`
- **Signature**: `interface ProfileAllocationReport { profilerEventObjectAllocations }`

| Member | Required | Type |
|---|---|---|
| `profilerEventObjectAllocations` | yes | `number` |

### ProfileCapture

- **Kind**: `type`
- **Signature**: `type ProfileCapture = { readonly schemaVersion: '1.0'; readonly captureId: string; readonly timeUnit: 'microseconds'; readonly frameLimit: number; readonly eventLimit: number; readonly phaseCatalog: …`

### ProfileComparisonError

- **Kind**: `type`
- **Signature**: `type ProfileComparisonError = ProfileArtifactError & { readonly detail: ProfileArtifactError['detail'] & { readonly side: 'left' | 'right'; }; }`

### ProfileComparisonPhaseDelta

- **Kind**: `interface`
- **Signature**: `interface ProfileComparisonPhaseDelta { count?; skipCount?; p95DurationMicros? }`

| Member | Required | Type |
|---|---|---|
| `count` | no | `number` |
| `skipCount` | no | `number` |
| `p95DurationMicros` | no | `number` |

### ProfileComparisonPhaseFact

- **Kind**: `type`
- **Signature**: `type ProfileComparisonPhaseFact = Pick< ProfilePhaseModel, 'count' | 'skipCount' | 'p95DurationMicros' >`

### ProfileComparisonPhaseIdentity

- **Kind**: `type`
- **Signature**: `type ProfileComparisonPhaseIdentity = Pick< ProfilePhaseModel, 'source' | 'phase' | 'parentSource' | 'parentPhase' >`

### ProfileComparisonPhaseRow

- **Kind**: `interface`
- **Signature**: `interface ProfileComparisonPhaseRow { identity; left?; right?; delta? }`

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `ProfileComparisonPhaseIdentity` |
| `left` | no | `ProfileComparisonPhaseFact` |
| `right` | no | `ProfileComparisonPhaseFact` |
| `delta` | no | `ProfileComparisonPhaseDelta` |

### ProfileComparisonProjection

- **Kind**: `interface`
- **Signature**: `interface ProfileComparisonProjection { left; right; phases }`

| Member | Required | Type |
|---|---|---|
| `left` | yes | `ProfileComparisonSide` |
| `right` | yes | `ProfileComparisonSide` |
| `phases` | yes | `readonly ProfileComparisonPhaseRow[]` |

### ProfileComparisonSide

- **Kind**: `type`
- **Signature**: `type ProfileComparisonSide = Pick<ProfileModel, 'summary'>`

### ProfileCompleteness

- **Kind**: `type`
- **Signature**: `type ProfileCompleteness = { readonly status: 'complete' | 'partial' | 'overflow'; readonly retainedEventCount: number; readonly droppedEventCount: number; readonly incompleteReason?: string; readonl…`

### ProfileCompletionCpuObservation

- **Kind**: `interface`
- **Signature**: `interface ProfileCompletionCpuObservation { captureId; profileFrameId; receiptFrameId; deviceGeneration; callbackStatus; startMicros; endMicros; durationMicros }`
- **Summary**: Synchronous App CPU work performed when a profiled receipt completion is notified.

| Member | Required | Type |
|---|---|---|
| `captureId` | yes | `string` |
| `profileFrameId` | yes | `number` |
| `receiptFrameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `callbackStatus` | yes | `'returned' \| 'threw'` |
| `startMicros` | yes | `number` |
| `endMicros` | yes | `number` |
| `durationMicros` | yes | `number` |

### ProfileDetail

- **Kind**: `type`
- **Signature**: `type ProfileDetail = 'owner' | 'passes' | 'nested'`

### ProfileDurationDistribution

- **Kind**: `interface`
- **Signature**: `interface ProfileDurationDistribution { sampleCount; totalDurationMicros; p50DurationMicros; p90DurationMicros; p95DurationMicros; p99DurationMicros; maxDurationMicros }`

| Member | Required | Type |
|---|---|---|
| `sampleCount` | yes | `number` |
| `totalDurationMicros` | yes | `number` |
| `p50DurationMicros` | yes | `number \| null` |
| `p90DurationMicros` | yes | `number \| null` |
| `p95DurationMicros` | yes | `number \| null` |
| `p99DurationMicros` | yes | `number \| null` |
| `maxDurationMicros` | yes | `number \| null` |

### ProfileFrameModel

- **Kind**: `interface`
- **Signature**: `interface ProfileFrameModel { frameId; recordCount; phaseCount; skipCount; durationMicros; unionDurationMicros; selfDurationMicros; records }`

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `recordCount` | yes | `number` |
| `phaseCount` | yes | `number` |
| `skipCount` | yes | `number` |
| `durationMicros` | yes | `number` |
| `unionDurationMicros` | yes | `number` |
| `selfDurationMicros` | yes | `number \| null` |
| `records` | yes | `readonly ProfileRecord[]` |

### ProfileFrameToken

- **Kind**: `interface`
- **Signature**: `interface ProfileFrameToken { captureId; frameId }`

| Member | Required | Type |
|---|---|---|
| `captureId` | yes | `string` |
| `frameId` | yes | `number` |

### ProfileModel

- **Kind**: `interface`
- **Signature**: `interface ProfileModel { summary; frames; phases; invocations }`

| Member | Required | Type |
|---|---|---|
| `summary` | yes | `ProfileSummaryModel` |
| `frames` | yes | `readonly ProfileFrameModel[]` |
| `phases` | yes | `readonly ProfilePhaseModel[]` |
| `invocations` | yes | `readonly ProfilePhaseInvocationModel[]` |

### ProfilePhaseInvocationModel

- **Kind**: `interface`
- **Signature**: `interface ProfilePhaseInvocationModel { recordIndex; parentRecordIndex?; childRecordIndices; selfDurationMicros }`

| Member | Required | Type |
|---|---|---|
| `recordIndex` | yes | `number` |
| `parentRecordIndex` | no | `number` |
| `childRecordIndices` | yes | `readonly number[]` |
| `selfDurationMicros` | yes | `number \| null` |

### ProfilePhaseModel

- **Kind**: `interface`
- **Signature**: `interface ProfilePhaseModel { count; skipCount; totalDurationMicros; unionDurationMicros; selfDurationMicros; callDuration; frameDuration; calledFrameCount, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `skipCount` | yes | `number` |
| `totalDurationMicros` | yes | `number` |
| `unionDurationMicros` | yes | `number` |
| `selfDurationMicros` | yes | `number \| null` |
| `callDuration` | yes | `ProfileDurationDistribution` |
| `frameDuration` | yes | `ProfileDurationDistribution` |
| `calledFrameCount` | yes | `number` |
| `p95DurationMicros` | yes | `number \| null` |

### ProfilePhaseRecord

- **Kind**: `type`
- **Signature**: `type ProfilePhaseRecord = { readonly kind: 'phase'; readonly source: ProfileSource; readonly frameId: number; readonly phase: string; readonly parentSource?: ProfileSource; readonly parentPhase?: str…`

### Profiler

- **Kind**: `interface`
- **Signature**: `interface Profiler { registerPhaseCatalog; startCapture; activeCaptureId; activeSession; latestCapture; hasCompletionCpuObservers; observeCompletionCpu; observeReceiptCompletion, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `registerPhaseCatalog` | yes | `(source: ProfilerCatalogSource, phases: readonly string[], dynamicPhases?: Profi…) => ProfilerResult<() => void>` |
| `startCapture` | yes | `(limits: RecorderLimits) => ProfilerResult<RecorderSession>` |
| `activeCaptureId` | yes | `() => string \| undefined` |
| `activeSession` | yes | `() => RecorderSession \| undefined` |
| `latestCapture` | yes | `() => ProfileCapture \| undefined` |
| `hasCompletionCpuObservers` | yes | `() => boolean` |
| `observeCompletionCpu` | yes | `(listener: (observation: ProfileCompletionCpuObservation) => void) => () => void` |
| `observeReceiptCompletion` | yes | `(receipt: ProfileReceiptCompletionIdentity, callback: () => T) => T` |
| `phaseCatalog` | yes | `RecorderPhaseCatalog` |

### ProfileReceiptCompletionIdentity

- **Kind**: `interface`
- **Signature**: `interface ProfileReceiptCompletionIdentity { profileFrame?; frameId; deviceGeneration }`
- **Summary**: Minimal identity from the exact submitted Render receipt.

| Member | Required | Type |
|---|---|---|
| `profileFrame` | no | `ProfileFrameToken \| undefined` |
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |

### ProfileRecord

- **Kind**: `type`
- **Signature**: `type ProfileRecord = ProfilePhaseRecord | ProfileSkipRecord`

### ProfileRecordOrderEvidence

- **Kind**: `type`
- **Signature**: `type ProfileRecordOrderEvidence = 'unspecified' | 'recorder-closure'`

### ProfilerError

- **Kind**: `type`
- **Signature**: `type ProfilerError = | ProfilerFailure< 'capture-boundary-invalid', { readonly frameLimit: unknown; readonly eventLimit: unknown } > | ProfilerFailure<'capture-already-active', { readonly captureId: …`
- **Summary**: Structured profiler failure with a code-specific detail payload.

### ProfilerErrorCode

- **Kind**: `type`
- **Signature**: `type ProfilerErrorCode = ProfilerError['code']`
- **Summary**: Closed expected-failure vocabulary derived from the public profiler error owner.

### ProfileResult

- **Kind**: `type`
- **Signature**: `type ProfileResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E }`

### ProfileSink

- **Kind**: `interface`
- **Signature**: `interface ProfileSink { write }`

| Member | Required | Type |
|---|---|---|
| `write` | yes | `(capture: ProfileCapture) => void \| ProfileSinkWriteResult` |

### ProfileSkipRecord

- **Kind**: `type`
- **Signature**: `type ProfileSkipRecord = { readonly kind: 'skip'; readonly source: ProfileSource; readonly frameId: number; readonly phase: string; readonly reason: string; }`

### ProfileSource

- **Kind**: `type`
- **Signature**: `type ProfileSource = 'app' | 'render'`

### ProfileSummaryModel

- **Kind**: `interface`
- **Signature**: `interface ProfileSummaryModel { frameRange; frameCount; recordCount; phaseCount; skipCount; p95DurationMicros; frameDuration }`

| Member | Required | Type |
|---|---|---|
| `frameRange` | yes | `{ readonly first: number; readonly last: number } \| null` |
| `frameCount` | yes | `number` |
| `recordCount` | yes | `number` |
| `phaseCount` | yes | `number` |
| `skipCount` | yes | `number` |
| `p95DurationMicros` | yes | `number \| null` |
| `frameDuration` | yes | `ProfileDurationDistribution` |

### RecorderSession

- **Kind**: `interface`
- **Signature**: `interface RecorderSession { captureId; detail; beginFrame; beginFrame; firstSourceFailure; currentFrameToken; beginPhase; beginPhase, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `captureId` | yes | `string` |
| `detail` | yes | `ProfileDetail` |
| `beginFrame` | yes | `() => ProfilerResult<ProfileFrameToken>` |
| `beginFrame` | yes | `(frameId: number) => ProfilerResult<void>` |
| `firstSourceFailure` | yes | `() => \| Extract<ProfilerError, { readonly code: 'profile-source-f…` |
| `currentFrameToken` | yes | `() => ProfileFrameToken \| undefined` |
| `beginPhase` | yes | `(input: ProfilePhaseStart) => ProfilerResult<void>` |
| `beginPhase` | yes | `(source: ProfileSource, phase: string) => ProfilerResult<void>` |
| `endPhase` | yes | `() => ProfilerResult<void>` |
| `recordSkip` | yes | `(input: ProfileSkipInput) => ProfilerResult<void>` |
| `endFrame` | yes | `() => ProfilerResult<void>` |
| `finish` | yes | `() => ProfilerResult<ProfileCapture>` |

### validateProfileCapture

- **Kind**: `function`
- **Signature**: `(value: unknown) => ProfileResult<ProfileCapture, ProfileArtifactError>`
