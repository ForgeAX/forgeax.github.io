# @forgeax/engine/mesh-io

> ForgeAX Engine 0.7.2 · Tier: `game` · 17 exports

Build-time OBJ/STL/SVG import and static mesh scene export through canonical MeshAsset values.

```ts
import { ... } from '@forgeax/engine/mesh-io';
```

## Exports

### exportMeshes

- **Kind**: `function`
- **Signature**: `(items: readonly MeshExportItem[], format: MeshExportFormat) => Promise<Result<Uint8Array, AssetError>>`
- **Summary**: Export caller-owned static placements without touching World, Catalog or GPU state.

### ImportedMesh

- **Kind**: `interface`
- **Signature**: `interface ImportedMesh { name; mesh }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `mesh` | yes | `MeshAsset` |

### importMeshFile

- **Kind**: `function`
- **Signature**: `(path: string, dryRun?: boolean) => Promise<Result<{ source: string; metaPath: string; subAssets: readonly (ImportSubAsset & { readonly sourceKey: string; })[]; }, AssetError>>`
- **Summary**: Source admission creates/reuses authored identities; the Importer only consumes them.

### MeshExportFormat

- **Kind**: `type`
- **Signature**: `type MeshExportFormat = 'gltf' | 'glb' | 'obj' | 'stl'`

### MeshExportItem

- **Kind**: `interface`
- **Signature**: `interface MeshExportItem { name; mesh; matrix?; materials? }`
- **Summary**: A static mesh placement, in engine units and column-major world coordinates.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `mesh` | yes | `MeshAsset` |
| `matrix` | no | `readonly number[]` |
| `materials` | no | `readonly MeshExportMaterial[]` |

### MeshExportMaterial

- **Kind**: `interface`
- **Signature**: `interface MeshExportMaterial { name?; color?; opacity?; metallic?; roughness?; doubleSided? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `color` | no | `readonly [number, number, number]` |
| `opacity` | no | `number` |
| `metallic` | no | `number` |
| `roughness` | no | `number` |
| `doubleSided` | no | `boolean` |

### MeshSourceFormat

- **Kind**: `type`
- **Signature**: `type MeshSourceFormat = 'obj' | 'stl' | 'svg'`

### meshSourceKey

- **Kind**: `function`
- **Signature**: `(mesh: ImportedMesh) => string`

### MeshSourcePackage

- **Kind**: `interface`
- **Signature**: `interface MeshSourcePackage { meshes; materials; textures; dependencies }`

| Member | Required | Type |
|---|---|---|
| `meshes` | yes | `readonly ImportedMesh[]` |
| `materials` | yes | `readonly ObjMaterialSource[]` |
| `textures` | yes | `readonly ObjTextureSource[]` |
| `dependencies` | yes | `readonly string[]` |

### objImporter

- **Kind**: `const`
- **Signature**: `{ key: MeshSourceFormat; import(ctx: ImportContext): Promise<ImportResult>; }`

### parseMeshSource

- **Kind**: `function`
- **Signature**: `(format: MeshSourceFormat, bytes: Uint8Array, read: (path: string) => Promise<Uint8Array>, curveSegments?: number) => Promise<Result<MeshSourcePackage, AssetError>>`
- **Summary**: Parse one complete source closure for sidecar admission and import.

### parseObj

- **Kind**: `function`
- **Signature**: `(text: string) => Result<readonly ImportedMesh[], AssetError>`

### parseObjPackage

- **Kind**: `function`
- **Signature**: `(text: string, read: (path: string) => Promise<Uint8Array>) => Promise<Result<MeshSourcePackage, AssetError>>`
- **Summary**: Read MTL and image dependencies at the producer boundary; no DOM TextureLoader or temporary pixels.

### parseStl

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<readonly ImportedMesh[], AssetError>`

### parseSvg

- **Kind**: `function`
- **Signature**: `(text: string, curveSegments?: number) => Promise<Result<readonly ImportedMesh[], AssetError>>`

### stlImporter

- **Kind**: `const`
- **Signature**: `{ key: MeshSourceFormat; import(ctx: ImportContext): Promise<ImportResult>; }`

### svgImporter

- **Kind**: `const`
- **Signature**: `{ key: MeshSourceFormat; import(ctx: ImportContext): Promise<ImportResult>; }`
