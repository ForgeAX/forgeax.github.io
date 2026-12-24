# @forgeax/engine/render/debug-draw

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 9 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/debug-draw';
```

## 导出符号

### createDebugDrawSource

- **类型**: `function`
- **签名**: `(options?: DebugDrawSourceOptions) => DebugDrawSource`

### DEBUG_OVERLAY_SHADER

- **类型**: `const`
- **签名**: `Readonly<{ vertexWgsl: "\nstruct VertexInput { @location(0) position: vec3<f32>, @location(1) color: vec4<f32>, }\nstruct VertexOutput { @builtin(position) position: vec4<f32>, @location(0) color: ve…`

### DebugDrawShapes

- **类型**: `interface`
- **签名**: `interface DebugDrawShapes { line; aabb; sphere; frustum; arrow; axes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `line` | 是 | `(a: pkg0.Vec3, b: pkg0.Vec3, color: pkg0.ColorLike) => void` |
| `aabb` | 是 | `(min: pkg0.Vec3, max: pkg0.Vec3, color: pkg0.ColorLike) => void` |
| `sphere` | 是 | `(center: pkg0.Vec3, radius: number, color: pkg0.ColorLike, segments?: number) => void` |
| `frustum` | 是 | `(viewProj: pkg0.Mat4, color: pkg0.ColorLike) => void` |
| `arrow` | 是 | `(start: pkg0.Vec3, end: pkg0.Vec3, color: pkg0.ColorLike, tipLength?: number) => void` |
| `axes` | 是 | `(worldMat: pkg0.Mat4, length: number) => void` |

### DebugDrawSource

- **类型**: `class`
- **签名**: `class DebugDrawSource { hasPending(), take(), discard(), destroy(), canDraw(), pushVertex(), ensureCapacity(), stage() }`

### DebugDrawSourceOptions

- **类型**: `type`
- **签名**: `type DebugDrawSourceOptions = { readonly [K in 'initialVertexCapacity' | 'maxVertexCapacity']?: number | undefined; }`

### DebugOverlayBatch

- **类型**: `interface`
- **签名**: `interface DebugOverlayBatch { bytes; vertexCount; truncated }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |
| `vertexCount` | 是 | `number` |
| `truncated` | 是 | `boolean` |

### INITIAL_VERTEX_CAPACITY

- **类型**: `const`
- **签名**: `1024`

### MAX_VERTEX_CAPACITY

- **类型**: `const`
- **签名**: `1000000`

### VERTEX_STRIDE_BYTES

- **类型**: `const`
- **签名**: `16`
