# @forgeax/engine/three/addons/math/ColorConverter.js

> ForgeAX Engine 0.7.0 · Tier: `compat` · 4 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/math/ColorConverter.js';
```

## Exports

### CMYK

- **Kind**: `value`
- **Signature**: `any`

### ColorConverter

- **Kind**: `const`
- **Signature**: `Omit<any, "getHSV"> & { getHSV<T extends HSV>(color: Color, target: T): T; }`
- **Summary**: getHSV writes v, and returns the caller's original output object.

### HSL

- **Kind**: `value`
- **Signature**: `any`

### HSV

- **Kind**: `interface`
- **Signature**: `interface HSV { h; s; v }`
