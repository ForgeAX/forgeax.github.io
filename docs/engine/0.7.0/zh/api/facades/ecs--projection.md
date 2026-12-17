# @forgeax/engine/ecs/projection

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 27 个导出

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/projection';
```

## 导出符号

### ArrayRange

- **类型**: `interface`
- **签名**: `interface ArrayRange { start; end }`
- **说明**: Half-open element range `[start, end)` of one array field.

| 成员 | 必填 | 类型 |
|---|---|---|
| `start` | 是 | `number` |
| `end` | 是 | `number` |

### ArrayRangesChange

- **类型**: `type`
- **签名**: `type ArrayRangesChange = readonly ArrayRange[] | 'whole'`
- **说明**: Changed element ranges after an epoch, or `'whole'` when unknown.

### ComponentNotDefinedError

- **类型**: `class`
- **签名**: `class ComponentNotDefinedError`
- **说明**: A serialized component name is absent from the supplied component catalog.

### createArchetypeReader

- **类型**: `function`
- **签名**: `<T extends object>(world: World, describe: (has: (component: Component) => boolean) => T) => (entity: EntityHandle) => T | undefined`
- **说明**: Compile immutable component-presence facts once per layout.

### createComponentPresenceReader

- **类型**: `function`
- **签名**: `(world: World, component: Component) => () => boolean`
- **说明**: Read live component occupancy, including disabled entities.

### createRenderReadLease

- **类型**: `function`
- **签名**: `(world: World) => RenderReadLease`
- **说明**: Create the render-owned lease from the ECS projection boundary.

### createStateProjection

- **类型**: `function`
- **签名**: `(world: World, components: readonly Component[], candidates?: readonly Component[]) => StateProjection`
- **说明**: Independent synchronous current-state cursors over World-owned write evidence.

### fillComponentDefaults

- **类型**: `function`
- **签名**: `<S extends ComponentSchema>(token: Component<string, S>, raw: Partial<Record<string, unknown>> | undefined) => Record<string, unknown>`
- **说明**: Fill omitted fields from definition defaults, then type defaults.

### ManagedBufferOutOfBoundsError

- **类型**: `class`
- **签名**: `class ManagedBufferOutOfBoundsError`
- **说明**: A buffer access or allocation exceeds its admitted bounds.

### markDerivedComponentChanged

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, component: Component) => Result<void, EcsError>`
- **说明**: Publish the change to a component whose payload is managed by its producer.

### observeStateChanges

- **类型**: `function`
- **签名**: `(world: World, components: readonly Component[], indices: Pick<ReadonlySet<number>, "has">) => StateChangeObservation & { resetBaseline(): void; }`
- **说明**: Observe subsequent writes to an explicitly owned set of slot indices.

### readArrayRangesChangedSince

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, component: Component, fieldName: string, since: number) => ArrayRangesChange`
- **说明**: Element ranges of one array field written through `World.setArrayRange` after mutation epoch `since`.

### readComponentMutationEpoch

- **类型**: `function`
- **签名**: `(world: World, component: Component) => number`
- **说明**: Current mutation epoch for one World-owned component token.

### readEntityComponentEpoch

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, component: Component) => number`
- **说明**: Latest epoch at which `entity`'s `component` was added or written; -1 when the entity is dead or lacks the component.

### readMutationEpoch

- **类型**: `function`
- **签名**: `(world: World) => number`
- **说明**: Current World mutation epoch; the `since` baseline for range queries.

### readMutationEpochExcept

- **类型**: `function`
- **签名**: `(world: World, except: readonly Component[]) => number`
- **说明**: Latest mutation epoch of any component token outside `except`.

### readRenderArrayView

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, component: Component, fieldName: string) => ArrayLike<number> | undefined`
- **说明**: Read one array field through the render projection boundary without materialising the component object.

### RenderChangeBatch

- **类型**: `interface`
- **签名**: `interface RenderChangeBatch { version; world }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `RenderReadVersion` |
| `world` | 是 | `RenderWorldChanges` |

### RenderReadLease

- **类型**: `interface`
- **签名**: `interface RenderReadLease { worldIdentity; generation; readChanges; captureVersion; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldIdentity` | 是 | `string` |
| `generation` | 是 | `number` |
| `readChanges` | 是 | `(version: RenderReadVersion) => RenderChangeBatch` |
| `captureVersion` | 是 | `() => RenderReadVersion` |
| `dispose` | 是 | `() => void` |

### RenderReadVersion

- **类型**: `interface`
- **签名**: `interface RenderReadVersion { mutationEpoch; structureEpoch }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mutationEpoch` | 是 | `number` |
| `structureEpoch` | 是 | `number` |

### RenderWorldChanges

- **类型**: `interface`
- **签名**: `interface RenderWorldChanges { changedComponentIds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `changedComponentIds` | 是 | `readonly number[]` |

### routeWorldError

- **类型**: `function`
- **签名**: `(world: World, error: unknown, context?: { readonly systemName: string; }) => void`
- **说明**: Route an owner-domain error through the World without exposing raw internals.

### StaleEntityError

- **类型**: `class`
- **签名**: `class StaleEntityError`
- **说明**: Thrown (or returned via the `Result` err branch — `r.ok === false`, `r.error`) when get/set/addComponent/removeComponent is called on an entity that has been despawned (stale handle).

### StateChangeObservation

- **类型**: `type`
- **签名**: `type StateChangeObservation = Pick<StateProjection, 'isCurrent' | 'read'>`

### StateProjection

- **类型**: `interface`
- **签名**: `interface StateProjection { isCurrent; read; acceptFullRead; entity; changed; invalidate }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `isCurrent` | 是 | `() => boolean` |
| `read` | 是 | `() => StateProjectionBatch` |
| `acceptFullRead` | 是 | `() => void` |
| `entity` | 是 | `(index: number) => EntityHandle \| undefined` |
| `changed` | 是 | `(entity: EntityHandle, component: Component) => boolean` |
| `invalidate` | 是 | `() => void` |

### StateProjectionBatch

- **类型**: `interface`
- **签名**: `interface StateProjectionBatch { indices; epoch; scannedRows; checkedBlocks; checkedIndexEntries; membershipChanged; hasStructuralChange; changedComponents, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `indices` | 是 | `readonly number[]` |
| `epoch` | 是 | `number` |
| `scannedRows` | 是 | `number` |
| `checkedBlocks` | 是 | `number` |
| `checkedIndexEntries` | 是 | `number` |
| `membershipChanged` | 是 | `boolean` |
| `hasStructuralChange` | 是 | `(index: number) => boolean` |
| `changedComponents` | 是 | `readonly Component[]` |
| `validate` | 是 | `() => void` |
| `accept` | 是 | `() => void` |

### StateProjectionExpiredError

- **类型**: `class`
- **签名**: `class StateProjectionExpiredError`
