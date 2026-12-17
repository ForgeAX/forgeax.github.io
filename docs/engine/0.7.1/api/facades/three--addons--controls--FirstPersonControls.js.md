# @forgeax/engine/three/addons/controls/FirstPersonControls.js

> ForgeAX Engine 0.7.1 · Tier: `compat` · 1 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/controls/FirstPersonControls.js';
```

## Exports

### FirstPersonControls

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new (object: Camera, domElement?: HTMLElement | SVGElement | null): FirstPersonControls; readonly prototype: FirstPersonControls; }`
- **Summary**: The original update performs time-scaled movement and requires caller delta.
