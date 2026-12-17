# @forgeax/engine/navigation

> ForgeAX Engine 0.7.1 · Tier: `game` · 30 exports

Bounded graph/grid and static NavMesh queries, local avoidance and ECS physical character following.

```ts
import { ... } from '@forgeax/engine/navigation';
```

## Exports

### AvoidanceAgent

- **Kind**: `interface`
- **Signature**: `interface AvoidanceAgent { id; x; y; z; radius; height; vx; vz, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |
| `x` | yes | `number` |
| `y` | yes | `number` |
| `z` | yes | `number` |
| `radius` | yes | `number` |
| `height` | yes | `number` |
| `vx` | yes | `number` |
| `vz` | yes | `number` |
| `desiredX` | yes | `number` |
| `desiredZ` | yes | `number` |
| `maxSpeed` | yes | `number` |

### AvoidanceOptions

- **Kind**: `interface`
- **Signature**: `interface AvoidanceOptions { neighborDistance; maxNeighbors; horizon; maxCandidates }`

| Member | Required | Type |
|---|---|---|
| `neighborDistance` | yes | `number` |
| `maxNeighbors` | yes | `number` |
| `horizon` | yes | `number` |
| `maxCandidates` | yes | `number` |

### AvoidanceVelocity

- **Kind**: `interface`
- **Signature**: `interface AvoidanceVelocity { id; x; z; neighbors; saturated }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |
| `x` | yes | `number` |
| `z` | yes | `number` |
| `neighbors` | yes | `number` |
| `saturated` | yes | `boolean` |

### createNavigationGraph

- **Kind**: `function`
- **Signature**: `(source: NavigationGraphSource) => Result<NavigationGraph, NavigationError>`

### createNavigationGrid

- **Kind**: `function`
- **Signature**: `(source: NavigationGridSource) => Result<NavigationGraph, NavigationError>`

### createNavigationMesh

- **Kind**: `function`
- **Signature**: `(input: NavigationMeshAsset) => Result<NavigationMesh, NavigationError>`

### NAVIGATION_MAX_EDGES

- **Kind**: `const`
- **Signature**: `number`

### NAVIGATION_MAX_NODES

- **Kind**: `const`
- **Signature**: `1048576`
- **Summary**: Allocation bound for graph construction and reusable query workspace.

### NavigationAgent

- **Kind**: `component`
- **Signature**: `Component<"NavigationAgent", { readonly path: "array<f32>"; readonly waypoint: "u32"; readonly speed: "f32"; readonly status: "enum"; }>`
- **Summary**: Path points and Transform.pos share the entity's local coordinate space.

### NavigationAgentStatus

- **Kind**: `const`
- **Signature**: `{ readonly idle: 0; readonly following: 1; readonly arrived: 2; readonly blocked: 3; }`

### NavigationCharacter

- **Kind**: `component`
- **Signature**: `Component<"NavigationCharacter", { readonly surfaceVersion: "string"; readonly arrivalDistance: "f32"; readonly stuckSeconds: "f32"; readonly stalledFor: "f32"; readonly bestDistance: "f32"; readonly…`

### navigationCharacterPlugin

- **Kind**: `function`
- **Signature**: `(mesh: AssetHandle<"navigation-mesh">, options?: AvoidanceOptions) => Plugin`
- **Summary**: Physics owns position; this companion owns only bounded steering and displacement feedback.

### NavigationEdge

- **Kind**: `interface`
- **Signature**: `interface NavigationEdge { from; to; cost? }`

| Member | Required | Type |
|---|---|---|
| `from` | yes | `number` |
| `to` | yes | `number` |
| `cost` | no | `number` |

### NavigationError

- **Kind**: `type`
- **Signature**: `type NavigationError = | NavigationFailure< 'navigation-projection-miss', { readonly position: readonly [number, number, number]; readonly maxDistance: number; } > | NavigationFailure< 'navigation-pr…`

### NavigationErrorCode

- **Kind**: `type`
- **Signature**: `type NavigationErrorCode = NavigationError['code']`

### navigationFollowSystem

- **Kind**: `system`
- **Signature**: `System<readonly [{ readonly write: readonly [Component<"NavigationAgent", { readonly path: "array<f32>"; readonly waypoint: "u32"; readonly speed: "f32"; readonly status: "enum"; }>, Component<"Trans…`
- **Summary**: Kinematic integration, not collision or avoidance.

### NavigationGraph

- **Kind**: `class`
- **Signature**: `class NavigationGraph { create(), findPath(), #unreachable(), #heuristic(), #less(), #swap(), #up(), #push() }`

### NavigationGraphSource

- **Kind**: `interface`
- **Signature**: `interface NavigationGraphSource { positions; edges; blocked? }`

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `ArrayLike<number>` |
| `edges` | yes | `readonly NavigationEdge[]` |
| `blocked` | no | `ArrayLike<number>` |

### NavigationGridSource

- **Kind**: `interface`
- **Signature**: `interface NavigationGridSource { width; height; cellSize?; origin?; plane?; blocked?; weights?; diagonal? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `cellSize` | no | `number` |
| `origin` | no | `readonly [number, number, number]` |
| `plane` | no | `'xy' \| 'xz'` |
| `blocked` | no | `ArrayLike<number>` |
| `weights` | no | `ArrayLike<number>` |
| `diagonal` | no | `boolean` |

### NavigationMesh

- **Kind**: `class`
- **Signature**: `class NavigationMesh { project(), ground(), #project(), findPath() }`
- **Summary**: Immutable, realm-local query workspace; no compiler or native handles.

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

### NavigationPath

- **Kind**: `interface`
- **Signature**: `interface NavigationPath { nodes; points; cost; visited }`

| Member | Required | Type |
|---|---|---|
| `nodes` | yes | `readonly number[]` |
| `points` | yes | `Float32Array` |
| `cost` | yes | `number` |
| `visited` | yes | `number` |

### navigationPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`
- **Summary**: Native Cordis lifetime; no graph registry or parallel agent state.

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

### setNavigationMesh

- **Kind**: `function`
- **Signature**: `(world: World, mesh: AssetHandle<"navigation-mesh">) => Result<void, NavigationError | AssetError>`
- **Summary**: Replace one World's active surface.

### setNavigationPath

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, points: ArrayLike<number>) => Result<void, NavigationError | EcsError>`
- **Summary**: Validate the complete route once and atomically restart following.

### setNavigationTarget

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, target: NavigationPoint, options: { readonly maxProjection: number; readonly maxVisited?: number; }) => Result<void, NavigationError | EcsError | AssetError>`
- **Summary**: Synchronous query/assignment: no late callback can revive an old entity or route.

### solveNavigationAvoidance

- **Kind**: `function`
- **Signature**: `(input: readonly AvoidanceAgent[], options: AvoidanceOptions, acceptVelocity?: (agent: AvoidanceAgent, x: number, z: number) => boolean) => Result<readonly AvoidanceVelocity[], NavigationError>`
- **Summary**: Spatial hash and bounded velocity-obstacle sampling.
