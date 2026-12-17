# @forgeax/engine/host/backend

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 7 个导出

Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol.

```ts
import { ... } from '@forgeax/engine/host/backend';
```

## 导出符号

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

### createBackendHost

- **类型**: `function`
- **签名**: `(options?: BackendHostOptions) => Promise<BackendHost>`
- **说明**: Backend domain code is native startupPlugins; the published root belongs to the frontend.

### HostActivationReportListener

- **类型**: `type`
- **签名**: `type HostActivationReportListener = ( report: HostActivationReport, caller: HostCallerIdentity, ) => void | Promise<void>`

### HostAssemblyError

- **类型**: `class`
- **签名**: `class HostAssemblyError`
