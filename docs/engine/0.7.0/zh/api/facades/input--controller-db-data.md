# @forgeax/engine/input/controller-db-data

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 2 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/input/controller-db-data';
```

## 导出符号

### BUNDLED_CONTROLLER_DB

- **类型**: `const`
- **签名**: `string`
- **说明**: The vendored gamecontrollerdb.txt contents, inlined at build time.

### loadBundledControllerDb

- **类型**: `function`
- **签名**: `() => Promise<string>`
- **说明**: Default loader used by the backend when no override is supplied (D-13).
