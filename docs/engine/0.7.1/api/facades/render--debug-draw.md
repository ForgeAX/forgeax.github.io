# @forgeax/engine/render/debug-draw

> ForgeAX Engine 0.7.1 · Tier: `game` · 9 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/debug-draw';
```

## Exports

### createDebugDrawSource

- **Kind**: `function`
- **Signature**: `(options?: DebugDrawSourceOptions) => DebugDrawSource`

### DEBUG_OVERLAY_SHADER

- **Kind**: `const`
- **Signature**: `Readonly<{ vertexWgsl: "\nstruct VertexInput { @location(0) position: vec3<f32>, @location(1) color: vec4<f32>, }\nstruct VertexOutput { @builtin(position) position: vec4<f32>, @location(0) color: ve…`

### DebugDrawShapes

- **Kind**: `interface`
- **Signature**: `interface DebugDrawShapes { line; aabb; sphere; frustum; arrow; axes }`

| Member | Required | Type |
|---|---|---|
| `line` | yes | `(a: Vec3, b: Vec3, color: ColorLike) => void` |
| `aabb` | yes | `(min: Vec3, max: Vec3, color: ColorLike) => void` |
| `sphere` | yes | `(center: Vec3, radius: number, color: ColorLike, segments?: number) => void` |
| `frustum` | yes | `(viewProj: Mat4, color: ColorLike) => void` |
| `arrow` | yes | `(start: Vec3, end: Vec3, color: ColorLike, tipLength?: number) => void` |
| `axes` | yes | `(worldMat: Mat4, length: number) => void` |

### DebugDrawSource

- **Kind**: `class`
- **Signature**: `class DebugDrawSource { hasPending(), take(), discard(), destroy(), canDraw(), pushVertex(), ensureCapacity(), stage() }`

### DebugDrawSourceOptions

- **Kind**: `interface`
- **Signature**: `interface DebugDrawSourceOptions { initialVertexCapacity?; maxVertexCapacity? }`

| Member | Required | Type |
|---|---|---|
| `initialVertexCapacity` | no | `number \| undefined` |
| `maxVertexCapacity` | no | `number \| undefined` |

### DebugOverlayBatch

- **Kind**: `interface`
- **Signature**: `interface DebugOverlayBatch { bytes; vertexCount; truncated }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |
| `vertexCount` | yes | `number` |
| `truncated` | yes | `boolean` |

### INITIAL_VERTEX_CAPACITY

- **Kind**: `const`
- **Signature**: `1024`

### MAX_VERTEX_CAPACITY

- **Kind**: `const`
- **Signature**: `1000000`

### VERTEX_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `16`
