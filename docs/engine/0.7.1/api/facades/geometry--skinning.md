# @forgeax/engine/geometry/skinning

> ForgeAX Engine 0.7.1 · Tier: `game` · 22 exports

Procedural mesh geometry factories + vertex attribute layout SSOT for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/geometry/skinning';
```

## Exports

### compactJointRows

- **Kind**: `function`
- **Signature**: `<T extends Float32Array | Float64Array>(rows: T, stride: number, kept: Uint16Array) => T`
- **Summary**: The kept joints' rows of a per-joint table with `stride` values per joint.

### compactSkinJoints

- **Kind**: `function`
- **Signature**: `(jointCount: number, meshes: readonly SkinInfluences[]) => SkinJointCompaction | undefined`
- **Summary**: Joints with non-zero weight in any influence, in their original order.

### encodeDualQuaternionPalette

- **Kind**: `function`
- **Signature**: `(palette: Float32Array, jointCount: number) => number`
- **Summary**: Rewrites the first `jointCount` linear-blend slots of `palette` as dual-quaternion slots.

### fitShadowCapsules

- **Kind**: `function`
- **Signature**: `(meshes: readonly (Pick<MeshAsset, "attributes"> | Pick<MeshAsset, "vertices" | "attributes" | "attributeStorage">)[], jointCount: number, options?: FitShadowCapsulesOptions) => ShadowCapsuleSet | un…`
- **Summary**: Fit directional shadow capsules to skinned meshes in bind space.

### FitShadowCapsulesOptions

- **Kind**: `interface`
- **Signature**: `interface FitShadowCapsulesOptions { maxCapsules? }`

| Member | Required | Type |
|---|---|---|
| `maxCapsules` | no | `number` |

### JointCountMismatchError

- **Kind**: `class`
- **Signature**: `class JointCountMismatchError`

### JointEntityDanglingError

- **Kind**: `class`
- **Signature**: `class JointEntityDanglingError`

### remapSkinJoints

- **Kind**: `function`
- **Signature**: `(joints: Uint16Array, weights: ArrayLike<number>, remap: Int32Array) => Uint16Array`
- **Summary**: Joint indices rewritten through `remap`.

### resolveSkinJoints

- **Kind**: `function`
- **Signature**: `(jointPaths: readonly string[], names: ReadonlyMap<string, EntityHandle>, skinEntity: EntityHandle) => { ok: true; value: Uint32Array; } | { ok: false; error: SkinError; }`

### skeletonContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<SkeletonAsset, "skeleton">`

### SkeletonResolveFailedError

- **Kind**: `class`
- **Signature**: `class SkeletonResolveFailedError`

### Skin

- **Kind**: `component`
- **Signature**: `Component<"Skin", { readonly skeleton: "asset<skeleton>"; readonly joints: "array<entity>"; readonly affinePoint: "bool"; readonly dualQuaternion: "bool"; }>`

### SkinAssetUnresolvedError

- **Kind**: `class`
- **Signature**: `class SkinAssetUnresolvedError`

### skinContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<SkinAsset, "skin">`

### SkinError

- **Kind**: `type`
- **Signature**: `type SkinError = | SkinAssetUnresolvedError | SkinJointPathUnresolvedError | SkinInstancesCoexistForbiddenError | SkeletonResolveFailedError | JointCountMismatchError | JointEntityDanglingError`

### SkinErrorCode

- **Kind**: `type`
- **Signature**: `type SkinErrorCode = SkinError['code']`

### SkinInfluences

- **Kind**: `interface`
- **Signature**: `interface SkinInfluences { joints; weights }`
- **Summary**: Per-vertex influences of one mesh bound to the skin: 4 joints and weights per vertex.

| Member | Required | Type |
|---|---|---|
| `joints` | yes | `ArrayLike<number>` |
| `weights` | yes | `ArrayLike<number>` |

### SkinInstancesCoexistForbiddenError

- **Kind**: `class`
- **Signature**: `class SkinInstancesCoexistForbiddenError`

### SkinJointCompaction

- **Kind**: `interface`
- **Signature**: `interface SkinJointCompaction { kept; remap }`
- **Summary**: Kept joints and the old-to-new index map of a compacted skin.

| Member | Required | Type |
|---|---|---|
| `kept` | yes | `Uint16Array` |
| `remap` | yes | `Int32Array` |

### SkinJointPathUnresolvedError

- **Kind**: `class`
- **Signature**: `class SkinJointPathUnresolvedError`

### skinningPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`
- **Summary**: Install skeletal binding components in a World that consumes skinned scenes.

### skinVertexPosition

- **Kind**: `function`
- **Signature**: `(out: Float64Array, positions: Float32Array, indices: Uint16Array, weights: Float32Array, palette: Float32Array, vertex: number, meshWorld?: ArrayLike<number>) => boolean`
