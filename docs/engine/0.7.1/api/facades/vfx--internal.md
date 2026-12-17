# @forgeax/engine/vfx/internal

> ForgeAX Engine 0.7.1 · Tier: `game` · 1 exports

Runtime-safe code-first GPU VFX source, asset loading, player intent, and per-frame GPU work contracts.

```ts
import { ... } from '@forgeax/engine/vfx/internal';
```

## Exports

### validateVfxVectorFieldRanges

- **Kind**: `function`
- **Signature**: `(texture: TextureAsset, guid: string, ranges?: readonly { readonly byteOffset: number; readonly byteLength: number; }[]) => Result<TextureAsset, VfxForceFieldError>`
- **Summary**: Engine-only: ranges require proven unchanged bytes from a validated fixed predecessor.
