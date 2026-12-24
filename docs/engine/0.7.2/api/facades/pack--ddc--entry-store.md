# @forgeax/engine/pack/ddc/entry-store

> ForgeAX Engine 0.7.2 · Tier: `game` · 9 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/ddc/entry-store';
```

## Exports

### DdcArtifact

- **Kind**: `interface`
- **Signature**: `interface DdcArtifact { mediaType; bytes }`

| Member | Required | Type |
|---|---|---|
| `mediaType` | yes | `string` |
| `bytes` | yes | `Uint8Array` |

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

### DdcEntryInput

- **Kind**: `type`
- **Signature**: `type DdcEntryInput = Omit<DdcEntry, 'receipt'> & { readonly receipt: Omit<DdcReceipt, 'outputDigest'> & { readonly outputDigest?: string }; }`
- **Summary**: Producers may let staging derive the digest from its one private capture.

### DdcEntryStore

- **Kind**: `class`
- **Signature**: `class DdcEntryStore { stage(), publish(), publishForCommit(), publishValidated(), discard(), write(), read(), readPayloadCandidate() }`

### ddcOutputDigest

- **Kind**: `const`
- **Signature**: `(entry: Pick<DdcEntry, "guid" | "payload" | "refs" | "artifacts">) => string`
- **Summary**: The one output identity shared by receipt validation and DDC publication.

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

### DdcStoreError

- **Kind**: `class`
- **Signature**: `class DdcStoreError { toBrowserProjection() }`

### PublishDdcEntryResult

- **Kind**: `interface`
- **Signature**: `interface PublishDdcEntryResult { result; key }`

| Member | Required | Type |
|---|---|---|
| `result` | yes | `'published' \| 'existing' \| 'conflict'` |
| `key` | yes | `string` |

### StagedDdcEntry

- **Kind**: `interface`
- **Signature**: `interface StagedDdcEntry { key; path; existing? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `path` | yes | `string` |
| `existing` | no | `Pick<DdcEntry, 'key' \| 'guid' \| 'receipt'>` |
