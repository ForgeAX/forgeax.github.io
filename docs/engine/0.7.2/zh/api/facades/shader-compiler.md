# @forgeax/engine/shader-compiler

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 133 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/shader-compiler';
```

## 导出符号

### buildMaterialSourceCatalog

- **类型**: `function`
- **签名**: `(input: MaterialSourceCatalogInput) => Result<MaterialSourceCatalog, MaterialError>`

### captureMaterialSourceSnapshot

- **类型**: `function`
- **签名**: `(roots: readonly string[], reader?: { readonly readText?: (path: string) => Promise<string>; readonly paths?: (roots: readonly string[]) => Promise<readonly string[]>; }) => Promise<MaterialSourceSna…`
- **说明**: Capture once for a fenced build, independently of live/default cooker behavior.

### characterizeMaterialWgslProfile

- **类型**: `function`
- **签名**: `() => readonly MaterialWgslProfileCapability[]`

### checkBindGroupOverflow

- **类型**: `function`
- **签名**: `(bgls: readonly BindGroupLayoutDescriptor[], materialShaderPath: string) => Result<void, ShaderError>`
- **说明**: Pre-check for material-shader BGL overflow (AC-07).

### collectMaterialCookRefs

- **类型**: `function`
- **签名**: `(material: Partial<MaterialAsset>) => MaterialCookRefs`

### collectMaterialSources

- **类型**: `function`
- **签名**: `(roots: readonly string[], engineRoots?: readonly string[], reader?: { readonly readText?: (path: string) => Promise<string>; readonly paths?: (roots: readonly string[]) => Promise<readonly string[]>…`

### compareDerivedMaterialInterface

- **类型**: `function`
- **签名**: `(derived: DerivedMaterialInterface, reflection: Pick<ParsedReflection, "boundGlobals">, ignoredParameters?: ReadonlySet<string>, allowEngineResources?: boolean, allowSceneRowPadding?: boolean, engine…`

### compareMaterialBindings

- **类型**: `function`
- **签名**: `(schema: readonly ParamSchemaEntry[], actualBgls: readonly BindGroupLayoutDescriptor[], materialShaderPath: string, ignoredParameters?: ReadonlySet<string>) => Result<void, ShaderError>`
- **说明**: Check the root-owned material bindings that occur in this Pass.

### compileFailed

- **类型**: `function`
- **签名**: `(args: { readonly message: string; readonly hint: string; readonly lineNum?: number | undefined; readonly linePos?: number | undefined; readonly compilerMessages?: readonly GPUCompilationMessage[] | …`
- **说明**: `shader-compile-failed`: naga parse_str or Validator::validate failure.

### compileLightFunctionMaterial

- **类型**: `function`
- **签名**: `(request: LightFunctionCookRequest, compiler: PreparedShaderCompiler) => Result<CookedLightFunctionMaterial, MaterialCookError>`
- **说明**: Synchronously compile a Light Function material using a prepared portable compiler.

### CompileOptions

- **类型**: `interface`
- **签名**: `interface CompileOptions { computeEntry?; renderEntries?; id?; imports?; generatedParameters?; surfaceModel?; surfaceModule?; defines?, … (+2) }`
- **说明**: Options accepted by `compileShader`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `computeEntry` | 否 | `string` |
| `renderEntries` | 否 | `{ readonly vertex: string; readonly fragment?: string; readonly colorFormats?: readonly GPUTextureF…` |
| `id` | 否 | `string` |
| `imports` | 否 | `Record<string, string>` |
| `generatedParameters` | 否 | `string` |
| `surfaceModel` | 否 | `MaterialSurfaceModel` |
| `surfaceModule` | 否 | `string` |
| `defines` | 否 | `Record<string, boolean>` |
| `dynamicOffsets` | 否 | `readonly { readonly group: number; readonly binding: number }[]` |
| `valueMemberReads` | 否 | `'shader-value-member-reads/1'` |

### CompileResult

- **类型**: `interface`
- **签名**: `interface CompileResult { wgsl; glsl; bindings; manifestEntry; deps; uvSetCount; reflection }`
- **说明**: Success-branch value of `compileShader`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `wgsl` | 是 | `string` |
| `glsl` | 是 | `string` |
| `bindings` | 是 | `readonly BindGroupLayoutDescriptor[]` |
| `manifestEntry` | 是 | `ManifestEntry` |
| `deps` | 是 | `string[]` |
| `uvSetCount` | 是 | `number` |
| `reflection` | 是 | `ShaderReflection` |

### compileShader

- **类型**: `function`
- **签名**: `(rawSource: string, options?: CompileOptions) => Promise<Result<CompileResult, ShaderErrorType>>`
- **说明**: Build-time pure function: WGSL -> triplet artefacts + reflection derivation.

### ComposedMaterial

- **类型**: `interface`
- **签名**: `interface ComposedMaterial { material; pass }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `pass` | 是 | `string` |

### composeLightFunctionSource

- **类型**: `function`
- **签名**: `(request: LightFunctionCompositionRequest) => Result<LightFunctionComposition, MaterialError>`
- **说明**: Resolve, validate, and compose a Light Function module into the Atlas bake template.

### composeMaterial

- **类型**: `function`
- **签名**: `(request: MaterialComposeRequest, compiler?: MaterialComposeCompiler) => Promise<Result<ComposedMaterial, unknown>>`

### composeSurfaceSource

- **类型**: `function`
- **签名**: `(request: SurfaceCompositionRequest) => Result<SurfaceComposition, MaterialError>`

### CookedLightFunctionMaterial

- **类型**: `interface`
- **签名**: `interface CookedLightFunctionMaterial { resolved; lightFunctionModule; parameters; paramSchema; generatedModule; layoutIdentity; sourceClosure; sourceClosureDigest, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolved` | 是 | `ResolvedMaterial` |
| `lightFunctionModule` | 是 | `string` |
| `parameters` | 是 | `readonly MaterialParameter[]` |
| `paramSchema` | 是 | `readonly ParamSchemaEntry[]` |
| `generatedModule` | 是 | `string` |
| `layoutIdentity` | 是 | `string` |
| `sourceClosure` | 是 | `readonly string[]` |
| `sourceClosureDigest` | 是 | `string` |
| `isDynamic` | 是 | `boolean` |
| `readsFrameTime` | 是 | `boolean` |
| `usesExternalTexture` | 是 | `boolean` |
| `variants` | 是 | `Readonly<Record<LightFunctionAtlasFormat, LightFunctionBakeVariant>>` |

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

### CookedRayMaterial

- **类型**: `interface`
- **签名**: `interface CookedRayMaterial { asset; program; sourceClosure }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `MaterialAsset` |
| `program` | 是 | `RaySurfaceProgram` |
| `sourceClosure` | 是 | `readonly string[]` |

### cookLightFunctionMaterial

- **类型**: `function`
- **签名**: `(request: LightFunctionCookRequest, compile?: typeof compileShader) => Promise<Result<CookedLightFunctionMaterial, MaterialCookError>>`
- **说明**: Cook a Light Function material into all 3 Atlas bake variants (rgba8unorm, r8unorm, rgba16float).

### cookMaterialAsset

- **类型**: `function`
- **签名**: `(request: MaterialCookRequest, compile?: typeof compileShader, selectedPasses?: readonly string[], preparedSurfaces?: MaterialSurfacePreparation) => Promise<Result<MaterialCookedAsset, MaterialCookEr…`

### cookRayMaterial

- **类型**: `function`
- **签名**: `(request: RayMaterialCookRequest, compile?: typeof compileShader) => Promise<Result<CookedRayMaterial, RayCookError>>`
- **说明**: Build-time derivative of the same resolved MaterialAsset.

### createMaterialArtifactDigest

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => string`

### createMaterialPackCooker

- **类型**: `function`
- **签名**: `(roots?: readonly string[], options?: { readonly profile?: MaterialPackCookProfile; readonly sourceSnapshot?: MaterialSourceSnapshot; readonly rasterSourceDigests?: readonly string[]; }) => NativeCoo…`
- **说明**: Build a Pack NativeCooker for authored WGSL material rows.

### createMaterialSpecializationKey

- **类型**: `function`
- **签名**: `(input: MaterialSpecializationKeyInput) => MaterialSpecializationKey`

### createShaderProgramCompiler

- **类型**: `function`
- **签名**: `() => typeof compileShader`
- **说明**: Scoped reuse, accounting for each immutable WGSL body only once.

### createTextureGeneratorPackCooker

- **类型**: `function`
- **签名**: `(roots?: readonly string[], options?: { readonly sourceSnapshot?: MaterialSourceSnapshot; }) => NativeCooker`
- **说明**: Prepare finite GPU programs only.

### digestMaterialSourceClosure

- **类型**: `function`
- **签名**: `(imports: Readonly<Record<string, string>>) => string`
- **说明**: Hash a material's resolved source closure with the same canonical ordering used by Surface composition.

### engineMaterialArtifactReceipt

- **类型**: `function`
- **签名**: `(file: EngineShaderSource, compiled: CompileResult, defines?: Readonly<Record<string, boolean>>) => Result<MaterialProgramAbi | undefined, ShaderError>`

### engineMaterialForwardFog

- **类型**: `function`
- **签名**: `(file: { readonly reservedIdentifier?: string | undefined; readonly program?: Pick<MaterialProgram, "forwardFog"> | undefined; }) => "height-vertex/1" | undefined`
- **说明**: Engine source ownership certifies stock writers; raw programs declare their own contract.

### engineMaterialParamSchema

- **类型**: `function`
- **签名**: `(identifier: string) => readonly ParamSchemaEntry[]`

### engineShaderDefines

- **类型**: `function`
- **签名**: `(identifier: string, authored?: Readonly<Record<string, boolean>>, selection?: Readonly<Record<string, boolean>>, pointShadows?: boolean, schema?: readonly ParamSchemaEntry[]) => Record<string, boole…`
- **说明**: One feature projection for build validation and runtime selection.

### EngineShaderSource

- **类型**: `interface`
- **签名**: `interface EngineShaderSource { id; source; reservedIdentifier?; surfaceModule?; surfaceModel?; deformation?; program?; paramSchema? }`
- **说明**: Data required for Engine source lowering; independent of files, plugins and workers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `source` | 是 | `string` |
| `reservedIdentifier` | 否 | `string \| undefined` |
| `surfaceModule` | 否 | `string` |
| `surfaceModel` | 否 | `MaterialSurfaceModel` |
| `deformation` | 否 | `MaterialDeformationDeclaration` |
| `program` | 否 | `MaterialProgram` |
| `paramSchema` | 否 | `readonly ParamSchemaEntry[]` |

### engineShaderSourceImports

- **类型**: `function`
- **签名**: `(file: EngineShaderSource, imports: Readonly<Record<string, string>>) => Record<string, string>`
- **说明**: Capture a program's semantic source dependencies, rather than the whole Engine catalog.

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### filterImportsByDefines

- **类型**: `function`
- **签名**: `(allImports: Record<string, string>, source: string, defines: Record<string, boolean>, axes: readonly string[], readImports?: (source: string, defines: Readonly<Record<string, boolean>>) => Set<strin…`

### GeneratedMaterialParameterProjection

- **类型**: `type`
- **签名**: `type GeneratedMaterialParameterProjection = MaterialParameterProjection`

### generateMaterialDynamicInputAccessor

- **类型**: `function`
- **签名**: `(layout: MaterialDynamicInputLayout) => string`
- **说明**: Generate the shared storage record and accessor for a declared page.

### generateParameterModule

- **类型**: `function`
- **签名**: `(schema: readonly ParamSchemaEntry[], options?: GenerateParameterModuleOptions) => string`

### getShaderCompilerFingerprint

- **类型**: `function`
- **签名**: `() => Promise<ResultOk<string> | ResultErr<ShaderError>>`
- **说明**: Build-time identity of the public compiler, its native adapter and verified payload.

### initFailed

- **类型**: `function`
- **签名**: `(args: { readonly message: string; readonly hint: string; readonly reason?: string | undefined; }) => ShaderError`
- **说明**: `compiler-init-failed`: wasm loading or init() failure (cold start / missing wasm artifact).

### LIGHT_FUNCTION_ABI_MODULE

- **类型**: `const`
- **签名**: `"forgeax_material::light_function_v1"`

### LIGHT_FUNCTION_BAKE_FORMAT_DEFINES

- **类型**: `const`
- **签名**: `Readonly<Record<"r8unorm" | "rgba16float" | "rgba8unorm", Readonly<Record<string, boolean>>>>`
- **说明**: Compiler defines selecting the output encoding for each of the 3 Atlas bake variants.

### LIGHT_FUNCTION_BAKE_PASS_PREFIX

- **类型**: `const`
- **签名**: `"light-function-bake:"`
- **说明**: Prefix for cooked Light Function Atlas bake pass names (`light-function-bake:<format>`).

### LIGHT_FUNCTION_FRAGMENT_ENTRY

- **类型**: `const`
- **签名**: `"fs_main"`

### LIGHT_FUNCTION_INPUT_FIELDS

- **类型**: `const`
- **签名**: `readonly [readonly ["uv", "vec2<f32>"], readonly ["lightVector", "vec3<f32>"], readonly ["frameTime", "f32"], readonly ["texelSize", "vec2<f32>"]]`

### LIGHT_FUNCTION_SLOT

- **类型**: `const`
- **签名**: `"light_function"`

### LIGHT_FUNCTION_TEMPLATE_MODULE

- **类型**: `const`
- **签名**: `"forgeax_material::light_function_atlas_bake"`

### LIGHT_FUNCTION_VERTEX_ENTRY

- **类型**: `const`
- **签名**: `"vs_main"`

### lightFunctionAbiSource

- **类型**: `function`
- **签名**: `() => string`
- **说明**: Canonical WGSL ABI source injected for `forgeax_material::light_function_v1`.

### lightFunctionBakePassName

- **类型**: `function`
- **签名**: `(format: LightFunctionAtlasFormat) => `${typeof LIGHT_FUNCTION_BAKE_PASS_PREFIX}${LightFunctionAtlasFormat}``
- **说明**: Canonical cooked MaterialPass name for one Light Function Atlas format variant.

### LightFunctionBakeVariant

- **类型**: `interface`
- **签名**: `interface LightFunctionBakeVariant { format; vertexEntry; fragmentEntry; compile; sourceClosure; sourceClosureDigest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `LightFunctionAtlasFormat` |
| `vertexEntry` | 是 | `typeof LIGHT_FUNCTION_VERTEX_ENTRY` |
| `fragmentEntry` | 是 | `typeof LIGHT_FUNCTION_FRAGMENT_ENTRY` |
| `compile` | 是 | `CompileResult` |
| `sourceClosure` | 是 | `readonly string[]` |
| `sourceClosureDigest` | 是 | `string` |

### LightFunctionContract

- **类型**: `interface`
- **签名**: `interface LightFunctionContract { module; sourcePath; exportName; readsFrameTime }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `module` | 是 | `string` |
| `sourcePath` | 是 | `string` |
| `exportName` | 是 | `typeof LIGHT_FUNCTION_EXPORT` |
| `readsFrameTime` | 是 | `boolean` |

### LightFunctionContractError

- **类型**: `type`
- **签名**: `type LightFunctionContractError = | MaterialErrorFor<'material-light-function-abi-mismatch'> | MaterialErrorFor<'material-light-function-forbidden-interface'>`

### LightFunctionContractRequest

- **类型**: `interface`
- **签名**: `interface LightFunctionContractRequest { material; pass; source; sourcePath }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `pass` | 是 | `string` |
| `source` | 是 | `string` |
| `sourcePath` | 是 | `string` |

### LightFunctionCookRequest

- **类型**: `interface`
- **签名**: `interface LightFunctionCookRequest { material; table; sources; templateModule? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `table` | 是 | `MaterialTable` |
| `sources` | 是 | `MaterialSourceCatalog` |
| `templateModule` | 否 | `string` |

### LightFunctionDynamicReflection

- **类型**: `interface`
- **签名**: `interface LightFunctionDynamicReflection { isDynamic; readsFrameTime; usesExternalTexture }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `isDynamic` | 是 | `boolean` |
| `readsFrameTime` | 是 | `boolean` |
| `usesExternalTexture` | 是 | `boolean` |

### lightFunctionSourceReadsFrameTime

- **类型**: `function`
- **签名**: `(source: string) => boolean`
- **说明**: Static check for `LightFunctionInput.frameTime` references in WGSL source.

### listMaterialSourcePaths

- **类型**: `function`
- **签名**: `(roots: readonly string[]) => Promise<readonly string[]>`
- **说明**: Discover the exact WGSL file namespace used by the material producer.

### LoweredStandardContract

- **类型**: `interface`
- **签名**: `interface LoweredStandardContract { layerPlan; paramSchema; defines; layoutIdentity }`
- **说明**: The one build-time projection consumed by both Pack cooking and Vite.

| 成员 | 必填 | 类型 |
|---|---|---|
| `layerPlan` | 是 | `StandardLayerPlan` |
| `paramSchema` | 是 | `readonly ParamSchemaEntry[]` |
| `defines` | 是 | `Readonly<Record<string, boolean>>` |
| `layoutIdentity` | 是 | `string` |

### lowerMaterialVariantContext

- **类型**: `function`
- **签名**: `(context: MaterialVariantContext) => Readonly<Record<string, boolean>>`
- **说明**: Lower a validated domain snapshot to the compiler's private boolean selectors.

### lowerSceneMaterialAddresses

- **类型**: `function`
- **签名**: `(source: string, rowStride: number) => string`
- **说明**: Lower a 16-byte GPU Scene address to the selected program's typed row.

### lowerStandardContract

- **类型**: `function`
- **签名**: `(parameters: readonly MaterialParameter[], passes?: readonly MaterialPass[], material?: string, staticSwitches?: MaterialStaticSwitches) => Result<LoweredStandardContract, MaterialError>`
- **说明**: Lower one Standard root contract exactly once.

### lowerStandardPhysicalBindings

- **类型**: `function`
- **签名**: `(source: string, schema: readonly ParamSchemaEntry[], specializeTextures?: boolean, defines?: Readonly<Record<string, boolean>>, cookedProjection?: number) => string`
- **说明**: Lower the pass resources, texture aliases, and Standard texture-use policy.

### manifestMalformed

- **类型**: `function`
- **签名**: `(args: { readonly message: string; readonly hint: string; readonly reason?: string | undefined; }) => ShaderError`
- **说明**: `manifest-malformed`: manifest.json schema validation failed (4 fields missing or JSON unparseable).

### MATERIAL_WGSL_PROFILE

- **类型**: `const`
- **签名**: `{ readonly id: "forgeax-material-wgsl-v1"; readonly language: "wgsl"; readonly profileVersion: "1.0.0"; readonly adapterVersion: "1.0.0"; readonly compilerVersion: "0.23.0"; readonly nagaVersion: "30…`

### MATERIAL_WGSL_PROFILE_CAPABILITIES

- **类型**: `const`
- **签名**: `readonly [{ readonly feature: "bool-define"; readonly supported: true; readonly evidence: "naga_oil 0.23 boolean defines"; }, { readonly feature: "int-define"; readonly supported: true; readonly evid…`

### MaterialComposeCompiler

- **类型**: `type`
- **签名**: `type MaterialComposeCompiler = ( request: MaterialComposeRequest, ) => Promise<MaterialComposedSource | CompileResult>`

### MaterialComposedSource

- **类型**: `interface`
- **签名**: `interface MaterialComposedSource { wgsl; bindings; deps; vertexInputs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wgsl` | 是 | `string` |
| `bindings` | 是 | `readonly unknown[]` |
| `deps` | 是 | `readonly string[]` |
| `vertexInputs` | 是 | `readonly Readonly<Record<string, unknown>>[]` |

### MaterialCookArtifact

- **类型**: `interface`
- **签名**: `interface MaterialCookArtifact { bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |

### MaterialCookedAsset

- **类型**: `interface`
- **签名**: `interface MaterialCookedAsset { resolved; passes; layerPlan }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolved` | 是 | `ResolvedMaterial` |
| `passes` | 是 | `readonly MaterialCookedPass[]` |
| `layerPlan` | 是 | `StandardLayerPlan` |

### MaterialCookedPass

- **类型**: `interface`
- **签名**: `interface MaterialCookedPass { pass; module; context; vertexColorAvailable?; parameters; paramSchema; generatedModule; sourceClosure, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `string` |
| `module` | 是 | `string` |
| `context` | 是 | `MaterialVariantContext` |
| `vertexColorAvailable` | 否 | `boolean` |
| `parameters` | 是 | `readonly MaterialParameter[]` |
| `paramSchema` | 是 | `readonly ParamSchemaEntry[]` |
| `generatedModule` | 是 | `string` |
| `sourceClosure` | 是 | `readonly string[]` |
| `sourceClosureDigest` | 是 | `string` |
| `compile` | 是 | `CompileResult` |
| `sceneCompile` | 否 | `CompileResult` |
| `layoutIdentity` | 是 | `string` |
| `abi` | 是 | `MaterialProgramAbi` |
| `readsVertexColor` | 否 | `boolean` |

### MaterialCookError

- **类型**: `type`
- **签名**: `type MaterialCookError = MaterialError | ShaderError`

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

### MaterialCookRefs

- **类型**: `interface`
- **签名**: `interface MaterialCookRefs { parent; textures; samplers; modules }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parent` | 是 | `readonly string[]` |
| `textures` | 是 | `readonly string[]` |
| `samplers` | 是 | `readonly string[]` |
| `modules` | 是 | `readonly string[]` |

### MaterialCookRequest

- **类型**: `interface`
- **签名**: `interface MaterialCookRequest { material; table; sources; context?; vertexColorAvailable? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `table` | 是 | `MaterialTable` |
| `sources` | 是 | `MaterialSourceCatalog` |
| `context` | 否 | `MaterialVariantContext` |
| `vertexColorAvailable` | 否 | `boolean` |

### MaterialDefineValue

- **类型**: `type`
- **签名**: `type MaterialDefineValue = | { readonly type: 'undefined' } | { readonly type: 'bool'; readonly value: boolean } | { readonly type: 'int'; readonly value: number } | { readonly type: 'uint'; readonly…`

### materialDynamicInputModuleId

- **类型**: `function`
- **签名**: `(layout: MaterialDynamicInputLayout) => string`
- **说明**: Stable module identity for a generated read-only Surface input page.

### MaterialPackCookProfile

- **类型**: `type`
- **签名**: `type MaterialPackCookProfile = 'webgpu-storage' | 'webgpu-storage-ray'`
- **说明**: Explicit build targets; the default remains the complete portable publication.

### MaterialProfileError

- **类型**: `interface`
- **签名**: `interface MaterialProfileError { code; expected; hint; message; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `MaterialProfileErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `message` | 是 | `string` |
| `detail` | 是 | `{ readonly code: MaterialProfileErrorCode; readonly feature: string; readonly line: number; readonl…` |

### materialShaderSourceRoots

- **类型**: `function`
- **签名**: `() => readonly string[]`

### MaterialSourceCatalog

- **类型**: `class`
- **签名**: `class MaterialSourceCatalog { build(), withGeneratedSource(), lookup(), get(), resolve(), resolveSlot(), resolveSurfaceSlot(), entries() }`

### MaterialSourceCatalogInput

- **类型**: `interface`
- **签名**: `interface MaterialSourceCatalogInput { roots?; engine; project }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `roots` | 否 | `readonly string[]` |
| `engine` | 是 | `readonly MaterialSourceInput[]` |
| `project` | 是 | `readonly MaterialSourceInput[]` |

### MaterialSourceInput

- **类型**: `interface`
- **签名**: `interface MaterialSourceInput { source; path; virtual? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `path` | 是 | `string` |
| `virtual` | 否 | `boolean` |

### MaterialSourceRecord

- **类型**: `interface`
- **签名**: `interface MaterialSourceRecord { moduleId; provenance; slots }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `moduleId` | 是 | `string` |
| `provenance` | 是 | `'engine' \| 'project'` |
| `slots` | 是 | `readonly string[]` |

### MaterialSourceSnapshot

- **类型**: `interface`
- **签名**: `interface MaterialSourceSnapshot { roots; engine; project; identity }`
- **说明**: Detached build-generation inputs.

| 成员 | 必填 | 类型 |
|---|---|---|
| `roots` | 是 | `readonly string[]` |
| `engine` | 是 | `readonly MaterialSourceFile[]` |
| `project` | 是 | `readonly MaterialSourceFile[]` |
| `identity` | 是 | `string` |

### MaterialSpecializationKey

- **类型**: `interface`
- **签名**: `interface MaterialSpecializationKey { preimage; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `preimage` | 是 | `string` |
| `digest` | 是 | `string` |

### MaterialSpecializationKeyInput

- **类型**: `interface`
- **签名**: `interface MaterialSpecializationKeyInput { contractHash; passes; vertexInputs; versions; path?; generation?; variantContext? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `contractHash` | 是 | `string` |
| `passes` | 是 | `readonly MaterialSpecializationPassInput[]` |
| `vertexInputs` | 是 | `readonly Readonly<Record<string, unknown>>[]` |
| `versions` | 是 | `{ readonly profile: string; readonly adapter: string; readonly compiler: string; }` |
| `path` | 否 | `string` |
| `generation` | 否 | `number` |
| `variantContext` | 否 | `MaterialVariantContext` |

### MaterialSpecializationPassInput

- **类型**: `interface`
- **签名**: `interface MaterialSpecializationPassInput { name; module; entries?; sourceClosure?; defs?; moduleSlots?; renderState? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `module` | 是 | `string` |
| `entries` | 否 | `Readonly<Record<string, string>>` |
| `sourceClosure` | 否 | `Readonly<Record<string, string>>` |
| `defs` | 否 | `Readonly<Record<string, MaterialDefineValue>>` |
| `moduleSlots` | 否 | `Readonly<Record<string, string>>` |
| `renderState` | 否 | `Readonly<Record<string, unknown>>` |

### MaterialVariantContext

- **类型**: `type`
- **签名**: `type MaterialVariantContext = MaterialCookRasterContext`

### materialVertexInputs

- **类型**: `function`
- **签名**: `(source: string, entry: string, canonicalMesh?: boolean) => readonly { readonly semantic: string; readonly location: number; readonly format: string; }[]`
- **说明**: Project geometry input facts from one selected, compiler-validated entry.

### MaterialWgslProfileCapability

- **类型**: `interface`
- **签名**: `interface MaterialWgslProfileCapability { feature; supported; evidence }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `MaterialWgslProfileFeature` |
| `supported` | 是 | `boolean` |
| `evidence` | 是 | `string` |

### MaterialWgslProfileFeature

- **类型**: `type`
- **签名**: `type MaterialWgslProfileFeature = (typeof MATERIAL_WGSL_PROFILE_CAPABILITIES)[number]['feature']`

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### ParamSchemaEntry

- **类型**: `type`
- **签名**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`

### ParsedReflection

- **类型**: `interface`
- **签名**: `interface ParsedReflection { bindings; uvSetCount; boundGlobals; wire }`
- **说明**: Parse the BGL JSON string emitted by naga emit_reflection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bindings` | 是 | `readonly BindGroupLayoutDescriptor[]` |
| `uvSetCount` | 是 | `number` |
| `boundGlobals` | 是 | `readonly ShaderReflectionBoundGlobal[]` |
| `wire` | 是 | `ShaderReflection` |

### parseReflection

- **类型**: `function`
- **签名**: `(json: string) => ParsedReflection`

### PreparedEngineShaderSource

- **类型**: `interface`
- **签名**: `interface PreparedEngineShaderSource { source; imports }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `imports` | 是 | `Readonly<Record<string, string>>` |

### PreparedStandardSource

- **类型**: `interface`
- **签名**: `interface PreparedStandardSource { source; imports; sourceClosure; sourceClosureDigest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `imports` | 是 | `Readonly<Record<string, string>>` |
| `sourceClosure` | 是 | `readonly string[]` |
| `sourceClosureDigest` | 是 | `string` |

### prepareEngineShaderSource

- **类型**: `function`
- **签名**: `(file: EngineShaderSource, imports: Readonly<Record<string, string>>, fallbackImports?: Readonly<Record<string, string>>, defines?: Readonly<Record<string, boolean>>, readImports?: (source: string, d…`
- **说明**: Lower the built-in Standard Surface slot before the standalone manifest compiler sees the source.

### prepareShaderProgramCompiler

- **类型**: `function`
- **签名**: `() => Promise<Result<ShaderProgramCompiler, ShaderError>>`
- **说明**: One initialized compiler service; source/reflection cache and GPU lifetime remain Registry-owned.

### prepareStandardSource

- **类型**: `function`
- **签名**: `(request: StandardSourcePreparationRequest) => Result<PreparedStandardSource, MaterialError>`
- **说明**: Prepare a Standard template through the same catalog and Surface lowering used by Pack cooking.

### projectShaderConditionals

- **类型**: `function`
- **签名**: `(source: string, defines?: Readonly<Record<string, boolean>>, flattenTrueAxes?: FlattenedAxes, onlyDefined?: boolean) => string`

### RayMaterialCookRequest

- **类型**: `interface`
- **签名**: `interface RayMaterialCookRequest { material; table; sources; context? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `table` | 是 | `MaterialTable` |
| `sources` | 是 | `MaterialSourceCatalog` |
| `context` | 否 | `RaySurfaceProgram['context']` |

### reachableShaderImportIds

- **类型**: `function`
- **签名**: `(source: string, imports: Readonly<Record<string, string>>, defines?: Readonly<Record<string, boolean>>) => Set<string>`

### reflectLightFunctionDynamic

- **类型**: `function`
- **签名**: `(reflection: ShaderReflection, options?: { readonly fragmentEntry?: string; readonly sourceReadsFrameTime?: boolean; }) => LightFunctionDynamicReflection`
- **说明**: Reflect whether a compiled Light Function bake program is time/video dynamic.

### ResolvedMaterial

- **类型**: `interface`
- **签名**: `interface ResolvedMaterial { leaf; chain; asset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `leaf` | 是 | `string` |
| `chain` | 是 | `readonly string[]` |
| `asset` | 是 | `MaterialAsset` |

### resolveImportModuleId

- **类型**: `function`
- **签名**: `(rawId: string, allImports: Readonly<Record<string, string>>) => string | undefined`

### resolveMaterialAsset

- **类型**: `function`
- **签名**: `(leaf: string, table: MaterialSource) => Result<ResolvedMaterial, MaterialError>`

### Result

- **类型**: `type`
- **签名**: `type Result = ResultOk<T> | ResultErr<E>`
- **说明**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### ResultErr

- **类型**: `interface`
- **签名**: `interface ResultErr { ok; error; unwrap; unwrapOr }`
- **说明**: Failure branch — plain field access (`.ok === false`, `.error: E`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `false` |
| `error` | 是 | `E` |
| `unwrap` | 是 | `() => never` |
| `unwrapOr` | 是 | `(defaultValue: T) => T` |

### ResultOk

- **类型**: `interface`
- **签名**: `interface ResultOk { ok; value; unwrap; unwrapOr }`
- **说明**: Success branch — plain field access (`.ok === true`, `.value: T`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `true` |
| `value` | 是 | `T` |
| `unwrap` | 是 | `() => T` |
| `unwrapOr` | 是 | `(defaultValue: T) => T` |

### ShaderError

- **类型**: `class`
- **签名**: `class ShaderError`
- **说明**: Structured shader error, shared by runtime lookup and build-time compilation.

### ShaderErrorCode

- **类型**: `type`
- **签名**: `type ShaderErrorCode = | 'shader-compile-failed' | 'compiler-init-failed' | 'manifest-malformed' | 'shader-not-found' | 'shader-import-not-found' | 'shader-circular-import' | 'shader-define-conflict'…`
- **说明**: Shader compile-time error-code closed union — 7 members.

### ShaderErrorDetail

- **类型**: `type`
- **签名**: `type ShaderErrorDetail = | ShaderImportNotFoundDetail | ShaderCircularImportDetail | ShaderDefineConflictDetail | ShaderCompileFailedDetail | ShaderInitFailedDetail | ShaderManifestMalformedDetail | …`
- **说明**: Discriminated union of the 6 typed `.detail` variants keyed on `code`.

### shaderNotFound

- **类型**: `function`
- **签名**: `(args: { readonly hash: string; readonly hint: string; }) => ShaderError`
- **说明**: `shader-not-found`: ShaderRegistry.get(hash) hash miss.

### SINGLE_LAYER_MEDIUM_SURFACE_MODULE

- **类型**: `const`
- **签名**: `"forgeax_material::single_layer_medium_surface_v1"`

### standardMaterialDefines

- **类型**: `function`
- **签名**: `(schema: readonly ParamSchemaEntry[]) => Record<string, boolean>`
- **说明**: Shared by exact-root cooking and the engine's fixed-layout shader producer.

### stockShaderVariants

- **类型**: `function`
- **签名**: `(fileName: string, source: string) => readonly StockShaderVariant[] | undefined`
- **说明**: Logical files published by the stock source tree and by the Vite manifest.

### SURFACE_SLOT_MODULE

- **类型**: `const`
- **签名**: `"forgeax_material::slot::surface"`

### SurfaceComposition

- **类型**: `interface`
- **签名**: `interface SurfaceComposition { engineTemplateInputs; source; templateModule; surfaceModule; imports; sourceClosure; sourceClosureDigest; stages, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `engineTemplateInputs` | 是 | `boolean` |
| `source` | 是 | `string` |
| `templateModule` | 是 | `string` |
| `surfaceModule` | 是 | `string` |
| `imports` | 是 | `Readonly<Record<string, string>>` |
| `sourceClosure` | 是 | `readonly string[]` |
| `sourceClosureDigest` | 是 | `string` |
| `stages` | 是 | `readonly SurfaceCompositionStage[]` |
| `readsVertexColor` | 是 | `boolean` |

### SurfaceCompositionRequest

- **类型**: `interface`
- **签名**: `interface SurfaceCompositionRequest { sceneDepth?; material; pass; templateModule; surfaceModule?; sources; generatedParameters?; surfaceModel?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneDepth` | 否 | `'before-pass'` |
| `material` | 是 | `string` |
| `pass` | 是 | `string` |
| `templateModule` | 是 | `string` |
| `surfaceModule` | 否 | `string` |
| `sources` | 是 | `MaterialSourceCatalog` |
| `generatedParameters` | 否 | `string` |
| `surfaceModel` | 否 | `MaterialSurfaceModel` |
| `surfaceAbiVersion` | 否 | `1 \| 2` |
| `dynamicInput` | 否 | `MaterialDynamicInputLayout` |
| `deformation` | 否 | `MaterialDeformationDeclaration` |

### SurfaceCompositionStage

- **类型**: `type`
- **签名**: `type SurfaceCompositionStage = | 'slot-resolution' | 'source-closure' | 'surface-validation' | 'parameter-generation'`

### SurfaceContract

- **类型**: `interface`
- **签名**: `interface SurfaceContract { module; sourcePath; exportName; finish; vertex; vertexPrevious; vertexUsesFrameTime }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `module` | 是 | `string` |
| `sourcePath` | 是 | `string` |
| `exportName` | 是 | `typeof SURFACE_EXPORT` |
| `finish` | 是 | `boolean` |
| `vertex` | 是 | `boolean` |
| `vertexPrevious` | 是 | `boolean` |
| `vertexUsesFrameTime` | 是 | `boolean` |

### SurfaceContractRequest

- **类型**: `interface`
- **签名**: `interface SurfaceContractRequest { material; pass; source; sourcePath; model? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `pass` | 是 | `string` |
| `source` | 是 | `string` |
| `sourcePath` | 是 | `string` |
| `model` | 否 | `MaterialSurfaceModel` |

### terrainProgramSource

- **类型**: `function`
- **签名**: `(identifier: string) => { module: string; surface: string; defines: { readonly TERRAIN_GEOMETRY_AVAILABLE: true; readonly GPU_DRIVEN_SCENE_INDEX_AVAILABLE: false; readonly GPU_DRIVEN_SCENE_INDEX_EXPL…`
- **说明**: Both built-in manifests and Pack cooking derive the fixed Terrain composition here.

### validateLightFunctionDependency

- **类型**: `function`
- **签名**: `(request: LightFunctionContractRequest) => Result<true, LightFunctionContractError>`
- **说明**: Validate a helper module imported by a Light Function implementation.

### validateLightFunctionSource

- **类型**: `function`
- **签名**: `(request: LightFunctionContractRequest) => Result<LightFunctionContract, LightFunctionContractError>`
- **说明**: Validate the narrow author-facing Light Function ABI before invoking the compiler.

### validateMaterialProgramBindings

- **类型**: `function`
- **签名**: `(program: MaterialProgram, groups: readonly BindGroupLayoutDescriptor[], systemInputs?: MaterialProgramSystemInputs) => ShaderError | undefined`
- **说明**: Reflection checks declarations; it never chooses a resource's meaning.

### validateMaterialWgslSource

- **类型**: `function`
- **签名**: `(source: string) => Result<true, MaterialProfileError>`

### validateSurfaceSource

- **类型**: `function`
- **签名**: `(request: SurfaceContractRequest) => Result<SurfaceContract, SurfaceContractError>`
- **说明**: Validate the narrow author-facing Surface ABI before invoking the compiler.

### waterDeformationAbiSource

- **类型**: `function`
- **签名**: `() => string`
