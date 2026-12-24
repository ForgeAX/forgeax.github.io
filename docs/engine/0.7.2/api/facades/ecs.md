# @forgeax/engine/ecs

> ForgeAX Engine 0.7.2 · Tier: `game` · 87 exports

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs';
```

## Exports

### ArrayRangeOutOfBoundsError

- **Kind**: `class`
- **Signature**: `class ArrayRangeOutOfBoundsError`
- **Summary**: Returned by `World.setArrayRange` when the written window does not fit the field's current length, or the field is not a numeric array.

### beginScheduleWork

- **Kind**: `function`
- **Signature**: `(world: World, work: string) => ScheduleWorkScope | undefined`
- **Summary**: Open an owner-named synchronous operation only while diagnostics observe this World.

### BufferHandle

- **Kind**: `interface`
- **Signature**: `interface BufferHandle { [BUFFER_HANDLE] }`

| Member | Required | Type |
|---|---|---|
| `[BUFFER_HANDLE]` | yes | `T` |

### BufferLease

- **Kind**: `interface`
- **Signature**: `interface BufferLease { view; release }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `T` |
| `release` | yes | `() => Result<void, MemoryError>` |

### ChangeEpochExhaustedError

- **Kind**: `class`
- **Signature**: `class ChangeEpochExhaustedError`

### CommandBuffer

- **Kind**: `interface`
- **Signature**: `interface CommandBuffer { status; spawn; despawn; addComponent; removeComponent; isDeferred; commit; abort }`
- **Summary**: CommandBuffer queues structural changes (spawn/despawn/addComponent/removeComponent) during system execution.

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'open' \| 'committed' \| 'aborted'` |
| `spawn` | yes | `(...componentDatas: ComponentData[]) => EntityHandle` |
| `despawn` | yes | `(entity: EntityHandle) => unknown` |
| `addComponent` | yes | `(entity: EntityHandle, componentData: ComponentData<S>) => unknown` |
| `removeComponent` | yes | `(entity: EntityHandle, component: Component<string, S>) => unknown` |
| `isDeferred` | yes | `(entity: EntityHandle) => boolean` |
| `commit` | yes | `() => void` |
| `abort` | yes | `(error?: unknown) => void` |

### Component

- **Kind**: `interface`
- **Signature**: `interface Component { name; fields; storage; [__componentBrand] }`
- **Summary**: Opaque token carrying a literal name and phantom schema for precise World/query inference.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `N` |
| `fields` | yes | `Readonly<Record<keyof S & string, FieldReflection>>` |
| `storage` | yes | `ComponentStorage` |
| `[__componentBrand]` | yes | `ShapeOf<S>` |

### ComponentData

- **Kind**: `interface`
- **Signature**: `interface ComponentData { component; data }`
- **Summary**: Component token and partial initial values.

| Member | Required | Type |
|---|---|---|
| `component` | yes | `Component<string, S>` |
| `data` | yes | `Partial<InputShapeOf<S>>` |

### componentDefinition

- **Kind**: `function`
- **Signature**: `(component: Component) => ComponentDefinition`
- **Summary**: Read the definition-time schema/policy projection for a component token.

### ComponentSchema

- **Kind**: `type`
- **Signature**: `type ComponentSchema = Record<string, SchemaFieldType>`
- **Summary**: A schema is a record of field-name → field-type keyword.

### createWorldContext

- **Kind**: `function`
- **Signature**: `(world: World, plugins?: readonly Plugin[]) => Promise<Context>`
- **Summary**: Create one Cordis realm whose root service is the ECS World.

### createWorldScope

- **Kind**: `function`
- **Signature**: `(world: World) => WorldScope`

### deferFixedStep

- **Kind**: `function`
- **Signature**: `(world: World, completion: Promise<void>) => void`
- **Summary**: Suspend the current fixed substep.

### defineComponent

- **Kind**: `function`
- **Signature**: `<const N extends string, const S extends FieldsInput>(name: N, fields: S, options?: DefineComponentOptions) => Component<N, SchemaOf<S>>`
- **Summary**: Define a frozen token from bare keywords or field descriptors.

### defineRelationship

- **Kind**: `function`
- **Signature**: `<const S extends string, const SF extends string, const T extends string, const TF extends string>(options: RelationshipOptions & { readonly sourceName: S; readonly sourceField: SF; readonly targetNa…`
- **Summary**: Declare both sides of a relationship in one closed operation.

### defineResource

- **Kind**: `function`
- **Signature**: `<T>(name: string) => Resource<T>`

### defineSchedule

- **Kind**: `function`
- **Signature**: `(name: string) => ScheduleToken`

### defineSystem

- **Kind**: `function`
- **Signature**: `<const Qs extends readonly QueryDescriptor[]>(descriptor: SystemDescriptor<Qs> & { readonly name: string; readonly sets?: readonly SystemSet[]; }) => System<Qs>`

### defineSystemSet

- **Kind**: `function`
- **Signature**: `(options: { readonly name: string; readonly runIf?: (world: World) => boolean; readonly chained?: boolean; }) => SystemSet`

### Disabled

- **Kind**: `component`
- **Signature**: `Component<"Disabled", {}>`
- **Summary**: Marks an entity as disabled.

### EcsError

- **Kind**: `type`
- **Signature**: `type EcsError = | TimeScaleInvalidError | TimeScaleLeaseReleasedError | MemoryError | AssetError | ArrayRangeOutOfBoundsError | CommandFailedError | StaleEntityError | ComponentNotPresentError | Comp…`
- **Summary**: Union of all EcsError types that World methods can return via Result.

### EcsErrorCode

- **Kind**: `type`
- **Signature**: `type EcsErrorCode = CoreOperationError['code']`
- **Summary**: Closed code projection from the errors the operation owners actually expose.

### Entity

- **Kind**: `component`
- **Signature**: `Component<"Entity", { readonly self: "entity"; }>`
- **Summary**: The id=0 `Entity` component.

### ENTITY_MAX_GENERATION

- **Kind**: `const`
- **Signature**: `255`
- **Summary**: Maximum representable generation (2^8 - 1 = 255).

### ENTITY_MAX_INDEX

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Maximum representable entity index (2^24 - 1 = 16_777_215).

### ENTITY_NULL_RAW

- **Kind**: `const`
- **Signature**: `4294967295`
- **Summary**: Sentinel u32 value reserved for the "null entity" slot in `entity`-typed component fields.

### EntityHandle

- **Kind**: `type`
- **Signature**: `type EntityHandle = number & { readonly __entity: unique symbol }`
- **Summary**: Branded `number` representing an Entity handle.

### FieldReflection

- **Kind**: `interface`
- **Signature**: `interface FieldReflection { type; default?; shape?; arrayMeta?; transient?; labels? }`
- **Summary**: Frozen field reflection produced at registration.

| Member | Required | Type |
|---|---|---|
| `type` | yes | `SchemaFieldType` |
| `default` | no | `unknown` |
| `shape` | no | `FieldShapeKind` |
| `arrayMeta` | no | `ArrayMeta` |
| `transient` | no | `boolean` |
| `labels` | no | `Readonly<Record<string, number>>` |

### fixedStepIsDeferred

- **Kind**: `function`
- **Signature**: `(world: World) => boolean`

### FixedTime

- **Kind**: `resource`
- **Signature**: `Resource<FixedTimeResource>`
- **Summary**: World-owned fixed-rate clock, policy, and catch-up metric resource key.

### FixedTimeResource

- **Kind**: `interface`
- **Signature**: `interface FixedTimeResource { delta; maxStepsPerUpdate; tick; overstep; catchUp; stepDelta; droppedSeconds; droppedUpdates }`

| Member | Required | Type |
|---|---|---|
| `delta` | yes | `number` |
| `maxStepsPerUpdate` | yes | `number` |
| `tick` | yes | `number` |
| `overstep` | yes | `number` |
| `catchUp` | yes | `FixedCatchUp` |
| `stepDelta` | yes | `number` |
| `droppedSeconds` | yes | `number` |
| `droppedUpdates` | yes | `number` |

### FixedUpdate

- **Kind**: `schedule`
- **Signature**: `ScheduleToken`

### FrameArena

- **Kind**: `interface`
- **Signature**: `interface FrameArena { isActive; alloc }`
- **Summary**: System-facing allocation capability.

| Member | Required | Type |
|---|---|---|
| `isActive` | yes | `boolean` |
| `alloc` | yes | `(ctor: MemoryArrayConstructor<T>, count: number) => Result<T, MemoryError>` |

### FrameArenaStats

- **Kind**: `interface`
- **Signature**: `interface FrameArenaStats { active; usedBytes; peakBytes; committedBytes; chunks; backingAllocations; requests; trimmedBytes }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `usedBytes` | yes | `number` |
| `peakBytes` | yes | `number` |
| `committedBytes` | yes | `number` |
| `chunks` | yes | `number` |
| `backingAllocations` | yes | `number` |
| `requests` | yes | `number` |
| `trimmedBytes` | yes | `number` |

### hasScheduleRunObservers

- **Kind**: `function`
- **Signature**: `(world: World) => boolean`

### InputShapeOf

- **Kind**: `type`
- **Signature**: `type InputShapeOf = { [K in keyof S]: FieldInputType<S[K]>; }`
- **Summary**: Derive the input-side value-shape from a schema (write side; widens `array<scalar>` to also accept `readonly number[]` plus the strict TypedArray view).

### MemoryArray

- **Kind**: `type`
- **Signature**: `type MemoryArray = | Int8Array | Uint8Array | Uint8ClampedArray | Int16Array | Uint16Array | Int32Array | Uint32Array | Float32Array | Float64Array`

### MemoryArrayConstructor

- **Kind**: `interface`
- **Signature**: `interface MemoryArrayConstructor { BYTES_PER_ELEMENT }`

| Member | Required | Type |
|---|---|---|
| `BYTES_PER_ELEMENT` | yes | `number` |

### MemoryBudget

- **Kind**: `interface`
- **Signature**: `interface MemoryBudget { maxBytes?; retainBytes? }`

| Member | Required | Type |
|---|---|---|
| `maxBytes` | no | `number` |
| `retainBytes` | no | `number` |

### MemoryError

- **Kind**: `class`
- **Signature**: `class MemoryError`

### MemoryErrorCode

- **Kind**: `type`
- **Signature**: `type MemoryErrorCode = | 'memory-request-invalid' | 'memory-budget-exceeded' | 'memory-allocation-failed' | 'memory-scope-invalid' | 'memory-handle-invalid'`

### MemoryErrorDetail

- **Kind**: `type`
- **Signature**: `type MemoryErrorDetail = | { readonly kind: 'request'; readonly reason: 'layout' | 'count' | 'configuration' } | { readonly kind: 'budget'; readonly requestedBytes: number; readonly limitBytes: numbe…`

### NumericField

- **Kind**: `type`
- **Signature**: `type NumericField = Extract< { [F in keyof Schema<C>]: Schema<C>[F] extends InlineField ? F : never; }[keyof Schema<C>], string >`

### OwnedBuffers

- **Kind**: `class`
- **Signature**: `class OwnedBuffers { alloc(), view(), viewOf(), resize(), release(), borrow(), stats(), maintain() }`
- **Summary**: Opaque ownership, leases and initialization over an independent backing domain.

### Query

- **Kind**: `interface`
- **Signature**: `interface Query { forEach; at; forEachAt; spans; markObserved; batches }`

| Member | Required | Type |
|---|---|---|
| `forEach` | yes | `(visit: (row: QueryRow<R, W, O>) => void) => void` |
| `at` | yes | `(entity: EntityHandle) => QueryRow<R, W, O> \| undefined` |
| `forEachAt` | yes | `(entities: Iterable<EntityHandle>, visit: (row: QueryRow<R, W, O>) => void) => void` |
| `spans` | yes | `() => Result<Iterable<QuerySpan<R, W>>, QuerySpanUnavailableError>` |
| `markObserved` | yes | `() => void` |
| `batches` | yes | `() => Result<Iterable<QueryBatch<R, W, O>>, QueryBatchUnavailable…` |

### QueryBatch

- **Kind**: `type`
- **Signature**: `type QueryBatch = QueryBatchColumns<R, W, O> & ( | { readonly kind: 'range'; readonly start: number; readonly end: number } | { readonly kind: 'indexed'; readonly rows: ReadonlyColumn<Uint32Array> } )`

### QueryBatchColumns

- **Kind**: `interface`
- **Signature**: `interface QueryBatchColumns { count; entities; read; read; stride }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `entities` | yes | `ReadonlyColumn<Uint32Array>` |
| `read` | yes | `(component: C, field: F) => ReadonlyColumn<ArrayFor<C, F>>` |
| `read` | yes | `(component: C, field: F) => ReadonlyColumn<ArrayFor<C, F>> \| undefined` |
| `stride` | yes | `(component: C, field: F) => number` |

### QueryBatchUnavailableError

- **Kind**: `class`
- **Signature**: `class QueryBatchUnavailableError`
- **Summary**: The read-only physical batch boundary rejects unsupported access explicitly.

### QueryBatchUnavailableReason

- **Kind**: `type`
- **Signature**: `type QueryBatchUnavailableReason = | 'write-access' | 'temporal-filter' | 'undeclared-component' | 'unknown-field' | 'non-numeric-field' | 'missing-required-data' | 'expired-batch'`

### QueryCreationError

- **Kind**: `type`
- **Signature**: `type QueryCreationError = QueryDescriptorConflictError | QueryDataRequiresFieldsError`

### QueryDescriptor

- **Kind**: `interface`
- **Signature**: `interface QueryDescriptor { read?; write?; optional?; with?; without?; changed?; added? }`

| Member | Required | Type |
|---|---|---|
| `read` | no | `R` |
| `write` | no | `W` |
| `optional` | no | `O` |
| `with` | no | `readonly Component[]` |
| `without` | no | `readonly Component[]` |
| `changed` | no | `readonly Component[]` |
| `added` | no | `readonly Component[]` |

### QueryRow

- **Kind**: `interface`
- **Signature**: `interface QueryRow { entity; has; get; get; mut }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `EntityHandle` |
| `has` | yes | `(component: R[number] \| W[number] \| O[number]) => boolean` |
| `get` | yes | `(component: C) => ReadonlyRowShape<C>` |
| `get` | yes | `(component: C) => ReadonlyRowShape<C> \| undefined` |
| `mut` | yes | `(component: C) => MutableRowShape<C>` |

### QuerySpan

- **Kind**: `interface`
- **Signature**: `interface QuerySpan { entities; length; tableId; rowStart; get; mut }`

| Member | Required | Type |
|---|---|---|
| `entities` | yes | `Readonly<Uint32Array>` |
| `length` | yes | `number` |
| `tableId` | yes | `number` |
| `rowStart` | yes | `number` |
| `get` | yes | `(component: C) => ReadonlyColumnShape<C>` |
| `mut` | yes | `(component: C) => MutableColumnShape<C>` |

### ReadonlyColumn

- **Kind**: `interface`
- **Signature**: `interface ReadonlyColumn { length }`
- **Summary**: Read capability; mutators and the backing buffer are intentionally absent.

| Member | Required | Type |
|---|---|---|
| `length` | yes | `number` |

### registerScheduleWork

- **Kind**: `function`
- **Signature**: `(world: World, work: string) => () => void`
- **Summary**: Declare an owner-named synchronous work boundary for host diagnostics.

### RelationshipTargetComponent

- **Kind**: `type`
- **Signature**: `type RelationshipTargetComponent = C & { readonly [relationshipTargetBrand]: true; }`
- **Summary**: A relationship target is a read projection, never a structural-write token.

### Resource

- **Kind**: `interface`
- **Signature**: `interface Resource { [RESOURCE_VALUE] }`
- **Summary**: An invariant read/write resource identity.

| Member | Required | Type |
|---|---|---|
| `[RESOURCE_VALUE]` | yes | `(value: T) => T` |

### runScheduleWork

- **Kind**: `function`
- **Signature**: `<T>(world: World, work: string, run: () => T) => T`
- **Summary**: Execute an owner-named synchronous operation when diagnostics are observing this World.

### ScheduleRunObserver

- **Kind**: `interface`
- **Signature**: `interface ScheduleRunObserver { onWorkStart?; onWorkEnd?; onSystemStart?; onSystemEnd?; onSystemFunctionStart?; onSystemFunctionEnd?; onCommandDrainStart?; onCommandDrainEnd? }`
- **Summary**: Generic synchronous execution boundary for the owning host's diagnostics.

| Member | Required | Type |
|---|---|---|
| `onWorkStart` | no | `(work: string) => void` |
| `onWorkEnd` | no | `(work: string) => void` |
| `onSystemStart` | no | `(schedule: string, system: string) => void` |
| `onSystemEnd` | no | `(schedule: string, system: string, outcome: 'skipped' \| 'failed-before-invoke' \|…) => void` |
| `onSystemFunctionStart` | no | `(schedule: string, system: string) => void` |
| `onSystemFunctionEnd` | no | `(schedule: string, system: string) => void` |
| `onCommandDrainStart` | no | `(schedule: string) => void` |
| `onCommandDrainEnd` | no | `(schedule: string) => void` |

### ScheduleToken

- **Kind**: `interface`
- **Signature**: `interface ScheduleToken { [SCHEDULE_ID]; name }`

| Member | Required | Type |
|---|---|---|
| `[SCHEDULE_ID]` | yes | `true` |
| `name` | yes | `string` |

### scheduleWorkNames

- **Kind**: `function`
- **Signature**: `(world: World) => readonly string[]`
- **Summary**: Names declared by installed systems, used by owners to snapshot phase catalogs.

### ScheduleWorkScope

- **Kind**: `interface`
- **Signature**: `interface ScheduleWorkScope { end }`

| Member | Required | Type |
|---|---|---|
| `end` | yes | `() => void` |

### SchemaOf

- **Kind**: `type`
- **Signature**: `type SchemaOf = F extends Component<string, infer S> ? S : F extends FieldsInput ? { [K in keyof F]: F[K] extends FieldDescriptor<infer T> ? T : F[K] extends SchemaFieldType ? F[K] : never; } : never`
- **Summary**: Project an input field-spec map down to its flat `ComponentSchema` shape (field-name -> type keyword).

### ShapeOf

- **Kind**: `type`
- **Signature**: `type ShapeOf = { [K in keyof S]: FieldValueType<S[K]>; }`
- **Summary**: Derive the JS value-shape from a schema (read side; zero-copy views).

### SHARED_KERNEL_EXECUTOR_RESOURCE_KEY

- **Kind**: `resource`
- **Signature**: `Resource<SharedKernelExecutor>`

### SharedRefStaleError

- **Kind**: `class`
- **Signature**: `class SharedRefStaleError`
- **Summary**: Generation mismatch in SharedRefStore; the slot may now belong to another payload.

### System

- **Kind**: `type`
- **Signature**: `type System = SystemDescriptor<Qs> & SystemToken & { readonly sets?: readonly SystemSet[] }`

### SystemDescriptor

- **Kind**: `interface`
- **Signature**: `interface SystemDescriptor { queries; commands?; fn; before?; after?; runIf? }`
- **Summary**: Executable behavior and ordering, independent of registration identity.

| Member | Required | Type |
|---|---|---|
| `queries` | yes | `Qs` |
| `commands` | no | `'deferred' \| 'none'` |
| `fn` | yes | `(world: World, queries: SystemQueryResults<Qs>, commands: CommandBuffer) => unknown` |
| `before` | no | `readonly SystemOrderReference[]` |
| `after` | no | `readonly SystemOrderReference[]` |
| `runIf` | no | `(world: World) => boolean` |

### SystemOrderReference

- **Kind**: `type`
- **Signature**: `type SystemOrderReference = SystemToken | SystemSet | ScheduleToken`

### SystemSet

- **Kind**: `interface`
- **Signature**: `interface SystemSet { [SYSTEM_SET_ID]; name; runIf?; chained? }`

| Member | Required | Type |
|---|---|---|
| `[SYSTEM_SET_ID]` | yes | `true` |
| `name` | yes | `string` |
| `runIf` | no | `(world: World) => boolean` |
| `chained` | no | `boolean` |

### SystemToken

- **Kind**: `interface`
- **Signature**: `interface SystemToken { [SYSTEM_ID]; name }`
- **Summary**: A stable system identity; its name is a diagnostic label.

| Member | Required | Type |
|---|---|---|
| `[SYSTEM_ID]` | yes | `true` |
| `name` | yes | `string` |

### Time

- **Kind**: `resource`
- **Signature**: `Resource<TimeResource>`
- **Summary**: World-owned variable-rate clock resource key.

### TimePolicy

- **Kind**: `interface`
- **Signature**: `interface TimePolicy { fixedDeltaSeconds?; maxStepsPerUpdate?; maxDeltaSeconds?; fixedCatchUp? }`

| Member | Required | Type |
|---|---|---|
| `fixedDeltaSeconds` | no | `number` |
| `maxStepsPerUpdate` | no | `number` |
| `maxDeltaSeconds` | no | `number` |
| `fixedCatchUp` | no | `FixedCatchUp` |

### TimeResource

- **Kind**: `interface`
- **Signature**: `interface TimeResource { delta; elapsed; unscaledDelta; unscaledElapsed; scale; maxDeltaSeconds }`

| Member | Required | Type |
|---|---|---|
| `delta` | yes | `number` |
| `elapsed` | yes | `number` |
| `unscaledDelta` | yes | `number` |
| `unscaledElapsed` | yes | `number` |
| `scale` | yes | `number` |
| `maxDeltaSeconds` | yes | `number` |

### TimeScaleInvalidError

- **Kind**: `class`
- **Signature**: `class TimeScaleInvalidError`

### TimeScaleLease

- **Kind**: `interface`
- **Signature**: `interface TimeScaleLease { active; scale; set; release }`
- **Summary**: An owned contribution.

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `scale` | yes | `number` |
| `set` | yes | `(scale: number) => Result<void, TimeScaleInvalidError \| TimeScaleLeaseReleased…` |
| `release` | yes | `() => void` |

### TimeScaleLeaseReleasedError

- **Kind**: `class`
- **Signature**: `class TimeScaleLeaseReleasedError`

### UniqueRefStaleError

- **Kind**: `class`
- **Signature**: `class UniqueRefStaleError`
- **Summary**: Generation mismatch in UniqueRefStore; the slot may now belong to another payload.

### Update

- **Kind**: `schedule`
- **Signature**: `ScheduleToken`

### World

- **Kind**: `class`
- **Signature**: `class World { bindAssets(), internalpoisonExecution(), query(), componentIsInUse(), liveSlot(), liveArchetype(), poisonedResult(), internalgetEntityArchetype() }`
- **Summary**: The World owns the component registry, archetype graph, entity index table, and recyclable free-list.

### WorldMemoryOptions

- **Kind**: `interface`
- **Signature**: `interface WorldMemoryOptions { arena?; buffers? }`

| Member | Required | Type |
|---|---|---|
| `arena` | no | `MemoryBudget & { readonly maxScopeBytes?: number }` |
| `buffers` | no | `MemoryBudget` |

### WorldMemoryStats

- **Kind**: `interface`
- **Signature**: `interface WorldMemoryStats { arena; buffers; arrays; readers; tableBytes; entityRecordBytes; archetypeBytes; coverage }`

| Member | Required | Type |
|---|---|---|
| `arena` | yes | `FrameArenaStats` |
| `buffers` | yes | `OwnedBufferStats` |
| `arrays` | yes | `ArrayStoreStats` |
| `readers` | yes | `BufferReaderStats` |
| `tableBytes` | yes | `number` |
| `entityRecordBytes` | yes | `number` |
| `archetypeBytes` | yes | `number` |
| `coverage` | yes | `typeof WORLD_MEMORY_COVERAGE` |

### WorldOptions

- **Kind**: `interface`
- **Signature**: `interface WorldOptions { memory?; assets?; time?; storage? }`

| Member | Required | Type |
|---|---|---|
| `memory` | no | `WorldMemoryOptions` |
| `assets` | no | `AssetReferenceOwner` |
| `time` | no | `TimePolicy` |
| `storage` | no | `'local' \| 'shared'` |

### worldPlugin

- **Kind**: `function`
- **Signature**: `(world: World) => Plugin`

### WorldScope

- **Kind**: `interface`
- **Signature**: `interface WorldScope { active; spawn; adopt; addSystem; insertResource; defer; close }`
- **Summary**: Owner of what one lifetime adds to a World: a game run, a phase, a level visit.

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `spawn` | yes | `(...componentDatas: ComponentData[]) => Result<EntityHandle, EcsError \| WorldScopeClosedError>` |
| `adopt` | yes | `(entity: EntityHandle) => Result<void, EcsError \| WorldScopeClosedError>` |
| `addSystem` | yes | `(schedule: ScheduleToken, system: System<Qs>) => Result<void, ScheduleScopeMismatchError \| WorldScopeClosedE…` |
| `insertResource` | yes | `(key: Resource<T>, value: NoInfer<T>) => Result<void, WorldScopeClosedError>` |
| `defer` | yes | `(release: () => void) => Result<void, WorldScopeClosedError>` |
| `close` | yes | `() => Result<void, WorldScopeCloseError>` |

### WorldScopeClosedError

- **Kind**: `class`
- **Signature**: `class WorldScopeClosedError`
- **Summary**: A scope that has been closed owns nothing and accepts nothing.

### WorldScopeCloseError

- **Kind**: `class`
- **Signature**: `class WorldScopeCloseError`
- **Summary**: One or more releases failed while a scope closed; every other release still ran.
