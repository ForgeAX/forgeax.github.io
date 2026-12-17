# @forgeax/engine/animation/spline-ik

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 11 个导出

Animation graph and playback domain.

```ts
import { ... } from '@forgeax/engine/animation/spline-ik';
```

## 导出符号

### createSplineIKSolver

- **类型**: `function`
- **签名**: `(world: World, options: { readonly joints: readonly EntityHandle[]; readonly forwardAxis?: number; readonly upAxis?: number; }) => Result<SplineIKSolver, SplineIKError>`
- **说明**: Compiled explicit chain over ordinary Scene transforms; Skin has no second pose owner.

### SplineIK

- **类型**: `component`
- **签名**: `Component<"SplineIK", { readonly path: "entity"; readonly root: "entity"; readonly tip: "entity"; readonly forwardAxis: "enum"; readonly upAxis: "enum"; readonly lengthMode: "enum"; readonly offset: …`
- **说明**: Ordinary SceneAsset entity references, resolved per instance by the Scene owner.

### SplineIKControls

- **类型**: `interface`
- **签名**: `interface SplineIKControls { origin?; offset?; direction?; weight?; lengthMode?; twistStart?; twistEnd? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 否 | `Vec3Like` |
| `offset` | 否 | `number` |
| `direction` | 否 | `1 \| -1` |
| `weight` | 否 | `number` |
| `lengthMode` | 否 | `'preserve' \| 'fit'` |
| `twistStart` | 否 | `number` |
| `twistEnd` | 否 | `number` |

### SplineIKError

- **类型**: `class`
- **签名**: `class SplineIKError`
- **说明**: Closed expected failures; no chain is committed after failed evaluation.

### SplineIKErrorCode

- **类型**: `type`
- **签名**: `type SplineIKErrorCode = | 'spline-ik-invalid' | 'spline-ik-stale' | 'spline-ik-length-unreachable' | 'spline-ik-conflict'`

### SplineIKLength

- **类型**: `const`
- **签名**: `{ readonly preserve: 0; readonly fit: 1; }`

### splineIKPlugin

- **类型**: `function`
- **签名**: `(options?: { readonly onError?: (controller: EntityHandle, failure: SplineIKError) => void; }) => Plugin`
- **说明**: Install beside Scene and the ordinary Animation plugin in the same World.

### SplineIKRestore

- **类型**: `system`
- **签名**: `SystemSet`

### SplineIKResult

- **类型**: `interface`
- **签名**: `interface SplineIKResult { curveLength; extended }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `curveLength` | 是 | `number` |
| `extended` | 是 | `boolean` |

### SplineIKSolve

- **类型**: `system`
- **签名**: `SystemSet`

### SplineIKSolver

- **类型**: `interface`
- **签名**: `interface SplineIKSolver { joints; restoreBase; solve }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `joints` | 是 | `readonly EntityHandle[]` |
| `restoreBase` | 是 | `() => Result<void, SplineIKError>` |
| `solve` | 是 | `(path: PreparedPath, controls?: SplineIKControls) => Result<SplineIKResult, SplineIKError>` |
