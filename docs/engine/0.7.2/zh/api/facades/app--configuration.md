# @forgeax/engine/app/configuration

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 17 个导出

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/configuration';
```

## 导出符号

### DeviceProfileDefinition

- **类型**: `interface`
- **签名**: `interface DeviceProfileDefinition { id; extends?; override?; match?; priority?; defaults?; settings?; constraints? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `extends` | 否 | `string` |
| `override` | 否 | `boolean` |
| `match` | 否 | `Partial<HostDeviceFacts>` |
| `priority` | 否 | `number` |
| `defaults` | 否 | `{ readonly preset?: QualityLevel; readonly groups?: Partial<QualityGroups>; }` |
| `settings` | 否 | `EngineSettings` |
| `constraints` | 否 | `{ readonly maximumQuality?: Partial<QualityGroups> }` |

### EngineConfigurationDefinition

- **类型**: `interface`
- **签名**: `interface EngineConfigurationDefinition { schemaVersion?; settings?; quality?; deviceProfiles?; deviceProfile? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 否 | `1` |
| `settings` | 否 | `EngineSettings` |
| `quality` | 否 | `QualitySelection` |
| `deviceProfiles` | 否 | `readonly DeviceProfileDefinition[]` |
| `deviceProfile` | 否 | `string` |

### EngineConfigurationError

- **类型**: `class`
- **签名**: `class EngineConfigurationError`
- **说明**: Configuration failures are data; producer failures retain their original cause.

### EngineConfigurationStore

- **类型**: `interface`
- **签名**: `interface EngineConfigurationStore { read; write }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `() => Promise<QualitySelection \| undefined>` |
| `write` | 是 | `(selection: QualitySelection) => Promise<void>` |

### EngineSettings

- **类型**: `interface`
- **签名**: `interface EngineSettings { presentation?; execution?; assets?; audio?; simulation?; rendering? }`
- **说明**: Domain-owned constructor options, without native objects or callbacks.

| 成员 | 必填 | 类型 |
|---|---|---|
| `presentation` | 否 | `{ readonly canvasPixelRatio?: number; readonly outputColorSpace?: OutputColorSpace; }` |
| `execution` | 否 | `{ readonly workers?: ExecutionWorkersOptions; readonly taskWorkers?: number; readonly renderPipelin…` |
| `assets` | 否 | `{ readonly assetBudgetBytes?: number }` |
| `audio` | 否 | `{ readonly host?: HostAudioConsumerOptions; readonly publication?: { readonly maxPublishedBytes?: n…` |
| `simulation` | 否 | `{ readonly time?: TimePolicy; readonly animation?: AnimationPlaybackOptions; readonly physics?: Pic…` |
| `rendering` | 否 | `RenderingRequirements & { readonly view?: { readonly maxRenderShortSide?: number }; readonly qualit…` |

### EngineStartupPlan

- **类型**: `interface`
- **签名**: `interface EngineStartupPlan { schemaVersion; revision; facts; profileId; profileChain; settings; rendering; selection, … (+5) }`
- **说明**: Immutable construction intent.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `1` |
| `revision` | 是 | `number` |
| `facts` | 是 | `HostDeviceFacts` |
| `profileId` | 是 | `string` |
| `profileChain` | 是 | `readonly string[]` |
| `settings` | 是 | `EngineSettings` |
| `rendering` | 是 | `{ readonly profile: RenderProfile; readonly textureMipSkip: number }` |
| `selection` | 是 | `QualitySelection` |
| `requestedGroups` | 是 | `QualityGroups` |
| `effectiveGroups` | 是 | `QualityGroups` |
| `preset` | 是 | `QualityLevel \| 'custom'` |
| `constraints` | 是 | `readonly QualityConstraint[]` |
| `sources` | 是 | `Readonly<Record<string, string>>` |

### HostDeviceFacts

- **类型**: `interface`
- **签名**: `interface HostDeviceFacts { platform; runtime?; model?; memoryGiB?; logicalCores?; gpuFamily?; graphicsBackend? }`
- **说明**: Explicit Host observations; an absent model never matches a model rule.

| 成员 | 必填 | 类型 |
|---|---|---|
| `platform` | 是 | `'ios' \| 'android' \| 'macos' \| 'windows' \| 'linux' \| 'unknown'` |
| `runtime` | 否 | `'browser' \| 'wechat' \| 'native'` |
| `model` | 否 | `string` |
| `memoryGiB` | 否 | `number` |
| `logicalCores` | 否 | `number` |
| `gpuFamily` | 否 | `string` |
| `graphicsBackend` | 否 | `'webgpu' \| 'webgl2' \| 'vulkan' \| 'metal' \| 'gles'` |

### QUALITY_GROUPS

- **类型**: `const`
- **签名**: `readonly ["resolution", "shadows", "ambientOcclusion", "reflections", "globalIllumination", "volumetrics", "textures", "shading"]`

### QUALITY_LEVELS

- **类型**: `const`
- **签名**: `readonly ["low", "medium", "high"]`

### QualityConstraint

- **类型**: `interface`
- **签名**: `interface QualityConstraint { group; requested; effective; profile }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `group` | 是 | `G` |
| `requested` | 是 | `QualityGroupLevel<G>` |
| `effective` | 是 | `QualityGroupLevel<G>` |
| `profile` | 是 | `string` |

### QualityGroup

- **类型**: `type`
- **签名**: `type QualityGroup = (typeof QUALITY_GROUPS)[number]`

### QualityGroups

- **类型**: `type`
- **签名**: `type QualityGroups = { readonly [G in QualityGroup]: QualityGroupLevel<G>; }`

### QualityLevel

- **类型**: `type`
- **签名**: `type QualityLevel = (typeof QUALITY_LEVELS)[number]`

### qualityPreset

- **类型**: `function`
- **签名**: `(level: QualityLevel) => QualityGroups`

### QualitySelection

- **类型**: `type`
- **签名**: `type QualitySelection = { readonly base: | { readonly kind: 'device-default' } | { readonly kind: 'preset'; readonly preset: QualityLevel }; readonly groups?: Partial<QualityGroups>; }`

### resolveEngineStartup

- **类型**: `function`
- **签名**: `(input: unknown, facts: HostDeviceFacts, saved?: QualitySelection, revision?: number) => Result<EngineStartupPlan, EngineConfigurationError>`
- **说明**: Pure device/quality composition; no native object, environment read or global state.

### withEngineSettings

- **类型**: `function`
- **签名**: `(definition: EngineConfigurationDefinition, settings: EngineSettings) => EngineConfigurationDefinition`
- **说明**: Compose explicit Host overrides into project defaults before device resolution.
