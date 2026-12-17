# @forgeax/engine/runtime/internal/dev-import-transport

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 2 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/dev-import-transport';
```

## 导出符号

### createDevImportTransport

- **类型**: `function`
- **签名**: `(binding?: DevImportTransportBinding) => ImportTransport`
- **说明**: Build a dev-only {@link ImportTransport} that POSTs single-GUID imports to the dev server.

### DevImportTransportBinding

- **类型**: `type`
- **签名**: `type DevImportTransportBinding = Pick< RuntimeAssetBinding, 'scopeId' | 'generation' | 'status' | 'importUrlBase' >`
