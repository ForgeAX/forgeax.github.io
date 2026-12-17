# @forgeax/engine/app/host-adapter

> ForgeAX Engine 0.7.0 · Tier: `game` · 3 exports

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/host-adapter';
```

## Exports

### attachBrowserRhiRecorder

- **Kind**: `function`
- **Signature**: `(rendererOptions: RendererOptions) => Promise<RecorderAttachment>`
- **Summary**: Attach the optional recorder using the backend selected for this renderer.

### installBrowserExecutionBridge

- **Kind**: `function`
- **Signature**: `(deps: BrowserExecutionBridgeDeps) => Promise<() => void>`
- **Summary**: The Worker owns eval admission and completion; the browser owns its socket.

### installBrowserRemoteBridge

- **Kind**: `function`
- **Signature**: `(deps: BrowserRemoteBridgeDeps) => Promise<() => void>`
- **Summary**: Install the optional browser remote bridge.
