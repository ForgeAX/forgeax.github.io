# @forgeax/engine/pack/scanner

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 23 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/scanner';
```

## 导出符号

### declarationPackageId

- **类型**: `function`
- **签名**: `(declaration: ScanSourceDeclaration | undefined) => string | undefined`
- **说明**: Canonical package-id text of any declaration; parsed v3 sources carry `PackageId` bytes.

### declaredPackAssets

- **类型**: `function`
- **签名**: `(document: ParsedPackJson) => readonly DirectPackAssetProjection[]`
- **说明**: Asset rows a pack.json document declares itself.

### declaredRuntimePackGuids

- **类型**: `function`
- **签名**: `(declarations: Iterable<ScanSourceDeclaration>) => readonly string[]`

### declaredSourceGuids

- **类型**: `function`
- **签名**: `(declaration: ScanSourceDeclaration) => readonly string[]`
- **说明**: Asset GUIDs a source declaration declares before any build.

### enumeratePackSourcePaths

- **类型**: `function`
- **签名**: `(roots: readonly string[], options?: Pick<ScanOptions, "ignorePath"> & { readonly sourceLimit?: number; readonly skipUnreadable?: boolean; }) => Promise<{ paths: string[]; hasMore: boolean; }>`

### InventoryDeclaration

- **类型**: `interface`
- **签名**: `interface InventoryDeclaration { sourceRevision }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceRevision` | 是 | `string` |

### isPathWithin

- **类型**: `function`
- **签名**: `(root: string, candidate: string) => boolean`
- **说明**: True when `candidate` stays equal to or inside `root` (no parent traversal or cross-root jump).

### listPackSourcePaths

- **类型**: `function`
- **签名**: `(roots: readonly string[], opts?: Pick<ScanOptions, "ignorePath">) => Promise<readonly string[]>`
- **说明**: Enumerate declaration membership without loading or evaluating authored modules.

### MetaInventoryDocument

- **类型**: `interface`
- **签名**: `interface MetaInventoryDocument { kind; name?; importer; source?; importSettings; paramSchema?; subAssets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'external-asset-package'` |
| `name` | 否 | `string` |
| `importer` | 是 | `string` |
| `source` | 否 | `string` |
| `importSettings` | 是 | `Readonly<Record<string, unknown>>` |
| `paramSchema` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `subAssets` | 是 | `readonly ImportSubAsset[]` |

### PackInstanceResolution

- **类型**: `interface`
- **签名**: `interface PackInstanceResolution { sourceRevision; root }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceRevision` | 是 | `string` |
| `root` | 是 | `ScriptablePackSourceDeclaration` |

### readAuthorJson

- **类型**: `function`
- **签名**: `(path: string, code: MalformedFileCode, snapshot?: Pick<ScriptablePackSourceSnapshot, "readText">) => Promise<ScanResult<{ readonly raw: string; readonly parsed: unknown; }, PackError>>`

### scan

- **类型**: `function`
- **签名**: `(roots: readonly string[], opts?: ScanOptions) => Promise<ScanResult<string[], PackError>>`
- **说明**: Scan one complete Pack inventory while preserving the public path-only API.

### scanInventory

- **类型**: `function`
- **签名**: `(roots: readonly string[], opts?: ScanOptions) => Promise<ScanResult<ScanInventory, PackError>>`
- **说明**: Return the validated source inventory without interpreting producer output kinds.

### ScanInventory

- **类型**: `interface`
- **签名**: `interface ScanInventory { paths; inventory; declarations; instances }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `paths` | 是 | `readonly string[]` |
| `inventory` | 是 | `readonly InventoryDeclaration[]` |
| `declarations` | 是 | `ReadonlyMap<string, ScanSourceDeclaration>` |
| `instances` | 是 | `ReadonlyMap<string, PackInstanceResolution>` |

### SCANNER_BLACKLIST

- **类型**: `const`
- **签名**: `ReadonlySet<string>`

### ScanOptions

- **类型**: `interface`
- **签名**: `interface ScanOptions { ignorePath?; scriptablePack?; onSourceFailure? }`
- **说明**: Host-owned source paths that should not enter the Pack catalog.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ignorePath` | 否 | `(path: string) => boolean` |
| `scriptablePack` | 否 | `ScriptablePackScanOptions` |
| `onSourceFailure` | 否 | `(sourcePath: string, error: PackError) => void` |

### ScanResult

- **类型**: `type`
- **签名**: `type ScanResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E }`

### ScanSourceDeclaration

- **类型**: `type`
- **签名**: `type ScanSourceDeclaration = | { readonly format: 'meta.json'; readonly sourcePath: string; readonly sourceRevision: string; readonly value: MetaInventoryDocument; } | { readonly format: 'pack.json';…`

### ScriptablePackInventoryDeclaration

- **类型**: `interface`
- **签名**: `interface ScriptablePackInventoryDeclaration { sourcePath; sourceRevision; meta; definition; sourceClosure }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `sourceRevision` | 是 | `string` |
| `meta` | 是 | `ScriptablePackSourceMeta` |
| `definition` | 是 | `Readonly<AnyScriptablePackDefinition>` |
| `sourceClosure` | 是 | `readonly ScriptablePackSourceClosureEntry[]` |

### ScriptablePackScanOptions

- **类型**: `interface`
- **签名**: `interface ScriptablePackScanOptions {  }`
- **说明**: One bounded executor policy shared by ScriptablePack inventory and production.

### ScriptablePackSourceDeclaration

- **类型**: `type`
- **签名**: `type ScriptablePackSourceDeclaration = Extract< ScanSourceDeclaration, { readonly format: 'pack.ts' } >`

### STANDARD_SCRIPTABLE_PACK_SCAN_OPTIONS

- **类型**: `const`
- **签名**: `Readonly<{ timeoutMs: 120000; readonly buildTimeoutMs: number; }>`
- **说明**: Stable default policy shared by inventory and production owners.

### toPosixRelative

- **类型**: `function`
- **签名**: `(root: string, candidate: string) => string`
- **说明**: Normalize a relative path from `root` to `candidate` with forward slashes.
