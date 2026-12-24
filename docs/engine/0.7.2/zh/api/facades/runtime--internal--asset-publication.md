# @forgeax/engine/runtime/internal/asset-publication

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 3 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/asset-publication';
```

## 导出符号

### createPublicationAssets

- **类型**: `function`
- **签名**: `(bundler?: BundlerOptions, options?: { readonly assetBudgetBytes?: number; readonly assetDecoderContributions?: readonly AssetDecoderContributionRef[]; }) => Promise<AssetRegistry>`
- **说明**: Obtain the source asset assembly after its CPU shader catalog is ready.

### installAssetDecoderContributions

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, contributions: readonly AssetDecoderContributionRef[]) => void`
- **说明**: Install an explicitly selected subset of asset decoders onto a registry.

### stagePublicationAssets

- **类型**: `function`
- **签名**: `(bundler?: BundlerOptions, options?: { readonly assetBudgetBytes?: number; readonly shaderPublication?: ReturnType<typeof stagePublicationShaders>; }) => { assets: AssetRegistry; ready: Promise<Shade…`
- **说明**: Stage the source Registry and shader readiness before the App installs its decoder leases.
