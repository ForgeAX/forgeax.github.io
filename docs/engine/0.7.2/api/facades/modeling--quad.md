# @forgeax/engine/modeling/quad

> ForgeAX Engine 0.7.2 · Tier: `game` · 13 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/quad';
```

## Exports

### FeatureConstraint

- **Kind**: `interface`
- **Signature**: `interface FeatureConstraint { id; polyline; tolerance }`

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
