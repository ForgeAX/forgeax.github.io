# @forgeax/engine/three/addons/loaders/MD2Loader.js

> ForgeAX Engine 0.7.0 · Tier: `compat` · 2 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/loaders/MD2Loader.js';
```

## Exports

### MD2Geometry

- **Kind**: `interface`
- **Signature**: `interface MD2Geometry { animations }`

### MD2Loader

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new (manager?: LoadingManager): MD2Loader; readonly prototype: MD2Loader; }`
- **Summary**: Rejected headers or file-size mismatches return undefined in the original parser.
