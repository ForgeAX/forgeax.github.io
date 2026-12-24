# @forgeax/engine/render/internal/host-contract

> ForgeAX Engine 0.7.2 · Tier: `game` · 7 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/internal/host-contract';
```

## Exports

### BundlerOptions

- **Kind**: `type`
- **Signature**: `type BundlerOptions = { readonly [K in 'shaderManifestUrl' | 'build']?: string | undefined; } & { readonly importTransport?: ImportTransport | undefined; readonly readShaderManifest?: ShaderRegistryO…`

### cameraViewExtent

- **Kind**: `function`
- **Signature**: `(view: CameraViewDataLike, width: number, height: number) => { x: number; y: number; width: number; height: number; renderWidth: number; renderHeight: number; }`

### RendererDebugDrawHost

- **Kind**: `interface`
- **Signature**: `interface RendererDebugDrawHost { initialization; onError?; _internal_setRenderOverlay }`

| Member | Required | Type |
|---|---|---|
| `initialization` | yes | `Promise<RenderResult<void, RhiError \| RenderError>>` |
| `onError` | no | `(listener: (error: RenderError) => void) => () => void` |
| `_internal_setRenderOverlay` | yes | `(source: RenderDebugOverlay \| undefined) => void` |

### RendererFeatureAssemblyHost

- **Kind**: `interface`
- **Signature**: `interface RendererFeatureAssemblyHost { installRenderFeature; uninstallRenderFeature }`

| Member | Required | Type |
|---|---|---|
| `installRenderFeature` | yes | `(feature: RenderFeature<unknown>) => Promise<RenderResult<void, RenderError>>` |
| `uninstallRenderFeature` | yes | `(feature: RenderFeature<unknown>) => Promise<RenderResult<void, RenderError>>` |

### RendererHostAssembly

- **Kind**: `interface`
- **Signature**: `interface RendererHostAssembly { renderer; initialization; debugDrawHost; featureHost; assets }`

| Member | Required | Type |
|---|---|---|
| `renderer` | yes | `Renderer` |
| `initialization` | yes | `Promise<RenderResult<void, RenderError>>` |
| `debugDrawHost` | yes | `RendererDebugDrawHost` |
| `featureHost` | yes | `RendererFeatureAssemblyHost` |
| `assets` | yes | `AssetRegistry` |

### RendererHostBundlerOptions

- **Kind**: `interface`
- **Signature**: `interface RendererHostBundlerOptions { admittedShaderCatalog?; onDeviceAdmitted? }`

| Member | Required | Type |
|---|---|---|
| `admittedShaderCatalog` | no | `ShaderRegistry` |
| `onDeviceAdmitted` | no | `(device: { readonly caps: RhiCaps; readonly limits: RhiLimits; }) => void` |

### RendererLegacyHostAdapter

- **Kind**: `type`
- **Signature**: `type RendererLegacyHostAdapter = unknown`
