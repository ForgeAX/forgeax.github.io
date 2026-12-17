# @forgeax/engine/math

> ForgeAX Engine 0.7.0 · Tier: `game` · 37 exports

Pure-function SoA-friendly Vec/Mat/Quat math utilities for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/math';
```

## Exports

### box2

- **Kind**: `const`
- **Signature**: `typeof import("./box2")`

### box3

- **Kind**: `const`
- **Signature**: `typeof import("./box3")`

### circle2

- **Kind**: `const`
- **Signature**: `typeof import("./circle2")`

### color

- **Kind**: `const`
- **Signature**: `typeof import("./color")`

### Color

- **Kind**: `type`
- **Signature**: `type Color = Float32Array & { readonly __color: void }`
- **Summary**: Linear-space RGBA color: Float32Array length 4 [r,g,b,a] ∈ [0,1], brand=__color (mutually exclusive with Vec4).

### ColorLike

- **Kind**: `type`
- **Signature**: `type ColorLike = ArrayLike<number>`
- **Summary**: Color readable input: ArrayLike<number> of length 4.

### curve3

- **Kind**: `const`
- **Signature**: `typeof import("./curve3")`

### easing

- **Kind**: `const`
- **Signature**: `typeof import("./easing")`

### euler

- **Kind**: `const`
- **Signature**: `typeof import("./euler")`

### Euler

- **Kind**: `interface`
- **Signature**: `interface Euler { x; y; z; order }`
- **Summary**: Euler angle interface: x/y/z radians + order rotation order.

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `z` | yes | `number` |
| `order` | yes | `EulerOrder` |

### EulerOrder

- **Kind**: `type`
- **Signature**: `type EulerOrder = 'XYZ' | 'YXZ' | 'ZXY' | 'ZYX' | 'YZX' | 'XZY'`
- **Summary**: Euler angle: enum of six intrinsic rotation orders (D-P19).

### frustum

- **Kind**: `const`
- **Signature**: `typeof import("./frustum")`

### halfFloat

- **Kind**: `const`
- **Signature**: `typeof import("./f32-to-f16-bytes")`

### mat3

- **Kind**: `const`
- **Signature**: `typeof import("./mat3")`

### Mat3

- **Kind**: `type`
- **Signature**: `type Mat3 = Float32Array & { readonly __mat3: void }`
- **Summary**: 3x3 matrix storage: Float32Array length 9 packed layout (D-P4); column-major (toGpuLayout hook reserved).

### Mat3Like

- **Kind**: `type`
- **Signature**: `type Mat3Like = ArrayLike<number>`
- **Summary**: Mat3 readable input: ArrayLike<number> of length 9.

### mat4

- **Kind**: `const`
- **Signature**: `typeof import("./mat4")`

### Mat4

- **Kind**: `type`
- **Signature**: `type Mat4 = Float32Array & { readonly __mat4: void }`
- **Summary**: 4x4 matrix storage: Float32Array length 16 column-major, brand=__mat4.

### Mat4Like

- **Kind**: `type`
- **Signature**: `type Mat4Like = ArrayLike<number>`
- **Summary**: Mat4 readable input: ArrayLike<number> of length 16.

### noise

- **Kind**: `const`
- **Signature**: `typeof import("./noise")`

### quat

- **Kind**: `const`
- **Signature**: `typeof import("./quat")`

### Quat

- **Kind**: `type`
- **Signature**: `type Quat = Float32Array & { readonly __quat: void }`
- **Summary**: Quaternion storage: Float32Array length 4 [x,y,z,w], brand=__quat (mutually exclusive with Vec4).

### QuatLike

- **Kind**: `type`
- **Signature**: `type QuatLike = ArrayLike<number>`
- **Summary**: Quat readable input: ArrayLike<number> of length 4.

### ray

- **Kind**: `const`
- **Signature**: `typeof import("./ray")`

### ray2

- **Kind**: `const`
- **Signature**: `typeof import("./ray2")`

### rng

- **Kind**: `const`
- **Signature**: `typeof import("./rng")`

### Rng

- **Kind**: `interface`
- **Signature**: `interface Rng { seed; next; int; range; pick; fork }`
- **Summary**: Deterministic stream; one instance per independent consumer.

| Member | Required | Type |
|---|---|---|
| `seed` | yes | `number` |
| `next` | yes | `() => number` |
| `int` | yes | `(min: number, max: number) => number` |
| `range` | yes | `(min: number, max: number) => number` |
| `pick` | yes | `(items: readonly T[]) => T \| undefined` |
| `fork` | yes | `(label: string) => Rng` |

### sphere

- **Kind**: `const`
- **Signature**: `typeof import("./sphere")`

### vec2

- **Kind**: `const`
- **Signature**: `typeof import("./vec2")`

### Vec2

- **Kind**: `type`
- **Signature**: `type Vec2 = Float32Array & { readonly __vec2: void }`
- **Summary**: 2D vector storage: Float32Array length 2, brand=__vec2.

### Vec2Like

- **Kind**: `type`
- **Signature**: `type Vec2Like = ArrayLike<number>`
- **Summary**: Vec2 readable input: ArrayLike<number> of length 2.

### vec3

- **Kind**: `const`
- **Signature**: `typeof import("./vec3")`

### Vec3

- **Kind**: `type`
- **Signature**: `type Vec3 = Float32Array & { readonly __vec3: void }`
- **Summary**: 3D vector storage: Float32Array length 3, brand=__vec3.

### Vec3Like

- **Kind**: `type`
- **Signature**: `type Vec3Like = ArrayLike<number>`
- **Summary**: Vec3 readable input: ArrayLike<number> of length 3.

### vec4

- **Kind**: `const`
- **Signature**: `typeof import("./vec4")`

### Vec4

- **Kind**: `type`
- **Signature**: `type Vec4 = Float32Array & { readonly __vec4: void }`
- **Summary**: 4D vector / homogeneous coordinate storage: Float32Array length 4, brand=__vec4.

### Vec4Like

- **Kind**: `type`
- **Signature**: `type Vec4Like = ArrayLike<number>`
- **Summary**: Vec4 readable input: ArrayLike<number> of length 4.
