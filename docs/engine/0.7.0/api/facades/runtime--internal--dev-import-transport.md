# @forgeax/engine/runtime/internal/dev-import-transport

> ForgeAX Engine 0.7.0 · Tier: `game` · 2 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/dev-import-transport';
```

## Exports

### createDevImportTransport

- **Kind**: `function`
- **Signature**: `(binding?: DevImportTransportBinding) => ImportTransport`
- **Summary**: Build a dev-only {@link ImportTransport} that POSTs single-GUID imports to the dev server.

### DevImportTransportBinding

- **Kind**: `type`
- **Signature**: `type DevImportTransportBinding = Pick< RuntimeAssetBinding, 'scopeId' | 'generation' | 'status' | 'importUrlBase' >`
