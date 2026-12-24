# @forgeax/engine/gltf/importer

> ForgeAX Engine 0.7.2 · Tier: `game` · 3 exports

Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>.

```ts
import { ... } from '@forgeax/engine/gltf/importer';
```

## Exports

### createGltfImporter

- **Kind**: `function`
- **Signature**: `(options?: GltfParseOptions) => Importer`
- **Summary**: Build a glTF importer with optional Meshopt/Draco decode capabilities.

### gltfImporter

- **Kind**: `const`
- **Signature**: `Importer`
- **Summary**: Build-only glTF importer entry.

### meshoptDecoder

- **Kind**: `const`
- **Signature**: `GltfBufferViewDecodeCapability`
- **Summary**: Lazy browser/build consumer capability for EXT_meshopt_compression.
