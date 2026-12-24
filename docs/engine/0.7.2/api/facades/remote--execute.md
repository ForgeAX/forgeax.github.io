# @forgeax/engine/remote/execute

> ForgeAX Engine 0.7.2 · Tier: `game` · 3 exports

ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface.

```ts
import { ... } from '@forgeax/engine/remote/execute';
```

## Exports

### ExecuteContext

- **Kind**: `type`
- **Signature**: `type ExecuteContext = { readonly world: unknown; readonly renderer: unknown; readonly assets: unknown; readonly rhiCapture?: unknown; readonly simulation?: unknown; readonly profiler?: unknown; reado…`
- **Summary**: Live eval roots; the introspect document and server options derive from this list.

### ExecuteResult

- **Kind**: `type`
- **Signature**: `type ExecuteResult = { ok: true; value: unknown } | { ok: false; error: RemoteError }`

### executeScript

- **Kind**: `function`
- **Signature**: `(script: string, ctx: ExecuteContext) => Promise<ExecuteResult>`
- **Summary**: Evaluate a JavaScript script against the host engine context.
