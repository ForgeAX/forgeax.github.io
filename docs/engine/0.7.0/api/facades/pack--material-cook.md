# @forgeax/engine/pack/material-cook

> ForgeAX Engine 0.7.0 · Tier: `game` · 43 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/material-cook';
```

## Exports

### checkMaterialProgramSetDigest

- **Kind**: `function`
- **Signature**: `<RecordType extends CookedMaterialRecord | SourceCookedMaterialRecord>(record: RecordType) => Result<RecordType, MaterialCookRecordError>`
- **Summary**: Recompute a record's program-set digest against its resolved passes.

### collectMaterialCookRefs

- **Kind**: `function`
- **Signature**: `(material: Partial<MaterialAsset>) => MaterialCookRefs`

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

### isStandardMaterialRecord

- **Kind**: `function`
- **Signature**: `(record: Pick<CookedMaterialRecord, "resolved">) => boolean`

### MATERIAL_RASTER_SOURCES_PATH

- **Kind**: `const`
- **Signature**: `"materials/raster-sources.json"`

### MATERIAL_RASTER_SOURCES_SCHEMA

- **Kind**: `const`
- **Signature**: `"material-raster-sources/1"`

### MATERIAL_TEMPLATE_SOURCES_MEDIA_TYPE

- **Kind**: `const`
- **Signature**: `"application/vnd.forgeax.material-sources+json"`

### MaterialCookArtifact

- **Kind**: `interface`
- **Signature**: `interface MaterialCookArtifact { bytes }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |

### MaterialCookArtifactIdentity

- **Kind**: `interface`
- **Signature**: `interface MaterialCookArtifactIdentity { mediaType; path; digest }`

| Member | Required | Type |
|---|---|---|
| `mediaType` | yes | `string` |
| `path` | yes | `string` |
| `digest` | yes | `string` |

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

### MaterialCookRasterSourceArtifact

- **Kind**: `interface`
- **Signature**: `interface MaterialCookRasterSourceArtifact { backing }`

| Member | Required | Type |
|---|---|---|
| `backing` | yes | `'raster-source'` |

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

### materialProgramContextForPass

- **Kind**: `function`
- **Signature**: `(context: MaterialCookRasterContext, lightMode: string) => MaterialCookRasterContext`
- **Summary**: One pass-domain projection for both the cooker and runtime selector.

### materialProgramContextKey

- **Kind**: `function`
- **Signature**: `(context: MaterialCookProgramContext) => string`
- **Summary**: Canonical context key shared by publication validation and runtime selection.

### MaterialRasterSourcePublication

- **Kind**: `interface`
- **Signature**: `interface MaterialRasterSourcePublication { schemaVersion; programSetDigest; modules; vertexColorOverrides }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof MATERIAL_RASTER_SOURCES_SCHEMA` |
| `programSetDigest` | yes | `string` |
| `modules` | yes | `MaterialSourcePublication` |
| `vertexColorOverrides` | yes | `Readonly<Record<string, boolean>>` |

### materialRasterSourceSelection

- **Kind**: `function`
- **Signature**: `(material: string, publication: MaterialRasterSourcePublication, program: MaterialCookProgram<MaterialCookArtifactIdentity>) => MaterialRasterSourceSelection | undefined`
- **Summary**: A verified Cook row names the reproducible raster program without carrying its byte result.

### MaterialSourcePublication

- **Kind**: `interface`
- **Signature**: `interface MaterialSourcePublication { schemaVersion; modules }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'material-source-modules/1'` |
| `modules` | yes | `readonly ( \| { readonly kind: 'engine'; readonly module: string; readonly digest: string } \| { read…` |

### MaterialTemplatePublication

- **Kind**: `interface`
- **Signature**: `interface MaterialTemplatePublication { schemaVersion; guid; resolved; refs; sourceArtifact }`
- **Summary**: The Pack binds a resolved material to immutable WGSL inputs.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'material-template/1'` |
| `guid` | yes | `string` |
| `resolved` | yes | `MaterialRootAsset` |
| `refs` | yes | `MaterialCookRefs` |
| `sourceArtifact` | yes | `{ readonly path: string; readonly digest: string }` |

### MaterialTemplateSources

- **Kind**: `interface`
- **Signature**: `interface MaterialTemplateSources { engine; project }`
- **Summary**: Module identities and provenance retained for deferred shader selection.

| Member | Required | Type |
|---|---|---|
| `engine` | yes | `Readonly<Record<string, string>>` |
| `project` | yes | `Readonly<Record<string, string>>` |

### projectCookedMaterialRecord

- **Kind**: `function`
- **Signature**: `(record: CookedMaterialRecord) => Omit<CookedMaterialRecord, "guid" | "authored">`

### readMaterialTemplateSources

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, expectedDigest: string) => Result<MaterialTemplateSources, string>`

### rebindMaterialPublicationGeneration

- **Kind**: `function`
- **Signature**: `(record: CookedMaterialRecord, generation: number) => Result<CookedMaterialRecord, MaterialCookRecordError>`
- **Summary**: {@link withMaterialPublicationGeneration} for a record this producer already validated, such as an integrity-checked DDC entry stored after validation.

### serializeCookedMaterialRecord

- **Kind**: `function`
- **Signature**: `(record: CookedMaterialRecord) => string`

### serializeMaterialCookReceipt

- **Kind**: `function`
- **Signature**: `(receipt: MaterialCookReceipt) => string`

### SourceCookedMaterialRecord

- **Kind**: `interface`
- **Signature**: `interface SourceCookedMaterialRecord { schemaVersion; programs }`
- **Summary**: Source-backed transport retains the same producer receipt and program identities.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'material-cook/6'` |
| `programs` | yes | `readonly MaterialCookProgram< MaterialCookArtifact \| MaterialCookRasterSourceArtifact >[]` |

### validateCookedMaterialRecord

- **Kind**: `function`
- **Signature**: `(value: unknown, externalBytes?: (path: string, digest: string) => Uint8Array | undefined) => Result<CookedMaterialRecord, MaterialCookRecordError>`

### validateMaterialCookProgramContext

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<MaterialCookProgramContext, MaterialCookRecordError>`

### validateMaterialRasterSourcePublication

- **Kind**: `function`
- **Signature**: `(value: unknown, record: CookedMaterialRecord | SourceCookedMaterialRecord) => Result<MaterialRasterSourcePublication, MaterialCookRecordError>`
- **Summary**: Read the declared source closure paired with an already admitted Cook record.

### validateMaterialTemplatePublication

- **Kind**: `function`
- **Signature**: `(input: unknown) => Result<MaterialTemplatePublication, string>`
- **Summary**: Validate the durable contract independently of whether a renderer has a compiler.

### validateSourceCookedMaterialRecord

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<SourceCookedMaterialRecord, MaterialCookRecordError>`

### validMaterialRasterSourceInputs

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialRasterSourceInputs`

### validMaterialRasterSourceSelection

- **Kind**: `function`
- **Signature**: `(value: unknown, inputs: MaterialRasterSourceInputs) => value is MaterialRasterSourceSelection`

### withMaterialPublicationGeneration

- **Kind**: `function`
- **Signature**: `(value: unknown, generation: number) => Result<CookedMaterialRecord, MaterialCookRecordError>`
- **Summary**: Bind an immutable cooked record to an accepted publication without recooking programs.
