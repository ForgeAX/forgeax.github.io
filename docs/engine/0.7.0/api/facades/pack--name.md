# @forgeax/engine/pack/name

> ForgeAX Engine 0.7.0 · Tier: `game` · 1 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/name';
```

## Exports

### deriveAssetName

- **Kind**: `function`
- **Signature**: `(packagePath: string | null, _assetCount: number, storedName?: string) => string`
- **Summary**: Derive an asset's display name from package metadata.
