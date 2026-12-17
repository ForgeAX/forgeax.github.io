# @forgeax/engine/pack

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 148 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack';
```

## 导出符号

### ANIMATION_CLIP_SAMPLES_ARTIFACT

- **类型**: `const`
- **签名**: `"animation-clip/samples.bin"`
- **说明**: Artifact key holding every numeric sampler array of one animation clip.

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

### AnimationClipSampleWindow

- **类型**: `interface`
- **签名**: `interface AnimationClipSampleWindow { offset; count }`
- **说明**: Element window into the clip's little-endian f32 samples artifact.

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `count` | 是 | `number` |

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

### Asset

- **类型**: `type`
- **签名**: `type Asset = | PluginAsset | MeshAsset | TextureAsset | GpuTextureAsset | TextureGeneratorAsset | EquirectAsset | SamplerAsset | MaterialAsset | SceneAsset | SkeletonAsset | ClothAsset | SoftBodyAsse…`
- **说明**: Asset discriminated union - 13 variants keyed on `.kind`.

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

### checkMaterialProgramSetDigest

- **类型**: `function`
- **签名**: `<RecordType extends CookedMaterialRecord | SourceCookedMaterialRecord>(record: RecordType) => Result<RecordType, MaterialCookRecordError>`
- **说明**: Recompute a record's program-set digest against its resolved passes.

### collectMaterialCookRefs

- **类型**: `function`
- **签名**: `(material: Partial<MaterialAsset>) => MaterialCookRefs`

### CompactCatalogWire

- **类型**: `interface`
- **签名**: `interface CompactCatalogWire { schemaVersion; entries; publications; projections }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'pack-index-tables/1'` |
| `entries` | 是 | `readonly (Omit<CatalogEntry, 'publication' \| 'projection'> & { readonly publicationIndex?: number; …` |
| `publications` | 是 | `readonly AssetPublicationEnvelope[]` |
| `projections` | 是 | `readonly CatalogProjection[]` |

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

### createMaterialArtifactDigest

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => string`

### createMaterialCookIdentity

- **类型**: `function`
- **签名**: `(input: MaterialCookIdentityInput) => MaterialCookIdentity`

### createMaterialProgramSetDigest

- **类型**: `function`
- **签名**: `(programs: readonly MaterialCookProgram<MaterialCookArtifactIdentity>[], passes: readonly MaterialPass[]) => string`
- **说明**: Covers every selection and artifact while excluding transport copies of the bytes.

### createPackAuthoringGateway

- **类型**: `function`
- **签名**: `<TResult = unknown>(port: PackAuthoringGatewayPort<TResult>) => PackAuthoringGatewayPort<TResult>`
- **说明**: One idempotent gateway wrapper shared by Editor and CLI adapters.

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

### isScriptablePackAssetKind

- **类型**: `function`
- **签名**: `(value: string) => value is ScriptablePackAssetKind`

### isStandardMaterialRecord

- **类型**: `function`
- **签名**: `(record: Pick<CookedMaterialRecord, "resolved">) => boolean`

### isStandardRootModule

- **类型**: `function`
- **签名**: `(module: string) => boolean`
- **说明**: Shared ownership predicate for Standard authoring and publication.

### isValidPackSourceKey

- **类型**: `function`
- **签名**: `(value: unknown) => value is string`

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

### MaterialCookIdentity

- **类型**: `interface`
- **签名**: `interface MaterialCookIdentity { materialContractDigest; sourceRevision; sourceClosureDigest; layoutIdentity; programIdentity; pipelineIdentity; materialPublicationIdentity; cookIdentity, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialContractDigest` | 是 | `string` |
| `sourceRevision` | 是 | `string` |
| `sourceClosureDigest` | 是 | `string` |
| `layoutIdentity` | 是 | `string` |
| `programIdentity` | 是 | `string` |
| `pipelineIdentity` | 是 | `string` |
| `materialPublicationIdentity` | 是 | `string` |
| `cookIdentity` | 是 | `string` |
| `compilerFingerprint` | 是 | `string` |
| `wasm` | 是 | `MaterialCookWasmProvenance` |
| `artifactDigest` | 是 | `string` |
| `valueGeneration` | 是 | `number` |
| `dependencyGeneration` | 是 | `number` |
| `cookGeneration` | 是 | `number` |

### MaterialCookIdentityExpectation

- **类型**: `interface`
- **签名**: `interface MaterialCookIdentityExpectation { layoutIdentity?; artifactDigest?; inputDigest? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `layoutIdentity` | 否 | `string` |
| `artifactDigest` | 否 | `string` |
| `inputDigest` | 否 | `string` |

### MaterialCookIdentityInput

- **类型**: `type`
- **签名**: `type MaterialCookIdentityInput = Omit<MaterialCookIdentity, 'cookIdentity'>`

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

### MaterialCookWasmProvenance

- **类型**: `interface`
- **签名**: `interface MaterialCookWasmProvenance { sourceContentKey; artifactSha256; glueSha256 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceContentKey` | 是 | `string` |
| `artifactSha256` | 是 | `string` |
| `glueSha256` | 是 | `string` |

### materialLayerPlanIdentity

- **类型**: `function`
- **签名**: `(record: Pick<CookedMaterialRecord, "resolved">) => string | undefined`
- **说明**: Recompute the Standard layer identity from the admitted resolved root.

### materialProgramContextKey

- **类型**: `function`
- **签名**: `(context: MaterialCookProgramContext) => string`
- **说明**: Canonical context key shared by publication validation and runtime selection.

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

### PACK_PARAMETER_TYPES

- **类型**: `const`
- **签名**: `readonly ["bool", "u32", "i32", "f32", "f64", "string", "enum", "vec2", "vec3", "vec4", "color", "asset-guid"]`

### PACK_SOURCE_KEY_RE

- **类型**: `const`
- **签名**: `RegExp`
- **说明**: Stable author-owned output identity.

### PackageId

- **类型**: `const`
- **签名**: `{ readonly parse: (dashForm: string) => GuidResult<PackageId, PackError>; readonly format: (value: PackageId) => string; readonly random: () => PackageId; }`
- **说明**: Pack-level identity.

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

### projectCookedMaterialRecord

- **类型**: `function`
- **签名**: `(record: CookedMaterialRecord) => Omit<CookedMaterialRecord, "guid" | "authored">`

### projectDirectPackJson

- **类型**: `function`
- **签名**: `(value: ParsedDirectPackJson) => DirectPackProjection`
- **说明**: Add the computed GUIDs needed by the ordinary Pack v2 publication path.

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

### RuntimeCatalogWire

- **类型**: `interface`
- **签名**: `interface RuntimeCatalogWire { entries }`
- **说明**: Scoped identity stays outside the existing publication-table transport.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entries` | 是 | `CompactCatalogWire \| readonly CatalogEntry[]` |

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

### ScriptablePackSceneComponent

- **类型**: `interface`
- **签名**: `interface ScriptablePackSceneComponent { name; fields }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `fields` | 是 | `Readonly<Record<string, string>>` |

### ScriptablePackSceneComponentInput

- **类型**: `interface`
- **签名**: `interface ScriptablePackSceneComponentInput { name; fields }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `fields` | 是 | `Readonly<Record<string, string \| { readonly type: string }>>` |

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

### validateArtifactPath

- **类型**: `function`
- **签名**: `(locator: string, context: ArtifactPathContext) => Result<string, AssetArtifactError>`

### validateCookedMaterialRecord

- **类型**: `function`
- **签名**: `(value: unknown, externalBytes?: (path: string, digest: string) => Uint8Array | undefined) => Result<CookedMaterialRecord, MaterialCookRecordError>`

### validateMaterialCookProgramContext

- **类型**: `function`
- **签名**: `(value: unknown) => Result<MaterialCookProgramContext, MaterialCookRecordError>`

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

### writeMeshBinHeader

- **类型**: `function`
- **签名**: `(header: MeshBinHeader, out: Uint8Array) => void`
