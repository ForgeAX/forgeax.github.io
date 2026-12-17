# @forgeax/engine/ddc/key

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 3 个导出

Node-only v2 immutable derived data cache with project-local lifecycle evidence.

```ts
import { ... } from '@forgeax/engine/ddc/key';
```

## 导出符号

### canonicalDdcJson

- **类型**: `function`
- **签名**: `(value: unknown) => string`

### SemanticDdcInput

- **类型**: `interface`
- **签名**: `interface SemanticDdcInput { schemaVersion; importer; codec; settings; sourceBytes; declaredGuids; targetProfile; producer }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `string` |
| `importer` | 是 | `string` |
| `codec` | 是 | `string` |
| `settings` | 是 | `unknown` |
| `sourceBytes` | 是 | `readonly Uint8Array[]` |
| `declaredGuids` | 是 | `readonly string[]` |
| `targetProfile` | 是 | `string` |
| `producer` | 是 | `string` |

### semanticDdcKey

- **类型**: `function`
- **签名**: `(input: SemanticDdcInput) => string`
