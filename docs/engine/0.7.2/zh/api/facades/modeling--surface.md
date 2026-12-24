# @forgeax/engine/modeling/surface

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 98 个导出

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/surface';
```

## 导出符号

### BirailOptions

- **类型**: `interface`
- **签名**: `interface BirailOptions { scale? }`
- **说明**: Options for a two-rail sweep.

| 成员 | 必填 | 类型 |
|---|---|---|
| `scale` | 否 | `'uniform' \| 'width'` |

### BirailResult

- **类型**: `interface`
- **签名**: `interface BirailResult { railGap }`
- **说明**: A two-rail sweep and the maximum sampled mismatch at each rail.

| 成员 | 必填 | 类型 |
|---|---|---|
| `railGap` | 是 | `readonly [number, number]` |

### BlendOptions

- **类型**: `interface`
- **签名**: `interface BlendOptions { radius; continuity?; sides?; stations?; controlPoints?; tolerance? }`
- **说明**: Surface fillet and blend: a rolling-ball blend between two patches that meet at a crease along a shared side.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number \| readonly (readonly [number, number])[]` |
| `continuity` | 否 | `'G1' \| 'G2'` |
| `sides` | 否 | `readonly [PatchSide, PatchSide]` |
| `stations` | 否 | `number` |
| `controlPoints` | 否 | `number` |
| `tolerance` | 否 | `number` |

### BlendResult

- **类型**: `interface`
- **签名**: `interface BlendResult { trimA; trimB; blend; setback; gap; sides }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `trimA` | 是 | `readonly Point2[]` |
| `trimB` | 是 | `readonly Point2[]` |
| `blend` | 是 | `NurbsSurface` |
| `setback` | 是 | `readonly [number, number]` |
| `gap` | 是 | `number` |
| `sides` | 是 | `readonly [PatchSide, PatchSide]` |

### blendSurfaces

- **类型**: `function`
- **签名**: `(a: NurbsSurface, b: NurbsSurface, options: BlendOptions) => Result<BlendResult, ModelingError>`
- **说明**: Fillet the crease where `a` and `b` share a side (see the module comment).

### checkEdgeFlow

- **类型**: `function`
- **签名**: `(mesh: EditMesh, lines: readonly FeatureLine[], options?: EdgeFlowOptions) => Result<EdgeFlowReport, ModelingError>`
- **说明**: Measure edge flow on `faces` of `mesh` against the given feature lines.

### checkLayout

- **类型**: `function`
- **签名**: `(layout: ResolvedLayout, lines: readonly FeatureLine[], options?: LayoutCheckOptions, state?: LayoutState) => Issue<LayoutCode>[]`
- **说明**: Check a layout: the plan (rows each side needs, primary nets, matched degrees, placed feature lines) and, for built patches, every declared side as measured: shared and mirror sides against their cont

### checkSurfaceQuality

- **类型**: `function`
- **签名**: `(input: SurfaceQualityInput, options?: SurfaceQualityOptions) => Result<SurfaceQualityReport, ModelingError>`
- **说明**: Check a surface model: control-net density of every patch, continuity along every shared edge (G0 gap, G1 kink, G2 cross-edge curvature jump, against what the edge requires), and the fairness of every

### CombOptions

- **类型**: `interface`
- **签名**: `interface CombOptions { samples?; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `samples` | 否 | `number` |
| `scale` | 否 | `number` |

### Continuity

- **类型**: `type`
- **签名**: `type Continuity = keyof typeof CONTINUITY_ORDER`

### ContinuityEdge

- **类型**: `interface`
- **签名**: `interface ContinuityEdge { a; sideA; trim?; b; sideB; range; samples; skipped, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `string` |
| `sideA` | 是 | `PatchSide \| 'trim'` |
| `trim` | 否 | `number` |
| `b` | 是 | `string` |
| `sideB` | 是 | `PatchSide` |
| `range` | 是 | `readonly [number, number]` |
| `samples` | 是 | `number` |
| `skipped` | 是 | `number` |
| `gap` | 是 | `Worst` |
| `angle` | 是 | `Worst` |
| `curvature` | 是 | `Worst` |
| `rate` | 否 | `Worst` |
| `class` | 是 | `EdgeClass` |
| `achieved` | 是 | `Continuity \| 'none'` |
| `required` | 否 | `Continuity` |
| `feature` | 否 | `string` |
| `designedBreak` | 是 | `boolean` |
| `pass` | 否 | `boolean` |

### curvatureComb

- **类型**: `function`
- **签名**: `(curve: NurbsCurve, options?: CombOptions) => Result<CurvatureComb, ModelingError>`
- **说明**: Curvature comb of a curve: at each sample a tooth from the curve away from its center of curvature, of length curvature x `scale`, and the envelope through the tooth tips.

### CurvatureComb

- **类型**: `interface`
- **签名**: `interface CurvatureComb { positions; colors; scale; maxCurvature }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float32Array` |
| `colors` | 是 | `Float32Array` |
| `scale` | 是 | `number` |
| `maxCurvature` | 是 | `number` |

### CurvatureKind

- **类型**: `type`
- **签名**: `type CurvatureKind = 'gaussian' | 'mean'`

### curvatureShading

- **类型**: `function`
- **签名**: `(field: SurfaceField, options: CurvatureShadingOptions) => Result<ColoredTriangles & { readonly range: number; readonly kind: CurvatureKind; }, ModelingError>`
- **说明**: Curvature-shaded triangles and the range the colors span.

### CurvatureShadingOptions

- **类型**: `interface`
- **签名**: `interface CurvatureShadingOptions { kind; range? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `CurvatureKind` |
| `range` | 否 | `number` |

### curveFairness

- **类型**: `function`
- **签名**: `(line: FeatureLine, options?: FairnessOptions) => Result<CurveFairness, ModelingError>`
- **说明**: Arc length, curvature and fairness facts of one feature curve.

### CurveFairness

- **类型**: `interface`
- **签名**: `interface CurveFairness { name; length; maxCurvature; inflections; designed; spikes; curvatureRate; rateRatio, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `length` | 是 | `number` |
| `maxCurvature` | 是 | `number` |
| `inflections` | 是 | `readonly CurvePlace[]` |
| `designed` | 是 | `readonly CurvePlace[]` |
| `spikes` | 是 | `readonly (CurvePlace & { readonly curvature: number; readonly prominence: number; })[]` |
| `curvatureRate` | 是 | `number` |
| `rateRatio` | 是 | `number` |
| `rateAt` | 是 | `CurvePlace` |
| `pass` | 否 | `boolean` |

### CurvePlace

- **类型**: `interface`
- **签名**: `interface CurvePlace { t; point }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `t` | 是 | `number` |
| `point` | 是 | `Tuple3` |

### D09_CLASSES

- **类型**: `const`
- **签名**: `Readonly<Record<EdgeClass, Required<EdgeLimits>>>`
- **说明**: Surface-quality limits: G2 edges between primary and secondary surfaces 0.01 mm / 0.1 degree / 2 % (G3 rate within 10 %), fillet edges 5 % with no G3 requirement, trim edges as primary.

### Distribution

- **类型**: `interface`
- **签名**: `interface Distribution { max; p50; p95; over?; limit? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `max` | 是 | `number` |
| `p50` | 是 | `number` |
| `p95` | 是 | `number` |
| `over` | 否 | `number` |
| `limit` | 否 | `number` |

### divergingColor

- **类型**: `function`
- **签名**: `(x: number) => Tuple3`
- **说明**: Diverging blue-white-red color of `x` in [-1, 1], as linear RGB for a vertex-color material: the display color is interpolated, then squared (gamma 2 into linear).

### draft

- **类型**: `function`
- **签名**: `(source: { readonly editMesh: EditMesh; readonly poisoned?: ModelingError | undefined; }, options: DraftOptions) => Result<DraftReport, ModelingError>`
- **说明**: Draft against a pull direction: each face's angle to the direction and its class, and the faces a ray along the direction finds hidden behind other faces.

### DraftClass

- **类型**: `type`
- **签名**: `type DraftClass = 'safe' | 'critical' | 'undercut'`
- **说明**: Stamping within `warn` of the direction is safe, up to 90 critical, beyond an undercut.

### DraftFace

- **类型**: `interface`
- **签名**: `interface DraftFace { face; angle; class }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `face` | 是 | `number` |
| `angle` | 是 | `number` |
| `class` | 是 | `DraftClass` |

### DraftOptions

- **类型**: `interface`
- **签名**: `interface DraftOptions { direction; faces?; warn? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `direction` | 是 | `Tuple3` |
| `faces` | 否 | `FaceSelector` |
| `warn` | 否 | `number` |

### DraftReport

- **类型**: `interface`
- **签名**: `interface DraftReport { faces; critical; undercut; shadowed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `readonly DraftFace[]` |
| `critical` | 是 | `readonly number[]` |
| `undercut` | 是 | `readonly number[]` |
| `shadowed` | 是 | `readonly number[]` |

### EdgeClass

- **类型**: `type`
- **签名**: `type EdgeClass = 'primary' | 'blend' | 'trim'`
- **说明**: Which limits an edge is judged by: patch sides, edges of a transition patch, trim edges.

### EdgeFlowCode

- **类型**: `type`
- **签名**: `type EdgeFlowCode = 'feature-loop' | 'aspect' | 'size-ratio' | 'triangles' | 'poles'`

### EdgeFlowOptions

- **类型**: `interface`
- **签名**: `interface EdgeFlowOptions { faces?; tolerance?; coverage?; maxAspect?; maxSizeRatio?; limit? }`
- **说明**: Edge-flow measurements: how mesh edges follow given feature lines, face aspect and size-ratio distributions, triangles, and poles on the editable n-gon mesh.

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 否 | `readonly number[]` |
| `tolerance` | 否 | `number` |
| `coverage` | 否 | `number` |
| `maxAspect` | 否 | `number` |
| `maxSizeRatio` | 否 | `number` |
| `limit` | 否 | `number` |

### EdgeFlowReport

- **类型**: `interface`
- **签名**: `interface EdgeFlowReport { pass?; faces; quads; triangles; ngons; aspect; sizeRatio; poles, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 否 | `boolean` |
| `faces` | 是 | `number` |
| `quads` | 是 | `number` |
| `triangles` | 是 | `number` |
| `ngons` | 是 | `number` |
| `aspect` | 是 | `Distribution` |
| `sizeRatio` | 是 | `Distribution` |
| `poles` | 是 | `{ readonly count: number; readonly byValence: Readonly<Record<string, number>> }` |
| `featureLoops` | 是 | `readonly FeatureLoop[]` |
| `issues` | 是 | `readonly Issue<EdgeFlowCode>[]` |

### EdgeLimits

- **类型**: `interface`
- **签名**: `interface EdgeLimits { position?; angle?; curvatureRatio?; rateRatio? }`
- **说明**: Per-class limits: gap (m), kink (degrees), curvature and curvature-rate jumps relative to the larger side.

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `number` |
| `angle` | 否 | `number` |
| `curvatureRatio` | 否 | `number` |
| `rateRatio` | 否 | `number` |

### EdgeResidual

- **类型**: `interface`
- **签名**: `interface EdgeResidual { gap; angle; curvature; curvatureRatio; rate; rateRatio; samples }`
- **说明**: Worst cross-edge deviations along one known pair of sides (`measureEdge`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `gap` | 是 | `number` |
| `angle` | 是 | `number` |
| `curvature` | 是 | `number` |
| `curvatureRatio` | 是 | `number` |
| `rate` | 是 | `number` |
| `rateRatio` | 是 | `number` |
| `samples` | 是 | `number` |

### ExtendOptions

- **类型**: `interface`
- **签名**: `interface ExtendOptions { continuity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `continuity` | 否 | `'G1' \| 'G2'` |

### faceAspect

- **类型**: `function`
- **签名**: `(points: readonly Tuple3[], normal: Tuple3) => number`
- **说明**: Aspect ratio of a face: the ratio of the principal extents of its corners in its plane.

### FairnessOptions

- **类型**: `interface`
- **签名**: `interface FairnessOptions { samples?; maxInflections?; spike?; maxCurvatureRate?; maxRateRatio? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `samples` | 否 | `number` |
| `maxInflections` | 否 | `number` |
| `spike` | 否 | `number` |
| `maxCurvatureRate` | 否 | `number` |
| `maxRateRatio` | 否 | `number` |

### FairSurfaceOptions

- **类型**: `interface`
- **签名**: `interface FairSurfaceOptions { fair; keep? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fair` | 是 | `{ readonly stretch?: number; readonly bend?: number; readonly rate?: number }` |
| `keep` | 否 | `'boundary' \| 'none'` |

### FeatureLoop

- **类型**: `interface`
- **签名**: `interface FeatureLoop { name; length; coverage; edges; chains; gaps; pass? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `length` | 是 | `number` |
| `coverage` | 是 | `number` |
| `edges` | 是 | `number` |
| `chains` | 是 | `number` |
| `gaps` | 是 | `readonly { readonly range: readonly [number, number]; readonly point: Tuple3 }[]` |
| `pass` | 否 | `boolean` |

### FillBoundary

- **类型**: `type`
- **签名**: `type FillBoundary = | { readonly surface: NurbsSurface; readonly side: PatchSide; readonly range?: readonly [number, number]; } | { readonly curve: NurbsCurve }`
- **说明**: N-sided hole filling by the midpoint scheme, solved as one plate: the center O sits on the boundary's normal, n quads [O, e(k-1), c(k), e(k)] join the side midpoints e and hole corners c, and all quad

### FillResidual

- **类型**: `interface`
- **签名**: `interface FillResidual { edge; index }`
- **说明**: Residual of one outer side (against its neighbours) or spoke (between two quads).

| 成员 | 必填 | 类型 |
|---|---|---|
| `edge` | 是 | `'side' \| 'spoke'` |
| `index` | 是 | `number` |

### FitSurfaceOptions

- **类型**: `interface`
- **签名**: `interface FitSurfaceOptions { degree?; net; maxError?; maxNet?; fair?; boundaries?; parametrization?; parameters? }`
- **说明**: Least-squares surface fitting with variational fairing terms: a grid of points is approximated by a control net much smaller than the grid, optionally with fixed boundary curves, and the net can grow 

| 成员 | 必填 | 类型 |
|---|---|---|
| `degree` | 否 | `readonly [number, number]` |
| `net` | 是 | `readonly [number, number] \| 'auto'` |
| `maxError` | 否 | `number` |
| `maxNet` | 否 | `readonly [number, number]` |
| `fair` | 否 | `{ readonly stretch?: number; readonly bend?: number; readonly rate?: number }` |
| `boundaries` | 否 | `Partial<Readonly<Record<PatchSide, NurbsCurve>>>` |
| `parametrization` | 否 | `Parametrization` |
| `parameters` | 否 | `{ readonly u: readonly number[]; readonly v: readonly number[] }` |

### FitSurfaceResult

- **类型**: `interface`
- **签名**: `interface FitSurfaceResult { surface; rms; max; at; net; converged }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `NurbsSurface` |
| `rms` | 是 | `number` |
| `max` | 是 | `number` |
| `at` | 是 | `{ readonly i: number; readonly j: number; readonly point: Tuple3 }` |
| `net` | 是 | `readonly [number, number]` |
| `converged` | 是 | `boolean` |

### HighlightLine

- **类型**: `interface`
- **签名**: `interface HighlightLine { curve; level; patches }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `curve` | 是 | `NurbsCurve` |
| `level` | 是 | `number` |
| `patches` | 是 | `readonly number[]` |

### highlightLines

- **类型**: `function`
- **签名**: `(surfaces: readonly NurbsSurface[], options: HighlightOptions) => Result<{ readonly lines: readonly HighlightLine[]; }, ModelingError>`
- **说明**: Extract the highlight lines of `surfaces` as fitted curves (see `HighlightOptions`).

### HighlightOptions

- **类型**: `type`
- **签名**: `type HighlightOptions = ( | ({ readonly field: 'reflection' } & ZebraOptions) | { readonly field: 'isophote'; readonly direction: Tuple3; readonly step: number; } | { readonly field: 'section'; reado…`
- **说明**: Which highlight lines to extract.

### InterpolateOptions

- **类型**: `interface`
- **签名**: `interface InterpolateOptions { degree?; parametrization?; parameters? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `degree` | 否 | `number` |
| `parametrization` | 否 | `Parametrization` |
| `parameters` | 否 | `readonly number[]` |

### isoparm

- **类型**: `function`
- **签名**: `(s: NurbsSurface, along: "u" | "v", f: number) => NurbsCurve`
- **说明**: The exact isoparm of `s` at normalized `f` across direction `along` ('u' runs along u, v fixed).

### LayoutCheckOptions

- **类型**: `interface`
- **签名**: `interface LayoutCheckOptions { position?; angle?; curvature?; transitionCurvature?; rate?; featureTolerance?; fitTolerance?; highlight?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `number` |
| `angle` | 否 | `number` |
| `curvature` | 否 | `number` |
| `transitionCurvature` | 否 | `number` |
| `rate` | 否 | `number` |
| `featureTolerance` | 否 | `number` |
| `fitTolerance` | 否 | `number` |
| `highlight` | 否 | `{ readonly parallel?: number; readonly across?: number }` |
| `cornerAngle` | 否 | `number` |
| `shortSide` | 否 | `number` |

### LayoutCode

- **类型**: `type`
- **签名**: `type LayoutCode = | 'layout-unbuilt' | 'layout-fit' | 'layout-rows' | 'layout-net' | 'layout-degree' | 'layout-feature-unplaced' | 'layout-continuity' | 'layout-highlight' | 'layout-degenerate-corner'`

### LayoutEdge

- **类型**: `interface`
- **签名**: `interface LayoutEdge { a; sideA; b; sideB; continuity; partial }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `string` |
| `sideA` | 是 | `PatchSide` |
| `b` | 是 | `string` |
| `sideB` | 是 | `PatchSide` |
| `continuity` | 是 | `MatchLevel` |
| `partial` | 是 | `boolean` |

### LayoutFit

- **类型**: `interface`
- **签名**: `interface LayoutFit { rms; max; converged; maxError? }`
- **说明**: How a fitted layout patch matches its points.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rms` | 是 | `number` |
| `max` | 是 | `number` |
| `converged` | 是 | `boolean` |
| `maxError` | 否 | `number` |

### LayoutPatch

- **类型**: `interface`
- **签名**: `interface LayoutPatch { id; role; degree?; net?; panel?; surface?; fit?; sides? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `role` | 是 | `PatchRole` |
| `degree` | 否 | `readonly [number, number]` |
| `net` | 否 | `readonly [number, number]` |
| `panel` | 否 | `string` |
| `surface` | 否 | `NurbsSurface` |
| `fit` | 否 | `{ readonly points: readonly (readonly Tuple3[])[] } & Omit< FitSurfaceOptions, 'degree' \| 'net' >` |
| `sides` | 否 | `Partial<Readonly<Record<PatchSide, LayoutSide>>>` |

### LayoutSide

- **类型**: `type`
- **签名**: `type LayoutSide = | { readonly to: SideRef | readonly SideRef[]; readonly continuity: MatchLevel; readonly feature?: string; } | { readonly feature: string } | { readonly mirror: 'x' | 'y' | 'z'; rea…`

### LayoutState

- **类型**: `interface`
- **签名**: `interface LayoutState { built?; fits?; corners? }`
- **说明**: What a built layout holds for its checks.

| 成员 | 必填 | 类型 |
|---|---|---|
| `built` | 否 | `ReadonlyMap<string, NurbsSurface>` |
| `fits` | 否 | `ReadonlyMap<string, LayoutFit>` |
| `corners` | 否 | `ReadonlyMap<string, readonly NurbsSurface[]>` |

### lookupSurfaceDomain

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, sidecar: DomainLookupSidecar, u: number, v: number, options?: { readonly patchId?: number; readonly role?: string; }) => Result<DomainAttachmentMatch, ModelingError>`
- **说明**: Recover the 3D position and normal on an exported surface mesh at normalized domain coordinates `(u, v)` by barycentric interpolation inside the tracked `(patchId, u, v)` corner-domain triangle (invar

### MatchLevel

- **类型**: `type`
- **签名**: `type MatchLevel = Continuity`
- **说明**: Boundary matching (G0 to G3 matching): move the control rows of patch `a` next to `sideA` so it meets `b`'s `sideB` with G0 to G3 continuity.

### MatchOptions

- **类型**: `interface`
- **签名**: `interface MatchOptions { level; modify?; lockPosition?; opposite?; influence?; samples?; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `MatchLevel` |
| `modify` | 否 | `'a' \| 'both'` |
| `lockPosition` | 否 | `boolean` |
| `opposite` | 否 | `MatchLevel \| 'none'` |
| `influence` | 否 | `number` |
| `samples` | 否 | `number` |
| `scale` | 否 | `'fit' \| 'ends'` |

### MatchResult

- **类型**: `interface`
- **签名**: `interface MatchResult { a; b; residual; rows }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `NurbsSurface` |
| `b` | 是 | `NurbsSurface` |
| `residual` | 是 | `EdgeResidual` |
| `rows` | 是 | `number` |

### measureEdge

- **类型**: `function`
- **签名**: `(a: NurbsSurface, sideA: PatchSide, b: NurbsSurface, sideB: PatchSide, samples?: number) => Result<EdgeResidual, ModelingError>`
- **说明**: Measure the edge between `a`'s `sideA` and `b`'s `sideB`: each sample of `a`'s side is paired with the closest point of `b`'s side (no adjacency guess), and the worst gap, kink, curvature jump and cur

### NetworkOptions

- **类型**: `interface`
- **签名**: `interface NetworkOptions { degree?; samples?; tolerance? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `degree` | 否 | `number` |
| `samples` | 否 | `number` |
| `tolerance` | 否 | `number` |

### nurbs

- **类型**: `const`
- **签名**: `{ check: (curve: NurbsCurve) => Result<NurbsCurve, ModelingError>; checkSurface: (s: NurbsSurface) => Result<NurbsSurface, ModelingError>; point: (curve: NurbsCurve, t: number) => Tuple3; derivatives…`
- **说明**: Builders and evaluators; everything here is pure.

### NurbsCurve

- **类型**: `interface`
- **签名**: `interface NurbsCurve { degree; points; weights?; knots }`
- **说明**: NURBS curves and tensor-product surfaces (The NURBS Book, Piegl and Tiller): basis functions, rational points and derivatives, knot insertion and refinement, degree elevation, and construction by inte

| 成员 | 必填 | 类型 |
|---|---|---|
| `degree` | 是 | `number` |
| `points` | 是 | `readonly Tuple3[]` |
| `weights` | 否 | `readonly number[]` |
| `knots` | 是 | `readonly number[]` |

### NurbsSurface

- **类型**: `interface`
- **签名**: `interface NurbsSurface { degreeU; degreeV; points; weights?; knotsU; knotsV }`
- **说明**: Control net `points[i][j]`: i runs along u, j along v.

| 成员 | 必填 | 类型 |
|---|---|---|
| `degreeU` | 是 | `number` |
| `degreeV` | 是 | `number` |
| `points` | 是 | `readonly (readonly Tuple3[])[]` |
| `weights` | 否 | `readonly (readonly number[])[]` |
| `knotsU` | 是 | `readonly number[]` |
| `knotsV` | 是 | `readonly number[]` |

### OffsetSurfaceOptions

- **类型**: `interface`
- **签名**: `interface OffsetSurfaceOptions { tolerance?; maxNet? }`
- **说明**: Approximation controls for a free-form surface offset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `maxNet` | 否 | `readonly [number, number]` |

### OffsetSurfaceResult

- **类型**: `interface`
- **签名**: `interface OffsetSurfaceResult { surface; max; rms; net; converged; minRadius }`
- **说明**: Fitted offset and independently measured geometric error.

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `NurbsSurface` |
| `max` | 是 | `number` |
| `rms` | 是 | `number` |
| `net` | 是 | `readonly [number, number]` |
| `converged` | 是 | `boolean` |
| `minRadius` | 是 | `number` |

### Parametrization

- **类型**: `type`
- **签名**: `type Parametrization = 'uniform' | 'chord' | 'centripetal'`

### PatchRole

- **类型**: `type`
- **签名**: `type PatchRole = 'primary' | 'secondary' | 'transition' | 'corner' | 'glass'`
- **说明**: Patch layout: the plan of a surface before it is built, as data.

### PatchSide

- **类型**: `type`
- **签名**: `type PatchSide = (typeof PATCH_SIDES)[number]`

### PatchTransition

- **类型**: `interface`
- **签名**: `interface PatchTransition { kind; continuity; gap? }`
- **说明**: What makes a patch a transition: `kind` 'blend' a fillet or blend band, 'corner' a quad of a setback corner fill; `continuity` what it holds at its contact edges (the blend's or corner's continuity op

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'blend' \| 'corner'` |
| `continuity` | 是 | `'G1' \| 'G2'` |
| `gap` | 否 | `number` |

### RailSweepOptions

- **类型**: `interface`
- **签名**: `interface RailSweepOptions { parameters?; frame?; tolerance?; maxStations?; degree? }`
- **说明**: Options for an arc-length rail sweep.

| 成员 | 必填 | 类型 |
|---|---|---|
| `parameters` | 否 | `readonly number[]` |
| `frame` | 否 | `'rmf' \| { readonly up: Tuple3 }` |
| `tolerance` | 否 | `number` |
| `maxStations` | 否 | `number` |
| `degree` | 否 | `number` |

### RailSweepResult

- **类型**: `interface`
- **签名**: `interface RailSweepResult { surface; stations; deviation; converged }`
- **说明**: A rail-sweep surface and its between-station convergence evidence.

| 成员 | 必填 | 类型 |
|---|---|---|
| `surface` | 是 | `NurbsSurface` |
| `stations` | 是 | `number` |
| `deviation` | 是 | `number` |
| `converged` | 是 | `boolean` |

### ResolvedLayout

- **类型**: `interface`
- **签名**: `interface ResolvedLayout { name; spec; edges }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `spec` | 是 | `PatchLayoutSpec` |
| `edges` | 是 | `readonly LayoutEdge[]` |

### resolveLayout

- **类型**: `function`
- **签名**: `(spec: PatchLayoutSpec) => Result<ResolvedLayout, ModelingError>`
- **说明**: Check a layout's structure: ids, roles, side declarations and references.

### SHELL_WALL_ROLES

- **类型**: `const`
- **签名**: `readonly ["inner", "rim", "flange"]`
- **说明**: Roles of the faces a shell adds: its wall, never part of the panel's skin.

### SideRef

- **类型**: `type`
- **签名**: `type SideRef = `${string}:${PatchSide}``
- **说明**: `'P02:u0'`: side `u0` of patch `P02`.

### splitAlong

- **类型**: `function`
- **签名**: `(patch: SurfacePatch, cut: SplitCut, options: SplitAlongOptions) => Result<SplitAlongResult, ModelingError>`
- **说明**: Split a patch along a shut line into two named patches with a constant gap: an isoparm cut splits the surface exactly and trims each half back by gap / 2; a curve cut keeps the whole surface in each h

### SplitAlongOptions

- **类型**: `interface`
- **签名**: `interface SplitAlongOptions { gap; names; ring? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gap` | 是 | `number` |
| `names` | 是 | `readonly [string, string]` |
| `ring` | 否 | `number` |

### SplitAlongResult

- **类型**: `interface`
- **签名**: `interface SplitAlongResult { a; b; deviation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `SurfacePatch` |
| `b` | 是 | `SurfacePatch` |
| `deviation` | 是 | `number` |

### SplitCut

- **类型**: `type`
- **签名**: `type SplitCut = | { readonly iso: 'u' | 'v'; readonly t: number } | { readonly curve: NurbsCurve; readonly tolerance?: number }`
- **说明**: Where `splitAlong` cuts: an isoparm (`t` in the surface's own parameters) or a 3D curve on the patch.

### subdivisionLimit

- **类型**: `function`
- **签名**: `(mesh: EditMesh, options?: LimitOptions) => Result<LimitSurface, ModelingError>`
- **说明**: Closed-form Catmull-Clark limit positions and normals at the requested vertices (or every vertex used by a face), backed by the Rust modeling kernel.

### SURFACE_CHECKS

- **类型**: `const`
- **签名**: `readonly ["color-range", "channel-missing", "zone-straddle", "zone-unknown", "uv0-range", "uv1-range", "uv1-overlap"]`
- **说明**: P2-S1 SurfaceContract: what the exported game mesh carries per corner.

### SurfaceBlend

- **类型**: `interface`
- **签名**: `interface SurfaceBlend { between; name? }`
- **说明**: A fillet between two named patches of one `m.surface` call.

| 成员 | 必填 | 类型 |
|---|---|---|
| `between` | 是 | `readonly [string, string]` |
| `name` | 否 | `string` |

### SurfaceCorner

- **类型**: `interface`
- **签名**: `interface SurfaceCorner { blends; setback; continuity?; name? }`
- **说明**: A setback corner: the named blends (n >= 3) meet at one vertex.

| 成员 | 必填 | 类型 |
|---|---|---|
| `blends` | 是 | `readonly string[]` |
| `setback` | 是 | `number` |
| `continuity` | 否 | `'G1' \| 'G2'` |
| `name` | 否 | `string` |

### SurfaceCurvature

- **类型**: `interface`
- **签名**: `interface SurfaceCurvature { point; su; sv; normal; first; second; gaussian; mean, … (+2) }`
- **说明**: Differential geometry of a surface point (Do Carmo 3.3): unit normal along Su x Sv.

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 是 | `Tuple3` |
| `su` | 是 | `Tuple3` |
| `sv` | 是 | `Tuple3` |
| `normal` | 是 | `Tuple3` |
| `first` | 是 | `readonly [number, number, number]` |
| `second` | 是 | `readonly [number, number, number]` |
| `gaussian` | 是 | `number` |
| `mean` | 是 | `number` |
| `k1` | 是 | `number` |
| `k2` | 是 | `number` |

### SurfaceDensity

- **类型**: `interface`
- **签名**: `interface SurfaceDensity { name; net; pass? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `net` | 是 | `readonly [number, number]` |
| `pass` | 否 | `boolean` |

### SurfaceDirection

- **类型**: `type`
- **签名**: `type SurfaceDirection = 'u' | 'v'`
- **说明**: Surface algebra (The NURBS Book chapter 5 applied per direction): knot insertion, refinement, degree elevation, isoparametric split, extension and compatibility.

### surfaceField

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, surfaces?: readonly NurbsSurface[], options?: SurfaceFieldOptions) => Result<SurfaceField, ModelingError>`
- **说明**: Normals and curvatures of every render vertex.

### SurfaceField

- **类型**: `interface`
- **签名**: `interface SurfaceField { positions; normals; indices; gaussian; mean; patch; parameters; exactVertices }`
- **说明**: Surface-quality views: zebra stripes, Gaussian and mean curvature shading and curvature combs.

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float64Array` |
| `normals` | 是 | `Float64Array` |
| `indices` | 是 | `Uint32Array` |
| `gaussian` | 是 | `Float64Array` |
| `mean` | 是 | `Float64Array` |
| `patch` | 是 | `Int32Array` |
| `parameters` | 是 | `Float64Array` |
| `exactVertices` | 是 | `number` |

### SurfaceFieldOptions

- **类型**: `interface`
- **签名**: `interface SurfaceFieldOptions { tolerance?; domain? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tolerance` | 否 | `number` |
| `domain` | 否 | `Float32Array \| 'uv1' \| 'uv2' \| 'uv3' \| 'uv4' \| 'uv5' \| 'uv6' \| 'uv7'` |

### SurfacePoint

- **类型**: `interface`
- **签名**: `interface SurfacePoint { point; normal; distance; face }`
- **说明**: A surface point with its interpolated outward unit normal and the face it lies on.

| 成员 | 必填 | 类型 |
|---|---|---|
| `point` | 是 | `Tuple3` |
| `normal` | 是 | `Tuple3` |
| `distance` | 是 | `number` |
| `face` | 是 | `number` |

### SurfaceQualityCode

- **类型**: `type`
- **签名**: `type SurfaceQualityCode = | 'surface-density' | 'surface-continuity' | 'curve-inflection' | 'curve-spike' | 'curve-curvature-rate' | 'surface-fairness' | 'highlight' | 'nothing-checked'`

### SurfaceQualityInput

- **类型**: `interface`
- **签名**: `interface SurfaceQualityInput { surfaces?; curves? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surfaces` | 否 | `readonly NamedSurface[]` |
| `curves` | 否 | `readonly FeatureLine[]` |

### SurfaceQualityOptions

- **类型**: `interface`
- **签名**: `interface SurfaceQualityOptions { position?; angle?; curvature?; curvatureFloor?; rate?; classes?; continuity?; adjacency?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `number` |
| `angle` | 否 | `number` |
| `curvature` | 否 | `number` |
| `curvatureFloor` | 否 | `number` |
| `rate` | 否 | `number` |
| `classes` | 否 | `Partial<Readonly<Record<EdgeClass, EdgeLimits>>>` |
| `continuity` | 否 | `Continuity` |
| `adjacency` | 否 | `number` |
| `reach` | 否 | `number` |
| `samples` | 否 | `number` |
| `maxNet` | 否 | `readonly [number, number]` |
| `fairness` | 否 | `FairnessOptions` |
| `isoparms` | 否 | `number` |
| `highlights` | 否 | `HighlightOptions` |

### SurfaceQualityReport

- **类型**: `interface`
- **签名**: `interface SurfaceQualityReport { pass?; thresholds; surfaces; edges; curves; issues; coverage }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 否 | `boolean` |
| `thresholds` | 是 | `{ readonly position: number; readonly angle: number; readonly curvature?: number; readonly rate: nu…` |
| `surfaces` | 是 | `readonly SurfaceDensity[]` |
| `edges` | 是 | `readonly ContinuityEdge[]` |
| `curves` | 是 | `readonly CurveFairness[]` |
| `issues` | 是 | `readonly Issue<SurfaceQualityCode>[]` |
| `coverage` | 是 | `Coverage<SurfaceQualityCode>` |

### SurfaceQuery

- **类型**: `class`
- **签名**: `class SurfaceQuery { dispose(), [Symbol.dispose](), surfaceNormals(), of(), surfacePoint(), occluded(), occludedBatch(), nearestBatch() }`
- **说明**: Closest-point and ray queries against faces of a mesh: the faces' export triangulation in a Rust SAH `TriangleBvh`, with angle-weighted vertex normals interpolated barycentrically, so offsets follow a

### Worst

- **类型**: `interface`
- **签名**: `interface Worst { value; t; point }`
- **说明**: Where the largest deviation of one measure occurs: side parameter (normalized) and point.

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `number` |
| `t` | 是 | `number` |
| `point` | 是 | `Tuple3` |

### ZebraOptions

- **类型**: `interface`
- **签名**: `interface ZebraOptions { eye?; direction?; right; up; width?; orientation?; refine? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `eye` | 否 | `Tuple3` |
| `direction` | 否 | `Tuple3` |
| `right` | 是 | `Tuple3` |
| `up` | 是 | `Tuple3` |
| `width` | 否 | `number` |
| `orientation` | 否 | `number` |
| `refine` | 否 | `number` |

### zebraStripes

- **类型**: `function`
- **签名**: `(field: SurfaceField, surfaces: readonly NurbsSurface[], options: ZebraOptions) => Result<ColoredTriangles, ModelingError>`
- **说明**: Zebra stripes: each point reflects the view ray about its normal, and the reflected direction's angle around the stripe axis picks a stripe of a cylinder of parallel light tubes.
