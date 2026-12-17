# @forgeax/engine/ddc

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 41 个导出

Node-only v2 immutable derived data cache with project-local lifecycle evidence.

```ts
import { ... } from '@forgeax/engine/ddc';
```

## 导出符号

### BrowserDdcRecoveryAction

- **类型**: `type`
- **签名**: `type BrowserDdcRecoveryAction = Omit<DdcRecoveryAction, 'exactTarget'>`

### BuildDdcInput

- **类型**: `interface`
- **签名**: `interface BuildDdcInput { schemaVersion; importerVersion; codecVersion; sourceDependencies; settings; declaredGuids; cookProfile; sourceOverrides?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `string` |
| `importerVersion` | 是 | `string` |
| `codecVersion` | 是 | `string` |
| `sourceDependencies` | 是 | `readonly ( \| string \| { readonly path: string; readonly digest: string } )[]` |
| `settings` | 是 | `unknown` |
| `declaredGuids` | 是 | `readonly string[]` |
| `cookProfile` | 是 | `string` |
| `sourceOverrides` | 否 | `unknown` |
| `publish` | 否 | `unknown` |

### collectNativeCookGarbage

- **类型**: `function`
- **签名**: `(buildCacheRoot: string, options: { readonly maxBytes: number; readonly keep?: string; }) => NativeCookGcResult`

### createNativeCookCache

- **类型**: `function`
- **签名**: `(buildCacheRoot: string, namespace: string, options?: NativeCookCacheOptions) => ByteCache`

### DDC_ERROR_CODES

- **类型**: `const`
- **签名**: `readonly ["ddc-project-root-required", "ddc-object-conflict", "ddc-head-conflict", "ddc-generation-conflict", "ddc-scope-mismatch", "ddc-lease-expired"]`

### DdcArtifact

- **类型**: `interface`
- **签名**: `interface DdcArtifact { mediaType; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mediaType` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |

### DdcBeginResult

- **类型**: `interface`
- **签名**: `interface DdcBeginResult { lease; previousHead }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lease` | 是 | `DdcLease` |
| `previousHead` | 是 | `DdcRollbackSnapshot` |

### DdcBrowserError

- **类型**: `interface`
- **签名**: `interface DdcBrowserError { hint; expected; recoveryActions }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hint` | 是 | `string` |
| `expected` | 是 | `unknown` |
| `recoveryActions` | 是 | `readonly BrowserDdcRecoveryAction[]` |

### DdcCommitResult

- **类型**: `type`
- **签名**: `type DdcCommitResult = | { readonly result: 'current'; readonly head: DdcHead; readonly restoreFence: DdcRestoreFence; } | { readonly result: 'invalid'; readonly key: string; readonly revision: numbe…`

### DdcContractErrorCode

- **类型**: `type`
- **签名**: `type DdcContractErrorCode = (typeof DDC_ERROR_CODES)[number]`

### DdcCurrentEntry

- **类型**: `interface`
- **签名**: `interface DdcCurrentEntry { head; entry }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `head` | 是 | `DdcHead` |
| `entry` | 是 | `DdcEntry \| null` |

### DdcEntry

- **类型**: `interface`
- **签名**: `interface DdcEntry { key; guid; payload; refs; artifacts; receipt }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `guid` | 是 | `string` |
| `payload` | 是 | `unknown` |
| `refs` | 是 | `readonly string[]` |
| `artifacts` | 是 | `Readonly<Record<string, DdcArtifact>>` |
| `receipt` | 是 | `DdcReceipt` |

### DdcEntryErrorCode

- **类型**: `type`
- **签名**: `type DdcEntryErrorCode = 'ddc-entry-incomplete' | 'ddc-entry-invalid' | 'ddc-entry-conflict'`

### DdcEntryInput

- **类型**: `type`
- **签名**: `type DdcEntryInput = Omit<DdcEntry, 'receipt'> & { readonly receipt: Omit<DdcReceipt, 'outputDigest'> & { readonly outputDigest?: string }; }`
- **说明**: Producers may let staging derive the digest from its one private capture.

### DdcEntryStore

- **类型**: `class`
- **签名**: `class DdcEntryStore { stage(), publish(), publishForCommit(), publishValidated(), discard(), write(), read(), readPayloadCandidate() }`

### DdcErrorCode

- **类型**: `type`
- **签名**: `type DdcErrorCode = DdcContractErrorCode | DdcEntryErrorCode`

### DdcErrorRootKind

- **类型**: `type`
- **签名**: `type DdcErrorRootKind = 'build-cache' | 'project-ddc' | 'runtime'`

### DdcHead

- **类型**: `interface`
- **签名**: `interface DdcHead { guid; desiredKey; state; currentKey; lastKnownGoodKey; revision?; generation?; activeLease?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `desiredKey` | 是 | `string` |
| `state` | 是 | `DdcLifecycleState` |
| `currentKey` | 是 | `string \| undefined` |
| `lastKnownGoodKey` | 是 | `string \| undefined` |
| `revision` | 否 | `number` |
| `generation` | 否 | `number` |
| `activeLease` | 否 | `DdcLease` |
| `failure` | 否 | `{ readonly code: string; readonly detail: string }` |

### DdcLease

- **类型**: `interface`
- **签名**: `interface DdcLease { guid; desiredKey; attempt; generation; expectedRevision; instanceId; expiresAt }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `desiredKey` | 是 | `string` |
| `attempt` | 是 | `string` |
| `generation` | 是 | `number` |
| `expectedRevision` | 是 | `number` |
| `instanceId` | 是 | `string` |
| `expiresAt` | 是 | `number` |

### DdcLifecycle

- **类型**: `class`
- **签名**: `class DdcLifecycle { withHeadLock(), inspect(), readCurrentEntry(), stagePublication(), beginWithSnapshot(), begin(), commit(), fail() }`

### DdcLifecycleState

- **类型**: `type`
- **签名**: `type DdcLifecycleState = 'missing' | 'cooking' | 'current' | 'stale' | 'failed'`

### ddcOutputDigest

- **类型**: `const`
- **签名**: `(entry: Pick<DdcEntry, "guid" | "payload" | "refs" | "artifacts">) => string`
- **说明**: The one output identity shared by receipt validation and DDC publication.

### DdcPublicationAttempt

- **类型**: `interface`
- **签名**: `interface DdcPublicationAttempt { commit; discard; restore }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `commit` | 是 | `() => Promise<DdcCommitResult>` |
| `discard` | 是 | `() => Promise<void>` |
| `restore` | 是 | `() => Promise<DdcRestoreResult>` |

### DdcReceipt

- **类型**: `interface`
- **签名**: `interface DdcReceipt { guid; key; producer; inputFingerprint; outputDigest; publicationGeneration? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `key` | 是 | `string` |
| `producer` | 是 | `string` |
| `inputFingerprint` | 是 | `string` |
| `outputDigest` | 是 | `string` |
| `publicationGeneration` | 否 | `number` |

### DdcRecoveryAction

- **类型**: `interface`
- **签名**: `interface DdcRecoveryAction { kind; executable; exactTarget?; reason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `\| 'inspect' \| 'allocate-generation' \| 'retry' \| 'cold-rebuild' \| 'prune' \| 'release-lease'` |
| `executable` | 是 | `boolean` |
| `exactTarget` | 否 | `string` |
| `reason` | 否 | `string` |

### DdcRestoreFence

- **类型**: `interface`
- **签名**: `interface DdcRestoreFence { attempt; generation; revision; desiredKey; outcome; key?; currentKey?; lastKnownGoodKey?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `attempt` | 是 | `string` |
| `generation` | 是 | `number` |
| `revision` | 是 | `number` |
| `desiredKey` | 是 | `string` |
| `outcome` | 是 | `'current' \| 'invalid' \| 'failed'` |
| `key` | 否 | `string` |
| `currentKey` | 否 | `string` |
| `lastKnownGoodKey` | 否 | `string` |
| `failure` | 否 | `{ readonly code: string; readonly detail: string }` |

### DdcRestoreResult

- **类型**: `interface`
- **签名**: `interface DdcRestoreResult { result; revision; generation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `result` | 是 | `'restored' \| 'not-owner'` |
| `revision` | 是 | `number` |
| `generation` | 否 | `number` |

### DdcRollbackSnapshot

- **类型**: `type`
- **签名**: `type DdcRollbackSnapshot = Omit<DdcHead, 'activeLease'>`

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

### defaultBuildCacheRoot

- **类型**: `function`
- **签名**: `(projectRoot: string, sharedRoot?: string) => string`
- **说明**: Build-cache root used when the host names none.

### NATIVE_COOK_CACHE_MAX_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Default bound of `<buildCacheRoot>/native-cook`: a few full-scene sets of baked maps.

### NativeCookCacheOptions

- **类型**: `interface`
- **签名**: `interface NativeCookCacheOptions { maxBytes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxBytes` | 否 | `number` |

### NativeCookGcResult

- **类型**: `interface`
- **签名**: `interface NativeCookGcResult { deleted; retainedBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `deleted` | 是 | `readonly string[]` |
| `retainedBytes` | 是 | `number` |

### PublishDdcEntryResult

- **类型**: `interface`
- **签名**: `interface PublishDdcEntryResult { result; key }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `result` | 是 | `'published' \| 'existing' \| 'conflict'` |
| `key` | 是 | `string` |

### resolveDdcRoot

- **类型**: `function`
- **签名**: `(cwd: string) => string`

### resolveRuntimeDdcRoot

- **类型**: `function`
- **签名**: `(projectDdcRoot: string, binding?: { readonly scopeId: string; readonly generation: number; }) => string`
- **说明**: Keep existing lowercase names; use a reserved namespace for other scope IDs.

### semanticBuildKey

- **类型**: `function`
- **签名**: `(input: BuildDdcInput) => string`
- **说明**: Derive the build key while keeping publish URLs out of the semantic identity.

### semanticDdcKey

- **类型**: `function`
- **签名**: `(input: SemanticDdcInput) => string`

### StagedDdcEntry

- **类型**: `interface`
- **签名**: `interface StagedDdcEntry { key; path; existing? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `path` | 是 | `string` |
| `existing` | 否 | `Pick<DdcEntry, 'key' \| 'guid' \| 'receipt'>` |

### withDdcLock

- **类型**: `function`
- **签名**: `<T>(root: string, name: string, operation: () => Promise<T>) => Promise<T>`
- **说明**: Cross-process mkdir lock; a lock owned by a dead PID is reclaimable.
