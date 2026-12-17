# @forgeax/engine/remote/errors

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 4 个导出

ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface.

```ts
import { ... } from '@forgeax/engine/remote/errors';
```

## 导出符号

### REMOTE_ERROR_CODE_TO_JSONRPC

- **类型**: `const`
- **签名**: `Readonly<Record<RemoteErrorCode, number>>`
- **说明**: SSOT mapping `RemoteErrorCode` -> JSON-RPC `error.code` numeric segment (feat-20260629-inspector-two-layer-model D-5).

### REMOTE_ERROR_MESSAGES

- **类型**: `const`
- **签名**: `Readonly<Record<RemoteErrorCode, string>>`

### RemoteError

- **类型**: `class`
- **签名**: `class RemoteError { toJSON() }`
- **说明**: Structured remote error.

### RemoteErrorCode

- **类型**: `type`
- **签名**: `type RemoteErrorCode = | 'script-syntax-error' | 'script-runtime-error' | 'server-startup-failed' | 'server-not-running' | 'eval-result-not-serializable'`
- **说明**: Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05).
