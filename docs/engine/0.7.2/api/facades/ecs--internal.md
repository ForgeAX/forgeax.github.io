# @forgeax/engine/ecs/internal

> ForgeAX Engine 0.7.2 · Tier: `game` · 18 exports

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/internal';
```

## Exports

### ArrayStore

- **Kind**: `class`
- **Signature**: `class ArrayStore { u32(), view(), buffer(), capacity(), alloc(), reserve(), release(), trim() }`
- **Summary**: Component columns retain direct block/offset access; raw backing owns no typed views.

### componentDefinition

- **Kind**: `function`
- **Signature**: `(component: Component) => ComponentDefinition`
- **Summary**: Read the definition-time schema/policy projection for a component token.

### componentId

- **Kind**: `function`
- **Signature**: `(component: Component) => ComponentId`

### componentSchema

- **Kind**: `function`
- **Signature**: `<const C extends Component>(component: C) => Readonly<SchemaOf<C>>`

### createEntityLookup

- **Kind**: `function`
- **Signature**: `(world: World, components: readonly Component[], fields: readonly (readonly [component: number, field: string])[]) => EntityLookup`

### DERIVED_WRITER

- **Kind**: `const`
- **Signature**: `typeof DERIVED_WRITER`
- **Summary**: Internal identity for the ECS-owned derived range writer accessor.

### DerivedColumnBinding

- **Kind**: `interface`
- **Signature**: `interface DerivedColumnBinding { tableId; entities; read; write; rowCapacity }`
- **Summary**: Package-internal whole-column storage owned by one dense query table.

| Member | Required | Type |
|---|---|---|
| `tableId` | yes | `number` |
| `entities` | yes | `Readonly<Uint32Array>` |
| `read` | yes | `ReadonlyColumnShape<R>` |
| `write` | yes | `MutableColumnShape<C>` |
| `rowCapacity` | yes | `number` |

### DerivedRangeCursor

- **Kind**: `interface`
- **Signature**: `interface DerivedRangeCursor { bindingIndex; row }`
- **Summary**: Reusable identity cursor for O(1) dense-table lookup without a row facade.

| Member | Required | Type |
|---|---|---|
| `bindingIndex` | yes | `number` |
| `row` | yes | `number` |

### DerivedRangeWriter

- **Kind**: `interface`
- **Signature**: `interface DerivedRangeWriter { bindings; locateEntity; bindingOfTable; writeRows; writeRange }`

| Member | Required | Type |
|---|---|---|
| `bindings` | yes | `readonly DerivedColumnBinding<R, C>[]` |
| `locateEntity` | yes | `(entity: EntityHandle, cursor: DerivedRangeCursor) => boolean` |
| `bindingOfTable` | yes | `(tableId: number) => number` |
| `writeRows` | yes | `(rows: number[], produce: () => void) => Result<number, EcsError>` |
| `writeRange` | yes | `(bindingIndex: number, base: number, start: number, count: number, kernel: Deriv…) => Result<void, EcsError>` |

### EntityLookup

- **Kind**: `interface`
- **Signature**: `interface EntityLookup { get; slot; tableId; row; columns; arrays; at; arrayLength, … (+3) }`
- **Summary**: Random access to a fixed set of components by entity: one location lookup, then direct column reads on the entity's table.

| Member | Required | Type |
|---|---|---|
| `get` | yes | `(entity: EntityHandle) => boolean` |
| `slot` | yes | `number` |
| `tableId` | yes | `number` |
| `row` | yes | `number` |
| `columns` | yes | `EntityLookupColumns` |
| `arrays` | yes | `ArrayStore` |
| `at` | yes | `(tableId: number, row: number) => boolean` |
| `arrayLength` | yes | `(field: number) => number \| undefined` |
| `copyArray` | yes | `(field: number, target: Parameters<WorldRead['copyArray']>[3]) => number \| undefined` |
| `markChanged` | yes | `(component: number, epoch?: number) => boolean` |
| `nextEpoch` | yes | `() => Result<number, EcsError>` |

### EntityLookupColumns

- **Kind**: `interface`
- **Signature**: `interface EntityLookupColumns { fields; added; changed }`
- **Summary**: One table's storage for the looked-up components, in request order.

| Member | Required | Type |
|---|---|---|
| `fields` | yes | `readonly (Column \| undefined)[]` |
| `added` | yes | `readonly (Float64Array \| undefined)[]` |
| `changed` | yes | `readonly (ChangeColumn \| undefined)[]` |

### getDerivedWriter

- **Kind**: `function`
- **Signature**: `<R extends readonly Component[], W extends readonly Component[], O extends readonly Component[], C extends W[number]>(query: Query<R, W, O>, component: C) => Result<DerivedRangeWriter<R[number], C>, …`
- **Summary**: Resolve the ECS-owned derived writer through its internal symbol seam.

### isQueryIterating

- **Kind**: `function`
- **Signature**: `<R extends readonly Component[], W extends readonly Component[], O extends readonly Component[]>(query: Query<R, W, O>) => boolean`

### markComponentChanged

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle, component: Component) => boolean`
- **Summary**: Flag one entity's component as changed without writing its value, so `changed` queries and change epochs observe it.

### parseManagedArraySchema

- **Kind**: `function`
- **Signature**: `(fieldType: string) => { readonly elementType: ManagedArrayElementType; readonly length: number | undefined; } | null`
- **Summary**: Parse a valid array element and optional positive fixed length.

### prepareDisabledBatch

- **Kind**: `function`
- **Signature**: `(world: World, members: readonly EntityHandle[]) => (disabled: boolean) => any`
- **Summary**: Capture one fixed Scene roster for ordinary table-tag transitions.

### QUERY_ITERATING

- **Kind**: `const`
- **Signature**: `typeof QUERY_ITERATING`
- **Summary**: Read-only owner observation; the Query remains the cursor authority.

### releaseUnadoptedUniqueRef

- **Kind**: `function`
- **Signature**: `(world: World, handle: Handle<string, "unique">) => Result<void, EcsError>`
- **Summary**: Producer-only cancellation after an allocation was never adopted by a component.
