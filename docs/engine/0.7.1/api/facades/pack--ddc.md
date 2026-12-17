# @forgeax/engine/pack/ddc

> ForgeAX Engine 0.7.1 · Tier: `game` · 41 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/ddc';
```

## Exports

### BrowserDdcRecoveryAction

- **Kind**: `type`
- **Signature**: `type BrowserDdcRecoveryAction = Omit<DdcRecoveryAction, 'exactTarget'>`

### BuildDdcInput

- **Kind**: `interface`
- **Signature**: `interface BuildDdcInput { schemaVersion; importerVersion; codecVersion; sourceDependencies; settings; declaredGuids; cookProfile; sourceOverrides?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `string` |
| `importerVersion` | yes | `string` |
| `codecVersion` | yes | `string` |
| `sourceDependencies` | yes | `readonly ( \| string \| { readonly path: string; readonly digest: string } )[]` |
| `settings` | yes | `unknown` |
| `declaredGuids` | yes | `readonly string[]` |
| `cookProfile` | yes | `string` |
| `sourceOverrides` | no | `unknown` |
| `publish` | no | `unknown` |

### collectNativeCookGarbage

- **Kind**: `function`
- **Signature**: `(buildCacheRoot: string, options: { readonly maxBytes: number; readonly keep?: string; }) => NativeCookGcResult`

### createNativeCookCache

- **Kind**: `function`
- **Signature**: `(buildCacheRoot: string, namespace: string, options?: NativeCookCacheOptions) => ByteCache`

### DDC_ERROR_CODES

- **Kind**: `const`
- **Signature**: `readonly ["ddc-project-root-required", "ddc-object-conflict", "ddc-head-conflict", "ddc-generation-conflict", "ddc-scope-mismatch", "ddc-lease-expired"]`

### DdcArtifact

- **Kind**: `interface`
- **Signature**: `interface DdcArtifact { mediaType; bytes }`

| Member | Required | Type |
|---|---|---|
| `mediaType` | yes | `string` |
| `bytes` | yes | `Uint8Array` |

### DdcBeginResult

- **Kind**: `interface`
- **Signature**: `interface DdcBeginResult { lease; previousHead }`

| Member | Required | Type |
|---|---|---|
| `lease` | yes | `DdcLease` |
| `previousHead` | yes | `DdcRollbackSnapshot` |

### DdcBrowserError

- **Kind**: `interface`
- **Signature**: `interface DdcBrowserError { hint; expected; recoveryActions }`

| Member | Required | Type |
|---|---|---|
| `hint` | yes | `string` |
| `expected` | yes | `unknown` |
| `recoveryActions` | yes | `readonly BrowserDdcRecoveryAction[]` |

### DdcCommitResult

- **Kind**: `type`
- **Signature**: `type DdcCommitResult = | { readonly result: 'current'; readonly head: DdcHead; readonly restoreFence: DdcRestoreFence; } | { readonly result: 'invalid'; readonly key: string; readonly revision: numbe…`

### DdcContractErrorCode

- **Kind**: `type`
- **Signature**: `type DdcContractErrorCode = (typeof DDC_ERROR_CODES)[number]`

### DdcCurrentEntry

- **Kind**: `interface`
- **Signature**: `interface DdcCurrentEntry { head; entry }`

| Member | Required | Type |
|---|---|---|
| `head` | yes | `DdcHead` |
| `entry` | yes | `DdcEntry \| null` |

### DdcEntry

- **Kind**: `interface`
- **Signature**: `interface DdcEntry { key; guid; payload; refs; artifacts; receipt }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `guid` | yes | `string` |
| `payload` | yes | `unknown` |
| `refs` | yes | `readonly string[]` |
| `artifacts` | yes | `Readonly<Record<string, DdcArtifact>>` |
| `receipt` | yes | `DdcReceipt` |

### DdcEntryErrorCode

- **Kind**: `type`
- **Signature**: `type DdcEntryErrorCode = 'ddc-entry-incomplete' | 'ddc-entry-invalid' | 'ddc-entry-conflict'`

### DdcEntryInput

- **Kind**: `type`
- **Signature**: `type DdcEntryInput = Omit<DdcEntry, 'receipt'> & { readonly receipt: Omit<DdcReceipt, 'outputDigest'> & { readonly outputDigest?: string }; }`
- **Summary**: Producers may let staging derive the digest from its one private capture.

### DdcEntryStore

- **Kind**: `class`
- **Signature**: `class DdcEntryStore { stage(), publish(), publishForCommit(), publishValidated(), discard(), write(), read(), readPayloadCandidate() }`

### DdcErrorCode

- **Kind**: `type`
- **Signature**: `type DdcErrorCode = DdcContractErrorCode | DdcEntryErrorCode`

### DdcErrorRootKind

- **Kind**: `type`
- **Signature**: `type DdcErrorRootKind = 'build-cache' | 'project-ddc' | 'runtime'`

### DdcHead

- **Kind**: `interface`
- **Signature**: `interface DdcHead { guid; desiredKey; state; currentKey; lastKnownGoodKey; revision?; generation?; activeLease?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `desiredKey` | yes | `string` |
| `state` | yes | `DdcLifecycleState` |
| `currentKey` | yes | `string \| undefined` |
| `lastKnownGoodKey` | yes | `string \| undefined` |
| `revision` | no | `number` |
| `generation` | no | `number` |
| `activeLease` | no | `DdcLease` |
| `failure` | no | `{ readonly code: string; readonly detail: string }` |

### DdcLease

- **Kind**: `interface`
- **Signature**: `interface DdcLease { guid; desiredKey; attempt; generation; expectedRevision; instanceId; expiresAt }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `desiredKey` | yes | `string` |
| `attempt` | yes | `string` |
| `generation` | yes | `number` |
| `expectedRevision` | yes | `number` |
| `instanceId` | yes | `string` |
| `expiresAt` | yes | `number` |

### DdcLifecycle

- **Kind**: `class`
- **Signature**: `class DdcLifecycle { withHeadLock(), inspect(), readCurrentEntry(), stagePublication(), beginWithSnapshot(), begin(), commit(), fail() }`

### DdcLifecycleState

- **Kind**: `type`
- **Signature**: `type DdcLifecycleState = 'missing' | 'cooking' | 'current' | 'stale' | 'failed'`

### ddcOutputDigest

- **Kind**: `const`
- **Signature**: `(entry: Pick<DdcEntry, "guid" | "payload" | "refs" | "artifacts">) => string`
- **Summary**: The one output identity shared by receipt validation and DDC publication.

### DdcPublicationAttempt

- **Kind**: `interface`
- **Signature**: `interface DdcPublicationAttempt { commit; discard; restore }`

| Member | Required | Type |
|---|---|---|
| `commit` | yes | `() => Promise<DdcCommitResult>` |
| `discard` | yes | `() => Promise<void>` |
| `restore` | yes | `() => Promise<DdcRestoreResult>` |

### DdcReceipt

- **Kind**: `interface`
- **Signature**: `interface DdcReceipt { guid; key; producer; inputFingerprint; outputDigest; publicationGeneration? }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `key` | yes | `string` |
| `producer` | yes | `string` |
| `inputFingerprint` | yes | `string` |
| `outputDigest` | yes | `string` |
| `publicationGeneration` | no | `number` |

### DdcRecoveryAction

- **Kind**: `interface`
- **Signature**: `interface DdcRecoveryAction { kind; executable; exactTarget?; reason? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `\| 'inspect' \| 'allocate-generation' \| 'retry' \| 'cold-rebuild' \| 'prune' \| 'release-lease'` |
| `executable` | yes | `boolean` |
| `exactTarget` | no | `string` |
| `reason` | no | `string` |

### DdcRestoreFence

- **Kind**: `interface`
- **Signature**: `interface DdcRestoreFence { attempt; generation; revision; desiredKey; outcome; key?; currentKey?; lastKnownGoodKey?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `attempt` | yes | `string` |
| `generation` | yes | `number` |
| `revision` | yes | `number` |
| `desiredKey` | yes | `string` |
| `outcome` | yes | `'current' \| 'invalid' \| 'failed'` |
| `key` | no | `string` |
| `currentKey` | no | `string` |
| `lastKnownGoodKey` | no | `string` |
| `failure` | no | `{ readonly code: string; readonly detail: string }` |

### DdcRestoreResult

- **Kind**: `interface`
- **Signature**: `interface DdcRestoreResult { result; revision; generation? }`

| Member | Required | Type |
|---|---|---|
| `result` | yes | `'restored' \| 'not-owner'` |
| `revision` | yes | `number` |
| `generation` | no | `number` |

### DdcRollbackSnapshot

- **Kind**: `type`
- **Signature**: `type DdcRollbackSnapshot = Omit<DdcHead, 'activeLease'>`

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

### defaultBuildCacheRoot

- **Kind**: `function`
- **Signature**: `(projectRoot: string, sharedRoot?: string) => string`
- **Summary**: Build-cache root used when the host names none.

### NATIVE_COOK_CACHE_MAX_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Default bound of `<buildCacheRoot>/native-cook`: a few full-scene sets of baked maps.

### NativeCookCacheOptions

- **Kind**: `interface`
- **Signature**: `interface NativeCookCacheOptions { maxBytes? }`

| Member | Required | Type |
|---|---|---|
| `maxBytes` | no | `number` |

### NativeCookGcResult

- **Kind**: `interface`
- **Signature**: `interface NativeCookGcResult { deleted; retainedBytes }`

| Member | Required | Type |
|---|---|---|
| `deleted` | yes | `readonly string[]` |
| `retainedBytes` | yes | `number` |

### PublishDdcEntryResult

- **Kind**: `interface`
- **Signature**: `interface PublishDdcEntryResult { result; key }`

| Member | Required | Type |
|---|---|---|
| `result` | yes | `'published' \| 'existing' \| 'conflict'` |
| `key` | yes | `string` |

### resolveDdcRoot

- **Kind**: `function`
- **Signature**: `(cwd: string) => string`

### resolveRuntimeDdcRoot

- **Kind**: `function`
- **Signature**: `(projectDdcRoot: string, binding?: { readonly scopeId: string; readonly generation: number; }) => string`
- **Summary**: Keep existing lowercase names; use a reserved namespace for other scope IDs.

### semanticBuildKey

- **Kind**: `function`
- **Signature**: `(input: BuildDdcInput) => string`
- **Summary**: Derive the build key while keeping publish URLs out of the semantic identity.

### semanticDdcKey

- **Kind**: `function`
- **Signature**: `(input: SemanticDdcInput) => string`

### StagedDdcEntry

- **Kind**: `interface`
- **Signature**: `interface StagedDdcEntry { key; path; existing? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `path` | yes | `string` |
| `existing` | no | `Pick<DdcEntry, 'key' \| 'guid' \| 'receipt'>` |

### withDdcLock

- **Kind**: `function`
- **Signature**: `<T>(root: string, name: string, operation: () => Promise<T>) => Promise<T>`
- **Summary**: Cross-process mkdir lock; a lock owned by a dead PID is reclaimable.
