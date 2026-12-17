# @forgeax/engine/runtime

> ForgeAX Engine 0.7.0 · Tier: `game` · 59 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime';
```

## Exports

### acceptWaterSceneZoneGround

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string, generation: number) => Result<boolean, WaterError>`

### acquireCanvasContext

- **Kind**: `function`
- **Signature**: `(canvas: RhiCanvasTarget) => Result<RhiCanvasContext, RhiError>`
- **Summary**: Acquire a canvas rendering context from an HTMLCanvasElement (M3 / w15).

### AssetError

- **Kind**: `class`
- **Signature**: `class AssetError`
- **Summary**: Structured asset error -- four-field surface (`.code` / `.expected` / `.hint` / `.message`) structurally parallel to `@forgeax/engine-rhi` `RhiError` + `@forgeax/engine-remote` `InspectorError` + `Met

### AssetErrorCode

- **Kind**: `type`
- **Signature**: `type AssetErrorCode = keyof typeof assetErrorHints`
- **Summary**: Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp

### createDevImportTransport

- **Kind**: `function`
- **Signature**: `(binding?: DevImportTransportBinding) => ImportTransport`
- **Summary**: Build a dev-only {@link ImportTransport} that POSTs single-GUID imports to the dev server.

### createRenderer

- **Kind**: `function`
- **Signature**: `(canvas: RhiCanvasTarget, options?: RendererOptions, bundler?: BundlerOptions) => Promise<Result<Renderer, EngineEnvironmentError | RenderError>>`
- **Summary**: Assemble the sole public renderer host.

### defaultAssetDecoderContributions

- **Kind**: `const`
- **Signature**: `readonly AssetDecoderContributionRef[]`

### EngineEnvironmentError

- **Kind**: `class`
- **Signature**: `class EngineEnvironmentError`

### Handle

- **Kind**: `type`
- **Signature**: `type Handle = number & { readonly __handle: { readonly target: T; readonly mode: M }; }`
- **Summary**: Phantom-branded Handle: a `number` carrying two type tags.

### invalidateWaterSceneZoneGround

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string, zoneGeneration: number) => Result<Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly providers: readonly Wat…`

### LimitExceededDetail

- **Kind**: `interface`
- **Signature**: `interface LimitExceededDetail { maxStorageBufferBindingSize; requestedBytes }`
- **Summary**: Detail structure exclusive to the `limit-exceeded` path.

| Member | Required | Type |
|---|---|---|
| `maxStorageBufferBindingSize` | yes | `number` |
| `requestedBytes` | yes | `number` |

### MATERIAL_PARAM_TYPES

- **Kind**: `const`
- **Signature**: `readonly ["f32", "i32", "u32", "vec2", "vec3", "vec4", "color", "texture2d", "texture2d_array", "texture3d", "texture_cube", "texture_depth_2d", "texture_cube_array", "texture_external", "sampler", "…`
- **Summary**: v2 material parameter type whitelist — 17 ordered literal tuple (D-7).

### MaterialAsset

- **Kind**: `type`
- **Signature**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **Summary**: One authored material subject.

### MaterialPass

- **Kind**: `interface`
- **Signature**: `interface MaterialPass { name; program; outputs?; renderState? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `program` | yes | `MaterialProgram` |
| `outputs` | no | `readonly MaterialColorOutput[]` |
| `renderState` | no | `Readonly<Record<string, unknown>>` |

### ParamSchemaEntry

- **Kind**: `type`
- **Signature**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`
- **Summary**: Single material parameter schema entry — discriminated union over the three families (Numeric / TextureBinding / StorageBinding).

### publishWaterRiverBake

- **Kind**: `function`
- **Signature**: `(world: World, guid: string, bodyGeneration: number, grid: WaterBakedQueryGrid, normalTextureHandle: AssetHandle<"texture">) => Result<void, AssetError | WaterError>`
- **Summary**: Publish a decoded /2 pair while Runtime holds its exact normal Asset version through admission.

### quat

- **Kind**: `const`
- **Signature**: `typeof import("./quat")`

### registryWaterMaterialReference

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, guid: string) => WaterMaterialResolution`
- **Summary**: Resolve admitted material references through the Registry's owned asset closure.

### RenderQueue

- **Kind**: `const`
- **Signature**: `{ readonly Background: 1000; readonly Geometry: 2000; readonly AlphaTest: 2450; readonly Transparent: 3000; readonly Overlay: 4000; }`
- **Summary**: Standard render queue constants (AC-04).

### RhiAssetNotRegisteredDetail

- **Kind**: `interface`
- **Signature**: `interface RhiAssetNotRegisteredDetail { assetHandle }`
- **Summary**: Detail structure exclusive to the `asset-not-registered` path (D-S6).

| Member | Required | Type |
|---|---|---|
| `assetHandle` | yes | `number` |

### RhiError

- **Kind**: `class`
- **Signature**: `class RhiError { runtimeFailure(), invalidDescriptor(), alreadyDestroyed(), featureNotEnabled(), unavailable() }`
- **Summary**: Structured RHI error.

### RhiErrorCode

- **Kind**: `type`
- **Signature**: `type RhiErrorCode = | 'adapter-unavailable' | 'feature-not-enabled' | 'limit-exceeded' | 'shader-compile-failed' | 'rhi-not-available' | 'webgpu-runtime-error' | 'command-encoder-finished' | 'render-…`
- **Summary**: Closed RhiErrorCode union.

### RhiErrorDetail

- **Kind**: `type`
- **Signature**: `type RhiErrorDetail = | RhiPipelineLibraryLimitDetail | RhiShaderCompileDetail | RhiAssetNotRegisteredDetail | RhiWebgpuRuntimeDetail | LimitExceededDetail | RhiMultiLightDetail | RhiInstancingExceed…`

### RhiShaderCompileDetail

- **Kind**: `interface`
- **Signature**: `interface RhiShaderCompileDetail { compilerMessages }`
- **Summary**: Detail structure exclusive to the `shader-compile-failed` path.

| Member | Required | Type |
|---|---|---|
| `compilerMessages` | yes | `readonly GPUCompilationMessage[]` |

### RhiWebgpuRuntimeCause

- **Kind**: `interface`
- **Signature**: `interface RhiWebgpuRuntimeCause { code; message; name?; detail? }`
- **Summary**: Structured non-RHI causes carried by a `webgpu-runtime-error` wrapper.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `message` | yes | `string` |
| `name` | no | `string` |
| `detail` | no | `object` |

### RhiWebgpuRuntimeDetail

- **Kind**: `interface`
- **Signature**: `interface RhiWebgpuRuntimeDetail { error }`

| Member | Required | Type |
|---|---|---|
| `error` | yes | `RhiError \| RhiWebgpuRuntimeCause` |

### rootsToSceneAsset

- **Kind**: `function`
- **Signature**: `(registry: SceneAssetGuidLookup, world: World, roots: EntityHandle[]) => Result<SceneAsset, CollectError>`
- **Summary**: Collect a forest of entity subtrees into a self-contained SceneAsset.

### SamplerAsset

- **Kind**: `interface`
- **Signature**: `interface SamplerAsset { kind; magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; lodMinClamp?, … (+3) }`
- **Summary**: Sampler asset POD shape aligned with `@webgpu/types ^0.1.69` `GPUSamplerDescriptor` subset.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'sampler'` |
| `magFilter` | no | `GPUFilterMode` |
| `minFilter` | no | `GPUFilterMode` |
| `mipmapFilter` | no | `GPUMipmapFilterMode` |
| `addressModeU` | no | `GPUAddressMode` |
| `addressModeV` | no | `GPUAddressMode` |
| `addressModeW` | no | `GPUAddressMode` |
| `lodMinClamp` | no | `number` |
| `lodMaxClamp` | no | `number` |
| `compare` | no | `GPUCompareFunction` |
| `maxAnisotropy` | no | `number` |

### SceneAssetGuidLookup

- **Kind**: `interface`
- **Signature**: `interface SceneAssetGuidLookup { guidOf }`
- **Summary**: The collector needs identity lookup, not an authoring registry implementation.

| Member | Required | Type |
|---|---|---|
| `guidOf` | yes | `(handle: number) => string \| undefined` |

### serializeSceneAssetToPack

- **Kind**: `function`
- **Signature**: `(sceneAsset: SceneAsset, components: ReadonlyMap<string, EcsComponent>, guid?: string) => Result<Record<string, unknown>, SceneCollectAssetGuidUnresolvedError>`

### SpriteAnimationInvalidError

- **Kind**: `class`
- **Signature**: `class SpriteAnimationInvalidError { resolvePolicy() }`

### spriteAnimationTickSystem

- **Kind**: `function`
- **Signature**: `(world: World) => Result<void, SpriteAnimationInvalidError>`
- **Summary**: Advance every `SpriteAnimation` entity and write its current UV slice to `SpriteRegionOverride`.

### SpriteParamValues

- **Kind**: `type`
- **Signature**: `type SpriteParamValues = { baseColorTexture: string; colorTint?: readonly [number, number, number, number]; region?: readonly [number, number, number, number]; pivotAndSize?: readonly [number, number…`
- **Summary**: Typed `MaterialAsset.values` shape for the `forgeax::sprite` shader.

### TextureAsset

- **Kind**: `interface`
- **Signature**: `interface TextureAsset { kind; shape; format; data; encoding?; colorSpace; mips; skippableMips? }`
- **Summary**: One logical texture identity; shape and mips are the only dimension facts.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture'` |
| `shape` | yes | `TextureShape` |
| `format` | yes | `GPUTextureFormat` |
| `data` | yes | `Uint8Array` |
| `encoding` | no | `'basis' \| 'ktx2'` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |
| `mips` | yes | `TextureMipPolicy` |
| `skippableMips` | no | `boolean` |

### VertexAttributeMap

- **Kind**: `interface`
- **Signature**: `interface VertexAttributeMap { position?; normal?; uv?; tangent?; skinIndex?; skinWeight?; uv1?; uv2?, … (+7) }`
- **Summary**: VertexAttributeMap — 14-key closed set (feat-20260823 vertex-color asset closure).

| Member | Required | Type |
|---|---|---|
| `position` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `normal` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `tangent` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinIndex` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinWeight` | no | `ArrayBuffer \| Float32Array \| Uint8Array \| Uint16Array` |
| `uv1` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv2` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv3` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv4` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv5` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv6` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv7` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `color` | no | `Float32Array` |
| `tangentFrame` | no | `Uint32Array` |

### WATER_BUOYANCY_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterBuoyancyState>`

### WATER_SCENE_STATUS_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterSceneStatus>`

### WATER_SYSTEM_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterSystem>`
- **Summary**: Shared producer/consumer identities.

### WATER_VISUAL_CONTACTS_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterVisualContactState>`

### WaterBuoyancy

- **Kind**: `system`
- **Signature**: `SystemSet`

### WaterBuoyancyCompletion

- **Kind**: `system`
- **Signature**: `SystemSet`

### WaterBuoyancyState

- **Kind**: `interface`
- **Signature**: `interface WaterBuoyancyState { asyncEnabled; async; steps; forceEvents; splashWakeEvents }`

| Member | Required | Type |
|---|---|---|
| `asyncEnabled` | yes | `boolean` |
| `async` | yes | `Readonly<{ execution: 'disabled' \| 'worker-solver' \| 'unsupported'; submitted: number; completed: n…` |
| `steps` | yes | `readonly Readonly<{ entity: number; result: Result<WaterBuoyancyStep, WaterBuoyancyFailure>; }>[]` |
| `forceEvents` | yes | `readonly WaterBuoyancyForceEvent[]` |
| `splashWakeEvents` | yes | `readonly WaterSplashWakeEvent[]` |

### WaterContactProbes

- **Kind**: `system`
- **Signature**: `SystemSet`

### waterSceneBuildMeshView

- **Kind**: `function`
- **Signature**: `(world: World, zoneEntity: number, view: WaterMeshViewInput) => Result<WaterZoneMeshPublication, WaterError>`

### waterSceneBuildMeshViews

- **Kind**: `function`
- **Signature**: `(world: World, view: WaterMeshViewInput) => readonly WaterZoneMeshPublication[]`

### WaterSceneDependencyFailure

- **Kind**: `type`
- **Signature**: `type WaterSceneDependencyFailure = Readonly<{ guid: string; kind: string; code: string; expected: string; hint: string; detail?: unknown; }>`

### waterSceneMeshView

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string, viewId: string) => WaterZoneMeshPublication | undefined`

### waterScenePlugin

- **Kind**: `function`
- **Signature**: `(options?: WaterScenePluginOptions) => Plugin`

### WaterSceneReconcile

- **Kind**: `system`
- **Signature**: `SystemSet`

### waterSceneRiverBakeNormalTexture

- **Kind**: `function`
- **Signature**: `(world: World, entity: number) => WaterSceneRiverBakeNormalTexture | undefined`

### WaterSceneRiverBakeNormalTexture

- **Kind**: `type`
- **Signature**: `type WaterSceneRiverBakeNormalTexture = Readonly<{ guid: string; handle: AssetHandle<'texture'>; revision: number; texture: TextureAsset; }>`

### waterSceneSnapshot

- **Kind**: `function`
- **Signature**: `(world: World, entity: number) => WaterBodySnapshot | undefined`

### WaterSceneStatus

- **Kind**: `type`
- **Signature**: `type WaterSceneStatus = { duplicateZoneAssetGuids: readonly string[]; invalidBodyTransforms: readonly string[]; invalidZoneTransforms: readonly string[]; invalidExclusionTransforms: readonly string[]…`

### waterSceneWaterInfoGeometry

- **Kind**: `function`
- **Signature**: `(world: World, entity: number) => WaterSceneWaterInfoGeometry | undefined`

### WaterSceneWaterInfoGeometry

- **Kind**: `type`
- **Signature**: `type WaterSceneWaterInfoGeometry = Readonly<{ bodyEntity: number; bodyGuid: string; sourceAssetGuid: string; bodyTransformM: readonly number[]; geometryGeneration: number; geometryReceipt: NonNullabl…`

### WaterSceneWaterInfoMesh

- **Kind**: `type`
- **Signature**: `type WaterSceneWaterInfoMesh = Readonly<{ guid: string; version: string; mesh: MeshAsset }>`

### waterSceneWaterSurfaceSource

- **Kind**: `function`
- **Signature**: `(world: World, bodyGuid: string, source: "live" | "baked", sourceRecipeGuid?: string) => WaterSurfaceSourceDescriptor | undefined`

### waterSceneZoneGround

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string) => ResultErr<WaterError> | ResultOk<Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly providers: readonly W…`
- **Summary**: Zone-owned Landscape input state for WaterInfo ground capture.

### waterSceneZoneSnapshot

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string) => Readonly<{ guid: string; sourceRevision: number; generation: number; worldMatrixM: readonly number[]; asset: WaterZoneSource; }> | undefined`
