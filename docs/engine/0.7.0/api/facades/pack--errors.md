# @forgeax/engine/pack/errors

> ForgeAX Engine 0.7.0 · Tier: `game` · 3 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/errors';
```

## Exports

### authoringError

- **Kind**: `function`
- **Signature**: `(code: PackAuthoringErrorCode, expected: string, hint: string, detail?: Readonly<Record<string, unknown>>, actual?: string) => PackAuthoringError`

### authoringFailure

- **Kind**: `function`
- **Signature**: `(code: PackAuthoringErrorCode, expected: string, hint: string, detail?: Readonly<Record<string, unknown>>, actual?: string) => ResultErr<PackAuthoringError>`

### PackError

- **Kind**: `class`
- **Signature**: `class PackError`
- **Summary**: Structured error for the engine-pack disk scanner fail-fast chain.
