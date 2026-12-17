# @forgeax/engine/modeling/quad

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 22 个导出

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/quad';
```

## 导出符号

### AlignmentStats

- **类型**: `interface`
- **签名**: `interface AlignmentStats { edges; mean; p95; max }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `edges` | 是 | `number` |
| `mean` | 是 | `number` |
| `p95` | 是 | `number` |
| `max` | 是 | `number` |

### constrainedFaceField

- **类型**: `function`
- **签名**: `(shape: Shape, options?: ConstrainedFieldOptions) => Result<ConstrainedField, ModelingError>`
- **说明**: The smoothest cross field on the selected faces of `shape` that is aligned to every `align-tangent` constraint edge and has no singularity within `zoneWidth` median segment lengths of a hard loop.

### ConstrainedField

- **类型**: `interface`
- **签名**: `interface ConstrainedField { field; faceOf; zone; aligned; hardLoops; constraints; report }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 是 | `CrossField` |
| `faceOf` | 是 | `Uint32Array` |
| `zone` | 是 | `Uint8Array` |
| `aligned` | 是 | `readonly (readonly [number, number])[]` |
| `hardLoops` | 是 | `readonly (readonly [number, number])[]` |
| `constraints` | 是 | `FeatureConstraintSet` |
| `report` | 是 | `ConstrainedFieldReport` |

### ConstrainedFieldOptions

- **类型**: `interface`
- **签名**: `interface ConstrainedFieldOptions { tessellate?; faces?; zoneWidth?; maxPinJumpDegrees? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tessellate` | 否 | `TessellateOptions` |
| `faces` | 否 | `readonly number[]` |
| `zoneWidth` | 否 | `number` |
| `maxPinJumpDegrees` | 否 | `number` |

### ConstrainedFieldReport

- **类型**: `interface`
- **签名**: `interface ConstrainedFieldReport { cross; alignedEdges; hardSegments; zoneDistance; zoneTriangles; maxPinJumpDegrees; singularities; singularitiesInZone }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cross` | 是 | `CrossFieldReport` |
| `alignedEdges` | 是 | `number` |
| `hardSegments` | 是 | `number` |
| `zoneDistance` | 是 | `number` |
| `zoneTriangles` | 是 | `number` |
| `maxPinJumpDegrees` | 是 | `number` |
| `singularities` | 是 | `number` |
| `singularitiesInZone` | 是 | `number` |

### FeatureConstraint

- **类型**: `interface`
- **签名**: `interface FeatureConstraint { id; polyline; tolerance }`
- **说明**: An AI-authored feature: a polyline the output must reproduce within `tolerance` (metres of the case).

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `polyline` | 是 | `readonly Tuple3[]` |
| `tolerance` | 是 | `number` |

### FeatureDeviation

- **类型**: `interface`
- **签名**: `interface FeatureDeviation { max; byConstraint; unresolved }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `max` | 是 | `number` |
| `byConstraint` | 是 | `Readonly<Record<string, number>>` |
| `unresolved` | 是 | `readonly string[]` |

### fieldQuads

- **类型**: `function`
- **签名**: `(shape: Shape, face: number, options?: FieldQuadsOptions) => Result<FieldQuadsResult, ModelingError>`
- **说明**: A quad network of one trimmed face of `shape`, guided by its constrained cross field, delegated to the Rust/WASM kernel.

### FieldQuadsOptions

- **类型**: `interface`
- **签名**: `interface FieldQuadsOptions { field?; spacing?; interiorSpacing?; rows?; alignmentWeight?; sjFloor?; maxTriangles?; fallback? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 否 | `Omit<ConstrainedFieldOptions, 'faces'>` |
| `spacing` | 否 | `number` |
| `interiorSpacing` | 否 | `number` |
| `rows` | 否 | `number` |
| `alignmentWeight` | 否 | `number` |
| `sjFloor` | 否 | `number` |
| `maxTriangles` | 否 | `number` |
| `fallback` | 否 | `'triangles' \| 'split-3'` |

### FieldQuadsReport

- **类型**: `interface`
- **签名**: `interface FieldQuadsReport { quads; triangles; rowQuads; interiorQuads; rowsPeeled; dominantFallback; boundarySamples; minSj, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `quads` | 是 | `number` |
| `triangles` | 是 | `number` |
| `rowQuads` | 是 | `number` |
| `interiorQuads` | 是 | `number` |
| `rowsPeeled` | 是 | `number` |
| `dominantFallback` | 是 | `boolean` |
| `boundarySamples` | 是 | `number` |
| `minSj` | 是 | `number` |
| `meanSj` | 是 | `number` |
| `irregularVertices` | 是 | `number` |
| `alignment` | 是 | `{ readonly all: AlignmentStats; readonly rows: AlignmentStats; readonly loopEdges: AlignmentStats; …` |
| `field` | 是 | `ConstrainedFieldReport` |

### FieldQuadsResult

- **类型**: `interface`
- **签名**: `interface FieldQuadsResult { mesh; field; report; rowQuadCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mesh` | 是 | `EditMesh` |
| `field` | 是 | `ConstrainedField` |
| `report` | 是 | `FieldQuadsReport` |
| `rowQuadCount` | 是 | `number` |

### IntegerEdgeOffset

- **类型**: `interface`
- **签名**: `interface IntegerEdgeOffset { vertices; offset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertices` | 是 | `readonly [number, number]` |
| `offset` | 是 | `readonly [number, number]` |

### IntegerFlowOptions

- **类型**: `interface`
- **签名**: `interface IntegerFlowOptions { flowDisabled?; maxCapacity?; maxPhases? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `flowDisabled` | 否 | `boolean` |
| `maxCapacity` | 否 | `number` |
| `maxPhases` | 否 | `number` |

### IntegerFlowReport

- **类型**: `interface`
- **签名**: `interface IntegerFlowReport { faces; edges; boundaryEdges; initialSingularities; finalSingularities; initialChargeL1; finalChargeL1; changedEdges, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `faces` | 是 | `number` |
| `edges` | 是 | `number` |
| `boundaryEdges` | 是 | `number` |
| `initialSingularities` | 是 | `number` |
| `finalSingularities` | 是 | `number` |
| `initialChargeL1` | 是 | `number` |
| `finalChargeL1` | 是 | `number` |
| `changedEdges` | 是 | `number` |
| `changeL1` | 是 | `number` |
| `capacity` | 是 | `number` |
| `flowDisabled` | 是 | `boolean` |

### IntegerFlowResult

- **类型**: `interface`
- **签名**: `interface IntegerFlowResult { offsets; report }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offsets` | 是 | `readonly IntegerEdgeOffset[]` |
| `report` | 是 | `IntegerFlowReport` |

### QuadFaceProvenance

- **类型**: `interface`
- **签名**: `interface QuadFaceProvenance { face; sources; kind }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `face` | 是 | `number` |
| `sources` | 是 | `readonly number[]` |
| `kind` | 是 | `'quad' \| 'residual' \| 'passthrough'` |

### QuadQuality

- **类型**: `interface`
- **签名**: `interface QuadQuality { quadRatio; scaledJacobian; interiorNon4Valence; boundaryEdges; nonQuadFaces }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `quadRatio` | 是 | `number` |
| `scaledJacobian` | 是 | `{ readonly min: number; readonly mean: number }` |
| `interiorNon4Valence` | 是 | `number` |
| `boundaryEdges` | 是 | `number` |
| `nonQuadFaces` | 是 | `number` |

### quadRemesh

- **类型**: `function`
- **签名**: `(input: EditMesh, faces: readonly number[], options?: QuadRemeshOptions) => Result<QuadRemeshResult, ModelingError>`
- **说明**: Pair selected triangles into quads across non-protected edges, then verify each constraint against the output.

### QuadRemeshOptions

- **类型**: `interface`
- **签名**: `interface QuadRemeshOptions { constraints?; sharpDegrees?; maxAngle?; maxPlanarity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `constraints` | 否 | `readonly FeatureConstraint[]` |
| `sharpDegrees` | 否 | `number` |
| `maxAngle` | 否 | `number` |
| `maxPlanarity` | 否 | `number` |

### QuadRemeshReport

- **类型**: `interface`
- **签名**: `interface QuadRemeshReport { quality; featureDeviation; unresolvedFeatures; residualTriangles; scope; measuredFaces }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `quality` | 是 | `QuadQuality` |
| `featureDeviation` | 是 | `{ readonly max: number; readonly byConstraint: Readonly<Record<string, number>>; }` |
| `unresolvedFeatures` | 是 | `readonly string[]` |
| `residualTriangles` | 是 | `number` |
| `scope` | 是 | `'selected-faces'` |
| `measuredFaces` | 是 | `number` |

### QuadRemeshResult

- **类型**: `interface`
- **签名**: `interface QuadRemeshResult { mesh; provenance; report }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mesh` | 是 | `EditMesh` |
| `provenance` | 是 | `readonly QuadFaceProvenance[]` |
| `report` | 是 | `QuadRemeshReport` |

### solveIntegerOffsets

- **类型**: `function`
- **签名**: `(field: PositionField, options?: IntegerFlowOptions) => Result<IntegerFlowResult, ModelingError>`
- **说明**: Minimum-L1 offset correction; invalid or bounded-infeasible fields return a structured error.
