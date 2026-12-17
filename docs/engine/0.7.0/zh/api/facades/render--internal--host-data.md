# @forgeax/engine/render/internal/host-data

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 14 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/internal/host-data';
```

## 导出符号

### assertTextureMipSkip

- **类型**: `function`
- **签名**: `(value: number) => void`
- **说明**: Validate `RendererOptions.textureMipSkip`; zero keeps every authored level.

### freezeBarrelDistortionMapping

- **类型**: `function`
- **签名**: `(mapping: BarrelDistortionMapping) => BarrelDistortionMapping`
- **说明**: Detach and deep-freeze a mapping before it crosses a public or realm boundary.

### freezeSubmittedEditorAssistanceFrame

- **类型**: `function`
- **签名**: `(frame: SubmittedEditorAssistanceFrame) => SubmittedEditorAssistanceFrame`
- **说明**: Re-establish immutability after structured cloning, without copying owned frames again.

### installRenderAblationDevtools

- **类型**: `function`
- **签名**: `() => RenderAblationDevtools`
- **说明**: Expose `globalThis.__forgeaxRenderAblation` for devtools toggling.

### migrateSavedAmbientOcclusion

- **类型**: `function`
- **签名**: `(value: unknown, oldRoute?: boolean) => unknown`
- **说明**: Saved estimator-specific numbers cannot be read with the new UE meanings.

### renderAblation

- **类型**: `function`
- **签名**: `() => RenderAblation | undefined`
- **说明**: The active ablation, or undefined (the default) when nothing is ablated.

### RENDERING_REQUIREMENT_KEYS

- **类型**: `const`
- **签名**: `readonly ["renderPath", "pbr", "contactShadows", "ibl", "ambientOcclusion", "lightCount", "visibleSurface", "diffuseGi", "probePlacement", "gpuOcclusion", "forwardPrepass", "directOutput", "featureRe…`
- **说明**: Appearance and topology requirements; work budgets belong to quality groups.

### renderingRequirementsOf

- **类型**: `function`
- **签名**: `(value: RenderingRequirements) => RenderingRequirements`

### renderProfileForQuality

- **类型**: `function`
- **签名**: `(authored: RenderProfile | undefined, groups: RenderQualityGroups, limits?: RenderQualityLimits) => RenderProfile`
- **说明**: The native profile is derived from current author inputs, never the preceding tier.

### renderProfileForRequirements

- **类型**: `function`
- **签名**: `(requirements: RenderingRequirements) => RenderProfile`

### textureMipSkipForQuality

- **类型**: `function`
- **签名**: `(level: RenderQualityLevel, limits?: RenderQualityLimits) => number`

### validateDynamicGeometryMeshBudget

- **类型**: `function`
- **签名**: `(maxMeshBytes: number) => void`
- **说明**: Shared admission check for lifecycle and renderer construction, before backend allocation.

### validateRenderProfile

- **类型**: `function`
- **签名**: `(profile: RenderProfile) => string | undefined`

### validateRenderQualityLimits

- **类型**: `function`
- **签名**: `(limits: RenderQualityLimits) => string | undefined`
