# @forgeax/engine/runtime/picking

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 29 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/picking';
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

### MOUSE_POINTER_ID

- **类型**: `const`
- **签名**: `-1`
- **说明**: The mouse has no contact id of its own; its record always carries this one.

### pick

- **类型**: `function`
- **签名**: `(world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number) => PickHit | undefined`

### Pickable

- **类型**: `component`
- **签名**: `Component<"Pickable", {}>`
- **说明**: Marks an entity as a pointer target.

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

### PointerSurfaceSize

- **类型**: `type`
- **签名**: `type PointerSurfaceSize = () => { readonly width: number; readonly height: number }`
- **说明**: Current input-coordinate extent of the presentation surface, in canvas pixels.

### PointerTarget

- **类型**: `interface`
- **签名**: `interface PointerTarget { pointerId; pointerType; x; y; entity; point; distance; held, … (+5) }`
- **说明**: One pointer's relation to the pickable entities of the World.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pointerId` | 是 | `number` |
| `pointerType` | 是 | `PointerType` |
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `entity` | 是 | `EntityHandle \| undefined` |
| `point` | 是 | `Float32Array` |
| `distance` | 是 | `number` |
| `held` | 是 | `EntityHandle \| undefined` |
| `entered` | 是 | `EntityHandle \| undefined` |
| `left` | 是 | `EntityHandle \| undefined` |
| `pressed` | 是 | `EntityHandle \| undefined` |
| `released` | 是 | `EntityHandle \| undefined` |
| `clicked` | 是 | `EntityHandle \| undefined` |

### PointerTargets

- **类型**: `resource`
- **签名**: `Resource<PointerTargetsFrame>`
- **说明**: Written once per `Update` by the pointer-target system, after input is scanned.

### PointerTargetSet

- **类型**: `system`
- **签名**: `SystemSet`
- **说明**: Order a reader `after` this set to see the current frame's pointer targets.

### PointerTargetsFrame

- **类型**: `interface`
- **签名**: `interface PointerTargetsFrame { pointers }`
- **说明**: Every pointer that currently has a position: the mouse first, then active contacts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pointers` | 是 | `readonly PointerTarget[]` |

### pointerTargetsPlugin

- **类型**: `function`
- **签名**: `(readSize: PointerSurfaceSize) => Plugin`
- **说明**: Publish `PointerTargets` for one World.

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
