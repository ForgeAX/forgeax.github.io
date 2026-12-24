# @forgeax/engine/import/mesh-lod-generator

> ForgeAX Engine 0.7.2 · Tier: `game` · 8 exports

Asset import and Pack production: build-time filesystem/DDC adapters and a browser-safe, opt-in runtime producer share identity, output encoding and validation contracts.

```ts
import { ... } from '@forgeax/engine/import/mesh-lod-generator';
```

## Exports

### GeneratedMeshLods

- **Kind**: `interface`
- **Signature**: `interface GeneratedMeshLods { root; meshes; reports }`

| Member | Required | Type |
|---|---|---|
| `root` | yes | `MeshAsset` |
| `meshes` | yes | `readonly MeshAsset[]` |
| `reports` | yes | `readonly MeshLodGenerationReport[]` |

### GeneratedPackMeshLods

- **Kind**: `interface`
- **Signature**: `interface GeneratedPackMeshLods { outputs; reports }`

| Member | Required | Type |
|---|---|---|
| `outputs` | yes | `PackOutputMap` |
| `reports` | yes | `Readonly<Record<string, readonly MeshLodGenerationReport[]>>` |

### generateMeshLods

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, options: MeshLodGenerationOptions) => Promise<Result<GeneratedMeshLods, MeshLodGenerationError>>`
- **Summary**: Offline production only: never called by Renderer or the asset loader.

### generatePackMeshLods

- **Kind**: `function`
- **Signature**: `(packageId: PackageId, outputs: PackOutputMap, requests: Readonly<Record<string, PackMeshLodRequest>>) => Promise<Result<GeneratedPackMeshLods, MeshLodGenerationError>>`
- **Summary**: Pack build step: generate LODs for named mesh outputs of a build's output map.

### MeshLodGenerationError

- **Kind**: `interface`
- **Signature**: `interface MeshLodGenerationError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'mesh-lod-generation-invalid' \| 'mesh-lod-generation-unavailable'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly reason: string }` |

### MeshLodGenerationOptions

- **Kind**: `interface`
- **Signature**: `interface MeshLodGenerationOptions { levels; maxError; lockBorder? }`

| Member | Required | Type |
|---|---|---|
| `levels` | yes | `readonly (MeshLodLevel & { readonly mesh: AssetGuid; readonly triangleRatio: number; readonly maxEr…` |
| `maxError` | yes | `number` |
| `lockBorder` | no | `boolean` |

### MeshLodGenerationReport

- **Kind**: `interface`
- **Signature**: `interface MeshLodGenerationReport { triangleCount; vertexCount; error; targetReached }`

| Member | Required | Type |
|---|---|---|
| `triangleCount` | yes | `number` |
| `vertexCount` | yes | `number` |
| `error` | yes | `number` |
| `targetReached` | yes | `boolean` |

### PackMeshLodRequest

- **Kind**: `interface`
- **Signature**: `interface PackMeshLodRequest { levels }`
- **Summary**: One Pack mesh output's LOD request: the generation options without level GUIDs.

| Member | Required | Type |
|---|---|---|
| `levels` | yes | `readonly Omit<MeshLodGenerationOptions['levels'][number], 'mesh'>[]` |
