# @forgeax/engine/render/internal/host-contract

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 7 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/internal/host-contract';
```

## 导出符号

### BundlerOptions

- **类型**: `type`
- **签名**: `type BundlerOptions = { readonly [K in 'shaderManifestUrl' | 'build']?: string | undefined; } & { readonly importTransport?: ImportTransport | undefined; readonly readShaderManifest?: ShaderRegistryO…`

### cameraViewExtent

- **类型**: `function`
- **签名**: `(view: CameraViewDataLike, width: number, height: number) => { x: number; y: number; width: number; height: number; renderWidth: number; renderHeight: number; }`

### RendererDebugDrawHost

- **类型**: `interface`
- **签名**: `interface RendererDebugDrawHost { initialization; onError?; _internal_setRenderOverlay }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `initialization` | 是 | `Promise<RenderResult<void, RhiError \| RenderError>>` |
| `onError` | 否 | `(listener: (error: RenderError) => void) => () => void` |
| `_internal_setRenderOverlay` | 是 | `(source: RenderDebugOverlay \| undefined) => void` |

### RendererFeatureAssemblyHost

- **类型**: `interface`
- **签名**: `interface RendererFeatureAssemblyHost { installRenderFeature; uninstallRenderFeature }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `installRenderFeature` | 是 | `(feature: RenderFeature<unknown>) => Promise<RenderResult<void, RenderError>>` |
| `uninstallRenderFeature` | 是 | `(feature: RenderFeature<unknown>) => Promise<RenderResult<void, RenderError>>` |

### RendererHostAssembly

- **类型**: `interface`
- **签名**: `interface RendererHostAssembly { renderer; initialization; debugDrawHost; featureHost; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderer` | 是 | `Renderer` |
| `initialization` | 是 | `Promise<RenderResult<void, RenderError>>` |
| `debugDrawHost` | 是 | `RendererDebugDrawHost` |
| `featureHost` | 是 | `RendererFeatureAssemblyHost` |
| `assets` | 是 | `AssetRegistry` |

### RendererHostBundlerOptions

- **类型**: `interface`
- **签名**: `interface RendererHostBundlerOptions { admittedShaderCatalog?; onDeviceAdmitted? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `admittedShaderCatalog` | 否 | `ShaderRegistry` |
| `onDeviceAdmitted` | 否 | `(device: { readonly caps: RhiCaps; readonly limits: RhiLimits; }) => void` |

### RendererLegacyHostAdapter

- **类型**: `type`
- **签名**: `type RendererLegacyHostAdapter = unknown`
