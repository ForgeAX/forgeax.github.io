# @forgeax/engine/preview/texture

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 8 个导出

Focused Engine preview host capability and typed binding primitives.

```ts
import { ... } from '@forgeax/engine/preview/texture';
```

## 导出符号

### createTexturePreviewContribution

- **类型**: `function`
- **签名**: `(runner?: PreviewDomainRunner<TexturePreviewRequest, TexturePreviewReport>) => ToolContribution<TexturePreviewRequest, unknown>`

### TextureBinding

- **类型**: `interface`
- **签名**: `interface TextureBinding { guid; width; height; format; colorSpace; alpha; mipLevels; channels }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `string` |
| `colorSpace` | 是 | `TextureColorSpace` |
| `alpha` | 是 | `boolean` |
| `mipLevels` | 是 | `number` |
| `channels` | 是 | `number` |

### TextureColorSpace

- **类型**: `type`
- **签名**: `type TextureColorSpace = 'linear' | 'srgb' | 'hdr'`

### texturePreview

- **类型**: `const`
- **签名**: `ToolContribution<ResourcePreviewArgs, unknown>`

### texturePreviewDescriptor

- **类型**: `const`
- **签名**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<TexturePreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "…`

### texturePreviewPlugin

- **类型**: `const`
- **签名**: `NativePreviewPlugin`

### TexturePreviewReport

- **类型**: `interface`
- **签名**: `interface TexturePreviewReport { kind; bindingGuid; width; height; format; colorSpace; alpha; mipLevels, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture'` |
| `bindingGuid` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `string` |
| `colorSpace` | 是 | `TextureColorSpace` |
| `alpha` | 是 | `boolean` |
| `mipLevels` | 是 | `number` |
| `channels` | 是 | `number` |
| `aspectRatio` | 是 | `number` |
| `checkerPixels` | 是 | `number` |
| `subjectNonBlackPixels` | 是 | `number` |

### TexturePreviewRequest

- **类型**: `interface`
- **签名**: `interface TexturePreviewRequest { subject; snapshot; binding }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |
| `binding` | 是 | `TextureBinding` |
