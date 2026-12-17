# @forgeax/engine/audio/internal

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 2 个导出

Realm-neutral ForgeAX audio: ECS components, tick/plugin, backend protocol, POD clips, and closed Host intent transport.

```ts
import { ... } from '@forgeax/engine/audio/internal';
```

## 导出符号

### audioClipKey

- **类型**: `const`
- **签名**: `(clip: AudioClipIdentity) => string`

### borrowAudioClip

- **类型**: `function`
- **签名**: `(assets: AssetReferenceOwner, handle: AssetHandle<"audio">) => { readonly identity: AudioClipIdentity; readonly clip: AudioClipAsset; }`
- **说明**: Synchronous borrow: consumers copy newly published bytes before returning.
