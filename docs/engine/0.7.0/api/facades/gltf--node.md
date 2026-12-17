# @forgeax/engine/gltf/node

> ForgeAX Engine 0.7.0 · Tier: `game` · 2 exports

Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>.

```ts
import { ... } from '@forgeax/engine/gltf/node';
```

## Exports

### parseGlbFromFile

- **Kind**: `function`
- **Signature**: `(filePath: string) => Promise<Result<GltfDoc, GltfParseError>>`
- **Summary**: Parse a `.glb` file from disk after verifying its sibling `<source>.meta.json`.

### parseGltfFromFile

- **Kind**: `function`
- **Signature**: `(filePath: string) => Promise<Result<GltfDoc, GltfParseError>>`
- **Summary**: Parse a `.gltf` file from disk after verifying its sibling `<source>.meta.json`.
