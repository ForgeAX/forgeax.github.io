# @forgeax/engine/app/host-adapter

> ForgeAX Engine 0.7.1 · Tier: `game` · 3 exports

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/host-adapter';
```

## Exports

### attachBrowserGpuDeviceRecorder

- **Kind**: `function`
- **Signature**: `(device: GPUDevice, surface: GPUCanvasContext | undefined) => Promise<RecorderAttachment>`
- **Summary**: Attach the optional recorder to a WebGPU device its kernel owns.

### installBrowserExecutionBridge

- **Kind**: `function`
- **Signature**: `(deps: BrowserExecutionBridgeDeps) => Promise<() => void>`
- **Summary**: The Worker owns eval admission and completion; the browser owns its socket.

### installBrowserRemoteBridge

- **Kind**: `function`
- **Signature**: `(deps: BrowserRemoteBridgeDeps) => Promise<() => void>`
- **Summary**: Install the optional browser remote bridge.
