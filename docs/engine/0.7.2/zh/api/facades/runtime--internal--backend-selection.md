# @forgeax/engine/runtime/internal/backend-selection

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 4 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/backend-selection';
```

## 导出符号

### loadKernelWasmModule

- **类型**: `function`
- **签名**: `() => Promise<{ readonly ok: true; readonly module: unknown; } | { readonly ok: false; readonly reason: string; }>`
- **说明**: The initialized render-wasm module that contains the device-owning kernel, or why this host could not load it.

### mayRetryKernelOnWebGl2

- **类型**: `function`
- **签名**: `(renderBackend: RendererOptions["renderBackend"] | undefined, attempted: "webgpu" | "webgl2", failure: string) => boolean`
- **说明**: Whether a failed kernel creation may be retried on WebGL2: only for `'auto'`, and only when WebGPU failed at its adapter or device, which is before the kernel binds the canvas.

### RendererBackendKind

- **类型**: `type`
- **签名**: `type RendererBackendKind = 'webgpu' | 'wgpu-webgl2'`
- **说明**: Which host API the renderer's device runs on.

### selectKernelDeviceBackend

- **类型**: `function`
- **签名**: `(options?: { readonly renderBackend?: RendererOptions["renderBackend"] | undefined; readonly androidBackendPolicy?: RendererOptions["androidBackendPolicy"] | undefined; }) => Promise<KernelDeviceBack…`
- **说明**: The browser GPU implementation a kernel that owns its device is created on.
