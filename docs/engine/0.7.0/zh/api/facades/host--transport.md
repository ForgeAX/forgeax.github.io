# @forgeax/engine/host/transport

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 17 个导出

Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol.

```ts
import { ... } from '@forgeax/engine/host/transport';
```

## 导出符号

### attachHostWebSocketServer

- **类型**: `function`
- **签名**: `(socket: HostSocketLike, server: HostTransportServer, options?: HostTransportConnectOptions) => () => void`
- **说明**: Attach one accepted process-side socket to an Engine host transport server.

### connectHostWebSocket

- **类型**: `function`
- **签名**: `(url: string) => Promise<HostTransportClient>`
- **说明**: Open a browser-native WebSocket and install the typed host client.

### createHostTransport

- **类型**: `function`
- **签名**: `() => HostTransportServer`
- **说明**: Create the small typed transport seam used by host plugins.

### createHostWebSocketClient

- **类型**: `function`
- **签名**: `(socket: HostSocketLike) => Promise<HostTransportClient>`
- **说明**: Connect one browser WebSocket (or an already-open Node `ws`) to a host server.

### HOST_ACTIVATION_REPORT_SERVICE

- **类型**: `const`
- **签名**: `"host/assembly.report"`

### HOST_ASSEMBLY_CHANGED_TOPIC

- **类型**: `const`
- **签名**: `"host/assembly.changed"`

### HOST_ASSEMBLY_SERVICE

- **类型**: `const`
- **签名**: `"host/assembly.get"`

### HostCallerIdentity

- **类型**: `interface`
- **签名**: `interface HostCallerIdentity { connectionId; capability; kind; sourceId?; sourceGeneration? }`
- **说明**: Trusted identity created by the Host for one accepted connection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `connectionId` | 是 | `string` |
| `capability` | 是 | `string` |
| `kind` | 是 | `'in-process' \| 'websocket' \| 'cli' \| 'frontend' \| 'unknown'` |
| `sourceId` | 否 | `string` |
| `sourceGeneration` | 否 | `number` |

### HostPublishOptions

- **类型**: `interface`
- **签名**: `interface HostPublishOptions { excludeConnectionIds?; connectionId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `excludeConnectionIds` | 否 | `readonly string[]` |
| `connectionId` | 否 | `string` |

### HostRequestOptions

- **类型**: `interface`
- **签名**: `interface HostRequestOptions { signal?; generation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `signal` | 否 | `AbortSignal` |
| `generation` | 否 | `number` |

### HostServiceHandler

- **类型**: `type`
- **签名**: `type HostServiceHandler = ( request: HostServiceRequest<TPayload>, ) => Promise<TResult> | TResult`

### HostServiceRequest

- **类型**: `interface`
- **签名**: `interface HostServiceRequest { service; payload; generation; signal; caller }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `service` | 是 | `string` |
| `payload` | 是 | `T` |
| `generation` | 是 | `number` |
| `signal` | 是 | `AbortSignal` |
| `caller` | 是 | `HostCallerIdentity` |

### HostServiceSnapshot

- **类型**: `interface`
- **签名**: `interface HostServiceSnapshot { service; generation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `service` | 是 | `string` |
| `generation` | 是 | `number` |

### HostSocketLike

- **类型**: `interface`
- **签名**: `interface HostSocketLike { readyState?; send; close; addEventListener?; removeEventListener?; on?; off? }`
- **说明**: Minimal socket shape shared by browser WebSocket and Node `ws` instances.

| 成员 | 必填 | 类型 |
|---|---|---|
| `readyState` | 否 | `number` |
| `send` | 是 | `(data: string) => void` |
| `close` | 是 | `(code?: number, reason?: string) => void` |
| `addEventListener` | 否 | `(type: string, listener: (...args: unknown[]) => void) => void` |
| `removeEventListener` | 否 | `(type: string, listener: (...args: unknown[]) => void) => void` |
| `on` | 否 | `(type: string, listener: (...args: unknown[]) => void) => void` |
| `off` | 否 | `(type: string, listener: (...args: unknown[]) => void) => void` |

### HostTransportClient

- **类型**: `interface`
- **签名**: `interface HostTransportClient { connected; generation; caller; request; subscribe; onDisconnect; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `connected` | 是 | `boolean` |
| `generation` | 是 | `number` |
| `caller` | 是 | `HostCallerIdentity` |
| `request` | 是 | `(service: string, payload: TPayload, options?: HostRequestOptions) => Promise<TResult>` |
| `subscribe` | 是 | `(topic: string, listener: (payload: T) => void) => () => void` |
| `onDisconnect` | 是 | `(listener: (error: HostAssemblyError) => void) => () => void` |
| `close` | 是 | `(reason?: unknown) => void \| Promise<void>` |

### HostTransportConnectOptions

- **类型**: `interface`
- **签名**: `interface HostTransportConnectOptions { kind?; sourceId?; sourceGeneration? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 否 | `HostCallerIdentity['kind']` |
| `sourceId` | 否 | `string` |
| `sourceGeneration` | 否 | `number` |

### HostTransportServer

- **类型**: `interface`
- **签名**: `interface HostTransportServer { connectedClients; isConnected; register; invalidate; snapshot; publish; connect; onClientConnect, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `connectedClients` | 是 | `number` |
| `isConnected` | 是 | `(caller: HostCallerIdentity) => boolean` |
| `register` | 是 | `(service: string, handler: HostServiceHandler<TPayload, TResult>) => () => void` |
| `invalidate` | 是 | `(service: string) => void` |
| `snapshot` | 是 | `(service: string) => HostServiceSnapshot \| undefined` |
| `publish` | 是 | `(topic: string, payload: T, options?: HostPublishOptions) => void` |
| `connect` | 是 | `(options?: HostTransportConnectOptions) => HostTransportClient` |
| `onClientConnect` | 是 | `(listener: (caller: HostCallerIdentity) => void) => () => void` |
| `onClientDisconnect` | 是 | `(listener: (caller: HostCallerIdentity) => void) => () => void` |
| `close` | 是 | `(reason?: unknown) => void` |
