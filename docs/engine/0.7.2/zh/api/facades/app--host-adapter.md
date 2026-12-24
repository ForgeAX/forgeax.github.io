# @forgeax/engine/app/host-adapter

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 3 个导出

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/host-adapter';
```

## 导出符号

### attachBrowserGpuDeviceRecorder

- **类型**: `function`
- **签名**: `(device: GPUDevice, surface: GPUCanvasContext | undefined) => Promise<RecorderAttachment>`
- **说明**: Attach the optional recorder to a WebGPU device its kernel owns.

### installBrowserExecutionBridge

- **类型**: `function`
- **签名**: `(deps: BrowserExecutionBridgeDeps) => Promise<() => void>`
- **说明**: The Worker owns eval admission and completion; the browser owns its socket.

### installBrowserRemoteBridge

- **类型**: `function`
- **签名**: `(deps: BrowserRemoteBridgeDeps) => Promise<() => void>`
- **说明**: Install the optional browser remote bridge.
