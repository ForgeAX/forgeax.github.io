# @forgeax/engine/audio

> ForgeAX Engine 0.7.2 · Tier: `game` · 40 exports

ECS audio, Host Web Audio playback, and asset import entries for ForgeAX.

```ts
import { ... } from '@forgeax/engine/audio';
```

## Exports

### acquireAudioPlaybackRate

- **Kind**: `function`
- **Signature**: `(backend: AudioBackend, scale?: number) => AudioPlaybackRateLease`
- **Summary**: Minimum active contribution wins.

### AUDIO_ENGINE_RESOURCE_KEY

- **Kind**: `resource`
- **Signature**: `Resource<AudioBackend>`

### AUDIO_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"stream-failed" | "context-creation-failed" | "decode-failed" | "context-suspended" | "invalid-clip-handle" | "bus-not-found" | "control-failed", string>>`

### AudioBackend

- **Kind**: `interface`
- **Signature**: `interface AudioBackend { prepareClips?; reportError; play; stop; setVolume; setGlobalPlaybackRate; setPlaybackRate; setPaused, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `prepareClips` | no | `(requestId: string, assets: AssetReferenceOwner, clips: readonly AssetHandle<'au…) => () => void` |
| `reportError` | yes | `(error: AudioError) => void` |
| `play` | yes | `(entityId: number, assets: AssetReferenceOwner, clip: AssetHandle<'audio'>, opts…) => void` |
| `stop` | yes | `(entityId: number) => void` |
| `setVolume` | yes | `(entityId: number, volume: number) => void` |
| `setGlobalPlaybackRate` | yes | `(scale: number) => void` |
| `setPlaybackRate` | yes | `(entityId: number, playbackRate: number) => void` |
| `setPaused` | yes | `(entityId: number, paused: boolean) => void` |
| `seek` | yes | `(entityId: number, position: number) => void` |
| `configureBuses` | yes | `(buses: readonly AudioBus[]) => void` |
| `setBus` | yes | `(entityId: number, bus: BusName) => void` |
| `setBusWet` | yes | `(bus: BusName, wet: number) => void` |
| `setBusLowPass` | yes | `(bus: BusName, owner: string, filter: { readonly cutoffHz: number; readonly q: n…) => void` |
| `setBusSendGain` | yes | `(bus: BusName, target: BusName, gain: number) => void` |
| `setBusVolume` | yes | `(busName: BusName, volume: number) => void` |
| `setBusMute` | yes | `(busName: BusName, muted: boolean) => void` |
| `setSourcePose` | yes | `(entityId: number, pose: AudioSourcePose) => void` |
| `setListenerPose` | yes | `(pose: AudioListenerPose) => void` |
| `getState` | yes | `() => AudioState` |
| `getActiveSourceCount` | yes | `() => number \| null` |
| `destroy` | yes | `() => void` |

### audioBackendPlugin

- **Kind**: `function`
- **Signature**: `(backend: AudioBackend) => Plugin`

### AudioBus

- **Kind**: `interface`
- **Signature**: `interface AudioBus { id; parent; volume?; muted?; sends? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `parent` | yes | `string \| null` |
| `volume` | no | `number` |
| `muted` | no | `boolean` |
| `sends` | no | `readonly AudioBusSend[]` |

### AudioBusSend

- **Kind**: `interface`
- **Signature**: `interface AudioBusSend { bus; gain; tap }`

| Member | Required | Type |
|---|---|---|
| `bus` | yes | `string` |
| `gain` | yes | `number` |
| `tap` | yes | `'pre-fader' \| 'post-fader'` |

### AudioClipAsset

- **Kind**: `type`
- **Signature**: `type AudioClipAsset = { readonly kind: 'audio'; readonly sourceKey: string; readonly mediaType: `audio/${string}`; } & ( | { readonly bytes: Uint8Array; readonly stream?: never } | { readonly bytes?:…`

### AudioClipIdentity

- **Kind**: `interface`
- **Signature**: `interface AudioClipIdentity { owner; handle; revision }`
- **Summary**: Wire identity comes only from the asset owner; sourceKey remains provenance.

| Member | Required | Type |
|---|---|---|
| `owner` | yes | `string` |
| `handle` | yes | `number` |
| `revision` | yes | `number` |

### audioContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<AudioClipAsset, "audio">`

### AudioError

- **Kind**: `class`
- **Signature**: `class AudioError { fromDetail() }`

### AudioErrorCode

- **Kind**: `type`
- **Signature**: `type AudioErrorCode = AudioErrorDetail['code']`
- **Summary**: Closed `AudioErrorCode` union.

### AudioErrorDetail

- **Kind**: `type`
- **Signature**: `type AudioErrorDetail = | { readonly code: 'stream-failed'; readonly reason: | 'unsupported-format' | 'range-unsupported' | 'range-oversized' | 'integrity-failed' | 'network-failed' | 'budget-exceede…`

### AudioIntent

- **Kind**: `type`
- **Signature**: `type AudioIntent = | { readonly kind: 'cancel-clip-preparation'; readonly requestId: string } | { readonly kind: 'prepare-clips'; readonly requestId: string; readonly clips: readonly { readonly asset…`

### AudioIntentBackend

- **Kind**: `interface`
- **Signature**: `interface AudioIntentBackend { rejectPublication }`

| Member | Required | Type |
|---|---|---|
| `rejectPublication` | yes | `(asset: AudioClipIdentity) => void` |

### AudioIntentBackendOptions

- **Kind**: `interface`
- **Signature**: `interface AudioIntentBackendOptions { emit; maxPublishedBytes?; maxPublishedSources?; state? }`

| Member | Required | Type |
|---|---|---|
| `emit` | yes | `(intent: AudioIntent) => void \| AudioClipIdentity` |
| `maxPublishedBytes` | no | `number` |
| `maxPublishedSources` | no | `number` |
| `state` | no | `() => AudioState \| undefined` |

### AudioListener

- **Kind**: `component`
- **Signature**: `Component<"AudioListener", {}>`

### AudioListenerPose

- **Kind**: `interface`
- **Signature**: `interface AudioListenerPose { upX; upY; upZ }`

| Member | Required | Type |
|---|---|---|
| `upX` | yes | `number` |
| `upY` | yes | `number` |
| `upZ` | yes | `number` |

### AudioPlaybackRateLease

- **Kind**: `interface`
- **Signature**: `interface AudioPlaybackRateLease { active; scale; set; release }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `scale` | yes | `number` |
| `set` | yes | `(scale: number) => void` |
| `release` | yes | `() => void` |

### AudioPlayOptions

- **Kind**: `interface`
- **Signature**: `interface AudioPlayOptions { startAt?; fromPosition?; playbackRate?; paused?; loop; volume; spatialBlend; spatialModel?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `startAt` | no | `number` |
| `fromPosition` | no | `number` |
| `playbackRate` | no | `number` |
| `paused` | no | `boolean` |
| `loop` | yes | `boolean` |
| `volume` | yes | `number` |
| `spatialBlend` | yes | `number` |
| `spatialModel` | no | `AudioSpatialModel` |
| `bus` | yes | `BusName` |
| `sourcePose` | no | `AudioSourcePose` |
| `coneInnerAngle` | no | `number` |
| `coneOuterAngle` | no | `number` |
| `coneOuterGain` | no | `number` |

### audioPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`

### AudioPreparationReceipt

- **Kind**: `interface`
- **Signature**: `interface AudioPreparationReceipt { requestId; status; sourceCount; failure? }`
- **Summary**: Caller generates a fresh request ID for each preparation, including rebuilds.

| Member | Required | Type |
|---|---|---|
| `requestId` | yes | `string` |
| `status` | yes | `'pending' \| 'ready' \| 'rejected'` |
| `sourceCount` | yes | `number` |
| `failure` | no | `Pick<AudioError, 'code' \| 'expected' \| 'hint' \| 'detail'>` |

### AudioSource

- **Kind**: `component`
- **Signature**: `Component<"AudioSource", { readonly clip: "asset<audio>"; readonly playing: "bool"; readonly loop: "bool"; readonly paused: "bool"; readonly playbackRate: "f32"; readonly fromPosition: "f32"; readonl…`

### AudioSourcePose

- **Kind**: `interface`
- **Signature**: `interface AudioSourcePose { positionX; positionY; positionZ; forwardX; forwardY; forwardZ }`

| Member | Required | Type |
|---|---|---|
| `positionX` | yes | `number` |
| `positionY` | yes | `number` |
| `positionZ` | yes | `number` |
| `forwardX` | yes | `number` |
| `forwardY` | yes | `number` |
| `forwardZ` | yes | `number` |

### AudioSpatialModel

- **Kind**: `type`
- **Signature**: `type AudioSpatialModel = 'equalpower' | 'hrtf'`

### AudioSpatialModelValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly equalpower: 0; readonly hrtf: 1; }>`

### AudioState

- **Kind**: `interface`
- **Signature**: `interface AudioState { preparation?; cache?; streaming?; contextState; activeSourceCount; lastError }`

| Member | Required | Type |
|---|---|---|
| `preparation` | no | `AudioPreparationReceipt` |
| `cache` | no | `{ readonly sources: number; readonly encodedBytes: number; readonly decodedBytes: number; readonly …` |
| `streaming` | no | `{ readonly encodedBytes: number; readonly pcmBytes: number; readonly pendingBytes: number; readonly…` |
| `contextState` | yes | `'running' \| 'suspended' \| 'closed' \| 'unavailable'` |
| `activeSourceCount` | yes | `number \| null` |
| `lastError` | yes | `AudioError \| null` |

### AudioTickOrder

- **Kind**: `system`
- **Signature**: `SystemSet`

### audioTickSystem

- **Kind**: `function`
- **Signature**: `(world: World, backend: TickBackend) => void`

### BusName

- **Kind**: `type`
- **Signature**: `type BusName = string`

### createAudioIntentBackend

- **Kind**: `function`
- **Signature**: `(options: AudioIntentBackendOptions) => AudioIntentBackend`

### createSoundCuePlayer

- **Kind**: `function`
- **Signature**: `(world: World, audio: AudioBackend, assets: AssetReferenceOwner, clips: readonly AssetHandle<"audio">[], cue?: SoundCue, seed?: number) => SoundCuePlayer`
- **Summary**: Create a player for one cue from clips the caller has loaded.

### DEFAULT_AUDIO_BUSES

- **Kind**: `const`
- **Signature**: `readonly AudioBus[]`

### listenerPoseFromWorldMatrix

- **Kind**: `function`
- **Signature**: `(world: Float32Array) => { upX: number; upY: number; upZ: number; positionX: number; positionY: number; positionZ: number; forwardX: number; forwardY: number; forwardZ: number; }`

### prepareAudioBuses

- **Kind**: `function`
- **Signature**: `(input: readonly AudioBus[]) => Result<readonly AudioBus[], AudioError>`
- **Summary**: Snapshot and validate all audible edges together: a send cannot introduce feedback.

### SOUND_CUE_LIMITS

- **Kind**: `const`
- **Signature**: `{ readonly voices: 16; readonly clips: 32; }`

### SoundCue

- **Kind**: `interface`
- **Signature**: `interface SoundCue { volume?; volumeVariation?; pitchVariation?; cooldownSeconds?; maxVoices?; bus? }`
- **Summary**: Saved author data of one cue; clips are loaded separately through the asset owner.

| Member | Required | Type |
|---|---|---|
| `volume` | no | `number` |
| `volumeVariation` | no | `number` |
| `pitchVariation` | no | `number` |
| `cooldownSeconds` | no | `number` |
| `maxVoices` | no | `number` |
| `bus` | no | `BusName` |

### SoundCuePlayer

- **Kind**: `interface`
- **Signature**: `interface SoundCuePlayer { play; stop; dispose }`

| Member | Required | Type |
|---|---|---|
| `play` | yes | `(position?: readonly [number, number, number]) => boolean` |
| `stop` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### sourcePoseFromWorldMatrix

- **Kind**: `function`
- **Signature**: `(world: Float32Array) => AudioSourcePose`
- **Summary**: Scene and listener forward both use local -Z.

### validAudioStream

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is AudioStreamManifest`
