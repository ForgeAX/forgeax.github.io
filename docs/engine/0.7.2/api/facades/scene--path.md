# @forgeax/engine/scene/path

> ForgeAX Engine 0.7.2 · Tier: `game` · 15 exports

Scene identity, hierarchy, and world transform propagation.

```ts
import { ... } from '@forgeax/engine/scene/path';
```

## Exports

### advancePathDistance

- **Kind**: `function`
- **Signature**: `(distance: number, speed: number, delta: number, length: number, loop: boolean) => number`

### createPathSample

- **Kind**: `function`
- **Signature**: `() => { position: Vec3; rotation: quat.Quat; tangent: Vec3; normal: Vec3; right: Vec3; local: Vec3; matrix: mat3.Mat3; model: quat.Quat; roll: quat.Quat; }`

### invalidPath

- **Kind**: `function`
- **Signature**: `(field: string, expected: string) => PathError`

### Path

- **Kind**: `component`
- **Signature**: `Component<"Path", { readonly points: "array<f32>"; readonly closed: "bool"; readonly parameterization: "enum"; readonly subdivisions: "u32"; readonly up: "array<f32, 3>"; }>`
- **Summary**: Authored through an ordinary SceneAsset; points are local XYZ triples.

### PATH_MAX_POINTS

- **Kind**: `const`
- **Signature**: `4096`

### PATH_MAX_SUBDIVISIONS

- **Kind**: `const`
- **Signature**: `65536`

### PathAxis

- **Kind**: `const`
- **Signature**: `{ readonly positiveX: 0; readonly negativeX: 1; readonly positiveY: 2; readonly negativeY: 3; readonly positiveZ: 4; readonly negativeZ: 5; }`

### PathDefinition

- **Kind**: `type`
- **Signature**: `type PathDefinition = ShapeOf<SchemaOf<typeof Path>>`

### PathError

- **Kind**: `type`
- **Signature**: `type PathError = { readonly code: 'path-invalid-input'; readonly detail: { readonly field: string }; readonly expected: string; readonly hint: string; }`

### PathErrorCode

- **Kind**: `type`
- **Signature**: `type PathErrorCode = PathError['code']`

### PathParameterization

- **Kind**: `const`
- **Signature**: `{ readonly uniform: 0; readonly centripetal: 1; readonly chordal: 2; }`

### PathSample

- **Kind**: `type`
- **Signature**: `type PathSample = ReturnType<typeof createPathSample>`

### PreparedPath

- **Kind**: `class`
- **Signature**: `class PreparedPath { point(), tangent(), positionAtDistance(), parameterAtDistance(), sample() }`
- **Summary**: Derived, immutable arc-length and parallel-transport frame buffers for distance sampling.

### preparePath

- **Kind**: `function`
- **Signature**: `(definition: PathDefinition, instance?: Mat4) => Result<PreparedPath, PathError>`

### projectNormal

- **Kind**: `function`
- **Signature**: `(out: Vec3, normal: ArrayLike<number>, tangent: Vec3) => void`
