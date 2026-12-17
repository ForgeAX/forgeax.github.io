# @forgeax/engine/types/inspector-client

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 5 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/types/inspector-client';
```

## 导出符号

### ConnectFn

- **类型**: `type`
- **签名**: `type ConnectFn = (url: string) => Promise<InspectorClientResult>`
- **说明**: Function alias for the connect entry point.

### defaultConnect

- **类型**: `const`
- **签名**: `ConnectFn`
- **说明**: Default WS-JSON-RPC 2.0 client factory.

### INSPECTOR_DEFAULT_PORT

- **类型**: `const`
- **签名**: `5732`
- **说明**: Default inspector listener target used by the Node-only CLI clients.

### InspectorClient

- **类型**: `interface`
- **签名**: `interface InspectorClient { eval; dispose }`
- **说明**: Client connection produced by {@link defaultConnect}.

| 成员 | 必填 | 类型 |
|---|---|---|
| `eval` | 是 | `(script: string) => Promise<unknown>` |
| `dispose` | 是 | `() => Promise<void>` |

### InspectorClientResult

- **类型**: `type`
- **签名**: `type InspectorClientResult = | { ok: true; value: InspectorClient } | { ok: false; error: RemoteError }`
- **说明**: Connect-time result alias.
