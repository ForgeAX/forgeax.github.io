# @forgeax/engine/pack/runtime-browser

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 5 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/runtime-browser';
```

## 导出符号

### browserPackProgramScope

- **类型**: `function`
- **签名**: `(moduleUrl: string) => string | undefined`
- **说明**: Recognize the HTTP namespace owned by the Pack program worker.

### claimBrowserPackProgramClients

- **类型**: `function`
- **签名**: `(controller: ServiceWorker) => Promise<boolean>`
- **说明**: An already-running dedicated Worker can be claimed after the initial activation.

### createBrowserPackProgramHost

- **类型**: `function`
- **签名**: `(scopeUrl: string) => PackProgramHost`
- **说明**: Publish from either browser realm into a scope already prepared by its page.

### PACK_PROGRAM_WORKER_SOURCE

- **类型**: `const`
- **签名**: `string`
- **说明**: The host serves this script in its application scope; only program URLs are intercepted.

### prepareBrowserPackProgramScope

- **类型**: `function`
- **签名**: `(workerUrl: string) => Promise<string>`
- **说明**: The page prepares its application scope before a Worker uses native program URLs.
