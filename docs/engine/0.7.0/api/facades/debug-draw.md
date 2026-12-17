# @forgeax/engine/debug-draw

> ForgeAX Engine 0.7.0 · Tier: `game` · 17 exports

Immediate-mode debug-draw convenience layer on top of RHI — line / sphere / aabb / frustum shape API with per-frame CPU staging and single-PSO line-list rendering.

```ts
import { ... } from '@forgeax/engine/debug-draw';
```

## Exports

### createDebugDraw

- **Kind**: `function`
- **Signature**: `(opts: DebugDrawOptions) => Promise<Result<DebugDraw, DebugDrawError>>`
- **Summary**: Create an immediate-mode debug-draw instance.

### createDebugDrawSource

- **Kind**: `function`
- **Signature**: `(options?: DebugDrawSourceOptions) => DebugDrawSource`

### CreateShaderModule

- **Kind**: `type`
- **Signature**: `type CreateShaderModule = ( device: RhiDevice, desc: { readonly label?: string | undefined; readonly code: string }, ) => Promise<Result<ShaderModule, RhiError>>`

### DEBUG_OVERLAY_SHADER

- **Kind**: `const`
- **Signature**: `Readonly<{ vertexWgsl: "\nstruct VertexInput { @location(0) position: vec3<f32>, @location(1) color: vec4<f32>, }\nstruct VertexOutput { @builtin(position) position: vec4<f32>, @location(0) color: ve…`

### DebugDraw

- **Kind**: `class`
- **Signature**: `class DebugDraw { hasWork(), growResources(), preflight(), flush(), encode(), pipelineFor(), destroy() }`
- **Summary**: The low-path instance: {@link DebugDrawSource} staging plus its own GPU buffers, uploaded by `flush`/`encode`.

### DebugDrawError

- **Kind**: `type`
- **Signature**: `type DebugDrawError = { [C in DebugDrawErrorCode]: DebugDrawErrorVariant<C>; }[DebugDrawErrorCode]`

### DebugDrawErrorCode

- **Kind**: `type`
- **Signature**: `type DebugDrawErrorCode = keyof DebugDrawErrorDetailByCode`
- **Summary**: Closed {@link DebugDrawErrorCode} union.

### DebugDrawErrorDetail

- **Kind**: `type`
- **Signature**: `type DebugDrawErrorDetail = DebugDrawErrorDetailByCode[DebugDrawErrorCode]`
- **Summary**: Discriminated detail union for {@link DebugDrawError}, narrowed per `DebugDrawError.code`.

### DebugDrawOptions

- **Kind**: `interface`
- **Signature**: `interface DebugDrawOptions { device; queue; createShaderModule; format?; depthFormat?; initialVertexCapacity?; maxVertexCapacity?; depthMode? }`

| Member | Required | Type |
|---|---|---|
| `device` | yes | `RhiDevice` |
| `queue` | yes | `RhiQueue` |
| `createShaderModule` | yes | `CreateShaderModule` |
| `format` | no | `TextureFormat \| undefined` |
| `depthFormat` | no | `TextureFormat \| undefined` |
| `initialVertexCapacity` | no | `number \| undefined` |
| `maxVertexCapacity` | no | `number \| undefined` |
| `depthMode` | no | `DepthMode \| undefined` |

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
- **Signature**: `class DebugDrawSource { take(), discard(), destroy(), growResources(), canDraw(), pushVertex(), ensureCapacity(), stage() }`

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

### DepthMode

- **Kind**: `type`
- **Signature**: `type DepthMode = 'always' | 'less-equal'`

### INITIAL_VERTEX_CAPACITY

- **Kind**: `const`
- **Signature**: `1024`

### MAX_VERTEX_CAPACITY

- **Kind**: `const`
- **Signature**: `1000000`

### VERTEX_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `16`
