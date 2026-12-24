# @forgeax/engine/remote/introspect

> ForgeAX Engine 0.7.2 · Tier: `game` · 5 exports

ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface.

```ts
import { ... } from '@forgeax/engine/remote/introspect';
```

## Exports

### buildIntrospectDoc

- **Kind**: `function`
- **Signature**: `(host: string, port: number, roots: RemoteRootValues) => unknown`

### ComponentIntrospectionDescriptor

- **Kind**: `interface`
- **Signature**: `interface ComponentIntrospectionDescriptor { name; schema; fields; meta }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `schema` | yes | `Readonly<Record<string, string>>` |
| `fields` | yes | `Readonly<Record<string, unknown>>` |
| `meta` | yes | `Readonly<Record<string, unknown>>` |

### isExecutionRoot

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is { report(): unknown; }`

### isProfilerRoot

- **Kind**: `function`
- **Signature**: `(value: unknown) => boolean`

### RemoteRootValues

- **Kind**: `interface`
- **Signature**: `interface RemoteRootValues { introspection? }`

| Member | Required | Type |
|---|---|---|
| `introspection` | no | `readonly ComponentIntrospectionDescriptor[]` |
