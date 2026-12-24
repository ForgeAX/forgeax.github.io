# @forgeax/engine/ecs/shared

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 19 个导出

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/shared';
```

## 导出符号

### bindSharedSpan

- **类型**: `function`
- **签名**: `(kernel: SharedKernelDispatch, span: QuerySpan, queryIndex: number) => SharedSpanBinding`

### defineSharedKernel

- **类型**: `function`
- **签名**: `<const Qs extends readonly QueryDescriptor[]>(moduleUrl: string, definition: SharedKernelDefinition<Qs>) => SharedKernelHandle<Qs>`

### isKernelDispatchFailure

- **类型**: `function`
- **签名**: `(value: KernelDispatchResult | KernelDispatchFailure) => value is KernelDispatchFailure`

### isSharedSpan

- **类型**: `function`
- **签名**: `(binding: SharedSpanBinding) => boolean`

### KernelDispatchFailure

- **类型**: `interface`
- **签名**: `interface KernelDispatchFailure { cause; dispatched; completed; partialWrite }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cause` | 是 | `unknown` |
| `dispatched` | 是 | `number` |
| `completed` | 是 | `number` |
| `partialWrite` | 是 | `boolean` |

### KernelDispatchResult

- **类型**: `interface`
- **签名**: `interface KernelDispatchResult { mode; dispatched; completed; waitMs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `'forced-inline' \| 'shared'` |
| `dispatched` | 是 | `number` |
| `completed` | 是 | `number` |
| `waitMs` | 是 | `number` |

### KernelDispatchSpan

- **类型**: `interface`
- **签名**: `interface KernelDispatchSpan { queryIndex; span }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `queryIndex` | 是 | `number` |
| `span` | 是 | `QuerySpan` |

### SHARED_KERNEL_ELIGIBILITY_REASONS

- **类型**: `const`
- **签名**: `readonly ["callback-not-module-function", "dom-access", "missing-access-declaration", "descriptor-conflict", "object-field", "span-unavailable"]`

### SHARED_KERNEL_EXECUTOR_RESOURCE_KEY

- **类型**: `resource`
- **签名**: `Resource<SharedKernelExecutor>`

### SharedFieldView

- **类型**: `type`
- **签名**: `type SharedFieldView = | Float32Array | Float64Array | Int32Array | Uint32Array | Int16Array | Uint16Array | Int8Array | Uint8Array`

### SharedKernelDefinition

- **类型**: `interface`
- **签名**: `interface SharedKernelDefinition { name; sets?; queries; run; minimumRows?; before?; after? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `sets` | 否 | `readonly SystemSet[]` |
| `queries` | 是 | `Qs` |
| `run` | 是 | `(spans: readonly QuerySpan[]) => void` |
| `minimumRows` | 否 | `number` |
| `before` | 否 | `readonly SystemOrderReference[]` |
| `after` | 否 | `readonly SystemOrderReference[]` |

### SharedKernelDispatch

- **类型**: `interface`
- **签名**: `interface SharedKernelDispatch { kind; moduleUrl; name; minimumRows; queries; run }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'shared-kernel'` |
| `moduleUrl` | 是 | `string` |
| `name` | 是 | `string` |
| `minimumRows` | 是 | `number` |
| `queries` | 是 | `Qs` |
| `run` | 是 | `(spans: readonly QuerySpan[]) => void` |

### sharedKernelEligibility

- **类型**: `function`
- **签名**: `(moduleUrl: string, definition: SharedKernelDefinition<readonly QueryDescriptor[]>) => SharedKernelEligibilityReason | undefined`

### SharedKernelEligibilityReason

- **类型**: `type`
- **签名**: `type SharedKernelEligibilityReason = (typeof SHARED_KERNEL_ELIGIBILITY_REASONS)[number]`

### SharedKernelExecutor

- **类型**: `interface`
- **签名**: `interface SharedKernelExecutor { warmup?; execute }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `warmup` | 否 | `(kernel: SharedKernelDispatch) => void` |
| `execute` | 是 | `(kernel: SharedKernelDispatch, spans: readonly KernelDispatchSpan[]) => KernelDispatchResult \| KernelDispatchFailure` |

### SharedKernelHandle

- **类型**: `interface`
- **签名**: `interface SharedKernelHandle {  }`

### SharedSpanBinding

- **类型**: `interface`
- **签名**: `interface SharedSpanBinding { queryIndex; entities; length; read; write }`
- **说明**: Portable columns in query declaration order; labels never identify components.

| 成员 | 必填 | 类型 |
|---|---|---|
| `queryIndex` | 是 | `number` |
| `entities` | 是 | `Readonly<Uint32Array>` |
| `length` | 是 | `number` |
| `read` | 是 | `readonly Readonly<Record<string, SharedFieldView>>[]` |
| `write` | 是 | `readonly Readonly<Record<string, SharedFieldView>>[]` |

### sliceSharedSpan

- **类型**: `function`
- **签名**: `(binding: SharedSpanBinding, start: number, end: number) => SharedSpanBinding`
- **说明**: Rows `[start, end)` of `binding`, as views over the same storage.

### WorldExecutionHealth

- **类型**: `type`
- **签名**: `type WorldExecutionHealth = 'healthy' | 'poisoned'`
