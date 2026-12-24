# @forgeax/engine/render/internal/host-data

> ForgeAX Engine 0.7.2 · Tier: `game` · 17 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/internal/host-data';
```

## Exports

### androidGpuFamily

- **Kind**: `function`
- **Signature**: `() => string | undefined`

### assertTextureMipSkip

- **Kind**: `function`
- **Signature**: `(value: number) => void`

### freezeSubmittedEditorAssistanceFrame

- **Kind**: `function`
- **Signature**: `<TEntity = number>(frame: SubmittedEditorAssistanceFrame<TEntity>) => SubmittedEditorAssistanceFrame<TEntity>`

### installRenderAblationDevtools

- **Kind**: `function`
- **Signature**: `() => RenderAblationDevtools`

### migrateSavedAmbientOcclusion

- **Kind**: `function`
- **Signature**: `(value: unknown, oldRoute?: boolean) => unknown`

### mobileGpuPolicy

- **Kind**: `function`
- **Signature**: `(family: string | undefined) => { entryLevel: boolean; avoidVulkan: boolean; }`
- **Summary**: Interpret silicon independently of phone brands, reported frame time and host.

### mobileQualityRecommendation

- **Kind**: `function`
- **Signature**: `(facts: { readonly memoryGiB?: number; readonly logicalCores?: number; readonly gpuFamily?: string; readonly graphicsBackend?: string; }) => "standard" | "low-memory" | "entry-gpu" | "limited-cpu"`

### mobileSceneShortSide

- **Kind**: `function`
- **Signature**: `(level: "low" | "medium" | "high") => 540 | 720 | undefined`

### renderAblation

- **Kind**: `function`
- **Signature**: `() => RenderAblation | undefined`

### RENDERING_REQUIREMENT_KEYS

- **Kind**: `const`
- **Signature**: `readonly ["renderPath", "pbr", "contactShadows", "ibl", "ambientOcclusion", "lightCount", "visibleSurface", "gi", "gpuOcclusion", "forwardPrepass", "forwardDirectionalShadowReceiver", "directOutput",…`
- **Summary**: Appearance and topology requirements; work budgets belong to quality groups.

### renderingRequirementsOf

- **Kind**: `function`
- **Signature**: `(value: RenderingRequirements) => RenderingRequirements`

### renderProfileForQuality

- **Kind**: `function`
- **Signature**: `(authored: RenderProfile | undefined, groups: RenderQualityGroups, limits?: RenderQualityLimits, sceneShortSide?: number, mobile?: boolean) => RenderProfile`
- **Summary**: The native profile is derived from current author inputs, never the preceding tier.

### renderProfileForRequirements

- **Kind**: `function`
- **Signature**: `(requirements: RenderingRequirements, mobile?: boolean) => RenderProfile`

### textureMipSkipForQuality

- **Kind**: `function`
- **Signature**: `(level: RenderQualityLevel, limits?: RenderQualityLimits) => number`

### validateDynamicGeometryMeshBudget

- **Kind**: `function`
- **Signature**: `(maxMeshBytes: number) => void`

### validateRenderProfile

- **Kind**: `function`
- **Signature**: `(profile: RenderProfile) => string | undefined`

### validateRenderQualityLimits

- **Kind**: `function`
- **Signature**: `(limits: RenderQualityLimits) => string | undefined`
