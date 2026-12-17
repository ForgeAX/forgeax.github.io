# @forgeax/engine/preview/vfx

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 9 个导出

Focused Engine preview host capability and typed binding primitives.

```ts
import { ... } from '@forgeax/engine/preview/vfx';
```

## 导出符号

### createVfxPreviewContribution

- **类型**: `function`
- **签名**: `(runner?: PreviewDomainRunner<VfxPreviewRequest, VfxPreviewReport>) => ToolContribution<VfxPreviewRequest, unknown>`

### VfxBinding

- **类型**: `interface`
- **签名**: `interface VfxBinding { guid; effectDigest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `effectDigest` | 是 | `string` |

### vfxDeterministicDigest

- **类型**: `function`
- **签名**: `(request: VfxPreviewRequest) => string`

### vfxPreview

- **类型**: `const`
- **签名**: `ToolContribution<ResourcePreviewArgs, unknown>`

### vfxPreviewDescriptor

- **类型**: `const`
- **签名**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<VfxPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "png"…`

### vfxPreviewPlugin

- **类型**: `const`
- **签名**: `NativePreviewPlugin`

### VfxPreviewReport

- **类型**: `interface`
- **签名**: `interface VfxPreviewReport { kind; bindingGuid; seed; deltaSeconds; frames; computeSteps; drawCalls; subjectOutputDigest, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'vfx'` |
| `bindingGuid` | 是 | `string` |
| `seed` | 是 | `number` |
| `deltaSeconds` | 是 | `number` |
| `frames` | 是 | `number` |
| `computeSteps` | 是 | `number` |
| `drawCalls` | 是 | `number` |
| `subjectOutputDigest` | 是 | `string` |
| `deterministicDigest` | 是 | `string` |
| `captureNonBlackPixels` | 是 | `number` |

### VfxPreviewRequest

- **类型**: `interface`
- **签名**: `interface VfxPreviewRequest { subject; snapshot; binding; simulation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |
| `binding` | 是 | `VfxBinding` |
| `simulation` | 是 | `VfxSimulationInput` |

### VfxSimulationInput

- **类型**: `interface`
- **签名**: `interface VfxSimulationInput { seed; deltaSeconds; frames }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `seed` | 是 | `number` |
| `deltaSeconds` | 是 | `number` |
| `frames` | 是 | `number` |
