# @forgeax/engine/ecs/externalization

> ForgeAX Engine 0.7.1 · Tier: `game` · 6 exports

Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection.

```ts
import { ... } from '@forgeax/engine/ecs/externalization';
```

## Exports

### classifyEntityField

- **Kind**: `function`
- **Signature**: `(token: Component, fieldName: string) => EntityFieldKind | null`

### EntityFieldKind

- **Kind**: `type`
- **Signature**: `type EntityFieldKind = | { readonly kind: 'entity'; readonly isArray: false } | { readonly kind: 'entity'; readonly isArray: true }`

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
