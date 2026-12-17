# @forgeax/engine/pack/scanner

> ForgeAX Engine 0.7.1 · Tier: `game` · 23 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/scanner';
```

## Exports

### declarationPackageId

- **Kind**: `function`
- **Signature**: `(declaration: ScanSourceDeclaration | undefined) => string | undefined`
- **Summary**: Canonical package-id text of any declaration; parsed v3 sources carry `PackageId` bytes.

### declaredPackAssets

- **Kind**: `function`
- **Signature**: `(document: ParsedPackJson) => readonly DirectPackAssetProjection[]`
- **Summary**: Asset rows a pack.json document declares itself.

### declaredRuntimePackGuids

- **Kind**: `function`
- **Signature**: `(declarations: Iterable<ScanSourceDeclaration>) => readonly string[]`

### declaredSourceGuids

- **Kind**: `function`
- **Signature**: `(declaration: ScanSourceDeclaration) => readonly string[]`
- **Summary**: Asset GUIDs a source declaration declares before any build.

### enumeratePackSourcePaths

- **Kind**: `function`
- **Signature**: `(roots: readonly string[], options?: Pick<ScanOptions, "ignorePath"> & { readonly sourceLimit?: number; readonly skipUnreadable?: boolean; }) => Promise<{ paths: string[]; hasMore: boolean; }>`

### InventoryDeclaration

- **Kind**: `interface`
- **Signature**: `interface InventoryDeclaration { sourceRevision }`

| Member | Required | Type |
|---|---|---|
| `sourceRevision` | yes | `string` |

### isPathWithin

- **Kind**: `function`
- **Signature**: `(root: string, candidate: string) => boolean`
- **Summary**: True when `candidate` stays equal to or inside `root` (no parent traversal or cross-root jump).

### listPackSourcePaths

- **Kind**: `function`
- **Signature**: `(roots: readonly string[], opts?: Pick<ScanOptions, "ignorePath">) => Promise<readonly string[]>`
- **Summary**: Enumerate declaration membership without loading or evaluating authored modules.

### MetaInventoryDocument

- **Kind**: `interface`
- **Signature**: `interface MetaInventoryDocument { kind; name?; importer; source?; importSettings; paramSchema?; subAssets }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'external-asset-package'` |
| `name` | no | `string` |
| `importer` | yes | `string` |
| `source` | no | `string` |
| `importSettings` | yes | `Readonly<Record<string, unknown>>` |
| `paramSchema` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `subAssets` | yes | `readonly ImportSubAsset[]` |

### PackInstanceResolution

- **Kind**: `interface`
- **Signature**: `interface PackInstanceResolution { sourceRevision; root }`

| Member | Required | Type |
|---|---|---|
| `sourceRevision` | yes | `string` |
| `root` | yes | `ScriptablePackSourceDeclaration` |

### readAuthorJson

- **Kind**: `function`
- **Signature**: `(path: string, code: MalformedFileCode, snapshot?: Pick<ScriptablePackSourceSnapshot, "readText">) => Promise<ScanResult<{ readonly raw: string; readonly parsed: unknown; }, PackError>>`

### scan

- **Kind**: `function`
- **Signature**: `(roots: readonly string[], opts?: ScanOptions) => Promise<ScanResult<string[], PackError>>`
- **Summary**: Scan one complete Pack inventory while preserving the public path-only API.

### scanInventory

- **Kind**: `function`
- **Signature**: `(roots: readonly string[], opts?: ScanOptions) => Promise<ScanResult<ScanInventory, PackError>>`
- **Summary**: Return the validated source inventory without interpreting producer output kinds.

### ScanInventory

- **Kind**: `interface`
- **Signature**: `interface ScanInventory { paths; inventory; declarations; instances }`

| Member | Required | Type |
|---|---|---|
| `paths` | yes | `readonly string[]` |
| `inventory` | yes | `readonly InventoryDeclaration[]` |
| `declarations` | yes | `ReadonlyMap<string, ScanSourceDeclaration>` |
| `instances` | yes | `ReadonlyMap<string, PackInstanceResolution>` |

### SCANNER_BLACKLIST

- **Kind**: `const`
- **Signature**: `ReadonlySet<string>`

### ScanOptions

- **Kind**: `interface`
- **Signature**: `interface ScanOptions { ignorePath?; scriptablePack?; onSourceFailure? }`
- **Summary**: Host-owned source paths that should not enter the Pack catalog.

| Member | Required | Type |
|---|---|---|
| `ignorePath` | no | `(path: string) => boolean` |
| `scriptablePack` | no | `ScriptablePackScanOptions` |
| `onSourceFailure` | no | `(sourcePath: string, error: PackError) => void` |

### ScanResult

- **Kind**: `type`
- **Signature**: `type ScanResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E }`

### ScanSourceDeclaration

- **Kind**: `type`
- **Signature**: `type ScanSourceDeclaration = | { readonly format: 'meta.json'; readonly sourcePath: string; readonly sourceRevision: string; readonly value: MetaInventoryDocument; } | { readonly format: 'pack.json';…`

### ScriptablePackInventoryDeclaration

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackInventoryDeclaration { sourcePath; sourceRevision; meta; definition; sourceClosure }`

| Member | Required | Type |
|---|---|---|
| `sourcePath` | yes | `string` |
| `sourceRevision` | yes | `string` |
| `meta` | yes | `ScriptablePackSourceMeta` |
| `definition` | yes | `Readonly<AnyScriptablePackDefinition>` |
| `sourceClosure` | yes | `readonly ScriptablePackSourceClosureEntry[]` |

### ScriptablePackScanOptions

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackScanOptions {  }`
- **Summary**: One bounded executor policy shared by ScriptablePack inventory and production.

### ScriptablePackSourceDeclaration

- **Kind**: `type`
- **Signature**: `type ScriptablePackSourceDeclaration = Extract< ScanSourceDeclaration, { readonly format: 'pack.ts' } >`

### STANDARD_SCRIPTABLE_PACK_SCAN_OPTIONS

- **Kind**: `const`
- **Signature**: `Readonly<{ timeoutMs: 120000; readonly buildTimeoutMs: number; }>`
- **Summary**: Stable default policy shared by inventory and production owners.

### toPosixRelative

- **Kind**: `function`
- **Signature**: `(root: string, candidate: string) => string`
- **Summary**: Normalize a relative path from `root` to `candidate` with forward slashes.
