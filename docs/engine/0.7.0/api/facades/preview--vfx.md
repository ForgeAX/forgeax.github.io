# @forgeax/engine/preview/vfx

> ForgeAX Engine 0.7.0 · Tier: `game` · 9 exports

Focused Engine preview host capability and typed binding primitives.

```ts
import { ... } from '@forgeax/engine/preview/vfx';
```

## Exports

### createVfxPreviewContribution

- **Kind**: `function`
- **Signature**: `(runner?: PreviewDomainRunner<VfxPreviewRequest, VfxPreviewReport>) => ToolContribution<VfxPreviewRequest, unknown>`

### VfxBinding

- **Kind**: `interface`
- **Signature**: `interface VfxBinding { guid; effectDigest }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `effectDigest` | yes | `string` |

### vfxDeterministicDigest

- **Kind**: `function`
- **Signature**: `(request: VfxPreviewRequest) => string`

### vfxPreview

- **Kind**: `const`
- **Signature**: `ToolContribution<ResourcePreviewArgs, unknown>`

### vfxPreviewDescriptor

- **Kind**: `const`
- **Signature**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<VfxPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "png"…`

### vfxPreviewPlugin

- **Kind**: `const`
- **Signature**: `NativePreviewPlugin`

### VfxPreviewReport

- **Kind**: `interface`
- **Signature**: `interface VfxPreviewReport { kind; bindingGuid; seed; deltaSeconds; frames; computeSteps; drawCalls; subjectOutputDigest, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'vfx'` |
| `bindingGuid` | yes | `string` |
| `seed` | yes | `number` |
| `deltaSeconds` | yes | `number` |
| `frames` | yes | `number` |
| `computeSteps` | yes | `number` |
| `drawCalls` | yes | `number` |
| `subjectOutputDigest` | yes | `string` |
| `deterministicDigest` | yes | `string` |
| `captureNonBlackPixels` | yes | `number` |

### VfxPreviewRequest

- **Kind**: `interface`
- **Signature**: `interface VfxPreviewRequest { subject; snapshot; binding; simulation }`

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |
| `binding` | yes | `VfxBinding` |
| `simulation` | yes | `VfxSimulationInput` |

### VfxSimulationInput

- **Kind**: `interface`
- **Signature**: `interface VfxSimulationInput { seed; deltaSeconds; frames }`

| Member | Required | Type |
|---|---|---|
| `seed` | yes | `number` |
| `deltaSeconds` | yes | `number` |
| `frames` | yes | `number` |
