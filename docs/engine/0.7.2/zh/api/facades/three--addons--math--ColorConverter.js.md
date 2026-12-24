# @forgeax/engine/three/addons/math/ColorConverter.js

> ForgeAX Engine 0.7.2 · 层级：`compat` · 共 4 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/math/ColorConverter.js';
```

## 导出符号

### CMYK

- **类型**: `value`
- **签名**: `any`

### ColorConverter

- **类型**: `const`
- **签名**: `Omit<any, "getHSV"> & { getHSV<T extends HSV>(color: Color, target: T): T; }`
- **说明**: getHSV writes v, and returns the caller's original output object.

### HSL

- **类型**: `value`
- **签名**: `any`

### HSV

- **类型**: `interface`
- **签名**: `interface HSV { h; s; v }`
