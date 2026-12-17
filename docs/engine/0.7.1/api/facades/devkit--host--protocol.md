# @forgeax/engine/devkit/host/protocol

> ForgeAX Engine 0.7.1 · Tier: `game` · 13 exports

ForgeAX external game project CLI and build orchestration.

```ts
import { ... } from '@forgeax/engine/devkit/host/protocol';
```

## Exports

### canonicalHostJson

- **Kind**: `function`
- **Signature**: `(value: unknown) => string`

### createHostAssembly

- **Kind**: `function`
- **Signature**: `(input?: HostAssemblyInput) => HostAssembly`

### HostActivationEntry

- **Kind**: `interface`
- **Signature**: `interface HostActivationEntry { entryId; fiberState; failure? }`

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

### HostAssembly

- **Kind**: `interface`
- **Signature**: `interface HostAssembly { schemaVersion; revision; sessionGeneration; root?; config? }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof HOST_ASSEMBLY_SCHEMA_VERSION` |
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
- **Signature**: `interface HostAssemblyErrorDetailByCode { 'host-assembly-activation-timeout'; 'host-assembly-cleanup-timeout'; 'host-assembly-invalid'; 'host-assembly-revision-mismatch'; 'host-assembly-reload-required'; 'host-assembly-service-unavailable'; 'host-assembly-stale-request'; 'host-assembly-request-aborted', … (+1) }`

| Member | Required | Type |
|---|---|---|
| `'host-assembly-activation-timeout'` | yes | `{ readonly milliseconds: number }` |
| `'host-assembly-cleanup-timeout'` | yes | `{ readonly milliseconds: number }` |
| `'host-assembly-invalid'` | yes | `{ readonly reason: string }` |
| `'host-assembly-revision-mismatch'` | yes | `{ readonly actual: string; readonly expected: string }` |
| `'host-assembly-reload-required'` | yes | `{ readonly module: string; readonly actual: string; readonly expected: string; }` |
| `'host-assembly-service-unavailable'` | yes | `{ readonly service: string }` |
| `'host-assembly-stale-request'` | yes | `{ readonly service: string; readonly generation: number }` |
| `'host-assembly-request-aborted'` | yes | `{ readonly service: string }` |
| `'host-transport-failure'` | yes | `{ readonly service: string; readonly reason: string; readonly remoteCode?: string; }` |

### HostAssemblyInput

- **Kind**: `interface`
- **Signature**: `interface HostAssemblyInput { sessionGeneration?; root?; config? }`

| Member | Required | Type |
|---|---|---|
| `sessionGeneration` | no | `number` |
| `root` | no | `HostRootDescriptor` |
| `config` | no | `unknown` |

### HostAssemblyValidation

- **Kind**: `type`
- **Signature**: `type HostAssemblyValidation = | { readonly ok: true; readonly value: HostAssembly } | { readonly ok: false; readonly error: HostAssemblyError }`

### HostErrorSummary

- **Kind**: `interface`
- **Signature**: `interface HostErrorSummary { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### HostRootDescriptor

- **Kind**: `interface`
- **Signature**: `interface HostRootDescriptor { program; codeRevision; config?; source? }`

| Member | Required | Type |
|---|---|---|
| `program` | yes | `string` |
| `codeRevision` | yes | `string` |
| `config` | no | `unknown` |
| `source` | no | `string` |

### validateHostAssembly

- **Kind**: `function`
- **Signature**: `(value: unknown) => HostAssemblyValidation`
