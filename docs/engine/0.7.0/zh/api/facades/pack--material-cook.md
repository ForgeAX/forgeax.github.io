# @forgeax/engine/pack/material-cook

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 43 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/material-cook';
```

## 导出符号

### checkMaterialProgramSetDigest

- **类型**: `function`
- **签名**: `<RecordType extends CookedMaterialRecord | SourceCookedMaterialRecord>(record: RecordType) => Result<RecordType, MaterialCookRecordError>`
- **说明**: Recompute a record's program-set digest against its resolved passes.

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

### isStandardMaterialRecord

- **类型**: `function`
- **签名**: `(record: Pick<CookedMaterialRecord, "resolved">) => boolean`

### MATERIAL_RASTER_SOURCES_PATH

- **类型**: `const`
- **签名**: `"materials/raster-sources.json"`

### MATERIAL_RASTER_SOURCES_SCHEMA

- **类型**: `const`
- **签名**: `"material-raster-sources/1"`

### MATERIAL_TEMPLATE_SOURCES_MEDIA_TYPE

- **类型**: `const`
- **签名**: `"application/vnd.forgeax.material-sources+json"`

### MaterialCookArtifact

- **类型**: `interface`
- **签名**: `interface MaterialCookArtifact { bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |

### MaterialCookArtifactIdentity

- **类型**: `interface`
- **签名**: `interface MaterialCookArtifactIdentity { mediaType; path; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mediaType` | 是 | `string` |
| `path` | 是 | `string` |
| `digest` | 是 | `string` |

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

### MaterialCookRasterSourceArtifact

- **类型**: `interface`
- **签名**: `interface MaterialCookRasterSourceArtifact { backing }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `backing` | 是 | `'raster-source'` |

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

### materialProgramContextForPass

- **类型**: `function`
- **签名**: `(context: MaterialCookRasterContext, lightMode: string) => MaterialCookRasterContext`
- **说明**: One pass-domain projection for both the cooker and runtime selector.

### materialProgramContextKey

- **类型**: `function`
- **签名**: `(context: MaterialCookProgramContext) => string`
- **说明**: Canonical context key shared by publication validation and runtime selection.

### MaterialRasterSourcePublication

- **类型**: `interface`
- **签名**: `interface MaterialRasterSourcePublication { schemaVersion; programSetDigest; modules; vertexColorOverrides }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof MATERIAL_RASTER_SOURCES_SCHEMA` |
| `programSetDigest` | 是 | `string` |
| `modules` | 是 | `MaterialSourcePublication` |
| `vertexColorOverrides` | 是 | `Readonly<Record<string, boolean>>` |

### materialRasterSourceSelection

- **类型**: `function`
- **签名**: `(material: string, publication: MaterialRasterSourcePublication, program: MaterialCookProgram<MaterialCookArtifactIdentity>) => MaterialRasterSourceSelection | undefined`
- **说明**: A verified Cook row names the reproducible raster program without carrying its byte result.

### MaterialSourcePublication

- **类型**: `interface`
- **签名**: `interface MaterialSourcePublication { schemaVersion; modules }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'material-source-modules/1'` |
| `modules` | 是 | `readonly ( \| { readonly kind: 'engine'; readonly module: string; readonly digest: string } \| { read…` |

### MaterialTemplatePublication

- **类型**: `interface`
- **签名**: `interface MaterialTemplatePublication { schemaVersion; guid; resolved; refs; sourceArtifact }`
- **说明**: The Pack binds a resolved material to immutable WGSL inputs.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'material-template/1'` |
| `guid` | 是 | `string` |
| `resolved` | 是 | `MaterialRootAsset` |
| `refs` | 是 | `MaterialCookRefs` |
| `sourceArtifact` | 是 | `{ readonly path: string; readonly digest: string }` |

### MaterialTemplateSources

- **类型**: `interface`
- **签名**: `interface MaterialTemplateSources { engine; project }`
- **说明**: Module identities and provenance retained for deferred shader selection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `engine` | 是 | `Readonly<Record<string, string>>` |
| `project` | 是 | `Readonly<Record<string, string>>` |

### projectCookedMaterialRecord

- **类型**: `function`
- **签名**: `(record: CookedMaterialRecord) => Omit<CookedMaterialRecord, "guid" | "authored">`

### readMaterialTemplateSources

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, expectedDigest: string) => Result<MaterialTemplateSources, string>`

### rebindMaterialPublicationGeneration

- **类型**: `function`
- **签名**: `(record: CookedMaterialRecord, generation: number) => Result<CookedMaterialRecord, MaterialCookRecordError>`
- **说明**: {@link withMaterialPublicationGeneration} for a record this producer already validated, such as an integrity-checked DDC entry stored after validation.

### serializeCookedMaterialRecord

- **类型**: `function`
- **签名**: `(record: CookedMaterialRecord) => string`

### serializeMaterialCookReceipt

- **类型**: `function`
- **签名**: `(receipt: MaterialCookReceipt) => string`

### SourceCookedMaterialRecord

- **类型**: `interface`
- **签名**: `interface SourceCookedMaterialRecord { schemaVersion; programs }`
- **说明**: Source-backed transport retains the same producer receipt and program identities.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'material-cook/6'` |
| `programs` | 是 | `readonly MaterialCookProgram< MaterialCookArtifact \| MaterialCookRasterSourceArtifact >[]` |

### validateCookedMaterialRecord

- **类型**: `function`
- **签名**: `(value: unknown, externalBytes?: (path: string, digest: string) => Uint8Array | undefined) => Result<CookedMaterialRecord, MaterialCookRecordError>`

### validateMaterialCookProgramContext

- **类型**: `function`
- **签名**: `(value: unknown) => Result<MaterialCookProgramContext, MaterialCookRecordError>`

### validateMaterialRasterSourcePublication

- **类型**: `function`
- **签名**: `(value: unknown, record: CookedMaterialRecord | SourceCookedMaterialRecord) => Result<MaterialRasterSourcePublication, MaterialCookRecordError>`
- **说明**: Read the declared source closure paired with an already admitted Cook record.

### validateMaterialTemplatePublication

- **类型**: `function`
- **签名**: `(input: unknown) => Result<MaterialTemplatePublication, string>`
- **说明**: Validate the durable contract independently of whether a renderer has a compiler.

### validateSourceCookedMaterialRecord

- **类型**: `function`
- **签名**: `(value: unknown) => Result<SourceCookedMaterialRecord, MaterialCookRecordError>`

### validMaterialRasterSourceInputs

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialRasterSourceInputs`

### validMaterialRasterSourceSelection

- **类型**: `function`
- **签名**: `(value: unknown, inputs: MaterialRasterSourceInputs) => value is MaterialRasterSourceSelection`

### withMaterialPublicationGeneration

- **类型**: `function`
- **签名**: `(value: unknown, generation: number) => Result<CookedMaterialRecord, MaterialCookRecordError>`
- **说明**: Bind an immutable cooked record to an accepted publication without recooking programs.
