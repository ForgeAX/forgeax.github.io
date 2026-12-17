# @forgeax/engine/pack/bundle

> ForgeAX Engine 0.7.0 · Tier: `game` · 9 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/bundle';
```

## Exports

### artifactDigestHex

- **Kind**: `function`
- **Signature**: `(digest: Uint8Array) => string`

### AssetBundleWindow

- **Kind**: `interface`
- **Signature**: `interface AssetBundleWindow { offset; length }`

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `length` | yes | `number` |

### decodedArtifactRangeIssue

- **Kind**: `function`
- **Signature**: `(descriptor: ArtifactDescriptor) => string | undefined`
- **Summary**: Shared range admission for runtime, fixed publications and offline verification.

### encodeAssetBundle

- **Kind**: `function`
- **Signature**: `(entries: readonly Uint8Array[]) => { readonly bytes: Uint8Array; readonly windows: readonly AssetBundleWindow[]; }`

### matchesArtifactSha256

- **Kind**: `function`
- **Signature**: `(expected: string, digest: Uint8Array) => boolean`
- **Summary**: Producer digests can use hex or base64 with an optional algorithm prefix.

### readAssetBundleTable

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<readonly AssetBundleWindow[], string>`

### runtimeArtifactDescriptorIssue

- **Kind**: `function`
- **Signature**: `(value: unknown) => "descriptor" | "mediaType" | "decodedRange" | "integrity" | "byteRange" | "path" | "delivery" | undefined`
- **Summary**: Validate the common descriptor fields required by verified runtime and fixed Packs.

### selectDecodedArtifactBytes

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, descriptor: ArtifactDescriptor) => Result<Uint8Array, string>`
- **Summary**: Select the original artifact bytes before its individual integrity check.

### storedArtifactRangeIssue

- **Kind**: `function`
- **Signature**: `(descriptor: ArtifactDescriptor) => string | undefined`
