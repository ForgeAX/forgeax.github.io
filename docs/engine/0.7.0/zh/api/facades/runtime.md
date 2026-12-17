# @forgeax/engine/runtime

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 59 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime';
```

## 导出符号

### acceptWaterSceneZoneGround

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string, generation: number) => Result<boolean, WaterError>`

### acquireCanvasContext

- **类型**: `function`
- **签名**: `(canvas: RhiCanvasTarget) => Result<RhiCanvasContext, RhiError>`
- **说明**: Acquire a canvas rendering context from an HTMLCanvasElement (M3 / w15).

### AssetError

- **类型**: `class`
- **签名**: `class AssetError`
- **说明**: Structured asset error -- four-field surface (`.code` / `.expected` / `.hint` / `.message`) structurally parallel to `@forgeax/engine-rhi` `RhiError` + `@forgeax/engine-remote` `InspectorError` + `Met

### AssetErrorCode

- **类型**: `type`
- **签名**: `type AssetErrorCode = keyof typeof assetErrorHints`
- **说明**: Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp

### createDevImportTransport

- **类型**: `function`
- **签名**: `(binding?: DevImportTransportBinding) => ImportTransport`
- **说明**: Build a dev-only {@link ImportTransport} that POSTs single-GUID imports to the dev server.

### createRenderer

- **类型**: `function`
- **签名**: `(canvas: RhiCanvasTarget, options?: RendererOptions, bundler?: BundlerOptions) => Promise<Result<Renderer, EngineEnvironmentError | RenderError>>`
- **说明**: Assemble the sole public renderer host.

### defaultAssetDecoderContributions

- **类型**: `const`
- **签名**: `readonly AssetDecoderContributionRef[]`

### EngineEnvironmentError

- **类型**: `class`
- **签名**: `class EngineEnvironmentError`

### Handle

- **类型**: `type`
- **签名**: `type Handle = number & { readonly __handle: { readonly target: T; readonly mode: M }; }`
- **说明**: Phantom-branded Handle: a `number` carrying two type tags.

### invalidateWaterSceneZoneGround

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string, zoneGeneration: number) => Result<Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly providers: readonly Wat…`

### LimitExceededDetail

- **类型**: `interface`
- **签名**: `interface LimitExceededDetail { maxStorageBufferBindingSize; requestedBytes }`
- **说明**: Detail structure exclusive to the `limit-exceeded` path.

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxStorageBufferBindingSize` | 是 | `number` |
| `requestedBytes` | 是 | `number` |

### MATERIAL_PARAM_TYPES

- **类型**: `const`
- **签名**: `readonly ["f32", "i32", "u32", "vec2", "vec3", "vec4", "color", "texture2d", "texture2d_array", "texture3d", "texture_cube", "texture_depth_2d", "texture_cube_array", "texture_external", "sampler", "…`
- **说明**: v2 material parameter type whitelist — 17 ordered literal tuple (D-7).

### MaterialAsset

- **类型**: `type`
- **签名**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **说明**: One authored material subject.

### MaterialPass

- **类型**: `interface`
- **签名**: `interface MaterialPass { name; program; outputs?; renderState? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `program` | 是 | `MaterialProgram` |
| `outputs` | 否 | `readonly MaterialColorOutput[]` |
| `renderState` | 否 | `Readonly<Record<string, unknown>>` |

### ParamSchemaEntry

- **类型**: `type`
- **签名**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`
- **说明**: Single material parameter schema entry — discriminated union over the three families (Numeric / TextureBinding / StorageBinding).

### publishWaterRiverBake

- **类型**: `function`
- **签名**: `(world: World, guid: string, bodyGeneration: number, grid: WaterBakedQueryGrid, normalTextureHandle: AssetHandle<"texture">) => Result<void, AssetError | WaterError>`
- **说明**: Publish a decoded /2 pair while Runtime holds its exact normal Asset version through admission.

### quat

- **类型**: `const`
- **签名**: `typeof import("./quat")`

### registryWaterMaterialReference

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, guid: string) => WaterMaterialResolution`
- **说明**: Resolve admitted material references through the Registry's owned asset closure.

### RenderQueue

- **类型**: `const`
- **签名**: `{ readonly Background: 1000; readonly Geometry: 2000; readonly AlphaTest: 2450; readonly Transparent: 3000; readonly Overlay: 4000; }`
- **说明**: Standard render queue constants (AC-04).

### RhiAssetNotRegisteredDetail

- **类型**: `interface`
- **签名**: `interface RhiAssetNotRegisteredDetail { assetHandle }`
- **说明**: Detail structure exclusive to the `asset-not-registered` path (D-S6).

| 成员 | 必填 | 类型 |
|---|---|---|
| `assetHandle` | 是 | `number` |

### RhiError

- **类型**: `class`
- **签名**: `class RhiError { runtimeFailure(), invalidDescriptor(), alreadyDestroyed(), featureNotEnabled(), unavailable() }`
- **说明**: Structured RHI error.

### RhiErrorCode

- **类型**: `type`
- **签名**: `type RhiErrorCode = | 'adapter-unavailable' | 'feature-not-enabled' | 'limit-exceeded' | 'shader-compile-failed' | 'rhi-not-available' | 'webgpu-runtime-error' | 'command-encoder-finished' | 'render-…`
- **说明**: Closed RhiErrorCode union.

### RhiErrorDetail

- **类型**: `type`
- **签名**: `type RhiErrorDetail = | RhiPipelineLibraryLimitDetail | RhiShaderCompileDetail | RhiAssetNotRegisteredDetail | RhiWebgpuRuntimeDetail | LimitExceededDetail | RhiMultiLightDetail | RhiInstancingExceed…`

### RhiShaderCompileDetail

- **类型**: `interface`
- **签名**: `interface RhiShaderCompileDetail { compilerMessages }`
- **说明**: Detail structure exclusive to the `shader-compile-failed` path.

| 成员 | 必填 | 类型 |
|---|---|---|
| `compilerMessages` | 是 | `readonly GPUCompilationMessage[]` |

### RhiWebgpuRuntimeCause

- **类型**: `interface`
- **签名**: `interface RhiWebgpuRuntimeCause { code; message; name?; detail? }`
- **说明**: Structured non-RHI causes carried by a `webgpu-runtime-error` wrapper.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `message` | 是 | `string` |
| `name` | 否 | `string` |
| `detail` | 否 | `object` |

### RhiWebgpuRuntimeDetail

- **类型**: `interface`
- **签名**: `interface RhiWebgpuRuntimeDetail { error }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `error` | 是 | `RhiError \| RhiWebgpuRuntimeCause` |

### rootsToSceneAsset

- **类型**: `function`
- **签名**: `(registry: SceneAssetGuidLookup, world: World, roots: EntityHandle[]) => Result<SceneAsset, CollectError>`
- **说明**: Collect a forest of entity subtrees into a self-contained SceneAsset.

### SamplerAsset

- **类型**: `interface`
- **签名**: `interface SamplerAsset { kind; magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; lodMinClamp?, … (+3) }`
- **说明**: Sampler asset POD shape aligned with `@webgpu/types ^0.1.69` `GPUSamplerDescriptor` subset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'sampler'` |
| `magFilter` | 否 | `GPUFilterMode` |
| `minFilter` | 否 | `GPUFilterMode` |
| `mipmapFilter` | 否 | `GPUMipmapFilterMode` |
| `addressModeU` | 否 | `GPUAddressMode` |
| `addressModeV` | 否 | `GPUAddressMode` |
| `addressModeW` | 否 | `GPUAddressMode` |
| `lodMinClamp` | 否 | `number` |
| `lodMaxClamp` | 否 | `number` |
| `compare` | 否 | `GPUCompareFunction` |
| `maxAnisotropy` | 否 | `number` |

### SceneAssetGuidLookup

- **类型**: `interface`
- **签名**: `interface SceneAssetGuidLookup { guidOf }`
- **说明**: The collector needs identity lookup, not an authoring registry implementation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guidOf` | 是 | `(handle: number) => string \| undefined` |

### serializeSceneAssetToPack

- **类型**: `function`
- **签名**: `(sceneAsset: SceneAsset, components: ReadonlyMap<string, EcsComponent>, guid?: string) => Result<Record<string, unknown>, SceneCollectAssetGuidUnresolvedError>`

### SpriteAnimationInvalidError

- **类型**: `class`
- **签名**: `class SpriteAnimationInvalidError { resolvePolicy() }`

### spriteAnimationTickSystem

- **类型**: `function`
- **签名**: `(world: World) => Result<void, SpriteAnimationInvalidError>`
- **说明**: Advance every `SpriteAnimation` entity and write its current UV slice to `SpriteRegionOverride`.

### SpriteParamValues

- **类型**: `type`
- **签名**: `type SpriteParamValues = { baseColorTexture: string; colorTint?: readonly [number, number, number, number]; region?: readonly [number, number, number, number]; pivotAndSize?: readonly [number, number…`
- **说明**: Typed `MaterialAsset.values` shape for the `forgeax::sprite` shader.

### TextureAsset

- **类型**: `interface`
- **签名**: `interface TextureAsset { kind; shape; format; data; encoding?; colorSpace; mips; skippableMips? }`
- **说明**: One logical texture identity; shape and mips are the only dimension facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture'` |
| `shape` | 是 | `TextureShape` |
| `format` | 是 | `GPUTextureFormat` |
| `data` | 是 | `Uint8Array` |
| `encoding` | 否 | `'basis' \| 'ktx2'` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |
| `mips` | 是 | `TextureMipPolicy` |
| `skippableMips` | 否 | `boolean` |

### VertexAttributeMap

- **类型**: `interface`
- **签名**: `interface VertexAttributeMap { position?; normal?; uv?; tangent?; skinIndex?; skinWeight?; uv1?; uv2?, … (+7) }`
- **说明**: VertexAttributeMap — 14-key closed set (feat-20260823 vertex-color asset closure).

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `normal` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `tangent` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinIndex` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinWeight` | 否 | `ArrayBuffer \| Float32Array \| Uint8Array \| Uint16Array` |
| `uv1` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv2` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv3` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv4` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv5` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv6` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv7` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `color` | 否 | `Float32Array` |
| `tangentFrame` | 否 | `Uint32Array` |

### WATER_BUOYANCY_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterBuoyancyState>`

### WATER_SCENE_STATUS_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterSceneStatus>`

### WATER_SYSTEM_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterSystem>`
- **说明**: Shared producer/consumer identities.

### WATER_VISUAL_CONTACTS_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterVisualContactState>`

### WaterBuoyancy

- **类型**: `system`
- **签名**: `SystemSet`

### WaterBuoyancyCompletion

- **类型**: `system`
- **签名**: `SystemSet`

### WaterBuoyancyState

- **类型**: `interface`
- **签名**: `interface WaterBuoyancyState { asyncEnabled; async; steps; forceEvents; splashWakeEvents }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asyncEnabled` | 是 | `boolean` |
| `async` | 是 | `Readonly<{ execution: 'disabled' \| 'worker-solver' \| 'unsupported'; submitted: number; completed: n…` |
| `steps` | 是 | `readonly Readonly<{ entity: number; result: Result<WaterBuoyancyStep, WaterBuoyancyFailure>; }>[]` |
| `forceEvents` | 是 | `readonly WaterBuoyancyForceEvent[]` |
| `splashWakeEvents` | 是 | `readonly WaterSplashWakeEvent[]` |

### WaterContactProbes

- **类型**: `system`
- **签名**: `SystemSet`

### waterSceneBuildMeshView

- **类型**: `function`
- **签名**: `(world: World, zoneEntity: number, view: WaterMeshViewInput) => Result<WaterZoneMeshPublication, WaterError>`

### waterSceneBuildMeshViews

- **类型**: `function`
- **签名**: `(world: World, view: WaterMeshViewInput) => readonly WaterZoneMeshPublication[]`

### WaterSceneDependencyFailure

- **类型**: `type`
- **签名**: `type WaterSceneDependencyFailure = Readonly<{ guid: string; kind: string; code: string; expected: string; hint: string; detail?: unknown; }>`

### waterSceneMeshView

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string, viewId: string) => WaterZoneMeshPublication | undefined`

### waterScenePlugin

- **类型**: `function`
- **签名**: `(options?: WaterScenePluginOptions) => Plugin`

### WaterSceneReconcile

- **类型**: `system`
- **签名**: `SystemSet`

### waterSceneRiverBakeNormalTexture

- **类型**: `function`
- **签名**: `(world: World, entity: number) => WaterSceneRiverBakeNormalTexture | undefined`

### WaterSceneRiverBakeNormalTexture

- **类型**: `type`
- **签名**: `type WaterSceneRiverBakeNormalTexture = Readonly<{ guid: string; handle: AssetHandle<'texture'>; revision: number; texture: TextureAsset; }>`

### waterSceneSnapshot

- **类型**: `function`
- **签名**: `(world: World, entity: number) => WaterBodySnapshot | undefined`

### WaterSceneStatus

- **类型**: `type`
- **签名**: `type WaterSceneStatus = { duplicateZoneAssetGuids: readonly string[]; invalidBodyTransforms: readonly string[]; invalidZoneTransforms: readonly string[]; invalidExclusionTransforms: readonly string[]…`

### waterSceneWaterInfoGeometry

- **类型**: `function`
- **签名**: `(world: World, entity: number) => WaterSceneWaterInfoGeometry | undefined`

### WaterSceneWaterInfoGeometry

- **类型**: `type`
- **签名**: `type WaterSceneWaterInfoGeometry = Readonly<{ bodyEntity: number; bodyGuid: string; sourceAssetGuid: string; bodyTransformM: readonly number[]; geometryGeneration: number; geometryReceipt: NonNullabl…`

### WaterSceneWaterInfoMesh

- **类型**: `type`
- **签名**: `type WaterSceneWaterInfoMesh = Readonly<{ guid: string; version: string; mesh: MeshAsset }>`

### waterSceneWaterSurfaceSource

- **类型**: `function`
- **签名**: `(world: World, bodyGuid: string, source: "live" | "baked", sourceRecipeGuid?: string) => WaterSurfaceSourceDescriptor | undefined`

### waterSceneZoneGround

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string) => ResultErr<WaterError> | ResultOk<Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly providers: readonly W…`
- **说明**: Zone-owned Landscape input state for WaterInfo ground capture.

### waterSceneZoneSnapshot

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string) => Readonly<{ guid: string; sourceRevision: number; generation: number; worldMatrixM: readonly number[]; asset: WaterZoneSource; }> | undefined`
