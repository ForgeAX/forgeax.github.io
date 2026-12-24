# @forgeax/engine/devkit/host/protocol

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 13 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/devkit/host/protocol';
```

## 导出符号

### canonicalHostJson

- **类型**: `function`
- **签名**: `(value: unknown) => string`

### createHostAssembly

- **类型**: `function`
- **签名**: `(input?: HostAssemblyInput) => HostAssembly`

### HostActivationEntry

- **类型**: `interface`
- **签名**: `interface HostActivationEntry { entryId; fiberState; failure? }`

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

### HostAssembly

- **类型**: `interface`
- **签名**: `interface HostAssembly { schemaVersion; revision; sessionGeneration; root?; config? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof HOST_ASSEMBLY_SCHEMA_VERSION` |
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
- **签名**: `interface HostAssemblyErrorDetailByCode { 'host-assembly-activation-timeout'; 'host-assembly-cleanup-timeout'; 'host-assembly-invalid'; 'host-assembly-revision-mismatch'; 'host-assembly-reload-required'; 'host-assembly-service-unavailable'; 'host-assembly-stale-request'; 'host-assembly-request-aborted', … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `'host-assembly-activation-timeout'` | 是 | `{ readonly milliseconds: number }` |
| `'host-assembly-cleanup-timeout'` | 是 | `{ readonly milliseconds: number }` |
| `'host-assembly-invalid'` | 是 | `{ readonly reason: string }` |
| `'host-assembly-revision-mismatch'` | 是 | `{ readonly actual: string; readonly expected: string }` |
| `'host-assembly-reload-required'` | 是 | `{ readonly module: string; readonly actual: string; readonly expected: string; }` |
| `'host-assembly-service-unavailable'` | 是 | `{ readonly service: string }` |
| `'host-assembly-stale-request'` | 是 | `{ readonly service: string; readonly generation: number }` |
| `'host-assembly-request-aborted'` | 是 | `{ readonly service: string }` |
| `'host-transport-failure'` | 是 | `{ readonly service: string; readonly reason: string; readonly remoteCode?: string; }` |

### HostAssemblyInput

- **类型**: `interface`
- **签名**: `interface HostAssemblyInput { sessionGeneration?; root?; config? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sessionGeneration` | 否 | `number` |
| `root` | 否 | `HostRootDescriptor` |
| `config` | 否 | `unknown` |

### HostAssemblyValidation

- **类型**: `type`
- **签名**: `type HostAssemblyValidation = | { readonly ok: true; readonly value: HostAssembly } | { readonly ok: false; readonly error: HostAssemblyError }`

### HostErrorSummary

- **类型**: `interface`
- **签名**: `interface HostErrorSummary { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### HostRootDescriptor

- **类型**: `interface`
- **签名**: `interface HostRootDescriptor { program; codeRevision; config?; source? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `program` | 是 | `string` |
| `codeRevision` | 是 | `string` |
| `config` | 否 | `unknown` |
| `source` | 否 | `string` |

### validateHostAssembly

- **类型**: `function`
- **签名**: `(value: unknown) => HostAssemblyValidation`
