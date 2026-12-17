# @forgeax/engine/pack/artifact-path

> ForgeAX Engine 0.7.1 · Tier: `game` · 3 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/artifact-path';
```

## Exports

### ArtifactPathContext

- **Kind**: `interface`
- **Signature**: `interface ArtifactPathContext { packageRoot; guid; artifactKey }`

| Member | Required | Type |
|---|---|---|
| `packageRoot` | yes | `string` |
| `guid` | yes | `string` |
| `artifactKey` | yes | `string` |

### validateArtifactPath

- **Kind**: `function`
- **Signature**: `(locator: string, context: ArtifactPathContext) => Result<string, AssetArtifactError>`

### visitPackArtifactDescriptors

- **Kind**: `function`
- **Signature**: `(pack: unknown, visit: (descriptor: Readonly<Record<string, unknown>> & { readonly path: string; }) => string | undefined, requireMaps?: boolean) => string | undefined`
- **Summary**: Inspect decoded Pack descriptors without opening or copying artifact bodies.
