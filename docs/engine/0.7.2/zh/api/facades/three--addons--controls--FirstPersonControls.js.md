# @forgeax/engine/three/addons/controls/FirstPersonControls.js

> ForgeAX Engine 0.7.2 · 层级：`compat` · 共 1 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/controls/FirstPersonControls.js';
```

## 导出符号

### FirstPersonControls

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new (object: Camera, domElement?: HTMLElement | SVGElement | null): FirstPersonControls; readonly prototype: FirstPersonControls; }`
- **说明**: The original update performs time-scaled movement and requires caller delta.
