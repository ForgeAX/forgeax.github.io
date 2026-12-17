# @forgeax/engine/net-websocket/browser

> ForgeAX Engine 0.7.0 · Tier: `game` · 3 exports

WebSocket transport adapters for the forgeax NetEndpoint contract.

```ts
import { ... } from '@forgeax/engine/net-websocket/browser';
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
