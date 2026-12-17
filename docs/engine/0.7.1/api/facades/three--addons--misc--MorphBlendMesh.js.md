# @forgeax/engine/three/addons/misc/MorphBlendMesh.js

> ForgeAX Engine 0.7.1 · Tier: `compat` · 2 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/misc/MorphBlendMesh.js';
```

## Exports

### MorphBlendAnimation

- **Kind**: `interface`
- **Signature**: `interface MorphBlendAnimation { start; end; length; fps; duration; lastFrame; currentFrame; active, … (+5) }`

### MorphBlendMesh

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new (geometry: BufferGeometry, material?: Material | Material[]): MorphBlendMesh; readonly prototype: MorphBlendMesh; }`
