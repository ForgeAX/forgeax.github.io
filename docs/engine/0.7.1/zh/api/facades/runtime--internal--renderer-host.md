# @forgeax/engine/runtime/internal/renderer-host

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 3 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/renderer-host';
```

## 导出符号

### buildKernelCompatOptions

- **类型**: `function`
- **签名**: `(canvas: RhiCanvasTarget, options: RendererOptions | undefined, bundler: BundlerOptions | undefined) => CreateKernelCompatRendererOptions`

### constructRuntimeRendererHost

- **类型**: `function`
- **签名**: `(canvas: unknown, options?: RendererOptions, bundler?: BundlerOptions) => Promise<Result<RendererHostAssembly, RenderError | EngineEnvironmentError>>`
- **说明**: Kernel-backed internal compatibility shim for external submodule consumers and runtime tests that import `constructRuntimeRendererHost` from `@forgeax/engine-runtime/internal/renderer-host`.

### RendererHostAssembly

- **类型**: `interface`
- **签名**: `interface RendererHostAssembly { renderer; assets; initialization; debugDrawHost; featureHost; device? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderer` | 是 | `Renderer` |
| `assets` | 是 | `AssetRegistry` |
| `initialization` | 是 | `Promise<Result<void, RenderError>>` |
| `debugDrawHost` | 是 | `KernelCompatDebugDrawHost` |
| `featureHost` | 是 | `KernelCompatFeatureHost` |
| `device` | 否 | `unknown` |
