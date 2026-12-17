# @forgeax/engine/ecs/world-read

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 3 个导出

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/world-read';
```

## 导出符号

### RemovedComponentsCursor

- **类型**: `interface`
- **签名**: `interface RemovedComponentsCursor { value }`
- **说明**: Per-reader position in one component's removal stream.

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `number` |

### worldRead

- **类型**: `const`
- **签名**: `typeof worldRead`
- **说明**: Stable identity for the World-owned semantic read capability.

### WorldRead

- **类型**: `interface`
- **签名**: `interface WorldRead { hasRelationshipEdge; getRelationshipEpoch; getChangedEpoch; getComponentEpoch; getAddedEpoch; getMutationEpoch; readRemoved; changedFields, … (+5) }`
- **说明**: Read-only semantic probes used by owner packages such as scene.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasRelationshipEdge` | 是 | `( component: Component, source: EntityHandle, target: EntityHandle, ) => boolean` |
| `getRelationshipEpoch` | 是 | `(component: Component) => number` |
| `getChangedEpoch` | 是 | `(entity: EntityHandle, component: Component) => number` |
| `getComponentEpoch` | 是 | `(component: Component) => number` |
| `getAddedEpoch` | 是 | `(entity: EntityHandle, component: Component) => number` |
| `getMutationEpoch` | 是 | `() => number` |
| `readRemoved` | 是 | `( component: Component, cursor: RemovedComponentsCursor, visit: (entity: EntityHandle) => void, ) =…` |
| `changedFields` | 是 | `<S extends ComponentSchema>( entity: EntityHandle, component: Component<string, S>, input: Partial<…` |
| `getFieldValue` | 是 | `( entity: EntityHandle, component: Component, fieldName: string, ) => number \| undefined` |
| `getArrayLength` | 是 | `( entity: EntityHandle, component: Component, fieldName: string, ) => number \| undefined` |
| `getArrayElement` | 是 | `( entity: EntityHandle, component: Component, fieldName: string, index: number, ) => number \| undef…` |
| `arrayEquals` | 是 | `( entity: EntityHandle, component: Component, fieldName: string, values: ArrayLike<number>, ) => bo…` |
| `copyArray` | 是 | `( entity: EntityHandle, component: Component, fieldName: string, target: TypedArrayFor<ScalarFieldT…` |
