# @forgeax/engine/app/configuration

> ForgeAX Engine 0.7.2 · Tier: `game` · 17 exports

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/configuration';
```

## Exports

### DeviceProfileDefinition

- **Kind**: `interface`
- **Signature**: `interface DeviceProfileDefinition { id; extends?; override?; match?; priority?; defaults?; settings?; constraints? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `extends` | no | `string` |
| `override` | no | `boolean` |
| `match` | no | `Partial<HostDeviceFacts>` |
| `priority` | no | `number` |
| `defaults` | no | `{ readonly preset?: QualityLevel; readonly groups?: Partial<QualityGroups>; }` |
| `settings` | no | `EngineSettings` |
| `constraints` | no | `{ readonly maximumQuality?: Partial<QualityGroups> }` |

### EngineConfigurationDefinition

- **Kind**: `interface`
- **Signature**: `interface EngineConfigurationDefinition { schemaVersion?; settings?; quality?; deviceProfiles?; deviceProfile? }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | no | `1` |
| `settings` | no | `EngineSettings` |
| `quality` | no | `QualitySelection` |
| `deviceProfiles` | no | `readonly DeviceProfileDefinition[]` |
| `deviceProfile` | no | `string` |

### EngineConfigurationError

- **Kind**: `class`
- **Signature**: `class EngineConfigurationError`
- **Summary**: Configuration failures are data; producer failures retain their original cause.

### EngineConfigurationStore

- **Kind**: `interface`
- **Signature**: `interface EngineConfigurationStore { read; write }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `() => Promise<QualitySelection \| undefined>` |
| `write` | yes | `(selection: QualitySelection) => Promise<void>` |

### EngineSettings

- **Kind**: `interface`
- **Signature**: `interface EngineSettings { presentation?; execution?; assets?; audio?; simulation?; rendering? }`
- **Summary**: Domain-owned constructor options, without native objects or callbacks.

| Member | Required | Type |
|---|---|---|
| `presentation` | no | `{ readonly canvasPixelRatio?: number; readonly outputColorSpace?: OutputColorSpace; }` |
| `execution` | no | `{ readonly workers?: ExecutionWorkersOptions; readonly taskWorkers?: number; readonly renderPipelin…` |
| `assets` | no | `{ readonly assetBudgetBytes?: number }` |
| `audio` | no | `{ readonly host?: HostAudioConsumerOptions; readonly publication?: { readonly maxPublishedBytes?: n…` |
| `simulation` | no | `{ readonly time?: TimePolicy; readonly animation?: AnimationPlaybackOptions; readonly physics?: Pic…` |
| `rendering` | no | `RenderingRequirements & { readonly view?: { readonly maxRenderShortSide?: number }; readonly qualit…` |

### EngineStartupPlan

- **Kind**: `interface`
- **Signature**: `interface EngineStartupPlan { schemaVersion; revision; facts; profileId; profileChain; settings; rendering; selection, … (+5) }`
- **Summary**: Immutable construction intent.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `1` |
| `revision` | yes | `number` |
| `facts` | yes | `HostDeviceFacts` |
| `profileId` | yes | `string` |
| `profileChain` | yes | `readonly string[]` |
| `settings` | yes | `EngineSettings` |
| `rendering` | yes | `{ readonly profile: RenderProfile; readonly textureMipSkip: number }` |
| `selection` | yes | `QualitySelection` |
| `requestedGroups` | yes | `QualityGroups` |
| `effectiveGroups` | yes | `QualityGroups` |
| `preset` | yes | `QualityLevel \| 'custom'` |
| `constraints` | yes | `readonly QualityConstraint[]` |
| `sources` | yes | `Readonly<Record<string, string>>` |

### HostDeviceFacts

- **Kind**: `interface`
- **Signature**: `interface HostDeviceFacts { platform; runtime?; model?; memoryGiB?; logicalCores?; gpuFamily?; graphicsBackend? }`
- **Summary**: Explicit Host observations; an absent model never matches a model rule.

| Member | Required | Type |
|---|---|---|
| `platform` | yes | `'ios' \| 'android' \| 'macos' \| 'windows' \| 'linux' \| 'unknown'` |
| `runtime` | no | `'browser' \| 'wechat' \| 'native'` |
| `model` | no | `string` |
| `memoryGiB` | no | `number` |
| `logicalCores` | no | `number` |
| `gpuFamily` | no | `string` |
| `graphicsBackend` | no | `'webgpu' \| 'webgl2' \| 'vulkan' \| 'metal' \| 'gles'` |

### QUALITY_GROUPS

- **Kind**: `const`
- **Signature**: `readonly ["resolution", "shadows", "ambientOcclusion", "reflections", "globalIllumination", "volumetrics", "textures", "shading"]`

### QUALITY_LEVELS

- **Kind**: `const`
- **Signature**: `readonly ["low", "medium", "high"]`

### QualityConstraint

- **Kind**: `interface`
- **Signature**: `interface QualityConstraint { group; requested; effective; profile }`

| Member | Required | Type |
|---|---|---|
| `group` | yes | `G` |
| `requested` | yes | `QualityGroupLevel<G>` |
| `effective` | yes | `QualityGroupLevel<G>` |
| `profile` | yes | `string` |

### QualityGroup

- **Kind**: `type`
- **Signature**: `type QualityGroup = (typeof QUALITY_GROUPS)[number]`

### QualityGroups

- **Kind**: `type`
- **Signature**: `type QualityGroups = { readonly [G in QualityGroup]: QualityGroupLevel<G>; }`

### QualityLevel

- **Kind**: `type`
- **Signature**: `type QualityLevel = (typeof QUALITY_LEVELS)[number]`

### qualityPreset

- **Kind**: `function`
- **Signature**: `(level: QualityLevel) => QualityGroups`

### QualitySelection

- **Kind**: `type`
- **Signature**: `type QualitySelection = { readonly base: | { readonly kind: 'device-default' } | { readonly kind: 'preset'; readonly preset: QualityLevel }; readonly groups?: Partial<QualityGroups>; }`

### resolveEngineStartup

- **Kind**: `function`
- **Signature**: `(input: unknown, facts: HostDeviceFacts, saved?: QualitySelection, revision?: number) => Result<EngineStartupPlan, EngineConfigurationError>`
- **Summary**: Pure device/quality composition; no native object, environment read or global state.

### withEngineSettings

- **Kind**: `function`
- **Signature**: `(definition: EngineConfigurationDefinition, settings: EngineSettings) => EngineConfigurationDefinition`
- **Summary**: Compose explicit Host overrides into project defaults before device resolution.
