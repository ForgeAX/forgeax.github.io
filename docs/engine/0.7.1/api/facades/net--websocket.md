# @forgeax/engine/net/websocket

> ForgeAX Engine 0.7.1 · Tier: `game` · 3 exports

Memory network transport, replication session, and profile-driven ECS sync for forgeax Engine.

```ts
import { ... } from '@forgeax/engine/net/websocket';
```

## Exports

### connectWebSocketClientEndpoint

- **Kind**: `function`
- **Signature**: `(url: string, options?: ConnectWebSocketClientEndpointOptions) => Promise<Result<NetEndpoint, EndpointError>>`
- **Summary**: Connects one browser WebSocket with the default one-shot AbortSignal.

### ConnectWebSocketClientEndpointOptions

- **Kind**: `type`
- **Signature**: `type ConnectWebSocketClientEndpointOptions = Pick< WebSocketClientCoreOptions, 'maxQueuedEvents' >`

### createWebSocketConnector

- **Kind**: `function`
- **Signature**: `(url: string, options?: ConnectWebSocketClientEndpointOptions) => NetEndpointConnector`
- **Summary**: Creates the browser WebSocket adapter for the public NetEndpointConnector.
