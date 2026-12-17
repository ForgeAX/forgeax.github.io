# @forgeax/engine/render/internal/host-data

> ForgeAX Engine 0.7.0 · Tier: `game` · 14 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/internal/host-data';
```

## Exports

### assertTextureMipSkip

- **Kind**: `function`
- **Signature**: `(value: number) => void`
- **Summary**: Validate `RendererOptions.textureMipSkip`; zero keeps every authored level.

### freezeBarrelDistortionMapping

- **Kind**: `function`
- **Signature**: `(mapping: BarrelDistortionMapping) => BarrelDistortionMapping`
- **Summary**: Detach and deep-freeze a mapping before it crosses a public or realm boundary.

### freezeSubmittedEditorAssistanceFrame

- **Kind**: `function`
- **Signature**: `(frame: SubmittedEditorAssistanceFrame) => SubmittedEditorAssistanceFrame`
- **Summary**: Re-establish immutability after structured cloning, without copying owned frames again.

### installRenderAblationDevtools

- **Kind**: `function`
- **Signature**: `() => RenderAblationDevtools`
- **Summary**: Expose `globalThis.__forgeaxRenderAblation` for devtools toggling.

### migrateSavedAmbientOcclusion

- **Kind**: `function`
- **Signature**: `(value: unknown, oldRoute?: boolean) => unknown`
- **Summary**: Saved estimator-specific numbers cannot be read with the new UE meanings.

### renderAblation

- **Kind**: `function`
- **Signature**: `() => RenderAblation | undefined`
- **Summary**: The active ablation, or undefined (the default) when nothing is ablated.

### RENDERING_REQUIREMENT_KEYS

- **Kind**: `const`
- **Signature**: `readonly ["renderPath", "pbr", "contactShadows", "ibl", "ambientOcclusion", "lightCount", "visibleSurface", "diffuseGi", "probePlacement", "gpuOcclusion", "forwardPrepass", "directOutput", "featureRe…`
- **Summary**: Appearance and topology requirements; work budgets belong to quality groups.

### renderingRequirementsOf

- **Kind**: `function`
- **Signature**: `(value: RenderingRequirements) => RenderingRequirements`

### renderProfileForQuality

- **Kind**: `function`
- **Signature**: `(authored: RenderProfile | undefined, groups: RenderQualityGroups, limits?: RenderQualityLimits) => RenderProfile`
- **Summary**: The native profile is derived from current author inputs, never the preceding tier.

### renderProfileForRequirements

- **Kind**: `function`
- **Signature**: `(requirements: RenderingRequirements) => RenderProfile`

### textureMipSkipForQuality

- **Kind**: `function`
- **Signature**: `(level: RenderQualityLevel, limits?: RenderQualityLimits) => number`

### validateDynamicGeometryMeshBudget

- **Kind**: `function`
- **Signature**: `(maxMeshBytes: number) => void`
- **Summary**: Shared admission check for lifecycle and renderer construction, before backend allocation.

### validateRenderProfile

- **Kind**: `function`
- **Signature**: `(profile: RenderProfile) => string | undefined`

### validateRenderQualityLimits

- **Kind**: `function`
- **Signature**: `(limits: RenderQualityLimits) => string | undefined`
