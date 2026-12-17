# @forgeax/engine/pack/build

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 225 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/build';
```

## 导出符号

### AnimationClip

- **类型**: `interface`
- **签名**: `interface AnimationClip { kind; duration; channels; events? }`
- **说明**: Animation clip asset POD shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'animation-clip'` |
| `duration` | 是 | `number` |
| `channels` | 是 | `readonly AnimationChannel[]` |
| `events` | 否 | `readonly AnimationTimelineKey[]` |

### AnimationGraph

- **类型**: `interface`
- **签名**: `interface AnimationGraph { kind; nodes; root }`
- **说明**: AnimationGraph asset POD — a Clip/Blend/Add DAG with per-node static weights.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'animation-graph'` |
| `nodes` | 是 | `readonly AnimationGraphNode[]` |
| `root` | 是 | `number` |

### AnyScriptablePackDefinition

- **类型**: `type`
- **签名**: `type AnyScriptablePackDefinition = | ScriptablePackDefinition<PackParameterList> | ScriptablePackDefinition<undefined>`
- **说明**: Union used only at orchestration boundaries that accept either source form.

### ArtifactPathContext

- **类型**: `interface`
- **签名**: `interface ArtifactPathContext { packageRoot; guid; artifactKey }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageRoot` | 是 | `string` |
| `guid` | 是 | `string` |
| `artifactKey` | 是 | `string` |

### assertAuthorPackUnchanged

- **类型**: `function`
- **签名**: `(closure: AuthorPackClosure) => Promise<void>`

### assertPackSourceRevision

- **类型**: `function`
- **签名**: `(path: string, expected: string) => Promise<void>`

### Asset

- **类型**: `type`
- **签名**: `type Asset = | PluginAsset | MeshAsset | TextureAsset | GpuTextureAsset | TextureGeneratorAsset | EquirectAsset | SamplerAsset | MaterialAsset | SceneAsset | SkeletonAsset | ClothAsset | SoftBodyAsse…`
- **说明**: Asset discriminated union - 13 variants keyed on `.kind`.

### AssetCliContext

- **类型**: `interface`
- **签名**: `interface AssetCliContext { stdoutWrite; stderrWrite }`
- **说明**: Output boundary shared by asset discovery and built-in source producers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `stdoutWrite` | 是 | `(line: string) => void` |
| `stderrWrite` | 是 | `(line: string) => void` |

### AssetCliError

- **类型**: `interface`
- **签名**: `interface AssetCliError { code; expected; hint; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `unknown` |

### AssetGuid

- **类型**: `const`
- **签名**: `{ readonly parse: (dashForm: string) => GuidResult<AssetGuid, PackError>; readonly format: (guid: AssetGuid) => string; readonly equals: (a: AssetGuid, b: AssetGuid) => boolean; readonly random: () =…`
- **说明**: Asset byte identity is declared by the realm-neutral Types contract.

### AssetReader

- **类型**: `interface`
- **签名**: `interface AssetReader { readByGuid }`
- **说明**: AssetReader is intentionally a small, realm-neutral source boundary.

| 成员 | 必填 | 类型 |
|---|---|---|
| `readByGuid` | 是 | `(guid: AssetGuidBrand) => Promise<Result<TAsset, ScriptablePackReadError>>` |

### AudioClipAsset

- **类型**: `type`
- **签名**: `type AudioClipAsset = { readonly kind: 'audio'; readonly sourceKey: string; readonly mediaType: `audio/${string}`; } & ( | { readonly bytes: Uint8Array; readonly stream?: never } | { readonly bytes?:…`

### authorFileDigest

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => string`

### AuthorPackClosure

- **类型**: `interface`
- **签名**: `interface AuthorPackClosure { root; sourcePath; files; declarations; dependencies; identities; manifestRevision }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `string` |
| `sourcePath` | 是 | `string` |
| `files` | 是 | `readonly AuthorPackFile[]` |
| `declarations` | 是 | `readonly ScanSourceDeclaration[]` |
| `dependencies` | 是 | `Readonly<Record<string, string>>` |
| `identities` | 是 | `ReadonlyMap< string, { readonly packageId?: string; readonly sourceKey?: string } >` |
| `manifestRevision` | 是 | `string` |

### AuthorPackFile

- **类型**: `interface`
- **签名**: `interface AuthorPackFile { path; bytes; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |
| `digest` | 是 | `string` |

### bindRuntimePackPublication

- **类型**: `function`
- **签名**: `(pack: RuntimePackInput, scopeId: string, publication: AssetPublicationEnvelope) => RuntimePackEnvelope`
- **说明**: Bind transport bytes to the scope using the already-prepared publication.

### bindRuntimePackScope

- **类型**: `function`
- **签名**: `(value: unknown, scopeId: string, generation: number, admit?: (pack: unknown) => boolean) => unknown`
- **说明**: Rehydrate a DDC Pack payload after optional admission of the decoded contents.

### buildCatalogProjection

- **类型**: `function`
- **签名**: `(roots: readonly string[], options: CatalogBuildProjectionOptions) => Promise<CatalogBuildResult>`

### calculateCatalogDelta

- **类型**: `function`
- **签名**: `(previous: readonly PackIndexEntry[], next: readonly PackIndexEntry[], revision?: CatalogRevisionWindow) => CatalogDelta | undefined`
- **说明**: Derives one neutral delta from consecutive complete catalog projections.

### CatalogAuthority

- **类型**: `type`
- **签名**: `type CatalogAuthority = 'authoritative' | 'degraded'`

### CatalogBuildError

- **类型**: `interface`
- **签名**: `interface CatalogBuildError { code; path; message; expected?; actual?; hint?; subjects?; cause? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `CatalogBuildErrorCode` |
| `path` | 是 | `string` |
| `message` | 是 | `string` |
| `expected` | 否 | `string` |
| `actual` | 否 | `string` |
| `hint` | 否 | `string` |
| `subjects` | 否 | `readonly string[]` |
| `cause` | 否 | `PackError` |

### CatalogBuildErrorCode

- **类型**: `type`
- **签名**: `type CatalogBuildErrorCode = | 'catalog-meta-schema-invalid' | 'catalog-scan-failed' | 'catalog-raw-source-unsupported' | 'catalog-scriptable-pack-invalid' | 'catalog-host-kind-conflict'`

### CatalogBuildProjectionOptions

- **类型**: `interface`
- **签名**: `interface CatalogBuildProjectionOptions { base?; scanOptions?; importerPolicy; visibility?; sourceIdentityFor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `base` | 否 | `string` |
| `scanOptions` | 否 | `ScanOptions` |
| `importerPolicy` | 是 | `(importer: string) => CatalogImporterPolicy` |
| `visibility` | 否 | `CatalogProducerVisibility` |
| `sourceIdentityFor` | 否 | `(sourcePath: string) => string` |

### CatalogBuildResult

- **类型**: `interface`
- **签名**: `interface CatalogBuildResult { entries; authority; diagnostics; declarations; sourceDeclarations; packInstances }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entries` | 是 | `readonly PackIndexEntry[]` |
| `authority` | 是 | `CatalogAuthority` |
| `diagnostics` | 是 | `readonly CatalogBuildError[]` |
| `declarations` | 是 | `ReadonlyMap<string, CatalogImportMeta>` |
| `sourceDeclarations` | 是 | `ReadonlyMap<string, ScanSourceDeclaration>` |
| `packInstances` | 是 | `ReadonlyMap<string, PackInstanceResolution>` |

### CatalogImporterPolicy

- **类型**: `interface`
- **签名**: `interface CatalogImporterPolicy { disposition; expected; hint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `disposition` | 是 | `'publish' \| 'exclude' \| 'missing'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |

### CatalogOutputDeclaration

- **类型**: `interface`
- **签名**: `interface CatalogOutputDeclaration {  }`

### CatalogProducerMeta

- **类型**: `interface`
- **签名**: `interface CatalogProducerMeta { schemaVersion; packageId?; provenance?; revision?; diagnostics?; provider?; importer?; sourceOverrides?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `string \| number` |
| `packageId` | 否 | `string` |
| `provenance` | 否 | `ProviderProvenance` |
| `revision` | 否 | `ResourceRevision` |
| `diagnostics` | 否 | `readonly CatalogDiagnostic[]` |
| `provider` | 否 | `string` |
| `importer` | 否 | `string` |
| `sourceOverrides` | 否 | `Readonly<Record<string, Readonly<Record<string, unknown>>>>` |
| `sourceOverrideDescriptors` | 否 | `readonly SourceOverrideDescriptor[]` |

### CatalogProducerVisibility

- **类型**: `type`
- **签名**: `type CatalogProducerVisibility = ( input: Pick<MetaInventoryDocument, 'importer' | 'importSettings' | 'subAssets'>, ) => boolean | Promise<boolean>`

### catalogProjectionFor

- **类型**: `function`
- **签名**: `(subject: CatalogSubject, execution: CookExecution, lifecycle: CatalogLifecycle) => { readonly subject: CatalogSubject; readonly execution: CookExecution; readonly lifecycle: CatalogLifecycle; readon…`

### catalogSourcePathFor

- **类型**: `function`
- **签名**: `(cwd: string, path: string, sourceIdentityFor: CatalogBuildProjectionOptions["sourceIdentityFor"]) => string`
- **说明**: Project one physical source path into the catalog's browser-safe logical locator.

### collectAuthorPackClosure

- **类型**: `function`
- **签名**: `(projectRoot: string, sourcePath: string, assetRoots: readonly string[], options?: Pick<LoadScriptablePackOptions, "packageBinding">) => Promise<AuthorPackClosure>`
- **说明**: Pack identities select asset owners; literal imports and URLs select code and resource bytes.

### collectMaterialCookRefs

- **类型**: `function`
- **签名**: `(material: Partial<MaterialAsset>) => MaterialCookRefs`

### CookedMaterialRecord

- **类型**: `interface`
- **签名**: `interface CookedMaterialRecord { schemaVersion; guid; authored?; materialGuid?; publicationGeneration?; specializationKey?; programs; artifactDigest?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'material-cook/5'` |
| `guid` | 是 | `string` |
| `authored` | 否 | `MaterialAsset` |
| `materialGuid` | 否 | `string` |
| `publicationGeneration` | 否 | `number` |
| `specializationKey` | 否 | `string` |
| `programs` | 是 | `readonly MaterialCookProgram[]` |
| `artifactDigest` | 否 | `string` |
| `sourceClosure` | 否 | `readonly string[]` |
| `parameterContract` | 否 | `MaterialParameterContract` |
| `resolved` | 是 | `{ readonly passes: readonly MaterialPass[]; readonly parameters: readonly MaterialParameter[]; read…` |
| `refs` | 是 | `MaterialCookRefs` |
| `receipt` | 是 | `MaterialCookReceipt` |

### createFileSystemPackAuthoringGateway

- **类型**: `function`
- **签名**: `(options: FileSystemPackAuthoringOptions) => PackAuthoringGatewayPort<PackAuthoringOperationResult>`

### createFileSystemPackAuthoringPort

- **类型**: `function`
- **签名**: `(options: FileSystemPackAuthoringOptions) => PackAuthoringGatewayPort<PackAuthoringOperationResult>`

### createFileSystemPackDrafts

- **类型**: `function`
- **签名**: `<T = unknown>(options: FileSystemPackDraftOptions<T>) => { execute(request: PackDraftRequest): Promise<PackDraftSnapshot | PackDraftUpdate | { closed: string; }>; previewSource(path: string): Promise…`
- **说明**: Project/connection owner retains this manager; disposing it retires only its documents.

### createMaterialArtifactDigest

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => string`

### createPackAuthoringGateway

- **类型**: `function`
- **签名**: `<TResult = unknown>(port: PackAuthoringGatewayPort<TResult>) => PackAuthoringGatewayPort<TResult>`
- **说明**: One idempotent gateway wrapper shared by Editor and CLI adapters.

### createRuntimePackPublication

- **类型**: `function`
- **签名**: `(input: RuntimePackPublicationInput) => RuntimePackPublication`

### currentProjectionFor

- **类型**: `function`
- **签名**: `(subject: CatalogSubject, execution: CookExecution) => { readonly subject: CatalogSubject; readonly execution: CookExecution; readonly lifecycle: CatalogLifecycle; readonly projection: { readonly sub…`

### decodeMeshBinHeader

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, sourceKey?: string) => MeshBinHeaderResult`

### decodeMeshBinMorphs

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, vertexCount: number, masks: unknown) => ReadonlyArray<Record<string, Float32Array>> | undefined`
- **说明**: Decode v5 morph lanes into private arrays; both mesh readers use this wire contract.

### definePack

- **类型**: `function`
- **签名**: `{ (definition: NoParameterPackInput): ScriptablePackDefinition<undefined>; <const TParameters extends NonEmptyParameters>(definition: ScriptablePackDefinitionInput<TParameters>): ScriptablePackDefini…`
- **说明**: Define the only executable authoring shape.

### definePackageId

- **类型**: `function`
- **签名**: `(value: string | PackageId) => PackageId`
- **说明**: Convert a UUID literal into the distinct Pack-level identity brand.

### diffTopology

- **类型**: `function`
- **签名**: `(previous: readonly ImportedOutputDeclaration[], next: readonly ImportedOutputDeclaration[]) => TopologyDiff`
- **说明**: Match importer output declarations without treating sourceIndex or array position as identity.

### DirectPackAssetProjection

- **类型**: `interface`
- **签名**: `interface DirectPackAssetProjection { guid; sourceKey }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `sourceKey` | 是 | `string` |

### DirectPackJson

- **类型**: `interface`
- **签名**: `interface DirectPackJson { schemaVersion; packageId; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'3.0.0'` |
| `packageId` | 是 | `string` |
| `assets` | 是 | `Readonly< Record<string, Omit<DirectPackJsonAsset, 'refs'> & { readonly refs?: readonly string[] }>…` |

### DirectPackJsonAsset

- **类型**: `interface`
- **签名**: `interface DirectPackJsonAsset { kind; payload; refs; name?; artifacts? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `payload` | 是 | `Readonly<Record<string, unknown>>` |
| `refs` | 是 | `readonly string[]` |
| `name` | 否 | `string` |
| `artifacts` | 否 | `Readonly<Record<string, Readonly<Record<string, unknown>>>>` |

### DirectPackProjection

- **类型**: `interface`
- **签名**: `interface DirectPackProjection { packageId; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `string` |
| `assets` | 是 | `readonly DirectPackAssetProjection[]` |

### emitAssetCliError

- **类型**: `function`
- **签名**: `(ctx: AssetCliContext, error: AssetCliError) => number`

### emptyCatalogProjection

- **类型**: `function`
- **签名**: `(diagnostics?: readonly CatalogBuildError[]) => CatalogBuildResult`

### EquirectAsset

- **类型**: `interface`
- **签名**: `interface EquirectAsset { kind; width; height; format; data; colorSpace }`
- **说明**: Equirectangular environment-map asset POD shape -- a single 2D HDR image in latitude-longitude projection (feat-20260630-equirect-kind-internalized-ibl- declarative-skyligh M1, replacing the prior `Cu

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'equirect'` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `GPUTextureFormat` |
| `data` | 是 | `Uint8Array \| Uint8ClampedArray` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |

### FileSystemPackAuthoringOptions

- **类型**: `interface`
- **签名**: `interface FileSystemPackAuthoringOptions { drafts?; gameRoot; transfer?; scanRoots?; inspectCatalogSubjects?; catalog?; rebuild?; inventory? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `drafts` | 否 | `Omit<FileSystemPackDraftOptions<unknown>, 'gameRoot'>` |
| `gameRoot` | 是 | `string` |
| `transfer` | 否 | `( operation: PackAuthoringOperation, ) => Promise<Result<PackAuthoringOperationResult, PackAuthorin…` |
| `scanRoots` | 否 | `readonly string[]` |
| `inspectCatalogSubjects` | 否 | `boolean` |
| `catalog` | 否 | `() => readonly unknown[] \| Promise<readonly unknown[]>` |
| `rebuild` | 否 | `( sourcePath: string, mode: 'rebuild' \| 'cold-cook', ) => Promise<Result<unknown, PackAuthoringErro…` |
| `inventory` | 否 | `( onSourceFailure?: ScanOptions['onSourceFailure'], ) => Promise<ScanResult<ScanInventory, unknown>>` |

### FileSystemPackDraftOptions

- **类型**: `interface`
- **签名**: `interface FileSystemPackDraftOptions { gameRoot; sourceRoots?; owner?; sourceOptions?; saved? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gameRoot` | 是 | `string` |
| `sourceRoots` | 否 | `readonly string[]` |
| `owner` | 否 | `(document: PackDraftDocument) => Omit<PackDraftOwner<T>, 'save'>` |
| `sourceOptions` | 否 | `(sourcePath: string, source: string) => Promise<PackDraftSourceOptions>` |
| `saved` | 否 | `(sourcePath: string, revision: string) => void` |

### FinalizedPackageProduct

- **类型**: `interface`
- **签名**: `interface FinalizedPackageProduct { pack; packageUrl; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pack` | 是 | `PackageDocument` |
| `packageUrl` | 是 | `string` |
| `digest` | 是 | `string` |

### finalizePackageProduct

- **类型**: `function`
- **签名**: `(product: PackageProduct, policy: PackageFinalizePolicy) => Promise<PackageFinalizeResult>`
- **说明**: Finalize a complete producer product without owning producer-specific policy.

### finalizePackageTransportSource

- **类型**: `function`
- **签名**: `(input: PackageTransportSource, policy: PackageFinalizePolicy) => Promise<{ pack: PackageDocument; packageUrl: string; artifacts: { bytes: Uint8Array<ArrayBufferLike>; assetCodec?: AssetCodec | undef…`
- **说明**: Finalize a product-shaped source with the deterministic transport revision.

### FontAsset

- **类型**: `interface`
- **签名**: `interface FontAsset { kind; atlas; sampler; glyphs; common; notdef? }`
- **说明**: Font metrics plus atlas/sampler dependencies.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'font'` |
| `atlas` | 是 | `AssetGuid \| AssetHandle<'texture'>` |
| `sampler` | 是 | `AssetGuid \| AssetHandle<'sampler'>` |
| `glyphs` | 是 | `Record<number, GlyphMetric>` |
| `common` | 是 | `{ readonly lineHeight: number; readonly base: number; readonly distanceRange: number; readonly pxRa…` |
| `notdef` | 否 | `GlyphMetric` |

### InventoryDeclaration

- **类型**: `interface`
- **签名**: `interface InventoryDeclaration { sourceRevision }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceRevision` | 是 | `string` |

### isDynamicImportCall

- **类型**: `function`
- **签名**: `(node: ts.Node) => node is ts.CallExpression`

### isScriptablePackAssetKind

- **类型**: `function`
- **签名**: `(value: string) => value is ScriptablePackAssetKind`

### isValidPackSourceKey

- **类型**: `function`
- **签名**: `(value: unknown) => value is string`

### listPackSources

- **类型**: `function`
- **签名**: `(projectRoot: string, limit?: number, assetRoots?: readonly string[], visit?: PackSourceVisitor) => Promise<{ sources: readonly PackSourceIndexRow[]; hasMore: boolean; }>`
- **说明**: Bounded source listing with an optional static reader of the same captured bytes.

### literalImportSpecifier

- **类型**: `function`
- **签名**: `(node: ts.Node) => { readonly specifier: string; readonly dynamic: boolean; } | undefined`
- **说明**: Extract static or single-literal dynamic `import(...)` specifiers from any AST node.

### MaterialAsset

- **类型**: `type`
- **签名**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **说明**: One authored material subject.

### MaterialCookArtifact

- **类型**: `interface`
- **签名**: `interface MaterialCookArtifact { bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |

### MaterialCookIdentityExpectation

- **类型**: `interface`
- **签名**: `interface MaterialCookIdentityExpectation { layoutIdentity?; artifactDigest?; inputDigest? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `layoutIdentity` | 否 | `string` |
| `artifactDigest` | 否 | `string` |
| `inputDigest` | 否 | `string` |

### MaterialCookProgram

- **类型**: `interface`
- **签名**: `interface MaterialCookProgram { specializationKey; artifact; selections }`
- **说明**: Programs are derived artifacts, never independently authored assets.

| 成员 | 必填 | 类型 |
|---|---|---|
| `specializationKey` | 是 | `string` |
| `artifact` | 是 | `Artifact` |
| `selections` | 是 | `readonly { readonly pass: string; readonly context: MaterialCookProgramContext; readonly address?: …` |

### MaterialCookProgramContext

- **类型**: `type`
- **签名**: `type MaterialCookProgramContext = MaterialCookRasterContext | MaterialCookRayContext`

### MaterialCookRasterContext

- **类型**: `interface`
- **签名**: `interface MaterialCookRasterContext { backend; capability; pipeline; visibleSurface?; viewClipping?; lodCoverage?; inlineReflection?; geometry, … (+4) }`
- **说明**: Domain-owned inputs used to select a raster material program.

| 成员 | 必填 | 类型 |
|---|---|---|
| `backend` | 是 | `'webgpu' \| 'webgl2' \| 'wgpu-native'` |
| `capability` | 是 | `\| 'storage-buffer-minimum' \| 'storage-buffer-projector' \| 'storage-buffer' \| 'storage-buffer-atmosp…` |
| `pipeline` | 是 | `'forward' \| 'deferred'` |
| `visibleSurface` | 否 | `true` |
| `viewClipping` | 否 | `true` |
| `lodCoverage` | 否 | `true` |
| `inlineReflection` | 否 | `true` |
| `geometry` | 是 | `'mesh' \| 'skinned' \| 'sprite' \| 'sprite-instances' \| 'terrain'` |
| `pass` | 是 | `'forward' \| 'shadow' \| 'depth'` |
| `profile` | 是 | `'forgeax-material-wgsl-v1'` |
| `toolchain` | 是 | `'naga-oil'` |
| `instrumentation` | 是 | `'none' \| 'validation'` |

### MaterialCookRayContext

- **类型**: `type`
- **签名**: `type MaterialCookRayContext = { readonly backend: 'webgpu' | 'wgpu-native'; readonly capability: 'storage-buffer'; readonly pipeline: 'ray'; readonly geometry: 'mesh'; readonly toolchain: 'naga-oil';…`
- **说明**: The authored Surface evaluated at a ray hit or Card capture.

### MaterialCookReceipt

- **类型**: `interface`
- **签名**: `interface MaterialCookReceipt { schemaVersion; sourceClosure; profile; compilerVersion; identity; derivedInterface }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'material-cook/5'` |
| `sourceClosure` | 是 | `readonly string[]` |
| `profile` | 是 | `string` |
| `compilerVersion` | 是 | `string` |
| `identity` | 是 | `MaterialCookIdentity` |
| `derivedInterface` | 是 | `{ readonly layoutIdentity: string; readonly layerPlanIdentity?: string; }` |

### MaterialCookRecordError

- **类型**: `interface`
- **签名**: `interface MaterialCookRecordError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-cook-record-invalid'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly field: string; readonly actual?: unknown; readonly action: string; }` |

### MaterialCookRefs

- **类型**: `interface`
- **签名**: `interface MaterialCookRefs { parent; textures; samplers; modules }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parent` | 是 | `readonly string[]` |
| `textures` | 是 | `readonly string[]` |
| `samplers` | 是 | `readonly string[]` |
| `modules` | 是 | `readonly string[]` |

### MESH_BIN_DIGEST_BYTES

- **类型**: `const`
- **签名**: `32`

### MESH_BIN_HEADER_BYTES

- **类型**: `const`
- **签名**: `80`

### MESH_BIN_MORPH_CHANNELS

- **类型**: `const`
- **签名**: `readonly [{ readonly key: "position"; readonly mask: 1; readonly components: 3; }, { readonly key: "normal"; readonly mask: 2; readonly components: 3; }, { readonly key: "tangent"; readonly mask: 4; …`
- **说明**: Low bits declare channels; corresponding bits shifted by three elide all-positive-zero lanes.

### MESH_BIN_PROJECTION_VERSION

- **类型**: `const`
- **签名**: `1`

### MESH_BIN_VERSION

- **类型**: `const`
- **签名**: `8`
- **说明**: Canonical mesh binary wire facts shared by build-time and runtime owners.

### MeshAsset

- **类型**: `interface`
- **签名**: `interface MeshAsset { kind; collision?; vertices; attributeStorage?; indices?; attributes; aabb?; submeshes, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'mesh'` |
| `collision` | 否 | `MeshCollision` |
| `vertices` | 是 | `Float32Array` |
| `attributeStorage` | 否 | `'interleaved' \| 'static-streams' \| undefined` |
| `indices` | 否 | `Uint16Array \| Uint32Array` |
| `attributes` | 是 | `VertexAttributeMap` |
| `aabb` | 否 | `Float32Array` |
| `submeshes` | 是 | `readonly Submesh[]` |
| `cardLayout` | 否 | `MeshCardLayout` |
| `distanceField` | 否 | `MeshDistanceField & { readonly sectionSidedness: readonly (0 \| 1)[]; readonly artifact?: { readonly…` |
| `materialSlots` | 是 | `readonly MeshMaterialSlot[]` |
| `lods` | 否 | `readonly MeshLodLevel[]` |
| `lodHysteresis` | 否 | `number` |
| `morphTargets` | 否 | `readonly MorphTarget[]` |
| `morphWeights` | 否 | `Float32Array` |

### MeshBinContractError

- **类型**: `interface`
- **签名**: `interface MeshBinContractError { code; subject; sourceKey; expected; actual; recovery }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'mesh-bin-header-truncated' \| 'mesh-bin-version-unsupported' \| 'mesh-bin-header-invalid'` |
| `subject` | 是 | `'mesh-bin'` |
| `sourceKey` | 是 | `string` |
| `expected` | 是 | `string` |
| `actual` | 是 | `string` |
| `recovery` | 是 | `string` |

### MeshBinHeader

- **类型**: `interface`
- **签名**: `interface MeshBinHeader { version; projectionVersion; mask; digest; stride; vertexCount; vertexBytes; indexCount, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `4 \| 5 \| 6 \| 7 \| 8` |
| `projectionVersion` | 是 | `1` |
| `mask` | 是 | `number` |
| `digest` | 是 | `string` |
| `stride` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `vertexBytes` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `indexWidth` | 是 | `0 \| 2 \| 4` |
| `indexBytes` | 是 | `number` |
| `jsonBytes` | 是 | `number` |
| `morphBytes` | 是 | `number` |

### MeshBinHeaderResult

- **类型**: `type`
- **签名**: `type MeshBinHeaderResult = | { readonly ok: true; readonly value: MeshBinHeader } | { readonly ok: false; readonly error: MeshBinContractError }`

### metaPathForGuid

- **类型**: `function`
- **签名**: `(declarations: ReadonlyMap<string, CatalogImportMeta>, guid: string) => string | undefined`

### normalizeParameterValue

- **类型**: `function`
- **签名**: `(parameter: PackParameterDefinition, value: unknown, propertyPath: string) => Result<PackParameterValue, PackAuthoringError>`

### PACK_AUTHORING_OPERATION_DESCRIPTORS

- **类型**: `const`
- **签名**: `readonly [{ readonly id: "asset.list"; readonly domain: "asset"; readonly readOnly: true; readonly requiresRevision: false; }, { readonly id: "asset.inspect"; readonly domain: "asset"; readonly readO…`
- **说明**: Operation semantics are owned here; adapters derive discovery from these facts.

### PACK_AUTHORING_OPERATION_IDS

- **类型**: `const`
- **签名**: `("asset.list" | "asset.inspect" | "asset.resolve" | "asset.verify" | "asset.source.create" | "asset.source.clone" | "asset.source.import" | "asset.source.instance.create" | "asset.source.values.apply…`

### PACK_DRAFT_CHANGED_TOPIC

- **类型**: `const`
- **签名**: `"engine.workspace.pack-draft.changed"`

### PACK_PARAMETER_TYPES

- **类型**: `const`
- **签名**: `readonly ["bool", "u32", "i32", "f32", "f64", "string", "enum", "vec2", "vec3", "vec4", "color", "asset-guid"]`

### PACK_SOURCE_KEY_RE

- **类型**: `const`
- **签名**: `RegExp`
- **说明**: Stable author-owned output identity.

### PackageArtifactBody

- **类型**: `type`
- **签名**: `type PackageArtifactBody = ImportedArtifactBody`

### PackageCatalogInput

- **类型**: `type`
- **签名**: `type PackageCatalogInput = Omit< PackIndexEntry, 'packageUrl' | 'subject' | 'lifecycle' | 'projection' | 'publication' >`
- **说明**: A self-contained Pack row before package placement and runtime projection axes.

### PackageFinalizePolicy

- **类型**: `interface`
- **签名**: `interface PackageFinalizePolicy { base; packagePath; artifactPath; sink?; materialProgramTransport? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `base` | 是 | `string` |
| `packagePath` | 是 | `string` |
| `artifactPath` | 是 | `(guid: string, localKey: string) => string` |
| `sink` | 否 | `(path: string, bytes: Uint8Array) => void \| Promise<void>` |
| `materialProgramTransport` | 否 | `'raster-source'` |

### PackageFinalizerError

- **类型**: `interface`
- **签名**: `interface PackageFinalizerError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'duplicate-guid' \| 'missing-source-revision' \| 'missing-receipt' \| 'invalid-artifact' \| 'invalid-…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly guid?: string; readonly key?: string }` |

### PackageFinalizeResult

- **类型**: `type`
- **签名**: `type PackageFinalizeResult = | { readonly ok: true; readonly value: FinalizedPackageProduct } | { readonly ok: false; readonly error: PackageFinalizerError }`

### PackageId

- **类型**: `const`
- **签名**: `{ readonly parse: (dashForm: string) => GuidResult<PackageId, PackError>; readonly format: (value: PackageId) => string; readonly random: () => PackageId; }`
- **说明**: Pack-level identity.

### PackageProduct

- **类型**: `interface`
- **签名**: `interface PackageProduct { assets; receipts; diagnostics; sourceRevision; sourceKey? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `assets` | 是 | `readonly PackageProductAsset[]` |
| `receipts` | 是 | `readonly CookReceipt[]` |
| `diagnostics` | 是 | `readonly unknown[]` |
| `sourceRevision` | 是 | `string` |
| `sourceKey` | 否 | `string` |

### PackageProductAsset

- **类型**: `interface`
- **签名**: `interface PackageProductAsset { artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `artifacts` | 是 | `Readonly<Record<string, PackageArtifactBody>>` |

### packageTransportRevision

- **类型**: `function`
- **签名**: `(value: unknown) => string`

### PackAuthoringDeclaration

- **类型**: `interface`
- **签名**: `interface PackAuthoringDeclaration { source; sourcePath; revision; packageId; parameters; defaults; generationSource }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `sourcePath` | 是 | `string` |
| `revision` | 是 | `string` |
| `packageId` | 是 | `string` |
| `parameters` | 是 | `readonly PackParameterDefinition[]` |
| `defaults` | 是 | `ReadonlyMap<string, PackAuthoringLiteral>` |
| `generationSource` | 是 | `string` |

### PackAuthoringDraft

- **类型**: `class`
- **签名**: `class PackAuthoringDraft { indexFields(), value(), values(), generationKey(), assertOpen(), state(), snapshot(), apply() }`
- **说明**: One bounded edit history and sparse changes.

### PackAuthoringError

- **类型**: `interface`
- **签名**: `interface PackAuthoringError { code; expected; hint; actual?; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `PackAuthoringErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `actual` | 否 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### PackAuthoringErrorCode

- **类型**: `type`
- **签名**: `type PackAuthoringErrorCode = | 'pack-module-not-found' | 'pack-package-id-invalid' | 'pack-package-id-collision' | 'pack-source-key-invalid' | 'pack-guid-collision' | 'pack-parent-not-found' | 'pack…`

### PackAuthoringGatewayPort

- **类型**: `interface`
- **签名**: `interface PackAuthoringGatewayPort { execute; dispose? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `execute` | 是 | `(operation: PackAuthoringOperation) => Promise<Result<TResult, PackAuthoringError>>` |
| `dispose` | 否 | `() => void` |

### packAuthoringLiteral

- **类型**: `function`
- **签名**: `(file: ts.SourceFile, node: ts.Node, path: readonly string[], value: unknown) => PackAuthoringLiteral`

### PackAuthoringLiteral

- **类型**: `interface`
- **签名**: `interface PackAuthoringLiteral { path; start; end; value; location }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `readonly string[]` |
| `start` | 是 | `number` |
| `end` | 是 | `number` |
| `value` | 是 | `unknown` |
| `location` | 是 | `{ readonly line: number; readonly column: number }` |

### PackAuthoringOperation

- **类型**: `interface`
- **签名**: `interface PackAuthoringOperation { parametersOnly?; draft?; requestId; expectedRevision?; operation; subject?; sourcePath?; sourceRoot?, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parametersOnly` | 否 | `boolean` |
| `draft` | 否 | `PackDraftRequest` |
| `requestId` | 是 | `string` |
| `expectedRevision` | 否 | `string` |
| `operation` | 是 | `PackAuthoringOperationId` |
| `subject` | 否 | `string` |
| `sourcePath` | 否 | `string` |
| `sourceRoot` | 否 | `string` |
| `targetPath` | 否 | `string` |
| `packageId` | 否 | `string` |
| `parentPackageId` | 否 | `string` |
| `parent` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `values` | 否 | `Readonly<Record<string, unknown>>` |
| `format` | 否 | `'pack.ts' \| 'pack.json'` |
| `initialAssets` | 否 | `Readonly<Record<string, DirectPackJsonAsset>>` |
| `parameters` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `require` | 否 | `'identity' \| 'present' \| 'ready'` |

### PackAuthoringOperationId

- **类型**: `type`
- **签名**: `type PackAuthoringOperationId = (typeof PACK_AUTHORING_OPERATION_DESCRIPTORS)[number]['id']`

### PackAuthoringOperationResult

- **类型**: `interface`
- **签名**: `interface PackAuthoringOperationResult { draft?; operation; requestId; schemaVersion?; sourcePath?; targetPath?; revision?; packageId?, … (+19) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `draft` | 否 | `PackDraftSnapshot \| PackDraftUpdate \| { readonly closed: string }` |
| `operation` | 是 | `PackAuthoringOperationId` |
| `requestId` | 是 | `string` |
| `schemaVersion` | 否 | `AssetVerificationReport['schemaVersion']` |
| `sourcePath` | 否 | `string` |
| `targetPath` | 否 | `string` |
| `revision` | 否 | `string` |
| `packageId` | 否 | `string` |
| `parentPackageId` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `guid` | 否 | `string` |
| `format` | 否 | `'pack.ts' \| 'pack.json' \| 'direct' \| 'instance'` |
| `status` | 否 | `PackAuthoringResolutionStatus` |
| `kind` | 否 | `string` |
| `parameters` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `values` | 否 | `Readonly<Record<string, unknown>>` |
| `payload` | 否 | `Readonly<Record<string, unknown>>` |
| `catalogSubject` | 否 | `Readonly<Record<string, unknown>>` |
| `effectiveValues` | 否 | `Readonly<Record<string, unknown>>` |
| `parentChain` | 否 | `readonly string[]` |
| `assets` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `sources` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `diagnostics` | 否 | `readonly { readonly sourcePath: string; readonly error: PackAuthoringError; }[]` |
| `capabilities` | 否 | `readonly PackAuthoringOperationId[]` |
| `snapshot` | 否 | `{ readonly sourceCount: number; readonly assetCount: number; }` |
| `scope` | 否 | `AssetVerificationReport['scope']` |
| `summary` | 否 | `AssetVerificationReport['summary']` |

### PackAuthoringResolutionStatus

- **类型**: `type`
- **签名**: `type PackAuthoringResolutionStatus = 'identity' | 'present' | 'ready'`

### PackBuildContextWithoutParameters

- **类型**: `interface`
- **签名**: `interface PackBuildContextWithoutParameters { packageId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |

### PackBuildContextWithParameters

- **类型**: `interface`
- **签名**: `interface PackBuildContextWithParameters { packageId; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |
| `values` | 是 | `PackBuildParameterValues<TParameters>` |

### PackBuildParameterValues

- **类型**: `type`
- **签名**: `type PackBuildParameterValues = PackParameterValues<Exclude<T[number], { readonly apply: PackParameterBinding }>[]>`

### PackBuildReadContext

- **类型**: `interface`
- **签名**: `interface PackBuildReadContext { task?; readByGuid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `task` | 否 | `Pick<TaskContext, 'aborted' \| 'yield'>` |
| `readByGuid` | 是 | `(guid: AssetGuid) => Promise<Result<TAsset, unknown>>` |

### PackBuildResult

- **类型**: `type`
- **签名**: `type PackBuildResult = | Result<PackOutputMap, TError> | Promise<Result<PackOutputMap, TError>>`

### PackCookSource

- **类型**: `interface`
- **签名**: `interface PackCookSource { kind; execution; source }`
- **说明**: Build-only custom source.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `execution` | 是 | `'cooked'` |
| `source` | 是 | `unknown` |

### PackDirectSubject

- **类型**: `interface`
- **签名**: `interface PackDirectSubject { format; packageId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'direct'` |
| `packageId` | 是 | `PackageId` |

### PackDraftAction

- **类型**: `type`
- **签名**: `type PackDraftAction = | 'open' | 'get' | 'edit' | 'generate' | 'save' | 'undo' | 'redo' | 'discard' | 'refresh' | 'close'`

### PackDraftDocument

- **类型**: `interface`
- **签名**: `interface PackDraftDocument { sourcePath; revision; packageId; format; fields; generationIdentity }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `revision` | 是 | `string` |
| `packageId` | 是 | `string` |
| `format` | 是 | `'pack.ts' \| 'direct' \| 'instance'` |
| `fields` | 是 | `readonly PackDraftField[]` |
| `generationIdentity` | 是 | `string` |

### PackDraftField

- **类型**: `interface`
- **签名**: `interface PackDraftField { path }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `readonly string[]` |

### PackDraftGenerationInput

- **类型**: `interface`
- **签名**: `interface PackDraftGenerationInput { document; values; signal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `document` | 是 | `PackDraftDocument` |
| `values` | 是 | `Readonly<Record<string, PackParameterValue>>` |
| `signal` | 是 | `AbortSignal` |

### PackDraftOwner

- **类型**: `interface`
- **签名**: `interface PackDraftOwner { generate; adopt; preview?; release?; save }`
- **说明**: Source/build/preview owners are injected; this domain is equally usable from CLI and View.

| 成员 | 必填 | 类型 |
|---|---|---|
| `generate` | 是 | `(input: PackDraftGenerationInput) => Promise<T>` |
| `adopt` | 是 | `(result: T, values: Readonly<Record<string, PackParameterValue>>, signal: AbortS…) => Promise<void \| boolean>` |
| `preview` | 否 | `(field: PackDraftField, value: PackParameterValue) => Promise<void>` |
| `release` | 否 | `(result: T) => void` |
| `save` | 是 | `(document: PackDraftDocument, changes: ReadonlyMap<string, PackParameterValue>) => Promise<PackDraftDocument>` |

### PackDraftReply

- **类型**: `type`
- **签名**: `type PackDraftReply = PackDraftSnapshot | PackDraftUpdate | { readonly closed: string }`

### PackDraftRequest

- **类型**: `interface`
- **签名**: `interface PackDraftRequest { action; sourcePath?; draftId?; field?; value?; discard? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `action` | 是 | `PackDraftAction` |
| `sourcePath` | 否 | `string` |
| `draftId` | 否 | `string` |
| `field` | 否 | `string` |
| `value` | 否 | `unknown` |
| `discard` | 否 | `boolean` |

### PackDraftSnapshot

- **类型**: `interface`
- **签名**: `interface PackDraftSnapshot { id; sequence; sourcePath; revision; packageId; format; fields; values, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `sequence` | 是 | `number` |
| `sourcePath` | 是 | `string` |
| `revision` | 是 | `string` |
| `packageId` | 是 | `string` |
| `format` | 是 | `PackDraftDocument['format']` |
| `fields` | 是 | `readonly PackDraftField[]` |
| `values` | 是 | `Readonly<Record<string, PackParameterValue>>` |
| `unsaved` | 是 | `boolean` |
| `needsGeneration` | 是 | `boolean` |
| `generating` | 是 | `boolean` |
| `canUndo` | 是 | `boolean` |
| `canRedo` | 是 | `boolean` |
| `conflicts` | 是 | `readonly string[]` |
| `preview` | 是 | `'ready' \| 'unavailable' \| 'pending'` |
| `error` | 否 | `PackAuthoringError` |

### PackDraftSource

- **类型**: `interface`
- **签名**: `interface PackDraftSource { generator?; document; source; generationSource; literals; write }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generator` | 否 | `{ readonly sourcePath: string; readonly source: string; readonly paths?: readonly string[]; }` |
| `document` | 是 | `PackDraftDocument` |
| `source` | 是 | `string` |
| `generationSource` | 是 | `string` |
| `literals` | 是 | `ReadonlyMap<string, PackAuthoringLiteral>` |
| `write` | 是 | `(changes: ReadonlyMap<string, PackParameterValue>) => string` |

### PackDraftSourceOptions

- **类型**: `interface`
- **签名**: `interface PackDraftSourceOptions { generator?; inherited?; liveField? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generator` | 否 | `{ readonly sourcePath: string; readonly source: string; readonly paths?: readonly string[]; }` |
| `inherited` | 否 | `readonly PackParameterDefinition[]` |
| `liveField` | 否 | `( kind: string, path: readonly string[], value: PackParameterValue, ) => boolean` |

### PackDraftUpdate

- **类型**: `type`
- **签名**: `type PackDraftUpdate = Pick< PackDraftSnapshot, | 'id' | 'sequence' | 'revision' | 'unsaved' | 'needsGeneration' | 'generating' | 'canUndo' | 'canRedo' | 'conflicts' | 'preview' | 'error' > & { reado…`

### PackInstanceJson

- **类型**: `interface`
- **签名**: `interface PackInstanceJson { schemaVersion; packageId; parent; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'3.0.0'` |
| `packageId` | 是 | `string` |
| `parent` | 是 | `string` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |

### PackOutput

- **类型**: `type`
- **签名**: `type PackOutput = Asset | PluginAssetSource | ParticleEffectAssetSource | PackCookSource`

### PackOutputMap

- **类型**: `type`
- **签名**: `type PackOutputMap = Readonly<Record<string, PackOutput>>`

### PackParameterBinding

- **类型**: `interface`
- **签名**: `interface PackParameterBinding { asset; path }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `string` |
| `path` | 是 | `readonly string[]` |

### PackParameterDefinition

- **类型**: `interface`
- **签名**: `interface PackParameterDefinition { name; type; default; minimum?; maximum?; values?; kind?; apply? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `TName` |
| `type` | 是 | `TType` |
| `default` | 是 | `TDefault` |
| `minimum` | 否 | `number` |
| `maximum` | 否 | `number` |
| `values` | 否 | `readonly PackParameterScalar[]` |
| `kind` | 否 | `Asset['kind']` |
| `apply` | 否 | `'build' \| PackParameterBinding` |

### PackParameterInheritanceSubject

- **类型**: `type`
- **签名**: `type PackParameterInheritanceSubject = | PackParameterRootSubject | PackParameterInstanceSubject | PackDirectSubject`

### PackParameterInstanceSubject

- **类型**: `interface`
- **签名**: `interface PackParameterInstanceSubject { format; packageId; parent; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'instance'` |
| `packageId` | 是 | `PackageId` |
| `parent` | 是 | `PackageId` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |

### PackParameterList

- **类型**: `type`
- **签名**: `type PackParameterList = readonly [PackParameterDefinition, ...PackParameterDefinition[]]`

### PackParameterRootSubject

- **类型**: `interface`
- **签名**: `interface PackParameterRootSubject { format; packageId; parameters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'source'` |
| `packageId` | 是 | `PackageId` |
| `parameters` | 是 | `readonly PackParameterDefinition[]` |

### PackParameterScalar

- **类型**: `type`
- **签名**: `type PackParameterScalar = boolean | number | string`
- **说明**: Values deliberately stay finite and serialisable at the authoring boundary.

### PackParameterSubjectReader

- **类型**: `type`
- **签名**: `type PackParameterSubjectReader = ( packageId: PackageId, ) => | PackParameterInheritanceSubject | undefined | Promise<PackParameterInheritanceSubject | undefined>`

### PackParameterType

- **类型**: `type`
- **签名**: `type PackParameterType = (typeof PACK_PARAMETER_TYPES)[number]`

### PackParameterValue

- **类型**: `type`
- **签名**: `type PackParameterValue = PackParameterScalar | readonly number[] | AssetGuid`

### PackParameterValueFor

- **类型**: `type`
- **签名**: `type PackParameterValueFor = T extends 'bool' ? boolean : T extends 'u32' | 'i32' | 'f32' | 'f64' ? number : T extends 'string' | 'enum' ? string : T extends 'vec2' ? readonly [number, number] : T ex…`

### PackParameterValues

- **类型**: `type`
- **签名**: `type PackParameterValues = Readonly<{ [TParameter in TParameters[number] as TParameter['name']]: TParameter extends { readonly type: infer TType extends PackParameterType; } ? TType extends 'enum' ? …`

### packSourceFailure

- **类型**: `function`
- **签名**: `(sourcePath: string, reason: string) => PackAuthoringError`

### PackSourceIndexRow

- **类型**: `interface`
- **签名**: `interface PackSourceIndexRow { sourcePath; revision?; format; packageId?; outputs; diagnostic? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `revision` | 否 | `string` |
| `format` | 是 | `'pack.json' \| 'pack.ts'` |
| `packageId` | 否 | `string` |
| `outputs` | 是 | `readonly { guid: string; kind: string; sourceKey?: string }[]` |
| `diagnostic` | 否 | `{ code: string; hint: string }` |

### packSourceRevision

- **类型**: `function`
- **签名**: `(source: string) => string`

### PackSourceRevisionConflict

- **类型**: `class`
- **签名**: `class PackSourceRevisionConflict`

### PackV2

- **类型**: `interface`
- **签名**: `interface PackV2 { schemaVersion; kind; assets }`
- **说明**: The canonical Pack v2 envelope; its publication tuple is atomic.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'2.0.0'` |
| `kind` | 是 | `'internal-text-package'` |
| `assets` | 是 | `readonly AssetEnvelopeV2<P>[]` |

### PackV2Error

- **类型**: `interface`
- **签名**: `interface PackV2Error { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `PackV2ErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `PackV2ErrorDetail` |

### ParsedDirectPackJson

- **类型**: `interface`
- **签名**: `interface ParsedDirectPackJson { format; schemaVersion; packageId; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'direct'` |
| `schemaVersion` | 是 | `'3.0.0'` |
| `packageId` | 是 | `PackageId` |
| `assets` | 是 | `Readonly<Record<string, DirectPackJsonAsset>>` |

### ParsedPackInstanceJson

- **类型**: `interface`
- **签名**: `interface ParsedPackInstanceJson { format; schemaVersion; packageId; parent; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'instance'` |
| `schemaVersion` | 是 | `'3.0.0'` |
| `packageId` | 是 | `PackageId` |
| `parent` | 是 | `PackageId` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |

### ParsedPackJson

- **类型**: `type`
- **签名**: `type ParsedPackJson = ParsedDirectPackJson | ParsedPackInstanceJson`

### parsePackSourceJson

- **类型**: `function`
- **签名**: `(value: unknown) => Result<ParsedPackJson, PackAuthoringError>`
- **说明**: Parse the two mutually exclusive v3 pack.json branches.

### parsePackV2

- **类型**: `function`
- **签名**: `(value: unknown) => Result<PackV2, PackV2Error>`

### parseSourceAst

- **类型**: `function`
- **签名**: `(path: string, text: string, options?: { readonly target?: ts.ScriptTarget; readonly scriptKind?: ts.ScriptKind; }) => ts.SourceFile`
- **说明**: Parse TS/JS text into a TypeScript AST with parent pointers enabled.

### ParticleEffectAsset

- **类型**: `interface`
- **签名**: `interface ParticleEffectAsset { kind; schemaVersion; programFingerprint; emitters; program }`
- **说明**: Cooked particle effect payload shared by asset and ECS consumers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'particle-effect'` |
| `schemaVersion` | 是 | `3` |
| `programFingerprint` | 是 | `string` |
| `emitters` | 是 | `readonly ParticleEmitterDefinition[]` |
| `program` | 是 | `ParticleEffectProgram` |

### ParticleEffectAssetSource

- **类型**: `interface`
- **签名**: `interface ParticleEffectAssetSource { kind; source }`
- **说明**: Built-in particle authoring data; its standard producer owns Native Cook.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'particle-effect'` |
| `source` | 是 | `unknown` |

### patchPackLiterals

- **类型**: `function`
- **签名**: `(source: string, edits: { readonly start: number; readonly end: number; readonly text: string; }[]) => string`

### patchPackLiteralValues

- **类型**: `function`
- **签名**: `(sourcePath: string, source: string, literals: ReadonlyMap<string, PackAuthoringLiteral>, changes: ReadonlyMap<string, unknown>) => Result<string, PackAuthoringError>`

### projectCookedMaterialRecord

- **类型**: `function`
- **签名**: `(record: CookedMaterialRecord) => Omit<CookedMaterialRecord, "guid" | "authored">`

### projectDirectPackJson

- **类型**: `function`
- **签名**: `(value: ParsedDirectPackJson) => DirectPackProjection`
- **说明**: Add the computed GUIDs needed by the ordinary Pack v2 publication path.

### projectExternalCatalogEntries

- **类型**: `function`
- **签名**: `(producer: CatalogProducerMeta, sourcePath: string, packageUrl: string, outputs: readonly CatalogOutputDeclaration[], nameFor?: (output: CatalogOutputDeclaration, index: number) => string | undefined…`
- **说明**: Project producer declarations without interpreting a provider's kind vocabulary.

### projectImportSource

- **类型**: `function`
- **签名**: `(sourceDeclaration: Extract<ScanSourceDeclaration, { readonly format: "meta.json"; }>, sourcePath?: string, subAssets?: readonly ImportSubAsset[]) => { subAssets: readonly ImportSubAsset[]; sourceOve…`
- **说明**: Resolve one captured Meta declaration into the input consumed by an importer.

### projectPackageCatalog

- **类型**: `function`
- **签名**: `(entries: readonly PackageCatalogInput[], packageUrl: string) => PackIndexEntry[]`
- **说明**: Project self-contained Pack rows into the same Catalog contract as producer output.

### projectPackGenerationModules

- **类型**: `function`
- **签名**: `(entry: string, sources: Readonly<Record<string, string>>, declaration: PackAuthoringDeclaration) => Readonly<Record<string, string>>`
- **说明**: Opt-in source closure contract; old Packs retain their existing executable module surface.

### projectScriptablePackMeta

- **类型**: `function`
- **签名**: `(definition: AnyScriptablePackDefinition, sourcePath: string) => ScriptablePackSourceMeta`
- **说明**: Ephemeral scan evidence; it intentionally contains no output GUID table.

### projectScriptablePackRuntimeOutputs

- **类型**: `function`
- **签名**: `(definition: Pick<AnyScriptablePackDefinition, "packageId" | "runtime">) => readonly { readonly guid: string; readonly sourceKey: string; readonly kind: string; }[]`

### projectScriptablePackSceneComponents

- **类型**: `function`
- **签名**: `(components: readonly ScriptablePackSceneComponentInput[] | undefined) => readonly ScriptablePackSceneComponent[]`

### readPackAuthoringDeclaration

- **类型**: `function`
- **签名**: `(sourcePath: string, source: string) => Result<PackAuthoringDeclaration, PackAuthoringError>`
- **说明**: Parsing never imports or executes user code, including module initialization.

### readPackDraftSource

- **类型**: `function`
- **签名**: `(sourcePath: string, source: string, options?: PackDraftSourceOptions) => PackDraftSource`
- **说明**: Read once on open/refresh/save.

### readPackLiteral

- **类型**: `function`
- **签名**: `(node: ts.Node) => unknown`

### RenderPipelineAsset

- **类型**: `interface`
- **签名**: `interface RenderPipelineAsset { kind; pipelineId; renderPath?; config? }`
- **说明**: Asset-layer descriptor for an installable render pipeline.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'render-pipeline'` |
| `pipelineId` | 是 | `'forgeax::urp' \| 'forgeax::hdrp' \| (string & {})` |
| `renderPath` | 否 | `'forward' \| 'deferred'` |
| `config` | 否 | `{ readonly passCount?: number; readonly clusterGrid?: { readonly x: number; readonly y: number; rea…` |

### resolveAssetSource

- **类型**: `function`
- **签名**: `(metaPath: string, source: string | undefined) => string`

### ResolvedPackParameterInheritance

- **类型**: `interface`
- **签名**: `interface ResolvedPackParameterInheritance { packageId; rootPackageId; values; parentChain; parameters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |
| `rootPackageId` | 是 | `PackageId` |
| `values` | 是 | `Readonly<Record<string, PackParameterValue>>` |
| `parentChain` | 是 | `readonly string[]` |
| `parameters` | 是 | `readonly PackParameterDefinition[]` |

### resolvePackParameterInheritance

- **类型**: `function`
- **签名**: `(subject: PackParameterInheritanceSubject, readParent: PackParameterSubjectReader) => Promise<Result<ResolvedPackParameterInheritance, PackAuthoringError>>`
- **说明**: Resolve one finite parent chain.

### resolvePackParameterValues

- **类型**: `function`
- **签名**: `(definition: ScriptablePackDefinition<NonEmptyParameters>, overrides?: unknown, inheritedValues?: Readonly<Record<string, PackParameterValue>>) => Result<PackParameterValues<NonEmptyParameters>, Pack…`
- **说明**: Resolve defaults plus a sparse instance override with shallow replacement.

### RUNTIME_PACK_SUFFIX

- **类型**: `const`
- **签名**: `".runtime-pack.json"`
- **说明**: Portable delivered bytes.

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

### SamplerAsset

- **类型**: `interface`
- **签名**: `interface SamplerAsset { kind; magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; lodMinClamp?, … (+3) }`
- **说明**: Sampler asset POD shape aligned with `@webgpu/types ^0.1.69` `GPUSamplerDescriptor` subset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'sampler'` |
| `magFilter` | 否 | `GPUFilterMode` |
| `minFilter` | 否 | `GPUFilterMode` |
| `mipmapFilter` | 否 | `GPUMipmapFilterMode` |
| `addressModeU` | 否 | `GPUAddressMode` |
| `addressModeV` | 否 | `GPUAddressMode` |
| `addressModeW` | 否 | `GPUAddressMode` |
| `lodMinClamp` | 否 | `number` |
| `lodMaxClamp` | 否 | `number` |
| `compare` | 否 | `GPUCompareFunction` |
| `maxAnisotropy` | 否 | `number` |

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

### ScanOptions

- **类型**: `interface`
- **签名**: `interface ScanOptions { ignorePath?; scriptablePack?; onSourceFailure? }`
- **说明**: Host-owned source paths that should not enter the Pack catalog.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ignorePath` | 否 | `(path: string) => boolean` |
| `scriptablePack` | 否 | `ScriptablePackScanOptions` |
| `onSourceFailure` | 否 | `(sourcePath: string, error: PackError) => void` |

### ScanSourceDeclaration

- **类型**: `type`
- **签名**: `type ScanSourceDeclaration = | { readonly format: 'meta.json'; readonly sourcePath: string; readonly sourceRevision: string; readonly value: MetaInventoryDocument; } | { readonly format: 'pack.json';…`

### SceneAsset

- **类型**: `interface`
- **签名**: `interface SceneAsset { kind; entities; skinGuids? }`
- **说明**: Scene asset POD shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'scene'` |
| `entities` | 是 | `Readonly<Record<SceneEntityKey, SceneEntity>>` |
| `skinGuids` | 否 | `readonly string[]` |

### SCRIPTABLE_PACK_ASSET_KINDS

- **类型**: `const`
- **签名**: `readonly ["plugin", "mesh", "material", "scene", "texture", "texture-generator", "gpu-texture", "equirect", "sampler", "font", "render-pipeline", "tileset", "video", "skeleton", "cloth", "soft-body",…`

### ScriptablePackAssetKind

- **类型**: `type`
- **签名**: `type ScriptablePackAssetKind = Asset['kind']`
- **说明**: Pack discovery and producers expose the same ordered vocabulary as built-in assets.

### ScriptablePackDefinition

- **类型**: `type`
- **签名**: `type ScriptablePackDefinition = PackDefinitionBase & (TParameters extends readonly PackParameterDefinition[] ? { readonly parameters: TParameters; readonly build: (context: PackBuildContextWithParame…`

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

### ScriptablePackReadError

- **类型**: `interface`
- **签名**: `interface ScriptablePackReadError { code; expected; hint; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `unknown` |

### ScriptablePackRuntime

- **类型**: `type`
- **签名**: `type ScriptablePackRuntime = ScriptablePackRuntimeBase & ( | { readonly execution?: 'task-worker'; readonly outputs?: never; readonly export?: never; } | { readonly execution?: 'task-worker'; readonl…`

### ScriptablePackRuntimeOutputs

- **类型**: `type`
- **签名**: `type ScriptablePackRuntimeOutputs = Readonly< Record<string, Exclude<Asset['kind'], 'plugin'>> >`

### ScriptablePackScanOptions

- **类型**: `interface`
- **签名**: `interface ScriptablePackScanOptions {  }`
- **说明**: One bounded executor policy shared by ScriptablePack inventory and production.

### ScriptablePackSourceClosureEntry

- **类型**: `interface`
- **签名**: `interface ScriptablePackSourceClosureEntry { path; digest }`
- **说明**: Source closure evidence used to fence one isolated build generation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `digest` | 是 | `string` |

### ScriptablePackSourceMeta

- **类型**: `interface`
- **签名**: `interface ScriptablePackSourceMeta { schemaVersion; kind; packageId; source; plugins?; parameters?; runtime? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'2.0.0'` |
| `kind` | 是 | `'scriptable-pack-source'` |
| `packageId` | 是 | `string` |
| `source` | 是 | `string` |
| `plugins` | 否 | `true` |
| `parameters` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `runtime` | 否 | `ScriptablePackRuntime` |

### serializeCookedMaterialRecord

- **类型**: `function`
- **签名**: `(record: CookedMaterialRecord) => string`

### serializeMaterialCookReceipt

- **类型**: `function`
- **签名**: `(receipt: MaterialCookReceipt) => string`

### serializeMetaJson

- **类型**: `function`
- **签名**: `(meta: unknown) => string`

### SkeletonAsset

- **类型**: `interface`
- **签名**: `interface SkeletonAsset { kind; inverseBindMatrices; jointCount; bounds?; shadowCapsules? }`
- **说明**: Skeleton asset POD shape — pure rig data, no mesh attachment.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'skeleton'` |
| `inverseBindMatrices` | 是 | `Float32Array` |
| `jointCount` | 是 | `number` |
| `bounds` | 否 | `Float32Array` |
| `shadowCapsules` | 否 | `ShadowCapsuleSet` |

### SkinAsset

- **类型**: `interface`
- **签名**: `interface SkinAsset { kind; skeletonGuid; jointPaths }`
- **说明**: Skin sub-asset — the binding between a skeleton and a scene node hierarchy.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'skin'` |
| `skeletonGuid` | 是 | `string` |
| `jointPaths` | 是 | `readonly string[]` |

### sourceOverridesForOutput

- **类型**: `function`
- **签名**: `(overrides: ProducerSourceOverrides | undefined, sourceKey: string | undefined) => Pick<PackIndexEntry, "sourceOverrides">`
- **说明**: Overrides are addressed by source key, and an importer reads only its own output's entry.

### STANDARD_SCRIPTABLE_PACK_SCAN_OPTIONS

- **类型**: `const`
- **签名**: `Readonly<{ timeoutMs: 120000; readonly buildTimeoutMs: number; }>`
- **说明**: Stable default policy shared by inventory and production owners.

### staticModuleSpecifier

- **类型**: `function`
- **签名**: `(node: ts.Node) => string | undefined`
- **说明**: Extract the literal module specifier from a static import or re-export declaration.

### stripRuntimePackLifecycle

- **类型**: `function`
- **签名**: `(value: unknown) => unknown`
- **说明**: Return the immutable Pack content used by DDC identity.

### TextureAsset

- **类型**: `interface`
- **签名**: `interface TextureAsset { kind; shape; format; data; encoding?; colorSpace; mips; skippableMips? }`
- **说明**: One logical texture identity; shape and mips are the only dimension facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture'` |
| `shape` | 是 | `TextureShape` |
| `format` | 是 | `GPUTextureFormat` |
| `data` | 是 | `Uint8Array` |
| `encoding` | 否 | `'basis' \| 'ktx2'` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |
| `mips` | 是 | `TextureMipPolicy` |
| `skippableMips` | 否 | `boolean` |

### TilesetAsset

- **类型**: `interface`
- **签名**: `interface TilesetAsset { kind; atlases; tileWidth; tileHeight; columns; rows; atlasSizes?; regions, … (+1) }`
- **说明**: Shared runtime tile definitions.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'tileset'` |
| `atlases` | 是 | `readonly (AssetGuid \| string \| AssetHandle<'texture'>)[]` |
| `tileWidth` | 是 | `number` |
| `tileHeight` | 是 | `number` |
| `columns` | 是 | `number` |
| `rows` | 是 | `number` |
| `atlasSizes` | 否 | `readonly TilesetAtlasSize[]` |
| `regions` | 是 | `readonly TilesetRegion[]` |
| `tiles` | 是 | `readonly TilesetTileEntry[]` |

### transformSourceAst

- **类型**: `function`
- **签名**: `(file: ts.SourceFile, transformer: ts.TransformerFactory<ts.SourceFile>, printer?: ts.Printer, failureMessage?: string) => string`
- **说明**: Apply one TypeScript AST transformer and print the resulting file, disposing its context.

### typeOnlyModuleSpecifiers

- **类型**: `function`
- **签名**: `(text: string) => string[]`
- **说明**: Top-level `import type` and `export type ...

### validateArtifactPath

- **类型**: `function`
- **签名**: `(locator: string, context: ArtifactPathContext) => Result<string, AssetArtifactError>`

### validateCookedMaterialRecord

- **类型**: `function`
- **签名**: `(value: unknown, externalBytes?: (path: string, digest: string) => Uint8Array | undefined) => Result<CookedMaterialRecord, MaterialCookRecordError>`

### validateMaterialCookReceipt

- **类型**: `function`
- **签名**: `(value: unknown, expected?: MaterialCookIdentityExpectation) => Result<MaterialCookReceipt, MaterialCookRecordError>`

### validateMeta

- **类型**: `const`
- **签名**: `ValidateFunction`

### validatePackDefinition

- **类型**: `function`
- **签名**: `(value: unknown, sourcePath?: string) => Result<AnyScriptablePackDefinition, PackAuthoringError>`
- **说明**: Runtime validation used by the isolated module loader and source scanner.

### validatePackV2

- **类型**: `function`
- **签名**: `(value: unknown) => value is PackV2`

### validateParameterDefinitions

- **类型**: `function`
- **签名**: `(parameters: unknown, propertyPath?: string) => Result<readonly PackParameterDefinition[], PackAuthoringError>`

### validateProducerContract

- **类型**: `function`
- **签名**: `(value: unknown) => ProducerContractResult<ProducerObject>`
- **说明**: Validate one package or imported-output producer declaration.

### validateProducerOutputs

- **类型**: `function`
- **签名**: `(outputs: readonly ImportedOutputDeclaration[]) => ProducerContractResult<readonly ImportedOutputDeclaration[]>`
- **说明**: Validate output topology without ever treating `sourceIndex` as identity.

### VideoAsset

- **类型**: `interface`
- **签名**: `interface VideoAsset { kind; url }`
- **说明**: Video asset POD shape -- pure `{url}` descriptor.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'video'` |
| `url` | 是 | `string` |

### visitPackArtifactDescriptors

- **类型**: `function`
- **签名**: `(pack: unknown, visit: (descriptor: Readonly<Record<string, unknown>> & { readonly path: string; }) => string | undefined, requireMaps?: boolean) => string | undefined`
- **说明**: Inspect decoded Pack descriptors without opening or copying artifact bodies.

### walkSourceAst

- **类型**: `function`
- **签名**: `(root: ts.Node, visit: (node: ts.Node) => void) => void`
- **说明**: Pre-order depth-first AST walk using `ts.forEachChild`.

### writeMeshBinHeader

- **类型**: `function`
- **签名**: `(header: MeshBinHeader, out: Uint8Array) => void`

### writePackSourceAtomically

- **类型**: `function`
- **签名**: `(path: string, source: string, options?: { readonly expectedRevision?: string; readonly validate?: () => Promise<void>; }) => Promise<void>`
