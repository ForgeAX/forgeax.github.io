# @forgeax/engine/math

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 37 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/math';
```

## 导出符号

### box2

- **类型**: `const`
- **签名**: `typeof import("./box2")`

### box3

- **类型**: `const`
- **签名**: `typeof import("./box3")`

### circle2

- **类型**: `const`
- **签名**: `typeof import("./circle2")`

### color

- **类型**: `const`
- **签名**: `typeof import("./color")`

### Color

- **类型**: `type`
- **签名**: `type Color = Float32Array & { readonly __color: void }`
- **说明**: Linear-space RGBA color: Float32Array length 4 [r,g,b,a] ∈ [0,1], brand=__color (mutually exclusive with Vec4).

### ColorLike

- **类型**: `type`
- **签名**: `type ColorLike = ArrayLike<number>`
- **说明**: Color readable input: ArrayLike<number> of length 4.

### curve3

- **类型**: `const`
- **签名**: `typeof import("./curve3")`

### easing

- **类型**: `const`
- **签名**: `typeof import("./easing")`

### euler

- **类型**: `const`
- **签名**: `typeof import("./euler")`

### Euler

- **类型**: `interface`
- **签名**: `interface Euler { x; y; z; order }`
- **说明**: Euler angle interface: x/y/z radians + order rotation order.

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `z` | 是 | `number` |
| `order` | 是 | `EulerOrder` |

### EulerOrder

- **类型**: `type`
- **签名**: `type EulerOrder = 'XYZ' | 'YXZ' | 'ZXY' | 'ZYX' | 'YZX' | 'XZY'`
- **说明**: Euler angle: enum of six intrinsic rotation orders (D-P19).

### frustum

- **类型**: `const`
- **签名**: `typeof import("./frustum")`

### halfFloat

- **类型**: `const`
- **签名**: `typeof import("./f32-to-f16-bytes")`

### mat3

- **类型**: `const`
- **签名**: `typeof import("./mat3")`

### Mat3

- **类型**: `type`
- **签名**: `type Mat3 = Float32Array & { readonly __mat3: void }`
- **说明**: 3x3 matrix storage: Float32Array length 9 packed layout (D-P4); column-major (toGpuLayout hook reserved).

### Mat3Like

- **类型**: `type`
- **签名**: `type Mat3Like = ArrayLike<number>`
- **说明**: Mat3 readable input: ArrayLike<number> of length 9.

### mat4

- **类型**: `const`
- **签名**: `typeof import("./mat4")`

### Mat4

- **类型**: `type`
- **签名**: `type Mat4 = Float32Array & { readonly __mat4: void }`
- **说明**: 4x4 matrix storage: Float32Array length 16 column-major, brand=__mat4.

### Mat4Like

- **类型**: `type`
- **签名**: `type Mat4Like = ArrayLike<number>`
- **说明**: Mat4 readable input: ArrayLike<number> of length 16.

### noise

- **类型**: `const`
- **签名**: `typeof import("./noise")`

### quat

- **类型**: `const`
- **签名**: `typeof import("./quat")`

### Quat

- **类型**: `type`
- **签名**: `type Quat = Float32Array & { readonly __quat: void }`
- **说明**: Quaternion storage: Float32Array length 4 [x,y,z,w], brand=__quat (mutually exclusive with Vec4).

### QuatLike

- **类型**: `type`
- **签名**: `type QuatLike = ArrayLike<number>`
- **说明**: Quat readable input: ArrayLike<number> of length 4.

### ray

- **类型**: `const`
- **签名**: `typeof import("./ray")`

### ray2

- **类型**: `const`
- **签名**: `typeof import("./ray2")`

### rng

- **类型**: `const`
- **签名**: `typeof import("./rng")`

### Rng

- **类型**: `interface`
- **签名**: `interface Rng { seed; next; int; range; pick; fork }`
- **说明**: Deterministic stream; one instance per independent consumer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `seed` | 是 | `number` |
| `next` | 是 | `() => number` |
| `int` | 是 | `(min: number, max: number) => number` |
| `range` | 是 | `(min: number, max: number) => number` |
| `pick` | 是 | `(items: readonly T[]) => T \| undefined` |
| `fork` | 是 | `(label: string) => Rng` |

### sphere

- **类型**: `const`
- **签名**: `typeof import("./sphere")`

### vec2

- **类型**: `const`
- **签名**: `typeof import("./vec2")`

### Vec2

- **类型**: `type`
- **签名**: `type Vec2 = Float32Array & { readonly __vec2: void }`
- **说明**: 2D vector storage: Float32Array length 2, brand=__vec2.

### Vec2Like

- **类型**: `type`
- **签名**: `type Vec2Like = ArrayLike<number>`
- **说明**: Vec2 readable input: ArrayLike<number> of length 2.

### vec3

- **类型**: `const`
- **签名**: `typeof import("./vec3")`

### Vec3

- **类型**: `type`
- **签名**: `type Vec3 = Float32Array & { readonly __vec3: void }`
- **说明**: 3D vector storage: Float32Array length 3, brand=__vec3.

### Vec3Like

- **类型**: `type`
- **签名**: `type Vec3Like = ArrayLike<number>`
- **说明**: Vec3 readable input: ArrayLike<number> of length 3.

### vec4

- **类型**: `const`
- **签名**: `typeof import("./vec4")`

### Vec4

- **类型**: `type`
- **签名**: `type Vec4 = Float32Array & { readonly __vec4: void }`
- **说明**: 4D vector / homogeneous coordinate storage: Float32Array length 4, brand=__vec4.

### Vec4Like

- **类型**: `type`
- **签名**: `type Vec4Like = ArrayLike<number>`
- **说明**: Vec4 readable input: ArrayLike<number> of length 4.
