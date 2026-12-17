# @forgeax/engine/host

> ForgeAX Engine 0.7.0 · Tier: `game` · 50 exports

Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol.

```ts
import { ... } from '@forgeax/engine/host';
```

## Exports

### attachHostWebSocketServer

- **Kind**: `function`
- **Signature**: `(socket: HostSocketLike, server: HostTransportServer, options?: HostTransportConnectOptions) => () => void`
- **Summary**: Attach one accepted process-side socket to an Engine host transport server.

### BackendAssemblyAuthority

- **Kind**: `interface`
- **Signature**: `interface BackendAssemblyAuthority { current; generation; activation; subscribe }`

| Member | Required | Type |
|---|---|---|
| `current` | yes | `HostAssembly` |
| `generation` | yes | `number` |
| `activation` | yes | `BackendHostActivationStatus` |
| `subscribe` | yes | `(listener: (assembly: HostAssembly) => void) => () => void` |

### BackendHost

- **Kind**: `interface`
- **Signature**: `interface BackendHost { context; assembly; transport; ownedContext; update; bindProjection; subscribeActivationReports; subscribeDispose, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `context` | yes | `Context` |
| `assembly` | yes | `BackendAssemblyAuthority` |
| `transport` | yes | `HostTransportServer` |
| `ownedContext` | yes | `boolean` |
| `update` | yes | `(input: HostAssemblyInput, options?: { readonly expectedRevision?: string }) => Promise<HostAssembly>` |
| `bindProjection` | yes | `(caller: HostCallerIdentity, projection: { readonly assembly: HostAssembly }) => () => void` |
| `subscribeActivationReports` | yes | `(listener: HostActivationReportListener) => () => void` |
| `subscribeDispose` | yes | `(listener: () => void \| Promise<void>) => () => void` |
| `dispose` | yes | `() => Promise<void>` |

### BackendHostActivationStatus

- **Kind**: `interface`
- **Signature**: `interface BackendHostActivationStatus { state; revision; error? }`

| Member | Required | Type |
|---|---|---|
| `state` | yes | `HostActivationReport['state'] \| 'unavailable'` |
| `revision` | yes | `string` |
| `error` | no | `unknown` |

### BackendHostOptions

- **Kind**: `interface`
- **Signature**: `interface BackendHostOptions { assembly?; config?; transport?; onActivationReport? }`

| Member | Required | Type |
|---|---|---|
| `assembly` | no | `HostAssembly` |
| `config` | no | `unknown` |
| `transport` | no | `HostTransportServer` |
| `onActivationReport` | no | `HostActivationReportListener` |

### canonicalHostJson

- **Kind**: `function`
- **Signature**: `(value: unknown) => string`

### connectHostWebSocket

- **Kind**: `function`
- **Signature**: `(url: string) => Promise<HostTransportClient>`
- **Summary**: Open a browser-native WebSocket and install the typed host client.

### createBackendHost

- **Kind**: `function`
- **Signature**: `(options?: BackendHostOptions) => Promise<BackendHost>`
- **Summary**: Backend domain code is native startupPlugins; the published root belongs to the frontend.

### createFrontendHost

- **Kind**: `function`
- **Signature**: `(options?: FrontendHostOptions) => Promise<FrontendHost>`

### createHostAssembly

- **Kind**: `function`
- **Signature**: `(input?: HostAssemblyInput) => HostAssembly`

### createHostStartup

- **Kind**: `function`
- **Signature**: `(options?: HostStartupOptions) => Promise<HostStartup>`

### createHostTransport

- **Kind**: `function`
- **Signature**: `() => HostTransportServer`
- **Summary**: Create the small typed transport seam used by host plugins.

### createHostWebSocketClient

- **Kind**: `function`
- **Signature**: `(socket: HostSocketLike) => Promise<HostTransportClient>`
- **Summary**: Connect one browser WebSocket (or an already-open Node `ws`) to a host server.

### FrontendAssemblyState

- **Kind**: `interface`
- **Signature**: `interface FrontendAssemblyState { current; status; inspection; subscribe }`

| Member | Required | Type |
|---|---|---|
| `current` | yes | `HostAssembly` |
| `status` | yes | `FrontendHostStatus` |
| `inspection` | yes | `readonly PluginFiberInspection[]` |
| `subscribe` | yes | `(listener: (state: FrontendAssemblyState) => void) => () => void` |

### FrontendHost

- **Kind**: `interface`
- **Signature**: `interface FrontendHost { context; assembly; transport?; ownedContext; status; fiber; activate; update, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `context` | yes | `Context` |
| `assembly` | yes | `FrontendAssemblyState` |
| `transport` | no | `HostTransportClient` |
| `ownedContext` | yes | `boolean` |
| `status` | yes | `FrontendHostStatus` |
| `fiber` | yes | `Fiber \| undefined` |
| `activate` | yes | `(assembly?: HostAssembly) => Promise<void>` |
| `update` | yes | `(assembly: HostAssembly) => Promise<void>` |
| `dispose` | yes | `() => Promise<void>` |

### FrontendHostOptions

- **Kind**: `interface`
- **Signature**: `interface FrontendHostOptions { cleanupTimeoutMs?; assembly?; transport?; resolveRoot?; activateRoot?; reportStatus?; autoActivate? }`

| Member | Required | Type |
|---|---|---|
| `cleanupTimeoutMs` | no | `number` |
| `assembly` | no | `HostAssembly` |
| `transport` | no | `HostTransportClient` |
| `resolveRoot` | no | `(root: HostRootDescriptor) => Promise<Plugin>` |
| `activateRoot` | no | `( ctx: Context, root: HostRootDescriptor, signal: AbortSignal, startupTimeoutMs: number \| null, ) =…` |
| `reportStatus` | no | `(status: FrontendHostStatus) => void \| Promise<void>` |
| `autoActivate` | no | `boolean` |

### FrontendHostState

- **Kind**: `type`
- **Signature**: `type FrontendHostState = HostActivationReport['state']`

### FrontendHostStatus

- **Kind**: `interface`
- **Signature**: `interface FrontendHostStatus { state; revision; entries?; error? }`

| Member | Required | Type |
|---|---|---|
| `state` | yes | `FrontendHostState` |
| `revision` | yes | `string` |
| `entries` | no | `readonly HostActivationEntry[]` |
| `error` | no | `unknown` |

### HOST_ACTIVATION_REPORT_SERVICE

- **Kind**: `const`
- **Signature**: `"host/assembly.report"`

### HOST_ASSEMBLY_CHANGED_TOPIC

- **Kind**: `const`
- **Signature**: `"host/assembly.changed"`

### HOST_ASSEMBLY_SCHEMA_VERSION

- **Kind**: `const`
- **Signature**: `2`

### HOST_ASSEMBLY_SERVICE

- **Kind**: `const`
- **Signature**: `"host/assembly.get"`

### HostActivationEntry

- **Kind**: `interface`
- **Signature**: `interface HostActivationEntry { entryId; fiberState; failure? }`
- **Summary**: Legacy wire field name retained as a projection of actual native Fibers.

| Member | Required | Type |
|---|---|---|
| `entryId` | yes | `string` |
| `fiberState` | yes | `string` |
| `failure` | no | `HostErrorSummary` |

### HostActivationReport

- **Kind**: `interface`
- **Signature**: `interface HostActivationReport { state; revision; sessionGeneration; entries?; error? }`

| Member | Required | Type |
|---|---|---|
| `state` | yes | `'created' \| 'loading' \| 'active' \| 'failed' \| 'disposed'` |
| `revision` | yes | `string` |
| `sessionGeneration` | yes | `number` |
| `entries` | no | `readonly HostActivationEntry[]` |
| `error` | no | `HostErrorSummary` |

### HostActivationReportListener

- **Kind**: `type`
- **Signature**: `type HostActivationReportListener = ( report: HostActivationReport, caller: HostCallerIdentity, ) => void | Promise<void>`

### HostAssembly

- **Kind**: `interface`
- **Signature**: `interface HostAssembly { schemaVersion; revision; sessionGeneration; root?; config? }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `HostAssemblySchemaVersion` |
| `revision` | yes | `string` |
| `sessionGeneration` | yes | `number` |
| `root` | no | `HostRootDescriptor` |
| `config` | no | `unknown` |

### HostAssemblyError

- **Kind**: `class`
- **Signature**: `class HostAssemblyError`

### HostAssemblyErrorCode

- **Kind**: `type`
- **Signature**: `type HostAssemblyErrorCode = keyof HostAssemblyErrorDetailByCode`

### HostAssemblyErrorDetailByCode

- **Kind**: `interface`
- **Signature**: `interface HostAssemblyErrorDetailByCode { 'host-assembly-activation-timeout'; 'host-assembly-cleanup-timeout'; 'host-assembly-invalid'; 'host-assembly-revision-mismatch'; 'host-assembly-module-missing'; 'host-assembly-module-version-mismatch'; 'host-assembly-reload-required'; 'host-assembly-service-unavailable', … (+4) }`

| Member | Required | Type |
|---|---|---|
| `'host-assembly-activation-timeout'` | yes | `{ readonly milliseconds: number }` |
| `'host-assembly-cleanup-timeout'` | yes | `{ readonly milliseconds: number }` |
| `'host-assembly-invalid'` | yes | `{ readonly reason: string }` |
| `'host-assembly-revision-mismatch'` | yes | `{ readonly actual: string; readonly expected: string }` |
| `'host-assembly-module-missing'` | yes | `{ readonly name: string }` |
| `'host-assembly-module-version-mismatch'` | yes | `{ readonly name: string; readonly actual: string; readonly expected: string; }` |
| `'host-assembly-reload-required'` | yes | `{ readonly module: string; readonly actual: string; readonly expected: string; }` |
| `'host-assembly-service-unavailable'` | yes | `{ readonly service: string }` |
| `'host-assembly-stale-request'` | yes | `{ readonly service: string; readonly generation: number }` |
| `'host-assembly-request-aborted'` | yes | `{ readonly service: string }` |
| `'host-transport-failure'` | yes | `{ readonly service: string; readonly reason: string; readonly remoteCode?: string; }` |
| `'host-assembly-not-ready'` | yes | `HostActivationEntry` |

### HostAssemblyFailure

- **Kind**: `type`
- **Signature**: `type HostAssemblyFailure = { readonly ok: false; readonly error: HostAssemblyError }`

### HostAssemblyInput

- **Kind**: `interface`
- **Signature**: `interface HostAssemblyInput { sessionGeneration?; root?; config? }`

| Member | Required | Type |
|---|---|---|
| `sessionGeneration` | no | `number` |
| `root` | no | `HostRootDescriptor` |
| `config` | no | `unknown` |

### HostAssemblyResult

- **Kind**: `type`
- **Signature**: `type HostAssemblyResult = { readonly ok: true; readonly value: HostAssembly }`

### HostAssemblySchemaVersion

- **Kind**: `type`
- **Signature**: `type HostAssemblySchemaVersion = typeof HOST_ASSEMBLY_SCHEMA_VERSION`

### HostAssemblyValidation

- **Kind**: `type`
- **Signature**: `type HostAssemblyValidation = HostAssemblyResult | HostAssemblyFailure`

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

### HostErrorSummary

- **Kind**: `interface`
- **Signature**: `interface HostErrorSummary { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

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

### hostRevision

- **Kind**: `function`
- **Signature**: `(value: unknown) => string`

### HostRootDescriptor

- **Kind**: `interface`
- **Signature**: `interface HostRootDescriptor { program; codeRevision; config?; source? }`

| Member | Required | Type |
|---|---|---|
| `program` | yes | `string` |
| `codeRevision` | yes | `string` |
| `config` | no | `unknown` |
| `source` | no | `string` |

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

### HostStartup

- **Kind**: `interface`
- **Signature**: `interface HostStartup { context; ownedContext; fibers; dispose }`

| Member | Required | Type |
|---|---|---|
| `context` | yes | `Context` |
| `ownedContext` | yes | `boolean` |
| `fibers` | yes | `readonly Fiber[]` |
| `dispose` | yes | `() => Promise<void>` |

### HostStartupOptions

- **Kind**: `interface`
- **Signature**: `interface HostStartupOptions { context?; startupTimeoutMs?; startupPlugins? }`
- **Summary**: The product-neutral host bootstrap.

| Member | Required | Type |
|---|---|---|
| `context` | no | `Context` |
| `startupTimeoutMs` | no | `number \| null` |
| `startupPlugins` | no | `readonly Plugin[]` |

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

### validateHostAssembly

- **Kind**: `function`
- **Signature**: `(value: unknown) => HostAssemblyValidation`
