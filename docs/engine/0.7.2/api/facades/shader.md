# @forgeax/engine/shader

> ForgeAX Engine 0.7.2 · Tier: `game` · 961 exports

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

### ANALYTIC_FOG_1X_WGSL

- **Kind**: `const`
- **Signature**: `string`

### ANALYTIC_FOG_MSAA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### ANALYTIC_FOG_REVERSE_Z_LINEAR_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `string`

### AnalyzedSurfaceV1Module

- **Kind**: `interface`
- **Signature**: `interface AnalyzedSurfaceV1Module { cleanedWgsl; preambleWgsl; hasModule; hasEvaluateSurface; hasDeformVertex; hasFinishSurface; finishReturnsVec4; switches }`

| Member | Required | Type |
|---|---|---|
| `cleanedWgsl` | yes | `string` |
| `preambleWgsl` | yes | `string` |
| `hasModule` | yes | `boolean` |
| `hasEvaluateSurface` | yes | `boolean` |
| `hasDeformVertex` | yes | `boolean` |
| `hasFinishSurface` | yes | `boolean` |
| `finishReturnsVec4` | yes | `boolean` |
| `switches` | yes | `SurfaceV1PreambleSwitches` |

### analyzeSurfaceV1Module

- **Kind**: `function`
- **Signature**: `(rawWgsl: string | undefined, shadingModel: KernelShadingModel, explicitSwitches?: SurfaceV1PreambleSwitches) => AnalyzedSurfaceV1Module`

### applyCustomGroup1Wgsl

- **Kind**: `function`
- **Signature**: `(bindingsWgsl: string, custom?: Kernel4BglCustomSurfaceOptions) => string`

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

### ATMOSPHERE_IBL_PREFILTER_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority GGX FIS specular + cosine-hemisphere irradiance cubemap prefilter shader.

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

### BakedFieldGBufferMode

- **Kind**: `type`
- **Signature**: `type BakedFieldGBufferMode = 'float' | 'packed-full' | 'packed-compact'`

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

### buildBakedFieldCompositeWgsl

- **Kind**: `function`
- **Signature**: `(mode: BakedFieldGBufferMode) => string`

### buildBakedFieldGatherWgsl

- **Kind**: `function`
- **Signature**: `(mode: BakedFieldGBufferMode) => string`

### buildBakedFieldUpsampleWgsl

- **Kind**: `function`
- **Signature**: `(mode: BakedFieldGBufferMode) => string`

### buildBloomDownsampleWgsl

- **Kind**: `function`
- **Signature**: `(levelCount: number) => string`
- **Summary**: Single-dispatch compute box-reduction pyramid for standard compute bloom (`reduce_bloom`).

### buildCapsuleShadowFallbackWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildCapsuleShadowWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildClippingAndAlphaDiscardWgsl

- **Kind**: `function`
- **Signature**: `(key: StandardMaterialProgramKey, forShadow: boolean) => string`

### buildCompactVsOutStructWgsl

- **Kind**: `function`
- **Signature**: `(cfg?: CompactVsOutConfig) => string`

### buildComposedVariantFeatureKey

- **Kind**: `function`
- **Signature**: `(request: MaterialShaderSelection, address: MaterialProgramAddress) => { readonly backend: string; readonly variantFeatureKey: string; }`

### buildCompressedSkinningVertexWgsl

- **Kind**: `function`
- **Signature**: `(jointArrayIdent?: string) => string`

### buildCustomSurfaceSceneVelocityWgsl

- **Kind**: `function`
- **Signature**: `(options: CustomSurfaceSceneVelocityWgslOptions) => string`
- **Summary**: Builds a scene-velocity + Reverse-Z depth shader for a custom `surface_v1` material declaring `deform_vertex` (and optional `deform_vertex_previous`).

### buildDecalGBufferWgsl

- **Kind**: `function`
- **Signature**: `(skinned: boolean) => string`

### buildDepthPyramidFirstLevelNdcWgsl

- **Kind**: `function`
- **Signature**: `(msaa: boolean) => string`

### buildForwardDepthPrepassCustomWgsl

- **Kind**: `function`
- **Signature**: `(custom?: ForwardScreenShadowReceiverCustomOptions) => string`

### buildForwardDirectionalShadowRouteAWgsl

- **Kind**: `function`
- **Signature**: `(options?: ForwardDirectionalShadowRouteAWgslOptions) => string`
- **Summary**: Builds standalone authoritative Route A `#5368` projection WGSL matching `7122a08ab8~1:forward-directional-shadow.wgsl`.

### buildForwardScreenShadowReceiverWgsl

- **Kind**: `function`
- **Signature**: `(custom?: ForwardScreenShadowReceiverCustomOptions) => string`

### buildForwardSsaoUpsampleWgsl

- **Kind**: `function`
- **Signature**: `(fragment: string) => string`

### buildFragmentMaterialSamplingWgsl

- **Kind**: `function`
- **Signature**: `(input: StandardMaterialShaderBuildInput, key: StandardMaterialProgramKey, plan: ResolvedMaterialGroup1Plan, surface: AnalyzedSurfaceV1Module, computeMode?: boolean) => string`

### buildGbufferPackOutputsWgsl

- **Kind**: `function`
- **Signature**: `(key: StandardMaterialProgramKey, plan: ResolvedMaterialGroup1Plan, compact: boolean, compactChannels: boolean, withTemporal: boolean) => { readonly structWgsl: string; readonly packWgsl: string; }`

### buildGroup1DeclarationsWgsl

- **Kind**: `function`
- **Signature**: `(plan: ResolvedMaterialGroup1Plan) => string`

### buildGtaoApplyWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildGtaoDenoiseWgsl

- **Kind**: `function`
- **Signature**: `(axis: "horizontal" | "vertical") => string`

### buildGtaoHorizonWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildKernel4BglCustomCardCaptureWgsl

- **Kind**: `function`
- **Signature**: `(rawOptions: Kernel4BglCustomSurfaceOptions) => string`
- **Summary**: Composes a 4-BGL Lumen Surface Cache Card Capture MRT WGSL program (`albedo`, `normal`, `emissive`) reusing the exact `@group(1)` bindings, vertex deformation, and fragment `evaluate_surface` hook of 

### buildKernel4BglCustomDeferredGbufferWgsl

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomSurfaceOptions, compact?: boolean, withTemporal?: boolean) => string`

### buildKernel4BglCustomGBufferWgsl

- **Kind**: `function`
- **Signature**: `(rawOptions: Kernel4BglCustomSurfaceOptions) => string`
- **Summary**: Composes a 4-BGL G-Buffer MRT WGSL program (`normal`, `diffuse`, `metal_rough`, `roughness`) reusing the exact `@group(1)` bindings, vertex deformation (`positionNode`), and fragment TSL surface evalu

### buildKernel4BglCustomShadowCasterWgsl

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomShadowCasterOptions) => string`

### buildKernel4BglCustomShadowWgsl

- **Kind**: `function`
- **Signature**: `(rawOptions: Kernel4BglCustomSurfaceOptions & { readonly alphaTest?: boolean; readonly fsShadowWgsl?: string; }) => string`
- **Summary**: Composes a 4-BGL depth-only shadow shader reusing the exact `@group(1)` material uniform, custom textures/storage buffers, vertex deformation (`positionNode`), and optional fragment alpha-test (`alpha

### buildKernel4BglCustomSurfaceProgram

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomSurfaceOptions) => SceneShaderSource`
- **Summary**: Composes a custom 4-BGL surface WGSL program sharing the exact View/Scene/Instance bindings, 48-light Cook-Torrance GGX lighting, shadow PCF, HDR IBL, and fog of `WGSL_KERNEL_4BGL_PBR`.

### buildKernel4BglCustomSurfaceWgsl

- **Kind**: `function`
- **Signature**: `(options: Kernel4BglCustomSurfaceOptions) => string`

### buildKernel4BglPbrOitWgsl

- **Kind**: `function`
- **Signature**: `(options?: Kernel4BglPbrOitOptions) => string`
- **Summary**: Builds a real ECS 4-BGL PBR WBOIT shader publishing BOTH `@fragment fn fs_oit` (straight over) and `@fragment fn fs_oit_premultiplied` (premultiplied over) returning `OitOutput`.

### buildKernel4BglPbrProgram

- **Kind**: `function`
- **Signature**: `(options?: Kernel4BglPbrOptions) => SceneShaderSource`
- **Summary**: Parameterized 4-BGL PBR shader builder for capability-gated variants (Route A/B, no-point-shadow, manual LTC, unfogged).

### buildKernel4BglPbrWgsl

- **Kind**: `function`
- **Signature**: `(options?: Kernel4BglPbrOptions) => string`

### buildKernelDeferredLightingWgsl

- **Kind**: `function`
- **Signature**: `(options?: KernelDeferredLightingOptions) => string`
- **Summary**: Builds the authoritative Deferred Lighting WGSL shader aligned with `packages/shader/src/standard-deferred-lighting.wgsl` and Wave A/B/C/D contracts.

### buildKernelUnbiasedShadowCullWgsl

- **Kind**: `function`
- **Signature**: `(skinned: boolean, alphaMap: boolean) => string`
- **Summary**: Texture-only caster used by the Three adapter when shadow culling differs from surface culling.

### buildKernelUniformPbrOitWgsl

- **Kind**: `function`
- **Signature**: `(options?: KernelUniformPbrOitOptions) => string`
- **Summary**: Builds a WebGL2 Uniform-Buffer PBR or Unlit WBOIT shader publishing BOTH `fs_oit` and `fs_oit_premultiplied` returning `OitOutput`.

### buildKernelUniformPbrWgsl

- **Kind**: `function`
- **Signature**: `(options?: KernelUniformPbrOptions) => string`
- **Summary**: Uniform-buffer 3D PBR shader requiring zero storage buffers (WebGL2 WASM & GLES 3.2): - Reverse-Z 2-typed-array shadows (`t_shadow_csm`, `t_shadow_spot`) with GLES manual compare & `-viewZ` CSM select

### buildMotionBlurGatherWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildMotionBlurNeighborMaxWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildMotionBlurTileMaxWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildNonPbrEarlyReturnWgsl

- **Kind**: `function`
- **Signature**: `(key: StandardMaterialProgramKey, plan: ResolvedMaterialGroup1Plan) => string`

### buildOcclusionCullWgsl

- **Kind**: `function`
- **Signature**: `(mode: "test" | "draw" | "retest") => string`

### buildPerLightDirectEvaluationWgsl

- **Kind**: `function`
- **Signature**: `(key: StandardMaterialProgramKey, plan: ResolvedMaterialGroup1Plan) => string`

### buildPortableGlareWgsl

- **Kind**: `function`
- **Signature**: `(entryPoint: string, glareBinding: 3 | 4, hasColorLut: boolean) => string`

### buildPreOpaqueAtmosphereBackgroundWgsl

- **Kind**: `function`
- **Signature**: `(source?: string) => string`

### buildScaledForwardSsaoResolveWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildScaledForwardSsaoWgsl

- **Kind**: `function`
- **Signature**: `(encoding?: ForwardSsaoHzbEncoding) => string`

### buildSharedCompactGbufferAssignWgsl

- **Kind**: `function`
- **Signature**: `(key: StandardMaterialProgramKey, sink: CompactGbufferTargetSink) => string`

### buildSsgiApplyWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildSsgiTemporalWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildSsgiTraceWgsl

- **Kind**: `function`
- **Signature**: `(options: BuildSsgiTraceWgslOptions) => string`

### BuildSsgiTraceWgslOptions

- **Kind**: `interface`
- **Signature**: `interface BuildSsgiTraceWgslOptions { msaaDepth; hasHzb }`

| Member | Required | Type |
|---|---|---|
| `msaaDepth` | yes | `boolean` |
| `hasHzb` | yes | `boolean` |

### buildStandardOutputKernelWgsl

- **Kind**: `function`
- **Signature**: `(_options?: StandardOutputKernelOptions) => string`
- **Summary**: Backward-compatible alias backed by the single-authority `standard-output-v2.wgsl` module.

### buildStandardOutputV2KernelWgsl

- **Kind**: `function`
- **Signature**: `(_options?: StandardOutputV2KernelOptions) => string`
- **Summary**: Returns the single-authority `standard-output-v2.wgsl` module source.

### buildStandardPbrIblSnippets

- **Kind**: `function`
- **Signature**: `(standardPbrOnly: boolean, hasIndirectHook: boolean, envTexIdent: string, skyColorIntExpr: string) => { baseDiffExpr: string; envIrrDecl: string; envIrrAssign: string; envCcDecl: string; envCcSample:…`

### buildStandardPbrPhysicalFinishWgsl

- **Kind**: `function`
- **Signature**: `(standardPbrOnly: boolean, skyIrrOnlyExpr: string, fsFinishLightingWgsl: string | undefined) => string`

### buildStandardPbrReflectionSetupWgsl

- **Kind**: `function`
- **Signature**: `(standardPbrOnly: boolean, useMatEnv: boolean) => string`

### buildStandardPbrSampleBlocks

- **Kind**: `function`
- **Signature**: `(skipStd: StandardPbrSkipSamplesSpec | undefined, standardPbrOnly: boolean, textureMask?: number, uniform?: boolean, defaultOpaque?: boolean) => { uvSetup: string; stdSampleBlock: string; stdNormalBl…`

### buildStandardVertexWgsl

- **Kind**: `function`
- **Signature**: `(skinned: boolean, custom?: Kernel4BglCustomSurfaceOptions, opaqueInputs?: { readonly uv: boolean; readonly gradient: boolean; }) => string`

### buildSurfaceV1PreambleWgsl

- **Kind**: `function`
- **Signature**: `(switches?: SurfaceV1PreambleSwitches) => string`
- **Summary**: Builds the complete `surface_v1.wgsl` preamble (`SurfaceInput`, `SurfaceData`, `SurfaceVertexInput`, `SurfaceLighting`, helpers) for active shading switches.

### buildTaaResolveWgsl

- **Kind**: `function`
- **Signature**: `(msaaDepth: boolean) => string`

### buildTangentFrame32VertexDecodeWgsl

- **Kind**: `function`
- **Signature**: `() => string`

### buildTier1UvAndSamplingHelpersWgsl

- **Kind**: `function`
- **Signature**: `(key: StandardMaterialProgramKey, plan: ResolvedMaterialGroup1Plan) => string`

### buildVertexDisplacementBlockWgsl

- **Kind**: `function`
- **Signature**: `(key: StandardMaterialProgramKey, plan: ResolvedMaterialGroup1Plan, surface: AnalyzedSurfaceV1Module) => string`

### buildWaveEVertexBufferLayouts

- **Kind**: `function`
- **Signature**: `(key: StandardMaterialProgramKey) => readonly GPUVertexBufferLayout[]`

### BUILTIN_MATERIAL_MODULES

- **Kind**: `const`
- **Signature**: `{ readonly standard: "forgeax_material::standard"; readonly unlit: "forgeax_material::unlit"; }`

### BuiltinMaterialKind

- **Kind**: `type`
- **Signature**: `type BuiltinMaterialKind = keyof typeof BUILTIN_MATERIAL_MODULES`

### CachedComposedVariantPayload

- **Kind**: `interface`
- **Signature**: `interface CachedComposedVariantPayload { available; program?; rasterCoverage?; inlineReflection?; programCompilation? }`

| Member | Required | Type |
|---|---|---|
| `available` | yes | `boolean` |
| `program` | no | `MaterialShaderTemplateProgram` |
| `rasterCoverage` | no | `MaterialShaderSelectionResult['rasterCoverage']` |
| `inlineReflection` | no | `true` |
| `programCompilation` | no | `ShaderProgramCompilation` |

### CAPSULE_SHADOW_TILE_COUNT_BITS

- **Kind**: `const`
- **Signature**: `6`

### CAPSULE_SHADOW_TILE_INDEX_CAPACITY

- **Kind**: `const`
- **Signature**: `65536`

### CAPSULE_SHADOW_TILE_SIZE

- **Kind**: `const`
- **Signature**: `16`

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

### collectEntryRequiredVertexLocations

- **Kind**: `function`
- **Signature**: `(wgslCode: string, entryPoint: string) => Set<number>`

### CompactGbufferTargetSink

- **Kind**: `interface`
- **Signature**: `interface CompactGbufferTargetSink { assignA; assignB; assignC; assignD }`

| Member | Required | Type |
|---|---|---|
| `assignA` | yes | `(expr: string) => string` |
| `assignB` | yes | `(expr: string) => string` |
| `assignC` | yes | `(expr: string) => string` |
| `assignD` | yes | `(expr: string) => string` |

### CompactVsOutConfig

- **Kind**: `interface`
- **Signature**: `interface CompactVsOutConfig { structName?; includeWorldPos?; includeTangent?; includeVertexColor?; includeLocalPos?; extraUvPairs?; includeVelocityClipDelta? }`

| Member | Required | Type |
|---|---|---|
| `structName` | no | `string \| undefined` |
| `includeWorldPos` | no | `boolean \| undefined` |
| `includeTangent` | no | `boolean \| undefined` |
| `includeVertexColor` | no | `boolean \| undefined` |
| `includeLocalPos` | no | `boolean \| undefined` |
| `extraUvPairs` | no | `0 \| 1 \| 2 \| 3 \| undefined` |
| `includeVelocityClipDelta` | no | `boolean \| undefined` |

### composeAuthoritativeChunkLibraryWgsl

- **Kind**: `function`
- **Signature**: `(key: StandardMaterialProgramKey, surface: AnalyzedSurfaceV1Module, passMode: "forward" | "fss" | "gbuffer" | "depth") => string`

### ComposedVariantCacheInspection

- **Kind**: `interface`
- **Signature**: `interface ComposedVariantCacheInspection { persistentBackend; hydrated; entries; bytes; maxEntries; maxBytes; hits; persistentHits, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `persistentBackend` | yes | `'indexeddb' \| 'memory-only'` |
| `hydrated` | yes | `boolean` |
| `entries` | yes | `number` |
| `bytes` | yes | `number` |
| `maxEntries` | yes | `number` |
| `maxBytes` | yes | `number` |
| `hits` | yes | `number` |
| `persistentHits` | yes | `number` |
| `misses` | yes | `number` |
| `writes` | yes | `number` |
| `evictions` | yes | `number` |

### ComposedVariantCacheKey

- **Kind**: `interface`
- **Signature**: `interface ComposedVariantCacheKey { engineShaderCacheVersion; backend; templateContentHash; variantFeatureKey }`

| Member | Required | Type |
|---|---|---|
| `engineShaderCacheVersion` | yes | `string` |
| `backend` | yes | `string` |
| `templateContentHash` | yes | `string` |
| `variantFeatureKey` | yes | `string` |

### computeCompactVsOutVaryingCount

- **Kind**: `function`
- **Signature**: `(cfg?: CompactVsOutConfig) => number`

### computeMaterialTemplateContentHash

- **Kind**: `function`
- **Signature**: `(template: MaterialShaderTemplate) => string`

### computeSnappedRcOrigin

- **Kind**: `function`
- **Signature**: `(camPos: readonly [number, number, number], spacing: number, out: [number, number, number]) => void`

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

### CustomSurfaceSceneVelocityWgslOptions

- **Kind**: `interface`
- **Signature**: `interface CustomSurfaceSceneVelocityWgslOptions { mode; useUniformPalette?; extraVec4Count; helperWgsl; hasPreviousHook; usesFrameTime }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `'rigid' \| 'instanced' \| 'skinned'` |
| `useUniformPalette` | no | `boolean \| undefined` |
| `extraVec4Count` | yes | `number` |
| `helperWgsl` | yes | `string` |
| `hasPreviousHook` | yes | `boolean` |
| `usesFrameTime` | yes | `boolean` |

### debugLineVertexLayout

- **Kind**: `function`
- **Signature**: `() => readonly GPUVertexBufferLayout[]`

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

### DEPTH_PYRAMID_NEXT_LEVEL_NDC_WGSL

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

### DEPTH_PYRAMID_SEED_MSAA_BINDING

- **Kind**: `const`
- **Signature**: `3`
- **Summary**: Authoritative binding 3 slot for texture_depth_multisampled_2d in MSAA HZB compute seed.

### DEPTH_PYRAMID_SEED_MSAA_BINDING3_WGSL

- **Kind**: `const`
- **Signature**: `string`

### DEPTH_PYRAMID_SEED_MSAA_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Multisampled compute HZB seed (`depth_pyramid_seed_furthest_multisampled`, `depth_pyramid_seed_furthest_resolve_msaa`).

### DEPTH_PYRAMID_SHADER_MODULES

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly seed: "forgeax_depth_pyramid::seed"; readonly reduce: "forgeax_depth_pyramid::reduce"; }>`
- **Summary**: Stable build-time module ids for the shared depth pyramid producer.

### deriveEngineShaderCacheVersion

- **Kind**: `function`
- **Signature**: `(profile: ShaderCompilerProfile, override?: string) => string`

### deriveGroup0LayoutFromWgsl

- **Kind**: `function`
- **Signature**: `(code: string) => ReflectedGroup0BindingEntry[]`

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

### downgradeDeferredGbufferTemporalToScene4Bgl

- **Kind**: `function`
- **Signature**: `(code: string) => string`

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

### formatComposedVariantStorageKey

- **Kind**: `function`
- **Signature**: `(key: ComposedVariantCacheKey) => string`

### formatMissingVertexLocationFailure

- **Kind**: `function`
- **Signature**: `(loc: number, vertexEntryPoint: string) => { readonly expected: string; readonly actual: string; }`

### FORWARD_CAPTURE_FUNCS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### ForwardDirectionalShadowRouteAWgslOptions

- **Kind**: `interface`
- **Signature**: `interface ForwardDirectionalShadowRouteAWgslOptions { point?; spot?; punctual?; shadowParams? }`

| Member | Required | Type |
|---|---|---|
| `point` | no | `boolean \| undefined` |
| `spot` | no | `boolean \| undefined` |
| `punctual` | no | `boolean \| undefined` |
| `shadowParams` | no | `boolean \| undefined` |

### ForwardScreenShadowReceiverCustomOptions

- **Kind**: `interface`
- **Signature**: `interface ForwardScreenShadowReceiverCustomOptions { skinned?; extraVec4Count?; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl?; fsSurfaceWgsl? }`

| Member | Required | Type |
|---|---|---|
| `skinned` | no | `boolean \| undefined` |
| `extraVec4Count` | no | `number \| undefined` |
| `extraGroup1BindingsWgsl` | no | `string \| undefined` |
| `helperWgsl` | no | `string \| undefined` |
| `vsDeformWgsl` | no | `string \| undefined` |
| `fsSurfaceWgsl` | no | `string \| undefined` |

### ForwardSsaoHzbEncoding

- **Kind**: `type`
- **Signature**: `type ForwardSsaoHzbEncoding = 'view' | 'device'`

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

### GTAO_DENOISE_H_WGSL

- **Kind**: `const`
- **Signature**: `string`

### GTAO_DENOISE_V_WGSL

- **Kind**: `const`
- **Signature**: `string`

### GTAO_SLICE_INTEGRAL_WGSL

- **Kind**: `const`
- **Signature**: `string`

### GtaoNormalEncoding

- **Kind**: `type`
- **Signature**: `type GtaoNormalEncoding = 'view' | 'view-packed' | 'world'`

### gtaoNormalEncodingCode

- **Kind**: `function`
- **Signature**: `(encoding: GtaoNormalEncoding | undefined) => number`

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

### HDRP_SCREEN_SSAO_FULL_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `string`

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

### HZB_MIP_COUNT

- **Kind**: `const`
- **Signature**: `4`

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

### IdbDatabaseLike

- **Kind**: `interface`
- **Signature**: `interface IdbDatabaseLike { objectStoreNames; createObjectStore; transaction; close }`

| Member | Required | Type |
|---|---|---|
| `objectStoreNames` | yes | `{ contains(name: string): boolean }` |
| `createObjectStore` | yes | `(name: string, options?: { readonly keyPath?: string }) => unknown` |
| `transaction` | yes | `(storeNames: string \| readonly string[], mode?: 'readonly' \| 'readwrite') => IdbTransactionLike` |
| `close` | yes | `() => void` |

### IdbFactoryLike

- **Kind**: `interface`
- **Signature**: `interface IdbFactoryLike { open }`

| Member | Required | Type |
|---|---|---|
| `open` | yes | `(name: string, version?: number) => IdbOpenRequestLike` |

### IdbObjectStoreLike

- **Kind**: `interface`
- **Signature**: `interface IdbObjectStoreLike { getAll; put; delete; clear }`

| Member | Required | Type |
|---|---|---|
| `getAll` | yes | `() => IdbRequestLike<unknown[]>` |
| `put` | yes | `(value: StoredComposedVariantRecord) => IdbRequestLike<unknown>` |
| `delete` | yes | `(key: string) => IdbRequestLike<unknown>` |
| `clear` | yes | `() => IdbRequestLike<unknown>` |

### IdbOpenRequestLike

- **Kind**: `interface`
- **Signature**: `interface IdbOpenRequestLike { onupgradeneeded; onblocked? }`

| Member | Required | Type |
|---|---|---|
| `onupgradeneeded` | yes | `((event: unknown) => void) \| null` |
| `onblocked` | no | `((event: unknown) => void) \| null` |

### IdbRequestLike

- **Kind**: `interface`
- **Signature**: `interface IdbRequestLike { result; error; onsuccess; onerror }`

| Member | Required | Type |
|---|---|---|
| `result` | yes | `T` |
| `error` | yes | `unknown` |
| `onsuccess` | yes | `((event: unknown) => void) \| null` |
| `onerror` | yes | `((event: unknown) => void) \| null` |

### IdbTransactionLike

- **Kind**: `interface`
- **Signature**: `interface IdbTransactionLike { oncomplete; onerror; onabort; objectStore }`

| Member | Required | Type |
|---|---|---|
| `oncomplete` | yes | `((event: unknown) => void) \| null` |
| `onerror` | yes | `((event: unknown) => void) \| null` |
| `onabort` | yes | `((event: unknown) => void) \| null` |
| `objectStore` | yes | `(name: string) => IdbObjectStoreLike` |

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

### KERNEL_CLUSTER_LOOKUP_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_FULLSCREEN_OUTPUT

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_FULLSCREEN_TRIANGLE

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_FULLSCREEN_VERTEX

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_LIGHT_FUNCTION_FALLBACK_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_LTC_CORE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative Heitz LTC geometric core (`packages/shader/src/lighting-rect-area.wgsl:42-136`).

### KERNEL_LUMEN_TRANSLUCENCY_GI_DISABLED_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Zero-returning stub used when `forwardExtras` (`t_ssao_mask`) is unavailable.

### KERNEL_LUMEN_TRANSLUCENCY_GI_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Samples the 256x128 (8x4 Z-slices of 32x32) camera-centered +/-24m Lumen translucency GI volume from `t_ssao_mask`.

### KERNEL_MATERIAL_CLIP_HELPER

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_PLANAR_REFLECTION_FUNCS_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative `samplePlanarGlossy` + `samplePlanarReflection` WGSL functions from `packages/shader/src/planar-reflection.wgsl` (struct stripped so bindings can declare it once).

### KERNEL_PLANAR_REFLECTION_STRUCT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Canonical 112-byte `PlanarReflectionUniform` WGSL struct from `packages/shader/src/planar-reflection.wgsl`.

### KERNEL_REFLECTION_PROBE_ARRAY_DISABLED_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_REFLECTION_PROBE_ARRAY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_REVERSE_Z_LINEAR_DEPTH_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Infinite Reverse-Z safe depth linearizer (`DTL-P0-6`): `near / max(d + (1 - d) * (near / far), 1e-7)`.

### KERNEL_SAMPLE_MATERIAL_BIASED_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Material 2D texture sampling helper honoring `View.surfaceMipBias` (`DTL-P0-5`).

### KERNEL_SCENE_OBJECT

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_SHADOW_MANUAL_COMPARE_2D_ARRAY_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: WebGL2 / GLES-safe 4-tap `textureLoad` bilinear depth compare on `texture_depth_2d_array`, matching `packages/shader/src/shadow-pcf.wgsl:63-83` for Reverse-Z (`depthRef > stored`).

### KERNEL_SKIN_INPUTS

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_SKIN_MATRIX

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_SSAO_COS_SIN_TURNS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_SSR_VIEW_UBO_BYTES

- **Kind**: `const`
- **Signature**: `352`
- **Summary**: Compact View UBO matching the exact field names read by `ssr-ray.wgsl`, `ssr-trace.wgsl`, `ssr-temporal.wgsl`, `ssr-compose.wgsl`, and `ssr-forward.wgsl`.

### KERNEL_STANDARD_MATERIAL_UNIFORM

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_STANDARD_TRANSMISSION_WGSL

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_STANDARD_VIEW_UNIFORM

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_VERTEX_LAYOUT_DEBUG_LINES

- **Kind**: `const`
- **Signature**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VERTEX_LAYOUT_SKINNED

- **Kind**: `const`
- **Signature**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VERTEX_LAYOUT_STANDARD

- **Kind**: `const`
- **Signature**: `readonly GPUVertexBufferLayout[]`

### KERNEL_VIEW_FLAG_EXTERNAL_OPAQUE_FOG

- **Kind**: `const`
- **Signature**: `8192`
- **Summary**: Bit 13 of `ViewUniform.view_flags.x`: external `addOpaqueFogPasses` owns opaque fog (zero double-fogging).

### KERNEL_VIEW_FLAG_IS_ORTHO

- **Kind**: `const`
- **Signature**: `32768`

### KERNEL_VIEW_FLAG_SOLAR_TRANSMITTANCE

- **Kind**: `const`
- **Signature**: `16384`
- **Summary**: Bit 14 of `ViewUniform.view_flags.x`: apply solar transmittance on the selected directional sun.

### KERNEL_VIEW_LUMEN_OPAQUE_GI_BIT

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Bit 2 of `ViewUniform.subsurface_profile_meta.w`: Lumen HWRT owns opaque diffuse indirect (suppress unoccluded BasePass/Deferred diffuse sky/env IBL).

### KERNEL_VIEW_LUMEN_OPAQUE_REFL_BIT

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Bit 3 of `ViewUniform.subsurface_profile_meta.w`: Lumen HWRT owns opaque specular indirect (suppress unoccluded BasePass/Deferred specular sky IBL).

### KERNEL_VIEW_LUMEN_TRANSLUCENCY_GI_BIT

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Bit 0 of `ViewUniform.subsurface_profile_meta.w`: Lumen RC translucency GI volume bound at `t_ssao_mask`.

### KERNEL_VIEW_LUMEN_TRANSLUCENCY_SSR_BIT

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Bit 1 of `ViewUniform.subsurface_profile_meta.w`: Lumen HZB + post-Lumen color bound for transparent inline SSR.

### KERNEL_VIEW_SURFACE_MIP_BIAS_FLOAT_OFFSET

- **Kind**: `const`
- **Signature**: `182`
- **Summary**: Float index of `ViewUniform.view_flags.z` carrying optional `surfaceMipBias` (0.0 when unset).

### KERNEL_WGSL_ALPHA_HASH

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_DIRECT_OUTPUT_ENCODE

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_EVAL_VIEW_LIGHT_PROBES

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_HDR_GUARD

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_IBL_ENERGY_COMP

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_IBL_MULTISCATTER

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_LOD_COVERAGE

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_PBR_BRDF

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_PBR_BRDF_STANDARD

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_PERTURB_NORMAL_ARB

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_SPECULAR_AA

- **Kind**: `const`
- **Signature**: `string`

### KERNEL_WGSL_STANDARD_GBUFFER

- **Kind**: `const`
- **Signature**: `string`

### Kernel4BglCustomShadowCasterOptions

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglCustomShadowCasterOptions { skinned; extraVec4Count; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl? }`

| Member | Required | Type |
|---|---|---|
| `skinned` | yes | `boolean` |
| `extraVec4Count` | yes | `number` |
| `extraGroup1BindingsWgsl` | no | `string` |
| `helperWgsl` | no | `string` |
| `vsDeformWgsl` | no | `string` |

### Kernel4BglCustomSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglCustomSurfaceOptions { skinned; extraVec4Count; customGroup1BindingsWgsl?; extraGroup1BindingsWgsl?; helperWgsl?; vsDeformWgsl?; vsPrevDeformWgsl?; vsClipOverrideWgsl?, … (+31) }`

### Kernel4BglCustomVarying

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglCustomVarying { name; type; interpolate? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `string` |
| `interpolate` | no | `string` |

### Kernel4BglPbrOitOptions

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglPbrOitOptions { skinned?; forwardExtras?; pointShadow?; ltcManualBilinear?; vertexEntryPoint? }`

| Member | Required | Type |
|---|---|---|
| `skinned` | no | `boolean \| undefined` |
| `forwardExtras` | no | `boolean \| undefined` |
| `pointShadow` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `vertexEntryPoint` | no | `string \| undefined` |

### Kernel4BglPbrOptions

- **Kind**: `interface`
- **Signature**: `interface Kernel4BglPbrOptions { passShadowFilter?; specularAa?; mobileBrdf?; flatShading?; defaultOpaque?; textureMask?; standardPbrOnly?; skinned?, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `passShadowFilter` | no | `boolean \| undefined` |
| `specularAa` | no | `boolean \| undefined` |
| `mobileBrdf` | no | `boolean \| undefined` |
| `flatShading` | no | `boolean \| undefined` |
| `defaultOpaque` | no | `boolean \| undefined` |
| `textureMask` | no | `number \| undefined` |
| `standardPbrOnly` | no | `boolean \| undefined` |
| `skinned` | no | `boolean \| undefined` |
| `noDiscard` | no | `boolean \| undefined` |
| `forwardExtras` | no | `boolean \| undefined` |
| `pointShadow` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `forwardScreenMode` | no | `KernelForwardScreenMode \| undefined` |
| `unfoggedOpaque` | no | `boolean \| undefined` |
| `vertexEntryPoint` | no | `string \| undefined` |
| `fragmentEntryPoint` | no | `string \| undefined` |

### kernelDebugLinesShader

- **Kind**: `function`
- **Signature**: `() => string`

### KernelDeferredLightingOptions

- **Kind**: `interface`
- **Signature**: `interface KernelDeferredLightingOptions { directionalShadow?; withReflections?; withSubsurface?; forwardExtras?; pointShadow?; ltcManualBilinear?; unfoggedOpaque?; directDfgLut?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `directionalShadow` | no | `'virtual' \| 'cascaded' \| undefined` |
| `withReflections` | no | `boolean \| undefined` |
| `withSubsurface` | no | `boolean \| undefined` |
| `forwardExtras` | no | `boolean \| undefined` |
| `pointShadow` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `unfoggedOpaque` | no | `boolean \| undefined` |
| `directDfgLut` | no | `boolean \| undefined` |
| `deferredCapsuleShadows` | no | `boolean \| undefined` |
| `fragmentEntryPoint` | no | `string \| undefined` |

### kernelForwardLightTraversal

- **Kind**: `function`
- **Signature**: `(directional: string, local: string, passLighting?: boolean) => string`
- **Summary**: Route all scene-indexed forward materials through the same view spans.

### KernelForwardScreenMode

- **Kind**: `type`
- **Signature**: `type KernelForwardScreenMode = 'none' | 'route-a' | 'route-b'`

### kernelFxaaShader

- **Kind**: `function`
- **Signature**: `(fixedMip: boolean) => string`
- **Summary**: The portable shader requests mip zero inside its non-uniform edge branch.

### kernelLightWalkOpen

- **Kind**: `function`
- **Signature**: `(index: string, light: string, position: string) => string`
- **Summary**: Opens the loop over the lights that can reach `position`, declaring `index` and `light`.

### KernelLtcRectAreaOptions

- **Kind**: `interface`
- **Signature**: `interface KernelLtcRectAreaOptions { manualBilinear?; samplerIdent; lambertTex?; ggxTex? }`

| Member | Required | Type |
|---|---|---|
| `manualBilinear` | no | `boolean \| undefined` |
| `samplerIdent` | yes | `string` |
| `lambertTex` | no | `string \| undefined` |
| `ggxTex` | no | `string \| undefined` |

### kernelLtcRectAreaWgsl

- **Kind**: `function`
- **Signature**: `(options: KernelLtcRectAreaOptions) => string`
- **Summary**: Generates authoritative 64x64 Heitz LTC RectArea evaluation WGSL (`eval_rect_area_ltc_standard` and `eval_rect_area_ltc_diffuse`), supporting both hardware filtering and `!float16Filterable` manual bi

### kernelPbrBindings

- **Kind**: `function`
- **Signature**: `(skinned: boolean, extraVec4Count?: number, pointShadow?: boolean) => string`

### kernelPbrDirectLighting

- **Kind**: `function`
- **Signature**: `(localShadows: boolean, extendedLights?: boolean, physical?: boolean, clustered?: boolean, options?: KernelPbrDirectLightingOptions) => string`

### KernelPbrDirectLightingOptions

- **Kind**: `interface`
- **Signature**: `interface KernelPbrDirectLightingOptions { passLighting?; defaultOpaque?; mixedF0Override?; preLoopWgsl?; directDeltaWgsl?; separateSheen?; projectedLocalShadow?; typedShadowArrays?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `passLighting` | no | `boolean \| undefined` |
| `defaultOpaque` | no | `boolean \| undefined` |
| `mixedF0Override` | no | `boolean \| undefined` |
| `preLoopWgsl` | no | `string \| undefined` |
| `directDeltaWgsl` | no | `string \| undefined` |
| `separateSheen` | no | `boolean \| undefined` |
| `projectedLocalShadow` | no | `string \| undefined` |
| `typedShadowArrays` | no | `boolean \| undefined` |
| `ltcLuts` | no | `boolean \| undefined` |
| `forwardScreenMode` | no | `KernelForwardScreenMode \| undefined` |
| `solarTransmittance` | no | `boolean \| undefined` |
| `standardPbrOnly` | no | `boolean \| undefined` |
| `allowBacklitDirectLighting` | no | `boolean \| undefined` |

### kernelPbrLighting

- **Kind**: `function`
- **Signature**: `(compare: "textureSampleCompareLevel" | "textureSampleCompare", options?: KernelPbrLightingOptions) => string`

### KernelPbrLightingOptions

- **Kind**: `interface`
- **Signature**: `interface KernelPbrLightingOptions { passShadowFilter?; directionalShadow?; typedShadowArrays?; pointShadow?; ltcManualBilinear?; ltcSamplerIdent?; manualCompare2dArray?; standardPbrOnly? }`

| Member | Required | Type |
|---|---|---|
| `passShadowFilter` | no | `boolean \| undefined` |
| `directionalShadow` | no | `'virtual' \| 'cascaded' \| undefined` |
| `typedShadowArrays` | no | `boolean \| undefined` |
| `pointShadow` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `ltcSamplerIdent` | no | `string \| undefined` |
| `manualCompare2dArray` | no | `boolean \| undefined` |
| `standardPbrOnly` | no | `boolean \| undefined` |

### kernelPbrVertex

- **Kind**: `function`
- **Signature**: `(skinned: boolean, withVertexColor?: boolean, withVertexIndex?: boolean, opaqueInputs?: { readonly uv: boolean; readonly gradient: boolean; }) => string`

### KernelReverseZTypedShadowOptions

- **Kind**: `interface`
- **Signature**: `interface KernelReverseZTypedShadowOptions { passShadowFilter?; directionalShadow?; compare; pointShadow; manualCompare2dArray? }`

| Member | Required | Type |
|---|---|---|
| `passShadowFilter` | no | `boolean \| undefined` |
| `directionalShadow` | no | `'virtual' \| 'cascaded' \| undefined` |
| `compare` | yes | `'textureSampleCompareLevel' \| 'textureSampleCompare'` |
| `pointShadow` | yes | `boolean` |
| `manualCompare2dArray` | no | `boolean \| undefined` |

### kernelReverseZTypedShadowWgsl

- **Kind**: `function`
- **Signature**: `(options: KernelReverseZTypedShadowOptions) => string`
- **Summary**: Authoritative Reverse-Z 3-typed-array shadow receiver WGSL (`t_shadow_csm: texture_depth_2d_array`, `t_shadow_spot: texture_depth_2d_array`, gated `t_shadow_point: texture_depth_cube_array`) with: - S

### kernelSceneLightModulationWgsl

- **Kind**: `function`
- **Signature**: `(wgsl: string) => string`
- **Summary**: Replacement for {@link KERNEL_LIGHT_FUNCTION_FALLBACK_WGSL} on an executor whose mesh-scene group carries the light-function atlas and light-modifier bindings (8 to 13).

### KernelShadingModel

- **Kind**: `type`
- **Signature**: `type KernelShadingModel = | 'default-lit' | 'clear-coat' | 'unlit' | 'lambert' | 'phong' | 'toon' | 'matcap' | 'standard' | 'physical' | 'thin-translucent' | 'subsurface' | 'preintegrated-skin' | 'su…`

### kernelSolarTransmittanceWgsl

- **Kind**: `function`
- **Signature**: `(viewUniform: string, fnName?: string) => string`
- **Summary**: Generates ground or per-pixel atmospheric solar transmittance (`kernel_eval_solar_transmittance`) evaluated on the primary directional sun light even when opaque fog is owned externally.

### kernelUniformDirectLighting

- **Kind**: `function`
- **Signature**: `(options: { readonly brdf: string; readonly ltc: string; readonly contact: boolean; readonly locals: boolean; }) => string`
- **Summary**: Both opaque and OIT consume the same UBO order and the same clustered index spans.

### kernelUniformFallbackReverseZShadowWgsl

- **Kind**: `function`
- **Signature**: `(filter?: number) => string`
- **Summary**: WebGL2 / GLES-safe Reverse-Z 2-typed-array shadow receiver for `uniformPbrShader` (`t_shadow_csm: texture_depth_2d_array` + `t_shadow_spot: texture_depth_2d_array`): - Uses 4-tap `textureLoad` manual 

### KernelUniformPbrOitOptions

- **Kind**: `interface`
- **Signature**: `interface KernelUniformPbrOitOptions { skinned?; instanced?; unlitOnly?; ltcManualBilinear?; featureFlags? }`

| Member | Required | Type |
|---|---|---|
| `skinned` | no | `boolean \| undefined` |
| `instanced` | no | `boolean \| undefined` |
| `unlitOnly` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `featureFlags` | no | `number \| undefined` |

### KernelUniformPbrOptions

- **Kind**: `interface`
- **Signature**: `interface KernelUniformPbrOptions { specularAa?; mobileBrdf?; shadowFilter?; standardPbrOnly?; flatShading?; defaultOpaque?; textureMask?; skinned?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `specularAa` | no | `boolean \| undefined` |
| `mobileBrdf` | no | `boolean \| undefined` |
| `shadowFilter` | no | `number \| undefined` |
| `standardPbrOnly` | no | `boolean \| undefined` |
| `flatShading` | no | `boolean \| undefined` |
| `defaultOpaque` | no | `boolean \| undefined` |
| `textureMask` | no | `number \| undefined` |
| `skinned` | no | `boolean \| undefined` |
| `instanced` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `forwardScreenMode` | no | `'none' \| 'route-b' \| undefined` |
| `unfoggedOpaque` | no | `boolean \| undefined` |
| `featureFlags` | no | `number \| undefined` |

### kernelWgslApplyFog

- **Kind**: `function`
- **Signature**: `(viewUniform: string, fnName?: string, hasViewMat?: boolean) => string`

### kernelWgslApplyTransparentAerial

- **Kind**: `function`
- **Signature**: `(viewUniform: string, fnName: string) => string`

### kernelWgslInlineSsrHelper

- **Kind**: `function`
- **Signature**: `(samplerIdent: string) => string`

### kernelWgslTransformUv

- **Kind**: `function`
- **Signature**: `(matUniform: string, fnName?: string) => string`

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

### LOCAL_EXPOSURE_WGSL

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

### LUMEN_FULLSCREEN_VS

- **Kind**: `const`
- **Signature**: `string`

### LUMEN_RC_HWRT_SAMPLING_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LUMEN_RC_SAMPLING_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LUMEN_RT_HELPERS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LUMEN_SC_DIRECT_COMMON_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LUMEN_SHARED_COMMON_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LUMEN_SURFACE_CACHE_COMMON_WGSL

- **Kind**: `const`
- **Signature**: `string`

### LUMEN_SURFACE_CACHE_FINAL_SAMPLING_WGSL

- **Kind**: `const`
- **Signature**: `string`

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

### MaterialGroup1ShaderPlanLike

- **Kind**: `interface`
- **Signature**: `interface MaterialGroup1ShaderPlanLike { tierIndex; activeSlots; samplerBindingBySlot; samplerIdentBySlot; textureBindingBySlot; uvRecordIndexBySlot; uniqueSamplers; totalUboFloats }`

| Member | Required | Type |
|---|---|---|
| `tierIndex` | yes | `0 \| 1` |
| `activeSlots` | yes | `readonly number[]` |
| `samplerBindingBySlot` | yes | `ReadonlyMap<number, number>` |
| `samplerIdentBySlot` | yes | `ReadonlyMap<number, string>` |
| `textureBindingBySlot` | yes | `ReadonlyMap<number, number>` |
| `uvRecordIndexBySlot` | yes | `ReadonlyMap<number, number>` |
| `uniqueSamplers` | yes | `readonly unknown[]` |
| `totalUboFloats` | yes | `number` |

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

### MOTION_BLUR_MAX_OBJECTS

- **Kind**: `const`
- **Signature**: `32`

### MOTION_BLUR_SCENE_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### MOTION_BLUR_TILE_COUNT

- **Kind**: `const`
- **Signature**: `number`

### MOTION_BLUR_TILE_GRID_DIM

- **Kind**: `const`
- **Signature**: `16`

### OCCLUSION_STATISTICS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### OCCLUSION_VISIBLE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### OIT_ACCUM_KERNEL_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative RenderKernel WBOIT accumulation WGSL (`vs_main`, `fs_oit`).

### OIT_ACCUMULATE_WGSL_HELPER

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Authoritative WGSL accumulation snippet wrapping `packages/shader/src/oit.wgsl` (`OIT_WEIGHT_*`, `OIT_STORAGE_SCALE`, `struct OitOutput`, `oitDepthWeight`, `oitLinearizeReverseZDepth`, `oitAccumulateV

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
- **Signature**: `{ readonly 'ao/gtao/depth-dims-gtao-multi-bounce': string; readonly 'ao/gtao/depth-dims-load-depth-px': string; readonly 'ao/gtao/final-return': string; readonly 'ao/gtao/fullscreen-vs': string; read…`

### PipelineGroup2Contract

- **Kind**: `type`
- **Signature**: `type PipelineGroup2Contract = 'mesh' | 'skin' | 'cluster' | 'skin-cluster'`

### PLANAR_DEPTH_PREFILTER_WGSL

- **Kind**: `const`
- **Signature**: `string`

### PLANAR_MIP_DOWNSAMPLE_WGSL

- **Kind**: `const`
- **Signature**: `string`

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

### RC_CELL_SPACING_0

- **Kind**: `const`
- **Signature**: `1.04`

### RC_CELL_SPACING_1

- **Kind**: `const`
- **Signature**: `number`

### RC_CELL_SPACING_2

- **Kind**: `const`
- **Signature**: `number`

### RC_CELL_SPACING_3

- **Kind**: `const`
- **Signature**: `number`

### RC_CLIPMAP_RES

- **Kind**: `const`
- **Signature**: `48`

### RC_CLIPMAP_SPACINGS

- **Kind**: `const`
- **Signature**: `readonly [number, number, number, number]`

### RC_DEFAULT_MAX_PROBES

- **Kind**: `const`
- **Signature**: `8192`

### RC_DEFAULT_TRACE_BUDGET

- **Kind**: `const`
- **Signature**: `128`

### RC_FINAL_IRR_HEIGHT

- **Kind**: `const`
- **Signature**: `number`

### RC_FINAL_IRR_RES

- **Kind**: `const`
- **Signature**: `number`

### RC_FINAL_IRR_WIDTH

- **Kind**: `const`
- **Signature**: `number`

### RC_FINAL_OCC_HEIGHT

- **Kind**: `const`
- **Signature**: `number`

### RC_FINAL_OCC_RES

- **Kind**: `const`
- **Signature**: `number`

### RC_FINAL_OCC_WIDTH

- **Kind**: `const`
- **Signature**: `number`

### RC_FINAL_OCT_RES

- **Kind**: `const`
- **Signature**: `number`

### RC_FINAL_RAD_HEIGHT

- **Kind**: `const`
- **Signature**: `number`

### RC_FINAL_RAD_WIDTH

- **Kind**: `const`
- **Signature**: `number`

### RC_FRAMES_TO_KEEP

- **Kind**: `const`
- **Signature**: `8`

### RC_INDIR_BYTES

- **Kind**: `const`
- **Signature**: `number`

### RC_INDIR_CELLS

- **Kind**: `const`
- **Signature**: `number`

### RC_IRR_INT_RES

- **Kind**: `const`
- **Signature**: `6`

### RC_MAX_TRACE_PER_FRAME

- **Kind**: `const`
- **Signature**: `1024`

### RC_NUM_CLIPMAPS

- **Kind**: `const`
- **Signature**: `4`

### RC_OCT_RES

- **Kind**: `const`
- **Signature**: `16`

### RC_POOL_H

- **Kind**: `const`
- **Signature**: `64`

### RC_POOL_SHIFT

- **Kind**: `const`
- **Signature**: `7`

### RC_POOL_W

- **Kind**: `const`
- **Signature**: `128`

### RC_RAW_RAD_HEIGHT

- **Kind**: `const`
- **Signature**: `number`

### RC_RAW_RAD_WIDTH

- **Kind**: `const`
- **Signature**: `number`

### RC_TEMP_POOL_H

- **Kind**: `const`
- **Signature**: `32`

### RC_TEMP_POOL_SHIFT

- **Kind**: `const`
- **Signature**: `5`

### RC_TEMP_POOL_W

- **Kind**: `const`
- **Signature**: `32`

### RC_TEMP_RAD_HEIGHT

- **Kind**: `const`
- **Signature**: `number`

### RC_TEMP_RAD_WIDTH

- **Kind**: `const`
- **Signature**: `number`

### readShaderManifestPublication

- **Kind**: `function`
- **Signature**: `(value: unknown) => Promise<unknown>`
- **Summary**: Verify source bytes before ShaderRegistry's atomic validation.

### readShaderProgramTemplates

- **Kind**: `function`
- **Signature**: `(input: unknown) => Result<ReadonlyMap<string, AdmittedShaderProgramTemplate>, ShaderError>`
- **Summary**: Verify the complete wire library before publishing a single program declaration.

### ReflectedGroup0BindingEntry

- **Kind**: `interface`
- **Signature**: `interface ReflectedGroup0BindingEntry { binding; buffer?; sampler?; storageTexture?; texture? }`

| Member | Required | Type |
|---|---|---|
| `binding` | yes | `number` |
| `buffer` | no | `{ readonly type: 'uniform' \| 'storage' \| 'read-only-storage' }` |
| `sampler` | no | `{ readonly type: 'filtering' \| 'comparison' }` |
| `storageTexture` | no | `{ readonly access: 'write-only'; readonly format: GPUTextureFormat; readonly viewDimension: '2d'; }` |
| `texture` | no | `{ readonly sampleType: 'depth' \| 'uint' \| 'float'; readonly viewDimension: '2d'; readonly multisamp…` |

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
- **Signature**: `{ readonly 'assembly/ui-compositor': string; readonly 'assembly/viewport-hit-proxy': string; readonly 'cloud/authoring/evaluate-cloud-medium': string; readonly 'cloud/authoring/reference-probe': stri…`
- **Summary**: Authoritative externalized `.wgsl` assets formerly inlined inside `packages/render/src/` (including Water & Cloud).

### resolveRouteALayoutFlags

- **Kind**: `function`
- **Signature**: `(options?: ForwardDirectionalShadowRouteAWgslOptions) => RouteALayoutFlags`

### resolveStandardMaterialPassEntryPoints

- **Kind**: `function`
- **Signature**: `(pass: StandardMaterialShaderPass, skinned: boolean) => { readonly vs: string; readonly fs: string; }`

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

### RouteALayoutFlags

- **Kind**: `interface`
- **Signature**: `interface RouteALayoutFlags { point; spot; punctual; shadowParams }`

| Member | Required | Type |
|---|---|---|
| `point` | yes | `boolean` |
| `spot` | yes | `boolean` |
| `punctual` | yes | `boolean` |
| `shadowParams` | yes | `boolean` |

### RuntimeComposedVariantCache

- **Kind**: `class`
- **Signature**: `class RuntimeComposedVariantCache { cacheVersionFor(), inspect(), hydrate(), flush(), get(), set(), #touchEntry(), #insertMemoryRecord() }`

### RuntimeComposedVariantCacheOptions

- **Kind**: `interface`
- **Signature**: `interface RuntimeComposedVariantCacheOptions { maxEntries?; maxBytes?; dbName?; storeName?; indexedDB?; cacheVersionOverride? }`

| Member | Required | Type |
|---|---|---|
| `maxEntries` | no | `number` |
| `maxBytes` | no | `number` |
| `dbName` | no | `string` |
| `storeName` | no | `string` |
| `indexedDB` | no | `IdbFactoryLike \| null` |
| `cacheVersionOverride` | no | `string` |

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
- **Signature**: `class ShaderRegistry { hydrateVariantCache(), flushVariantCache(), forkForDevice(), shaderTemplateSources(), materialTemplateModuleSource(), #fetchManifestText(), #initializeProgramCompiler(), initializeMaterialTemplateCompiler() }`

### ShaderCatalogDevice

- **Kind**: `interface`
- **Signature**: `interface ShaderRegistryDevice { createShaderModule }`
- **Summary**: Device dependency-injection interface — ShaderRegistry does not directly depend on `the WebGPU device owner` (physical isolation); the caller (engine or tests) supplies a device-like object that imple

| Member | Required | Type |
|---|---|---|
| `createShaderModule` | yes | `(desc: { readonly code: string; readonly label?: string \| undefined; }) => Result<ShaderModule, RhiError>` |

### ShaderCatalogOptions

- **Kind**: `interface`
- **Signature**: `interface ShaderRegistryOptions { device?; programCompiler?; prepareProgramCompiler?; manifestUrl; readText?; variantCache? }`

| Member | Required | Type |
|---|---|---|
| `device` | no | `ShaderRegistryDevice` |
| `programCompiler` | no | `ShaderProgramCompiler` |
| `prepareProgramCompiler` | no | `() => Promise<ShaderResult<ShaderProgramCompiler, ShaderError>>` |
| `manifestUrl` | yes | `string \| undefined` |
| `readText` | no | `(url: string) => Promise<string>` |
| `variantCache` | no | `RuntimeComposedVariantCache \| RuntimeComposedVariantCacheOptions \| false` |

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
- **Signature**: `interface ShaderProgramCompiler { profile; sourceOnly?; compile; compileAsync?; prepareMaterial? }`
- **Summary**: Initialized portable compiler.

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `ShaderCompilerProfile` |
| `sourceOnly` | no | `boolean` |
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
- **Signature**: `class ShaderRegistry { hydrateVariantCache(), flushVariantCache(), forkForDevice(), shaderTemplateSources(), materialTemplateModuleSource(), #fetchManifestText(), #initializeProgramCompiler(), initializeMaterialTemplateCompiler() }`

### ShaderRegistryDevice

- **Kind**: `interface`
- **Signature**: `interface ShaderRegistryDevice { createShaderModule }`
- **Summary**: Device dependency-injection interface — ShaderRegistry does not directly depend on `the WebGPU device owner` (physical isolation); the caller (engine or tests) supplies a device-like object that imple

| Member | Required | Type |
|---|---|---|
| `createShaderModule` | yes | `(desc: { readonly code: string; readonly label?: string \| undefined; }) => Result<ShaderModule, RhiError>` |

### ShaderRegistryOptions

- **Kind**: `interface`
- **Signature**: `interface ShaderRegistryOptions { device?; programCompiler?; prepareProgramCompiler?; manifestUrl; readText?; variantCache? }`

| Member | Required | Type |
|---|---|---|
| `device` | no | `ShaderRegistryDevice` |
| `programCompiler` | no | `ShaderProgramCompiler` |
| `prepareProgramCompiler` | no | `() => Promise<ShaderResult<ShaderProgramCompiler, ShaderError>>` |
| `manifestUrl` | yes | `string \| undefined` |
| `readText` | no | `(url: string) => Promise<string>` |
| `variantCache` | no | `RuntimeComposedVariantCache \| RuntimeComposedVariantCacheOptions \| false` |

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

### skinnedVertexLayout

- **Kind**: `function`
- **Signature**: `() => readonly GPUVertexBufferLayout[]`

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

### SP_OCT_MIP_TILE

- **Kind**: `const`
- **Signature**: `16`

### SP_OCT_RES

- **Kind**: `const`
- **Signature**: `8`

### SP_TILE_SIZE

- **Kind**: `const`
- **Signature**: `16`

### SPECULAR_AA_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_COMPACT_COMPOSE_MATERIAL_BINDING

- **Kind**: `const`
- **Signature**: `7`

### SSR_COMPACT_TRACE_MATERIAL_BINDING

- **Kind**: `const`
- **Signature**: `14`

### SSR_COMPOSE_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_COMPOSE_FRAGMENT_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_COMPOSE_FRAGMENT_WGSL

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

### SSR_FRAGMENT_COMPOSE_MIP_COUNT_BINDING

- **Kind**: `const`
- **Signature**: `6`

### SSR_HIT_COLOR_DOWNSAMPLE_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct VertexOutput { @builtin(position) position : vec4<f32>, @location(0) uv : vec2<f32> };\n@group(0) @binding(0) var scene : texture_2d<f32>;\n@group(0) @binding(1) var sceneSampler : sampler;…`
- **Summary**: Half-res linear scene color downsample / previous-frame scene color history snapshot (`vs_main` / `fs_main`), matching `ssr/scene-color-input.ts`.

### SSR_REFLECTION_MIP_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Confidence-premultiplied SSR reflection roughness-mip reducer (`ssr_reflection_mip`).

### SSR_REFLECTION_MIP_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_SHADER_MODULES

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly trace: "forgeax_ssr::trace"; }>`
- **Summary**: Stable build-time module ids for the M1 spatial SSR artifact set.

### SSR_TEMPORAL_COMPACT_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_TEMPORAL_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HZB SSR temporal resolve (`ssr_temporal`), composed verbatim from `ssr-temporal.wgsl`.

### SSR_TEMPORAL_FRAGMENT_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_TEMPORAL_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_TRACE_COMPACT_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_TRACE_COMPUTE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Deferred HZB SSR compute trace (`ssr_trace`), composed verbatim from `depth-pyramid-sample.wgsl` + `standard-gbuffer.wgsl` + `scene-temporal.wgsl` + `ssr-ray.wgsl` + `ssr-trace.wgsl`.

### SSR_TRACE_FRAGMENT_COMPACT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### SSR_TRACE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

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

### StandardMaterialProgramKey

- **Kind**: `interface`
- **Signature**: `interface StandardMaterialProgramKey { specularAa?; mobileBrdf?; flatShading?; pass?; shadingModel; tier; tierIndex?; textureMask, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `specularAa` | no | `boolean \| undefined` |
| `mobileBrdf` | no | `boolean \| undefined` |
| `flatShading` | no | `boolean \| undefined` |
| `pass` | no | `string \| undefined` |
| `shadingModel` | yes | `KernelShadingModel` |
| `tier` | yes | `StandardMaterialTier` |
| `tierIndex` | no | `0 \| 1 \| undefined` |
| `textureMask` | yes | `number` |
| `lobeFlags` | yes | `number` |
| `layerBits` | yes | `number` |
| `featureBits` | no | `number \| undefined` |
| `alphaMode` | yes | `'opaque' \| 'mask' \| 'hash' \| 'blend'` |
| `opaqueForwardOutput` | no | `true` |
| `skinned` | yes | `boolean` |
| `hasVertexColor` | yes | `boolean` |
| `tangentFrame32` | yes | `boolean` |
| `uvPairCount` | yes | `1 \| 2 \| 3 \| 4` |
| `maxUvChannel` | no | `number \| undefined` |
| `uvChannelMask` | no | `number \| undefined` |
| `localClipPlaneCount` | yes | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` |

### StandardMaterialShaderPass

- **Kind**: `type`
- **Signature**: `type StandardMaterialShaderPass = | 'forward' | 'forward-screen-shadow' | 'deferred-gbuffer-full' | 'deferred-gbuffer-compact' | 'depth-prepass' | 'shadow-caster' | 'velocity'`

### StandardMaterialTextureSlot

- **Kind**: `const`
- **Signature**: `{ readonly baseColor: 0; readonly normal: 1; readonly metallicRoughness: 2; readonly emissive: 3; readonly occlusion: 4; readonly metallic: 5; readonly roughness: 6; readonly alpha: 7; readonly bump:…`

### StandardMaterialTier

- **Kind**: `type`
- **Signature**: `type StandardMaterialTier = 'tier0' | 'tier1'`

### StandardMaterialWgslOptionsLike

- **Kind**: `interface`
- **Signature**: `interface StandardMaterialWgslOptionsLike { pass?; standardReusesOcclusionFromMR?; displacementMode?; thinTranslucentStage?; msaaCentroid?; triplanar?; parallax?; normalMapSpace?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `pass` | no | `StandardMaterialShaderPass \| undefined` |
| `standardReusesOcclusionFromMR` | no | `boolean \| undefined` |
| `displacementMode` | no | `0 \| 1 \| undefined` |
| `thinTranslucentStage` | no | `'filter' \| 'radiance' \| undefined` |
| `msaaCentroid` | no | `boolean \| undefined` |
| `triplanar` | no | `\| boolean \| { readonly space?: 'world' \| 'object'; readonly scale?: number; readonly sharpness?: nu…` |
| `parallax` | no | `boolean \| { readonly scale?: number; readonly bias?: number } \| undefined` |
| `normalMapSpace` | no | `'tangent' \| 'object' \| undefined` |
| `shadowAlphaMode` | no | `'default' \| 'texture' \| 'opaque' \| undefined` |
| `hasLodTransition` | no | `boolean \| undefined` |
| `surfaceModuleWgsl` | no | `string \| undefined` |
| `surfaceSwitches` | no | `SurfaceV1PreambleSwitches \| undefined` |
| `forwardExtras` | no | `boolean \| undefined` |
| `pointShadow` | no | `boolean \| undefined` |
| `ltcManualBilinear` | no | `boolean \| undefined` |
| `unfoggedOpaque` | no | `boolean \| undefined` |
| `compactChannels` | no | `boolean \| undefined` |
| `withTemporal` | no | `boolean \| undefined` |

### standardNormalBasis

- **Kind**: `function`
- **Signature**: `(flatShading: boolean | undefined, flags?: "mat_flags" | "raw_mat_flags", defaultOpaque?: boolean) => string`

### standardNormalSpread

- **Kind**: `function`
- **Signature**: `(flatShading: boolean | undefined, smooth: string, specularAa?: boolean) => string`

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

### StandardPbrSkipSamplesSpec

- **Kind**: `interface`
- **Signature**: `interface StandardPbrSkipSamplesSpec { albedo?; normal?; mr?; occlusion?; emissive?; uvDeriv? }`

| Member | Required | Type |
|---|---|---|
| `albedo` | no | `boolean \| undefined` |
| `normal` | no | `boolean \| undefined` |
| `mr` | no | `boolean \| undefined` |
| `occlusion` | no | `boolean \| undefined` |
| `emissive` | no | `boolean \| undefined` |
| `uvDeriv` | no | `boolean \| undefined` |

### standardPbrTextureBindings

- **Kind**: `function`
- **Signature**: `(mask: number | undefined, uniform: boolean) => string`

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

### standardVertexLayout

- **Kind**: `function`
- **Signature**: `() => readonly GPUVertexBufferLayout[]`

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

### StoredComposedVariantRecord

- **Kind**: `interface`
- **Signature**: `interface StoredComposedVariantRecord { storageKey; engineShaderCacheVersion; backend; templateContentHash; variantFeatureKey; payload; byteSize; updatedAt }`

| Member | Required | Type |
|---|---|---|
| `storageKey` | yes | `string` |
| `engineShaderCacheVersion` | yes | `string` |
| `backend` | yes | `string` |
| `templateContentHash` | yes | `string` |
| `variantFeatureKey` | yes | `string` |
| `payload` | yes | `CachedComposedVariantPayload` |
| `byteSize` | yes | `number` |
| `updatedAt` | yes | `number` |

### stripShaderDirectives

- **Kind**: `function`
- **Signature**: `(source: string, defines: ReadonlySet<string>) => string`
- **Summary**: Resolves `#ifdef` / `#ifndef` / `#else` / `#endif` against `defines` and drops every other directive line, so an import-composed module can be embedded in a self-contained program.

### stripUnsupportedForwardExtrasWgsl

- **Kind**: `function`
- **Signature**: `(code: string) => string`

### stripUnsupportedPointShadowCubeArrayWgsl

- **Kind**: `function`
- **Signature**: `(code: string) => string`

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

### supportsDefaultOpaqueReads

- **Kind**: `function`
- **Signature**: `(mask: number | undefined) => boolean`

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

### synthesizeStandardMaterialPass

- **Kind**: `function`
- **Signature**: `(pass: StandardMaterialShaderPass, input: StandardMaterialShaderBuildInput, key: StandardMaterialProgramKey, plan: ResolvedMaterialGroup1Plan, surface: AnalyzedSurfaceV1Module, vertexEntryPoint: stri…`

### synthesizeStandardMaterialPassWgsl

- **Kind**: `function`
- **Signature**: `(pass: StandardMaterialShaderPass, input: StandardMaterialWgslOptionsLike, key: StandardMaterialProgramKey, plan: MaterialGroup1ShaderPlanLike, surface: AnalyzedSurfaceV1Module, vertexEntryPoint: str…`
- **Summary**: Standalone WGSL does not require a pipeline specialization constant.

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

### TEXTURE_GENERATOR_VOLUME_RGBA8_SOURCE

- **Kind**: `const`
- **Signature**: `"\n@group(0) @binding(0) var<storage, read_write> generatorVolume: array<u32>;\n@group(0) @binding(1) var<uniform> generatorExtent: vec4<u32>;\n\n@compute @workgroup_size(4, 4, 4)\nfn cs_generator_vo…`
- **Summary**: One RGBA8 texel per invocation, packed into a u32 for a portable buffer-to-volume copy.

### TEXTURE_GENERATOR_VOLUME_SOURCE

- **Kind**: `const`
- **Signature**: `"\n@group(0) @binding(0) var<storage, read_write> generatorVolume: array<u32>;\n@group(0) @binding(1) var<uniform> generatorExtent: vec4<u32>;\n\n@compute @workgroup_size(4, 4, 4)\nfn cs_generator_vo…`

### THIN_TRANSLUCENT_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single-authority 2-pass thin-translucent transmission & radiance blend helpers from `thin-translucent.wgsl`.

### toCompactAoNormalLayoutWgsl

- **Kind**: `function`
- **Signature**: `(wgsl: string) => string`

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

### toPortableGtaoRasterWgsl

- **Kind**: `function`
- **Signature**: `(wgsl: string, supportsCompute: boolean) => string`

### TSR_ANALYZE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_ANALYZE_NO_ATOMICS_WGSL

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

### TSR_CLEAR_PREV_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_COMPOSE_TRANSLUCENCY_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_COMPOSE_TRANSLUCENCY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_DETECT_THIN_GEOMETRY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_DIAGNOSTIC_CAPTURE_NO_ATOMICS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_DIAGNOSTIC_CAPTURE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_DILATE_FRAGMENT_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_DILATE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_DILATE_NO_ATOMICS_VELOCITY_WGSL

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

### TSR_MEASURE_COVERAGE_WGSL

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

### TSR_MOIRE_MEASURE_THIN_WGSL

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

### TSR_RECONSTRUCT_HALF_NO_ATOMICS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_HALF_VELOCITY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_HALF_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_LEAN_HALF_NO_ATOMICS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_LEAN_HALF_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_LEAN_NO_ATOMICS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_LEAN_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RECONSTRUCT_NO_ATOMICS_WGSL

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

### TSR_REJECT_NO_ATOMICS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_REJECT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RESOLVE_FRAGMENT_WGSL

- **Kind**: `const`
- **Signature**: `string`

### TSR_RESOLVE_HALF_WGSL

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

### TSR_WEIGHT_RELAXATION_WGSL

- **Kind**: `const`
- **Signature**: `string`

### UNIFORM_PBR_FLAG_INLINE_SSR

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Demand-driven WebGL2 Uniform PBR texture flags (base = 11 textures, max all-on = 16/16).

### UNIFORM_PBR_FLAG_NO_LOCAL

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Inverse flag: the default full program must retain local lighting.

### UNIFORM_PBR_FLAG_PLANAR_REFLECTION

- **Kind**: `const`
- **Signature**: `2`

### UNIFORM_PBR_FLAG_RECT_AREA_LTC

- **Kind**: `const`
- **Signature**: `4`

### UNIFORM_PBR_FLAGS_ALL

- **Kind**: `const`
- **Signature**: `number`

### UNIFORM_PBR_FLAGS_OIT_ALL

- **Kind**: `const`
- **Signature**: `number`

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

### VFX_BILLBOARD_VB_WGSL

- **Kind**: `const`
- **Signature**: `string`

### VFX_BILLBOARD_WGSL

- **Kind**: `const`
- **Signature**: `string`

### VFX_SIMULATE_WGSL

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

### WGSL_BARREL_DISTORTION

- **Kind**: `const`
- **Signature**: `"\nstruct BarrelDistortionParams {\n strength : f32,\n centerX : f32,\n centerY : f32,\n radiusSquared : f32,\n};\n\nfn barrel_distortion_display_to_scene_uv(\n inputUv : vec2<f32>,\n params : Barrel…`

### WGSL_CHROMATIC_ABERRATION

- **Kind**: `const`
- **Signature**: `string`

### WGSL_DECAL_PROJECT_DEFERRED_COMPACT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_DECAL_PROJECT_DEFERRED_FULL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_DECAL_PROJECT_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_CONTACT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_DEPTH_POSITION_ONLY

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_DEPTH_PREPASS_MASKED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_DEPTH_PREPASS_MASKED_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_DIRECTIONAL_SHADOW_ROUTE_A

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_SCREEN_COMPOSE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_SCREEN_DATA_BASEPASS_HELPERS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_SCREEN_SHADOW_RECEIVER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FORWARD_SHADOW_PROJECTION

- **Kind**: `const`
- **Signature**: `string`

### WGSL_FXAA_LINEAR_HDR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_GBUFFER_HZB_DOWNSAMPLE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_GBUFFER_HZB_MIP0

- **Kind**: `const`
- **Signature**: `string`

### WGSL_GBUFFER_OCCLUSION_CULL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_CARD_CAPTURE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_GBUFFER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_GBUFFER_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_NORMAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_OPAQUE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_OPAQUE_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SCREEN_SKINNED_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SUN_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_FORWARD_SUN_SHADOW_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_NO_POINT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OIT_NO_POINT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_OPAQUE_SKINNED_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_NO_POINT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_SKINNED_UNFOGGED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_PBR_UNFOGGED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SCENE_DATA_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SCENE_DATA_TEMPORAL_SCENE4BGL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_SKINNED_OIT_NO_POINT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_4BGL_UNLIT_PRIMITIVE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_BLOOM_BLUR_H

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_BLOOM_BLUR_V

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_BLOOM_EXTRACT_H

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_BLOOM_PREFILTER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_CONTACT_SHADOW_MASK

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEBUG_LINES

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_TEMPORAL_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_CHANNELS_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_SSS_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_TEMPORAL_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_COMPACT_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_SKINNED_UNTEXTURED_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_UNTEXTURED_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_NO_PRIM_ID

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_UNTEXTURED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_UNTEXTURED_NO_PRIM_ID

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_GBUFFER_VISIBLE_SURFACE_UNTEXTURED_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_NO_POINT_SHADOW

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_SUBSURFACE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_SUBSURFACE_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_REFLECTIONS_UNFOGGED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_SUBSURFACE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_SUBSURFACE_NO_EXTRAS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEFERRED_LIGHTING_UNFOGGED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEPTH_COPY

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Colorless single-sample depth copy into a depth attachment.

### WGSL_KERNEL_DEPTH_PREPASS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEPTH_PREPASS_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_DEPTH_RESOLVE_MSAA

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Colorless nearest covered Reverse-Z MSAA depth resolve (matches `msaa-depth-resolve.ts`).

### WGSL_KERNEL_DEPTH_RESOLVE_MSAA_SURFACE

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Paired nearest-sample MSAA depth + temporal surface resolve (matches `msaa-depth-resolve.ts`).

### WGSL_KERNEL_ENV_BACKGROUND

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_ENV_BACKGROUND_CUBE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_INSTANCED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_MASKED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_MASKED_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FALLBACK_DEPTH_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_FXAA

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_HZB_REDUCE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_HZB_SEED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_HZB_SEED_MSAA

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_MEDIUM_MSAA_PAIRED_RESOLVE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_MEDIUM_MSAA_PAIRED_RESOLVE_WITH_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_PRESENT_BLIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_MASKED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_MASKED_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_TILE_CLEAR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SHADOW_TILE_EXTRACT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SKYBOX

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SSAO_FULL_DEPTH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_SSR_HISTORY_COPY

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_TONEMAP_LINEAR_LDR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_TONEMAP_LINEAR_LDR_LUT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_TONEMAP_OUTPUT

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Multi-curve Output Transform composed directly from `@forgeax/engine-shader` `standard-output-v2.wgsl`.

### WGSL_KERNEL_TONEMAP_OUTPUT_LUT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UI_LAYER_OVERLAY

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UI_OVERLAY

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UI_OVERLAY_STRAIGHT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_FORWARD_SCREEN

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_FORWARD_SCREEN_INSTANCED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_FORWARD_SCREEN_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_INSTANCED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_INSTANCED_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_LTC_MANUAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_SKINNED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_SKINNED_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_PBR_UNFOGGED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_KERNEL_UNIFORM_UNLIT_OIT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LENS_EFFECTS

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LENS_FLARE_BLUR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LENS_FLARE_COMPOSITE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LENS_FLARE_PREFILTER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LENS_FLARE_WITH_BLOOM

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_COMPOSITE_V2

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_DEFERRED_GBUF_UNPACK

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_GI_RESOLVE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_HZB_BUILD

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_ALLOC_HIST

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_CLEAR

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_ENQUEUE_TRACES

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_FILTER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_FINALIZE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_MARK_USED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_PROBE_OFFSET

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_SELECT_BUCKET

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_SETUP_INDIRECT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_SH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_TRACE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_UPDATE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_RC_UPDATE_USED

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_REFL_DENOISE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_REFL_RESOLVE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_REFL_SPATIAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_REFL_TRACE_HWRT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_REFL_TRACE_V2

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_BATCH_DIRECT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_BUILD_LIGHT_TILES

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_BUILD_PRIORITY_HIST

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_BUILD_UPDATE_LIST

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_CLEAR_UPDATE_CTX

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_COMBINE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_DIRECT_HWRT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_RAD_FILTER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_RAD_INTEGRATE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_RAD_TO_SH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_RAD_TRACE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_SELECT_BUCKET

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_SHADOW_MASK_ATTEN

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_SPLICE_TILES

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SC_TILE_DEPTH_RANGES

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SHORT_RANGE_AO

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SHORT_RANGE_AO_TEMPORAL

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SP_ADAPTIVE_SPAWN

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SP_COMPOSITE_OCT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SP_FILTER_OCT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SP_GATHER

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SP_OCT_MIP

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SP_PLACE_UNIFORM

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SP_PROJECT_SH

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SP_SETUP_INDIRECT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_SP_TRACE_HWRT

- **Kind**: `const`
- **Signature**: `string`

### WGSL_LUMEN_TRANSLUCENCY_VOLUME

- **Kind**: `const`
- **Signature**: `string`

### WGSL_SLOT_TEXTURE_IDENT

- **Kind**: `const`
- **Signature**: `readonly string[]`

### WGSL_TSR_TRANSLUCENT_RESPONSE_COMPUTE

- **Kind**: `const`
- **Signature**: `string`

### WGSL_TSR_TRANSLUCENT_RESPONSE_FRAGMENT

- **Kind**: `const`
- **Signature**: `string`

### withAtmosphereCloudShadowVisibility

- **Kind**: `function`
- **Signature**: `(source: string, viewVar: "parameters" | "view", binding: number) => string | undefined`

### withSupportedLeanInputs

- **Kind**: `function`
- **Signature**: `{ (key: string): string; (key: string | undefined): string | undefined; }`
- **Summary**: A pass-level flip (coverage, LOD cross-fade) can move a lean-input key off the published rows; it then selects the general inputs of the same row.
