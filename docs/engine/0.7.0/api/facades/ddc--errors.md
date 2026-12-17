# @forgeax/engine/ddc/errors

> ForgeAX Engine 0.7.0 · Tier: `game` · 11 exports

Node-only v2 immutable derived data cache with project-local lifecycle evidence.

```ts
import { ... } from '@forgeax/engine/ddc/errors';
```

## Exports

### BrowserDdcRecoveryAction

- **Kind**: `type`
- **Signature**: `type BrowserDdcRecoveryAction = Omit<DdcRecoveryAction, 'exactTarget'>`

### DDC_ERROR_CODES

- **Kind**: `const`
- **Signature**: `readonly ["ddc-project-root-required", "ddc-object-conflict", "ddc-head-conflict", "ddc-generation-conflict", "ddc-scope-mismatch", "ddc-lease-expired"]`

### DdcBrowserError

- **Kind**: `interface`
- **Signature**: `interface DdcBrowserError { hint; expected; recoveryActions }`

| Member | Required | Type |
|---|---|---|
| `hint` | yes | `string` |
| `expected` | yes | `unknown` |
| `recoveryActions` | yes | `readonly BrowserDdcRecoveryAction[]` |

### DdcContractErrorCode

- **Kind**: `type`
- **Signature**: `type DdcContractErrorCode = (typeof DDC_ERROR_CODES)[number]`

### DdcEntryErrorCode

- **Kind**: `type`
- **Signature**: `type DdcEntryErrorCode = 'ddc-entry-incomplete' | 'ddc-entry-invalid' | 'ddc-entry-conflict'`

### DdcErrorCode

- **Kind**: `type`
- **Signature**: `type DdcErrorCode = DdcContractErrorCode | DdcEntryErrorCode`

### DdcErrorRootKind

- **Kind**: `type`
- **Signature**: `type DdcErrorRootKind = 'build-cache' | 'project-ddc' | 'runtime'`

### DdcRecoveryAction

- **Kind**: `interface`
- **Signature**: `interface DdcRecoveryAction { kind; executable; exactTarget?; reason? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `\| 'inspect' \| 'allocate-generation' \| 'retry' \| 'cold-rebuild' \| 'prune' \| 'release-lease'` |
| `executable` | yes | `boolean` |
| `exactTarget` | no | `string` |
| `reason` | no | `string` |

### DdcStoreError

- **Kind**: `class`
- **Signature**: `class DdcStoreError { toBrowserProjection() }`

### DdcStoreErrorInit

- **Kind**: `interface`
- **Signature**: `interface DdcStoreErrorInit { code; detail; hint?; expected?; actual?; owner?; rootKind?; scope?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `DdcErrorCode` |
| `detail` | yes | `string` |
| `hint` | no | `string` |
| `expected` | no | `unknown` |
| `actual` | no | `unknown` |
| `owner` | no | `string` |
| `rootKind` | no | `DdcErrorRootKind` |
| `scope` | no | `string` |
| `generation` | no | `number` |
| `lease` | no | `string` |
| `revision` | no | `number` |
| `recoveryActions` | no | `readonly DdcRecoveryAction[]` |
| `hostPath` | no | `string` |

### projectDdcRecoveryActionsForBrowser

- **Kind**: `function`
- **Signature**: `(actions: readonly DdcRecoveryAction[]) => readonly BrowserDdcRecoveryAction[]`
