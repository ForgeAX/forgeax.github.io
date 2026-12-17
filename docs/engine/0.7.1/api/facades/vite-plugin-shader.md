# @forgeax/engine/vite-plugin-shader

> ForgeAX Engine 0.7.1 · Tier: `game` · 36 exports

Vite plugin: thin forwarding shell over @forgeax/engine-shader-compiler — 4 hook (load/transform/generateBundle/handleHotUpdate) + ShaderError → RollupLog wrap (hint 顶层 + meta 双投影).

```ts
import { ... } from '@forgeax/engine/vite-plugin-shader';
```

## Exports

### buildEngineShaderManifest

- **Kind**: `function`
- **Signature**: `(options?: BuildEngineShaderManifestOptions) => ReturnType<typeof buildEngineShaderManifestUncached>`
- **Summary**: Recheck packaged input bytes before reusing their immutable projection.

### BuildEngineShaderManifestOptions

- **Kind**: `interface`
- **Signature**: `interface BuildEngineShaderManifestOptions { workspaceRoot?; materialPackages?; pointShadows? }`
- **Summary**: Build a `shaders/manifest.json`-shaped payload by compiling the engine's shipped `@forgeax/engine-shader/src/{pbr,unlit}.wgsl` (with common.wgsl + brdf.wgsl supplied as naga_oil `#import` peers).

| Member | Required | Type |
|---|---|---|
| `workspaceRoot` | no | `string` |
| `materialPackages` | no | `readonly string[]` |
| `pointShadows` | no | `boolean` |

### buildEngineShaderTemplateManifest

- **Kind**: `function`
- **Signature**: `(options?: Pick<BuildEngineShaderManifestOptions, "pointShadows"> & { readonly hdrpSsao?: boolean; }) => Promise<ShaderTemplateManifest>`
- **Summary**: Publish source recipes and the one compiler-reflected layout required before any draw.

### buildProjectShaderTemplateManifest

- **Kind**: `function`
- **Signature**: `(options: Pick<BuildEngineShaderManifestOptions, "materialPackages" | "pointShadows">) => Promise<ShaderTemplateManifest | { schemaVersion: "8.0.0"; templates: ShaderTemplateManifest; cooked: { schem…`
- **Summary**: Publish built-ins as templates and cook only the project's declared material packages.

### decodePackagedProfiles

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => PackagedProfiles | undefined`
- **Summary**: `undefined` for a container written by another format version; malformed current-version bytes throw, because they never come from the producer.

### encodePackagedProfiles

- **Kind**: `function`
- **Signature**: `(input: { readonly shaderSourceDigest: string; readonly imports: Record<string, string>; readonly publications: Readonly<Partial<Record<PackagedProfileName, ProfilePublication>>>; }) => Buffer`
- **Summary**: Pools fragments and sources shared by the compiled profiles into one deterministic gzip container.

### engineManifestFiles

- **Kind**: `function`
- **Signature**: `(eng: EngineShaderInputs, particle: readonly EngineShaderFile[]) => EngineShaderFile[]`
- **Summary**: Files published by the standalone manifest builder, in emission order.

### EngineShaderEntriesOptions

- **Kind**: `interface`
- **Signature**: `interface EngineShaderEntriesOptions { hdrpSsao?; pointShadows? }`
- **Summary**: Optional engine fullscreen entries that a producer explicitly consumes.

| Member | Required | Type |
|---|---|---|
| `hdrpSsao` | no | `boolean` |
| `pointShadows` | no | `boolean` |

### engineShaderSourceDigest

- **Kind**: `function`
- **Signature**: `(root: string) => string | undefined`
- **Summary**: SHA-256 over the entry recipe, Shader-owned WGSL/TypeScript inputs and package program declarations.

### forgeaxShader

- **Kind**: `function`
- **Signature**: `(options?: ForgeAXShaderOptions) => ForgeAXShaderPlugin`
- **Summary**: Vite plugin factory — mounts 5 hooks (+ `buildStart` for engine-entries eager compile) + ShaderError -> RollupLog wrap.

### ForgeAXShaderOptions

- **Kind**: `interface`
- **Signature**: `interface ForgeAXShaderOptions { onProgress?; publication?; workspaceRoot?; _reserved?; engineEntries?; engineShaderRoots?; compressManifest?; materialPackages?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `onProgress` | no | `(event: ShaderPreparationProgress) => void` |
| `publication` | no | `'compiled' \| 'source'` |
| `workspaceRoot` | no | `string` |
| `_reserved` | no | `undefined` |
| `engineEntries` | no | `boolean \| EngineShaderEntriesOptions` |
| `engineShaderRoots` | no | `string[]` |
| `compressManifest` | no | `boolean` |
| `materialPackages` | no | `readonly string[]` |
| `materialPackagesProvider` | no | `() => readonly string[]` |
| `publishAuthoredMaterialShaders` | no | `boolean` |

### ForgeAXShaderPlugin

- **Kind**: `interface`
- **Signature**: `interface ForgeAXShaderPlugin { name; enforce; configResolved; config; buildStart; resolveId; load; transform, … (+4) }`
- **Summary**: The shape of the plugin return value (6 hooks + name; 5th = configureServer; 6th = buildStart).

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `enforce` | yes | `'pre'` |
| `configResolved` | yes | `(config: { readonly root: string }) => void` |
| `config` | yes | `(cfg: unknown, env: { command: string }) => { worker: { format: 'es' }; build?: { reportCompressedSize:…` |
| `buildStart` | yes | `(this: MinimalPluginContext) => Promise<void>` |
| `resolveId` | yes | `(this: unknown, source: string, importer?: string) => string \| null` |
| `load` | yes | `(this: MinimalPluginContext, id: string) => string \| null` |
| `transform` | yes | `(this: MinimalPluginContext, code: string, id: string) => Promise<{ code: string; map: null } \| null>` |
| `generateBundle` | yes | `(this: MinimalPluginContext) => Promise<void>` |
| `handleHotUpdate` | yes | `(ctx: HmrContextLike) => ReadonlyArray<HmrModuleNodeLike> \| undefined` |
| `configureServer` | yes | `(server: ViteDevServerLike) => void` |
| `closeBundle` | yes | `() => Promise<void>` |

### ForgeAXShaderRollupLog

- **Kind**: `interface`
- **Signature**: `interface ForgeAXShaderRollupLog { loc?; id?; meta }`
- **Summary**: Extension to the Rollup `RollupLog` shape — the top-level `hint` surface is an forgeax custom field (not part of the Rollup spec), preserving charter proposition 5 "consistent abstraction" (runtime Rh

| Member | Required | Type |
|---|---|---|
| `loc` | no | `\| { readonly line: number; readonly column: number; readonly file?: string \| undefined; } \| undefin…` |
| `id` | no | `string \| undefined` |
| `meta` | yes | `Pick<ShaderError, 'hint' \| 'expected'> & { readonly detail: Partial< Pick< Extract<ShaderErrorDetai…` |

### inlineMaterialShaderComposedWgsl

- **Kind**: `function`
- **Signature**: `(materialShaders: readonly MaterialShaderManifestEntry[], entries: ReadonlyMap<string, { readonly wgsl: string; }>, variantWgsl: ReadonlyMap<string, string>) => MaterialShaderManifestEntry[]`

### isShaderMaterialPackagePath

- **Kind**: `function`
- **Signature**: `(packagePath: string) => boolean`
- **Summary**: Identify authored material Packs with a local shader source during gallery discovery.

### isSupportedVariantDefines

- **Kind**: `function`
- **Signature**: `(defines: Readonly<Record<string, boolean>> | undefined) => boolean`

### isSupportedVariantKey

- **Kind**: `function`
- **Signature**: `(key: string | undefined) => boolean`
- **Summary**: `isSupportedVariantDefines` for a `A=true+B=false` definesKey, cached per key.

### loadCloudDensityModules

- **Kind**: `function`
- **Signature**: `(readText?: (path: string) => Promise<string>) => Promise<{ imports: { 'forgeax_cloud::coordinates': string; 'forgeax_cloud::medium': string; }; identity: any; sourcePaths: any[]; }>`

### loadCloudRendererModules

- **Kind**: `function`
- **Signature**: `(readText?: (path: string) => Promise<string>) => Promise<{ imports: { 'forgeax_cloud::layer': string; 'forgeax_cloud::coordinates': string; 'forgeax_cloud::medium': string; 'forgeax_material::water_…`
- **Summary**: Load canonical Engine shader entries and their import closure.

### MaterialHmrGraph

- **Kind**: `class`
- **Signature**: `class MaterialHmrGraph { replace(), record(), collect() }`

### OPT_IN_VARIANT_AXES

- **Kind**: `const`
- **Signature**: `ReadonlySet<string>`
- **Summary**: Opt-in variant axes: the published entry (and the default variant) selects each of these as false, so a feature lane only exists for the draws that request it.

### PACKAGED_PROFILE_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["base-ssao", "point-ssao"]`

### PACKAGED_PROFILES_FILE

- **Kind**: `const`
- **Signature**: `"profiles.json.gz"`
- **Summary**: The one packaged engine shader input under `dist/engine-inputs/`.

### PackagedProfileName

- **Kind**: `type`
- **Signature**: `type PackagedProfileName = (typeof PACKAGED_PROFILE_NAMES)[number]`

### packagedProfilePublication

- **Kind**: `function`
- **Signature**: `(container: PackagedProfiles, name: PackagedProfileName) => ProfilePublication | undefined`
- **Summary**: The exact producer publication of one profile, or `undefined` when absent.

### PackagedProfiles

- **Kind**: `interface`
- **Signature**: `interface PackagedProfiles { schemaVersion; shaderSourceDigest; imports; fragments; sources; profiles }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof PACKAGED_PROFILES_VERSION` |
| `shaderSourceDigest` | yes | `string` |
| `imports` | yes | `Record<string, string>` |
| `fragments` | yes | `readonly string[]` |
| `sources` | yes | `Readonly<Record<string, readonly number[]>>` |
| `profiles` | yes | `Readonly<Partial<Record<PackagedProfileName, ProfileRows>>>` |

### publishedVariantDefines

- **Kind**: `function`
- **Signature**: `(source: string) => Record<string, boolean>[]`
- **Summary**: Variant define rows published for one shader source: the Cartesian product of its `#pragma variant_axis` declarations filtered by the shared permutation rules.

### publishShaderManifest

- **Kind**: `function`
- **Signature**: `<E extends ShaderEntry, M extends MaterialEntry>(entries: readonly E[], materialShaders: readonly M[], sourceFragments?: ReadonlyMap<string, readonly string[]>) => { schemaVersion: "6.0.0"; receipts:…`
- **Summary**: Publish each composed source once, sharing repeated source blocks across variants.

### ShaderPreparationProgress

- **Kind**: `type`
- **Signature**: `type ShaderPreparationProgress = | { readonly phase: 'inputs' } | { readonly phase: 'compile' | 'ready'; readonly sourcePath: string; readonly completed: number; readonly total: number; }`
- **Summary**: Options for the `forgeaxShader` plugin factory (no configurable items in M2; the future signature is reserved).

### toRollupLog

- **Kind**: `function`
- **Signature**: `(err: ShaderError) => ForgeAXShaderRollupLog`
- **Summary**: `ShaderError → RollupLog` projection: hint at the top level + meta.hint concurrently + lineNum/linePos forwarded as loc.{line, column} + compilerMessages forwarded as meta.detail.compilerMessages.

### VARIANT_PERMUTATION_RULES

- **Kind**: `const`
- **Signature**: `readonly VariantPermutationRule[]`

### VariantPermutationRule

- **Kind**: `interface`
- **Signature**: `interface VariantPermutationRule { axis; value; when; reason }`
- **Summary**: Variant permutation filter (UE `ShouldCompilePermutation` style).

| Member | Required | Type |
|---|---|---|
| `axis` | yes | `string` |
| `value` | yes | `boolean` |
| `when` | yes | `Readonly<Record<string, boolean>>` |
| `reason` | yes | `string` |

### VIEW_ABI

- **Kind**: `const`
- **Signature**: `ViewAbi`

### ViewAbi

- **Kind**: `interface`
- **Signature**: `interface ViewAbi { moduleId; group; binding; byteLength; fields }`

| Member | Required | Type |
|---|---|---|
| `moduleId` | yes | `'forgeax_view::common'` |
| `group` | yes | `0` |
| `binding` | yes | `0` |
| `byteLength` | yes | `1408` |
| `fields` | yes | `readonly ViewAbiField[]` |

### ViewAbiField

- **Kind**: `interface`
- **Signature**: `interface ViewAbiField { name; offsetBytes; sizeBytes }`
- **Summary**: Typed transport description for the shared View uniform block.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `offsetBytes` | yes | `number` |
| `sizeBytes` | yes | `number` |

### violatedVariantPermutationRules

- **Kind**: `function`
- **Signature**: `(defines: Readonly<Record<string, boolean>> | undefined, rules?: readonly VariantPermutationRule[]) => VariantPermutationRule[]`
- **Summary**: The rules a define set violates; empty means the row is published.
