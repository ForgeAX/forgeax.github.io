# @forgeax/engine/render/authoring

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 26 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/authoring';
```

## 导出符号

### ADDITIVE_BLEND

- **类型**: `const`
- **签名**: `GPUBlendState`
- **说明**: Additive light: UE `BLEND_Additive` (colour One + One).

### CloudCookOptions

- **类型**: `interface`
- **签名**: `interface CloudCookOptions { loadRendererModules?; loadSource; compilerIdentity; compile }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `loadRendererModules` | 否 | `() => Promise<{ readonly imports: Readonly<Record<string, string>>; readonly sourcePaths: readonly …` |
| `loadSource` | 是 | `( packSourcePath: string, siblingWgsl: string, ) => Promise<{ readonly source: string; readonly pat…` |
| `compilerIdentity` | 是 | `() => Promise<string>` |
| `compile` | 是 | `( source: string, id: string, imports?: Readonly<Record<string, string>>, ) => Promise< Result< { r…` |

### cloudMaterialDecoder

- **类型**: `const`
- **签名**: `AssetDecoderContribution<CloudMaterialAsset, "cloud-material">`

### cloudMaterialInstanceDecoder

- **类型**: `const`
- **签名**: `AssetDecoderContribution<CloudMaterialInstanceAsset, "cloud-material-instance">`

### cloudMaterialInstanceKind

- **类型**: `const`
- **签名**: `AssetKind<CloudMaterialInstanceAsset, "cloud-material-instance">`

### cloudMaterialKind

- **类型**: `const`
- **签名**: `AssetKind<CloudMaterialAsset, "cloud-material">`

### CloudMaterialSource

- **类型**: `interface`
- **签名**: `interface CloudMaterialSource { version; model; parameters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `1` |
| `model` | 是 | `CloudMediumModel` |
| `parameters` | 是 | `Readonly<Record<string, CloudParameter>>` |

### CloudParameter

- **类型**: `type`
- **签名**: `type CloudParameter = { readonly label?: string; readonly group?: string; } & ( | { readonly kind: 'scalar'; readonly default: number; readonly unit: 'm' | 'm/s' | 'm^-1' | 'unitless'; readonly range…`

### CloudParameterValue

- **类型**: `type`
- **签名**: `type CloudParameterValue = number | boolean | string | CloudVector`

### createCloudCookers

- **类型**: `function`
- **签名**: `(options: CloudCookOptions) => readonly [NativeCooker<CloudMaterialAsset>, NativeCooker<CloudMaterialInstanceAsset>]`
- **说明**: Register both producers with the ordinary Pack NativeCooker host.

### createFullscreenRenderFeature

- **类型**: `function`
- **签名**: `(options: FullscreenRenderFeatureOptions) => RenderFeature<boolean | undefined>`
- **说明**: Describe a fullscreen effect for the single feature host.

### FullscreenRenderFeatureOptions

- **类型**: `interface`
- **签名**: `interface FullscreenRenderFeatureOptions { enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 否 | `(context: RenderFeatureExtractContext) => boolean` |

### GlyphText

- **类型**: `component`
- **签名**: `Component<"GlyphText", { readonly fontHandle: "asset<font>"; readonly text: "string"; readonly fontSize: "f32"; readonly worldOriented: "bool"; readonly color: "array<f32, 4>"; }>`
- **说明**: World-space MSDF label (camera-facing by default; `worldOriented` follows the entity transform).

### MediumSample

- **类型**: `interface`
- **签名**: `interface MediumSample { extinctionPerMeter; albedo; emissivePerMeter; materialAO }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `extinctionPerMeter` | 是 | `number` |
| `albedo` | 是 | `CloudRgb` |
| `emissivePerMeter` | 是 | `CloudRgb` |
| `materialAO` | 是 | `number` |

### resolveCloudParameters

- **类型**: `function`
- **签名**: `(parameters: Readonly<Record<string, CloudParameter>>, overrides: unknown, location: CloudAuthoringLocation) => Result<Readonly<Record<string, CloudParameterValue>>, CloudAuthoringError>`

### setActiveCamera

- **类型**: `function`
- **签名**: `(world: World, entity: number, viewEntity?: number) => void`
- **说明**: Write the world's `ActiveCamera` resource (idempotent last-write-wins via `world.insertResource`).

### SPRITE_PREMULTIPLIED_ALPHA_BLEND

- **类型**: `const`
- **签名**: `GPUBlendState`

### SpriteAnimation

- **类型**: `component`
- **签名**: `Component<"SpriteAnimation", { readonly frameCount: "u32"; readonly frameDuration: "f32"; readonly currentFrame: "u32"; readonly accumDt: "f32"; readonly regions: "array<f32>"; readonly playbackMode:…`
- **说明**: Per-entity sprite frame-tick clock.

### SpriteInstances

- **类型**: `component`
- **签名**: `Component<"SpriteInstances", { readonly transforms: "array<f32>"; readonly regions: "array<f32>"; }>`
- **说明**: Per-entity 2D instanced-draw primitive (ECS component).

### SpriteInstancesData

- **类型**: `type`
- **签名**: `type SpriteInstancesData = { readonly transforms: Float32Array; readonly regions: Float32Array; }`
- **说明**: Type-level hint for `data` at the `SpriteInstances` spawn site.

### SpritePlayback

- **类型**: `const`
- **签名**: `Readonly<{ readonly loop: 0; readonly clamp: 1; }>`
- **说明**: Grouped authoring values; the numeric ECS encoding stays owner-local.

### spritePlaybackModeFromU32

- **类型**: `function`
- **签名**: `(value: number) => SpritePlaybackMode`
- **说明**: Map a `SpriteAnimation.playbackMode` numeric column value to the closed `SpritePlaybackMode` string-literal union.

### SpriteRegionOverride

- **类型**: `component`
- **签名**: `Component<"SpriteRegionOverride", { readonly region: "array<f32, 4>"; }>`
- **说明**: Per-entity sprite UV region override (sprite-only).

### Tilemap

- **类型**: `component`
- **签名**: `Component<"Tilemap", { readonly cols: "u32"; readonly rows: "u32"; readonly tileSize: "array<f32, 2>"; readonly chunkSize: "u32"; readonly tileset: "asset<tileset>"; readonly tiles: "array<u32>"; rea…`
- **说明**: One grid layer.

### TilemapSort

- **类型**: `const`
- **签名**: `Readonly<{ layer: 0; perCell: 1; }>`
- **说明**: Whole-chunk terrain or individual cells interleaved with ordinary transparent meshes.

### TransparentSort

- **类型**: `const`
- **签名**: `Readonly<{ readonly layerZ: 0; readonly layerY: 1; readonly layerYZ: 2; readonly distance: 3; readonly configure: (world: World, cfg: TransparentSortConfig) => Result<void, ResourceInvalidValueError>…`
- **说明**: Grouped authoring values and the single configuration operation.
