# @forgeax/engine/shader

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 272 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/shader';
```

## 导出符号

### admitRayMaterial

- **类型**: `function`
- **签名**: `(asset: MaterialAsset, material: string, context?: RaySurfaceProgram["context"]) => Result<void, RayMaterialError>`
- **说明**: Shared build/runtime admission: value edits cannot silently enable unsupported coverage/layers.

### admitRayMaterialValues

- **类型**: `function`
- **签名**: `(values: Readonly<Record<string, unknown>>, material: string, source: string) => Result<void, RayMaterialError>`
- **说明**: Value edits are checked again against the accepted program's supported profile.

### admitShaderProgramTemplate

- **类型**: `function`
- **签名**: `(input: unknown) => Result<AdmittedShaderProgramTemplate, ShaderError>`

### admitShaderTemplateManifest

- **类型**: `function`
- **签名**: `(input: unknown) => Result<AdmittedShaderTemplateManifest, ShaderError>`
- **说明**: Source and all references are admitted before any compiler or device work.

### AdmittedShaderProgramTemplate

- **类型**: `interface`
- **签名**: `interface AdmittedShaderProgramTemplate { identity; template }`
- **说明**: Native immutable template admission.

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `template` | 是 | `ShaderProgramTemplate` |

### AUTO_EXPOSURE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### AUTO_EXPOSURE_METER_WGSL

- **类型**: `const`
- **签名**: `string`

### BLOOM_PREFILTER_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Sources embedded by the Shader build and consumed directly by runtime pipelines.

### BUILTIN_MATERIAL_MODULES

- **类型**: `const`
- **签名**: `{ readonly standard: "forgeax_material::standard"; readonly unlit: "forgeax_material::unlit"; readonly sprite: "forgeax_material::sprite"; }`

### BuiltinMaterialKind

- **类型**: `type`
- **签名**: `type BuiltinMaterialKind = keyof typeof BUILTIN_MATERIAL_MODULES`

### CANONICAL_RECEIVER_REASON

- **类型**: `const`
- **签名**: `{ readonly none: 0; readonly input: 1; readonly arithmetic: 2; readonly determinant: 3; readonly interior: 4; readonly clip: 5; }`

### CANONICAL_RECEIVER_RECONSTRUCTION_BODY_WGSL

- **类型**: `const`
- **签名**: `"\nstruct CanonicalReceiverInput {\n vertices:array<vec3u,3>, forward:array<vec4u,4>, viewProjection:array<vec4u,4>,\n pixel:vec2u, extent:vec2u, sampleOffset:vec2u\n}\nstruct CanonicalReceiverResult…`
- **说明**: Binding-free reconstruction only.

### CANONICAL_RECEIVER_RECONSTRUCTION_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Standalone control composition.

### CANONICAL_RECEIVER_STATE

- **类型**: `const`
- **签名**: `{ readonly unavailable: 0; readonly canonicalEnclosure: 1; }`
- **说明**: Canonical geometry enclosure and raster/contact qualification are distinct.

### createBuiltinMaterialAsset

- **类型**: `function`
- **签名**: `(kind: BuiltinMaterialKind) => MaterialAsset`

### createMaterialProgramArtifactReceipt

- **类型**: `function`
- **签名**: `(input: MaterialProgramArtifactReceiptInput) => MaterialProgramAbi`
- **说明**: Build a receipt for a cooked Standard or custom material.

### createMaterialShaderProgram

- **类型**: `function`
- **签名**: `(input: string | ShaderSource, entryPoints?: readonly ShaderEntryPointReads[]) => MaterialShaderProgram`

### createStandardPbrArtifactReceipt

- **类型**: `function`
- **签名**: `(skinned?: boolean, vertexColorAvailable?: boolean) => MaterialProgramAbi & { readonly sceneIndexEntry: string; }`
- **说明**: Builds the fixed-layout Engine Standard PBR shader receipt.

### declaredMaterialVertexInputs

- **类型**: `function`
- **签名**: `(source: string, entry: string) => DeclaredVertexInput[]`
- **说明**: Vertex inputs read by `entry`: inline `@location` parameters plus the `@location` fields of struct-typed parameters.

### DEFAULT_MSDF_TEXT_PARAM_SCHEMA

- **类型**: `const`
- **签名**: `readonly ParamSchemaEntry[]`

### DEFAULT_SPRITE_PARAM_SCHEMA

- **类型**: `const`
- **签名**: `readonly ParamSchemaEntry[]`

### DEFAULT_STANDARD_PBR_PARAM_SCHEMA

- **类型**: `const`
- **签名**: `readonly ParamSchemaEntry[]`
- **说明**: Shared material contract for the standard PBR and skinned PBR shaders.

### DEFAULT_STANDARD_SURFACE_MODULE

- **类型**: `const`
- **签名**: `"forgeax_material::default_standard_surface"`
- **说明**: The engine-owned Standard Surface selected by a built-in Standard material.

### DEFAULT_UNLIT_PARAM_SCHEMA

- **类型**: `const`
- **签名**: `readonly ParamSchemaEntry[]`

### DEPTH_OF_FIELD_TILES_WGSL

- **类型**: `const`
- **签名**: `string`

### DEPTH_PYRAMID_SHADER_MODULES

- **类型**: `const`
- **签名**: `Readonly<{ readonly seed: "forgeax_depth_pyramid::seed"; readonly reduce: "forgeax_depth_pyramid::reduce"; }>`
- **说明**: Stable build-time module ids for the shared depth pyramid producer.

### DIRECT_DFG_LUT_SIZE

- **类型**: `const`
- **签名**: `16`

### directDfgLutBytes

- **类型**: `function`
- **签名**: `(bytesPerRow?: number, xAxis?: "roughness" | "NdotV") => Uint8Array`
- **说明**: Serialize the RG16F table little-endian, optionally into a padded GPU row or NdotV-first view.

### ENGINE_MATERIAL_MODULES

- **类型**: `const`
- **签名**: `readonly ["forgeax::default-standard-pbr", "forgeax::standard-terrain", "forgeax::standard-terrain-ids", "forgeax::standard-terrain-detail", "forgeax::standard-terrain-detail-shadow", "forgeax::stand…`
- **说明**: Material modules whose shader source and parameter contract are owned by the Engine.

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### ExpandedShaderManifest

- **类型**: `interface`
- **签名**: `interface ExpandedShaderManifest { entries; materialShaders }`
- **说明**: Runtime rows materialized from the compact shader publication tables.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entries` | 是 | `readonly ManifestEntry[]` |
| `materialShaders` | 是 | `readonly MaterialShaderManifestEntry[]` |

### expandShaderManifestPublication

- **类型**: `function`
- **签名**: `(value: unknown, options?: { readonly deferReflections?: boolean; readonly ownedReflections?: boolean; }) => { readonly manifest: unknown; readonly sourceFragments: ReadonlyMap<string, readonly strin…`
- **说明**: Pure expansion shared by browser admission and synchronous packaged-input loading.

### FIELD_VISIBILITY_BOUNDS_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Build-time live Field sampler closure.

### findMaterialShaderEntry

- **类型**: `function`
- **签名**: `(entries: Entries | undefined, name: string | null | undefined, stage?: ShaderEntryPointReads["stage"]) => ShaderEntryPointReads | undefined`
- **说明**: Read the first matching declaration.

### findVariantByDefines

- **类型**: `function`
- **签名**: `(entry: MaterialShaderManifestEntry, constraints: Readonly<Record<string, boolean>>) => MaterialShaderManifestVariant | undefined`
- **说明**: First legal selection matching partial axes, with omitted axes counting as false.

### findVariantByKey

- **类型**: `function`
- **签名**: `(entry: MaterialShaderManifestEntry, definesKey: string) => MaterialShaderManifestVariant | undefined`
- **说明**: Look up a variant by canonical defines key.

### FORGEAX_RESERVED_PATH_PREFIX

- **类型**: `const`
- **签名**: `"forgeax::"`
- **说明**: The `forgeax::` prefix reserves engine-shipped material shader identifiers (plan-strategy D-DefaultStandardPbr-Identifier + §8 charter F1 grep gate).

### generateLtcTables

- **类型**: `function`
- **签名**: `() => { lambert: Uint16Array; ggx: Uint16Array; }`

### GPU_DRIVEN_MATERIAL_ROW_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Canonical Standard row size and the supported scene-index row capacity.

### hashLtcTable

- **类型**: `function`
- **签名**: `(table: Uint16Array) => string`

### isEngineMaterial

- **类型**: `function`
- **签名**: `(material: Pick<MaterialAsset, "passes"> & Partial<Pick<MaterialAsset, "surface" | "parameters" | "staticSwitches">>) => boolean`

### isEngineMaterialModule

- **类型**: `function`
- **签名**: `(module: string) => boolean`

### isRuntimeMaterialVariantFamily

- **类型**: `function`
- **签名**: `(entry: MaterialShaderManifestEntry) => boolean`
- **说明**: Reflection for a dormant runtime variant is part of its deferred compilation.

### isShaderTemplateManifestRow

- **类型**: `function`
- **签名**: `(row: object) => boolean`

### isSupportedVariantDefines

- **类型**: `function`
- **签名**: `(defines: Readonly<Record<string, boolean>> | undefined) => boolean`

### isSupportedVariantKey

- **类型**: `function`
- **签名**: `(key: string | undefined) => boolean`
- **说明**: `isSupportedVariantDefines` for a `A=true+B=false` definesKey, cached per key.

### LIGHT_TEXTURE_RESAMPLE_COMPUTE_IDENTIFIER

- **类型**: `const`
- **签名**: `"forgeax::engine-light-texture-resample-compute"`
- **说明**: Stable manifest identifiers for the independently published resampling programs.

### LIGHT_TEXTURE_RESAMPLE_FRAGMENT_IDENTIFIER

- **类型**: `const`
- **签名**: `"forgeax::engine-light-texture-resample-fragment"`

### LTC_SOURCE_PROVENANCE

- **类型**: `const`
- **签名**: `{ readonly source: "Three.js"; readonly revision: "r184"; readonly sourceUrl: "https:`

### LTC_TABLE_HASHES

- **类型**: `const`
- **签名**: `{ readonly lambert: "a391de32f868fd4aa8774917b793174b7be804c08e2fb8924c30f31d7aa8dcd7"; readonly ggx: "fa1ecbc6deb3c85ddf603cdf1e98e30279444f905eb1cebb849d761b570dd696"; }`

### LTC_TABLE_HEIGHT

- **类型**: `const`
- **签名**: `64`

### LTC_TABLE_WIDTH

- **类型**: `const`
- **签名**: `64`

### LTC_TABLES

- **类型**: `const`
- **签名**: `{ readonly lambert: Uint16Array<ArrayBuffer>; readonly ggx: Uint16Array<ArrayBuffer>; }`

### ManifestEntry

- **类型**: `interface`
- **签名**: `interface ManifestEntry { role?; identifier?; defines?; entryPoints?; reflection?; sourceDigest?; compilerProfile?; programContract?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `role` | 否 | `ShaderBuiltinRole` |
| `identifier` | 否 | `string` |
| `defines` | 否 | `Readonly<Record<string, boolean>>` |
| `entryPoints` | 否 | `readonly ShaderEntryPointReads[]` |
| `reflection` | 否 | `ShaderReflection` |
| `sourceDigest` | 否 | `string` |
| `compilerProfile` | 否 | `ShaderCompilerProfile` |
| `programContract` | 否 | `ShaderProgramContract` |
| `hash` | 是 | `string` |
| `wgsl` | 是 | `string` |
| `glsl` | 是 | `string \| undefined` |
| `bindings` | 是 | `string` |

### manifestMalformed

- **类型**: `function`
- **签名**: `(args: { readonly message: string; readonly hint: string; readonly reason?: string | undefined; }) => ShaderError`
- **说明**: `manifest-malformed`: manifest.json schema validation failed (4 fields missing or JSON unparseable).

### manifestShaderSource

- **类型**: `function`
- **签名**: `(row: { readonly wgsl: string; }) => ShaderSource`
- **说明**: Utility rows use the same admitted source owner as material variants.

### MATERIAL_PARAM_TYPES

- **类型**: `const`
- **签名**: `readonly ["f32", "i32", "u32", "vec2", "vec3", "vec4", "color", "texture2d", "texture2d_array", "texture3d", "texture_cube", "texture_depth_2d", "texture_cube_array", "texture_external", "sampler", "…`
- **说明**: v2 material parameter type whitelist — 17 ordered literal tuple (D-7).

### materialArtifactConflict

- **类型**: `function`
- **签名**: `(previous: MaterialRuntimeArtifact, incoming: MaterialRuntimeArtifact) => MaterialArtifactConflictError | undefined`
- **说明**: The conflict between an artifact already held for a key and an incoming artifact for the same key, or undefined when the incoming one is the same immutable artifact.

### MaterialArtifactConflictError

- **类型**: `interface`
- **签名**: `interface MaterialArtifactConflictError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-artifact-conflict'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly key: string; readonly dimension: 'bytes' \| 'param-schema' \| 'receipt'; readonly existing…` |

### MaterialArtifactInspection

- **类型**: `interface`
- **签名**: `interface MaterialArtifactInspection { key; digest?; byteLength; metadata? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `digest` | 否 | `string` |
| `byteLength` | 是 | `number` |
| `metadata` | 否 | `Readonly<Record<string, unknown>>` |

### MaterialArtifactRegistry

- **类型**: `class`
- **签名**: `class MaterialArtifactRegistry { register(), get(), inspect(), storageStats() }`

### materialDepthCoversEntry

- **类型**: `function`
- **签名**: `(program: DepthProgram, name: string) => boolean`

### materialDepthFragmentEntry

- **类型**: `function`
- **签名**: `(program: DepthProgram) => string`

### MaterialRuntimeArtifact

- **类型**: `interface`
- **签名**: `interface MaterialRuntimeArtifact { key; bytes; digest?; metadata? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |
| `digest` | 否 | `string` |
| `metadata` | 否 | `Readonly<Record<string, unknown>>` |

### MaterialShaderArtifact

- **类型**: `interface`
- **签名**: `interface MaterialShaderArtifact { material; pass; program; layoutIdentity; uvSetCount?; bindings; deps; vertexInputs, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `pass` | 是 | `string` |
| `program` | 是 | `MaterialShaderProgram` |
| `layoutIdentity` | 是 | `string` |
| `uvSetCount` | 否 | `number` |
| `bindings` | 是 | `readonly BindGroupLayoutDescriptor[]` |
| `deps` | 是 | `readonly string[]` |
| `vertexInputs` | 是 | `readonly Readonly<Record<string, unknown>>[]` |
| `vertexEntry` | 否 | `string` |
| `fragmentEntry` | 否 | `string` |
| `variantSet` | 否 | `string` |
| `reflectionFallbackOutputAvailable` | 否 | `boolean` |
| `particleInputs` | 否 | `readonly MaterialParticleInput[]` |
| `specializationKey` | 否 | `string` |
| `receipt` | 否 | `MaterialProgramAbi` |

### materialShaderAxes

- **类型**: `function`
- **签名**: `(entry: MaterialShaderManifestEntry) => readonly string[]`
- **说明**: Axes are source declarations; inspecting them never composes a program or expands permutations.

### MaterialShaderByteEntry

- **类型**: `interface`
- **签名**: `interface MaterialShaderByteEntry { bytes; digest }`
- **说明**: Cooked byte views remain read-only for their retained lifetime; first use rechecks integrity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |
| `digest` | 是 | `string` |

### MaterialShaderEntry

- **类型**: `interface`
- **签名**: `interface MaterialShaderEntry { forwardFog?; variantReferences?; entryPoints?; source; sourceReference?; paramSchema; receipt? }`
- **说明**: Material shader admission input accepted by `installMaterialArtifact(identifier, entry)`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `forwardFog` | 否 | `'height-vertex/1' \| undefined` |
| `variantReferences` | 否 | `readonly MaterialShaderVariantReference[]` |
| `entryPoints` | 否 | `readonly ShaderEntryPointReads[]` |
| `source` | 是 | `string` |
| `sourceReference` | 否 | `ShaderSource` |
| `paramSchema` | 是 | `readonly ParamSchemaEntry[]` |
| `receipt` | 否 | `MaterialProgramAbi \| undefined` |

### materialShaderHasVariants

- **类型**: `function`
- **签名**: `(entry: MaterialShaderManifestEntry) => boolean`
- **说明**: A template declares its axes directly.

### MaterialShaderManifestEntry

- **类型**: `interface`
- **签名**: `interface MaterialShaderManifestEntry { hash?; sourceDigest?; compilerProfile?; reflection?; identifier; sourcePath; composedWgsl; paramSchema, … (+3) }`
- **说明**: A material-shader entry in manifest.json carrying zero or more variants.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hash` | 否 | `string` |
| `sourceDigest` | 否 | `string` |
| `compilerProfile` | 否 | `ShaderCompilerProfile` |
| `reflection` | 否 | `ShaderReflection` |
| `identifier` | 是 | `string` |
| `sourcePath` | 是 | `string` |
| `composedWgsl` | 是 | `string` |
| `paramSchema` | 是 | `string` |
| `variants` | 是 | `readonly MaterialShaderManifestVariant[]` |
| `receipt` | 否 | `MaterialProgramAbi` |
| `uvSetCount` | 否 | `number` |

### MaterialShaderManifestVariant

- **类型**: `interface`
- **签名**: `interface MaterialShaderManifestVariant { forwardFog?; uvSetCount?; entryPoints?; hash?; sourceDigest?; compilerProfile?; reflection?; definesKey, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `forwardFog` | 否 | `'height-vertex/1'` |
| `uvSetCount` | 否 | `number` |
| `entryPoints` | 否 | `readonly ShaderEntryPointReads[]` |
| `hash` | 否 | `string` |
| `sourceDigest` | 否 | `string` |
| `compilerProfile` | 否 | `ShaderCompilerProfile` |
| `reflection` | 否 | `ShaderReflection` |
| `definesKey` | 是 | `string` |
| `defines` | 是 | `Record<string, boolean>` |
| `composedWgsl` | 是 | `string` |
| `receipt` | 否 | `MaterialProgramAbi` |

### materialShaderNotFound

- **类型**: `function`
- **签名**: `(args: { readonly identifier: string; readonly hint: string; readonly expected: string[]; }) => ShaderError`
- **说明**: `material-shader-not-found`: `ShaderRegistry.findMaterialArtifact(identifier)` miss.

### materialShaderPreparedSourceRows

- **类型**: `function`
- **签名**: `(entry: MaterialShaderManifestEntry) => readonly (MaterialShaderManifestEntry | MaterialShaderManifestVariant)[]`
- **说明**: Prepared native rows only: inspection and aliasing cannot cause permutation compilation.

### MaterialShaderProgram

- **类型**: `interface`
- **签名**: `interface MaterialShaderProgram { forwardFog?; entryPoints?; source; sourceReference; vertexInputs; hasFragmentStage; hasTemporalEntries; usesStorageBuffer, … (+9) }`
- **说明**: Immutable facts about one composed source, shared across material passes and GPU devices.

| 成员 | 必填 | 类型 |
|---|---|---|
| `forwardFog` | 否 | `'height-vertex/1'` |
| `entryPoints` | 否 | `readonly ShaderEntryPointReads[]` |
| `source` | 是 | `string` |
| `sourceReference` | 是 | `ShaderSource` |
| `vertexInputs` | 是 | `Readonly<Record<string, readonly DeclaredVertexInput[]>>` |
| `hasFragmentStage` | 是 | `boolean` |
| `hasTemporalEntries` | 是 | `boolean` |
| `usesStorageBuffer` | 是 | `boolean` |
| `sampledUserTextureFields` | 是 | `readonly string[]` |
| `identity` | 是 | `string` |
| `group2` | 是 | `PipelineGroup2Contract` |
| `uvSetCount` | 是 | `number \| undefined` |
| `vertexInputRequired` | 是 | `boolean` |
| `probeBlendRecordRequired` | 是 | `boolean` |
| `materialUniformRequired` | 是 | `boolean` |
| `materialBindings` | 是 | `readonly number[] \| undefined` |
| `overrideIds` | 是 | `readonly string[]` |

### MaterialShaderSelection

- **类型**: `interface`
- **签名**: `interface MaterialShaderSelection { pass; context; vertexColorAvailable }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `string` |
| `context` | 是 | `MaterialCookProgramContext` |
| `vertexColorAvailable` | 是 | `boolean` |

### MaterialShaderSelectionResult

- **类型**: `interface`
- **签名**: `interface MaterialShaderSelectionResult { direct; sceneIndex?; rasterCoverage?; inlineReflection? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `direct` | 是 | `MaterialShaderTemplateProgram` |
| `sceneIndex` | 否 | `MaterialShaderTemplateProgram` |
| `rasterCoverage` | 否 | `'clipping' \| 'clipping-and-lod'` |
| `inlineReflection` | 否 | `true` |

### materialShaderSource

- **类型**: `function`
- **签名**: `(row: { readonly composedWgsl: string; }) => ShaderSource`
- **说明**: Read the verified fragment owner without retaining its expanded body.

### MaterialShaderSourceEntry

- **类型**: `interface`
- **签名**: `interface MaterialShaderSourceEntry { prepare; recipe? }`
- **说明**: A verified content address and declared ABI precede first-use shader compilation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepare` | 是 | `() => Promise<ShaderResult<Uint8Array, ShaderError>>` |
| `recipe` | 否 | `MaterialRasterSourceRecipe` |

### materialShaderSourceEquals

- **类型**: `function`
- **签名**: `(row: { readonly composedWgsl: string; }, source: string) => boolean`
- **说明**: Exact source matching for boot-module aliases and selected material variants.

### materialShaderSourceMatches

- **类型**: `function`
- **签名**: `(row: { readonly composedWgsl: string; }, pattern: RegExp) => boolean`
- **说明**: Inspect complete source without retaining an unselected composed string.

### MaterialShaderTemplate

- **类型**: `interface`
- **签名**: `interface MaterialShaderTemplate { guid; material; sources }`
- **说明**: An admitted Pack material supplies compiler inputs without selecting a target program.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `material` | 是 | `MaterialRootAsset` |
| `sources` | 是 | `MaterialTemplateSources` |

### materialShaderTemplateOffersPointShadows

- **类型**: `function`
- **签名**: `(entry: MaterialShaderManifestEntry) => boolean`
- **说明**: Read the admitted Engine source recipe's point-shadow capability before compilation.

### MaterialShaderTemplateProgram

- **类型**: `interface`
- **签名**: `interface MaterialShaderTemplateProgram { wgsl; entry?; abi? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wgsl` | 是 | `string` |
| `entry` | 否 | `string` |
| `abi` | 否 | `MaterialProgramAbi` |

### materialShaderUvSetCount

- **类型**: `function`
- **签名**: `(source: string) => number | undefined`

### MaterialShaderVariantReference

- **类型**: `interface`
- **签名**: `interface MaterialShaderVariantReference { identifier; defines }`
- **说明**: References to already cooked programs, never another source or compiler recipe.

| 成员 | 必填 | 类型 |
|---|---|---|
| `identifier` | 是 | `string` |
| `defines` | 是 | `Readonly<Record<string, boolean>>` |

### materialShaderVariantsWithAxis

- **类型**: `function`
- **签名**: `(entry: MaterialShaderManifestEntry, axis: string, value: boolean) => Generator<MaterialShaderManifestVariant, undefined>`
- **说明**: Visit variants which explicitly declare this axis value, in publication order.

### materialShaderVertexInputRequired

- **类型**: `function`
- **签名**: `(source: string) => boolean`

### MOTION_BLUR_SCENE_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### ParamSchemaEntry

- **类型**: `type`
- **签名**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`
- **说明**: Single material parameter schema entry — discriminated union over the three families (Numeric / TextureBinding / StorageBinding).

### PARTICLE_MESH_SURFACE_PARAM_SCHEMA

- **类型**: `const`
- **签名**: `readonly ParamSchemaEntry[]`

### PipelineGroup2Contract

- **类型**: `type`
- **签名**: `type PipelineGroup2Contract = 'mesh' | 'skin' | 'cluster' | 'skin-cluster'`

### POST_SCENE_COLOR_HALF_WGSL

- **类型**: `const`
- **签名**: `string`

### PREDEPTH_FRAGMENT_ENTRY

- **类型**: `const`
- **签名**: `"fs_depth_masked"`

### preferredMaterialShaderTemplateVariant

- **类型**: `function`
- **签名**: `(entry: MaterialShaderManifestEntry, constraints: Readonly<Record<string, boolean>>, preferences: readonly VariantPreference[]) => MaterialShaderManifestVariant | undefined`
- **说明**: Rank legal template rows by nonnegative weights on distinct axes.

### PreparedMaterialShaderTemplate

- **类型**: `interface`
- **签名**: `interface PreparedMaterialShaderTemplate { selectAddress?; select }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `selectAddress` | 否 | `(request: MaterialShaderSelection, address: MaterialProgramAddress) => Result< \| { readonly program: MaterialShaderTemplateProgram…` |
| `select` | 是 | `(request: MaterialShaderSelection) => Result<MaterialShaderSelectionResult \| undefined, ShaderErr…` |

### PreparedTemplateProgram

- **类型**: `interface`
- **签名**: `interface PreparedTemplateProgram { program; programIdentity; selection; selectionKey; sourceDigest; artifact }`
- **说明**: Optional compiler output for one exact recipe and complete variant selection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `program` | 是 | `string` |
| `programIdentity` | 是 | `string` |
| `selection` | 是 | `Readonly<Record<string, boolean>>` |
| `selectionKey` | 是 | `string` |
| `sourceDigest` | 是 | `string` |
| `artifact` | 是 | `ShaderProgramCompilation` |

### prepareMaterialShaderTemplateVariant

- **类型**: `function`
- **签名**: `(variant: MaterialShaderManifestVariant) => Result<boolean, ShaderError>`
- **说明**: Request CPU preparation for this selected row.

### projectStandardCoverageDefines

- **类型**: `function`
- **签名**: `(defines: Record<string, boolean>) => void`

### publishShaderProgramTemplates

- **类型**: `function`
- **签名**: `(templates: ReadonlyMap<string, ShaderProgramTemplate>) => Result<ShaderTemplateLibrary, ShaderError>`
- **说明**: Modules are published once; recipes contain references and feature rules, never final variants.

### rayMaterialContract

- **类型**: `function`
- **签名**: `(asset: MaterialAsset, context?: RaySurfaceProgram["context"]) => string`

### RayMaterialError

- **类型**: `interface`
- **签名**: `interface RayMaterialError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'ray-material-unsupported'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly material: string; readonly source: string; readonly requirement: string; }` |

### rayMaterialFailure

- **类型**: `function`
- **签名**: `(material: string, source: string, requirement: string) => Result<never, RayMaterialError>`

### rayMaterialNeedsCoverage

- **类型**: `function`
- **签名**: `(asset: { readonly passes?: readonly MaterialPass[] | undefined; readonly surface?: MaterialAsset["surface"]; readonly parameters?: MaterialAsset["parameters"]; readonly values?: MaterialAsset["value…`
- **说明**: Custom Surface coverage remains conservative even when alphaCutoff is zero.

### RaySurfaceProgram

- **类型**: `interface`
- **签名**: `interface RaySurfaceProgram { context; wgsl; paramSchema; contract; sourceClosureDigest }`
- **说明**: Build-produced opaque or masked Surface program; there is no runtime compiler or registry.

| 成员 | 必填 | 类型 |
|---|---|---|
| `context` | 是 | `'ray-hit' \| 'raster-probe' \| 'card-capture'` |
| `wgsl` | 是 | `string` |
| `paramSchema` | 是 | `readonly ParamSchemaEntry[]` |
| `contract` | 是 | `string` |
| `sourceClosureDigest` | 是 | `string` |

### readShaderManifestPublication

- **类型**: `function`
- **签名**: `(value: unknown) => Promise<unknown>`
- **说明**: Verify source bytes before ShaderRegistry's atomic validation.

### readShaderProgramTemplates

- **类型**: `function`
- **签名**: `(input: unknown) => Result<ReadonlyMap<string, AdmittedShaderProgramTemplate>, ShaderError>`
- **说明**: Verify the complete wire library before publishing a single program declaration.

### RegisteredMaterialShaderEntry

- **类型**: `interface`
- **签名**: `interface RegisteredMaterialShaderEntry { paramSchemaProjection; program }`
- **说明**: Registry-owned runtime shape published after immutable schema admission.

| 成员 | 必填 | 类型 |
|---|---|---|
| `paramSchemaProjection` | 是 | `ImmutableParamSchemaProjection` |
| `program` | 是 | `MaterialShaderProgram` |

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

### retainMaterialRuntimeArtifact

- **类型**: `function`
- **签名**: `(artifact: MaterialRuntimeArtifact) => MaterialRuntimeArtifact`
- **说明**: An explicitly owned artifact may restore its already-validated transport bytes on cold access.

### SCENE_VELOCITY_RECONSTRUCTION_WGSL

- **类型**: `const`
- **签名**: `string`

### SCENE_VELOCITY_WITH_DEPTH_OVERRIDE

- **类型**: `const`
- **签名**: `"64009"`

### SCREEN_PROBE_CANDIDATE_WGSL

- **类型**: `const`
- **签名**: `string`

### SCREEN_PROBE_CURRENT_SUPPORT_MASK

- **类型**: `const`
- **签名**: `8`
- **说明**: Private reconstruction policy: bit3 is current support; its next bit marks the actual hardware World source, never an inferred zero software token.

### SCREEN_PROBE_RECONSTRUCTION_WGSL

- **类型**: `const`
- **签名**: `"\n#define_import_path forgeax_ray::screen_reconstruction\nconst SP_CURRENT_SUPPORT_MASK:u32=8u;\nconst SP_CONFIDENCE_BASE:f32=2.0;\nconst SP_CONFIDENCE_MAX:f32=3.0;\nfn spCurrentSupport(flags:u32)->…`
- **说明**: Shared finite signal tag.

### SDF_INSTANCE_WORD_GUARDS_WGSL

- **类型**: `const`
- **签名**: `"\nfn sdfInstanceMask(row:u32) -> u32 { return sdfInstanceWord(row,19u); }\nfn sdfInstanceFloatUsable(word:u32) -> bool {\n let magnitude=word&0x7fffffffu;\n return magnitude==0u || (magnitude>=0x008…`
- **说明**: Binding-free raw Instance admission.

### SDF_MESH_DF_APPROX_WGSL

- **类型**: `const`
- **签名**: `"\nstruct SdfMeshDfPolicy { receiverBiasVoxels:f32, expansionVoxels:f32, maxErrorVoxels:f32 }\n`
- **说明**: Prototype visibility policy, not a canonical primitive-intersection contract.

### SDF_MESH_MARCH_STATE

- **类型**: `const`
- **签名**: `{ readonly clear: 0; readonly nearBand: 1; readonly unknown: 2; readonly budget: 3; }`
- **说明**: Per-row surface-interval outcomes, never Scene visibility or Card readiness.

### SDF_MESH_MARCH_WGSL

- **类型**: `const`
- **签名**: `string`

### SDF_SCENE_TEXTURE_LAYOUT

- **类型**: `const`
- **签名**: `{ readonly magic: 1180193620; readonly version: 1; readonly headerWords: 16; readonly instanceWords: 36; }`
- **说明**: Transport of the existing canonical pools, independent of geometry eligibility.

### SDF_SCENE_TEXTURE_READ_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Binding-free adapter for SDF_SURFACE_POOL_WGSL.

### SDF_SURFACE_BOUNDS_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Clear-only enclosure query: 0 every Mesh leaf box excluded, 1 a possible leaf enclosure, 2 unavailable, 3 exhausted.

### SDF_SURFACE_CANDIDATE_STATE

- **类型**: `const`
- **签名**: `{ readonly indexed: 0; readonly fullRoster: 1; readonly unknown: 2; }`

### SDF_SURFACE_CANDIDATES_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Fragment composed with the existing complete surface TRACE and raw word guards, once each.

### SDF_SURFACE_INTERSECTION_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Complete conservative primitive query module.

### SDF_SURFACE_LOCAL_RAY_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Complete raw-affine exact module; consumers must not append the primitive again.

### SDF_SURFACE_MARCH_FOUNDATION_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Binding-free foundation for a future bounded SDF marcher.

### SDF_SURFACE_POOL_LAYOUT

- **类型**: `const`
- **签名**: `{ readonly magic: 1397966416; readonly version: 4; readonly indexedVersion: 2147483652; readonly candidateMagic: 1396916822; readonly candidateFooterWords: 8; readonly sceneWords: 4; readonly rowWord…`
- **说明**: Private GPU packet layout, independent of the asset codec and cook generation.

### SDF_SURFACE_POOL_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Binding-free integer decoder.

### SDF_SURFACE_ROOT_PREPARATION_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Complete triangle-free preparation module; append only transport/dispatch.

### SDF_SURFACE_ROOT_PREPARE_WGSL

- **类型**: `const`
- **签名**: `string`

### SDF_SURFACE_ROOT_REQUEST_BYTES

- **类型**: `const`
- **签名**: `96`
- **说明**: Six vec4u words per Screen ray.

### SDF_SURFACE_ROOT_REQUEST_WGSL

- **类型**: `const`
- **签名**: `"struct SdfSurfaceRootRequest {\n expected:vec4u, control:vec4u, payload:array<vec4u,4>\n}\nfn sdfSurfaceRootRequestEmpty(world:SdfSurfaceRay,mask:u32,budget:u32,expected:vec4u,context:vec2u) -> SdfS…`

### SDF_SURFACE_TRACE_HINTED_RECEIVER_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Screen-only certified endpoint hint.

### SDF_SURFACE_TRACE_RECEIVER_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Strict World traversal consumes a caller-qualified primitive contact (1) or an outward Card box contact (2) after charging its root.

### SDF_SURFACE_TRACE_ROOT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Private Screen continuation variant.

### SDF_SURFACE_TRACE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Full nearest-hit module over the original charged ray and result policy.

### SDF_SURFACE_TRACE_WITH_BOUNDS_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Both policies over one word-fetch transport, with common code defined once.

### sdfSurfaceCandidatesWgsl

- **类型**: `function`
- **签名**: `(metered?: boolean) => string`
- **说明**: The rendering estimator pays every visited row/node before testing it.

### selectShaderProgramDefines

- **类型**: `function`
- **签名**: `(admitted: AdmittedShaderProgramTemplate, selection: Readonly<Record<string, boolean>>) => Result<{ readonly key: string; readonly defines: Readonly<Record<string, boolean>>; }, ShaderError>`
- **说明**: Exact feature admission never enumerates a Cartesian product or chooses a fallback.

### SHADER_MANIFEST_PUBLICATION_VERSION

- **类型**: `const`
- **签名**: `"6.0.0"`

### SHADER_PROJECT_MANIFEST_VERSION

- **类型**: `const`
- **签名**: `"8.0.0"`

### SHADER_TEMPLATE_MANIFEST_VERSION

- **类型**: `const`
- **签名**: `"7.0.0"`

### ShaderCatalog

- **类型**: `class`
- **签名**: `class ShaderRegistry { forkForDevice(), shaderTemplateSources(), #fetchManifestText(), #initializeProgramCompiler(), initializeMaterialTemplateCompiler(), prepareMaterialTemplate(), prepareMaterialTemplateFromInitializedCompiler(), #admitTemplateManifest() }`

### ShaderCatalogDevice

- **类型**: `interface`
- **签名**: `interface ShaderRegistryDevice { createShaderModule }`
- **说明**: Device dependency-injection interface — ShaderRegistry does not directly depend on `@forgeax/engine-rhi-webgpu` (physical isolation); the caller (engine or tests) supplies a device-like object that im

| 成员 | 必填 | 类型 |
|---|---|---|
| `createShaderModule` | 是 | `(desc: { readonly code: string; readonly label?: string \| undefined; }) => Result<ShaderModule, RhiError>` |

### ShaderCatalogOptions

- **类型**: `interface`
- **签名**: `interface ShaderRegistryOptions { device?; programCompiler?; prepareProgramCompiler?; manifestUrl; readText? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `device` | 否 | `ShaderRegistryDevice` |
| `programCompiler` | 否 | `ShaderProgramCompiler` |
| `prepareProgramCompiler` | 否 | `() => Promise<ShaderResult<ShaderProgramCompiler, ShaderError>>` |
| `manifestUrl` | 是 | `string \| undefined` |
| `readText` | 否 | `(url: string) => Promise<string>` |

### shaderCompilerProfilesEqual

- **类型**: `function`
- **签名**: `(left: ShaderCompilerProfile, right: ShaderCompilerProfile) => boolean`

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

### shaderNotFound

- **类型**: `function`
- **签名**: `(args: { readonly hash: string; readonly hint: string; }) => ShaderError`
- **说明**: `shader-not-found`: ShaderRegistry.get(hash) hash miss.

### ShaderProgramCompilation

- **类型**: `interface`
- **签名**: `interface ShaderProgramCompilation { forwardFog?; manifestEntry; uvSetCount; receipt? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `forwardFog` | 否 | `'height-vertex/1'` |
| `manifestEntry` | 是 | `ManifestEntry` |
| `uvSetCount` | 是 | `number` |
| `receipt` | 否 | `MaterialProgramAbi` |

### ShaderProgramCompiler

- **类型**: `interface`
- **签名**: `interface ShaderProgramCompiler { profile; compile; compileAsync?; prepareMaterial? }`
- **说明**: Initialized portable compiler.

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `ShaderCompilerProfile` |
| `compile` | 是 | `(template: ShaderProgramTemplate, defines: Readonly<Record<string, boolean>>) => Result<ShaderProgramCompilation, ShaderError>` |
| `compileAsync` | 否 | `(template: ShaderProgramTemplate, defines: Readonly<Record<string, boolean>>) => Promise<Result<ShaderProgramCompilation, ShaderError>>` |
| `prepareMaterial` | 否 | `(template: MaterialShaderTemplate) => Result<PreparedMaterialShaderTemplate, ShaderError>` |

### ShaderProgramOptions

- **类型**: `interface`
- **签名**: `interface ShaderProgramOptions { computeEntry?; renderEntries?; defines?; generatedParameters?; surfaceModel?; surfaceModule?; dynamicOffsets? }`
- **说明**: Serializable compiler inputs.

| 成员 | 必填 | 类型 |
|---|---|---|
| `computeEntry` | 否 | `string` |
| `renderEntries` | 否 | `{ readonly vertex: string; readonly fragment?: string; readonly colorFormats?: readonly GPUTextureF…` |
| `defines` | 否 | `Readonly<Record<string, boolean>>` |
| `generatedParameters` | 否 | `string` |
| `surfaceModel` | 否 | `MaterialSurfaceModel` |
| `surfaceModule` | 否 | `string` |
| `dynamicOffsets` | 否 | `readonly { readonly group: number; readonly binding: number }[]` |

### ShaderProgramTemplate

- **类型**: `interface`
- **签名**: `interface ShaderProgramTemplate { schemaVersion; compilerProfile; source; imports; options?; axes; engine? }`
- **说明**: The wire input is source, never a pre-expanded variant or a GPU object.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'shader-program-template/1'` |
| `compilerProfile` | 是 | `ShaderCompilerProfile` |
| `source` | 是 | `string` |
| `imports` | 是 | `Readonly<Record<string, string>>` |
| `options` | 否 | `ShaderProgramOptions` |
| `axes` | 是 | `readonly string[]` |
| `engine` | 否 | `{ readonly identifier?: string; readonly paramSchema: readonly ParamSchemaEntry[]; readonly pointSh…` |

### ShaderRegistry

- **类型**: `class`
- **签名**: `class ShaderRegistry { forkForDevice(), shaderTemplateSources(), #fetchManifestText(), #initializeProgramCompiler(), initializeMaterialTemplateCompiler(), prepareMaterialTemplate(), prepareMaterialTemplateFromInitializedCompiler(), #admitTemplateManifest() }`

### ShaderRegistryDevice

- **类型**: `interface`
- **签名**: `interface ShaderRegistryDevice { createShaderModule }`
- **说明**: Device dependency-injection interface — ShaderRegistry does not directly depend on `@forgeax/engine-rhi-webgpu` (physical isolation); the caller (engine or tests) supplies a device-like object that im

| 成员 | 必填 | 类型 |
|---|---|---|
| `createShaderModule` | 是 | `(desc: { readonly code: string; readonly label?: string \| undefined; }) => Result<ShaderModule, RhiError>` |

### ShaderRegistryOptions

- **类型**: `interface`
- **签名**: `interface ShaderRegistryOptions { device?; programCompiler?; prepareProgramCompiler?; manifestUrl; readText? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `device` | 否 | `ShaderRegistryDevice` |
| `programCompiler` | 否 | `ShaderProgramCompiler` |
| `prepareProgramCompiler` | 否 | `() => Promise<ShaderResult<ShaderProgramCompiler, ShaderError>>` |
| `manifestUrl` | 是 | `string \| undefined` |
| `readText` | 否 | `(url: string) => Promise<string>` |

### shaderSourceDigestInput

- **类型**: `function`
- **签名**: `(fragmentDigests: readonly Uint8Array[]) => Uint8Array<ArrayBuffer>`
- **说明**: A source identity commits to ordered, individually verified UTF-8 fragments.

### ShaderTemplateLibrary

- **类型**: `interface`
- **签名**: `interface ShaderTemplateLibrary { schemaVersion; compilerProfile; sources; programs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'shader-template-library/1'` |
| `compilerProfile` | 是 | `ShaderCompilerProfile` |
| `sources` | 是 | `Readonly<Record<string, string>>` |
| `programs` | 是 | `Readonly< Record< string, { readonly source: string; readonly imports: Readonly<Record<string, stri…` |

### ShaderTemplateManifest

- **类型**: `interface`
- **签名**: `interface ShaderTemplateManifest { schemaVersion; library; preparedPrograms?; entries; materialShaders }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof SHADER_TEMPLATE_MANIFEST_VERSION` |
| `library` | 是 | `ShaderTemplateLibrary` |
| `preparedPrograms` | 否 | `readonly PreparedTemplateProgram[]` |
| `entries` | 是 | `readonly { readonly hash: string; readonly role?: ShaderBuiltinRole; readonly identifier: string; r…` |
| `materialShaders` | 是 | `readonly { readonly identifier: string; readonly sourcePath: string; readonly paramSchema?: string;…` |

### shaderTemplateVariantEntry

- **类型**: `function`
- **签名**: `(entry: ManifestEntry, variant: MaterialShaderManifestVariant) => ManifestEntry | undefined`
- **说明**: Preserve the selected source/reflection owner without reading the primary program.

### SINGLE_LAYER_MEDIUM_MSAA_PAIRED_COLOR_WGSL

- **类型**: `const`
- **签名**: `"\n\nstruct FullscreenOutput {\n @builtin(position) position : vec4<f32>,\n}\n\n@group(1) @binding(0) var sourceColor : texture_multisampled_2d<f32>;\n@group(1) @binding(1) var sourceSampler : sample…`
- **说明**: Resolve the color of the nearest hardware-depth sample.

### SINGLE_LAYER_MEDIUM_MSAA_PAIRED_WGSL

- **类型**: `const`
- **签名**: `"\n\nstruct FullscreenOutput {\n @builtin(position) position : vec4<f32>,\n}\n\n@group(1) @binding(0) var sourceColor : texture_multisampled_2d<f32>;\n@group(1) @binding(1) var sourceSampler : sample…`
- **说明**: One depth scan publishes both outputs from the same MSAA sample.

### SINGLE_LAYER_MEDIUM_MSAA_RAW_DEPTH_WGSL

- **类型**: `const`
- **签名**: `"\n\nstruct FullscreenOutput {\n @builtin(position) position : vec4<f32>,\n}\n\n@group(1) @binding(0) var sourceColor : texture_multisampled_2d<f32>;\n@group(1) @binding(1) var sourceSampler : sample…`
- **说明**: Resolve the nearest hardware depth.

### SINGLE_LAYER_MEDIUM_RAW_DEPTH_WGSL

- **类型**: `const`
- **签名**: `"\nstruct FullscreenOutput {\n @builtin(position) position : vec4<f32>,\n}\n\n@group(1) @binding(0) var sourceColor : texture_2d<f32>;\n@group(1) @binding(1) var sourceSampler : sampler;\n@group(1) @…`
- **说明**: Renderer-owned raw-depth copy used by the single-layer medium producer.

### SKY_SH_WGSL

- **类型**: `const`
- **签名**: `string`

### SMAA_BLEND_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_SHADER_MODULES

- **类型**: `const`
- **签名**: `Readonly<{ readonly trace: "forgeax_ssr::trace"; }>`
- **说明**: Stable build-time module ids for the M1 spatial SSR artifact set.

### STANDARD_DERIVED_LAYOUT_PROJECTIONS

- **类型**: `const`
- **签名**: `readonly [{ readonly mode: "shared-transmission"; readonly resource: "transmissionTexture"; readonly sampler: "transmissionSampler"; readonly host: "metallicTexture"; }, { readonly mode: "shared-tran…`
- **说明**: Standard derived layout projections.

### STANDARD_DIRECT_DFG_LUT_BINDING

- **类型**: `const`
- **签名**: `number`
- **说明**: The optional engine-owned DFG texture follows every reserved physical map pair.

### STANDARD_OBJECT_SPACE_NORMAL_BIT

- **类型**: `const`
- **签名**: `number`

### STANDARD_ORM_REUSE_BIT

- **类型**: `const`
- **签名**: `number`

### STANDARD_ORM_REUSE_OVERRIDE

- **类型**: `const`
- **签名**: `"64004"`
- **说明**: Fragment-only selector for shared ORM.

### STANDARD_OUTPUT_V2_PARAMS_LAYOUT

- **类型**: `const`
- **签名**: `{ readonly byteSize: 160; readonly exposureToneOffset: 0; readonly whiteBalanceOffset: 16; readonly fringeLutOffset: 64; readonly bloomOffset: 80; readonly vignetteOffset: 96; readonly vignetteColorO…`
- **说明**: Native Grade/Final uniforms; independent of the published 32-byte V1 tone ABI.

### STANDARD_PARALLAX_DISPLACEMENT_BIT

- **类型**: `const`
- **签名**: `number`
- **说明**: `displacementMode` parallax: the height map offsets fragment UVs instead of vertices.

### STANDARD_PARALLAX_HEIGHT_DEFINE

- **类型**: `const`
- **签名**: `"PARALLAX_HEIGHT_FRAGMENT_AVAILABLE"`
- **说明**: Compile define of an available fragment height binding; shared transmission withdraws it.

### STANDARD_PARALLAX_HEIGHT_PAIR

- **类型**: `const`
- **签名**: `{ readonly mode: "parallax"; readonly resource: "displacementTexture"; readonly host: "metallicTexture"; }`
- **说明**: The derived fragment height binding of `displacementMode: 'parallax'`.

### STANDARD_PBR_ALPHA_CUTOFF_DEFAULT

- **类型**: `const`
- **签名**: `0`

### STANDARD_PBR_ARTIFACT_RECEIPT

- **类型**: `const`
- **签名**: `MaterialProgramAbi`
- **说明**: The single producer receipt shared by direct and scene-index Standard PBR.

### STANDARD_PBR_SKIN_ARTIFACT_RECEIPT

- **类型**: `const`
- **签名**: `MaterialProgramAbi`
- **说明**: Skinned Standard PBR keeps the material receipt identity and adds palette ABI.

### STANDARD_PHYSICAL_BINDING_START

- **类型**: `const`
- **签名**: `48`
- **说明**: Physical maps follow the fixed scene-material (46) and global-prefilter (47) slots.

### STANDARD_PHYSICAL_TEXTURE_FIELDS

- **类型**: `const`
- **签名**: `readonly ["clearcoatTexture", "clearcoatRoughnessTexture", "clearcoatNormalTexture", "anisotropyTexture", "sheenColorTexture", "sheenRoughnessTexture", "iridescenceTexture", "iridescenceThicknessText…`
- **说明**: Physical texture slots are part of the Standard root vocabulary, not a renderer or compiler inventory.

### STANDARD_PIPELINE_PARAM_SCHEMA

- **类型**: `const`
- **签名**: `readonly ParamSchemaEntry[]`
- **说明**: Canonical boot-time user region for the shared Standard material BGL.

### STANDARD_PLANAR_REFLECTION_TEXTURE_BINDING

- **类型**: `const`
- **签名**: `36`
- **说明**: The optional PlanarReflection target and its projection uniform follow the DFG texture.

### STANDARD_PLANAR_REFLECTION_UNIFORM_BINDING

- **类型**: `const`
- **签名**: `37`

### STANDARD_SAMPLE_REUSE

- **类型**: `const`
- **签名**: `readonly [...({ shift: number; width: number; target: "metallicTexture"; sources: readonly ["metallicRoughnessTexture"]; } | { shift: number; width: number; target: "roughnessTexture"; sources: reado…`
- **说明**: The CPU value carries one extra bit, split into an independent fragment override.

### STANDARD_SHADOW_RECEPTION_OVERRIDE

- **类型**: `const`
- **签名**: `"64002"`
- **说明**: View-level shadow reception.

### STANDARD_SHARED_TRANSMISSION_DEFINE

- **类型**: `const`
- **签名**: `"TRANSMISSION_SHARED_SLOTS"`

### STANDARD_SHARED_TRANSMISSION_SLOTS

- **类型**: `const`
- **签名**: `({ readonly mode: "shared-transmission"; readonly resource: "transmissionTexture"; readonly sampler: "transmissionSampler"; readonly host: "metallicTexture"; } | { readonly mode: "shared-transmission…`

### STANDARD_SURFACE_DISCARD_CLIPPING_AXIS

- **类型**: `const`
- **签名**: `"CLIPPING_PLANES"`
- **说明**: Compile-time axis for camera view clipping planes.

### STANDARD_SURFACE_DISCARD_LOD_AXIS

- **类型**: `const`
- **签名**: `"LOD_DITHER"`
- **说明**: The compile-time source macro axis that keeps LOD-fade and view-clipping discards.

### STANDARD_SURFACE_DISCARD_LOD_COVERAGE

- **类型**: `const`
- **签名**: `1`
- **说明**: The visible item may carry a nonzero dithered LOD crossfade.

### STANDARD_SURFACE_DISCARD_VIEW_CLIPPING

- **类型**: `const`
- **签名**: `2`
- **说明**: The view may carry world-space camera clipping planes.

### STANDARD_SURFACE_DISCARDS_OVERRIDE

- **类型**: `const`
- **签名**: `"64001"`
- **说明**: Pipeline-request key that carries the surface discard facts (bit set below) from the raster class to the shader spec.

### STANDARD_TEXTURE_MASK_OVERRIDE

- **类型**: `const`
- **签名**: `"64000"`
- **说明**: Numeric WGSL override ID, stable across Naga symbol mangling.

### STANDARD_TRIPLANAR_PROJECTION_BIT

- **类型**: `const`
- **签名**: `number`
- **说明**: Projection selectors above the sample-reuse selectors.

### standardCoverageTextureMask

- **类型**: `function`
- **签名**: `(mask: number, projected?: boolean) => number`
- **说明**: Coverage can reuse Base Color, and its only vertex map is displacement.

### standardLeanInputDefines

- **类型**: `function`
- **签名**: `(defines: Readonly<Record<string, boolean>> | undefined, program?: "surface" | "shadow-caster") => Readonly<Record<string, boolean>>`
- **说明**: Define overrides for the lean-input row: the material reads UV0 only and no object basis or object-space position, so the vertex stage neither fetches nor interpolates UV1-7, the flat basis or positio

### standardLeanInputMaskCompatible

- **类型**: `function`
- **签名**: `(mask: number) => boolean`
- **说明**: Whether a Standard override mask (presence + projection selectors) can use the lean-input row: no triplanar / object-space normal projection (they read positionOS and the object basis) and no parallax

### standardMaskHasBit

- **类型**: `function`
- **签名**: `(mask: number, bit: number) => boolean`
- **说明**: Read one mask bit as unsigned.

### standardParallaxSelectable

- **类型**: `function`
- **签名**: `(declares: (name: string) => boolean) => boolean`
- **说明**: A root can march parallax only when it declares the height, its closed mode, the normal map it fades to and the metallic host pair of the derived projection.

### StandardPhysicalTextureField

- **类型**: `type`
- **签名**: `type StandardPhysicalTextureField = (typeof STANDARD_PHYSICAL_TEXTURE_FIELDS)[number]`

### standardPhysicalTextureFields

- **类型**: `function`
- **签名**: `(schema: readonly { readonly name: string; }[]) => readonly StandardPhysicalTextureField[]`

### standardProjectionMask

- **类型**: `function`
- **签名**: `(value: (name: string) => unknown) => number`
- **说明**: Derive projection selectors from effective `triplanarSpace` / `normalMapSpace` / `displacementMode` values.

### standardSampleReuseMask

- **类型**: `function`
- **签名**: `(presenceMask: number, sameSample: (source: string, target: string) => boolean) => number`
- **说明**: Pack sample reuse into unused high bits of the existing pipeline override.

### standardSharedTransmissionConflicts

- **类型**: `function`
- **签名**: `(presenceMask: number) => readonly StandardSharedTransmissionHost[]`
- **说明**: Authored scalar maps that occupy a shared transmission slot for this presence mask.

### standardSharedTransmissionDefines

- **类型**: `function`
- **签名**: `(defines: Readonly<Record<string, boolean>> | undefined) => Readonly<Record<string, boolean>>`
- **说明**: Define overrides for the one variant that selects shared transmission slots: transmission without the projector and extended-lighting lanes, which the renderer only selects below the dedicated sampled

### StandardSharedTransmissionHost

- **类型**: `type`
- **签名**: `type StandardSharedTransmissionHost = (typeof STANDARD_SHARED_TRANSMISSION_SLOTS)[number]['host']`

### standardTextureDefaultMask

- **类型**: `function`
- **签名**: `(parameters: readonly { readonly name: string; readonly default?: unknown; }[]) => number`
- **说明**: An authored default contributes the same bit as an explicitly supplied texture value.

### standardTextureMask

- **类型**: `function`
- **签名**: `(schema: readonly ParamSchemaEntry[]) => number`
- **说明**: Presence follows the authored contract, never asynchronous GPU residency.

### standardTextureValueMask

- **类型**: `function`
- **签名**: `(values: Readonly<Record<string, unknown>>, defaults: number) => number`
- **说明**: Standard texture presence follows defined author values and declaration defaults.

### standardVertexTextureMask

- **类型**: `function`
- **签名**: `(mask: number) => number`
- **说明**: Standard raster vertices only sample the authored displacement map.

### supportedVariantDefines

- **类型**: `function`
- **签名**: `(axes: readonly string[], constraints?: Defines) => Generator<Record<string, boolean>, void, void>`
- **说明**: Visit legal selections in true-first publication order without visiting rejected subtrees.

### TAA_SCENE_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`

### TEXTURE_GENERATOR_VERTEX_ENTRY

- **类型**: `const`
- **签名**: `"vs_generator"`
- **说明**: Vertex ABI shared by build-time generator cooking and native raster consumption.

### TEXTURE_GENERATOR_VERTEX_SOURCE

- **类型**: `const`
- **签名**: `"\nstruct ForgeaxGeneratorVertex { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_generator(@builtin(vertex_index) i: u32) -> ForgeaxGeneratorVertex {\n let p = …`

### TEXTURE_GENERATOR_VOLUME_GROUP

- **类型**: `const`
- **签名**: `4`
- **说明**: Four R8 texels per invocation, packed for a portable buffer-to-volume copy.

### TEXTURE_GENERATOR_VOLUME_SOURCE

- **类型**: `const`
- **签名**: `"\n@group(0) @binding(0) var<storage, read_write> generatorVolume: array<u32>;\n@group(0) @binding(1) var<uniform> generatorExtent: vec4<u32>;\n\n@compute @workgroup_size(4, 4, 4)\nfn cs_generator_vo…`

### TONEMAP_LUMINANCE_EPSILON

- **类型**: `const`
- **签名**: `0.00001`
- **说明**: Shared luminance epsilon floor for the extended Reinhard tone-map (feat-20260519-tonemap-reinhard-mvp / D-O3).

### TONEMAP_PARAMS_LAYOUT

- **类型**: `const`
- **签名**: `{ readonly byteSize: 32; readonly exposureOffset: 0; readonly whitePointOffset: 4; readonly modeOffset: 8; readonly ditherOffset: 12; readonly outputGamutOffset: 16; readonly outputWidthOffset: 24; r…`
- **说明**: Byte layout of the built-in `TonemapParams` uniform (tonemap.wgsl).

### TONEMAP_SHADER_MODE

- **类型**: `const`
- **签名**: `{ readonly none: 0; readonly reinhardExtended: 1; readonly linear: 2; readonly cineon: 3; readonly acesFilmic: 4; readonly agx: 5; readonly neutral: 6; readonly reinhard: 7; readonly ueFilmic: 8; }`
- **说明**: Numeric mode IDs consumed by the built-in tonemap WGSL module.

### TSR_ANALYZE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_ANALYZE_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_CLAMP_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_CLAMP_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_DILATE_FRAGMENT_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_DILATE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_DILATE_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_DILATE_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_FLICKER_LUMA_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_FLICKER_LUMA_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MEASURE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MEASURE_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MOIRE_CLAMP_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MOIRE_CLAMP_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MOIRE_HISTORY_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MOIRE_HISTORY_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MOIRE_MEASURE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MOIRE_MEASURE_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MOIRE_UPDATE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MOIRE_UPDATE_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_MOIRE_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_OPAQUE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_OPAQUE_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RECONSTRUCT_FRAGMENT_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RECONSTRUCT_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RECONSTRUCT_HALF_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RECONSTRUCT_HALF_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RECONSTRUCT_LEAN_HALF_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RECONSTRUCT_LEAN_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RECONSTRUCT_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RECONSTRUCT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_REJECT_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_REJECT_FUSED_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_REJECT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RESOLVE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RESOLVE_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RESURRECT_CLAMP_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RESURRECT_CLAMP_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RESURRECT_GUIDE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RESURRECT_GUIDE_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RESURRECT_MEASURE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_RESURRECT_MEASURE_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_SPATIAL_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### TSR_SPATIAL_WGSL

- **类型**: `const`
- **签名**: `string`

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

### violatedVariantPermutationRules

- **类型**: `function`
- **签名**: `(defines: Readonly<Record<string, boolean>> | undefined, rules?: readonly VariantPermutationRule[]) => VariantPermutationRule[]`
- **说明**: The rules a define set violates; empty means the row is published.

### withSupportedLeanInputs

- **类型**: `function`
- **签名**: `{ (key: string): string; (key: string | undefined): string | undefined; }`
- **说明**: A pass-level flip (coverage, LOD cross-fade) can move a lean-input key off the published rows; it then selects the general inputs of the same row.
