# @forgeax/engine/ecs/externalization

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 6 个导出

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/externalization';
```

## 导出符号

### classifyEntityField

- **类型**: `function`
- **签名**: `(token: Component, fieldName: string) => EntityFieldKind | null`

### EntityFieldKind

- **类型**: `type`
- **签名**: `type EntityFieldKind = | { readonly kind: 'entity'; readonly isArray: false } | { readonly kind: 'entity'; readonly isArray: true }`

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
