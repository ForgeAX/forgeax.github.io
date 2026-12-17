# @forgeax/engine/modeling/brep

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 223 个导出

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/brep';
```

## 导出符号

### applyPattern

- **类型**: `function`
- **签名**: `(base: Shape, tools: readonly Shape[], op?: BooleanOp) => Result<Shape, ModelingError>`
- **说明**: Applies each tool copy to `base` in order with `op`; stops at the first copy the boolean refuses.

### axisRotation

- **类型**: `function`
- **签名**: `(axis: 0 | 1 | 2, angle: number) => Placement["rot"]`
- **说明**: Rotation about a coordinate axis by `angle` radians (right-handed).

### BlendSide

- **类型**: `interface`
- **签名**: `interface BlendSide { surface; reversed; inward }`
- **说明**: One side of an edge: the face's surface, its orientation, and the unit direction into the face across the edge.

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `Surface` |
| `reversed` | 是 | `boolean` |
| `inward` | 是 | `P3` |

### BooleanOp

- **类型**: `type`
- **签名**: `type BooleanOp = 'union' | 'difference' | 'intersect'`
- **说明**: Solid boolean operation between two exact B-rep shapes.

### booleanSolids

- **类型**: `function`
- **签名**: `(a: Shape, b: Shape, op: BooleanOp) => Result<Shape, ModelingError>`
- **说明**: Exact solid boolean (`union`, `difference`, `intersect`) delegated to the Rust/WASM kernel.

### box

- **类型**: `function`
- **签名**: `(options: BoxOptions) => Result<Shape, ModelingError>`

### BoxOptions

- **类型**: `interface`
- **签名**: `interface BoxOptions { size }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `P3` |

### BranchPCurve

- **类型**: `type`
- **签名**: `type BranchPCurve = PCurve | { readonly kind: 'lifted'; readonly at: (t: number) => P2 }`
- **说明**: A trim on one surface: a closed-form `PCurve`, or the lifted closure when the pair has none.

### branchPCurvePoint

- **类型**: `function`
- **签名**: `(p: BranchPCurve, t: number) => P2`

### BranchSpan

- **类型**: `interface`
- **签名**: `interface BranchSpan { t0; t1; shiftA; shiftB }`
- **说明**: A piece of a branch inside one sheet of both surfaces; `shiftA`/`shiftB` move its pcurve there.

| 成员 | 必填 | 类型 |
|---|---|---|
| `t0` | 是 | `number` |
| `t1` | 是 | `number` |
| `shiftA` | 是 | `P2` |
| `shiftB` | 是 | `P2` |

### BranchSpans

- **类型**: `interface`
- **签名**: `interface BranchSpans { cuts; spans }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cuts` | 是 | `readonly SpanCut[]` |
| `spans` | 是 | `readonly BranchSpan[]` |

### BREP_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<BrepDetailCode, string>>`
- **说明**: The next step for each B-rep reason; it replaces the generic outer-code hint in `brepError`.

### BREP_JSON_FORMAT

- **类型**: `const`
- **签名**: `"forgeax-brep"`
- **说明**: Document tag; a reader refuses any other `format` and any `version` it does not know.

### BREP_JSON_VERSION

- **类型**: `const`
- **签名**: `1`

### BREP_LIMITS

- **类型**: `const`
- **签名**: `{ readonly faces: 4096; readonly edges: 4096; }`
- **说明**: Largest Shape a session keeps (chosen, not measured; revisit with B-E0f evidence).

### BrepDetailCode

- **类型**: `type`
- **签名**: `type BrepDetailCode = | 'brep-bad-argument' | 'brep-pcurve-unsupported' | 'brep-tol-exceeded' | 'brep-index-range' | 'brep-loop-open' | 'brep-edge-use' | 'brep-pcurve-mismatch' | 'brep-vertex-mismatc…`
- **说明**: The closed list of reasons an exact-stage operation reports; carried in `ModelingError.detail.brep`.

### brepError

- **类型**: `function`
- **签名**: `(brep: BrepDetailCode, expected: string, ids?: Readonly<Record<string, unknown>>) => ModelingError`

### brepFail

- **类型**: `function`
- **签名**: `<T = never>(brep: BrepDetailCode, expected: string, ids?: Readonly<Record<string, unknown>>) => Result<T, ModelingError>`

### BrepIssue

- **类型**: `interface`
- **签名**: `interface BrepIssue { code; message; ids }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `BrepDetailCode` |
| `message` | 是 | `string` |
| `ids` | 是 | `Readonly<Record<string, number>>` |

### BuildOptions

- **类型**: `interface`
- **签名**: `interface BuildOptions { frame?; label?; role? }`
- **说明**: Placement, naming and tolerance shared by every builder.

| 成员 | 必填 | 类型 |
|---|---|---|
| `frame` | 否 | `Frame` |
| `label` | 否 | `string` |
| `role` | 否 | `string` |

### Camera

- **类型**: `type`
- **签名**: `type Camera = | { readonly kind: 'orthographic'; readonly direction: P3 } | { readonly kind: 'perspective'; readonly eye: P3 }`
- **说明**: An orthographic view along `direction` (from the viewer into the scene) or a perspective eye.

### chamferBetween

- **类型**: `function`
- **签名**: `(edge: Curve, t: number, a: BlendSide, b: BlendSide, d: number, tol: number) => Result<EdgeBlend, ModelingError>`
- **说明**: The equal-distance chamfer of an edge between faces `a` and `b`: the ruled face through the two setback curves at distance `d` from the edge (chord distance on a curved section).

### chamferEdgeGeometry

- **类型**: `function`
- **签名**: `(shape: Shape, e: number, d: number) => Result<EdgeBlend, ModelingError>`
- **说明**: `chamferBetween` for edge `e` of a shape.

### circularPattern

- **类型**: `function`
- **签名**: `(tool: Shape, options: CircularPatternOptions) => Result<Shape[], ModelingError>`
- **说明**: `count` copies of `tool` turned about `axis`; copy 0 is `tool` itself.

### CircularPatternOptions

- **类型**: `interface`
- **签名**: `interface CircularPatternOptions { axis; count; sweep? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `axis` | 是 | `PatternLine` |
| `count` | 是 | `number` |
| `sweep` | 否 | `number` |

### classifyOnFace

- **类型**: `function`
- **签名**: `(trim: FaceTrim, p: P3, uv?: P2) => TrimClass`
- **说明**: Class of a 3D point on (or within tolerance of) the face's surface.

### Clearance

- **类型**: `interface`
- **签名**: `interface Clearance { kind; gap; errorBound; pointA; pointB; footA; footB; depth, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `ClearanceKind` |
| `gap` | 是 | `number` |
| `errorBound` | 是 | `number` |
| `pointA` | 是 | `P3` |
| `pointB` | 是 | `P3` |
| `footA` | 是 | `Foot` |
| `footB` | 是 | `Foot` |
| `depth` | 是 | `number` |
| `deepest` | 是 | `{ readonly point: P3; readonly of: 'a' \| 'b' } \| undefined` |
| `samples` | 是 | `number` |

### clearanceBetween

- **类型**: `function`
- **签名**: `(a: Shape, b: Shape, options?: ClearanceOptions) => Result<Clearance, ModelingError>`
- **说明**: Minimum distance between two closed solids with witness points, and whether they are clear, touching, interfering or nested, delegated to the Rust/WASM kernel.

### ClearanceKind

- **类型**: `type`
- **签名**: `type ClearanceKind = 'clear' | 'touching' | 'interfering' | 'contained'`
- **说明**: `clear`: the solids are apart by `gap > touch`.

### ClearanceOptions

- **类型**: `interface`
- **签名**: `interface ClearanceOptions { sampleDepth? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sampleDepth` | 否 | `number` |

### Closest

- **类型**: `interface`
- **签名**: `interface Closest { distance; errorBound; point; foot; work }`
- **说明**: The nearest point of a face, an edge or a shape to a probe point.

| 成员 | 必填 | 类型 |
|---|---|---|
| `distance` | 是 | `number` |
| `errorBound` | 是 | `number` |
| `point` | 是 | `P3` |
| `foot` | 是 | `Foot` |
| `work` | 是 | `number` |

### closestOnEdge

- **类型**: `function`
- **签名**: `(shape: Shape, edge: number, p: P3, _options?: SearchOptions) => Result<Closest, ModelingError>`
- **说明**: Closest point of one edge to `p`.

### closestOnFace

- **类型**: `function`
- **签名**: `(shape: Shape, face: number, p: P3, _options?: SearchOptions) => Result<Closest, ModelingError>`
- **说明**: Closest point of one face (its trimmed interior and its boundary edges) to `p`.

### closestOnShape

- **类型**: `function`
- **签名**: `(shape: Shape, p: P3, options?: SearchOptions) => Result<Closest, ModelingError>`
- **说明**: Closest point of the whole shape (surface, not solid) to `p`.

### Coedge

- **类型**: `interface`
- **签名**: `interface Coedge { edge; reversed; pcurve }`
- **说明**: One use of an edge by a face; `reversed` traverses the edge from `t1` to `t0`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `edge` | 是 | `number` |
| `reversed` | 是 | `boolean` |
| `pcurve` | 是 | `PCurve` |

### ColliderCandidate

- **类型**: `type`
- **签名**: `type ColliderCandidate = | { readonly kind: 'box'; readonly center: P3; readonly half: P3; readonly volumeRatio: number; readonly maxDeviation: number; } | { readonly kind: 'sphere'; readonly center:…`
- **说明**: `maxDeviation` is measured over the tessellated surface samples only.

### colliderFit

- **类型**: `function`
- **签名**: `(shape: Shape, options?: ColliderFitOptions) => Result<ColliderFitReport, ModelingError>`
- **说明**: Fit box, sphere, capsule, and convex-hull collider candidates to a B-rep shape, delegated to Rust/WASM.

### ColliderFitOptions

- **类型**: `interface`
- **签名**: `interface ColliderFitOptions { angle?; chord? }`
- **说明**: Data-only fit of a B-rep shape by simple collider primitives.

| 成员 | 必填 | 类型 |
|---|---|---|
| `angle` | 否 | `number` |
| `chord` | 否 | `number` |

### ColliderFitReport

- **类型**: `interface`
- **签名**: `interface ColliderFitReport { shapeVolume; sampleCount; candidates }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shapeVolume` | 是 | `number` |
| `sampleCount` | 是 | `number` |
| `candidates` | 是 | `readonly ColliderCandidate[]` |

### cone

- **类型**: `function`
- **签名**: `(options: ConeOptions) => Result<Shape, ModelingError>`

### ConeOptions

- **类型**: `interface`
- **签名**: `interface ConeOptions { radius; height }`
- **说明**: Base circle at `-height / 2`, apex at `+height / 2`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `height` | 是 | `number` |

### ConstraintInspection

- **类型**: `interface`
- **签名**: `interface ConstraintInspection { constraints; byKind; byOrigin; trimmedFaces }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `constraints` | 是 | `readonly FeatureConstraint[]` |
| `byKind` | 是 | `Readonly<Record<ConstraintKind, number>>` |
| `byOrigin` | 是 | `Readonly<Record<ConstraintOrigin, number>>` |
| `trimmedFaces` | 是 | `readonly number[]` |

### ConstraintKind

- **类型**: `type`
- **签名**: `type ConstraintKind = 'align-tangent' | 'even-count' | 'continue-across'`
- **说明**: What a quad layout must honour along a B-rep curve.

### ConstraintOrigin

- **类型**: `type`
- **签名**: `type ConstraintOrigin = 'trim-loop' | 'sharp-edge' | 'g1-chain'`
- **说明**: Which B-rep fact produced the constraint; informational, for inspection and tests.

### constraintsOfFace

- **类型**: `function`
- **签名**: `(set: FeatureConstraintSet, face: number) => FeatureConstraint[]`

### Contact

- **类型**: `type`
- **签名**: `type Contact = | { readonly kind: 'separate' } | { readonly kind: 'contact'; readonly gap: number } | { readonly kind: 'containment'; readonly inner: 'a' | 'b'; readonly clearance: number }`

### Continuity

- **类型**: `type`
- **签名**: `type Continuity = 'open' | 'G0' | 'G1' | 'G2'`
- **说明**: How well two faces join along an edge, worst to best: `open` the two faces do not meet; `G0` they meet in a crease; `G1` the normals agree; `G2` the normals and the normal curvature across the edge ag

### ContinuityOptions

- **类型**: `interface`
- **签名**: `interface ContinuityOptions { gapTol?; angleTol?; curvatureTol?; samples? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gapTol` | 否 | `number` |
| `angleTol` | 否 | `number` |
| `curvatureTol` | 否 | `number` |
| `samples` | 否 | `number` |

### ContinuityReport

- **类型**: `interface`
- **签名**: `interface ContinuityReport { edges; skipped; counts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `edges` | 是 | `readonly EdgeContinuity[]` |
| `skipped` | 是 | `readonly ContinuitySkip[]` |
| `counts` | 是 | `Readonly<Record<Continuity, number>>` |

### ContinuitySample

- **类型**: `interface`
- **签名**: `interface ContinuitySample { t; point; gap; angle; curvature; grade }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `t` | 是 | `number` |
| `point` | 是 | `P3` |
| `gap` | 是 | `number` |
| `angle` | 是 | `number` |
| `curvature` | 是 | `readonly [number, number] \| undefined` |
| `grade` | 是 | `Continuity` |

### ContinuitySkip

- **类型**: `interface`
- **签名**: `interface ContinuitySkip { edge; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `edge` | 是 | `number` |
| `reason` | 是 | `'boundary' \| 'non-manifold' \| 'degenerate'` |

### Curve

- **类型**: `type`
- **签名**: `type Curve = | { readonly kind: 'line'; readonly o: P3; readonly d: P3 } | { readonly kind: 'circle'; readonly frame: Frame; readonly radius: number } | { readonly kind: 'ellipse'; readonly frame: Fr…`
- **说明**: 3D curves: `line` `o + t d` (|d| = 1), `circle` `o + r(cos t x + sin t y)`, `ellipse` `o + a cos t x + b sin t y`.

### curvePoint

- **类型**: `function`
- **签名**: `(c: Curve, t: number) => P3`

### curveTangent

- **类型**: `function`
- **签名**: `(c: Curve, t: number) => P3`
- **说明**: Derivative with respect to the curve parameter.

### cutBranch

- **类型**: `function`
- **签名**: `(a: Surface, b: Surface, branch: IntersectionBranch, tol: number, samples?: number) => BranchSpans`
- **说明**: Cut `branch` (an intersection of `a` and `b`) at every seam crossing, pole and apex of either surface.

### cylinder

- **类型**: `function`
- **签名**: `(options: CylinderOptions) => Result<Shape, ModelingError>`

### CylinderOptions

- **类型**: `interface`
- **签名**: `interface CylinderOptions { radius; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `height` | 是 | `number` |

### deepFreeze

- **类型**: `function`
- **签名**: `<T>(value: T) => T`

### Defect

- **类型**: `type`
- **签名**: `type Defect = | { readonly kind: 'duplicate-vertex'; readonly vertices: readonly [number, number]; readonly distance: number; } | { readonly kind: 'vertex-gap'; readonly vertex: number; readonly edge…`

### DefectKind

- **类型**: `type`
- **签名**: `type DefectKind = Defect['kind']`

### deleteFaces

- **类型**: `function`
- **签名**: `(shape: Shape, faces: readonly number[]) => Result<EditResult, ModelingError>`
- **说明**: Remove faces from their shells; the result is an open shell wherever a deleted face had a neighbor.

### deriveFeatureConstraints

- **类型**: `function`
- **签名**: `(shape: Shape) => Result<FeatureConstraintSet, ModelingError>`
- **说明**: Derives the constraints from topology and surface kinds only (exact continuity grades from `measureContinuity`, never a tessellation).

### deserializeShape

- **类型**: `function`
- **签名**: `(text: string) => Result<Shape, ModelingError>`
- **说明**: Parse text from {@link serializeShape}.

### draftedPrism

- **类型**: `function`
- **签名**: `(options: DraftedPrismOptions) => Result<Shape, ModelingError>`
- **说明**: A convex prism whose side faces are tilted inward by a draft angle.

### DraftedPrismOptions

- **类型**: `interface`
- **签名**: `interface DraftedPrismOptions { profile; height; angle; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `readonly P2[]` |
| `height` | 是 | `number` |
| `angle` | 是 | `number` |
| `label` | 否 | `string` |

### Edge

- **类型**: `interface`
- **签名**: `interface Edge { curve; t0; t1; v0; v1; tol }`
- **说明**: `curve = -1` is a degenerate edge (a pole or apex): `v0 = v1` and exactly one coedge uses it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `curve` | 是 | `number` |
| `t0` | 是 | `number` |
| `t1` | 是 | `number` |
| `v0` | 是 | `number` |
| `v1` | 是 | `number` |
| `tol` | 是 | `number` |

### EdgeBlend

- **类型**: `interface`
- **签名**: `interface EdgeBlend { family; convex; surface; reversed; spine?; contactA; contactB; section, … (+3) }`
- **说明**: Closed-form blend geometry of one edge: the blend surface with its orientation, the spine (the ball-center path, or the corner for a chamfer) and the two contact curves, all parameterized by the edge 

| 成员 | 必填 | 类型 |
|---|---|---|
| `family` | 是 | `Section['family']` |
| `convex` | 是 | `boolean` |
| `surface` | 是 | `Surface` |
| `reversed` | 是 | `boolean` |
| `spine` | 否 | `Curve` |
| `contactA` | 是 | `Curve` |
| `contactB` | 是 | `Curve` |
| `section` | 是 | `Section` |
| `center` | 是 | `P2` |
| `a` | 是 | `P2` |
| `b` | 是 | `P2` |

### EdgeContinuity

- **类型**: `interface`
- **签名**: `interface EdgeContinuity { edge; faces; seam; grade; gap; angle; curvatureJump; unevaluated, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `edge` | 是 | `number` |
| `faces` | 是 | `readonly [number, number]` |
| `seam` | 是 | `boolean` |
| `grade` | 是 | `Continuity` |
| `gap` | 是 | `number` |
| `angle` | 是 | `number` |
| `curvatureJump` | 是 | `number \| undefined` |
| `unevaluated` | 是 | `number` |
| `samples` | 是 | `readonly ContinuitySample[]` |

### EditResult

- **类型**: `interface`
- **签名**: `interface EditResult { shape; provenance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shape` | 是 | `Shape` |
| `provenance` | 是 | `Provenance` |

### extrude

- **类型**: `function`
- **签名**: `(options: ExtrudeOptions) => Result<Shape, ModelingError>`

### ExtrudeOptions

- **类型**: `interface`
- **签名**: `interface ExtrudeOptions { profile; holes?; depth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `readonly P2[]` |
| `holes` | 否 | `readonly (readonly P2[])[]` |
| `depth` | 是 | `number` |

### Face

- **类型**: `interface`
- **签名**: `interface Face { surface; loops; reversed; label; role }`
- **说明**: `reversed` flips the outward normal relative to `dp/du x dp/dv`; loops keep their (u, v) orientation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `number` |
| `loops` | 是 | `readonly number[]` |
| `reversed` | 是 | `boolean` |
| `label` | 是 | `string` |
| `role` | 是 | `string` |

### FaceCurve

- **类型**: `interface`
- **签名**: `interface FaceCurve { face; uv; points; closed }`
- **说明**: A polyline traced on one face: `uv` and the surface points at those parameters.

| 成员 | 必填 | 类型 |
|---|---|---|
| `face` | 是 | `number` |
| `uv` | 是 | `readonly P2[]` |
| `points` | 是 | `readonly P3[]` |
| `closed` | 是 | `boolean` |

### FaceMeasure

- **类型**: `interface`
- **签名**: `interface FaceMeasure { area; volume }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `area` | 是 | `number` |
| `volume` | 是 | `number` |

### FaceQuery

- **类型**: `interface`
- **签名**: `interface FaceQuery { label?; labelPrefix?; role?; surface?; normal?; near? }`
- **说明**: Every given key must match; an absent key matches all faces.

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string` |
| `labelPrefix` | 否 | `string` |
| `role` | 否 | `string` |
| `surface` | 否 | `SurfaceKind` |
| `normal` | 否 | `{ readonly dir: P3; readonly angle?: number }` |
| `near` | 否 | `{ readonly point: P3; readonly radius: number }` |

### faceReference

- **类型**: `function`
- **签名**: `(shape: Shape, f: number) => { point: P3; normal: P3; }`
- **说明**: A face's reference point and outward normal; selectors and tests use the same evaluation.

### faceTrim

- **类型**: `function`
- **签名**: `(shape: Shape, f: number, band?: number) => FaceTrim`
- **说明**: The trim descriptor of face `f` of `shape`; `band` defaults to the shape tolerance.

### FaceTrim

- **类型**: `interface`
- **签名**: `interface FaceTrim { shape; face; surface; periods; band }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shape` | 是 | `Shape` |
| `face` | 是 | `number` |
| `surface` | 是 | `Surface` |
| `periods` | 是 | `TrimPeriods` |
| `band` | 是 | `number` |

### FeatureConstraint

- **类型**: `interface`
- **签名**: `interface FeatureConstraint { id; kind; origin; edges; faces; loop?; hard }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `kind` | 是 | `ConstraintKind` |
| `origin` | 是 | `ConstraintOrigin` |
| `edges` | 是 | `readonly number[]` |
| `faces` | 是 | `readonly number[]` |
| `loop` | 否 | `number` |
| `hard` | 是 | `boolean` |

### FeatureConstraintSet

- **类型**: `interface`
- **签名**: `interface FeatureConstraintSet { constraints; trimmedFaces }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `constraints` | 是 | `readonly FeatureConstraint[]` |
| `trimmedFaces` | 是 | `readonly number[]` |

### filletBetween

- **类型**: `function`
- **签名**: `(edge: Curve, t: number, a: BlendSide, b: BlendSide, radius: number, tol: number) => Result<EdgeBlend, ModelingError>`
- **说明**: The constant-radius rolling-ball fillet of an edge between faces `a` and `b` (sides as seen at edge parameter `t`).

### filletBox

- **类型**: `function`
- **签名**: `(options: FilletBoxOptions) => Result<Shape, ModelingError>`
- **说明**: A box whose 12 edges are filleted with one constant radius.

### FilletBoxOptions

- **类型**: `interface`
- **签名**: `interface FilletBoxOptions { size; radius; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `P3` |
| `radius` | 是 | `number` |
| `label` | 否 | `string` |

### filletCylinder

- **类型**: `function`
- **签名**: `(options: FilletCylinderOptions) => Result<Shape, ModelingError>`
- **说明**: A cylinder whose top and bottom circular rims are rounded by `fillet`.

### FilletCylinderOptions

- **类型**: `interface`
- **签名**: `interface FilletCylinderOptions { radius; height; fillet; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `height` | 是 | `number` |
| `fillet` | 是 | `number` |
| `label` | 否 | `string` |

### filletEdgeGeometry

- **类型**: `function`
- **签名**: `(shape: Shape, e: number, radius: number) => Result<EdgeBlend, ModelingError>`
- **说明**: `filletBetween` for edge `e` of a shape.

### filletPrism

- **类型**: `function`
- **签名**: `(options: FilletPrismOptions) => Result<Shape, ModelingError>`
- **说明**: A prism whose selected vertical edges are rounded by per-vertex radii.

### FilletPrismOptions

- **类型**: `interface`
- **签名**: `interface FilletPrismOptions { profile; height; radii; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `readonly P2[]` |
| `height` | 是 | `number` |
| `radii` | 是 | `readonly number[]` |
| `label` | 否 | `string` |

### findDefects

- **类型**: `function`
- **签名**: `(shape: Shape, options?: HealOptions) => Result<readonly Defect[], ModelingError>`
- **说明**: Detect duplicate vertices, vertex/edge gaps, free edges and slivers on `shape`.

### Foot

- **类型**: `type`
- **签名**: `type Foot = | { readonly kind: 'face'; readonly id: number; readonly u: number; readonly v: number; readonly point: P3; } | { readonly kind: 'edge'; readonly id: number; readonly t: number; readonly …`
- **说明**: Where a query result touches a Shape: a face at (u, v), an edge at parameter t, or a vertex.

### Frame

- **类型**: `interface`
- **签名**: `interface Frame { o; x; y; z }`
- **说明**: Right-handed orthonormal frame, `y = z x x`; stored so no consumer recomputes it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `o` | 是 | `P3` |
| `x` | 是 | `P3` |
| `y` | 是 | `P3` |
| `z` | 是 | `P3` |

### frameDefect

- **类型**: `function`
- **签名**: `(f: Frame) => string | undefined`
- **说明**: Why a frame is not a right-handed orthonormal one, or `undefined`: `non-finite-frame`, `non-unit-axis`, `non-orthogonal-axes` or `left-handed` (`x` cross `y` must point along `z`).

### heal

- **类型**: `function`
- **签名**: `(shape: Shape, options?: HealOptions) => Result<HealResult, ModelingError>`
- **说明**: Heal bounded-tolerance defects on `shape` and return the repaired shape, provenance and report.

### HealOptions

- **类型**: `interface`
- **签名**: `interface HealOptions { tol? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tol` | 否 | `number` |

### HealReport

- **类型**: `interface`
- **签名**: `interface HealReport { before; repairs; unrepaired; issuesBefore; issuesAfter; valid; notes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `before` | 是 | `readonly Defect[]` |
| `repairs` | 是 | `readonly Repair[]` |
| `unrepaired` | 是 | `readonly Unrepaired[]` |
| `issuesBefore` | 是 | `readonly BrepIssue[]` |
| `issuesAfter` | 是 | `readonly BrepIssue[]` |
| `valid` | 是 | `boolean` |
| `notes` | 是 | `readonly string[]` |

### HealResult

- **类型**: `interface`
- **签名**: `interface HealResult { report }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `report` | 是 | `HealReport` |

### holeLoops

- **类型**: `function`
- **签名**: `(shape: Shape, face: number) => number[]`
- **说明**: The hole loops of a face as shape loop indices.

### housing

- **类型**: `function`
- **签名**: `(options: HousingOptions) => Result<Shape, ModelingError>`
- **说明**: A rectangular base with one cylindrical boss unioned on and one through-bore cut through it.

### HousingOptions

- **类型**: `interface`
- **签名**: `interface HousingOptions { size; bossX; bossRadius; bossHeight; boreRadius; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `readonly [number, number, number]` |
| `bossX` | 是 | `number` |
| `bossRadius` | 是 | `number` |
| `bossHeight` | 是 | `number` |
| `boreRadius` | 是 | `number` |
| `label` | 否 | `string` |

### IDENTITY_PLACEMENT

- **类型**: `const`
- **签名**: `Placement`
- **说明**: The identity placement.

### inFaceUv

- **类型**: `function`
- **签名**: `(trim: FaceTrim, uv: P2) => boolean`
- **说明**: Whether (u, v), on the periodic cover, lies inside the face's loops.

### inspectConstraints

- **类型**: `function`
- **签名**: `(shape: Shape) => Result<ConstraintInspection, ModelingError>`
- **说明**: A JSON-safe summary for AI callers: the derived set plus counts per kind and origin.

### intersectFaces

- **类型**: `function`
- **签名**: `(a: SsiFace, b: SsiFace, options?: SsiOptions) => Result<SsiResult, ModelingError>`
- **说明**: Intersect two untrimmed faces (at least one NURBS) by marched SSI with cubic fitting, delegated to the Rust/WASM kernel.

### IntersectionBranch

- **类型**: `interface`
- **签名**: `interface IntersectionBranch { curve; t0; t1; closed; onA; onB; receipt }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `curve` | 是 | `Curve` |
| `t0` | 是 | `number` |
| `t1` | 是 | `number` |
| `closed` | 是 | `boolean` |
| `onA` | 是 | `BranchPCurve` |
| `onB` | 是 | `BranchPCurve` |
| `receipt` | 是 | `IntersectionReceipt` |

### IntersectionPartial

- **类型**: `interface`
- **签名**: `interface IntersectionPartial { code; surfaces; gap; contact?; reason? }`
- **说明**: A pair the analytic route does not trace as branches: never a silent drop.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `IntersectionPartialCode` |
| `surfaces` | 是 | `readonly [number, number]` |
| `gap` | 是 | `number \| null` |
| `contact` | 否 | `P3` |
| `reason` | 否 | `SsiReason` |

### IntersectionPartialCode

- **类型**: `type`
- **签名**: `type IntersectionPartialCode = Extract< BrepDetailCode, 'brep-ssi-tangent' | 'brep-ssi-coincident' | 'brep-ssi-unsupported' >`

### IntersectionReceipt

- **类型**: `type`
- **签名**: `type IntersectionReceipt = 'closed-form' | { readonly bound: number }`
- **说明**: `closed-form`: a line, circle or ellipse lying on both surfaces by construction, every sample within tolerance.

### IntersectionWindow

- **类型**: `interface`
- **签名**: `interface IntersectionWindow { c; r }`
- **说明**: Bounding ball for unbounded analytic sections (such as plane-plane lines).

| 成员 | 必填 | 类型 |
|---|---|---|
| `c` | 是 | `P3` |
| `r` | 是 | `number` |

### IntersectOptions

- **类型**: `interface`
- **签名**: `interface IntersectOptions { window?; ids? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `window` | 否 | `IntersectionWindow` |
| `ids` | 否 | `readonly [number, number]` |

### intersectSurfaces

- **类型**: `function`
- **签名**: `(a: Surface, b: Surface, tol: number, options?: IntersectOptions) => Result<SurfaceIntersection, ModelingError>`
- **说明**: Intersection of two analytic or NURBS surfaces, delegated to the Rust/WASM kernel.

### JoinedCurve

- **类型**: `interface`
- **签名**: `interface JoinedCurve { points; closed; faces }`
- **说明**: A curve of one or more faces joined end to end where their endpoints coincide.

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `readonly P3[]` |
| `closed` | 是 | `boolean` |
| `faces` | 是 | `readonly number[]` |

### linearPattern

- **类型**: `function`
- **签名**: `(tool: Shape, options: LinearPatternOptions) => Result<Shape[], ModelingError>`
- **说明**: `count` copies of `tool` in a row; copy 0 is `tool` itself.

### LinearPatternOptions

- **类型**: `interface`
- **签名**: `interface LinearPatternOptions { direction; spacing; count }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `direction` | 是 | `P3` |
| `spacing` | 是 | `number` |
| `count` | 是 | `number` |

### loft

- **类型**: `function`
- **签名**: `(options: LoftOptions) => Result<Shape, ModelingError>`
- **说明**: Lofts planar polygonal sections (optionally with holes and different vertex counts) into one solid.

### LoftOptions

- **类型**: `interface`
- **签名**: `interface LoftOptions { sections; mode?; samples?; label?; role? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sections` | 是 | `readonly LoftSection[]` |
| `mode` | 否 | `'ruled' \| 'smooth'` |
| `samples` | 否 | `number` |
| `label` | 否 | `string` |
| `role` | 否 | `string` |

### LoftSection

- **类型**: `interface`
- **签名**: `interface LoftSection { profile; holes?; frame }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `readonly P2[]` |
| `holes` | 否 | `readonly (readonly P2[])[]` |
| `frame` | 是 | `Frame` |

### Loop

- **类型**: `interface`
- **签名**: `interface Loop { coedges; outer }`
- **说明**: Coedges head to tail in (u, v); outer loops run counter-clockwise, holes clockwise.

| 成员 | 必填 | 类型 |
|---|---|---|
| `coedges` | 是 | `readonly number[]` |
| `outer` | 是 | `boolean` |

### makeFrame

- **类型**: `function`
- **签名**: `(o: P3, z: P3, xHint?: P3) => Frame`
- **说明**: Right-handed orthonormal frame at `o` with axis `z`; `x` is `xHint` made orthogonal to `z` (a deterministic perpendicular when absent or parallel to `z`).

### measure

- **类型**: `function`
- **签名**: `(shape: Shape) => Result<Measure, ModelingError>`
- **说明**: Closed-form area and divergence-theorem volume per face, summed per shell; no tessellation.

### Measure

- **类型**: `interface`
- **签名**: `interface Measure { area; volume; centroid; faces; shells }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `area` | 是 | `number` |
| `volume` | 是 | `number` |
| `centroid` | 是 | `P3 \| null` |
| `faces` | 是 | `readonly FaceMeasure[]` |
| `shells` | 是 | `readonly FaceMeasure[]` |

### measureContinuity

- **类型**: `function`
- **签名**: `(shape: Shape, options?: ContinuityOptions) => Result<ContinuityReport, ModelingError>`
- **说明**: Per edge G0 / G1 / G2 measure straight from the exact surfaces and pcurves, never a tessellation.

### measureTrimmedFace

- **类型**: `function`
- **签名**: `(shape: Shape, faceIndex: number) => TrimmedFaceMeasure`
- **说明**: Green-boundary integrals on the face's oriented loops, including every hole and degenerate trim.

### mergeEdges

- **类型**: `function`
- **签名**: `(shape: Shape, edgeA: number, edgeB: number) => Result<EditResult, ModelingError>`
- **说明**: Merge two colinear/co-circular edges meeting at a degree-2 vertex into one edge.

### mergeFaces

- **类型**: `function`
- **签名**: `(shape: Shape, faceA: number, faceB: number) => Result<EditResult, ModelingError>`
- **说明**: Merge two adjacent faces sharing the same carrier surface into one face.

### mirrorPair

- **类型**: `function`
- **签名**: `(tool: Shape, line: PatternLine) => Result<Shape[], ModelingError>`
- **说明**: `tool` and its half turn about `line`.

### nurbsSegment

- **类型**: `function`
- **签名**: `(points: readonly P2[], options?: InterpolateOptions) => Result<ProfileSegment, ModelingError>`
- **说明**: Profile segment through `points` ([radius, z] pairs, the first being the previous profile point and the last the segment end) by interpolation with `interpolate`.

### offsetSurface

- **类型**: `function`
- **签名**: `(s: Surface, d: number, reversed?: boolean) => Result<Surface, ModelingError>`
- **说明**: The surface every point of `s` reaches when moved `d` along the oriented outward normal (`reversed` faces flip it).

### ParamBox

- **类型**: `type`
- **签名**: `type ParamBox = readonly [readonly [number, number], readonly [number, number]]`
- **说明**: `[[u0, u1], [v0, v1]]` in the parameters of one surface.

### PatternLine

- **类型**: `interface`
- **签名**: `interface PatternLine { origin; direction }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `P3` |
| `direction` | 是 | `P3` |

### PCurve

- **类型**: `type`
- **签名**: `type PCurve = | { readonly kind: 'line'; readonly o: P2; readonly d: P2 } | { readonly kind: 'circle'; readonly c: P2; readonly r: number; readonly phase: number; readonly dir: 1 | -1; } | { readonly…`
- **说明**: A curve in the (u, v) of one face, parameterized by the parameter of the EDGE it trims (so `surface(pcurve(t)) = curve(t)`): `line` is `o + t d`, `circle` is `c + r (cos(dir t + phase), sin(dir t + ph

### pcurveFor

- **类型**: `function`
- **签名**: `(surface: Surface, curve: Curve, t0: number, t1: number) => Result<PCurve, ModelingError>`
- **说明**: The curve as a trim on the surface, parameterized by the curve parameter, in closed form.

### pcurvePoint

- **类型**: `function`
- **签名**: `(p: PCurve, t: number) => P2`

### pcurveTangent

- **类型**: `function`
- **签名**: `(p: PCurve, t: number) => P2`

### pipeElbow

- **类型**: `function`
- **签名**: `(options: PipeElbowOptions) => Result<Shape, ModelingError>`
- **说明**: A hollow 90 degree pipe elbow in the xy plane.

### PipeElbowOptions

- **类型**: `interface`
- **签名**: `interface PipeElbowOptions { bend; outer; inner; leg; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bend` | 是 | `number` |
| `outer` | 是 | `number` |
| `inner` | 是 | `number` |
| `leg` | 是 | `number` |
| `label` | 否 | `string` |

### Placement

- **类型**: `interface`
- **签名**: `interface Placement { rot; t }`
- **说明**: A rigid placement: a proper rotation (rows of `rot` are its axes) followed by a translation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rot` | 是 | `readonly [P3, P3, P3]` |
| `t` | 是 | `P3` |

### Plane

- **类型**: `interface`
- **签名**: `interface Plane { origin; normal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `P3` |
| `normal` | 是 | `P3` |

### PlaneSection

- **类型**: `interface`
- **签名**: `interface PlaneSection { plane; curves; coplanarFaces; residual; chordResidual }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `plane` | 是 | `Plane` |
| `curves` | 是 | `readonly JoinedCurve[]` |
| `coplanarFaces` | 是 | `readonly number[]` |
| `residual` | 是 | `number` |
| `chordResidual` | 是 | `number` |

### ProfileSegment

- **类型**: `type`
- **签名**: `type ProfileSegment = | { readonly kind: 'line'; readonly to: P2 } | { readonly kind: 'arc'; readonly to: P2; readonly center: P2; readonly ccw?: boolean; } | { readonly kind: 'nurbs'; readonly to: P…`
- **说明**: One profile edge in the (radius, z) plane, from the previous point to `to`.

### Provenance

- **类型**: `interface`
- **签名**: `interface Provenance { faces; edges; vertices }`
- **说明**: For every entity of an edited Shape, the ids in the input Shape it derives from (empty: created by the edit).

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `readonly (readonly number[])[]` |
| `edges` | 是 | `readonly (readonly number[])[]` |
| `vertices` | 是 | `readonly (readonly number[])[]` |

### QuadOptions

- **类型**: `interface`
- **签名**: `interface QuadOptions { size; crease?; source?; trimmed?; isoQuadric?; fallback?; dominantSjFloor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 是 | `number` |
| `crease` | 否 | `number` |
| `source` | 否 | `QuadSource` |
| `trimmed` | 否 | `'blossom' \| 'blossom-penalty' \| 'quad-dominant' \| 'blossom-row' \| 'reject'` |
| `isoQuadric` | 否 | `boolean` |
| `fallback` | 否 | `'split-3'` |
| `dominantSjFloor` | 否 | `boolean` |

### quadrangulate

- **类型**: `function`
- **签名**: `(shape: Shape, options: QuadOptions) => Result<QuadResult, ModelingError>`
- **说明**: Quadrangulates an exact B-rep `Shape` into an `EditMesh`, delegated to the Rust/WASM kernel.

### QuadReport

- **类型**: `interface`
- **签名**: `interface QuadReport { faces; quads; triangles; degenerate; scaledJacobian; openEdges; nonManifoldEdges; singularities }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `number` |
| `quads` | 是 | `number` |
| `triangles` | 是 | `number` |
| `degenerate` | 是 | `number` |
| `scaledJacobian` | 是 | `{ readonly min: number; readonly mean: number }` |
| `openEdges` | 是 | `number` |
| `nonManifoldEdges` | 是 | `number` |
| `singularities` | 是 | `number` |

### QuadResult

- **类型**: `interface`
- **签名**: `interface QuadResult { mesh; faceRanges; report; faceQuality; curvedDensity }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mesh` | 是 | `EditMesh` |
| `faceRanges` | 是 | `readonly (readonly [number, number])[]` |
| `report` | 是 | `QuadReport` |
| `faceQuality` | 是 | `readonly FaceQuality[]` |
| `curvedDensity` | 是 | `number` |

### QuadSource

- **类型**: `type`
- **签名**: `type QuadSource = 'analytic' | 'boolean' | 'cut' | 'trim' | 'merge'`

### removeHole

- **类型**: `function`
- **签名**: `(shape: Shape, face: number, loop: number) => Result<EditResult, ModelingError>`
- **说明**: Fill a hole: drop the hole loop, delete the faces that make its wall (everything reached across the loop's edges), and drop the matching hole loop on the far side of a through hole.

### Repair

- **类型**: `interface`
- **签名**: `interface Repair { kind; at; amount; vertices; edges; faces }`
- **说明**: One applied repair; ids are those of the input Shape, `at` is where it happened.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `RepairKind` |
| `at` | 是 | `P3` |
| `amount` | 是 | `number` |
| `vertices` | 是 | `readonly number[]` |
| `edges` | 是 | `readonly number[]` |
| `faces` | 是 | `readonly number[]` |

### RepairKind

- **类型**: `type`
- **签名**: `type RepairKind = | 'merge-vertices' | 'raise-edge-tolerance' | 'fit-vertex' | 'sew-edges' | 'merge-sliver-face' | 'merge-sliver-edge'`

### replaceFace

- **类型**: `function`
- **签名**: `(shape: Shape, face: number, options: ReplaceFaceOptions) => Result<EditResult, ModelingError>`
- **说明**: Move a face onto another surface that contains its boundary.

### ReplaceFaceOptions

- **类型**: `interface`
- **签名**: `interface ReplaceFaceOptions { surface; pcurves? }`
- **说明**: Replace the surface under a face's boundary; pcurves come from closed forms unless given per coedge.

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `Surface` |
| `pcurves` | 否 | `Readonly<Record<number, PCurve>>` |

### revolve

- **类型**: `function`
- **签名**: `(options: RevolveOptions) => Result<Shape, ModelingError>`

### RevolveOptions

- **类型**: `interface`
- **签名**: `interface RevolveOptions { profile }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `readonly P2[]` |

### revolveProfile

- **类型**: `function`
- **签名**: `(options: RevolveProfileOptions) => Result<Shape, ModelingError>`
- **说明**: Revolve a mixed line/arc/NURBS profile about the frame z axis, delegated to Rust/WASM.

### RevolveProfileOptions

- **类型**: `interface`
- **签名**: `interface RevolveProfileOptions { start; segments; angle?; frame?; label?; role? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `start` | 是 | `P2` |
| `segments` | 是 | `readonly ProfileSegment[]` |
| `angle` | 否 | `number` |
| `frame` | 否 | `Frame` |
| `label` | 否 | `string` |
| `role` | 否 | `string` |

### revolveShell

- **类型**: `function`
- **签名**: `(options: RevolveShellOptions) => Result<Shape, ModelingError>`
- **说明**: Hollow solid of revolution: the outer meridian minus its mitred inward offset, closed by the rim face.

### RevolveShellOptions

- **类型**: `interface`
- **签名**: `interface RevolveShellOptions { profile; thickness }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `readonly P2[]` |
| `thickness` | 是 | `number` |

### SampledMesh

- **类型**: `interface`
- **签名**: `interface SampledMesh { mesh; samples; owner }`
- **说明**: The mesh vertices sampled on each B-rep edge, in edge order from `t0` to `t1`; every use of an edge shares them.

| 成员 | 必填 | 类型 |
|---|---|---|
| `mesh` | 是 | `EditMesh` |
| `samples` | 是 | `ReadonlyMap<number, readonly number[]>` |
| `owner` | 是 | `readonly number[]` |

### SearchOptions

- **类型**: `interface`
- **签名**: `interface SearchOptions { tol?; maxError?; stopBelow?; budget? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tol` | 否 | `number` |
| `maxError` | 否 | `number` |
| `stopBelow` | 否 | `number` |
| `budget` | 否 | `number` |

### Section

- **类型**: `interface`
- **签名**: `interface Section { family; origin; axis; x; y; edge; a; b, … (+3) }`
- **说明**: The 2D section in which a blend between two analytic faces is solved in closed form.

| 成员 | 必填 | 类型 |
|---|---|---|
| `family` | 是 | `'extrusion' \| 'revolution'` |
| `origin` | 是 | `P3` |
| `axis` | 是 | `P3` |
| `x` | 是 | `P3` |
| `y` | 是 | `P3` |
| `edge` | 是 | `Curve` |
| `a` | 是 | `Element2` |
| `b` | 是 | `Element2` |
| `ta` | 是 | `P2` |
| `tb` | 是 | `P2` |
| `at` | 是 | `P2` |

### sectionByPlane

- **类型**: `function`
- **签名**: `(shape: Shape, plane: Plane, options?: SectionOptions) => Result<PlaneSection, ModelingError>`
- **说明**: Traces the intersection of the plane with every face of the shape as polylines on the real surface.

### sectionOf

- **类型**: `function`
- **签名**: `(edge: Curve, t: number, a: BlendSide, b: BlendSide) => Result<Section, ModelingError>`
- **说明**: The closed-form section of an edge between two faces at edge parameter `t`, or `model-partial` `blend-nonanalytic` when the pair is neither an extrusion nor a revolution pair.

### SectionOptions

- **类型**: `interface`
- **签名**: `interface SectionOptions { resolution?; flatTol? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 否 | `number` |
| `flatTol` | 否 | `number` |

### selectFace

- **类型**: `function`
- **签名**: `(shape: Shape, query: FaceQuery) => Result<number, ModelingError>`
- **说明**: Exactly one matching face; zero or several matches is `brep-bad-argument` with the match count.

### selectFaces

- **类型**: `function`
- **签名**: `(shape: Shape, query: FaceQuery) => Result<readonly number[], ModelingError>`
- **说明**: Face indices, ascending, whose label, role, surface kind, normal and position all match `query`.

### serializeShape

- **类型**: `function`
- **签名**: `(value: Shape) => Result<string, ModelingError>`
- **说明**: The exact JSON text of a Shape: finite doubles print in the shortest form that parses back to the same bits (and `-0` is kept), keys follow one fixed order, so equal Shapes give equal text and a diges

### Shape

- **类型**: `interface`
- **签名**: `interface Shape { tol; maxTol; vertices; curves; surfaces; edges; coedges; loops, … (+2) }`
- **说明**: Frozen, hashable, JSON-serializable exact shape: plain data addressed by integer indices.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tol` | 是 | `number` |
| `maxTol` | 是 | `number` |
| `vertices` | 是 | `readonly Vertex[]` |
| `curves` | 是 | `readonly Curve[]` |
| `surfaces` | 是 | `readonly Surface[]` |
| `edges` | 是 | `readonly Edge[]` |
| `coedges` | 是 | `readonly Coedge[]` |
| `loops` | 是 | `readonly Loop[]` |
| `faces` | 是 | `readonly Face[]` |
| `shells` | 是 | `readonly Shell[]` |

### shapeDistance

- **类型**: `function`
- **签名**: `(a: Shape, b: Shape, options?: SearchOptions) => Result<ShapeDistance, ModelingError>`
- **说明**: Exact minimum distance and contact classification between two shapes.

### ShapeDistance

- **类型**: `interface`
- **签名**: `interface ShapeDistance { distance; errorBound; contact; pointA; pointB; footA; footB }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `distance` | 是 | `number` |
| `errorBound` | 是 | `number` |
| `contact` | 是 | `Contact` |
| `pointA` | 是 | `P3` |
| `pointB` | 是 | `P3` |
| `footA` | 是 | `Foot` |
| `footB` | 是 | `Foot` |

### shapeLowerBound

- **类型**: `function`
- **签名**: `(a: Shape, b: Shape) => Result<number, ModelingError>`
- **说明**: A rigorous lower bound of the distance between two shapes: the nearest pair of root bounding boxes.

### ShapePatch

- **类型**: `interface`
- **签名**: `interface ShapePatch { name; surface; trims? }`
- **说明**: One face patch.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `surface` | 是 | `NurbsSurface` |
| `trims` | 否 | `readonly (readonly Point2[])[]` |

### shapeSurfaces

- **类型**: `function`
- **签名**: `(shape: Shape, options?: ShapeSurfacesOptions) => Result<ShapeSurfaces, ModelingError>`
- **说明**: Convert analytic carriers and rectangular NURBS domains exactly into NURBS patches.

### ShapeSurfaces

- **类型**: `interface`
- **签名**: `interface ShapeSurfaces { surfaces; faces; skipped }`
- **说明**: Exact NURBS views of Shape faces, with the source face index for every emitted patch.

| 成员 | 必填 | 类型 |
|---|---|---|
| `surfaces` | 是 | `ShapePatch[]` |
| `faces` | 是 | `number[]` |
| `skipped` | 是 | `{ readonly face: number; readonly reason: string }[]` |

### ShapeSurfacesOptions

- **类型**: `interface`
- **签名**: `interface ShapeSurfacesOptions { arcDegrees? }`
- **说明**: Circular carrier spans are split into exact rational arcs no wider than this angle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `arcDegrees` | 否 | `90 \| 120` |

### Shell

- **类型**: `interface`
- **签名**: `interface Shell { faces }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `readonly number[]` |

### ShellTopology

- **类型**: `interface`
- **签名**: `interface ShellTopology { vertices; edges; faces; euler; genus }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertices` | 是 | `number` |
| `edges` | 是 | `number` |
| `faces` | 是 | `number` |
| `euler` | 是 | `number` |
| `genus` | 是 | `number` |

### signedDistance

- **类型**: `function`
- **签名**: `(shape: Shape, p: P3, options?: SearchOptions) => Result<SignedDistance, ModelingError>`
- **说明**: Exact signed distance to a closed shape's surface (negative inside, 0 on surface, positive outside).

### SignedDistance

- **类型**: `interface`
- **签名**: `interface SignedDistance { value; errorBound; point; foot }`
- **说明**: Distance to the closed shape's surface, negative inside; 0 within the shape's tolerance of the surface.

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `number` |
| `errorBound` | 是 | `number` |
| `point` | 是 | `P3` |
| `foot` | 是 | `Foot` |

### silhouette

- **类型**: `function`
- **签名**: `(shape: Shape, camera: Camera, options?: SilhouetteOptions) => Result<Silhouette, ModelingError>`
- **说明**: Extract smooth silhouette contours and sharp/open silhouette edges, delegated to Rust/WASM.

### Silhouette

- **类型**: `interface`
- **签名**: `interface Silhouette { contours; edges; residual }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `contours` | 是 | `readonly JoinedCurve[]` |
| `edges` | 是 | `readonly (readonly P3[])[]` |
| `residual` | 是 | `number` |

### SilhouetteOptions

- **类型**: `interface`
- **签名**: `interface SilhouetteOptions { resolution?; edgeSamples? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 否 | `number` |
| `edgeSamples` | 否 | `number` |

### simplify

- **类型**: `function`
- **签名**: `(shape: Shape) => Result<EditResult, ModelingError>`
- **说明**: Repeatedly merge redundant faces and edges until a fixed point is reached.

### SpanCut

- **类型**: `interface`
- **签名**: `interface SpanCut { t; on; kind; p }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `t` | 是 | `number` |
| `on` | 是 | `'a' \| 'b'` |
| `kind` | 是 | `SpanCutKind` |
| `p` | 是 | `P3` |

### SpanCutKind

- **类型**: `type`
- **签名**: `type SpanCutKind = 'u-seam' | 'v-seam' | 'pole' | 'apex'`
- **说明**: E1b step 1: cut an intersection branch where it leaves the principal parameter domain of either surface, delegated to the Rust/WASM kernel.

### sphere

- **类型**: `function`
- **签名**: `(options: SphereOptions) => Result<Shape, ModelingError>`

### SphereOptions

- **类型**: `interface`
- **签名**: `interface SphereOptions { radius }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |

### splitEdge

- **类型**: `function`
- **签名**: `(shape: Shape, edge: number, t: number) => Result<EditResult, ModelingError>`
- **说明**: Split an edge at interior parameter `t`, updating every face that uses it.

### splitFace

- **类型**: `function`
- **签名**: `(shape: Shape, face: number, options: SplitFaceOptions) => Result<EditResult, ModelingError>`
- **说明**: Split a face along a constant `u` or `v` isoline into two faces.

### SplitFaceOptions

- **类型**: `interface`
- **签名**: `interface SplitFaceOptions { axis; at }`
- **说明**: Iso-parameter split specification for `splitFace`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `axis` | 是 | `'u' \| 'v'` |
| `at` | 是 | `number` |

### SsiBranch

- **类型**: `interface`
- **签名**: `interface SsiBranch { closed; points; uvA; uvB; curve; onA; onB; bound, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `closed` | 是 | `boolean` |
| `points` | 是 | `readonly P3[]` |
| `uvA` | 是 | `readonly P2[]` |
| `uvB` | 是 | `readonly P2[]` |
| `curve` | 是 | `NurbsCurve` |
| `onA` | 是 | `NurbsCurve` |
| `onB` | 是 | `NurbsCurve` |
| `bound` | 是 | `number` |
| `ends` | 是 | `readonly [SsiEnd, SsiEnd]` |

### SsiEnd

- **类型**: `type`
- **签名**: `type SsiEnd = 'closed' | 'boundary' | 'near-tangent' | 'singular' | 'step-limit'`
- **说明**: Why one end of a branch stopped.

### SsiFace

- **类型**: `interface`
- **签名**: `interface SsiFace { surface; bounds? }`
- **说明**: One untrimmed face of a surface-surface intersection: the surface and the (u, v) rectangle it covers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `Surface` |
| `bounds` | 否 | `ParamBox` |

### SsiIssue

- **类型**: `interface`
- **签名**: `interface SsiIssue { code; reason; point?; branch? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'model-partial'` |
| `reason` | 是 | `SsiReason` |
| `point` | 否 | `P3` |
| `branch` | 否 | `number` |

### SsiOptions

- **类型**: `interface`
- **签名**: `interface SsiOptions { tol?; minAngle?; seedResolution?; sag?; maxSteps? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tol` | 否 | `number` |
| `minAngle` | 否 | `number` |
| `seedResolution` | 否 | `number` |
| `sag` | 否 | `number` |
| `maxSteps` | 否 | `number` |

### SsiReason

- **类型**: `type`
- **签名**: `type SsiReason = | 'ssi-near-tangent' | 'ssi-tangent-contact' | 'ssi-singular' | 'ssi-step-limit' | 'ssi-fit-tolerance' | 'ssi-pair-unsupported' | 'ssi-seed-budget'`
- **说明**: Reasons a result is `partial`: never a silent drop.

### SsiResult

- **类型**: `interface`
- **签名**: `interface SsiResult { status; branches; issues; stats }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'ok' \| 'partial'` |
| `branches` | 是 | `readonly SsiBranch[]` |
| `issues` | 是 | `readonly SsiIssue[]` |
| `stats` | 是 | `SsiStats` |

### SsiStats

- **类型**: `interface`
- **签名**: `interface SsiStats { leaves; seeds; steps }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `leaves` | 是 | `number` |
| `seeds` | 是 | `number` |
| `steps` | 是 | `number` |

### Surface

- **类型**: `type`
- **签名**: `type Surface = | { readonly kind: 'plane'; readonly frame: Frame } | { readonly kind: 'cylinder'; readonly frame: Frame; readonly radius: number } | { readonly kind: 'sphere'; readonly frame: Frame; …`
- **说明**: Analytic surfaces.

### surfaceDerivatives

- **类型**: `function`
- **签名**: `(s: Surface, u: number, v: number) => { du: P3; dv: P3; }`
- **说明**: First partial derivatives `dp/du`, `dp/dv`.

### surfaceDomain

- **类型**: `function`
- **签名**: `(s: Surface) => SurfaceDomain`

### SurfaceDomain

- **类型**: `interface`
- **签名**: `interface SurfaceDomain { uPeriod; vPeriod; uMin; uMax; vMin; vMax }`
- **说明**: Period (0 = none) and bounds of each surface parameter.

| 成员 | 必填 | 类型 |
|---|---|---|
| `uPeriod` | 是 | `number` |
| `vPeriod` | 是 | `number` |
| `uMin` | 是 | `number` |
| `uMax` | 是 | `number` |
| `vMin` | 是 | `number` |
| `vMax` | 是 | `number` |

### SurfaceIntersection

- **类型**: `interface`
- **签名**: `interface SurfaceIntersection { branches; partials }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `branches` | 是 | `readonly IntersectionBranch[]` |
| `partials` | 是 | `readonly IntersectionPartial[]` |

### surfaceInverse

- **类型**: `function`
- **签名**: `(s: Surface, p: P3) => SurfaceInverse`
- **说明**: Closest-point parameters by closed form.

### SurfaceInverse

- **类型**: `interface`
- **签名**: `interface SurfaceInverse { u; v; dist }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `u` | 是 | `number` |
| `v` | 是 | `number` |
| `dist` | 是 | `number` |

### SurfaceKind

- **类型**: `type`
- **签名**: `type SurfaceKind = Surface['kind']`

### surfaceNormal

- **类型**: `function`
- **签名**: `(s: Surface, u: number, v: number) => P3`
- **说明**: Closed-form unit normal `dp/du x dp/dv` direction; defined at poles and the apex.

### surfacePoint

- **类型**: `function`
- **签名**: `(s: Surface, u: number, v: number) => P3`

### sweep

- **类型**: `function`
- **签名**: `(options: SweepOptions) => Result<Shape, ModelingError>`
- **说明**: Sweep a closed polygonal profile (with optional holes) along a curve path, delegated to Rust/WASM.

### SweepOptions

- **类型**: `interface`
- **签名**: `interface SweepOptions { profile; holes?; path; range?; stations?; fitTolerance?; twist?; xHint?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `profile` | 是 | `readonly P2[]` |
| `holes` | 否 | `readonly (readonly P2[])[]` |
| `path` | 是 | `Curve` |
| `range` | 否 | `readonly [number, number]` |
| `stations` | 否 | `number` |
| `fitTolerance` | 否 | `number` |
| `twist` | 否 | `number` |
| `xHint` | 否 | `P3` |
| `label` | 否 | `string` |
| `role` | 否 | `string` |

### tessellate

- **类型**: `function`
- **签名**: `(shape: Shape, options?: TessellateOptions) => Result<EditMesh, ModelingError>`
- **说明**: Tessellates an exact B-rep `Shape` into an `EditMesh`, delegated to the Rust/WASM kernel.

### TessellateOptions

- **类型**: `interface`
- **签名**: `interface TessellateOptions { angle?; chord?; crease?; uv? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `angle` | 否 | `number` |
| `chord` | 否 | `number` |
| `crease` | 否 | `number` |
| `uv` | 否 | `UvOptions` |

### tessellateSampled

- **类型**: `function`
- **签名**: `(shape: Shape, options?: TessellateOptions) => Result<SampledMesh, ModelingError>`
- **说明**: `tessellate` plus the per-edge sample ids and face owners, delegated to the Rust/WASM kernel.

### torus

- **类型**: `function`
- **签名**: `(options: TorusOptions) => Result<Shape, ModelingError>`

### TorusOptions

- **类型**: `interface`
- **签名**: `interface TorusOptions { major; minor }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `major` | 是 | `number` |
| `minor` | 是 | `number` |

### transformShape

- **类型**: `function`
- **签名**: `(shape: Shape, placement: Placement) => Result<Shape, ModelingError>`
- **说明**: Moves a shape rigidly.

### TrimClass

- **类型**: `type`
- **签名**: `type TrimClass = 'in' | 'out' | 'on'`
- **说明**: E1b step 2: classify a 3D point against the trimmed domain of one face, delegated to Rust/WASM.

### TrimmedFaceMeasure

- **类型**: `interface`
- **签名**: `interface TrimmedFaceMeasure { area; volume; moment }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `area` | 是 | `number` |
| `volume` | 是 | `number` |
| `moment` | 是 | `P3` |

### tub

- **类型**: `function`
- **签名**: `(options: TubOptions) => Result<Shape, ModelingError>`
- **说明**: A rectangular open-top tub with an independent thickness on each of its four walls.

### TubOptions

- **类型**: `interface`
- **签名**: `interface TubOptions { outer; height; walls; floor; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `outer` | 是 | `readonly [number, number, number, number]` |
| `height` | 是 | `number` |
| `walls` | 是 | `readonly [number, number, number, number]` |
| `floor` | 是 | `number` |
| `label` | 否 | `string` |

### Unrepaired

- **类型**: `interface`
- **签名**: `interface Unrepaired { defect; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `defect` | 是 | `Defect` |
| `reason` | 是 | `string` |

### validate

- **类型**: `function`
- **签名**: `(shape: Shape, options?: ValidationOptions) => ValidationReport`
- **说明**: Structural and geometric consistency of a Shape; never throws.

### ValidationReport

- **类型**: `interface`
- **签名**: `interface ValidationReport { ok; issues; shells; solid? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `boolean` |
| `issues` | 是 | `readonly BrepIssue[]` |
| `shells` | 是 | `readonly ShellTopology[]` |
| `solid` | 否 | `SolidReport` |

### Vertex

- **类型**: `interface`
- **签名**: `interface Vertex { p; tol }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `p` | 是 | `P3` |
| `tol` | 是 | `number` |

### wrapPeriod

- **类型**: `function`
- **签名**: `(u: number) => number`
- **说明**: `u` modulo a full turn in [0, 2 pi) for any finite input; values within 1e-9 below the seam snap to 0.
