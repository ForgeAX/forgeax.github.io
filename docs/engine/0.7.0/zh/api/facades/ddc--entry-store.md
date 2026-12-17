# @forgeax/engine/ddc/entry-store

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 9 个导出

Node-only v2 immutable derived data cache with project-local lifecycle evidence.

```ts
import { ... } from '@forgeax/engine/ddc/entry-store';
```

## 导出符号

### DdcArtifact

- **类型**: `interface`
- **签名**: `interface DdcArtifact { mediaType; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mediaType` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |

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

### DdcEntryInput

- **类型**: `type`
- **签名**: `type DdcEntryInput = Omit<DdcEntry, 'receipt'> & { readonly receipt: Omit<DdcReceipt, 'outputDigest'> & { readonly outputDigest?: string }; }`
- **说明**: Producers may let staging derive the digest from its one private capture.

### DdcEntryStore

- **类型**: `class`
- **签名**: `class DdcEntryStore { stage(), publish(), publishForCommit(), publishValidated(), discard(), write(), read(), readPayloadCandidate() }`

### ddcOutputDigest

- **类型**: `const`
- **签名**: `(entry: Pick<DdcEntry, "guid" | "payload" | "refs" | "artifacts">) => string`
- **说明**: The one output identity shared by receipt validation and DDC publication.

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

### DdcStoreError

- **类型**: `class`
- **签名**: `class DdcStoreError { toBrowserProjection() }`

### PublishDdcEntryResult

- **类型**: `interface`
- **签名**: `interface PublishDdcEntryResult { result; key }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `result` | 是 | `'published' \| 'existing' \| 'conflict'` |
| `key` | 是 | `string` |

### StagedDdcEntry

- **类型**: `interface`
- **签名**: `interface StagedDdcEntry { key; path; existing? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `path` | 是 | `string` |
| `existing` | 否 | `Pick<DdcEntry, 'key' \| 'guid' \| 'receipt'>` |
