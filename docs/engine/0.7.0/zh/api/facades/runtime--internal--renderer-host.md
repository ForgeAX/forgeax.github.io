# @forgeax/engine/runtime/internal/renderer-host

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 8 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/renderer-host';
```

## 导出符号

### AssetRegistry

- **类型**: `class`
- **签名**: `class AssetRegistry { attach(), validate(), retain(), release(), unload(), create(), create(), create() }`

### BundlerOptions

- **类型**: `interface`
- **签名**: `interface BundlerOptions { importTransport?; shaderManifestUrl?; readShaderManifest?; prepareShaderProgramCompiler?; build? }`
- **说明**: Host publication inputs and program services forwarded into renderer assembly.

| 成员 | 必填 | 类型 |
|---|---|---|
| `importTransport` | 否 | `ImportTransport \| undefined` |
| `shaderManifestUrl` | 否 | `string \| undefined` |
| `readShaderManifest` | 否 | `ShaderRegistryOptions['readText']` |
| `prepareShaderProgramCompiler` | 否 | `ShaderRegistryOptions['prepareProgramCompiler']` |
| `build` | 否 | `string \| undefined` |

### constructRuntimeRendererHost

- **类型**: `function`
- **签名**: `(canvas: unknown, options?: RendererOptions, bundler?: RendererHostBundlerOptions) => Promise<RenderResult<RendererHostAssembly, RenderError | EngineEnvironmentError>>`
- **说明**: Runtime alone owns the native-first, at-most-once backend attempt policy.

### createPublicationAssets

- **类型**: `function`
- **签名**: `(bundler?: BundlerOptions, options?: { readonly assetBudgetBytes?: number; }) => Promise<AssetRegistry>`
- **说明**: Obtain the source asset assembly after its CPU shader catalog is ready.

### loadBackendPack

- **类型**: `function`
- **签名**: `(options?: RendererOptions, requested?: "wgpu-webgl2") => Promise<BackendPackSelection>`
- **说明**: Select and load one identified backend; Runtime owns any subsequent attempt.

### loadRhiPack

- **类型**: `function`
- **签名**: `(mod: Record<string, unknown>, instrumentation?: RhiBackendPack["instrumentation"]) => RhiBackendPack`
- **说明**: Runtime preserves module instrumentation fallback over the Render helper.

### RendererHostAssembly

- **类型**: `interface`
- **签名**: `interface RendererHostAssembly { renderer; initialization; debugDrawHost; featureHost; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderer` | 是 | `Renderer` |
| `initialization` | 是 | `Promise<RenderResult<void, RenderError>>` |
| `debugDrawHost` | 是 | `RendererHostImplementation` |
| `featureHost` | 是 | `RendererFeatureAssemblyHost` |
| `assets` | 是 | `AssetRegistry` |

### stagePublicationAssets

- **类型**: `function`
- **签名**: `(bundler?: BundlerOptions, options?: { readonly assetBudgetBytes?: number; readonly shaderPublication?: ReturnType<typeof stagePublicationShaders>; }) => { assets: AssetRegistry; ready: Promise<Shade…`
- **说明**: Stage the source Registry and shader readiness before the App installs its decoder leases.
