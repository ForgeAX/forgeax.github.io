# @forgeax/engine/render/tasks

> ForgeAX Engine 0.7.1 · Tier: `game` · 2 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/tasks';
```

## Exports

### builtinTaskKinds

- **Kind**: `const`
- **Signature**: `Readonly<Record<string, TaskKindRegistration>>`
- **Summary**: Task kinds the Renderer submits to a task executor.

### TEXTURE_TRANSCODE_TASK

- **Kind**: `const`
- **Signature**: `"ktx2.transcode"`
- **Summary**: Texture derivation: encoded Basis/KTX2 bytes to one packed device format.
