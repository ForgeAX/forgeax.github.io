# @forgeax/engine/animation/spline-ik

> ForgeAX Engine 0.7.0 · Tier: `game` · 11 exports

Animation graph and playback domain.

```ts
import { ... } from '@forgeax/engine/animation/spline-ik';
```

## Exports

### createSplineIKSolver

- **Kind**: `function`
- **Signature**: `(world: World, options: { readonly joints: readonly EntityHandle[]; readonly forwardAxis?: number; readonly upAxis?: number; }) => Result<SplineIKSolver, SplineIKError>`
- **Summary**: Compiled explicit chain over ordinary Scene transforms; Skin has no second pose owner.

### SplineIK

- **Kind**: `component`
- **Signature**: `Component<"SplineIK", { readonly path: "entity"; readonly root: "entity"; readonly tip: "entity"; readonly forwardAxis: "enum"; readonly upAxis: "enum"; readonly lengthMode: "enum"; readonly offset: …`
- **Summary**: Ordinary SceneAsset entity references, resolved per instance by the Scene owner.

### SplineIKControls

- **Kind**: `interface`
- **Signature**: `interface SplineIKControls { origin?; offset?; direction?; weight?; lengthMode?; twistStart?; twistEnd? }`

| Member | Required | Type |
|---|---|---|
| `origin` | no | `Vec3Like` |
| `offset` | no | `number` |
| `direction` | no | `1 \| -1` |
| `weight` | no | `number` |
| `lengthMode` | no | `'preserve' \| 'fit'` |
| `twistStart` | no | `number` |
| `twistEnd` | no | `number` |

### SplineIKError

- **Kind**: `class`
- **Signature**: `class SplineIKError`
- **Summary**: Closed expected failures; no chain is committed after failed evaluation.

### SplineIKErrorCode

- **Kind**: `type`
- **Signature**: `type SplineIKErrorCode = | 'spline-ik-invalid' | 'spline-ik-stale' | 'spline-ik-length-unreachable' | 'spline-ik-conflict'`

### SplineIKLength

- **Kind**: `const`
- **Signature**: `{ readonly preserve: 0; readonly fit: 1; }`

### splineIKPlugin

- **Kind**: `function`
- **Signature**: `(options?: { readonly onError?: (controller: EntityHandle, failure: SplineIKError) => void; }) => Plugin`
- **Summary**: Install beside Scene and the ordinary Animation plugin in the same World.

### SplineIKRestore

- **Kind**: `system`
- **Signature**: `SystemSet`

### SplineIKResult

- **Kind**: `interface`
- **Signature**: `interface SplineIKResult { curveLength; extended }`

| Member | Required | Type |
|---|---|---|
| `curveLength` | yes | `number` |
| `extended` | yes | `boolean` |

### SplineIKSolve

- **Kind**: `system`
- **Signature**: `SystemSet`

### SplineIKSolver

- **Kind**: `interface`
- **Signature**: `interface SplineIKSolver { joints; restoreBase; solve }`

| Member | Required | Type |
|---|---|---|
| `joints` | yes | `readonly EntityHandle[]` |
| `restoreBase` | yes | `() => Result<void, SplineIKError>` |
| `solve` | yes | `(path: PreparedPath, controls?: SplineIKControls) => Result<SplineIKResult, SplineIKError>` |
