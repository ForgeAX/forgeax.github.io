# @forgeax/engine/ecs/replica

> ForgeAX Engine 0.7.2 · Tier: `game` · 11 exports

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/replica';
```

## Exports

### createWorldReplica

- **Kind**: `function`
- **Signature**: `(world: World, components: readonly Component[], options?: WorldReplicaOptions) => WorldReplica`

### createWorldReplicaSource

- **Kind**: `function`
- **Signature**: `(world: World, components: readonly Component[]) => WorldReplicaSource`

### WorldReplica

- **Kind**: `interface`
- **Signature**: `interface WorldReplica { apply; entity; source; unresolvedAsset?; forEach; resolveReferences; size; clear }`

| Member | Required | Type |
|---|---|---|
| `apply` | yes | `(delta: WorldReplicaDelta) => Result<WorldReplicaApplyStats, WorldReplicaError>` |
| `entity` | yes | `(source: number) => EntityHandle \| undefined` |
| `source` | yes | `(entity: EntityHandle) => number \| undefined` |
| `unresolvedAsset` | no | `(entity: EntityHandle, component: Component, field: string, index?: number) => number \| undefined` |
| `forEach` | yes | `(visit: (source: number, entity: EntityHandle) => void) => void` |
| `resolveReferences` | yes | `() => Result<number, WorldReplicaError>` |
| `size` | yes | `number` |
| `clear` | yes | `() => void` |

### WorldReplicaApplyStats

- **Kind**: `interface`
- **Signature**: `interface WorldReplicaApplyStats { spawned; despawned; written; pendingReferences }`

| Member | Required | Type |
|---|---|---|
| `spawned` | yes | `number` |
| `despawned` | yes | `number` |
| `written` | yes | `number` |
| `pendingReferences` | yes | `number` |

### WorldReplicaDelta

- **Kind**: `interface`
- **Signature**: `interface WorldReplicaDelta { baseline; components?; removed; sections }`

| Member | Required | Type |
|---|---|---|
| `baseline` | yes | `boolean` |
| `components` | no | `readonly string[]` |
| `removed` | yes | `number[]` |
| `sections` | yes | `WorldReplicaSection[]` |

### WorldReplicaError

- **Kind**: `class`
- **Signature**: `class WorldReplicaError`

### WorldReplicaErrorCode

- **Kind**: `type`
- **Signature**: `type WorldReplicaErrorCode = | 'replica-component-set-mismatch' | 'replica-section-shape' | 'replica-write-failed'`

### WorldReplicaOptions

- **Kind**: `interface`
- **Signature**: `interface WorldReplicaOptions { remapAsset?; bindLocal? }`

| Member | Required | Type |
|---|---|---|
| `remapAsset` | no | `(handle: number, target: string) => number` |
| `bindLocal` | no | `( component: Component, source: number, value: Readonly<Record<string, unknown>>, ) => Record<strin…` |

### WorldReplicaRead

- **Kind**: `interface`
- **Signature**: `interface WorldReplicaRead { delta; visitedRows; accept }`

| Member | Required | Type |
|---|---|---|
| `delta` | yes | `WorldReplicaDelta` |
| `visitedRows` | yes | `number` |
| `accept` | yes | `() => void` |

### WorldReplicaSection

- **Kind**: `interface`
- **Signature**: `interface WorldReplicaSection { component; entities; values?; packed?; absent; local? }`
- **Summary**: Values of one declared component for the entities whose value or membership changed.

| Member | Required | Type |
|---|---|---|
| `component` | yes | `number` |
| `entities` | yes | `number[]` |
| `values` | no | `Record<string, unknown>[]` |
| `packed` | no | `Record<string, TypedArrayFor<ScalarFieldType>>` |
| `absent` | yes | `number[]` |
| `local` | no | `number[]` |

### WorldReplicaSource

- **Kind**: `interface`
- **Signature**: `interface WorldReplicaSource { read; invalidate }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `() => WorldReplicaRead` |
| `invalidate` | yes | `() => void` |
