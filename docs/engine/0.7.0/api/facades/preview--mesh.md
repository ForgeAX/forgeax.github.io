# @forgeax/engine/preview/mesh

> ForgeAX Engine 0.7.0 · Tier: `game` · 9 exports

Focused Engine preview host capability and typed binding primitives.

```ts
import { ... } from '@forgeax/engine/preview/mesh';
```

## Exports

### createMeshPreviewContribution

- **Kind**: `function`
- **Signature**: `(runner?: PreviewDomainRunner<MeshPreviewRequest, MeshPreviewReport>) => ToolContribution<MeshPreviewRequest, unknown>`

### MeshAabb

- **Kind**: `interface`
- **Signature**: `interface MeshAabb { min; max }`

| Member | Required | Type |
|---|---|---|
| `min` | yes | `readonly [number, number, number]` |
| `max` | yes | `readonly [number, number, number]` |

### MeshBinding

- **Kind**: `interface`
- **Signature**: `interface MeshBinding { guid; vertexDigest; indexDigest; submeshes; aabb }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `vertexDigest` | yes | `string` |
| `indexDigest` | yes | `string` |
| `submeshes` | yes | `readonly MeshSubmeshBinding[]` |
| `aabb` | yes | `MeshAabb` |

### meshPreview

- **Kind**: `const`
- **Signature**: `ToolContribution<ResourcePreviewArgs, unknown>`

### meshPreviewDescriptor

- **Kind**: `const`
- **Signature**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<MeshPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "png…`

### meshPreviewPlugin

- **Kind**: `const`
- **Signature**: `NativePreviewPlugin`

### MeshPreviewReport

- **Kind**: `interface`
- **Signature**: `interface MeshPreviewReport { kind; bindingGuid; submeshCount; expectedSubmeshCount; vertexCount; indexCount; framing }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'mesh'` |
| `bindingGuid` | yes | `string` |
| `submeshCount` | yes | `number` |
| `expectedSubmeshCount` | yes | `number` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `framing` | yes | `'aabb' \| 'inverted-aabb'` |

### MeshPreviewRequest

- **Kind**: `interface`
- **Signature**: `interface MeshPreviewRequest { subject; snapshot; binding }`

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |
| `binding` | yes | `MeshBinding` |

### MeshSubmeshBinding

- **Kind**: `interface`
- **Signature**: `interface MeshSubmeshBinding { id; vertexCount; indexCount }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
