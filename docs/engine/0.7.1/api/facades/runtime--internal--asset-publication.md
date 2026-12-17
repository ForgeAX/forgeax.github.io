# @forgeax/engine/runtime/internal/asset-publication

> ForgeAX Engine 0.7.1 · Tier: `game` · 2 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/asset-publication';
```

## Exports

### createPublicationAssets

- **Kind**: `function`
- **Signature**: `(bundler?: BundlerOptions, options?: { readonly assetBudgetBytes?: number; }) => Promise<AssetRegistry>`
- **Summary**: Obtain the source asset assembly after its CPU shader catalog is ready.

### stagePublicationAssets

- **Kind**: `function`
- **Signature**: `(bundler?: BundlerOptions, options?: { readonly assetBudgetBytes?: number; readonly shaderPublication?: ReturnType<typeof stagePublicationShaders>; }) => { assets: AssetRegistry; ready: Promise<Shade…`
- **Summary**: Stage the source Registry and shader readiness before the App installs its decoder leases.
