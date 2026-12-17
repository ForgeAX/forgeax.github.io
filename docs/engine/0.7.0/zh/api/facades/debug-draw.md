# @forgeax/engine/debug-draw

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 17 个导出

Immediate-mode debug-draw convenience layer on top of RHI — line / sphere / aabb / frustum shape API with per-frame CPU staging and single-PSO line-list rendering.

```ts
import { ... } from '@forgeax/engine/debug-draw';
```

## 导出符号

### createDebugDraw

- **类型**: `function`
- **签名**: `(opts: DebugDrawOptions) => Promise<Result<DebugDraw, DebugDrawError>>`
- **说明**: Create an immediate-mode debug-draw instance.

### createDebugDrawSource

- **类型**: `function`
- **签名**: `(options?: DebugDrawSourceOptions) => DebugDrawSource`

### CreateShaderModule

- **类型**: `type`
- **签名**: `type CreateShaderModule = ( device: RhiDevice, desc: { readonly label?: string | undefined; readonly code: string }, ) => Promise<Result<ShaderModule, RhiError>>`

### DEBUG_OVERLAY_SHADER

- **类型**: `const`
- **签名**: `Readonly<{ vertexWgsl: "\nstruct VertexInput { @location(0) position: vec3<f32>, @location(1) color: vec4<f32>, }\nstruct VertexOutput { @builtin(position) position: vec4<f32>, @location(0) color: ve…`

### DebugDraw

- **类型**: `class`
- **签名**: `class DebugDraw { hasWork(), growResources(), preflight(), flush(), encode(), pipelineFor(), destroy() }`
- **说明**: The low-path instance: {@link DebugDrawSource} staging plus its own GPU buffers, uploaded by `flush`/`encode`.

### DebugDrawError

- **类型**: `type`
- **签名**: `type DebugDrawError = { [C in DebugDrawErrorCode]: DebugDrawErrorVariant<C>; }[DebugDrawErrorCode]`

### DebugDrawErrorCode

- **类型**: `type`
- **签名**: `type DebugDrawErrorCode = keyof DebugDrawErrorDetailByCode`
- **说明**: Closed {@link DebugDrawErrorCode} union.

### DebugDrawErrorDetail

- **类型**: `type`
- **签名**: `type DebugDrawErrorDetail = DebugDrawErrorDetailByCode[DebugDrawErrorCode]`
- **说明**: Discriminated detail union for {@link DebugDrawError}, narrowed per `DebugDrawError.code`.

### DebugDrawOptions

- **类型**: `interface`
- **签名**: `interface DebugDrawOptions { device; queue; createShaderModule; format?; depthFormat?; initialVertexCapacity?; maxVertexCapacity?; depthMode? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `device` | 是 | `RhiDevice` |
| `queue` | 是 | `RhiQueue` |
| `createShaderModule` | 是 | `CreateShaderModule` |
| `format` | 否 | `TextureFormat \| undefined` |
| `depthFormat` | 否 | `TextureFormat \| undefined` |
| `initialVertexCapacity` | 否 | `number \| undefined` |
| `maxVertexCapacity` | 否 | `number \| undefined` |
| `depthMode` | 否 | `DepthMode \| undefined` |

### DebugDrawShapes

- **类型**: `interface`
- **签名**: `interface DebugDrawShapes { line; aabb; sphere; frustum; arrow; axes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `line` | 是 | `(a: Vec3, b: Vec3, color: ColorLike) => void` |
| `aabb` | 是 | `(min: Vec3, max: Vec3, color: ColorLike) => void` |
| `sphere` | 是 | `(center: Vec3, radius: number, color: ColorLike, segments?: number) => void` |
| `frustum` | 是 | `(viewProj: Mat4, color: ColorLike) => void` |
| `arrow` | 是 | `(start: Vec3, end: Vec3, color: ColorLike, tipLength?: number) => void` |
| `axes` | 是 | `(worldMat: Mat4, length: number) => void` |

### DebugDrawSource

- **类型**: `class`
- **签名**: `class DebugDrawSource { take(), discard(), destroy(), growResources(), canDraw(), pushVertex(), ensureCapacity(), stage() }`

### DebugDrawSourceOptions

- **类型**: `interface`
- **签名**: `interface DebugDrawSourceOptions { initialVertexCapacity?; maxVertexCapacity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `initialVertexCapacity` | 否 | `number \| undefined` |
| `maxVertexCapacity` | 否 | `number \| undefined` |

### DebugOverlayBatch

- **类型**: `interface`
- **签名**: `interface DebugOverlayBatch { bytes; vertexCount; truncated }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |
| `vertexCount` | 是 | `number` |
| `truncated` | 是 | `boolean` |

### DepthMode

- **类型**: `type`
- **签名**: `type DepthMode = 'always' | 'less-equal'`

### INITIAL_VERTEX_CAPACITY

- **类型**: `const`
- **签名**: `1024`

### MAX_VERTEX_CAPACITY

- **类型**: `const`
- **签名**: `1000000`

### VERTEX_STRIDE_BYTES

- **类型**: `const`
- **签名**: `16`
