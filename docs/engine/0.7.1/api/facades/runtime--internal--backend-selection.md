# @forgeax/engine/runtime/internal/backend-selection

> ForgeAX Engine 0.7.1 · Tier: `game` · 4 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/backend-selection';
```

## Exports

### loadKernelWasmModule

- **Kind**: `function`
- **Signature**: `() => Promise<{ readonly ok: true; readonly module: unknown; } | { readonly ok: false; readonly reason: string; }>`
- **Summary**: The initialized render-wasm module that contains the device-owning kernel, or why this host could not load it.

### mayRetryKernelOnWebGl2

- **Kind**: `function`
- **Signature**: `(renderBackend: RendererOptions["renderBackend"] | undefined, attempted: "webgpu" | "webgl2", failure: string) => boolean`
- **Summary**: Whether a failed kernel creation may be retried on WebGL2: only for `'auto'`, and only when WebGPU failed at its adapter or device, which is before the kernel binds the canvas.

### RendererBackendKind

- **Kind**: `type`
- **Signature**: `type RendererBackendKind = 'webgpu' | 'wgpu-webgl2'`
- **Summary**: Which host API the renderer's device runs on.

### selectKernelDeviceBackend

- **Kind**: `function`
- **Signature**: `(options?: { readonly renderBackend?: RendererOptions["renderBackend"] | undefined; readonly androidBackendPolicy?: RendererOptions["androidBackendPolicy"] | undefined; }) => Promise<"webgpu" | "webg…`
- **Summary**: The browser GPU implementation a kernel that owns its device is created on.
