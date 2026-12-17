# @forgeax/engine/net/websocket/node

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 5 个导出

Memory network transport, replication session, and profile-driven ECS sync for forgeax Engine.

```ts
import { ... } from '@forgeax/engine/net/websocket/node';
```

## 导出符号

### connectWebSocketClientEndpoint

- **类型**: `function`
- **签名**: `(url: string, options?: ConnectWebSocketClientEndpointOptions) => Promise<Result<NetEndpoint, EndpointError>>`
- **说明**: Connects one Node WebSocket with the default one-shot AbortSignal.

### ConnectWebSocketClientEndpointOptions

- **类型**: `type`
- **签名**: `type ConnectWebSocketClientEndpointOptions = Pick< WebSocketClientCoreOptions, 'maxQueuedEvents' >`

### createWebSocketConnector

- **类型**: `function`
- **签名**: `(url: string, options?: ConnectWebSocketClientEndpointOptions) => NetEndpointConnector`
- **说明**: Creates the Node WebSocket adapter for the public NetEndpointConnector.

### listenWebSocketEndpoint

- **类型**: `function`
- **签名**: `(options: ListenWebSocketEndpointOptions) => Promise<Result<NetEndpoint, EndpointError>>`
- **说明**: Starts a Node WebSocket listener that exposes NetEndpoint peer events and binary messages without owning NetSession or replication policy.

### ListenWebSocketEndpointOptions

- **类型**: `interface`
- **签名**: `interface ListenWebSocketEndpointOptions { port; host?; maxPeers?; maxQueuedBytes?; maxBufferedBytes?; maxQueuedEvents? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `port` | 是 | `number` |
| `host` | 否 | `string` |
| `maxPeers` | 否 | `number` |
| `maxQueuedBytes` | 否 | `number` |
| `maxBufferedBytes` | 否 | `number` |
| `maxQueuedEvents` | 否 | `number \| undefined` |
