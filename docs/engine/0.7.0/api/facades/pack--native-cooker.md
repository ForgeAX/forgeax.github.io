# @forgeax/engine/pack/native-cooker

> ForgeAX Engine 0.7.0 · Tier: `game` · 9 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/native-cooker';
```

## Exports

### NativeCookArtifact

- **Kind**: `interface`
- **Signature**: `interface NativeCookArtifact { mediaType; assetCodec?; bytes }`

| Member | Required | Type |
|---|---|---|
| `mediaType` | yes | `string` |
| `assetCodec` | no | `AssetCodec` |
| `bytes` | yes | `Uint8Array` |

### NativeCookContext

- **Kind**: `interface`
- **Signature**: `interface NativeCookContext { cache? }`

| Member | Required | Type |
|---|---|---|
| `cache` | no | `ByteCache` |

### NativeCookDraft

- **Kind**: `interface`
- **Signature**: `interface NativeCookDraft { guid; payload; refs; artifacts; inputFingerprint; sourceDependencies? }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `payload` | yes | `P` |
| `refs` | yes | `readonly string[]` |
| `artifacts` | yes | `Readonly<Record<string, NativeCookArtifact>>` |
| `inputFingerprint` | yes | `string` |
| `sourceDependencies` | no | `readonly string[]` |

### NativeCooker

- **Kind**: `interface`
- **Signature**: `interface NativeCooker { key; concurrency?; publicationGeneration?; timeoutMs?; cacheIdentity?; discover?; cook }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `concurrency` | no | `'parallel'` |
| `publicationGeneration` | no | `'metadata-only'` |
| `timeoutMs` | no | `number` |
| `cacheIdentity` | no | `() => string \| Promise<string>` |
| `discover` | no | `(input: unknown) => I \| Promise<I>` |
| `cook` | yes | `(input: I, context?: NativeCookContext) => NativeCookDraft<P> \| Promise<NativeCookDraft<P>>` |

### NativeCookerRegistry

- **Kind**: `class`
- **Signature**: `class NativeCookerRegistry { register(), get(), registeredCookers(), runDraft(), draft(), run(), runTransaction() }`
- **Summary**: Injectable build-time table for native authored Pack producers.

### NativeCookerRegistryOptions

- **Kind**: `interface`
- **Signature**: `interface NativeCookerRegistryOptions { cache? }`

| Member | Required | Type |
|---|---|---|
| `cache` | no | `(cookerKey: string) => ByteCache \| undefined` |

### NativeCookTransactionOptions

- **Kind**: `interface`
- **Signature**: `interface NativeCookTransactionOptions { key; input; previous?; validate?; publish? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `input` | yes | `I` |
| `previous` | no | `NativeCookTransactionSnapshot<P>` |
| `validate` | no | `(draft: NativeCookDraft<P>) => string \| undefined` |
| `publish` | no | `(draft: NativeCookDraft<P>, generation: number) => void \| Promise<void>` |

### NativeCookTransactionResult

- **Kind**: `type`
- **Signature**: `type NativeCookTransactionResult = NativeCookTransactionSnapshot<P> & ( | { readonly status: 'committed' } | { readonly status: 'recovered'; readonly recoveryHint: string } )`
- **Summary**: The accepted draft and generation are the sole snapshot, including after recovery.

### NativeCookTransactionSnapshot

- **Kind**: `interface`
- **Signature**: `interface NativeCookTransactionSnapshot { draft; generation }`

| Member | Required | Type |
|---|---|---|
| `draft` | yes | `NativeCookDraft<P>` |
| `generation` | yes | `number` |
