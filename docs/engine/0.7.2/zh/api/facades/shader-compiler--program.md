# @forgeax/engine/shader-compiler/program

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 39 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/shader-compiler/program';
```

## 导出符号

### compileMaterialSelection

- **类型**: `function`
- **签名**: `(request: MaterialCookRequest, compiler: PreparedShaderCompiler, selectedPasses: readonly string[]) => Result<MaterialCookedAsset, MaterialCookError>`
- **说明**: Compile only the requested passes under an initialized, portable compiler.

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

### compileRayMaterialSelection

- **类型**: `function`
- **签名**: `(request: RayMaterialCookRequest, compiler: PreparedShaderCompiler) => Result<CookedRayMaterial, RayCookError>`
- **说明**: Compile the selected Ray or Card context using the same MaterialAsset contract.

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

### CookedRayMaterial

- **类型**: `interface`
- **签名**: `interface CookedRayMaterial { asset; program; sourceClosure }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `MaterialAsset` |
| `program` | 是 | `RaySurfaceProgram` |
| `sourceClosure` | 是 | `readonly string[]` |

### engineMaterialArtifactReceipt

- **类型**: `function`
- **签名**: `(file: EngineShaderSource, compiled: CompileResult, defines?: Readonly<Record<string, boolean>>) => Result<MaterialProgramAbi | undefined, ShaderError>`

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

### GlslProgramOptions

- **类型**: `interface`
- **签名**: `interface GlslProgramOptions { defines?; webgl; fragmentEntry?; external? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `defines` | 否 | `Readonly<Record<string, string>>` |
| `webgl` | 是 | `WebGlDialectOptions` |
| `fragmentEntry` | 否 | `string` |
| `external` | 否 | `readonly string[]` |

### GlslStageArgument

- **类型**: `interface`
- **签名**: `interface GlslStageArgument { name; type; location }`
- **说明**: One input of a hosted stage function; a built-in has no location and is named by `name`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `string` |
| `location` | 是 | `number \| null` |

### GlslStageOptions

- **类型**: `interface`
- **签名**: `interface GlslStageOptions { stage; defines?; webgl?; entryPoint? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `'vertex' \| 'fragment'` |
| `defines` | 否 | `Readonly<Record<string, string>>` |
| `webgl` | 否 | `WebGlDialectOptions` |
| `entryPoint` | 否 | `string` |

### MATERIAL_RASTER_SOURCES_PATH

- **类型**: `const`
- **签名**: `"materials/raster-sources.json"`

### MaterialCookedAsset

- **类型**: `interface`
- **签名**: `interface MaterialCookedAsset { resolved; passes; layerPlan }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolved` | 是 | `ResolvedMaterial` |
| `passes` | 是 | `readonly MaterialCookedPass[]` |
| `layerPlan` | 是 | `StandardLayerPlan` |

### MaterialCookError

- **类型**: `type`
- **签名**: `type MaterialCookError = MaterialError | ShaderError`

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

### MaterialRasterSourcePublication

- **类型**: `interface`
- **签名**: `interface MaterialRasterSourcePublication { schemaVersion; programSetDigest; modules; vertexColorOverrides }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof MATERIAL_RASTER_SOURCES_SCHEMA` |
| `programSetDigest` | 是 | `string` |
| `modules` | 是 | `MaterialSourcePublication` |
| `vertexColorOverrides` | 是 | `Readonly<Record<string, boolean>>` |

### MaterialRasterSourceSelection

- **类型**: `interface`
- **签名**: `interface MaterialRasterSourceSelection { material; pass; context; address; artifactDigest; vertexColorAvailable? }`
- **说明**: Exact producer-selected compilation input with the expected output identity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `pass` | 是 | `string` |
| `context` | 是 | `MaterialCookRasterContext` |
| `address` | 是 | `MaterialProgramAddress` |
| `artifactDigest` | 是 | `string` |
| `vertexColorAvailable` | 否 | `boolean` |

### MaterialSourceProgramRequest

- **类型**: `interface`
- **签名**: `interface MaterialSourceProgramRequest { engine; selections }`
- **说明**: One demand group shares the original module closure across selected assets.

| 成员 | 必填 | 类型 |
|---|---|---|
| `engine` | 是 | `EngineSources` |
| `selections` | 是 | `readonly MaterialRasterSourceSelection[]` |

### MaterialSourcePublication

- **类型**: `interface`
- **签名**: `interface MaterialSourcePublication { schemaVersion; modules }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'material-source-modules/1'` |
| `modules` | 是 | `readonly ( \| { readonly kind: 'engine'; readonly module: string; readonly digest: string } \| { read…` |

### materialVertexInputs

- **类型**: `function`
- **签名**: `(source: string, entry: string, canonicalMesh?: boolean) => readonly { readonly semantic: string; readonly location: number; readonly format: string; }[]`
- **说明**: Project geometry input facts from one selected, compiler-validated entry.

### PreparedEngineShaderSource

- **类型**: `interface`
- **签名**: `interface PreparedEngineShaderSource { source; imports }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `imports` | 是 | `Readonly<Record<string, string>>` |

### PreparedShaderCompiler

- **类型**: `interface`
- **签名**: `interface PreparedShaderCompiler { compile; program }`
- **说明**: One initialized compiler; program caching remains with the program consumer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `compile` | 是 | `(source: string, options?: CompileOptions) => Result<CompileResult, ShaderErrorType>` |
| `program` | 是 | `(source: string, options?: ProgramOptions) => Result<CompileResult, ShaderErrorType>` |

### prepareEngineShaderSource

- **类型**: `function`
- **签名**: `(file: EngineShaderSource, imports: Readonly<Record<string, string>>, fallbackImports?: Readonly<Record<string, string>>, defines?: Readonly<Record<string, boolean>>, readImports?: (source: string, d…`
- **说明**: Lower the built-in Standard Surface slot before the standalone manifest compiler sees the source.

### prepareShaderCompiler

- **类型**: `function`
- **签名**: `() => Promise<Result<PreparedShaderCompiler, ShaderErrorType>>`
- **说明**: Browser-safe initialized composition, validation and reflection using the build semantics.

### prepareShaderProgramCompiler

- **类型**: `function`
- **签名**: `() => Promise<Result<ShaderProgramCompiler, ShaderError>>`
- **说明**: One initialized compiler service; source/reflection cache and GPU lifetime remain Registry-owned.

### prepareSourceOnlyShaderProgramCompiler

- **类型**: `function`
- **签名**: `() => Promise<Result<ShaderProgramCompiler, ShaderError>>`
- **说明**: Source-only catalog validator for split Engine Workers whose child Render Worker owns actual backend/feature WGSL variant composition.

### publishMaterialSourceModules

- **类型**: `function`
- **签名**: `(catalog: MaterialSourceCatalog, modules: readonly string[], engine: EngineSources | ReadonlySet<string>) => Result<MaterialSourcePublication, MaterialCookError>`
- **说明**: Publish original source modules before parameter, Surface and address lowering.

### RayMaterialCookRequest

- **类型**: `interface`
- **签名**: `interface RayMaterialCookRequest { material; table; sources; context? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `table` | 是 | `MaterialTable` |
| `sources` | 是 | `MaterialSourceCatalog` |
| `context` | 否 | `RaySurfaceProgram['context']` |

### readMaterialSourceModules

- **类型**: `function`
- **签名**: `(input: unknown, engine: EngineSources) => Result<MaterialSourceCatalog, MaterialCookError>`
- **说明**: Admit the complete referenced source closure before a material can select any program.

### rebuildMaterialRasterProgram

- **类型**: `function`
- **签名**: `(compiler: Pick<PreparedShaderCompiler, "compile">, request: MaterialCookRequest, selection: { readonly pass: string; readonly address: MaterialProgramAddress; readonly artifactDigest: string; }, pre…`
- **说明**: Rebuild the exact raster program selected from an admitted material publication.

### rebuildMaterialSourcePrograms

- **类型**: `function`
- **签名**: `(compiler: Pick<PreparedShaderCompiler, "compile">, request: MaterialSourceProgramRequest) => Result<readonly CompileResult[], MaterialCookError>`
- **说明**: Compile exactly the requested programs, using the Pack producer's lowering.

### selectMaterialRasterSources

- **类型**: `function`
- **签名**: `(source: unknown, record: CookedMaterialRecord | SourceCookedMaterialRecord, keys: readonly string[]) => Result<MaterialSourceProgramRequest["selections"], ShaderError>`
- **说明**: Project the demand from the exact Cook rows, without resolving unrelated programs.

### TranslatedGlslProgram

- **类型**: `interface`
- **签名**: `interface TranslatedGlslProgram { wgsl; vertexInterface; fragmentInterface; vertexArguments; fragmentArguments; uniforms; reflection }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wgsl` | 是 | `string` |
| `vertexInterface` | 是 | `TranslatedGlslStage['interface']` |
| `fragmentInterface` | 是 | `TranslatedGlslStage['interface']` |
| `vertexArguments` | 是 | `readonly GlslStageArgument[]` |
| `fragmentArguments` | 是 | `readonly GlslStageArgument[]` |
| `uniforms` | 是 | `readonly ShaderReflectionMember[]` |
| `reflection` | 是 | `ShaderReflection` |

### TranslatedGlslStage

- **类型**: `interface`
- **签名**: `interface TranslatedGlslStage { wgsl; interface; reflection }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wgsl` | 是 | `string` |
| `interface` | 是 | `readonly { readonly name: string; readonly type: string; readonly location: number; readonly input:…` |
| `reflection` | 是 | `ShaderReflection` |

### translateGlslProgram

- **类型**: `function`
- **签名**: `(vertex: string, fragment: string, options: GlslProgramOptions) => Promise<Result<TranslatedGlslProgram, ShaderError>>`
- **说明**: Link a WebGL program's two stages into one WGSL module: uniforms are shared by name in one block, and the fragment stage reads the vertex stage's outputs by name.

### translateGlslStage

- **类型**: `function`
- **签名**: `(source: string, options: GlslStageOptions) => Promise<Result<TranslatedGlslStage, ShaderError>>`
- **说明**: One GLSL stage -> validated WGSL, its located interface and its reflection.

### WebGlDialectOptions

- **类型**: `interface`
- **签名**: `interface WebGlDialectOptions { group; uniformBinding; nextBinding; samplerBindings?; inputLocations?; flippedSamplers?; reversedDepthSamplers?; hostUniforms?, … (+5) }`
- **说明**: The WebGL dialect (GLSL ES 1.00 / 3.00).

| 成员 | 必填 | 类型 |
|---|---|---|
| `group` | 是 | `number` |
| `uniformBinding` | 是 | `number` |
| `nextBinding` | 是 | `number` |
| `samplerBindings` | 否 | `Readonly<Record<string, number>>` |
| `inputLocations` | 否 | `Readonly<Record<string, number>>` |
| `flippedSamplers` | 否 | `readonly string[]` |
| `reversedDepthSamplers` | 否 | `readonly string[]` |
| `hostUniforms` | 否 | `readonly string[]` |
| `renderHeightUniform` | 否 | `string` |
| `samplerFirst` | 否 | `boolean` |
| `vertexFunction` | 否 | `string` |
| `fragmentFunction` | 否 | `string` |
| `uniformRows` | 否 | `{ readonly variable: string; readonly type: string; readonly prefix: string; readonly trailing?: re…` |
