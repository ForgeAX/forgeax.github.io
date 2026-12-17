# @forgeax/engine/rhi-wgpu-native

> ForgeAX Engine 0.7.0 · Tier: `game` · 18 exports

Node RHI over native wgpu with hardware Ray Query — a WebGPU-shaped GPU from an opt-in napi addon, consumed through @forgeax/engine-rhi-webgpu.

```ts
import { ... } from '@forgeax/engine/rhi-wgpu-native';
```

## Exports

### bindNativeWindow

- **Kind**: `function`
- **Signature**: `(native: NativeWindowBinding) => NativeWindow`
- **Summary**: Bind an opaque same-process native Surface created by an external GUI host.

### createGpu

- **Kind**: `function`
- **Signature**: `() => Result<NativeGPU, RhiError>`
- **Summary**: The process-wide native `GPU`; `adapter-unavailable` when the addon is not built.

### createNativeWindow

- **Kind**: `function`
- **Signature**: `(options: NativeWindowOptions) => Result<NativeWindow, RhiError>`
- **Summary**: Create an opt-in same-process native presentation target; no WebView or Rust World is involved.

### globals

- **Kind**: `const`
- **Signature**: `{ readonly GPUValidationError: typeof GPUValidationError; readonly GPUOutOfMemoryError: typeof GPUOutOfMemoryError; readonly GPUInternalError: typeof GPUInternalError; readonly GPUPipelineError: type…`
- **Summary**: W3C global constants and classes a WebGPU consumer may read from `globalThis`.

### installNavigatorGpu

- **Kind**: `function`
- **Signature**: `(target?: NativeGPU) => Result<NativeGPU, RhiError>`
- **Summary**: Install the native `GPU` as `navigator.gpu` with the W3C globals, the Node shape `webgpu` (dawn.node) consumers use.

### NATIVE_ADDON_PATH

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Where `pnpm --filter

### NativeGPU

- **Kind**: `class`
- **Signature**: `class NativeGPU { requestAdapter(), getPreferredCanvasFormat() }`

### NativeGPUAdapter

- **Kind**: `class`
- **Signature**: `class NativeGPUAdapter { requestDevice() }`

### NativeGPUDevice

- **Kind**: `class`
- **Signature**: `class NativeGPUDevice { hasAsyncPoller(), registerWaiter(), releaseWaiterKeepalive(), drainWaiters(), toJSON(), attachSurface(), presentSurfaces(), retireSurfaces() }`

### NativePresentMode

- **Kind**: `type`
- **Signature**: `type NativePresentMode = | 'fifo' | 'fifo-relaxed' | 'mailbox' | 'immediate' | 'auto-vsync' | 'auto-no-vsync'`

### nativeWgpuVersion

- **Kind**: `function`
- **Signature**: `() => string | null`
- **Summary**: The wgpu release the addon was built from, or `null` without the addon.

### NativeWindow

- **Kind**: `class`
- **Signature**: `class NativeWindow { facts(), pollEvents(), requestRedraw(), setPointerLock(), setFullscreen(), gamepads(), setImeArea(), resize() }`
- **Summary**: Host-owned native window.

### NativeWindowBinding

- **Kind**: `interface`
- **Signature**: `interface NativeWindowBinding { requestAdapter; preferredFormat; supportedAlphaModes; supportedTextureUsages?; configure; acquireTexture; present; unconfigure, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `requestAdapter` | yes | `(powerPreference: string \| null, forceFallbackAdapter: boolean \| null) => NativeAdapter \| null` |
| `preferredFormat` | yes | `() => GPUTextureFormat` |
| `supportedAlphaModes` | yes | `() => GPUCanvasAlphaMode[]` |
| `supportedTextureUsages` | no | `() => number` |
| `configure` | yes | `(device: NativeDevice, descriptor: string) => void` |
| `acquireTexture` | yes | `(device: NativeDevice) => number` |
| `present` | yes | `() => void` |
| `unconfigure` | yes | `() => void` |
| `facts` | yes | `() => string` |
| `resize` | yes | `(width: number, height: number) => void` |
| `requestRedraw` | yes | `() => void` |
| `setPointerLock` | yes | `(locked: boolean) => boolean` |
| `setFullscreen` | no | `(fullscreen: boolean) => boolean` |
| `gamepads` | yes | `() => string` |
| `setImeArea` | yes | `(area: string \| null) => number` |
| `pollEvents` | yes | `() => string` |
| `close` | yes | `() => void` |

### NativeWindowCanvas

- **Kind**: `interface`
- **Signature**: `interface NativeWindowCanvas { getContext }`
- **Summary**: A native target with the existing canvas-context shape, without DOM identity or GPU readback.

| Member | Required | Type |
|---|---|---|
| `getContext` | yes | `(kind: string) => NativeCanvasContext \| null` |

### NativeWindowEvent

- **Kind**: `type`
- **Signature**: `type NativeWindowEvent = | { readonly kind: 'redraw' | 'display' | 'close-requested' | 'surface-lost' } | { readonly kind: 'visibility'; readonly visible: boolean } | { readonly kind: 'key-down' | 'k…`

### NativeWindowFacts

- **Kind**: `interface`
- **Signature**: `interface NativeWindowFacts { width; height; scaleFactor; visible; fullscreen? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `scaleFactor` | yes | `number` |
| `visible` | yes | `boolean` |
| `fullscreen` | no | `boolean` |

### NativeWindowOptions

- **Kind**: `interface`
- **Signature**: `interface NativeWindowOptions { title?; addonPath?; width; height; presentMode?; fullscreen? }`

| Member | Required | Type |
|---|---|---|
| `title` | no | `string` |
| `addonPath` | no | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `presentMode` | no | `NativePresentMode` |
| `fullscreen` | no | `boolean` |

### rhi

- **Kind**: `const`
- **Signature**: `RhiInstance & { createShaderModule: typeof createShaderModule; prepareShaderModule: typeof prepareShaderModule; createShaderModuleImmediate: typeof createShaderModuleImmediate; acquireCanvasContext: …`
- **Summary**: The RHI instance: the WebGPU shim with adapters from the native `GPU`.
