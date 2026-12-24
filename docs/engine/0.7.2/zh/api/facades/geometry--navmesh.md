# @forgeax/engine/geometry/navmesh

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 10 个导出

Procedural mesh geometry factories + vertex attribute layout SSOT for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/geometry/navmesh';
```

## 导出符号

### createNavigationMesh

- **类型**: `function`
- **签名**: `(input: NavigationMeshAsset) => Result<NavigationMesh, NavigationError>`

### MAX_POLYGONS

- **类型**: `const`
- **签名**: `131072`

### NavigationError

- **类型**: `type`
- **签名**: `type NavigationError = | NavigationFailure< 'navigation-projection-miss', { readonly position: readonly [number, number, number]; readonly maxDistance: number; } > | NavigationFailure< 'navigation-pr…`

### NavigationErrorCode

- **类型**: `type`
- **签名**: `type NavigationErrorCode = NavigationError['code']`

### NavigationMesh

- **类型**: `class`
- **签名**: `class NavigationMesh { project(), ground(), #project(), findPath() }`
- **说明**: Immutable, realm-local query workspace; no compiler, steering, or World writes.

### navigationMeshContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<NavigationMeshAsset, "navigation-mesh">`

### NavigationMeshPath

- **类型**: `interface`
- **签名**: `interface NavigationMeshPath { points; polygons; visited; sourceDigest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `Float32Array` |
| `polygons` | 是 | `readonly number[]` |
| `visited` | 是 | `number` |
| `sourceDigest` | 是 | `string` |

### NavigationPoint

- **类型**: `type`
- **签名**: `type NavigationPoint = readonly [number, number, number]`

### NavigationProjection

- **类型**: `interface`
- **签名**: `interface NavigationProjection { polygon; point; distance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `polygon` | 是 | `number` |
| `point` | 是 | `NavigationPoint` |
| `distance` | 是 | `number` |

### validateNavigationMesh

- **类型**: `function`
- **签名**: `(input: NavigationMeshAsset) => Result<NavigationMeshAsset, NavigationError>`
- **说明**: Validate bounded POD topology without copying source data or constructing a query/BVH.
