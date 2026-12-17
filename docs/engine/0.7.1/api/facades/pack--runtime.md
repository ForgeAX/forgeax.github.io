# @forgeax/engine/pack/runtime

> ForgeAX Engine 0.7.1 · Tier: `game` · 64 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/runtime';
```

## Exports

### ANIMATION_CLIP_SAMPLES_ARTIFACT

- **Kind**: `const`
- **Signature**: `"animation-clip/samples.bin"`
- **Summary**: Artifact key holding every numeric sampler array of one animation clip.

### AnimationClipSampleWindow

- **Kind**: `interface`
- **Signature**: `interface AnimationClipSampleWindow { offset; count }`
- **Summary**: Element window into the clip's little-endian f32 samples artifact.

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `count` | yes | `number` |

### bindRuntimePackScope

- **Kind**: `function`
- **Signature**: `(value: unknown, scopeId: string, generation: number, admit?: (pack: unknown) => boolean) => unknown`
- **Summary**: Rehydrate a DDC Pack payload after optional admission of the decoded contents.

### canonicalJsonValue

- **Kind**: `function`
- **Signature**: `(value: unknown) => unknown`
- **Summary**: Normalize values for deterministic JSON hashing (byte arrays, sorted keys, no undefined).

### CatalogNavigationRow

- **Kind**: `type`
- **Signature**: `type CatalogNavigationRow = Omit<CatalogEntry, 'sourcePath'> & { readonly sourcePath?: string; }`
- **Summary**: Inline assets can lack a source path.

### compareCanonicalStrings

- **Kind**: `function`
- **Signature**: `(left: string, right: string) => number`
- **Summary**: Locale-independent lexicographic ordering for canonical publication digests.

### copyPackData

- **Kind**: `function`
- **Signature**: `(value: unknown) => unknown`
- **Summary**: Copy lossless data and owned binary views.

### copyPackOutputData

- **Kind**: `function`
- **Signature**: `<T extends Readonly<Record<string, unknown>>>(output: T, compactOutput: (shape: unknown) => boolean) => T`
- **Summary**: Isolate a producer's complete output before encoding.

### createPackageResponse

- **Kind**: `function`
- **Signature**: `(source: Uint8Array, options?: { readonly status?: number; readonly mediaType?: string; }) => PackageResponse`
- **Summary**: Own an immutable response body for retained publications and native file reads.

### createRuntimePackPublication

- **Kind**: `function`
- **Signature**: `(input: RuntimePackPublicationInput) => RuntimePackPublication`

### createStaticPackProgramHost

- **Kind**: `function`
- **Signature**: `(entries: readonly { readonly modules: Readonly<Record<string, string>>; readonly entry?: string; readonly load: (entry: string) => Promise<Readonly<Record<string, unknown>>>; readonly taskUrl?: (ent…`
- **Summary**: Immutable code-package modules retain ordinary admission and generation semantics.

### decodeAnimationClipSamples

- **Kind**: `function`
- **Signature**: `(payload: Record<string, unknown>, bytes: Uint8Array) => Result<Record<string, unknown>, string>`
- **Summary**: Resolve sample windows into Float32Array views of a verified samples artifact.

### decodeCatalogWire

- **Kind**: `function`
- **Signature**: `(raw: unknown) => Result<readonly CatalogEntry[], AssetError>`
- **Summary**: Restore existing readonly rows before ordinary Catalog validation.

### decodeMaterialProgramWire

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<unknown, PackV2Error>`
- **Summary**: Restore sharing before ordinary envelope, publication and material integrity validation.

### decodePackBlob

- **Kind**: `function`
- **Signature**: `(value: unknown) => Uint8Array<ArrayBuffer>`

### decodePackData

- **Kind**: `function`
- **Signature**: `(input: object) => object`
- **Summary**: Decode a plain-object snapshot already captured without invoking accessors.

### decodePackDataRecord

- **Kind**: `function`
- **Signature**: `(record: Uint8Array, maxBytes: number) => object`

### encodeAnimationClipSamples

- **Kind**: `function`
- **Signature**: `(payload: Record<string, unknown>) => { readonly payload: Record<string, unknown>; readonly bytes: Uint8Array; } | undefined`
- **Summary**: Move numeric sampler arrays into one f32 artifact so the Pack document keeps only channel structure.

### encodeCatalogWire

- **Kind**: `function`
- **Signature**: `(catalog: RuntimeCatalogSnapshot | readonly CatalogEntry[]) => RuntimeCatalogWire | CompactCatalogWire | readonly CatalogEntry[]`
- **Summary**: Transport only: keep every producer field and complete publication tuple.

### encodeMaterialProgramWire

- **Kind**: `function`
- **Signature**: `(value: unknown) => unknown`
- **Summary**: Transport sharing ends at the package boundary; every material keeps its complete record.

### encodePackData

- **Kind**: `function`
- **Signature**: `<T extends object>(input: T) => T & { binary?: PackBinary; }`
- **Summary**: Encode a captured plain-object snapshot.

### encodePackDataRecord

- **Kind**: `function`
- **Signature**: `(input: object, maxBytes: number) => Uint8Array<ArrayBuffer>`
- **Summary**: Store a privately owned Pack data graph with raw binary blocks.

### findPublicationSibling

- **Kind**: `function`
- **Signature**: `<T extends { readonly guid: string; }>(siblings: readonly T[], guid: string, ordinal: number) => T | undefined`
- **Summary**: Verified siblings have unique GUIDs.

### FixedPackExecution

- **Kind**: `interface`
- **Signature**: `interface FixedPackExecution { programs; tools }`

| Member | Required | Type |
|---|---|---|
| `programs` | yes | `Readonly<Record<string, PackProgram>>` |
| `tools` | yes | `Readonly<Record<string, ToolCommandContract>>` |

### FixedPackPublication

- **Kind**: `interface`
- **Signature**: `interface FixedPackPublication { pack; rows; blobs; executions? }`

| Member | Required | Type |
|---|---|---|
| `pack` | yes | `PackV2` |
| `rows` | yes | `readonly CatalogEntry[]` |
| `blobs` | yes | `Readonly<Record<string, PackBlob>>` |
| `executions` | no | `Readonly<Partial<Record<PluginBuildTarget, FixedPackExecution>>>` |

### fixedPublicationDependencies

- **Kind**: `function`
- **Signature**: `(publication: AssetPublicationEnvelope) => Map<string, AssetPublicationExternalEvidence | undefined>`
- **Summary**: Fixed recipes retain deliverable references, including independent version evidence.

### hasText

- **Kind**: `const`
- **Signature**: `(value: unknown) => value is string`

### isPlainRecord

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is Record<string, unknown>`

### isRecord

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is Record<string, unknown>`

### isSha256Digest

- **Kind**: `const`
- **Signature**: `(value: unknown) => value is string`

### isStringArray

- **Kind**: `const`
- **Signature**: `(value: unknown) => value is readonly string[]`

### linkPackProgram

- **Kind**: `function`
- **Signature**: `(program: PackProgram, baseUrl: string, hostImports?: Readonly<Record<string, PackProgramImport>>) => ResultErr<PackProgramError> | ResultOk<{ entryUrl: string; files: { url: string; source: string; …`
- **Summary**: Link a complete closure before making any module visible; cycles retain native ESM semantics.

### loadPackProgram

- **Kind**: `function`
- **Signature**: `(value: PackProgram, hostImports?: Readonly<Record<string, PackProgramImport>>, host?: PackProgramHost) => Promise<Result<unknown, PackProgramError>>`
- **Summary**: Explicit execution; the returned export is validated by its domain owner.

### matchesFixedDependency

- **Kind**: `function`
- **Signature**: `(evidence: AssetPublicationExternalEvidence | undefined, pin: { readonly digest: string; readonly generation?: number; }) => boolean`

### packArrayKind

- **Kind**: `function`
- **Signature**: `(value: object) => ArrayKind | undefined`

### packArrayStorage

- **Kind**: `function`
- **Signature**: `(value: ArrayBufferView) => { buffer: ArrayBuffer; byteOffset: number; byteLength: number; }`

### PackBinary

- **Kind**: `interface`
- **Signature**: `interface PackBinary { byteOrder; buffers; views }`

| Member | Required | Type |
|---|---|---|
| `byteOrder` | yes | `'little-endian'` |
| `buffers` | yes | `readonly string[]` |
| `views` | yes | `readonly BinaryView[]` |

### PackBlob

- **Kind**: `type`
- **Signature**: `type PackBlob = Uint8Array<ArrayBuffer> | string | readonly number[]`
- **Summary**: In-process bytes stay binary; JSON transport uses base64.

### packBufferLength

- **Kind**: `function`
- **Signature**: `(buffer: ArrayBuffer) => number`

### PackProgram

- **Kind**: `interface`
- **Signature**: `interface PackProgram { digest }`

| Member | Required | Type |
|---|---|---|
| `digest` | yes | `string` |

### PackProgramError

- **Kind**: `type`
- **Signature**: `type PackProgramError = { readonly expected: string; readonly hint: string; readonly detail: { readonly module: string; readonly reason: string }; } & { readonly code: | 'pack-program-invalid' | 'pac…`

### PackProgramHost

- **Kind**: `interface`
- **Signature**: `interface PackProgramHost { publish; publishForTask?; importModule? }`
- **Summary**: Host publication keeps native ESM URLs alive for the consuming realm.

| Member | Required | Type |
|---|---|---|
| `publish` | yes | `(program: PackProgram, imports: Readonly<Record<string, PackProgramImport>>) => Promise<string>` |
| `publishForTask` | no | `(program: PackProgram, imports: Readonly<Record<string, PackProgramImport>>) => Promise<string>` |
| `importModule` | no | `(url: string) => Promise<Readonly<Record<string, unknown>>>` |

### PackProgramHostFactory

- **Kind**: `type`
- **Signature**: `type PackProgramHostFactory = ( imports: Readonly<Record<string, PackProgramImport>>, loadImport: (specifier: string) => Promise<Readonly<Record<string, unknown>>>, ) => PackProgramHost`
- **Summary**: A realm host borrows the executing Engine's actual module namespaces.

### PackProgramImport

- **Kind**: `interface`
- **Signature**: `interface PackProgramImport { identity; url }`

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `url` | yes | `string` |

### packProgramModuleIdentity

- **Kind**: `function`
- **Signature**: `(value: PackProgram, hostImports?: Readonly<Record<string, PackProgramImport>>) => Result<string, PackProgramError>`
- **Summary**: Native module identity depends on the graph and its bindings, not the selected export.

### PackProgramSource

- **Kind**: `interface`
- **Signature**: `interface PackProgramSource { entry; export; modules; imports? }`

| Member | Required | Type |
|---|---|---|
| `entry` | yes | `string` |
| `export` | yes | `string` |
| `modules` | yes | `Readonly<Record<string, string>>` |
| `imports` | no | `Readonly<Record<string, string>>` |

### parsePackV2

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<PackV2, PackV2Error>`

### preparePackProgram

- **Kind**: `function`
- **Signature**: `(input: PackProgramSource) => Result<PackProgram, PackProgramError>`
- **Summary**: Parse and seal JavaScript without evaluating, transpiling or bundling it.

### preparePackProgramSelections

- **Kind**: `function`
- **Signature**: `(graph: Pick<PackProgramSource, "modules" | "imports">, selections: Iterable<readonly [key: string, entry: string]>, exportName: string) => ResultErr<PackProgramError> | ResultOk<{ graph: Pick<PackPr…`
- **Summary**: Seal one delivery graph for several selected entries without reparsing its modules.

### projectPackageCatalog

- **Kind**: `function`
- **Signature**: `(entries: readonly PackageCatalogInput[], packageUrl: string) => PackIndexEntry[]`
- **Summary**: Project self-contained Pack rows into the same Catalog contract as producer output.

### readCatalogNavigationRow

- **Kind**: `function`
- **Signature**: `(raw: unknown) => Result<CatalogNavigationRow, AssetError>`
- **Summary**: Keep locator metadata in the Pack and preserve legacy inline navigation rows.

### RuntimePackAssetInput

- **Kind**: `interface`
- **Signature**: `interface RuntimePackAssetInput { refs?; artifacts? }`

| Member | Required | Type |
|---|---|---|
| `refs` | no | `readonly string[]` |
| `artifacts` | no | `Readonly<Record<string, unknown>>` |

### RuntimePackEnvelope

- **Kind**: `interface`
- **Signature**: `interface RuntimePackEnvelope { schemaVersion; kind; scopeId; generation; digest; outputSetDigest; assets }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'2.0.0'` |
| `kind` | yes | `'internal-text-package'` |
| `scopeId` | yes | `string` |
| `generation` | yes | `number` |
| `digest` | yes | `string` |
| `outputSetDigest` | yes | `string` |
| `assets` | yes | `readonly RuntimePackAsset[]` |

### RuntimePackInput

- **Kind**: `interface`
- **Signature**: `interface RuntimePackInput { assets }`

| Member | Required | Type |
|---|---|---|
| `assets` | yes | `readonly RuntimePackAssetInput[]` |

### RuntimePackPublication

- **Kind**: `interface`
- **Signature**: `interface RuntimePackPublication { pack; publication }`

| Member | Required | Type |
|---|---|---|
| `pack` | yes | `RuntimePackEnvelope` |
| `publication` | yes | `AssetPublicationEnvelope` |

### RuntimePackPublicationInput

- **Kind**: `interface`
- **Signature**: `interface RuntimePackPublicationInput { pack; scopeId; sourcePath; sourceRevision; packageUrl; inputFingerprint?; digest?; generation?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `pack` | yes | `RuntimePackInput` |
| `scopeId` | yes | `string` |
| `sourcePath` | yes | `string` |
| `sourceRevision` | yes | `string` |
| `packageUrl` | yes | `string` |
| `inputFingerprint` | no | `string` |
| `digest` | no | `string` |
| `generation` | no | `number` |
| `outputs` | no | `readonly AssetPublicationOutput[]` |
| `sourceKeys` | no | `ReadonlyMap<string, string>` |
| `externalEvidence` | no | `readonly AssetPublicationExternalEvidence[]` |

### stripRuntimePackLifecycle

- **Kind**: `function`
- **Signature**: `(value: unknown) => unknown`
- **Summary**: Return the immutable Pack content used by DDC identity.

### validateArtifactPath

- **Kind**: `function`
- **Signature**: `(locator: string, context: ArtifactPathContext) => Result<string, AssetArtifactError>`

### validateFixedPackPublication

- **Kind**: `function`
- **Signature**: `(input: FixedPackPublication, selected?: CatalogEntry) => Result<FixedPackPublication, PackV2Error | PackProgramError>`
- **Summary**: Shared capture/replay validation.

### validateMeta

- **Kind**: `const`
- **Signature**: `ValidateFunction`

### validatePackBlob

- **Kind**: `function`
- **Signature**: `(value: unknown) => asserts value is PackBlob`
- **Summary**: Validate without allocating a decoded buffer or enumerating properties per byte.

### validatePackV2

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is PackV2`

### validatePluginAsset

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<PluginAsset, PluginSourceError>`

### verifyPackProgram

- **Kind**: `function`
- **Signature**: `(value: PackProgram) => Result<PackProgram, PackProgramError>`
