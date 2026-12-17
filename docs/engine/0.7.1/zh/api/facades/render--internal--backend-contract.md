# @forgeax/engine/render/internal/backend-contract

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 3 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/internal/backend-contract';
```

## 导出符号

### EngineEnvironmentError

- **类型**: `class`
- **签名**: `class EngineEnvironmentError`

### EngineEnvironmentErrorDetail

- **类型**: `interface`
- **签名**: `interface EngineEnvironmentErrorDetail { webgpuError?; wgpuError? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `webgpuError` | 否 | `RhiError \| Error \| undefined` |
| `wgpuError` | 否 | `RhiError \| Error \| undefined` |

### EXTENDED_LIGHTING_REQUIRED_SAMPLED_TEXTURES

- **类型**: `const`
- **签名**: `28`
- **说明**: Required sampled-texture limit for the extended lighting scene layout.
