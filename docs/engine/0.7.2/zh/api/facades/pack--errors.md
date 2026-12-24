# @forgeax/engine/pack/errors

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 3 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/errors';
```

## 导出符号

### authoringError

- **类型**: `function`
- **签名**: `(code: PackAuthoringErrorCode, expected: string, hint: string, detail?: Readonly<Record<string, unknown>>, actual?: string) => PackAuthoringError`

### authoringFailure

- **类型**: `function`
- **签名**: `(code: PackAuthoringErrorCode, expected: string, hint: string, detail?: Readonly<Record<string, unknown>>, actual?: string) => ResultErr<PackAuthoringError>`

### PackError

- **类型**: `class`
- **签名**: `class PackError`
- **说明**: Structured error for the engine-pack disk scanner fail-fast chain.
