# @forgeax/engine/pack/bundle

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 9 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/bundle';
```

## 导出符号

### artifactDigestHex

- **类型**: `function`
- **签名**: `(digest: Uint8Array) => string`

### AssetBundleWindow

- **类型**: `interface`
- **签名**: `interface AssetBundleWindow { offset; length }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `length` | 是 | `number` |

### decodedArtifactRangeIssue

- **类型**: `function`
- **签名**: `(descriptor: ArtifactDescriptor) => string | undefined`
- **说明**: Shared range admission for runtime, fixed publications and offline verification.

### encodeAssetBundle

- **类型**: `function`
- **签名**: `(entries: readonly Uint8Array[]) => { readonly bytes: Uint8Array; readonly windows: readonly AssetBundleWindow[]; }`

### matchesArtifactSha256

- **类型**: `function`
- **签名**: `(expected: string, digest: Uint8Array) => boolean`
- **说明**: Producer digests can use hex or base64 with an optional algorithm prefix.

### readAssetBundleTable

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<readonly AssetBundleWindow[], string>`

### runtimeArtifactDescriptorIssue

- **类型**: `function`
- **签名**: `(value: unknown) => "mediaType" | "descriptor" | "decodedRange" | "integrity" | "byteRange" | "path" | "delivery" | undefined`
- **说明**: Validate the common descriptor fields required by verified runtime and fixed Packs.

### selectDecodedArtifactBytes

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, descriptor: ArtifactDescriptor) => Result<Uint8Array, string>`
- **说明**: Select the original artifact bytes before its individual integrity check.

### storedArtifactRangeIssue

- **类型**: `function`
- **签名**: `(descriptor: ArtifactDescriptor) => string | undefined`
