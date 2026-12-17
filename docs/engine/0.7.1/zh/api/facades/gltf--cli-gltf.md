# @forgeax/engine/gltf/cli-gltf

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 1 个导出

Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>.

```ts
import { ... } from '@forgeax/engine/gltf/cli-gltf';
```

## 导出符号

### runCliGltf

- **类型**: `function`
- **签名**: `(rest: string[], ctx: AssetCliContext) => Promise<number>`
