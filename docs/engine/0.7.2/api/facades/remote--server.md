# @forgeax/engine/remote/server

> ForgeAX Engine 0.7.2 · Tier: `game` · 5 exports

ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface.

```ts
import { ... } from '@forgeax/engine/remote/server';
```

## Exports

### ComponentIntrospectionDescriptor

- **Kind**: `interface`
- **Signature**: `interface ComponentIntrospectionDescriptor { name; schema; fields; meta }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `schema` | yes | `Readonly<Record<string, string>>` |
| `fields` | yes | `Readonly<Record<string, unknown>>` |
| `meta` | yes | `Readonly<Record<string, unknown>>` |

### ConsoleHandle

- **Kind**: `type`
- **Signature**: `type ConsoleHandle = { readonly port: number; readonly close: () => Promise<void>; }`

### Result

- **Kind**: `type`
- **Signature**: `type Result = ResultOk<T> | ResultErr<E>`
- **Summary**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### startServer

- **Kind**: `function`
- **Signature**: `(opts: StartServerOptions) => Promise<Result<ConsoleHandle, RemoteError>>`
- **Summary**: Start the remote eval WebSocket server.

### StartServerOptions

- **Kind**: `type`
- **Signature**: `type StartServerOptions = Omit<RemoteRootValues, 'renderer' | 'assets'> & Pick<ExecuteContext, 'importModule'> & { readonly port: number; readonly host?: string; readonly renderer?: unknown; readonly…`
