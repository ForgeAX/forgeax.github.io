# @forgeax/engine/ecs/internal

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 18 个导出

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/internal';
```

## 导出符号

### ArrayStore

- **类型**: `class`
- **签名**: `class ArrayStore { u32(), view(), buffer(), capacity(), alloc(), reserve(), release(), trim() }`
- **说明**: Component columns retain direct block/offset access; raw backing owns no typed views.

### componentDefinition

- **类型**: `function`
- **签名**: `(component: Component) => ComponentDefinition`
- **说明**: Read the definition-time schema/policy projection for a component token.

### componentId

- **类型**: `function`
- **签名**: `(component: Component) => ComponentId`

### componentSchema

- **类型**: `function`
- **签名**: `<const C extends Component>(component: C) => Readonly<SchemaOf<C>>`

### createEntityLookup

- **类型**: `function`
- **签名**: `(world: World, components: readonly Component[], fields: readonly (readonly [component: number, field: string])[]) => EntityLookup`

### DERIVED_WRITER

- **类型**: `const`
- **签名**: `typeof DERIVED_WRITER`
- **说明**: Internal identity for the ECS-owned derived range writer accessor.

### DerivedColumnBinding

- **类型**: `interface`
- **签名**: `interface DerivedColumnBinding { tableId; entities; read; write; rowCapacity }`
- **说明**: Package-internal whole-column storage owned by one dense query table.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tableId` | 是 | `number` |
| `entities` | 是 | `Readonly<Uint32Array>` |
| `read` | 是 | `ReadonlyColumnShape<R>` |
| `write` | 是 | `MutableColumnShape<C>` |
| `rowCapacity` | 是 | `number` |

### DerivedRangeCursor

- **类型**: `interface`
- **签名**: `interface DerivedRangeCursor { bindingIndex; row }`
- **说明**: Reusable identity cursor for O(1) dense-table lookup without a row facade.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bindingIndex` | 是 | `number` |
| `row` | 是 | `number` |

### DerivedRangeWriter

- **类型**: `interface`
- **签名**: `interface DerivedRangeWriter { bindings; locateEntity; bindingOfTable; writeRows; writeRange }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bindings` | 是 | `readonly DerivedColumnBinding<R, C>[]` |
| `locateEntity` | 是 | `(entity: EntityHandle, cursor: DerivedRangeCursor) => boolean` |
| `bindingOfTable` | 是 | `(tableId: number) => number` |
| `writeRows` | 是 | `(rows: number[], produce: () => void) => Result<number, EcsError>` |
| `writeRange` | 是 | `(bindingIndex: number, base: number, start: number, count: number, kernel: Deriv…) => Result<void, EcsError>` |

### EntityLookup

- **类型**: `interface`
- **签名**: `interface EntityLookup { get; slot; tableId; row; columns; arrays; at; arrayLength, … (+3) }`
- **说明**: Random access to a fixed set of components by entity: one location lookup, then direct column reads on the entity's table.

| 成员 | 必填 | 类型 |
|---|---|---|
| `get` | 是 | `(entity: EntityHandle) => boolean` |
| `slot` | 是 | `number` |
| `tableId` | 是 | `number` |
| `row` | 是 | `number` |
| `columns` | 是 | `EntityLookupColumns` |
| `arrays` | 是 | `ArrayStore` |
| `at` | 是 | `(tableId: number, row: number) => boolean` |
| `arrayLength` | 是 | `(field: number) => number \| undefined` |
| `copyArray` | 是 | `(field: number, target: Parameters<WorldRead['copyArray']>[3]) => number \| undefined` |
| `markChanged` | 是 | `(component: number, epoch?: number) => boolean` |
| `nextEpoch` | 是 | `() => Result<number, EcsError>` |

### EntityLookupColumns

- **类型**: `interface`
- **签名**: `interface EntityLookupColumns { fields; added; changed }`
- **说明**: One table's storage for the looked-up components, in request order.

| 成员 | 必填 | 类型 |
|---|---|---|
| `fields` | 是 | `readonly (Column \| undefined)[]` |
| `added` | 是 | `readonly (Float64Array \| undefined)[]` |
| `changed` | 是 | `readonly (ChangeColumn \| undefined)[]` |

### getDerivedWriter

- **类型**: `function`
- **签名**: `<R extends readonly Component[], W extends readonly Component[], O extends readonly Component[], C extends W[number]>(query: Query<R, W, O>, component: C) => Result<DerivedRangeWriter<R[number], C>, …`
- **说明**: Resolve the ECS-owned derived writer through its internal symbol seam.

### isQueryIterating

- **类型**: `function`
- **签名**: `<R extends readonly Component[], W extends readonly Component[], O extends readonly Component[]>(query: Query<R, W, O>) => boolean`

### markComponentChanged

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle, component: Component) => boolean`
- **说明**: Flag one entity's component as changed without writing its value, so `changed` queries and change epochs observe it.

### parseManagedArraySchema

- **类型**: `function`
- **签名**: `(fieldType: string) => { readonly elementType: ManagedArrayElementType; readonly length: number | undefined; } | null`
- **说明**: Parse a valid array element and optional positive fixed length.

### prepareDisabledBatch

- **类型**: `function`
- **签名**: `(world: World, members: readonly EntityHandle[]) => (disabled: boolean) => any`
- **说明**: Capture one fixed Scene roster for ordinary table-tag transitions.

### QUERY_ITERATING

- **类型**: `const`
- **签名**: `typeof QUERY_ITERATING`
- **说明**: Read-only owner observation; the Query remains the cursor authority.

### releaseUnadoptedUniqueRef

- **类型**: `function`
- **签名**: `(world: World, handle: Handle<string, "unique">) => Result<void, EcsError>`
- **说明**: Producer-only cancellation after an allocation was never adopted by a component.
