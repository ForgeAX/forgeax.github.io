# @forgeax/engine/host/backend

> ForgeAX Engine 0.7.0 · Tier: `game` · 7 exports

Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol.

```ts
import { ... } from '@forgeax/engine/host/backend';
```

## Exports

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

### createBackendHost

- **Kind**: `function`
- **Signature**: `(options?: BackendHostOptions) => Promise<BackendHost>`
- **Summary**: Backend domain code is native startupPlugins; the published root belongs to the frontend.

### HostActivationReportListener

- **Kind**: `type`
- **Signature**: `type HostActivationReportListener = ( report: HostActivationReport, caller: HostCallerIdentity, ) => void | Promise<void>`

### HostAssemblyError

- **Kind**: `class`
- **Signature**: `class HostAssemblyError`
