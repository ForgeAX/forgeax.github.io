# @forgeax/engine/import/mesh-lod-generator

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 8 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/import/mesh-lod-generator';
```

## 导出符号

### GeneratedMeshLods

- **类型**: `interface`
- **签名**: `interface GeneratedMeshLods { root; meshes; reports }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `MeshAsset` |
| `meshes` | 是 | `readonly MeshAsset[]` |
| `reports` | 是 | `readonly MeshLodGenerationReport[]` |

### GeneratedPackMeshLods

- **类型**: `interface`
- **签名**: `interface GeneratedPackMeshLods { outputs; reports }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `outputs` | 是 | `PackOutputMap` |
| `reports` | 是 | `Readonly<Record<string, readonly MeshLodGenerationReport[]>>` |

### generateMeshLods

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, options: MeshLodGenerationOptions) => Promise<Result<GeneratedMeshLods, MeshLodGenerationError>>`
- **说明**: Offline production only: never called by Renderer or the asset loader.

### generatePackMeshLods

- **类型**: `function`
- **签名**: `(packageId: PackageId, outputs: PackOutputMap, requests: Readonly<Record<string, PackMeshLodRequest>>) => Promise<Result<GeneratedPackMeshLods, MeshLodGenerationError>>`
- **说明**: Pack build step: generate LODs for named mesh outputs of a build's output map.

### MeshLodGenerationError

- **类型**: `interface`
- **签名**: `interface MeshLodGenerationError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'mesh-lod-generation-invalid' \| 'mesh-lod-generation-unavailable'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly reason: string }` |

### MeshLodGenerationOptions

- **类型**: `interface`
- **签名**: `interface MeshLodGenerationOptions { levels; maxError; lockBorder? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `levels` | 是 | `readonly (MeshLodLevel & { readonly mesh: AssetGuid; readonly triangleRatio: number; readonly maxEr…` |
| `maxError` | 是 | `number` |
| `lockBorder` | 否 | `boolean` |

### MeshLodGenerationReport

- **类型**: `interface`
- **签名**: `interface MeshLodGenerationReport { triangleCount; vertexCount; error; targetReached }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `triangleCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `error` | 是 | `number` |
| `targetReached` | 是 | `boolean` |

### PackMeshLodRequest

- **类型**: `interface`
- **签名**: `interface PackMeshLodRequest { levels }`
- **说明**: One Pack mesh output's LOD request: the generation options without level GUIDs.

| 成员 | 必填 | 类型 |
|---|---|---|
| `levels` | 是 | `readonly Omit<MeshLodGenerationOptions['levels'][number], 'mesh'>[]` |
