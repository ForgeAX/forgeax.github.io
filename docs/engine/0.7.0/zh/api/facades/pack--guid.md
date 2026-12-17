# @forgeax/engine/pack/guid

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 10 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/guid';
```

## 导出符号

### AssetGuid

- **类型**: `const`
- **签名**: `{ readonly parse: (dashForm: string) => GuidResult<AssetGuid, PackError>; readonly format: (guid: AssetGuid) => string; readonly equals: (a: AssetGuid, b: AssetGuid) => boolean; readonly random: () =…`
- **说明**: Asset byte identity is declared by the realm-neutral Types contract.

### GuidResult

- **类型**: `type`
- **签名**: `type GuidResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E }`
- **说明**: Minimal Result alias for this module (structurally compatible with ScanResult).

### isTextureContentDeclaration

- **类型**: `function`
- **签名**: `(output: { readonly guid: string; readonly kind: string; readonly sourceKey?: string | undefined; }) => boolean`
- **说明**: True when a declared output is a content-identified texture whose GUID is the one its sourceKey derives.

### isValidPackSourceKey

- **类型**: `function`
- **签名**: `(value: unknown) => value is string`

### PACK_SOURCE_KEY_RE

- **类型**: `const`
- **签名**: `RegExp`
- **说明**: Stable author-owned output identity.

### PackageId

- **类型**: `const`
- **签名**: `{ readonly parse: (dashForm: string) => GuidResult<PackageId, PackError>; readonly format: (value: PackageId) => string; readonly random: () => PackageId; }`
- **说明**: Pack-level identity.

### packSourceKeyFailure

- **类型**: `function`
- **签名**: `(sourceKey: unknown, where?: Readonly<Record<string, unknown>>) => { readonly code: "pack-source-key-invalid"; readonly expected: string; readonly hint: string; readonly detail: Readonly<Record<strin…`
- **说明**: The one `pack-source-key-invalid` report; callers add where the key came from.

### suggestPackSourceKey

- **类型**: `function`
- **签名**: `(value: string) => string | undefined`
- **说明**: Nearest valid key for a rejected one: camelCase and spaces become kebab-case.

### TEXTURE_CONTENT_SOURCE_KEY_PREFIX

- **类型**: `const`
- **签名**: `"texture-content/"`
- **说明**: Prefix of the sourceKey that names a texture by its content instead of its source.

### textureContentIdentity

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, settings: Readonly<Record<string, string | number | boolean>>) => { readonly sourceKey: string; readonly guid: string; }`
- **说明**: Identity of a texture defined only by what the runtime receives: the source bytes and every setting that changes how they decode.
