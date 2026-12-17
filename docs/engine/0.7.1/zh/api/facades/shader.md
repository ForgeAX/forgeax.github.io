# @forgeax/engine/shader

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 471 个导出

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

### ALPHA_HASH_WGSL

- **类型**: `const`
- **签名**: `string`

### APPROXIMATE_DIRECT_DFG_WGSL

- **类型**: `const`
- **签名**: `string`

### ATMOSPHERE_BACKGROUND_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority physical sky background shader (`atmosphere-background.wgsl`) with 4x MSAA depth guard.

### ATMOSPHERE_BACKGROUND_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority physical sky background shader (`atmosphere-background.wgsl`) with 1x depth guard.

### ATMOSPHERE_COMPOSE_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority aerial perspective + height fog compose shader (`atmosphere-compose.wgsl`, 4x MSAA depth).

### ATMOSPHERE_COMPOSE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority aerial perspective + height fog compose shader (`atmosphere-compose.wgsl`, 1x depth).

### ATMOSPHERE_CUBEMAP_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority 6-face sky IBL cubemap capture shader (`atmosphere-cubemap.wgsl`).

### ATMOSPHERE_LUTS_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority compute LUT shaders (`atmosphere-luts.wgsl`).

### ATMOSPHERE_LUTS_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority fragment LUT + WebGL2 packed-table shaders (`atmosphere-luts-fragment.wgsl`).

### AUTO_EXPOSURE_COMMON_WGSL

- **类型**: `const`
- **签名**: `string`

### AUTO_EXPOSURE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### AUTO_EXPOSURE_METER_WGSL

- **类型**: `const`
- **签名**: `string`

### BARREL_DISTORTION_WGSL

- **类型**: `const`
- **签名**: `"\nstruct BarrelDistortionParams {\n strength : f32,\n centerX : f32,\n centerY : f32,\n radiusSquared : f32,\n};\n\nfn barrel_distortion_display_to_scene_uv(\n inputUv : vec2<f32>,\n params : Barrel…`
- **说明**: Authoritative fullscreen barrel distortion WGSL pass (group 1 bindings 0..2).

### BARREL_DISTORTION_WGSL_COORDINATE

- **类型**: `const`
- **签名**: `"\nstruct BarrelDistortionParams {\n strength : f32,\n centerX : f32,\n centerY : f32,\n radiusSquared : f32,\n};\n\nfn barrel_distortion_display_to_scene_uv(\n inputUv : vec2<f32>,\n params : Barrel…`
- **说明**: Authoritative display-to-scene barrel distortion coordinate function shared between the GPU post-process pass and f32 device precision probes.

### BLOOM_COMPOSITE_WGSL

- **类型**: `const`
- **签名**: `string`

### BLOOM_DOWNSAMPLE_4_WGSL

- **类型**: `const`
- **签名**: `string`

### BLOOM_FILTER_WGSL

- **类型**: `const`
- **签名**: `string`

### BLOOM_HORIZONTAL_WGSL

- **类型**: `const`
- **签名**: `string`

### BLOOM_PREFILTER_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Sources embedded by the Shader build and consumed directly by runtime pipelines.

### BLOOM_VERTICAL_WGSL

- **类型**: `const`
- **签名**: `string`

### BRDF_SUN_DISC_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority UE 5.8.1 `SphereMaxNoH` / `sunDiscSpecularTerms` directional disc specular from `brdf.wgsl`.

### buildBloomDownsampleWgsl

- **类型**: `function`
- **签名**: `(levelCount: number) => string`
- **说明**: Single-dispatch compute box-reduction pyramid for standard compute bloom (`reduce_bloom`).

### buildStandardOutputKernelWgsl

- **类型**: `function`
- **签名**: `(_options?: StandardOutputKernelOptions) => string`
- **说明**: Backward-compatible alias backed by the single-authority `standard-output-v2.wgsl` module.

### buildStandardOutputV2KernelWgsl

- **类型**: `function`
- **签名**: `(_options?: StandardOutputV2KernelOptions) => string`
- **说明**: Returns the single-authority `standard-output-v2.wgsl` module source.

### buildSurfaceV1PreambleWgsl

- **类型**: `function`
- **签名**: `(switches?: SurfaceV1PreambleSwitches) => string`
- **说明**: Builds the complete `surface_v1.wgsl` preamble (`SurfaceInput`, `SurfaceData`, `SurfaceVertexInput`, `SurfaceLighting`, helpers) for active shading switches.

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

### CAPSULE_SHADOW_WGSL

- **类型**: `const`
- **签名**: `string`

### CLIPPING_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority 6-plane view & local material clipping helpers derived from `clipping.wgsl`.

### CLOUD_COMPOSE_WGSL

- **类型**: `const`
- **签名**: `string`

### CLOUD_GEOMETRY_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Shared volumetric cloud planetary shell, multi-scattering phase/octaves, Beer integral, and shadow segment math.

### CLOUD_KERNEL_PRELUDE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Cloud shell geometry, lighting, Beer shadow map, trace, reconstruction and upsample kernels composed in dependency order.

### CLOUD_KERNEL_REFERENCE_MEDIUM_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: The cooked reference medium: layout, mask, height profile and body noise textures.

### CLOUD_KERNEL_TRACE_WGSL

- **类型**: `const`
- **签名**: `string`

### CLOUD_LIGHTING_MATH_WGSL

- **类型**: `const`
- **签名**: `string`

### CLOUD_ONE_MINUS_BEER_WGSL

- **类型**: `const`
- **签名**: `string`

### CLOUD_RECONSTRUCT_WGSL

- **类型**: `const`
- **签名**: `string`

### CLOUD_SHADOW_FILTER_WGSL

- **类型**: `const`
- **签名**: `string`

### CLOUD_SHADOW_SEGMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### CLOUD_SHADOW_WGSL

- **类型**: `const`
- **签名**: `string`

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

### createNeutralStandardOutputCandidateBytes

- **类型**: `function`
- **签名**: `() => Uint8Array`
- **说明**: Create a 16-byte neutral `StandardOutputCandidate` UBO payload for static binding when AE is off.

### createStandardPbrArtifactReceipt

- **类型**: `function`
- **签名**: `(skinned?: boolean, vertexColorAvailable?: boolean) => MaterialProgramAbi & { readonly sceneIndexEntry: string; }`
- **说明**: Builds the fixed-layout Engine Standard PBR shader receipt.

### DECAL_APPLY_DEFERRED_COMPACT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority Compact Deferred (`standard-gbuffer/4`, `r32uint` `gbuffer-a`) DBuffer decal apply WGSL.

### DECAL_APPLY_DEFERRED_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority Deferred G-Buffer DBuffer decal apply WGSL composed from `decal-apply.wgsl`.

### DECAL_APPLY_HDR_FORWARD_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority Forward/Float-GBuffer HDR DBuffer decal apply WGSL composed from `decal-apply-hdr.wgsl`.

### DECAL_APPLY_HDR_GBUFFER_WGSL

- **类型**: `const`
- **签名**: `string`

### DECAL_PROJECT_DEPTH_WGSL

- **类型**: `const`
- **签名**: `string`

### DECAL_PROJECT_WGSL

- **类型**: `const`
- **签名**: `string`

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

### DEPTH_OF_FIELD_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### DEPTH_OF_FIELD_TILES_WGSL

- **类型**: `const`
- **签名**: `string`

### DEPTH_OF_FIELD_WGSL

- **类型**: `const`
- **签名**: `string`

### DEPTH_PYRAMID_REDUCE_BATCH_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Compute 3-level batched padded HZB reduce (`depth_pyramid_reduce_furthest_batch`).

### DEPTH_PYRAMID_REDUCE_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Compute HZB depth pyramid reduce (`depth_pyramid_reduce`, `depth_pyramid_reduce_furthest`).

### DEPTH_PYRAMID_REDUCE_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Portable WebGL2 / fragment HZB reduce (`depth_pyramid_fullscreen`, `depth_pyramid_reduce_furthest_fragment`).

### DEPTH_PYRAMID_SEED_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Compute HZB depth pyramid seed (`depth_pyramid_seed`, `depth_pyramid_seed_furthest`).

### DEPTH_PYRAMID_SEED_FRAGMENT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Portable WebGL2 / fragment HZB seed (`depth_pyramid_fullscreen`, `depth_pyramid_seed_furthest_fragment`, `depth_pyramid_seed_furthest_padded_fragment`).

### DEPTH_PYRAMID_SEED_MSAA_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Multisampled compute HZB seed (`depth_pyramid_seed_furthest_multisampled`, `depth_pyramid_seed_furthest_resolve_msaa`).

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

### DIRECTIONAL_SHADOW_CASTER_BIAS_WGSL

- **类型**: `const`
- **签名**: `string`

### distanceOutlineFloodEntryPoint

- **类型**: `function`
- **签名**: `(step: number) => string`

### EDITOR_ASSISTANCE_COPY_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority Editor Assistance overlay copy and triangle WGSL passes.

### EDITOR_ASSISTANCE_TRI_ALWAYS_WGSL

- **类型**: `const`
- **签名**: `string`

### EDITOR_ASSISTANCE_TRI_OCCLUDED_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### EDITOR_ASSISTANCE_TRI_OCCLUDED_WGSL

- **类型**: `const`
- **签名**: `string`

### ENGINE_MATERIAL_MODULES

- **类型**: `const`
- **签名**: `readonly ["forgeax::default-standard-pbr", "forgeax::standard-terrain", "forgeax::standard-terrain-ids", "forgeax::standard-terrain-detail", "forgeax::standard-terrain-detail-shadow", "forgeax::stand…`
- **说明**: Material modules whose shader source and parameter contract are owned by the Engine.

### ENVIRONMENT_MULTI_SCATTERING_WGSL

- **类型**: `const`
- **签名**: `string`

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### EVAL_DISTANCE_ATTENUATION_WGSL

- **类型**: `const`
- **签名**: `string`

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

### EYE_SHADING_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority cornea reflection + iris caustic eye shading model from `brdf.wgsl`.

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

### GPU_DRIVEN_OCCLUSION_CULL_WGSL

- **类型**: `const`
- **签名**: `string`

### GTAO_SLICE_INTEGRAL_WGSL

- **类型**: `const`
- **签名**: `string`

### HAIR_SHADING_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority UE Marschner R/TT/TRT hair fiber scattering from `brdf.wgsl`.

### hashLtcTable

- **类型**: `function`
- **签名**: `(table: Uint16Array) => string`

### HDRP_AO_MODULATE_WGSL

- **类型**: `const`
- **签名**: `"\n\nstruct FullscreenOutput {\n @builtin(position) position : vec4<f32>,\n @location(0) uv : vec2<f32>,\n};\n\nfn fullscreen_triangle(vertex_index : u32) -> FullscreenOutput {\n var x : f32 = -1.0;\…`
- **说明**: Forward HDRP AO modulate pass (`vs_ssao`, `fs_ao_modulate`) for forward scenes without `forwardScreenShadow` (when `forwardScreenShadow` is active, AO is packed into channel A per `#5353`).

### HDRP_SCREEN_GTAO_DEPTH_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HDRP Screen GTAO depth-only compute calculation (`cs_gtao_depth`).

### HDRP_SCREEN_GTAO_DEPTH_RASTER_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HDRP Screen GTAO depth-only raw calculation (`vs_ssao`, `fs_gtao_depth`), consuming `hdr_depth` and shared HZB `ssaoFurthestDepth` (no GBuffer normals).

### HDRP_SCREEN_GTAO_NORMAL_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HDRP Screen GTAO compute calculation (`cs_gtao_normal`).

### HDRP_SCREEN_GTAO_NORMAL_RASTER_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HDRP Screen GTAO raw calculation (`vs_ssao`, `fs_gtao_normal`, `cs_gtao_normal`), consuming GBuffer `gbuffer_normal` (`rg32uint`), `hdr_depth`, and shared HZB `ssaoFurthestDepth`.

### HDRP_SCREEN_GTAO_RESOLVE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: HDRP Screen GTAO 4-tap bilinear min-resolve upsample (`vs_ssao`, `fs_gtao_resolve`).

### HDRP_SCREEN_GTAO_SPATIAL_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: HDRP Screen GTAO spatial bilateral filter (`vs_ssao`, `fs_gtao_spatial`).

### HDRP_SCREEN_GTAO_TEMPORAL_SCENE_DATA_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: HDRP Screen GTAO temporal filter with GBuffer scene-data temporal velocity (`vs_ssao`, `fs_gtao_temporal_scene_data`).

### HDRP_SCREEN_GTAO_TEMPORAL_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: HDRP Screen GTAO temporal filter with packed `r32uint` velocity (`vs_ssao`, `fs_gtao_temporal_velocity`).

### HDRP_SCREEN_GTAO_TEMPORAL_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: HDRP Screen GTAO temporal filter with camera-only motion (`vs_ssao`, `fs_gtao_temporal`).

### HDRP_SCREEN_SSAO_COARSE_UPSAMPLE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HDRP Screen SSAO coarse with quarter-res upsample (`vs_ssao`, `fs_ssao_coarse_upsample`).

### HDRP_SCREEN_SSAO_COARSE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HDRP Screen SSAO coarse (`vs_ssao`, `fs_ssao_coarse`).

### HDRP_SCREEN_SSAO_FULL_NORMAL_UPSAMPLE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HDRP Screen SSAO full-normal with coarse upsample (`vs_ssao`, `fs_ssao_full_normal_upsample`).

### HDRP_SCREEN_SSAO_FULL_NORMAL_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HDRP Screen SSAO full-normal (`vs_ssao`, `fs_ssao_full_normal`), consuming GBuffer `gbuffer_normal` (`rg32uint`), `hdr_depth`, and shared HZB `ssaoFurthestDepth`.

### HDRP_SCREEN_SSAO_SETUP_COARSE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HDRP Screen SSAO quarter-res coarse setup (`vs_ssao`, `fs_ssao_setup_coarse`).

### HDRP_SCREEN_SSAO_SETUP_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HDRP Screen SSAO half-res setup (`vs_ssao`, `fs_ssao_setup`).

### HDRP_SSAO_DEPTH_BLUR_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Multisampled depth variant of `HDRP_SSAO_DEPTH_BLUR_WGSL`.

### HDRP_SSAO_DEPTH_BLUR_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Forward HDRP 5x5 depth-plane bilateral blur (`vs_ssao`, `fs_ssao_blur_depth`) -> `r8unorm`.

### HDRP_SSAO_DEPTH_CALC_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Multisampled depth variant of `HDRP_SSAO_DEPTH_CALC_WGSL` (4x MSAA forward depth).

### HDRP_SSAO_DEPTH_CALC_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Forward HDRP depth-only AO calc (`vs_ssao`, `fs_ssao_calc_depth`), outputting `rgba8unorm` (R = visibility, GB = encoded world normal, A = 1.0) per `#3498` and preserving `#5763` half-texel-center dep

### HZB_OCCLUSION_DOWNSAMPLE_WGSL

- **类型**: `const`
- **签名**: `string`

### HZB_OCCLUSION_MIP0_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative Reverse-Z HZB occlusion pyramid + two-phase GPU compute culling shaders.

### IBL_BOX_PROJECT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority reflection probe box projection helper from `ibl-sampling.wgsl`.

### IBL_PREFILTER_PMREM_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Standalone single-authority GPU PMREM prefilter shader composed from `ibl-prefilter.wgsl`.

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

### KERNEL_SSR_VIEW_UBO_BYTES

- **类型**: `const`
- **签名**: `352`
- **说明**: Compact View UBO matching the exact field names read by `ssr-ray.wgsl`, `ssr-trace.wgsl`, `ssr-temporal.wgsl`, `ssr-compose.wgsl`, and `ssr-forward.wgsl`.

### LIGHT_FUNCTION_ATLAS_BAKE_WGSL

- **类型**: `const`
- **签名**: `string`

### LIGHT_FUNCTION_ATLAS_DEBUG_PIP_WGSL

- **类型**: `const`
- **签名**: `string`

### LIGHT_FUNCTION_PROJECTION_WGSL

- **类型**: `const`
- **签名**: `string`

### LIGHT_FUNCTION_V1_WGSL

- **类型**: `const`
- **签名**: `string`

### LIGHT_MODIFIER_PROJECTION_WGSL

- **类型**: `const`
- **签名**: `string`

### LIGHT_SHAFTS_BLUR_WGSL

- **类型**: `const`
- **签名**: `string`

### LIGHT_SHAFTS_COMPOSITE_WGSL

- **类型**: `const`
- **签名**: `string`

### LIGHT_SHAFTS_MASK_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### LIGHT_SHAFTS_MASK_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative 4-pass screen-space directional-light Light Shafts WGSL (`light-shafts.wgsl`).

### LIGHT_TEXTURE_RESAMPLE_COMPUTE_IDENTIFIER

- **类型**: `const`
- **签名**: `"forgeax::engine-light-texture-resample-compute"`
- **说明**: Stable manifest identifiers for the independently published resampling programs.

### LIGHT_TEXTURE_RESAMPLE_FRAGMENT_IDENTIFIER

- **类型**: `const`
- **签名**: `"forgeax::engine-light-texture-resample-fragment"`

### LIGHT_TEXTURE_RESAMPLE_RASTER_WGSL

- **类型**: `const`
- **签名**: `string`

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
- **说明**: v2 material parameter type whitelist — 17 ordered literal tuple.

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
- **签名**: `interface MaterialShaderProgram { forwardFog?; entryPoints?; source; sourceReference; vertexInputs; hasFragmentStage; hasTemporalEntries; usesStorageBuffer, … (+8) }`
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

### MORPH_GEOMETRY_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative GPU compute morph-target vertex deformation kernel (`morphPositions`).

### MOTION_BLUR_COMPUTE_SCENE_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative compute Motion Blur consuming packed R32Uint scene velocity + depth + View UBO.

### MOTION_BLUR_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative tile-summarized compute Motion Blur WGSL (two entry points: tile_summary, reconstruct).

### MOTION_BLUR_SCENE_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`

### OIT_ACCUM_KERNEL_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative RenderKernel WBOIT accumulation WGSL (`vs_main`, `fs_oit`).

### OIT_COMMON_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Canonical McGuire-Bavoil eq.(9) constants, `OitOutput`, and `oitDepthWeight` extracted directly from `packages/shader/src/oit.wgsl` (single WGSL authority).

### OIT_COMPOSITE_KERNEL_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative RenderKernel WBOIT in-place composite WGSL (`vs_oit_composite`, `fs_oit_composite`).

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### OUTLINE_CLASSIFY_MSAA_WGSL

- **类型**: `const`
- **签名**: `"\nstruct Output { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_main(@builtin(vertex_index) i: u32) -> Output {\n let p = vec2<f32>(f32((i << 1u) & 2u), f32(i …`

### OUTLINE_CLASSIFY_WGSL

- **类型**: `const`
- **签名**: `"\nstruct Output { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_main(@builtin(vertex_index) i: u32) -> Output {\n let p = vec2<f32>(f32((i << 1u) & 2u), f32(i …`

### OUTLINE_COMPOSITE_PREMULTIPLIED_WGSL

- **类型**: `const`
- **签名**: `string`

### OUTLINE_COMPOSITE_WGSL

- **类型**: `const`
- **签名**: `string`

### OUTLINE_DEPTH_COPY_MSAA_WGSL

- **类型**: `const`
- **签名**: `"\nstruct Output { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_main(@builtin(vertex_index) i: u32) -> Output {\n let p = vec2<f32>(f32((i << 1u) & 2u), f32(i …`

### OUTLINE_DEPTH_COPY_WGSL

- **类型**: `const`
- **签名**: `"\nstruct Output { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_main(@builtin(vertex_index) i: u32) -> Output {\n let p = vec2<f32>(f32((i << 1u) & 2u), f32(i …`

### OUTLINE_DISTANCE_COMPOSITE_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### OUTLINE_DISTANCE_COMPOSITE_WGSL

- **类型**: `const`
- **签名**: `string`

### OUTLINE_DISTANCE_FLOOD_WGSL

- **类型**: `const`
- **签名**: `string`

### OUTLINE_DISTANCE_SEED_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### OUTLINE_DISTANCE_SEED_WGSL

- **类型**: `const`
- **签名**: `string`

### OUTLINE_HORIZONTAL_WGSL

- **类型**: `const`
- **签名**: `"\nstruct Output { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_main(@builtin(vertex_index) i: u32) -> Output {\n let p = vec2<f32>(f32((i << 1u) & 2u), f32(i …`

### OUTLINE_SELECTION_WGSL

- **类型**: `const`
- **签名**: `"\nstruct SelectionUniforms {\n viewProj: mat4x4<f32>,\n model: mat4x4<f32>,\n colorCutoff: vec4<f32>,\n};\n\n@group(0) @binding(0) var<uniform> u: SelectionUniforms;\n@group(0) @binding(1) var baseC…`

### packStandardOutputCandidate

- **类型**: `function`
- **签名**: `(out: Float32Array, exposureMultiplier: number, ev100: number, avgLuminance: number, valid: boolean) => void`
- **说明**: Pack the 16-byte `@group(0)

### ParamSchemaEntry

- **类型**: `type`
- **签名**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`

### PARTICLE_MESH_SURFACE_PARAM_SCHEMA

- **类型**: `const`
- **签名**: `readonly ParamSchemaEntry[]`

### PHYSICAL_ANISOTROPY_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority dual-basis anisotropic GGX & bent reflection normal helpers from `material/physical/anisotropy.wgsl`.

### PHYSICAL_CLEARCOAT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority UE 5.8.1 ClearCoatBxDF direct & IBL attenuation helpers from `material/physical/clearcoat.wgsl`.

### PHYSICAL_CLOTH_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority UE `ClothBxDF` inverse-GGX fuzz lobe (`CLOTH_SHADING_MODEL` on) from `material/physical/sheen.wgsl`.

### PHYSICAL_IRIDESCENCE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority thin-film Airy iridescence Fresnel from `material/physical/iridescence.wgsl`.

### PHYSICAL_SHEEN_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority KHR Charlie sheen lobe (`CLOTH_SHADING_MODEL` off) from `material/physical/sheen.wgsl`.

### PIPELINE_WGSL_ASSETS

- **类型**: `const`
- **签名**: `{ readonly 'features__lumen_radiance_cache/001': string; readonly 'features__lumen_radiance_cache/002': string; readonly 'features__lumen_radiance_cache/003': string; readonly 'features__lumen_radian…`
- **说明**: Authoritative externalized `.wgsl` assets formerly inlined inside `render-kernel/src/pipeline/`.

### PipelineGroup2Contract

- **类型**: `type`
- **签名**: `type PipelineGroup2Contract = 'mesh' | 'skin' | 'cluster' | 'skin-cluster'`

### PLANAR_REFLECTION_COMPOSITE_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### PLANAR_REFLECTION_COMPOSITE_PACKED_WGSL

- **类型**: `const`
- **签名**: `string`

### PLANAR_REFLECTION_COMPOSITE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority Planar Reflection composite WGSL composed from `planar-reflection.wgsl` + `planar-reflection-composite.wgsl`.

### PLANAR_REFLECTION_WGSL

- **类型**: `const`
- **签名**: `string`

### PMREM_ARRAY_SAMPLING_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority CubeUV PMREM array sampling helpers from `ibl-pmrem.wgsl`.

### POINTS_LINES_KERNEL_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative standalone kernel WGSL composed directly from points-lines.wgsl + texture-coordinates.wgsl.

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

### PREINTEGRATED_SKIN_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority 297-entry preintegrated skin transfer LUT + subsurface transmission from `brdf.wgsl`.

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

### RENDER_WGSL_ASSETS

- **类型**: `const`
- **签名**: `{ readonly 'assembly__ui_compositor/001': string; readonly 'assembly__viewport_hit_proxy/001': string; readonly 'cloud__kernel_feature/001': string; readonly 'cloud__kernel_feature/002': string; read…`
- **说明**: Authoritative externalized `.wgsl` assets formerly inlined inside `packages/render/src/` (including Water & Cloud).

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

### SCENE_TEMPORAL_WGSL

- **类型**: `const`
- **签名**: `string`

### SCENE_VELOCITY_INSTANCED_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Instanced per-object scene velocity writer reading current & previous per-instance mat4s from slot 1 (WebGPU & WebGL2).

### SCENE_VELOCITY_MASKED_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Alpha-masked scene velocity writer with forward-opaque parity UV cutout discard and single-varying `clipDelta`.

### SCENE_VELOCITY_RECONSTRUCTION_WGSL

- **类型**: `const`
- **签名**: `string`

### SCENE_VELOCITY_SKINNED_UNIFORM_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: WebGL2-compatible skinned scene velocity writer using dual 128-joint uniform palettes (`currJoints` & `prevJoints`, single-varying `clipDelta`).

### SCENE_VELOCITY_SKINNED_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Skinned scene velocity writer using dual storage joint palettes (`currJoints` & `prevJoints`, single-varying `clipDelta`).

### SCENE_VELOCITY_WITH_DEPTH_OVERRIDE

- **类型**: `const`
- **签名**: `"64009"`

### SCENE_VELOCITY_WRITER_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative per-object scene velocity raster writer consuming scene-temporal.wgsl (Reverse-Z, R32Uint, single-varying clipDelta).

### SCREEN_PROBE_CANDIDATE_WGSL

- **类型**: `const`
- **签名**: `string`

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

### selectStandardOutputV2EntryPoint

- **类型**: `function`
- **签名**: `(stage: StandardOutputV2StageSelection) => StandardOutputV2EntryPoint`
- **说明**: Select the authoritative `standard-output-v2.wgsl` fragment entry point for a physical pass.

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
- **签名**: `class ShaderRegistry { forkForDevice(), shaderTemplateSources(), materialTemplateModuleSource(), #fetchManifestText(), #initializeProgramCompiler(), initializeMaterialTemplateCompiler(), prepareMaterialTemplate(), prepareMaterialTemplateFromInitializedCompiler() }`

### ShaderCatalogDevice

- **类型**: `interface`
- **签名**: `interface ShaderRegistryDevice { createShaderModule }`
- **说明**: Device dependency-injection interface — ShaderRegistry does not directly depend on `the WebGPU device owner` (physical isolation); the caller (engine or tests) supplies a device-like object that imple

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
- **说明**: Shader compile-time error-code closed union — 7 members.

### ShaderErrorDetail

- **类型**: `type`
- **签名**: `type ShaderErrorDetail = | ShaderImportNotFoundDetail | ShaderCircularImportDetail | ShaderDefineConflictDetail | ShaderCompileFailedDetail | ShaderInitFailedDetail | ShaderManifestMalformedDetail | …`
- **说明**: Discriminated union of the 6 typed `.detail` variants keyed on `code`.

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
- **签名**: `class ShaderRegistry { forkForDevice(), shaderTemplateSources(), materialTemplateModuleSource(), #fetchManifestText(), #initializeProgramCompiler(), initializeMaterialTemplateCompiler(), prepareMaterialTemplate(), prepareMaterialTemplateFromInitializedCompiler() }`

### ShaderRegistryDevice

- **类型**: `interface`
- **签名**: `interface ShaderRegistryDevice { createShaderModule }`
- **说明**: Device dependency-injection interface — ShaderRegistry does not directly depend on `the WebGPU device owner` (physical isolation); the caller (engine or tests) supplies a device-like object that imple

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

### SINGLE_LAYER_WATER_GBUFFER_KERNEL_WGSL

- **类型**: `const`
- **签名**: `string`

### SINGLE_LAYER_WATER_OPTICS_KERNEL_WGSL

- **类型**: `const`
- **签名**: `string`

### SINGLE_LAYER_WATER_SURFACE_V1_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-source authoritative `SingleLayerWaterSurfaceInput` / `SingleLayerWaterSurfaceData` ABI.

### SINGLE_LAYER_WATER_WAVES_KERNEL_WGSL

- **类型**: `const`
- **签名**: `string`

### SINGLE_LAYER_WATER_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-source authoritative Single-Layer Water WGSL module (`single-layer-water.wgsl`).

### skinDualQuaternionWgsl

- **类型**: `function`
- **签名**: `(slots: readonly [string, string, string, string], weights: string, assign: (matrix: string) => string, indent?: string) => string`
- **说明**: Returns WGSL statements that, when the first slot is a dual-quaternion slot, blend the four slots and pass the equivalent affine matrix to `assign`.

### SKY_SH_WGSL

- **类型**: `const`
- **签名**: `string`

### SMAA_BLEND_ENCODE_WGSL

- **类型**: `const`
- **签名**: `string`

### SMAA_BLEND_PASS_WGSL

- **类型**: `const`
- **签名**: `string`

### SMAA_BLEND_WGSL

- **类型**: `const`
- **签名**: `string`

### SMAA_EDGES_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority SMAA 1x Medium edge, weight, and neighborhood-blend WGSL passes.

### SMAA_WEIGHTS_WGSL

- **类型**: `const`
- **签名**: `string`

### SPECULAR_AA_WGSL

- **类型**: `const`
- **签名**: `string`

### SSR_COMPOSE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred SSR compose (`vs_ssr_compose`, `fs_ssr_compose`), composed verbatim from `ssr-compose.wgsl`.

### SSR_FORWARD_HZB_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Forward HZB SSR shader (4x MSAA depth), using `ssr-ray.wgsl` + `ssr-forward.wgsl`.

### SSR_FORWARD_HZB_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Forward HZB SSR shader (single-sample depth), using `ssr-ray.wgsl` + `ssr-forward.wgsl`.

### SSR_HIT_COLOR_DOWNSAMPLE_WGSL

- **类型**: `const`
- **签名**: `"\nstruct VertexOutput { @builtin(position) position : vec4<f32>, @location(0) uv : vec2<f32> };\n@group(0) @binding(0) var scene : texture_2d<f32>;\n@group(0) @binding(1) var sceneSampler : sampler;…`
- **说明**: Half-res linear scene color downsample / previous-frame scene color history snapshot (`vs_main` / `fs_main`), matching `ssr/scene-color-input.ts`.

### SSR_REFLECTION_MIP_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Confidence-premultiplied SSR reflection roughness-mip reducer (`ssr_reflection_mip`).

### SSR_SHADER_MODULES

- **类型**: `const`
- **签名**: `Readonly<{ readonly trace: "forgeax_ssr::trace"; }>`
- **说明**: Stable build-time module ids for the M1 spatial SSR artifact set.

### SSR_TEMPORAL_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HZB SSR temporal resolve (`ssr_temporal`), composed verbatim from `ssr-temporal.wgsl`.

### SSR_TRACE_COMPUTE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Deferred HZB SSR compute trace (`ssr_trace`), composed verbatim from `depth-pyramid-sample.wgsl` + `standard-gbuffer.wgsl` + `scene-temporal.wgsl` + `ssr-ray.wgsl` + `ssr-trace.wgsl`.

### STANDARD_DERIVED_LAYOUT_PROJECTIONS

- **类型**: `const`
- **签名**: `readonly [{ readonly mode: "shared-transmission"; readonly resource: "transmissionTexture"; readonly sampler: "transmissionSampler"; readonly host: "metallicTexture"; }, { readonly mode: "shared-tran…`
- **说明**: Standard derived layout projections.

### STANDARD_DIRECT_DFG_LUT_BINDING

- **类型**: `const`
- **签名**: `number`
- **说明**: The optional engine-owned DFG texture follows every reserved physical map pair.

### STANDARD_ENV_BRDF_LUT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority `ENV_BRDF_LUT` and `DIRECT_DFG_LUT` texture lookup helpers composed from `ibl-sampling.wgsl` and `brdf.wgsl` (designed to pair cleanly with `APPROXIMATE_DIRECT_DFG_WGSL`).

### STANDARD_GBUFFER_OUTPUT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority Full & Compact GBuffer encoders (`GBufferOutput`, `CompactGBufferOutput`, `encodeStandardSubsurfaceRadius`, `compactSubsurfaceCustomData`, `encodeStandardGBuffer`, `encodeCompactStand

### STANDARD_GBUFFER_WGSL

- **类型**: `const`
- **签名**: `string`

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

### STANDARD_OUTPUT_CANDIDATE_BYTE_SIZE

- **类型**: `const`
- **签名**: `16`
- **说明**: Byte size of the `@group(0)

### STANDARD_OUTPUT_CANDIDATE_FLOATS

- **类型**: `const`
- **签名**: `4`
- **说明**: Float count of the `@group(0)

### STANDARD_OUTPUT_CORE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority output gamut, tone mapping (including UE Filmic #5694 and Reinhard Extended whitePoint #5709), sRGB codec, 3D LUT sampler, and grain hash composed directly from `output-encoding.wgsl`

### STANDARD_OUTPUT_NEUTRAL_CANDIDATE

- **类型**: `const`
- **签名**: `readonly [number, number, number, number]`
- **说明**: Neutral `StandardOutputCandidate` values (`exposureMultiplier=1, ev100=0, avgLum=0.18, valid=0`).

### STANDARD_OUTPUT_V2_DITHER_POLICY

- **类型**: `const`
- **签名**: `{ readonly off: 0; readonly atFinish: 1; readonly atEncoding: 2; }`
- **说明**: Dither policy words stored in `StandardOutputV2Params.policy.z`.

### STANDARD_OUTPUT_V2_ENTRY_POINTS

- **类型**: `const`
- **签名**: `{ readonly grade: "fs_grade"; readonly gradeBloom: "fs_grade_bloom"; readonly gradeLut: "fs_grade_lut"; readonly gradeLutBloom: "fs_grade_lut_bloom"; readonly encode: "fs_encode"; readonly smaaEncode…`
- **说明**: Consolidated fragment entry points published by `standard-output-v2.wgsl`.

### STANDARD_OUTPUT_V2_GAMUT

- **类型**: `const`
- **签名**: `{ readonly srgb: 0; readonly displayP3: 1; }`
- **说明**: Output gamut words stored in `StandardOutputV2Params.policy.x`.

### STANDARD_OUTPUT_V2_PARAMS_FLOATS

- **类型**: `const`
- **签名**: `number`
- **说明**: Number of 32-bit words in the 160-byte `StandardOutputV2Params` UBO.

### STANDARD_OUTPUT_V2_PARAMS_LAYOUT

- **类型**: `const`
- **签名**: `{ readonly byteSize: 160; readonly exposureToneOffset: 0; readonly whiteBalanceOffset: 16; readonly fringeLutOffset: 64; readonly bloomOffset: 80; readonly vignetteOffset: 96; readonly vignetteColorO…`
- **说明**: Native Grade/Final uniforms; independent of the published 32-byte V1 tone ABI.

### STANDARD_OUTPUT_V2_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Self-contained single-authority `standard-output-v2.wgsl` module composed directly from `common.wgsl`, `output-encoding.wgsl`, `tone-mapping.wgsl`, `smaa-blend.wgsl`, and `standard-output-v2.wgsl`.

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

### STANDARD_TONEMAP_CORE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority tone mapping, output gamut, and sRGB OETF composed directly from `common.wgsl`, `output-encoding.wgsl`, and `tone-mapping.wgsl` (shared by both `standard-output-v2` and inline `direct

### STANDARD_TRANSMISSION_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority transmission refraction, thickness, Beer-Lambert, and backdrop sampling WGSL from `standard-lighting.wgsl`.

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

### StandardOutputKernelOptions

- **类型**: `interface`
- **签名**: `interface StandardOutputKernelOptions { withColorLut?; linearLdr?; entryPoint?; glareBinding?; aeCandidateKind? }`
- **说明**: Legacy options shape retained for Phase 2 migration compatibility while callers transition from `buildStandardOutputKernelWgsl` to `STANDARD_OUTPUT_V2_WGSL` / `buildStandardOutputV2KernelWgsl`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `withColorLut` | 否 | `boolean \| undefined` |
| `linearLdr` | 否 | `boolean \| undefined` |
| `entryPoint` | 否 | `string \| undefined` |
| `glareBinding` | 否 | `3 \| 4 \| undefined` |
| `aeCandidateKind` | 否 | `'none' \| 'uniform' \| 'texture' \| undefined` |

### StandardOutputV2EntryPoint

- **类型**: `type`
- **签名**: `type StandardOutputV2EntryPoint = (typeof STANDARD_OUTPUT_V2_ENTRY_POINTS)[keyof typeof STANDARD_OUTPUT_V2_ENTRY_POINTS]`

### StandardOutputV2KernelOptions

- **类型**: `interface`
- **签名**: `interface StandardOutputV2KernelOptions { stage? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 否 | `StandardOutputV2StageSelection \| undefined` |

### StandardOutputV2StageSelection

- **类型**: `type`
- **签名**: `type StandardOutputV2StageSelection = | { readonly kind: 'grade'; readonly bloom?: boolean | undefined; readonly lut?: boolean | undefined; } | { readonly kind: 'encode'; readonly smaa?: boolean | un…`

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

### STEREO_COMPOSITE_WGSL

- **类型**: `const`
- **签名**: `string`

### STEREO_EYE_BLIT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority Stereo composite and eye-blit WGSL passes.

### stripShaderDirectives

- **类型**: `function`
- **签名**: `(source: string, defines: ReadonlySet<string>) => string`
- **说明**: Resolves `#ifdef` / `#ifndef` / `#else` / `#endif` against `defines` and drops every other directive line, so an import-composed module can be embedded in a self-contained program.

### SUBSURFACE_DIFFUSION_COMPACT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative Burley normalized subsurface diffusion shader for compact Default GBuffer (`standardSceneNormalLayout = 2u`, 16-profile `compactProfiles` UBO + `materialModel`

### SUBSURFACE_DIFFUSION_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative Burley normalized subsurface diffusion shader (`vs_subsurface`, `fs_subsurface`) composed directly from `standard-gbuffer.wgsl` + `subsurface-diffusion.wgsl` (full GBuffer layout).

### SUBSURFACE_SHADING_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority wrap + back-scatter subsurface transmission (`PREINTEGRATED_SKIN` off) from `brdf.wgsl`.

### supportedVariantDefines

- **类型**: `function`
- **签名**: `(axes: readonly string[], constraints?: Defines) => Generator<Record<string, boolean>, void, void>`
- **说明**: Visit legal selections in true-first publication order without visiting rejected subtrees.

### SURFACE_GEOMETRY_NORMAL_WGSL

- **类型**: `const`
- **签名**: `string`

### SURFACE_HOST_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative ForgeAX surface host WGSL (`SurfaceVertexInput`, `SurfaceOutput`, `shade_surface_direct_ldr`, and `eval_surface()` extension hook).

### SurfaceV1PreambleSwitches

- **类型**: `interface`
- **签名**: `interface SurfaceV1PreambleSwitches { eye?; hair?; thinTranslucent?; subsurface? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `eye` | 否 | `boolean \| undefined` |
| `hair` | 否 | `boolean \| undefined` |
| `thinTranslucent` | 否 | `boolean \| undefined` |
| `subsurface` | 否 | `boolean \| undefined` |

### TAA_SCENE_VELOCITY_KERNEL_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Kernel-ready TAA resolve shader using

### TAA_SCENE_VELOCITY_WGSL

- **类型**: `const`
- **签名**: `string`

### TANGENT_FRAME32_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority 32-bit packed tangent frame decoder (`TangentFrame32`, `decodeTangentFrame32`).

### TBN_FULL_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority TBN normal/bump decoding and Gram-Schmidt basis helpers from `tbn.wgsl`.

### TBN_NORMAL_BUMP_WGSL

- **类型**: `const`
- **签名**: `string`

### TEXTURE_COORDINATES_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority per-slot UV linear transform and scrolled offset helpers from `texture-coordinates.wgsl`.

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

### THIN_TRANSLUCENT_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-authority 2-pass thin-translucent transmission & radiance blend helpers from `thin-translucent.wgsl`.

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

### VERTEX_DISPLACEMENT_WGSL

- **类型**: `const`
- **签名**: `string`

### violatedVariantPermutationRules

- **类型**: `function`
- **签名**: `(defines: Readonly<Record<string, boolean>> | undefined, rules?: readonly VariantPermutationRule[]) => VariantPermutationRule[]`
- **说明**: The rules a define set violates; empty means the row is published.

### VOLUME_COMPOSITE_KERNEL_2_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### VOLUME_COMPOSITE_KERNEL_2_WGSL

- **类型**: `const`
- **签名**: `string`

### VOLUME_COMPOSITE_KERNEL_4_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### VOLUME_COMPOSITE_KERNEL_4_WGSL

- **类型**: `const`
- **签名**: `string`

### VOLUME_COMPOSITE_KERNEL_8_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### VOLUME_COMPOSITE_KERNEL_8_WGSL

- **类型**: `const`
- **签名**: `string`

### VOLUME_INJECT_KERNEL_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Authoritative 4-pass canonical froxel volumetric fog WGSL composed from `volume/volume-*.wgsl`.

### VOLUME_INTEGRATE_KERNEL_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`

### VOLUME_INTEGRATE_KERNEL_WGSL

- **类型**: `const`
- **签名**: `string`

### VOLUME_TEMPORAL_KERNEL_WGSL

- **类型**: `const`
- **签名**: `string`

### WATER_UNDERWATER_MSAA_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-source authoritative Underwater Post-Process WGSL (4x `texture_depth_multisampled_2d` + A12 Wave-Hessian caustics).

### WATER_UNDERWATER_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Single-source authoritative Underwater Post-Process WGSL (1x `texture_depth_2d` + A12 Wave-Hessian caustics).

### withSupportedLeanInputs

- **类型**: `function`
- **签名**: `{ (key: string): string; (key: string | undefined): string | undefined; }`
- **说明**: A pass-level flip (coverage, LOD cross-fade) can move a lean-input key off the published rows; it then selects the general inputs of the same row.
