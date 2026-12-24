# @forgeax/engine/fbx/cli-fbx

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 1 个导出

FBX importer for the forgeax engine via ufbx compiled to WebAssembly. Single parser for both browser and Node; no Autodesk FBX SDK or native addon. Emits the engine FBX POD schema (meshes, nodes, materials, skeletons, skins, clips).

```ts
import { ... } from '@forgeax/engine/fbx/cli-fbx';
```

## 导出符号

### runCliFbx

- **类型**: `function`
- **签名**: `(rest: readonly string[], ctx: AssetCliContext) => Promise<number>`
