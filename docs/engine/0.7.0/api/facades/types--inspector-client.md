# @forgeax/engine/types/inspector-client

> ForgeAX Engine 0.7.0 · Tier: `game` · 5 exports

POD types, union aliases, and the project-wide Result<T, E> SSOT (with `ok` / `err` factories) shared by @forgeax/engine-rhi / ecs / naga / image / gltf / console / render-graph / shader / future renderer packages (math-free).

```ts
import { ... } from '@forgeax/engine/types/inspector-client';
```

## Exports

### ConnectFn

- **Kind**: `type`
- **Signature**: `type ConnectFn = (url: string) => Promise<InspectorClientResult>`
- **Summary**: Function alias for the connect entry point.

### defaultConnect

- **Kind**: `const`
- **Signature**: `ConnectFn`
- **Summary**: Default WS-JSON-RPC 2.0 client factory.

### INSPECTOR_DEFAULT_PORT

- **Kind**: `const`
- **Signature**: `5732`
- **Summary**: Default inspector listener target used by the Node-only CLI clients.

### InspectorClient

- **Kind**: `interface`
- **Signature**: `interface InspectorClient { eval; dispose }`
- **Summary**: Client connection produced by {@link defaultConnect}.

| Member | Required | Type |
|---|---|---|
| `eval` | yes | `(script: string) => Promise<unknown>` |
| `dispose` | yes | `() => Promise<void>` |

### InspectorClientResult

- **Kind**: `type`
- **Signature**: `type InspectorClientResult = | { ok: true; value: InspectorClient } | { ok: false; error: RemoteError }`
- **Summary**: Connect-time result alias.
