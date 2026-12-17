# @forgeax/engine/render-kernel/hot-path

> ForgeAX Engine 0.7.0 · Tier: `game` · 7 exports

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel/hot-path';
```

## Exports

### createRenderKernelHotPath

- **Kind**: `function`
- **Signature**: `(initialCapacity?: number, wasmBytes?: BufferSource) => Promise<Result<RenderKernelHotPath, KernelError>>`

### HotPathCullBuffers

- **Kind**: `interface`
- **Signature**: `interface HotPathCullBuffers { localAabbs; worldMatrices; flags; layerMasks; cameraVp }`

| Member | Required | Type |
|---|---|---|
| `localAabbs` | yes | `Float32Array` |
| `worldMatrices` | yes | `Float32Array` |
| `flags` | yes | `Uint32Array` |
| `layerMasks` | yes | `Uint32Array` |
| `cameraVp` | yes | `Float32Array` |

### HotPathSortBuffers

- **Kind**: `interface`
- **Signature**: `interface HotPathSortBuffers { positions; layers; ties }`

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `Float32Array` |
| `layers` | yes | `Int32Array` |
| `ties` | yes | `Uint32Array` |

### HotPathWorldAabbCullBuffers

- **Kind**: `interface`
- **Signature**: `interface HotPathWorldAabbCullBuffers { worldAabbs; frustumPlanes }`

| Member | Required | Type |
|---|---|---|
| `worldAabbs` | yes | `Float32Array` |
| `frustumPlanes` | yes | `Float32Array` |

### KernelBackendMode

- **Kind**: `type`
- **Signature**: `type KernelBackendMode = 'wasm'`

### RenderKernelHotPath

- **Kind**: `interface`
- **Signature**: `interface RenderKernelHotPath { mode; ensureCapacity; borrowCullBuffers; runTransformAndCull; getComputedWorldAabbs; borrowWorldAabbCullBuffers; runCullWorldAabbs; borrowSortBuffers, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `KernelBackendMode` |
| `ensureCapacity` | yes | `(count: number) => void` |
| `borrowCullBuffers` | yes | `(count: number) => HotPathCullBuffers` |
| `runTransformAndCull` | yes | `(count: number, cameraLayerMask: number, shadowCasterOnly: boolean, writeWorldAa…) => Uint32Array` |
| `getComputedWorldAabbs` | yes | `(count: number) => Float32Array` |
| `borrowWorldAabbCullBuffers` | yes | `(count: number, cameraCount: number) => HotPathWorldAabbCullBuffers` |
| `runCullWorldAabbs` | yes | `(count: number, cameraCount: number) => { readonly bits: Uint32Array; readonly visibleCount: number…` |
| `borrowSortBuffers` | yes | `(count: number) => HotPathSortBuffers` |
| `runSortTransparent` | yes | `(count: number, eyeX: number, eyeY: number, eyeZ: number) => Uint32Array` |
| `dispose` | yes | `() => void` |

### WasmHotPathAccel

- **Kind**: `class`
- **Signature**: `class WasmHotPathAccel { mem(), syncViews(), ensureCapacity(), borrowCullBuffers(), borrowWorldAabbCullBuffers(), runCullWorldAabbs(), runTransformAndCull(), getComputedWorldAabbs() }`
