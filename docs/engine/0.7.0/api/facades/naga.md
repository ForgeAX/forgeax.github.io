# @forgeax/engine/naga

> ForgeAX Engine 0.7.0 · Tier: `game` · 36 exports

TS-only thin shell over @forgeax/engine-wgpu-wasm raw naga bindings — build-time shader pipeline tooling (parse / validate / emit_reflection). Consumed by @forgeax/engine-shader-compiler; AI engine users may import directly for WGSL syntax-check reuse.

```ts
import { ... } from '@forgeax/engine/naga';
```

## Exports

### compileFailed

- **Kind**: `function`
- **Signature**: `(args: { readonly message: string; readonly hint: string; readonly lineNum?: number | undefined; readonly linePos?: number | undefined; readonly compilerMessages?: readonly GPUCompilationMessage[] | …`
- **Summary**: `shader-compile-failed`: naga parse_str or Validator::validate failure.

### composeShader

- **Kind**: `function`
- **Signature**: `(entry: string, imports: Record<string, string>, defines: Record<string, boolean>, normalize?: (source: string) => string) => Promise<string>`
- **Summary**: naga_oil Composer passthrough — `#import` + `#ifdef` composition over WGSL.

### emit_reflection

- **Kind**: `function`
- **Signature**: `(validated: ValidatedModule, options_json: string) => Promise<Result<string, ShaderError>>`
- **Summary**: `ValidatedModule` + options JSON -> `BindGroupLayoutDescriptor[]` JSON string.

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### getCompilerFingerprint

- **Kind**: `function`
- **Signature**: `() => Promise<Result<string, ShaderErrorType>>`
- **Summary**: The same verified native execution owner used by parse/validate/compose.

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

### initFailed

- **Kind**: `function`
- **Signature**: `(args: { readonly message: string; readonly hint: string; readonly reason?: string | undefined; }) => ShaderError`
- **Summary**: `compiler-init-failed`: wasm loading or init() failure (cold start / missing wasm artifact).

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### parse

- **Kind**: `function`
- **Signature**: `(source: string) => Promise<Result<ParsedModule, ShaderError>>`
- **Summary**: WGSL source -> `ParsedModule`.

### ParsedModule

- **Kind**: `type`
- **Signature**: `type ParsedModule = ModuleHandle`
- **Summary**: Handle for the `parse` output.

### parseReflectionWire

- **Kind**: `function`
- **Signature**: `(json: string) => ShaderReflection`

### parseReflectionWithBindings

- **Kind**: `function`
- **Signature**: `(json: string) => { wire: ShaderReflection; bindings: readonly BindGroupLayoutDescriptor[]; }`
- **Summary**: Read both the wire and the optional native BGL projection from the same input.

### PreparedNagaCompiler

- **Kind**: `interface`
- **Signature**: `interface PreparedNagaCompiler { composeShader; composeProgram; parse; validate; validateRenderEntries; specializeComputeEntries; emitReflection }`
- **Summary**: Initialized native phases.

| Member | Required | Type |
|---|---|---|
| `composeShader` | yes | `(entry: string, imports: Record<string, string>, defines: Record<string, boolean>) => string` |
| `composeProgram` | yes | `(entry: string, imports: Record<string, string>, defines: Record<string, boolean…) => { readonly source: string; readonly module: ValidatedModule…` |
| `parse` | yes | `(source: string) => Result<ParsedModule, ShaderError>` |
| `validate` | yes | `(module: ParsedModule) => Result<ValidatedModule, ShaderError>` |
| `validateRenderEntries` | yes | `(module: ValidatedModule, vertex: string, fragment?: string, colorFormats?: read…) => Result<void, ShaderError>` |
| `specializeComputeEntries` | yes | `(source: string, entries: readonly string[]) => Result< readonly { readonly entryPoint: string; readonly so…` |
| `emitReflection` | yes | `(module: ValidatedModule, options: string) => Result<string, ShaderError>` |

### prepareNagaCompiler

- **Kind**: `function`
- **Signature**: `() => Promise<Result<PreparedNagaCompiler, ShaderError>>`
- **Summary**: Initialize once before a program consumer needs synchronous composition/reflection.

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
- **Summary**: Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition).

### ShaderErrorDetail

- **Kind**: `type`
- **Signature**: `type ShaderErrorDetail = | ShaderImportNotFoundDetail | ShaderCircularImportDetail | ShaderDefineConflictDetail | ShaderCompileFailedDetail | ShaderInitFailedDetail | ShaderManifestMalformedDetail | …`
- **Summary**: Discriminated union of the 6 typed `.detail` variants keyed on `code` (D-08 legacy 3 variants + feat-small-20260513-dx-docs-types-cleanup D-9 minor-add 3 variants; parallel to `RhiErrorDetail` lines 1

### ShaderReflection

- **Kind**: `type`
- **Signature**: `type ShaderReflection = ReflectionContract`

### ShaderReflectionArraySize

- **Kind**: `type`
- **Signature**: `type ShaderReflectionArraySize = | { readonly kind: 'constant'; readonly count: number } | { readonly kind: 'pending'; readonly overrideId: number } | { readonly kind: 'dynamic' }`

### ShaderReflectionBoundGlobal

- **Kind**: `interface`
- **Signature**: `interface ShaderReflectionBoundGlobal { group; binding; addressSpace; resourceKind; resourceAccess?; textureClass?; sampleType?; viewDimension?, … (+11) }`
- **Summary**: Naga-derived layout facts for one bound global in a compiled shader.

| Member | Required | Type |
|---|---|---|
| `group` | yes | `number` |
| `binding` | yes | `number` |
| `addressSpace` | yes | `string` |
| `resourceKind` | yes | `string` |
| `resourceAccess` | no | `ShaderResourceAccess` |
| `textureClass` | no | `ShaderTextureClass` |
| `sampleType` | no | `ShaderTextureSampleType` |
| `viewDimension` | no | `ShaderTextureViewDimension` |
| `multisampled` | no | `boolean` |
| `storageFormat` | no | `string` |
| `samplerType` | no | `'filtering' \| 'non-filtering' \| 'comparison'` |
| `visibility` | yes | `number` |
| `name` | no | `string` |
| `members` | no | `readonly ShaderReflectionMember[]` |
| `span` | no | `number` |
| `elementStride` | no | `number` |
| `elementType` | no | `string` |
| `arrayLength` | no | `number` |
| `typeDescriptor` | no | `ShaderReflectionTypeDescriptor` |

### ShaderReflectionMember

- **Kind**: `type`
- **Signature**: `type ShaderReflectionMember = ReflectionMember`

### ShaderReflectionTypeDescriptor

- **Kind**: `type`
- **Signature**: `type ShaderReflectionTypeDescriptor = { readonly byteSize: number; readonly alignment: number; } & ( | { readonly kind: 'scalar' | 'atomic'; readonly scalarKind: string; readonly width: number; } | {…`

### specializeComputeEntries

- **Kind**: `function`
- **Signature**: `(source: string, entryPoints: readonly string[]) => Promise<Result<readonly { readonly entryPoint: string; readonly source: string; }[], ShaderError>>`
- **Summary**: Build-time Naga projection of the complete reachable closure of a compute entry.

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

### validate

- **Kind**: `function`
- **Signature**: `(parsed: ParsedModule) => Promise<Result<ValidatedModule, ShaderError>>`
- **Summary**: `ParsedModule` -> `ValidatedModule` (Module + ModuleInfo).

### ValidatedModule

- **Kind**: `type`
- **Signature**: `type ValidatedModule = ModuleHandle`
- **Summary**: Handle for the `validate` output (Module + ModuleInfo); pass through to `emit_reflection` for the reflection JSON emit.

### validateRenderEntries

- **Kind**: `function`
- **Signature**: `(module: ValidatedModule, vertex: string, fragment?: string, colorFormats?: readonly string[]) => Promise<Result<void, ShaderError>>`
- **Summary**: Validate a selected vertex/fragment pair against the validated Naga module.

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
