# @forgeax/engine/water/render

> ForgeAX Engine 0.7.1 · Tier: `game` · 10 exports

```ts
import { ... } from '@forgeax/engine/water/render';
```

## Exports

### createWaterInfoSourceFeature

- **Kind**: `function`
- **Signature**: `() => RenderFeature<WaterInfoPublicationInput>`
- **Summary**: Source-side WaterInfo feature.

### createWaterUnderwaterFeature

- **Kind**: `function`
- **Signature**: `() => RenderFeature<UnderwaterFeatureFrame>`
- **Summary**: The selected ordinary cooked material owns transport; the feature owns only scene inputs.

### inspectWaterRenderCapabilities

- **Kind**: `function`
- **Signature**: `(inspection: RenderInspection) => { version: 2; deviceGeneration: number; frameId: number; ready: boolean; noWaterSceneCopy: boolean; singleLayerOptics: boolean; waterSurfaceVisibility: boolean; wate…`
- **Summary**: Actual submitted graph composition, independent of RHI hardware facts.

### kernelWater

- **Kind**: `const`
- **Signature**: `CreateKernelWater`
- **Summary**: The water a kernel host renders, for `KernelRenderHostOptions.water`.

### KernelWaterSystems

- **Kind**: `class`
- **Signature**: `class KernelWaterSystems { enableInfo(), enableOceanFft(), enableFluid(), fluidField(), fluidBed(), syncFeatures(), syncDraws(), syncOpaqueDepth() }`

### WATER_INFO_FEATURE_IDENTITY

- **Kind**: `const`
- **Signature**: `"water-info-producer"`

### WATER_UNDERWATER_FEATURE_IDENTITY

- **Kind**: `const`
- **Signature**: `"water-underwater-post-process"`

### waterGerstnerSurfaceBindings

- **Kind**: `function`
- **Signature**: `(options: { readonly name: string; readonly program: string; readonly viewIdentity: string; readonly source: WaterGerstnerSurfaceSource; readonly contract: RenderFeatureMaterialShaderContract; }) => …`
- **Summary**: Public declarative binding: the receiver supplies current resources and time.

### WaterInfoPublicationInput

- **Kind**: `interface`
- **Signature**: `interface WaterInfoPublicationInput { kind; version; sourceSession; sourceFrameGeneration; views }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'forgeax-water-info-input'` |
| `version` | yes | `6` |
| `sourceSession` | yes | `string` |
| `sourceFrameGeneration` | yes | `number` |
| `views` | yes | `readonly WaterInfoPublicationInputView[]` |

### WaterRenderCapabilities

- **Kind**: `type`
- **Signature**: `type WaterRenderCapabilities = ReturnType<typeof inspectWaterRenderCapabilities>`
