# @forgeax/engine/pack/ddc/key

> ForgeAX Engine 0.7.1 · Tier: `game` · 3 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/ddc/key';
```

## Exports

### canonicalDdcJson

- **Kind**: `function`
- **Signature**: `(value: unknown) => string`

### SemanticDdcInput

- **Kind**: `interface`
- **Signature**: `interface SemanticDdcInput { schemaVersion; importer; codec; settings; sourceBytes; declaredGuids; targetProfile; producer }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `string` |
| `importer` | yes | `string` |
| `codec` | yes | `string` |
| `settings` | yes | `unknown` |
| `sourceBytes` | yes | `readonly Uint8Array[]` |
| `declaredGuids` | yes | `readonly string[]` |
| `targetProfile` | yes | `string` |
| `producer` | yes | `string` |

### semanticDdcKey

- **Kind**: `function`
- **Signature**: `(input: SemanticDdcInput) => string`
