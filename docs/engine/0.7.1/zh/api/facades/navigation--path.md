# @forgeax/engine/navigation/path

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 18 个导出

Bounded graph/grid and static NavMesh queries, local avoidance and ECS physical character following.

```ts
import { ... } from '@forgeax/engine/navigation/path';
```

## 导出符号

### advancePathDistance

- **类型**: `function`
- **签名**: `(distance: number, speed: number, delta: number, length: number, loop: boolean) => number`

### createPathSample

- **类型**: `function`
- **签名**: `() => { position: Vec3; rotation: quat.Quat; tangent: Vec3; normal: Vec3; right: Vec3; local: Vec3; matrix: mat3.Mat3; model: quat.Quat; roll: quat.Quat; }`

### DesiredPathPose

- **类型**: `component`
- **签名**: `Component<"DesiredPathPose", { readonly position: "array<f32, 3>"; readonly rotation: "array<f32, 4>"; readonly valid: "bool"; }>`
- **说明**: World-space desired pose; a motor owns actual movement.

### Path

- **类型**: `component`
- **签名**: `Component<"Path", { readonly points: "array<f32>"; readonly closed: "bool"; readonly parameterization: "enum"; readonly subdivisions: "u32"; readonly up: "array<f32, 3>"; }>`
- **说明**: Authored through an ordinary SceneAsset; points are local XYZ triples.

### PATH_MAX_POINTS

- **类型**: `const`
- **签名**: `4096`

### PATH_MAX_SUBDIVISIONS

- **类型**: `const`
- **签名**: `65536`

### PathAxis

- **类型**: `const`
- **签名**: `{ readonly positiveX: 0; readonly negativeX: 1; readonly positiveY: 2; readonly negativeY: 3; readonly positiveZ: 4; readonly negativeZ: 5; }`

### PathDefinition

- **类型**: `type`
- **签名**: `type PathDefinition = ShapeOf<SchemaOf<typeof Path>>`

### PathError

- **类型**: `type`
- **签名**: `type PathError = { readonly expected: string; readonly hint: string; } & ( | { readonly code: 'path-invalid-input'; readonly detail: { readonly field: string } } | { readonly code: 'path-binding-inva…`

### PathErrorCode

- **类型**: `type`
- **签名**: `type PathErrorCode = PathError['code']`

### PathFollower

- **类型**: `component`
- **签名**: `Component<"PathFollower", { readonly path: "entity"; readonly distance: "f64"; readonly speed: "f64"; readonly paused: "bool"; readonly loop: "bool"; readonly followTangent: "bool"; readonly forwardA…`
- **说明**: Distance and signed speed are world units and world units/second.

### PathFollowOrder

- **类型**: `system`
- **签名**: `SystemSet`
- **说明**: Stable ordering contracts shared by this owner's system implementations.

### PathMotion

- **类型**: `const`
- **签名**: `{ readonly scene: 0; readonly desired: 1; }`

### PathParameterization

- **类型**: `const`
- **签名**: `{ readonly uniform: 0; readonly centripetal: 1; readonly chordal: 2; }`

### pathPlugin

- **类型**: `function`
- **签名**: `() => Plugin`
- **说明**: One native lifetime per World.

### PathSample

- **类型**: `type`
- **签名**: `type PathSample = ReturnType<typeof createPathSample>`

### PreparedPath

- **类型**: `class`
- **签名**: `class PreparedPath { point(), tangent(), positionAtDistance(), parameterAtDistance(), sample() }`
- **说明**: Derived, private buffers; all followers share the same immutable preparation.

### preparePath

- **类型**: `function`
- **签名**: `(definition: PathDefinition, instance?: Mat4) => Result<PreparedPath, PathError>`
