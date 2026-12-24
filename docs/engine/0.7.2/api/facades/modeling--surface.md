# @forgeax/engine/modeling/surface

> ForgeAX Engine 0.7.2 · Tier: `game` · 98 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/surface';
```

## Exports

### BirailOptions

- **Kind**: `interface`
- **Signature**: `interface BirailOptions { scale? }`
- **Summary**: Options for a two-rail sweep.

| Member | Required | Type |
|---|---|---|
| `scale` | no | `'uniform' \| 'width'` |

### BirailResult

- **Kind**: `interface`
- **Signature**: `interface BirailResult { railGap }`
- **Summary**: A two-rail sweep and the maximum sampled mismatch at each rail.

| Member | Required | Type |
|---|---|---|
| `railGap` | yes | `readonly [number, number]` |

### BlendOptions

- **Kind**: `interface`
- **Signature**: `interface BlendOptions { radius; continuity?; sides?; stations?; controlPoints?; tolerance? }`
- **Summary**: Surface fillet and blend: a rolling-ball blend between two patches that meet at a crease along a shared side.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number \| readonly (readonly [number, number])[]` |
| `continuity` | no | `'G1' \| 'G2'` |
| `sides` | no | `readonly [PatchSide, PatchSide]` |
| `stations` | no | `number` |
| `controlPoints` | no | `number` |
| `tolerance` | no | `number` |

### BlendResult

- **Kind**: `interface`
- **Signature**: `interface BlendResult { trimA; trimB; blend; setback; gap; sides }`

| Member | Required | Type |
|---|---|---|
| `trimA` | yes | `readonly Point2[]` |
| `trimB` | yes | `readonly Point2[]` |
| `blend` | yes | `NurbsSurface` |
| `setback` | yes | `readonly [number, number]` |
| `gap` | yes | `number` |
| `sides` | yes | `readonly [PatchSide, PatchSide]` |

### blendSurfaces

- **Kind**: `function`
- **Signature**: `(a: NurbsSurface, b: NurbsSurface, options: BlendOptions) => Result<BlendResult, ModelingError>`
- **Summary**: Fillet the crease where `a` and `b` share a side (see the module comment).

### checkEdgeFlow

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, lines: readonly FeatureLine[], options?: EdgeFlowOptions) => Result<EdgeFlowReport, ModelingError>`
- **Summary**: Measure edge flow on `faces` of `mesh` against the given feature lines.

### checkLayout

- **Kind**: `function`
- **Signature**: `(layout: ResolvedLayout, lines: readonly FeatureLine[], options?: LayoutCheckOptions, state?: LayoutState) => Issue<LayoutCode>[]`
- **Summary**: Check a layout: the plan (rows each side needs, primary nets, matched degrees, placed feature lines) and, for built patches, every declared side as measured: shared and mirror sides against their cont

### checkSurfaceQuality

- **Kind**: `function`
- **Signature**: `(input: SurfaceQualityInput, options?: SurfaceQualityOptions) => Result<SurfaceQualityReport, ModelingError>`
- **Summary**: Check a surface model: control-net density of every patch, continuity along every shared edge (G0 gap, G1 kink, G2 cross-edge curvature jump, against what the edge requires), and the fairness of every

### CombOptions

- **Kind**: `interface`
- **Signature**: `interface CombOptions { samples?; scale? }`

| Member | Required | Type |
|---|---|---|
| `samples` | no | `number` |
| `scale` | no | `number` |

### Continuity

- **Kind**: `type`
- **Signature**: `type Continuity = keyof typeof CONTINUITY_ORDER`

### ContinuityEdge

- **Kind**: `interface`
- **Signature**: `interface ContinuityEdge { a; sideA; trim?; b; sideB; range; samples; skipped, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `string` |
| `sideA` | yes | `PatchSide \| 'trim'` |
| `trim` | no | `number` |
| `b` | yes | `string` |
| `sideB` | yes | `PatchSide` |
| `range` | yes | `readonly [number, number]` |
| `samples` | yes | `number` |
| `skipped` | yes | `number` |
| `gap` | yes | `Worst` |
| `angle` | yes | `Worst` |
| `curvature` | yes | `Worst` |
| `rate` | no | `Worst` |
| `class` | yes | `EdgeClass` |
| `achieved` | yes | `Continuity \| 'none'` |
| `required` | no | `Continuity` |
| `feature` | no | `string` |
| `designedBreak` | yes | `boolean` |
| `pass` | no | `boolean` |

### curvatureComb

- **Kind**: `function`
- **Signature**: `(curve: NurbsCurve, options?: CombOptions) => Result<CurvatureComb, ModelingError>`
- **Summary**: Curvature comb of a curve: at each sample a tooth from the curve away from its center of curvature, of length curvature x `scale`, and the envelope through the tooth tips.

### CurvatureComb

- **Kind**: `interface`
- **Signature**: `interface CurvatureComb { positions; colors; scale; maxCurvature }`

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `Float32Array` |
| `colors` | yes | `Float32Array` |
| `scale` | yes | `number` |
| `maxCurvature` | yes | `number` |

### CurvatureKind

- **Kind**: `type`
- **Signature**: `type CurvatureKind = 'gaussian' | 'mean'`

### curvatureShading

- **Kind**: `function`
- **Signature**: `(field: SurfaceField, options: CurvatureShadingOptions) => Result<ColoredTriangles & { readonly range: number; readonly kind: CurvatureKind; }, ModelingError>`
- **Summary**: Curvature-shaded triangles and the range the colors span.

### CurvatureShadingOptions

- **Kind**: `interface`
- **Signature**: `interface CurvatureShadingOptions { kind; range? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `CurvatureKind` |
| `range` | no | `number` |

### curveFairness

- **Kind**: `function`
- **Signature**: `(line: FeatureLine, options?: FairnessOptions) => Result<CurveFairness, ModelingError>`
- **Summary**: Arc length, curvature and fairness facts of one feature curve.

### CurveFairness

- **Kind**: `interface`
- **Signature**: `interface CurveFairness { name; length; maxCurvature; inflections; designed; spikes; curvatureRate; rateRatio, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `length` | yes | `number` |
| `maxCurvature` | yes | `number` |
| `inflections` | yes | `readonly CurvePlace[]` |
| `designed` | yes | `readonly CurvePlace[]` |
| `spikes` | yes | `readonly (CurvePlace & { readonly curvature: number; readonly prominence: number; })[]` |
| `curvatureRate` | yes | `number` |
| `rateRatio` | yes | `number` |
| `rateAt` | yes | `CurvePlace` |
| `pass` | no | `boolean` |

### CurvePlace

- **Kind**: `interface`
- **Signature**: `interface CurvePlace { t; point }`

| Member | Required | Type |
|---|---|---|
| `t` | yes | `number` |
| `point` | yes | `Tuple3` |

### D09_CLASSES

- **Kind**: `const`
- **Signature**: `Readonly<Record<EdgeClass, Required<EdgeLimits>>>`
- **Summary**: Surface-quality limits: G2 edges between primary and secondary surfaces 0.01 mm / 0.1 degree / 2 % (G3 rate within 10 %), fillet edges 5 % with no G3 requirement, trim edges as primary.

### Distribution

- **Kind**: `interface`
- **Signature**: `interface Distribution { max; p50; p95; over?; limit? }`

| Member | Required | Type |
|---|---|---|
| `max` | yes | `number` |
| `p50` | yes | `number` |
| `p95` | yes | `number` |
| `over` | no | `number` |
| `limit` | no | `number` |

### divergingColor

- **Kind**: `function`
- **Signature**: `(x: number) => Tuple3`
- **Summary**: Diverging blue-white-red color of `x` in [-1, 1], as linear RGB for a vertex-color material: the display color is interpolated, then squared (gamma 2 into linear).

### draft

- **Kind**: `function`
- **Signature**: `(source: { readonly editMesh: EditMesh; readonly poisoned?: ModelingError | undefined; }, options: DraftOptions) => Result<DraftReport, ModelingError>`
- **Summary**: Draft against a pull direction: each face's angle to the direction and its class, and the faces a ray along the direction finds hidden behind other faces.

### DraftClass

- **Kind**: `type`
- **Signature**: `type DraftClass = 'safe' | 'critical' | 'undercut'`
- **Summary**: Stamping within `warn` of the direction is safe, up to 90 critical, beyond an undercut.

### DraftFace

- **Kind**: `interface`
- **Signature**: `interface DraftFace { face; angle; class }`

| Member | Required | Type |
|---|---|---|
| `face` | yes | `number` |
| `angle` | yes | `number` |
| `class` | yes | `DraftClass` |

### DraftOptions

- **Kind**: `interface`
- **Signature**: `interface DraftOptions { direction; faces?; warn? }`

| Member | Required | Type |
|---|---|---|
| `direction` | yes | `Tuple3` |
| `faces` | no | `FaceSelector` |
| `warn` | no | `number` |

### DraftReport

- **Kind**: `interface`
- **Signature**: `interface DraftReport { faces; critical; undercut; shadowed }`

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `readonly DraftFace[]` |
| `critical` | yes | `readonly number[]` |
| `undercut` | yes | `readonly number[]` |
| `shadowed` | yes | `readonly number[]` |

### EdgeClass

- **Kind**: `type`
- **Signature**: `type EdgeClass = 'primary' | 'blend' | 'trim'`
- **Summary**: Which limits an edge is judged by: patch sides, edges of a transition patch, trim edges.

### EdgeFlowCode

- **Kind**: `type`
- **Signature**: `type EdgeFlowCode = 'feature-loop' | 'aspect' | 'size-ratio' | 'triangles' | 'poles'`

### EdgeFlowOptions

- **Kind**: `interface`
- **Signature**: `interface EdgeFlowOptions { faces?; tolerance?; coverage?; maxAspect?; maxSizeRatio?; limit? }`
- **Summary**: Edge-flow measurements: how mesh edges follow given feature lines, face aspect and size-ratio distributions, triangles, and poles on the editable n-gon mesh.

| Member | Required | Type |
|---|---|---|
| `faces` | no | `readonly number[]` |
| `tolerance` | no | `number` |
| `coverage` | no | `number` |
| `maxAspect` | no | `number` |
| `maxSizeRatio` | no | `number` |
| `limit` | no | `number` |

### EdgeFlowReport

- **Kind**: `interface`
- **Signature**: `interface EdgeFlowReport { pass?; faces; quads; triangles; ngons; aspect; sizeRatio; poles, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `pass` | no | `boolean` |
| `faces` | yes | `number` |
| `quads` | yes | `number` |
| `triangles` | yes | `number` |
| `ngons` | yes | `number` |
| `aspect` | yes | `Distribution` |
| `sizeRatio` | yes | `Distribution` |
| `poles` | yes | `{ readonly count: number; readonly byValence: Readonly<Record<string, number>> }` |
| `featureLoops` | yes | `readonly FeatureLoop[]` |
| `issues` | yes | `readonly Issue<EdgeFlowCode>[]` |

### EdgeLimits

- **Kind**: `interface`
- **Signature**: `interface EdgeLimits { position?; angle?; curvatureRatio?; rateRatio? }`
- **Summary**: Per-class limits: gap (m), kink (degrees), curvature and curvature-rate jumps relative to the larger side.

| Member | Required | Type |
|---|---|---|
| `position` | no | `number` |
| `angle` | no | `number` |
| `curvatureRatio` | no | `number` |
| `rateRatio` | no | `number` |

### EdgeResidual

- **Kind**: `interface`
- **Signature**: `interface EdgeResidual { gap; angle; curvature; curvatureRatio; rate; rateRatio; samples }`
- **Summary**: Worst cross-edge deviations along one known pair of sides (`measureEdge`).

| Member | Required | Type |
|---|---|---|
| `gap` | yes | `number` |
| `angle` | yes | `number` |
| `curvature` | yes | `number` |
| `curvatureRatio` | yes | `number` |
| `rate` | yes | `number` |
| `rateRatio` | yes | `number` |
| `samples` | yes | `number` |

### ExtendOptions

- **Kind**: `interface`
- **Signature**: `interface ExtendOptions { continuity? }`

| Member | Required | Type |
|---|---|---|
| `continuity` | no | `'G1' \| 'G2'` |

### faceAspect

- **Kind**: `function`
- **Signature**: `(points: readonly Tuple3[], normal: Tuple3) => number`
- **Summary**: Aspect ratio of a face: the ratio of the principal extents of its corners in its plane.

### FairnessOptions

- **Kind**: `interface`
- **Signature**: `interface FairnessOptions { samples?; maxInflections?; spike?; maxCurvatureRate?; maxRateRatio? }`

| Member | Required | Type |
|---|---|---|
| `samples` | no | `number` |
| `maxInflections` | no | `number` |
| `spike` | no | `number` |
| `maxCurvatureRate` | no | `number` |
| `maxRateRatio` | no | `number` |

### FairSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface FairSurfaceOptions { fair; keep? }`

| Member | Required | Type |
|---|---|---|
| `fair` | yes | `{ readonly stretch?: number; readonly bend?: number; readonly rate?: number }` |
| `keep` | no | `'boundary' \| 'none'` |

### FeatureLoop

- **Kind**: `interface`
- **Signature**: `interface FeatureLoop { name; length; coverage; edges; chains; gaps; pass? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `length` | yes | `number` |
| `coverage` | yes | `number` |
| `edges` | yes | `number` |
| `chains` | yes | `number` |
| `gaps` | yes | `readonly { readonly range: readonly [number, number]; readonly point: Tuple3 }[]` |
| `pass` | no | `boolean` |

### FillBoundary

- **Kind**: `type`
- **Signature**: `type FillBoundary = | { readonly surface: NurbsSurface; readonly side: PatchSide; readonly range?: readonly [number, number]; } | { readonly curve: NurbsCurve }`
- **Summary**: N-sided hole filling by the midpoint scheme, solved as one plate: the center O sits on the boundary's normal, n quads [O, e(k-1), c(k), e(k)] join the side midpoints e and hole corners c, and all quad

### FillResidual

- **Kind**: `interface`
- **Signature**: `interface FillResidual { edge; index }`
- **Summary**: Residual of one outer side (against its neighbours) or spoke (between two quads).

| Member | Required | Type |
|---|---|---|
| `edge` | yes | `'side' \| 'spoke'` |
| `index` | yes | `number` |

### FitSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface FitSurfaceOptions { degree?; net; maxError?; maxNet?; fair?; boundaries?; parametrization?; parameters? }`
- **Summary**: Least-squares surface fitting with variational fairing terms: a grid of points is approximated by a control net much smaller than the grid, optionally with fixed boundary curves, and the net can grow 

| Member | Required | Type |
|---|---|---|
| `degree` | no | `readonly [number, number]` |
| `net` | yes | `readonly [number, number] \| 'auto'` |
| `maxError` | no | `number` |
| `maxNet` | no | `readonly [number, number]` |
| `fair` | no | `{ readonly stretch?: number; readonly bend?: number; readonly rate?: number }` |
| `boundaries` | no | `Partial<Readonly<Record<PatchSide, NurbsCurve>>>` |
| `parametrization` | no | `Parametrization` |
| `parameters` | no | `{ readonly u: readonly number[]; readonly v: readonly number[] }` |

### FitSurfaceResult

- **Kind**: `interface`
- **Signature**: `interface FitSurfaceResult { surface; rms; max; at; net; converged }`

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `NurbsSurface` |
| `rms` | yes | `number` |
| `max` | yes | `number` |
| `at` | yes | `{ readonly i: number; readonly j: number; readonly point: Tuple3 }` |
| `net` | yes | `readonly [number, number]` |
| `converged` | yes | `boolean` |

### HighlightLine

- **Kind**: `interface`
- **Signature**: `interface HighlightLine { curve; level; patches }`

| Member | Required | Type |
|---|---|---|
| `curve` | yes | `NurbsCurve` |
| `level` | yes | `number` |
| `patches` | yes | `readonly number[]` |

### highlightLines

- **Kind**: `function`
- **Signature**: `(surfaces: readonly NurbsSurface[], options: HighlightOptions) => Result<{ readonly lines: readonly HighlightLine[]; }, ModelingError>`
- **Summary**: Extract the highlight lines of `surfaces` as fitted curves (see `HighlightOptions`).

### HighlightOptions

- **Kind**: `type`
- **Signature**: `type HighlightOptions = ( | ({ readonly field: 'reflection' } & ZebraOptions) | { readonly field: 'isophote'; readonly direction: Tuple3; readonly step: number; } | { readonly field: 'section'; reado…`
- **Summary**: Which highlight lines to extract.

### InterpolateOptions

- **Kind**: `interface`
- **Signature**: `interface InterpolateOptions { degree?; parametrization?; parameters? }`

| Member | Required | Type |
|---|---|---|
| `degree` | no | `number` |
| `parametrization` | no | `Parametrization` |
| `parameters` | no | `readonly number[]` |

### isoparm

- **Kind**: `function`
- **Signature**: `(s: NurbsSurface, along: "u" | "v", f: number) => NurbsCurve`
- **Summary**: The exact isoparm of `s` at normalized `f` across direction `along` ('u' runs along u, v fixed).

### LayoutCheckOptions

- **Kind**: `interface`
- **Signature**: `interface LayoutCheckOptions { position?; angle?; curvature?; transitionCurvature?; rate?; featureTolerance?; fitTolerance?; highlight?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `position` | no | `number` |
| `angle` | no | `number` |
| `curvature` | no | `number` |
| `transitionCurvature` | no | `number` |
| `rate` | no | `number` |
| `featureTolerance` | no | `number` |
| `fitTolerance` | no | `number` |
| `highlight` | no | `{ readonly parallel?: number; readonly across?: number }` |
| `cornerAngle` | no | `number` |
| `shortSide` | no | `number` |

### LayoutCode

- **Kind**: `type`
- **Signature**: `type LayoutCode = | 'layout-unbuilt' | 'layout-fit' | 'layout-rows' | 'layout-net' | 'layout-degree' | 'layout-feature-unplaced' | 'layout-continuity' | 'layout-highlight' | 'layout-degenerate-corner'`

### LayoutEdge

- **Kind**: `interface`
- **Signature**: `interface LayoutEdge { a; sideA; b; sideB; continuity; partial }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `string` |
| `sideA` | yes | `PatchSide` |
| `b` | yes | `string` |
| `sideB` | yes | `PatchSide` |
| `continuity` | yes | `MatchLevel` |
| `partial` | yes | `boolean` |

### LayoutFit

- **Kind**: `interface`
- **Signature**: `interface LayoutFit { rms; max; converged; maxError? }`
- **Summary**: How a fitted layout patch matches its points.

| Member | Required | Type |
|---|---|---|
| `rms` | yes | `number` |
| `max` | yes | `number` |
| `converged` | yes | `boolean` |
| `maxError` | no | `number` |

### LayoutPatch

- **Kind**: `interface`
- **Signature**: `interface LayoutPatch { id; role; degree?; net?; panel?; surface?; fit?; sides? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `role` | yes | `PatchRole` |
| `degree` | no | `readonly [number, number]` |
| `net` | no | `readonly [number, number]` |
| `panel` | no | `string` |
| `surface` | no | `NurbsSurface` |
| `fit` | no | `{ readonly points: readonly (readonly Tuple3[])[] } & Omit< FitSurfaceOptions, 'degree' \| 'net' >` |
| `sides` | no | `Partial<Readonly<Record<PatchSide, LayoutSide>>>` |

### LayoutSide

- **Kind**: `type`
- **Signature**: `type LayoutSide = | { readonly to: SideRef | readonly SideRef[]; readonly continuity: MatchLevel; readonly feature?: string; } | { readonly feature: string } | { readonly mirror: 'x' | 'y' | 'z'; rea…`

### LayoutState

- **Kind**: `interface`
- **Signature**: `interface LayoutState { built?; fits?; corners? }`
- **Summary**: What a built layout holds for its checks.

| Member | Required | Type |
|---|---|---|
| `built` | no | `ReadonlyMap<string, NurbsSurface>` |
| `fits` | no | `ReadonlyMap<string, LayoutFit>` |
| `corners` | no | `ReadonlyMap<string, readonly NurbsSurface[]>` |

### lookupSurfaceDomain

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, sidecar: DomainLookupSidecar, u: number, v: number, options?: { readonly patchId?: number; readonly role?: string; }) => Result<DomainAttachmentMatch, ModelingError>`
- **Summary**: Recover the 3D position and normal on an exported surface mesh at normalized domain coordinates `(u, v)` by barycentric interpolation inside the tracked `(patchId, u, v)` corner-domain triangle (invar

### MatchLevel

- **Kind**: `type`
- **Signature**: `type MatchLevel = Continuity`
- **Summary**: Boundary matching (G0 to G3 matching): move the control rows of patch `a` next to `sideA` so it meets `b`'s `sideB` with G0 to G3 continuity.

### MatchOptions

- **Kind**: `interface`
- **Signature**: `interface MatchOptions { level; modify?; lockPosition?; opposite?; influence?; samples?; scale? }`

| Member | Required | Type |
|---|---|---|
| `level` | yes | `MatchLevel` |
| `modify` | no | `'a' \| 'both'` |
| `lockPosition` | no | `boolean` |
| `opposite` | no | `MatchLevel \| 'none'` |
| `influence` | no | `number` |
| `samples` | no | `number` |
| `scale` | no | `'fit' \| 'ends'` |

### MatchResult

- **Kind**: `interface`
- **Signature**: `interface MatchResult { a; b; residual; rows }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `NurbsSurface` |
| `b` | yes | `NurbsSurface` |
| `residual` | yes | `EdgeResidual` |
| `rows` | yes | `number` |

### measureEdge

- **Kind**: `function`
- **Signature**: `(a: NurbsSurface, sideA: PatchSide, b: NurbsSurface, sideB: PatchSide, samples?: number) => Result<EdgeResidual, ModelingError>`
- **Summary**: Measure the edge between `a`'s `sideA` and `b`'s `sideB`: each sample of `a`'s side is paired with the closest point of `b`'s side (no adjacency guess), and the worst gap, kink, curvature jump and cur

### NetworkOptions

- **Kind**: `interface`
- **Signature**: `interface NetworkOptions { degree?; samples?; tolerance? }`

| Member | Required | Type |
|---|---|---|
| `degree` | no | `number` |
| `samples` | no | `number` |
| `tolerance` | no | `number` |

### nurbs

- **Kind**: `const`
- **Signature**: `{ check: (curve: NurbsCurve) => Result<NurbsCurve, ModelingError>; checkSurface: (s: NurbsSurface) => Result<NurbsSurface, ModelingError>; point: (curve: NurbsCurve, t: number) => Tuple3; derivatives…`
- **Summary**: Builders and evaluators; everything here is pure.

### NurbsCurve

- **Kind**: `interface`
- **Signature**: `interface NurbsCurve { degree; points; weights?; knots }`
- **Summary**: NURBS curves and tensor-product surfaces (The NURBS Book, Piegl and Tiller): basis functions, rational points and derivatives, knot insertion and refinement, degree elevation, and construction by inte

| Member | Required | Type |
|---|---|---|
| `degree` | yes | `number` |
| `points` | yes | `readonly Tuple3[]` |
| `weights` | no | `readonly number[]` |
| `knots` | yes | `readonly number[]` |

### NurbsSurface

- **Kind**: `interface`
- **Signature**: `interface NurbsSurface { degreeU; degreeV; points; weights?; knotsU; knotsV }`
- **Summary**: Control net `points[i][j]`: i runs along u, j along v.

| Member | Required | Type |
|---|---|---|
| `degreeU` | yes | `number` |
| `degreeV` | yes | `number` |
| `points` | yes | `readonly (readonly Tuple3[])[]` |
| `weights` | no | `readonly (readonly number[])[]` |
| `knotsU` | yes | `readonly number[]` |
| `knotsV` | yes | `readonly number[]` |

### OffsetSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface OffsetSurfaceOptions { tolerance?; maxNet? }`
- **Summary**: Approximation controls for a free-form surface offset.

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `maxNet` | no | `readonly [number, number]` |

### OffsetSurfaceResult

- **Kind**: `interface`
- **Signature**: `interface OffsetSurfaceResult { surface; max; rms; net; converged; minRadius }`
- **Summary**: Fitted offset and independently measured geometric error.

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `NurbsSurface` |
| `max` | yes | `number` |
| `rms` | yes | `number` |
| `net` | yes | `readonly [number, number]` |
| `converged` | yes | `boolean` |
| `minRadius` | yes | `number` |

### Parametrization

- **Kind**: `type`
- **Signature**: `type Parametrization = 'uniform' | 'chord' | 'centripetal'`

### PatchRole

- **Kind**: `type`
- **Signature**: `type PatchRole = 'primary' | 'secondary' | 'transition' | 'corner' | 'glass'`
- **Summary**: Patch layout: the plan of a surface before it is built, as data.

### PatchSide

- **Kind**: `type`
- **Signature**: `type PatchSide = (typeof PATCH_SIDES)[number]`

### PatchTransition

- **Kind**: `interface`
- **Signature**: `interface PatchTransition { kind; continuity; gap? }`
- **Summary**: What makes a patch a transition: `kind` 'blend' a fillet or blend band, 'corner' a quad of a setback corner fill; `continuity` what it holds at its contact edges (the blend's or corner's continuity op

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'blend' \| 'corner'` |
| `continuity` | yes | `'G1' \| 'G2'` |
| `gap` | no | `number` |

### RailSweepOptions

- **Kind**: `interface`
- **Signature**: `interface RailSweepOptions { parameters?; frame?; tolerance?; maxStations?; degree? }`
- **Summary**: Options for an arc-length rail sweep.

| Member | Required | Type |
|---|---|---|
| `parameters` | no | `readonly number[]` |
| `frame` | no | `'rmf' \| { readonly up: Tuple3 }` |
| `tolerance` | no | `number` |
| `maxStations` | no | `number` |
| `degree` | no | `number` |

### RailSweepResult

- **Kind**: `interface`
- **Signature**: `interface RailSweepResult { surface; stations; deviation; converged }`
- **Summary**: A rail-sweep surface and its between-station convergence evidence.

| Member | Required | Type |
|---|---|---|
| `surface` | yes | `NurbsSurface` |
| `stations` | yes | `number` |
| `deviation` | yes | `number` |
| `converged` | yes | `boolean` |

### ResolvedLayout

- **Kind**: `interface`
- **Signature**: `interface ResolvedLayout { name; spec; edges }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `spec` | yes | `PatchLayoutSpec` |
| `edges` | yes | `readonly LayoutEdge[]` |

### resolveLayout

- **Kind**: `function`
- **Signature**: `(spec: PatchLayoutSpec) => Result<ResolvedLayout, ModelingError>`
- **Summary**: Check a layout's structure: ids, roles, side declarations and references.

### SHELL_WALL_ROLES

- **Kind**: `const`
- **Signature**: `readonly ["inner", "rim", "flange"]`
- **Summary**: Roles of the faces a shell adds: its wall, never part of the panel's skin.

### SideRef

- **Kind**: `type`
- **Signature**: `type SideRef = `${string}:${PatchSide}``
- **Summary**: `'P02:u0'`: side `u0` of patch `P02`.

### splitAlong

- **Kind**: `function`
- **Signature**: `(patch: SurfacePatch, cut: SplitCut, options: SplitAlongOptions) => Result<SplitAlongResult, ModelingError>`
- **Summary**: Split a patch along a shut line into two named patches with a constant gap: an isoparm cut splits the surface exactly and trims each half back by gap / 2; a curve cut keeps the whole surface in each h

### SplitAlongOptions

- **Kind**: `interface`
- **Signature**: `interface SplitAlongOptions { gap; names; ring? }`

| Member | Required | Type |
|---|---|---|
| `gap` | yes | `number` |
| `names` | yes | `readonly [string, string]` |
| `ring` | no | `number` |

### SplitAlongResult

- **Kind**: `interface`
- **Signature**: `interface SplitAlongResult { a; b; deviation }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `SurfacePatch` |
| `b` | yes | `SurfacePatch` |
| `deviation` | yes | `number` |

### SplitCut

- **Kind**: `type`
- **Signature**: `type SplitCut = | { readonly iso: 'u' | 'v'; readonly t: number } | { readonly curve: NurbsCurve; readonly tolerance?: number }`
- **Summary**: Where `splitAlong` cuts: an isoparm (`t` in the surface's own parameters) or a 3D curve on the patch.

### subdivisionLimit

- **Kind**: `function`
- **Signature**: `(mesh: EditMesh, options?: LimitOptions) => Result<LimitSurface, ModelingError>`
- **Summary**: Closed-form Catmull-Clark limit positions and normals at the requested vertices (or every vertex used by a face), backed by the Rust modeling kernel.

### SURFACE_CHECKS

- **Kind**: `const`
- **Signature**: `readonly ["color-range", "channel-missing", "zone-straddle", "zone-unknown", "uv0-range", "uv1-range", "uv1-overlap"]`
- **Summary**: P2-S1 SurfaceContract: what the exported game mesh carries per corner.

### SurfaceBlend

- **Kind**: `interface`
- **Signature**: `interface SurfaceBlend { between; name? }`
- **Summary**: A fillet between two named patches of one `m.surface` call.

| Member | Required | Type |
|---|---|---|
| `between` | yes | `readonly [string, string]` |
| `name` | no | `string` |

### SurfaceCorner

- **Kind**: `interface`
- **Signature**: `interface SurfaceCorner { blends; setback; continuity?; name? }`
- **Summary**: A setback corner: the named blends (n >= 3) meet at one vertex.

| Member | Required | Type |
|---|---|---|
| `blends` | yes | `readonly string[]` |
| `setback` | yes | `number` |
| `continuity` | no | `'G1' \| 'G2'` |
| `name` | no | `string` |

### SurfaceCurvature

- **Kind**: `interface`
- **Signature**: `interface SurfaceCurvature { point; su; sv; normal; first; second; gaussian; mean, … (+2) }`
- **Summary**: Differential geometry of a surface point (Do Carmo 3.3): unit normal along Su x Sv.

| Member | Required | Type |
|---|---|---|
| `point` | yes | `Tuple3` |
| `su` | yes | `Tuple3` |
| `sv` | yes | `Tuple3` |
| `normal` | yes | `Tuple3` |
| `first` | yes | `readonly [number, number, number]` |
| `second` | yes | `readonly [number, number, number]` |
| `gaussian` | yes | `number` |
| `mean` | yes | `number` |
| `k1` | yes | `number` |
| `k2` | yes | `number` |

### SurfaceDensity

- **Kind**: `interface`
- **Signature**: `interface SurfaceDensity { name; net; pass? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `net` | yes | `readonly [number, number]` |
| `pass` | no | `boolean` |

### SurfaceDirection

- **Kind**: `type`
- **Signature**: `type SurfaceDirection = 'u' | 'v'`
- **Summary**: Surface algebra (The NURBS Book chapter 5 applied per direction): knot insertion, refinement, degree elevation, isoparametric split, extension and compatibility.

### surfaceField

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, surfaces?: readonly NurbsSurface[], options?: SurfaceFieldOptions) => Result<SurfaceField, ModelingError>`
- **Summary**: Normals and curvatures of every render vertex.

### SurfaceField

- **Kind**: `interface`
- **Signature**: `interface SurfaceField { positions; normals; indices; gaussian; mean; patch; parameters; exactVertices }`
- **Summary**: Surface-quality views: zebra stripes, Gaussian and mean curvature shading and curvature combs.

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `Float64Array` |
| `normals` | yes | `Float64Array` |
| `indices` | yes | `Uint32Array` |
| `gaussian` | yes | `Float64Array` |
| `mean` | yes | `Float64Array` |
| `patch` | yes | `Int32Array` |
| `parameters` | yes | `Float64Array` |
| `exactVertices` | yes | `number` |

### SurfaceFieldOptions

- **Kind**: `interface`
- **Signature**: `interface SurfaceFieldOptions { tolerance?; domain? }`

| Member | Required | Type |
|---|---|---|
| `tolerance` | no | `number` |
| `domain` | no | `Float32Array \| 'uv1' \| 'uv2' \| 'uv3' \| 'uv4' \| 'uv5' \| 'uv6' \| 'uv7'` |

### SurfacePoint

- **Kind**: `interface`
- **Signature**: `interface SurfacePoint { point; normal; distance; face }`
- **Summary**: A surface point with its interpolated outward unit normal and the face it lies on.

| Member | Required | Type |
|---|---|---|
| `point` | yes | `Tuple3` |
| `normal` | yes | `Tuple3` |
| `distance` | yes | `number` |
| `face` | yes | `number` |

### SurfaceQualityCode

- **Kind**: `type`
- **Signature**: `type SurfaceQualityCode = | 'surface-density' | 'surface-continuity' | 'curve-inflection' | 'curve-spike' | 'curve-curvature-rate' | 'surface-fairness' | 'highlight' | 'nothing-checked'`

### SurfaceQualityInput

- **Kind**: `interface`
- **Signature**: `interface SurfaceQualityInput { surfaces?; curves? }`

| Member | Required | Type |
|---|---|---|
| `surfaces` | no | `readonly NamedSurface[]` |
| `curves` | no | `readonly FeatureLine[]` |

### SurfaceQualityOptions

- **Kind**: `interface`
- **Signature**: `interface SurfaceQualityOptions { position?; angle?; curvature?; curvatureFloor?; rate?; classes?; continuity?; adjacency?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `position` | no | `number` |
| `angle` | no | `number` |
| `curvature` | no | `number` |
| `curvatureFloor` | no | `number` |
| `rate` | no | `number` |
| `classes` | no | `Partial<Readonly<Record<EdgeClass, EdgeLimits>>>` |
| `continuity` | no | `Continuity` |
| `adjacency` | no | `number` |
| `reach` | no | `number` |
| `samples` | no | `number` |
| `maxNet` | no | `readonly [number, number]` |
| `fairness` | no | `FairnessOptions` |
| `isoparms` | no | `number` |
| `highlights` | no | `HighlightOptions` |

### SurfaceQualityReport

- **Kind**: `interface`
- **Signature**: `interface SurfaceQualityReport { pass?; thresholds; surfaces; edges; curves; issues; coverage }`

| Member | Required | Type |
|---|---|---|
| `pass` | no | `boolean` |
| `thresholds` | yes | `{ readonly position: number; readonly angle: number; readonly curvature?: number; readonly rate: nu…` |
| `surfaces` | yes | `readonly SurfaceDensity[]` |
| `edges` | yes | `readonly ContinuityEdge[]` |
| `curves` | yes | `readonly CurveFairness[]` |
| `issues` | yes | `readonly Issue<SurfaceQualityCode>[]` |
| `coverage` | yes | `Coverage<SurfaceQualityCode>` |

### SurfaceQuery

- **Kind**: `class`
- **Signature**: `class SurfaceQuery { dispose(), [Symbol.dispose](), surfaceNormals(), of(), surfacePoint(), occluded(), occludedBatch(), nearestBatch() }`
- **Summary**: Closest-point and ray queries against faces of a mesh: the faces' export triangulation in a Rust SAH `TriangleBvh`, with angle-weighted vertex normals interpolated barycentrically, so offsets follow a

### Worst

- **Kind**: `interface`
- **Signature**: `interface Worst { value; t; point }`
- **Summary**: Where the largest deviation of one measure occurs: side parameter (normalized) and point.

| Member | Required | Type |
|---|---|---|
| `value` | yes | `number` |
| `t` | yes | `number` |
| `point` | yes | `Tuple3` |

### ZebraOptions

- **Kind**: `interface`
- **Signature**: `interface ZebraOptions { eye?; direction?; right; up; width?; orientation?; refine? }`

| Member | Required | Type |
|---|---|---|
| `eye` | no | `Tuple3` |
| `direction` | no | `Tuple3` |
| `right` | yes | `Tuple3` |
| `up` | yes | `Tuple3` |
| `width` | no | `number` |
| `orientation` | no | `number` |
| `refine` | no | `number` |

### zebraStripes

- **Kind**: `function`
- **Signature**: `(field: SurfaceField, surfaces: readonly NurbsSurface[], options: ZebraOptions) => Result<ColoredTriangles, ModelingError>`
- **Summary**: Zebra stripes: each point reflects the view ray about its normal, and the reflected direction's angle around the stripe axis picks a stripe of a cylinder of parallel light tubes.
