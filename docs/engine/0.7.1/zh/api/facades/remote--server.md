# @forgeax/engine/remote/server

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 5 个导出

ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface.

```ts
import { ... } from '@forgeax/engine/remote/server';
```

## 导出符号

### ComponentIntrospectionDescriptor

- **类型**: `interface`
- **签名**: `interface ComponentIntrospectionDescriptor { name; schema; fields; meta }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `schema` | 是 | `Readonly<Record<string, string>>` |
| `fields` | 是 | `Readonly<Record<string, unknown>>` |
| `meta` | 是 | `Readonly<Record<string, unknown>>` |

### ConsoleHandle

- **类型**: `type`
- **签名**: `type ConsoleHandle = { readonly port: number; readonly close: () => Promise<void>; }`

### Result

- **类型**: `type`
- **签名**: `type Result = ResultOk<T> | ResultErr<E>`
- **说明**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### startServer

- **类型**: `function`
- **签名**: `(opts: StartServerOptions) => Promise<Result<ConsoleHandle, RemoteError>>`
- **说明**: Start the remote eval WebSocket server.

### StartServerOptions

- **类型**: `type`
- **签名**: `type StartServerOptions = Omit<RemoteRootValues, 'renderer' | 'assets'> & Pick<ExecuteContext, 'importModule'> & { readonly port: number; readonly host?: string; readonly renderer?: unknown; readonly…`
