# @forgeax/engine/pack/runtime-browser

> ForgeAX Engine 0.7.0 · Tier: `game` · 5 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/runtime-browser';
```

## Exports

### browserPackProgramScope

- **Kind**: `function`
- **Signature**: `(moduleUrl: string) => string | undefined`
- **Summary**: Recognize the HTTP namespace owned by the Pack program worker.

### claimBrowserPackProgramClients

- **Kind**: `function`
- **Signature**: `(controller: ServiceWorker) => Promise<boolean>`
- **Summary**: An already-running dedicated Worker can be claimed after the initial activation.

### createBrowserPackProgramHost

- **Kind**: `function`
- **Signature**: `(scopeUrl: string) => PackProgramHost`
- **Summary**: Publish from either browser realm into a scope already prepared by its page.

### PACK_PROGRAM_WORKER_SOURCE

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: The host serves this script in its application scope; only program URLs are intercepted.

### prepareBrowserPackProgramScope

- **Kind**: `function`
- **Signature**: `(workerUrl: string) => Promise<string>`
- **Summary**: The page prepares its application scope before a Worker uses native program URLs.
