# @forgeax/engine/render/authoring

> ForgeAX Engine 0.7.0 · Tier: `game` · 38 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/authoring';
```

## Exports

### addForwardOutputBloom

- **Kind**: `function`
- **Signature**: `(context: RenderPipelineBuildContext<RenderPipelineFrame>, topology: RenderPipelineTopology, color: RenderPipelineTarget) => Result<RenderPipelineTarget, RenderPipelineBuildError>`
- **Summary**: Give custom Forward outputs the Standard HDR Bloom stage before output encoding.

### ADDITIVE_BLEND

- **Kind**: `const`
- **Signature**: `GPUBlendState`
- **Summary**: Additive light: UE `BLEND_Additive` (colour One + One).

### addObservationCapturePass

- **Kind**: `function`
- **Signature**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, target: RenderPipelineTarget, domain: FrameObservationDomain) => Result<void, RenderGraphError>`

### addTypedOutputTransformPass

- **Kind**: `function`
- **Signature**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, input: RenderPipelineTarget, output: RenderPipelineTarget, options?: { readonly outputOnly?: boolean; readonly dither?: OutputDither; readonly glare?:…`

### addTypedScenePass

- **Kind**: `function`
- **Signature**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, options: TypedScenePassOptions, physical?: PhysicalSceneRaster) => Result<void, RenderGraphError>`

### CloudCookOptions

- **Kind**: `interface`
- **Signature**: `interface CloudCookOptions { loadRendererModules?; loadSource; compilerIdentity; compile }`

| Member | Required | Type |
|---|---|---|
| `loadRendererModules` | no | `() => Promise<{ readonly imports: Readonly<Record<string, string>>; readonly sourcePaths: readonly …` |
| `loadSource` | yes | `( packSourcePath: string, siblingWgsl: string, ) => Promise<{ readonly source: string; readonly pat…` |
| `compilerIdentity` | yes | `() => Promise<string>` |
| `compile` | yes | `( source: string, id: string, imports?: Readonly<Record<string, string>>, ) => Promise< Result< { r…` |

### cloudMaterialDecoder

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<CloudMaterialAsset, "cloud-material">`

### cloudMaterialInstanceDecoder

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<CloudMaterialInstanceAsset, "cloud-material-instance">`

### cloudMaterialInstanceKind

- **Kind**: `const`
- **Signature**: `AssetKind<CloudMaterialInstanceAsset, "cloud-material-instance">`

### cloudMaterialKind

- **Kind**: `const`
- **Signature**: `AssetKind<CloudMaterialAsset, "cloud-material">`

### CloudMaterialSource

- **Kind**: `interface`
- **Signature**: `interface CloudMaterialSource { version; model; parameters }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `1` |
| `model` | yes | `CloudMediumModel` |
| `parameters` | yes | `Readonly<Record<string, CloudParameter>>` |

### CloudParameter

- **Kind**: `type`
- **Signature**: `type CloudParameter = { readonly label?: string; readonly group?: string; } & ( | { readonly kind: 'scalar'; readonly default: number; readonly unit: 'm' | 'm/s' | 'm^-1' | 'unitless'; readonly range…`

### CloudParameterValue

- **Kind**: `type`
- **Signature**: `type CloudParameterValue = number | boolean | string | CloudVector`

### createCloudCookers

- **Kind**: `function`
- **Signature**: `(options: CloudCookOptions) => readonly [NativeCooker<CloudMaterialAsset>, NativeCooker<CloudMaterialInstanceAsset>]`
- **Summary**: Register both producers with the ordinary Pack NativeCooker host.

### createFullscreenRenderFeature

- **Kind**: `function`
- **Signature**: `(options: FullscreenRenderFeatureOptions) => RenderFeature<boolean | undefined>`
- **Summary**: Describe a fullscreen effect for the single feature host.

### createPremultipliedForwardPipeline

- **Kind**: `function`
- **Signature**: `(format: "rgba16float" | "rgba8unorm", targetName: string) => typeof standardPipeline`
- **Summary**: Render premultiplied linear geometry, then present unassociated encoded color.

### createRenderPipelineTarget

- **Kind**: `function`
- **Signature**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, label: string, descriptor: GraphTextureDescriptor, viewDescriptor?: GraphTextureViewDescriptor) => Result<RenderPipelineTarget, RenderGraphError>`

### createStandardForwardPipeline

- **Kind**: `function`
- **Signature**: `(output: StandardForwardOutput) => typeof standardPipeline`

### FullscreenRenderFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface FullscreenRenderFeatureOptions { enabled? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | no | `(context: RenderFeatureExtractContext) => boolean` |

### GlyphText

- **Kind**: `component`
- **Signature**: `Component<"GlyphText", { readonly fontHandle: "asset<font>"; readonly text: "string"; readonly fontSize: "f32"; readonly worldOriented: "bool"; readonly color: "array<f32, 4>"; }>`
- **Summary**: World-space MSDF label (camera-facing by default; `worldOriented` follows the entity transform).

### importRenderPipelineSurface

- **Kind**: `function`
- **Signature**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, topology: RenderPipelineTopology) => Result<{ readonly display?: RenderPipelineTarget; readonly storage: RenderPipelineTarget; }, RenderGraphError>`

### MediumSample

- **Kind**: `interface`
- **Signature**: `interface MediumSample { extinctionPerMeter; albedo; emissivePerMeter; materialAO }`

| Member | Required | Type |
|---|---|---|
| `extinctionPerMeter` | yes | `number` |
| `albedo` | yes | `CloudRgb` |
| `emissivePerMeter` | yes | `CloudRgb` |
| `materialAO` | yes | `number` |

### RenderPipeline

- **Kind**: `interface`
- **Signature**: `interface RenderPipeline { build }`
- **Summary**: Registrable, installable, hot-swappable render topology.

| Member | Required | Type |
|---|---|---|
| `build` | yes | `(context: RenderPipelineBuildContext<FrameCtx>, topology: RenderPipelineTopology) => Result<void, RenderPipelineBuildError>` |

### RenderPipelineTarget

- **Kind**: `interface`
- **Signature**: `interface RenderPipelineTarget { currentMaterialDepthExtent?; texture; view; format; sampleCount; residentView?; domain?; resolveTarget?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `currentMaterialDepthExtent` | no | `MaterialDepthExtent` |
| `texture` | yes | `GraphTexture` |
| `view` | yes | `GraphTextureView` |
| `format` | yes | `TextureFormat` |
| `sampleCount` | yes | `1 \| 4` |
| `residentView` | no | `() => TextureView \| undefined` |
| `domain` | no | `ColorValueDomain \| undefined` |
| `resolveTarget` | no | `GraphTextureView \| undefined` |
| `sceneDataBindings` | no | `readonly SceneDataSurfaceBinding[]` |

### resolveCloudParameters

- **Kind**: `function`
- **Signature**: `(parameters: Readonly<Record<string, CloudParameter>>, overrides: unknown, location: CloudAuthoringLocation) => Result<Readonly<Record<string, CloudParameterValue>>, CloudAuthoringError>`

### setActiveCamera

- **Kind**: `function`
- **Signature**: `(world: World, entity: number, viewEntity?: number) => void`
- **Summary**: Write the world's `ActiveCamera` resource (idempotent last-write-wins via `world.insertResource`).

### SPRITE_PREMULTIPLIED_ALPHA_BLEND

- **Kind**: `const`
- **Signature**: `GPUBlendState`

### SpriteAnimation

- **Kind**: `component`
- **Signature**: `Component<"SpriteAnimation", { readonly frameCount: "u32"; readonly frameDuration: "f32"; readonly currentFrame: "u32"; readonly accumDt: "f32"; readonly regions: "array<f32>"; readonly playbackMode:…`
- **Summary**: Per-entity sprite frame-tick clock.

### SpriteInstances

- **Kind**: `component`
- **Signature**: `Component<"SpriteInstances", { readonly transforms: "array<f32>"; readonly regions: "array<f32>"; }>`
- **Summary**: Per-entity 2D instanced-draw primitive (ECS component).

### SpriteInstancesData

- **Kind**: `type`
- **Signature**: `type SpriteInstancesData = { readonly transforms: Float32Array; readonly regions: Float32Array; }`
- **Summary**: Type-level hint for `data` at the `SpriteInstances` spawn site.

### SpritePlayback

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly loop: 0; readonly clamp: 1; }>`
- **Summary**: Grouped authoring values; the numeric ECS encoding stays owner-local.

### spritePlaybackModeFromU32

- **Kind**: `function`
- **Signature**: `(value: number) => SpritePlaybackMode`
- **Summary**: Map a `SpriteAnimation.playbackMode` numeric column value to the closed `SpritePlaybackMode` string-literal union.

### SpriteRegionOverride

- **Kind**: `component`
- **Signature**: `Component<"SpriteRegionOverride", { readonly region: "array<f32, 4>"; }>`
- **Summary**: Per-entity sprite UV region override (sprite-only).

### StandardForwardOutput

- **Kind**: `interface`
- **Signature**: `interface StandardForwardOutput { format; domain; samplesClearColor?; build }`
- **Summary**: Replace only Forward's color target and finishing graph; all scene work stays shared.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `GraphTextureDescriptor['format']` |
| `domain` | yes | `NonNullable<GraphTextureDescriptor['domain']>` |
| `samplesClearColor` | no | `true` |
| `build` | yes | `(context: RenderPipelineBuildContext<RenderPipelineFrame>, topology: RenderPipel…) => ReturnType<RenderPipeline['build']>` |

### Tilemap

- **Kind**: `component`
- **Signature**: `Component<"Tilemap", { readonly cols: "u32"; readonly rows: "u32"; readonly tileSize: "array<f32, 2>"; readonly chunkSize: "u32"; readonly tileset: "asset<tileset>"; readonly tiles: "array<u32>"; rea…`
- **Summary**: One grid layer.

### TilemapSort

- **Kind**: `const`
- **Signature**: `Readonly<{ layer: 0; perCell: 1; }>`
- **Summary**: Whole-chunk terrain or individual cells interleaved with ordinary transparent meshes.

### TransparentSort

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly layerZ: 0; readonly layerY: 1; readonly layerYZ: 2; readonly distance: 3; readonly configure: (world: World, cfg: TransparentSortConfig) => Result<void, ResourceInvalidValueError>…`
- **Summary**: Grouped authoring values and the single configuration operation.

### TypedScenePassOptions

- **Kind**: `interface`
- **Signature**: `interface TypedScenePassOptions { writer?; retainIndirectBundles?; currentTransparencyPass?; materialSceneDepth?; selection?; rasterProjection?; executeIf?; selectEntities?, … (+41) }`
