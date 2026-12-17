# @forgeax/engine/shader

> ForgeAX Engine 0.7.1 · Tier: `game` · 471 exports

Runtime shader registry — content-addressable manifest lookup → rhi.createShaderModule. Physically isolated from the build-time pair @forgeax/engine-shader-compiler (including ./naga) / @forgeax/engine-render-wasm (AC-06 三重闸门 grep 守护).

```ts
import { ... } from '@forgeax/engine/shader';
```

## Exports

### admitRayMaterial

- **Kind**: `function`
- **Signature**: `(asset: MaterialAsset, material: string, context?: RaySurfaceProgram["context"]) => Result<void, RayMaterialError>`
- **Summary**: Shared build/runtime admission: value edits cannot silently enable unsupported coverage/layers.

### admitRayMaterialValues

- **Kind**: `function`
- **Signature**: `(values: Readonly<Record<string, unknown>>, material: string, source: string) => Result<void, RayMaterialError>`
- **Summary**: Value edits are checked again against the accepted program's supported profile.

### admitShaderProgramTemplate

- **Kind**: `function`
- **Signature**: `(input: unknown) => Result<AdmittedShaderProgramTemplate, ShaderError>`

### admitShaderTemplateManifest

- **Kind**: `function`
- **Signature**: `(input: unknown) => Result<AdmittedShaderTemplateManifest, ShaderError>`
- **Summary**: Source and all references are admitted before any compiler or device work.

### AdmittedShaderProgramTemplate

- **Kind**: `interface`
- **Signature**: `interface AdmittedShaderProgramTemplate { identity; template }`
- **Summary**: Native immutable template admission.

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `template` | yes | `ShaderProgramTemplate` |

### ALPHA_HASH_WGSL

- **Kind**: `const`
- **Signature**: `string`

### APPROXIMATE_DIRECT_DFG_WGSL

- **Kind**: `const`
- **Signature**: `string`

### ATMOSPHERE_BACKGROUND_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority physical sky background shader (`atmosphere-background.wgsl`) with 4x MSAA depth guard.

### ATMOSPHERE_BACKGROUND_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority physical sky background shader (`atmosphere-background.wgsl`) with 1x depth guard.

### ATMOSPHERE_COMPOSE_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority aerial perspective + height fog compose shader (`atmosphere-compose.wgsl`, 4x MSAA depth).

### ATMOSPHERE_COMPOSE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority aerial perspective + height fog compose shader (`atmosphere-compose.wgsl`, 1x depth).

### ATMOSPHERE_CUBEMAP_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority 6-face sky IBL cubemap capture shader (`atmosphere-cubemap.wgsl`).

### ATMOSPHERE_LUTS_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority compute LUT shaders (`atmosphere-luts.wgsl`).

### ATMOSPHERE_LUTS_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority fragment LUT + WebGL2 packed-table shaders (`atmosphere-luts-fragment.wgsl`).

### AUTO_EXPOSURE_COMMON_WGSL

- **Kind**: `const`
- **Signature**: `string`

### AUTO_EXPOSURE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### AUTO_EXPOSURE_METER_WGSL

- **Kind**: `const`
- **Signature**: `string`

### BARREL_DISTORTION_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct BarrelDistortionParams {\n strength : f32,\n centerX : f32,\n centerY : f32,\n radiusSquared : f32,\n};\n\nfn barrel_distortion_display_to_scene_uv(\n inputUv : vec2<f32>,\n params : Barrel…`
- **Summary**: Authoritative fullscreen barrel distortion WGSL pass (group 1 bindings 0..2).

### BARREL_DISTORTION_WGSL_COORDINATE

- **Kind**: `const`
- **Signature**: `"\nstruct BarrelDistortionParams {\n strength : f32,\n centerX : f32,\n centerY : f32,\n radiusSquared : f32,\n};\n\nfn barrel_distortion_display_to_scene_uv(\n inputUv : vec2<f32>,\n params : Barrel…`
- **Summary**: Authoritative display-to-scene barrel distortion coordinate function shared between the GPU post-process pass and f32 device precision probes.

### BLOOM_COMPOSITE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### BLOOM_DOWNSAMPLE_4_WGSL

- **Kind**: `const`
- **Signature**: `string`

### BLOOM_FILTER_WGSL

- **Kind**: `const`
- **Signature**: `string`

### BLOOM_HORIZONTAL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### BLOOM_PREFILTER_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Sources embedded by the Shader build and consumed directly by runtime pipelines.

### BLOOM_VERTICAL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### BRDF_SUN_DISC_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority UE 5.8.1 `SphereMaxNoH` / `sunDiscSpecularTerms` directional disc specular from `brdf.wgsl`.

### buildBloomDownsampleWgsl

- **Kind**: `function`
- **Signature**: `(levelCount: number) => string`
- **Summary**: Single-dispatch compute box-reduction pyramid for standard compute bloom (`reduce_bloom`).

### buildStandardOutputKernelWgsl

- **Kind**: `function`
- **Signature**: `(_options?: StandardOutputKernelOptions) => string`
- **Summary**: Backward-compatible alias backed by the single-authority `standard-output-v2.wgsl` module.

### buildStandardOutputV2KernelWgsl

- **Kind**: `function`
- **Signature**: `(_options?: StandardOutputV2KernelOptions) => string`
- **Summary**: Returns the single-authority `standard-output-v2.wgsl` module source.

### buildSurfaceV1PreambleWgsl

- **Kind**: `function`
- **Signature**: `(switches?: SurfaceV1PreambleSwitches) => string`
- **Summary**: Builds the complete `surface_v1.wgsl` preamble (`SurfaceInput`, `SurfaceData`, `SurfaceVertexInput`, `SurfaceLighting`, helpers) for active shading switches.

### BUILTIN_MATERIAL_MODULES

- **Kind**: `const`
- **Signature**: `{ readonly standard: "forgeax_material::standard"; readonly unlit: "forgeax_material::unlit"; readonly sprite: "forgeax_material::sprite"; }`

### BuiltinMaterialKind

- **Kind**: `type`
- **Signature**: `type BuiltinMaterialKind = keyof typeof BUILTIN_MATERIAL_MODULES`

### CANONICAL_RECEIVER_REASON

- **Kind**: `const`
- **Signature**: `{ readonly none: 0; readonly input: 1; readonly arithmetic: 2; readonly determinant: 3; readonly interior: 4; readonly clip: 5; }`

### CANONICAL_RECEIVER_RECONSTRUCTION_BODY_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct CanonicalReceiverInput {\n vertices:array<vec3u,3>, forward:array<vec4u,4>, viewProjection:array<vec4u,4>,\n pixel:vec2u, extent:vec2u, sampleOffset:vec2u\n}\nstruct CanonicalReceiverResult…`
- **Summary**: Binding-free reconstruction only.

### CANONICAL_RECEIVER_RECONSTRUCTION_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Standalone control composition.

### CANONICAL_RECEIVER_STATE

- **Kind**: `const`
- **Signature**: `{ readonly unavailable: 0; readonly canonicalEnclosure: 1; }`
- **Summary**: Canonical geometry enclosure and raster/contact qualification are distinct.

### CAPSULE_SHADOW_WGSL

- **Kind**: `const`
- **Signature**: `string`

### CLIPPING_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority 6-plane view & local material clipping helpers derived from `clipping.wgsl`.

### CLOUD_COMPOSE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### CLOUD_GEOMETRY_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Shared volumetric cloud planetary shell, multi-scattering phase/octaves, Beer integral, and shadow segment math.

### CLOUD_KERNEL_PRELUDE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Cloud shell geometry, lighting, Beer shadow map, trace, reconstruction and upsample kernels composed in dependency order.

### CLOUD_KERNEL_REFERENCE_MEDIUM_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: The cooked reference medium: layout, mask, height profile and body noise textures.

### CLOUD_KERNEL_TRACE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### CLOUD_LIGHTING_MATH_WGSL

- **Kind**: `const`
- **Signature**: `string`

### CLOUD_ONE_MINUS_BEER_WGSL

- **Kind**: `const`
- **Signature**: `string`

### CLOUD_RECONSTRUCT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### CLOUD_SHADOW_FILTER_WGSL

- **Kind**: `const`
- **Signature**: `string`

### CLOUD_SHADOW_SEGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### CLOUD_SHADOW_WGSL

- **Kind**: `const`
- **Signature**: `string`

### createBuiltinMaterialAsset

- **Kind**: `function`
- **Signature**: `(kind: BuiltinMaterialKind) => MaterialAsset`

### createMaterialProgramArtifactReceipt

- **Kind**: `function`
- **Signature**: `(input: MaterialProgramArtifactReceiptInput) => MaterialProgramAbi`
- **Summary**: Build a receipt for a cooked Standard or custom material.

### createMaterialShaderProgram

- **Kind**: `function`
- **Signature**: `(input: string | ShaderSource, entryPoints?: readonly ShaderEntryPointReads[]) => MaterialShaderProgram`

### createNeutralStandardOutputCandidateBytes

- **Kind**: `function`
- **Signature**: `() => Uint8Array`
- **Summary**: Create a 16-byte neutral `StandardOutputCandidate` UBO payload for static binding when AE is off.

### createStandardPbrArtifactReceipt

- **Kind**: `function`
- **Signature**: `(skinned?: boolean, vertexColorAvailable?: boolean) => MaterialProgramAbi & { readonly sceneIndexEntry: string; }`
- **Summary**: Builds the fixed-layout Engine Standard PBR shader receipt.

### DECAL_APPLY_DEFERRED_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority Compact Deferred (`standard-gbuffer/4`, `r32uint` `gbuffer-a`) DBuffer decal apply WGSL.

### DECAL_APPLY_DEFERRED_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority Deferred G-Buffer DBuffer decal apply WGSL composed from `decal-apply.wgsl`.

### DECAL_APPLY_HDR_FORWARD_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority Forward/Float-GBuffer HDR DBuffer decal apply WGSL composed from `decal-apply-hdr.wgsl`.

### DECAL_APPLY_HDR_GBUFFER_WGSL

- **Kind**: `const`
- **Signature**: `string`

### DECAL_PROJECT_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `string`

### DECAL_PROJECT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### declaredMaterialVertexInputs

- **Kind**: `function`
- **Signature**: `(source: string, entry: string) => DeclaredVertexInput[]`
- **Summary**: Vertex inputs read by `entry`: inline `@location` parameters plus the `@location` fields of struct-typed parameters.

### DEFAULT_MSDF_TEXT_PARAM_SCHEMA

- **Kind**: `const`
- **Signature**: `readonly ParamSchemaEntry[]`

### DEFAULT_SPRITE_PARAM_SCHEMA

- **Kind**: `const`
- **Signature**: `readonly ParamSchemaEntry[]`

### DEFAULT_STANDARD_PBR_PARAM_SCHEMA

- **Kind**: `const`
- **Signature**: `readonly ParamSchemaEntry[]`
- **Summary**: Shared material contract for the standard PBR and skinned PBR shaders.

### DEFAULT_STANDARD_SURFACE_MODULE

- **Kind**: `const`
- **Signature**: `"forgeax_material::default_standard_surface"`
- **Summary**: The engine-owned Standard Surface selected by a built-in Standard material.

### DEFAULT_UNLIT_PARAM_SCHEMA

- **Kind**: `const`
- **Signature**: `readonly ParamSchemaEntry[]`

### DEPTH_OF_FIELD_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### DEPTH_OF_FIELD_TILES_WGSL

- **Kind**: `const`
- **Signature**: `string`

### DEPTH_OF_FIELD_WGSL

- **Kind**: `const`
- **Signature**: `string`

### DEPTH_PYRAMID_REDUCE_BATCH_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Compute 3-level batched padded HZB reduce (`depth_pyramid_reduce_furthest_batch`).

### DEPTH_PYRAMID_REDUCE_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Compute HZB depth pyramid reduce (`depth_pyramid_reduce`, `depth_pyramid_reduce_furthest`).

### DEPTH_PYRAMID_REDUCE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Portable WebGL2 / fragment HZB reduce (`depth_pyramid_fullscreen`, `depth_pyramid_reduce_furthest_fragment`).

### DEPTH_PYRAMID_SEED_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Compute HZB depth pyramid seed (`depth_pyramid_seed`, `depth_pyramid_seed_furthest`).

### DEPTH_PYRAMID_SEED_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Portable WebGL2 / fragment HZB seed (`depth_pyramid_fullscreen`, `depth_pyramid_seed_furthest_fragment`, `depth_pyramid_seed_furthest_padded_fragment`).

### DEPTH_PYRAMID_SEED_MSAA_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Multisampled compute HZB seed (`depth_pyramid_seed_furthest_multisampled`, `depth_pyramid_seed_furthest_resolve_msaa`).

### DEPTH_PYRAMID_SHADER_MODULES

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly seed: "forgeax_depth_pyramid::seed"; readonly reduce: "forgeax_depth_pyramid::reduce"; }>`
- **Summary**: Stable build-time module ids for the shared depth pyramid producer.

### DIRECT_DFG_LUT_SIZE

- **Kind**: `const`
- **Signature**: `16`

### directDfgLutBytes

- **Kind**: `function`
- **Signature**: `(bytesPerRow?: number, xAxis?: "roughness" | "NdotV") => Uint8Array`
- **Summary**: Serialize the RG16F table little-endian, optionally into a padded GPU row or NdotV-first view.

### DIRECTIONAL_SHADOW_CASTER_BIAS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### distanceOutlineFloodEntryPoint

- **Kind**: `function`
- **Signature**: `(step: number) => string`

### EDITOR_ASSISTANCE_COPY_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority Editor Assistance overlay copy and triangle WGSL passes.

### EDITOR_ASSISTANCE_TRI_ALWAYS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### EDITOR_ASSISTANCE_TRI_OCCLUDED_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### EDITOR_ASSISTANCE_TRI_OCCLUDED_WGSL

- **Kind**: `const`
- **Signature**: `string`

### ENGINE_MATERIAL_MODULES

- **Kind**: `const`
- **Signature**: `readonly ["forgeax::default-standard-pbr", "forgeax::standard-terrain", "forgeax::standard-terrain-ids", "forgeax::standard-terrain-detail", "forgeax::standard-terrain-detail-shadow", "forgeax::stand…`
- **Summary**: Material modules whose shader source and parameter contract are owned by the Engine.

### ENVIRONMENT_MULTI_SCATTERING_WGSL

- **Kind**: `const`
- **Signature**: `string`

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### EVAL_DISTANCE_ATTENUATION_WGSL

- **Kind**: `const`
- **Signature**: `string`

### ExpandedShaderManifest

- **Kind**: `interface`
- **Signature**: `interface ExpandedShaderManifest { entries; materialShaders }`
- **Summary**: Runtime rows materialized from the compact shader publication tables.

| Member | Required | Type |
|---|---|---|
| `entries` | yes | `readonly ManifestEntry[]` |
| `materialShaders` | yes | `readonly MaterialShaderManifestEntry[]` |

### expandShaderManifestPublication

- **Kind**: `function`
- **Signature**: `(value: unknown, options?: { readonly deferReflections?: boolean; readonly ownedReflections?: boolean; }) => { readonly manifest: unknown; readonly sourceFragments: ReadonlyMap<string, readonly strin…`
- **Summary**: Pure expansion shared by browser admission and synchronous packaged-input loading.

### EYE_SHADING_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority cornea reflection + iris caustic eye shading model from `brdf.wgsl`.

### findMaterialShaderEntry

- **Kind**: `function`
- **Signature**: `(entries: Entries | undefined, name: string | null | undefined, stage?: ShaderEntryPointReads["stage"]) => ShaderEntryPointReads | undefined`
- **Summary**: Read the first matching declaration.

### findVariantByDefines

- **Kind**: `function`
- **Signature**: `(entry: MaterialShaderManifestEntry, constraints: Readonly<Record<string, boolean>>) => MaterialShaderManifestVariant | undefined`
- **Summary**: First legal selection matching partial axes, with omitted axes counting as false.

### findVariantByKey

- **Kind**: `function`
- **Signature**: `(entry: MaterialShaderManifestEntry, definesKey: string) => MaterialShaderManifestVariant | undefined`
- **Summary**: Look up a variant by canonical defines key.

### FORGEAX_RESERVED_PATH_PREFIX

- **Kind**: `const`
- **Signature**: `"forgeax::"`
- **Summary**: The `forgeax::` prefix reserves engine-shipped material shader identifiers (plan-strategy D-DefaultStandardPbr-Identifier + §8 charter F1 grep gate).

### generateLtcTables

- **Kind**: `function`
- **Signature**: `() => { lambert: Uint16Array; ggx: Uint16Array; }`

### GPU_DRIVEN_MATERIAL_ROW_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Canonical Standard row size and the supported scene-index row capacity.

### GPU_DRIVEN_OCCLUSION_CULL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### GTAO_SLICE_INTEGRAL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### HAIR_SHADING_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority UE Marschner R/TT/TRT hair fiber scattering from `brdf.wgsl`.

### hashLtcTable

- **Kind**: `function`
- **Signature**: `(table: Uint16Array) => string`

### HDRP_AO_MODULATE_WGSL

- **Kind**: `const`
- **Signature**: `"\n\nstruct FullscreenOutput {\n @builtin(position) position : vec4<f32>,\n @location(0) uv : vec2<f32>,\n};\n\nfn fullscreen_triangle(vertex_index : u32) -> FullscreenOutput {\n var x : f32 = -1.0;\…`
- **Summary**: Forward HDRP AO modulate pass (`vs_ssao`, `fs_ao_modulate`) for forward scenes without `forwardScreenShadow` (when `forwardScreenShadow` is active, AO is packed into channel A per `#5353`).

### HDRP_SCREEN_GTAO_DEPTH_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HDRP Screen GTAO depth-only compute calculation (`cs_gtao_depth`).

### HDRP_SCREEN_GTAO_DEPTH_RASTER_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HDRP Screen GTAO depth-only raw calculation (`vs_ssao`, `fs_gtao_depth`), consuming `hdr_depth` and shared HZB `ssaoFurthestDepth` (no GBuffer normals).

### HDRP_SCREEN_GTAO_NORMAL_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HDRP Screen GTAO compute calculation (`cs_gtao_normal`).

### HDRP_SCREEN_GTAO_NORMAL_RASTER_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HDRP Screen GTAO raw calculation (`vs_ssao`, `fs_gtao_normal`, `cs_gtao_normal`), consuming GBuffer `gbuffer_normal` (`rg32uint`), `hdr_depth`, and shared HZB `ssaoFurthestDepth`.

### HDRP_SCREEN_GTAO_RESOLVE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: HDRP Screen GTAO 4-tap bilinear min-resolve upsample (`vs_ssao`, `fs_gtao_resolve`).

### HDRP_SCREEN_GTAO_SPATIAL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: HDRP Screen GTAO spatial bilateral filter (`vs_ssao`, `fs_gtao_spatial`).

### HDRP_SCREEN_GTAO_TEMPORAL_SCENE_DATA_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: HDRP Screen GTAO temporal filter with GBuffer scene-data temporal velocity (`vs_ssao`, `fs_gtao_temporal_scene_data`).

### HDRP_SCREEN_GTAO_TEMPORAL_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: HDRP Screen GTAO temporal filter with packed `r32uint` velocity (`vs_ssao`, `fs_gtao_temporal_velocity`).

### HDRP_SCREEN_GTAO_TEMPORAL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: HDRP Screen GTAO temporal filter with camera-only motion (`vs_ssao`, `fs_gtao_temporal`).

### HDRP_SCREEN_SSAO_COARSE_UPSAMPLE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HDRP Screen SSAO coarse with quarter-res upsample (`vs_ssao`, `fs_ssao_coarse_upsample`).

### HDRP_SCREEN_SSAO_COARSE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HDRP Screen SSAO coarse (`vs_ssao`, `fs_ssao_coarse`).

### HDRP_SCREEN_SSAO_FULL_NORMAL_UPSAMPLE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HDRP Screen SSAO full-normal with coarse upsample (`vs_ssao`, `fs_ssao_full_normal_upsample`).

### HDRP_SCREEN_SSAO_FULL_NORMAL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HDRP Screen SSAO full-normal (`vs_ssao`, `fs_ssao_full_normal`), consuming GBuffer `gbuffer_normal` (`rg32uint`), `hdr_depth`, and shared HZB `ssaoFurthestDepth`.

### HDRP_SCREEN_SSAO_SETUP_COARSE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HDRP Screen SSAO quarter-res coarse setup (`vs_ssao`, `fs_ssao_setup_coarse`).

### HDRP_SCREEN_SSAO_SETUP_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HDRP Screen SSAO half-res setup (`vs_ssao`, `fs_ssao_setup`).

### HDRP_SSAO_DEPTH_BLUR_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Multisampled depth variant of `HDRP_SSAO_DEPTH_BLUR_WGSL`.

### HDRP_SSAO_DEPTH_BLUR_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Forward HDRP 5x5 depth-plane bilateral blur (`vs_ssao`, `fs_ssao_blur_depth`) -> `r8unorm`.

### HDRP_SSAO_DEPTH_CALC_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Multisampled depth variant of `HDRP_SSAO_DEPTH_CALC_WGSL` (4x MSAA forward depth).

### HDRP_SSAO_DEPTH_CALC_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Forward HDRP depth-only AO calc (`vs_ssao`, `fs_ssao_calc_depth`), outputting `rgba8unorm` (R = visibility, GB = encoded world normal, A = 1.0) per `#3498` and preserving `#5763` half-texel-center dep

### HZB_OCCLUSION_DOWNSAMPLE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### HZB_OCCLUSION_MIP0_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative Reverse-Z HZB occlusion pyramid + two-phase GPU compute culling shaders.

### IBL_BOX_PROJECT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority reflection probe box projection helper from `ibl-sampling.wgsl`.

### IBL_PREFILTER_PMREM_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Standalone single-authority GPU PMREM prefilter shader composed from `ibl-prefilter.wgsl`.

### isEngineMaterial

- **Kind**: `function`
- **Signature**: `(material: Pick<MaterialAsset, "passes"> & Partial<Pick<MaterialAsset, "surface" | "parameters" | "staticSwitches">>) => boolean`

### isEngineMaterialModule

- **Kind**: `function`
- **Signature**: `(module: string) => boolean`

### isRuntimeMaterialVariantFamily

- **Kind**: `function`
- **Signature**: `(entry: MaterialShaderManifestEntry) => boolean`
- **Summary**: Reflection for a dormant runtime variant is part of its deferred compilation.

### isShaderTemplateManifestRow

- **Kind**: `function`
- **Signature**: `(row: object) => boolean`

### isSupportedVariantDefines

- **Kind**: `function`
- **Signature**: `(defines: Readonly<Record<string, boolean>> | undefined) => boolean`

### isSupportedVariantKey

- **Kind**: `function`
- **Signature**: `(key: string | undefined) => boolean`
- **Summary**: `isSupportedVariantDefines` for a `A=true+B=false` definesKey, cached per key.

### KERNEL_SSR_VIEW_UBO_BYTES

- **Kind**: `const`
- **Signature**: `352`
- **Summary**: Compact View UBO matching the exact field names read by `ssr-ray.wgsl`, `ssr-trace.wgsl`, `ssr-temporal.wgsl`, `ssr-compose.wgsl`, and `ssr-forward.wgsl`.

### LIGHT_FUNCTION_ATLAS_BAKE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LIGHT_FUNCTION_ATLAS_DEBUG_PIP_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LIGHT_FUNCTION_PROJECTION_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LIGHT_FUNCTION_V1_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LIGHT_MODIFIER_PROJECTION_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LIGHT_SHAFTS_BLUR_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LIGHT_SHAFTS_COMPOSITE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LIGHT_SHAFTS_MASK_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LIGHT_SHAFTS_MASK_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative 4-pass screen-space directional-light Light Shafts WGSL (`light-shafts.wgsl`).

### LIGHT_TEXTURE_RESAMPLE_COMPUTE_IDENTIFIER

- **Kind**: `const`
- **Signature**: `"forgeax::engine-light-texture-resample-compute"`
- **Summary**: Stable manifest identifiers for the independently published resampling programs.

### LIGHT_TEXTURE_RESAMPLE_FRAGMENT_IDENTIFIER

- **Kind**: `const`
- **Signature**: `"forgeax::engine-light-texture-resample-fragment"`

### LIGHT_TEXTURE_RESAMPLE_RASTER_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LTC_SOURCE_PROVENANCE

- **Kind**: `const`
- **Signature**: `{ readonly source: "Three.js"; readonly revision: "r184"; readonly sourceUrl: "https:`

### LTC_TABLE_HASHES

- **Kind**: `const`
- **Signature**: `{ readonly lambert: "a391de32f868fd4aa8774917b793174b7be804c08e2fb8924c30f31d7aa8dcd7"; readonly ggx: "fa1ecbc6deb3c85ddf603cdf1e98e30279444f905eb1cebb849d761b570dd696"; }`

### LTC_TABLE_HEIGHT

- **Kind**: `const`
- **Signature**: `64`

### LTC_TABLE_WIDTH

- **Kind**: `const`
- **Signature**: `64`

### LTC_TABLES

- **Kind**: `const`
- **Signature**: `{ readonly lambert: Uint16Array<ArrayBuffer>; readonly ggx: Uint16Array<ArrayBuffer>; }`

### ManifestEntry

- **Kind**: `interface`
- **Signature**: `interface ManifestEntry { role?; identifier?; defines?; entryPoints?; reflection?; sourceDigest?; compilerProfile?; programContract?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `role` | no | `ShaderBuiltinRole` |
| `identifier` | no | `string` |
| `defines` | no | `Readonly<Record<string, boolean>>` |
| `entryPoints` | no | `readonly ShaderEntryPointReads[]` |
| `reflection` | no | `ShaderReflection` |
| `sourceDigest` | no | `string` |
| `compilerProfile` | no | `ShaderCompilerProfile` |
| `programContract` | no | `ShaderProgramContract` |
| `hash` | yes | `string` |
| `wgsl` | yes | `string` |
| `glsl` | yes | `string \| undefined` |
| `bindings` | yes | `string` |

### manifestMalformed

- **Kind**: `function`
- **Signature**: `(args: { readonly message: string; readonly hint: string; readonly reason?: string | undefined; }) => ShaderError`
- **Summary**: `manifest-malformed`: manifest.json schema validation failed (4 fields missing or JSON unparseable).

### manifestShaderSource

- **Kind**: `function`
- **Signature**: `(row: { readonly wgsl: string; }) => ShaderSource`
- **Summary**: Utility rows use the same admitted source owner as material variants.

### MATERIAL_PARAM_TYPES

- **Kind**: `const`
- **Signature**: `readonly ["f32", "i32", "u32", "vec2", "vec3", "vec4", "color", "texture2d", "texture2d_array", "texture3d", "texture_cube", "texture_depth_2d", "texture_cube_array", "texture_external", "sampler", "…`
- **Summary**: v2 material parameter type whitelist — 17 ordered literal tuple.

### materialArtifactConflict

- **Kind**: `function`
- **Signature**: `(previous: MaterialRuntimeArtifact, incoming: MaterialRuntimeArtifact) => MaterialArtifactConflictError | undefined`
- **Summary**: The conflict between an artifact already held for a key and an incoming artifact for the same key, or undefined when the incoming one is the same immutable artifact.

### MaterialArtifactConflictError

- **Kind**: `interface`
- **Signature**: `interface MaterialArtifactConflictError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-artifact-conflict'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly key: string; readonly dimension: 'bytes' \| 'param-schema' \| 'receipt'; readonly existing…` |

### MaterialArtifactInspection

- **Kind**: `interface`
- **Signature**: `interface MaterialArtifactInspection { key; digest?; byteLength; metadata? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `digest` | no | `string` |
| `byteLength` | yes | `number` |
| `metadata` | no | `Readonly<Record<string, unknown>>` |

### MaterialArtifactRegistry

- **Kind**: `class`
- **Signature**: `class MaterialArtifactRegistry { register(), get(), inspect(), storageStats() }`

### materialDepthCoversEntry

- **Kind**: `function`
- **Signature**: `(program: DepthProgram, name: string) => boolean`

### materialDepthFragmentEntry

- **Kind**: `function`
- **Signature**: `(program: DepthProgram) => string`

### MaterialRuntimeArtifact

- **Kind**: `interface`
- **Signature**: `interface MaterialRuntimeArtifact { key; bytes; digest?; metadata? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `bytes` | yes | `Uint8Array` |
| `digest` | no | `string` |
| `metadata` | no | `Readonly<Record<string, unknown>>` |

### MaterialShaderArtifact

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderArtifact { material; pass; program; layoutIdentity; uvSetCount?; bindings; deps; vertexInputs, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `pass` | yes | `string` |
| `program` | yes | `MaterialShaderProgram` |
| `layoutIdentity` | yes | `string` |
| `uvSetCount` | no | `number` |
| `bindings` | yes | `readonly BindGroupLayoutDescriptor[]` |
| `deps` | yes | `readonly string[]` |
| `vertexInputs` | yes | `readonly Readonly<Record<string, unknown>>[]` |
| `vertexEntry` | no | `string` |
| `fragmentEntry` | no | `string` |
| `variantSet` | no | `string` |
| `reflectionFallbackOutputAvailable` | no | `boolean` |
| `particleInputs` | no | `readonly MaterialParticleInput[]` |
| `specializationKey` | no | `string` |
| `receipt` | no | `MaterialProgramAbi` |

### materialShaderAxes

- **Kind**: `function`
- **Signature**: `(entry: MaterialShaderManifestEntry) => readonly string[]`
- **Summary**: Axes are source declarations; inspecting them never composes a program or expands permutations.

### MaterialShaderByteEntry

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderByteEntry { bytes; digest }`
- **Summary**: Cooked byte views remain read-only for their retained lifetime; first use rechecks integrity.

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |
| `digest` | yes | `string` |

### MaterialShaderEntry

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderEntry { forwardFog?; variantReferences?; entryPoints?; source; sourceReference?; paramSchema; receipt? }`
- **Summary**: Material shader admission input accepted by `installMaterialArtifact(identifier, entry)`.

| Member | Required | Type |
|---|---|---|
| `forwardFog` | no | `'height-vertex/1' \| undefined` |
| `variantReferences` | no | `readonly MaterialShaderVariantReference[]` |
| `entryPoints` | no | `readonly ShaderEntryPointReads[]` |
| `source` | yes | `string` |
| `sourceReference` | no | `ShaderSource` |
| `paramSchema` | yes | `readonly ParamSchemaEntry[]` |
| `receipt` | no | `MaterialProgramAbi \| undefined` |

### materialShaderHasVariants

- **Kind**: `function`
- **Signature**: `(entry: MaterialShaderManifestEntry) => boolean`
- **Summary**: A template declares its axes directly.

### MaterialShaderManifestEntry

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderManifestEntry { hash?; sourceDigest?; compilerProfile?; reflection?; identifier; sourcePath; composedWgsl; paramSchema, … (+3) }`
- **Summary**: A material-shader entry in manifest.json carrying zero or more variants.

| Member | Required | Type |
|---|---|---|
| `hash` | no | `string` |
| `sourceDigest` | no | `string` |
| `compilerProfile` | no | `ShaderCompilerProfile` |
| `reflection` | no | `ShaderReflection` |
| `identifier` | yes | `string` |
| `sourcePath` | yes | `string` |
| `composedWgsl` | yes | `string` |
| `paramSchema` | yes | `string` |
| `variants` | yes | `readonly MaterialShaderManifestVariant[]` |
| `receipt` | no | `MaterialProgramAbi` |
| `uvSetCount` | no | `number` |

### MaterialShaderManifestVariant

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderManifestVariant { forwardFog?; uvSetCount?; entryPoints?; hash?; sourceDigest?; compilerProfile?; reflection?; definesKey, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `forwardFog` | no | `'height-vertex/1'` |
| `uvSetCount` | no | `number` |
| `entryPoints` | no | `readonly ShaderEntryPointReads[]` |
| `hash` | no | `string` |
| `sourceDigest` | no | `string` |
| `compilerProfile` | no | `ShaderCompilerProfile` |
| `reflection` | no | `ShaderReflection` |
| `definesKey` | yes | `string` |
| `defines` | yes | `Record<string, boolean>` |
| `composedWgsl` | yes | `string` |
| `receipt` | no | `MaterialProgramAbi` |

### materialShaderNotFound

- **Kind**: `function`
- **Signature**: `(args: { readonly identifier: string; readonly hint: string; readonly expected: string[]; }) => ShaderError`
- **Summary**: `material-shader-not-found`: `ShaderRegistry.findMaterialArtifact(identifier)` miss.

### materialShaderPreparedSourceRows

- **Kind**: `function`
- **Signature**: `(entry: MaterialShaderManifestEntry) => readonly (MaterialShaderManifestEntry | MaterialShaderManifestVariant)[]`
- **Summary**: Prepared native rows only: inspection and aliasing cannot cause permutation compilation.

### MaterialShaderProgram

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderProgram { forwardFog?; entryPoints?; source; sourceReference; vertexInputs; hasFragmentStage; hasTemporalEntries; usesStorageBuffer, … (+8) }`
- **Summary**: Immutable facts about one composed source, shared across material passes and GPU devices.

| Member | Required | Type |
|---|---|---|
| `forwardFog` | no | `'height-vertex/1'` |
| `entryPoints` | no | `readonly ShaderEntryPointReads[]` |
| `source` | yes | `string` |
| `sourceReference` | yes | `ShaderSource` |
| `vertexInputs` | yes | `Readonly<Record<string, readonly DeclaredVertexInput[]>>` |
| `hasFragmentStage` | yes | `boolean` |
| `hasTemporalEntries` | yes | `boolean` |
| `usesStorageBuffer` | yes | `boolean` |
| `sampledUserTextureFields` | yes | `readonly string[]` |
| `identity` | yes | `string` |
| `group2` | yes | `PipelineGroup2Contract` |
| `uvSetCount` | yes | `number \| undefined` |
| `vertexInputRequired` | yes | `boolean` |
| `materialUniformRequired` | yes | `boolean` |
| `materialBindings` | yes | `readonly number[] \| undefined` |
| `overrideIds` | yes | `readonly string[]` |

### MaterialShaderSelection

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderSelection { pass; context; vertexColorAvailable }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `string` |
| `context` | yes | `MaterialCookProgramContext` |
| `vertexColorAvailable` | yes | `boolean` |

### MaterialShaderSelectionResult

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderSelectionResult { direct; sceneIndex?; rasterCoverage?; inlineReflection? }`

| Member | Required | Type |
|---|---|---|
| `direct` | yes | `MaterialShaderTemplateProgram` |
| `sceneIndex` | no | `MaterialShaderTemplateProgram` |
| `rasterCoverage` | no | `'clipping' \| 'clipping-and-lod'` |
| `inlineReflection` | no | `true` |

### materialShaderSource

- **Kind**: `function`
- **Signature**: `(row: { readonly composedWgsl: string; }) => ShaderSource`
- **Summary**: Read the verified fragment owner without retaining its expanded body.

### MaterialShaderSourceEntry

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderSourceEntry { prepare; recipe? }`
- **Summary**: A verified content address and declared ABI precede first-use shader compilation.

| Member | Required | Type |
|---|---|---|
| `prepare` | yes | `() => Promise<ShaderResult<Uint8Array, ShaderError>>` |
| `recipe` | no | `MaterialRasterSourceRecipe` |

### materialShaderSourceEquals

- **Kind**: `function`
- **Signature**: `(row: { readonly composedWgsl: string; }, source: string) => boolean`
- **Summary**: Exact source matching for boot-module aliases and selected material variants.

### materialShaderSourceMatches

- **Kind**: `function`
- **Signature**: `(row: { readonly composedWgsl: string; }, pattern: RegExp) => boolean`
- **Summary**: Inspect complete source without retaining an unselected composed string.

### MaterialShaderTemplate

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderTemplate { guid; material; sources }`
- **Summary**: An admitted Pack material supplies compiler inputs without selecting a target program.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `material` | yes | `MaterialRootAsset` |
| `sources` | yes | `MaterialTemplateSources` |

### materialShaderTemplateOffersPointShadows

- **Kind**: `function`
- **Signature**: `(entry: MaterialShaderManifestEntry) => boolean`
- **Summary**: Read the admitted Engine source recipe's point-shadow capability before compilation.

### MaterialShaderTemplateProgram

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderTemplateProgram { wgsl; entry?; abi? }`

| Member | Required | Type |
|---|---|---|
| `wgsl` | yes | `string` |
| `entry` | no | `string` |
| `abi` | no | `MaterialProgramAbi` |

### materialShaderUvSetCount

- **Kind**: `function`
- **Signature**: `(source: string) => number | undefined`

### MaterialShaderVariantReference

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderVariantReference { identifier; defines }`
- **Summary**: References to already cooked programs, never another source or compiler recipe.

| Member | Required | Type |
|---|---|---|
| `identifier` | yes | `string` |
| `defines` | yes | `Readonly<Record<string, boolean>>` |

### materialShaderVariantsWithAxis

- **Kind**: `function`
- **Signature**: `(entry: MaterialShaderManifestEntry, axis: string, value: boolean) => Generator<MaterialShaderManifestVariant, undefined>`
- **Summary**: Visit variants which explicitly declare this axis value, in publication order.

### materialShaderVertexInputRequired

- **Kind**: `function`
- **Signature**: `(source: string) => boolean`

### MORPH_GEOMETRY_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative GPU compute morph-target vertex deformation kernel (`morphPositions`).

### MOTION_BLUR_COMPUTE_SCENE_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative compute Motion Blur consuming packed R32Uint scene velocity + depth + View UBO.

### MOTION_BLUR_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative tile-summarized compute Motion Blur WGSL (two entry points: tile_summary, reconstruct).

### MOTION_BLUR_SCENE_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### OIT_ACCUM_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative RenderKernel WBOIT accumulation WGSL (`vs_main`, `fs_oit`).

### OIT_COMMON_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Canonical McGuire-Bavoil eq.(9) constants, `OitOutput`, and `oitDepthWeight` extracted directly from `packages/shader/src/oit.wgsl` (single WGSL authority).

### OIT_COMPOSITE_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative RenderKernel WBOIT in-place composite WGSL (`vs_oit_composite`, `fs_oit_composite`).

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### OUTLINE_CLASSIFY_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct Output { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_main(@builtin(vertex_index) i: u32) -> Output {\n let p = vec2<f32>(f32((i << 1u) & 2u), f32(i …`

### OUTLINE_CLASSIFY_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct Output { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_main(@builtin(vertex_index) i: u32) -> Output {\n let p = vec2<f32>(f32((i << 1u) & 2u), f32(i …`

### OUTLINE_COMPOSITE_PREMULTIPLIED_WGSL

- **Kind**: `const`
- **Signature**: `string`

### OUTLINE_COMPOSITE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### OUTLINE_DEPTH_COPY_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct Output { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_main(@builtin(vertex_index) i: u32) -> Output {\n let p = vec2<f32>(f32((i << 1u) & 2u), f32(i …`

### OUTLINE_DEPTH_COPY_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct Output { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_main(@builtin(vertex_index) i: u32) -> Output {\n let p = vec2<f32>(f32((i << 1u) & 2u), f32(i …`

### OUTLINE_DISTANCE_COMPOSITE_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### OUTLINE_DISTANCE_COMPOSITE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### OUTLINE_DISTANCE_FLOOD_WGSL

- **Kind**: `const`
- **Signature**: `string`

### OUTLINE_DISTANCE_SEED_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### OUTLINE_DISTANCE_SEED_WGSL

- **Kind**: `const`
- **Signature**: `string`

### OUTLINE_HORIZONTAL_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct Output { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_main(@builtin(vertex_index) i: u32) -> Output {\n let p = vec2<f32>(f32((i << 1u) & 2u), f32(i …`

### OUTLINE_SELECTION_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct SelectionUniforms {\n viewProj: mat4x4<f32>,\n model: mat4x4<f32>,\n colorCutoff: vec4<f32>,\n};\n\n@group(0) @binding(0) var<uniform> u: SelectionUniforms;\n@group(0) @binding(1) var baseC…`

### packStandardOutputCandidate

- **Kind**: `function`
- **Signature**: `(out: Float32Array, exposureMultiplier: number, ev100: number, avgLuminance: number, valid: boolean) => void`
- **Summary**: Pack the 16-byte `@group(0)

### ParamSchemaEntry

- **Kind**: `type`
- **Signature**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`

### PARTICLE_MESH_SURFACE_PARAM_SCHEMA

- **Kind**: `const`
- **Signature**: `readonly ParamSchemaEntry[]`

### PHYSICAL_ANISOTROPY_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority dual-basis anisotropic GGX & bent reflection normal helpers from `material/physical/anisotropy.wgsl`.

### PHYSICAL_CLEARCOAT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority UE 5.8.1 ClearCoatBxDF direct & IBL attenuation helpers from `material/physical/clearcoat.wgsl`.

### PHYSICAL_CLOTH_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority UE `ClothBxDF` inverse-GGX fuzz lobe (`CLOTH_SHADING_MODEL` on) from `material/physical/sheen.wgsl`.

### PHYSICAL_IRIDESCENCE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority thin-film Airy iridescence Fresnel from `material/physical/iridescence.wgsl`.

### PHYSICAL_SHEEN_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority KHR Charlie sheen lobe (`CLOTH_SHADING_MODEL` off) from `material/physical/sheen.wgsl`.

### PIPELINE_WGSL_ASSETS

- **Kind**: `const`
- **Signature**: `{ readonly 'features__lumen_radiance_cache/001': string; readonly 'features__lumen_radiance_cache/002': string; readonly 'features__lumen_radiance_cache/003': string; readonly 'features__lumen_radian…`
- **Summary**: Authoritative externalized `.wgsl` assets formerly inlined inside `render-kernel/src/pipeline/`.

### PipelineGroup2Contract

- **Kind**: `type`
- **Signature**: `type PipelineGroup2Contract = 'mesh' | 'skin' | 'cluster' | 'skin-cluster'`

### PLANAR_REFLECTION_COMPOSITE_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### PLANAR_REFLECTION_COMPOSITE_PACKED_WGSL

- **Kind**: `const`
- **Signature**: `string`

### PLANAR_REFLECTION_COMPOSITE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority Planar Reflection composite WGSL composed from `planar-reflection.wgsl` + `planar-reflection-composite.wgsl`.

### PLANAR_REFLECTION_WGSL

- **Kind**: `const`
- **Signature**: `string`

### PMREM_ARRAY_SAMPLING_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority CubeUV PMREM array sampling helpers from `ibl-pmrem.wgsl`.

### POINTS_LINES_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative standalone kernel WGSL composed directly from points-lines.wgsl + texture-coordinates.wgsl.

### POST_SCENE_COLOR_HALF_WGSL

- **Kind**: `const`
- **Signature**: `string`

### PREDEPTH_FRAGMENT_ENTRY

- **Kind**: `const`
- **Signature**: `"fs_depth_masked"`

### preferredMaterialShaderTemplateVariant

- **Kind**: `function`
- **Signature**: `(entry: MaterialShaderManifestEntry, constraints: Readonly<Record<string, boolean>>, preferences: readonly VariantPreference[]) => MaterialShaderManifestVariant | undefined`
- **Summary**: Rank legal template rows by nonnegative weights on distinct axes.

### PREINTEGRATED_SKIN_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority 297-entry preintegrated skin transfer LUT + subsurface transmission from `brdf.wgsl`.

### PreparedMaterialShaderTemplate

- **Kind**: `interface`
- **Signature**: `interface PreparedMaterialShaderTemplate { selectAddress?; select }`

| Member | Required | Type |
|---|---|---|
| `selectAddress` | no | `(request: MaterialShaderSelection, address: MaterialProgramAddress) => Result< \| { readonly program: MaterialShaderTemplateProgram…` |
| `select` | yes | `(request: MaterialShaderSelection) => Result<MaterialShaderSelectionResult \| undefined, ShaderErr…` |

### PreparedTemplateProgram

- **Kind**: `interface`
- **Signature**: `interface PreparedTemplateProgram { program; programIdentity; selection; selectionKey; sourceDigest; artifact }`
- **Summary**: Optional compiler output for one exact recipe and complete variant selection.

| Member | Required | Type |
|---|---|---|
| `program` | yes | `string` |
| `programIdentity` | yes | `string` |
| `selection` | yes | `Readonly<Record<string, boolean>>` |
| `selectionKey` | yes | `string` |
| `sourceDigest` | yes | `string` |
| `artifact` | yes | `ShaderProgramCompilation` |

### prepareMaterialShaderTemplateVariant

- **Kind**: `function`
- **Signature**: `(variant: MaterialShaderManifestVariant) => Result<boolean, ShaderError>`
- **Summary**: Request CPU preparation for this selected row.

### projectStandardCoverageDefines

- **Kind**: `function`
- **Signature**: `(defines: Record<string, boolean>) => void`

### publishShaderProgramTemplates

- **Kind**: `function`
- **Signature**: `(templates: ReadonlyMap<string, ShaderProgramTemplate>) => Result<ShaderTemplateLibrary, ShaderError>`
- **Summary**: Modules are published once; recipes contain references and feature rules, never final variants.

### rayMaterialContract

- **Kind**: `function`
- **Signature**: `(asset: MaterialAsset, context?: RaySurfaceProgram["context"]) => string`

### RayMaterialError

- **Kind**: `interface`
- **Signature**: `interface RayMaterialError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'ray-material-unsupported'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly material: string; readonly source: string; readonly requirement: string; }` |

### rayMaterialFailure

- **Kind**: `function`
- **Signature**: `(material: string, source: string, requirement: string) => Result<never, RayMaterialError>`

### rayMaterialNeedsCoverage

- **Kind**: `function`
- **Signature**: `(asset: { readonly passes?: readonly MaterialPass[] | undefined; readonly surface?: MaterialAsset["surface"]; readonly parameters?: MaterialAsset["parameters"]; readonly values?: MaterialAsset["value…`
- **Summary**: Custom Surface coverage remains conservative even when alphaCutoff is zero.

### RaySurfaceProgram

- **Kind**: `interface`
- **Signature**: `interface RaySurfaceProgram { context; wgsl; paramSchema; contract; sourceClosureDigest }`
- **Summary**: Build-produced opaque or masked Surface program; there is no runtime compiler or registry.

| Member | Required | Type |
|---|---|---|
| `context` | yes | `'ray-hit' \| 'raster-probe' \| 'card-capture'` |
| `wgsl` | yes | `string` |
| `paramSchema` | yes | `readonly ParamSchemaEntry[]` |
| `contract` | yes | `string` |
| `sourceClosureDigest` | yes | `string` |

### readShaderManifestPublication

- **Kind**: `function`
- **Signature**: `(value: unknown) => Promise<unknown>`
- **Summary**: Verify source bytes before ShaderRegistry's atomic validation.

### readShaderProgramTemplates

- **Kind**: `function`
- **Signature**: `(input: unknown) => Result<ReadonlyMap<string, AdmittedShaderProgramTemplate>, ShaderError>`
- **Summary**: Verify the complete wire library before publishing a single program declaration.

### RegisteredMaterialShaderEntry

- **Kind**: `interface`
- **Signature**: `interface RegisteredMaterialShaderEntry { paramSchemaProjection; program }`
- **Summary**: Registry-owned runtime shape published after immutable schema admission.

| Member | Required | Type |
|---|---|---|
| `paramSchemaProjection` | yes | `ImmutableParamSchemaProjection` |
| `program` | yes | `MaterialShaderProgram` |

### RENDER_WGSL_ASSETS

- **Kind**: `const`
- **Signature**: `{ readonly 'assembly__ui_compositor/001': string; readonly 'assembly__viewport_hit_proxy/001': string; readonly 'cloud__kernel_feature/001': string; readonly 'cloud__kernel_feature/002': string; read…`
- **Summary**: Authoritative externalized `.wgsl` assets formerly inlined inside `packages/render/src/` (including Water & Cloud).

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

### retainMaterialRuntimeArtifact

- **Kind**: `function`
- **Signature**: `(artifact: MaterialRuntimeArtifact) => MaterialRuntimeArtifact`
- **Summary**: An explicitly owned artifact may restore its already-validated transport bytes on cold access.

### SCENE_TEMPORAL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SCENE_VELOCITY_INSTANCED_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Instanced per-object scene velocity writer reading current & previous per-instance mat4s from slot 1 (WebGPU & WebGL2).

### SCENE_VELOCITY_MASKED_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Alpha-masked scene velocity writer with forward-opaque parity UV cutout discard and single-varying `clipDelta`.

### SCENE_VELOCITY_RECONSTRUCTION_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SCENE_VELOCITY_SKINNED_UNIFORM_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: WebGL2-compatible skinned scene velocity writer using dual 128-joint uniform palettes (`currJoints` & `prevJoints`, single-varying `clipDelta`).

### SCENE_VELOCITY_SKINNED_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Skinned scene velocity writer using dual storage joint palettes (`currJoints` & `prevJoints`, single-varying `clipDelta`).

### SCENE_VELOCITY_WITH_DEPTH_OVERRIDE

- **Kind**: `const`
- **Signature**: `"64009"`

### SCENE_VELOCITY_WRITER_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative per-object scene velocity raster writer consuming scene-temporal.wgsl (Reverse-Z, R32Uint, single-varying clipDelta).

### SCREEN_PROBE_CANDIDATE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SDF_INSTANCE_WORD_GUARDS_WGSL

- **Kind**: `const`
- **Signature**: `"\nfn sdfInstanceMask(row:u32) -> u32 { return sdfInstanceWord(row,19u); }\nfn sdfInstanceFloatUsable(word:u32) -> bool {\n let magnitude=word&0x7fffffffu;\n return magnitude==0u || (magnitude>=0x008…`
- **Summary**: Binding-free raw Instance admission.

### SDF_MESH_DF_APPROX_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct SdfMeshDfPolicy { receiverBiasVoxels:f32, expansionVoxels:f32, maxErrorVoxels:f32 }\n`
- **Summary**: Prototype visibility policy, not a canonical primitive-intersection contract.

### SDF_MESH_MARCH_STATE

- **Kind**: `const`
- **Signature**: `{ readonly clear: 0; readonly nearBand: 1; readonly unknown: 2; readonly budget: 3; }`
- **Summary**: Per-row surface-interval outcomes, never Scene visibility or Card readiness.

### SDF_MESH_MARCH_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SDF_SCENE_TEXTURE_LAYOUT

- **Kind**: `const`
- **Signature**: `{ readonly magic: 1180193620; readonly version: 1; readonly headerWords: 16; readonly instanceWords: 36; }`
- **Summary**: Transport of the existing canonical pools, independent of geometry eligibility.

### SDF_SCENE_TEXTURE_READ_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Binding-free adapter for SDF_SURFACE_POOL_WGSL.

### SDF_SURFACE_BOUNDS_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Clear-only enclosure query: 0 every Mesh leaf box excluded, 1 a possible leaf enclosure, 2 unavailable, 3 exhausted.

### SDF_SURFACE_CANDIDATE_STATE

- **Kind**: `const`
- **Signature**: `{ readonly indexed: 0; readonly fullRoster: 1; readonly unknown: 2; }`

### SDF_SURFACE_CANDIDATES_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Fragment composed with the existing complete surface TRACE and raw word guards, once each.

### SDF_SURFACE_INTERSECTION_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Complete conservative primitive query module.

### SDF_SURFACE_LOCAL_RAY_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Complete raw-affine exact module; consumers must not append the primitive again.

### SDF_SURFACE_MARCH_FOUNDATION_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Binding-free foundation for a future bounded SDF marcher.

### SDF_SURFACE_POOL_LAYOUT

- **Kind**: `const`
- **Signature**: `{ readonly magic: 1397966416; readonly version: 4; readonly indexedVersion: 2147483652; readonly candidateMagic: 1396916822; readonly candidateFooterWords: 8; readonly sceneWords: 4; readonly rowWord…`
- **Summary**: Private GPU packet layout, independent of the asset codec and cook generation.

### SDF_SURFACE_POOL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Binding-free integer decoder.

### SDF_SURFACE_ROOT_PREPARATION_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Complete triangle-free preparation module; append only transport/dispatch.

### SDF_SURFACE_ROOT_PREPARE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SDF_SURFACE_ROOT_REQUEST_BYTES

- **Kind**: `const`
- **Signature**: `96`
- **Summary**: Six vec4u words per Screen ray.

### SDF_SURFACE_ROOT_REQUEST_WGSL

- **Kind**: `const`
- **Signature**: `"struct SdfSurfaceRootRequest {\n expected:vec4u, control:vec4u, payload:array<vec4u,4>\n}\nfn sdfSurfaceRootRequestEmpty(world:SdfSurfaceRay,mask:u32,budget:u32,expected:vec4u,context:vec2u) -> SdfS…`

### SDF_SURFACE_TRACE_HINTED_RECEIVER_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Screen-only certified endpoint hint.

### SDF_SURFACE_TRACE_RECEIVER_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Strict World traversal consumes a caller-qualified primitive contact (1) or an outward Card box contact (2) after charging its root.

### SDF_SURFACE_TRACE_ROOT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Private Screen continuation variant.

### SDF_SURFACE_TRACE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Full nearest-hit module over the original charged ray and result policy.

### SDF_SURFACE_TRACE_WITH_BOUNDS_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Both policies over one word-fetch transport, with common code defined once.

### sdfSurfaceCandidatesWgsl

- **Kind**: `function`
- **Signature**: `(metered?: boolean) => string`
- **Summary**: The rendering estimator pays every visited row/node before testing it.

### selectShaderProgramDefines

- **Kind**: `function`
- **Signature**: `(admitted: AdmittedShaderProgramTemplate, selection: Readonly<Record<string, boolean>>) => Result<{ readonly key: string; readonly defines: Readonly<Record<string, boolean>>; }, ShaderError>`
- **Summary**: Exact feature admission never enumerates a Cartesian product or chooses a fallback.

### selectStandardOutputV2EntryPoint

- **Kind**: `function`
- **Signature**: `(stage: StandardOutputV2StageSelection) => StandardOutputV2EntryPoint`
- **Summary**: Select the authoritative `standard-output-v2.wgsl` fragment entry point for a physical pass.

### SHADER_MANIFEST_PUBLICATION_VERSION

- **Kind**: `const`
- **Signature**: `"6.0.0"`

### SHADER_PROJECT_MANIFEST_VERSION

- **Kind**: `const`
- **Signature**: `"8.0.0"`

### SHADER_TEMPLATE_MANIFEST_VERSION

- **Kind**: `const`
- **Signature**: `"7.0.0"`

### ShaderCatalog

- **Kind**: `class`
- **Signature**: `class ShaderRegistry { forkForDevice(), shaderTemplateSources(), materialTemplateModuleSource(), #fetchManifestText(), #initializeProgramCompiler(), initializeMaterialTemplateCompiler(), prepareMaterialTemplate(), prepareMaterialTemplateFromInitializedCompiler() }`

### ShaderCatalogDevice

- **Kind**: `interface`
- **Signature**: `interface ShaderRegistryDevice { createShaderModule }`
- **Summary**: Device dependency-injection interface — ShaderRegistry does not directly depend on `the WebGPU device owner` (physical isolation); the caller (engine or tests) supplies a device-like object that imple

| Member | Required | Type |
|---|---|---|
| `createShaderModule` | yes | `(desc: { readonly code: string; readonly label?: string \| undefined; }) => Result<ShaderModule, RhiError>` |

### ShaderCatalogOptions

- **Kind**: `interface`
- **Signature**: `interface ShaderRegistryOptions { device?; programCompiler?; prepareProgramCompiler?; manifestUrl; readText? }`

| Member | Required | Type |
|---|---|---|
| `device` | no | `ShaderRegistryDevice` |
| `programCompiler` | no | `ShaderProgramCompiler` |
| `prepareProgramCompiler` | no | `() => Promise<ShaderResult<ShaderProgramCompiler, ShaderError>>` |
| `manifestUrl` | yes | `string \| undefined` |
| `readText` | no | `(url: string) => Promise<string>` |

### shaderCompilerProfilesEqual

- **Kind**: `function`
- **Signature**: `(left: ShaderCompilerProfile, right: ShaderCompilerProfile) => boolean`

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

### ShaderProgramCompilation

- **Kind**: `interface`
- **Signature**: `interface ShaderProgramCompilation { forwardFog?; manifestEntry; uvSetCount; receipt? }`

| Member | Required | Type |
|---|---|---|
| `forwardFog` | no | `'height-vertex/1'` |
| `manifestEntry` | yes | `ManifestEntry` |
| `uvSetCount` | yes | `number` |
| `receipt` | no | `MaterialProgramAbi` |

### ShaderProgramCompiler

- **Kind**: `interface`
- **Signature**: `interface ShaderProgramCompiler { profile; compile; compileAsync?; prepareMaterial? }`
- **Summary**: Initialized portable compiler.

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `ShaderCompilerProfile` |
| `compile` | yes | `(template: ShaderProgramTemplate, defines: Readonly<Record<string, boolean>>) => Result<ShaderProgramCompilation, ShaderError>` |
| `compileAsync` | no | `(template: ShaderProgramTemplate, defines: Readonly<Record<string, boolean>>) => Promise<Result<ShaderProgramCompilation, ShaderError>>` |
| `prepareMaterial` | no | `(template: MaterialShaderTemplate) => Result<PreparedMaterialShaderTemplate, ShaderError>` |

### ShaderProgramOptions

- **Kind**: `interface`
- **Signature**: `interface ShaderProgramOptions { computeEntry?; renderEntries?; defines?; generatedParameters?; surfaceModel?; surfaceModule?; dynamicOffsets? }`
- **Summary**: Serializable compiler inputs.

| Member | Required | Type |
|---|---|---|
| `computeEntry` | no | `string` |
| `renderEntries` | no | `{ readonly vertex: string; readonly fragment?: string; readonly colorFormats?: readonly GPUTextureF…` |
| `defines` | no | `Readonly<Record<string, boolean>>` |
| `generatedParameters` | no | `string` |
| `surfaceModel` | no | `MaterialSurfaceModel` |
| `surfaceModule` | no | `string` |
| `dynamicOffsets` | no | `readonly { readonly group: number; readonly binding: number }[]` |

### ShaderProgramTemplate

- **Kind**: `interface`
- **Signature**: `interface ShaderProgramTemplate { schemaVersion; compilerProfile; source; imports; options?; axes; engine? }`
- **Summary**: The wire input is source, never a pre-expanded variant or a GPU object.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'shader-program-template/1'` |
| `compilerProfile` | yes | `ShaderCompilerProfile` |
| `source` | yes | `string` |
| `imports` | yes | `Readonly<Record<string, string>>` |
| `options` | no | `ShaderProgramOptions` |
| `axes` | yes | `readonly string[]` |
| `engine` | no | `{ readonly identifier?: string; readonly paramSchema: readonly ParamSchemaEntry[]; readonly pointSh…` |

### ShaderRegistry

- **Kind**: `class`
- **Signature**: `class ShaderRegistry { forkForDevice(), shaderTemplateSources(), materialTemplateModuleSource(), #fetchManifestText(), #initializeProgramCompiler(), initializeMaterialTemplateCompiler(), prepareMaterialTemplate(), prepareMaterialTemplateFromInitializedCompiler() }`

### ShaderRegistryDevice

- **Kind**: `interface`
- **Signature**: `interface ShaderRegistryDevice { createShaderModule }`
- **Summary**: Device dependency-injection interface — ShaderRegistry does not directly depend on `the WebGPU device owner` (physical isolation); the caller (engine or tests) supplies a device-like object that imple

| Member | Required | Type |
|---|---|---|
| `createShaderModule` | yes | `(desc: { readonly code: string; readonly label?: string \| undefined; }) => Result<ShaderModule, RhiError>` |

### ShaderRegistryOptions

- **Kind**: `interface`
- **Signature**: `interface ShaderRegistryOptions { device?; programCompiler?; prepareProgramCompiler?; manifestUrl; readText? }`

| Member | Required | Type |
|---|---|---|
| `device` | no | `ShaderRegistryDevice` |
| `programCompiler` | no | `ShaderProgramCompiler` |
| `prepareProgramCompiler` | no | `() => Promise<ShaderResult<ShaderProgramCompiler, ShaderError>>` |
| `manifestUrl` | yes | `string \| undefined` |
| `readText` | no | `(url: string) => Promise<string>` |

### shaderSourceDigestInput

- **Kind**: `function`
- **Signature**: `(fragmentDigests: readonly Uint8Array[]) => Uint8Array<ArrayBuffer>`
- **Summary**: A source identity commits to ordered, individually verified UTF-8 fragments.

### ShaderTemplateLibrary

- **Kind**: `interface`
- **Signature**: `interface ShaderTemplateLibrary { schemaVersion; compilerProfile; sources; programs }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'shader-template-library/1'` |
| `compilerProfile` | yes | `ShaderCompilerProfile` |
| `sources` | yes | `Readonly<Record<string, string>>` |
| `programs` | yes | `Readonly< Record< string, { readonly source: string; readonly imports: Readonly<Record<string, stri…` |

### ShaderTemplateManifest

- **Kind**: `interface`
- **Signature**: `interface ShaderTemplateManifest { schemaVersion; library; preparedPrograms?; entries; materialShaders }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof SHADER_TEMPLATE_MANIFEST_VERSION` |
| `library` | yes | `ShaderTemplateLibrary` |
| `preparedPrograms` | no | `readonly PreparedTemplateProgram[]` |
| `entries` | yes | `readonly { readonly hash: string; readonly role?: ShaderBuiltinRole; readonly identifier: string; r…` |
| `materialShaders` | yes | `readonly { readonly identifier: string; readonly sourcePath: string; readonly paramSchema?: string;…` |

### shaderTemplateVariantEntry

- **Kind**: `function`
- **Signature**: `(entry: ManifestEntry, variant: MaterialShaderManifestVariant) => ManifestEntry | undefined`
- **Summary**: Preserve the selected source/reflection owner without reading the primary program.

### SINGLE_LAYER_MEDIUM_MSAA_PAIRED_COLOR_WGSL

- **Kind**: `const`
- **Signature**: `"\n\nstruct FullscreenOutput {\n @builtin(position) position : vec4<f32>,\n}\n\n@group(1) @binding(0) var sourceColor : texture_multisampled_2d<f32>;\n@group(1) @binding(1) var sourceSampler : sample…`
- **Summary**: Resolve the color of the nearest hardware-depth sample.

### SINGLE_LAYER_MEDIUM_MSAA_PAIRED_WGSL

- **Kind**: `const`
- **Signature**: `"\n\nstruct FullscreenOutput {\n @builtin(position) position : vec4<f32>,\n}\n\n@group(1) @binding(0) var sourceColor : texture_multisampled_2d<f32>;\n@group(1) @binding(1) var sourceSampler : sample…`
- **Summary**: One depth scan publishes both outputs from the same MSAA sample.

### SINGLE_LAYER_MEDIUM_MSAA_RAW_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `"\n\nstruct FullscreenOutput {\n @builtin(position) position : vec4<f32>,\n}\n\n@group(1) @binding(0) var sourceColor : texture_multisampled_2d<f32>;\n@group(1) @binding(1) var sourceSampler : sample…`
- **Summary**: Resolve the nearest hardware depth.

### SINGLE_LAYER_MEDIUM_RAW_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct FullscreenOutput {\n @builtin(position) position : vec4<f32>,\n}\n\n@group(1) @binding(0) var sourceColor : texture_2d<f32>;\n@group(1) @binding(1) var sourceSampler : sampler;\n@group(1) @…`
- **Summary**: Renderer-owned raw-depth copy used by the single-layer medium producer.

### SINGLE_LAYER_WATER_GBUFFER_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SINGLE_LAYER_WATER_OPTICS_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SINGLE_LAYER_WATER_SURFACE_V1_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-source authoritative `SingleLayerWaterSurfaceInput` / `SingleLayerWaterSurfaceData` ABI.

### SINGLE_LAYER_WATER_WAVES_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SINGLE_LAYER_WATER_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-source authoritative Single-Layer Water WGSL module (`single-layer-water.wgsl`).

### skinDualQuaternionWgsl

- **Kind**: `function`
- **Signature**: `(slots: readonly [string, string, string, string], weights: string, assign: (matrix: string) => string, indent?: string) => string`
- **Summary**: Returns WGSL statements that, when the first slot is a dual-quaternion slot, blend the four slots and pass the equivalent affine matrix to `assign`.

### SKY_SH_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SMAA_BLEND_ENCODE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SMAA_BLEND_PASS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SMAA_BLEND_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SMAA_EDGES_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority SMAA 1x Medium edge, weight, and neighborhood-blend WGSL passes.

### SMAA_WEIGHTS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SPECULAR_AA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_COMPOSE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred SSR compose (`vs_ssr_compose`, `fs_ssr_compose`), composed verbatim from `ssr-compose.wgsl`.

### SSR_FORWARD_HZB_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Forward HZB SSR shader (4x MSAA depth), using `ssr-ray.wgsl` + `ssr-forward.wgsl`.

### SSR_FORWARD_HZB_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Forward HZB SSR shader (single-sample depth), using `ssr-ray.wgsl` + `ssr-forward.wgsl`.

### SSR_HIT_COLOR_DOWNSAMPLE_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct VertexOutput { @builtin(position) position : vec4<f32>, @location(0) uv : vec2<f32> };\n@group(0) @binding(0) var scene : texture_2d<f32>;\n@group(0) @binding(1) var sceneSampler : sampler;…`
- **Summary**: Half-res linear scene color downsample / previous-frame scene color history snapshot (`vs_main` / `fs_main`), matching `ssr/scene-color-input.ts`.

### SSR_REFLECTION_MIP_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Confidence-premultiplied SSR reflection roughness-mip reducer (`ssr_reflection_mip`).

### SSR_SHADER_MODULES

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly trace: "forgeax_ssr::trace"; }>`
- **Summary**: Stable build-time module ids for the M1 spatial SSR artifact set.

### SSR_TEMPORAL_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HZB SSR temporal resolve (`ssr_temporal`), composed verbatim from `ssr-temporal.wgsl`.

### SSR_TRACE_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HZB SSR compute trace (`ssr_trace`), composed verbatim from `depth-pyramid-sample.wgsl` + `standard-gbuffer.wgsl` + `scene-temporal.wgsl` + `ssr-ray.wgsl` + `ssr-trace.wgsl`.

### STANDARD_DERIVED_LAYOUT_PROJECTIONS

- **Kind**: `const`
- **Signature**: `readonly [{ readonly mode: "shared-transmission"; readonly resource: "transmissionTexture"; readonly sampler: "transmissionSampler"; readonly host: "metallicTexture"; }, { readonly mode: "shared-tran…`
- **Summary**: Standard derived layout projections.

### STANDARD_DIRECT_DFG_LUT_BINDING

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: The optional engine-owned DFG texture follows every reserved physical map pair.

### STANDARD_ENV_BRDF_LUT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority `ENV_BRDF_LUT` and `DIRECT_DFG_LUT` texture lookup helpers composed from `ibl-sampling.wgsl` and `brdf.wgsl` (designed to pair cleanly with `APPROXIMATE_DIRECT_DFG_WGSL`).

### STANDARD_GBUFFER_OUTPUT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority Full & Compact GBuffer encoders (`GBufferOutput`, `CompactGBufferOutput`, `encodeStandardSubsurfaceRadius`, `compactSubsurfaceCustomData`, `encodeStandardGBuffer`, `encodeCompactStand

### STANDARD_GBUFFER_WGSL

- **Kind**: `const`
- **Signature**: `string`

### STANDARD_OBJECT_SPACE_NORMAL_BIT

- **Kind**: `const`
- **Signature**: `number`

### STANDARD_ORM_REUSE_BIT

- **Kind**: `const`
- **Signature**: `number`

### STANDARD_ORM_REUSE_OVERRIDE

- **Kind**: `const`
- **Signature**: `"64004"`
- **Summary**: Fragment-only selector for shared ORM.

### STANDARD_OUTPUT_CANDIDATE_BYTE_SIZE

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: Byte size of the `@group(0)

### STANDARD_OUTPUT_CANDIDATE_FLOATS

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Float count of the `@group(0)

### STANDARD_OUTPUT_CORE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority output gamut, tone mapping (including UE Filmic #5694 and Reinhard Extended whitePoint #5709), sRGB codec, 3D LUT sampler, and grain hash composed directly from `output-encoding.wgsl`

### STANDARD_OUTPUT_NEUTRAL_CANDIDATE

- **Kind**: `const`
- **Signature**: `readonly [number, number, number, number]`
- **Summary**: Neutral `StandardOutputCandidate` values (`exposureMultiplier=1, ev100=0, avgLum=0.18, valid=0`).

### STANDARD_OUTPUT_V2_DITHER_POLICY

- **Kind**: `const`
- **Signature**: `{ readonly off: 0; readonly atFinish: 1; readonly atEncoding: 2; }`
- **Summary**: Dither policy words stored in `StandardOutputV2Params.policy.z`.

### STANDARD_OUTPUT_V2_ENTRY_POINTS

- **Kind**: `const`
- **Signature**: `{ readonly grade: "fs_grade"; readonly gradeBloom: "fs_grade_bloom"; readonly gradeLut: "fs_grade_lut"; readonly gradeLutBloom: "fs_grade_lut_bloom"; readonly encode: "fs_encode"; readonly smaaEncode…`
- **Summary**: Consolidated fragment entry points published by `standard-output-v2.wgsl`.

### STANDARD_OUTPUT_V2_GAMUT

- **Kind**: `const`
- **Signature**: `{ readonly srgb: 0; readonly displayP3: 1; }`
- **Summary**: Output gamut words stored in `StandardOutputV2Params.policy.x`.

### STANDARD_OUTPUT_V2_PARAMS_FLOATS

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Number of 32-bit words in the 160-byte `StandardOutputV2Params` UBO.

### STANDARD_OUTPUT_V2_PARAMS_LAYOUT

- **Kind**: `const`
- **Signature**: `{ readonly byteSize: 160; readonly exposureToneOffset: 0; readonly whiteBalanceOffset: 16; readonly fringeLutOffset: 64; readonly bloomOffset: 80; readonly vignetteOffset: 96; readonly vignetteColorO…`
- **Summary**: Native Grade/Final uniforms; independent of the published 32-byte V1 tone ABI.

### STANDARD_OUTPUT_V2_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Self-contained single-authority `standard-output-v2.wgsl` module composed directly from `common.wgsl`, `output-encoding.wgsl`, `tone-mapping.wgsl`, `smaa-blend.wgsl`, and `standard-output-v2.wgsl`.

### STANDARD_PARALLAX_DISPLACEMENT_BIT

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: `displacementMode` parallax: the height map offsets fragment UVs instead of vertices.

### STANDARD_PARALLAX_HEIGHT_DEFINE

- **Kind**: `const`
- **Signature**: `"PARALLAX_HEIGHT_FRAGMENT_AVAILABLE"`
- **Summary**: Compile define of an available fragment height binding; shared transmission withdraws it.

### STANDARD_PARALLAX_HEIGHT_PAIR

- **Kind**: `const`
- **Signature**: `{ readonly mode: "parallax"; readonly resource: "displacementTexture"; readonly host: "metallicTexture"; }`
- **Summary**: The derived fragment height binding of `displacementMode: 'parallax'`.

### STANDARD_PBR_ALPHA_CUTOFF_DEFAULT

- **Kind**: `const`
- **Signature**: `0`

### STANDARD_PBR_ARTIFACT_RECEIPT

- **Kind**: `const`
- **Signature**: `MaterialProgramAbi`
- **Summary**: The single producer receipt shared by direct and scene-index Standard PBR.

### STANDARD_PBR_SKIN_ARTIFACT_RECEIPT

- **Kind**: `const`
- **Signature**: `MaterialProgramAbi`
- **Summary**: Skinned Standard PBR keeps the material receipt identity and adds palette ABI.

### STANDARD_PHYSICAL_BINDING_START

- **Kind**: `const`
- **Signature**: `48`
- **Summary**: Physical maps follow the fixed scene-material (46) and global-prefilter (47) slots.

### STANDARD_PHYSICAL_TEXTURE_FIELDS

- **Kind**: `const`
- **Signature**: `readonly ["clearcoatTexture", "clearcoatRoughnessTexture", "clearcoatNormalTexture", "anisotropyTexture", "sheenColorTexture", "sheenRoughnessTexture", "iridescenceTexture", "iridescenceThicknessText…`
- **Summary**: Physical texture slots are part of the Standard root vocabulary, not a renderer or compiler inventory.

### STANDARD_PIPELINE_PARAM_SCHEMA

- **Kind**: `const`
- **Signature**: `readonly ParamSchemaEntry[]`
- **Summary**: Canonical boot-time user region for the shared Standard material BGL.

### STANDARD_PLANAR_REFLECTION_TEXTURE_BINDING

- **Kind**: `const`
- **Signature**: `36`
- **Summary**: The optional PlanarReflection target and its projection uniform follow the DFG texture.

### STANDARD_PLANAR_REFLECTION_UNIFORM_BINDING

- **Kind**: `const`
- **Signature**: `37`

### STANDARD_SAMPLE_REUSE

- **Kind**: `const`
- **Signature**: `readonly [...({ shift: number; width: number; target: "metallicTexture"; sources: readonly ["metallicRoughnessTexture"]; } | { shift: number; width: number; target: "roughnessTexture"; sources: reado…`
- **Summary**: The CPU value carries one extra bit, split into an independent fragment override.

### STANDARD_SHADOW_RECEPTION_OVERRIDE

- **Kind**: `const`
- **Signature**: `"64002"`
- **Summary**: View-level shadow reception.

### STANDARD_SHARED_TRANSMISSION_DEFINE

- **Kind**: `const`
- **Signature**: `"TRANSMISSION_SHARED_SLOTS"`

### STANDARD_SHARED_TRANSMISSION_SLOTS

- **Kind**: `const`
- **Signature**: `({ readonly mode: "shared-transmission"; readonly resource: "transmissionTexture"; readonly sampler: "transmissionSampler"; readonly host: "metallicTexture"; } | { readonly mode: "shared-transmission…`

### STANDARD_SURFACE_DISCARD_CLIPPING_AXIS

- **Kind**: `const`
- **Signature**: `"CLIPPING_PLANES"`
- **Summary**: Compile-time axis for camera view clipping planes.

### STANDARD_SURFACE_DISCARD_LOD_AXIS

- **Kind**: `const`
- **Signature**: `"LOD_DITHER"`
- **Summary**: The compile-time source macro axis that keeps LOD-fade and view-clipping discards.

### STANDARD_SURFACE_DISCARD_LOD_COVERAGE

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: The visible item may carry a nonzero dithered LOD crossfade.

### STANDARD_SURFACE_DISCARD_VIEW_CLIPPING

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: The view may carry world-space camera clipping planes.

### STANDARD_SURFACE_DISCARDS_OVERRIDE

- **Kind**: `const`
- **Signature**: `"64001"`
- **Summary**: Pipeline-request key that carries the surface discard facts (bit set below) from the raster class to the shader spec.

### STANDARD_TEXTURE_MASK_OVERRIDE

- **Kind**: `const`
- **Signature**: `"64000"`
- **Summary**: Numeric WGSL override ID, stable across Naga symbol mangling.

### STANDARD_TONEMAP_CORE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority tone mapping, output gamut, and sRGB OETF composed directly from `common.wgsl`, `output-encoding.wgsl`, and `tone-mapping.wgsl` (shared by both `standard-output-v2` and inline `direct

### STANDARD_TRANSMISSION_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority transmission refraction, thickness, Beer-Lambert, and backdrop sampling WGSL from `standard-lighting.wgsl`.

### STANDARD_TRIPLANAR_PROJECTION_BIT

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Projection selectors above the sample-reuse selectors.

### standardCoverageTextureMask

- **Kind**: `function`
- **Signature**: `(mask: number, projected?: boolean) => number`
- **Summary**: Coverage can reuse Base Color, and its only vertex map is displacement.

### standardLeanInputDefines

- **Kind**: `function`
- **Signature**: `(defines: Readonly<Record<string, boolean>> | undefined, program?: "surface" | "shadow-caster") => Readonly<Record<string, boolean>>`
- **Summary**: Define overrides for the lean-input row: the material reads UV0 only and no object basis or object-space position, so the vertex stage neither fetches nor interpolates UV1-7, the flat basis or positio

### standardLeanInputMaskCompatible

- **Kind**: `function`
- **Signature**: `(mask: number) => boolean`
- **Summary**: Whether a Standard override mask (presence + projection selectors) can use the lean-input row: no triplanar / object-space normal projection (they read positionOS and the object basis) and no parallax

### standardMaskHasBit

- **Kind**: `function`
- **Signature**: `(mask: number, bit: number) => boolean`
- **Summary**: Read one mask bit as unsigned.

### StandardOutputKernelOptions

- **Kind**: `interface`
- **Signature**: `interface StandardOutputKernelOptions { withColorLut?; linearLdr?; entryPoint?; glareBinding?; aeCandidateKind? }`
- **Summary**: Legacy options shape retained for Phase 2 migration compatibility while callers transition from `buildStandardOutputKernelWgsl` to `STANDARD_OUTPUT_V2_WGSL` / `buildStandardOutputV2KernelWgsl`.

| Member | Required | Type |
|---|---|---|
| `withColorLut` | no | `boolean \| undefined` |
| `linearLdr` | no | `boolean \| undefined` |
| `entryPoint` | no | `string \| undefined` |
| `glareBinding` | no | `3 \| 4 \| undefined` |
| `aeCandidateKind` | no | `'none' \| 'uniform' \| 'texture' \| undefined` |

### StandardOutputV2EntryPoint

- **Kind**: `type`
- **Signature**: `type StandardOutputV2EntryPoint = (typeof STANDARD_OUTPUT_V2_ENTRY_POINTS)[keyof typeof STANDARD_OUTPUT_V2_ENTRY_POINTS]`

### StandardOutputV2KernelOptions

- **Kind**: `interface`
- **Signature**: `interface StandardOutputV2KernelOptions { stage? }`

| Member | Required | Type |
|---|---|---|
| `stage` | no | `StandardOutputV2StageSelection \| undefined` |

### StandardOutputV2StageSelection

- **Kind**: `type`
- **Signature**: `type StandardOutputV2StageSelection = | { readonly kind: 'grade'; readonly bloom?: boolean | undefined; readonly lut?: boolean | undefined; } | { readonly kind: 'encode'; readonly smaa?: boolean | un…`

### standardParallaxSelectable

- **Kind**: `function`
- **Signature**: `(declares: (name: string) => boolean) => boolean`
- **Summary**: A root can march parallax only when it declares the height, its closed mode, the normal map it fades to and the metallic host pair of the derived projection.

### StandardPhysicalTextureField

- **Kind**: `type`
- **Signature**: `type StandardPhysicalTextureField = (typeof STANDARD_PHYSICAL_TEXTURE_FIELDS)[number]`

### standardPhysicalTextureFields

- **Kind**: `function`
- **Signature**: `(schema: readonly { readonly name: string; }[]) => readonly StandardPhysicalTextureField[]`

### standardProjectionMask

- **Kind**: `function`
- **Signature**: `(value: (name: string) => unknown) => number`
- **Summary**: Derive projection selectors from effective `triplanarSpace` / `normalMapSpace` / `displacementMode` values.

### standardSampleReuseMask

- **Kind**: `function`
- **Signature**: `(presenceMask: number, sameSample: (source: string, target: string) => boolean) => number`
- **Summary**: Pack sample reuse into unused high bits of the existing pipeline override.

### standardSharedTransmissionConflicts

- **Kind**: `function`
- **Signature**: `(presenceMask: number) => readonly StandardSharedTransmissionHost[]`
- **Summary**: Authored scalar maps that occupy a shared transmission slot for this presence mask.

### standardSharedTransmissionDefines

- **Kind**: `function`
- **Signature**: `(defines: Readonly<Record<string, boolean>> | undefined) => Readonly<Record<string, boolean>>`
- **Summary**: Define overrides for the one variant that selects shared transmission slots: transmission without the projector and extended-lighting lanes, which the renderer only selects below the dedicated sampled

### StandardSharedTransmissionHost

- **Kind**: `type`
- **Signature**: `type StandardSharedTransmissionHost = (typeof STANDARD_SHARED_TRANSMISSION_SLOTS)[number]['host']`

### standardTextureDefaultMask

- **Kind**: `function`
- **Signature**: `(parameters: readonly { readonly name: string; readonly default?: unknown; }[]) => number`
- **Summary**: An authored default contributes the same bit as an explicitly supplied texture value.

### standardTextureMask

- **Kind**: `function`
- **Signature**: `(schema: readonly ParamSchemaEntry[]) => number`
- **Summary**: Presence follows the authored contract, never asynchronous GPU residency.

### standardTextureValueMask

- **Kind**: `function`
- **Signature**: `(values: Readonly<Record<string, unknown>>, defaults: number) => number`
- **Summary**: Standard texture presence follows defined author values and declaration defaults.

### standardVertexTextureMask

- **Kind**: `function`
- **Signature**: `(mask: number) => number`
- **Summary**: Standard raster vertices only sample the authored displacement map.

### STEREO_COMPOSITE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### STEREO_EYE_BLIT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority Stereo composite and eye-blit WGSL passes.

### stripShaderDirectives

- **Kind**: `function`
- **Signature**: `(source: string, defines: ReadonlySet<string>) => string`
- **Summary**: Resolves `#ifdef` / `#ifndef` / `#else` / `#endif` against `defines` and drops every other directive line, so an import-composed module can be embedded in a self-contained program.

### SUBSURFACE_DIFFUSION_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative Burley normalized subsurface diffusion shader for compact Default GBuffer (`standardSceneNormalLayout = 2u`, 16-profile `compactProfiles` UBO + `materialModel`

### SUBSURFACE_DIFFUSION_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative Burley normalized subsurface diffusion shader (`vs_subsurface`, `fs_subsurface`) composed directly from `standard-gbuffer.wgsl` + `subsurface-diffusion.wgsl` (full GBuffer layout).

### SUBSURFACE_SHADING_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority wrap + back-scatter subsurface transmission (`PREINTEGRATED_SKIN` off) from `brdf.wgsl`.

### supportedVariantDefines

- **Kind**: `function`
- **Signature**: `(axes: readonly string[], constraints?: Defines) => Generator<Record<string, boolean>, void, void>`
- **Summary**: Visit legal selections in true-first publication order without visiting rejected subtrees.

### SURFACE_GEOMETRY_NORMAL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SURFACE_HOST_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative ForgeAX surface host WGSL (`SurfaceVertexInput`, `SurfaceOutput`, `shade_surface_direct_ldr`, and `eval_surface()` extension hook).

### SurfaceV1PreambleSwitches

- **Kind**: `interface`
- **Signature**: `interface SurfaceV1PreambleSwitches { eye?; hair?; thinTranslucent?; subsurface? }`

| Member | Required | Type |
|---|---|---|
| `eye` | no | `boolean \| undefined` |
| `hair` | no | `boolean \| undefined` |
| `thinTranslucent` | no | `boolean \| undefined` |
| `subsurface` | no | `boolean \| undefined` |

### TAA_SCENE_VELOCITY_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Kernel-ready TAA resolve shader using

### TAA_SCENE_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TANGENT_FRAME32_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority 32-bit packed tangent frame decoder (`TangentFrame32`, `decodeTangentFrame32`).

### TBN_FULL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority TBN normal/bump decoding and Gram-Schmidt basis helpers from `tbn.wgsl`.

### TBN_NORMAL_BUMP_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TEXTURE_COORDINATES_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority per-slot UV linear transform and scrolled offset helpers from `texture-coordinates.wgsl`.

### TEXTURE_GENERATOR_VERTEX_ENTRY

- **Kind**: `const`
- **Signature**: `"vs_generator"`
- **Summary**: Vertex ABI shared by build-time generator cooking and native raster consumption.

### TEXTURE_GENERATOR_VERTEX_SOURCE

- **Kind**: `const`
- **Signature**: `"\nstruct ForgeaxGeneratorVertex { @builtin(position) position: vec4<f32>, @location(0) uv: vec2<f32> };\n@vertex fn vs_generator(@builtin(vertex_index) i: u32) -> ForgeaxGeneratorVertex {\n let p = …`

### TEXTURE_GENERATOR_VOLUME_GROUP

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Four R8 texels per invocation, packed for a portable buffer-to-volume copy.

### TEXTURE_GENERATOR_VOLUME_SOURCE

- **Kind**: `const`
- **Signature**: `"\n@group(0) @binding(0) var<storage, read_write> generatorVolume: array<u32>;\n@group(0) @binding(1) var<uniform> generatorExtent: vec4<u32>;\n\n@compute @workgroup_size(4, 4, 4)\nfn cs_generator_vo…`

### THIN_TRANSLUCENT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority 2-pass thin-translucent transmission & radiance blend helpers from `thin-translucent.wgsl`.

### TONEMAP_LUMINANCE_EPSILON

- **Kind**: `const`
- **Signature**: `0.00001`
- **Summary**: Shared luminance epsilon floor for the extended Reinhard tone-map (feat-20260519-tonemap-reinhard-mvp / D-O3).

### TONEMAP_PARAMS_LAYOUT

- **Kind**: `const`
- **Signature**: `{ readonly byteSize: 32; readonly exposureOffset: 0; readonly whitePointOffset: 4; readonly modeOffset: 8; readonly ditherOffset: 12; readonly outputGamutOffset: 16; readonly outputWidthOffset: 24; r…`
- **Summary**: Byte layout of the built-in `TonemapParams` uniform (tonemap.wgsl).

### TONEMAP_SHADER_MODE

- **Kind**: `const`
- **Signature**: `{ readonly none: 0; readonly reinhardExtended: 1; readonly linear: 2; readonly cineon: 3; readonly acesFilmic: 4; readonly agx: 5; readonly neutral: 6; readonly reinhard: 7; readonly ueFilmic: 8; }`
- **Summary**: Numeric mode IDs consumed by the built-in tonemap WGSL module.

### TSR_ANALYZE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_ANALYZE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_CLAMP_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_CLAMP_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_DILATE_FRAGMENT_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_DILATE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_DILATE_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_DILATE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_FLICKER_LUMA_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_FLICKER_LUMA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MEASURE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MEASURE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MOIRE_CLAMP_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MOIRE_CLAMP_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MOIRE_HISTORY_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MOIRE_HISTORY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MOIRE_MEASURE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MOIRE_MEASURE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MOIRE_UPDATE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MOIRE_UPDATE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_MOIRE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_OPAQUE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_OPAQUE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_FRAGMENT_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_HALF_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_HALF_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_LEAN_HALF_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_LEAN_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_REJECT_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_REJECT_FUSED_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_REJECT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RESOLVE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RESOLVE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RESURRECT_CLAMP_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RESURRECT_CLAMP_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RESURRECT_GUIDE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RESURRECT_GUIDE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RESURRECT_MEASURE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RESURRECT_MEASURE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_SPATIAL_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_SPATIAL_WGSL

- **Kind**: `const`
- **Signature**: `string`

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

### VERTEX_DISPLACEMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### violatedVariantPermutationRules

- **Kind**: `function`
- **Signature**: `(defines: Readonly<Record<string, boolean>> | undefined, rules?: readonly VariantPermutationRule[]) => VariantPermutationRule[]`
- **Summary**: The rules a define set violates; empty means the row is published.

### VOLUME_COMPOSITE_KERNEL_2_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### VOLUME_COMPOSITE_KERNEL_2_WGSL

- **Kind**: `const`
- **Signature**: `string`

### VOLUME_COMPOSITE_KERNEL_4_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### VOLUME_COMPOSITE_KERNEL_4_WGSL

- **Kind**: `const`
- **Signature**: `string`

### VOLUME_COMPOSITE_KERNEL_8_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### VOLUME_COMPOSITE_KERNEL_8_WGSL

- **Kind**: `const`
- **Signature**: `string`

### VOLUME_INJECT_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative 4-pass canonical froxel volumetric fog WGSL composed from `volume/volume-*.wgsl`.

### VOLUME_INTEGRATE_KERNEL_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### VOLUME_INTEGRATE_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### VOLUME_TEMPORAL_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### WATER_UNDERWATER_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-source authoritative Underwater Post-Process WGSL (4x `texture_depth_multisampled_2d` + A12 Wave-Hessian caustics).

### WATER_UNDERWATER_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-source authoritative Underwater Post-Process WGSL (1x `texture_depth_2d` + A12 Wave-Hessian caustics).

### withSupportedLeanInputs

- **Kind**: `function`
- **Signature**: `{ (key: string): string; (key: string | undefined): string | undefined; }`
- **Summary**: A pass-level flip (coverage, LOD cross-fade) can move a lean-input key off the published rows; it then selects the general inputs of the same row.
