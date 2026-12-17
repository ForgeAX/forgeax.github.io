# @forgeax/engine/remote/errors

> ForgeAX Engine 0.7.0 · Tier: `game` · 4 exports

ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface.

```ts
import { ... } from '@forgeax/engine/remote/errors';
```

## Exports

### REMOTE_ERROR_CODE_TO_JSONRPC

- **Kind**: `const`
- **Signature**: `Readonly<Record<RemoteErrorCode, number>>`
- **Summary**: SSOT mapping `RemoteErrorCode` -> JSON-RPC `error.code` numeric segment (feat-20260629-inspector-two-layer-model D-5).

### REMOTE_ERROR_MESSAGES

- **Kind**: `const`
- **Signature**: `Readonly<Record<RemoteErrorCode, string>>`

### RemoteError

- **Kind**: `class`
- **Signature**: `class RemoteError { toJSON() }`
- **Summary**: Structured remote error.

### RemoteErrorCode

- **Kind**: `type`
- **Signature**: `type RemoteErrorCode = | 'script-syntax-error' | 'script-runtime-error' | 'server-startup-failed' | 'server-not-running' | 'eval-result-not-serializable'`
- **Summary**: Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05).
