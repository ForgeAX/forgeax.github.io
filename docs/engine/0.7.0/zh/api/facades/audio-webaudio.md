# @forgeax/engine/audio-webaudio

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 12 个导出

Host-owned ForgeAX Web Audio consumer: decode cache, pending playback, AudioContext, buses, source nodes, and cleanup.

```ts
import { ... } from '@forgeax/engine/audio-webaudio';
```

## 导出符号

### AUDIO_ENGINE_RESOURCE_KEY

- **类型**: `resource`
- **签名**: `Resource<AudioBackend>`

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

### audioListenerSyncSystem

- **类型**: `function`
- **签名**: `(ctx: AudioContext, worldMatrix: Float32Array) => void`

### AudioOutputDevice

- **类型**: `interface`
- **签名**: `interface AudioOutputDevice { id; label }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `label` | 是 | `string` |

### AudioStreamState

- **类型**: `interface`
- **签名**: `interface AudioStreamState { status; position; pendingSeek; underruns; encodedBytes; pcmBytes; pendingBytes; pendingReads, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'buffering' \| 'playing' \| 'paused' \| 'ended' \| 'failed'` |
| `position` | 是 | `number` |
| `pendingSeek` | 是 | `boolean` |
| `underruns` | 是 | `number` |
| `encodedBytes` | 是 | `number` |
| `pcmBytes` | 是 | `number` |
| `pendingBytes` | 是 | `number` |
| `pendingReads` | 是 | `number` |
| `error` | 是 | `AudioError \| null` |

### createHostAudioConsumer

- **类型**: `function`
- **签名**: `(engine?: WebAudioEngine, options?: HostAudioConsumerOptions) => HostAudioConsumer`

### createWebAudioBackend

- **类型**: `function`
- **签名**: `(engine?: WebAudioEngine, options?: { readonly host?: Parameters<typeof createHostAudioConsumer>[1]; readonly publication?: Pick<AudioIntentBackendOptions, "maxPublishedBytes" | "maxPublishedSources"…`

### HostAudioConsumer

- **类型**: `interface`
- **签名**: `interface HostAudioConsumer { prepareMusic; consume; state; dispose; engine }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepareMusic` | 是 | `(requestId: number, score: MusicPreparation) => void` |
| `consume` | 是 | `(intent: AudioIntent) => AudioClipIdentity \| undefined` |
| `state` | 是 | `() => AudioState` |
| `dispose` | 是 | `() => void` |
| `engine` | 是 | `WebAudioEngine` |

### HostAudioConsumerOptions

- **类型**: `interface`
- **签名**: `interface HostAudioConsumerOptions { maxCachedBytes?; maxCachedSources?; maxPendingPlays? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxCachedBytes` | 否 | `number` |
| `maxCachedSources` | 否 | `number` |
| `maxPendingPlays` | 否 | `number` |

### syncListenerFromWorldMatrix

- **类型**: `function`
- **签名**: `(listener: AudioListener, worldMatrix: Float32Array) => void`

### WebAudioEngine

- **类型**: `class`
- **签名**: `class WebAudioEngine { reportError(), listOutputDevices(), getOutputDevice(), setOutputDevice(), setListenerPose(), ensureContext(), registerGestureListener(), removeGestureListener() }`

### webAudioPlugin

- **类型**: `function`
- **签名**: `(engine?: WebAudioEngine, options?: Parameters<typeof createWebAudioBackend>[1]) => Plugin`
