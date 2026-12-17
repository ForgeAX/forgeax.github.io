# @forgeax/engine/preview/texture

> ForgeAX Engine 0.7.0 · Tier: `game` · 8 exports

Focused Engine preview host capability and typed binding primitives.

```ts
import { ... } from '@forgeax/engine/preview/texture';
```

## Exports

### createTexturePreviewContribution

- **Kind**: `function`
- **Signature**: `(runner?: PreviewDomainRunner<TexturePreviewRequest, TexturePreviewReport>) => ToolContribution<TexturePreviewRequest, unknown>`

### TextureBinding

- **Kind**: `interface`
- **Signature**: `interface TextureBinding { guid; width; height; format; colorSpace; alpha; mipLevels; channels }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `string` |
| `colorSpace` | yes | `TextureColorSpace` |
| `alpha` | yes | `boolean` |
| `mipLevels` | yes | `number` |
| `channels` | yes | `number` |

### TextureColorSpace

- **Kind**: `type`
- **Signature**: `type TextureColorSpace = 'linear' | 'srgb' | 'hdr'`

### texturePreview

- **Kind**: `const`
- **Signature**: `ToolContribution<ResourcePreviewArgs, unknown>`

### texturePreviewDescriptor

- **Kind**: `const`
- **Signature**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<TexturePreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "…`

### texturePreviewPlugin

- **Kind**: `const`
- **Signature**: `NativePreviewPlugin`

### TexturePreviewReport

- **Kind**: `interface`
- **Signature**: `interface TexturePreviewReport { kind; bindingGuid; width; height; format; colorSpace; alpha; mipLevels, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture'` |
| `bindingGuid` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `string` |
| `colorSpace` | yes | `TextureColorSpace` |
| `alpha` | yes | `boolean` |
| `mipLevels` | yes | `number` |
| `channels` | yes | `number` |
| `aspectRatio` | yes | `number` |
| `checkerPixels` | yes | `number` |
| `subjectNonBlackPixels` | yes | `number` |

### TexturePreviewRequest

- **Kind**: `interface`
- **Signature**: `interface TexturePreviewRequest { subject; snapshot; binding }`

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |
| `binding` | yes | `TextureBinding` |
