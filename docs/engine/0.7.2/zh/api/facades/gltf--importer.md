# @forgeax/engine/gltf/importer

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 3 个导出

Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>.

```ts
import { ... } from '@forgeax/engine/gltf/importer';
```

## 导出符号

### createGltfImporter

- **类型**: `function`
- **签名**: `(options?: GltfParseOptions) => Importer`
- **说明**: Build a glTF importer with optional Meshopt/Draco decode capabilities.

### gltfImporter

- **类型**: `const`
- **签名**: `Importer`
- **说明**: Build-only glTF importer entry.

### meshoptDecoder

- **类型**: `const`
- **签名**: `GltfBufferViewDecodeCapability`
- **说明**: Lazy browser/build consumer capability for EXT_meshopt_compression.
