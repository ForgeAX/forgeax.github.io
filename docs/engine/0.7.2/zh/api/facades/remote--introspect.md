# @forgeax/engine/remote/introspect

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 5 个导出

ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface.

```ts
import { ... } from '@forgeax/engine/remote/introspect';
```

## 导出符号

### buildIntrospectDoc

- **类型**: `function`
- **签名**: `(host: string, port: number, roots: RemoteRootValues) => unknown`

### ComponentIntrospectionDescriptor

- **类型**: `interface`
- **签名**: `interface ComponentIntrospectionDescriptor { name; schema; fields; meta }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `schema` | 是 | `Readonly<Record<string, string>>` |
| `fields` | 是 | `Readonly<Record<string, unknown>>` |
| `meta` | 是 | `Readonly<Record<string, unknown>>` |

### isExecutionRoot

- **类型**: `function`
- **签名**: `(value: unknown) => value is { report(): unknown; }`

### isProfilerRoot

- **类型**: `function`
- **签名**: `(value: unknown) => boolean`

### RemoteRootValues

- **类型**: `interface`
- **签名**: `interface RemoteRootValues { introspection? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `introspection` | 否 | `readonly ComponentIntrospectionDescriptor[]` |
