# @forgeax/engine/ecs/externalization

> ForgeAX Engine 0.7.2 · Tier: `game` · 19 exports

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/externalization';
```

## Exports

### attachWorldNativeSlabs

- **Kind**: `function`
- **Signature**: `(world: World, slabs?: EcsNativeSlabSet) => EcsNativeSlabSet`

### classifyEntityField

- **Kind**: `function`
- **Signature**: `(token: Component, fieldName: string) => EntityFieldKind | null`

### ECS_HIERARCHY_WORDS

- **Kind**: `const`
- **Signature**: `4`

### ECS_INVALID_SLAB_SLOT

- **Kind**: `const`
- **Signature**: `4294967295`

### ECS_LOCAL_TRS_FLOATS

- **Kind**: `const`
- **Signature**: `12`

### ECS_MAT4_FLOATS

- **Kind**: `const`
- **Signature**: `16`

### ECS_NATIVE_SLAB_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<EcsNativeSlabSet>`

### ECS_SLAB_CHUNK_BYTES

- **Kind**: `const`
- **Signature**: `number`

### EcsChunkedFloat32Slab

- **Kind**: `class`
- **Signature**: `class EcsChunkedFloat32Slab { ensureCapacity(), alloc(), ensureSlot(), freeSlotWithoutRecycle(), free(), isAlive(), isDirty(), markDirty() }`

### EcsChunkedUint32Slab

- **Kind**: `class`
- **Signature**: `class EcsChunkedUint32Slab { isAlive(), ensureSlot(), free(), markAllDirty(), view(), drainDirty() }`

### EcsKernelSlabFlushSink

- **Kind**: `interface`
- **Signature**: `interface EcsKernelSlabFlushSink { slabUpsertNodes; slabFreeSlots; slabSetLocalTrs; slabComputeSkinJoints? }`

| Member | Required | Type |
|---|---|---|
| `slabUpsertNodes` | yes | `(nodes: Uint32Array, count: number) => void` |
| `slabFreeSlots` | yes | `(slots: Uint32Array, count: number) => void` |
| `slabSetLocalTrs` | yes | `(slots: Uint32Array, rows: Float32Array, count: number) => void` |
| `slabComputeSkinJoints` | no | `(bindings: readonly EcsSkinBoneBinding[]) => void` |

### EcsNativeSlabSet

- **Kind**: `class`
- **Signature**: `class EcsNativeSlabSet { slotOfEntity(), rebuildTopologicalOrder(), ensureEntitySlot(), setTopology(), writeLocalTrs(), removeEntity(), setEntitySkinBindings(), markSkinDirty() }`

### EcsSkinBoneBinding

- **Kind**: `interface`
- **Signature**: `interface EcsSkinBoneBinding { boneTransformSlot; rootInvSlot; dstJointIndex; invBindMatrix }`

| Member | Required | Type |
|---|---|---|
| `boneTransformSlot` | yes | `number` |
| `rootInvSlot` | yes | `number` |
| `dstJointIndex` | yes | `number` |
| `invBindMatrix` | yes | `Float32Array` |

### EntityFieldKind

- **Kind**: `type`
- **Signature**: `type EntityFieldKind = | { readonly kind: 'entity'; readonly isArray: false } | { readonly kind: 'entity'; readonly isArray: true }`

### getWorldNativeSlabs

- **Kind**: `function`
- **Signature**: `(world: World) => EcsNativeSlabSet | undefined`

### ProfileComponentError

- **Kind**: `interface`
- **Signature**: `interface ProfileComponentError { component; code; field?; fieldType?; expected; hint }`

| Member | Required | Type |
|---|---|---|
| `component` | yes | `string` |
| `code` | yes | `'component-fully-transient' \| 'field-not-portable'` |
| `field` | no | `string` |
| `fieldType` | no | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |

### projectComponentData

- **Kind**: `function`
- **Signature**: `<S extends ComponentSchema>(token: Component<string, S>, raw: Partial<Record<string, unknown>> | undefined, entityRemap?: (entity: number) => number) => Record<string, unknown>`

### remapEntityFieldValue

- **Kind**: `function`
- **Signature**: `(value: unknown, kind: EntityFieldKind | null, remapFn: (entity: number) => number) => unknown`

### validateProfileComponents

- **Kind**: `function`
- **Signature**: `(components: readonly Component[]) => { readonly valid: boolean; readonly errors: readonly ProfileComponentError[]; }`
