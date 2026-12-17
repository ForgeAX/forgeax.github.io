# @forgeax/engine/preview/material

> ForgeAX Engine 0.7.0 · Tier: `game` · 7 exports

Focused Engine preview host capability and typed binding primitives.

```ts
import { ... } from '@forgeax/engine/preview/material';
```

## Exports

### createMaterialPreviewContribution

- **Kind**: `function`
- **Signature**: `(runner?: PreviewDomainRunner<MaterialPreviewRequest, MaterialPreviewReport>) => ToolContribution<MaterialPreviewRequest, unknown>`

### MaterialBinding

- **Kind**: `interface`
- **Signature**: `interface MaterialBinding { guid; programDigest; bindings }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `programDigest` | yes | `string` |
| `bindings` | yes | `readonly string[]` |

### materialPreview

- **Kind**: `const`
- **Signature**: `ToolContribution<ResourcePreviewArgs, unknown>`

### materialPreviewDescriptor

- **Kind**: `const`
- **Signature**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<MaterialPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | …`

### materialPreviewPlugin

- **Kind**: `const`
- **Signature**: `NativePreviewPlugin`

### MaterialPreviewReport

- **Kind**: `interface`
- **Signature**: `interface MaterialPreviewReport { kind; bindingGuid; programDigest; backgroundNonBlackPixels; subjectNonBlackPixels; presentation }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'material'` |
| `bindingGuid` | yes | `string` |
| `programDigest` | yes | `string` |
| `backgroundNonBlackPixels` | yes | `number` |
| `subjectNonBlackPixels` | yes | `number` |
| `presentation` | yes | `'sphere-studio'` |

### MaterialPreviewRequest

- **Kind**: `interface`
- **Signature**: `interface MaterialPreviewRequest { subject; snapshot; binding }`

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |
| `binding` | yes | `MaterialBinding` |
