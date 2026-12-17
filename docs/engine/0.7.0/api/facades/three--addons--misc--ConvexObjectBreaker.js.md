# @forgeax/engine/three/addons/misc/ConvexObjectBreaker.js

> ForgeAX Engine 0.7.0 · Tier: `compat` · 2 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/misc/ConvexObjectBreaker.js';
```

## Exports

### ConvexObjectBreaker

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new (minSizeForBreak?: number, smallDelta?: number): ConvexObjectBreaker; readonly prototype: ConvexObjectBreaker; }`

### CutByPlaneOutput

- **Kind**: `interface`
- **Signature**: `interface CutByPlaneOutput { object1; object2 }`
