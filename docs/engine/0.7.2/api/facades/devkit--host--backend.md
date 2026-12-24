# @forgeax/engine/devkit/host/backend

> ForgeAX Engine 0.7.2 · Tier: `game` · 6 exports

ForgeAX external game project CLI and build orchestration.

```ts
import { ... } from '@forgeax/engine/devkit/host/backend';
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
- **Signature**: `interface BackendHost { context; assembly; transport; update; bindProjection; subscribeDispose; dispose }`

| Member | Required | Type |
|---|---|---|
| `context` | yes | `Context` |
| `assembly` | yes | `BackendAssemblyAuthority` |
| `transport` | yes | `HostTransportServer` |
| `update` | yes | `(input: HostAssemblyInput, options?: { readonly expectedRevision?: string }) => Promise<HostAssembly>` |
| `bindProjection` | yes | `(caller: HostCallerIdentity, projection: { readonly assembly: HostAssembly }) => () => void` |
| `subscribeDispose` | yes | `(listener: () => void \| Promise<void>) => () => void` |
| `dispose` | yes | `() => Promise<void>` |

### BackendHostActivationStatus

- **Kind**: `interface`
- **Signature**: `interface BackendHostActivationStatus { state; revision; error? }`

| Member | Required | Type |
|---|---|---|
| `state` | yes | `'created' \| 'active' \| 'disposed'` |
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
| `onActivationReport` | no | `( report: HostActivationReport, caller: HostCallerIdentity, ) => void \| Promise<void>` |

### createBackendHost

- **Kind**: `function`
- **Signature**: `(options?: BackendHostOptions) => Promise<BackendHost>`
- **Summary**: Backend domain code is native startupPlugins; the published root belongs to the frontend.

### HostAssemblyError

- **Kind**: `class`
- **Signature**: `class HostAssemblyError`
