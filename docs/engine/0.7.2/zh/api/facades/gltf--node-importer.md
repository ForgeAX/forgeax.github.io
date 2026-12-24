# @forgeax/engine/gltf/node-importer

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 3 个导出

Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>.

```ts
import { ... } from '@forgeax/engine/gltf/node-importer';
```

## 导出符号

### dracoDecoder

- **类型**: `const`
- **签名**: `GltfDracoDecodeCapability`

### gltfImporter

- **类型**: `const`
- **签名**: `Importer`

### meshoptDecoder

- **类型**: `const`
- **签名**: `GltfBufferViewDecodeCapability`
- **说明**: Lazy browser/build consumer capability for EXT_meshopt_compression.
