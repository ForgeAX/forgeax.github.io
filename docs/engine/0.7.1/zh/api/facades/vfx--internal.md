# @forgeax/engine/vfx/internal

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 1 个导出

Runtime-safe code-first GPU VFX source, asset loading, player intent, and per-frame GPU work contracts.

```ts
import { ... } from '@forgeax/engine/vfx/internal';
```

## 导出符号

### validateVfxVectorFieldRanges

- **类型**: `function`
- **签名**: `(texture: TextureAsset, guid: string, ranges?: readonly { readonly byteOffset: number; readonly byteLength: number; }[]) => Result<TextureAsset, VfxForceFieldError>`
- **说明**: Engine-only: ranges require proven unchanged bytes from a validated fixed predecessor.
