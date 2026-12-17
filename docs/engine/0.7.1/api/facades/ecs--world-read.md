# @forgeax/engine/ecs/world-read

> ForgeAX Engine 0.7.1 · Tier: `game` · 3 exports

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/world-read';
```

## Exports

### RemovedComponentsCursor

- **Kind**: `interface`
- **Signature**: `interface RemovedComponentsCursor { value }`
- **Summary**: Per-reader position in one component's removal stream.

| Member | Required | Type |
|---|---|---|
| `value` | yes | `number` |

### worldRead

- **Kind**: `const`
- **Signature**: `typeof worldRead`
- **Summary**: Stable identity for the World-owned semantic read capability.

### WorldRead

- **Kind**: `interface`
- **Signature**: `interface WorldRead { hasRelationshipEdge; getRelationshipEpoch; getChangedEpoch; getComponentEpoch; getAddedEpoch; getMutationEpoch; readRemoved; changedFields, … (+5) }`
- **Summary**: Read-only semantic probes used by owner packages such as scene.

| Member | Required | Type |
|---|---|---|
| `hasRelationshipEdge` | yes | `( component: Component, source: EntityHandle, target: EntityHandle, ) => boolean` |
| `getRelationshipEpoch` | yes | `(component: Component) => number` |
| `getChangedEpoch` | yes | `(entity: EntityHandle, component: Component) => number` |
| `getComponentEpoch` | yes | `(component: Component) => number` |
| `getAddedEpoch` | yes | `(entity: EntityHandle, component: Component) => number` |
| `getMutationEpoch` | yes | `() => number` |
| `readRemoved` | yes | `( component: Component, cursor: RemovedComponentsCursor, visit: (entity: EntityHandle) => void, ) =…` |
| `changedFields` | yes | `<S extends ComponentSchema>( entity: EntityHandle, component: Component<string, S>, input: Partial<…` |
| `getFieldValue` | yes | `( entity: EntityHandle, component: Component, fieldName: string, ) => number \| undefined` |
| `getArrayLength` | yes | `( entity: EntityHandle, component: Component, fieldName: string, ) => number \| undefined` |
| `getArrayElement` | yes | `( entity: EntityHandle, component: Component, fieldName: string, index: number, ) => number \| undef…` |
| `arrayEquals` | yes | `( entity: EntityHandle, component: Component, fieldName: string, values: ArrayLike<number>, ) => bo…` |
| `copyArray` | yes | `( entity: EntityHandle, component: Component, fieldName: string, target: TypedArrayFor<ScalarFieldT…` |
