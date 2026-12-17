# @forgeax/engine/gltf/cli-gltf

> ForgeAX Engine 0.7.1 · Tier: `game` · 1 exports

Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>.

```ts
import { ... } from '@forgeax/engine/gltf/cli-gltf';
```

## Exports

### runCliGltf

- **Kind**: `function`
- **Signature**: `(rest: string[], ctx: AssetCliContext) => Promise<number>`
