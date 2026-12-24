# @forgeax/engine/pack/native-cooker

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 10 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/native-cooker';
```

## 导出符号

### NativeCookArtifact

- **类型**: `interface`
- **签名**: `interface NativeCookArtifact { mediaType; assetCodec?; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mediaType` | 是 | `string` |
| `assetCodec` | 否 | `AssetCodec` |
| `bytes` | 是 | `Uint8Array` |

### NativeCookContext

- **类型**: `interface`
- **签名**: `interface NativeCookContext { cache? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cache` | 否 | `ByteCache` |

### NativeCookDraft

- **类型**: `interface`
- **签名**: `interface NativeCookDraft { guid; payload; refs; artifacts; inputFingerprint; sourceDependencies? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `payload` | 是 | `P` |
| `refs` | 是 | `readonly string[]` |
| `artifacts` | 是 | `Readonly<Record<string, NativeCookArtifact>>` |
| `inputFingerprint` | 是 | `string` |
| `sourceDependencies` | 否 | `readonly string[]` |

### NativeCooker

- **类型**: `interface`
- **签名**: `interface NativeCooker { key; concurrency?; publicationGeneration?; timeoutMs?; cacheIdentity?; cacheScope?; discover?; cook }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `concurrency` | 否 | `'parallel'` |
| `publicationGeneration` | 否 | `'metadata-only'` |
| `timeoutMs` | 否 | `number` |
| `cacheIdentity` | 否 | `() => string \| Promise<string>` |
| `cacheScope` | 否 | `{ readonly of: ( outputs: readonly Pick<NativeCookDraft, 'payload' \| 'artifacts'>[], ) => readonly …` |
| `discover` | 否 | `(input: unknown) => I \| Promise<I>` |
| `cook` | 是 | `(input: I, context?: NativeCookContext) => NativeCookDraft<P> \| Promise<NativeCookDraft<P>>` |

### NativeCookerRegistry

- **类型**: `class`
- **签名**: `class NativeCookerRegistry { register(), get(), registeredCookers(), runDraft(), draft(), run(), runTransaction() }`
- **说明**: Injectable build-time table for native authored Pack producers.

### NativeCookerRegistryOptions

- **类型**: `interface`
- **签名**: `interface NativeCookerRegistryOptions { cache? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cache` | 否 | `(cookerKey: string) => ByteCache \| undefined` |

### NativeCookFailure

- **类型**: `interface`
- **签名**: `interface NativeCookFailure { stage; code; expected; hint; detail; recovery }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `'native-cook'` |
| `code` | 是 | `'native-cook-failed'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly guid: string; readonly producer: string }` |
| `recovery` | 是 | `{ readonly action: string; readonly command?: string; readonly retryable: boolean; }` |

### NativeCookTransactionOptions

- **类型**: `interface`
- **签名**: `interface NativeCookTransactionOptions { key; input; previous?; validate?; publish? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `input` | 是 | `I` |
| `previous` | 否 | `NativeCookTransactionSnapshot<P>` |
| `validate` | 否 | `(draft: NativeCookDraft<P>) => string \| undefined` |
| `publish` | 否 | `(draft: NativeCookDraft<P>, generation: number) => void \| Promise<void>` |

### NativeCookTransactionResult

- **类型**: `type`
- **签名**: `type NativeCookTransactionResult = NativeCookTransactionSnapshot<P> & ( | { readonly status: 'committed' } | { readonly status: 'recovered'; readonly recoveryHint: string } )`
- **说明**: The accepted draft and generation are the sole snapshot, including after recovery.

### NativeCookTransactionSnapshot

- **类型**: `interface`
- **签名**: `interface NativeCookTransactionSnapshot { draft; generation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `draft` | 是 | `NativeCookDraft<P>` |
| `generation` | 是 | `number` |
