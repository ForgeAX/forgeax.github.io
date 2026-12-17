# @forgeax/engine/audio

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 62 个导出

ECS audio, Host Web Audio playback, and asset import entries for ForgeAX.

```ts
import { ... } from '@forgeax/engine/audio';
```

## 导出符号

### AcousticEnvironment

- **类型**: `interface`
- **签名**: `interface AcousticEnvironment { bus; wet?; sends }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bus` | 是 | `string` |
| `wet` | 否 | `AcousticParameter` |
| `sends` | 是 | `readonly { readonly target: string; readonly gain: AcousticParameter }[]` |

### acousticFailure

- **类型**: `function`
- **签名**: `(reason: string) => Result<never, AudioError>`

### AcousticParameter

- **类型**: `interface`
- **签名**: `interface AcousticParameter { weight; value }`
- **说明**: Blend an absolute parameter target with its latest explicit value.

| 成员 | 必填 | 类型 |
|---|---|---|
| `weight` | 是 | `number` |
| `value` | 是 | `number` |

### AcousticRegion

- **类型**: `component`
- **签名**: `Component<"AcousticRegion", { readonly enabled: "bool"; readonly shape: "enum"; readonly halfExtents: "array<f32, 3>"; readonly radius: "f32"; readonly priority: "i32"; readonly blendDistance: "f32";…`

### AcousticRoutes

- **类型**: `interface`
- **签名**: `interface AcousticRoutes { fallback; buses }`
- **说明**: An automatic layer over the latest explicit source bus.

| 成员 | 必填 | 类型 |
|---|---|---|
| `fallback` | 是 | `number` |
| `buses` | 是 | `readonly { readonly bus: string; readonly gain: number }[]` |

### AcousticShapeValue

- **类型**: `const`
- **签名**: `{ readonly box: 0; readonly sphere: 1; }`
- **说明**: Ordinary SceneAsset fields; no physics trigger or second asset registry.

### acquireAudioPlaybackRate

- **类型**: `function`
- **签名**: `(backend: AudioBackend, scale?: number) => AudioPlaybackRateLease`
- **说明**: Minimum active contribution wins.

### AUDIO_ENGINE_RESOURCE_KEY

- **类型**: `resource`
- **签名**: `Resource<AudioBackend>`

### AUDIO_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<"stream-failed" | "context-creation-failed" | "decode-failed" | "context-suspended" | "invalid-clip-handle" | "bus-not-found" | "control-failed", string>>`

### AudioBackend

- **类型**: `interface`
- **签名**: `interface AudioBackend { prepareClips?; music; setAcousticRoutes; setAcousticEnvironment; reportError; play; stop; setVolume, … (+16) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepareClips` | 否 | `(requestId: string, assets: AssetReferenceOwner, clips: readonly AssetHandle<'au…) => () => void` |
| `music` | 是 | `(command: MusicCommand) => void` |
| `setAcousticRoutes` | 是 | `(entityId: number, routes: AcousticRoutes) => void` |
| `setAcousticEnvironment` | 是 | `(environment: readonly AcousticEnvironment[]) => void` |
| `reportError` | 是 | `(error: AudioError) => void` |
| `play` | 是 | `(entityId: number, assets: AssetReferenceOwner, clip: AssetHandle<'audio'>, opts…) => void` |
| `stop` | 是 | `(entityId: number) => void` |
| `setVolume` | 是 | `(entityId: number, volume: number) => void` |
| `setGlobalPlaybackRate` | 是 | `(scale: number) => void` |
| `setPlaybackRate` | 是 | `(entityId: number, playbackRate: number) => void` |
| `setPaused` | 是 | `(entityId: number, paused: boolean) => void` |
| `seek` | 是 | `(entityId: number, position: number) => void` |
| `configureBuses` | 是 | `(buses: readonly AudioBus[]) => void` |
| `setBus` | 是 | `(entityId: number, bus: BusName) => void` |
| `setBusWet` | 是 | `(bus: BusName, wet: number) => void` |
| `setBusLowPass` | 是 | `(bus: BusName, owner: string, filter: { readonly cutoffHz: number; readonly q: n…) => void` |
| `setBusSendGain` | 是 | `(bus: BusName, target: BusName, gain: number) => void` |
| `setBusVolume` | 是 | `(busName: BusName, volume: number) => void` |
| `setBusMute` | 是 | `(busName: BusName, muted: boolean) => void` |
| `setSourcePose` | 是 | `(entityId: number, pose: AudioSourcePose) => void` |
| `setListenerPose` | 是 | `(pose: AudioListenerPose) => void` |
| `getState` | 是 | `() => AudioState` |
| `getActiveSourceCount` | 是 | `() => number \| null` |
| `destroy` | 是 | `() => void` |

### audioBackendPlugin

- **类型**: `function`
- **签名**: `(backend: AudioBackend) => Plugin`

### AudioBus

- **类型**: `interface`
- **签名**: `interface AudioBus { id; parent; volume?; muted?; sends? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `parent` | 是 | `string \| null` |
| `volume` | 否 | `number` |
| `muted` | 否 | `boolean` |
| `sends` | 否 | `readonly AudioBusSend[]` |

### AudioBusSend

- **类型**: `interface`
- **签名**: `interface AudioBusSend { bus; gain; tap }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bus` | 是 | `string` |
| `gain` | 是 | `number` |
| `tap` | 是 | `'pre-fader' \| 'post-fader'` |

### AudioClipAsset

- **类型**: `type`
- **签名**: `type AudioClipAsset = { readonly kind: 'audio'; readonly sourceKey: string; readonly mediaType: `audio/${string}`; } & ( | { readonly bytes: Uint8Array; readonly stream?: never } | { readonly bytes?:…`

### AudioClipIdentity

- **类型**: `interface`
- **签名**: `interface AudioClipIdentity { owner; handle; revision }`
- **说明**: Wire identity comes only from the asset owner; sourceKey remains provenance.

| 成员 | 必填 | 类型 |
|---|---|---|
| `owner` | 是 | `string` |
| `handle` | 是 | `number` |
| `revision` | 是 | `number` |

### audioContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<AudioClipAsset, "audio">`

### AudioError

- **类型**: `class`
- **签名**: `class AudioError { fromDetail() }`

### AudioErrorCode

- **类型**: `type`
- **签名**: `type AudioErrorCode = AudioErrorDetail['code']`
- **说明**: Closed `AudioErrorCode` union.

### AudioErrorDetail

- **类型**: `type`
- **签名**: `type AudioErrorDetail = | { readonly code: 'stream-failed'; readonly reason: | 'unsupported-format' | 'range-unsupported' | 'range-oversized' | 'integrity-failed' | 'network-failed' | 'budget-exceede…`

### AudioIntent

- **类型**: `type`
- **签名**: `type AudioIntent = | { readonly kind: 'cancel-clip-preparation'; readonly requestId: string } | { readonly kind: 'prepare-clips'; readonly requestId: string; readonly clips: readonly { readonly asset…`

### AudioIntentBackend

- **类型**: `interface`
- **签名**: `interface AudioIntentBackend { rejectPublication }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rejectPublication` | 是 | `(asset: AudioClipIdentity) => void` |

### AudioIntentBackendOptions

- **类型**: `interface`
- **签名**: `interface AudioIntentBackendOptions { emit; maxPublishedBytes?; maxPublishedSources?; state? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `emit` | 是 | `(intent: AudioIntent) => void \| AudioClipIdentity` |
| `maxPublishedBytes` | 否 | `number` |
| `maxPublishedSources` | 否 | `number` |
| `state` | 否 | `() => AudioState \| undefined` |

### AudioListener

- **类型**: `component`
- **签名**: `Component<"AudioListener", {}>`

### AudioListenerPose

- **类型**: `interface`
- **签名**: `interface AudioListenerPose { upX; upY; upZ }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `upX` | 是 | `number` |
| `upY` | 是 | `number` |
| `upZ` | 是 | `number` |

### AudioPlaybackRateLease

- **类型**: `interface`
- **签名**: `interface AudioPlaybackRateLease { active; scale; set; release }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `scale` | 是 | `number` |
| `set` | 是 | `(scale: number) => void` |
| `release` | 是 | `() => void` |

### AudioPlayOptions

- **类型**: `interface`
- **签名**: `interface AudioPlayOptions { acousticRoutes?; fromPosition?; playbackRate?; paused?; loop; volume; spatialBlend; spatialModel?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `acousticRoutes` | 否 | `AcousticRoutes` |
| `fromPosition` | 否 | `number` |
| `playbackRate` | 否 | `number` |
| `paused` | 否 | `boolean` |
| `loop` | 是 | `boolean` |
| `volume` | 是 | `number` |
| `spatialBlend` | 是 | `number` |
| `spatialModel` | 否 | `AudioSpatialModel` |
| `bus` | 是 | `BusName` |
| `sourcePose` | 否 | `AudioSourcePose` |
| `coneInnerAngle` | 否 | `number` |
| `coneOuterAngle` | 否 | `number` |
| `coneOuterGain` | 否 | `number` |

### audioPlugin

- **类型**: `function`
- **签名**: `() => Plugin`

### AudioPreparationReceipt

- **类型**: `interface`
- **签名**: `interface AudioPreparationReceipt { requestId; status; sourceCount; failure? }`
- **说明**: Caller generates a fresh request ID for each preparation, including rebuilds.

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestId` | 是 | `string` |
| `status` | 是 | `'pending' \| 'ready' \| 'rejected'` |
| `sourceCount` | 是 | `number` |
| `failure` | 否 | `Pick<AudioError, 'code' \| 'expected' \| 'hint' \| 'detail'>` |

### AudioSource

- **类型**: `component`
- **签名**: `Component<"AudioSource", { readonly clip: "asset<audio>"; readonly playing: "bool"; readonly loop: "bool"; readonly paused: "bool"; readonly playbackRate: "f32"; readonly fromPosition: "f32"; readonl…`

### AudioSourcePose

- **类型**: `interface`
- **签名**: `interface AudioSourcePose { positionX; positionY; positionZ; forwardX; forwardY; forwardZ }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `positionX` | 是 | `number` |
| `positionY` | 是 | `number` |
| `positionZ` | 是 | `number` |
| `forwardX` | 是 | `number` |
| `forwardY` | 是 | `number` |
| `forwardZ` | 是 | `number` |

### AudioSpatialModel

- **类型**: `type`
- **签名**: `type AudioSpatialModel = 'equalpower' | 'hrtf'`

### AudioSpatialModelValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly equalpower: 0; readonly hrtf: 1; }>`

### AudioState

- **类型**: `interface`
- **签名**: `interface AudioState { preparation?; cache?; music?; streaming?; contextState; activeSourceCount; lastError }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `preparation` | 否 | `AudioPreparationReceipt` |
| `cache` | 否 | `{ readonly sources: number; readonly encodedBytes: number; readonly decodedBytes: number; readonly …` |
| `music` | 否 | `MusicState` |
| `streaming` | 否 | `{ readonly encodedBytes: number; readonly pcmBytes: number; readonly pendingBytes: number; readonly…` |
| `contextState` | 是 | `'running' \| 'suspended' \| 'closed' \| 'unavailable'` |
| `activeSourceCount` | 是 | `number \| null` |
| `lastError` | 是 | `AudioError \| null` |

### AudioTickOrder

- **类型**: `system`
- **签名**: `SystemSet`

### audioTickSystem

- **类型**: `function`
- **签名**: `(world: World, backend: TickBackend) => void`

### BusName

- **类型**: `type`
- **签名**: `type BusName = string`

### createAcousticRegionSystem

- **类型**: `function`
- **签名**: `() => { reset(backend: AudioBackend): void; update(world: World, backend: AudioBackend): Result<void, AudioError>; }`
- **说明**: Per-World projection.

### createAudioIntentBackend

- **类型**: `function`
- **签名**: `(options: AudioIntentBackendOptions) => AudioIntentBackend`

### createSoundCuePlayer

- **类型**: `function`
- **签名**: `(world: World, audio: AudioBackend, assets: AssetReferenceOwner, clips: readonly AssetHandle<"audio">[], cue?: SoundCue, seed?: number) => SoundCuePlayer`
- **说明**: Create a player for one cue from clips the caller has loaded.

### DEFAULT_AUDIO_BUSES

- **类型**: `const`
- **签名**: `readonly AudioBus[]`

### isMusicState

- **类型**: `function`
- **签名**: `(value: unknown) => value is MusicState`
- **说明**: Result-report admission uses the same bounded vocabulary as the transport.

### listenerPoseFromWorldMatrix

- **类型**: `function`
- **签名**: `(world: Float32Array) => { upX: number; upY: number; upZ: number; positionX: number; positionY: number; positionZ: number; forwardX: number; forwardY: number; forwardZ: number; }`

### loadMusicScore

- **类型**: `function`
- **签名**: `(score: MusicScore, assets: AssetRegistry) => Promise<Result<MusicPreparation, RuntimeAssetError | MusicFailure>>`
- **说明**: Resolve ordinary GUIDs in the existing asset owner; preparation samples their current values.

### MUSIC_LIMITS

- **类型**: `const`
- **签名**: `{ readonly stems: 16; readonly pending: 128; readonly receipts: 256; }`
- **说明**: Shared production and report-admission capacities for one music transport.

### MusicCommand

- **类型**: `type`
- **签名**: `type MusicCommand = { readonly requestId: number } & ( | { readonly kind: 'prepare'; readonly score: MusicPreparation } | { readonly kind: 'mix'; readonly epoch: number; readonly gains: readonly numb…`
- **说明**: The Host assigns epochs.

### musicFailure

- **类型**: `function`
- **签名**: `(code: MusicFailureCode, reason: string) => MusicFailure`

### MusicFailure

- **类型**: `interface`
- **签名**: `interface MusicFailure { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `MusicFailureCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly reason: string }` |

### MusicFailureCode

- **类型**: `type`
- **签名**: `type MusicFailureCode = (typeof MUSIC_FAILURE_CODES)[number]`

### MusicPreparation

- **类型**: `interface`
- **签名**: `interface MusicPreparation { assets; stems }`
- **说明**: Host-only preparation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `assets` | 是 | `AssetReferenceOwner` |
| `stems` | 是 | `readonly { readonly clip: AssetHandle<'audio'>; readonly offsetSeconds?: number; }[]` |

### MusicReceipt

- **类型**: `interface`
- **签名**: `interface MusicReceipt { requestId; epoch; status; targetTime?; targetBeat?; deferred?; failure? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestId` | 是 | `number` |
| `epoch` | 是 | `number` |
| `status` | 是 | `(typeof MUSIC_RECEIPT_STATUSES)[number]` |
| `targetTime` | 否 | `number` |
| `targetBeat` | 否 | `number` |
| `deferred` | 否 | `boolean` |
| `failure` | 否 | `MusicFailure` |

### MusicScore

- **类型**: `interface`
- **签名**: `interface MusicScore { bpm; beatsPerBar; loopBeats; stems }`
- **说明**: Saved author data.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bpm` | 是 | `number` |
| `beatsPerBar` | 是 | `number` |
| `loopBeats` | 是 | `number` |
| `stems` | 是 | `readonly { readonly clip: GuidString; readonly offsetSeconds?: number }[]` |

### MusicState

- **类型**: `interface`
- **签名**: `interface MusicState { epoch; phase; bpm; beat; sampleRate; pending; nodes; pendingHighWater, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `epoch` | 是 | `number` |
| `phase` | 是 | `(typeof MUSIC_PHASES)[number]` |
| `bpm` | 是 | `number` |
| `beat` | 是 | `number` |
| `sampleRate` | 是 | `number` |
| `pending` | 是 | `number` |
| `nodes` | 是 | `number` |
| `pendingHighWater` | 是 | `number` |
| `nodeHighWater` | 是 | `number` |
| `receipts` | 是 | `readonly MusicReceipt[]` |

### prepareAudioBuses

- **类型**: `function`
- **签名**: `(input: readonly AudioBus[]) => Result<readonly AudioBus[], AudioError>`
- **说明**: Snapshot and validate all audible edges together: a send cannot introduce feedback.

### SOUND_CUE_LIMITS

- **类型**: `const`
- **签名**: `{ readonly voices: 16; readonly clips: 32; }`

### SoundCue

- **类型**: `interface`
- **签名**: `interface SoundCue { volume?; volumeVariation?; pitchVariation?; cooldownSeconds?; maxVoices?; bus? }`
- **说明**: Saved author data of one cue; clips are loaded separately through the asset owner.

| 成员 | 必填 | 类型 |
|---|---|---|
| `volume` | 否 | `number` |
| `volumeVariation` | 否 | `number` |
| `pitchVariation` | 否 | `number` |
| `cooldownSeconds` | 否 | `number` |
| `maxVoices` | 否 | `number` |
| `bus` | 否 | `BusName` |

### SoundCuePlayer

- **类型**: `interface`
- **签名**: `interface SoundCuePlayer { play; stop; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `play` | 是 | `(position?: readonly [number, number, number]) => boolean` |
| `stop` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### sourcePoseFromWorldMatrix

- **类型**: `function`
- **签名**: `(world: Float32Array) => AudioSourcePose`
- **说明**: Scene and listener forward both use local -Z.

### validateAcousticEnvironment

- **类型**: `function`
- **签名**: `(environment: readonly AcousticEnvironment[]) => Result<void, AudioError>`

### validateAcousticRoutes

- **类型**: `function`
- **签名**: `(routes: AcousticRoutes) => Result<void, AudioError>`

### validAudioStream

- **类型**: `function`
- **签名**: `(value: unknown) => value is AudioStreamManifest`

### validMusicBpm

- **类型**: `function`
- **签名**: `(bpm: number) => boolean`

### validMusicScore

- **类型**: `function`
- **签名**: `(score: MusicScore | MusicPreparation) => boolean`
- **说明**: Timing and offsets have the same contract before and after GUID resolution.
