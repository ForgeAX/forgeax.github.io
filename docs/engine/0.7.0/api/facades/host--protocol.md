# @forgeax/engine/host/protocol

> ForgeAX Engine 0.7.0 · Tier: `game` · 18 exports

Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol.

```ts
import { ... } from '@forgeax/engine/host/protocol';
```

## Exports

### canonicalHostJson

- **Kind**: `function`
- **Signature**: `(value: unknown) => string`

### createHostAssembly

- **Kind**: `function`
- **Signature**: `(input?: HostAssemblyInput) => HostAssembly`

### HOST_ASSEMBLY_SCHEMA_VERSION

- **Kind**: `const`
- **Signature**: `2`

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

### HostErrorSummary

- **Kind**: `interface`
- **Signature**: `interface HostErrorSummary { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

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

### validateHostAssembly

- **Kind**: `function`
- **Signature**: `(value: unknown) => HostAssemblyValidation`
