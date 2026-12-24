# @forgeax/engine/modeling/quad

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 13 个导出

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/quad';
```

## 导出符号

### FeatureConstraint

- **类型**: `interface`
- **签名**: `interface FeatureConstraint { id; polyline; tolerance }`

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
