# @forgeax/engine/three/addons/interactive/SelectionHelper.js

> ForgeAX Engine 0.7.2 · Tier: `compat` · 2 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/interactive/SelectionHelper.js';
```

## Exports

### SelectionCanvasHost

- **Kind**: `interface`
- **Signature**: `interface SelectionCanvasHost { domElement }`
- **Summary**: The original browser helper only consumes the host's HTML canvas.

### SelectionHelper

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new (renderer: SelectionCanvasHost, cssClassName: string): SelectionHelper; readonly prototype: SelectionHelper; }`
