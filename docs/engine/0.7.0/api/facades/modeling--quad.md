# @forgeax/engine/modeling/quad

> ForgeAX Engine 0.7.0 · Tier: `game` · 22 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/quad';
```

## Exports

### AlignmentStats

- **Kind**: `interface`
- **Signature**: `interface AlignmentStats { edges; mean; p95; max }`

| Member | Required | Type |
|---|---|---|
| `edges` | yes | `number` |
| `mean` | yes | `number` |
| `p95` | yes | `number` |
| `max` | yes | `number` |

### constrainedFaceField

- **Kind**: `function`
- **Signature**: `(shape: Shape, options?: ConstrainedFieldOptions) => Result<ConstrainedField, ModelingError>`
- **Summary**: The smoothest cross field on the selected faces of `shape` that is aligned to every `align-tangent` constraint edge and has no singularity within `zoneWidth` median segment lengths of a hard loop.

### ConstrainedField

- **Kind**: `interface`
- **Signature**: `interface ConstrainedField { field; faceOf; zone; aligned; hardLoops; constraints; report }`

| Member | Required | Type |
|---|---|---|
| `field` | yes | `CrossField` |
| `faceOf` | yes | `Uint32Array` |
| `zone` | yes | `Uint8Array` |
| `aligned` | yes | `readonly (readonly [number, number])[]` |
| `hardLoops` | yes | `readonly (readonly [number, number])[]` |
| `constraints` | yes | `FeatureConstraintSet` |
| `report` | yes | `ConstrainedFieldReport` |

### ConstrainedFieldOptions

- **Kind**: `interface`
- **Signature**: `interface ConstrainedFieldOptions { tessellate?; faces?; zoneWidth?; maxPinJumpDegrees? }`

| Member | Required | Type |
|---|---|---|
| `tessellate` | no | `TessellateOptions` |
| `faces` | no | `readonly number[]` |
| `zoneWidth` | no | `number` |
| `maxPinJumpDegrees` | no | `number` |

### ConstrainedFieldReport

- **Kind**: `interface`
- **Signature**: `interface ConstrainedFieldReport { cross; alignedEdges; hardSegments; zoneDistance; zoneTriangles; maxPinJumpDegrees; singularities; singularitiesInZone }`

| Member | Required | Type |
|---|---|---|
| `cross` | yes | `CrossFieldReport` |
| `alignedEdges` | yes | `number` |
| `hardSegments` | yes | `number` |
| `zoneDistance` | yes | `number` |
| `zoneTriangles` | yes | `number` |
| `maxPinJumpDegrees` | yes | `number` |
| `singularities` | yes | `number` |
| `singularitiesInZone` | yes | `number` |

### FeatureConstraint

- **Kind**: `interface`
- **Signature**: `interface FeatureConstraint { id; polyline; tolerance }`
- **Summary**: An AI-authored feature: a polyline the output must reproduce within `tolerance` (metres of the case).

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `polyline` | yes | `readonly Tuple3[]` |
| `tolerance` | yes | `number` |

### FeatureDeviation

- **Kind**: `interface`
- **Signature**: `interface FeatureDeviation { max; byConstraint; unresolved }`

| Member | Required | Type |
|---|---|---|
| `max` | yes | `number` |
| `byConstraint` | yes | `Readonly<Record<string, number>>` |
| `unresolved` | yes | `readonly string[]` |

### fieldQuads

- **Kind**: `function`
- **Signature**: `(shape: Shape, face: number, options?: FieldQuadsOptions) => Result<FieldQuadsResult, ModelingError>`
- **Summary**: A quad network of one trimmed face of `shape`, guided by its constrained cross field, delegated to the Rust/WASM kernel.

### FieldQuadsOptions

- **Kind**: `interface`
- **Signature**: `interface FieldQuadsOptions { field?; spacing?; interiorSpacing?; rows?; alignmentWeight?; sjFloor?; maxTriangles?; fallback? }`

| Member | Required | Type |
|---|---|---|
| `field` | no | `Omit<ConstrainedFieldOptions, 'faces'>` |
| `spacing` | no | `number` |
| `interiorSpacing` | no | `number` |
| `rows` | no | `number` |
| `alignmentWeight` | no | `number` |
| `sjFloor` | no | `number` |
| `maxTriangles` | no | `number` |
| `fallback` | no | `'triangles' \| 'split-3'` |

### FieldQuadsReport

- **Kind**: `interface`
- **Signature**: `interface FieldQuadsReport { quads; triangles; rowQuads; interiorQuads; rowsPeeled; dominantFallback; boundarySamples; minSj, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `quads` | yes | `number` |
| `triangles` | yes | `number` |
| `rowQuads` | yes | `number` |
| `interiorQuads` | yes | `number` |
| `rowsPeeled` | yes | `number` |
| `dominantFallback` | yes | `boolean` |
| `boundarySamples` | yes | `number` |
| `minSj` | yes | `number` |
| `meanSj` | yes | `number` |
| `irregularVertices` | yes | `number` |
| `alignment` | yes | `{ readonly all: AlignmentStats; readonly rows: AlignmentStats; readonly loopEdges: AlignmentStats; …` |
| `field` | yes | `ConstrainedFieldReport` |

### FieldQuadsResult

- **Kind**: `interface`
- **Signature**: `interface FieldQuadsResult { mesh; field; report; rowQuadCount }`

| Member | Required | Type |
|---|---|---|
| `mesh` | yes | `EditMesh` |
| `field` | yes | `ConstrainedField` |
| `report` | yes | `FieldQuadsReport` |
| `rowQuadCount` | yes | `number` |

### IntegerEdgeOffset

- **Kind**: `interface`
- **Signature**: `interface IntegerEdgeOffset { vertices; offset }`

| Member | Required | Type |
|---|---|---|
| `vertices` | yes | `readonly [number, number]` |
| `offset` | yes | `readonly [number, number]` |

### IntegerFlowOptions

- **Kind**: `interface`
- **Signature**: `interface IntegerFlowOptions { flowDisabled?; maxCapacity?; maxPhases? }`

| Member | Required | Type |
|---|---|---|
| `flowDisabled` | no | `boolean` |
| `maxCapacity` | no | `number` |
| `maxPhases` | no | `number` |

### IntegerFlowReport

- **Kind**: `interface`
- **Signature**: `interface IntegerFlowReport { faces; edges; boundaryEdges; initialSingularities; finalSingularities; initialChargeL1; finalChargeL1; changedEdges, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `faces` | yes | `number` |
| `edges` | yes | `number` |
| `boundaryEdges` | yes | `number` |
| `initialSingularities` | yes | `number` |
| `finalSingularities` | yes | `number` |
| `initialChargeL1` | yes | `number` |
| `finalChargeL1` | yes | `number` |
| `changedEdges` | yes | `number` |
| `changeL1` | yes | `number` |
| `capacity` | yes | `number` |
| `flowDisabled` | yes | `boolean` |

### IntegerFlowResult

- **Kind**: `interface`
- **Signature**: `interface IntegerFlowResult { offsets; report }`

| Member | Required | Type |
|---|---|---|
| `offsets` | yes | `readonly IntegerEdgeOffset[]` |
| `report` | yes | `IntegerFlowReport` |

### QuadFaceProvenance

- **Kind**: `interface`
- **Signature**: `interface QuadFaceProvenance { face; sources; kind }`

| Member | Required | Type |
|---|---|---|
| `face` | yes | `number` |
| `sources` | yes | `readonly number[]` |
| `kind` | yes | `'quad' \| 'residual' \| 'passthrough'` |

### QuadQuality

- **Kind**: `interface`
- **Signature**: `interface QuadQuality { quadRatio; scaledJacobian; interiorNon4Valence; boundaryEdges; nonQuadFaces }`

| Member | Required | Type |
|---|---|---|
| `quadRatio` | yes | `number` |
| `scaledJacobian` | yes | `{ readonly min: number; readonly mean: number }` |
| `interiorNon4Valence` | yes | `number` |
| `boundaryEdges` | yes | `number` |
| `nonQuadFaces` | yes | `number` |

### quadRemesh

- **Kind**: `function`
- **Signature**: `(input: EditMesh, faces: readonly number[], options?: QuadRemeshOptions) => Result<QuadRemeshResult, ModelingError>`
- **Summary**: Pair selected triangles into quads across non-protected edges, then verify each constraint against the output.

### QuadRemeshOptions

- **Kind**: `interface`
- **Signature**: `interface QuadRemeshOptions { constraints?; sharpDegrees?; maxAngle?; maxPlanarity? }`

| Member | Required | Type |
|---|---|---|
| `constraints` | no | `readonly FeatureConstraint[]` |
| `sharpDegrees` | no | `number` |
| `maxAngle` | no | `number` |
| `maxPlanarity` | no | `number` |

### QuadRemeshReport

- **Kind**: `interface`
- **Signature**: `interface QuadRemeshReport { quality; featureDeviation; unresolvedFeatures; residualTriangles; scope; measuredFaces }`

| Member | Required | Type |
|---|---|---|
| `quality` | yes | `QuadQuality` |
| `featureDeviation` | yes | `{ readonly max: number; readonly byConstraint: Readonly<Record<string, number>>; }` |
| `unresolvedFeatures` | yes | `readonly string[]` |
| `residualTriangles` | yes | `number` |
| `scope` | yes | `'selected-faces'` |
| `measuredFaces` | yes | `number` |

### QuadRemeshResult

- **Kind**: `interface`
- **Signature**: `interface QuadRemeshResult { mesh; provenance; report }`

| Member | Required | Type |
|---|---|---|
| `mesh` | yes | `EditMesh` |
| `provenance` | yes | `readonly QuadFaceProvenance[]` |
| `report` | yes | `QuadRemeshReport` |

### solveIntegerOffsets

- **Kind**: `function`
- **Signature**: `(field: PositionField, options?: IntegerFlowOptions) => Result<IntegerFlowResult, ModelingError>`
- **Summary**: Minimum-L1 offset correction; invalid or bounded-infeasible fields return a structured error.
