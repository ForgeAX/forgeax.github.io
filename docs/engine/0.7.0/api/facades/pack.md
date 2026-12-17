# @forgeax/engine/pack

> ForgeAX Engine 0.7.0 · Tier: `game` · 148 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack';
```

## Exports

### ANIMATION_CLIP_SAMPLES_ARTIFACT

- **Kind**: `const`
- **Signature**: `"animation-clip/samples.bin"`
- **Summary**: Artifact key holding every numeric sampler array of one animation clip.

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

### AnimationClipSampleWindow

- **Kind**: `interface`
- **Signature**: `interface AnimationClipSampleWindow { offset; count }`
- **Summary**: Element window into the clip's little-endian f32 samples artifact.

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `count` | yes | `number` |

### AnimationGraph

- **Kind**: `interface`
- **Signature**: `interface AnimationGraph { kind; nodes; root }`
- **Summary**: AnimationGraph asset POD — a Clip/Blend/Add DAG with per-node static weights.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'animation-graph'` |
| `nodes` | yes | `readonly AnimationGraphNode[]` |
| `root` | yes | `number` |

### AnyScriptablePackDefinition

- **Kind**: `type`
- **Signature**: `type AnyScriptablePackDefinition = | ScriptablePackDefinition<PackParameterList> | ScriptablePackDefinition<undefined>`
- **Summary**: Union used only at orchestration boundaries that accept either source form.

### ArtifactPathContext

- **Kind**: `interface`
- **Signature**: `interface ArtifactPathContext { packageRoot; guid; artifactKey }`

| Member | Required | Type |
|---|---|---|
| `packageRoot` | yes | `string` |
| `guid` | yes | `string` |
| `artifactKey` | yes | `string` |

### Asset

- **Kind**: `type`
- **Signature**: `type Asset = | PluginAsset | MeshAsset | TextureAsset | GpuTextureAsset | TextureGeneratorAsset | EquirectAsset | SamplerAsset | MaterialAsset | SceneAsset | SkeletonAsset | ClothAsset | SoftBodyAsse…`
- **Summary**: Asset discriminated union - 13 variants keyed on `.kind`.

### AssetGuid

- **Kind**: `const`
- **Signature**: `{ readonly parse: (dashForm: string) => GuidResult<AssetGuid, PackError>; readonly format: (guid: AssetGuid) => string; readonly equals: (a: AssetGuid, b: AssetGuid) => boolean; readonly random: () =…`
- **Summary**: Asset byte identity is declared by the realm-neutral Types contract.

### AssetReader

- **Kind**: `interface`
- **Signature**: `interface AssetReader { readByGuid }`
- **Summary**: AssetReader is intentionally a small, realm-neutral source boundary.

| Member | Required | Type |
|---|---|---|
| `readByGuid` | yes | `(guid: AssetGuidBrand) => Promise<Result<TAsset, ScriptablePackReadError>>` |

### AudioClipAsset

- **Kind**: `type`
- **Signature**: `type AudioClipAsset = { readonly kind: 'audio'; readonly sourceKey: string; readonly mediaType: `audio/${string}`; } & ( | { readonly bytes: Uint8Array; readonly stream?: never } | { readonly bytes?:…`

### checkMaterialProgramSetDigest

- **Kind**: `function`
- **Signature**: `<RecordType extends CookedMaterialRecord | SourceCookedMaterialRecord>(record: RecordType) => Result<RecordType, MaterialCookRecordError>`
- **Summary**: Recompute a record's program-set digest against its resolved passes.

### collectMaterialCookRefs

- **Kind**: `function`
- **Signature**: `(material: Partial<MaterialAsset>) => MaterialCookRefs`

### CompactCatalogWire

- **Kind**: `interface`
- **Signature**: `interface CompactCatalogWire { schemaVersion; entries; publications; projections }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'pack-index-tables/1'` |
| `entries` | yes | `readonly (Omit<CatalogEntry, 'publication' \| 'projection'> & { readonly publicationIndex?: number; …` |
| `publications` | yes | `readonly AssetPublicationEnvelope[]` |
| `projections` | yes | `readonly CatalogProjection[]` |

### CookedMaterialRecord

- **Kind**: `interface`
- **Signature**: `interface CookedMaterialRecord { schemaVersion; guid; authored?; materialGuid?; publicationGeneration?; specializationKey?; programs; artifactDigest?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'material-cook/5'` |
| `guid` | yes | `string` |
| `authored` | no | `MaterialAsset` |
| `materialGuid` | no | `string` |
| `publicationGeneration` | no | `number` |
| `specializationKey` | no | `string` |
| `programs` | yes | `readonly MaterialCookProgram[]` |
| `artifactDigest` | no | `string` |
| `sourceClosure` | no | `readonly string[]` |
| `parameterContract` | no | `MaterialParameterContract` |
| `resolved` | yes | `{ readonly passes: readonly MaterialPass[]; readonly parameters: readonly MaterialParameter[]; read…` |
| `refs` | yes | `MaterialCookRefs` |
| `receipt` | yes | `MaterialCookReceipt` |

### createMaterialArtifactDigest

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => string`

### createMaterialCookIdentity

- **Kind**: `function`
- **Signature**: `(input: MaterialCookIdentityInput) => MaterialCookIdentity`

### createMaterialProgramSetDigest

- **Kind**: `function`
- **Signature**: `(programs: readonly MaterialCookProgram<MaterialCookArtifactIdentity>[], passes: readonly MaterialPass[]) => string`
- **Summary**: Covers every selection and artifact while excluding transport copies of the bytes.

### createPackAuthoringGateway

- **Kind**: `function`
- **Signature**: `<TResult = unknown>(port: PackAuthoringGatewayPort<TResult>) => PackAuthoringGatewayPort<TResult>`
- **Summary**: One idempotent gateway wrapper shared by Editor and CLI adapters.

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

### decodeMeshBinHeader

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, sourceKey?: string) => MeshBinHeaderResult`

### decodeMeshBinMorphs

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, vertexCount: number, masks: unknown) => ReadonlyArray<Record<string, Float32Array>> | undefined`
- **Summary**: Decode v5 morph lanes into private arrays; both mesh readers use this wire contract.

### definePack

- **Kind**: `function`
- **Signature**: `{ (definition: NoParameterPackInput): ScriptablePackDefinition<undefined>; <const TParameters extends NonEmptyParameters>(definition: ScriptablePackDefinitionInput<TParameters>): ScriptablePackDefini…`
- **Summary**: Define the only executable authoring shape.

### definePackageId

- **Kind**: `function`
- **Signature**: `(value: string | PackageId) => PackageId`
- **Summary**: Convert a UUID literal into the distinct Pack-level identity brand.

### diffTopology

- **Kind**: `function`
- **Signature**: `(previous: readonly ImportedOutputDeclaration[], next: readonly ImportedOutputDeclaration[]) => TopologyDiff`
- **Summary**: Match importer output declarations without treating sourceIndex or array position as identity.

### DirectPackAssetProjection

- **Kind**: `interface`
- **Signature**: `interface DirectPackAssetProjection { guid; sourceKey }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `sourceKey` | yes | `string` |

### DirectPackJson

- **Kind**: `interface`
- **Signature**: `interface DirectPackJson { schemaVersion; packageId; assets }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'3.0.0'` |
| `packageId` | yes | `string` |
| `assets` | yes | `Readonly< Record<string, Omit<DirectPackJsonAsset, 'refs'> & { readonly refs?: readonly string[] }>…` |

### DirectPackJsonAsset

- **Kind**: `interface`
- **Signature**: `interface DirectPackJsonAsset { kind; payload; refs; name?; artifacts? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `payload` | yes | `Readonly<Record<string, unknown>>` |
| `refs` | yes | `readonly string[]` |
| `name` | no | `string` |
| `artifacts` | no | `Readonly<Record<string, Readonly<Record<string, unknown>>>>` |

### DirectPackProjection

- **Kind**: `interface`
- **Signature**: `interface DirectPackProjection { packageId; assets }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `string` |
| `assets` | yes | `readonly DirectPackAssetProjection[]` |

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

### isScriptablePackAssetKind

- **Kind**: `function`
- **Signature**: `(value: string) => value is ScriptablePackAssetKind`

### isStandardMaterialRecord

- **Kind**: `function`
- **Signature**: `(record: Pick<CookedMaterialRecord, "resolved">) => boolean`

### isStandardRootModule

- **Kind**: `function`
- **Signature**: `(module: string) => boolean`
- **Summary**: Shared ownership predicate for Standard authoring and publication.

### isValidPackSourceKey

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is string`

### MaterialAsset

- **Kind**: `type`
- **Signature**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **Summary**: One authored material subject.

### MaterialCookArtifact

- **Kind**: `interface`
- **Signature**: `interface MaterialCookArtifact { bytes }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |

### MaterialCookIdentity

- **Kind**: `interface`
- **Signature**: `interface MaterialCookIdentity { materialContractDigest; sourceRevision; sourceClosureDigest; layoutIdentity; programIdentity; pipelineIdentity; materialPublicationIdentity; cookIdentity, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `materialContractDigest` | yes | `string` |
| `sourceRevision` | yes | `string` |
| `sourceClosureDigest` | yes | `string` |
| `layoutIdentity` | yes | `string` |
| `programIdentity` | yes | `string` |
| `pipelineIdentity` | yes | `string` |
| `materialPublicationIdentity` | yes | `string` |
| `cookIdentity` | yes | `string` |
| `compilerFingerprint` | yes | `string` |
| `wasm` | yes | `MaterialCookWasmProvenance` |
| `artifactDigest` | yes | `string` |
| `valueGeneration` | yes | `number` |
| `dependencyGeneration` | yes | `number` |
| `cookGeneration` | yes | `number` |

### MaterialCookIdentityExpectation

- **Kind**: `interface`
- **Signature**: `interface MaterialCookIdentityExpectation { layoutIdentity?; artifactDigest?; inputDigest? }`

| Member | Required | Type |
|---|---|---|
| `layoutIdentity` | no | `string` |
| `artifactDigest` | no | `string` |
| `inputDigest` | no | `string` |

### MaterialCookIdentityInput

- **Kind**: `type`
- **Signature**: `type MaterialCookIdentityInput = Omit<MaterialCookIdentity, 'cookIdentity'>`

### MaterialCookProgram

- **Kind**: `interface`
- **Signature**: `interface MaterialCookProgram { specializationKey; artifact; selections }`
- **Summary**: Programs are derived artifacts, never independently authored assets.

| Member | Required | Type |
|---|---|---|
| `specializationKey` | yes | `string` |
| `artifact` | yes | `Artifact` |
| `selections` | yes | `readonly { readonly pass: string; readonly context: MaterialCookProgramContext; readonly address?: …` |

### MaterialCookProgramContext

- **Kind**: `type`
- **Signature**: `type MaterialCookProgramContext = MaterialCookRasterContext | MaterialCookRayContext`

### MaterialCookRasterContext

- **Kind**: `interface`
- **Signature**: `interface MaterialCookRasterContext { backend; capability; pipeline; visibleSurface?; viewClipping?; lodCoverage?; inlineReflection?; geometry, … (+4) }`
- **Summary**: Domain-owned inputs used to select a raster material program.

| Member | Required | Type |
|---|---|---|
| `backend` | yes | `'webgpu' \| 'webgl2' \| 'wgpu-native'` |
| `capability` | yes | `\| 'storage-buffer-minimum' \| 'storage-buffer-projector' \| 'storage-buffer' \| 'storage-buffer-atmosp…` |
| `pipeline` | yes | `'forward' \| 'deferred'` |
| `visibleSurface` | no | `true` |
| `viewClipping` | no | `true` |
| `lodCoverage` | no | `true` |
| `inlineReflection` | no | `true` |
| `geometry` | yes | `'mesh' \| 'skinned' \| 'sprite' \| 'sprite-instances' \| 'terrain'` |
| `pass` | yes | `'forward' \| 'shadow' \| 'depth'` |
| `profile` | yes | `'forgeax-material-wgsl-v1'` |
| `toolchain` | yes | `'naga-oil'` |
| `instrumentation` | yes | `'none' \| 'validation'` |

### MaterialCookRayContext

- **Kind**: `type`
- **Signature**: `type MaterialCookRayContext = { readonly backend: 'webgpu' | 'wgpu-native'; readonly capability: 'storage-buffer'; readonly pipeline: 'ray'; readonly geometry: 'mesh'; readonly toolchain: 'naga-oil';…`
- **Summary**: The authored Surface evaluated at a ray hit or Card capture.

### MaterialCookReceipt

- **Kind**: `interface`
- **Signature**: `interface MaterialCookReceipt { schemaVersion; sourceClosure; profile; compilerVersion; identity; derivedInterface }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'material-cook/5'` |
| `sourceClosure` | yes | `readonly string[]` |
| `profile` | yes | `string` |
| `compilerVersion` | yes | `string` |
| `identity` | yes | `MaterialCookIdentity` |
| `derivedInterface` | yes | `{ readonly layoutIdentity: string; readonly layerPlanIdentity?: string; }` |

### MaterialCookRecordError

- **Kind**: `interface`
- **Signature**: `interface MaterialCookRecordError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-cook-record-invalid'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly field: string; readonly actual?: unknown; readonly action: string; }` |

### MaterialCookRefs

- **Kind**: `interface`
- **Signature**: `interface MaterialCookRefs { parent; textures; samplers; modules }`

| Member | Required | Type |
|---|---|---|
| `parent` | yes | `readonly string[]` |
| `textures` | yes | `readonly string[]` |
| `samplers` | yes | `readonly string[]` |
| `modules` | yes | `readonly string[]` |

### MaterialCookWasmProvenance

- **Kind**: `interface`
- **Signature**: `interface MaterialCookWasmProvenance { sourceContentKey; artifactSha256; glueSha256 }`

| Member | Required | Type |
|---|---|---|
| `sourceContentKey` | yes | `string` |
| `artifactSha256` | yes | `string` |
| `glueSha256` | yes | `string` |

### materialLayerPlanIdentity

- **Kind**: `function`
- **Signature**: `(record: Pick<CookedMaterialRecord, "resolved">) => string | undefined`
- **Summary**: Recompute the Standard layer identity from the admitted resolved root.

### materialProgramContextKey

- **Kind**: `function`
- **Signature**: `(context: MaterialCookProgramContext) => string`
- **Summary**: Canonical context key shared by publication validation and runtime selection.

### MESH_BIN_DIGEST_BYTES

- **Kind**: `const`
- **Signature**: `32`

### MESH_BIN_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `80`

### MESH_BIN_MORPH_CHANNELS

- **Kind**: `const`
- **Signature**: `readonly [{ readonly key: "position"; readonly mask: 1; readonly components: 3; }, { readonly key: "normal"; readonly mask: 2; readonly components: 3; }, { readonly key: "tangent"; readonly mask: 4; …`
- **Summary**: Low bits declare channels; corresponding bits shifted by three elide all-positive-zero lanes.

### MESH_BIN_PROJECTION_VERSION

- **Kind**: `const`
- **Signature**: `1`

### MESH_BIN_VERSION

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Canonical mesh binary wire facts shared by build-time and runtime owners.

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

### MeshBinContractError

- **Kind**: `interface`
- **Signature**: `interface MeshBinContractError { code; subject; sourceKey; expected; actual; recovery }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'mesh-bin-header-truncated' \| 'mesh-bin-version-unsupported' \| 'mesh-bin-header-invalid'` |
| `subject` | yes | `'mesh-bin'` |
| `sourceKey` | yes | `string` |
| `expected` | yes | `string` |
| `actual` | yes | `string` |
| `recovery` | yes | `string` |

### MeshBinHeader

- **Kind**: `interface`
- **Signature**: `interface MeshBinHeader { version; projectionVersion; mask; digest; stride; vertexCount; vertexBytes; indexCount, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `4 \| 5 \| 6 \| 7 \| 8` |
| `projectionVersion` | yes | `1` |
| `mask` | yes | `number` |
| `digest` | yes | `string` |
| `stride` | yes | `number` |
| `vertexCount` | yes | `number` |
| `vertexBytes` | yes | `number` |
| `indexCount` | yes | `number` |
| `indexWidth` | yes | `0 \| 2 \| 4` |
| `indexBytes` | yes | `number` |
| `jsonBytes` | yes | `number` |
| `morphBytes` | yes | `number` |

### MeshBinHeaderResult

- **Kind**: `type`
- **Signature**: `type MeshBinHeaderResult = | { readonly ok: true; readonly value: MeshBinHeader } | { readonly ok: false; readonly error: MeshBinContractError }`

### normalizeParameterValue

- **Kind**: `function`
- **Signature**: `(parameter: PackParameterDefinition, value: unknown, propertyPath: string) => Result<PackParameterValue, PackAuthoringError>`

### PACK_AUTHORING_OPERATION_DESCRIPTORS

- **Kind**: `const`
- **Signature**: `readonly [{ readonly id: "asset.list"; readonly domain: "asset"; readonly readOnly: true; readonly requiresRevision: false; }, { readonly id: "asset.inspect"; readonly domain: "asset"; readonly readO…`
- **Summary**: Operation semantics are owned here; adapters derive discovery from these facts.

### PACK_AUTHORING_OPERATION_IDS

- **Kind**: `const`
- **Signature**: `("asset.list" | "asset.inspect" | "asset.resolve" | "asset.verify" | "asset.source.create" | "asset.source.clone" | "asset.source.import" | "asset.source.instance.create" | "asset.source.values.apply…`

### PACK_PARAMETER_TYPES

- **Kind**: `const`
- **Signature**: `readonly ["bool", "u32", "i32", "f32", "f64", "string", "enum", "vec2", "vec3", "vec4", "color", "asset-guid"]`

### PACK_SOURCE_KEY_RE

- **Kind**: `const`
- **Signature**: `RegExp`
- **Summary**: Stable author-owned output identity.

### PackageId

- **Kind**: `const`
- **Signature**: `{ readonly parse: (dashForm: string) => GuidResult<PackageId, PackError>; readonly format: (value: PackageId) => string; readonly random: () => PackageId; }`
- **Summary**: Pack-level identity.

### PackAuthoringError

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringError { code; expected; hint; actual?; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `PackAuthoringErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `actual` | no | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### PackAuthoringErrorCode

- **Kind**: `type`
- **Signature**: `type PackAuthoringErrorCode = | 'pack-module-not-found' | 'pack-package-id-invalid' | 'pack-package-id-collision' | 'pack-source-key-invalid' | 'pack-guid-collision' | 'pack-parent-not-found' | 'pack…`

### PackAuthoringGatewayPort

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringGatewayPort { execute; dispose? }`

| Member | Required | Type |
|---|---|---|
| `execute` | yes | `(operation: PackAuthoringOperation) => Promise<Result<TResult, PackAuthoringError>>` |
| `dispose` | no | `() => void` |

### PackAuthoringOperation

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringOperation { parametersOnly?; draft?; requestId; expectedRevision?; operation; subject?; sourcePath?; sourceRoot?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `parametersOnly` | no | `boolean` |
| `draft` | no | `PackDraftRequest` |
| `requestId` | yes | `string` |
| `expectedRevision` | no | `string` |
| `operation` | yes | `PackAuthoringOperationId` |
| `subject` | no | `string` |
| `sourcePath` | no | `string` |
| `sourceRoot` | no | `string` |
| `targetPath` | no | `string` |
| `packageId` | no | `string` |
| `parentPackageId` | no | `string` |
| `parent` | no | `string` |
| `sourceKey` | no | `string` |
| `values` | no | `Readonly<Record<string, unknown>>` |
| `format` | no | `'pack.ts' \| 'pack.json'` |
| `initialAssets` | no | `Readonly<Record<string, DirectPackJsonAsset>>` |
| `parameters` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `require` | no | `'identity' \| 'present' \| 'ready'` |

### PackAuthoringOperationId

- **Kind**: `type`
- **Signature**: `type PackAuthoringOperationId = (typeof PACK_AUTHORING_OPERATION_DESCRIPTORS)[number]['id']`

### PackAuthoringOperationResult

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringOperationResult { draft?; operation; requestId; schemaVersion?; sourcePath?; targetPath?; revision?; packageId?, … (+19) }`

| Member | Required | Type |
|---|---|---|
| `draft` | no | `PackDraftSnapshot \| PackDraftUpdate \| { readonly closed: string }` |
| `operation` | yes | `PackAuthoringOperationId` |
| `requestId` | yes | `string` |
| `schemaVersion` | no | `AssetVerificationReport['schemaVersion']` |
| `sourcePath` | no | `string` |
| `targetPath` | no | `string` |
| `revision` | no | `string` |
| `packageId` | no | `string` |
| `parentPackageId` | no | `string` |
| `sourceKey` | no | `string` |
| `guid` | no | `string` |
| `format` | no | `'pack.ts' \| 'pack.json' \| 'direct' \| 'instance'` |
| `status` | no | `PackAuthoringResolutionStatus` |
| `kind` | no | `string` |
| `parameters` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `values` | no | `Readonly<Record<string, unknown>>` |
| `payload` | no | `Readonly<Record<string, unknown>>` |
| `catalogSubject` | no | `Readonly<Record<string, unknown>>` |
| `effectiveValues` | no | `Readonly<Record<string, unknown>>` |
| `parentChain` | no | `readonly string[]` |
| `assets` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `sources` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `diagnostics` | no | `readonly { readonly sourcePath: string; readonly error: PackAuthoringError; }[]` |
| `capabilities` | no | `readonly PackAuthoringOperationId[]` |
| `snapshot` | no | `{ readonly sourceCount: number; readonly assetCount: number; }` |
| `scope` | no | `AssetVerificationReport['scope']` |
| `summary` | no | `AssetVerificationReport['summary']` |

### PackAuthoringResolutionStatus

- **Kind**: `type`
- **Signature**: `type PackAuthoringResolutionStatus = 'identity' | 'present' | 'ready'`

### PackBuildContextWithoutParameters

- **Kind**: `interface`
- **Signature**: `interface PackBuildContextWithoutParameters { packageId }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |

### PackBuildContextWithParameters

- **Kind**: `interface`
- **Signature**: `interface PackBuildContextWithParameters { packageId; values }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |
| `values` | yes | `PackBuildParameterValues<TParameters>` |

### PackBuildParameterValues

- **Kind**: `type`
- **Signature**: `type PackBuildParameterValues = PackParameterValues<Exclude<T[number], { readonly apply: PackParameterBinding }>[]>`

### PackBuildReadContext

- **Kind**: `interface`
- **Signature**: `interface PackBuildReadContext { task?; readByGuid }`

| Member | Required | Type |
|---|---|---|
| `task` | no | `Pick<TaskContext, 'aborted' \| 'yield'>` |
| `readByGuid` | yes | `(guid: AssetGuid) => Promise<Result<TAsset, unknown>>` |

### PackBuildResult

- **Kind**: `type`
- **Signature**: `type PackBuildResult = | Result<PackOutputMap, TError> | Promise<Result<PackOutputMap, TError>>`

### PackCookSource

- **Kind**: `interface`
- **Signature**: `interface PackCookSource { kind; execution; source }`
- **Summary**: Build-only custom source.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `execution` | yes | `'cooked'` |
| `source` | yes | `unknown` |

### PackDirectSubject

- **Kind**: `interface`
- **Signature**: `interface PackDirectSubject { format; packageId }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'direct'` |
| `packageId` | yes | `PackageId` |

### PackInstanceJson

- **Kind**: `interface`
- **Signature**: `interface PackInstanceJson { schemaVersion; packageId; parent; values }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'3.0.0'` |
| `packageId` | yes | `string` |
| `parent` | yes | `string` |
| `values` | yes | `Readonly<Record<string, unknown>>` |

### PackOutput

- **Kind**: `type`
- **Signature**: `type PackOutput = Asset | PluginAssetSource | ParticleEffectAssetSource | PackCookSource`

### PackOutputMap

- **Kind**: `type`
- **Signature**: `type PackOutputMap = Readonly<Record<string, PackOutput>>`

### PackParameterBinding

- **Kind**: `interface`
- **Signature**: `interface PackParameterBinding { asset; path }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `string` |
| `path` | yes | `readonly string[]` |

### PackParameterDefinition

- **Kind**: `interface`
- **Signature**: `interface PackParameterDefinition { name; type; default; minimum?; maximum?; values?; kind?; apply? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `TName` |
| `type` | yes | `TType` |
| `default` | yes | `TDefault` |
| `minimum` | no | `number` |
| `maximum` | no | `number` |
| `values` | no | `readonly PackParameterScalar[]` |
| `kind` | no | `Asset['kind']` |
| `apply` | no | `'build' \| PackParameterBinding` |

### PackParameterInheritanceSubject

- **Kind**: `type`
- **Signature**: `type PackParameterInheritanceSubject = | PackParameterRootSubject | PackParameterInstanceSubject | PackDirectSubject`

### PackParameterInstanceSubject

- **Kind**: `interface`
- **Signature**: `interface PackParameterInstanceSubject { format; packageId; parent; values }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'instance'` |
| `packageId` | yes | `PackageId` |
| `parent` | yes | `PackageId` |
| `values` | yes | `Readonly<Record<string, unknown>>` |

### PackParameterList

- **Kind**: `type`
- **Signature**: `type PackParameterList = readonly [PackParameterDefinition, ...PackParameterDefinition[]]`

### PackParameterRootSubject

- **Kind**: `interface`
- **Signature**: `interface PackParameterRootSubject { format; packageId; parameters }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'source'` |
| `packageId` | yes | `PackageId` |
| `parameters` | yes | `readonly PackParameterDefinition[]` |

### PackParameterScalar

- **Kind**: `type`
- **Signature**: `type PackParameterScalar = boolean | number | string`
- **Summary**: Values deliberately stay finite and serialisable at the authoring boundary.

### PackParameterSubjectReader

- **Kind**: `type`
- **Signature**: `type PackParameterSubjectReader = ( packageId: PackageId, ) => | PackParameterInheritanceSubject | undefined | Promise<PackParameterInheritanceSubject | undefined>`

### PackParameterType

- **Kind**: `type`
- **Signature**: `type PackParameterType = (typeof PACK_PARAMETER_TYPES)[number]`

### PackParameterValue

- **Kind**: `type`
- **Signature**: `type PackParameterValue = PackParameterScalar | readonly number[] | AssetGuid`

### PackParameterValueFor

- **Kind**: `type`
- **Signature**: `type PackParameterValueFor = T extends 'bool' ? boolean : T extends 'u32' | 'i32' | 'f32' | 'f64' ? number : T extends 'string' | 'enum' ? string : T extends 'vec2' ? readonly [number, number] : T ex…`

### PackParameterValues

- **Kind**: `type`
- **Signature**: `type PackParameterValues = Readonly<{ [TParameter in TParameters[number] as TParameter['name']]: TParameter extends { readonly type: infer TType extends PackParameterType; } ? TType extends 'enum' ? …`

### PackV2

- **Kind**: `interface`
- **Signature**: `interface PackV2 { schemaVersion; kind; assets }`
- **Summary**: The canonical Pack v2 envelope; its publication tuple is atomic.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'2.0.0'` |
| `kind` | yes | `'internal-text-package'` |
| `assets` | yes | `readonly AssetEnvelopeV2<P>[]` |

### PackV2Error

- **Kind**: `interface`
- **Signature**: `interface PackV2Error { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `PackV2ErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `PackV2ErrorDetail` |

### ParsedDirectPackJson

- **Kind**: `interface`
- **Signature**: `interface ParsedDirectPackJson { format; schemaVersion; packageId; assets }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'direct'` |
| `schemaVersion` | yes | `'3.0.0'` |
| `packageId` | yes | `PackageId` |
| `assets` | yes | `Readonly<Record<string, DirectPackJsonAsset>>` |

### ParsedPackInstanceJson

- **Kind**: `interface`
- **Signature**: `interface ParsedPackInstanceJson { format; schemaVersion; packageId; parent; values }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'instance'` |
| `schemaVersion` | yes | `'3.0.0'` |
| `packageId` | yes | `PackageId` |
| `parent` | yes | `PackageId` |
| `values` | yes | `Readonly<Record<string, unknown>>` |

### ParsedPackJson

- **Kind**: `type`
- **Signature**: `type ParsedPackJson = ParsedDirectPackJson | ParsedPackInstanceJson`

### parsePackSourceJson

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<ParsedPackJson, PackAuthoringError>`
- **Summary**: Parse the two mutually exclusive v3 pack.json branches.

### parsePackV2

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<PackV2, PackV2Error>`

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

### ParticleEffectAssetSource

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectAssetSource { kind; source }`
- **Summary**: Built-in particle authoring data; its standard producer owns Native Cook.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'particle-effect'` |
| `source` | yes | `unknown` |

### projectCookedMaterialRecord

- **Kind**: `function`
- **Signature**: `(record: CookedMaterialRecord) => Omit<CookedMaterialRecord, "guid" | "authored">`

### projectDirectPackJson

- **Kind**: `function`
- **Signature**: `(value: ParsedDirectPackJson) => DirectPackProjection`
- **Summary**: Add the computed GUIDs needed by the ordinary Pack v2 publication path.

### projectScriptablePackMeta

- **Kind**: `function`
- **Signature**: `(definition: AnyScriptablePackDefinition, sourcePath: string) => ScriptablePackSourceMeta`
- **Summary**: Ephemeral scan evidence; it intentionally contains no output GUID table.

### projectScriptablePackRuntimeOutputs

- **Kind**: `function`
- **Signature**: `(definition: Pick<AnyScriptablePackDefinition, "packageId" | "runtime">) => readonly { readonly guid: string; readonly sourceKey: string; readonly kind: string; }[]`

### projectScriptablePackSceneComponents

- **Kind**: `function`
- **Signature**: `(components: readonly ScriptablePackSceneComponentInput[] | undefined) => readonly ScriptablePackSceneComponent[]`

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

### ResolvedPackParameterInheritance

- **Kind**: `interface`
- **Signature**: `interface ResolvedPackParameterInheritance { packageId; rootPackageId; values; parentChain; parameters }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |
| `rootPackageId` | yes | `PackageId` |
| `values` | yes | `Readonly<Record<string, PackParameterValue>>` |
| `parentChain` | yes | `readonly string[]` |
| `parameters` | yes | `readonly PackParameterDefinition[]` |

### resolvePackParameterInheritance

- **Kind**: `function`
- **Signature**: `(subject: PackParameterInheritanceSubject, readParent: PackParameterSubjectReader) => Promise<Result<ResolvedPackParameterInheritance, PackAuthoringError>>`
- **Summary**: Resolve one finite parent chain.

### resolvePackParameterValues

- **Kind**: `function`
- **Signature**: `(definition: ScriptablePackDefinition<NonEmptyParameters>, overrides?: unknown, inheritedValues?: Readonly<Record<string, PackParameterValue>>) => Result<PackParameterValues<NonEmptyParameters>, Pack…`
- **Summary**: Resolve defaults plus a sparse instance override with shallow replacement.

### RuntimeCatalogWire

- **Kind**: `interface`
- **Signature**: `interface RuntimeCatalogWire { entries }`
- **Summary**: Scoped identity stays outside the existing publication-table transport.

| Member | Required | Type |
|---|---|---|
| `entries` | yes | `CompactCatalogWire \| readonly CatalogEntry[]` |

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

### SCRIPTABLE_PACK_ASSET_KINDS

- **Kind**: `const`
- **Signature**: `readonly ["plugin", "mesh", "material", "scene", "texture", "texture-generator", "gpu-texture", "equirect", "sampler", "font", "render-pipeline", "tileset", "video", "skeleton", "cloth", "soft-body",…`

### ScriptablePackAssetKind

- **Kind**: `type`
- **Signature**: `type ScriptablePackAssetKind = Asset['kind']`
- **Summary**: Pack discovery and producers expose the same ordered vocabulary as built-in assets.

### ScriptablePackDefinition

- **Kind**: `type`
- **Signature**: `type ScriptablePackDefinition = PackDefinitionBase & (TParameters extends readonly PackParameterDefinition[] ? { readonly parameters: TParameters; readonly build: (context: PackBuildContextWithParame…`

### ScriptablePackReadError

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackReadError { code; expected; hint; detail? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | no | `unknown` |

### ScriptablePackRuntime

- **Kind**: `type`
- **Signature**: `type ScriptablePackRuntime = ScriptablePackRuntimeBase & ( | { readonly execution?: 'task-worker'; readonly outputs?: never; readonly export?: never; } | { readonly execution?: 'task-worker'; readonl…`

### ScriptablePackRuntimeOutputs

- **Kind**: `type`
- **Signature**: `type ScriptablePackRuntimeOutputs = Readonly< Record<string, Exclude<Asset['kind'], 'plugin'>> >`

### ScriptablePackSceneComponent

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSceneComponent { name; fields }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `fields` | yes | `Readonly<Record<string, string>>` |

### ScriptablePackSceneComponentInput

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSceneComponentInput { name; fields }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `fields` | yes | `Readonly<Record<string, string \| { readonly type: string }>>` |

### ScriptablePackSourceClosureEntry

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSourceClosureEntry { path; digest }`
- **Summary**: Source closure evidence used to fence one isolated build generation.

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `digest` | yes | `string` |

### ScriptablePackSourceMeta

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSourceMeta { schemaVersion; kind; packageId; source; plugins?; parameters?; runtime? }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'2.0.0'` |
| `kind` | yes | `'scriptable-pack-source'` |
| `packageId` | yes | `string` |
| `source` | yes | `string` |
| `plugins` | no | `true` |
| `parameters` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `runtime` | no | `ScriptablePackRuntime` |

### serializeCookedMaterialRecord

- **Kind**: `function`
- **Signature**: `(record: CookedMaterialRecord) => string`

### serializeMaterialCookReceipt

- **Kind**: `function`
- **Signature**: `(receipt: MaterialCookReceipt) => string`

### serializeMetaJson

- **Kind**: `function`
- **Signature**: `(meta: unknown) => string`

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

### validateArtifactPath

- **Kind**: `function`
- **Signature**: `(locator: string, context: ArtifactPathContext) => Result<string, AssetArtifactError>`

### validateCookedMaterialRecord

- **Kind**: `function`
- **Signature**: `(value: unknown, externalBytes?: (path: string, digest: string) => Uint8Array | undefined) => Result<CookedMaterialRecord, MaterialCookRecordError>`

### validateMaterialCookProgramContext

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<MaterialCookProgramContext, MaterialCookRecordError>`

### validateMaterialCookReceipt

- **Kind**: `function`
- **Signature**: `(value: unknown, expected?: MaterialCookIdentityExpectation) => Result<MaterialCookReceipt, MaterialCookRecordError>`

### validateMeta

- **Kind**: `const`
- **Signature**: `ValidateFunction`

### validatePackDefinition

- **Kind**: `function`
- **Signature**: `(value: unknown, sourcePath?: string) => Result<AnyScriptablePackDefinition, PackAuthoringError>`
- **Summary**: Runtime validation used by the isolated module loader and source scanner.

### validatePackV2

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is PackV2`

### validateParameterDefinitions

- **Kind**: `function`
- **Signature**: `(parameters: unknown, propertyPath?: string) => Result<readonly PackParameterDefinition[], PackAuthoringError>`

### validateProducerContract

- **Kind**: `function`
- **Signature**: `(value: unknown) => ProducerContractResult<ProducerObject>`
- **Summary**: Validate one package or imported-output producer declaration.

### validateProducerOutputs

- **Kind**: `function`
- **Signature**: `(outputs: readonly ImportedOutputDeclaration[]) => ProducerContractResult<readonly ImportedOutputDeclaration[]>`
- **Summary**: Validate output topology without ever treating `sourceIndex` as identity.

### VideoAsset

- **Kind**: `interface`
- **Signature**: `interface VideoAsset { kind; url }`
- **Summary**: Video asset POD shape -- pure `{url}` descriptor.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'video'` |
| `url` | yes | `string` |

### writeMeshBinHeader

- **Kind**: `function`
- **Signature**: `(header: MeshBinHeader, out: Uint8Array) => void`
