# @forgeax/engine/geometry/skinning

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 22 个导出

Procedural mesh geometry factories + vertex attribute layout SSOT for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/geometry/skinning';
```

## 导出符号

### compactJointRows

- **类型**: `function`
- **签名**: `<T extends Float32Array | Float64Array>(rows: T, stride: number, kept: Uint16Array) => T`
- **说明**: The kept joints' rows of a per-joint table with `stride` values per joint.

### compactSkinJoints

- **类型**: `function`
- **签名**: `(jointCount: number, meshes: readonly SkinInfluences[]) => SkinJointCompaction | undefined`
- **说明**: Joints with non-zero weight in any influence, in their original order.

### encodeDualQuaternionPalette

- **类型**: `function`
- **签名**: `(palette: Float32Array, jointCount: number) => number`
- **说明**: Rewrites the first `jointCount` linear-blend slots of `palette` as dual-quaternion slots.

### fitShadowCapsules

- **类型**: `function`
- **签名**: `(meshes: readonly (Pick<MeshAsset, "attributes"> | Pick<MeshAsset, "vertices" | "attributes" | "attributeStorage">)[], jointCount: number, options?: FitShadowCapsulesOptions) => ShadowCapsuleSet | un…`
- **说明**: Fit directional shadow capsules to skinned meshes in bind space.

### FitShadowCapsulesOptions

- **类型**: `interface`
- **签名**: `interface FitShadowCapsulesOptions { maxCapsules? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxCapsules` | 否 | `number` |

### JointCountMismatchError

- **类型**: `class`
- **签名**: `class JointCountMismatchError`

### JointEntityDanglingError

- **类型**: `class`
- **签名**: `class JointEntityDanglingError`

### remapSkinJoints

- **类型**: `function`
- **签名**: `(joints: Uint16Array, weights: ArrayLike<number>, remap: Int32Array) => Uint16Array`
- **说明**: Joint indices rewritten through `remap`.

### resolveSkinJoints

- **类型**: `function`
- **签名**: `(jointPaths: readonly string[], names: ReadonlyMap<string, EntityHandle>, skinEntity: EntityHandle) => { ok: true; value: Uint32Array; } | { ok: false; error: SkinError; }`

### skeletonContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<SkeletonAsset, "skeleton">`

### SkeletonResolveFailedError

- **类型**: `class`
- **签名**: `class SkeletonResolveFailedError`

### Skin

- **类型**: `component`
- **签名**: `Component<"Skin", { readonly skeleton: "asset<skeleton>"; readonly joints: "array<entity>"; readonly affinePoint: "bool"; readonly dualQuaternion: "bool"; }>`

### SkinAssetUnresolvedError

- **类型**: `class`
- **签名**: `class SkinAssetUnresolvedError`

### skinContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<SkinAsset, "skin">`

### SkinError

- **类型**: `type`
- **签名**: `type SkinError = | SkinAssetUnresolvedError | SkinJointPathUnresolvedError | SkinInstancesCoexistForbiddenError | SkeletonResolveFailedError | JointCountMismatchError | JointEntityDanglingError`

### SkinErrorCode

- **类型**: `type`
- **签名**: `type SkinErrorCode = SkinError['code']`

### SkinInfluences

- **类型**: `interface`
- **签名**: `interface SkinInfluences { joints; weights }`
- **说明**: Per-vertex influences of one mesh bound to the skin: 4 joints and weights per vertex.

| 成员 | 必填 | 类型 |
|---|---|---|
| `joints` | 是 | `ArrayLike<number>` |
| `weights` | 是 | `ArrayLike<number>` |

### SkinInstancesCoexistForbiddenError

- **类型**: `class`
- **签名**: `class SkinInstancesCoexistForbiddenError`

### SkinJointCompaction

- **类型**: `interface`
- **签名**: `interface SkinJointCompaction { kept; remap }`
- **说明**: Kept joints and the old-to-new index map of a compacted skin.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kept` | 是 | `Uint16Array` |
| `remap` | 是 | `Int32Array` |

### SkinJointPathUnresolvedError

- **类型**: `class`
- **签名**: `class SkinJointPathUnresolvedError`

### skinningPlugin

- **类型**: `function`
- **签名**: `() => Plugin`
- **说明**: Install skeletal binding components in a World that consumes skinned scenes.

### skinVertexPosition

- **类型**: `function`
- **签名**: `(out: Float64Array, positions: Float32Array, indices: Uint16Array, weights: Float32Array, palette: Float32Array, vertex: number, meshWorld?: ArrayLike<number>) => boolean`
