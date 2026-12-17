# @forgeax/engine/audio/internal

> ForgeAX Engine 0.7.1 · Tier: `game` · 2 exports

ECS audio, Host Web Audio playback, and asset import entries for ForgeAX.

```ts
import { ... } from '@forgeax/engine/audio/internal';
```

## Exports

### audioClipKey

- **Kind**: `const`
- **Signature**: `(clip: AudioClipIdentity) => string`

### borrowAudioClip

- **Kind**: `function`
- **Signature**: `(assets: AssetReferenceOwner, handle: AssetHandle<"audio">) => { readonly identity: AudioClipIdentity; readonly clip: AudioClipAsset; }`
- **Summary**: Synchronous borrow: consumers copy newly published bytes before returning.
