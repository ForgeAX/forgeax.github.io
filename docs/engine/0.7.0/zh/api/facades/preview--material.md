# @forgeax/engine/preview/material

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 7 个导出

Focused Engine preview host capability and typed binding primitives.

```ts
import { ... } from '@forgeax/engine/preview/material';
```

## 导出符号

### createMaterialPreviewContribution

- **类型**: `function`
- **签名**: `(runner?: PreviewDomainRunner<MaterialPreviewRequest, MaterialPreviewReport>) => ToolContribution<MaterialPreviewRequest, unknown>`

### MaterialBinding

- **类型**: `interface`
- **签名**: `interface MaterialBinding { guid; programDigest; bindings }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `programDigest` | 是 | `string` |
| `bindings` | 是 | `readonly string[]` |

### materialPreview

- **类型**: `const`
- **签名**: `ToolContribution<ResourcePreviewArgs, unknown>`

### materialPreviewDescriptor

- **类型**: `const`
- **签名**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<MaterialPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | …`

### materialPreviewPlugin

- **类型**: `const`
- **签名**: `NativePreviewPlugin`

### MaterialPreviewReport

- **类型**: `interface`
- **签名**: `interface MaterialPreviewReport { kind; bindingGuid; programDigest; backgroundNonBlackPixels; subjectNonBlackPixels; presentation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'material'` |
| `bindingGuid` | 是 | `string` |
| `programDigest` | 是 | `string` |
| `backgroundNonBlackPixels` | 是 | `number` |
| `subjectNonBlackPixels` | 是 | `number` |
| `presentation` | 是 | `'sphere-studio'` |

### MaterialPreviewRequest

- **类型**: `interface`
- **签名**: `interface MaterialPreviewRequest { subject; snapshot; binding }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |
| `binding` | 是 | `MaterialBinding` |
