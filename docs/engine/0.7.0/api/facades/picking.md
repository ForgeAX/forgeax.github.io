# @forgeax/engine/picking

> ForgeAX Engine 0.7.0 · Tier: `game` · 22 exports

Screen-to-entity + vertex-level + tile-cell picking free functions for forgeax-engine (Tier 2.2 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/picking';
```

## Exports

### computeDisplayScreenRay

- **Kind**: `function`
- **Signature**: `(displayX: number, displayY: number, mapping: BarrelDistortionMapping | undefined, viewportWidth: number, viewportHeight: number) => ScreenRay | undefined`
- **Summary**: Build a world ray from the physical pixel currently visible on screen.

### displayToScenePixel

- **Kind**: `function`
- **Signature**: `(out: DisplayPoint, mapping: BarrelDistortionMapping | undefined, displayX: number, displayY: number) => boolean`
- **Summary**: Convert a displayed output pixel to the matching unwarped scene pixel.

### DisplayVertexPickOptions

- **Kind**: `interface`
- **Signature**: `interface DisplayVertexPickOptions { limit?; radius? }`

| Member | Required | Type |
|---|---|---|
| `limit` | no | `number` |
| `radius` | no | `number` |

### pick

- **Kind**: `function`
- **Signature**: `(world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number) => PickHit | undefined`

### pickDisplay

- **Kind**: `function`
- **Signature**: `(world: World, displayX: number, displayY: number, mapping: BarrelDistortionMapping | undefined, viewportWidth: number, viewportHeight: number) => PickHit | undefined`
- **Summary**: Explicit display-space entity pick; legacy `pick` remains unwarped.

### PickError

- **Kind**: `class`
- **Signature**: `class PickError`

### PickErrorCode

- **Kind**: `type`
- **Signature**: `type PickErrorCode = PickError['code']`

### PickHit

- **Kind**: `interface`
- **Signature**: `interface PickHit { entity; point; distance }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `EntityHandle` |
| `point` | yes | `Vec3Like` |
| `distance` | yes | `number` |

### pickTile

- **Kind**: `function`
- **Signature**: `(world: World, tilemapEntity: EntityHandle, worldX: number, worldY: number) => Result<PickTileHit | null, PickTileError>`

### PickTileError

- **Kind**: `type`
- **Signature**: `type PickTileError = | { readonly code: 'tilemap-not-found'; readonly tilemapEntity: EntityHandle } | { readonly code: 'tilemap-component-missing'; readonly tilemapEntity: EntityHandle }`

### PickTileHit

- **Kind**: `interface`
- **Signature**: `interface PickTileHit { tilemapEntity; cellX; cellY; tileId }`

| Member | Required | Type |
|---|---|---|
| `tilemapEntity` | yes | `EntityHandle` |
| `cellX` | yes | `number` |
| `cellY` | yes | `number` |
| `tileId` | yes | `number` |

### pickTriangle

- **Kind**: `function`
- **Signature**: `(world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number) => TrianglePickResult`

### pickTriangleDisplay

- **Kind**: `function`
- **Signature**: `(world: World, displayX: number, displayY: number, mapping: BarrelDistortionMapping | undefined, viewportWidth: number, viewportHeight: number) => TrianglePickResult`
- **Summary**: Exact triangle pick through the camera and distortion mapping of a submitted frame.

### pickVertex

- **Kind**: `function`
- **Signature**: `{ (world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number): VertexHit | undefined; (world: World, cameraEntity: EntityHandle, screen…`
- **Summary**: Query the nearest vertex across all pickable mesh entities in the world.

### pickVertexDisplay

- **Kind**: `function`
- **Signature**: `(world: World, displayX: number, displayY: number, mapping: BarrelDistortionMapping | undefined, viewportWidth: number, viewportHeight: number, options?: DisplayVertexPickOptions) => VertexHit | Vert…`
- **Summary**: Pick vertices using displayed-pixel radius and ordering under the same mapping.

### pickVertexOnEntity

- **Kind**: `function`
- **Signature**: `{ (world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number, entity: EntityHandle): VertexHit | undefined; (world: World, cameraEntity…`
- **Summary**: Query the nearest vertex on a single entity.

### pickVertexOnEntityDisplay

- **Kind**: `function`
- **Signature**: `(world: World, displayX: number, displayY: number, mapping: BarrelDistortionMapping | undefined, viewportWidth: number, viewportHeight: number, entity: EntityHandle, options?: DisplayVertexPickOption…`
- **Summary**: Pick vertices on one entity using displayed-pixel radius and ordering.

### TriangleHit

- **Kind**: `interface`
- **Signature**: `interface TriangleHit { entity; triangleIndex; submeshIndex; point; distance; barycentric; assetHandle?; instanceIndex?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `EntityHandle` |
| `triangleIndex` | yes | `number` |
| `submeshIndex` | yes | `number` |
| `point` | yes | `Vec3Like` |
| `distance` | yes | `number` |
| `barycentric` | yes | `readonly [number, number, number]` |
| `assetHandle` | no | `AssetHandle<'mesh'>` |
| `instanceIndex` | no | `number` |
| `precision` | yes | `'triangle'` |

### TrianglePickResult

- **Kind**: `type`
- **Signature**: `type TrianglePickResult = | { readonly status: 'hit'; readonly hit: TriangleHit } | { readonly status: 'miss'; readonly precision: 'triangle' } | { readonly status: 'unavailable'; readonly precision:…`

### TrianglePickUnavailableReason

- **Kind**: `type`
- **Signature**: `type TrianglePickUnavailableReason = | PoseUnavailableReason | 'instance-transforms-unavailable'`

### VertexHit

- **Kind**: `interface`
- **Signature**: `interface VertexHit { entity; vertexIndex; worldPos; screenDist; worldDist; deformed }`
- **Summary**: A current-pose vertex on a ray-intersected triangle, sorted in screen space.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `EntityHandle` |
| `vertexIndex` | yes | `number` |
| `worldPos` | yes | `Vec3Like` |
| `screenDist` | yes | `number` |
| `worldDist` | yes | `number` |
| `deformed` | yes | `boolean` |

### viewportToWorld

- **Kind**: `function`
- **Signature**: `(world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number) => ray.Ray | undefined`
- **Summary**: Unproject a viewport pixel into a world-space ray.
