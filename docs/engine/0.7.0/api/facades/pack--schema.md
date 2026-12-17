# @forgeax/engine/pack/schema

> ForgeAX Engine 0.7.0 · Tier: `game` · 3 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/schema';
```

## Exports

### parsePackV2

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<PackV2, PackV2Error>`

### validateMeta

- **Kind**: `const`
- **Signature**: `ValidateFunction`

### validatePackV2

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is PackV2`
