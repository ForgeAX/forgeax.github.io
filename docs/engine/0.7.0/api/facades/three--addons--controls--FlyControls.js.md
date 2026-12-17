# @forgeax/engine/three/addons/controls/FlyControls.js

> ForgeAX Engine 0.7.0 · Tier: `compat` · 1 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/controls/FlyControls.js';
```

## Exports

### FlyControls

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new (object: Camera, domElement?: HTMLElement | SVGElement | null): FlyControls; readonly prototype: FlyControls; }`
- **Summary**: The original update performs time-scaled movement and requires caller delta.
