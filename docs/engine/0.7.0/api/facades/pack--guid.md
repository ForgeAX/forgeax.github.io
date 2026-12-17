# @forgeax/engine/pack/guid

> ForgeAX Engine 0.7.0 · Tier: `game` · 10 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/guid';
```

## Exports

### AssetGuid

- **Kind**: `const`
- **Signature**: `{ readonly parse: (dashForm: string) => GuidResult<AssetGuid, PackError>; readonly format: (guid: AssetGuid) => string; readonly equals: (a: AssetGuid, b: AssetGuid) => boolean; readonly random: () =…`
- **Summary**: Asset byte identity is declared by the realm-neutral Types contract.

### GuidResult

- **Kind**: `type`
- **Signature**: `type GuidResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E }`
- **Summary**: Minimal Result alias for this module (structurally compatible with ScanResult).

### isTextureContentDeclaration

- **Kind**: `function`
- **Signature**: `(output: { readonly guid: string; readonly kind: string; readonly sourceKey?: string | undefined; }) => boolean`
- **Summary**: True when a declared output is a content-identified texture whose GUID is the one its sourceKey derives.

### isValidPackSourceKey

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is string`

### PACK_SOURCE_KEY_RE

- **Kind**: `const`
- **Signature**: `RegExp`
- **Summary**: Stable author-owned output identity.

### PackageId

- **Kind**: `const`
- **Signature**: `{ readonly parse: (dashForm: string) => GuidResult<PackageId, PackError>; readonly format: (value: PackageId) => string; readonly random: () => PackageId; }`
- **Summary**: Pack-level identity.

### packSourceKeyFailure

- **Kind**: `function`
- **Signature**: `(sourceKey: unknown, where?: Readonly<Record<string, unknown>>) => { readonly code: "pack-source-key-invalid"; readonly expected: string; readonly hint: string; readonly detail: Readonly<Record<strin…`
- **Summary**: The one `pack-source-key-invalid` report; callers add where the key came from.

### suggestPackSourceKey

- **Kind**: `function`
- **Signature**: `(value: string) => string | undefined`
- **Summary**: Nearest valid key for a rejected one: camelCase and spaces become kebab-case.

### TEXTURE_CONTENT_SOURCE_KEY_PREFIX

- **Kind**: `const`
- **Signature**: `"texture-content/"`
- **Summary**: Prefix of the sourceKey that names a texture by its content instead of its source.

### textureContentIdentity

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, settings: Readonly<Record<string, string | number | boolean>>) => { readonly sourceKey: string; readonly guid: string; }`
- **Summary**: Identity of a texture defined only by what the runtime receives: the source bytes and every setting that changes how they decode.
