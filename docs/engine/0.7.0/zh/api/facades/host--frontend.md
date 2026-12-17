# @forgeax/engine/host/frontend

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 7 个导出

Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol.

```ts
import { ... } from '@forgeax/engine/host/frontend';
```

## 导出符号

### createFrontendHost

- **类型**: `function`
- **签名**: `(options?: FrontendHostOptions) => Promise<FrontendHost>`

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

### HostAssemblyError

- **类型**: `class`
- **签名**: `class HostAssemblyError`
