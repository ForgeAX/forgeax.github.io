# @forgeax/engine/devkit/host/frontend

> ForgeAX Engine 0.7.1 · Tier: `game` · 7 exports

ForgeAX external game project CLI and build orchestration.

```ts
import { ... } from '@forgeax/engine/devkit/host/frontend';
```

## Exports

### createFrontendHost

- **Kind**: `function`
- **Signature**: `(options?: FrontendHostOptions) => Promise<FrontendHost>`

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
- **Signature**: `interface FrontendHost { context; assembly; transport?; status; fiber; activate; update; dispose }`

| Member | Required | Type |
|---|---|---|
| `context` | yes | `Context` |
| `assembly` | yes | `FrontendAssemblyState` |
| `transport` | no | `HostTransportClient` |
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

### HostAssemblyError

- **Kind**: `class`
- **Signature**: `class HostAssemblyError`
