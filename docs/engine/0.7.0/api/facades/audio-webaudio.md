# @forgeax/engine/audio-webaudio

> ForgeAX Engine 0.7.0 · Tier: `game` · 12 exports

Host-owned ForgeAX Web Audio consumer: decode cache, pending playback, AudioContext, buses, source nodes, and cleanup.

```ts
import { ... } from '@forgeax/engine/audio-webaudio';
```

## Exports

### AUDIO_ENGINE_RESOURCE_KEY

- **Kind**: `resource`
- **Signature**: `Resource<AudioBackend>`

### AudioBackend

- **Kind**: `interface`
- **Signature**: `interface AudioBackend { prepareClips?; music; setAcousticRoutes; setAcousticEnvironment; reportError; play; stop; setVolume, … (+16) }`

| Member | Required | Type |
|---|---|---|
| `prepareClips` | no | `(requestId: string, assets: AssetReferenceOwner, clips: readonly AssetHandle<'au…) => () => void` |
| `music` | yes | `(command: MusicCommand) => void` |
| `setAcousticRoutes` | yes | `(entityId: number, routes: AcousticRoutes) => void` |
| `setAcousticEnvironment` | yes | `(environment: readonly AcousticEnvironment[]) => void` |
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

### audioListenerSyncSystem

- **Kind**: `function`
- **Signature**: `(ctx: AudioContext, worldMatrix: Float32Array) => void`

### AudioOutputDevice

- **Kind**: `interface`
- **Signature**: `interface AudioOutputDevice { id; label }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `label` | yes | `string` |

### AudioStreamState

- **Kind**: `interface`
- **Signature**: `interface AudioStreamState { status; position; pendingSeek; underruns; encodedBytes; pcmBytes; pendingBytes; pendingReads, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'buffering' \| 'playing' \| 'paused' \| 'ended' \| 'failed'` |
| `position` | yes | `number` |
| `pendingSeek` | yes | `boolean` |
| `underruns` | yes | `number` |
| `encodedBytes` | yes | `number` |
| `pcmBytes` | yes | `number` |
| `pendingBytes` | yes | `number` |
| `pendingReads` | yes | `number` |
| `error` | yes | `AudioError \| null` |

### createHostAudioConsumer

- **Kind**: `function`
- **Signature**: `(engine?: WebAudioEngine, options?: HostAudioConsumerOptions) => HostAudioConsumer`

### createWebAudioBackend

- **Kind**: `function`
- **Signature**: `(engine?: WebAudioEngine, options?: { readonly host?: Parameters<typeof createHostAudioConsumer>[1]; readonly publication?: Pick<AudioIntentBackendOptions, "maxPublishedBytes" | "maxPublishedSources"…`

### HostAudioConsumer

- **Kind**: `interface`
- **Signature**: `interface HostAudioConsumer { prepareMusic; consume; state; dispose; engine }`

| Member | Required | Type |
|---|---|---|
| `prepareMusic` | yes | `(requestId: number, score: MusicPreparation) => void` |
| `consume` | yes | `(intent: AudioIntent) => AudioClipIdentity \| undefined` |
| `state` | yes | `() => AudioState` |
| `dispose` | yes | `() => void` |
| `engine` | yes | `WebAudioEngine` |

### HostAudioConsumerOptions

- **Kind**: `interface`
- **Signature**: `interface HostAudioConsumerOptions { maxCachedBytes?; maxCachedSources?; maxPendingPlays? }`

| Member | Required | Type |
|---|---|---|
| `maxCachedBytes` | no | `number` |
| `maxCachedSources` | no | `number` |
| `maxPendingPlays` | no | `number` |

### syncListenerFromWorldMatrix

- **Kind**: `function`
- **Signature**: `(listener: AudioListener, worldMatrix: Float32Array) => void`

### WebAudioEngine

- **Kind**: `class`
- **Signature**: `class WebAudioEngine { reportError(), listOutputDevices(), getOutputDevice(), setOutputDevice(), setListenerPose(), ensureContext(), registerGestureListener(), removeGestureListener() }`

### webAudioPlugin

- **Kind**: `function`
- **Signature**: `(engine?: WebAudioEngine, options?: Parameters<typeof createWebAudioBackend>[1]) => Plugin`
