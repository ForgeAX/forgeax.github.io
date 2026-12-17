# @forgeax/engine/gltf/node

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 2 个导出

Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>.

```ts
import { ... } from '@forgeax/engine/gltf/node';
```

## 导出符号

### parseGlbFromFile

- **类型**: `function`
- **签名**: `(filePath: string) => Promise<Result<GltfDoc, GltfParseError>>`
- **说明**: Parse a `.glb` file from disk after verifying its sibling `<source>.meta.json`.

### parseGltfFromFile

- **类型**: `function`
- **签名**: `(filePath: string) => Promise<Result<GltfDoc, GltfParseError>>`
- **说明**: Parse a `.gltf` file from disk after verifying its sibling `<source>.meta.json`.
