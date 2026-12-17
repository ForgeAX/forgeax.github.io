# @forgeax/engine/net/websocket

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 3 个导出

Memory network transport, replication session, and profile-driven ECS sync for forgeax Engine.

```ts
import { ... } from '@forgeax/engine/net/websocket';
```

## 导出符号

### connectWebSocketClientEndpoint

- **类型**: `function`
- **签名**: `(url: string, options?: ConnectWebSocketClientEndpointOptions) => Promise<Result<NetEndpoint, EndpointError>>`
- **说明**: Connects one browser WebSocket with the default one-shot AbortSignal.

### ConnectWebSocketClientEndpointOptions

- **类型**: `type`
- **签名**: `type ConnectWebSocketClientEndpointOptions = Pick< WebSocketClientCoreOptions, 'maxQueuedEvents' >`

### createWebSocketConnector

- **类型**: `function`
- **签名**: `(url: string, options?: ConnectWebSocketClientEndpointOptions) => NetEndpointConnector`
- **说明**: Creates the browser WebSocket adapter for the public NetEndpointConnector.
