# @forgeax/engine/audio/internal

> ForgeAX Engine 0.7.0 · Tier: `game` · 2 exports

Realm-neutral ForgeAX audio: ECS components, tick/plugin, backend protocol, POD clips, and closed Host intent transport.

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
