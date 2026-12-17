# @forgeax/engine/vite-plugin-shader

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 36 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/vite-plugin-shader';
```

## 导出符号

### buildEngineShaderManifest

- **类型**: `function`
- **签名**: `(options?: BuildEngineShaderManifestOptions) => ReturnType<typeof buildEngineShaderManifestUncached>`
- **说明**: Recheck packaged input bytes before reusing their immutable projection.

### BuildEngineShaderManifestOptions

- **类型**: `interface`
- **签名**: `interface BuildEngineShaderManifestOptions { workspaceRoot?; materialPackages?; pointShadows? }`
- **说明**: Build a `shaders/manifest.json`-shaped payload by compiling the engine's shipped `@forgeax/engine-shader/src/{pbr,unlit}.wgsl` (with common.wgsl + brdf.wgsl supplied as naga_oil `#import` peers).

| 成员 | 必填 | 类型 |
|---|---|---|
| `workspaceRoot` | 否 | `string` |
| `materialPackages` | 否 | `readonly string[]` |
| `pointShadows` | 否 | `boolean` |

### buildEngineShaderTemplateManifest

- **类型**: `function`
- **签名**: `(options?: Pick<BuildEngineShaderManifestOptions, "pointShadows"> & { readonly hdrpSsao?: boolean; }) => Promise<ShaderTemplateManifest>`
- **说明**: Publish source recipes and the one compiler-reflected layout required before any draw.

### buildProjectShaderTemplateManifest

- **类型**: `function`
- **签名**: `(options: Pick<BuildEngineShaderManifestOptions, "materialPackages" | "pointShadows">) => Promise<ShaderTemplateManifest | { schemaVersion: "8.0.0"; templates: ShaderTemplateManifest; cooked: { schem…`
- **说明**: Publish built-ins as templates and cook only the project's declared material packages.

### decodePackagedProfiles

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => PackagedProfiles | undefined`
- **说明**: `undefined` for a container written by another format version; malformed current-version bytes throw, because they never come from the producer.

### encodePackagedProfiles

- **类型**: `function`
- **签名**: `(input: { readonly shaderSourceDigest: string; readonly imports: Record<string, string>; readonly publications: Readonly<Partial<Record<PackagedProfileName, ProfilePublication>>>; }) => Buffer`
- **说明**: Pools fragments and sources shared by the compiled profiles into one deterministic gzip container.

### engineManifestFiles

- **类型**: `function`
- **签名**: `(eng: EngineShaderInputs, particle: readonly EngineShaderFile[]) => EngineShaderFile[]`
- **说明**: Files published by the standalone manifest builder, in emission order.

### EngineShaderEntriesOptions

- **类型**: `interface`
- **签名**: `interface EngineShaderEntriesOptions { hdrpSsao?; pointShadows? }`
- **说明**: Optional engine fullscreen entries that a producer explicitly consumes.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hdrpSsao` | 否 | `boolean` |
| `pointShadows` | 否 | `boolean` |

### engineShaderSourceDigest

- **类型**: `function`
- **签名**: `(root: string) => string | undefined`
- **说明**: SHA-256 over the entry recipe, Shader-owned WGSL/TypeScript inputs and package program declarations.

### forgeaxShader

- **类型**: `function`
- **签名**: `(options?: ForgeAXShaderOptions) => ForgeAXShaderPlugin`
- **说明**: Vite plugin factory — mounts 5 hooks (+ `buildStart` for engine-entries eager compile) + ShaderError -> RollupLog wrap.

### ForgeAXShaderOptions

- **类型**: `interface`
- **签名**: `interface ForgeAXShaderOptions { onProgress?; publication?; workspaceRoot?; _reserved?; engineEntries?; engineShaderRoots?; compressManifest?; materialPackages?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `onProgress` | 否 | `(event: ShaderPreparationProgress) => void` |
| `publication` | 否 | `'compiled' \| 'source'` |
| `workspaceRoot` | 否 | `string` |
| `_reserved` | 否 | `undefined` |
| `engineEntries` | 否 | `boolean \| EngineShaderEntriesOptions` |
| `engineShaderRoots` | 否 | `string[]` |
| `compressManifest` | 否 | `boolean` |
| `materialPackages` | 否 | `readonly string[]` |
| `materialPackagesProvider` | 否 | `() => readonly string[]` |
| `publishAuthoredMaterialShaders` | 否 | `boolean` |

### ForgeAXShaderPlugin

- **类型**: `interface`
- **签名**: `interface ForgeAXShaderPlugin { name; enforce; configResolved; config; buildStart; resolveId; load; transform, … (+4) }`
- **说明**: The shape of the plugin return value (6 hooks + name; 5th = configureServer; 6th = buildStart).

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `enforce` | 是 | `'pre'` |
| `configResolved` | 是 | `(config: { readonly root: string }) => void` |
| `config` | 是 | `(cfg: unknown, env: { command: string }) => { worker: { format: 'es' }; build?: { reportCompressedSize:…` |
| `buildStart` | 是 | `(this: MinimalPluginContext) => Promise<void>` |
| `resolveId` | 是 | `(this: unknown, source: string, importer?: string) => string \| null` |
| `load` | 是 | `(this: MinimalPluginContext, id: string) => string \| null` |
| `transform` | 是 | `(this: MinimalPluginContext, code: string, id: string) => Promise<{ code: string; map: null } \| null>` |
| `generateBundle` | 是 | `(this: MinimalPluginContext) => Promise<void>` |
| `handleHotUpdate` | 是 | `(ctx: HmrContextLike) => ReadonlyArray<HmrModuleNodeLike> \| undefined` |
| `configureServer` | 是 | `(server: ViteDevServerLike) => void` |
| `closeBundle` | 是 | `() => Promise<void>` |

### ForgeAXShaderRollupLog

- **类型**: `interface`
- **签名**: `interface ForgeAXShaderRollupLog { loc?; id?; meta }`
- **说明**: Extension to the Rollup `RollupLog` shape — the top-level `hint` surface is an forgeax custom field (not part of the Rollup spec), preserving charter proposition 5 "consistent abstraction" (runtime Rh

| 成员 | 必填 | 类型 |
|---|---|---|
| `loc` | 否 | `\| { readonly line: number; readonly column: number; readonly file?: string \| undefined; } \| undefin…` |
| `id` | 否 | `string \| undefined` |
| `meta` | 是 | `Pick<ShaderError, 'hint' \| 'expected'> & { readonly detail: Partial< Pick< Extract<ShaderErrorDetai…` |

### inlineMaterialShaderComposedWgsl

- **类型**: `function`
- **签名**: `(materialShaders: readonly MaterialShaderManifestEntry[], entries: ReadonlyMap<string, { readonly wgsl: string; }>, variantWgsl: ReadonlyMap<string, string>) => MaterialShaderManifestEntry[]`

### isShaderMaterialPackagePath

- **类型**: `function`
- **签名**: `(packagePath: string) => boolean`
- **说明**: Identify authored material Packs with a local shader source during gallery discovery.

### isSupportedVariantDefines

- **类型**: `function`
- **签名**: `(defines: Readonly<Record<string, boolean>> | undefined) => boolean`

### isSupportedVariantKey

- **类型**: `function`
- **签名**: `(key: string | undefined) => boolean`
- **说明**: `isSupportedVariantDefines` for a `A=true+B=false` definesKey, cached per key.

### loadCloudDensityModules

- **类型**: `function`
- **签名**: `(readText?: (path: string) => Promise<string>) => Promise<{ imports: { 'forgeax_cloud::coordinates': string; 'forgeax_cloud::medium': string; }; identity: any; sourcePaths: any[]; }>`

### loadCloudRendererModules

- **类型**: `function`
- **签名**: `(readText?: (path: string) => Promise<string>) => Promise<{ imports: { 'forgeax_cloud::layer': string; 'forgeax_cloud::coordinates': string; 'forgeax_cloud::medium': string; 'forgeax_material::water_…`
- **说明**: Load canonical Engine shader entries and their import closure.

### MaterialHmrGraph

- **类型**: `class`
- **签名**: `class MaterialHmrGraph { replace(), record(), collect() }`

### OPT_IN_VARIANT_AXES

- **类型**: `const`
- **签名**: `ReadonlySet<string>`
- **说明**: Opt-in variant axes: the published entry (and the default variant) selects each of these as false, so a feature lane only exists for the draws that request it.

### PACKAGED_PROFILE_NAMES

- **类型**: `const`
- **签名**: `readonly ["base-ssao", "point-ssao"]`

### PACKAGED_PROFILES_FILE

- **类型**: `const`
- **签名**: `"profiles.json.gz"`
- **说明**: The one packaged engine shader input under `dist/engine-inputs/`.

### PackagedProfileName

- **类型**: `type`
- **签名**: `type PackagedProfileName = (typeof PACKAGED_PROFILE_NAMES)[number]`

### packagedProfilePublication

- **类型**: `function`
- **签名**: `(container: PackagedProfiles, name: PackagedProfileName) => ProfilePublication | undefined`
- **说明**: The exact producer publication of one profile, or `undefined` when absent.

### PackagedProfiles

- **类型**: `interface`
- **签名**: `interface PackagedProfiles { schemaVersion; shaderSourceDigest; imports; fragments; sources; profiles }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof PACKAGED_PROFILES_VERSION` |
| `shaderSourceDigest` | 是 | `string` |
| `imports` | 是 | `Record<string, string>` |
| `fragments` | 是 | `readonly string[]` |
| `sources` | 是 | `Readonly<Record<string, readonly number[]>>` |
| `profiles` | 是 | `Readonly<Partial<Record<PackagedProfileName, ProfileRows>>>` |

### publishedVariantDefines

- **类型**: `function`
- **签名**: `(source: string) => Record<string, boolean>[]`
- **说明**: Variant define rows published for one shader source: the Cartesian product of its `#pragma variant_axis` declarations filtered by the shared permutation rules.

### publishShaderManifest

- **类型**: `function`
- **签名**: `<E extends ShaderEntry, M extends MaterialEntry>(entries: readonly E[], materialShaders: readonly M[], sourceFragments?: ReadonlyMap<string, readonly string[]>) => { schemaVersion: "6.0.0"; receipts:…`
- **说明**: Publish each composed source once, sharing repeated source blocks across variants.

### ShaderPreparationProgress

- **类型**: `type`
- **签名**: `type ShaderPreparationProgress = | { readonly phase: 'inputs' } | { readonly phase: 'compile' | 'ready'; readonly sourcePath: string; readonly completed: number; readonly total: number; }`
- **说明**: Options for the `forgeaxShader` plugin factory (no configurable items in M2; the future signature is reserved).

### toRollupLog

- **类型**: `function`
- **签名**: `(err: ShaderError) => ForgeAXShaderRollupLog`
- **说明**: `ShaderError → RollupLog` projection: hint at the top level + meta.hint concurrently + lineNum/linePos forwarded as loc.{line, column} + compilerMessages forwarded as meta.detail.compilerMessages.

### VARIANT_PERMUTATION_RULES

- **类型**: `const`
- **签名**: `readonly VariantPermutationRule[]`

### VariantPermutationRule

- **类型**: `interface`
- **签名**: `interface VariantPermutationRule { axis; value; when; reason }`
- **说明**: Variant permutation filter (UE `ShouldCompilePermutation` style).

| 成员 | 必填 | 类型 |
|---|---|---|
| `axis` | 是 | `string` |
| `value` | 是 | `boolean` |
| `when` | 是 | `Readonly<Record<string, boolean>>` |
| `reason` | 是 | `string` |

### VIEW_ABI

- **类型**: `const`
- **签名**: `ViewAbi`

### ViewAbi

- **类型**: `interface`
- **签名**: `interface ViewAbi { moduleId; group; binding; byteLength; fields }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `moduleId` | 是 | `'forgeax_view::common'` |
| `group` | 是 | `0` |
| `binding` | 是 | `0` |
| `byteLength` | 是 | `1408` |
| `fields` | 是 | `readonly ViewAbiField[]` |

### ViewAbiField

- **类型**: `interface`
- **签名**: `interface ViewAbiField { name; offsetBytes; sizeBytes }`
- **说明**: Typed transport description for the shared View uniform block.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `offsetBytes` | 是 | `number` |
| `sizeBytes` | 是 | `number` |

### violatedVariantPermutationRules

- **类型**: `function`
- **签名**: `(defines: Readonly<Record<string, boolean>> | undefined, rules?: readonly VariantPermutationRule[]) => VariantPermutationRule[]`
- **说明**: The rules a define set violates; empty means the row is published.
