# @forgeax/engine/runtime/internal/renderer-host

> ForgeAX Engine 0.7.0 · Tier: `game` · 8 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/renderer-host';
```

## Exports

### AssetRegistry

- **Kind**: `class`
- **Signature**: `class AssetRegistry { attach(), validate(), retain(), release(), unload(), create(), create(), create() }`

### BundlerOptions

- **Kind**: `interface`
- **Signature**: `interface BundlerOptions { importTransport?; shaderManifestUrl?; readShaderManifest?; prepareShaderProgramCompiler?; build? }`
- **Summary**: Host publication inputs and program services forwarded into renderer assembly.

| Member | Required | Type |
|---|---|---|
| `importTransport` | no | `ImportTransport \| undefined` |
| `shaderManifestUrl` | no | `string \| undefined` |
| `readShaderManifest` | no | `ShaderRegistryOptions['readText']` |
| `prepareShaderProgramCompiler` | no | `ShaderRegistryOptions['prepareProgramCompiler']` |
| `build` | no | `string \| undefined` |

### constructRuntimeRendererHost

- **Kind**: `function`
- **Signature**: `(canvas: unknown, options?: RendererOptions, bundler?: RendererHostBundlerOptions) => Promise<RenderResult<RendererHostAssembly, RenderError | EngineEnvironmentError>>`
- **Summary**: Runtime alone owns the native-first, at-most-once backend attempt policy.

### createPublicationAssets

- **Kind**: `function`
- **Signature**: `(bundler?: BundlerOptions, options?: { readonly assetBudgetBytes?: number; }) => Promise<AssetRegistry>`
- **Summary**: Obtain the source asset assembly after its CPU shader catalog is ready.

### loadBackendPack

- **Kind**: `function`
- **Signature**: `(options?: RendererOptions, requested?: "wgpu-webgl2") => Promise<BackendPackSelection>`
- **Summary**: Select and load one identified backend; Runtime owns any subsequent attempt.

### loadRhiPack

- **Kind**: `function`
- **Signature**: `(mod: Record<string, unknown>, instrumentation?: RhiBackendPack["instrumentation"]) => RhiBackendPack`
- **Summary**: Runtime preserves module instrumentation fallback over the Render helper.

### RendererHostAssembly

- **Kind**: `interface`
- **Signature**: `interface RendererHostAssembly { renderer; initialization; debugDrawHost; featureHost; assets }`

| Member | Required | Type |
|---|---|---|
| `renderer` | yes | `Renderer` |
| `initialization` | yes | `Promise<RenderResult<void, RenderError>>` |
| `debugDrawHost` | yes | `RendererHostImplementation` |
| `featureHost` | yes | `RendererFeatureAssemblyHost` |
| `assets` | yes | `AssetRegistry` |

### stagePublicationAssets

- **Kind**: `function`
- **Signature**: `(bundler?: BundlerOptions, options?: { readonly assetBudgetBytes?: number; readonly shaderPublication?: ReturnType<typeof stagePublicationShaders>; }) => { assets: AssetRegistry; ready: Promise<Shade…`
- **Summary**: Stage the source Registry and shader readiness before the App installs its decoder leases.
