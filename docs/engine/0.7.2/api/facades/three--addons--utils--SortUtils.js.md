# @forgeax/engine/three/addons/utils/SortUtils.js

> ForgeAX Engine 0.7.2 · Tier: `compat` · 3 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/utils/SortUtils.js';
```

## Exports

### radixSort

- **Kind**: `const`
- **Signature**: `any`
- **Summary**: The original implementation also accepts Uint32Array and matching caller-owned scratch.

### RadixSortOptions

- **Kind**: `value`
- **Signature**: `any`

### Uint32RadixSortOptions

- **Kind**: `interface`
- **Signature**: `interface Uint32RadixSortOptions { aux?; get?; reversed? }`
