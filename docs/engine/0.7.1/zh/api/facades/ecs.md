# @forgeax/engine/ecs

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 87 个导出

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs';
```

## 导出符号

### ArrayRangeOutOfBoundsError

- **类型**: `class`
- **签名**: `class ArrayRangeOutOfBoundsError`
- **说明**: Returned by `World.setArrayRange` when the written window does not fit the field's current length, or the field is not a numeric array.

### beginScheduleWork

- **类型**: `function`
- **签名**: `(world: World, work: string) => ScheduleWorkScope | undefined`
- **说明**: Open an owner-named synchronous operation only while diagnostics observe this World.

### BufferHandle

- **类型**: `interface`
- **签名**: `interface BufferHandle { [BUFFER_HANDLE] }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[BUFFER_HANDLE]` | 是 | `T` |

### BufferLease

- **类型**: `interface`
- **签名**: `interface BufferLease { view; release }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `T` |
| `release` | 是 | `() => Result<void, MemoryError>` |

### ChangeEpochExhaustedError

- **类型**: `class`
- **签名**: `class ChangeEpochExhaustedError`

### CommandBuffer

- **类型**: `interface`
- **签名**: `interface CommandBuffer { status; spawn; despawn; addComponent; removeComponent; isDeferred; commit; abort }`
- **说明**: CommandBuffer queues structural changes (spawn/despawn/addComponent/removeComponent) during system execution.

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'open' \| 'committed' \| 'aborted'` |
| `spawn` | 是 | `(...componentDatas: ComponentData[]) => EntityHandle` |
| `despawn` | 是 | `(entity: EntityHandle) => unknown` |
| `addComponent` | 是 | `(entity: EntityHandle, componentData: ComponentData<S>) => unknown` |
| `removeComponent` | 是 | `(entity: EntityHandle, component: Component<string, S>) => unknown` |
| `isDeferred` | 是 | `(entity: EntityHandle) => boolean` |
| `commit` | 是 | `() => void` |
| `abort` | 是 | `(error?: unknown) => void` |

### Component

- **类型**: `interface`
- **签名**: `interface Component { name; fields; storage; [__componentBrand] }`
- **说明**: Opaque token carrying a literal name and phantom schema for precise World/query inference.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `N` |
| `fields` | 是 | `Readonly<Record<keyof S & string, FieldReflection>>` |
| `storage` | 是 | `ComponentStorage` |
| `[__componentBrand]` | 是 | `ShapeOf<S>` |

### ComponentData

- **类型**: `interface`
- **签名**: `interface ComponentData { component; data }`
- **说明**: Component token and partial initial values.

| 成员 | 必填 | 类型 |
|---|---|---|
| `component` | 是 | `Component<string, S>` |
| `data` | 是 | `Partial<InputShapeOf<S>>` |

### componentDefinition

- **类型**: `function`
- **签名**: `(component: Component) => ComponentDefinition`
- **说明**: Read the definition-time schema/policy projection for a component token.

### ComponentSchema

- **类型**: `type`
- **签名**: `type ComponentSchema = Record<string, SchemaFieldType>`
- **说明**: A schema is a record of field-name → field-type keyword.

### createWorldContext

- **类型**: `function`
- **签名**: `(world: World, plugins?: readonly Plugin[]) => Promise<Context>`
- **说明**: Create one Cordis realm whose root service is the ECS World.

### createWorldScope

- **类型**: `function`
- **签名**: `(world: World) => WorldScope`

### deferFixedStep

- **类型**: `function`
- **签名**: `(world: World, completion: Promise<void>) => void`
- **说明**: Suspend the current fixed substep.

### defineComponent

- **类型**: `function`
- **签名**: `<const N extends string, const S extends FieldsInput>(name: N, fields: S, options?: DefineComponentOptions) => Component<N, SchemaOf<S>>`
- **说明**: Define a frozen token from bare keywords or field descriptors.

### defineRelationship

- **类型**: `function`
- **签名**: `<const S extends string, const SF extends string, const T extends string, const TF extends string>(options: RelationshipOptions & { readonly sourceName: S; readonly sourceField: SF; readonly targetNa…`
- **说明**: Declare both sides of a relationship in one closed operation.

### defineResource

- **类型**: `function`
- **签名**: `<T>(name: string) => Resource<T>`

### defineSchedule

- **类型**: `function`
- **签名**: `(name: string) => ScheduleToken`

### defineSystem

- **类型**: `function`
- **签名**: `<const Qs extends readonly QueryDescriptor[]>(descriptor: SystemDescriptor<Qs> & { readonly name: string; readonly sets?: readonly SystemSet[]; }) => System<Qs>`

### defineSystemSet

- **类型**: `function`
- **签名**: `(options: { readonly name: string; readonly runIf?: (world: World) => boolean; readonly chained?: boolean; }) => SystemSet`

### Disabled

- **类型**: `component`
- **签名**: `Component<"Disabled", {}>`
- **说明**: Marks an entity as disabled.

### EcsError

- **类型**: `type`
- **签名**: `type EcsError = | TimeScaleInvalidError | TimeScaleLeaseReleasedError | MemoryError | AssetError | ArrayRangeOutOfBoundsError | CommandFailedError | StaleEntityError | ComponentNotPresentError | Comp…`
- **说明**: Union of all EcsError types that World methods can return via Result.

### EcsErrorCode

- **类型**: `type`
- **签名**: `type EcsErrorCode = CoreOperationError['code']`
- **说明**: Closed code projection from the errors the operation owners actually expose.

### Entity

- **类型**: `component`
- **签名**: `Component<"Entity", { readonly self: "entity"; }>`
- **说明**: The id=0 `Entity` component.

### ENTITY_MAX_GENERATION

- **类型**: `const`
- **签名**: `255`
- **说明**: Maximum representable generation (2^8 - 1 = 255).

### ENTITY_MAX_INDEX

- **类型**: `const`
- **签名**: `number`
- **说明**: Maximum representable entity index (2^24 - 1 = 16_777_215).

### ENTITY_NULL_RAW

- **类型**: `const`
- **签名**: `4294967295`
- **说明**: Sentinel u32 value reserved for the "null entity" slot in `entity`-typed component fields.

### EntityHandle

- **类型**: `type`
- **签名**: `type EntityHandle = number & { readonly __entity: unique symbol }`
- **说明**: Branded `number` representing an Entity handle.

### FieldReflection

- **类型**: `interface`
- **签名**: `interface FieldReflection { type; default?; shape?; arrayMeta?; transient?; labels? }`
- **说明**: Frozen field reflection produced at registration.

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `SchemaFieldType` |
| `default` | 否 | `unknown` |
| `shape` | 否 | `FieldShapeKind` |
| `arrayMeta` | 否 | `ArrayMeta` |
| `transient` | 否 | `boolean` |
| `labels` | 否 | `Readonly<Record<string, number>>` |

### fixedStepIsDeferred

- **类型**: `function`
- **签名**: `(world: World) => boolean`

### FixedTime

- **类型**: `resource`
- **签名**: `Resource<FixedTimeResource>`
- **说明**: World-owned fixed-rate clock, policy, and catch-up metric resource key.

### FixedTimeResource

- **类型**: `interface`
- **签名**: `interface FixedTimeResource { delta; maxStepsPerUpdate; tick; overstep; catchUp; stepDelta; droppedSeconds; droppedUpdates }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `delta` | 是 | `number` |
| `maxStepsPerUpdate` | 是 | `number` |
| `tick` | 是 | `number` |
| `overstep` | 是 | `number` |
| `catchUp` | 是 | `FixedCatchUp` |
| `stepDelta` | 是 | `number` |
| `droppedSeconds` | 是 | `number` |
| `droppedUpdates` | 是 | `number` |

### FixedUpdate

- **类型**: `schedule`
- **签名**: `ScheduleToken`

### FrameArena

- **类型**: `interface`
- **签名**: `interface FrameArena { isActive; alloc }`
- **说明**: System-facing allocation capability.

| 成员 | 必填 | 类型 |
|---|---|---|
| `isActive` | 是 | `boolean` |
| `alloc` | 是 | `(ctor: MemoryArrayConstructor<T>, count: number) => Result<T, MemoryError>` |

### FrameArenaStats

- **类型**: `interface`
- **签名**: `interface FrameArenaStats { active; usedBytes; peakBytes; committedBytes; chunks; backingAllocations; requests; trimmedBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `usedBytes` | 是 | `number` |
| `peakBytes` | 是 | `number` |
| `committedBytes` | 是 | `number` |
| `chunks` | 是 | `number` |
| `backingAllocations` | 是 | `number` |
| `requests` | 是 | `number` |
| `trimmedBytes` | 是 | `number` |

### hasScheduleRunObservers

- **类型**: `function`
- **签名**: `(world: World) => boolean`

### InputShapeOf

- **类型**: `type`
- **签名**: `type InputShapeOf = { [K in keyof S]: FieldInputType<S[K]>; }`
- **说明**: Derive the input-side value-shape from a schema (write side; widens `array<scalar>` to also accept `readonly number[]` plus the strict TypedArray view).

### MemoryArray

- **类型**: `type`
- **签名**: `type MemoryArray = | Int8Array | Uint8Array | Uint8ClampedArray | Int16Array | Uint16Array | Int32Array | Uint32Array | Float32Array | Float64Array`

### MemoryArrayConstructor

- **类型**: `interface`
- **签名**: `interface MemoryArrayConstructor { BYTES_PER_ELEMENT }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `BYTES_PER_ELEMENT` | 是 | `number` |

### MemoryBudget

- **类型**: `interface`
- **签名**: `interface MemoryBudget { maxBytes?; retainBytes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxBytes` | 否 | `number` |
| `retainBytes` | 否 | `number` |

### MemoryError

- **类型**: `class`
- **签名**: `class MemoryError`

### MemoryErrorCode

- **类型**: `type`
- **签名**: `type MemoryErrorCode = | 'memory-request-invalid' | 'memory-budget-exceeded' | 'memory-allocation-failed' | 'memory-scope-invalid' | 'memory-handle-invalid'`

### MemoryErrorDetail

- **类型**: `type`
- **签名**: `type MemoryErrorDetail = | { readonly kind: 'request'; readonly reason: 'layout' | 'count' | 'configuration' } | { readonly kind: 'budget'; readonly requestedBytes: number; readonly limitBytes: numbe…`

### NumericField

- **类型**: `type`
- **签名**: `type NumericField = Extract< { [F in keyof Schema<C>]: Schema<C>[F] extends InlineField ? F : never; }[keyof Schema<C>], string >`

### OwnedBuffers

- **类型**: `class`
- **签名**: `class OwnedBuffers { alloc(), view(), viewOf(), resize(), release(), borrow(), stats(), maintain() }`
- **说明**: Opaque ownership, leases and initialization over an independent backing domain.

### Query

- **类型**: `interface`
- **签名**: `interface Query { forEach; at; forEachAt; spans; markObserved; batches }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `forEach` | 是 | `(visit: (row: QueryRow<R, W, O>) => void) => void` |
| `at` | 是 | `(entity: EntityHandle) => QueryRow<R, W, O> \| undefined` |
| `forEachAt` | 是 | `(entities: Iterable<EntityHandle>, visit: (row: QueryRow<R, W, O>) => void) => void` |
| `spans` | 是 | `() => Result<Iterable<QuerySpan<R, W>>, QuerySpanUnavailableError>` |
| `markObserved` | 是 | `() => void` |
| `batches` | 是 | `() => Result<Iterable<QueryBatch<R, W, O>>, QueryBatchUnavailable…` |

### QueryBatch

- **类型**: `type`
- **签名**: `type QueryBatch = QueryBatchColumns<R, W, O> & ( | { readonly kind: 'range'; readonly start: number; readonly end: number } | { readonly kind: 'indexed'; readonly rows: ReadonlyColumn<Uint32Array> } )`

### QueryBatchColumns

- **类型**: `interface`
- **签名**: `interface QueryBatchColumns { count; entities; read; read; stride }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `entities` | 是 | `ReadonlyColumn<Uint32Array>` |
| `read` | 是 | `(component: C, field: F) => ReadonlyColumn<ArrayFor<C, F>>` |
| `read` | 是 | `(component: C, field: F) => ReadonlyColumn<ArrayFor<C, F>> \| undefined` |
| `stride` | 是 | `(component: C, field: F) => number` |

### QueryBatchUnavailableError

- **类型**: `class`
- **签名**: `class QueryBatchUnavailableError`
- **说明**: The read-only physical batch boundary rejects unsupported access explicitly.

### QueryBatchUnavailableReason

- **类型**: `type`
- **签名**: `type QueryBatchUnavailableReason = | 'write-access' | 'temporal-filter' | 'undeclared-component' | 'unknown-field' | 'non-numeric-field' | 'missing-required-data' | 'expired-batch'`

### QueryCreationError

- **类型**: `type`
- **签名**: `type QueryCreationError = QueryDescriptorConflictError | QueryDataRequiresFieldsError`

### QueryDescriptor

- **类型**: `interface`
- **签名**: `interface QueryDescriptor { read?; write?; optional?; with?; without?; changed?; added? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 否 | `R` |
| `write` | 否 | `W` |
| `optional` | 否 | `O` |
| `with` | 否 | `readonly Component[]` |
| `without` | 否 | `readonly Component[]` |
| `changed` | 否 | `readonly Component[]` |
| `added` | 否 | `readonly Component[]` |

### QueryRow

- **类型**: `interface`
- **签名**: `interface QueryRow { entity; has; get; get; mut }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `EntityHandle` |
| `has` | 是 | `(component: R[number] \| W[number] \| O[number]) => boolean` |
| `get` | 是 | `(component: C) => ReadonlyRowShape<C>` |
| `get` | 是 | `(component: C) => ReadonlyRowShape<C> \| undefined` |
| `mut` | 是 | `(component: C) => MutableRowShape<C>` |

### QuerySpan

- **类型**: `interface`
- **签名**: `interface QuerySpan { entities; length; tableId; rowStart; get; mut }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entities` | 是 | `Readonly<Uint32Array>` |
| `length` | 是 | `number` |
| `tableId` | 是 | `number` |
| `rowStart` | 是 | `number` |
| `get` | 是 | `(component: C) => ReadonlyColumnShape<C>` |
| `mut` | 是 | `(component: C) => MutableColumnShape<C>` |

### ReadonlyColumn

- **类型**: `interface`
- **签名**: `interface ReadonlyColumn { length }`
- **说明**: Read capability; mutators and the backing buffer are intentionally absent.

| 成员 | 必填 | 类型 |
|---|---|---|
| `length` | 是 | `number` |

### registerScheduleWork

- **类型**: `function`
- **签名**: `(world: World, work: string) => () => void`
- **说明**: Declare an owner-named synchronous work boundary for host diagnostics.

### RelationshipTargetComponent

- **类型**: `type`
- **签名**: `type RelationshipTargetComponent = C & { readonly [relationshipTargetBrand]: true; }`
- **说明**: A relationship target is a read projection, never a structural-write token.

### Resource

- **类型**: `interface`
- **签名**: `interface Resource { [RESOURCE_VALUE] }`
- **说明**: An invariant read/write resource identity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RESOURCE_VALUE]` | 是 | `(value: T) => T` |

### runScheduleWork

- **类型**: `function`
- **签名**: `<T>(world: World, work: string, run: () => T) => T`
- **说明**: Execute an owner-named synchronous operation when diagnostics are observing this World.

### ScheduleRunObserver

- **类型**: `interface`
- **签名**: `interface ScheduleRunObserver { onWorkStart?; onWorkEnd?; onSystemStart?; onSystemEnd?; onSystemFunctionStart?; onSystemFunctionEnd?; onCommandDrainStart?; onCommandDrainEnd? }`
- **说明**: Generic synchronous execution boundary for the owning host's diagnostics.

| 成员 | 必填 | 类型 |
|---|---|---|
| `onWorkStart` | 否 | `(work: string) => void` |
| `onWorkEnd` | 否 | `(work: string) => void` |
| `onSystemStart` | 否 | `(schedule: string, system: string) => void` |
| `onSystemEnd` | 否 | `(schedule: string, system: string, outcome: 'skipped' \| 'failed-before-invoke' \|…) => void` |
| `onSystemFunctionStart` | 否 | `(schedule: string, system: string) => void` |
| `onSystemFunctionEnd` | 否 | `(schedule: string, system: string) => void` |
| `onCommandDrainStart` | 否 | `(schedule: string) => void` |
| `onCommandDrainEnd` | 否 | `(schedule: string) => void` |

### ScheduleToken

- **类型**: `interface`
- **签名**: `interface ScheduleToken { [SCHEDULE_ID]; name }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[SCHEDULE_ID]` | 是 | `true` |
| `name` | 是 | `string` |

### scheduleWorkNames

- **类型**: `function`
- **签名**: `(world: World) => readonly string[]`
- **说明**: Names declared by installed systems, used by owners to snapshot phase catalogs.

### ScheduleWorkScope

- **类型**: `interface`
- **签名**: `interface ScheduleWorkScope { end }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `end` | 是 | `() => void` |

### SchemaOf

- **类型**: `type`
- **签名**: `type SchemaOf = F extends Component<string, infer S> ? S : F extends FieldsInput ? { [K in keyof F]: F[K] extends FieldDescriptor<infer T> ? T : F[K] extends SchemaFieldType ? F[K] : never; } : never`
- **说明**: Project an input field-spec map down to its flat `ComponentSchema` shape (field-name -> type keyword).

### ShapeOf

- **类型**: `type`
- **签名**: `type ShapeOf = { [K in keyof S]: FieldValueType<S[K]>; }`
- **说明**: Derive the JS value-shape from a schema (read side; zero-copy views).

### SHARED_KERNEL_EXECUTOR_RESOURCE_KEY

- **类型**: `resource`
- **签名**: `Resource<SharedKernelExecutor>`

### SharedRefStaleError

- **类型**: `class`
- **签名**: `class SharedRefStaleError`
- **说明**: Generation mismatch in SharedRefStore; the slot may now belong to another payload.

### System

- **类型**: `type`
- **签名**: `type System = SystemDescriptor<Qs> & SystemToken & { readonly sets?: readonly SystemSet[] }`

### SystemDescriptor

- **类型**: `interface`
- **签名**: `interface SystemDescriptor { queries; commands?; fn; before?; after?; runIf? }`
- **说明**: Executable behavior and ordering, independent of registration identity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `queries` | 是 | `Qs` |
| `commands` | 否 | `'deferred' \| 'none'` |
| `fn` | 是 | `(world: World, queries: SystemQueryResults<Qs>, commands: CommandBuffer) => unknown` |
| `before` | 否 | `readonly SystemOrderReference[]` |
| `after` | 否 | `readonly SystemOrderReference[]` |
| `runIf` | 否 | `(world: World) => boolean` |

### SystemOrderReference

- **类型**: `type`
- **签名**: `type SystemOrderReference = SystemToken | SystemSet | ScheduleToken`

### SystemSet

- **类型**: `interface`
- **签名**: `interface SystemSet { [SYSTEM_SET_ID]; name; runIf?; chained? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[SYSTEM_SET_ID]` | 是 | `true` |
| `name` | 是 | `string` |
| `runIf` | 否 | `(world: World) => boolean` |
| `chained` | 否 | `boolean` |

### SystemToken

- **类型**: `interface`
- **签名**: `interface SystemToken { [SYSTEM_ID]; name }`
- **说明**: A stable system identity; its name is a diagnostic label.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[SYSTEM_ID]` | 是 | `true` |
| `name` | 是 | `string` |

### Time

- **类型**: `resource`
- **签名**: `Resource<TimeResource>`
- **说明**: World-owned variable-rate clock resource key.

### TimePolicy

- **类型**: `interface`
- **签名**: `interface TimePolicy { fixedDeltaSeconds?; maxStepsPerUpdate?; maxDeltaSeconds?; fixedCatchUp? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fixedDeltaSeconds` | 否 | `number` |
| `maxStepsPerUpdate` | 否 | `number` |
| `maxDeltaSeconds` | 否 | `number` |
| `fixedCatchUp` | 否 | `FixedCatchUp` |

### TimeResource

- **类型**: `interface`
- **签名**: `interface TimeResource { delta; elapsed; unscaledDelta; unscaledElapsed; scale; maxDeltaSeconds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `delta` | 是 | `number` |
| `elapsed` | 是 | `number` |
| `unscaledDelta` | 是 | `number` |
| `unscaledElapsed` | 是 | `number` |
| `scale` | 是 | `number` |
| `maxDeltaSeconds` | 是 | `number` |

### TimeScaleInvalidError

- **类型**: `class`
- **签名**: `class TimeScaleInvalidError`

### TimeScaleLease

- **类型**: `interface`
- **签名**: `interface TimeScaleLease { active; scale; set; release }`
- **说明**: An owned contribution.

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `scale` | 是 | `number` |
| `set` | 是 | `(scale: number) => Result<void, TimeScaleInvalidError \| TimeScaleLeaseReleased…` |
| `release` | 是 | `() => void` |

### TimeScaleLeaseReleasedError

- **类型**: `class`
- **签名**: `class TimeScaleLeaseReleasedError`

### UniqueRefStaleError

- **类型**: `class`
- **签名**: `class UniqueRefStaleError`
- **说明**: Generation mismatch in UniqueRefStore; the slot may now belong to another payload.

### Update

- **类型**: `schedule`
- **签名**: `ScheduleToken`

### World

- **类型**: `class`
- **签名**: `class World { bindAssets(), internalpoisonExecution(), query(), componentIsInUse(), liveSlot(), liveArchetype(), poisonedResult(), internalgetEntityArchetype() }`
- **说明**: The World owns the component registry, archetype graph, entity index table, and recyclable free-list.

### WorldMemoryOptions

- **类型**: `interface`
- **签名**: `interface WorldMemoryOptions { arena?; buffers? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `arena` | 否 | `MemoryBudget & { readonly maxScopeBytes?: number }` |
| `buffers` | 否 | `MemoryBudget` |

### WorldMemoryStats

- **类型**: `interface`
- **签名**: `interface WorldMemoryStats { arena; buffers; arrays; readers; tableBytes; entityRecordBytes; archetypeBytes; coverage }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `arena` | 是 | `FrameArenaStats` |
| `buffers` | 是 | `OwnedBufferStats` |
| `arrays` | 是 | `ArrayStoreStats` |
| `readers` | 是 | `BufferReaderStats` |
| `tableBytes` | 是 | `number` |
| `entityRecordBytes` | 是 | `number` |
| `archetypeBytes` | 是 | `number` |
| `coverage` | 是 | `typeof WORLD_MEMORY_COVERAGE` |

### WorldOptions

- **类型**: `interface`
- **签名**: `interface WorldOptions { memory?; assets?; time?; storage? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `memory` | 否 | `WorldMemoryOptions` |
| `assets` | 否 | `AssetReferenceOwner` |
| `time` | 否 | `TimePolicy` |
| `storage` | 否 | `'local' \| 'shared'` |

### worldPlugin

- **类型**: `function`
- **签名**: `(world: World) => Plugin`

### WorldScope

- **类型**: `interface`
- **签名**: `interface WorldScope { active; spawn; adopt; addSystem; insertResource; defer; close }`
- **说明**: Owner of what one lifetime adds to a World: a game run, a phase, a level visit.

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `spawn` | 是 | `(...componentDatas: ComponentData[]) => Result<EntityHandle, EcsError \| WorldScopeClosedError>` |
| `adopt` | 是 | `(entity: EntityHandle) => Result<void, EcsError \| WorldScopeClosedError>` |
| `addSystem` | 是 | `(schedule: ScheduleToken, system: System<Qs>) => Result<void, ScheduleScopeMismatchError \| WorldScopeClosedE…` |
| `insertResource` | 是 | `(key: Resource<T>, value: NoInfer<T>) => Result<void, WorldScopeClosedError>` |
| `defer` | 是 | `(release: () => void) => Result<void, WorldScopeClosedError>` |
| `close` | 是 | `() => Result<void, WorldScopeCloseError>` |

### WorldScopeClosedError

- **类型**: `class`
- **签名**: `class WorldScopeClosedError`
- **说明**: A scope that has been closed owns nothing and accepts nothing.

### WorldScopeCloseError

- **类型**: `class`
- **签名**: `class WorldScopeCloseError`
- **说明**: One or more releases failed while a scope closed; every other release still ran.
