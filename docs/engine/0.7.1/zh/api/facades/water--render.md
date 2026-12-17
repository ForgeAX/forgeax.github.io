# @forgeax/engine/water/render

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 10 个导出

```ts
import { ... } from '@forgeax/engine/water/render';
```

## 导出符号

### createWaterInfoSourceFeature

- **类型**: `function`
- **签名**: `() => RenderFeature<WaterInfoPublicationInput>`
- **说明**: Source-side WaterInfo feature.

### createWaterUnderwaterFeature

- **类型**: `function`
- **签名**: `() => RenderFeature<UnderwaterFeatureFrame>`
- **说明**: The selected ordinary cooked material owns transport; the feature owns only scene inputs.

### inspectWaterRenderCapabilities

- **类型**: `function`
- **签名**: `(inspection: RenderInspection) => { version: 2; deviceGeneration: number; frameId: number; ready: boolean; noWaterSceneCopy: boolean; singleLayerOptics: boolean; waterSurfaceVisibility: boolean; wate…`
- **说明**: Actual submitted graph composition, independent of RHI hardware facts.

### kernelWater

- **类型**: `const`
- **签名**: `CreateKernelWater`
- **说明**: The water a kernel host renders, for `KernelRenderHostOptions.water`.

### KernelWaterSystems

- **类型**: `class`
- **签名**: `class KernelWaterSystems { enableInfo(), enableOceanFft(), enableFluid(), fluidField(), fluidBed(), syncFeatures(), syncDraws(), syncOpaqueDepth() }`

### WATER_INFO_FEATURE_IDENTITY

- **类型**: `const`
- **签名**: `"water-info-producer"`

### WATER_UNDERWATER_FEATURE_IDENTITY

- **类型**: `const`
- **签名**: `"water-underwater-post-process"`

### waterGerstnerSurfaceBindings

- **类型**: `function`
- **签名**: `(options: { readonly name: string; readonly program: string; readonly viewIdentity: string; readonly source: WaterGerstnerSurfaceSource; readonly contract: RenderFeatureMaterialShaderContract; }) => …`
- **说明**: Public declarative binding: the receiver supplies current resources and time.

### WaterInfoPublicationInput

- **类型**: `interface`
- **签名**: `interface WaterInfoPublicationInput { kind; version; sourceSession; sourceFrameGeneration; views }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'forgeax-water-info-input'` |
| `version` | 是 | `6` |
| `sourceSession` | 是 | `string` |
| `sourceFrameGeneration` | 是 | `number` |
| `views` | 是 | `readonly WaterInfoPublicationInputView[]` |

### WaterRenderCapabilities

- **类型**: `type`
- **签名**: `type WaterRenderCapabilities = ReturnType<typeof inspectWaterRenderCapabilities>`
