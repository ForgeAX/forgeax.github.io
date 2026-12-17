# @forgeax/engine/import

> ForgeAX Engine 0.7.0 · Tier: `game` · 208 exports

Asset import and Pack production: build-time filesystem/DDC adapters and a browser-safe, opt-in runtime producer share identity, output encoding and validation contracts.

```ts
import { ... } from '@forgeax/engine/import';
```

## Exports

### AnimationClip

- **Kind**: `interface`
- **Signature**: `interface AnimationClip { kind; duration; channels; events? }`
- **Summary**: Animation clip asset POD shape.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'animation-clip'` |
| `duration` | yes | `number` |
| `channels` | yes | `readonly AnimationChannel[]` |
| `events` | no | `readonly AnimationTimelineKey[]` |

### AnimationGraph

- **Kind**: `interface`
- **Signature**: `interface AnimationGraph { kind; nodes; root }`
- **Summary**: AnimationGraph asset POD — a Clip/Blend/Add DAG with per-node static weights.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'animation-graph'` |
| `nodes` | yes | `readonly AnimationGraphNode[]` |
| `root` | yes | `number` |

### assembleRuntimePackContent

- **Kind**: `function`
- **Signature**: `(packageId: string, assets: DirectPackJson["assets"], blobs: Record<string, PackBlob>, options?: Pick<RuntimePackContent, "programs" | "dependencies">) => RuntimePackContent`

### Asset

- **Kind**: `type`
- **Signature**: `type Asset = | PluginAsset | MeshAsset | TextureAsset | GpuTextureAsset | TextureGeneratorAsset | EquirectAsset | SamplerAsset | MaterialAsset | SceneAsset | SkeletonAsset | ClothAsset | SoftBodyAsse…`
- **Summary**: Asset discriminated union - 13 variants keyed on `.kind`.

### AssetOutputInput

- **Kind**: `interface`
- **Signature**: `interface AssetOutputInput { guid; sourceKey; asset; cookers?; sourcePath?; projectRoot? }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `sourceKey` | yes | `string` |
| `asset` | yes | `Asset \| PluginAssetSource \| ParticleEffectAssetSource` |
| `cookers` | no | `Pick<NativeCookerRegistry, 'runDraft'>` |
| `sourcePath` | no | `string` |
| `projectRoot` | no | `string` |

### AssetOutputPayload

- **Kind**: `type`
- **Signature**: `type AssetOutputPayload = AssetOutputPayloadByKind[ScriptablePackAssetKind]`

### AssetOutputProducer

- **Kind**: `interface`
- **Signature**: `interface AssetOutputProducer { kind; version; produce }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `version` | yes | `string` |
| `produce` | yes | `(input: AssetOutputInput) => Result<AssetOutputProduct, ImportError> \| Promise<Result<As…` |

### AssetOutputProducerRegistry

- **Kind**: `class`
- **Signature**: `class AssetOutputProducerRegistry { register(), get(), versions() }`

### AssetOutputProduct

- **Kind**: `interface`
- **Signature**: `interface AssetOutputProduct { inputFingerprint?; sourceDependencies? }`

| Member | Required | Type |
|---|---|---|
| `inputFingerprint` | no | `string` |
| `sourceDependencies` | no | `readonly string[]` |

### AudioClipAsset

- **Kind**: `type`
- **Signature**: `type AudioClipAsset = { readonly kind: 'audio'; readonly sourceKey: string; readonly mediaType: `audio/${string}`; } & ( | { readonly bytes: Uint8Array; readonly stream?: never } | { readonly bytes?:…`

### BuildProductionFailure

- **Kind**: `interface`
- **Signature**: `interface BuildProductionFailure { code; expected; hint; detail?; cause? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | no | `unknown` |
| `cause` | no | `unknown` |

### BuildProductionFile

- **Kind**: `interface`
- **Signature**: `interface BuildProductionFile { type; fileName?; name?; originalFileName?; source }`

| Member | Required | Type |
|---|---|---|
| `type` | yes | `'asset'` |
| `fileName` | no | `string` |
| `name` | no | `string` |
| `originalFileName` | no | `string` |
| `source` | yes | `string \| Uint8Array` |

### BuildProductionOptions

- **Kind**: `interface`
- **Signature**: `interface BuildProductionOptions { inventory; cwd; basePrefix; generation; cookers; importerRegistry; fsForImport; cookedCurrentProjection, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `inventory` | yes | `CatalogBuildResult` |
| `cwd` | yes | `string` |
| `basePrefix` | yes | `string` |
| `generation` | yes | `number` |
| `cookers` | yes | `readonly NativeCooker[]` |
| `importerRegistry` | yes | `ImporterRegistry` |
| `fsForImport` | yes | `ImportRunnerFs` |
| `cookedCurrentProjection` | yes | `Record<string, unknown>` |
| `authoredCookedCurrentProjection` | yes | `Record<string, unknown>` |
| `runtimeBinding` | no | `Pick<RuntimeAssetBinding, 'scopeId' \| 'generation'>` |
| `sourceSnapshot` | no | `ScriptablePackSourceSnapshot` |
| `enginePackageRoot` | no | `string` |
| `buildCacheRoot` | no | `string` |
| `buildCacheSeedRoot` | no | `string` |
| `producerIdentity` | no | `string` |
| `sink` | yes | `BuildProductionSink` |
| `fail` | yes | `(failure: BuildProductionFailure) => Error` |

### BuildProductionSink

- **Kind**: `interface`
- **Signature**: `interface BuildProductionSink { emitFile; getFileName; fileUrl }`

| Member | Required | Type |
|---|---|---|
| `emitFile` | yes | `(file: BuildProductionFile) => string` |
| `getFileName` | yes | `(referenceId: string) => string` |
| `fileUrl` | yes | `(fileName: string) => string` |

### buildScriptablePack

- **Kind**: `function`
- **Signature**: `(options: ScriptablePackBuildOptions) => Promise<ScriptablePackBuildResult>`
- **Summary**: Node producer assembly.

### buildScriptablePackWorklist

- **Kind**: `function`
- **Signature**: `(options: ScriptablePackBuildWorklistOptions) => Promise<Result<ScriptablePackBuildWorklistProduct, ScriptablePackBuildFailure>>`

### canonicalScriptableSourcePath

- **Kind**: `function`
- **Signature**: `(sourcePath: string) => string`

### catalogImporterPolicy

- **Kind**: `function`
- **Signature**: `(importer: string, hostImporterKeys: ReadonlySet<string>) => CatalogImporterPolicy`
- **Summary**: Resolve Catalog visibility from provider registration, not from a Vite adapter's importer list.

### CatalogImporterPolicy

- **Kind**: `interface`
- **Signature**: `interface CatalogImporterPolicy { disposition; expected; hint }`

| Member | Required | Type |
|---|---|---|
| `disposition` | yes | `'publish' \| 'exclude' \| 'missing'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |

### catalogImporterPolicyFor

- **Kind**: `const`
- **Signature**: `(keys?: ReadonlySet<string>) => (importer: string) => CatalogImporterPolicy`

### CatalogSourceDeclaration

- **Kind**: `interface`
- **Signature**: `interface CatalogSourceDeclaration { sourcePath; declaration }`

| Member | Required | Type |
|---|---|---|
| `sourcePath` | yes | `string` |
| `declaration` | yes | `ScanSourceDeclaration` |

### commitImportPublication

- **Kind**: `function`
- **Signature**: `(candidate: StagedImportPublication) => Promise<ImportPublicationResult>`

### containsSourcePackageError

- **Kind**: `function`
- **Signature**: `(error: unknown, seen?: Set<unknown>) => boolean`
- **Summary**: Return whether an error chain contains a source-package/import contract error.

### cookMeshCollision

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, setting: unknown) => Result<MeshAsset, AssetError>`
- **Summary**: Source Meta opts in; an ordinary mesh publication retains its GUID and reference closure.

### cookMeshDistanceFieldProduct

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, meshGuid: string, sampling: number | { readonly resolution: number; }, sectionSidedness: readonly (0 | 1)[]) => Promise<MeshDistanceFieldProduct>`
- **Summary**: Explicit build-time source operation; the mesh retains its existing GUID.

### CookProduct

- **Kind**: `interface`
- **Signature**: `interface CookProduct { guid; payload; refs; artifacts; digest; receipt }`
- **Summary**: Shared completed output produced by every build-time asset producer.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `payload` | yes | `P` |
| `refs` | yes | `readonly string[]` |
| `artifacts` | yes | `Readonly<Record<string, ArtifactDescriptor>>` |
| `digest` | yes | `string` |
| `receipt` | yes | `CookReceipt` |

### createAssetOutputProducerRegistry

- **Kind**: `function`
- **Signature**: `(sceneComponents?: readonly ScriptablePackSceneComponent[]) => AssetOutputProducerRegistry`

### createDeclaredPackAssetSnapshotSource

- **Kind**: `function`
- **Signature**: `(declarations: ReadonlyMap<string, ScanSourceDeclaration>, cookers?: readonly NativeCooker[], availableGuids?: readonly AssetGuidType[], externalImport?: ScriptablePackExternalImportOptions) => Scrip…`
- **Summary**: Current-inventory content reads; identity-only references never invoke a producer.

### createFixedRuntimePackSnapshot

- **Kind**: `function`
- **Signature**: `(input: FixedPackPublication, sources?: ReadonlyMap<string, RuntimePackSnapshot>) => Promise<RuntimePackSnapshot>`
- **Summary**: Package fixed dependencies into the same closure DAG used by authored recipes.

### createImportProduct

- **Kind**: `function`
- **Signature**: `<P = unknown>(input: TerminalImportProduct<P>) => Result<TerminalImportProduct<P>, ImportProductContractError>`

### createMeshCardCooker

- **Kind**: `function`
- **Signature**: `() => NativeCooker<MeshCardCookPayload, MeshCardCookInput>`
- **Summary**: Derived layout on the original mesh GUID; material capture remains a separate consumer.

### createMeshDistanceFieldCooker

- **Kind**: `function`
- **Signature**: `() => NativeCooker<DistanceFieldCookPayload, DistanceFieldCookInput>`
- **Summary**: Explicit derived-data operation on an existing mesh GUID, registered by its build owner.

### createPackBuildProductCache

- **Kind**: `function`
- **Signature**: `(options: { readonly root: string; readonly seedRoot?: string; readonly outputVersions: Readonly<Record<string, string>>; readonly cookers: readonly NativeCooker[]; readonly identityRoot?: string; })…`
- **Summary**: Immutable Pack products are optional DDC evidence, never author authority.

### createPreExternalizedSceneAssetOutputProducer

- **Kind**: `function`
- **Signature**: `() => AssetOutputProducer`

### createRuntimePackTaskKinds

- **Kind**: `function`
- **Signature**: `(importModule?: (url: string) => Promise<Readonly<Record<string, unknown>>>) => { "runtime-pack.build": { load: () => TaskModule<RuntimePackBuildInput, RuntimePackContent, unknown>; workerOnly: boole…`
- **Summary**: App supplies browser delivery only in the Worker that imports the program.

### createSceneAssetOutputProducer

- **Kind**: `function`
- **Signature**: `(sceneComponents?: readonly ScriptablePackSceneComponent[]) => AssetOutputProducer`

### createScriptablePackProductCache

- **Kind**: `function`
- **Signature**: `(options: { readonly root: string; readonly seedRoot?: string; readonly outputVersions: Readonly<Record<string, string>>; readonly cookers: readonly NativeCooker[]; readonly identityRoot?: string; })…`
- **Summary**: Immutable Pack products are optional DDC evidence, never author authority.

### createScriptablePackStagedAssetSnapshotSource

- **Kind**: `function`
- **Signature**: `(options: ScriptablePackStagedSnapshotOptions) => ScriptablePackAssetSnapshotSource & { prepareByGuid(guid: AssetGuidType): Promise<Result<void, ScriptablePackSnapshotError>>; }`
- **Summary**: One-build authority for current-generation ScriptablePack content reads.

### createSourcePackageBuildDdc

- **Kind**: `function`
- **Signature**: `(options: { readonly root: string | undefined; readonly identityRoot: string; readonly producerIdentity: string | undefined; readonly cookers: readonly NativeCooker[] | undefined; }) => Promise<Sourc…`
- **Summary**: Build and live dev use the same producer identity and Pack product store.

### createStandardAssetOutputProducerRegistry

- **Kind**: `function`
- **Signature**: `(sceneComponents?: readonly ScriptablePackSceneComponent[]) => AssetOutputProducerRegistry`

### DdcPack

- **Kind**: `interface`
- **Signature**: `interface DdcPack { schemaVersion; kind; packageId?; provenance?; revision?; diagnostics?; assets }`
- **Summary**: The logical Pack v2 document consumed by the shared finalizer.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'2.0.0'` |
| `kind` | yes | `'internal-text-package'` |
| `packageId` | no | `string` |
| `provenance` | no | `ProviderProvenance` |
| `revision` | no | `ResourceRevision` |
| `diagnostics` | no | `readonly CatalogDiagnostic[]` |
| `assets` | yes | `ReadonlyArray<{ readonly guid: string; readonly kind: string; readonly name?: string; readonly sour…` |

### declaredPackExternalOutputs

- **Kind**: `function`
- **Signature**: `(declarations: ReadonlyMap<string, ScanSourceDeclaration> | readonly ScanSourceDeclaration[], cookers?: readonly NativeCooker[], requiredGuids?: readonly AssetGuidType[], externalImport?: ScriptableP…`
- **Summary**: Stage materialized outputs owned by Meta or an already-cooked Pack v2 document.

### DEFAULT_CATALOG_IMPORTER_KEYS

- **Kind**: `const`
- **Signature**: `readonly ["image", "gltf", "fbx", "obj", "stl", "svg", "audio", "font", "ui"]`
- **Summary**: Provider keys whose external declarations have a standard Catalog route.

### deriveDefaultLodScreenSizes

- **Kind**: `function`
- **Signature**: `(levelCount: number) => readonly number[]`
- **Summary**: Shared first-import screen-size defaults for the lower levels: 0.25, then 0.4x per level (a sphere filling a quarter of the view height, then 2.5x farther per level).

### directPackCookInput

- **Kind**: `function`
- **Signature**: `(asset: DirectPackAssetProjection, sourcePath: string) => { guid: string; source: unknown; sourceKey: string; sourcePath: string; refs: readonly string[]; }`
- **Summary**: Shared native cooker input for an output from a direct v3 declaration.

### DirectPackTransport

- **Kind**: `interface`
- **Signature**: `interface DirectPackTransport { outputs; projected }`

| Member | Required | Type |
|---|---|---|
| `outputs` | yes | `readonly AssetPublicationOutput[]` |
| `projected` | yes | `{ readonly packageId: string; readonly assets: readonly DirectPackAssetProjection[]; }` |

### DirectPackTransportInput

- **Kind**: `interface`
- **Signature**: `interface DirectPackTransportInput { projected; sourcePath; displaySourcePath?; sourceRevision; policy; availableGuids?; availableKinds?; deferReferenceValidation?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `projected` | yes | `DirectPackTransport['projected']` |
| `sourcePath` | yes | `string` |
| `displaySourcePath` | no | `string` |
| `sourceRevision` | yes | `string` |
| `policy` | yes | `PackageFinalizePolicy` |
| `availableGuids` | no | `ReadonlySet<string>` |
| `availableKinds` | no | `ReadonlyMap<string, string>` |
| `deferReferenceValidation` | no | `boolean` |
| `cookers` | no | `readonly NativeCooker[]` |

### DistanceFieldCookInput

- **Kind**: `type`
- **Signature**: `type DistanceFieldCookInput = { readonly meshGuid: string; readonly positions: ArrayLike<number>; readonly indices: ArrayLike<number>; } & ( | { readonly policy?: 'geometric'; readonly resolution?: n…`

### DistanceFieldCookPayload

- **Kind**: `interface`
- **Signature**: `interface DistanceFieldCookPayload { meshGuid; meshDigest; policy; artifact }`

| Member | Required | Type |
|---|---|---|
| `meshGuid` | yes | `string` |
| `meshDigest` | yes | `string` |
| `policy` | yes | `DistanceFieldPolicy['kind']` |
| `artifact` | yes | `'distance-field.bin'` |

### encodeMeshDistanceFieldProduct

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => Promise<MeshDistanceFieldProduct | undefined>`
- **Summary**: Re-publication uses the same asset-local artifact and validates against current geometry.

### EquirectAsset

- **Kind**: `interface`
- **Signature**: `interface EquirectAsset { kind; width; height; format; data; colorSpace }`
- **Summary**: Equirectangular environment-map asset POD shape -- a single 2D HDR image in latitude-longitude projection (feat-20260630-equirect-kind-internalized-ibl- declarative-skyligh M1, replacing the prior `Cu

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'equirect'` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `GPUTextureFormat` |
| `data` | yes | `Uint8Array \| Uint8ClampedArray` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |

### finalizeImportProducts

- **Kind**: `function`
- **Signature**: `(product: ImportProduct<unknown>, inputFingerprint: string) => Promise<readonly CookProduct[]>`
- **Summary**: Convert each importer asset into the shared completed producer product.

### finalizeSourcePackage

- **Kind**: `function`
- **Signature**: `(product: ImportProduct<unknown>, finalizer: ((product: ImportProduct<unknown>, options: ImportProductFinalizeOptions) => ImportProductFinalizeResult | Promise<ImportProductFinalizeResult>) | undefin…`
- **Summary**: Apply an importer-owned transport finalizer without teaching the adapter its kind.

### FontAsset

- **Kind**: `interface`
- **Signature**: `interface FontAsset { kind; atlas; sampler; glyphs; common; notdef? }`
- **Summary**: Font metrics plus atlas/sampler dependencies.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'font'` |
| `atlas` | yes | `AssetGuid \| AssetHandle<'texture'>` |
| `sampler` | yes | `AssetGuid \| AssetHandle<'sampler'>` |
| `glyphs` | yes | `Record<number, GlyphMetric>` |
| `common` | yes | `{ readonly lineHeight: number; readonly base: number; readonly distanceRange: number; readonly pxRa…` |
| `notdef` | no | `GlyphMetric` |

### iesImporter

- **Kind**: `const`
- **Signature**: `Importer`

### IesProfileAsset

- **Kind**: `interface`
- **Signature**: `interface IesProfileAsset { kind; data }`
- **Summary**: Build-time cooked LM-63 Type C photometric profile.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'ies-profile'` |
| `data` | yes | `Uint8Array` |

### IMPORT_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<ImportErrorCode, string>>`
- **Summary**: Per-code `.hint` string literals SSOT.

### ImportAssetProduct

- **Kind**: `type`
- **Signature**: `type ImportAssetProduct = Pick< ImportedAsset<P>, 'payload' | 'refs' | 'artifacts' >`

### ImportContext

- **Kind**: `interface`
- **Signature**: `interface ImportContext { source; readSource; readSibling; decodeImage; subAssets; importSettings; sourceOverrides? }`
- **Summary**: Capabilities + declarations the import runner wires into an {@link Importer.import} call.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `readSource` | yes | `() => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `readSibling` | yes | `(uri: string) => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `decodeImage` | yes | `(bytes: Uint8Array, mimeType: 'image/png' \| 'image/jpeg' \| 'image/x-tga' \| 'imag…) => Promise< \| { readonly ok: true; readonly value: { readonly …` |
| `subAssets` | yes | `readonly ImportSubAsset[]` |
| `importSettings` | yes | `Readonly<Record<string, unknown>>` |
| `sourceOverrides` | no | `SourceOverrideMap` |

### ImportedAsset

- **Kind**: `interface`
- **Signature**: `interface ImportedAsset { refs; artifacts }`
- **Summary**: One asset produced by an {@link Importer}: the meta-declared `guid`, the in-memory `Asset` POD, and its outbound GUID cross-references (`refs`).

| Member | Required | Type |
|---|---|---|
| `refs` | yes | `readonly AssetRef[]` |
| `artifacts` | yes | `Readonly<Record<string, ImportedArtifactBody>>` |

### Importer

- **Kind**: `interface`
- **Signature**: `interface Importer { key; import; capabilities?; finalize? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `import` | yes | `(ctx: ImportContext) => Promise<any> \| any` |
| `capabilities` | no | `ImporterCapabilities` |
| `finalize` | no | `( product: ImportProduct<unknown>, options: ImportProductFinalizeOptions, ) => ImportProductFinaliz…` |

### ImporterRegistry

- **Kind**: `class`
- **Signature**: `class ImporterRegistry { register(), get(), registeredImporters(), contextCapabilities(), shouldPublishCatalog() }`
- **Summary**: Injectable `meta.importer` -> {@link Importer} table held by the import runner.

### ImportError

- **Kind**: `class`
- **Signature**: `class ImportError { internal(), readFailed(), sourceDiagnostic() }`
- **Summary**: Structured import error — four-field surface (`.code` / `.expected` / `.hint` / `.detail`) structurally parallel to `PackError` / `AssetError` (charter P4 consistent abstraction).

### ImportErrorCode

- **Kind**: `type`
- **Signature**: `type ImportErrorCode = | SourceOverrideErrorCode | 'importer-not-registered' | 'source-read-failed' | 'import-produced-no-assets' | 'guid-mismatch' | 'mesh-material-slot-topology-change' | 'mesh-lod-…`
- **Summary**: Closed `ImportErrorCode` union for build-time import failures.

### ImportErrorDetail

- **Kind**: `type`
- **Signature**: `type ImportErrorDetail = | { readonly importer: string; readonly registeredImporters: readonly string[]; } | { readonly source: string; readonly reason: string; } | { readonly missingGuids: readonly …`
- **Summary**: Discriminated detail union for {@link ImportError} — narrowed per `ImportError.code`.

### importPackArtifactPaths

- **Kind**: `function`
- **Signature**: `(pack: unknown) => readonly string[] | undefined`

### ImportProductContractError

- **Kind**: `interface`
- **Signature**: `interface ImportProductContractError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'import-product-invalid'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly field: string }` |

### ImportPublicationArtifact

- **Kind**: `interface`
- **Signature**: `interface ImportPublicationArtifact { path; mediaType; bytes }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `mediaType` | yes | `string` |
| `bytes` | yes | `Uint8Array` |

### ImportPublicationError

- **Kind**: `interface`
- **Signature**: `interface ImportPublicationError { code; expected; hint; detail; diagnostic }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `SourcePackageError['code']` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `string` |
| `diagnostic` | yes | `SourcePackageError` |

### ImportPublicationInput

- **Kind**: `interface`
- **Signature**: `interface ImportPublicationInput { traceTiming?; root; guid; desiredKey; pack; previousCatalog; nextCatalog; publishedGuids, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `traceTiming` | no | `boolean` |
| `root` | yes | `string` |
| `guid` | yes | `string` |
| `desiredKey` | yes | `string` |
| `pack` | yes | `unknown` |
| `previousCatalog` | yes | `readonly CatalogEntry[]` |
| `nextCatalog` | yes | `readonly CatalogEntry[]` |
| `publishedGuids` | yes | `readonly string[]` |
| `artifacts` | no | `readonly ImportPublicationArtifact[]` |

### ImportPublicationResult

- **Kind**: `type`
- **Signature**: `type ImportPublicationResult = | { readonly ok: true; readonly key: string; readonly head: DdcHead; readonly catalog: readonly CatalogEntry[]; readonly revision: ResourceRevision; } | { readonly ok: …`

### ImportPublicationSnapshot

- **Kind**: `interface`
- **Signature**: `interface ImportPublicationSnapshot { key; head; catalog; revision; pack; artifacts }`
- **Summary**: A validated current projection; restoring it never writes a DDC head.

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `head` | yes | `DdcHead` |
| `catalog` | yes | `readonly CatalogEntry[]` |
| `revision` | yes | `ResourceRevision` |
| `pack` | yes | `unknown` |
| `artifacts` | yes | `Readonly<Record<string, DdcArtifact>>` |

### ImportRunnerFs

- **Kind**: `interface`
- **Signature**: `interface ImportRunnerFs { sourceIdentityFor?; readSource; readSibling?; decodeImage? }`
- **Summary**: Filesystem + decode capabilities the runner needs to drive an importer.

| Member | Required | Type |
|---|---|---|
| `sourceIdentityFor` | no | `(sourcePath: string) => string` |
| `readSource` | yes | `(sourcePath: string) => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `readSibling` | no | `(sourcePath: string, uri: string) => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `decodeImage` | no | `ImportContext['decodeImage']` |

### importSourceKeys

- **Kind**: `function`
- **Signature**: `(subAssets: RunImportMeta["subAssets"]) => ReadonlyMap<string, string>`

### ImportSubAsset

- **Kind**: `interface`
- **Signature**: `interface ImportSubAsset { guid; sourceIndex; sourceKey?; kind; name? }`
- **Summary**: One declared sub-asset entry the import runner hands to an {@link Importer.import} call — the meta-declared `guid` + its `sourceIndex` + `kind`.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `sourceIndex` | yes | `number` |
| `sourceKey` | no | `string` |
| `kind` | yes | `string` |
| `name` | no | `string` |

### ImportTransport

- **Kind**: `interface`
- **Signature**: `interface ImportTransport { fetchPack }`
- **Summary**: Interface slot for the M4 lazy-import transport (OOS-2).

| Member | Required | Type |
|---|---|---|
| `fetchPack` | yes | `(guid: string, scope?: Pick< RuntimeAssetBinding, 'scopeId' \| 'generation' \| 'st…) => Promise< { readonly ok: true; readonly entries?: readonly P…` |

### LightmapUvError

- **Kind**: `type`
- **Signature**: `type LightmapUvError = { readonly [K in LightmapUvErrorCode]: LightmapUvErrorOf<K>; }[LightmapUvErrorCode]`

### LightmapUvErrorCode

- **Kind**: `type`
- **Signature**: `type LightmapUvErrorCode = keyof LightmapUvErrorDetailByCode`

### LightmapUvErrorDetailByCode

- **Kind**: `interface`
- **Signature**: `interface LightmapUvErrorDetailByCode { 'lightmap-uv-missing'; 'lightmap-uv-out-of-range'; 'lightmap-uv-overlap'; 'lod-lightmap-uv-mismatch' }`

| Member | Required | Type |
|---|---|---|
| `'lightmap-uv-missing'` | yes | `{ readonly lodIndex: number; readonly uvSet: LightmapUvSet }` |
| `'lightmap-uv-out-of-range'` | yes | `{ readonly lodIndex: number; readonly uvSet: LightmapUvSet; readonly vertexIndex: number; readonly …` |
| `'lightmap-uv-overlap'` | yes | `{ readonly lodIndex: number; readonly uvSet: LightmapUvSet; readonly triangles: readonly [number, n…` |
| `'lod-lightmap-uv-mismatch'` | yes | `{ readonly lodIndex: number; readonly uvSet: LightmapUvSet; readonly triangle: number; }` |

### LightmapUvSet

- **Kind**: `type`
- **Signature**: `type LightmapUvSet = (typeof UV_ATTRIBUTE_KEYS)[number]`
- **Summary**: A mesh UV set that can carry the lightmap parameterization; `uv1` by default.

### LightmapUvStorage

- **Kind**: `type`
- **Signature**: `type LightmapUvStorage = | { readonly storage: 'shared' } | { readonly storage: 'per-lod'; readonly diagnostic: LightmapUvErrorOf<'lod-lightmap-uv-mismatch'>; }`
- **Summary**: Lightmap storage chosen for one baked mesh.

### Lm63ParseError

- **Kind**: `interface`
- **Signature**: `interface Lm63ParseError { code; reason }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'invalid-ies' \| 'unsupported-tilt' \| 'unsupported-photometric-type'` |
| `reason` | yes | `string` |

### Lm63TypeC

- **Kind**: `interface`
- **Signature**: `interface Lm63TypeC { tilt; verticalAnglesDeg; horizontalAnglesDeg; candela }`

| Member | Required | Type |
|---|---|---|
| `tilt` | yes | `'NONE'` |
| `verticalAnglesDeg` | yes | `readonly number[]` |
| `horizontalAnglesDeg` | yes | `readonly number[]` |
| `candela` | yes | `readonly number[]` |

### MaterialAsset

- **Kind**: `type`
- **Signature**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **Summary**: One authored material subject.

### materialAssetOutputProducer

- **Kind**: `const`
- **Signature**: `AssetOutputProducer`

### materializePreparedScriptablePack

- **Kind**: `function`
- **Signature**: `(prepared: Pick<PreparedScriptablePack, "product" | "finalized">, paths: ScriptablePackTransportPaths, sink: ScriptablePackTransportSink, pack?: FinalizedPackageTransport["pack"] | RuntimePackPublica…`
- **Summary**: Materialize a dynamic Pack product through the same dev transport seam.

### MeshAsset

- **Kind**: `interface`
- **Signature**: `interface MeshAsset { kind; collision?; vertices; attributeStorage?; indices?; attributes; aabb?; submeshes, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'mesh'` |
| `collision` | no | `MeshCollision` |
| `vertices` | yes | `Float32Array` |
| `attributeStorage` | no | `'interleaved' \| 'static-streams' \| undefined` |
| `indices` | no | `Uint16Array \| Uint32Array` |
| `attributes` | yes | `VertexAttributeMap` |
| `aabb` | no | `Float32Array` |
| `submeshes` | yes | `readonly Submesh[]` |
| `cardLayout` | no | `MeshCardLayout` |
| `distanceField` | no | `MeshDistanceField & { readonly sectionSidedness: readonly (0 \| 1)[]; readonly artifact?: { readonly…` |
| `materialSlots` | yes | `readonly MeshMaterialSlot[]` |
| `lods` | no | `readonly MeshLodLevel[]` |
| `lodHysteresis` | no | `number` |
| `morphTargets` | no | `readonly MorphTarget[]` |
| `morphWeights` | no | `Float32Array` |

### meshAssetOutputProducer

- **Kind**: `const`
- **Signature**: `AssetOutputProducer`

### MeshBinEncodeError

- **Kind**: `type`
- **Signature**: `type MeshBinEncodeError = | MeshBinContractError | { readonly code: 'mesh-bin-payload-invalid'; readonly subject: 'mesh-bin'; readonly sourceKey: string; readonly expected: string; readonly actual: s…`

### MeshCardCookInput

- **Kind**: `interface`
- **Signature**: `interface MeshCardCookInput { meshGuid; positions; indices; resolution?; maxCards?; triangleSidedness? }`

| Member | Required | Type |
|---|---|---|
| `meshGuid` | yes | `string` |
| `positions` | yes | `ArrayLike<number>` |
| `indices` | yes | `ArrayLike<number>` |
| `resolution` | no | `number` |
| `maxCards` | no | `number` |
| `triangleSidedness` | no | `ArrayLike<number>` |

### MeshCardCookPayload

- **Kind**: `interface`
- **Signature**: `interface MeshCardCookPayload { meshGuid; meshDigest; artifact }`

| Member | Required | Type |
|---|---|---|
| `meshGuid` | yes | `string` |
| `meshDigest` | yes | `string` |
| `artifact` | yes | `'mesh-cards.json'` |

### MeshDistanceFieldProduct

- **Kind**: `interface`
- **Signature**: `interface MeshDistanceFieldProduct { payload; artifacts }`

| Member | Required | Type |
|---|---|---|
| `payload` | yes | `MeshDistanceFieldDescriptor` |
| `artifacts` | yes | `Readonly<Record<'distance-field.bin', ImportedArtifactBody>>` |

### MeshLodBounds

- **Kind**: `interface`
- **Signature**: `interface MeshLodBounds { min; max }`

| Member | Required | Type |
|---|---|---|
| `min` | yes | `readonly [number, number, number]` |
| `max` | yes | `readonly [number, number, number]` |

### MeshLodContractError

- **Kind**: `type`
- **Signature**: `type MeshLodContractError = | { readonly code: 'mesh-lod-contract-invalid'; readonly reason: string } | { readonly code: 'mesh-lod-topology-change'; readonly reason: string; readonly previousIndices:…`

### MeshLodContractInput

- **Kind**: `interface`
- **Signature**: `interface MeshLodContractInput { lods; lodHysteresis?; rootMeshGuid?; refs?; generation?; rootBounds?; lodBounds?; rootMaterialSlots?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `lods` | yes | `readonly Readonly<{ meshGuid: string; screenSize: number }>[]` |
| `lodHysteresis` | no | `number` |
| `rootMeshGuid` | no | `string` |
| `refs` | no | `readonly string[]` |
| `generation` | no | `number` |
| `rootBounds` | no | `MeshLodBounds` |
| `lodBounds` | no | `readonly MeshLodBounds[]` |
| `rootMaterialSlots` | no | `readonly MeshLodMaterialSlot[]` |
| `lodMaterialSlots` | no | `readonly (readonly MeshLodMaterialSlot[])[]` |
| `relations` | no | `readonly MeshLodRelation[]` |

### MeshLodMaterialSlot

- **Kind**: `interface`
- **Signature**: `interface MeshLodMaterialSlot { sourceKey }`

| Member | Required | Type |
|---|---|---|
| `sourceKey` | yes | `string` |

### MeshLodMetaEntry

- **Kind**: `interface`
- **Signature**: `interface MeshLodMetaEntry { sourceKey; meshGuid; screenSize? }`

| Member | Required | Type |
|---|---|---|
| `sourceKey` | yes | `string` |
| `meshGuid` | yes | `string` |
| `screenSize` | no | `number` |

### MeshLodRelation

- **Kind**: `interface`
- **Signature**: `interface MeshLodRelation { from; to }`

| Member | Required | Type |
|---|---|---|
| `from` | yes | `string` |
| `to` | yes | `string` |

### normaliseForPack

- **Kind**: `function`
- **Signature**: `(value: unknown) => unknown`
- **Summary**: Shared digest and Pack projection: supported numeric views become arrays, rather than the indexed objects that JSON.stringify produces for native views.

### normalizeSourcePackageError

- **Kind**: `function`
- **Signature**: `(cause: unknown, context: SourcePackageErrorContext) => SourcePackageError`

### PackBuildCacheSubject

- **Kind**: `interface`
- **Signature**: `interface PackBuildCacheSubject { definition; discoverySourceClosure? }`
- **Summary**: Identity and captured files shared by every Pack producer's existing DDC.

| Member | Required | Type |
|---|---|---|
| `definition` | yes | `Pick<AnyScriptablePackDefinition, 'packageId'>` |
| `discoverySourceClosure` | no | `readonly ScriptablePackSourceClosureEntry[]` |

### PackBuildProduct

- **Kind**: `interface`
- **Signature**: `interface PackBuildProduct { product; stagedOutputs; externalEvidence; inputFingerprint; publication? }`
- **Summary**: Shared terminal product envelope for every Pack source form.

| Member | Required | Type |
|---|---|---|
| `product` | yes | `TerminalImportProduct<unknown>` |
| `stagedOutputs` | yes | `readonly ScriptablePackStagedOutput[]` |
| `externalEvidence` | yes | `readonly AssetPublicationExternalEvidence[]` |
| `inputFingerprint` | yes | `string` |
| `publication` | no | `AssetPublicationEnvelope` |

### packMeshBin

- **Kind**: `function`
- **Signature**: `(payload: MeshPayloadIn, sourceKey: string, refs?: readonly string[], storage?: "interleaved" | "static-streams") => Result<Uint8Array, MeshBinEncodeError>`
- **Summary**: Encode file-backed mesh bytes with explicit physical stream versioning.

### parseLm63TypeC

- **Kind**: `function`
- **Signature**: `(source: string) => Result<Lm63TypeC, Lm63ParseError>`

### parseProducerReadiness

- **Kind**: `function`
- **Signature**: `(value: unknown) => ProducerReadinessResult`

### ParticleEffectAsset

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectAsset { kind; schemaVersion; programFingerprint; emitters; program }`
- **Summary**: Cooked particle effect payload shared by asset and ECS consumers.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'particle-effect'` |
| `schemaVersion` | yes | `3` |
| `programFingerprint` | yes | `string` |
| `emitters` | yes | `readonly ParticleEmitterDefinition[]` |
| `program` | yes | `ParticleEffectProgram` |

### planScriptablePackInputs

- **Kind**: `function`
- **Signature**: `(declarations: ReadonlyMap<string, ScanSourceDeclaration>, instances: ReadonlyMap<string, PackInstanceResolution>, options: { readonly sourceSnapshot: ScriptablePackSourceSnapshot; readonly executors…`

### pluginAssetOutputProducer

- **Kind**: `const`
- **Signature**: `AssetOutputProducer`

### prepareDirectPackTransport

- **Kind**: `function`
- **Signature**: `(input: DirectPackTransportInput) => Promise<Result<DirectPackTransport, unknown>>`
- **Summary**: Cook one direct v3 Pack through the same producer/finalizer seam as pack.ts.

### PreparedScriptablePack

- **Kind**: `interface`
- **Signature**: `interface PreparedScriptablePack { product; finalized; revision; publication }`

| Member | Required | Type |
|---|---|---|
| `product` | yes | `ScriptablePackBuildProduct` |
| `finalized` | yes | `FinalizedPackageTransport` |
| `revision` | yes | `ResourceRevision` |
| `publication` | yes | `AssetPublicationEnvelope` |

### prepareImportedPackPublication

- **Kind**: `function`
- **Signature**: `(source: ImportProduct<unknown>, policy: PackageFinalizePolicy, identity: (transport: ImportedPackTransport, product: ImportProduct<unknown>) => ImportedPackIdentity, owner?: { readonly finalize: Non…`
- **Summary**: Assemble the published Pack and its navigation facts after the host finalizes URLs.

### prepareRuntimePackAnchor

- **Kind**: `function`
- **Signature**: `(input: RuntimePackContent, resolved: ResolvedPackParameterInheritance) => Result<RuntimePackContent, RuntimePackError>`

### prepareRuntimePackContent

- **Kind**: `function`
- **Signature**: `(packageId: string, assets: PackOutputMap, options?: { readonly programs?: RuntimePackContent["programs"]; readonly sceneComponents?: readonly ScriptablePackSceneComponentInput[]; readonly dependenci…`
- **Summary**: Direct agent-created data uses the ordinary output producers and native Pack source form.

### produceBuildAssets

- **Kind**: `function`
- **Signature**: `(context: BuildProductionOptions) => Promise<PackIndexEntry[]>`

### ProducerReadiness

- **Kind**: `type`
- **Signature**: `type ProducerReadiness = 'before-consume' | 'on-demand'`

### ProducerReadinessError

- **Kind**: `interface`
- **Signature**: `interface ProducerReadinessError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'producer-readiness-invalid'` |
| `expected` | yes | `"'before-consume' or 'on-demand'"` |
| `hint` | yes | `'set producerReadiness to before-consume or on-demand'` |
| `detail` | yes | `{ readonly value: unknown }` |

### ProducerReadinessResult

- **Kind**: `type`
- **Signature**: `type ProducerReadinessResult = | { readonly ok: true; readonly value: ProducerReadiness } | { readonly ok: false; readonly error: ProducerReadinessError }`

### produceScriptablePackProducts

- **Kind**: `function`
- **Signature**: `(options: ScriptablePackProductionOptions) => Promise<Result<ReadonlyMap<string, PreparedScriptablePack>, unknown>>`
- **Summary**: Build ScriptablePack sources in one generation and hand their terminal products to the ordinary Pack v2 finalizer.

### produceSourcePackage

- **Kind**: `function`
- **Signature**: `(input: SourcePackageProducerInput) => Promise<SourcePackageProducerResult>`

### projectImportPack

- **Kind**: `function`
- **Signature**: `(product: Pick<ImportProduct<unknown>, "assets">, meta?: RunImportMeta, payload?: (asset: ImportProduct<unknown>["assets"][number]) => unknown) => DdcPack`
- **Summary**: Project validated producer assets to the canonical logical Pack v2 document.

### projectImportProductForBuild

- **Kind**: `function`
- **Signature**: `(product: Pick<ImportProduct<unknown>, "assets">) => DdcPack`

### projectMaterialPackTransport

- **Kind**: `function`
- **Signature**: `(pack: unknown) => unknown`
- **Summary**: Omit only shader bytes whose verified external transport is already published.

### projectPackBuildCatalog

- **Kind**: `function`
- **Signature**: `(product: PackBuildProduct, sourcePath: string, packageIdentity: PackageId, packageUrl: string) => PackIndexEntry[]`
- **Summary**: Project cooked Pack outputs identically for development and production catalogs.

### projectPreparedPackPublication

- **Kind**: `function`
- **Signature**: `(prepared: Pick<DirectPackTransport, "product" | "finalized" | "outputs"> | PreparedScriptablePack, sourcePath: string, generation: number) => AssetPublicationEnvelope`

### projectRuntimePackTools

- **Kind**: `function`
- **Signature**: `(content: RuntimePackContent) => ReadonlyMap<string, ToolCommandContract>`
- **Summary**: Derived native tool contracts; the inline source remains the only durable declaration.

### publishImportedCatalogRows

- **Kind**: `function`
- **Signature**: `(entries: PackIndexEntry[], publication: PublishedImportRows, receiptUrls?: ReadonlyMap<string, string>) => PackIndexEntry[]`

### readFloat16LE

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, offset: number) => number`

### readImportPack

- **Kind**: `function`
- **Signature**: `(root: string, guid: string, binding: Pick<RuntimeAssetBinding, "scopeId" | "generation">, publication?: { readonly generation: number; readonly receiptKey?: string; }) => Promise<{ readonly pack: un…`
- **Summary**: Read the accepted Meta transport for a newly opened runtime scope.

### readImportPublication

- **Kind**: `function`
- **Signature**: `(input: ImportPublicationInput) => Promise<ImportPublicationSnapshot | undefined>`

### rebindPreparedScriptablePack

- **Kind**: `function`
- **Signature**: `(source: ScriptablePackInput, prepared: PreparedScriptablePack) => Promise<Result<PreparedScriptablePack, unknown>>`
- **Summary**: The worklist exposes authored staged outputs to its readers.

### ReconciledMeshLodMeta

- **Kind**: `interface`
- **Signature**: `interface ReconciledMeshLodMeta { lods }`

| Member | Required | Type |
|---|---|---|
| `lods` | yes | `readonly (MeshLodMetaEntry & { readonly screenSize: number })[]` |

### reconcileMeshLodMeta

- **Kind**: `function`
- **Signature**: `(previousInput: unknown, next: readonly MeshLodMetaEntry[]) => Result<ReconciledMeshLodMeta, MeshLodContractError>`
- **Summary**: Read retained sidecar LOD facts, ignoring incomplete legacy entries, then preserve them by sourceKey while permitting only suffix changes.

### RenderPipelineAsset

- **Kind**: `interface`
- **Signature**: `interface RenderPipelineAsset { kind; pipelineId; renderPath?; config? }`
- **Summary**: Asset-layer descriptor for an installable render pipeline.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'render-pipeline'` |
| `pipelineId` | yes | `'forgeax::urp' \| 'forgeax::hdrp' \| (string & {})` |
| `renderPath` | no | `'forward' \| 'deferred'` |
| `config` | no | `{ readonly passCount?: number; readonly clusterGrid?: { readonly x: number; readonly y: number; rea…` |

### resampleTypeC

- **Kind**: `function`
- **Signature**: `(source: Lm63TypeC) => Uint8Array`

### resolvePluginProgram

- **Kind**: `function`
- **Signature**: `(sourcePath: string, module: PluginModuleReference, projectRoot?: string) => { readonly program: string; readonly module: string; readonly export: string; }`
- **Summary**: Source identity is independent of bytes, config, target and machine location.

### restoreImportPublication

- **Kind**: `function`
- **Signature**: `(candidate: StagedImportPublication) => Promise<void>`

### runImport

- **Kind**: `function`
- **Signature**: `(meta: RunImportMeta, registry: ImporterRegistry, fs: ImportRunnerFs, cookers?: Pick<NativeCookerRegistry, "get" | "runDraft">) => Promise<RunImportResult>`
- **Summary**: Run the importer for one parsed meta sidecar and produce its DDC.

### RunImportMeta

- **Kind**: `interface`
- **Signature**: `interface RunImportMeta { importer; source; sourceRevision?; packageId?; provenance?; revision?; diagnostics?; importSettings?, … (+2) }`
- **Summary**: Minimal parsed-meta shape the runner reads (a superset of the sidecar).

| Member | Required | Type |
|---|---|---|
| `importer` | yes | `string` |
| `source` | yes | `string` |
| `sourceRevision` | no | `string` |
| `packageId` | no | `string` |
| `provenance` | no | `ProviderProvenance` |
| `revision` | no | `ResourceRevision` |
| `diagnostics` | no | `readonly CatalogDiagnostic[]` |
| `importSettings` | no | `Readonly<Record<string, unknown>>` |
| `sourceOverrides` | no | `SourceOverrideMap` |
| `subAssets` | yes | `ReadonlyArray< ImportSubAsset & { readonly relations?: readonly AssetRelation[]; } >` |

### RunImportOk

- **Kind**: `type`
- **Signature**: `type RunImportOk = | { readonly skipped: 'shader' } | { readonly product: TerminalImportProduct; readonly cookProducts: readonly CookProduct[] }`
- **Summary**: Terminal producer data for explicit Pack projection, or a reserved shader declaration.

### RunImportResult

- **Kind**: `type`
- **Signature**: `type RunImportResult = | { readonly ok: true; readonly value: RunImportOk } | { readonly ok: false; readonly error: ImportErrorType }`
- **Summary**: Result envelope returned by {@link runImport} (mirrors the engine `Result<T,E>` shape).

### runSourcePackageImport

- **Kind**: `function`
- **Signature**: `(input: SourcePackageProducerInput) => Promise<SourcePackageImportResult>`
- **Summary**: Share product admission; only consumers needing publication receipts reconstruct cached CookProducts.

### RuntimePackCacheEntry

- **Kind**: `interface`
- **Signature**: `interface RuntimePackCacheEntry { inputFingerprint; digest; content }`

| Member | Required | Type |
|---|---|---|
| `inputFingerprint` | yes | `string` |
| `digest` | yes | `string` |
| `content` | yes | `RuntimePackContent` |

### RuntimePackCacheStore

- **Kind**: `interface`
- **Signature**: `interface RuntimePackCacheStore { read; write }`
- **Summary**: Complete records are replaceable, disposable data owned by the platform adapter.

| Member | Required | Type |
|---|---|---|
| `read` | yes | `(key: string, signal: AbortSignal) => Promise<Uint8Array \| undefined>` |
| `write` | yes | `(key: string, bytes: Uint8Array<ArrayBuffer>, signal: AbortSignal) => Promise<void>` |

### RuntimePackContent

- **Kind**: `interface`
- **Signature**: `interface RuntimePackContent { source; programs?; blobs?; dependencies? }`
- **Summary**: Durable author content.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `DirectPackJson \| RuntimeScriptablePackSource` |
| `programs` | no | `Readonly<Record<string, RuntimePackProgram>>` |
| `blobs` | no | `Readonly<Record<string, PackBlob>>` |
| `dependencies` | no | `Readonly<Record<string, string>>` |

### RuntimePackError

- **Kind**: `interface`
- **Signature**: `interface RuntimePackError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'runtime-pack-invalid' \| 'runtime-pack-conflict' \| 'runtime-pack-dependency-unavailable' \| 'runti…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly packageId: string; readonly cause: unknown }` |

### RuntimePackExecution

- **Kind**: `interface`
- **Signature**: `interface RuntimePackExecution { instance; request; status; lastKnownGood?; error? }`

| Member | Required | Type |
|---|---|---|
| `instance` | yes | `PackInstanceJson` |
| `request` | yes | `number` |
| `status` | yes | `'pending' \| 'current' \| 'failed' \| 'cancelled' \| 'withdrawn'` |
| `lastKnownGood` | no | `{ readonly values: PackInstanceJson['values']; readonly generation: number; }` |
| `error` | no | `RuntimePackError` |

### RuntimePackPinnedAsset

- **Kind**: `interface`
- **Signature**: `interface RuntimePackPinnedAsset { asset; digest; generation; row; recipe? }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `Asset \| (() => Promise<Asset>)` |
| `digest` | yes | `string` |
| `generation` | yes | `number` |
| `row` | yes | `CatalogEntry` |
| `recipe` | no | `RuntimePackRecipe` |

### RuntimePackProducer

- **Kind**: `class`
- **Signature**: `class RuntimePackProducer { rows(), catalogRow(), inspect(), programEntries(), snapshot(), packageUrlFor(), programConflict(), failExecution() }`
- **Summary**: Producer state only.

### RuntimePackProducerOptions

- **Kind**: `interface`
- **Signature**: `interface RuntimePackProducerOptions { target?; scopeId; baseUrl?; imports?; programHost?; tasks?; assetSource?; validate, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `target` | no | `PluginBuildTarget` |
| `scopeId` | yes | `string` |
| `baseUrl` | no | `string` |
| `imports` | no | `Readonly<Record<string, PackProgramImport>>` |
| `programHost` | no | `PackProgramHost` |
| `tasks` | no | `TaskExecutor` |
| `assetSource` | no | `{ exportSource?( versions: ReadonlyMap<string, string>, signal?: AbortSignal, ): Promise<RuntimePac…` |
| `validate` | yes | `( publication: RuntimePackPublicationState, fetcher: PackageFetcher, dependencies: ReadonlyMap< str…` |
| `isPreparationCurrent` | no | `(publication: RuntimePackPublicationState) => boolean` |
| `onCommit` | no | `(publication: RuntimePackPublicationState) => void` |
| `cache` | no | `Map<string, RuntimePackCacheEntry> \| RuntimePackCacheStore` |

### RuntimePackProgram

- **Kind**: `interface`
- **Signature**: `interface RuntimePackProgram { artifact; source? }`
- **Summary**: The verified artifact is the execution authority; JS originals need no duplicate copy.

| Member | Required | Type |
|---|---|---|
| `artifact` | yes | `PackProgram` |
| `source` | no | `PackProgramSource` |

### RuntimePackPublicationReceipt

- **Kind**: `interface`
- **Signature**: `interface RuntimePackPublicationReceipt { packageId?; status; publication?; rows }`
- **Summary**: Operation result is publication evidence; source bytes are exported explicitly.

| Member | Required | Type |
|---|---|---|
| `packageId` | no | `string` |
| `status` | yes | `RuntimePackPublicationState['status']` |
| `publication` | no | `AssetPublicationEnvelope` |
| `rows` | yes | `readonly CatalogEntry[]` |

### RuntimePackPublicationState

- **Kind**: `interface`
- **Signature**: `interface RuntimePackPublicationState { packageId?; status; content; publication?; rows }`

| Member | Required | Type |
|---|---|---|
| `packageId` | no | `string` |
| `status` | yes | `'admitted' \| 'withdrawn'` |
| `content` | yes | `RuntimePackContent \| FixedPackPublication` |
| `publication` | no | `RuntimePackPublication` |
| `rows` | yes | `readonly CatalogEntry[]` |

### RuntimePackRecipe

- **Kind**: `type`
- **Signature**: `type RuntimePackRecipe = ( | { readonly content: RuntimePackContent; readonly instance?: PackInstanceJson } | { readonly fixed: FixedPackPublication } ) & { readonly dependencies: ReadonlyMap<string,…`
- **Summary**: The immutable production inputs retained by a pinned dependency, never a runtime registry.

### RuntimePackSnapshot

- **Kind**: `interface`
- **Signature**: `interface RuntimePackSnapshot { schemaVersion; binary?; packs; instances; recipeRoots?; closure? }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'runtime-pack-source/2' \| 'runtime-pack-source/3'` |
| `binary` | no | `PackBinary` |
| `packs` | yes | `readonly RuntimePackContent[]` |
| `instances` | yes | `readonly PackInstanceJson[]` |
| `recipeRoots` | no | `readonly string[]` |
| `closure` | no | `{ readonly contents: Readonly<Record<string, RuntimePackContent>>; readonly recipes: Readonly<Recor…` |

### runtimePackTaskKinds

- **Kind**: `const`
- **Signature**: `{ "runtime-pack.build": { load: () => TaskModule<RuntimePackBuildInput, RuntimePackContent, unknown>; workerOnly: boolean; maxInFlight: number; }; }`

### RuntimeScriptablePackSource

- **Kind**: `interface`
- **Signature**: `interface RuntimeScriptablePackSource { program; sceneComponents? }`

| Member | Required | Type |
|---|---|---|
| `program` | yes | `string` |
| `sceneComponents` | no | `readonly ScriptablePackSceneComponentInput[]` |

### SamplerAsset

- **Kind**: `interface`
- **Signature**: `interface SamplerAsset { kind; magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; lodMinClamp?, … (+3) }`
- **Summary**: Sampler asset POD shape aligned with `@webgpu/types ^0.1.69` `GPUSamplerDescriptor` subset.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'sampler'` |
| `magFilter` | no | `GPUFilterMode` |
| `minFilter` | no | `GPUFilterMode` |
| `mipmapFilter` | no | `GPUMipmapFilterMode` |
| `addressModeU` | no | `GPUAddressMode` |
| `addressModeV` | no | `GPUAddressMode` |
| `addressModeW` | no | `GPUAddressMode` |
| `lodMinClamp` | no | `number` |
| `lodMaxClamp` | no | `number` |
| `compare` | no | `GPUCompareFunction` |
| `maxAnisotropy` | no | `number` |

### SceneAsset

- **Kind**: `interface`
- **Signature**: `interface SceneAsset { kind; entities; skinGuids? }`
- **Summary**: Scene asset POD shape.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'scene'` |
| `entities` | yes | `Readonly<Record<SceneEntityKey, SceneEntity>>` |
| `skinGuids` | no | `readonly string[]` |

### ScriptablePackAssetSnapshot

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackAssetSnapshot { asset; generation; digest }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `PackOutput` |
| `generation` | yes | `number` |
| `digest` | yes | `string` |

### ScriptablePackAssetSnapshotSource

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackAssetSnapshotSource { readByGuid }`

| Member | Required | Type |
|---|---|---|
| `readByGuid` | yes | `(guid: AssetGuidType) => Promise<Result<ScriptablePackAssetSnapshot, ScriptablePackR…` |

### ScriptablePackBuildOptions

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackBuildOptions { cookers? }`

| Member | Required | Type |
|---|---|---|
| `cookers` | no | `readonly NativeCooker[]` |

### ScriptablePackBuildProduct

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackBuildProduct { publication? }`

| Member | Required | Type |
|---|---|---|
| `publication` | no | `AssetPublicationEnvelope` |

### ScriptablePackBuildProductCache

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackBuildProductCache { dependencies?; read; write }`
- **Summary**: Optional producer cache; the worklist still owns current-generation reference validation.

| Member | Required | Type |
|---|---|---|
| `dependencies` | no | `(subject: PackBuildCacheSubject) => Promise< \| { readonly outputs: readonly string[]; readonly …` |
| `read` | yes | `(subject: PackBuildCacheSubject, resolve?: ScriptablePackDependencyResolver) => Promise<ScriptablePackBuildProduct \| undefined>` |
| `write` | yes | `(subject: PackBuildCacheSubject, product: ScriptablePackBuildProduct) => Promise<void>` |

### ScriptablePackBuildResult

- **Kind**: `type`
- **Signature**: `type ScriptablePackBuildResult = Result< ScriptablePackBuildProduct, ScriptablePackBuildFailure >`

### ScriptablePackBuildWorkItem

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackBuildWorkItem { definition; sourcePath; subjectPackageId?; values?; inheritedValues?; sourceClosure?; publicationGeneration? }`

| Member | Required | Type |
|---|---|---|
| `definition` | yes | `AnyScriptablePackDefinition` |
| `sourcePath` | yes | `string` |
| `subjectPackageId` | no | `PackageId` |
| `values` | no | `Readonly<Record<string, unknown>>` |
| `inheritedValues` | no | `Readonly<Record<string, PackParameterValue>>` |
| `sourceClosure` | no | `readonly ScriptablePackSourceClosureEntry[]` |
| `publicationGeneration` | no | `number` |

### ScriptablePackBuildWorklistOptions

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackBuildWorklistOptions { cookers? }`

| Member | Required | Type |
|---|---|---|
| `cookers` | no | `readonly NativeCooker[]` |

### ScriptablePackBuildWorklistProduct

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackBuildWorklistProduct { products; buildProducts; stagedOutputs; iterations }`

| Member | Required | Type |
|---|---|---|
| `products` | yes | `readonly TerminalImportProduct<unknown>[]` |
| `buildProducts` | yes | `readonly ScriptablePackBuildProduct[]` |
| `stagedOutputs` | yes | `readonly ScriptablePackStagedOutput[]` |
| `iterations` | yes | `number` |

### ScriptablePackDomainError

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackDomainError { code; expected; hint; detail? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | no | `unknown` |

### ScriptablePackExternalImportOptions

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackExternalImportOptions { importerRegistry; fsForImport }`
- **Summary**: Build-time capabilities required to expose ordinary Meta products to a Pack.

| Member | Required | Type |
|---|---|---|
| `importerRegistry` | yes | `ImporterRegistry` |
| `fsForImport` | yes | `ImportRunnerFs` |

### scriptablePackFingerprint

- **Kind**: `function`
- **Signature**: `(value: unknown) => string`

### ScriptablePackInput

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackInput { sourcePath; displaySourcePath; definition; sourceClosure; publicationGeneration; policy; transportIdentity?; subjectPackageId?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `sourcePath` | yes | `string` |
| `displaySourcePath` | yes | `string` |
| `definition` | yes | `AnyScriptablePackDefinition` |
| `sourceClosure` | yes | `readonly ScriptablePackSourceClosureEntry[]` |
| `publicationGeneration` | yes | `number` |
| `policy` | yes | `\| PackageFinalizePolicy \| ((product: ScriptablePackBuildProduct) => PackageFinalizePolicy)` |
| `transportIdentity` | no | `string` |
| `subjectPackageId` | no | `PackageIdType` |
| `values` | no | `Readonly<Record<string, unknown>>` |
| `inheritedValues` | no | `Readonly< Record<string, PackParameterValue> >` |

### ScriptablePackProductionOptions

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackProductionOptions { sources; buildCacheRoot?; cacheIdentityRoot?; buildCacheSeedRoot?; declaredExternalOutputs?; assetSource?; cookers?; availableGuids?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `sources` | yes | `readonly ScriptablePackInput[]` |
| `buildCacheRoot` | no | `string` |
| `cacheIdentityRoot` | no | `string` |
| `buildCacheSeedRoot` | no | `string` |
| `declaredExternalOutputs` | no | `readonly ScriptablePackStagedOutput[]` |
| `assetSource` | no | `ScriptablePackAssetSnapshotSource` |
| `cookers` | no | `readonly NativeCooker[]` |
| `availableGuids` | no | `ReadonlySet<string>` |
| `availableKinds` | no | `ReadonlyMap<string, string>` |
| `incomingRefs` | no | `ReadonlyMap<string, readonly string[]>` |
| `maxPasses` | no | `number` |
| `maxConcurrency` | no | `number` |
| `onProgress` | no | `ScriptablePackBuildWorklistOptions['onProgress']` |

### ScriptablePackSnapshotError

- **Kind**: `type`
- **Signature**: `type ScriptablePackSnapshotError = | AssetError | ImportError | PackAuthoringError | ScriptablePackDomainError`

### ScriptablePackSourceClosureEntry

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSourceClosureEntry { path; digest }`
- **Summary**: Source closure evidence used to fence one isolated build generation.

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `digest` | yes | `string` |

### ScriptablePackStagedOutput

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackStagedOutput { guid; sourceKey; asset; digest? }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `AssetGuidType` |
| `sourceKey` | yes | `string` |
| `asset` | yes | `PackOutput` |
| `digest` | no | `string` |

### ScriptablePackStagedOwner

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackStagedOwner { id; guids; build }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `guids` | yes | `readonly AssetGuidType[]` |
| `build` | yes | `(source: ScriptablePackAssetSnapshotSource) => Promise<Result<readonly ScriptablePackStagedOutput[], Scrip…` |

### ScriptablePackStagedSnapshotOptions

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackStagedSnapshotOptions { generation; owners; declaredExternalOutputs?; missingOwner? }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `owners` | yes | `readonly ScriptablePackStagedOwner[]` |
| `declaredExternalOutputs` | no | `readonly ScriptablePackStagedOutput[]` |
| `missingOwner` | no | `(guid: string) => AssetError` |

### ScriptablePackTransportPaths

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackTransportPaths { packagePath; artifactPath; receiptPath }`

| Member | Required | Type |
|---|---|---|
| `packagePath` | yes | `string` |
| `artifactPath` | yes | `(path: string) => string` |
| `receiptPath` | yes | `(guid: string) => string` |

### ScriptablePackTransportSink

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackTransportSink { writePackage; writeArtifact; writeReceipt }`

| Member | Required | Type |
|---|---|---|
| `writePackage` | yes | `(path: string, body: string) => void \| Promise<void>` |
| `writeArtifact` | yes | `(path: string, bytes: Uint8Array, mimeType: string) => void \| Promise<void>` |
| `writeReceipt` | yes | `(path: string, body: string) => void \| Promise<void>` |

### SHADER_RESERVED_IMPORTER_KEY

- **Kind**: `const`
- **Signature**: `"shader"`
- **Summary**: Reserved `meta.importer` key consumed by vite-plugin-shader, not the import runner.

### SkeletonAsset

- **Kind**: `interface`
- **Signature**: `interface SkeletonAsset { kind; inverseBindMatrices; jointCount; bounds?; shadowCapsules? }`
- **Summary**: Skeleton asset POD shape — pure rig data, no mesh attachment.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'skeleton'` |
| `inverseBindMatrices` | yes | `Float32Array` |
| `jointCount` | yes | `number` |
| `bounds` | no | `Float32Array` |
| `shadowCapsules` | no | `ShadowCapsuleSet` |

### SkinAsset

- **Kind**: `interface`
- **Signature**: `interface SkinAsset { kind; skeletonGuid; jointPaths }`
- **Summary**: Skin sub-asset — the binding between a skeleton and a scene node hierarchy.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'skin'` |
| `skeletonGuid` | yes | `string` |
| `jointPaths` | yes | `readonly string[]` |

### sourceDeclarationForCatalogPath

- **Kind**: `function`
- **Signature**: `(sourcePath: string, declarations: ReadonlyMap<string, ScanSourceDeclaration>, sourceIdentityFor?: (sourcePath: string) => string, cwd?: any) => CatalogSourceDeclaration | undefined`
- **Summary**: Resolve a Catalog row's logical source locator back to its physical scanner declaration.

### sourcePackageAssetsByGuid

- **Kind**: `function`
- **Signature**: `(source: SourcePackageProduct) => ReadonlyMap<string, ImportedAsset<unknown>>`

### SourcePackageBuildDdc

- **Kind**: `interface`
- **Signature**: `interface SourcePackageBuildDdc { products; producerIdentity; identityRoot; isCurrent? }`
- **Summary**: Meta uses the ordinary Pack product DDC, with the host's sealed producer identity.

| Member | Required | Type |
|---|---|---|
| `products` | yes | `ScriptablePackBuildProductCache` |
| `producerIdentity` | yes | `string` |
| `identityRoot` | yes | `string` |
| `isCurrent` | no | `() => Promise<boolean>` |

### SourcePackageClosureDetail

- **Kind**: `interface`
- **Signature**: `interface SourcePackageClosureDetail { stage; declaredGuids; producedGuids; missingGuids; unexpectedGuids; duplicateGuids }`

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `'closure'` |
| `declaredGuids` | yes | `readonly string[]` |
| `producedGuids` | yes | `readonly string[]` |
| `missingGuids` | yes | `readonly string[]` |
| `unexpectedGuids` | yes | `readonly string[]` |
| `duplicateGuids` | yes | `readonly string[]` |

### SourcePackageClosureError

- **Kind**: `interface`
- **Signature**: `interface SourcePackageClosureError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'source-package-guid-closure-mismatch'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `SourcePackageClosureDetail` |

### sourcePackageError

- **Kind**: `function`
- **Signature**: `(code: SourcePackageErrorCode, context: SourcePackageErrorContext, detail: Omit<SourcePackageErrorDetail, keyof SourcePackageErrorContext>) => SourcePackageError`

### SourcePackageError

- **Kind**: `interface`
- **Signature**: `interface SourcePackageError {  }`

### SourcePackageErrorCode

- **Kind**: `type`
- **Signature**: `type SourcePackageErrorCode = keyof typeof SOURCE_PACKAGE_ERROR_POLICY`

### SourcePackageErrorContext

- **Kind**: `interface`
- **Signature**: `interface SourcePackageErrorContext { sourceMeta; anchorGuid; affectedGuids; producer; importer }`

| Member | Required | Type |
|---|---|---|
| `sourceMeta` | yes | `string` |
| `anchorGuid` | yes | `string` |
| `affectedGuids` | yes | `readonly string[]` |
| `producer` | yes | `string` |
| `importer` | yes | `string` |

### SourcePackageErrorDetail

- **Kind**: `interface`
- **Signature**: `interface SourcePackageErrorDetail { stage; reason?; missing?; unexpected?; registeredImporters?; ddcError?; ddcCommitResult? }`

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `SourcePackageErrorStage` |
| `reason` | no | `string` |
| `missing` | no | `readonly string[]` |
| `unexpected` | no | `readonly string[]` |
| `registeredImporters` | no | `readonly string[]` |
| `ddcError` | no | `DdcBrowserError` |
| `ddcCommitResult` | no | `Exclude<DdcCommitResult['result'], 'current'>` |

### SourcePackageErrorStage

- **Kind**: `type`
- **Signature**: `type SourcePackageErrorStage = | 'meta' | 'importer' | 'conversion' | 'closure' | 'ddc' | 'route-integrity'`

### SourcePackageProducerInput

- **Kind**: `interface`
- **Signature**: `interface SourcePackageProducerInput { meta; registry; fs; cookers?; ddc? }`

| Member | Required | Type |
|---|---|---|
| `meta` | yes | `RunImportMeta` |
| `registry` | yes | `ImporterRegistry` |
| `fs` | yes | `ImportRunnerFs` |
| `cookers` | no | `readonly NativeCooker[]` |
| `ddc` | no | `SourcePackageBuildDdc` |

### SourcePackageProducerResult

- **Kind**: `type`
- **Signature**: `type SourcePackageProducerResult = | { readonly ok: true; readonly value: SourcePackageProduct } | { readonly ok: false; readonly error: SourcePackageClosureError | ImportError }`

### SourcePackageProduct

- **Kind**: `interface`
- **Signature**: `interface SourcePackageProduct { anchorGuid; declaredGuids; product }`

| Member | Required | Type |
|---|---|---|
| `anchorGuid` | yes | `string` |
| `declaredGuids` | yes | `readonly string[]` |
| `product` | yes | `ImportProduct<unknown>` |

### StagedImportPublication

- **Kind**: `interface`
- **Signature**: `interface StagedImportPublication { input; ddc; key; head; catalog; revision }`

| Member | Required | Type |
|---|---|---|
| `input` | yes | `ImportPublicationInput` |
| `ddc` | yes | `StagedSourcePackageDdc` |
| `key` | yes | `string` |
| `head` | yes | `DdcHead` |
| `catalog` | yes | `readonly CatalogEntry[]` |
| `revision` | yes | `ResourceRevision` |

### StagedImportPublicationResult

- **Kind**: `type`
- **Signature**: `type StagedImportPublicationResult = | { readonly ok: true; readonly candidate: StagedImportPublication } | { readonly ok: false; readonly error: ImportPublicationError; readonly head: DdcHead }`

### stageImportPublication

- **Kind**: `function`
- **Signature**: `(input: ImportPublicationInput) => Promise<StagedImportPublicationResult>`

### stageRuntimePackOutput

- **Kind**: `function`
- **Signature**: `(asset: Pick<DirectPackJson["assets"][string], "kind" | "payload" | "refs"> & { readonly guid: string; readonly artifacts?: Readonly<Record<string, ImportedArtifactBody>>; }, blobs: Record<string, Pa…`
- **Summary**: Assemble an already produced output using the caller's byte ownership and hash policy.

### TerminalImportProduct

- **Kind**: `interface`
- **Signature**: `interface TerminalImportProduct { refs; artifacts; receipts; diagnostics; sourceRevision; sourceKey? }`

| Member | Required | Type |
|---|---|---|
| `refs` | yes | `readonly AssetRef[]` |
| `artifacts` | yes | `Readonly<Record<string, ImportedArtifactBody>>` |
| `receipts` | yes | `readonly CookReceipt[]` |
| `diagnostics` | yes | `readonly unknown[]` |
| `sourceRevision` | yes | `string` |
| `sourceKey` | no | `string` |

### TextureAsset

- **Kind**: `interface`
- **Signature**: `interface TextureAsset { kind; shape; format; data; encoding?; colorSpace; mips; skippableMips? }`
- **Summary**: One logical texture identity; shape and mips are the only dimension facts.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture'` |
| `shape` | yes | `TextureShape` |
| `format` | yes | `GPUTextureFormat` |
| `data` | yes | `Uint8Array` |
| `encoding` | no | `'basis' \| 'ktx2'` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |
| `mips` | yes | `TextureMipPolicy` |
| `skippableMips` | no | `boolean` |

### textureAssetOutputProducer

- **Kind**: `const`
- **Signature**: `AssetOutputProducer`

### TilesetAsset

- **Kind**: `interface`
- **Signature**: `interface TilesetAsset { kind; atlases; tileWidth; tileHeight; columns; rows; atlasSizes?; regions, … (+1) }`
- **Summary**: Shared runtime tile definitions.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'tileset'` |
| `atlases` | yes | `readonly (AssetGuid \| string \| AssetHandle<'texture'>)[]` |
| `tileWidth` | yes | `number` |
| `tileHeight` | yes | `number` |
| `columns` | yes | `number` |
| `rows` | yes | `number` |
| `atlasSizes` | no | `readonly TilesetAtlasSize[]` |
| `regions` | yes | `readonly TilesetRegion[]` |
| `tiles` | yes | `readonly TilesetTileEntry[]` |

### validateIesProfilePayload

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<IesProfileAsset, Error>`

### validateLightmapUvs

- **Kind**: `function`
- **Signature**: `(levels: readonly [MeshAsset, ...MeshAsset[]], uvSet?: LightmapUvSet) => Result<LightmapUvStorage, LightmapUvError>`
- **Summary**: Validate the lightmap UV set of a baked mesh across its LOD chain, LOD0 first.

### validateMeshLodContract

- **Kind**: `function`
- **Signature**: `(input: MeshLodContractInput) => Result<Readonly<{ lods: readonly Readonly<{ meshGuid: string; screenSize: number; }>[]; }>, MeshLodContractError>`

### VideoAsset

- **Kind**: `interface`
- **Signature**: `interface VideoAsset { kind; url }`
- **Summary**: Video asset POD shape -- pure `{url}` descriptor.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'video'` |
| `url` | yes | `string` |
