# @forgeax/engine/render/tasks

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 2 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/tasks';
```

## 导出符号

### builtinTaskKinds

- **类型**: `const`
- **签名**: `Readonly<Record<string, TaskKindRegistration>>`
- **说明**: Task kinds the Renderer submits to a task executor.

### TEXTURE_TRANSCODE_TASK

- **类型**: `const`
- **签名**: `"ktx2.transcode"`
- **说明**: Texture derivation: encoded Basis/KTX2 bytes to one packed device format.
