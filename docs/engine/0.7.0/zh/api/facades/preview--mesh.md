# @forgeax/engine/preview/mesh

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 9 个导出

Focused Engine preview host capability and typed binding primitives.

```ts
import { ... } from '@forgeax/engine/preview/mesh';
```

## 导出符号

### createMeshPreviewContribution

- **类型**: `function`
- **签名**: `(runner?: PreviewDomainRunner<MeshPreviewRequest, MeshPreviewReport>) => ToolContribution<MeshPreviewRequest, unknown>`

### MeshAabb

- **类型**: `interface`
- **签名**: `interface MeshAabb { min; max }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `readonly [number, number, number]` |
| `max` | 是 | `readonly [number, number, number]` |

### MeshBinding

- **类型**: `interface`
- **签名**: `interface MeshBinding { guid; vertexDigest; indexDigest; submeshes; aabb }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `vertexDigest` | 是 | `string` |
| `indexDigest` | 是 | `string` |
| `submeshes` | 是 | `readonly MeshSubmeshBinding[]` |
| `aabb` | 是 | `MeshAabb` |

### meshPreview

- **类型**: `const`
- **签名**: `ToolContribution<ResourcePreviewArgs, unknown>`

### meshPreviewDescriptor

- **类型**: `const`
- **签名**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<MeshPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "png…`

### meshPreviewPlugin

- **类型**: `const`
- **签名**: `NativePreviewPlugin`

### MeshPreviewReport

- **类型**: `interface`
- **签名**: `interface MeshPreviewReport { kind; bindingGuid; submeshCount; expectedSubmeshCount; vertexCount; indexCount; framing }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'mesh'` |
| `bindingGuid` | 是 | `string` |
| `submeshCount` | 是 | `number` |
| `expectedSubmeshCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `framing` | 是 | `'aabb' \| 'inverted-aabb'` |

### MeshPreviewRequest

- **类型**: `interface`
- **签名**: `interface MeshPreviewRequest { subject; snapshot; binding }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |
| `binding` | 是 | `MeshBinding` |

### MeshSubmeshBinding

- **类型**: `interface`
- **签名**: `interface MeshSubmeshBinding { id; vertexCount; indexCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
