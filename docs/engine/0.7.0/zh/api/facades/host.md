# @forgeax/engine/host

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 50 个导出

Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol.

```ts
import { ... } from '@forgeax/engine/host';
```

## 导出符号

### attachHostWebSocketServer

- **类型**: `function`
- **签名**: `(socket: HostSocketLike, server: HostTransportServer, options?: HostTransportConnectOptions) => () => void`
- **说明**: Attach one accepted process-side socket to an Engine host transport server.

### BackendAssemblyAuthority

- **类型**: `interface`
- **签名**: `interface BackendAssemblyAuthority { current; generation; activation; subscribe }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `current` | 是 | `HostAssembly` |
| `generation` | 是 | `number` |
| `activation` | 是 | `BackendHostActivationStatus` |
| `subscribe` | 是 | `(listener: (assembly: HostAssembly) => void) => () => void` |

### BackendHost

- **类型**: `interface`
- **签名**: `interface BackendHost { context; assembly; transport; ownedContext; update; bindProjection; subscribeActivationReports; subscribeDispose, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `context` | 是 | `Context` |
| `assembly` | 是 | `BackendAssemblyAuthority` |
| `transport` | 是 | `HostTransportServer` |
| `ownedContext` | 是 | `boolean` |
| `update` | 是 | `(input: HostAssemblyInput, options?: { readonly expectedRevision?: string }) => Promise<HostAssembly>` |
| `bindProjection` | 是 | `(caller: HostCallerIdentity, projection: { readonly assembly: HostAssembly }) => () => void` |
| `subscribeActivationReports` | 是 | `(listener: HostActivationReportListener) => () => void` |
| `subscribeDispose` | 是 | `(listener: () => void \| Promise<void>) => () => void` |
| `dispose` | 是 | `() => Promise<void>` |

### BackendHostActivationStatus

- **类型**: `interface`
- **签名**: `interface BackendHostActivationStatus { state; revision; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `state` | 是 | `HostActivationReport['state'] \| 'unavailable'` |
| `revision` | 是 | `string` |
| `error` | 否 | `unknown` |

### BackendHostOptions

- **类型**: `interface`
- **签名**: `interface BackendHostOptions { assembly?; config?; transport?; onActivationReport? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `assembly` | 否 | `HostAssembly` |
| `config` | 否 | `unknown` |
| `transport` | 否 | `HostTransportServer` |
| `onActivationReport` | 否 | `HostActivationReportListener` |

### canonicalHostJson

- **类型**: `function`
- **签名**: `(value: unknown) => string`

### connectHostWebSocket

- **类型**: `function`
- **签名**: `(url: string) => Promise<HostTransportClient>`
- **说明**: Open a browser-native WebSocket and install the typed host client.

### createBackendHost

- **类型**: `function`
- **签名**: `(options?: BackendHostOptions) => Promise<BackendHost>`
- **说明**: Backend domain code is native startupPlugins; the published root belongs to the frontend.

### createFrontendHost

- **类型**: `function`
- **签名**: `(options?: FrontendHostOptions) => Promise<FrontendHost>`

### createHostAssembly

- **类型**: `function`
- **签名**: `(input?: HostAssemblyInput) => HostAssembly`

### createHostStartup

- **类型**: `function`
- **签名**: `(options?: HostStartupOptions) => Promise<HostStartup>`

### createHostTransport

- **类型**: `function`
- **签名**: `() => HostTransportServer`
- **说明**: Create the small typed transport seam used by host plugins.

### createHostWebSocketClient

- **类型**: `function`
- **签名**: `(socket: HostSocketLike) => Promise<HostTransportClient>`
- **说明**: Connect one browser WebSocket (or an already-open Node `ws`) to a host server.

### FrontendAssemblyState

- **类型**: `interface`
- **签名**: `interface FrontendAssemblyState { current; status; inspection; subscribe }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `current` | 是 | `HostAssembly` |
| `status` | 是 | `FrontendHostStatus` |
| `inspection` | 是 | `readonly PluginFiberInspection[]` |
| `subscribe` | 是 | `(listener: (state: FrontendAssemblyState) => void) => () => void` |

### FrontendHost

- **类型**: `interface`
- **签名**: `interface FrontendHost { context; assembly; transport?; ownedContext; status; fiber; activate; update, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `context` | 是 | `Context` |
| `assembly` | 是 | `FrontendAssemblyState` |
| `transport` | 否 | `HostTransportClient` |
| `ownedContext` | 是 | `boolean` |
| `status` | 是 | `FrontendHostStatus` |
| `fiber` | 是 | `Fiber \| undefined` |
| `activate` | 是 | `(assembly?: HostAssembly) => Promise<void>` |
| `update` | 是 | `(assembly: HostAssembly) => Promise<void>` |
| `dispose` | 是 | `() => Promise<void>` |

### FrontendHostOptions

- **类型**: `interface`
- **签名**: `interface FrontendHostOptions { cleanupTimeoutMs?; assembly?; transport?; resolveRoot?; activateRoot?; reportStatus?; autoActivate? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cleanupTimeoutMs` | 否 | `number` |
| `assembly` | 否 | `HostAssembly` |
| `transport` | 否 | `HostTransportClient` |
| `resolveRoot` | 否 | `(root: HostRootDescriptor) => Promise<Plugin>` |
| `activateRoot` | 否 | `( ctx: Context, root: HostRootDescriptor, signal: AbortSignal, startupTimeoutMs: number \| null, ) =…` |
| `reportStatus` | 否 | `(status: FrontendHostStatus) => void \| Promise<void>` |
| `autoActivate` | 否 | `boolean` |

### FrontendHostState

- **类型**: `type`
- **签名**: `type FrontendHostState = HostActivationReport['state']`

### FrontendHostStatus

- **类型**: `interface`
- **签名**: `interface FrontendHostStatus { state; revision; entries?; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `state` | 是 | `FrontendHostState` |
| `revision` | 是 | `string` |
| `entries` | 否 | `readonly HostActivationEntry[]` |
| `error` | 否 | `unknown` |

### HOST_ACTIVATION_REPORT_SERVICE

- **类型**: `const`
- **签名**: `"host/assembly.report"`

### HOST_ASSEMBLY_CHANGED_TOPIC

- **类型**: `const`
- **签名**: `"host/assembly.changed"`

### HOST_ASSEMBLY_SCHEMA_VERSION

- **类型**: `const`
- **签名**: `2`

### HOST_ASSEMBLY_SERVICE

- **类型**: `const`
- **签名**: `"host/assembly.get"`

### HostActivationEntry

- **类型**: `interface`
- **签名**: `interface HostActivationEntry { entryId; fiberState; failure? }`
- **说明**: Legacy wire field name retained as a projection of actual native Fibers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entryId` | 是 | `string` |
| `fiberState` | 是 | `string` |
| `failure` | 否 | `HostErrorSummary` |

### HostActivationReport

- **类型**: `interface`
- **签名**: `interface HostActivationReport { state; revision; sessionGeneration; entries?; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `state` | 是 | `'created' \| 'loading' \| 'active' \| 'failed' \| 'disposed'` |
| `revision` | 是 | `string` |
| `sessionGeneration` | 是 | `number` |
| `entries` | 否 | `readonly HostActivationEntry[]` |
| `error` | 否 | `HostErrorSummary` |

### HostActivationReportListener

- **类型**: `type`
- **签名**: `type HostActivationReportListener = ( report: HostActivationReport, caller: HostCallerIdentity, ) => void | Promise<void>`

### HostAssembly

- **类型**: `interface`
- **签名**: `interface HostAssembly { schemaVersion; revision; sessionGeneration; root?; config? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `HostAssemblySchemaVersion` |
| `revision` | 是 | `string` |
| `sessionGeneration` | 是 | `number` |
| `root` | 否 | `HostRootDescriptor` |
| `config` | 否 | `unknown` |

### HostAssemblyError

- **类型**: `class`
- **签名**: `class HostAssemblyError`

### HostAssemblyErrorCode

- **类型**: `type`
- **签名**: `type HostAssemblyErrorCode = keyof HostAssemblyErrorDetailByCode`

### HostAssemblyErrorDetailByCode

- **类型**: `interface`
- **签名**: `interface HostAssemblyErrorDetailByCode { 'host-assembly-activation-timeout'; 'host-assembly-cleanup-timeout'; 'host-assembly-invalid'; 'host-assembly-revision-mismatch'; 'host-assembly-module-missing'; 'host-assembly-module-version-mismatch'; 'host-assembly-reload-required'; 'host-assembly-service-unavailable', … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `'host-assembly-activation-timeout'` | 是 | `{ readonly milliseconds: number }` |
| `'host-assembly-cleanup-timeout'` | 是 | `{ readonly milliseconds: number }` |
| `'host-assembly-invalid'` | 是 | `{ readonly reason: string }` |
| `'host-assembly-revision-mismatch'` | 是 | `{ readonly actual: string; readonly expected: string }` |
| `'host-assembly-module-missing'` | 是 | `{ readonly name: string }` |
| `'host-assembly-module-version-mismatch'` | 是 | `{ readonly name: string; readonly actual: string; readonly expected: string; }` |
| `'host-assembly-reload-required'` | 是 | `{ readonly module: string; readonly actual: string; readonly expected: string; }` |
| `'host-assembly-service-unavailable'` | 是 | `{ readonly service: string }` |
| `'host-assembly-stale-request'` | 是 | `{ readonly service: string; readonly generation: number }` |
| `'host-assembly-request-aborted'` | 是 | `{ readonly service: string }` |
| `'host-transport-failure'` | 是 | `{ readonly service: string; readonly reason: string; readonly remoteCode?: string; }` |
| `'host-assembly-not-ready'` | 是 | `HostActivationEntry` |

### HostAssemblyFailure

- **类型**: `type`
- **签名**: `type HostAssemblyFailure = { readonly ok: false; readonly error: HostAssemblyError }`

### HostAssemblyInput

- **类型**: `interface`
- **签名**: `interface HostAssemblyInput { sessionGeneration?; root?; config? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sessionGeneration` | 否 | `number` |
| `root` | 否 | `HostRootDescriptor` |
| `config` | 否 | `unknown` |

### HostAssemblyResult

- **类型**: `type`
- **签名**: `type HostAssemblyResult = { readonly ok: true; readonly value: HostAssembly }`

### HostAssemblySchemaVersion

- **类型**: `type`
- **签名**: `type HostAssemblySchemaVersion = typeof HOST_ASSEMBLY_SCHEMA_VERSION`

### HostAssemblyValidation

- **类型**: `type`
- **签名**: `type HostAssemblyValidation = HostAssemblyResult | HostAssemblyFailure`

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

### HostErrorSummary

- **类型**: `interface`
- **签名**: `interface HostErrorSummary { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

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

### hostRevision

- **类型**: `function`
- **签名**: `(value: unknown) => string`

### HostRootDescriptor

- **类型**: `interface`
- **签名**: `interface HostRootDescriptor { program; codeRevision; config?; source? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `program` | 是 | `string` |
| `codeRevision` | 是 | `string` |
| `config` | 否 | `unknown` |
| `source` | 否 | `string` |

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

### HostStartup

- **类型**: `interface`
- **签名**: `interface HostStartup { context; ownedContext; fibers; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `context` | 是 | `Context` |
| `ownedContext` | 是 | `boolean` |
| `fibers` | 是 | `readonly Fiber[]` |
| `dispose` | 是 | `() => Promise<void>` |

### HostStartupOptions

- **类型**: `interface`
- **签名**: `interface HostStartupOptions { context?; startupTimeoutMs?; startupPlugins? }`
- **说明**: The product-neutral host bootstrap.

| 成员 | 必填 | 类型 |
|---|---|---|
| `context` | 否 | `Context` |
| `startupTimeoutMs` | 否 | `number \| null` |
| `startupPlugins` | 否 | `readonly Plugin[]` |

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

### validateHostAssembly

- **类型**: `function`
- **签名**: `(value: unknown) => HostAssemblyValidation`
