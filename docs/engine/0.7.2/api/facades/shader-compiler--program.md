# @forgeax/engine/shader-compiler/program

> ForgeAX Engine 0.7.2 · Tier: `game` · 39 exports

Build-time WGSL → wgsl/glsl/bindings 三件套 + reflection 派生 (BindGroupLayoutDescriptor[]) — 纯函数 compileShader API，AI 用户独立可复用。

```ts
import { ... } from '@forgeax/engine/shader-compiler/program';
```

## Exports

### compileMaterialSelection

- **Kind**: `function`
- **Signature**: `(request: MaterialCookRequest, compiler: PreparedShaderCompiler, selectedPasses: readonly string[]) => Result<MaterialCookedAsset, MaterialCookError>`
- **Summary**: Compile only the requested passes under an initialized, portable compiler.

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

### compileRayMaterialSelection

- **Kind**: `function`
- **Signature**: `(request: RayMaterialCookRequest, compiler: PreparedShaderCompiler) => Result<CookedRayMaterial, RayCookError>`
- **Summary**: Compile the selected Ray or Card context using the same MaterialAsset contract.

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

### CookedRayMaterial

- **Kind**: `interface`
- **Signature**: `interface CookedRayMaterial { asset; program; sourceClosure }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `MaterialAsset` |
| `program` | yes | `RaySurfaceProgram` |
| `sourceClosure` | yes | `readonly string[]` |

### engineMaterialArtifactReceipt

- **Kind**: `function`
- **Signature**: `(file: EngineShaderSource, compiled: CompileResult, defines?: Readonly<Record<string, boolean>>) => Result<MaterialProgramAbi | undefined, ShaderError>`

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

### GlslProgramOptions

- **Kind**: `interface`
- **Signature**: `interface GlslProgramOptions { defines?; webgl; fragmentEntry?; external? }`

| Member | Required | Type |
|---|---|---|
| `defines` | no | `Readonly<Record<string, string>>` |
| `webgl` | yes | `WebGlDialectOptions` |
| `fragmentEntry` | no | `string` |
| `external` | no | `readonly string[]` |

### GlslStageArgument

- **Kind**: `interface`
- **Signature**: `interface GlslStageArgument { name; type; location }`
- **Summary**: One input of a hosted stage function; a built-in has no location and is named by `name`.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `string` |
| `location` | yes | `number \| null` |

### GlslStageOptions

- **Kind**: `interface`
- **Signature**: `interface GlslStageOptions { stage; defines?; webgl?; entryPoint? }`

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `'vertex' \| 'fragment'` |
| `defines` | no | `Readonly<Record<string, string>>` |
| `webgl` | no | `WebGlDialectOptions` |
| `entryPoint` | no | `string` |

### MATERIAL_RASTER_SOURCES_PATH

- **Kind**: `const`
- **Signature**: `"materials/raster-sources.json"`

### MaterialCookedAsset

- **Kind**: `interface`
- **Signature**: `interface MaterialCookedAsset { resolved; passes; layerPlan }`

| Member | Required | Type |
|---|---|---|
| `resolved` | yes | `ResolvedMaterial` |
| `passes` | yes | `readonly MaterialCookedPass[]` |
| `layerPlan` | yes | `StandardLayerPlan` |

### MaterialCookError

- **Kind**: `type`
- **Signature**: `type MaterialCookError = MaterialError | ShaderError`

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

### MaterialRasterSourcePublication

- **Kind**: `interface`
- **Signature**: `interface MaterialRasterSourcePublication { schemaVersion; programSetDigest; modules; vertexColorOverrides }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof MATERIAL_RASTER_SOURCES_SCHEMA` |
| `programSetDigest` | yes | `string` |
| `modules` | yes | `MaterialSourcePublication` |
| `vertexColorOverrides` | yes | `Readonly<Record<string, boolean>>` |

### MaterialRasterSourceSelection

- **Kind**: `interface`
- **Signature**: `interface MaterialRasterSourceSelection { material; pass; context; address; artifactDigest; vertexColorAvailable? }`
- **Summary**: Exact producer-selected compilation input with the expected output identity.

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `pass` | yes | `string` |
| `context` | yes | `MaterialCookRasterContext` |
| `address` | yes | `MaterialProgramAddress` |
| `artifactDigest` | yes | `string` |
| `vertexColorAvailable` | no | `boolean` |

### MaterialSourceProgramRequest

- **Kind**: `interface`
- **Signature**: `interface MaterialSourceProgramRequest { engine; selections }`
- **Summary**: One demand group shares the original module closure across selected assets.

| Member | Required | Type |
|---|---|---|
| `engine` | yes | `EngineSources` |
| `selections` | yes | `readonly MaterialRasterSourceSelection[]` |

### MaterialSourcePublication

- **Kind**: `interface`
- **Signature**: `interface MaterialSourcePublication { schemaVersion; modules }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'material-source-modules/1'` |
| `modules` | yes | `readonly ( \| { readonly kind: 'engine'; readonly module: string; readonly digest: string } \| { read…` |

### materialVertexInputs

- **Kind**: `function`
- **Signature**: `(source: string, entry: string, canonicalMesh?: boolean) => readonly { readonly semantic: string; readonly location: number; readonly format: string; }[]`
- **Summary**: Project geometry input facts from one selected, compiler-validated entry.

### PreparedEngineShaderSource

- **Kind**: `interface`
- **Signature**: `interface PreparedEngineShaderSource { source; imports }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `imports` | yes | `Readonly<Record<string, string>>` |

### PreparedShaderCompiler

- **Kind**: `interface`
- **Signature**: `interface PreparedShaderCompiler { compile; program }`
- **Summary**: One initialized compiler; program caching remains with the program consumer.

| Member | Required | Type |
|---|---|---|
| `compile` | yes | `(source: string, options?: CompileOptions) => Result<CompileResult, ShaderErrorType>` |
| `program` | yes | `(source: string, options?: ProgramOptions) => Result<CompileResult, ShaderErrorType>` |

### prepareEngineShaderSource

- **Kind**: `function`
- **Signature**: `(file: EngineShaderSource, imports: Readonly<Record<string, string>>, fallbackImports?: Readonly<Record<string, string>>, defines?: Readonly<Record<string, boolean>>, readImports?: (source: string, d…`
- **Summary**: Lower the built-in Standard Surface slot before the standalone manifest compiler sees the source.

### prepareShaderCompiler

- **Kind**: `function`
- **Signature**: `() => Promise<Result<PreparedShaderCompiler, ShaderErrorType>>`
- **Summary**: Browser-safe initialized composition, validation and reflection using the build semantics.

### prepareShaderProgramCompiler

- **Kind**: `function`
- **Signature**: `() => Promise<Result<ShaderProgramCompiler, ShaderError>>`
- **Summary**: One initialized compiler service; source/reflection cache and GPU lifetime remain Registry-owned.

### prepareSourceOnlyShaderProgramCompiler

- **Kind**: `function`
- **Signature**: `() => Promise<Result<ShaderProgramCompiler, ShaderError>>`
- **Summary**: Source-only catalog validator for split Engine Workers whose child Render Worker owns actual backend/feature WGSL variant composition.

### publishMaterialSourceModules

- **Kind**: `function`
- **Signature**: `(catalog: MaterialSourceCatalog, modules: readonly string[], engine: EngineSources | ReadonlySet<string>) => Result<MaterialSourcePublication, MaterialCookError>`
- **Summary**: Publish original source modules before parameter, Surface and address lowering.

### RayMaterialCookRequest

- **Kind**: `interface`
- **Signature**: `interface RayMaterialCookRequest { material; table; sources; context? }`

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `table` | yes | `MaterialTable` |
| `sources` | yes | `MaterialSourceCatalog` |
| `context` | no | `RaySurfaceProgram['context']` |

### readMaterialSourceModules

- **Kind**: `function`
- **Signature**: `(input: unknown, engine: EngineSources) => Result<MaterialSourceCatalog, MaterialCookError>`
- **Summary**: Admit the complete referenced source closure before a material can select any program.

### rebuildMaterialRasterProgram

- **Kind**: `function`
- **Signature**: `(compiler: Pick<PreparedShaderCompiler, "compile">, request: MaterialCookRequest, selection: { readonly pass: string; readonly address: MaterialProgramAddress; readonly artifactDigest: string; }, pre…`
- **Summary**: Rebuild the exact raster program selected from an admitted material publication.

### rebuildMaterialSourcePrograms

- **Kind**: `function`
- **Signature**: `(compiler: Pick<PreparedShaderCompiler, "compile">, request: MaterialSourceProgramRequest) => Result<readonly CompileResult[], MaterialCookError>`
- **Summary**: Compile exactly the requested programs, using the Pack producer's lowering.

### selectMaterialRasterSources

- **Kind**: `function`
- **Signature**: `(source: unknown, record: CookedMaterialRecord | SourceCookedMaterialRecord, keys: readonly string[]) => Result<MaterialSourceProgramRequest["selections"], ShaderError>`
- **Summary**: Project the demand from the exact Cook rows, without resolving unrelated programs.

### TranslatedGlslProgram

- **Kind**: `interface`
- **Signature**: `interface TranslatedGlslProgram { wgsl; vertexInterface; fragmentInterface; vertexArguments; fragmentArguments; uniforms; reflection }`

| Member | Required | Type |
|---|---|---|
| `wgsl` | yes | `string` |
| `vertexInterface` | yes | `TranslatedGlslStage['interface']` |
| `fragmentInterface` | yes | `TranslatedGlslStage['interface']` |
| `vertexArguments` | yes | `readonly GlslStageArgument[]` |
| `fragmentArguments` | yes | `readonly GlslStageArgument[]` |
| `uniforms` | yes | `readonly ShaderReflectionMember[]` |
| `reflection` | yes | `ShaderReflection` |

### TranslatedGlslStage

- **Kind**: `interface`
- **Signature**: `interface TranslatedGlslStage { wgsl; interface; reflection }`

| Member | Required | Type |
|---|---|---|
| `wgsl` | yes | `string` |
| `interface` | yes | `readonly { readonly name: string; readonly type: string; readonly location: number; readonly input:…` |
| `reflection` | yes | `ShaderReflection` |

### translateGlslProgram

- **Kind**: `function`
- **Signature**: `(vertex: string, fragment: string, options: GlslProgramOptions) => Promise<Result<TranslatedGlslProgram, ShaderError>>`
- **Summary**: Link a WebGL program's two stages into one WGSL module: uniforms are shared by name in one block, and the fragment stage reads the vertex stage's outputs by name.

### translateGlslStage

- **Kind**: `function`
- **Signature**: `(source: string, options: GlslStageOptions) => Promise<Result<TranslatedGlslStage, ShaderError>>`
- **Summary**: One GLSL stage -> validated WGSL, its located interface and its reflection.

### WebGlDialectOptions

- **Kind**: `interface`
- **Signature**: `interface WebGlDialectOptions { group; uniformBinding; nextBinding; samplerBindings?; inputLocations?; flippedSamplers?; reversedDepthSamplers?; hostUniforms?, … (+5) }`
- **Summary**: The WebGL dialect (GLSL ES 1.00 / 3.00).

| Member | Required | Type |
|---|---|---|
| `group` | yes | `number` |
| `uniformBinding` | yes | `number` |
| `nextBinding` | yes | `number` |
| `samplerBindings` | no | `Readonly<Record<string, number>>` |
| `inputLocations` | no | `Readonly<Record<string, number>>` |
| `flippedSamplers` | no | `readonly string[]` |
| `reversedDepthSamplers` | no | `readonly string[]` |
| `hostUniforms` | no | `readonly string[]` |
| `renderHeightUniform` | no | `string` |
| `samplerFirst` | no | `boolean` |
| `vertexFunction` | no | `string` |
| `fragmentFunction` | no | `string` |
| `uniformRows` | no | `{ readonly variable: string; readonly type: string; readonly prefix: string; readonly trailing?: re…` |
