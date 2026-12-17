# @forgeax/engine/ddc/errors

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 11 个导出

Node-only v2 immutable derived data cache with project-local lifecycle evidence.

```ts
import { ... } from '@forgeax/engine/ddc/errors';
```

## 导出符号

### BrowserDdcRecoveryAction

- **类型**: `type`
- **签名**: `type BrowserDdcRecoveryAction = Omit<DdcRecoveryAction, 'exactTarget'>`

### DDC_ERROR_CODES

- **类型**: `const`
- **签名**: `readonly ["ddc-project-root-required", "ddc-object-conflict", "ddc-head-conflict", "ddc-generation-conflict", "ddc-scope-mismatch", "ddc-lease-expired"]`

### DdcBrowserError

- **类型**: `interface`
- **签名**: `interface DdcBrowserError { hint; expected; recoveryActions }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hint` | 是 | `string` |
| `expected` | 是 | `unknown` |
| `recoveryActions` | 是 | `readonly BrowserDdcRecoveryAction[]` |

### DdcContractErrorCode

- **类型**: `type`
- **签名**: `type DdcContractErrorCode = (typeof DDC_ERROR_CODES)[number]`

### DdcEntryErrorCode

- **类型**: `type`
- **签名**: `type DdcEntryErrorCode = 'ddc-entry-incomplete' | 'ddc-entry-invalid' | 'ddc-entry-conflict'`

### DdcErrorCode

- **类型**: `type`
- **签名**: `type DdcErrorCode = DdcContractErrorCode | DdcEntryErrorCode`

### DdcErrorRootKind

- **类型**: `type`
- **签名**: `type DdcErrorRootKind = 'build-cache' | 'project-ddc' | 'runtime'`

### DdcRecoveryAction

- **类型**: `interface`
- **签名**: `interface DdcRecoveryAction { kind; executable; exactTarget?; reason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `\| 'inspect' \| 'allocate-generation' \| 'retry' \| 'cold-rebuild' \| 'prune' \| 'release-lease'` |
| `executable` | 是 | `boolean` |
| `exactTarget` | 否 | `string` |
| `reason` | 否 | `string` |

### DdcStoreError

- **类型**: `class`
- **签名**: `class DdcStoreError { toBrowserProjection() }`

### DdcStoreErrorInit

- **类型**: `interface`
- **签名**: `interface DdcStoreErrorInit { code; detail; hint?; expected?; actual?; owner?; rootKind?; scope?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `DdcErrorCode` |
| `detail` | 是 | `string` |
| `hint` | 否 | `string` |
| `expected` | 否 | `unknown` |
| `actual` | 否 | `unknown` |
| `owner` | 否 | `string` |
| `rootKind` | 否 | `DdcErrorRootKind` |
| `scope` | 否 | `string` |
| `generation` | 否 | `number` |
| `lease` | 否 | `string` |
| `revision` | 否 | `number` |
| `recoveryActions` | 否 | `readonly DdcRecoveryAction[]` |
| `hostPath` | 否 | `string` |

### projectDdcRecoveryActionsForBrowser

- **类型**: `function`
- **签名**: `(actions: readonly DdcRecoveryAction[]) => readonly BrowserDdcRecoveryAction[]`
