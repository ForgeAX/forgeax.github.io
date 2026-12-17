# @forgeax/engine/navigation

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 30 个导出

Bounded graph/grid and static NavMesh queries, local avoidance and ECS physical character following.

```ts
import { ... } from '@forgeax/engine/navigation';
```

## 导出符号

### AvoidanceAgent

- **类型**: `interface`
- **签名**: `interface AvoidanceAgent { id; x; y; z; radius; height; vx; vz, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `z` | 是 | `number` |
| `radius` | 是 | `number` |
| `height` | 是 | `number` |
| `vx` | 是 | `number` |
| `vz` | 是 | `number` |
| `desiredX` | 是 | `number` |
| `desiredZ` | 是 | `number` |
| `maxSpeed` | 是 | `number` |

### AvoidanceOptions

- **类型**: `interface`
- **签名**: `interface AvoidanceOptions { neighborDistance; maxNeighbors; horizon; maxCandidates }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `neighborDistance` | 是 | `number` |
| `maxNeighbors` | 是 | `number` |
| `horizon` | 是 | `number` |
| `maxCandidates` | 是 | `number` |

### AvoidanceVelocity

- **类型**: `interface`
- **签名**: `interface AvoidanceVelocity { id; x; z; neighbors; saturated }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |
| `x` | 是 | `number` |
| `z` | 是 | `number` |
| `neighbors` | 是 | `number` |
| `saturated` | 是 | `boolean` |

### createNavigationGraph

- **类型**: `function`
- **签名**: `(source: NavigationGraphSource) => Result<NavigationGraph, NavigationError>`

### createNavigationGrid

- **类型**: `function`
- **签名**: `(source: NavigationGridSource) => Result<NavigationGraph, NavigationError>`

### createNavigationMesh

- **类型**: `function`
- **签名**: `(input: NavigationMeshAsset) => Result<NavigationMesh, NavigationError>`

### NAVIGATION_MAX_EDGES

- **类型**: `const`
- **签名**: `number`

### NAVIGATION_MAX_NODES

- **类型**: `const`
- **签名**: `1048576`
- **说明**: Allocation bound for graph construction and reusable query workspace.

### NavigationAgent

- **类型**: `component`
- **签名**: `Component<"NavigationAgent", { readonly path: "array<f32>"; readonly waypoint: "u32"; readonly speed: "f32"; readonly status: "enum"; }>`
- **说明**: Path points and Transform.pos share the entity's local coordinate space.

### NavigationAgentStatus

- **类型**: `const`
- **签名**: `{ readonly idle: 0; readonly following: 1; readonly arrived: 2; readonly blocked: 3; }`

### NavigationCharacter

- **类型**: `component`
- **签名**: `Component<"NavigationCharacter", { readonly surfaceVersion: "string"; readonly arrivalDistance: "f32"; readonly stuckSeconds: "f32"; readonly stalledFor: "f32"; readonly bestDistance: "f32"; readonly…`

### navigationCharacterPlugin

- **类型**: `function`
- **签名**: `(mesh: AssetHandle<"navigation-mesh">, options?: AvoidanceOptions) => Plugin`
- **说明**: Physics owns position; this companion owns only bounded steering and displacement feedback.

### NavigationEdge

- **类型**: `interface`
- **签名**: `interface NavigationEdge { from; to; cost? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `from` | 是 | `number` |
| `to` | 是 | `number` |
| `cost` | 否 | `number` |

### NavigationError

- **类型**: `type`
- **签名**: `type NavigationError = | NavigationFailure< 'navigation-projection-miss', { readonly position: readonly [number, number, number]; readonly maxDistance: number; } > | NavigationFailure< 'navigation-pr…`

### NavigationErrorCode

- **类型**: `type`
- **签名**: `type NavigationErrorCode = NavigationError['code']`

### navigationFollowSystem

- **类型**: `system`
- **签名**: `System<readonly [{ readonly write: readonly [Component<"NavigationAgent", { readonly path: "array<f32>"; readonly waypoint: "u32"; readonly speed: "f32"; readonly status: "enum"; }>, Component<"Trans…`
- **说明**: Kinematic integration, not collision or avoidance.

### NavigationGraph

- **类型**: `class`
- **签名**: `class NavigationGraph { create(), findPath(), #unreachable(), #heuristic(), #less(), #swap(), #up(), #push() }`

### NavigationGraphSource

- **类型**: `interface`
- **签名**: `interface NavigationGraphSource { positions; edges; blocked? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `ArrayLike<number>` |
| `edges` | 是 | `readonly NavigationEdge[]` |
| `blocked` | 否 | `ArrayLike<number>` |

### NavigationGridSource

- **类型**: `interface`
- **签名**: `interface NavigationGridSource { width; height; cellSize?; origin?; plane?; blocked?; weights?; diagonal? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `cellSize` | 否 | `number` |
| `origin` | 否 | `readonly [number, number, number]` |
| `plane` | 否 | `'xy' \| 'xz'` |
| `blocked` | 否 | `ArrayLike<number>` |
| `weights` | 否 | `ArrayLike<number>` |
| `diagonal` | 否 | `boolean` |

### NavigationMesh

- **类型**: `class`
- **签名**: `class NavigationMesh { project(), ground(), #project(), findPath() }`
- **说明**: Immutable, realm-local query workspace; no compiler or native handles.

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

### NavigationPath

- **类型**: `interface`
- **签名**: `interface NavigationPath { nodes; points; cost; visited }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nodes` | 是 | `readonly number[]` |
| `points` | 是 | `Float32Array` |
| `cost` | 是 | `number` |
| `visited` | 是 | `number` |

### navigationPlugin

- **类型**: `function`
- **签名**: `() => Plugin`
- **说明**: Native Cordis lifetime; no graph registry or parallel agent state.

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

### setNavigationMesh

- **类型**: `function`
- **签名**: `(world: World, mesh: AssetHandle<"navigation-mesh">) => Result<void, NavigationError | AssetError>`
- **说明**: Replace one World's active surface.

### setNavigationPath

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, points: ArrayLike<number>) => Result<void, NavigationError | EcsError>`
- **说明**: Validate the complete route once and atomically restart following.

### setNavigationTarget

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, target: NavigationPoint, options: { readonly maxProjection: number; readonly maxVisited?: number; }) => Result<void, NavigationError | EcsError | AssetError>`
- **说明**: Synchronous query/assignment: no late callback can revive an old entity or route.

### solveNavigationAvoidance

- **类型**: `function`
- **签名**: `(input: readonly AvoidanceAgent[], options: AvoidanceOptions, acceptVelocity?: (agent: AvoidanceAgent, x: number, z: number) => boolean) => Result<readonly AvoidanceVelocity[], NavigationError>`
- **说明**: Spatial hash and bounded velocity-obstacle sampling.
