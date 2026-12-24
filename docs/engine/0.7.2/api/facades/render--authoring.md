# @forgeax/engine/render/authoring

> ForgeAX Engine 0.7.2 · Tier: `game` · 16 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/authoring';
```

## Exports

### CloudCookOptions

- **Kind**: `interface`
- **Signature**: `interface CloudCookOptions { loadRendererModules?; loadSource; sourceIdentity?; compilerIdentity; compile }`

| Member | Required | Type |
|---|---|---|
| `loadRendererModules` | no | `() => Promise<{ readonly imports: Readonly<Record<string, string>>; readonly sourcePaths: readonly …` |
| `loadSource` | yes | `( packSourcePath: string, siblingWgsl: string, ) => Promise<{ readonly source: string; readonly pat…` |
| `sourceIdentity` | no | `() => string \| Promise<string>` |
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

### FullscreenRenderFeatureOptions

- **Kind**: `type`
- **Signature**: `type FullscreenRenderFeatureOptions = K.FullscreenRenderFeatureOptions<RenderFeatureExtractContext>`

### GlyphText

- **Kind**: `component`
- **Signature**: `Component<"GlyphText", { readonly fontHandle: "asset<font>"; readonly text: "string"; readonly fontSize: "f32"; readonly worldOriented: "bool"; readonly color: "array<f32, 4>"; }>`

### MediumSample

- **Kind**: `interface`
- **Signature**: `interface MediumSample { extinctionPerMeter; albedo; emissivePerMeter; materialAO }`

| Member | Required | Type |
|---|---|---|
| `extinctionPerMeter` | yes | `number` |
| `albedo` | yes | `CloudRgb` |
| `emissivePerMeter` | yes | `CloudRgb` |
| `materialAO` | yes | `number` |

### resolveCloudParameters

- **Kind**: `function`
- **Signature**: `(parameters: Readonly<Record<string, CloudParameter>>, overrides: unknown, location: CloudAuthoringLocation) => Result<Readonly<Record<string, CloudParameterValue>>, CloudAuthoringError>`

### setActiveCamera

- **Kind**: `function`
- **Signature**: `(world: World, entity: number, viewEntity?: number) => void`

### TransparentSort

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly layerZ: 0; readonly layerY: 1; readonly layerYZ: 2; readonly distance: 3; readonly configure: (world: World, cfg: TransparentSortConfig) => Result<void, ResourceInvalidValueError>…`
