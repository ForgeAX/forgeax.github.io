# @forgeax/engine/modeling/recipes

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 182 个导出

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/recipes';
```

## 导出符号

### addSupportLoops

- **类型**: `function`
- **签名**: `(m: Model, edges: EdgeSelector, options: SupportLoopOptions) => OpReport`
- **说明**: Cut parallel holding loops beside selected edges.

### arrayGeometry

- **类型**: `function`
- **签名**: `(m: Model, target: FaceSelector | Model | Uint8Array, options: ArrayOptions & { readonly label?: string; readonly tag?: string; }) => OpReport`
- **说明**: Linear, circular, or path array of selected faces, a peer Model, or an FXEM snapshot.

### ArrayOptions

- **类型**: `type`
- **签名**: `type ArrayOptions = | { readonly linear: { readonly count: number; readonly offset: Tuple3 } } | { readonly radial: { readonly count: number; readonly axis: Axis | Tuple3; readonly angle?: number; re…`
- **说明**: Copy placement.

### attachDrawing

- **类型**: `function`
- **签名**: `(m: Model, d: Drawing) => OpReport`
- **说明**: Attach a design drawing to the session diagnostics for view overlays and dimension checks.

### BaseView

- **类型**: `type`
- **签名**: `type BaseView = | { readonly id: string; readonly ortho: OrthoView } | { readonly id: string; readonly section: { readonly axis: 'x' | 'y' | 'z'; readonly at: number }; } | { readonly id: string; rea…`

### buildLowpoly

- **类型**: `function`
- **签名**: `(m: Model, faces: FaceSelector | undefined, options: LowpolyOptions) => OpReport`
- **说明**: Build a low-poly shell recipe from faces (default all).

### buildPipeNetwork

- **类型**: `function`
- **签名**: `(m: Model, options: PipeNetworkOptions) => OpReport`
- **说明**: Welded pipe network from a skeleton graph (`nodes`, `edges`, `radius`).

### captureModels

- **类型**: `function`
- **签名**: `<T>(body: () => T | Promise<T>, options?: CaptureOptions) => Promise<Result<{ readonly value: T; readonly sessions: readonly Model[]; readonly rigs: readonly Rig[]; }, ModelingError>>`
- **说明**: Run `body` (typically a Pack build) and return every modeling session and rig it created.

### CaptureOptions

- **类型**: `interface`
- **签名**: `interface CaptureOptions { steps? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `steps` | 否 | `boolean` |

### checkInvariants

- **类型**: `function`
- **签名**: `(enabled: boolean) => void`
- **说明**: Make every session run `debugValidate` after each successful operation and throw on a violation (a kernel bug, never an author error).

### coloredMesh

- **类型**: `function`
- **签名**: `(colored: ColoredTriangles) => Result<MeshAsset, ModelingError>`
- **说明**: Colored triangles as a MeshAsset (one `analysis` slot) for an unlit vertex-color material.

### ColoredTriangles

- **类型**: `interface`
- **签名**: `interface ColoredTriangles { positions; colors; triangles }`
- **说明**: Triangles with per-vertex RGBA, ready for an unlit vertex-color material.

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float32Array` |
| `colors` | 是 | `Float32Array` |
| `triangles` | 是 | `number` |

### compareLines

- **类型**: `function`
- **签名**: `(drawn: readonly Point2[], counterpart: readonly Point2[], options: { readonly reach: number; readonly inset?: number; }) => { readonly max: number; readonly back: number; readonly coverage: number; }`
- **说明**: A drawn open line against its realised counterpart in the same view, over the span both share: the largest drawn-to-counterpart and counterpart-to-drawn distances inside each other's span (within `rea

### composeMatrices

- **类型**: `function`
- **签名**: `(...matrices: readonly AffineMatrix[]) => readonly [number, number, number, number, number, number, number, number, number, number, number, number]`
- **说明**: Compose affine matrices in application order (`composeMatrices(first, second)` applies `first`, then `second`).

### Contour

- **类型**: `interface`
- **签名**: `interface Contour { id; view }`
- **说明**: A curve item extruded or intersected by a session (`diagnostics().contours`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `view` | 是 | `OrthoView` |

### CORNER_CHANNEL_DIMENSIONS

- **类型**: `const`
- **签名**: `Readonly<Record<CornerChannelName, number>>`

### CREASE_INFINITE

- **类型**: `const`
- **签名**: `10`
- **说明**: Sharpness at or above this is infinite, as in OpenSubdiv.

### CREASE_STEPS

- **类型**: `const`
- **签名**: `4`
- **说明**: Half-sharp crease strength lives in the edge flag byte next to the intent bits: bit 0 is `EDGE_SHARP`, bit 1 the seam, bits 2..7 a level code `c`.

### CurveSpec

- **类型**: `type`
- **签名**: `type CurveSpec = | (ContourKind & { readonly points: readonly Point2[] }) | { readonly kind: 'arc'; readonly center: Point2; readonly radius: number; readonly from: number; readonly to: number; } | {…`
- **说明**: A 2D curve (open or closed): points as a polyline, an interpolating spline or a fit of dense samples, a circular arc (radians, counter-clockwise from `from` to `to`), or a planar NURBS curve (z = 0).

### customSelector

- **类型**: `function`
- **签名**: `<D extends Domain>(domain: D, description: string, evaluate: (mesh: EditMesh) => number[]) => Selector<D>`

### cutPanelLine

- **类型**: `function`
- **签名**: `(m: Model, path: EdgeSelector | { readonly faces: FaceSelector; readonly point: Tuple3; readonly normal: Tuple3; }, options: PanelLineOptions & { readonly label?: string; readonly tag?: string; reado…`
- **说明**: Cut a groove or seam channel along selected edges or a plane intersection.

### debugValidate

- **类型**: `function`
- **签名**: `(mesh: EditMesh, since?: Generations) => InvariantViolation[]`
- **说明**: Check the half-edge invariants of design 15 exhaustively: twin symmetry (`twin(h) = h ^ 1` joins the end of `h` to the start of `next(h)`), closed face loops of at least 3 distinct vertices with consi

### decodeSnapshot

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<EditMesh, ModelingError>`
- **说明**: Decode a snapshot by replaying its faces, then restoring attributes, flags and corner values.

### Delta

- **类型**: `interface`
- **签名**: `interface Delta { a; b; delta }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `number` |
| `b` | 是 | `number` |
| `delta` | 是 | `number` |

### DesignedSeamPair

- **类型**: `interface`
- **签名**: `interface DesignedSeamPair { id; parts; zone?; maxVisualGap?; limits?; exception?; clearance? }`
- **说明**: Designed boundary pair used by watertightness checks.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `parts` | 是 | `readonly [string, string]` |
| `zone` | 否 | `'A' \| 'B' \| 'C'` |
| `maxVisualGap` | 否 | `number` |
| `limits` | 否 | `{ readonly gap?: readonly [number, number]; readonly visualGap?: number }` |
| `exception` | 否 | `{ readonly limits: { readonly gap?: readonly [number, number]; readonly visualGap?: number }; reado…` |
| `clearance` | 否 | `{ readonly min: number }` |

### DetailView

- **类型**: `interface`
- **签名**: `interface DetailView { id; of; detail }`
- **说明**: An enlarged window of another view: `box` is [minU, minV, maxU, maxV] in the parent's coordinates (meters) and `scale` the sheet millimeters per meter the detail is drawn at (1:2 is 500).

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `of` | 是 | `string` |
| `detail` | 是 | `{ readonly box: readonly [number, number, number, number]; readonly scale: number; readonly label?:…` |

### DiffElement

- **类型**: `interface`
- **签名**: `interface DiffElement { face; centroid; label?; role? }`
- **说明**: A face of one side, located by its canonical (compacted) id.

| 成员 | 必填 | 类型 |
|---|---|---|
| `face` | 是 | `number` |
| `centroid` | 是 | `Tuple3` |
| `label` | 否 | `string` |
| `role` | 否 | `string` |

### diffMeshes

- **类型**: `function`
- **签名**: `(sideA: Side, sideB: Side, options?: DiffOptions) => Result<MeshDiff, ModelingError>`
- **说明**: Structured difference between two mesh states (sessions, checkpoints or FXEM snapshots; design 11.2 `model.diff`): counts, closedness, volume, area and bounds deltas, per-provenance face matching (unc

### DiffOptions

- **类型**: `interface`
- **签名**: `interface DiffOptions { tolerance?; limit?; work? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `limit` | 否 | `number` |
| `work` | 否 | `number` |

### Drawing

- **类型**: `interface`
- **签名**: `interface Drawing { name; sources?; views; items }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `sources` | 否 | `readonly DrawingSource[]` |
| `views` | 是 | `readonly DrawingView[]` |
| `items` | 是 | `readonly DrawingItem[]` |

### DRAWING_ROLES

- **类型**: `const`
- **签名**: `readonly DrawingRole[]`

### drawingBaseView

- **类型**: `function`
- **签名**: `(view: DrawingView, views: readonly DrawingView[]) => BaseView`
- **说明**: The view whose plane `view` shows: itself, or a detail's parent.

### DrawingCheck

- **类型**: `type`
- **签名**: `type DrawingCheck = 'section' | 'silhouette' | 'feature' | 'dimension' | 'material'`
- **说明**: 3D against the session's design drawings (`validate({ drawing })`): drawn sections against the state cut at their station, closed silhouettes against the state's projection (IoU), feature curves again

### DrawingCheckOptions

- **类型**: `interface`
- **签名**: `interface DrawingCheckOptions { reach?; coverage?; minIoU? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reach` | 否 | `number` |
| `coverage` | 否 | `number` |
| `minIoU` | 否 | `number` |

### drawingCurve3

- **类型**: `function`
- **签名**: `(d: ResolvedDrawing, link: string, options?: DrawingCurve3Options) => Result<NurbsCurve, ModelingError>`
- **说明**: The space curve of a link drawn in two ortho views that share one world axis (side and plan share z, front and side y, front and plan x): each view's curve is read along the shared axis, the third coo

### DrawingCurve3Options

- **类型**: `interface`
- **签名**: `interface DrawingCurve3Options { tolerance?; controlPoints? }`
- **说明**: Options of `drawingCurve3`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `controlPoints` | 否 | `number` |

### DrawingFinding

- **类型**: `interface`
- **签名**: `interface DrawingFinding { check; drawing; item; view; tolerance?; max?; back?; outside?, … (+6) }`
- **说明**: One failed drawing check, in the `detail` of a `drawing` validation warning.

| 成员 | 必填 | 类型 |
|---|---|---|
| `check` | 是 | `DrawingCheck` |
| `drawing` | 是 | `string` |
| `item` | 是 | `string` |
| `view` | 是 | `string` |
| `tolerance` | 否 | `number` |
| `max` | 否 | `number` |
| `back` | 否 | `number` |
| `outside` | 否 | `number` |
| `coverage` | 否 | `number` |
| `iou` | 否 | `number` |
| `measured` | 否 | `number` |
| `value` | 否 | `number` |
| `expected` | 否 | `string` |
| `found` | 否 | `string` |

### DrawingItem

- **类型**: `type`
- **签名**: `type DrawingItem = DrawnPoint | DrawnLine | DrawnDimension | DrawnNote | DrawnTable`

### DrawingRole

- **类型**: `type`
- **签名**: `type DrawingRole = | 'package' | 'silhouette' | 'visible' | 'hidden' | 'feature' | 'section' | 'break' | 'pivot' | 'linkage' | 'structure' | 'guide' | 'construction' | 'material'`
- **说明**: What an item is for; export layers and line types derive from it.

### DrawingSource

- **类型**: `interface`
- **签名**: `interface DrawingSource { title; url?; note? }`
- **说明**: Where a drawing fact comes from; drawings store links and notes, never images.

| 成员 | 必填 | 类型 |
|---|---|---|
| `title` | 是 | `string` |
| `url` | 否 | `string` |
| `note` | 否 | `string` |

### DrawingView

- **类型**: `type`
- **签名**: `type DrawingView = BaseView | DetailView | ExplodeView`

### drawingViewFrame

- **类型**: `function`
- **签名**: `(view: BaseView) => { readonly frame: ViewFrame; readonly depth: number; }`
- **说明**: The frame of a drawing view and the depth of its plane: section planes read like the matching ortho view and sit at their station along its toward axis, so `fromView(frame, p, depth)` is the world poi

### DrawnDimension

- **类型**: `interface`
- **签名**: `interface DrawnDimension { kind; measure; refs; value }`
- **说明**: A measured value.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'dimension'` |
| `measure` | 是 | `'distance' \| 'dx' \| 'dy' \| 'angle' \| 'radius'` |
| `refs` | 是 | `readonly string[]` |
| `value` | 是 | `number` |

### DrawnLine

- **类型**: `interface`
- **签名**: `interface DrawnLine { kind; curve; closed?; continuity?; inset? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'curve'` |
| `curve` | 是 | `CurveSpec` |
| `closed` | 否 | `boolean` |
| `continuity` | 否 | `'G0' \| 'G1' \| 'G2'` |
| `inset` | 否 | `number` |

### DrawnNote

- **类型**: `interface`
- **签名**: `interface DrawnNote { kind; refs; text; at?; balloon?; deviation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'note'` |
| `refs` | 是 | `readonly string[]` |
| `text` | 是 | `string` |
| `at` | 否 | `Point2` |
| `balloon` | 否 | `boolean` |
| `deviation` | 否 | `number` |

### DrawnPoint

- **类型**: `interface`
- **签名**: `interface DrawnPoint { kind; at; depth? }`
- **说明**: A hard point or pivot; `depth` (along the view's toward axis) makes it a 3D point.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'point'` |
| `at` | 是 | `Point2` |
| `depth` | 否 | `number` |

### DrawnTable

- **类型**: `interface`
- **签名**: `interface DrawnTable { kind; columns; rows }`
- **说明**: A table listed under its view like notes.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'table'` |
| `columns` | 是 | `readonly string[]` |
| `rows` | 是 | `readonly (readonly (string \| number)[])[]` |

### EDGE_KIND

- **类型**: `const`
- **签名**: `{ readonly boundary: 1; readonly seam: 2; readonly hard: 4; readonly crease: 8; readonly smooth: 16; }`
- **说明**: Bits of `edgeKinds`.

### EDGE_SEAM

- **类型**: `const`
- **签名**: `2`

### EDGE_SHARP

- **类型**: `const`
- **签名**: `1`
- **说明**: Edge intent flags.

### edgeKinds

- **类型**: `function`
- **签名**: `(mesh: EditMesh, normals: NormalMode) => Uint8Array`
- **说明**: The derived per-edge classification (`EDGE_KIND` bits, indexed by edge id) under the export normal mode, for inspection and tests: the export normal groups and the UV planners read its single-edge que

### edgeSharpness

- **类型**: `function`
- **签名**: `(mesh: EditMesh, e: number, fallback?: number) => number`
- **说明**: Crease strength of an edge: infinite on an open boundary, 0 when smooth.

### EditMesh

- **类型**: `class`
- **签名**: `class EditMesh { reserve(), isVertexAlive(), isFaceAlive(), isEdgeAlive(), addVertex(), removeVertex(), setPosition(), findHalf() }`
- **说明**: Editable manifold polygon mesh: paired half-edges (twin = h ^ 1, edge = h >> 1), n-gon faces and per-corner channels.

### encodeSnapshot

- **类型**: `function`
- **签名**: `(source: EditMesh) => Uint8Array`
- **说明**: Encode the canonical (compacted) form of a mesh.

### evenOddFill

- **类型**: `function`
- **签名**: `(segments: readonly Segment2[]) => Result<Point2[], ModelingError>`
- **说明**: Even-odd fill of a set of closed outlines given as unordered segments, as counter-clockwise triangles (flattened `[a, b, c, ...]`).

### ExplodeView

- **类型**: `interface`
- **签名**: `interface ExplodeView { id; of; explode }`
- **说明**: The parent view's plane with its parts moved apart by `explodeDrawing`: the view's items are derived (outlines painted back to front, balloons, bill of materials) and it holds no hidden-line removal.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `of` | 是 | `string` |
| `explode` | 是 | `ExplodeOptions` |

### exportMesh

- **类型**: `function`
- **签名**: `(mesh: EditMesh, options?: ExportOptions) => Result<ExportResult, ModelingError>`
- **说明**: Export a compacted mesh to an immutable MeshAsset.

### ExtrudeContourOptions

- **类型**: `interface`
- **签名**: `interface ExtrudeContourOptions { depth; grow? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `depth` | 是 | `readonly [number, number]` |
| `grow` | 否 | `number` |

### extrudeDrawingContour

- **类型**: `function`
- **签名**: `(m: Model, d: Drawing, id: string, options: ExtrudeContourOptions & { readonly label?: string; readonly tag?: string; readonly material?: string; }) => OpReport`
- **说明**: Extrude a closed curve item of a drawing along its ortho view axis.

### FACE_EDGE_ROUND

- **类型**: `const`
- **签名**: `2`
- **说明**: Edge treatment (a bevel's round or chamfer, a surface blend band): not panel skin.

### FACE_FLOAT

- **类型**: `const`
- **签名**: `16`
- **说明**: A floating detail shell: booleans carry it untouched, the bake reads it as a floater.

### FACE_MIRRORED

- **类型**: `const`
- **签名**: `1`
- **说明**: Face flags.

### FACE_SURFACE_TRIM

- **类型**: `const`
- **签名**: `32`
- **说明**: A cell `m.surface` cut along a trim loop.

### FacePick

- **类型**: `interface`
- **签名**: `interface FacePick { faces?; rays?; boxes? }`
- **说明**: Element picks of a human: face ids, rays (clicks) and box selects; the result is their union.

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 否 | `readonly number[]` |
| `rays` | 否 | `readonly PickRay[]` |
| `boxes` | 否 | `readonly PickBox[]` |

### FILL_WORK_LIMIT

- **类型**: `const`
- **签名**: `4000000`
- **说明**: Work bound of the scanline fill (slabs x crossing segments).

### flagSharpness

- **类型**: `function`
- **签名**: `(flags: number, fallback?: number) => number`
- **说明**: The sharpness a flag byte stores (`fallback` for a flagged edge with no level, 0 for a smooth edge).

### fromPlane

- **类型**: `function`
- **签名**: `(frame: PlaneFrame, p: Point2, lift?: number) => Tuple3`

### fromView

- **类型**: `function`
- **签名**: `(view: OrthoView | ViewFrame, uv: Point2, w: number) => Tuple3`
- **说明**: World point of view coordinates `(u, v)` at depth `w`.

### FXEM_VERSION

- **类型**: `const`
- **签名**: `1`
- **说明**: FXEM snapshot format version written into the header.

### Generations

- **类型**: `interface`
- **签名**: `interface Generations { vertices; faces; replaceEpoch }`
- **说明**: Slot allocation counts of a mesh at one point in time, for the monotonic check.

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertices` | 是 | `Uint32Array` |
| `faces` | 是 | `Uint32Array` |
| `replaceEpoch` | 是 | `number` |

### generationsOf

- **类型**: `function`
- **签名**: `(mesh: EditMesh) => Generations`

### growOutline

- **类型**: `function`
- **签名**: `(points: readonly Point2[], distance: number) => Point2[]`
- **说明**: Offset a counter-clockwise outline outward by `distance` (miter joins, each miter limited to 4x the distance).

### growStrands

- **类型**: `function`
- **签名**: `(m: Model, faces: FaceSelector, options: StrandsOptions & { readonly label?: string; }) => OpReport`
- **说明**: Grow hair-card / strand array from a face region along an authored path.

### intersectThreeView

- **类型**: `function`
- **签名**: `(m: Model, d: Drawing, ids: readonly string[], options?: ThreeViewOptions) => OpReport`
- **说明**: Intersect two or three ortho-view contours of a drawing into a 3D hull blockout.

### InvariantCode

- **类型**: `type`
- **签名**: `type InvariantCode = | 'twin' | 'face-loop' | 'edge-index' | 'dead-reference' | 'free-list' | 'corner-storage' | 'generation'`
- **说明**: Kernel invariant families checked by `debugValidate` (design 15).

### InvariantViolation

- **类型**: `interface`
- **签名**: `interface InvariantViolation { code; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `InvariantCode` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### isOrthoView

- **类型**: `function`
- **签名**: `(value: unknown) => value is OrthoView`

### isSelector

- **类型**: `function`
- **签名**: `(value: unknown) => value is Selector<Domain>`

### jaccard

- **类型**: `function`
- **签名**: `(a: Iterable<number>, b: Iterable<number>) => number`
- **说明**: Jaccard index of two id sets; two empty sets are equal (1).

### liftedFaceTriangles

- **类型**: `function`
- **签名**: `(mesh: EditMesh, faces: readonly number[], lift: number) => number[]`
- **说明**: Triangle-list positions of the faces, lifted `lift` meters along each face normal so an overlay drawn over the mesh wins the depth test (selection highlights).

### LodTopology

- **类型**: `interface`
- **签名**: `interface LodTopology { lod; freeChains; nonManifoldEdges; boundarySetEqualsLod0 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lod` | 是 | `number` |
| `freeChains` | 是 | `number` |
| `nonManifoldEdges` | 是 | `number` |
| `boundarySetEqualsLod0` | 是 | `boolean` |

### lodTopologyReport

- **类型**: `function`
- **签名**: `(lods: readonly MeshAsset[]) => LodTopology[]`
- **说明**: Topology of each LOD after welding bitwise-equal positions, so seams that only split vertices (normals, UVs, sections) stay closed.

### lookFrame

- **类型**: `function`
- **签名**: `(toward: Tuple3, up?: Tuple3) => ViewFrame | undefined`
- **说明**: The right-handed frame of a viewer standing on the `toward` side of the subject, its image up as close to `up` (default +Y) as the direction allows; undefined when `toward` is zero, not finite or para

### LowpolyIssueCode

- **类型**: `type`
- **签名**: `type LowpolyIssueCode = 'not-closed' | 'over-budget'`

### LowpolyLost

- **类型**: `interface`
- **签名**: `interface LowpolyLost { labels; materials; corners; roles; seams; bySource }`
- **说明**: What the voxel union rebuilt away, as a net count (input minus rebuilt output).

| 成员 | 必填 | 类型 |
|---|---|---|
| `labels` | 是 | `Readonly<Record<string, number>>` |
| `materials` | 是 | `Readonly<Record<string, number>>` |
| `corners` | 是 | `Readonly<Record<string, number>>` |
| `roles` | 是 | `Readonly<Record<string, number>>` |
| `seams` | 是 | `number` |
| `bySource` | 是 | `Readonly< Record< string, { readonly labels: number; readonly materials: number; readonly corners: …` |

### LowpolyOptions

- **类型**: `interface`
- **签名**: `interface LowpolyOptions { union?; targetFaces; hardAngle?; silhouette?; slivers?; quads?; uv?; tags?, … (+1) }`
- **说明**: `m.lowpoly`: one unioned, simplified, mostly-quad shell per rigid part set.

| 成员 | 必填 | 类型 |
|---|---|---|
| `union` | 否 | `{ readonly mode?: 'auto' \| 'exact' \| 'voxel'; readonly voxelSize?: number }` |
| `targetFaces` | 是 | `number` |
| `hardAngle` | 否 | `number` |
| `silhouette` | 否 | `{ readonly views: readonly PerspectiveView[]; readonly weight?: number; }` |
| `slivers` | 否 | `number` |
| `quads` | 否 | `QuadOptions \| false` |
| `uv` | 否 | `Omit<AutoUvOptions, 'respectSharp'>` |
| `tags` | 否 | `{ readonly groupPrefix: string; readonly preserveGroups?: boolean }` |
| `roles` | 否 | `'form'` |

### LowpolySlivers

- **类型**: `interface`
- **签名**: `interface LowpolySlivers { width; found; removed; kept; maxMove; volumeChange }`
- **说明**: What the sliver pass did: found before, removed, left, the largest move and the volume change.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `found` | 是 | `number` |
| `removed` | 是 | `number` |
| `kept` | 是 | `number` |
| `maxMove` | 是 | `number` |
| `volumeChange` | 是 | `number` |

### maskIoU

- **类型**: `function`
- **签名**: `(a: Uint8Array, b: Uint8Array) => Result<MaskIoU, ModelingError>`
- **说明**: Intersection over union of two boolean masks of equal size; two empty masks score 1.

### MaskIoU

- **类型**: `interface`
- **签名**: `interface MaskIoU { iou; onlyA; onlyB }`
- **说明**: Overlap of two equal-size boolean masks (nonzero = inside): IoU and the cells only one holds.

| 成员 | 必填 | 类型 |
|---|---|---|
| `iou` | 是 | `number` |
| `onlyA` | 是 | `number` |
| `onlyB` | 是 | `number` |

### massProperties

- **类型**: `function`
- **签名**: `(source: { readonly editMesh: EditMesh; readonly poisoned?: ModelingError | undefined; }, options: { readonly density: number; readonly faces?: FaceSelector; }) => Result<MassProperties, ModelingErro…`
- **说明**: Volume, mass, centre of mass and inertia (about the centre of mass) of a session's closed solid at uniform `density` (kg/m^3), or of the closed shells the `faces` select.

### MassProperties

- **类型**: `interface`
- **签名**: `interface MassProperties { volume; area; mass; centroid; inertia; shells }`
- **说明**: Mass properties of a closed solid at uniform density.

| 成员 | 必填 | 类型 |
|---|---|---|
| `volume` | 是 | `number` |
| `area` | 是 | `number` |
| `mass` | 是 | `number` |
| `centroid` | 是 | `Tuple3` |
| `inertia` | 是 | `readonly [Tuple3, Tuple3, Tuple3]` |
| `shells` | 是 | `number` |

### MAX_CHECKPOINTS

- **类型**: `const`
- **签名**: `8`
- **说明**: Checkpoints retained per captured session.

### MAX_STEP_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Step snapshots retained per captured session, in FXEM bytes.

### measureSeamVisibility

- **类型**: `function`
- **签名**: `(mesh: EditMesh, options?: SeamVisibilityOptions) => Result<SeamVisibilityReport, ModelingError>`
- **说明**: Proxy for how well the UV seams are hidden: for each seam edge (interior edge whose two sides disagree on a corner value of the channel) the share of the viewpoints that face it and cannot see its mid

### measureShutLines

- **类型**: `function`
- **签名**: `(source: EditMesh | ShutLineMeshSource, options: ShutLineMeasureOptions, drawingsArg?: readonly ResolvedDrawing[]) => Result<ShutLineMeasurementReport, ModelingError>`
- **说明**: Pure geometric shut-line and clearance measurement: samples seam stations, measures theoretical and visual two-side gaps, signed/bisector flush step, parallelism, symmetry delta, curve break deviation

### measureUv

- **类型**: `function`
- **签名**: `(mesh: EditMesh, channel?: CornerChannelName) => Result<UvMeasurement, ModelingError>`
- **说明**: Measure a UV channel using the Rust WASM kernel.

### MeshDiff

- **类型**: `interface`
- **签名**: `interface MeshDiff { identical; counts; closed; volume; area; bounds; hausdorff; faces, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identical` | 是 | `boolean` |
| `counts` | 是 | `{ readonly faces: Delta; readonly edges: Delta; readonly vertices: Delta; readonly triangles: Delta…` |
| `closed` | 是 | `{ readonly a: boolean; readonly b: boolean }` |
| `volume` | 是 | `Delta` |
| `area` | 是 | `Delta` |
| `bounds` | 是 | `{ readonly a: readonly number[]; readonly b: readonly number[]; readonly frame: readonly number[]; }` |
| `hausdorff` | 是 | `{ readonly ab: number; readonly ba: number; readonly max: number; readonly sampled: boolean; }` |
| `faces` | 是 | `{ readonly unchanged: number; readonly moved: number; readonly added: number; readonly removed: num…` |
| `provenance` | 是 | `readonly ProvenanceDiff[]` |
| `tags` | 是 | `readonly ({ readonly tag: string } & Delta)[]` |
| `materials` | 是 | `readonly ({ readonly material: string } & Delta)[]` |
| `differences` | 是 | `readonly MeshDifference[]` |
| `differencesTotal` | 是 | `number` |

### MeshDifference

- **类型**: `interface`
- **签名**: `interface MeshDifference { reason; detail; elementA?; elementB? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `MeshDiffReason` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |
| `elementA` | 否 | `DiffElement` |
| `elementB` | 否 | `DiffElement` |

### MeshDiffReason

- **类型**: `type`
- **签名**: `type MeshDiffReason = | 'count' | 'closed' | 'volume' | 'bounds' | 'group' | 'tag' | 'material' | 'face-added' | 'face-removed' | 'face-moved'`
- **说明**: Why two mesh states differ; one entry per fact.

### meshQuality

- **类型**: `function`
- **签名**: `(mesh: EditMesh, faces: readonly number[], limits?: Partial<MeshQualityLimits>, flow?: readonly ResolvedFlowGuide[]) => Result<MeshQualityReport, ModelingError>`

### meshVolume

- **类型**: `function`
- **签名**: `(mesh: EditMesh) => number`
- **说明**: Signed volume of a closed, consistently oriented mesh (outward normals give a positive value).

### NearestPoint

- **类型**: `interface`
- **签名**: `interface NearestPoint { triangle; u; v; distanceSquared }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `triangle` | 是 | `number` |
| `u` | 是 | `number` |
| `v` | 是 | `number` |
| `distanceSquared` | 是 | `number` |

### NONE

- **类型**: `const`
- **签名**: `-1`
- **说明**: Absent element reference in every topology array.

### ORTHO_VIEW_NAMES

- **类型**: `const`
- **签名**: `readonly OrthoView[]`

### ORTHO_VIEWS

- **类型**: `const`
- **签名**: `Readonly<Record<OrthoView, ViewFrame>>`
- **说明**: Frames of the orthographic views; `model.render` orients its cameras with them.

### OrthoView

- **类型**: `type`
- **签名**: `type OrthoView = 'front' | 'back' | 'right' | 'left' | 'top' | 'bottom'`
- **说明**: The six orthographic views of a drawing sheet (Y up, the subject's front faces +Z).

### outlineDeviation

- **类型**: `function`
- **签名**: `(samples: readonly Point2[], outline: readonly Point2[], closed?: boolean) => number`
- **说明**: Largest distance from any sample to the outline (closed, default) or line (open).

### Overlay

- **类型**: `interface`
- **签名**: `interface Overlay { kind; mesh; legend }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `OverlayKind` |
| `mesh` | 是 | `MeshAsset` |
| `legend` | 是 | `readonly OverlayLegendEntry[]` |

### OVERLAY_KINDS

- **类型**: `const`
- **签名**: `readonly OverlayKind[]`

### OverlayKind

- **类型**: `type`
- **签名**: `type OverlayKind = 'tags' | 'roles' | 'elementIds' | 'sharp' | 'seams' | 'normals' | 'edges'`
- **说明**: Closed set of overlay projections derived from an editable mesh.

### OverlayLegendEntry

- **类型**: `interface`
- **签名**: `interface OverlayLegendEntry { label; color; faces }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 是 | `string` |
| `color` | 是 | `readonly [number, number, number, number]` |
| `faces` | 是 | `number` |

### overlayMesh

- **类型**: `function`
- **签名**: `(attributes: VertexAttributeMap, topology: "triangle-list" | "line-list", options?: { readonly indices?: readonly number[]; readonly slot?: string; }) => Result<MeshAsset, ModelingError>`
- **说明**: A vertex-colored overlay mesh in the Engine's canonical vertex layout: every attribute of Geometry's default map that the overlay lacks (normal, uv, tangent) is zero-filled from that map's projection,

### PanelLineOptions

- **类型**: `interface`
- **签名**: `interface PanelLineOptions { width; depth; profile? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `depth` | 是 | `number` |
| `profile` | 否 | `PanelProfile` |

### PanelProfile

- **类型**: `type`
- **签名**: `type PanelProfile = 'square' | 'v' | 'u'`
- **说明**: Cross-section of a panel line: flat floor and walls, a V, or a rounded U.

### PART_ROLES

- **类型**: `const`
- **签名**: `readonly PartRole[]`

### partRole

- **类型**: `function`
- **签名**: `(mesh: EditMesh, f: number) => PartRole`

### PerspectiveView

- **类型**: `interface`
- **签名**: `interface PerspectiveView { eye; target; up?; fovY?; pixels? }`
- **说明**: A pinhole camera at `eye` looking at `target` (gameplay views): `up` (default +Y) orients the image, `fovY` is the vertical field of view in degrees (default 50), and the image is `pixels` square (def

| 成员 | 必填 | 类型 |
|---|---|---|
| `eye` | 是 | `Tuple3` |
| `target` | 是 | `Tuple3` |
| `up` | 否 | `Tuple3` |
| `fovY` | 否 | `number` |
| `pixels` | 否 | `number` |

### PickBox

- **类型**: `interface`
- **签名**: `interface PickBox { center; right; up; halfWidth; halfHeight; direction; visible? }`
- **说明**: A box select in a view: the rectangle `center +- right * halfWidth +- up * halfHeight` swept along the view `direction`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `center` | 是 | `Tuple3` |
| `right` | 是 | `Tuple3` |
| `up` | 是 | `Tuple3` |
| `halfWidth` | 是 | `number` |
| `halfHeight` | 是 | `number` |
| `direction` | 是 | `Tuple3` |
| `visible` | 否 | `boolean` |

### pickFaces

- **类型**: `function`
- **签名**: `(mesh: EditMesh, pick: FacePick) => Result<number[], ModelingError>`
- **说明**: Resolve human picks to face ids of `mesh` (ascending): listed ids, the first face each ray hits, and the faces inside each box select.

### PickRay

- **类型**: `interface`
- **签名**: `interface PickRay { origin; direction }`
- **说明**: A world-space ray; the first face it hits is picked.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `Tuple3` |
| `direction` | 是 | `Tuple3` |

### PipeBendOptions

- **类型**: `interface`
- **签名**: `interface PipeBendOptions { radius; segments?; nodes? }`
- **说明**: Circular elbows at the degree-two nodes of a pipe network.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `segments` | 否 | `number` |
| `nodes` | 否 | `readonly number[]` |

### PipeNetworkOptions

- **类型**: `interface`
- **签名**: `interface PipeNetworkOptions { nodes; edges; radius; nodeRadius?; edgeRadius?; ringSegments?; strutSegments?; levels?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nodes` | 是 | `readonly Tuple3[]` |
| `edges` | 是 | `readonly (readonly [number, number])[]` |
| `radius` | 是 | `number` |
| `nodeRadius` | 否 | `readonly number[]` |
| `edgeRadius` | 否 | `readonly (number \| readonly [number, number])[]` |
| `ringSegments` | 否 | `number` |
| `strutSegments` | 否 | `number` |
| `levels` | 否 | `number` |
| `weld` | 否 | `PipeWeldOptions` |
| `bend` | 否 | `PipeBendOptions` |

### PipeWeldOptions

- **类型**: `interface`
- **签名**: `interface PipeWeldOptions { radius; segments?; end? }`
- **说明**: Hard joint: tubes unioned by exact boolean, rolling-ball fillet along each intersection curve.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `segments` | 否 | `number` |
| `end` | 否 | `'miter' \| 'cope'` |

### planeFrame

- **类型**: `function`
- **签名**: `(point: Tuple3, normal: Tuple3) => PlaneFrame`

### projectOverlay

- **类型**: `function`
- **签名**: `(mesh: EditMesh, kind: OverlayKind, bounds?: readonly number[]) => Result<Overlay, ModelingError>`
- **说明**: Project author facts that a MeshAsset cannot carry (tags, roles, element ids, edge intent, face normals) into ordinary vertex-colored or line-list meshes a preview can draw over the exported mesh.

### ProvenanceDiff

- **类型**: `interface`
- **签名**: `interface ProvenanceDiff { label; role; tags; a; b; unchanged; moved; added, … (+1) }`
- **说明**: Faces of one provenance (label and role, or tag set when unlabeled) on both sides.

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 是 | `string` |
| `role` | 是 | `string` |
| `tags` | 是 | `readonly string[]` |
| `a` | 是 | `number` |
| `b` | 是 | `number` |
| `unchanged` | 是 | `number` |
| `moved` | 是 | `number` |
| `added` | 是 | `number` |
| `removed` | 是 | `number` |

### RayHit

- **类型**: `interface`
- **签名**: `interface RayHit { triangle; t; u; v }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `triangle` | 是 | `number` |
| `t` | 是 | `number` |
| `u` | 是 | `number` |
| `v` | 是 | `number` |

### regen

- **类型**: `function`
- **签名**: `<P>(job: (params: P) => Model, paramSets: readonly P[], options?: RegenOptions) => Result<RegenReport, ModelingError>`
- **说明**: Rebuild gate: run `job` once per parameter set and compare every run with the first.

### RegenFinding

- **类型**: `interface`
- **签名**: `interface RegenFinding { step; opIndex; op; label?; paramSet; reason; expected; actual, … (+1) }`
- **说明**: One unstable step: located by journal index, with the baseline and the observed fact.

| 成员 | 必填 | 类型 |
|---|---|---|
| `step` | 是 | `number` |
| `opIndex` | 是 | `number` |
| `op` | 是 | `string` |
| `label` | 否 | `string` |
| `paramSet` | 是 | `number` |
| `reason` | 是 | `RegenReason` |
| `expected` | 是 | `string` |
| `actual` | 是 | `string` |
| `message` | 是 | `string` |

### RegenOptions

- **类型**: `interface`
- **签名**: `interface RegenOptions { scaling? }`
- **说明**: Optional declarations of what may legitimately change between parameter sets.

| 成员 | 必填 | 类型 |
|---|---|---|
| `scaling` | 否 | `readonly string[]` |

### RegenReason

- **类型**: `type`
- **签名**: `type RegenReason = | 'op-sequence' | 'op-status' | 'selector-text' | 'selector-count' | 'selector-provenance' | 'selector-signature' | 'selector-truncated' | 'run-failed' | 'diff-failed' | 'provenanc…`
- **说明**: Why a step is named unstably between the baseline run and another parameter set.

### RegenReport

- **类型**: `interface`
- **签名**: `interface RegenReport { pass; runs; selectorCounts; findings }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `runs` | 是 | `readonly RegenRun[]` |
| `selectorCounts` | 是 | `readonly { readonly opIndex: number; readonly matched: readonly number[]; }[]` |
| `findings` | 是 | `readonly RegenFinding[]` |

### RegenRun

- **类型**: `interface`
- **签名**: `interface RegenRun { paramSet; operations; faces; poisoned? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `paramSet` | 是 | `number` |
| `operations` | 是 | `number` |
| `faces` | 是 | `number` |
| `poisoned` | 否 | `string` |

### resolveCurveSpec

- **类型**: `function`
- **签名**: `(spec: CurveSpec, options?: { readonly closed?: boolean; readonly tolerance?: number; }) => Result<ResolvedCurve, ModelingError>`
- **说明**: Resolve a curve spec to points, open or `closed`, within `tolerance` (default 2 mm): `polyline` keeps its points, `spline` samples the centripetal Catmull-Rom through them until the chord error is wit

### ResolvedCurve

- **类型**: `interface`
- **签名**: `interface ResolvedCurve { kind; closed; points; deviation; tolerance; bounds }`
- **说明**: A resolved curve: its points (counter-clockwise when closed) and how far they stay from the input.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `CurveSpec['kind']` |
| `closed` | 是 | `boolean` |
| `points` | 是 | `readonly Point2[]` |
| `deviation` | 是 | `number` |
| `tolerance` | 是 | `number` |
| `bounds` | 是 | `readonly [number, number, number, number]` |

### ResolvedDrawing

- **类型**: `interface`
- **签名**: `interface ResolvedDrawing { name; sources; views; items; curves; hatches; dimensions }`
- **说明**: A drawing with every curve sampled in its view and every dimension's drawn span.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `sources` | 是 | `readonly DrawingSource[]` |
| `views` | 是 | `readonly DrawingView[]` |
| `items` | 是 | `readonly DrawingItem[]` |
| `curves` | 是 | `readonly { readonly id: string; readonly view: string; readonly role: DrawingRole; readonly closed:…` |
| `hatches` | 是 | `readonly { readonly view: string; readonly segments: readonly Segment2[] }[]` |
| `dimensions` | 是 | `readonly { readonly id: string; readonly view: string; readonly measure: DrawnDimension['measure'];…` |

### resolveDrawing

- **类型**: `function`
- **签名**: `(d: Drawing) => Result<ResolvedDrawing, ModelingError>`
- **说明**: Validate a drawing (unique ids, known views and refs, links on distinct views, closed unions, finite geometry) and sample its curves.

### rotateMatrix

- **类型**: `function`
- **签名**: `(axis: Axis, degrees: number, pivot?: Tuple3) => readonly [number, number, number, number, number, number, number, number, number, number, number, number]`
- **说明**: Build a 12-element row-major right-handed axis rotation matrix (in degrees) around `pivot`.

### scaleMatrix

- **类型**: `function`
- **签名**: `(factor: Tuple3, pivot?: Tuple3) => readonly [number, number, number, number, number, number, number, number, number, number, number, number]`
- **说明**: Build a 12-element row-major affine scaling matrix around `pivot` (default origin).

### SeamPair

- **类型**: `interface`
- **签名**: `interface SeamPair { id; parts; mirror?; break?; clearance? }`
- **说明**: Pure geometric seam specification between two panels (named by face tags).

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `parts` | 是 | `readonly [string, string]` |
| `mirror` | 否 | `string` |
| `break` | 否 | `{ readonly drawing: string; readonly item: string }` |
| `clearance` | 否 | `boolean \| { readonly min?: number }` |

### sectionSegments

- **类型**: `function`
- **签名**: `(mesh: EditMesh, frame: PlaneFrame, tolerance: number) => Segment2[]`
- **说明**: Boundary edges of `mesh` that lie on the plane (both ends within `tolerance`), in plane coordinates: after a plane cut they outline the section.

### Segment2

- **类型**: `type`
- **签名**: `type Segment2 = readonly [Point2, Point2]`
- **说明**: A 2D segment `[a, b]`.

### SelectorSynthesis

- **类型**: `interface`
- **签名**: `interface SelectorSynthesis { expression; jaccard; picked; matched; common; atoms; fallback; alternatives }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `expression` | 是 | `string` |
| `jaccard` | 是 | `number` |
| `picked` | 是 | `number` |
| `matched` | 是 | `number` |
| `common` | 是 | `number` |
| `atoms` | 是 | `readonly SynthesisAtom[]` |
| `fallback` | 是 | `boolean` |
| `alternatives` | 是 | `readonly { readonly expression: string; readonly jaccard: number }[]` |

### ShutLineMeasurementReport

- **类型**: `interface`
- **签名**: `interface ShutLineMeasurementReport { rows }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rows` | 是 | `readonly ShutLineMeasurementRow[]` |

### ShutLineMeasurementRow

- **类型**: `interface`
- **签名**: `interface ShutLineMeasurementRow { id; parts; measured; unmeasuredReason?; samples; skipped; coverage; declaredLength?, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `parts` | 是 | `readonly [string, string]` |
| `measured` | 是 | `boolean` |
| `unmeasuredReason` | 否 | `UnmeasuredSeamReason` |
| `samples` | 是 | `number` |
| `skipped` | 是 | `number` |
| `coverage` | 是 | `number` |
| `declaredLength` | 否 | `number` |
| `measuredLength` | 否 | `number` |
| `uncovered` | 否 | `readonly ShutLineUncovered[]` |
| `gap` | 否 | `ShutLineStats` |
| `visualGap` | 否 | `ShutLineStats` |
| `flush` | 否 | `number` |
| `parallelism` | 否 | `number` |
| `symmetryDelta` | 否 | `number` |
| `worst` | 否 | `{ readonly at: Tuple3; readonly gap: number; readonly flush: number }` |
| `break` | 否 | `{ readonly max: number; readonly back: number; readonly coverage: number }` |
| `clearance` | 否 | `{ readonly distance: number; readonly at: Tuple3 }` |

### ShutLineMeasureOptions

- **类型**: `interface`
- **签名**: `interface ShutLineMeasureOptions { table; step?; reach?; ends?; drawings? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `table` | 是 | `readonly SeamPair[]` |
| `step` | 否 | `number` |
| `reach` | 否 | `number` |
| `ends` | 否 | `number` |
| `drawings` | 否 | `readonly ResolvedDrawing[]` |

### ShutLineStats

- **类型**: `interface`
- **签名**: `interface ShutLineStats { min; max; mean; p10; median; p90 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `number` |
| `max` | 是 | `number` |
| `mean` | 是 | `number` |
| `p10` | 是 | `number` |
| `median` | 是 | `number` |
| `p90` | 是 | `number` |

### ShutLineUncovered

- **类型**: `interface`
- **签名**: `interface ShutLineUncovered { from; to; length }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `from` | 是 | `Tuple3` |
| `to` | 是 | `Tuple3` |
| `length` | 是 | `number` |

### silhouetteIoU

- **类型**: `function`
- **签名**: `(subject: Model | Uint8Array, view: OrthoView | PerspectiveView, reference: readonly Point2[] | Model | Uint8Array, cell?: number) => Result<MaskIoU, ModelingError>`
- **说明**: Silhouette overlap of a session (or FXEM snapshot) with a reference: an outline drawn in an ortho view, or another session or snapshot (the high a low is checked against).

### StrandsOptions

- **类型**: `interface`
- **签名**: `interface StrandsOptions { count; path; comb; combFrame?; rootFaces?; scale?; vary?; seed? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `path` | 是 | `readonly Tuple3[]` |
| `comb` | 是 | `Tuple3` |
| `combFrame` | 否 | `'surface' \| 'world'` |
| `rootFaces` | 否 | `number` |
| `scale` | 否 | `number \| readonly number[]` |
| `vary` | 否 | `{ readonly length?: readonly [number, number]; readonly turn?: number }` |
| `seed` | 否 | `number` |

### SupportLoopOptions

- **类型**: `interface`
- **签名**: `interface SupportLoopOptions { offset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number \| readonly number[]` |

### sweepOverlap

- **类型**: `function`
- **签名**: `(a: SweptVolume, b: SweptVolume) => Result<SweepOverlap, ModelingError>`
- **说明**: The cells two sweeps of one voxel size share.

### SweepOverlap

- **类型**: `interface`
- **签名**: `interface SweepOverlap { count; volume; bounds; centroid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `volume` | 是 | `number` |
| `bounds` | 是 | `readonly [Tuple3, Tuple3] \| null` |
| `centroid` | 是 | `Tuple3 \| null` |

### SweptVolume

- **类型**: `class`
- **签名**: `class SweptVolume { has(), union(), sdf() }`
- **说明**: The space parts occupy along a motion: the cells of the world lattice of spacing `voxel` (cell (i, j, k) is the cube from (i, j, k) * voxel to (i + 1, j + 1, k + 1) * voxel).

### SynthesisAtom

- **类型**: `interface`
- **签名**: `interface SynthesisAtom { kind; expression }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `SynthesisAtomKind` |
| `expression` | 是 | `string` |

### SynthesisAtomKind

- **类型**: `type`
- **签名**: `type SynthesisAtomKind = 'tag' | 'role' | 'material' | 'mirrored' | 'region' | 'direction'`
- **说明**: Stability class of an atom, cheapest first: the rank decides between equal results.

### SynthesisOptions

- **类型**: `interface`
- **签名**: `interface SynthesisOptions { maxAtoms?; beam? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxAtoms` | 否 | `number` |
| `beam` | 否 | `number` |

### synthesizeSelector

- **类型**: `function`
- **签名**: `(mesh: EditMesh, faces: readonly number[], options?: SynthesisOptions) => Result<SelectorSynthesis, ModelingError>`
- **说明**: Synthesize the shortest `sel.*` expression whose result equals the picked faces (design 12): atoms are the picks' tags, createdBy roles, materials, mirroring, direction extremes and facings, and sharp

### TABLE_CELL_LIMIT

- **类型**: `const`
- **签名**: `4000`
- **说明**: Cells (headers included) of all tables of one drawing.

### TEXT_CHARACTERS

- **类型**: `const`
- **签名**: `string`
- **说明**: Characters the stroke font draws (lowercase letters map to capitals).

### TextOptions

- **类型**: `interface`
- **签名**: `interface TextOptions { height?; weight?; tracking?; align?; slant? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `height` | 否 | `number` |
| `weight` | 否 | `number` |
| `tracking` | 否 | `number` |
| `align` | 否 | `'left' \| 'center'` |
| `slant` | 否 | `number` |

### textRegion

- **类型**: `function`
- **签名**: `(text: string, options?: TextOptions & Pick<OffsetOptions, "tolerance" | "compute" | "arcTolerance">) => Result<RegionResult, ModelingError>`
- **说明**: Filled outlines of one line of text (`region2d.stroke` of its strokes, round ends).

### textStrokes

- **类型**: `function`
- **签名**: `(text: string, options?: TextOptions) => Result<Point2[][], ModelingError>`
- **说明**: Stroke polylines of one line of text; the baseline is y = 0.

### thinHole

- **类型**: `function`
- **签名**: `(options: ThinHoleOptions) => Result<ThinHolePlan, ModelingError>`
- **说明**: Plan a thin-hole tile: the perforated detail plate, the flat base quad with tile uv0 and the bake settings that follow the C-401 rule.

### thinHoleCheck

- **类型**: `function`
- **签名**: `(result: Pick<BakeResult, "textures">, plan: ThinHolePlan, tolerance?: number) => ThinHoleReport`
- **说明**: Judge a thin-hole bake against its plan.

### ThinHoleOptions

- **类型**: `interface`
- **签名**: `interface ThinHoleOptions { width; height; diameter; pitch; pattern?; thickness; mode?; depth?, … (+4) }`
- **说明**: Thin grille and vent holes as opacity or height recesses (C-401 rule): a hole in a plate a few millimeters thick is not worth real through-geometry in the runtime mesh.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `diameter` | 是 | `number` |
| `pitch` | 是 | `number` |
| `pattern` | 否 | `'square' \| 'hex'` |
| `thickness` | 是 | `number` |
| `mode` | 否 | `'opacity' \| 'recess'` |
| `depth` | 否 | `number` |
| `segments` | 否 | `number` |
| `resolution` | 是 | `number \| readonly [number, number]` |
| `cutoff` | 否 | `number` |
| `maps` | 否 | `readonly BakeMapKind[]` |

### ThinHolePlan

- **类型**: `interface`
- **签名**: `interface ThinHolePlan { detail; base; settings; mode; width; height; holes; openFraction, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `detail` | 是 | `Model` |
| `base` | 是 | `Model` |
| `settings` | 是 | `BakeSettings & { readonly maps: readonly BakeMapKind[] }` |
| `mode` | 是 | `'opacity' \| 'recess'` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `holes` | 是 | `readonly (readonly Point2[])[]` |
| `openFraction` | 是 | `number` |
| `cutoff` | 是 | `number` |

### ThinHoleReport

- **类型**: `interface`
- **签名**: `interface ThinHoleReport { pass; mode; expected; measured; maxError; tolerance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `boolean` |
| `mode` | 是 | `'opacity' \| 'recess'` |
| `expected` | 是 | `number` |
| `measured` | 是 | `readonly number[]` |
| `maxError` | 是 | `number` |
| `tolerance` | 是 | `number` |

### ThreadGeometry

- **类型**: `type`
- **签名**: `type ThreadGeometry = 'cosmetic' | 'modeled'`

### threadRadii

- **类型**: `function`
- **签名**: `(spec: ThreadSpec, segments: number) => { bore: number; major: number; root: number; crest: number; }`
- **说明**: Radii shared by a modeled hole and its bolt.

### threadReach

- **类型**: `function`
- **签名**: `(spec: ThreadSpec, segments: number, kind: "groove" | "ridge") => number`
- **说明**: Axial half extent of the groove or ridge section about its helix center line.

### threadSweep

- **类型**: `function`
- **签名**: `(spec: ThreadSpec, kind: "groove" | "ridge", from: number, to: number, segments: number) => SweepOptions`
- **说明**: Sweep options for the helical groove of a tapped hole or the ridge of a bolt, about the +Y axis through the origin, right-handed, center line from `from` to `to`.

### ThreeViewOptions

- **类型**: `interface`
- **签名**: `interface ThreeViewOptions { margin?; clearance?; label?; material? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `margin` | 否 | `number` |
| `clearance` | 否 | `number` |
| `label` | 否 | `string` |
| `material` | 否 | `string` |

### toView

- **类型**: `function`
- **签名**: `(view: OrthoView | ViewFrame, p: readonly number[]) => Tuple3`
- **说明**: `[u, v, w]` of a world point in a view.

### transferSelection

- **类型**: `function`
- **签名**: `(reference: EditMesh, faces: readonly number[], target: EditMesh) => { readonly faces: number[]; readonly lost: number; }`
- **说明**: Carry picked faces of a reference state to another build of the same Pack (other parameter values) for the stability check.

### translateMatrix

- **类型**: `function`
- **签名**: `(offset: Tuple3) => readonly [number, number, number, number, number, number, number, number, number, number, number, number]`
- **说明**: Build a 12-element row-major affine translation matrix.

### TriangleBvh

- **类型**: `class`
- **签名**: `class TriangleBvh { resetVisits(), dispose(), [Symbol.dispose](), raycast(), nearest(), nearestFiltered() }`

### UnmeasuredSeamReason

- **类型**: `type`
- **签名**: `type UnmeasuredSeamReason = 'missing-part' | 'no-stations'`

### UvMeasurement

- **类型**: `interface`
- **签名**: `interface UvMeasurement { faceIsland; faceStretch; faceDensity; islands; stretchL2; stretchLinf; areaDistortion; texelDensityDispersion, … (+2) }`
- **说明**: Distortion facts of a whole UV channel (islands from equal corner values).

| 成员 | 必填 | 类型 |
|---|---|---|
| `faceIsland` | 是 | `Int32Array` |
| `faceStretch` | 是 | `Float32Array` |
| `faceDensity` | 是 | `Float32Array` |
| `islands` | 是 | `readonly Omit<UvIslandMetrics, 'iterations' \| 'residual'>[]` |
| `stretchL2` | 是 | `number` |
| `stretchLinf` | 是 | `number` |
| `areaDistortion` | 是 | `number` |
| `texelDensityDispersion` | 是 | `number` |
| `flipped` | 是 | `number` |
| `zeroArea` | 是 | `number` |

### uvOverlapPairs

- **类型**: `function`
- **签名**: `(mesh: EditMesh, faces: readonly number[], channel?: CornerChannelName) => [number, number][]`
- **说明**: Pairs of different faces whose `channel` triangles overlap in their interiors (exact 2D predicates, sweep over u).

### validateMesh

- **类型**: `function`
- **签名**: `(mesh: EditMesh, tolerance: number, options?: ValidateOptions) => ValidationReport`
- **说明**: Check the half-edge invariants and the geometric facts that the modeling contract relies on, delegating core geometric validation to the Rust kernel.

### ViewFrame

- **类型**: `interface`
- **签名**: `interface ViewFrame { right; up; toward }`
- **说明**: Right-handed view frame: `right` and `up` span the drawing plane, `toward` points from the subject to the viewer (`right x up = toward`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `right` | 是 | `Tuple3` |
| `up` | 是 | `Tuple3` |
| `toward` | 是 | `Tuple3` |
