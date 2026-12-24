# @forgeax/engine/audio

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 40 个导出

ECS audio, Host Web Audio playback, and asset import entries for ForgeAX.

```ts
import { ... } from '@forgeax/engine/audio';
```

## 导出符号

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
- **签名**: `interface AudioBackend { prepareClips?; reportError; play; stop; setVolume; setGlobalPlaybackRate; setPlaybackRate; setPaused, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepareClips` | 否 | `(requestId: string, assets: AssetReferenceOwner, clips: readonly AssetHandle<'au…) => () => void` |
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
- **签名**: `interface AudioPlayOptions { startAt?; fromPosition?; playbackRate?; paused?; loop; volume; spatialBlend; spatialModel?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `startAt` | 否 | `number` |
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
- **签名**: `interface AudioState { preparation?; cache?; streaming?; contextState; activeSourceCount; lastError }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `preparation` | 否 | `AudioPreparationReceipt` |
| `cache` | 否 | `{ readonly sources: number; readonly encodedBytes: number; readonly decodedBytes: number; readonly …` |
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

### listenerPoseFromWorldMatrix

- **类型**: `function`
- **签名**: `(world: Float32Array) => { upX: number; upY: number; upZ: number; positionX: number; positionY: number; positionZ: number; forwardX: number; forwardY: number; forwardZ: number; }`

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

### validAudioStream

- **类型**: `function`
- **签名**: `(value: unknown) => value is AudioStreamManifest`
