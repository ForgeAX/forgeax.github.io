# @forgeax/engine/ecs/projection

> ForgeAX Engine 0.7.2 · Tier: `game` · 27 exports

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/projection';
```

## Exports

### ArrayRange

- **Kind**: `interface`
- **Signature**: `interface ArrayRange { start; end }`
- **Summary**: Half-open element range `[start, end)` of one array field.

| Member | Required | Type |
|---|---|---|
| `start` | yes | `number` |
| `end` | yes | `number` |

### ArrayRangesChange

- **Kind**: `type`
- **Signature**: `type ArrayRangesChange = readonly ArrayRange[] | 'whole'`
- **Summary**: Changed element ranges after an epoch, or `'whole'` when unknown.

### ComponentNotDefinedError

- **Kind**: `class`
- **Signature**: `class ComponentNotDefinedError`
- **Summary**: A serialized component name is absent from the supplied component catalog.

### createArchetypeReader

- **Kind**: `function`
- **Signature**: `<T extends object>(world: World, describe: (has: (component: Component) => boolean) => T) => (entity: EntityHandle) => T | undefined`
- **Summary**: Compile immutable component-presence facts once per layout.

### createComponentPresenceReader

- **Kind**: `function`
- **Signature**: `(world: World, component: Component) => () => boolean`
- **Summary**: Read live component occupancy, including disabled entities.

### createRenderReadLease

- **Kind**: `function`
- **Signature**: `(world: World) => RenderReadLease`
- **Summary**: Create the render-owned lease from the ECS projection boundary.

### createStateProjection

- **Kind**: `function`
- **Signature**: `(world: World, components: readonly Component[], candidates?: readonly Component[]) => StateProjection`
- **Summary**: Independent synchronous current-state cursors over World-owned write evidence.

### fillComponentDefaults

- **Kind**: `function`
- **Signature**: `<S extends ComponentSchema>(token: Component<string, S>, raw: Partial<Record<string, unknown>> | undefined) => Record<string, unknown>`
- **Summary**: Fill omitted fields from definition defaults, then type defaults.

### ManagedBufferOutOfBoundsError

- **Kind**: `class`
- **Signature**: `class ManagedBufferOutOfBoundsError`
- **Summary**: A buffer access or allocation exceeds its admitted bounds.

### markDerivedComponentChanged

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, component: Component) => Result<void, EcsError>`
- **Summary**: Publish the change to a component whose payload is managed by its producer.

### observeStateChanges

- **Kind**: `function`
- **Signature**: `(world: World, components: readonly Component[], indices: Pick<ReadonlySet<number>, "has">) => StateChangeObservation & { resetBaseline(): void; }`
- **Summary**: Observe subsequent writes to an explicitly owned set of slot indices.

### readArrayRangesChangedSince

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, component: Component, fieldName: string, since: number) => ArrayRangesChange`
- **Summary**: Element ranges of one array field written through `World.setArrayRange` after mutation epoch `since`.

### readComponentMutationEpoch

- **Kind**: `function`
- **Signature**: `(world: World, component: Component) => number`
- **Summary**: Current mutation epoch for one World-owned component token.

### readEntityComponentEpoch

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, component: Component) => number`
- **Summary**: Latest epoch at which `entity`'s `component` was added or written; -1 when the entity is dead or lacks the component.

### readMutationEpoch

- **Kind**: `function`
- **Signature**: `(world: World) => number`
- **Summary**: Current World mutation epoch; the `since` baseline for range queries.

### readMutationEpochExcept

- **Kind**: `function`
- **Signature**: `(world: World, except: readonly Component[]) => number`
- **Summary**: Latest mutation epoch of any component token outside `except`.

### readRenderArrayView

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, component: Component, fieldName: string) => ArrayLike<number> | undefined`
- **Summary**: Read one array field through the render projection boundary without materialising the component object.

### RenderChangeBatch

- **Kind**: `interface`
- **Signature**: `interface RenderChangeBatch { version; world }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `RenderReadVersion` |
| `world` | yes | `RenderWorldChanges` |

### RenderReadLease

- **Kind**: `interface`
- **Signature**: `interface RenderReadLease { worldIdentity; generation; readChanges; captureVersion; dispose }`

| Member | Required | Type |
|---|---|---|
| `worldIdentity` | yes | `string` |
| `generation` | yes | `number` |
| `readChanges` | yes | `(version: RenderReadVersion) => RenderChangeBatch` |
| `captureVersion` | yes | `() => RenderReadVersion` |
| `dispose` | yes | `() => void` |

### RenderReadVersion

- **Kind**: `interface`
- **Signature**: `interface RenderReadVersion { mutationEpoch; structureEpoch }`

| Member | Required | Type |
|---|---|---|
| `mutationEpoch` | yes | `number` |
| `structureEpoch` | yes | `number` |

### RenderWorldChanges

- **Kind**: `interface`
- **Signature**: `interface RenderWorldChanges { changedComponentIds }`

| Member | Required | Type |
|---|---|---|
| `changedComponentIds` | yes | `readonly number[]` |

### routeWorldError

- **Kind**: `function`
- **Signature**: `(world: World, error: unknown, context?: { readonly systemName: string; }) => void`
- **Summary**: Route an owner-domain error through the World without exposing raw internals.

### StaleEntityError

- **Kind**: `class`
- **Signature**: `class StaleEntityError`
- **Summary**: Thrown (or returned via the `Result` err branch — `r.ok === false`, `r.error`) when get/set/addComponent/removeComponent is called on an entity that has been despawned (stale handle).

### StateChangeObservation

- **Kind**: `type`
- **Signature**: `type StateChangeObservation = Pick<StateProjection, 'isCurrent' | 'read'>`

### StateProjection

- **Kind**: `interface`
- **Signature**: `interface StateProjection { isCurrent; read; acceptFullRead; entity; changed; invalidate }`

| Member | Required | Type |
|---|---|---|
| `isCurrent` | yes | `() => boolean` |
| `read` | yes | `() => StateProjectionBatch` |
| `acceptFullRead` | yes | `() => void` |
| `entity` | yes | `(index: number) => EntityHandle \| undefined` |
| `changed` | yes | `(entity: EntityHandle, component: Component) => boolean` |
| `invalidate` | yes | `() => void` |

### StateProjectionBatch

- **Kind**: `interface`
- **Signature**: `interface StateProjectionBatch { indices; epoch; scannedRows; checkedBlocks; checkedIndexEntries; membershipChanged; hasStructuralChange; changedComponents, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `indices` | yes | `readonly number[]` |
| `epoch` | yes | `number` |
| `scannedRows` | yes | `number` |
| `checkedBlocks` | yes | `number` |
| `checkedIndexEntries` | yes | `number` |
| `membershipChanged` | yes | `boolean` |
| `hasStructuralChange` | yes | `(index: number) => boolean` |
| `changedComponents` | yes | `readonly Component[]` |
| `validate` | yes | `() => void` |
| `accept` | yes | `() => void` |

### StateProjectionExpiredError

- **Kind**: `class`
- **Signature**: `class StateProjectionExpiredError`
