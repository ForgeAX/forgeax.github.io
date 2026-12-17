# @forgeax/engine/net/websocket/node

> ForgeAX Engine 0.7.1 · Tier: `game` · 5 exports

Memory network transport, replication session, and profile-driven ECS sync for forgeax Engine.

```ts
import { ... } from '@forgeax/engine/net/websocket/node';
```

## Exports

### connectWebSocketClientEndpoint

- **Kind**: `function`
- **Signature**: `(url: string, options?: ConnectWebSocketClientEndpointOptions) => Promise<Result<NetEndpoint, EndpointError>>`
- **Summary**: Connects one Node WebSocket with the default one-shot AbortSignal.

### ConnectWebSocketClientEndpointOptions

- **Kind**: `type`
- **Signature**: `type ConnectWebSocketClientEndpointOptions = Pick< WebSocketClientCoreOptions, 'maxQueuedEvents' >`

### createWebSocketConnector

- **Kind**: `function`
- **Signature**: `(url: string, options?: ConnectWebSocketClientEndpointOptions) => NetEndpointConnector`
- **Summary**: Creates the Node WebSocket adapter for the public NetEndpointConnector.

### listenWebSocketEndpoint

- **Kind**: `function`
- **Signature**: `(options: ListenWebSocketEndpointOptions) => Promise<Result<NetEndpoint, EndpointError>>`
- **Summary**: Starts a Node WebSocket listener that exposes NetEndpoint peer events and binary messages without owning NetSession or replication policy.

### ListenWebSocketEndpointOptions

- **Kind**: `interface`
- **Signature**: `interface ListenWebSocketEndpointOptions { port; host?; maxPeers?; maxQueuedBytes?; maxBufferedBytes?; maxQueuedEvents? }`

| Member | Required | Type |
|---|---|---|
| `port` | yes | `number` |
| `host` | no | `string` |
| `maxPeers` | no | `number` |
| `maxQueuedBytes` | no | `number` |
| `maxBufferedBytes` | no | `number` |
| `maxQueuedEvents` | no | `number \| undefined` |
