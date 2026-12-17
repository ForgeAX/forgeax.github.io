# @forgeax/engine/skinning

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 16 个导出

Optional skin and joint binding domain.

```ts
import { ... } from '@forgeax/engine/skinning';
```

## 导出符号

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
- **签名**: `Component<"Skin", { readonly skeleton: "asset<skeleton>"; readonly joints: "array<entity>"; readonly affinePoint: "bool"; }>`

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

### SkinInstancesCoexistForbiddenError

- **类型**: `class`
- **签名**: `class SkinInstancesCoexistForbiddenError`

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
