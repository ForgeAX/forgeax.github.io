# @forgeax/engine/render/authoring

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 16 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/authoring';
```

## 导出符号

### CloudCookOptions

- **类型**: `interface`
- **签名**: `interface CloudCookOptions { loadRendererModules?; loadSource; sourceIdentity?; compilerIdentity; compile }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `loadRendererModules` | 否 | `() => Promise<{ readonly imports: Readonly<Record<string, string>>; readonly sourcePaths: readonly …` |
| `loadSource` | 是 | `( packSourcePath: string, siblingWgsl: string, ) => Promise<{ readonly source: string; readonly pat…` |
| `sourceIdentity` | 否 | `() => string \| Promise<string>` |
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

### FullscreenRenderFeatureOptions

- **类型**: `type`
- **签名**: `type FullscreenRenderFeatureOptions = K.FullscreenRenderFeatureOptions<RenderFeatureExtractContext>`

### GlyphText

- **类型**: `component`
- **签名**: `Component<"GlyphText", { readonly fontHandle: "asset<font>"; readonly text: "string"; readonly fontSize: "f32"; readonly worldOriented: "bool"; readonly color: "array<f32, 4>"; }>`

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

### TransparentSort

- **类型**: `const`
- **签名**: `Readonly<{ readonly layerZ: 0; readonly layerY: 1; readonly layerYZ: 2; readonly distance: 3; readonly configure: (world: World, cfg: TransparentSortConfig) => Result<void, ResourceInvalidValueError>…`
