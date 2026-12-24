# @forgeax/engine/runtime/internal/renderer-host

> ForgeAX Engine 0.7.2 · Tier: `game` · 3 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/renderer-host';
```

## Exports

### buildKernelCompatOptions

- **Kind**: `function`
- **Signature**: `(canvas: RhiCanvasTarget, options: RendererOptions | undefined, bundler: BundlerOptions | undefined) => CreateKernelCompatRendererOptions`

### constructRuntimeRendererHost

- **Kind**: `function`
- **Signature**: `(canvas: unknown, options?: RendererOptions, bundler?: BundlerOptions) => Promise<Result<RendererHostAssembly, RenderError | EngineEnvironmentError>>`
- **Summary**: Kernel-backed internal compatibility shim for external submodule consumers and runtime tests that import `constructRuntimeRendererHost` from `@forgeax/engine-runtime/internal/renderer-host`.

### RendererHostAssembly

- **Kind**: `interface`
- **Signature**: `interface RendererHostAssembly { renderer; assets; initialization; debugDrawHost; featureHost; device? }`

| Member | Required | Type |
|---|---|---|
| `renderer` | yes | `Renderer` |
| `assets` | yes | `AssetRegistry` |
| `initialization` | yes | `Promise<Result<void, RenderError>>` |
| `debugDrawHost` | yes | `KernelCompatDebugDrawHost` |
| `featureHost` | yes | `KernelCompatFeatureHost` |
| `device` | no | `unknown` |
