# @forgeax/engine/remote

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 2 个导出

ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface.

```ts
import { ... } from '@forgeax/engine/remote';
```

## 导出符号

### RemoteError

- **类型**: `class`
- **签名**: `class RemoteError { toJSON() }`
- **说明**: Structured remote error.

### RemoteErrorCode

- **类型**: `type`
- **签名**: `type RemoteErrorCode = | 'script-syntax-error' | 'script-runtime-error' | 'server-startup-failed' | 'server-not-running' | 'eval-result-not-serializable'`
- **说明**: Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05).
