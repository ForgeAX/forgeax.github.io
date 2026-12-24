# @forgeax/engine/pack/runtime

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 64 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/runtime';
```

## 导出符号

### ANIMATION_CLIP_SAMPLES_ARTIFACT

- **类型**: `const`
- **签名**: `"animation-clip/samples.bin"`
- **说明**: Artifact key holding every numeric sampler array of one animation clip.

### AnimationClipSampleWindow

- **类型**: `interface`
- **签名**: `interface AnimationClipSampleWindow { offset; count }`
- **说明**: Element window into the clip's little-endian f32 samples artifact.

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `count` | 是 | `number` |

### bindRuntimePackScope

- **类型**: `function`
- **签名**: `(value: unknown, scopeId: string, generation: number, admit?: (pack: unknown) => boolean) => unknown`
- **说明**: Rehydrate a DDC Pack payload after optional admission of the decoded contents.

### canonicalJsonValue

- **类型**: `function`
- **签名**: `(value: unknown) => unknown`
- **说明**: Normalize values for deterministic JSON hashing (byte arrays, sorted keys, no undefined).

### CatalogNavigationRow

- **类型**: `type`
- **签名**: `type CatalogNavigationRow = Omit<CatalogEntry, 'sourcePath'> & { readonly sourcePath?: string; }`
- **说明**: Inline assets can lack a source path.

### compareCanonicalStrings

- **类型**: `function`
- **签名**: `(left: string, right: string) => number`
- **说明**: Locale-independent lexicographic ordering for canonical publication digests.

### copyPackData

- **类型**: `function`
- **签名**: `(value: unknown) => unknown`
- **说明**: Copy lossless data and owned binary views.

### copyPackOutputData

- **类型**: `function`
- **签名**: `<T extends Readonly<Record<string, unknown>>>(output: T, compactOutput: (shape: unknown) => boolean) => T`
- **说明**: Isolate a producer's complete output before encoding.

### createPackageResponse

- **类型**: `function`
- **签名**: `(source: Uint8Array, options?: { readonly status?: number; readonly mediaType?: string; }) => PackageResponse`
- **说明**: Own an immutable response body for retained publications and native file reads.

### createRuntimePackPublication

- **类型**: `function`
- **签名**: `(input: RuntimePackPublicationInput) => RuntimePackPublication`

### createStaticPackProgramHost

- **类型**: `function`
- **签名**: `(entries: readonly { readonly modules: Readonly<Record<string, string>>; readonly entry?: string; readonly load: (entry: string) => Promise<Readonly<Record<string, unknown>>>; readonly taskUrl?: (ent…`
- **说明**: Immutable code-package modules retain ordinary admission and generation semantics.

### decodeAnimationClipSamples

- **类型**: `function`
- **签名**: `(payload: Record<string, unknown>, bytes: Uint8Array) => Result<Record<string, unknown>, string>`
- **说明**: Resolve sample windows into Float32Array views of a verified samples artifact.

### decodeCatalogWire

- **类型**: `function`
- **签名**: `(raw: unknown) => Result<readonly CatalogEntry[], AssetError>`
- **说明**: Restore existing readonly rows before ordinary Catalog validation.

### decodeMaterialProgramWire

- **类型**: `function`
- **签名**: `(value: unknown) => Result<unknown, PackV2Error>`
- **说明**: Restore sharing before ordinary envelope, publication and material integrity validation.

### decodePackBlob

- **类型**: `function`
- **签名**: `(value: unknown) => Uint8Array<ArrayBuffer>`

### decodePackData

- **类型**: `function`
- **签名**: `(input: object) => object`
- **说明**: Decode a plain-object snapshot already captured without invoking accessors.

### decodePackDataRecord

- **类型**: `function`
- **签名**: `(record: Uint8Array, maxBytes: number) => object`

### encodeAnimationClipSamples

- **类型**: `function`
- **签名**: `(payload: Record<string, unknown>) => { readonly payload: Record<string, unknown>; readonly bytes: Uint8Array; } | undefined`
- **说明**: Move numeric sampler arrays into one f32 artifact so the Pack document keeps only channel structure.

### encodeCatalogWire

- **类型**: `function`
- **签名**: `(catalog: RuntimeCatalogSnapshot | readonly CatalogEntry[]) => RuntimeCatalogWire | CompactCatalogWire | readonly CatalogEntry[]`
- **说明**: Transport only: keep every producer field and complete publication tuple.

### encodeMaterialProgramWire

- **类型**: `function`
- **签名**: `(value: unknown) => unknown`
- **说明**: Transport sharing ends at the package boundary; every material keeps its complete record.

### encodePackData

- **类型**: `function`
- **签名**: `<T extends object>(input: T) => T & { binary?: PackBinary; }`
- **说明**: Encode a captured plain-object snapshot.

### encodePackDataRecord

- **类型**: `function`
- **签名**: `(input: object, maxBytes: number) => Uint8Array<ArrayBuffer>`
- **说明**: Store a privately owned Pack data graph with raw binary blocks.

### findPublicationSibling

- **类型**: `function`
- **签名**: `<T extends { readonly guid: string; }>(siblings: readonly T[], guid: string, ordinal: number) => T | undefined`
- **说明**: Verified siblings have unique GUIDs.

### FixedPackExecution

- **类型**: `interface`
- **签名**: `interface FixedPackExecution { programs; tools }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `programs` | 是 | `Readonly<Record<string, PackProgram>>` |
| `tools` | 是 | `Readonly<Record<string, ToolCommandContract>>` |

### FixedPackPublication

- **类型**: `interface`
- **签名**: `interface FixedPackPublication { pack; rows; blobs; executions? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pack` | 是 | `PackV2` |
| `rows` | 是 | `readonly CatalogEntry[]` |
| `blobs` | 是 | `Readonly<Record<string, PackBlob>>` |
| `executions` | 否 | `Readonly<Partial<Record<PluginBuildTarget, FixedPackExecution>>>` |

### fixedPublicationDependencies

- **类型**: `function`
- **签名**: `(publication: AssetPublicationEnvelope) => Map<string, AssetPublicationExternalEvidence | undefined>`
- **说明**: Fixed recipes retain deliverable references, including independent version evidence.

### hasText

- **类型**: `const`
- **签名**: `(value: unknown) => value is string`

### isPlainRecord

- **类型**: `function`
- **签名**: `(value: unknown) => value is Record<string, unknown>`

### isRecord

- **类型**: `function`
- **签名**: `(value: unknown) => value is Record<string, unknown>`

### isSha256Digest

- **类型**: `const`
- **签名**: `(value: unknown) => value is string`

### isStringArray

- **类型**: `const`
- **签名**: `(value: unknown) => value is readonly string[]`

### linkPackProgram

- **类型**: `function`
- **签名**: `(program: PackProgram, baseUrl: string, hostImports?: Readonly<Record<string, PackProgramImport>>) => ResultErr<PackProgramError> | ResultOk<{ entryUrl: string; files: { url: string; source: string; …`
- **说明**: Link a complete closure before making any module visible; cycles retain native ESM semantics.

### loadPackProgram

- **类型**: `function`
- **签名**: `(value: PackProgram, hostImports?: Readonly<Record<string, PackProgramImport>>, host?: PackProgramHost) => Promise<Result<unknown, PackProgramError>>`
- **说明**: Explicit execution; the returned export is validated by its domain owner.

### matchesFixedDependency

- **类型**: `function`
- **签名**: `(evidence: AssetPublicationExternalEvidence | undefined, pin: { readonly digest: string; readonly generation?: number; }) => boolean`

### packArrayKind

- **类型**: `function`
- **签名**: `(value: object) => ArrayKind | undefined`

### packArrayStorage

- **类型**: `function`
- **签名**: `(value: ArrayBufferView) => { buffer: ArrayBuffer; byteOffset: number; byteLength: number; }`

### PackBinary

- **类型**: `interface`
- **签名**: `interface PackBinary { byteOrder; buffers; views }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `byteOrder` | 是 | `'little-endian'` |
| `buffers` | 是 | `readonly string[]` |
| `views` | 是 | `readonly BinaryView[]` |

### PackBlob

- **类型**: `type`
- **签名**: `type PackBlob = Uint8Array<ArrayBuffer> | string | readonly number[]`
- **说明**: In-process bytes stay binary; JSON transport uses base64.

### packBufferLength

- **类型**: `function`
- **签名**: `(buffer: ArrayBuffer) => number`

### PackProgram

- **类型**: `interface`
- **签名**: `interface PackProgram { digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `digest` | 是 | `string` |

### PackProgramError

- **类型**: `type`
- **签名**: `type PackProgramError = { readonly expected: string; readonly hint: string; readonly detail: { readonly module: string; readonly reason: string }; } & { readonly code: | 'pack-program-invalid' | 'pac…`

### PackProgramHost

- **类型**: `interface`
- **签名**: `interface PackProgramHost { publish; publishForTask?; importModule? }`
- **说明**: Host publication keeps native ESM URLs alive for the consuming realm.

| 成员 | 必填 | 类型 |
|---|---|---|
| `publish` | 是 | `(program: PackProgram, imports: Readonly<Record<string, PackProgramImport>>) => Promise<string>` |
| `publishForTask` | 否 | `(program: PackProgram, imports: Readonly<Record<string, PackProgramImport>>) => Promise<string>` |
| `importModule` | 否 | `(url: string) => Promise<Readonly<Record<string, unknown>>>` |

### PackProgramHostFactory

- **类型**: `type`
- **签名**: `type PackProgramHostFactory = ( imports: Readonly<Record<string, PackProgramImport>>, loadImport: (specifier: string) => Promise<Readonly<Record<string, unknown>>>, ) => PackProgramHost`
- **说明**: A realm host borrows the executing Engine's actual module namespaces.

### PackProgramImport

- **类型**: `interface`
- **签名**: `interface PackProgramImport { identity; url }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `url` | 是 | `string` |

### packProgramModuleIdentity

- **类型**: `function`
- **签名**: `(value: PackProgram, hostImports?: Readonly<Record<string, PackProgramImport>>) => Result<string, PackProgramError>`
- **说明**: Native module identity depends on the graph and its bindings, not the selected export.

### PackProgramSource

- **类型**: `interface`
- **签名**: `interface PackProgramSource { entry; export; modules; imports? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entry` | 是 | `string` |
| `export` | 是 | `string` |
| `modules` | 是 | `Readonly<Record<string, string>>` |
| `imports` | 否 | `Readonly<Record<string, string>>` |

### parsePackV2

- **类型**: `function`
- **签名**: `(value: unknown) => Result<PackV2, PackV2Error>`

### preparePackProgram

- **类型**: `function`
- **签名**: `(input: PackProgramSource) => Result<PackProgram, PackProgramError>`
- **说明**: Parse and seal JavaScript without evaluating, transpiling or bundling it.

### preparePackProgramSelections

- **类型**: `function`
- **签名**: `(graph: Pick<PackProgramSource, "modules" | "imports">, selections: Iterable<readonly [key: string, entry: string]>, exportName: string) => ResultErr<PackProgramError> | ResultOk<{ graph: Pick<PackPr…`
- **说明**: Seal one delivery graph for several selected entries without reparsing its modules.

### projectPackageCatalog

- **类型**: `function`
- **签名**: `(entries: readonly PackageCatalogInput[], packageUrl: string) => PackIndexEntry[]`
- **说明**: Project self-contained Pack rows into the same Catalog contract as producer output.

### readCatalogNavigationRow

- **类型**: `function`
- **签名**: `(raw: unknown) => Result<CatalogNavigationRow, AssetError>`
- **说明**: Keep locator metadata in the Pack and preserve legacy inline navigation rows.

### RuntimePackAssetInput

- **类型**: `interface`
- **签名**: `interface RuntimePackAssetInput { refs?; artifacts? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `refs` | 否 | `readonly string[]` |
| `artifacts` | 否 | `Readonly<Record<string, unknown>>` |

### RuntimePackEnvelope

- **类型**: `interface`
- **签名**: `interface RuntimePackEnvelope { schemaVersion; kind; scopeId; generation; digest; outputSetDigest; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'2.0.0'` |
| `kind` | 是 | `'internal-text-package'` |
| `scopeId` | 是 | `string` |
| `generation` | 是 | `number` |
| `digest` | 是 | `string` |
| `outputSetDigest` | 是 | `string` |
| `assets` | 是 | `readonly RuntimePackAsset[]` |

### RuntimePackInput

- **类型**: `interface`
- **签名**: `interface RuntimePackInput { assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `assets` | 是 | `readonly RuntimePackAssetInput[]` |

### RuntimePackPublication

- **类型**: `interface`
- **签名**: `interface RuntimePackPublication { pack; publication }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pack` | 是 | `RuntimePackEnvelope` |
| `publication` | 是 | `AssetPublicationEnvelope` |

### RuntimePackPublicationInput

- **类型**: `interface`
- **签名**: `interface RuntimePackPublicationInput { pack; scopeId; sourcePath; sourceRevision; packageUrl; inputFingerprint?; digest?; generation?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pack` | 是 | `RuntimePackInput` |
| `scopeId` | 是 | `string` |
| `sourcePath` | 是 | `string` |
| `sourceRevision` | 是 | `string` |
| `packageUrl` | 是 | `string` |
| `inputFingerprint` | 否 | `string` |
| `digest` | 否 | `string` |
| `generation` | 否 | `number` |
| `outputs` | 否 | `readonly AssetPublicationOutput[]` |
| `sourceKeys` | 否 | `ReadonlyMap<string, string>` |
| `externalEvidence` | 否 | `readonly AssetPublicationExternalEvidence[]` |

### stripRuntimePackLifecycle

- **类型**: `function`
- **签名**: `(value: unknown) => unknown`
- **说明**: Return the immutable Pack content used by DDC identity.

### validateArtifactPath

- **类型**: `function`
- **签名**: `(locator: string, context: ArtifactPathContext) => Result<string, AssetArtifactError>`

### validateFixedPackPublication

- **类型**: `function`
- **签名**: `(input: FixedPackPublication, selected?: CatalogEntry) => Result<FixedPackPublication, PackV2Error | PackProgramError>`
- **说明**: Shared capture/replay validation.

### validateMeta

- **类型**: `const`
- **签名**: `ValidateFunction`

### validatePackBlob

- **类型**: `function`
- **签名**: `(value: unknown) => asserts value is PackBlob`
- **说明**: Validate without allocating a decoded buffer or enumerating properties per byte.

### validatePackV2

- **类型**: `function`
- **签名**: `(value: unknown) => value is PackV2`

### validatePluginAsset

- **类型**: `function`
- **签名**: `(value: unknown) => Result<PluginAsset, PluginSourceError>`

### verifyPackProgram

- **类型**: `function`
- **签名**: `(value: PackProgram) => Result<PackProgram, PackProgramError>`
