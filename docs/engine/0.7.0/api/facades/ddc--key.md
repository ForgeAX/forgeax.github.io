# @forgeax/engine/ddc/key

> ForgeAX Engine 0.7.0 · Tier: `game` · 3 exports

Node-only v2 immutable derived data cache with project-local lifecycle evidence.

```ts
import { ... } from '@forgeax/engine/ddc/key';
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
