# @forgeax/engine/audio/decoder

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 5 个导出

ECS audio, Host Web Audio playback, and asset import entries for ForgeAX.

```ts
import { ... } from '@forgeax/engine/audio/decoder';
```

## 导出符号

### AudioClipIdentity

- **类型**: `interface`
- **签名**: `interface AudioClipIdentity { owner; handle; revision }`
- **说明**: Wire identity comes only from the asset owner; sourceKey remains provenance.

| 成员 | 必填 | 类型 |
|---|---|---|
| `owner` | 是 | `string` |
| `handle` | 是 | `number` |
| `revision` | 是 | `number` |

### audioClipKey

- **类型**: `const`
- **签名**: `(clip: AudioClipIdentity) => string`

### audioContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<AudioClipAsset, "audio">`

### borrowAudioClip

- **类型**: `function`
- **签名**: `(assets: AssetReferenceOwner, handle: AssetHandle<"audio">) => { readonly identity: AudioClipIdentity; readonly clip: AudioClipAsset; }`
- **说明**: Synchronous borrow: consumers copy newly published bytes before returning.

### validAudioStream

- **类型**: `function`
- **签名**: `(value: unknown) => value is AudioStreamManifest`
