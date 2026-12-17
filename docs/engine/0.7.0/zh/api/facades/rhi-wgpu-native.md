# @forgeax/engine/rhi-wgpu-native

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 18 个导出

Node RHI over native wgpu with hardware Ray Query — a WebGPU-shaped GPU from an opt-in napi addon, consumed through @forgeax/engine-rhi-webgpu.

```ts
import { ... } from '@forgeax/engine/rhi-wgpu-native';
```

## 导出符号

### bindNativeWindow

- **类型**: `function`
- **签名**: `(native: NativeWindowBinding) => NativeWindow`
- **说明**: Bind an opaque same-process native Surface created by an external GUI host.

### createGpu

- **类型**: `function`
- **签名**: `() => Result<NativeGPU, RhiError>`
- **说明**: The process-wide native `GPU`; `adapter-unavailable` when the addon is not built.

### createNativeWindow

- **类型**: `function`
- **签名**: `(options: NativeWindowOptions) => Result<NativeWindow, RhiError>`
- **说明**: Create an opt-in same-process native presentation target; no WebView or Rust World is involved.

### globals

- **类型**: `const`
- **签名**: `{ readonly GPUValidationError: typeof GPUValidationError; readonly GPUOutOfMemoryError: typeof GPUOutOfMemoryError; readonly GPUInternalError: typeof GPUInternalError; readonly GPUPipelineError: type…`
- **说明**: W3C global constants and classes a WebGPU consumer may read from `globalThis`.

### installNavigatorGpu

- **类型**: `function`
- **签名**: `(target?: NativeGPU) => Result<NativeGPU, RhiError>`
- **说明**: Install the native `GPU` as `navigator.gpu` with the W3C globals, the Node shape `webgpu` (dawn.node) consumers use.

### NATIVE_ADDON_PATH

- **类型**: `const`
- **签名**: `string`
- **说明**: Where `pnpm --filter

### NativeGPU

- **类型**: `class`
- **签名**: `class NativeGPU { requestAdapter(), getPreferredCanvasFormat() }`

### NativeGPUAdapter

- **类型**: `class`
- **签名**: `class NativeGPUAdapter { requestDevice() }`

### NativeGPUDevice

- **类型**: `class`
- **签名**: `class NativeGPUDevice { hasAsyncPoller(), registerWaiter(), releaseWaiterKeepalive(), drainWaiters(), toJSON(), attachSurface(), presentSurfaces(), retireSurfaces() }`

### NativePresentMode

- **类型**: `type`
- **签名**: `type NativePresentMode = | 'fifo' | 'fifo-relaxed' | 'mailbox' | 'immediate' | 'auto-vsync' | 'auto-no-vsync'`

### nativeWgpuVersion

- **类型**: `function`
- **签名**: `() => string | null`
- **说明**: The wgpu release the addon was built from, or `null` without the addon.

### NativeWindow

- **类型**: `class`
- **签名**: `class NativeWindow { facts(), pollEvents(), requestRedraw(), setPointerLock(), setFullscreen(), gamepads(), setImeArea(), resize() }`
- **说明**: Host-owned native window.

### NativeWindowBinding

- **类型**: `interface`
- **签名**: `interface NativeWindowBinding { requestAdapter; preferredFormat; supportedAlphaModes; supportedTextureUsages?; configure; acquireTexture; present; unconfigure, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestAdapter` | 是 | `(powerPreference: string \| null, forceFallbackAdapter: boolean \| null) => NativeAdapter \| null` |
| `preferredFormat` | 是 | `() => GPUTextureFormat` |
| `supportedAlphaModes` | 是 | `() => GPUCanvasAlphaMode[]` |
| `supportedTextureUsages` | 否 | `() => number` |
| `configure` | 是 | `(device: NativeDevice, descriptor: string) => void` |
| `acquireTexture` | 是 | `(device: NativeDevice) => number` |
| `present` | 是 | `() => void` |
| `unconfigure` | 是 | `() => void` |
| `facts` | 是 | `() => string` |
| `resize` | 是 | `(width: number, height: number) => void` |
| `requestRedraw` | 是 | `() => void` |
| `setPointerLock` | 是 | `(locked: boolean) => boolean` |
| `setFullscreen` | 否 | `(fullscreen: boolean) => boolean` |
| `gamepads` | 是 | `() => string` |
| `setImeArea` | 是 | `(area: string \| null) => number` |
| `pollEvents` | 是 | `() => string` |
| `close` | 是 | `() => void` |

### NativeWindowCanvas

- **类型**: `interface`
- **签名**: `interface NativeWindowCanvas { getContext }`
- **说明**: A native target with the existing canvas-context shape, without DOM identity or GPU readback.

| 成员 | 必填 | 类型 |
|---|---|---|
| `getContext` | 是 | `(kind: string) => NativeCanvasContext \| null` |

### NativeWindowEvent

- **类型**: `type`
- **签名**: `type NativeWindowEvent = | { readonly kind: 'redraw' | 'display' | 'close-requested' | 'surface-lost' } | { readonly kind: 'visibility'; readonly visible: boolean } | { readonly kind: 'key-down' | 'k…`

### NativeWindowFacts

- **类型**: `interface`
- **签名**: `interface NativeWindowFacts { width; height; scaleFactor; visible; fullscreen? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `scaleFactor` | 是 | `number` |
| `visible` | 是 | `boolean` |
| `fullscreen` | 否 | `boolean` |

### NativeWindowOptions

- **类型**: `interface`
- **签名**: `interface NativeWindowOptions { title?; addonPath?; width; height; presentMode?; fullscreen? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `title` | 否 | `string` |
| `addonPath` | 否 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `presentMode` | 否 | `NativePresentMode` |
| `fullscreen` | 否 | `boolean` |

### rhi

- **类型**: `const`
- **签名**: `RhiInstance & { createShaderModule: typeof createShaderModule; prepareShaderModule: typeof prepareShaderModule; createShaderModuleImmediate: typeof createShaderModuleImmediate; acquireCanvasContext: …`
- **说明**: The RHI instance: the WebGPU shim with adapters from the native `GPU`.
