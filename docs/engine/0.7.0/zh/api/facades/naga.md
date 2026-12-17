# @forgeax/engine/naga

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 36 个导出

<!-- LANG-SWITCH --> **语言**：English · **简体中文**

```ts
import { ... } from '@forgeax/engine/naga';
```

## 导出符号

### compileFailed

- **类型**: `function`
- **签名**: `(args: { readonly message: string; readonly hint: string; readonly lineNum?: number | undefined; readonly linePos?: number | undefined; readonly compilerMessages?: readonly GPUCompilationMessage[] | …`
- **说明**: `shader-compile-failed`: naga parse_str or Validator::validate failure.

### composeShader

- **类型**: `function`
- **签名**: `(entry: string, imports: Record<string, string>, defines: Record<string, boolean>, normalize?: (source: string) => string) => Promise<string>`
- **说明**: naga_oil Composer passthrough — `#import` + `#ifdef` composition over WGSL.

### emit_reflection

- **类型**: `function`
- **签名**: `(validated: ValidatedModule, options_json: string) => Promise<Result<string, ShaderError>>`
- **说明**: `ValidatedModule` + options JSON -> `BindGroupLayoutDescriptor[]` JSON string.

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### getCompilerFingerprint

- **类型**: `function`
- **签名**: `() => Promise<Result<string, ShaderErrorType>>`
- **说明**: The same verified native execution owner used by parse/validate/compose.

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

### initFailed

- **类型**: `function`
- **签名**: `(args: { readonly message: string; readonly hint: string; readonly reason?: string | undefined; }) => ShaderError`
- **说明**: `compiler-init-failed`: wasm loading or init() failure (cold start / missing wasm artifact).

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### parse

- **类型**: `function`
- **签名**: `(source: string) => Promise<Result<ParsedModule, ShaderError>>`
- **说明**: WGSL source -> `ParsedModule`.

### ParsedModule

- **类型**: `type`
- **签名**: `type ParsedModule = ModuleHandle`
- **说明**: Handle for the `parse` output.

### parseReflectionWire

- **类型**: `function`
- **签名**: `(json: string) => ShaderReflection`

### parseReflectionWithBindings

- **类型**: `function`
- **签名**: `(json: string) => { wire: ShaderReflection; bindings: readonly BindGroupLayoutDescriptor[]; }`
- **说明**: Read both the wire and the optional native BGL projection from the same input.

### PreparedNagaCompiler

- **类型**: `interface`
- **签名**: `interface PreparedNagaCompiler { composeShader; composeProgram; parse; validate; validateRenderEntries; specializeComputeEntries; emitReflection }`
- **说明**: Initialized native phases.

| 成员 | 必填 | 类型 |
|---|---|---|
| `composeShader` | 是 | `(entry: string, imports: Record<string, string>, defines: Record<string, boolean>) => string` |
| `composeProgram` | 是 | `(entry: string, imports: Record<string, string>, defines: Record<string, boolean…) => { readonly source: string; readonly module: ValidatedModule…` |
| `parse` | 是 | `(source: string) => Result<ParsedModule, ShaderError>` |
| `validate` | 是 | `(module: ParsedModule) => Result<ValidatedModule, ShaderError>` |
| `validateRenderEntries` | 是 | `(module: ValidatedModule, vertex: string, fragment?: string, colorFormats?: read…) => Result<void, ShaderError>` |
| `specializeComputeEntries` | 是 | `(source: string, entries: readonly string[]) => Result< readonly { readonly entryPoint: string; readonly so…` |
| `emitReflection` | 是 | `(module: ValidatedModule, options: string) => Result<string, ShaderError>` |

### prepareNagaCompiler

- **类型**: `function`
- **签名**: `() => Promise<Result<PreparedNagaCompiler, ShaderError>>`
- **说明**: Initialize once before a program consumer needs synchronous composition/reflection.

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
- **说明**: Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition).

### ShaderErrorDetail

- **类型**: `type`
- **签名**: `type ShaderErrorDetail = | ShaderImportNotFoundDetail | ShaderCircularImportDetail | ShaderDefineConflictDetail | ShaderCompileFailedDetail | ShaderInitFailedDetail | ShaderManifestMalformedDetail | …`
- **说明**: Discriminated union of the 6 typed `.detail` variants keyed on `code` (D-08 legacy 3 variants + feat-small-20260513-dx-docs-types-cleanup D-9 minor-add 3 variants; parallel to `RhiErrorDetail` lines 1

### ShaderReflection

- **类型**: `type`
- **签名**: `type ShaderReflection = ReflectionContract`

### ShaderReflectionArraySize

- **类型**: `type`
- **签名**: `type ShaderReflectionArraySize = | { readonly kind: 'constant'; readonly count: number } | { readonly kind: 'pending'; readonly overrideId: number } | { readonly kind: 'dynamic' }`

### ShaderReflectionBoundGlobal

- **类型**: `interface`
- **签名**: `interface ShaderReflectionBoundGlobal { group; binding; addressSpace; resourceKind; resourceAccess?; textureClass?; sampleType?; viewDimension?, … (+11) }`
- **说明**: Naga-derived layout facts for one bound global in a compiled shader.

| 成员 | 必填 | 类型 |
|---|---|---|
| `group` | 是 | `number` |
| `binding` | 是 | `number` |
| `addressSpace` | 是 | `string` |
| `resourceKind` | 是 | `string` |
| `resourceAccess` | 否 | `ShaderResourceAccess` |
| `textureClass` | 否 | `ShaderTextureClass` |
| `sampleType` | 否 | `ShaderTextureSampleType` |
| `viewDimension` | 否 | `ShaderTextureViewDimension` |
| `multisampled` | 否 | `boolean` |
| `storageFormat` | 否 | `string` |
| `samplerType` | 否 | `'filtering' \| 'non-filtering' \| 'comparison'` |
| `visibility` | 是 | `number` |
| `name` | 否 | `string` |
| `members` | 否 | `readonly ShaderReflectionMember[]` |
| `span` | 否 | `number` |
| `elementStride` | 否 | `number` |
| `elementType` | 否 | `string` |
| `arrayLength` | 否 | `number` |
| `typeDescriptor` | 否 | `ShaderReflectionTypeDescriptor` |

### ShaderReflectionMember

- **类型**: `type`
- **签名**: `type ShaderReflectionMember = ReflectionMember`

### ShaderReflectionTypeDescriptor

- **类型**: `type`
- **签名**: `type ShaderReflectionTypeDescriptor = { readonly byteSize: number; readonly alignment: number; } & ( | { readonly kind: 'scalar' | 'atomic'; readonly scalarKind: string; readonly width: number; } | {…`

### specializeComputeEntries

- **类型**: `function`
- **签名**: `(source: string, entryPoints: readonly string[]) => Promise<Result<readonly { readonly entryPoint: string; readonly source: string; }[], ShaderError>>`
- **说明**: Build-time Naga projection of the complete reachable closure of a compute entry.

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

### validate

- **类型**: `function`
- **签名**: `(parsed: ParsedModule) => Promise<Result<ValidatedModule, ShaderError>>`
- **说明**: `ParsedModule` -> `ValidatedModule` (Module + ModuleInfo).

### ValidatedModule

- **类型**: `type`
- **签名**: `type ValidatedModule = ModuleHandle`
- **说明**: Handle for the `validate` output (Module + ModuleInfo); pass through to `emit_reflection` for the reflection JSON emit.

### validateRenderEntries

- **类型**: `function`
- **签名**: `(module: ValidatedModule, vertex: string, fragment?: string, colorFormats?: readonly string[]) => Promise<Result<void, ShaderError>>`
- **说明**: Validate a selected vertex/fragment pair against the validated Naga module.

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
