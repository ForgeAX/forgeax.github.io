# @forgeax/engine/shader-compiler

> ForgeAX Engine 0.7.2 · Tier: `game` · 133 exports

Build-time WGSL → wgsl/glsl/bindings 三件套 + reflection 派生 (BindGroupLayoutDescriptor[]) — 纯函数 compileShader API，AI 用户独立可复用。

```ts
import { ... } from '@forgeax/engine/shader-compiler';
```

## Exports

### buildMaterialSourceCatalog

- **Kind**: `function`
- **Signature**: `(input: MaterialSourceCatalogInput) => Result<MaterialSourceCatalog, MaterialError>`

### captureMaterialSourceSnapshot

- **Kind**: `function`
- **Signature**: `(roots: readonly string[], reader?: { readonly readText?: (path: string) => Promise<string>; readonly paths?: (roots: readonly string[]) => Promise<readonly string[]>; }) => Promise<MaterialSourceSna…`
- **Summary**: Capture once for a fenced build, independently of live/default cooker behavior.

### characterizeMaterialWgslProfile

- **Kind**: `function`
- **Signature**: `() => readonly MaterialWgslProfileCapability[]`

### checkBindGroupOverflow

- **Kind**: `function`
- **Signature**: `(bgls: readonly BindGroupLayoutDescriptor[], materialShaderPath: string) => Result<void, ShaderError>`
- **Summary**: Pre-check for material-shader BGL overflow (AC-07).

### collectMaterialCookRefs

- **Kind**: `function`
- **Signature**: `(material: Partial<MaterialAsset>) => MaterialCookRefs`

### collectMaterialSources

- **Kind**: `function`
- **Signature**: `(roots: readonly string[], engineRoots?: readonly string[], reader?: { readonly readText?: (path: string) => Promise<string>; readonly paths?: (roots: readonly string[]) => Promise<readonly string[]>…`

### compareDerivedMaterialInterface

- **Kind**: `function`
- **Signature**: `(derived: DerivedMaterialInterface, reflection: Pick<ParsedReflection, "boundGlobals">, ignoredParameters?: ReadonlySet<string>, allowEngineResources?: boolean, allowSceneRowPadding?: boolean, engine…`

### compareMaterialBindings

- **Kind**: `function`
- **Signature**: `(schema: readonly ParamSchemaEntry[], actualBgls: readonly BindGroupLayoutDescriptor[], materialShaderPath: string, ignoredParameters?: ReadonlySet<string>) => Result<void, ShaderError>`
- **Summary**: Check the root-owned material bindings that occur in this Pass.

### compileFailed

- **Kind**: `function`
- **Signature**: `(args: { readonly message: string; readonly hint: string; readonly lineNum?: number | undefined; readonly linePos?: number | undefined; readonly compilerMessages?: readonly GPUCompilationMessage[] | …`
- **Summary**: `shader-compile-failed`: naga parse_str or Validator::validate failure.

### compileLightFunctionMaterial

- **Kind**: `function`
- **Signature**: `(request: LightFunctionCookRequest, compiler: PreparedShaderCompiler) => Result<CookedLightFunctionMaterial, MaterialCookError>`
- **Summary**: Synchronously compile a Light Function material using a prepared portable compiler.

### CompileOptions

- **Kind**: `interface`
- **Signature**: `interface CompileOptions { computeEntry?; renderEntries?; id?; imports?; generatedParameters?; surfaceModel?; surfaceModule?; defines?, … (+2) }`
- **Summary**: Options accepted by `compileShader`.

| Member | Required | Type |
|---|---|---|
| `computeEntry` | no | `string` |
| `renderEntries` | no | `{ readonly vertex: string; readonly fragment?: string; readonly colorFormats?: readonly GPUTextureF…` |
| `id` | no | `string` |
| `imports` | no | `Record<string, string>` |
| `generatedParameters` | no | `string` |
| `surfaceModel` | no | `MaterialSurfaceModel` |
| `surfaceModule` | no | `string` |
| `defines` | no | `Record<string, boolean>` |
| `dynamicOffsets` | no | `readonly { readonly group: number; readonly binding: number }[]` |
| `valueMemberReads` | no | `'shader-value-member-reads/1'` |

### CompileResult

- **Kind**: `interface`
- **Signature**: `interface CompileResult { wgsl; glsl; bindings; manifestEntry; deps; uvSetCount; reflection }`
- **Summary**: Success-branch value of `compileShader`.

| Member | Required | Type |
|---|---|---|
| `wgsl` | yes | `string` |
| `glsl` | yes | `string` |
| `bindings` | yes | `readonly BindGroupLayoutDescriptor[]` |
| `manifestEntry` | yes | `ManifestEntry` |
| `deps` | yes | `string[]` |
| `uvSetCount` | yes | `number` |
| `reflection` | yes | `ShaderReflection` |

### compileShader

- **Kind**: `function`
- **Signature**: `(rawSource: string, options?: CompileOptions) => Promise<Result<CompileResult, ShaderErrorType>>`
- **Summary**: Build-time pure function: WGSL -> triplet artefacts + reflection derivation.

### ComposedMaterial

- **Kind**: `interface`
- **Signature**: `interface ComposedMaterial { material; pass }`

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `pass` | yes | `string` |

### composeLightFunctionSource

- **Kind**: `function`
- **Signature**: `(request: LightFunctionCompositionRequest) => Result<LightFunctionComposition, MaterialError>`
- **Summary**: Resolve, validate, and compose a Light Function module into the Atlas bake template.

### composeMaterial

- **Kind**: `function`
- **Signature**: `(request: MaterialComposeRequest, compiler?: MaterialComposeCompiler) => Promise<Result<ComposedMaterial, unknown>>`

### composeSurfaceSource

- **Kind**: `function`
- **Signature**: `(request: SurfaceCompositionRequest) => Result<SurfaceComposition, MaterialError>`

### CookedLightFunctionMaterial

- **Kind**: `interface`
- **Signature**: `interface CookedLightFunctionMaterial { resolved; lightFunctionModule; parameters; paramSchema; generatedModule; layoutIdentity; sourceClosure; sourceClosureDigest, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `resolved` | yes | `ResolvedMaterial` |
| `lightFunctionModule` | yes | `string` |
| `parameters` | yes | `readonly MaterialParameter[]` |
| `paramSchema` | yes | `readonly ParamSchemaEntry[]` |
| `generatedModule` | yes | `string` |
| `layoutIdentity` | yes | `string` |
| `sourceClosure` | yes | `readonly string[]` |
| `sourceClosureDigest` | yes | `string` |
| `isDynamic` | yes | `boolean` |
| `readsFrameTime` | yes | `boolean` |
| `usesExternalTexture` | yes | `boolean` |
| `variants` | yes | `Readonly<Record<LightFunctionAtlasFormat, LightFunctionBakeVariant>>` |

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

### CookedRayMaterial

- **Kind**: `interface`
- **Signature**: `interface CookedRayMaterial { asset; program; sourceClosure }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `MaterialAsset` |
| `program` | yes | `RaySurfaceProgram` |
| `sourceClosure` | yes | `readonly string[]` |

### cookLightFunctionMaterial

- **Kind**: `function`
- **Signature**: `(request: LightFunctionCookRequest, compile?: typeof compileShader) => Promise<Result<CookedLightFunctionMaterial, MaterialCookError>>`
- **Summary**: Cook a Light Function material into all 3 Atlas bake variants (rgba8unorm, r8unorm, rgba16float).

### cookMaterialAsset

- **Kind**: `function`
- **Signature**: `(request: MaterialCookRequest, compile?: typeof compileShader, selectedPasses?: readonly string[], preparedSurfaces?: MaterialSurfacePreparation) => Promise<Result<MaterialCookedAsset, MaterialCookEr…`

### cookRayMaterial

- **Kind**: `function`
- **Signature**: `(request: RayMaterialCookRequest, compile?: typeof compileShader) => Promise<Result<CookedRayMaterial, RayCookError>>`
- **Summary**: Build-time derivative of the same resolved MaterialAsset.

### createMaterialArtifactDigest

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => string`

### createMaterialPackCooker

- **Kind**: `function`
- **Signature**: `(roots?: readonly string[], options?: { readonly profile?: MaterialPackCookProfile; readonly sourceSnapshot?: MaterialSourceSnapshot; readonly rasterSourceDigests?: readonly string[]; }) => NativeCoo…`
- **Summary**: Build a Pack NativeCooker for authored WGSL material rows.

### createMaterialSpecializationKey

- **Kind**: `function`
- **Signature**: `(input: MaterialSpecializationKeyInput) => MaterialSpecializationKey`

### createShaderProgramCompiler

- **Kind**: `function`
- **Signature**: `() => typeof compileShader`
- **Summary**: Scoped reuse, accounting for each immutable WGSL body only once.

### createTextureGeneratorPackCooker

- **Kind**: `function`
- **Signature**: `(roots?: readonly string[], options?: { readonly sourceSnapshot?: MaterialSourceSnapshot; }) => NativeCooker`
- **Summary**: Prepare finite GPU programs only.

### digestMaterialSourceClosure

- **Kind**: `function`
- **Signature**: `(imports: Readonly<Record<string, string>>) => string`
- **Summary**: Hash a material's resolved source closure with the same canonical ordering used by Surface composition.

### engineMaterialArtifactReceipt

- **Kind**: `function`
- **Signature**: `(file: EngineShaderSource, compiled: CompileResult, defines?: Readonly<Record<string, boolean>>) => Result<MaterialProgramAbi | undefined, ShaderError>`

### engineMaterialForwardFog

- **Kind**: `function`
- **Signature**: `(file: { readonly reservedIdentifier?: string | undefined; readonly program?: Pick<MaterialProgram, "forwardFog"> | undefined; }) => "height-vertex/1" | undefined`
- **Summary**: Engine source ownership certifies stock writers; raw programs declare their own contract.

### engineMaterialParamSchema

- **Kind**: `function`
- **Signature**: `(identifier: string) => readonly ParamSchemaEntry[]`

### engineShaderDefines

- **Kind**: `function`
- **Signature**: `(identifier: string, authored?: Readonly<Record<string, boolean>>, selection?: Readonly<Record<string, boolean>>, pointShadows?: boolean, schema?: readonly ParamSchemaEntry[]) => Record<string, boole…`
- **Summary**: One feature projection for build validation and runtime selection.

### EngineShaderSource

- **Kind**: `interface`
- **Signature**: `interface EngineShaderSource { id; source; reservedIdentifier?; surfaceModule?; surfaceModel?; deformation?; program?; paramSchema? }`
- **Summary**: Data required for Engine source lowering; independent of files, plugins and workers.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `source` | yes | `string` |
| `reservedIdentifier` | no | `string \| undefined` |
| `surfaceModule` | no | `string` |
| `surfaceModel` | no | `MaterialSurfaceModel` |
| `deformation` | no | `MaterialDeformationDeclaration` |
| `program` | no | `MaterialProgram` |
| `paramSchema` | no | `readonly ParamSchemaEntry[]` |

### engineShaderSourceImports

- **Kind**: `function`
- **Signature**: `(file: EngineShaderSource, imports: Readonly<Record<string, string>>) => Record<string, string>`
- **Summary**: Capture a program's semantic source dependencies, rather than the whole Engine catalog.

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### filterImportsByDefines

- **Kind**: `function`
- **Signature**: `(allImports: Record<string, string>, source: string, defines: Record<string, boolean>, axes: readonly string[], readImports?: (source: string, defines: Readonly<Record<string, boolean>>) => Set<strin…`

### GeneratedMaterialParameterProjection

- **Kind**: `type`
- **Signature**: `type GeneratedMaterialParameterProjection = MaterialParameterProjection`

### generateMaterialDynamicInputAccessor

- **Kind**: `function`
- **Signature**: `(layout: MaterialDynamicInputLayout) => string`
- **Summary**: Generate the shared storage record and accessor for a declared page.

### generateParameterModule

- **Kind**: `function`
- **Signature**: `(schema: readonly ParamSchemaEntry[], options?: GenerateParameterModuleOptions) => string`

### getShaderCompilerFingerprint

- **Kind**: `function`
- **Signature**: `() => Promise<ResultOk<string> | ResultErr<ShaderError>>`
- **Summary**: Build-time identity of the public compiler, its native adapter and verified payload.

### initFailed

- **Kind**: `function`
- **Signature**: `(args: { readonly message: string; readonly hint: string; readonly reason?: string | undefined; }) => ShaderError`
- **Summary**: `compiler-init-failed`: wasm loading or init() failure (cold start / missing wasm artifact).

### LIGHT_FUNCTION_ABI_MODULE

- **Kind**: `const`
- **Signature**: `"forgeax_material::light_function_v1"`

### LIGHT_FUNCTION_BAKE_FORMAT_DEFINES

- **Kind**: `const`
- **Signature**: `Readonly<Record<"r8unorm" | "rgba16float" | "rgba8unorm", Readonly<Record<string, boolean>>>>`
- **Summary**: Compiler defines selecting the output encoding for each of the 3 Atlas bake variants.

### LIGHT_FUNCTION_BAKE_PASS_PREFIX

- **Kind**: `const`
- **Signature**: `"light-function-bake:"`
- **Summary**: Prefix for cooked Light Function Atlas bake pass names (`light-function-bake:<format>`).

### LIGHT_FUNCTION_FRAGMENT_ENTRY

- **Kind**: `const`
- **Signature**: `"fs_main"`

### LIGHT_FUNCTION_INPUT_FIELDS

- **Kind**: `const`
- **Signature**: `readonly [readonly ["uv", "vec2<f32>"], readonly ["lightVector", "vec3<f32>"], readonly ["frameTime", "f32"], readonly ["texelSize", "vec2<f32>"]]`

### LIGHT_FUNCTION_SLOT

- **Kind**: `const`
- **Signature**: `"light_function"`

### LIGHT_FUNCTION_TEMPLATE_MODULE

- **Kind**: `const`
- **Signature**: `"forgeax_material::light_function_atlas_bake"`

### LIGHT_FUNCTION_VERTEX_ENTRY

- **Kind**: `const`
- **Signature**: `"vs_main"`

### lightFunctionAbiSource

- **Kind**: `function`
- **Signature**: `() => string`
- **Summary**: Canonical WGSL ABI source injected for `forgeax_material::light_function_v1`.

### lightFunctionBakePassName

- **Kind**: `function`
- **Signature**: `(format: LightFunctionAtlasFormat) => `${typeof LIGHT_FUNCTION_BAKE_PASS_PREFIX}${LightFunctionAtlasFormat}``
- **Summary**: Canonical cooked MaterialPass name for one Light Function Atlas format variant.

### LightFunctionBakeVariant

- **Kind**: `interface`
- **Signature**: `interface LightFunctionBakeVariant { format; vertexEntry; fragmentEntry; compile; sourceClosure; sourceClosureDigest }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `LightFunctionAtlasFormat` |
| `vertexEntry` | yes | `typeof LIGHT_FUNCTION_VERTEX_ENTRY` |
| `fragmentEntry` | yes | `typeof LIGHT_FUNCTION_FRAGMENT_ENTRY` |
| `compile` | yes | `CompileResult` |
| `sourceClosure` | yes | `readonly string[]` |
| `sourceClosureDigest` | yes | `string` |

### LightFunctionContract

- **Kind**: `interface`
- **Signature**: `interface LightFunctionContract { module; sourcePath; exportName; readsFrameTime }`

| Member | Required | Type |
|---|---|---|
| `module` | yes | `string` |
| `sourcePath` | yes | `string` |
| `exportName` | yes | `typeof LIGHT_FUNCTION_EXPORT` |
| `readsFrameTime` | yes | `boolean` |

### LightFunctionContractError

- **Kind**: `type`
- **Signature**: `type LightFunctionContractError = | MaterialErrorFor<'material-light-function-abi-mismatch'> | MaterialErrorFor<'material-light-function-forbidden-interface'>`

### LightFunctionContractRequest

- **Kind**: `interface`
- **Signature**: `interface LightFunctionContractRequest { material; pass; source; sourcePath }`

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `pass` | yes | `string` |
| `source` | yes | `string` |
| `sourcePath` | yes | `string` |

### LightFunctionCookRequest

- **Kind**: `interface`
- **Signature**: `interface LightFunctionCookRequest { material; table; sources; templateModule? }`

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `table` | yes | `MaterialTable` |
| `sources` | yes | `MaterialSourceCatalog` |
| `templateModule` | no | `string` |

### LightFunctionDynamicReflection

- **Kind**: `interface`
- **Signature**: `interface LightFunctionDynamicReflection { isDynamic; readsFrameTime; usesExternalTexture }`

| Member | Required | Type |
|---|---|---|
| `isDynamic` | yes | `boolean` |
| `readsFrameTime` | yes | `boolean` |
| `usesExternalTexture` | yes | `boolean` |

### lightFunctionSourceReadsFrameTime

- **Kind**: `function`
- **Signature**: `(source: string) => boolean`
- **Summary**: Static check for `LightFunctionInput.frameTime` references in WGSL source.

### listMaterialSourcePaths

- **Kind**: `function`
- **Signature**: `(roots: readonly string[]) => Promise<readonly string[]>`
- **Summary**: Discover the exact WGSL file namespace used by the material producer.

### LoweredStandardContract

- **Kind**: `interface`
- **Signature**: `interface LoweredStandardContract { layerPlan; paramSchema; defines; layoutIdentity }`
- **Summary**: The one build-time projection consumed by both Pack cooking and Vite.

| Member | Required | Type |
|---|---|---|
| `layerPlan` | yes | `StandardLayerPlan` |
| `paramSchema` | yes | `readonly ParamSchemaEntry[]` |
| `defines` | yes | `Readonly<Record<string, boolean>>` |
| `layoutIdentity` | yes | `string` |

### lowerMaterialVariantContext

- **Kind**: `function`
- **Signature**: `(context: MaterialVariantContext) => Readonly<Record<string, boolean>>`
- **Summary**: Lower a validated domain snapshot to the compiler's private boolean selectors.

### lowerSceneMaterialAddresses

- **Kind**: `function`
- **Signature**: `(source: string, rowStride: number) => string`
- **Summary**: Lower a 16-byte GPU Scene address to the selected program's typed row.

### lowerStandardContract

- **Kind**: `function`
- **Signature**: `(parameters: readonly MaterialParameter[], passes?: readonly MaterialPass[], material?: string, staticSwitches?: MaterialStaticSwitches) => Result<LoweredStandardContract, MaterialError>`
- **Summary**: Lower one Standard root contract exactly once.

### lowerStandardPhysicalBindings

- **Kind**: `function`
- **Signature**: `(source: string, schema: readonly ParamSchemaEntry[], specializeTextures?: boolean, defines?: Readonly<Record<string, boolean>>, cookedProjection?: number) => string`
- **Summary**: Lower the pass resources, texture aliases, and Standard texture-use policy.

### manifestMalformed

- **Kind**: `function`
- **Signature**: `(args: { readonly message: string; readonly hint: string; readonly reason?: string | undefined; }) => ShaderError`
- **Summary**: `manifest-malformed`: manifest.json schema validation failed (4 fields missing or JSON unparseable).

### MATERIAL_WGSL_PROFILE

- **Kind**: `const`
- **Signature**: `{ readonly id: "forgeax-material-wgsl-v1"; readonly language: "wgsl"; readonly profileVersion: "1.0.0"; readonly adapterVersion: "1.0.0"; readonly compilerVersion: "0.23.0"; readonly nagaVersion: "30…`

### MATERIAL_WGSL_PROFILE_CAPABILITIES

- **Kind**: `const`
- **Signature**: `readonly [{ readonly feature: "bool-define"; readonly supported: true; readonly evidence: "naga_oil 0.23 boolean defines"; }, { readonly feature: "int-define"; readonly supported: true; readonly evid…`

### MaterialComposeCompiler

- **Kind**: `type`
- **Signature**: `type MaterialComposeCompiler = ( request: MaterialComposeRequest, ) => Promise<MaterialComposedSource | CompileResult>`

### MaterialComposedSource

- **Kind**: `interface`
- **Signature**: `interface MaterialComposedSource { wgsl; bindings; deps; vertexInputs }`

| Member | Required | Type |
|---|---|---|
| `wgsl` | yes | `string` |
| `bindings` | yes | `readonly unknown[]` |
| `deps` | yes | `readonly string[]` |
| `vertexInputs` | yes | `readonly Readonly<Record<string, unknown>>[]` |

### MaterialCookArtifact

- **Kind**: `interface`
- **Signature**: `interface MaterialCookArtifact { bytes }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |

### MaterialCookedAsset

- **Kind**: `interface`
- **Signature**: `interface MaterialCookedAsset { resolved; passes; layerPlan }`

| Member | Required | Type |
|---|---|---|
| `resolved` | yes | `ResolvedMaterial` |
| `passes` | yes | `readonly MaterialCookedPass[]` |
| `layerPlan` | yes | `StandardLayerPlan` |

### MaterialCookedPass

- **Kind**: `interface`
- **Signature**: `interface MaterialCookedPass { pass; module; context; vertexColorAvailable?; parameters; paramSchema; generatedModule; sourceClosure, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `string` |
| `module` | yes | `string` |
| `context` | yes | `MaterialVariantContext` |
| `vertexColorAvailable` | no | `boolean` |
| `parameters` | yes | `readonly MaterialParameter[]` |
| `paramSchema` | yes | `readonly ParamSchemaEntry[]` |
| `generatedModule` | yes | `string` |
| `sourceClosure` | yes | `readonly string[]` |
| `sourceClosureDigest` | yes | `string` |
| `compile` | yes | `CompileResult` |
| `sceneCompile` | no | `CompileResult` |
| `layoutIdentity` | yes | `string` |
| `abi` | yes | `MaterialProgramAbi` |
| `readsVertexColor` | no | `boolean` |

### MaterialCookError

- **Kind**: `type`
- **Signature**: `type MaterialCookError = MaterialError | ShaderError`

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

### MaterialCookRefs

- **Kind**: `interface`
- **Signature**: `interface MaterialCookRefs { parent; textures; samplers; modules }`

| Member | Required | Type |
|---|---|---|
| `parent` | yes | `readonly string[]` |
| `textures` | yes | `readonly string[]` |
| `samplers` | yes | `readonly string[]` |
| `modules` | yes | `readonly string[]` |

### MaterialCookRequest

- **Kind**: `interface`
- **Signature**: `interface MaterialCookRequest { material; table; sources; context?; vertexColorAvailable? }`

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `table` | yes | `MaterialTable` |
| `sources` | yes | `MaterialSourceCatalog` |
| `context` | no | `MaterialVariantContext` |
| `vertexColorAvailable` | no | `boolean` |

### MaterialDefineValue

- **Kind**: `type`
- **Signature**: `type MaterialDefineValue = | { readonly type: 'undefined' } | { readonly type: 'bool'; readonly value: boolean } | { readonly type: 'int'; readonly value: number } | { readonly type: 'uint'; readonly…`

### materialDynamicInputModuleId

- **Kind**: `function`
- **Signature**: `(layout: MaterialDynamicInputLayout) => string`
- **Summary**: Stable module identity for a generated read-only Surface input page.

### MaterialPackCookProfile

- **Kind**: `type`
- **Signature**: `type MaterialPackCookProfile = 'webgpu-storage' | 'webgpu-storage-ray'`
- **Summary**: Explicit build targets; the default remains the complete portable publication.

### MaterialProfileError

- **Kind**: `interface`
- **Signature**: `interface MaterialProfileError { code; expected; hint; message; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `MaterialProfileErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `message` | yes | `string` |
| `detail` | yes | `{ readonly code: MaterialProfileErrorCode; readonly feature: string; readonly line: number; readonl…` |

### materialShaderSourceRoots

- **Kind**: `function`
- **Signature**: `() => readonly string[]`

### MaterialSourceCatalog

- **Kind**: `class`
- **Signature**: `class MaterialSourceCatalog { build(), withGeneratedSource(), lookup(), get(), resolve(), resolveSlot(), resolveSurfaceSlot(), entries() }`

### MaterialSourceCatalogInput

- **Kind**: `interface`
- **Signature**: `interface MaterialSourceCatalogInput { roots?; engine; project }`

| Member | Required | Type |
|---|---|---|
| `roots` | no | `readonly string[]` |
| `engine` | yes | `readonly MaterialSourceInput[]` |
| `project` | yes | `readonly MaterialSourceInput[]` |

### MaterialSourceInput

- **Kind**: `interface`
- **Signature**: `interface MaterialSourceInput { source; path; virtual? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `path` | yes | `string` |
| `virtual` | no | `boolean` |

### MaterialSourceRecord

- **Kind**: `interface`
- **Signature**: `interface MaterialSourceRecord { moduleId; provenance; slots }`

| Member | Required | Type |
|---|---|---|
| `moduleId` | yes | `string` |
| `provenance` | yes | `'engine' \| 'project'` |
| `slots` | yes | `readonly string[]` |

### MaterialSourceSnapshot

- **Kind**: `interface`
- **Signature**: `interface MaterialSourceSnapshot { roots; engine; project; identity }`
- **Summary**: Detached build-generation inputs.

| Member | Required | Type |
|---|---|---|
| `roots` | yes | `readonly string[]` |
| `engine` | yes | `readonly MaterialSourceFile[]` |
| `project` | yes | `readonly MaterialSourceFile[]` |
| `identity` | yes | `string` |

### MaterialSpecializationKey

- **Kind**: `interface`
- **Signature**: `interface MaterialSpecializationKey { preimage; digest }`

| Member | Required | Type |
|---|---|---|
| `preimage` | yes | `string` |
| `digest` | yes | `string` |

### MaterialSpecializationKeyInput

- **Kind**: `interface`
- **Signature**: `interface MaterialSpecializationKeyInput { contractHash; passes; vertexInputs; versions; path?; generation?; variantContext? }`

| Member | Required | Type |
|---|---|---|
| `contractHash` | yes | `string` |
| `passes` | yes | `readonly MaterialSpecializationPassInput[]` |
| `vertexInputs` | yes | `readonly Readonly<Record<string, unknown>>[]` |
| `versions` | yes | `{ readonly profile: string; readonly adapter: string; readonly compiler: string; }` |
| `path` | no | `string` |
| `generation` | no | `number` |
| `variantContext` | no | `MaterialVariantContext` |

### MaterialSpecializationPassInput

- **Kind**: `interface`
- **Signature**: `interface MaterialSpecializationPassInput { name; module; entries?; sourceClosure?; defs?; moduleSlots?; renderState? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `module` | yes | `string` |
| `entries` | no | `Readonly<Record<string, string>>` |
| `sourceClosure` | no | `Readonly<Record<string, string>>` |
| `defs` | no | `Readonly<Record<string, MaterialDefineValue>>` |
| `moduleSlots` | no | `Readonly<Record<string, string>>` |
| `renderState` | no | `Readonly<Record<string, unknown>>` |

### MaterialVariantContext

- **Kind**: `type`
- **Signature**: `type MaterialVariantContext = MaterialCookRasterContext`

### materialVertexInputs

- **Kind**: `function`
- **Signature**: `(source: string, entry: string, canonicalMesh?: boolean) => readonly { readonly semantic: string; readonly location: number; readonly format: string; }[]`
- **Summary**: Project geometry input facts from one selected, compiler-validated entry.

### MaterialWgslProfileCapability

- **Kind**: `interface`
- **Signature**: `interface MaterialWgslProfileCapability { feature; supported; evidence }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `MaterialWgslProfileFeature` |
| `supported` | yes | `boolean` |
| `evidence` | yes | `string` |

### MaterialWgslProfileFeature

- **Kind**: `type`
- **Signature**: `type MaterialWgslProfileFeature = (typeof MATERIAL_WGSL_PROFILE_CAPABILITIES)[number]['feature']`

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### ParamSchemaEntry

- **Kind**: `type`
- **Signature**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`

### ParsedReflection

- **Kind**: `interface`
- **Signature**: `interface ParsedReflection { bindings; uvSetCount; boundGlobals; wire }`
- **Summary**: Parse the BGL JSON string emitted by naga emit_reflection.

| Member | Required | Type |
|---|---|---|
| `bindings` | yes | `readonly BindGroupLayoutDescriptor[]` |
| `uvSetCount` | yes | `number` |
| `boundGlobals` | yes | `readonly ShaderReflectionBoundGlobal[]` |
| `wire` | yes | `ShaderReflection` |

### parseReflection

- **Kind**: `function`
- **Signature**: `(json: string) => ParsedReflection`

### PreparedEngineShaderSource

- **Kind**: `interface`
- **Signature**: `interface PreparedEngineShaderSource { source; imports }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `imports` | yes | `Readonly<Record<string, string>>` |

### PreparedStandardSource

- **Kind**: `interface`
- **Signature**: `interface PreparedStandardSource { source; imports; sourceClosure; sourceClosureDigest }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `imports` | yes | `Readonly<Record<string, string>>` |
| `sourceClosure` | yes | `readonly string[]` |
| `sourceClosureDigest` | yes | `string` |

### prepareEngineShaderSource

- **Kind**: `function`
- **Signature**: `(file: EngineShaderSource, imports: Readonly<Record<string, string>>, fallbackImports?: Readonly<Record<string, string>>, defines?: Readonly<Record<string, boolean>>, readImports?: (source: string, d…`
- **Summary**: Lower the built-in Standard Surface slot before the standalone manifest compiler sees the source.

### prepareShaderProgramCompiler

- **Kind**: `function`
- **Signature**: `() => Promise<Result<ShaderProgramCompiler, ShaderError>>`
- **Summary**: One initialized compiler service; source/reflection cache and GPU lifetime remain Registry-owned.

### prepareStandardSource

- **Kind**: `function`
- **Signature**: `(request: StandardSourcePreparationRequest) => Result<PreparedStandardSource, MaterialError>`
- **Summary**: Prepare a Standard template through the same catalog and Surface lowering used by Pack cooking.

### projectShaderConditionals

- **Kind**: `function`
- **Signature**: `(source: string, defines?: Readonly<Record<string, boolean>>, flattenTrueAxes?: FlattenedAxes, onlyDefined?: boolean) => string`

### RayMaterialCookRequest

- **Kind**: `interface`
- **Signature**: `interface RayMaterialCookRequest { material; table; sources; context? }`

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `table` | yes | `MaterialTable` |
| `sources` | yes | `MaterialSourceCatalog` |
| `context` | no | `RaySurfaceProgram['context']` |

### reachableShaderImportIds

- **Kind**: `function`
- **Signature**: `(source: string, imports: Readonly<Record<string, string>>, defines?: Readonly<Record<string, boolean>>) => Set<string>`

### reflectLightFunctionDynamic

- **Kind**: `function`
- **Signature**: `(reflection: ShaderReflection, options?: { readonly fragmentEntry?: string; readonly sourceReadsFrameTime?: boolean; }) => LightFunctionDynamicReflection`
- **Summary**: Reflect whether a compiled Light Function bake program is time/video dynamic.

### ResolvedMaterial

- **Kind**: `interface`
- **Signature**: `interface ResolvedMaterial { leaf; chain; asset }`

| Member | Required | Type |
|---|---|---|
| `leaf` | yes | `string` |
| `chain` | yes | `readonly string[]` |
| `asset` | yes | `MaterialAsset` |

### resolveImportModuleId

- **Kind**: `function`
- **Signature**: `(rawId: string, allImports: Readonly<Record<string, string>>) => string | undefined`

### resolveMaterialAsset

- **Kind**: `function`
- **Signature**: `(leaf: string, table: MaterialSource) => Result<ResolvedMaterial, MaterialError>`

### Result

- **Kind**: `type`
- **Signature**: `type Result = ResultOk<T> | ResultErr<E>`
- **Summary**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### ResultErr

- **Kind**: `interface`
- **Signature**: `interface ResultErr { ok; error; unwrap; unwrapOr }`
- **Summary**: Failure branch — plain field access (`.ok === false`, `.error: E`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `false` |
| `error` | yes | `E` |
| `unwrap` | yes | `() => never` |
| `unwrapOr` | yes | `(defaultValue: T) => T` |

### ResultOk

- **Kind**: `interface`
- **Signature**: `interface ResultOk { ok; value; unwrap; unwrapOr }`
- **Summary**: Success branch — plain field access (`.ok === true`, `.value: T`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `true` |
| `value` | yes | `T` |
| `unwrap` | yes | `() => T` |
| `unwrapOr` | yes | `(defaultValue: T) => T` |

### ShaderError

- **Kind**: `class`
- **Signature**: `class ShaderError`
- **Summary**: Structured shader error, shared by runtime lookup and build-time compilation.

### ShaderErrorCode

- **Kind**: `type`
- **Signature**: `type ShaderErrorCode = | 'shader-compile-failed' | 'compiler-init-failed' | 'manifest-malformed' | 'shader-not-found' | 'shader-import-not-found' | 'shader-circular-import' | 'shader-define-conflict'…`
- **Summary**: Shader compile-time error-code closed union — 7 members.

### ShaderErrorDetail

- **Kind**: `type`
- **Signature**: `type ShaderErrorDetail = | ShaderImportNotFoundDetail | ShaderCircularImportDetail | ShaderDefineConflictDetail | ShaderCompileFailedDetail | ShaderInitFailedDetail | ShaderManifestMalformedDetail | …`
- **Summary**: Discriminated union of the 6 typed `.detail` variants keyed on `code`.

### shaderNotFound

- **Kind**: `function`
- **Signature**: `(args: { readonly hash: string; readonly hint: string; }) => ShaderError`
- **Summary**: `shader-not-found`: ShaderRegistry.get(hash) hash miss.

### SINGLE_LAYER_MEDIUM_SURFACE_MODULE

- **Kind**: `const`
- **Signature**: `"forgeax_material::single_layer_medium_surface_v1"`

### standardMaterialDefines

- **Kind**: `function`
- **Signature**: `(schema: readonly ParamSchemaEntry[]) => Record<string, boolean>`
- **Summary**: Shared by exact-root cooking and the engine's fixed-layout shader producer.

### stockShaderVariants

- **Kind**: `function`
- **Signature**: `(fileName: string, source: string) => readonly StockShaderVariant[] | undefined`
- **Summary**: Logical files published by the stock source tree and by the Vite manifest.

### SURFACE_SLOT_MODULE

- **Kind**: `const`
- **Signature**: `"forgeax_material::slot::surface"`

### SurfaceComposition

- **Kind**: `interface`
- **Signature**: `interface SurfaceComposition { engineTemplateInputs; source; templateModule; surfaceModule; imports; sourceClosure; sourceClosureDigest; stages, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `engineTemplateInputs` | yes | `boolean` |
| `source` | yes | `string` |
| `templateModule` | yes | `string` |
| `surfaceModule` | yes | `string` |
| `imports` | yes | `Readonly<Record<string, string>>` |
| `sourceClosure` | yes | `readonly string[]` |
| `sourceClosureDigest` | yes | `string` |
| `stages` | yes | `readonly SurfaceCompositionStage[]` |
| `readsVertexColor` | yes | `boolean` |

### SurfaceCompositionRequest

- **Kind**: `interface`
- **Signature**: `interface SurfaceCompositionRequest { sceneDepth?; material; pass; templateModule; surfaceModule?; sources; generatedParameters?; surfaceModel?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `sceneDepth` | no | `'before-pass'` |
| `material` | yes | `string` |
| `pass` | yes | `string` |
| `templateModule` | yes | `string` |
| `surfaceModule` | no | `string` |
| `sources` | yes | `MaterialSourceCatalog` |
| `generatedParameters` | no | `string` |
| `surfaceModel` | no | `MaterialSurfaceModel` |
| `surfaceAbiVersion` | no | `1 \| 2` |
| `dynamicInput` | no | `MaterialDynamicInputLayout` |
| `deformation` | no | `MaterialDeformationDeclaration` |

### SurfaceCompositionStage

- **Kind**: `type`
- **Signature**: `type SurfaceCompositionStage = | 'slot-resolution' | 'source-closure' | 'surface-validation' | 'parameter-generation'`

### SurfaceContract

- **Kind**: `interface`
- **Signature**: `interface SurfaceContract { module; sourcePath; exportName; finish; vertex; vertexPrevious; vertexUsesFrameTime }`

| Member | Required | Type |
|---|---|---|
| `module` | yes | `string` |
| `sourcePath` | yes | `string` |
| `exportName` | yes | `typeof SURFACE_EXPORT` |
| `finish` | yes | `boolean` |
| `vertex` | yes | `boolean` |
| `vertexPrevious` | yes | `boolean` |
| `vertexUsesFrameTime` | yes | `boolean` |

### SurfaceContractRequest

- **Kind**: `interface`
- **Signature**: `interface SurfaceContractRequest { material; pass; source; sourcePath; model? }`

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `pass` | yes | `string` |
| `source` | yes | `string` |
| `sourcePath` | yes | `string` |
| `model` | no | `MaterialSurfaceModel` |

### terrainProgramSource

- **Kind**: `function`
- **Signature**: `(identifier: string) => { module: string; surface: string; defines: { readonly TERRAIN_GEOMETRY_AVAILABLE: true; readonly GPU_DRIVEN_SCENE_INDEX_AVAILABLE: false; readonly GPU_DRIVEN_SCENE_INDEX_EXPL…`
- **Summary**: Both built-in manifests and Pack cooking derive the fixed Terrain composition here.

### validateLightFunctionDependency

- **Kind**: `function`
- **Signature**: `(request: LightFunctionContractRequest) => Result<true, LightFunctionContractError>`
- **Summary**: Validate a helper module imported by a Light Function implementation.

### validateLightFunctionSource

- **Kind**: `function`
- **Signature**: `(request: LightFunctionContractRequest) => Result<LightFunctionContract, LightFunctionContractError>`
- **Summary**: Validate the narrow author-facing Light Function ABI before invoking the compiler.

### validateMaterialProgramBindings

- **Kind**: `function`
- **Signature**: `(program: MaterialProgram, groups: readonly BindGroupLayoutDescriptor[], systemInputs?: MaterialProgramSystemInputs) => ShaderError | undefined`
- **Summary**: Reflection checks declarations; it never chooses a resource's meaning.

### validateMaterialWgslSource

- **Kind**: `function`
- **Signature**: `(source: string) => Result<true, MaterialProfileError>`

### validateSurfaceSource

- **Kind**: `function`
- **Signature**: `(request: SurfaceContractRequest) => Result<SurfaceContract, SurfaceContractError>`
- **Summary**: Validate the narrow author-facing Surface ABI before invoking the compiler.

### waterDeformationAbiSource

- **Kind**: `function`
- **Signature**: `() => string`
