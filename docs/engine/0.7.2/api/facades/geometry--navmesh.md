# @forgeax/engine/geometry/navmesh

> ForgeAX Engine 0.7.2 · Tier: `game` · 10 exports

Procedural mesh geometry factories + vertex attribute layout SSOT for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/geometry/navmesh';
```

## Exports

### createNavigationMesh

- **Kind**: `function`
- **Signature**: `(input: NavigationMeshAsset) => Result<NavigationMesh, NavigationError>`

### MAX_POLYGONS

- **Kind**: `const`
- **Signature**: `131072`

### NavigationError

- **Kind**: `type`
- **Signature**: `type NavigationError = | NavigationFailure< 'navigation-projection-miss', { readonly position: readonly [number, number, number]; readonly maxDistance: number; } > | NavigationFailure< 'navigation-pr…`

### NavigationErrorCode

- **Kind**: `type`
- **Signature**: `type NavigationErrorCode = NavigationError['code']`

### NavigationMesh

- **Kind**: `class`
- **Signature**: `class NavigationMesh { project(), ground(), #project(), findPath() }`
- **Summary**: Immutable, realm-local query workspace; no compiler, steering, or World writes.

### navigationMeshContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<NavigationMeshAsset, "navigation-mesh">`

### NavigationMeshPath

- **Kind**: `interface`
- **Signature**: `interface NavigationMeshPath { points; polygons; visited; sourceDigest }`

| Member | Required | Type |
|---|---|---|
| `points` | yes | `Float32Array` |
| `polygons` | yes | `readonly number[]` |
| `visited` | yes | `number` |
| `sourceDigest` | yes | `string` |

### NavigationPoint

- **Kind**: `type`
- **Signature**: `type NavigationPoint = readonly [number, number, number]`

### NavigationProjection

- **Kind**: `interface`
- **Signature**: `interface NavigationProjection { polygon; point; distance }`

| Member | Required | Type |
|---|---|---|
| `polygon` | yes | `number` |
| `point` | yes | `NavigationPoint` |
| `distance` | yes | `number` |

### validateNavigationMesh

- **Kind**: `function`
- **Signature**: `(input: NavigationMeshAsset) => Result<NavigationMeshAsset, NavigationError>`
- **Summary**: Validate bounded POD topology without copying source data or constructing a query/BVH.
