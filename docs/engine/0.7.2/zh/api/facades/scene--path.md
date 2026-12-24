# @forgeax/engine/scene/path

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 15 个导出

Scene identity, hierarchy, and world transform propagation.

```ts
import { ... } from '@forgeax/engine/scene/path';
```

## 导出符号

### advancePathDistance

- **类型**: `function`
- **签名**: `(distance: number, speed: number, delta: number, length: number, loop: boolean) => number`

### createPathSample

- **类型**: `function`
- **签名**: `() => { position: Vec3; rotation: quat.Quat; tangent: Vec3; normal: Vec3; right: Vec3; local: Vec3; matrix: mat3.Mat3; model: quat.Quat; roll: quat.Quat; }`

### invalidPath

- **类型**: `function`
- **签名**: `(field: string, expected: string) => PathError`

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
- **签名**: `type PathError = { readonly code: 'path-invalid-input'; readonly detail: { readonly field: string }; readonly expected: string; readonly hint: string; }`

### PathErrorCode

- **类型**: `type`
- **签名**: `type PathErrorCode = PathError['code']`

### PathParameterization

- **类型**: `const`
- **签名**: `{ readonly uniform: 0; readonly centripetal: 1; readonly chordal: 2; }`

### PathSample

- **类型**: `type`
- **签名**: `type PathSample = ReturnType<typeof createPathSample>`

### PreparedPath

- **类型**: `class`
- **签名**: `class PreparedPath { point(), tangent(), positionAtDistance(), parameterAtDistance(), sample() }`
- **说明**: Derived, immutable arc-length and parallel-transport frame buffers for distance sampling.

### preparePath

- **类型**: `function`
- **签名**: `(definition: PathDefinition, instance?: Mat4) => Result<PreparedPath, PathError>`

### projectNormal

- **类型**: `function`
- **签名**: `(out: Vec3, normal: ArrayLike<number>, tangent: Vec3) => void`
