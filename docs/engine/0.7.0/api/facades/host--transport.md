# @forgeax/engine/host/transport

> ForgeAX Engine 0.7.0 · Tier: `game` · 17 exports

Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol.

```ts
import { ... } from '@forgeax/engine/host/transport';
```

## Exports

### attachHostWebSocketServer

- **Kind**: `function`
- **Signature**: `(socket: HostSocketLike, server: HostTransportServer, options?: HostTransportConnectOptions) => () => void`
- **Summary**: Attach one accepted process-side socket to an Engine host transport server.

### connectHostWebSocket

- **Kind**: `function`
- **Signature**: `(url: string) => Promise<HostTransportClient>`
- **Summary**: Open a browser-native WebSocket and install the typed host client.

### createHostTransport

- **Kind**: `function`
- **Signature**: `() => HostTransportServer`
- **Summary**: Create the small typed transport seam used by host plugins.

### createHostWebSocketClient

- **Kind**: `function`
- **Signature**: `(socket: HostSocketLike) => Promise<HostTransportClient>`
- **Summary**: Connect one browser WebSocket (or an already-open Node `ws`) to a host server.

### HOST_ACTIVATION_REPORT_SERVICE

- **Kind**: `const`
- **Signature**: `"host/assembly.report"`

### HOST_ASSEMBLY_CHANGED_TOPIC

- **Kind**: `const`
- **Signature**: `"host/assembly.changed"`

### HOST_ASSEMBLY_SERVICE

- **Kind**: `const`
- **Signature**: `"host/assembly.get"`

### HostCallerIdentity

- **Kind**: `interface`
- **Signature**: `interface HostCallerIdentity { connectionId; capability; kind; sourceId?; sourceGeneration? }`
- **Summary**: Trusted identity created by the Host for one accepted connection.

| Member | Required | Type |
|---|---|---|
| `connectionId` | yes | `string` |
| `capability` | yes | `string` |
| `kind` | yes | `'in-process' \| 'websocket' \| 'cli' \| 'frontend' \| 'unknown'` |
| `sourceId` | no | `string` |
| `sourceGeneration` | no | `number` |

### HostPublishOptions

- **Kind**: `interface`
- **Signature**: `interface HostPublishOptions { excludeConnectionIds?; connectionId? }`

| Member | Required | Type |
|---|---|---|
| `excludeConnectionIds` | no | `readonly string[]` |
| `connectionId` | no | `string` |

### HostRequestOptions

- **Kind**: `interface`
- **Signature**: `interface HostRequestOptions { signal?; generation? }`

| Member | Required | Type |
|---|---|---|
| `signal` | no | `AbortSignal` |
| `generation` | no | `number` |

### HostServiceHandler

- **Kind**: `type`
- **Signature**: `type HostServiceHandler = ( request: HostServiceRequest<TPayload>, ) => Promise<TResult> | TResult`

### HostServiceRequest

- **Kind**: `interface`
- **Signature**: `interface HostServiceRequest { service; payload; generation; signal; caller }`

| Member | Required | Type |
|---|---|---|
| `service` | yes | `string` |
| `payload` | yes | `T` |
| `generation` | yes | `number` |
| `signal` | yes | `AbortSignal` |
| `caller` | yes | `HostCallerIdentity` |

### HostServiceSnapshot

- **Kind**: `interface`
- **Signature**: `interface HostServiceSnapshot { service; generation }`

| Member | Required | Type |
|---|---|---|
| `service` | yes | `string` |
| `generation` | yes | `number` |

### HostSocketLike

- **Kind**: `interface`
- **Signature**: `interface HostSocketLike { readyState?; send; close; addEventListener?; removeEventListener?; on?; off? }`
- **Summary**: Minimal socket shape shared by browser WebSocket and Node `ws` instances.

| Member | Required | Type |
|---|---|---|
| `readyState` | no | `number` |
| `send` | yes | `(data: string) => void` |
| `close` | yes | `(code?: number, reason?: string) => void` |
| `addEventListener` | no | `(type: string, listener: (...args: unknown[]) => void) => void` |
| `removeEventListener` | no | `(type: string, listener: (...args: unknown[]) => void) => void` |
| `on` | no | `(type: string, listener: (...args: unknown[]) => void) => void` |
| `off` | no | `(type: string, listener: (...args: unknown[]) => void) => void` |

### HostTransportClient

- **Kind**: `interface`
- **Signature**: `interface HostTransportClient { connected; generation; caller; request; subscribe; onDisconnect; close }`

| Member | Required | Type |
|---|---|---|
| `connected` | yes | `boolean` |
| `generation` | yes | `number` |
| `caller` | yes | `HostCallerIdentity` |
| `request` | yes | `(service: string, payload: TPayload, options?: HostRequestOptions) => Promise<TResult>` |
| `subscribe` | yes | `(topic: string, listener: (payload: T) => void) => () => void` |
| `onDisconnect` | yes | `(listener: (error: HostAssemblyError) => void) => () => void` |
| `close` | yes | `(reason?: unknown) => void \| Promise<void>` |

### HostTransportConnectOptions

- **Kind**: `interface`
- **Signature**: `interface HostTransportConnectOptions { kind?; sourceId?; sourceGeneration? }`

| Member | Required | Type |
|---|---|---|
| `kind` | no | `HostCallerIdentity['kind']` |
| `sourceId` | no | `string` |
| `sourceGeneration` | no | `number` |

### HostTransportServer

- **Kind**: `interface`
- **Signature**: `interface HostTransportServer { connectedClients; isConnected; register; invalidate; snapshot; publish; connect; onClientConnect, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `connectedClients` | yes | `number` |
| `isConnected` | yes | `(caller: HostCallerIdentity) => boolean` |
| `register` | yes | `(service: string, handler: HostServiceHandler<TPayload, TResult>) => () => void` |
| `invalidate` | yes | `(service: string) => void` |
| `snapshot` | yes | `(service: string) => HostServiceSnapshot \| undefined` |
| `publish` | yes | `(topic: string, payload: T, options?: HostPublishOptions) => void` |
| `connect` | yes | `(options?: HostTransportConnectOptions) => HostTransportClient` |
| `onClientConnect` | yes | `(listener: (caller: HostCallerIdentity) => void) => () => void` |
| `onClientDisconnect` | yes | `(listener: (caller: HostCallerIdentity) => void) => () => void` |
| `close` | yes | `(reason?: unknown) => void` |
