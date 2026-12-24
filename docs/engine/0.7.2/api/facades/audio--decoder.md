# @forgeax/engine/audio/decoder

> ForgeAX Engine 0.7.2 · Tier: `game` · 5 exports

ECS audio, Host Web Audio playback, and asset import entries for ForgeAX.

```ts
import { ... } from '@forgeax/engine/audio/decoder';
```

## Exports

### AudioClipIdentity

- **Kind**: `interface`
- **Signature**: `interface AudioClipIdentity { owner; handle; revision }`
- **Summary**: Wire identity comes only from the asset owner; sourceKey remains provenance.

| Member | Required | Type |
|---|---|---|
| `owner` | yes | `string` |
| `handle` | yes | `number` |
| `revision` | yes | `number` |

### audioClipKey

- **Kind**: `const`
- **Signature**: `(clip: AudioClipIdentity) => string`

### audioContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<AudioClipAsset, "audio">`

### borrowAudioClip

- **Kind**: `function`
- **Signature**: `(assets: AssetReferenceOwner, handle: AssetHandle<"audio">) => { readonly identity: AudioClipIdentity; readonly clip: AudioClipAsset; }`
- **Summary**: Synchronous borrow: consumers copy newly published bytes before returning.

### validAudioStream

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is AudioStreamManifest`
