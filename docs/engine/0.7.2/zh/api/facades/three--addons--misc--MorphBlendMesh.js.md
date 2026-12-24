# @forgeax/engine/three/addons/misc/MorphBlendMesh.js

> ForgeAX Engine 0.7.2 · 层级：`compat` · 共 2 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/misc/MorphBlendMesh.js';
```

## 导出符号

### MorphBlendAnimation

- **类型**: `interface`
- **签名**: `interface MorphBlendAnimation { start; end; length; fps; duration; lastFrame; currentFrame; active, … (+5) }`

### MorphBlendMesh

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new (geometry: BufferGeometry, material?: Material | Material[]): MorphBlendMesh; readonly prototype: MorphBlendMesh; }`
