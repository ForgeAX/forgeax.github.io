# @forgeax/engine/water/render

> ForgeAX Engine 0.7.2 · Tier: `game` · 11 exports

```ts
import { ... } from '@forgeax/engine/water/render';
```

## Exports

### inspectWaterRenderCapabilities

- **Kind**: `function`
- **Signature**: `(inspection: WaterRenderCapabilityInput) => WaterRenderCapabilities`
- **Summary**: Classifies hardware RHI facts into four deterministic Water rendering capability tiers.

### kernelWater

- **Kind**: `const`
- **Signature**: `CreateKernelWater`
- **Summary**: The water a kernel host renders, for `KernelRenderHostOptions.water`.

### KernelWaterSystems

- **Kind**: `class`
- **Signature**: `class KernelWaterSystems { enableInfo(), enableOceanFft(), enableFluid(), fluidField(), syncFeatures(), syncDraws(), syncOpaqueDepth(), bodyWaves() }`

### WATER_OCEAN_FFT_KERNEL_FEATURE

- **Kind**: `const`
- **Signature**: `"kernel.water-ocean-fft"`

### WATER_OCEAN_FFT_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterOceanFftWorldState>`

### WaterGpuExecutionMode

- **Kind**: `type`
- **Signature**: `type WaterGpuExecutionMode = 'compute' | 'raster' | 'disabled'`

### WaterOceanFftConfig

- **Kind**: `interface`
- **Signature**: `interface WaterOceanFftConfig { fftResolution; domainLengthM; normalDomainSizeM; gravityMPerSec2; phillipsAmplitude; windAngleDegrees; windSpeedMPerSec; windAlignment, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `fftResolution` | yes | `number` |
| `domainLengthM` | yes | `number` |
| `normalDomainSizeM` | yes | `number` |
| `gravityMPerSec2` | yes | `number` |
| `phillipsAmplitude` | yes | `number` |
| `windAngleDegrees` | yes | `number` |
| `windSpeedMPerSec` | yes | `number` |
| `windAlignment` | yes | `number` |
| `timeScale` | yes | `number` |

### WaterOceanFftWorldState

- **Kind**: `interface`
- **Signature**: `interface WaterOceanFftWorldState { enabled?; config; displacementScale?; timeSeconds; revision?; noiseTextureGuid?; paused?; outputNames? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | no | `boolean \| undefined` |
| `config` | yes | `WaterOceanFftConfig` |
| `displacementScale` | no | `number \| undefined` |
| `timeSeconds` | yes | `number` |
| `revision` | no | `number \| undefined` |
| `noiseTextureGuid` | no | `string \| undefined` |
| `paused` | no | `boolean \| undefined` |
| `outputNames` | no | `readonly string[] \| undefined` |

### WaterRenderCapabilities

- **Kind**: `interface`
- **Signature**: `interface WaterRenderCapabilities { tier; ready; singleLayerOptics; waterInfoExecutionMode; fluidExecutionMode; waterSurfaceTiledClassification; waterSurfaceSsr; oceanFft, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `tier` | yes | `WaterRenderCapabilityTier` |
| `ready` | yes | `boolean` |
| `singleLayerOptics` | yes | `boolean` |
| `waterInfoExecutionMode` | yes | `WaterGpuExecutionMode` |
| `fluidExecutionMode` | yes | `WaterGpuExecutionMode` |
| `waterSurfaceTiledClassification` | yes | `boolean` |
| `waterSurfaceSsr` | yes | `boolean` |
| `oceanFft` | yes | `boolean` |
| `underwaterPostProcess` | yes | `boolean` |

### WaterRenderCapabilityInput

- **Kind**: `type`
- **Signature**: `type WaterRenderCapabilityInput = Pick<RenderInspection, 'state' | 'capabilities'>`

### WaterRenderCapabilityTier

- **Kind**: `type`
- **Signature**: `type WaterRenderCapabilityTier = 'high' | 'medium' | 'low' | 'disabled'`
