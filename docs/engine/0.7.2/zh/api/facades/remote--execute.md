# @forgeax/engine/remote/execute

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 3 个导出

ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface.

```ts
import { ... } from '@forgeax/engine/remote/execute';
```

## 导出符号

### ExecuteContext

- **类型**: `type`
- **签名**: `type ExecuteContext = { readonly world: unknown; readonly renderer: unknown; readonly assets: unknown; readonly rhiCapture?: unknown; readonly simulation?: unknown; readonly profiler?: unknown; reado…`
- **说明**: Live eval roots; the introspect document and server options derive from this list.

### ExecuteResult

- **类型**: `type`
- **签名**: `type ExecuteResult = { ok: true; value: unknown } | { ok: false; error: RemoteError }`

### executeScript

- **类型**: `function`
- **签名**: `(script: string, ctx: ExecuteContext) => Promise<ExecuteResult>`
- **说明**: Evaluate a JavaScript script against the host engine context.
