# @forgeax/engine/water/render

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 11 个导出

```ts
import { ... } from '@forgeax/engine/water/render';
```

## 导出符号

### inspectWaterRenderCapabilities

- **类型**: `function`
- **签名**: `(inspection: WaterRenderCapabilityInput) => WaterRenderCapabilities`
- **说明**: Classifies hardware RHI facts into four deterministic Water rendering capability tiers.

### kernelWater

- **类型**: `const`
- **签名**: `CreateKernelWater`
- **说明**: The water a kernel host renders, for `KernelRenderHostOptions.water`.

### KernelWaterSystems

- **类型**: `class`
- **签名**: `class KernelWaterSystems { enableInfo(), enableOceanFft(), enableFluid(), fluidField(), syncFeatures(), syncDraws(), syncOpaqueDepth(), bodyWaves() }`

### WATER_OCEAN_FFT_KERNEL_FEATURE

- **类型**: `const`
- **签名**: `"kernel.water-ocean-fft"`

### WATER_OCEAN_FFT_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterOceanFftWorldState>`

### WaterGpuExecutionMode

- **类型**: `type`
- **签名**: `type WaterGpuExecutionMode = 'compute' | 'raster' | 'disabled'`

### WaterOceanFftConfig

- **类型**: `interface`
- **签名**: `interface WaterOceanFftConfig { fftResolution; domainLengthM; normalDomainSizeM; gravityMPerSec2; phillipsAmplitude; windAngleDegrees; windSpeedMPerSec; windAlignment, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fftResolution` | 是 | `number` |
| `domainLengthM` | 是 | `number` |
| `normalDomainSizeM` | 是 | `number` |
| `gravityMPerSec2` | 是 | `number` |
| `phillipsAmplitude` | 是 | `number` |
| `windAngleDegrees` | 是 | `number` |
| `windSpeedMPerSec` | 是 | `number` |
| `windAlignment` | 是 | `number` |
| `timeScale` | 是 | `number` |

### WaterOceanFftWorldState

- **类型**: `interface`
- **签名**: `interface WaterOceanFftWorldState { enabled?; config; displacementScale?; timeSeconds; revision?; noiseTextureGuid?; paused?; outputNames? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 否 | `boolean \| undefined` |
| `config` | 是 | `WaterOceanFftConfig` |
| `displacementScale` | 否 | `number \| undefined` |
| `timeSeconds` | 是 | `number` |
| `revision` | 否 | `number \| undefined` |
| `noiseTextureGuid` | 否 | `string \| undefined` |
| `paused` | 否 | `boolean \| undefined` |
| `outputNames` | 否 | `readonly string[] \| undefined` |

### WaterRenderCapabilities

- **类型**: `interface`
- **签名**: `interface WaterRenderCapabilities { tier; ready; singleLayerOptics; waterInfoExecutionMode; fluidExecutionMode; waterSurfaceTiledClassification; waterSurfaceSsr; oceanFft, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tier` | 是 | `WaterRenderCapabilityTier` |
| `ready` | 是 | `boolean` |
| `singleLayerOptics` | 是 | `boolean` |
| `waterInfoExecutionMode` | 是 | `WaterGpuExecutionMode` |
| `fluidExecutionMode` | 是 | `WaterGpuExecutionMode` |
| `waterSurfaceTiledClassification` | 是 | `boolean` |
| `waterSurfaceSsr` | 是 | `boolean` |
| `oceanFft` | 是 | `boolean` |
| `underwaterPostProcess` | 是 | `boolean` |

### WaterRenderCapabilityInput

- **类型**: `type`
- **签名**: `type WaterRenderCapabilityInput = Pick<RenderInspection, 'state' | 'capabilities'>`

### WaterRenderCapabilityTier

- **类型**: `type`
- **签名**: `type WaterRenderCapabilityTier = 'high' | 'medium' | 'low' | 'disabled'`
