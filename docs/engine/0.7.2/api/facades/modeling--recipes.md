# @forgeax/engine/modeling/recipes

> ForgeAX Engine 0.7.2 · Tier: `game` · 182 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/recipes';
```

## Exports

### addSupportLoops

- **Kind**: `function`
- **Signature**: `(m: Model, edges: EdgeSelector, options: SupportLoopOptions) => OpReport`
- **Summary**: Cut parallel holding loops beside selected edges.

### arrayGeometry

- **Kind**: `function`
- **Signature**: `(m: Model, target: FaceSelector | Model | Uint8Array, options: ArrayOptions & { readonly label?: string; readonly tag?: string; }) => OpReport`
- **Summary**: Linear, circular, or path array of selected faces, a peer Model, or an FXEM snapshot.

### ArrayOptions

- **Kind**: `type`
- **Signature**: `type ArrayOptions = | { readonly linear: { readonly count: number; readonly offset: Tuple3 } } | { readonly radial: { readonly count: number; readonly axis: Axis | Tuple3; readonly angle?: number; re…`
- **Summary**: Copy placement.

### attachDrawing

- **Kind**: `function`
- **Signature**: `(m: Model, d: Drawing) => OpReport`
- **Summary**: Attach a design drawing to the session diagnostics for view overlays and dimension checks.

### BaseView

- **Kind**: `type`
- **Signature**: `type BaseView = | { readonly id: string; readonly ortho: OrthoView } | { readonly id: string; readonly section: { readonly axis: 'x' | 'y' | 'z'; readonly at: number }; } | { readonly id: string; rea…`

### buildLowpoly

- **Kind**: `function`
- **Signature**: `(m: Model, faces: FaceSelector | undefined, options: LowpolyOptions) => OpReport`
- **Summary**: Build a low-poly shell recipe from faces (default all).

### buildPipeNetwork

- **Kind**: `function`
- **Signature**: `(m: Model, options: PipeNetworkOptions) => OpReport`
- **Summary**: Welded pipe network from a skeleton graph (`nodes`, `edges`, `radius`).

### captureModels

- **Kind**: `function`
- **Signature**: `<T>(body: () => T | Promise<T>, options?: CaptureOptions) => Promise<Result<{ readonly value: T; readonly sessions: readonly Model[]; readonly rigs: readonly Rig[]; }, ModelingError>>`
- **Summary**: Run `body` (typically a Pack build) and return every modeling session and rig it created.

### CaptureOptions

- **Kind**: `interface`
- **Signature**: `interface CaptureOptions { steps? }`

| Member | Required | Type |
|---|---|---|
| `steps` | no | `boolean` |

### checkInvariants

- **Kind**: `function`
- **Signature**: `(enabled: boolean) => void`
- **Summary**: Make every session run `debugValidate` after each successful operation and throw on a violation (a kernel bug, never an author error).

### coloredMesh

- **Kind**: `function`
- **Signature**: `(colored: ColoredTriangles) => Result<MeshAsset, ModelingError>`
- **Summary**: Colored triangles as a MeshAsset (one `analysis` slot) for an unlit vertex-color material.

### ColoredTriangles

- **Kind**: `interface`
- **Signature**: `interface ColoredTriangles { positions; colors; triangles }`
- **Summary**: Triangles with per-vertex RGBA, ready for an unlit vertex-color material.

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `Float32Array` |
| `colors` | yes | `Float32Array` |
| `triangles` | yes | `number` |

### compareLines

- **Kind**: `function`
- **Signature**: `(drawn: readonly Point2[], counterpart: readonly Point2[], options: { readonly reach: number; readonly inset?: number; }) => { readonly max: number; readonly back: number; readonly coverage: number; }`
- **Summary**: A drawn open line against its realised counterpart in the same view, over the span both share: the largest drawn-to-counterpart and counterpart-to-drawn distances inside each other's span (within `rea

### composeMatrices

- **Kind**: `function`
- **Signature**: `(...matrices: readonly AffineMatrix[]) => readonly [number, number, number, number, number, number, number, number, number, number, number, number]`
- **Summary**: Compose affine matrices in application order (`composeMatrices(first, second)` applies `first`, then `second`).

### Contour

- **Kind**: `interface`
- **Signature**: `interface Contour { id; view }`
- **Summary**: A curve item extruded or intersected by a session (`diagnostics().contours`).

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `view` | yes | `OrthoView` |

### CORNER_CHANNEL_DIMENSIONS

- **Kind**: `const`
- **Signature**: `Readonly<Record<CornerChannelName, number>>`

### CREASE_INFINITE

- **Kind**: `const`
- **Signature**: `10`
- **Summary**: Sharpness at or above this is infinite, as in OpenSubdiv.

### CREASE_STEPS

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Half-sharp crease strength lives in the edge flag byte next to the intent bits: bit 0 is `EDGE_SHARP`, bit 1 the seam, bits 2..7 a level code `c`.

### CurveSpec

- **Kind**: `type`
- **Signature**: `type CurveSpec = | (ContourKind & { readonly points: readonly Point2[] }) | { readonly kind: 'arc'; readonly center: Point2; readonly radius: number; readonly from: number; readonly to: number; } | {…`
- **Summary**: A 2D curve (open or closed): points as a polyline, an interpolating spline or a fit of dense samples, a circular arc (radians, counter-clockwise from `from` to `to`), or a planar NURBS curve (z = 0).

### customSelector

- **Kind**: `function`
- **Signature**: `<D extends Domain>(domain: D, description: string, evaluate: (mesh: EditMesh) => number[]) => Selector<D>`

### cutPanelLine

- **Kind**: `function`
- **Signature**: `(m: Model, path: EdgeSelector | { readonly faces: FaceSelector; readonly point: Tuple3; readonly normal: Tuple3; }, options: PanelLineOptions & { readonly label?: string; readonly tag?: string; reado…`
- **Summary**: Cut a groove or seam channel along selected edges or a plane intersection.

### debugValidate

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, since?: Generations) => InvariantViolation[]`
- **Summary**: Check the half-edge invariants of design 15 exhaustively: twin symmetry (`twin(h) = h ^ 1` joins the end of `h` to the start of `next(h)`), closed face loops of at least 3 distinct vertices with consi

### decodeSnapshot

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<EditMesh, ModelingError>`
- **Summary**: Decode a snapshot by replaying its faces, then restoring attributes, flags and corner values.

### Delta

- **Kind**: `interface`
- **Signature**: `interface Delta { a; b; delta }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `number` |
| `b` | yes | `number` |
| `delta` | yes | `number` |

### DesignedSeamPair

- **Kind**: `interface`
- **Signature**: `interface DesignedSeamPair { id; parts; zone?; maxVisualGap?; limits?; exception?; clearance? }`
- **Summary**: Designed boundary pair used by watertightness checks.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `parts` | yes | `readonly [string, string]` |
| `zone` | no | `'A' \| 'B' \| 'C'` |
| `maxVisualGap` | no | `number` |
| `limits` | no | `{ readonly gap?: readonly [number, number]; readonly visualGap?: number }` |
| `exception` | no | `{ readonly limits: { readonly gap?: readonly [number, number]; readonly visualGap?: number }; reado…` |
| `clearance` | no | `{ readonly min: number }` |

### DetailView

- **Kind**: `interface`
- **Signature**: `interface DetailView { id; of; detail }`
- **Summary**: An enlarged window of another view: `box` is [minU, minV, maxU, maxV] in the parent's coordinates (meters) and `scale` the sheet millimeters per meter the detail is drawn at (1:2 is 500).

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `of` | yes | `string` |
| `detail` | yes | `{ readonly box: readonly [number, number, number, number]; readonly scale: number; readonly label?:…` |

### DiffElement

- **Kind**: `interface`
- **Signature**: `interface DiffElement { face; centroid; label?; role? }`
- **Summary**: A face of one side, located by its canonical (compacted) id.

| Member | Required | Type |
|---|---|---|
| `face` | yes | `number` |
| `centroid` | yes | `Tuple3` |
| `label` | no | `string` |
| `role` | no | `string` |

### diffMeshes

- **Kind**: `function`
- **Signature**: `(sideA: Side, sideB: Side, options?: DiffOptions) => Result<MeshDiff, ModelingError>`
- **Summary**: Structured difference between two mesh states (sessions, checkpoints or FXEM snapshots; design 11.2 `model.diff`): counts, closedness, volume, area and bounds deltas, per-provenance face matching (unc

### DiffOptions

- **Kind**: `interface`
- **Signature**: `interface DiffOptions { tolerance?; limit?; work? }`

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `limit` | no | `number` |
| `work` | no | `number` |

### Drawing

- **Kind**: `interface`
- **Signature**: `interface Drawing { name; sources?; views; items }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `sources` | no | `readonly DrawingSource[]` |
| `views` | yes | `readonly DrawingView[]` |
| `items` | yes | `readonly DrawingItem[]` |

### DRAWING_ROLES

- **Kind**: `const`
- **Signature**: `readonly DrawingRole[]`

### drawingBaseView

- **Kind**: `function`
- **Signature**: `(view: DrawingView, views: readonly DrawingView[]) => BaseView`
- **Summary**: The view whose plane `view` shows: itself, or a detail's parent.

### DrawingCheck

- **Kind**: `type`
- **Signature**: `type DrawingCheck = 'section' | 'silhouette' | 'feature' | 'dimension' | 'material'`
- **Summary**: 3D against the session's design drawings (`validate({ drawing })`): drawn sections against the state cut at their station, closed silhouettes against the state's projection (IoU), feature curves again

### DrawingCheckOptions

- **Kind**: `interface`
- **Signature**: `interface DrawingCheckOptions { reach?; coverage?; minIoU? }`

| Member | Required | Type |
|---|---|---|
| `reach` | no | `number` |
| `coverage` | no | `number` |
| `minIoU` | no | `number` |

### drawingCurve3

- **Kind**: `function`
- **Signature**: `(d: ResolvedDrawing, link: string, options?: DrawingCurve3Options) => Result<NurbsCurve, ModelingError>`
- **Summary**: The space curve of a link drawn in two ortho views that share one world axis (side and plan share z, front and side y, front and plan x): each view's curve is read along the shared axis, the third coo

### DrawingCurve3Options

- **Kind**: `interface`
- **Signature**: `interface DrawingCurve3Options { tolerance?; controlPoints? }`
- **Summary**: Options of `drawingCurve3`.

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `controlPoints` | no | `number` |

### DrawingFinding

- **Kind**: `interface`
- **Signature**: `interface DrawingFinding { check; drawing; item; view; tolerance?; max?; back?; outside?, … (+6) }`
- **Summary**: One failed drawing check, in the `detail` of a `drawing` validation warning.

| Member | Required | Type |
|---|---|---|
| `check` | yes | `DrawingCheck` |
| `drawing` | yes | `string` |
| `item` | yes | `string` |
| `view` | yes | `string` |
| `tolerance` | no | `number` |
| `max` | no | `number` |
| `back` | no | `number` |
| `outside` | no | `number` |
| `coverage` | no | `number` |
| `iou` | no | `number` |
| `measured` | no | `number` |
| `value` | no | `number` |
| `expected` | no | `string` |
| `found` | no | `string` |

### DrawingItem

- **Kind**: `type`
- **Signature**: `type DrawingItem = DrawnPoint | DrawnLine | DrawnDimension | DrawnNote | DrawnTable`

### DrawingRole

- **Kind**: `type`
- **Signature**: `type DrawingRole = | 'package' | 'silhouette' | 'visible' | 'hidden' | 'feature' | 'section' | 'break' | 'pivot' | 'linkage' | 'structure' | 'guide' | 'construction' | 'material'`
- **Summary**: What an item is for; export layers and line types derive from it.

### DrawingSource

- **Kind**: `interface`
- **Signature**: `interface DrawingSource { title; url?; note? }`
- **Summary**: Where a drawing fact comes from; drawings store links and notes, never images.

| Member | Required | Type |
|---|---|---|
| `title` | yes | `string` |
| `url` | no | `string` |
| `note` | no | `string` |

### DrawingView

- **Kind**: `type`
- **Signature**: `type DrawingView = BaseView | DetailView | ExplodeView`

### drawingViewFrame

- **Kind**: `function`
- **Signature**: `(view: BaseView) => { readonly frame: ViewFrame; readonly depth: number; }`
- **Summary**: The frame of a drawing view and the depth of its plane: section planes read like the matching ortho view and sit at their station along its toward axis, so `fromView(frame, p, depth)` is the world poi

### DrawnDimension

- **Kind**: `interface`
- **Signature**: `interface DrawnDimension { kind; measure; refs; value }`
- **Summary**: A measured value.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'dimension'` |
| `measure` | yes | `'distance' \| 'dx' \| 'dy' \| 'angle' \| 'radius'` |
| `refs` | yes | `readonly string[]` |
| `value` | yes | `number` |

### DrawnLine

- **Kind**: `interface`
- **Signature**: `interface DrawnLine { kind; curve; closed?; continuity?; inset? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'curve'` |
| `curve` | yes | `CurveSpec` |
| `closed` | no | `boolean` |
| `continuity` | no | `'G0' \| 'G1' \| 'G2'` |
| `inset` | no | `number` |

### DrawnNote

- **Kind**: `interface`
- **Signature**: `interface DrawnNote { kind; refs; text; at?; balloon?; deviation? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'note'` |
| `refs` | yes | `readonly string[]` |
| `text` | yes | `string` |
| `at` | no | `Point2` |
| `balloon` | no | `boolean` |
| `deviation` | no | `number` |

### DrawnPoint

- **Kind**: `interface`
- **Signature**: `interface DrawnPoint { kind; at; depth? }`
- **Summary**: A hard point or pivot; `depth` (along the view's toward axis) makes it a 3D point.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'point'` |
| `at` | yes | `Point2` |
| `depth` | no | `number` |

### DrawnTable

- **Kind**: `interface`
- **Signature**: `interface DrawnTable { kind; columns; rows }`
- **Summary**: A table listed under its view like notes.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'table'` |
| `columns` | yes | `readonly string[]` |
| `rows` | yes | `readonly (readonly (string \| number)[])[]` |

### EDGE_KIND

- **Kind**: `const`
- **Signature**: `{ readonly boundary: 1; readonly seam: 2; readonly hard: 4; readonly crease: 8; readonly smooth: 16; }`
- **Summary**: Bits of `edgeKinds`.

### EDGE_SEAM

- **Kind**: `const`
- **Signature**: `2`

### EDGE_SHARP

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Edge intent flags.

### edgeKinds

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, normals: NormalMode) => Uint8Array`
- **Summary**: The derived per-edge classification (`EDGE_KIND` bits, indexed by edge id) under the export normal mode, for inspection and tests: the export normal groups and the UV planners read its single-edge que

### edgeSharpness

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, e: number, fallback?: number) => number`
- **Summary**: Crease strength of an edge: infinite on an open boundary, 0 when smooth.

### EditMesh

- **Kind**: `class`
- **Signature**: `class EditMesh { reserve(), isVertexAlive(), isFaceAlive(), isEdgeAlive(), addVertex(), removeVertex(), setPosition(), findHalf() }`
- **Summary**: Editable manifold polygon mesh: paired half-edges (twin = h ^ 1, edge = h >> 1), n-gon faces and per-corner channels.

### encodeSnapshot

- **Kind**: `function`
- **Signature**: `(source: EditMesh) => Uint8Array`
- **Summary**: Encode the canonical (compacted) form of a mesh.

### evenOddFill

- **Kind**: `function`
- **Signature**: `(segments: readonly Segment2[]) => Result<Point2[], ModelingError>`
- **Summary**: Even-odd fill of a set of closed outlines given as unordered segments, as counter-clockwise triangles (flattened `[a, b, c, ...]`).

### ExplodeView

- **Kind**: `interface`
- **Signature**: `interface ExplodeView { id; of; explode }`
- **Summary**: The parent view's plane with its parts moved apart by `explodeDrawing`: the view's items are derived (outlines painted back to front, balloons, bill of materials) and it holds no hidden-line removal.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `of` | yes | `string` |
| `explode` | yes | `ExplodeOptions` |

### exportMesh

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options?: ExportOptions) => Result<ExportResult, ModelingError>`
- **Summary**: Export a compacted mesh to an immutable MeshAsset.

### ExtrudeContourOptions

- **Kind**: `interface`
- **Signature**: `interface ExtrudeContourOptions { depth; grow? }`

| Member | Required | Type |
|---|---|---|
| `depth` | yes | `readonly [number, number]` |
| `grow` | no | `number` |

### extrudeDrawingContour

- **Kind**: `function`
- **Signature**: `(m: Model, d: Drawing, id: string, options: ExtrudeContourOptions & { readonly label?: string; readonly tag?: string; readonly material?: string; }) => OpReport`
- **Summary**: Extrude a closed curve item of a drawing along its ortho view axis.

### FACE_EDGE_ROUND

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Edge treatment (a bevel's round or chamfer, a surface blend band): not panel skin.

### FACE_FLOAT

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: A floating detail shell: booleans carry it untouched, the bake reads it as a floater.

### FACE_MIRRORED

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Face flags.

### FACE_SURFACE_TRIM

- **Kind**: `const`
- **Signature**: `32`
- **Summary**: A cell `m.surface` cut along a trim loop.

### FacePick

- **Kind**: `interface`
- **Signature**: `interface FacePick { faces?; rays?; boxes? }`
- **Summary**: Element picks of a human: face ids, rays (clicks) and box selects; the result is their union.

| Member | Required | Type |
|---|---|---|
| `faces` | no | `readonly number[]` |
| `rays` | no | `readonly PickRay[]` |
| `boxes` | no | `readonly PickBox[]` |

### FILL_WORK_LIMIT

- **Kind**: `const`
- **Signature**: `4000000`
- **Summary**: Work bound of the scanline fill (slabs x crossing segments).

### flagSharpness

- **Kind**: `function`
- **Signature**: `(flags: number, fallback?: number) => number`
- **Summary**: The sharpness a flag byte stores (`fallback` for a flagged edge with no level, 0 for a smooth edge).

### fromPlane

- **Kind**: `function`
- **Signature**: `(frame: PlaneFrame, p: Point2, lift?: number) => Tuple3`

### fromView

- **Kind**: `function`
- **Signature**: `(view: OrthoView | ViewFrame, uv: Point2, w: number) => Tuple3`
- **Summary**: World point of view coordinates `(u, v)` at depth `w`.

### FXEM_VERSION

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: FXEM snapshot format version written into the header.

### Generations

- **Kind**: `interface`
- **Signature**: `interface Generations { vertices; faces; replaceEpoch }`
- **Summary**: Slot allocation counts of a mesh at one point in time, for the monotonic check.

| Member | Required | Type |
|---|---|---|
| `vertices` | yes | `Uint32Array` |
| `faces` | yes | `Uint32Array` |
| `replaceEpoch` | yes | `number` |

### generationsOf

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh) => Generations`

### growOutline

- **Kind**: `function`
- **Signature**: `(points: readonly Point2[], distance: number) => Point2[]`
- **Summary**: Offset a counter-clockwise outline outward by `distance` (miter joins, each miter limited to 4x the distance).

### growStrands

- **Kind**: `function`
- **Signature**: `(m: Model, faces: FaceSelector, options: StrandsOptions & { readonly label?: string; }) => OpReport`
- **Summary**: Grow hair-card / strand array from a face region along an authored path.

### intersectThreeView

- **Kind**: `function`
- **Signature**: `(m: Model, d: Drawing, ids: readonly string[], options?: ThreeViewOptions) => OpReport`
- **Summary**: Intersect two or three ortho-view contours of a drawing into a 3D hull blockout.

### InvariantCode

- **Kind**: `type`
- **Signature**: `type InvariantCode = | 'twin' | 'face-loop' | 'edge-index' | 'dead-reference' | 'free-list' | 'corner-storage' | 'generation'`
- **Summary**: Kernel invariant families checked by `debugValidate` (design 15).

### InvariantViolation

- **Kind**: `interface`
- **Signature**: `interface InvariantViolation { code; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `InvariantCode` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### isOrthoView

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is OrthoView`

### isSelector

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is Selector<Domain>`

### jaccard

- **Kind**: `function`
- **Signature**: `(a: Iterable<number>, b: Iterable<number>) => number`
- **Summary**: Jaccard index of two id sets; two empty sets are equal (1).

### liftedFaceTriangles

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, faces: readonly number[], lift: number) => number[]`
- **Summary**: Triangle-list positions of the faces, lifted `lift` meters along each face normal so an overlay drawn over the mesh wins the depth test (selection highlights).

### LodTopology

- **Kind**: `interface`
- **Signature**: `interface LodTopology { lod; freeChains; nonManifoldEdges; boundarySetEqualsLod0 }`

| Member | Required | Type |
|---|---|---|
| `lod` | yes | `number` |
| `freeChains` | yes | `number` |
| `nonManifoldEdges` | yes | `number` |
| `boundarySetEqualsLod0` | yes | `boolean` |

### lodTopologyReport

- **Kind**: `function`
- **Signature**: `(lods: readonly MeshAsset[]) => LodTopology[]`
- **Summary**: Topology of each LOD after welding bitwise-equal positions, so seams that only split vertices (normals, UVs, sections) stay closed.

### lookFrame

- **Kind**: `function`
- **Signature**: `(toward: Tuple3, up?: Tuple3) => ViewFrame | undefined`
- **Summary**: The right-handed frame of a viewer standing on the `toward` side of the subject, its image up as close to `up` (default +Y) as the direction allows; undefined when `toward` is zero, not finite or para

### LowpolyIssueCode

- **Kind**: `type`
- **Signature**: `type LowpolyIssueCode = 'not-closed' | 'over-budget'`

### LowpolyLost

- **Kind**: `interface`
- **Signature**: `interface LowpolyLost { labels; materials; corners; roles; seams; bySource }`
- **Summary**: What the voxel union rebuilt away, as a net count (input minus rebuilt output).

| Member | Required | Type |
|---|---|---|
| `labels` | yes | `Readonly<Record<string, number>>` |
| `materials` | yes | `Readonly<Record<string, number>>` |
| `corners` | yes | `Readonly<Record<string, number>>` |
| `roles` | yes | `Readonly<Record<string, number>>` |
| `seams` | yes | `number` |
| `bySource` | yes | `Readonly< Record< string, { readonly labels: number; readonly materials: number; readonly corners: …` |

### LowpolyOptions

- **Kind**: `interface`
- **Signature**: `interface LowpolyOptions { union?; targetFaces; hardAngle?; silhouette?; slivers?; quads?; uv?; tags?, … (+1) }`
- **Summary**: `m.lowpoly`: one unioned, simplified, mostly-quad shell per rigid part set.

| Member | Required | Type |
|---|---|---|
| `union` | no | `{ readonly mode?: 'auto' \| 'exact' \| 'voxel'; readonly voxelSize?: number }` |
| `targetFaces` | yes | `number` |
| `hardAngle` | no | `number` |
| `silhouette` | no | `{ readonly views: readonly PerspectiveView[]; readonly weight?: number; }` |
| `slivers` | no | `number` |
| `quads` | no | `QuadOptions \| false` |
| `uv` | no | `Omit<AutoUvOptions, 'respectSharp'>` |
| `tags` | no | `{ readonly groupPrefix: string; readonly preserveGroups?: boolean }` |
| `roles` | no | `'form'` |

### LowpolySlivers

- **Kind**: `interface`
- **Signature**: `interface LowpolySlivers { width; found; removed; kept; maxMove; volumeChange }`
- **Summary**: What the sliver pass did: found before, removed, left, the largest move and the volume change.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `found` | yes | `number` |
| `removed` | yes | `number` |
| `kept` | yes | `number` |
| `maxMove` | yes | `number` |
| `volumeChange` | yes | `number` |

### maskIoU

- **Kind**: `function`
- **Signature**: `(a: Uint8Array, b: Uint8Array) => Result<MaskIoU, ModelingError>`
- **Summary**: Intersection over union of two boolean masks of equal size; two empty masks score 1.

### MaskIoU

- **Kind**: `interface`
- **Signature**: `interface MaskIoU { iou; onlyA; onlyB }`
- **Summary**: Overlap of two equal-size boolean masks (nonzero = inside): IoU and the cells only one holds.

| Member | Required | Type |
|---|---|---|
| `iou` | yes | `number` |
| `onlyA` | yes | `number` |
| `onlyB` | yes | `number` |

### massProperties

- **Kind**: `function`
- **Signature**: `(source: { readonly editMesh: EditMesh; readonly poisoned?: ModelingError | undefined; }, options: { readonly density: number; readonly faces?: FaceSelector; }) => Result<MassProperties, ModelingErro…`
- **Summary**: Volume, mass, centre of mass and inertia (about the centre of mass) of a session's closed solid at uniform `density` (kg/m^3), or of the closed shells the `faces` select.

### MassProperties

- **Kind**: `interface`
- **Signature**: `interface MassProperties { volume; area; mass; centroid; inertia; shells }`
- **Summary**: Mass properties of a closed solid at uniform density.

| Member | Required | Type |
|---|---|---|
| `volume` | yes | `number` |
| `area` | yes | `number` |
| `mass` | yes | `number` |
| `centroid` | yes | `Tuple3` |
| `inertia` | yes | `readonly [Tuple3, Tuple3, Tuple3]` |
| `shells` | yes | `number` |

### MAX_CHECKPOINTS

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Checkpoints retained per captured session.

### MAX_STEP_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Step snapshots retained per captured session, in FXEM bytes.

### measureSeamVisibility

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options?: SeamVisibilityOptions) => Result<SeamVisibilityReport, ModelingError>`
- **Summary**: Proxy for how well the UV seams are hidden: for each seam edge (interior edge whose two sides disagree on a corner value of the channel) the share of the viewpoints that face it and cannot see its mid

### measureShutLines

- **Kind**: `function`
- **Signature**: `(source: EditMesh | ShutLineMeshSource, options: ShutLineMeasureOptions, drawingsArg?: readonly ResolvedDrawing[]) => Result<ShutLineMeasurementReport, ModelingError>`
- **Summary**: Pure geometric shut-line and clearance measurement: samples seam stations, measures theoretical and visual two-side gaps, signed/bisector flush step, parallelism, symmetry delta, curve break deviation

### measureUv

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, channel?: CornerChannelName) => Result<UvMeasurement, ModelingError>`
- **Summary**: Measure a UV channel using the Rust WASM kernel.

### MeshDiff

- **Kind**: `interface`
- **Signature**: `interface MeshDiff { identical; counts; closed; volume; area; bounds; hausdorff; faces, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `identical` | yes | `boolean` |
| `counts` | yes | `{ readonly faces: Delta; readonly edges: Delta; readonly vertices: Delta; readonly triangles: Delta…` |
| `closed` | yes | `{ readonly a: boolean; readonly b: boolean }` |
| `volume` | yes | `Delta` |
| `area` | yes | `Delta` |
| `bounds` | yes | `{ readonly a: readonly number[]; readonly b: readonly number[]; readonly frame: readonly number[]; }` |
| `hausdorff` | yes | `{ readonly ab: number; readonly ba: number; readonly max: number; readonly sampled: boolean; }` |
| `faces` | yes | `{ readonly unchanged: number; readonly moved: number; readonly added: number; readonly removed: num…` |
| `provenance` | yes | `readonly ProvenanceDiff[]` |
| `tags` | yes | `readonly ({ readonly tag: string } & Delta)[]` |
| `materials` | yes | `readonly ({ readonly material: string } & Delta)[]` |
| `differences` | yes | `readonly MeshDifference[]` |
| `differencesTotal` | yes | `number` |

### MeshDifference

- **Kind**: `interface`
- **Signature**: `interface MeshDifference { reason; detail; elementA?; elementB? }`

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `MeshDiffReason` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |
| `elementA` | no | `DiffElement` |
| `elementB` | no | `DiffElement` |

### MeshDiffReason

- **Kind**: `type`
- **Signature**: `type MeshDiffReason = | 'count' | 'closed' | 'volume' | 'bounds' | 'group' | 'tag' | 'material' | 'face-added' | 'face-removed' | 'face-moved'`
- **Summary**: Why two mesh states differ; one entry per fact.

### meshQuality

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, faces: readonly number[], limits?: Partial<MeshQualityLimits>, flow?: readonly ResolvedFlowGuide[]) => Result<MeshQualityReport, ModelingError>`

### meshVolume

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh) => number`
- **Summary**: Signed volume of a closed, consistently oriented mesh (outward normals give a positive value).

### NearestPoint

- **Kind**: `interface`
- **Signature**: `interface NearestPoint { triangle; u; v; distanceSquared }`

| Member | Required | Type |
|---|---|---|
| `triangle` | yes | `number` |
| `u` | yes | `number` |
| `v` | yes | `number` |
| `distanceSquared` | yes | `number` |

### NONE

- **Kind**: `const`
- **Signature**: `-1`
- **Summary**: Absent element reference in every topology array.

### ORTHO_VIEW_NAMES

- **Kind**: `const`
- **Signature**: `readonly OrthoView[]`

### ORTHO_VIEWS

- **Kind**: `const`
- **Signature**: `Readonly<Record<OrthoView, ViewFrame>>`
- **Summary**: Frames of the orthographic views; `model.render` orients its cameras with them.

### OrthoView

- **Kind**: `type`
- **Signature**: `type OrthoView = 'front' | 'back' | 'right' | 'left' | 'top' | 'bottom'`
- **Summary**: The six orthographic views of a drawing sheet (Y up, the subject's front faces +Z).

### outlineDeviation

- **Kind**: `function`
- **Signature**: `(samples: readonly Point2[], outline: readonly Point2[], closed?: boolean) => number`
- **Summary**: Largest distance from any sample to the outline (closed, default) or line (open).

### Overlay

- **Kind**: `interface`
- **Signature**: `interface Overlay { kind; mesh; legend }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `OverlayKind` |
| `mesh` | yes | `MeshAsset` |
| `legend` | yes | `readonly OverlayLegendEntry[]` |

### OVERLAY_KINDS

- **Kind**: `const`
- **Signature**: `readonly OverlayKind[]`

### OverlayKind

- **Kind**: `type`
- **Signature**: `type OverlayKind = 'tags' | 'roles' | 'elementIds' | 'sharp' | 'seams' | 'normals' | 'edges'`
- **Summary**: Closed set of overlay projections derived from an editable mesh.

### OverlayLegendEntry

- **Kind**: `interface`
- **Signature**: `interface OverlayLegendEntry { label; color; faces }`

| Member | Required | Type |
|---|---|---|
| `label` | yes | `string` |
| `color` | yes | `readonly [number, number, number, number]` |
| `faces` | yes | `number` |

### overlayMesh

- **Kind**: `function`
- **Signature**: `(attributes: VertexAttributeMap, topology: "triangle-list" | "line-list", options?: { readonly indices?: readonly number[]; readonly slot?: string; }) => Result<MeshAsset, ModelingError>`
- **Summary**: A vertex-colored overlay mesh in the Engine's canonical vertex layout: every attribute of Geometry's default map that the overlay lacks (normal, uv, tangent) is zero-filled from that map's projection,

### PanelLineOptions

- **Kind**: `interface`
- **Signature**: `interface PanelLineOptions { width; depth; profile? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `depth` | yes | `number` |
| `profile` | no | `PanelProfile` |

### PanelProfile

- **Kind**: `type`
- **Signature**: `type PanelProfile = 'square' | 'v' | 'u'`
- **Summary**: Cross-section of a panel line: flat floor and walls, a V, or a rounded U.

### PART_ROLES

- **Kind**: `const`
- **Signature**: `readonly PartRole[]`

### partRole

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, f: number) => PartRole`

### PerspectiveView

- **Kind**: `interface`
- **Signature**: `interface PerspectiveView { eye; target; up?; fovY?; pixels? }`
- **Summary**: A pinhole camera at `eye` looking at `target` (gameplay views): `up` (default +Y) orients the image, `fovY` is the vertical field of view in degrees (default 50), and the image is `pixels` square (def

| Member | Required | Type |
|---|---|---|
| `eye` | yes | `Tuple3` |
| `target` | yes | `Tuple3` |
| `up` | no | `Tuple3` |
| `fovY` | no | `number` |
| `pixels` | no | `number` |

### PickBox

- **Kind**: `interface`
- **Signature**: `interface PickBox { center; right; up; halfWidth; halfHeight; direction; visible? }`
- **Summary**: A box select in a view: the rectangle `center +- right * halfWidth +- up * halfHeight` swept along the view `direction`.

| Member | Required | Type |
|---|---|---|
| `center` | yes | `Tuple3` |
| `right` | yes | `Tuple3` |
| `up` | yes | `Tuple3` |
| `halfWidth` | yes | `number` |
| `halfHeight` | yes | `number` |
| `direction` | yes | `Tuple3` |
| `visible` | no | `boolean` |

### pickFaces

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, pick: FacePick) => Result<number[], ModelingError>`
- **Summary**: Resolve human picks to face ids of `mesh` (ascending): listed ids, the first face each ray hits, and the faces inside each box select.

### PickRay

- **Kind**: `interface`
- **Signature**: `interface PickRay { origin; direction }`
- **Summary**: A world-space ray; the first face it hits is picked.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `Tuple3` |
| `direction` | yes | `Tuple3` |

### PipeBendOptions

- **Kind**: `interface`
- **Signature**: `interface PipeBendOptions { radius; segments?; nodes? }`
- **Summary**: Circular elbows at the degree-two nodes of a pipe network.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `segments` | no | `number` |
| `nodes` | no | `readonly number[]` |

### PipeNetworkOptions

- **Kind**: `interface`
- **Signature**: `interface PipeNetworkOptions { nodes; edges; radius; nodeRadius?; edgeRadius?; ringSegments?; strutSegments?; levels?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `nodes` | yes | `readonly Tuple3[]` |
| `edges` | yes | `readonly (readonly [number, number])[]` |
| `radius` | yes | `number` |
| `nodeRadius` | no | `readonly number[]` |
| `edgeRadius` | no | `readonly (number \| readonly [number, number])[]` |
| `ringSegments` | no | `number` |
| `strutSegments` | no | `number` |
| `levels` | no | `number` |
| `weld` | no | `PipeWeldOptions` |
| `bend` | no | `PipeBendOptions` |

### PipeWeldOptions

- **Kind**: `interface`
- **Signature**: `interface PipeWeldOptions { radius; segments?; end? }`
- **Summary**: Hard joint: tubes unioned by exact boolean, rolling-ball fillet along each intersection curve.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `segments` | no | `number` |
| `end` | no | `'miter' \| 'cope'` |

### planeFrame

- **Kind**: `function`
- **Signature**: `(point: Tuple3, normal: Tuple3) => PlaneFrame`

### projectOverlay

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, kind: OverlayKind, bounds?: readonly number[]) => Result<Overlay, ModelingError>`
- **Summary**: Project author facts that a MeshAsset cannot carry (tags, roles, element ids, edge intent, face normals) into ordinary vertex-colored or line-list meshes a preview can draw over the exported mesh.

### ProvenanceDiff

- **Kind**: `interface`
- **Signature**: `interface ProvenanceDiff { label; role; tags; a; b; unchanged; moved; added, … (+1) }`
- **Summary**: Faces of one provenance (label and role, or tag set when unlabeled) on both sides.

| Member | Required | Type |
|---|---|---|
| `label` | yes | `string` |
| `role` | yes | `string` |
| `tags` | yes | `readonly string[]` |
| `a` | yes | `number` |
| `b` | yes | `number` |
| `unchanged` | yes | `number` |
| `moved` | yes | `number` |
| `added` | yes | `number` |
| `removed` | yes | `number` |

### RayHit

- **Kind**: `interface`
- **Signature**: `interface RayHit { triangle; t; u; v }`

| Member | Required | Type |
|---|---|---|
| `triangle` | yes | `number` |
| `t` | yes | `number` |
| `u` | yes | `number` |
| `v` | yes | `number` |

### regen

- **Kind**: `function`
- **Signature**: `<P>(job: (params: P) => Model, paramSets: readonly P[], options?: RegenOptions) => Result<RegenReport, ModelingError>`
- **Summary**: Rebuild gate: run `job` once per parameter set and compare every run with the first.

### RegenFinding

- **Kind**: `interface`
- **Signature**: `interface RegenFinding { step; opIndex; op; label?; paramSet; reason; expected; actual, … (+1) }`
- **Summary**: One unstable step: located by journal index, with the baseline and the observed fact.

| Member | Required | Type |
|---|---|---|
| `step` | yes | `number` |
| `opIndex` | yes | `number` |
| `op` | yes | `string` |
| `label` | no | `string` |
| `paramSet` | yes | `number` |
| `reason` | yes | `RegenReason` |
| `expected` | yes | `string` |
| `actual` | yes | `string` |
| `message` | yes | `string` |

### RegenOptions

- **Kind**: `interface`
- **Signature**: `interface RegenOptions { scaling? }`
- **Summary**: Optional declarations of what may legitimately change between parameter sets.

| Member | Required | Type |
|---|---|---|
| `scaling` | no | `readonly string[]` |

### RegenReason

- **Kind**: `type`
- **Signature**: `type RegenReason = | 'op-sequence' | 'op-status' | 'selector-text' | 'selector-count' | 'selector-provenance' | 'selector-signature' | 'selector-truncated' | 'run-failed' | 'diff-failed' | 'provenanc…`
- **Summary**: Why a step is named unstably between the baseline run and another parameter set.

### RegenReport

- **Kind**: `interface`
- **Signature**: `interface RegenReport { pass; runs; selectorCounts; findings }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `runs` | yes | `readonly RegenRun[]` |
| `selectorCounts` | yes | `readonly { readonly opIndex: number; readonly matched: readonly number[]; }[]` |
| `findings` | yes | `readonly RegenFinding[]` |

### RegenRun

- **Kind**: `interface`
- **Signature**: `interface RegenRun { paramSet; operations; faces; poisoned? }`

| Member | Required | Type |
|---|---|---|
| `paramSet` | yes | `number` |
| `operations` | yes | `number` |
| `faces` | yes | `number` |
| `poisoned` | no | `string` |

### resolveCurveSpec

- **Kind**: `function`
- **Signature**: `(spec: CurveSpec, options?: { readonly closed?: boolean; readonly tolerance?: number; }) => Result<ResolvedCurve, ModelingError>`
- **Summary**: Resolve a curve spec to points, open or `closed`, within `tolerance` (default 2 mm): `polyline` keeps its points, `spline` samples the centripetal Catmull-Rom through them until the chord error is wit

### ResolvedCurve

- **Kind**: `interface`
- **Signature**: `interface ResolvedCurve { kind; closed; points; deviation; tolerance; bounds }`
- **Summary**: A resolved curve: its points (counter-clockwise when closed) and how far they stay from the input.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `CurveSpec['kind']` |
| `closed` | yes | `boolean` |
| `points` | yes | `readonly Point2[]` |
| `deviation` | yes | `number` |
| `tolerance` | yes | `number` |
| `bounds` | yes | `readonly [number, number, number, number]` |

### ResolvedDrawing

- **Kind**: `interface`
- **Signature**: `interface ResolvedDrawing { name; sources; views; items; curves; hatches; dimensions }`
- **Summary**: A drawing with every curve sampled in its view and every dimension's drawn span.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `sources` | yes | `readonly DrawingSource[]` |
| `views` | yes | `readonly DrawingView[]` |
| `items` | yes | `readonly DrawingItem[]` |
| `curves` | yes | `readonly { readonly id: string; readonly view: string; readonly role: DrawingRole; readonly closed:…` |
| `hatches` | yes | `readonly { readonly view: string; readonly segments: readonly Segment2[] }[]` |
| `dimensions` | yes | `readonly { readonly id: string; readonly view: string; readonly measure: DrawnDimension['measure'];…` |

### resolveDrawing

- **Kind**: `function`
- **Signature**: `(d: Drawing) => Result<ResolvedDrawing, ModelingError>`
- **Summary**: Validate a drawing (unique ids, known views and refs, links on distinct views, closed unions, finite geometry) and sample its curves.

### rotateMatrix

- **Kind**: `function`
- **Signature**: `(axis: Axis, degrees: number, pivot?: Tuple3) => readonly [number, number, number, number, number, number, number, number, number, number, number, number]`
- **Summary**: Build a 12-element row-major right-handed axis rotation matrix (in degrees) around `pivot`.

### scaleMatrix

- **Kind**: `function`
- **Signature**: `(factor: Tuple3, pivot?: Tuple3) => readonly [number, number, number, number, number, number, number, number, number, number, number, number]`
- **Summary**: Build a 12-element row-major affine scaling matrix around `pivot` (default origin).

### SeamPair

- **Kind**: `interface`
- **Signature**: `interface SeamPair { id; parts; mirror?; break?; clearance? }`
- **Summary**: Pure geometric seam specification between two panels (named by face tags).

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `parts` | yes | `readonly [string, string]` |
| `mirror` | no | `string` |
| `break` | no | `{ readonly drawing: string; readonly item: string }` |
| `clearance` | no | `boolean \| { readonly min?: number }` |

### sectionSegments

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, frame: PlaneFrame, tolerance: number) => Segment2[]`
- **Summary**: Boundary edges of `mesh` that lie on the plane (both ends within `tolerance`), in plane coordinates: after a plane cut they outline the section.

### Segment2

- **Kind**: `type`
- **Signature**: `type Segment2 = readonly [Point2, Point2]`
- **Summary**: A 2D segment `[a, b]`.

### SelectorSynthesis

- **Kind**: `interface`
- **Signature**: `interface SelectorSynthesis { expression; jaccard; picked; matched; common; atoms; fallback; alternatives }`

| Member | Required | Type |
|---|---|---|
| `expression` | yes | `string` |
| `jaccard` | yes | `number` |
| `picked` | yes | `number` |
| `matched` | yes | `number` |
| `common` | yes | `number` |
| `atoms` | yes | `readonly SynthesisAtom[]` |
| `fallback` | yes | `boolean` |
| `alternatives` | yes | `readonly { readonly expression: string; readonly jaccard: number }[]` |

### ShutLineMeasurementReport

- **Kind**: `interface`
- **Signature**: `interface ShutLineMeasurementReport { rows }`

| Member | Required | Type |
|---|---|---|
| `rows` | yes | `readonly ShutLineMeasurementRow[]` |

### ShutLineMeasurementRow

- **Kind**: `interface`
- **Signature**: `interface ShutLineMeasurementRow { id; parts; measured; unmeasuredReason?; samples; skipped; coverage; declaredLength?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `parts` | yes | `readonly [string, string]` |
| `measured` | yes | `boolean` |
| `unmeasuredReason` | no | `UnmeasuredSeamReason` |
| `samples` | yes | `number` |
| `skipped` | yes | `number` |
| `coverage` | yes | `number` |
| `declaredLength` | no | `number` |
| `measuredLength` | no | `number` |
| `uncovered` | no | `readonly ShutLineUncovered[]` |
| `gap` | no | `ShutLineStats` |
| `visualGap` | no | `ShutLineStats` |
| `flush` | no | `number` |
| `parallelism` | no | `number` |
| `symmetryDelta` | no | `number` |
| `worst` | no | `{ readonly at: Tuple3; readonly gap: number; readonly flush: number }` |
| `break` | no | `{ readonly max: number; readonly back: number; readonly coverage: number }` |
| `clearance` | no | `{ readonly distance: number; readonly at: Tuple3 }` |

### ShutLineMeasureOptions

- **Kind**: `interface`
- **Signature**: `interface ShutLineMeasureOptions { table; step?; reach?; ends?; drawings? }`

| Member | Required | Type |
|---|---|---|
| `table` | yes | `readonly SeamPair[]` |
| `step` | no | `number` |
| `reach` | no | `number` |
| `ends` | no | `number` |
| `drawings` | no | `readonly ResolvedDrawing[]` |

### ShutLineStats

- **Kind**: `interface`
- **Signature**: `interface ShutLineStats { min; max; mean; p10; median; p90 }`

| Member | Required | Type |
|---|---|---|
| `min` | yes | `number` |
| `max` | yes | `number` |
| `mean` | yes | `number` |
| `p10` | yes | `number` |
| `median` | yes | `number` |
| `p90` | yes | `number` |

### ShutLineUncovered

- **Kind**: `interface`
- **Signature**: `interface ShutLineUncovered { from; to; length }`

| Member | Required | Type |
|---|---|---|
| `from` | yes | `Tuple3` |
| `to` | yes | `Tuple3` |
| `length` | yes | `number` |

### silhouetteIoU

- **Kind**: `function`
- **Signature**: `(subject: Model | Uint8Array, view: OrthoView | PerspectiveView, reference: readonly Point2[] | Model | Uint8Array, cell?: number) => Result<MaskIoU, ModelingError>`
- **Summary**: Silhouette overlap of a session (or FXEM snapshot) with a reference: an outline drawn in an ortho view, or another session or snapshot (the high a low is checked against).

### StrandsOptions

- **Kind**: `interface`
- **Signature**: `interface StrandsOptions { count; path; comb; combFrame?; rootFaces?; scale?; vary?; seed? }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `path` | yes | `readonly Tuple3[]` |
| `comb` | yes | `Tuple3` |
| `combFrame` | no | `'surface' \| 'world'` |
| `rootFaces` | no | `number` |
| `scale` | no | `number \| readonly number[]` |
| `vary` | no | `{ readonly length?: readonly [number, number]; readonly turn?: number }` |
| `seed` | no | `number` |

### SupportLoopOptions

- **Kind**: `interface`
- **Signature**: `interface SupportLoopOptions { offset }`

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number \| readonly number[]` |

### sweepOverlap

- **Kind**: `function`
- **Signature**: `(a: SweptVolume, b: SweptVolume) => Result<SweepOverlap, ModelingError>`
- **Summary**: The cells two sweeps of one voxel size share.

### SweepOverlap

- **Kind**: `interface`
- **Signature**: `interface SweepOverlap { count; volume; bounds; centroid }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `volume` | yes | `number` |
| `bounds` | yes | `readonly [Tuple3, Tuple3] \| null` |
| `centroid` | yes | `Tuple3 \| null` |

### SweptVolume

- **Kind**: `class`
- **Signature**: `class SweptVolume { has(), union(), sdf() }`
- **Summary**: The space parts occupy along a motion: the cells of the world lattice of spacing `voxel` (cell (i, j, k) is the cube from (i, j, k) * voxel to (i + 1, j + 1, k + 1) * voxel).

### SynthesisAtom

- **Kind**: `interface`
- **Signature**: `interface SynthesisAtom { kind; expression }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `SynthesisAtomKind` |
| `expression` | yes | `string` |

### SynthesisAtomKind

- **Kind**: `type`
- **Signature**: `type SynthesisAtomKind = 'tag' | 'role' | 'material' | 'mirrored' | 'region' | 'direction'`
- **Summary**: Stability class of an atom, cheapest first: the rank decides between equal results.

### SynthesisOptions

- **Kind**: `interface`
- **Signature**: `interface SynthesisOptions { maxAtoms?; beam? }`

| Member | Required | Type |
|---|---|---|
| `maxAtoms` | no | `number` |
| `beam` | no | `number` |

### synthesizeSelector

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, faces: readonly number[], options?: SynthesisOptions) => Result<SelectorSynthesis, ModelingError>`
- **Summary**: Synthesize the shortest `sel.*` expression whose result equals the picked faces (design 12): atoms are the picks' tags, createdBy roles, materials, mirroring, direction extremes and facings, and sharp

### TABLE_CELL_LIMIT

- **Kind**: `const`
- **Signature**: `4000`
- **Summary**: Cells (headers included) of all tables of one drawing.

### TEXT_CHARACTERS

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Characters the stroke font draws (lowercase letters map to capitals).

### TextOptions

- **Kind**: `interface`
- **Signature**: `interface TextOptions { height?; weight?; tracking?; align?; slant? }`

| Member | Required | Type |
|---|---|---|
| `height` | no | `number` |
| `weight` | no | `number` |
| `tracking` | no | `number` |
| `align` | no | `'left' \| 'center'` |
| `slant` | no | `number` |

### textRegion

- **Kind**: `function`
- **Signature**: `(text: string, options?: TextOptions & Pick<OffsetOptions, "tolerance" | "compute" | "arcTolerance">) => Result<RegionResult, ModelingError>`
- **Summary**: Filled outlines of one line of text (`region2d.stroke` of its strokes, round ends).

### textStrokes

- **Kind**: `function`
- **Signature**: `(text: string, options?: TextOptions) => Result<Point2[][], ModelingError>`
- **Summary**: Stroke polylines of one line of text; the baseline is y = 0.

### thinHole

- **Kind**: `function`
- **Signature**: `(options: ThinHoleOptions) => Result<ThinHolePlan, ModelingError>`
- **Summary**: Plan a thin-hole tile: the perforated detail plate, the flat base quad with tile uv0 and the bake settings that follow the C-401 rule.

### thinHoleCheck

- **Kind**: `function`
- **Signature**: `(result: Pick<BakeResult, "textures">, plan: ThinHolePlan, tolerance?: number) => ThinHoleReport`
- **Summary**: Judge a thin-hole bake against its plan.

### ThinHoleOptions

- **Kind**: `interface`
- **Signature**: `interface ThinHoleOptions { width; height; diameter; pitch; pattern?; thickness; mode?; depth?, … (+4) }`
- **Summary**: Thin grille and vent holes as opacity or height recesses (C-401 rule): a hole in a plate a few millimeters thick is not worth real through-geometry in the runtime mesh.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `diameter` | yes | `number` |
| `pitch` | yes | `number` |
| `pattern` | no | `'square' \| 'hex'` |
| `thickness` | yes | `number` |
| `mode` | no | `'opacity' \| 'recess'` |
| `depth` | no | `number` |
| `segments` | no | `number` |
| `resolution` | yes | `number \| readonly [number, number]` |
| `cutoff` | no | `number` |
| `maps` | no | `readonly BakeMapKind[]` |

### ThinHolePlan

- **Kind**: `interface`
- **Signature**: `interface ThinHolePlan { detail; base; settings; mode; width; height; holes; openFraction, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `detail` | yes | `Model` |
| `base` | yes | `Model` |
| `settings` | yes | `BakeSettings & { readonly maps: readonly BakeMapKind[] }` |
| `mode` | yes | `'opacity' \| 'recess'` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `holes` | yes | `readonly (readonly Point2[])[]` |
| `openFraction` | yes | `number` |
| `cutoff` | yes | `number` |

### ThinHoleReport

- **Kind**: `interface`
- **Signature**: `interface ThinHoleReport { pass; mode; expected; measured; maxError; tolerance }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `boolean` |
| `mode` | yes | `'opacity' \| 'recess'` |
| `expected` | yes | `number` |
| `measured` | yes | `readonly number[]` |
| `maxError` | yes | `number` |
| `tolerance` | yes | `number` |

### ThreadGeometry

- **Kind**: `type`
- **Signature**: `type ThreadGeometry = 'cosmetic' | 'modeled'`

### threadRadii

- **Kind**: `function`
- **Signature**: `(spec: ThreadSpec, segments: number) => { bore: number; major: number; root: number; crest: number; }`
- **Summary**: Radii shared by a modeled hole and its bolt.

### threadReach

- **Kind**: `function`
- **Signature**: `(spec: ThreadSpec, segments: number, kind: "groove" | "ridge") => number`
- **Summary**: Axial half extent of the groove or ridge section about its helix center line.

### threadSweep

- **Kind**: `function`
- **Signature**: `(spec: ThreadSpec, kind: "groove" | "ridge", from: number, to: number, segments: number) => SweepOptions`
- **Summary**: Sweep options for the helical groove of a tapped hole or the ridge of a bolt, about the +Y axis through the origin, right-handed, center line from `from` to `to`.

### ThreeViewOptions

- **Kind**: `interface`
- **Signature**: `interface ThreeViewOptions { margin?; clearance?; label?; material? }`

| Member | Required | Type |
|---|---|---|
| `margin` | no | `number` |
| `clearance` | no | `number` |
| `label` | no | `string` |
| `material` | no | `string` |

### toView

- **Kind**: `function`
- **Signature**: `(view: OrthoView | ViewFrame, p: readonly number[]) => Tuple3`
- **Summary**: `[u, v, w]` of a world point in a view.

### transferSelection

- **Kind**: `function`
- **Signature**: `(reference: EditMesh, faces: readonly number[], target: EditMesh) => { readonly faces: number[]; readonly lost: number; }`
- **Summary**: Carry picked faces of a reference state to another build of the same Pack (other parameter values) for the stability check.

### translateMatrix

- **Kind**: `function`
- **Signature**: `(offset: Tuple3) => readonly [number, number, number, number, number, number, number, number, number, number, number, number]`
- **Summary**: Build a 12-element row-major affine translation matrix.

### TriangleBvh

- **Kind**: `class`
- **Signature**: `class TriangleBvh { resetVisits(), dispose(), [Symbol.dispose](), raycast(), nearest(), nearestFiltered() }`

### UnmeasuredSeamReason

- **Kind**: `type`
- **Signature**: `type UnmeasuredSeamReason = 'missing-part' | 'no-stations'`

### UvMeasurement

- **Kind**: `interface`
- **Signature**: `interface UvMeasurement { faceIsland; faceStretch; faceDensity; islands; stretchL2; stretchLinf; areaDistortion; texelDensityDispersion, … (+2) }`
- **Summary**: Distortion facts of a whole UV channel (islands from equal corner values).

| Member | Required | Type |
|---|---|---|
| `faceIsland` | yes | `Int32Array` |
| `faceStretch` | yes | `Float32Array` |
| `faceDensity` | yes | `Float32Array` |
| `islands` | yes | `readonly Omit<UvIslandMetrics, 'iterations' \| 'residual'>[]` |
| `stretchL2` | yes | `number` |
| `stretchLinf` | yes | `number` |
| `areaDistortion` | yes | `number` |
| `texelDensityDispersion` | yes | `number` |
| `flipped` | yes | `number` |
| `zeroArea` | yes | `number` |

### uvOverlapPairs

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, faces: readonly number[], channel?: CornerChannelName) => [number, number][]`
- **Summary**: Pairs of different faces whose `channel` triangles overlap in their interiors (exact 2D predicates, sweep over u).

### validateMesh

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, tolerance: number, options?: ValidateOptions) => ValidationReport`
- **Summary**: Check the half-edge invariants and the geometric facts that the modeling contract relies on, delegating core geometric validation to the Rust kernel.

### ViewFrame

- **Kind**: `interface`
- **Signature**: `interface ViewFrame { right; up; toward }`
- **Summary**: Right-handed view frame: `right` and `up` span the drawing plane, `toward` points from the subject to the viewer (`right x up = toward`).

| Member | Required | Type |
|---|---|---|
| `right` | yes | `Tuple3` |
| `up` | yes | `Tuple3` |
| `toward` | yes | `Tuple3` |
