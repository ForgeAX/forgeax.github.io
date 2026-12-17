# @forgeax/engine/remote

> ForgeAX Engine 0.7.0 · Tier: `game` · 2 exports

ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface.

```ts
import { ... } from '@forgeax/engine/remote';
```

## Exports

### RemoteError

- **Kind**: `class`
- **Signature**: `class RemoteError { toJSON() }`
- **Summary**: Structured remote error.

### RemoteErrorCode

- **Kind**: `type`
- **Signature**: `type RemoteErrorCode = | 'script-syntax-error' | 'script-runtime-error' | 'server-startup-failed' | 'server-not-running' | 'eval-result-not-serializable'`
- **Summary**: Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05).
