# @forgeax/engine/ecs/shared

> ForgeAX Engine 0.7.1 · Tier: `game` · 19 exports

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/shared';
```

## Exports

### bindSharedSpan

- **Kind**: `function`
- **Signature**: `(kernel: SharedKernelDispatch, span: QuerySpan, queryIndex: number) => SharedSpanBinding`

### defineSharedKernel

- **Kind**: `function`
- **Signature**: `<const Qs extends readonly QueryDescriptor[]>(moduleUrl: string, definition: SharedKernelDefinition<Qs>) => SharedKernelHandle<Qs>`

### isKernelDispatchFailure

- **Kind**: `function`
- **Signature**: `(value: KernelDispatchResult | KernelDispatchFailure) => value is KernelDispatchFailure`

### isSharedSpan

- **Kind**: `function`
- **Signature**: `(binding: SharedSpanBinding) => boolean`

### KernelDispatchFailure

- **Kind**: `interface`
- **Signature**: `interface KernelDispatchFailure { cause; dispatched; completed; partialWrite }`

| Member | Required | Type |
|---|---|---|
| `cause` | yes | `unknown` |
| `dispatched` | yes | `number` |
| `completed` | yes | `number` |
| `partialWrite` | yes | `boolean` |

### KernelDispatchResult

- **Kind**: `interface`
- **Signature**: `interface KernelDispatchResult { mode; dispatched; completed; waitMs }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `'forced-inline' \| 'shared'` |
| `dispatched` | yes | `number` |
| `completed` | yes | `number` |
| `waitMs` | yes | `number` |

### KernelDispatchSpan

- **Kind**: `interface`
- **Signature**: `interface KernelDispatchSpan { queryIndex; span }`

| Member | Required | Type |
|---|---|---|
| `queryIndex` | yes | `number` |
| `span` | yes | `QuerySpan` |

### SHARED_KERNEL_ELIGIBILITY_REASONS

- **Kind**: `const`
- **Signature**: `readonly ["callback-not-module-function", "dom-access", "missing-access-declaration", "descriptor-conflict", "object-field", "span-unavailable"]`

### SHARED_KERNEL_EXECUTOR_RESOURCE_KEY

- **Kind**: `resource`
- **Signature**: `Resource<SharedKernelExecutor>`

### SharedFieldView

- **Kind**: `type`
- **Signature**: `type SharedFieldView = | Float32Array | Float64Array | Int32Array | Uint32Array | Int16Array | Uint16Array | Int8Array | Uint8Array`

### SharedKernelDefinition

- **Kind**: `interface`
- **Signature**: `interface SharedKernelDefinition { name; sets?; queries; run; minimumRows?; before?; after? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `sets` | no | `readonly SystemSet[]` |
| `queries` | yes | `Qs` |
| `run` | yes | `(spans: readonly QuerySpan[]) => void` |
| `minimumRows` | no | `number` |
| `before` | no | `readonly SystemOrderReference[]` |
| `after` | no | `readonly SystemOrderReference[]` |

### SharedKernelDispatch

- **Kind**: `interface`
- **Signature**: `interface SharedKernelDispatch { kind; moduleUrl; name; minimumRows; queries; run }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'shared-kernel'` |
| `moduleUrl` | yes | `string` |
| `name` | yes | `string` |
| `minimumRows` | yes | `number` |
| `queries` | yes | `Qs` |
| `run` | yes | `(spans: readonly QuerySpan[]) => void` |

### sharedKernelEligibility

- **Kind**: `function`
- **Signature**: `(moduleUrl: string, definition: SharedKernelDefinition<readonly QueryDescriptor[]>) => SharedKernelEligibilityReason | undefined`

### SharedKernelEligibilityReason

- **Kind**: `type`
- **Signature**: `type SharedKernelEligibilityReason = (typeof SHARED_KERNEL_ELIGIBILITY_REASONS)[number]`

### SharedKernelExecutor

- **Kind**: `interface`
- **Signature**: `interface SharedKernelExecutor { warmup?; execute }`

| Member | Required | Type |
|---|---|---|
| `warmup` | no | `(kernel: SharedKernelDispatch) => void` |
| `execute` | yes | `(kernel: SharedKernelDispatch, spans: readonly KernelDispatchSpan[]) => KernelDispatchResult \| KernelDispatchFailure` |

### SharedKernelHandle

- **Kind**: `interface`
- **Signature**: `interface SharedKernelHandle {  }`

### SharedSpanBinding

- **Kind**: `interface`
- **Signature**: `interface SharedSpanBinding { queryIndex; entities; length; read; write }`
- **Summary**: Portable columns in query declaration order; labels never identify components.

| Member | Required | Type |
|---|---|---|
| `queryIndex` | yes | `number` |
| `entities` | yes | `Readonly<Uint32Array>` |
| `length` | yes | `number` |
| `read` | yes | `readonly Readonly<Record<string, SharedFieldView>>[]` |
| `write` | yes | `readonly Readonly<Record<string, SharedFieldView>>[]` |

### sliceSharedSpan

- **Kind**: `function`
- **Signature**: `(binding: SharedSpanBinding, start: number, end: number) => SharedSpanBinding`
- **Summary**: Rows `[start, end)` of `binding`, as views over the same storage.

### WorldExecutionHealth

- **Kind**: `type`
- **Signature**: `type WorldExecutionHealth = 'healthy' | 'poisoned'`
