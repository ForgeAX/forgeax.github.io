# @forgeax/engine/three/addons/interactive/SelectionHelper.js

> ForgeAX Engine 0.7.1 · 层级：`compat` · 共 2 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/interactive/SelectionHelper.js';
```

## 导出符号

### SelectionCanvasHost

- **类型**: `interface`
- **签名**: `interface SelectionCanvasHost { domElement }`
- **说明**: The original browser helper only consumes the host's HTML canvas.

### SelectionHelper

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new (renderer: SelectionCanvasHost, cssClassName: string): SelectionHelper; readonly prototype: SelectionHelper; }`
