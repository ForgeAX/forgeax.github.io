# @forgeax/engine/navigation/path

> ForgeAX Engine 0.7.1 · Tier: `game` · 18 exports

Bounded graph/grid and static NavMesh queries, local avoidance and ECS physical character following.

```ts
import { ... } from '@forgeax/engine/navigation/path';
```

## Exports

### advancePathDistance

- **Kind**: `function`
- **Signature**: `(distance: number, speed: number, delta: number, length: number, loop: boolean) => number`

### createPathSample

- **Kind**: `function`
- **Signature**: `() => { position: Vec3; rotation: quat.Quat; tangent: Vec3; normal: Vec3; right: Vec3; local: Vec3; matrix: mat3.Mat3; model: quat.Quat; roll: quat.Quat; }`

### DesiredPathPose

- **Kind**: `component`
- **Signature**: `Component<"DesiredPathPose", { readonly position: "array<f32, 3>"; readonly rotation: "array<f32, 4>"; readonly valid: "bool"; }>`
- **Summary**: World-space desired pose; a motor owns actual movement.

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
- **Signature**: `type PathError = { readonly expected: string; readonly hint: string; } & ( | { readonly code: 'path-invalid-input'; readonly detail: { readonly field: string } } | { readonly code: 'path-binding-inva…`

### PathErrorCode

- **Kind**: `type`
- **Signature**: `type PathErrorCode = PathError['code']`

### PathFollower

- **Kind**: `component`
- **Signature**: `Component<"PathFollower", { readonly path: "entity"; readonly distance: "f64"; readonly speed: "f64"; readonly paused: "bool"; readonly loop: "bool"; readonly followTangent: "bool"; readonly forwardA…`
- **Summary**: Distance and signed speed are world units and world units/second.

### PathFollowOrder

- **Kind**: `system`
- **Signature**: `SystemSet`
- **Summary**: Stable ordering contracts shared by this owner's system implementations.

### PathMotion

- **Kind**: `const`
- **Signature**: `{ readonly scene: 0; readonly desired: 1; }`

### PathParameterization

- **Kind**: `const`
- **Signature**: `{ readonly uniform: 0; readonly centripetal: 1; readonly chordal: 2; }`

### pathPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`
- **Summary**: One native lifetime per World.

### PathSample

- **Kind**: `type`
- **Signature**: `type PathSample = ReturnType<typeof createPathSample>`

### PreparedPath

- **Kind**: `class`
- **Signature**: `class PreparedPath { point(), tangent(), positionAtDistance(), parameterAtDistance(), sample() }`
- **Summary**: Derived, private buffers; all followers share the same immutable preparation.

### preparePath

- **Kind**: `function`
- **Signature**: `(definition: PathDefinition, instance?: Mat4) => Result<PreparedPath, PathError>`
