# @forgeax/engine/render/internal/host-data

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 17 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/internal/host-data';
```

## 导出符号

### androidGpuFamily

- **类型**: `function`
- **签名**: `() => string | undefined`

### assertTextureMipSkip

- **类型**: `function`
- **签名**: `(value: number) => void`

### freezeSubmittedEditorAssistanceFrame

- **类型**: `function`
- **签名**: `<TEntity = number>(frame: SubmittedEditorAssistanceFrame<TEntity>) => SubmittedEditorAssistanceFrame<TEntity>`

### installRenderAblationDevtools

- **类型**: `function`
- **签名**: `() => RenderAblationDevtools`

### migrateSavedAmbientOcclusion

- **类型**: `function`
- **签名**: `(value: unknown, oldRoute?: boolean) => unknown`

### mobileGpuPolicy

- **类型**: `function`
- **签名**: `(family: string | undefined) => { entryLevel: boolean; avoidVulkan: boolean; }`
- **说明**: Interpret silicon independently of phone brands, reported frame time and host.

### mobileQualityRecommendation

- **类型**: `function`
- **签名**: `(facts: { readonly memoryGiB?: number; readonly logicalCores?: number; readonly gpuFamily?: string; readonly graphicsBackend?: string; }) => "standard" | "low-memory" | "entry-gpu" | "limited-cpu"`

### mobileSceneShortSide

- **类型**: `function`
- **签名**: `(level: "low" | "medium" | "high") => 540 | 720 | undefined`

### renderAblation

- **类型**: `function`
- **签名**: `() => RenderAblation | undefined`

### RENDERING_REQUIREMENT_KEYS

- **类型**: `const`
- **签名**: `readonly ["renderPath", "pbr", "contactShadows", "ibl", "ambientOcclusion", "lightCount", "visibleSurface", "gi", "gpuOcclusion", "forwardPrepass", "forwardDirectionalShadowReceiver", "directOutput",…`
- **说明**: Appearance and topology requirements; work budgets belong to quality groups.

### renderingRequirementsOf

- **类型**: `function`
- **签名**: `(value: RenderingRequirements) => RenderingRequirements`

### renderProfileForQuality

- **类型**: `function`
- **签名**: `(authored: RenderProfile | undefined, groups: RenderQualityGroups, limits?: RenderQualityLimits, sceneShortSide?: number, mobile?: boolean) => RenderProfile`
- **说明**: The native profile is derived from current author inputs, never the preceding tier.

### renderProfileForRequirements

- **类型**: `function`
- **签名**: `(requirements: RenderingRequirements, mobile?: boolean) => RenderProfile`

### textureMipSkipForQuality

- **类型**: `function`
- **签名**: `(level: RenderQualityLevel, limits?: RenderQualityLimits) => number`

### validateDynamicGeometryMeshBudget

- **类型**: `function`
- **签名**: `(maxMeshBytes: number) => void`

### validateRenderProfile

- **类型**: `function`
- **签名**: `(profile: RenderProfile) => string | undefined`

### validateRenderQualityLimits

- **类型**: `function`
- **签名**: `(limits: RenderQualityLimits) => string | undefined`
