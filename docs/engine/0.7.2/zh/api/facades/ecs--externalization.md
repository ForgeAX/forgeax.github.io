# @forgeax/engine/ecs/externalization

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 19 个导出

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/externalization';
```

## 导出符号

### attachWorldNativeSlabs

- **类型**: `function`
- **签名**: `(world: World, slabs?: EcsNativeSlabSet) => EcsNativeSlabSet`

### classifyEntityField

- **类型**: `function`
- **签名**: `(token: Component, fieldName: string) => EntityFieldKind | null`

### ECS_HIERARCHY_WORDS

- **类型**: `const`
- **签名**: `4`

### ECS_INVALID_SLAB_SLOT

- **类型**: `const`
- **签名**: `4294967295`

### ECS_LOCAL_TRS_FLOATS

- **类型**: `const`
- **签名**: `12`

### ECS_MAT4_FLOATS

- **类型**: `const`
- **签名**: `16`

### ECS_NATIVE_SLAB_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<EcsNativeSlabSet>`

### ECS_SLAB_CHUNK_BYTES

- **类型**: `const`
- **签名**: `number`

### EcsChunkedFloat32Slab

- **类型**: `class`
- **签名**: `class EcsChunkedFloat32Slab { ensureCapacity(), alloc(), ensureSlot(), freeSlotWithoutRecycle(), free(), isAlive(), isDirty(), markDirty() }`

### EcsChunkedUint32Slab

- **类型**: `class`
- **签名**: `class EcsChunkedUint32Slab { isAlive(), ensureSlot(), free(), markAllDirty(), view(), drainDirty() }`

### EcsKernelSlabFlushSink

- **类型**: `interface`
- **签名**: `interface EcsKernelSlabFlushSink { slabUpsertNodes; slabFreeSlots; slabSetLocalTrs; slabComputeSkinJoints? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slabUpsertNodes` | 是 | `(nodes: Uint32Array, count: number) => void` |
| `slabFreeSlots` | 是 | `(slots: Uint32Array, count: number) => void` |
| `slabSetLocalTrs` | 是 | `(slots: Uint32Array, rows: Float32Array, count: number) => void` |
| `slabComputeSkinJoints` | 否 | `(bindings: readonly EcsSkinBoneBinding[]) => void` |

### EcsNativeSlabSet

- **类型**: `class`
- **签名**: `class EcsNativeSlabSet { slotOfEntity(), rebuildTopologicalOrder(), ensureEntitySlot(), setTopology(), writeLocalTrs(), removeEntity(), setEntitySkinBindings(), markSkinDirty() }`

### EcsSkinBoneBinding

- **类型**: `interface`
- **签名**: `interface EcsSkinBoneBinding { boneTransformSlot; rootInvSlot; dstJointIndex; invBindMatrix }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `boneTransformSlot` | 是 | `number` |
| `rootInvSlot` | 是 | `number` |
| `dstJointIndex` | 是 | `number` |
| `invBindMatrix` | 是 | `Float32Array` |

### EntityFieldKind

- **类型**: `type`
- **签名**: `type EntityFieldKind = | { readonly kind: 'entity'; readonly isArray: false } | { readonly kind: 'entity'; readonly isArray: true }`

### getWorldNativeSlabs

- **类型**: `function`
- **签名**: `(world: World) => EcsNativeSlabSet | undefined`

### ProfileComponentError

- **类型**: `interface`
- **签名**: `interface ProfileComponentError { component; code; field?; fieldType?; expected; hint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `component` | 是 | `string` |
| `code` | 是 | `'component-fully-transient' \| 'field-not-portable'` |
| `field` | 否 | `string` |
| `fieldType` | 否 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |

### projectComponentData

- **类型**: `function`
- **签名**: `<S extends ComponentSchema>(token: Component<string, S>, raw: Partial<Record<string, unknown>> | undefined, entityRemap?: (entity: number) => number) => Record<string, unknown>`

### remapEntityFieldValue

- **类型**: `function`
- **签名**: `(value: unknown, kind: EntityFieldKind | null, remapFn: (entity: number) => number) => unknown`

### validateProfileComponents

- **类型**: `function`
- **签名**: `(components: readonly Component[]) => { readonly valid: boolean; readonly errors: readonly ProfileComponentError[]; }`
