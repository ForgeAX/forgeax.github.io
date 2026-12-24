# @forgeax/engine/ecs/replica

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 11 个导出

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/replica';
```

## 导出符号

### createWorldReplica

- **类型**: `function`
- **签名**: `(world: World, components: readonly Component[], options?: WorldReplicaOptions) => WorldReplica`

### createWorldReplicaSource

- **类型**: `function`
- **签名**: `(world: World, components: readonly Component[]) => WorldReplicaSource`

### WorldReplica

- **类型**: `interface`
- **签名**: `interface WorldReplica { apply; entity; source; unresolvedAsset?; forEach; resolveReferences; size; clear }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `apply` | 是 | `(delta: WorldReplicaDelta) => Result<WorldReplicaApplyStats, WorldReplicaError>` |
| `entity` | 是 | `(source: number) => EntityHandle \| undefined` |
| `source` | 是 | `(entity: EntityHandle) => number \| undefined` |
| `unresolvedAsset` | 否 | `(entity: EntityHandle, component: Component, field: string, index?: number) => number \| undefined` |
| `forEach` | 是 | `(visit: (source: number, entity: EntityHandle) => void) => void` |
| `resolveReferences` | 是 | `() => Result<number, WorldReplicaError>` |
| `size` | 是 | `number` |
| `clear` | 是 | `() => void` |

### WorldReplicaApplyStats

- **类型**: `interface`
- **签名**: `interface WorldReplicaApplyStats { spawned; despawned; written; pendingReferences }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `spawned` | 是 | `number` |
| `despawned` | 是 | `number` |
| `written` | 是 | `number` |
| `pendingReferences` | 是 | `number` |

### WorldReplicaDelta

- **类型**: `interface`
- **签名**: `interface WorldReplicaDelta { baseline; components?; removed; sections }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseline` | 是 | `boolean` |
| `components` | 否 | `readonly string[]` |
| `removed` | 是 | `number[]` |
| `sections` | 是 | `WorldReplicaSection[]` |

### WorldReplicaError

- **类型**: `class`
- **签名**: `class WorldReplicaError`

### WorldReplicaErrorCode

- **类型**: `type`
- **签名**: `type WorldReplicaErrorCode = | 'replica-component-set-mismatch' | 'replica-section-shape' | 'replica-write-failed'`

### WorldReplicaOptions

- **类型**: `interface`
- **签名**: `interface WorldReplicaOptions { remapAsset?; bindLocal? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `remapAsset` | 否 | `(handle: number, target: string) => number` |
| `bindLocal` | 否 | `( component: Component, source: number, value: Readonly<Record<string, unknown>>, ) => Record<strin…` |

### WorldReplicaRead

- **类型**: `interface`
- **签名**: `interface WorldReplicaRead { delta; visitedRows; accept }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `delta` | 是 | `WorldReplicaDelta` |
| `visitedRows` | 是 | `number` |
| `accept` | 是 | `() => void` |

### WorldReplicaSection

- **类型**: `interface`
- **签名**: `interface WorldReplicaSection { component; entities; values?; packed?; absent; local? }`
- **说明**: Values of one declared component for the entities whose value or membership changed.

| 成员 | 必填 | 类型 |
|---|---|---|
| `component` | 是 | `number` |
| `entities` | 是 | `number[]` |
| `values` | 否 | `Record<string, unknown>[]` |
| `packed` | 否 | `Record<string, TypedArrayFor<ScalarFieldType>>` |
| `absent` | 是 | `number[]` |
| `local` | 否 | `number[]` |

### WorldReplicaSource

- **类型**: `interface`
- **签名**: `interface WorldReplicaSource { read; invalidate }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `() => WorldReplicaRead` |
| `invalidate` | 是 | `() => void` |
