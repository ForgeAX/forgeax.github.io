# @forgeax/engine/pack/schema-build

> ForgeAX Engine 0.7.0 · Tier: `game` · 2 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/schema-build';
```

## Exports

### buildMaterialAssetValidator

- **Kind**: `function`
- **Signature**: `(paramTypeWhitelist: ReadonlySet<string>) => ValidateFunction`

### buildSceneAssetValidator

- **Kind**: `function`
- **Signature**: `(componentSchemas: Readonly<Record<string, object>>) => ValidateFunction`
