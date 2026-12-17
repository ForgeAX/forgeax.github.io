# @forgeax/engine/mesh-io

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 17 个导出

Build-time OBJ/STL/SVG import and static mesh scene export through canonical MeshAsset values.

```ts
import { ... } from '@forgeax/engine/mesh-io';
```

## 导出符号

### exportMeshes

- **类型**: `function`
- **签名**: `(items: readonly MeshExportItem[], format: MeshExportFormat) => Promise<Result<Uint8Array, AssetError>>`
- **说明**: Export caller-owned static placements without touching World, Catalog or GPU state.

### ImportedMesh

- **类型**: `interface`
- **签名**: `interface ImportedMesh { name; mesh }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `mesh` | 是 | `MeshAsset` |

### importMeshFile

- **类型**: `function`
- **签名**: `(path: string, dryRun?: boolean) => Promise<Result<{ source: string; metaPath: string; subAssets: readonly (ImportSubAsset & { readonly sourceKey: string; })[]; }, AssetError>>`
- **说明**: Source admission creates/reuses authored identities; the Importer only consumes them.

### MeshExportFormat

- **类型**: `type`
- **签名**: `type MeshExportFormat = 'gltf' | 'glb' | 'obj' | 'stl'`

### MeshExportItem

- **类型**: `interface`
- **签名**: `interface MeshExportItem { name; mesh; matrix?; materials? }`
- **说明**: A static mesh placement, in engine units and column-major world coordinates.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `mesh` | 是 | `MeshAsset` |
| `matrix` | 否 | `readonly number[]` |
| `materials` | 否 | `readonly MeshExportMaterial[]` |

### MeshExportMaterial

- **类型**: `interface`
- **签名**: `interface MeshExportMaterial { name?; color?; opacity?; metallic?; roughness?; doubleSided? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `color` | 否 | `readonly [number, number, number]` |
| `opacity` | 否 | `number` |
| `metallic` | 否 | `number` |
| `roughness` | 否 | `number` |
| `doubleSided` | 否 | `boolean` |

### MeshSourceFormat

- **类型**: `type`
- **签名**: `type MeshSourceFormat = 'obj' | 'stl' | 'svg'`

### meshSourceKey

- **类型**: `function`
- **签名**: `(mesh: ImportedMesh) => string`

### MeshSourcePackage

- **类型**: `interface`
- **签名**: `interface MeshSourcePackage { meshes; materials; textures; dependencies }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshes` | 是 | `readonly ImportedMesh[]` |
| `materials` | 是 | `readonly ObjMaterialSource[]` |
| `textures` | 是 | `readonly ObjTextureSource[]` |
| `dependencies` | 是 | `readonly string[]` |

### objImporter

- **类型**: `const`
- **签名**: `{ key: MeshSourceFormat; import(ctx: ImportContext): Promise<ImportResult>; }`

### parseMeshSource

- **类型**: `function`
- **签名**: `(format: MeshSourceFormat, bytes: Uint8Array, read: (path: string) => Promise<Uint8Array>, curveSegments?: number) => Promise<Result<MeshSourcePackage, AssetError>>`
- **说明**: Parse one complete source closure for sidecar admission and import.

### parseObj

- **类型**: `function`
- **签名**: `(text: string) => Result<readonly ImportedMesh[], AssetError>`

### parseObjPackage

- **类型**: `function`
- **签名**: `(text: string, read: (path: string) => Promise<Uint8Array>) => Promise<Result<MeshSourcePackage, AssetError>>`
- **说明**: Read MTL and image dependencies at the producer boundary; no DOM TextureLoader or temporary pixels.

### parseStl

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<readonly ImportedMesh[], AssetError>`

### parseSvg

- **类型**: `function`
- **签名**: `(text: string, curveSegments?: number) => Promise<Result<readonly ImportedMesh[], AssetError>>`

### stlImporter

- **类型**: `const`
- **签名**: `{ key: MeshSourceFormat; import(ctx: ImportContext): Promise<ImportResult>; }`

### svgImporter

- **类型**: `const`
- **签名**: `{ key: MeshSourceFormat; import(ctx: ImportContext): Promise<ImportResult>; }`
