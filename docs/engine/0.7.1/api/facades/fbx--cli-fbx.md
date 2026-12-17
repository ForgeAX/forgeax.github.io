# @forgeax/engine/fbx/cli-fbx

> ForgeAX Engine 0.7.1 · Tier: `game` · 1 exports

FBX importer for the forgeax engine via ufbx compiled to WebAssembly. Single parser for both browser and Node; no Autodesk FBX SDK or native addon. Emits the engine FBX POD schema (meshes, nodes, materials, skeletons, skins, clips).

```ts
import { ... } from '@forgeax/engine/fbx/cli-fbx';
```

## Exports

### runCliFbx

- **Kind**: `function`
- **Signature**: `(rest: readonly string[], ctx: AssetCliContext) => Promise<number>`
