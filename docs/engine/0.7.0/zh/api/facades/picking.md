# @forgeax/engine/picking

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 22 个导出

Screen-to-entity + vertex-level + tile-cell picking free functions for forgeax-engine (Tier 2.2 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/picking';
```

## 导出符号

### computeDisplayScreenRay

- **类型**: `function`
- **签名**: `(displayX: number, displayY: number, mapping: BarrelDistortionMapping | undefined, viewportWidth: number, viewportHeight: number) => ScreenRay | undefined`
- **说明**: Build a world ray from the physical pixel currently visible on screen.

### displayToScenePixel

- **类型**: `function`
- **签名**: `(out: DisplayPoint, mapping: BarrelDistortionMapping | undefined, displayX: number, displayY: number) => boolean`
- **说明**: Convert a displayed output pixel to the matching unwarped scene pixel.

### DisplayVertexPickOptions

- **类型**: `interface`
- **签名**: `interface DisplayVertexPickOptions { limit?; radius? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `limit` | 否 | `number` |
| `radius` | 否 | `number` |

### pick

- **类型**: `function`
- **签名**: `(world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number) => PickHit | undefined`

### pickDisplay

- **类型**: `function`
- **签名**: `(world: World, displayX: number, displayY: number, mapping: BarrelDistortionMapping | undefined, viewportWidth: number, viewportHeight: number) => PickHit | undefined`
- **说明**: Explicit display-space entity pick; legacy `pick` remains unwarped.

### PickError

- **类型**: `class`
- **签名**: `class PickError`

### PickErrorCode

- **类型**: `type`
- **签名**: `type PickErrorCode = PickError['code']`

### PickHit

- **类型**: `interface`
- **签名**: `interface PickHit { entity; point; distance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `EntityHandle` |
| `point` | 是 | `Vec3Like` |
| `distance` | 是 | `number` |

### pickTile

- **类型**: `function`
- **签名**: `(world: World, tilemapEntity: EntityHandle, worldX: number, worldY: number) => Result<PickTileHit | null, PickTileError>`

### PickTileError

- **类型**: `type`
- **签名**: `type PickTileError = | { readonly code: 'tilemap-not-found'; readonly tilemapEntity: EntityHandle } | { readonly code: 'tilemap-component-missing'; readonly tilemapEntity: EntityHandle }`

### PickTileHit

- **类型**: `interface`
- **签名**: `interface PickTileHit { tilemapEntity; cellX; cellY; tileId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tilemapEntity` | 是 | `EntityHandle` |
| `cellX` | 是 | `number` |
| `cellY` | 是 | `number` |
| `tileId` | 是 | `number` |

### pickTriangle

- **类型**: `function`
- **签名**: `(world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number) => TrianglePickResult`

### pickTriangleDisplay

- **类型**: `function`
- **签名**: `(world: World, displayX: number, displayY: number, mapping: BarrelDistortionMapping | undefined, viewportWidth: number, viewportHeight: number) => TrianglePickResult`
- **说明**: Exact triangle pick through the camera and distortion mapping of a submitted frame.

### pickVertex

- **类型**: `function`
- **签名**: `{ (world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number): VertexHit | undefined; (world: World, cameraEntity: EntityHandle, screen…`
- **说明**: Query the nearest vertex across all pickable mesh entities in the world.

### pickVertexDisplay

- **类型**: `function`
- **签名**: `(world: World, displayX: number, displayY: number, mapping: BarrelDistortionMapping | undefined, viewportWidth: number, viewportHeight: number, options?: DisplayVertexPickOptions) => VertexHit | Vert…`
- **说明**: Pick vertices using displayed-pixel radius and ordering under the same mapping.

### pickVertexOnEntity

- **类型**: `function`
- **签名**: `{ (world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number, entity: EntityHandle): VertexHit | undefined; (world: World, cameraEntity…`
- **说明**: Query the nearest vertex on a single entity.

### pickVertexOnEntityDisplay

- **类型**: `function`
- **签名**: `(world: World, displayX: number, displayY: number, mapping: BarrelDistortionMapping | undefined, viewportWidth: number, viewportHeight: number, entity: EntityHandle, options?: DisplayVertexPickOption…`
- **说明**: Pick vertices on one entity using displayed-pixel radius and ordering.

### TriangleHit

- **类型**: `interface`
- **签名**: `interface TriangleHit { entity; triangleIndex; submeshIndex; point; distance; barycentric; assetHandle?; instanceIndex?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `EntityHandle` |
| `triangleIndex` | 是 | `number` |
| `submeshIndex` | 是 | `number` |
| `point` | 是 | `Vec3Like` |
| `distance` | 是 | `number` |
| `barycentric` | 是 | `readonly [number, number, number]` |
| `assetHandle` | 否 | `AssetHandle<'mesh'>` |
| `instanceIndex` | 否 | `number` |
| `precision` | 是 | `'triangle'` |

### TrianglePickResult

- **类型**: `type`
- **签名**: `type TrianglePickResult = | { readonly status: 'hit'; readonly hit: TriangleHit } | { readonly status: 'miss'; readonly precision: 'triangle' } | { readonly status: 'unavailable'; readonly precision:…`

### TrianglePickUnavailableReason

- **类型**: `type`
- **签名**: `type TrianglePickUnavailableReason = | PoseUnavailableReason | 'instance-transforms-unavailable'`

### VertexHit

- **类型**: `interface`
- **签名**: `interface VertexHit { entity; vertexIndex; worldPos; screenDist; worldDist; deformed }`
- **说明**: A current-pose vertex on a ray-intersected triangle, sorted in screen space.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `EntityHandle` |
| `vertexIndex` | 是 | `number` |
| `worldPos` | 是 | `Vec3Like` |
| `screenDist` | 是 | `number` |
| `worldDist` | 是 | `number` |
| `deformed` | 是 | `boolean` |

### viewportToWorld

- **类型**: `function`
- **签名**: `(world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number) => ray.Ray | undefined`
- **说明**: Unproject a viewport pixel into a world-space ray.
