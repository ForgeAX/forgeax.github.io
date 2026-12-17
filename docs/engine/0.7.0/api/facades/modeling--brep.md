# @forgeax/engine/modeling/brep

> ForgeAX Engine 0.7.0 · Tier: `game` · 223 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/brep';
```

## Exports

### applyPattern

- **Kind**: `function`
- **Signature**: `(base: Shape, tools: readonly Shape[], op?: BooleanOp) => Result<Shape, ModelingError>`
- **Summary**: Applies each tool copy to `base` in order with `op`; stops at the first copy the boolean refuses.

### axisRotation

- **Kind**: `function`
- **Signature**: `(axis: 0 | 1 | 2, angle: number) => Placement["rot"]`
- **Summary**: Rotation about a coordinate axis by `angle` radians (right-handed).

### BlendSide

- **Kind**: `interface`
- **Signature**: `interface BlendSide { surface; reversed; inward }`
- **Summary**: One side of an edge: the face's surface, its orientation, and the unit direction into the face across the edge.

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `Surface` |
| `reversed` | yes | `boolean` |
| `inward` | yes | `P3` |

### BooleanOp

- **Kind**: `type`
- **Signature**: `type BooleanOp = 'union' | 'difference' | 'intersect'`
- **Summary**: Solid boolean operation between two exact B-rep shapes.

### booleanSolids

- **Kind**: `function`
- **Signature**: `(a: Shape, b: Shape, op: BooleanOp) => Result<Shape, ModelingError>`
- **Summary**: Exact solid boolean (`union`, `difference`, `intersect`) delegated to the Rust/WASM kernel.

### box

- **Kind**: `function`
- **Signature**: `(options: BoxOptions) => Result<Shape, ModelingError>`

### BoxOptions

- **Kind**: `interface`
- **Signature**: `interface BoxOptions { size }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `P3` |

### BranchPCurve

- **Kind**: `type`
- **Signature**: `type BranchPCurve = PCurve | { readonly kind: 'lifted'; readonly at: (t: number) => P2 }`
- **Summary**: A trim on one surface: a closed-form `PCurve`, or the lifted closure when the pair has none.

### branchPCurvePoint

- **Kind**: `function`
- **Signature**: `(p: BranchPCurve, t: number) => P2`

### BranchSpan

- **Kind**: `interface`
- **Signature**: `interface BranchSpan { t0; t1; shiftA; shiftB }`
- **Summary**: A piece of a branch inside one sheet of both surfaces; `shiftA`/`shiftB` move its pcurve there.

| Member | Required | Type |
|---|---|---|
| `t0` | yes | `number` |
| `t1` | yes | `number` |
| `shiftA` | yes | `P2` |
| `shiftB` | yes | `P2` |

### BranchSpans

- **Kind**: `interface`
- **Signature**: `interface BranchSpans { cuts; spans }`

| Member | Required | Type |
|---|---|---|
| `cuts` | yes | `readonly SpanCut[]` |
| `spans` | yes | `readonly BranchSpan[]` |

### BREP_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<BrepDetailCode, string>>`
- **Summary**: The next step for each B-rep reason; it replaces the generic outer-code hint in `brepError`.

### BREP_JSON_FORMAT

- **Kind**: `const`
- **Signature**: `"forgeax-brep"`
- **Summary**: Document tag; a reader refuses any other `format` and any `version` it does not know.

### BREP_JSON_VERSION

- **Kind**: `const`
- **Signature**: `1`

### BREP_LIMITS

- **Kind**: `const`
- **Signature**: `{ readonly faces: 4096; readonly edges: 4096; }`
- **Summary**: Largest Shape a session keeps (chosen, not measured; revisit with B-E0f evidence).

### BrepDetailCode

- **Kind**: `type`
- **Signature**: `type BrepDetailCode = | 'brep-bad-argument' | 'brep-pcurve-unsupported' | 'brep-tol-exceeded' | 'brep-index-range' | 'brep-loop-open' | 'brep-edge-use' | 'brep-pcurve-mismatch' | 'brep-vertex-mismatc…`
- **Summary**: The closed list of reasons an exact-stage operation reports; carried in `ModelingError.detail.brep`.

### brepError

- **Kind**: `function`
- **Signature**: `(brep: BrepDetailCode, expected: string, ids?: Readonly<Record<string, unknown>>) => ModelingError`

### brepFail

- **Kind**: `function`
- **Signature**: `<T = never>(brep: BrepDetailCode, expected: string, ids?: Readonly<Record<string, unknown>>) => Result<T, ModelingError>`

### BrepIssue

- **Kind**: `interface`
- **Signature**: `interface BrepIssue { code; message; ids }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `BrepDetailCode` |
| `message` | yes | `string` |
| `ids` | yes | `Readonly<Record<string, number>>` |

### BuildOptions

- **Kind**: `interface`
- **Signature**: `interface BuildOptions { frame?; label?; role? }`
- **Summary**: Placement, naming and tolerance shared by every builder.

| Member | Required | Type |
|---|---|---|
| `frame` | no | `Frame` |
| `label` | no | `string` |
| `role` | no | `string` |

### Camera

- **Kind**: `type`
- **Signature**: `type Camera = | { readonly kind: 'orthographic'; readonly direction: P3 } | { readonly kind: 'perspective'; readonly eye: P3 }`
- **Summary**: An orthographic view along `direction` (from the viewer into the scene) or a perspective eye.

### chamferBetween

- **Kind**: `function`
- **Signature**: `(edge: Curve, t: number, a: BlendSide, b: BlendSide, d: number, tol: number) => Result<EdgeBlend, ModelingError>`
- **Summary**: The equal-distance chamfer of an edge between faces `a` and `b`: the ruled face through the two setback curves at distance `d` from the edge (chord distance on a curved section).

### chamferEdgeGeometry

- **Kind**: `function`
- **Signature**: `(shape: Shape, e: number, d: number) => Result<EdgeBlend, ModelingError>`
- **Summary**: `chamferBetween` for edge `e` of a shape.

### circularPattern

- **Kind**: `function`
- **Signature**: `(tool: Shape, options: CircularPatternOptions) => Result<Shape[], ModelingError>`
- **Summary**: `count` copies of `tool` turned about `axis`; copy 0 is `tool` itself.

### CircularPatternOptions

- **Kind**: `interface`
- **Signature**: `interface CircularPatternOptions { axis; count; sweep? }`

| Member | Required | Type |
|---|---|---|
| `axis` | yes | `PatternLine` |
| `count` | yes | `number` |
| `sweep` | no | `number` |

### classifyOnFace

- **Kind**: `function`
- **Signature**: `(trim: FaceTrim, p: P3, uv?: P2) => TrimClass`
- **Summary**: Class of a 3D point on (or within tolerance of) the face's surface.

### Clearance

- **Kind**: `interface`
- **Signature**: `interface Clearance { kind; gap; errorBound; pointA; pointB; footA; footB; depth, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `ClearanceKind` |
| `gap` | yes | `number` |
| `errorBound` | yes | `number` |
| `pointA` | yes | `P3` |
| `pointB` | yes | `P3` |
| `footA` | yes | `Foot` |
| `footB` | yes | `Foot` |
| `depth` | yes | `number` |
| `deepest` | yes | `{ readonly point: P3; readonly of: 'a' \| 'b' } \| undefined` |
| `samples` | yes | `number` |

### clearanceBetween

- **Kind**: `function`
- **Signature**: `(a: Shape, b: Shape, options?: ClearanceOptions) => Result<Clearance, ModelingError>`
- **Summary**: Minimum distance between two closed solids with witness points, and whether they are clear, touching, interfering or nested, delegated to the Rust/WASM kernel.

### ClearanceKind

- **Kind**: `type`
- **Signature**: `type ClearanceKind = 'clear' | 'touching' | 'interfering' | 'contained'`
- **Summary**: `clear`: the solids are apart by `gap > touch`.

### ClearanceOptions

- **Kind**: `interface`
- **Signature**: `interface ClearanceOptions { sampleDepth? }`

| Member | Required | Type |
|---|---|---|
| `sampleDepth` | no | `number` |

### Closest

- **Kind**: `interface`
- **Signature**: `interface Closest { distance; errorBound; point; foot; work }`
- **Summary**: The nearest point of a face, an edge or a shape to a probe point.

| Member | Required | Type |
|---|---|---|
| `distance` | yes | `number` |
| `errorBound` | yes | `number` |
| `point` | yes | `P3` |
| `foot` | yes | `Foot` |
| `work` | yes | `number` |

### closestOnEdge

- **Kind**: `function`
- **Signature**: `(shape: Shape, edge: number, p: P3, _options?: SearchOptions) => Result<Closest, ModelingError>`
- **Summary**: Closest point of one edge to `p`.

### closestOnFace

- **Kind**: `function`
- **Signature**: `(shape: Shape, face: number, p: P3, _options?: SearchOptions) => Result<Closest, ModelingError>`
- **Summary**: Closest point of one face (its trimmed interior and its boundary edges) to `p`.

### closestOnShape

- **Kind**: `function`
- **Signature**: `(shape: Shape, p: P3, options?: SearchOptions) => Result<Closest, ModelingError>`
- **Summary**: Closest point of the whole shape (surface, not solid) to `p`.

### Coedge

- **Kind**: `interface`
- **Signature**: `interface Coedge { edge; reversed; pcurve }`
- **Summary**: One use of an edge by a face; `reversed` traverses the edge from `t1` to `t0`.

| Member | Required | Type |
|---|---|---|
| `edge` | yes | `number` |
| `reversed` | yes | `boolean` |
| `pcurve` | yes | `PCurve` |

### ColliderCandidate

- **Kind**: `type`
- **Signature**: `type ColliderCandidate = | { readonly kind: 'box'; readonly center: P3; readonly half: P3; readonly volumeRatio: number; readonly maxDeviation: number; } | { readonly kind: 'sphere'; readonly center:…`
- **Summary**: `maxDeviation` is measured over the tessellated surface samples only.

### colliderFit

- **Kind**: `function`
- **Signature**: `(shape: Shape, options?: ColliderFitOptions) => Result<ColliderFitReport, ModelingError>`
- **Summary**: Fit box, sphere, capsule, and convex-hull collider candidates to a B-rep shape, delegated to Rust/WASM.

### ColliderFitOptions

- **Kind**: `interface`
- **Signature**: `interface ColliderFitOptions { angle?; chord? }`
- **Summary**: Data-only fit of a B-rep shape by simple collider primitives.

| Member | Required | Type |
|---|---|---|
| `angle` | no | `number` |
| `chord` | no | `number` |

### ColliderFitReport

- **Kind**: `interface`
- **Signature**: `interface ColliderFitReport { shapeVolume; sampleCount; candidates }`

| Member | Required | Type |
|---|---|---|
| `shapeVolume` | yes | `number` |
| `sampleCount` | yes | `number` |
| `candidates` | yes | `readonly ColliderCandidate[]` |

### cone

- **Kind**: `function`
- **Signature**: `(options: ConeOptions) => Result<Shape, ModelingError>`

### ConeOptions

- **Kind**: `interface`
- **Signature**: `interface ConeOptions { radius; height }`
- **Summary**: Base circle at `-height / 2`, apex at `+height / 2`.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `height` | yes | `number` |

### ConstraintInspection

- **Kind**: `interface`
- **Signature**: `interface ConstraintInspection { constraints; byKind; byOrigin; trimmedFaces }`

| Member | Required | Type |
|---|---|---|
| `constraints` | yes | `readonly FeatureConstraint[]` |
| `byKind` | yes | `Readonly<Record<ConstraintKind, number>>` |
| `byOrigin` | yes | `Readonly<Record<ConstraintOrigin, number>>` |
| `trimmedFaces` | yes | `readonly number[]` |

### ConstraintKind

- **Kind**: `type`
- **Signature**: `type ConstraintKind = 'align-tangent' | 'even-count' | 'continue-across'`
- **Summary**: What a quad layout must honour along a B-rep curve.

### ConstraintOrigin

- **Kind**: `type`
- **Signature**: `type ConstraintOrigin = 'trim-loop' | 'sharp-edge' | 'g1-chain'`
- **Summary**: Which B-rep fact produced the constraint; informational, for inspection and tests.

### constraintsOfFace

- **Kind**: `function`
- **Signature**: `(set: FeatureConstraintSet, face: number) => FeatureConstraint[]`

### Contact

- **Kind**: `type`
- **Signature**: `type Contact = | { readonly kind: 'separate' } | { readonly kind: 'contact'; readonly gap: number } | { readonly kind: 'containment'; readonly inner: 'a' | 'b'; readonly clearance: number }`

### Continuity

- **Kind**: `type`
- **Signature**: `type Continuity = 'open' | 'G0' | 'G1' | 'G2'`
- **Summary**: How well two faces join along an edge, worst to best: `open` the two faces do not meet; `G0` they meet in a crease; `G1` the normals agree; `G2` the normals and the normal curvature across the edge ag

### ContinuityOptions

- **Kind**: `interface`
- **Signature**: `interface ContinuityOptions { gapTol?; angleTol?; curvatureTol?; samples? }`

| Member | Required | Type |
|---|---|---|
| `gapTol` | no | `number` |
| `angleTol` | no | `number` |
| `curvatureTol` | no | `number` |
| `samples` | no | `number` |

### ContinuityReport

- **Kind**: `interface`
- **Signature**: `interface ContinuityReport { edges; skipped; counts }`

| Member | Required | Type |
|---|---|---|
| `edges` | yes | `readonly EdgeContinuity[]` |
| `skipped` | yes | `readonly ContinuitySkip[]` |
| `counts` | yes | `Readonly<Record<Continuity, number>>` |

### ContinuitySample

- **Kind**: `interface`
- **Signature**: `interface ContinuitySample { t; point; gap; angle; curvature; grade }`

| Member | Required | Type |
|---|---|---|
| `t` | yes | `number` |
| `point` | yes | `P3` |
| `gap` | yes | `number` |
| `angle` | yes | `number` |
| `curvature` | yes | `readonly [number, number] \| undefined` |
| `grade` | yes | `Continuity` |

### ContinuitySkip

- **Kind**: `interface`
- **Signature**: `interface ContinuitySkip { edge; reason }`

| Member | Required | Type |
|---|---|---|
| `edge` | yes | `number` |
| `reason` | yes | `'boundary' \| 'non-manifold' \| 'degenerate'` |

### Curve

- **Kind**: `type`
- **Signature**: `type Curve = | { readonly kind: 'line'; readonly o: P3; readonly d: P3 } | { readonly kind: 'circle'; readonly frame: Frame; readonly radius: number } | { readonly kind: 'ellipse'; readonly frame: Fr…`
- **Summary**: 3D curves: `line` `o + t d` (|d| = 1), `circle` `o + r(cos t x + sin t y)`, `ellipse` `o + a cos t x + b sin t y`.

### curvePoint

- **Kind**: `function`
- **Signature**: `(c: Curve, t: number) => P3`

### curveTangent

- **Kind**: `function`
- **Signature**: `(c: Curve, t: number) => P3`
- **Summary**: Derivative with respect to the curve parameter.

### cutBranch

- **Kind**: `function`
- **Signature**: `(a: Surface, b: Surface, branch: IntersectionBranch, tol: number, samples?: number) => BranchSpans`
- **Summary**: Cut `branch` (an intersection of `a` and `b`) at every seam crossing, pole and apex of either surface.

### cylinder

- **Kind**: `function`
- **Signature**: `(options: CylinderOptions) => Result<Shape, ModelingError>`

### CylinderOptions

- **Kind**: `interface`
- **Signature**: `interface CylinderOptions { radius; height }`

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `height` | yes | `number` |

### deepFreeze

- **Kind**: `function`
- **Signature**: `<T>(value: T) => T`

### Defect

- **Kind**: `type`
- **Signature**: `type Defect = | { readonly kind: 'duplicate-vertex'; readonly vertices: readonly [number, number]; readonly distance: number; } | { readonly kind: 'vertex-gap'; readonly vertex: number; readonly edge…`

### DefectKind

- **Kind**: `type`
- **Signature**: `type DefectKind = Defect['kind']`

### deleteFaces

- **Kind**: `function`
- **Signature**: `(shape: Shape, faces: readonly number[]) => Result<EditResult, ModelingError>`
- **Summary**: Remove faces from their shells; the result is an open shell wherever a deleted face had a neighbor.

### deriveFeatureConstraints

- **Kind**: `function`
- **Signature**: `(shape: Shape) => Result<FeatureConstraintSet, ModelingError>`
- **Summary**: Derives the constraints from topology and surface kinds only (exact continuity grades from `measureContinuity`, never a tessellation).

### deserializeShape

- **Kind**: `function`
- **Signature**: `(text: string) => Result<Shape, ModelingError>`
- **Summary**: Parse text from {@link serializeShape}.

### draftedPrism

- **Kind**: `function`
- **Signature**: `(options: DraftedPrismOptions) => Result<Shape, ModelingError>`
- **Summary**: A convex prism whose side faces are tilted inward by a draft angle.

### DraftedPrismOptions

- **Kind**: `interface`
- **Signature**: `interface DraftedPrismOptions { profile; height; angle; label? }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `readonly P2[]` |
| `height` | yes | `number` |
| `angle` | yes | `number` |
| `label` | no | `string` |

### Edge

- **Kind**: `interface`
- **Signature**: `interface Edge { curve; t0; t1; v0; v1; tol }`
- **Summary**: `curve = -1` is a degenerate edge (a pole or apex): `v0 = v1` and exactly one coedge uses it.

| Member | Required | Type |
|---|---|---|
| `curve` | yes | `number` |
| `t0` | yes | `number` |
| `t1` | yes | `number` |
| `v0` | yes | `number` |
| `v1` | yes | `number` |
| `tol` | yes | `number` |

### EdgeBlend

- **Kind**: `interface`
- **Signature**: `interface EdgeBlend { family; convex; surface; reversed; spine?; contactA; contactB; section, … (+3) }`
- **Summary**: Closed-form blend geometry of one edge: the blend surface with its orientation, the spine (the ball-center path, or the corner for a chamfer) and the two contact curves, all parameterized by the edge 

| Member | Required | Type |
|---|---|---|
| `family` | yes | `Section['family']` |
| `convex` | yes | `boolean` |
| `surface` | yes | `Surface` |
| `reversed` | yes | `boolean` |
| `spine` | no | `Curve` |
| `contactA` | yes | `Curve` |
| `contactB` | yes | `Curve` |
| `section` | yes | `Section` |
| `center` | yes | `P2` |
| `a` | yes | `P2` |
| `b` | yes | `P2` |

### EdgeContinuity

- **Kind**: `interface`
- **Signature**: `interface EdgeContinuity { edge; faces; seam; grade; gap; angle; curvatureJump; unevaluated, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `edge` | yes | `number` |
| `faces` | yes | `readonly [number, number]` |
| `seam` | yes | `boolean` |
| `grade` | yes | `Continuity` |
| `gap` | yes | `number` |
| `angle` | yes | `number` |
| `curvatureJump` | yes | `number \| undefined` |
| `unevaluated` | yes | `number` |
| `samples` | yes | `readonly ContinuitySample[]` |

### EditResult

- **Kind**: `interface`
- **Signature**: `interface EditResult { shape; provenance }`

| Member | Required | Type |
|---|---|---|
| `shape` | yes | `Shape` |
| `provenance` | yes | `Provenance` |

### extrude

- **Kind**: `function`
- **Signature**: `(options: ExtrudeOptions) => Result<Shape, ModelingError>`

### ExtrudeOptions

- **Kind**: `interface`
- **Signature**: `interface ExtrudeOptions { profile; holes?; depth }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `readonly P2[]` |
| `holes` | no | `readonly (readonly P2[])[]` |
| `depth` | yes | `number` |

### Face

- **Kind**: `interface`
- **Signature**: `interface Face { surface; loops; reversed; label; role }`
- **Summary**: `reversed` flips the outward normal relative to `dp/du x dp/dv`; loops keep their (u, v) orientation.

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `number` |
| `loops` | yes | `readonly number[]` |
| `reversed` | yes | `boolean` |
| `label` | yes | `string` |
| `role` | yes | `string` |

### FaceCurve

- **Kind**: `interface`
- **Signature**: `interface FaceCurve { face; uv; points; closed }`
- **Summary**: A polyline traced on one face: `uv` and the surface points at those parameters.

| Member | Required | Type |
|---|---|---|
| `face` | yes | `number` |
| `uv` | yes | `readonly P2[]` |
| `points` | yes | `readonly P3[]` |
| `closed` | yes | `boolean` |

### FaceMeasure

- **Kind**: `interface`
- **Signature**: `interface FaceMeasure { area; volume }`

| Member | Required | Type |
|---|---|---|
| `area` | yes | `number` |
| `volume` | yes | `number` |

### FaceQuery

- **Kind**: `interface`
- **Signature**: `interface FaceQuery { label?; labelPrefix?; role?; surface?; normal?; near? }`
- **Summary**: Every given key must match; an absent key matches all faces.

| Member | Required | Type |
|---|---|---|
| `label` | no | `string` |
| `labelPrefix` | no | `string` |
| `role` | no | `string` |
| `surface` | no | `SurfaceKind` |
| `normal` | no | `{ readonly dir: P3; readonly angle?: number }` |
| `near` | no | `{ readonly point: P3; readonly radius: number }` |

### faceReference

- **Kind**: `function`
- **Signature**: `(shape: Shape, f: number) => { point: P3; normal: P3; }`
- **Summary**: A face's reference point and outward normal; selectors and tests use the same evaluation.

### faceTrim

- **Kind**: `function`
- **Signature**: `(shape: Shape, f: number, band?: number) => FaceTrim`
- **Summary**: The trim descriptor of face `f` of `shape`; `band` defaults to the shape tolerance.

### FaceTrim

- **Kind**: `interface`
- **Signature**: `interface FaceTrim { shape; face; surface; periods; band }`

| Member | Required | Type |
|---|---|---|
| `shape` | yes | `Shape` |
| `face` | yes | `number` |
| `surface` | yes | `Surface` |
| `periods` | yes | `TrimPeriods` |
| `band` | yes | `number` |

### FeatureConstraint

- **Kind**: `interface`
- **Signature**: `interface FeatureConstraint { id; kind; origin; edges; faces; loop?; hard }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `kind` | yes | `ConstraintKind` |
| `origin` | yes | `ConstraintOrigin` |
| `edges` | yes | `readonly number[]` |
| `faces` | yes | `readonly number[]` |
| `loop` | no | `number` |
| `hard` | yes | `boolean` |

### FeatureConstraintSet

- **Kind**: `interface`
- **Signature**: `interface FeatureConstraintSet { constraints; trimmedFaces }`

| Member | Required | Type |
|---|---|---|
| `constraints` | yes | `readonly FeatureConstraint[]` |
| `trimmedFaces` | yes | `readonly number[]` |

### filletBetween

- **Kind**: `function`
- **Signature**: `(edge: Curve, t: number, a: BlendSide, b: BlendSide, radius: number, tol: number) => Result<EdgeBlend, ModelingError>`
- **Summary**: The constant-radius rolling-ball fillet of an edge between faces `a` and `b` (sides as seen at edge parameter `t`).

### filletBox

- **Kind**: `function`
- **Signature**: `(options: FilletBoxOptions) => Result<Shape, ModelingError>`
- **Summary**: A box whose 12 edges are filleted with one constant radius.

### FilletBoxOptions

- **Kind**: `interface`
- **Signature**: `interface FilletBoxOptions { size; radius; label? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `P3` |
| `radius` | yes | `number` |
| `label` | no | `string` |

### filletCylinder

- **Kind**: `function`
- **Signature**: `(options: FilletCylinderOptions) => Result<Shape, ModelingError>`
- **Summary**: A cylinder whose top and bottom circular rims are rounded by `fillet`.

### FilletCylinderOptions

- **Kind**: `interface`
- **Signature**: `interface FilletCylinderOptions { radius; height; fillet; label? }`

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `height` | yes | `number` |
| `fillet` | yes | `number` |
| `label` | no | `string` |

### filletEdgeGeometry

- **Kind**: `function`
- **Signature**: `(shape: Shape, e: number, radius: number) => Result<EdgeBlend, ModelingError>`
- **Summary**: `filletBetween` for edge `e` of a shape.

### filletPrism

- **Kind**: `function`
- **Signature**: `(options: FilletPrismOptions) => Result<Shape, ModelingError>`
- **Summary**: A prism whose selected vertical edges are rounded by per-vertex radii.

### FilletPrismOptions

- **Kind**: `interface`
- **Signature**: `interface FilletPrismOptions { profile; height; radii; label? }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `readonly P2[]` |
| `height` | yes | `number` |
| `radii` | yes | `readonly number[]` |
| `label` | no | `string` |

### findDefects

- **Kind**: `function`
- **Signature**: `(shape: Shape, options?: HealOptions) => Result<readonly Defect[], ModelingError>`
- **Summary**: Detect duplicate vertices, vertex/edge gaps, free edges and slivers on `shape`.

### Foot

- **Kind**: `type`
- **Signature**: `type Foot = | { readonly kind: 'face'; readonly id: number; readonly u: number; readonly v: number; readonly point: P3; } | { readonly kind: 'edge'; readonly id: number; readonly t: number; readonly …`
- **Summary**: Where a query result touches a Shape: a face at (u, v), an edge at parameter t, or a vertex.

### Frame

- **Kind**: `interface`
- **Signature**: `interface Frame { o; x; y; z }`
- **Summary**: Right-handed orthonormal frame, `y = z x x`; stored so no consumer recomputes it.

| Member | Required | Type |
|---|---|---|
| `o` | yes | `P3` |
| `x` | yes | `P3` |
| `y` | yes | `P3` |
| `z` | yes | `P3` |

### frameDefect

- **Kind**: `function`
- **Signature**: `(f: Frame) => string | undefined`
- **Summary**: Why a frame is not a right-handed orthonormal one, or `undefined`: `non-finite-frame`, `non-unit-axis`, `non-orthogonal-axes` or `left-handed` (`x` cross `y` must point along `z`).

### heal

- **Kind**: `function`
- **Signature**: `(shape: Shape, options?: HealOptions) => Result<HealResult, ModelingError>`
- **Summary**: Heal bounded-tolerance defects on `shape` and return the repaired shape, provenance and report.

### HealOptions

- **Kind**: `interface`
- **Signature**: `interface HealOptions { tol? }`

| Member | Required | Type |
|---|---|---|
| `tol` | no | `number` |

### HealReport

- **Kind**: `interface`
- **Signature**: `interface HealReport { before; repairs; unrepaired; issuesBefore; issuesAfter; valid; notes }`

| Member | Required | Type |
|---|---|---|
| `before` | yes | `readonly Defect[]` |
| `repairs` | yes | `readonly Repair[]` |
| `unrepaired` | yes | `readonly Unrepaired[]` |
| `issuesBefore` | yes | `readonly BrepIssue[]` |
| `issuesAfter` | yes | `readonly BrepIssue[]` |
| `valid` | yes | `boolean` |
| `notes` | yes | `readonly string[]` |

### HealResult

- **Kind**: `interface`
- **Signature**: `interface HealResult { report }`

| Member | Required | Type |
|---|---|---|
| `report` | yes | `HealReport` |

### holeLoops

- **Kind**: `function`
- **Signature**: `(shape: Shape, face: number) => number[]`
- **Summary**: The hole loops of a face as shape loop indices.

### housing

- **Kind**: `function`
- **Signature**: `(options: HousingOptions) => Result<Shape, ModelingError>`
- **Summary**: A rectangular base with one cylindrical boss unioned on and one through-bore cut through it.

### HousingOptions

- **Kind**: `interface`
- **Signature**: `interface HousingOptions { size; bossX; bossRadius; bossHeight; boreRadius; label? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `readonly [number, number, number]` |
| `bossX` | yes | `number` |
| `bossRadius` | yes | `number` |
| `bossHeight` | yes | `number` |
| `boreRadius` | yes | `number` |
| `label` | no | `string` |

### IDENTITY_PLACEMENT

- **Kind**: `const`
- **Signature**: `Placement`
- **Summary**: The identity placement.

### inFaceUv

- **Kind**: `function`
- **Signature**: `(trim: FaceTrim, uv: P2) => boolean`
- **Summary**: Whether (u, v), on the periodic cover, lies inside the face's loops.

### inspectConstraints

- **Kind**: `function`
- **Signature**: `(shape: Shape) => Result<ConstraintInspection, ModelingError>`
- **Summary**: A JSON-safe summary for AI callers: the derived set plus counts per kind and origin.

### intersectFaces

- **Kind**: `function`
- **Signature**: `(a: SsiFace, b: SsiFace, options?: SsiOptions) => Result<SsiResult, ModelingError>`
- **Summary**: Intersect two untrimmed faces (at least one NURBS) by marched SSI with cubic fitting, delegated to the Rust/WASM kernel.

### IntersectionBranch

- **Kind**: `interface`
- **Signature**: `interface IntersectionBranch { curve; t0; t1; closed; onA; onB; receipt }`

| Member | Required | Type |
|---|---|---|
| `curve` | yes | `Curve` |
| `t0` | yes | `number` |
| `t1` | yes | `number` |
| `closed` | yes | `boolean` |
| `onA` | yes | `BranchPCurve` |
| `onB` | yes | `BranchPCurve` |
| `receipt` | yes | `IntersectionReceipt` |

### IntersectionPartial

- **Kind**: `interface`
- **Signature**: `interface IntersectionPartial { code; surfaces; gap; contact?; reason? }`
- **Summary**: A pair the analytic route does not trace as branches: never a silent drop.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `IntersectionPartialCode` |
| `surfaces` | yes | `readonly [number, number]` |
| `gap` | yes | `number \| null` |
| `contact` | no | `P3` |
| `reason` | no | `SsiReason` |

### IntersectionPartialCode

- **Kind**: `type`
- **Signature**: `type IntersectionPartialCode = Extract< BrepDetailCode, 'brep-ssi-tangent' | 'brep-ssi-coincident' | 'brep-ssi-unsupported' >`

### IntersectionReceipt

- **Kind**: `type`
- **Signature**: `type IntersectionReceipt = 'closed-form' | { readonly bound: number }`
- **Summary**: `closed-form`: a line, circle or ellipse lying on both surfaces by construction, every sample within tolerance.

### IntersectionWindow

- **Kind**: `interface`
- **Signature**: `interface IntersectionWindow { c; r }`
- **Summary**: Bounding ball for unbounded analytic sections (such as plane-plane lines).

| Member | Required | Type |
|---|---|---|
| `c` | yes | `P3` |
| `r` | yes | `number` |

### IntersectOptions

- **Kind**: `interface`
- **Signature**: `interface IntersectOptions { window?; ids? }`

| Member | Required | Type |
|---|---|---|
| `window` | no | `IntersectionWindow` |
| `ids` | no | `readonly [number, number]` |

### intersectSurfaces

- **Kind**: `function`
- **Signature**: `(a: Surface, b: Surface, tol: number, options?: IntersectOptions) => Result<SurfaceIntersection, ModelingError>`
- **Summary**: Intersection of two analytic or NURBS surfaces, delegated to the Rust/WASM kernel.

### JoinedCurve

- **Kind**: `interface`
- **Signature**: `interface JoinedCurve { points; closed; faces }`
- **Summary**: A curve of one or more faces joined end to end where their endpoints coincide.

| Member | Required | Type |
|---|---|---|
| `points` | yes | `readonly P3[]` |
| `closed` | yes | `boolean` |
| `faces` | yes | `readonly number[]` |

### linearPattern

- **Kind**: `function`
- **Signature**: `(tool: Shape, options: LinearPatternOptions) => Result<Shape[], ModelingError>`
- **Summary**: `count` copies of `tool` in a row; copy 0 is `tool` itself.

### LinearPatternOptions

- **Kind**: `interface`
- **Signature**: `interface LinearPatternOptions { direction; spacing; count }`

| Member | Required | Type |
|---|---|---|
| `direction` | yes | `P3` |
| `spacing` | yes | `number` |
| `count` | yes | `number` |

### loft

- **Kind**: `function`
- **Signature**: `(options: LoftOptions) => Result<Shape, ModelingError>`
- **Summary**: Lofts planar polygonal sections (optionally with holes and different vertex counts) into one solid.

### LoftOptions

- **Kind**: `interface`
- **Signature**: `interface LoftOptions { sections; mode?; samples?; label?; role? }`

| Member | Required | Type |
|---|---|---|
| `sections` | yes | `readonly LoftSection[]` |
| `mode` | no | `'ruled' \| 'smooth'` |
| `samples` | no | `number` |
| `label` | no | `string` |
| `role` | no | `string` |

### LoftSection

- **Kind**: `interface`
- **Signature**: `interface LoftSection { profile; holes?; frame }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `readonly P2[]` |
| `holes` | no | `readonly (readonly P2[])[]` |
| `frame` | yes | `Frame` |

### Loop

- **Kind**: `interface`
- **Signature**: `interface Loop { coedges; outer }`
- **Summary**: Coedges head to tail in (u, v); outer loops run counter-clockwise, holes clockwise.

| Member | Required | Type |
|---|---|---|
| `coedges` | yes | `readonly number[]` |
| `outer` | yes | `boolean` |

### makeFrame

- **Kind**: `function`
- **Signature**: `(o: P3, z: P3, xHint?: P3) => Frame`
- **Summary**: Right-handed orthonormal frame at `o` with axis `z`; `x` is `xHint` made orthogonal to `z` (a deterministic perpendicular when absent or parallel to `z`).

### measure

- **Kind**: `function`
- **Signature**: `(shape: Shape) => Result<Measure, ModelingError>`
- **Summary**: Closed-form area and divergence-theorem volume per face, summed per shell; no tessellation.

### Measure

- **Kind**: `interface`
- **Signature**: `interface Measure { area; volume; centroid; faces; shells }`

| Member | Required | Type |
|---|---|---|
| `area` | yes | `number` |
| `volume` | yes | `number` |
| `centroid` | yes | `P3 \| null` |
| `faces` | yes | `readonly FaceMeasure[]` |
| `shells` | yes | `readonly FaceMeasure[]` |

### measureContinuity

- **Kind**: `function`
- **Signature**: `(shape: Shape, options?: ContinuityOptions) => Result<ContinuityReport, ModelingError>`
- **Summary**: Per edge G0 / G1 / G2 measure straight from the exact surfaces and pcurves, never a tessellation.

### measureTrimmedFace

- **Kind**: `function`
- **Signature**: `(shape: Shape, faceIndex: number) => TrimmedFaceMeasure`
- **Summary**: Green-boundary integrals on the face's oriented loops, including every hole and degenerate trim.

### mergeEdges

- **Kind**: `function`
- **Signature**: `(shape: Shape, edgeA: number, edgeB: number) => Result<EditResult, ModelingError>`
- **Summary**: Merge two colinear/co-circular edges meeting at a degree-2 vertex into one edge.

### mergeFaces

- **Kind**: `function`
- **Signature**: `(shape: Shape, faceA: number, faceB: number) => Result<EditResult, ModelingError>`
- **Summary**: Merge two adjacent faces sharing the same carrier surface into one face.

### mirrorPair

- **Kind**: `function`
- **Signature**: `(tool: Shape, line: PatternLine) => Result<Shape[], ModelingError>`
- **Summary**: `tool` and its half turn about `line`.

### nurbsSegment

- **Kind**: `function`
- **Signature**: `(points: readonly P2[], options?: InterpolateOptions) => Result<ProfileSegment, ModelingError>`
- **Summary**: Profile segment through `points` ([radius, z] pairs, the first being the previous profile point and the last the segment end) by interpolation with `interpolate`.

### offsetSurface

- **Kind**: `function`
- **Signature**: `(s: Surface, d: number, reversed?: boolean) => Result<Surface, ModelingError>`
- **Summary**: The surface every point of `s` reaches when moved `d` along the oriented outward normal (`reversed` faces flip it).

### ParamBox

- **Kind**: `type`
- **Signature**: `type ParamBox = readonly [readonly [number, number], readonly [number, number]]`
- **Summary**: `[[u0, u1], [v0, v1]]` in the parameters of one surface.

### PatternLine

- **Kind**: `interface`
- **Signature**: `interface PatternLine { origin; direction }`

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `P3` |
| `direction` | yes | `P3` |

### PCurve

- **Kind**: `type`
- **Signature**: `type PCurve = | { readonly kind: 'line'; readonly o: P2; readonly d: P2 } | { readonly kind: 'circle'; readonly c: P2; readonly r: number; readonly phase: number; readonly dir: 1 | -1; } | { readonly…`
- **Summary**: A curve in the (u, v) of one face, parameterized by the parameter of the EDGE it trims (so `surface(pcurve(t)) = curve(t)`): `line` is `o + t d`, `circle` is `c + r (cos(dir t + phase), sin(dir t + ph

### pcurveFor

- **Kind**: `function`
- **Signature**: `(surface: Surface, curve: Curve, t0: number, t1: number) => Result<PCurve, ModelingError>`
- **Summary**: The curve as a trim on the surface, parameterized by the curve parameter, in closed form.

### pcurvePoint

- **Kind**: `function`
- **Signature**: `(p: PCurve, t: number) => P2`

### pcurveTangent

- **Kind**: `function`
- **Signature**: `(p: PCurve, t: number) => P2`

### pipeElbow

- **Kind**: `function`
- **Signature**: `(options: PipeElbowOptions) => Result<Shape, ModelingError>`
- **Summary**: A hollow 90 degree pipe elbow in the xy plane.

### PipeElbowOptions

- **Kind**: `interface`
- **Signature**: `interface PipeElbowOptions { bend; outer; inner; leg; label? }`

| Member | Required | Type |
|---|---|---|
| `bend` | yes | `number` |
| `outer` | yes | `number` |
| `inner` | yes | `number` |
| `leg` | yes | `number` |
| `label` | no | `string` |

### Placement

- **Kind**: `interface`
- **Signature**: `interface Placement { rot; t }`
- **Summary**: A rigid placement: a proper rotation (rows of `rot` are its axes) followed by a translation.

| Member | Required | Type |
|---|---|---|
| `rot` | yes | `readonly [P3, P3, P3]` |
| `t` | yes | `P3` |

### Plane

- **Kind**: `interface`
- **Signature**: `interface Plane { origin; normal }`

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `P3` |
| `normal` | yes | `P3` |

### PlaneSection

- **Kind**: `interface`
- **Signature**: `interface PlaneSection { plane; curves; coplanarFaces; residual; chordResidual }`

| Member | Required | Type |
|---|---|---|
| `plane` | yes | `Plane` |
| `curves` | yes | `readonly JoinedCurve[]` |
| `coplanarFaces` | yes | `readonly number[]` |
| `residual` | yes | `number` |
| `chordResidual` | yes | `number` |

### ProfileSegment

- **Kind**: `type`
- **Signature**: `type ProfileSegment = | { readonly kind: 'line'; readonly to: P2 } | { readonly kind: 'arc'; readonly to: P2; readonly center: P2; readonly ccw?: boolean; } | { readonly kind: 'nurbs'; readonly to: P…`
- **Summary**: One profile edge in the (radius, z) plane, from the previous point to `to`.

### Provenance

- **Kind**: `interface`
- **Signature**: `interface Provenance { faces; edges; vertices }`
- **Summary**: For every entity of an edited Shape, the ids in the input Shape it derives from (empty: created by the edit).

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `readonly (readonly number[])[]` |
| `edges` | yes | `readonly (readonly number[])[]` |
| `vertices` | yes | `readonly (readonly number[])[]` |

### QuadOptions

- **Kind**: `interface`
- **Signature**: `interface QuadOptions { size; crease?; source?; trimmed?; isoQuadric?; fallback?; dominantSjFloor? }`

| Member | Required | Type |
|---|---|---|
| `size` | yes | `number` |
| `crease` | no | `number` |
| `source` | no | `QuadSource` |
| `trimmed` | no | `'blossom' \| 'blossom-penalty' \| 'quad-dominant' \| 'blossom-row' \| 'reject'` |
| `isoQuadric` | no | `boolean` |
| `fallback` | no | `'split-3'` |
| `dominantSjFloor` | no | `boolean` |

### quadrangulate

- **Kind**: `function`
- **Signature**: `(shape: Shape, options: QuadOptions) => Result<QuadResult, ModelingError>`
- **Summary**: Quadrangulates an exact B-rep `Shape` into an `EditMesh`, delegated to the Rust/WASM kernel.

### QuadReport

- **Kind**: `interface`
- **Signature**: `interface QuadReport { faces; quads; triangles; degenerate; scaledJacobian; openEdges; nonManifoldEdges; singularities }`

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `number` |
| `quads` | yes | `number` |
| `triangles` | yes | `number` |
| `degenerate` | yes | `number` |
| `scaledJacobian` | yes | `{ readonly min: number; readonly mean: number }` |
| `openEdges` | yes | `number` |
| `nonManifoldEdges` | yes | `number` |
| `singularities` | yes | `number` |

### QuadResult

- **Kind**: `interface`
- **Signature**: `interface QuadResult { mesh; faceRanges; report; faceQuality; curvedDensity }`

| Member | Required | Type |
|---|---|---|
| `mesh` | yes | `EditMesh` |
| `faceRanges` | yes | `readonly (readonly [number, number])[]` |
| `report` | yes | `QuadReport` |
| `faceQuality` | yes | `readonly FaceQuality[]` |
| `curvedDensity` | yes | `number` |

### QuadSource

- **Kind**: `type`
- **Signature**: `type QuadSource = 'analytic' | 'boolean' | 'cut' | 'trim' | 'merge'`

### removeHole

- **Kind**: `function`
- **Signature**: `(shape: Shape, face: number, loop: number) => Result<EditResult, ModelingError>`
- **Summary**: Fill a hole: drop the hole loop, delete the faces that make its wall (everything reached across the loop's edges), and drop the matching hole loop on the far side of a through hole.

### Repair

- **Kind**: `interface`
- **Signature**: `interface Repair { kind; at; amount; vertices; edges; faces }`
- **Summary**: One applied repair; ids are those of the input Shape, `at` is where it happened.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `RepairKind` |
| `at` | yes | `P3` |
| `amount` | yes | `number` |
| `vertices` | yes | `readonly number[]` |
| `edges` | yes | `readonly number[]` |
| `faces` | yes | `readonly number[]` |

### RepairKind

- **Kind**: `type`
- **Signature**: `type RepairKind = | 'merge-vertices' | 'raise-edge-tolerance' | 'fit-vertex' | 'sew-edges' | 'merge-sliver-face' | 'merge-sliver-edge'`

### replaceFace

- **Kind**: `function`
- **Signature**: `(shape: Shape, face: number, options: ReplaceFaceOptions) => Result<EditResult, ModelingError>`
- **Summary**: Move a face onto another surface that contains its boundary.

### ReplaceFaceOptions

- **Kind**: `interface`
- **Signature**: `interface ReplaceFaceOptions { surface; pcurves? }`
- **Summary**: Replace the surface under a face's boundary; pcurves come from closed forms unless given per coedge.

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `Surface` |
| `pcurves` | no | `Readonly<Record<number, PCurve>>` |

### revolve

- **Kind**: `function`
- **Signature**: `(options: RevolveOptions) => Result<Shape, ModelingError>`

### RevolveOptions

- **Kind**: `interface`
- **Signature**: `interface RevolveOptions { profile }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `readonly P2[]` |

### revolveProfile

- **Kind**: `function`
- **Signature**: `(options: RevolveProfileOptions) => Result<Shape, ModelingError>`
- **Summary**: Revolve a mixed line/arc/NURBS profile about the frame z axis, delegated to Rust/WASM.

### RevolveProfileOptions

- **Kind**: `interface`
- **Signature**: `interface RevolveProfileOptions { start; segments; angle?; frame?; label?; role? }`

| Member | Required | Type |
|---|---|---|
| `start` | yes | `P2` |
| `segments` | yes | `readonly ProfileSegment[]` |
| `angle` | no | `number` |
| `frame` | no | `Frame` |
| `label` | no | `string` |
| `role` | no | `string` |

### revolveShell

- **Kind**: `function`
- **Signature**: `(options: RevolveShellOptions) => Result<Shape, ModelingError>`
- **Summary**: Hollow solid of revolution: the outer meridian minus its mitred inward offset, closed by the rim face.

### RevolveShellOptions

- **Kind**: `interface`
- **Signature**: `interface RevolveShellOptions { profile; thickness }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `readonly P2[]` |
| `thickness` | yes | `number` |

### SampledMesh

- **Kind**: `interface`
- **Signature**: `interface SampledMesh { mesh; samples; owner }`
- **Summary**: The mesh vertices sampled on each B-rep edge, in edge order from `t0` to `t1`; every use of an edge shares them.

| Member | Required | Type |
|---|---|---|
| `mesh` | yes | `EditMesh` |
| `samples` | yes | `ReadonlyMap<number, readonly number[]>` |
| `owner` | yes | `readonly number[]` |

### SearchOptions

- **Kind**: `interface`
- **Signature**: `interface SearchOptions { tol?; maxError?; stopBelow?; budget? }`

| Member | Required | Type |
|---|---|---|
| `tol` | no | `number` |
| `maxError` | no | `number` |
| `stopBelow` | no | `number` |
| `budget` | no | `number` |

### Section

- **Kind**: `interface`
- **Signature**: `interface Section { family; origin; axis; x; y; edge; a; b, … (+3) }`
- **Summary**: The 2D section in which a blend between two analytic faces is solved in closed form.

| Member | Required | Type |
|---|---|---|
| `family` | yes | `'extrusion' \| 'revolution'` |
| `origin` | yes | `P3` |
| `axis` | yes | `P3` |
| `x` | yes | `P3` |
| `y` | yes | `P3` |
| `edge` | yes | `Curve` |
| `a` | yes | `Element2` |
| `b` | yes | `Element2` |
| `ta` | yes | `P2` |
| `tb` | yes | `P2` |
| `at` | yes | `P2` |

### sectionByPlane

- **Kind**: `function`
- **Signature**: `(shape: Shape, plane: Plane, options?: SectionOptions) => Result<PlaneSection, ModelingError>`
- **Summary**: Traces the intersection of the plane with every face of the shape as polylines on the real surface.

### sectionOf

- **Kind**: `function`
- **Signature**: `(edge: Curve, t: number, a: BlendSide, b: BlendSide) => Result<Section, ModelingError>`
- **Summary**: The closed-form section of an edge between two faces at edge parameter `t`, or `model-partial` `blend-nonanalytic` when the pair is neither an extrusion nor a revolution pair.

### SectionOptions

- **Kind**: `interface`
- **Signature**: `interface SectionOptions { resolution?; flatTol? }`

| Member | Required | Type |
|---|---|---|
| `resolution` | no | `number` |
| `flatTol` | no | `number` |

### selectFace

- **Kind**: `function`
- **Signature**: `(shape: Shape, query: FaceQuery) => Result<number, ModelingError>`
- **Summary**: Exactly one matching face; zero or several matches is `brep-bad-argument` with the match count.

### selectFaces

- **Kind**: `function`
- **Signature**: `(shape: Shape, query: FaceQuery) => Result<readonly number[], ModelingError>`
- **Summary**: Face indices, ascending, whose label, role, surface kind, normal and position all match `query`.

### serializeShape

- **Kind**: `function`
- **Signature**: `(value: Shape) => Result<string, ModelingError>`
- **Summary**: The exact JSON text of a Shape: finite doubles print in the shortest form that parses back to the same bits (and `-0` is kept), keys follow one fixed order, so equal Shapes give equal text and a diges

### Shape

- **Kind**: `interface`
- **Signature**: `interface Shape { tol; maxTol; vertices; curves; surfaces; edges; coedges; loops, … (+2) }`
- **Summary**: Frozen, hashable, JSON-serializable exact shape: plain data addressed by integer indices.

| Member | Required | Type |
|---|---|---|
| `tol` | yes | `number` |
| `maxTol` | yes | `number` |
| `vertices` | yes | `readonly Vertex[]` |
| `curves` | yes | `readonly Curve[]` |
| `surfaces` | yes | `readonly Surface[]` |
| `edges` | yes | `readonly Edge[]` |
| `coedges` | yes | `readonly Coedge[]` |
| `loops` | yes | `readonly Loop[]` |
| `faces` | yes | `readonly Face[]` |
| `shells` | yes | `readonly Shell[]` |

### shapeDistance

- **Kind**: `function`
- **Signature**: `(a: Shape, b: Shape, options?: SearchOptions) => Result<ShapeDistance, ModelingError>`
- **Summary**: Exact minimum distance and contact classification between two shapes.

### ShapeDistance

- **Kind**: `interface`
- **Signature**: `interface ShapeDistance { distance; errorBound; contact; pointA; pointB; footA; footB }`

| Member | Required | Type |
|---|---|---|
| `distance` | yes | `number` |
| `errorBound` | yes | `number` |
| `contact` | yes | `Contact` |
| `pointA` | yes | `P3` |
| `pointB` | yes | `P3` |
| `footA` | yes | `Foot` |
| `footB` | yes | `Foot` |

### shapeLowerBound

- **Kind**: `function`
- **Signature**: `(a: Shape, b: Shape) => Result<number, ModelingError>`
- **Summary**: A rigorous lower bound of the distance between two shapes: the nearest pair of root bounding boxes.

### ShapePatch

- **Kind**: `interface`
- **Signature**: `interface ShapePatch { name; surface; trims? }`
- **Summary**: One face patch.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `surface` | yes | `NurbsSurface` |
| `trims` | no | `readonly (readonly Point2[])[]` |

### shapeSurfaces

- **Kind**: `function`
- **Signature**: `(shape: Shape, options?: ShapeSurfacesOptions) => Result<ShapeSurfaces, ModelingError>`
- **Summary**: Convert analytic carriers and rectangular NURBS domains exactly into NURBS patches.

### ShapeSurfaces

- **Kind**: `interface`
- **Signature**: `interface ShapeSurfaces { surfaces; faces; skipped }`
- **Summary**: Exact NURBS views of Shape faces, with the source face index for every emitted patch.

| Member | Required | Type |
|---|---|---|
| `surfaces` | yes | `ShapePatch[]` |
| `faces` | yes | `number[]` |
| `skipped` | yes | `{ readonly face: number; readonly reason: string }[]` |

### ShapeSurfacesOptions

- **Kind**: `interface`
- **Signature**: `interface ShapeSurfacesOptions { arcDegrees? }`
- **Summary**: Circular carrier spans are split into exact rational arcs no wider than this angle.

| Member | Required | Type |
|---|---|---|
| `arcDegrees` | no | `90 \| 120` |

### Shell

- **Kind**: `interface`
- **Signature**: `interface Shell { faces }`

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `readonly number[]` |

### ShellTopology

- **Kind**: `interface`
- **Signature**: `interface ShellTopology { vertices; edges; faces; euler; genus }`

| Member | Required | Type |
|---|---|---|
| `vertices` | yes | `number` |
| `edges` | yes | `number` |
| `faces` | yes | `number` |
| `euler` | yes | `number` |
| `genus` | yes | `number` |

### signedDistance

- **Kind**: `function`
- **Signature**: `(shape: Shape, p: P3, options?: SearchOptions) => Result<SignedDistance, ModelingError>`
- **Summary**: Exact signed distance to a closed shape's surface (negative inside, 0 on surface, positive outside).

### SignedDistance

- **Kind**: `interface`
- **Signature**: `interface SignedDistance { value; errorBound; point; foot }`
- **Summary**: Distance to the closed shape's surface, negative inside; 0 within the shape's tolerance of the surface.

| Member | Required | Type |
|---|---|---|
| `value` | yes | `number` |
| `errorBound` | yes | `number` |
| `point` | yes | `P3` |
| `foot` | yes | `Foot` |

### silhouette

- **Kind**: `function`
- **Signature**: `(shape: Shape, camera: Camera, options?: SilhouetteOptions) => Result<Silhouette, ModelingError>`
- **Summary**: Extract smooth silhouette contours and sharp/open silhouette edges, delegated to Rust/WASM.

### Silhouette

- **Kind**: `interface`
- **Signature**: `interface Silhouette { contours; edges; residual }`

| Member | Required | Type |
|---|---|---|
| `contours` | yes | `readonly JoinedCurve[]` |
| `edges` | yes | `readonly (readonly P3[])[]` |
| `residual` | yes | `number` |

### SilhouetteOptions

- **Kind**: `interface`
- **Signature**: `interface SilhouetteOptions { resolution?; edgeSamples? }`

| Member | Required | Type |
|---|---|---|
| `resolution` | no | `number` |
| `edgeSamples` | no | `number` |

### simplify

- **Kind**: `function`
- **Signature**: `(shape: Shape) => Result<EditResult, ModelingError>`
- **Summary**: Repeatedly merge redundant faces and edges until a fixed point is reached.

### SpanCut

- **Kind**: `interface`
- **Signature**: `interface SpanCut { t; on; kind; p }`

| Member | Required | Type |
|---|---|---|
| `t` | yes | `number` |
| `on` | yes | `'a' \| 'b'` |
| `kind` | yes | `SpanCutKind` |
| `p` | yes | `P3` |

### SpanCutKind

- **Kind**: `type`
- **Signature**: `type SpanCutKind = 'u-seam' | 'v-seam' | 'pole' | 'apex'`
- **Summary**: E1b step 1: cut an intersection branch where it leaves the principal parameter domain of either surface, delegated to the Rust/WASM kernel.

### sphere

- **Kind**: `function`
- **Signature**: `(options: SphereOptions) => Result<Shape, ModelingError>`

### SphereOptions

- **Kind**: `interface`
- **Signature**: `interface SphereOptions { radius }`

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |

### splitEdge

- **Kind**: `function`
- **Signature**: `(shape: Shape, edge: number, t: number) => Result<EditResult, ModelingError>`
- **Summary**: Split an edge at interior parameter `t`, updating every face that uses it.

### splitFace

- **Kind**: `function`
- **Signature**: `(shape: Shape, face: number, options: SplitFaceOptions) => Result<EditResult, ModelingError>`
- **Summary**: Split a face along a constant `u` or `v` isoline into two faces.

### SplitFaceOptions

- **Kind**: `interface`
- **Signature**: `interface SplitFaceOptions { axis; at }`
- **Summary**: Iso-parameter split specification for `splitFace`.

| Member | Required | Type |
|---|---|---|
| `axis` | yes | `'u' \| 'v'` |
| `at` | yes | `number` |

### SsiBranch

- **Kind**: `interface`
- **Signature**: `interface SsiBranch { closed; points; uvA; uvB; curve; onA; onB; bound, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `closed` | yes | `boolean` |
| `points` | yes | `readonly P3[]` |
| `uvA` | yes | `readonly P2[]` |
| `uvB` | yes | `readonly P2[]` |
| `curve` | yes | `NurbsCurve` |
| `onA` | yes | `NurbsCurve` |
| `onB` | yes | `NurbsCurve` |
| `bound` | yes | `number` |
| `ends` | yes | `readonly [SsiEnd, SsiEnd]` |

### SsiEnd

- **Kind**: `type`
- **Signature**: `type SsiEnd = 'closed' | 'boundary' | 'near-tangent' | 'singular' | 'step-limit'`
- **Summary**: Why one end of a branch stopped.

### SsiFace

- **Kind**: `interface`
- **Signature**: `interface SsiFace { surface; bounds? }`
- **Summary**: One untrimmed face of a surface-surface intersection: the surface and the (u, v) rectangle it covers.

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `Surface` |
| `bounds` | no | `ParamBox` |

### SsiIssue

- **Kind**: `interface`
- **Signature**: `interface SsiIssue { code; reason; point?; branch? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'model-partial'` |
| `reason` | yes | `SsiReason` |
| `point` | no | `P3` |
| `branch` | no | `number` |

### SsiOptions

- **Kind**: `interface`
- **Signature**: `interface SsiOptions { tol?; minAngle?; seedResolution?; sag?; maxSteps? }`

| Member | Required | Type |
|---|---|---|
| `tol` | no | `number` |
| `minAngle` | no | `number` |
| `seedResolution` | no | `number` |
| `sag` | no | `number` |
| `maxSteps` | no | `number` |

### SsiReason

- **Kind**: `type`
- **Signature**: `type SsiReason = | 'ssi-near-tangent' | 'ssi-tangent-contact' | 'ssi-singular' | 'ssi-step-limit' | 'ssi-fit-tolerance' | 'ssi-pair-unsupported' | 'ssi-seed-budget'`
- **Summary**: Reasons a result is `partial`: never a silent drop.

### SsiResult

- **Kind**: `interface`
- **Signature**: `interface SsiResult { status; branches; issues; stats }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'ok' \| 'partial'` |
| `branches` | yes | `readonly SsiBranch[]` |
| `issues` | yes | `readonly SsiIssue[]` |
| `stats` | yes | `SsiStats` |

### SsiStats

- **Kind**: `interface`
- **Signature**: `interface SsiStats { leaves; seeds; steps }`

| Member | Required | Type |
|---|---|---|
| `leaves` | yes | `number` |
| `seeds` | yes | `number` |
| `steps` | yes | `number` |

### Surface

- **Kind**: `type`
- **Signature**: `type Surface = | { readonly kind: 'plane'; readonly frame: Frame } | { readonly kind: 'cylinder'; readonly frame: Frame; readonly radius: number } | { readonly kind: 'sphere'; readonly frame: Frame; …`
- **Summary**: Analytic surfaces.

### surfaceDerivatives

- **Kind**: `function`
- **Signature**: `(s: Surface, u: number, v: number) => { du: P3; dv: P3; }`
- **Summary**: First partial derivatives `dp/du`, `dp/dv`.

### surfaceDomain

- **Kind**: `function`
- **Signature**: `(s: Surface) => SurfaceDomain`

### SurfaceDomain

- **Kind**: `interface`
- **Signature**: `interface SurfaceDomain { uPeriod; vPeriod; uMin; uMax; vMin; vMax }`
- **Summary**: Period (0 = none) and bounds of each surface parameter.

| Member | Required | Type |
|---|---|---|
| `uPeriod` | yes | `number` |
| `vPeriod` | yes | `number` |
| `uMin` | yes | `number` |
| `uMax` | yes | `number` |
| `vMin` | yes | `number` |
| `vMax` | yes | `number` |

### SurfaceIntersection

- **Kind**: `interface`
- **Signature**: `interface SurfaceIntersection { branches; partials }`

| Member | Required | Type |
|---|---|---|
| `branches` | yes | `readonly IntersectionBranch[]` |
| `partials` | yes | `readonly IntersectionPartial[]` |

### surfaceInverse

- **Kind**: `function`
- **Signature**: `(s: Surface, p: P3) => SurfaceInverse`
- **Summary**: Closest-point parameters by closed form.

### SurfaceInverse

- **Kind**: `interface`
- **Signature**: `interface SurfaceInverse { u; v; dist }`

| Member | Required | Type |
|---|---|---|
| `u` | yes | `number` |
| `v` | yes | `number` |
| `dist` | yes | `number` |

### SurfaceKind

- **Kind**: `type`
- **Signature**: `type SurfaceKind = Surface['kind']`

### surfaceNormal

- **Kind**: `function`
- **Signature**: `(s: Surface, u: number, v: number) => P3`
- **Summary**: Closed-form unit normal `dp/du x dp/dv` direction; defined at poles and the apex.

### surfacePoint

- **Kind**: `function`
- **Signature**: `(s: Surface, u: number, v: number) => P3`

### sweep

- **Kind**: `function`
- **Signature**: `(options: SweepOptions) => Result<Shape, ModelingError>`
- **Summary**: Sweep a closed polygonal profile (with optional holes) along a curve path, delegated to Rust/WASM.

### SweepOptions

- **Kind**: `interface`
- **Signature**: `interface SweepOptions { profile; holes?; path; range?; stations?; fitTolerance?; twist?; xHint?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `profile` | yes | `readonly P2[]` |
| `holes` | no | `readonly (readonly P2[])[]` |
| `path` | yes | `Curve` |
| `range` | no | `readonly [number, number]` |
| `stations` | no | `number` |
| `fitTolerance` | no | `number` |
| `twist` | no | `number` |
| `xHint` | no | `P3` |
| `label` | no | `string` |
| `role` | no | `string` |

### tessellate

- **Kind**: `function`
- **Signature**: `(shape: Shape, options?: TessellateOptions) => Result<EditMesh, ModelingError>`
- **Summary**: Tessellates an exact B-rep `Shape` into an `EditMesh`, delegated to the Rust/WASM kernel.

### TessellateOptions

- **Kind**: `interface`
- **Signature**: `interface TessellateOptions { angle?; chord?; crease?; uv? }`

| Member | Required | Type |
|---|---|---|
| `angle` | no | `number` |
| `chord` | no | `number` |
| `crease` | no | `number` |
| `uv` | no | `UvOptions` |

### tessellateSampled

- **Kind**: `function`
- **Signature**: `(shape: Shape, options?: TessellateOptions) => Result<SampledMesh, ModelingError>`
- **Summary**: `tessellate` plus the per-edge sample ids and face owners, delegated to the Rust/WASM kernel.

### torus

- **Kind**: `function`
- **Signature**: `(options: TorusOptions) => Result<Shape, ModelingError>`

### TorusOptions

- **Kind**: `interface`
- **Signature**: `interface TorusOptions { major; minor }`

| Member | Required | Type |
|---|---|---|
| `major` | yes | `number` |
| `minor` | yes | `number` |

### transformShape

- **Kind**: `function`
- **Signature**: `(shape: Shape, placement: Placement) => Result<Shape, ModelingError>`
- **Summary**: Moves a shape rigidly.

### TrimClass

- **Kind**: `type`
- **Signature**: `type TrimClass = 'in' | 'out' | 'on'`
- **Summary**: E1b step 2: classify a 3D point against the trimmed domain of one face, delegated to Rust/WASM.

### TrimmedFaceMeasure

- **Kind**: `interface`
- **Signature**: `interface TrimmedFaceMeasure { area; volume; moment }`

| Member | Required | Type |
|---|---|---|
| `area` | yes | `number` |
| `volume` | yes | `number` |
| `moment` | yes | `P3` |

### tub

- **Kind**: `function`
- **Signature**: `(options: TubOptions) => Result<Shape, ModelingError>`
- **Summary**: A rectangular open-top tub with an independent thickness on each of its four walls.

### TubOptions

- **Kind**: `interface`
- **Signature**: `interface TubOptions { outer; height; walls; floor; label? }`

| Member | Required | Type |
|---|---|---|
| `outer` | yes | `readonly [number, number, number, number]` |
| `height` | yes | `number` |
| `walls` | yes | `readonly [number, number, number, number]` |
| `floor` | yes | `number` |
| `label` | no | `string` |

### Unrepaired

- **Kind**: `interface`
- **Signature**: `interface Unrepaired { defect; reason }`

| Member | Required | Type |
|---|---|---|
| `defect` | yes | `Defect` |
| `reason` | yes | `string` |

### validate

- **Kind**: `function`
- **Signature**: `(shape: Shape, options?: ValidationOptions) => ValidationReport`
- **Summary**: Structural and geometric consistency of a Shape; never throws.

### ValidationReport

- **Kind**: `interface`
- **Signature**: `interface ValidationReport { ok; issues; shells; solid? }`

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `boolean` |
| `issues` | yes | `readonly BrepIssue[]` |
| `shells` | yes | `readonly ShellTopology[]` |
| `solid` | no | `SolidReport` |

### Vertex

- **Kind**: `interface`
- **Signature**: `interface Vertex { p; tol }`

| Member | Required | Type |
|---|---|---|
| `p` | yes | `P3` |
| `tol` | yes | `number` |

### wrapPeriod

- **Kind**: `function`
- **Signature**: `(u: number) => number`
- **Summary**: `u` modulo a full turn in [0, 2 pi) for any finite input; values within 1e-9 below the seam snap to 0.
