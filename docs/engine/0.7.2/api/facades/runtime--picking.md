# @forgeax/engine/runtime/picking

> ForgeAX Engine 0.7.2 · Tier: `game` · 30 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/picking';
```

## Exports

### computeDisplayScreenRay

- **Kind**: `function`
- **Signature**: `(displayX: number, displayY: number, mapping: SubmittedDisplayMapping | undefined, viewportWidth: number, viewportHeight: number) => ScreenRay | undefined`
- **Summary**: Build a world ray from the physical pixel currently visible on screen.

### DisplayPoint

- **Kind**: `interface`
- **Signature**: `interface DisplayPoint { x; y }`
- **Summary**: 2D pixel coordinate in display or scene space.

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |

### displayToScenePixel

- **Kind**: `function`
- **Signature**: `(out: DisplayPoint, mapping: SubmittedDisplayMapping | undefined, displayX: number, displayY: number) => boolean`
- **Summary**: Convert a displayed output pixel to the matching unwarped scene pixel.

### freezeSubmittedDisplayMapping

- **Kind**: `function`
- **Signature**: `(mapping: SubmittedDisplayMapping) => SubmittedDisplayMapping`
- **Summary**: Return an immutable shallow copy (with cloned camera matrices) of a submitted mapping.

### MOUSE_POINTER_ID

- **Kind**: `const`
- **Signature**: `-1`
- **Summary**: The mouse has no contact id of its own; its record always carries this one.

### pick

- **Kind**: `function`
- **Signature**: `(world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number) => PickHit | undefined`

### Pickable

- **Kind**: `component`
- **Signature**: `Component<"Pickable", {}>`
- **Summary**: Marks an entity as a pointer target.

### pickDisplay

- **Kind**: `function`
- **Signature**: `(world: World, displayX: number, displayY: number, mapping: SubmittedDisplayMapping | undefined, viewportWidth: number, viewportHeight: number) => PickHit | undefined`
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

### pickTriangle

- **Kind**: `function`
- **Signature**: `(world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number) => TrianglePickResult`

### pickTriangleDisplay

- **Kind**: `function`
- **Signature**: `(world: World, displayX: number, displayY: number, mapping: SubmittedDisplayMapping | undefined, viewportWidth: number, viewportHeight: number) => TrianglePickResult`
- **Summary**: Exact triangle pick through the camera and display mapping of a submitted frame.

### pickVertex

- **Kind**: `function`
- **Signature**: `{ (world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number): VertexHit | undefined; (world: World, cameraEntity: EntityHandle, screen…`
- **Summary**: Query the nearest vertex across all pickable mesh entities in the world.

### pickVertexDisplay

- **Kind**: `function`
- **Signature**: `(world: World, displayX: number, displayY: number, mapping: SubmittedDisplayMapping | undefined, viewportWidth: number, viewportHeight: number, options?: DisplayVertexPickOptions) => VertexHit | Vert…`
- **Summary**: Pick vertices using displayed-pixel radius and ordering under the same mapping.

### pickVertexOnEntity

- **Kind**: `function`
- **Signature**: `{ (world: World, cameraEntity: EntityHandle, screenX: number, screenY: number, viewportWidth: number, viewportHeight: number, entity: EntityHandle): VertexHit | undefined; (world: World, cameraEntity…`
- **Summary**: Query the nearest vertex on a single entity.

### pickVertexOnEntityDisplay

- **Kind**: `function`
- **Signature**: `(world: World, displayX: number, displayY: number, mapping: SubmittedDisplayMapping | undefined, viewportWidth: number, viewportHeight: number, entity: EntityHandle, options?: DisplayVertexPickOption…`
- **Summary**: Pick vertices on one entity using displayed-pixel radius and ordering.

### PointerSurfaceSize

- **Kind**: `type`
- **Signature**: `type PointerSurfaceSize = () => { readonly width: number; readonly height: number }`
- **Summary**: Current input-coordinate extent of the presentation surface, in canvas pixels.

### PointerTarget

- **Kind**: `interface`
- **Signature**: `interface PointerTarget { pointerId; pointerType; x; y; entity; point; distance; held, … (+5) }`
- **Summary**: One pointer's relation to the pickable entities of the World.

| Member | Required | Type |
|---|---|---|
| `pointerId` | yes | `number` |
| `pointerType` | yes | `PointerType` |
| `x` | yes | `number` |
| `y` | yes | `number` |
| `entity` | yes | `EntityHandle \| undefined` |
| `point` | yes | `Float32Array` |
| `distance` | yes | `number` |
| `held` | yes | `EntityHandle \| undefined` |
| `entered` | yes | `EntityHandle \| undefined` |
| `left` | yes | `EntityHandle \| undefined` |
| `pressed` | yes | `EntityHandle \| undefined` |
| `released` | yes | `EntityHandle \| undefined` |
| `clicked` | yes | `EntityHandle \| undefined` |

### PointerTargets

- **Kind**: `resource`
- **Signature**: `Resource<PointerTargetsFrame>`
- **Summary**: Written once per `Update` by the pointer-target system, after input is scanned.

### PointerTargetSet

- **Kind**: `system`
- **Signature**: `SystemSet`
- **Summary**: Order a reader `after` this set to see the current frame's pointer targets.

### PointerTargetsFrame

- **Kind**: `interface`
- **Signature**: `interface PointerTargetsFrame { pointers }`
- **Summary**: Every pointer that currently has a position: the mouse first, then active contacts.

| Member | Required | Type |
|---|---|---|
| `pointers` | yes | `readonly PointerTarget[]` |

### pointerTargetsPlugin

- **Kind**: `function`
- **Signature**: `(readSize: PointerSurfaceSize) => Plugin`
- **Summary**: Publish `PointerTargets` for one World.

### SubmittedDisplayCameraFrame

- **Kind**: `interface`
- **Signature**: `interface SubmittedDisplayCameraFrame { projection; far; viewMatrix; projectionMatrix }`
- **Summary**: Frozen camera frame captured with a submitted render frame.

| Member | Required | Type |
|---|---|---|
| `projection` | yes | `'perspective' \| 'orthographic'` |
| `far` | yes | `number` |
| `viewMatrix` | yes | `readonly number[] \| Float32Array` |
| `projectionMatrix` | yes | `readonly number[] \| Float32Array` |

### SubmittedDisplayMapping

- **Kind**: `interface`
- **Signature**: `interface SubmittedDisplayMapping { width; height; camera?; mapDisplayToScene?; mapSceneToDisplay? }`
- **Summary**: Generic display-to-scene coordinate mapping for an accepted submitted frame (D11).

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `camera` | no | `SubmittedDisplayCameraFrame \| undefined` |
| `mapDisplayToScene` | no | `\| ((out: DisplayPoint, displayX: number, displayY: number) => boolean) \| undefined` |
| `mapSceneToDisplay` | no | `\| ((out: DisplayPoint, sceneX: number, sceneY: number) => boolean) \| undefined` |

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
