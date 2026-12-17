# @forgeax/engine/render-kernel/hot-path

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 7 个导出

Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution.

```ts
import { ... } from '@forgeax/engine/render-kernel/hot-path';
```

## 导出符号

### createRenderKernelHotPath

- **类型**: `function`
- **签名**: `(initialCapacity?: number, wasmBytes?: BufferSource) => Promise<Result<RenderKernelHotPath, KernelError>>`

### HotPathCullBuffers

- **类型**: `interface`
- **签名**: `interface HotPathCullBuffers { localAabbs; worldMatrices; flags; layerMasks; cameraVp }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `localAabbs` | 是 | `Float32Array` |
| `worldMatrices` | 是 | `Float32Array` |
| `flags` | 是 | `Uint32Array` |
| `layerMasks` | 是 | `Uint32Array` |
| `cameraVp` | 是 | `Float32Array` |

### HotPathSortBuffers

- **类型**: `interface`
- **签名**: `interface HotPathSortBuffers { positions; layers; ties }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float32Array` |
| `layers` | 是 | `Int32Array` |
| `ties` | 是 | `Uint32Array` |

### HotPathWorldAabbCullBuffers

- **类型**: `interface`
- **签名**: `interface HotPathWorldAabbCullBuffers { worldAabbs; frustumPlanes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldAabbs` | 是 | `Float32Array` |
| `frustumPlanes` | 是 | `Float32Array` |

### KernelBackendMode

- **类型**: `type`
- **签名**: `type KernelBackendMode = 'wasm'`

### RenderKernelHotPath

- **类型**: `interface`
- **签名**: `interface RenderKernelHotPath { mode; ensureCapacity; borrowCullBuffers; runTransformAndCull; getComputedWorldAabbs; borrowWorldAabbCullBuffers; runCullWorldAabbs; borrowSortBuffers, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `KernelBackendMode` |
| `ensureCapacity` | 是 | `(count: number) => void` |
| `borrowCullBuffers` | 是 | `(count: number) => HotPathCullBuffers` |
| `runTransformAndCull` | 是 | `(count: number, cameraLayerMask: number, shadowCasterOnly: boolean, writeWorldAa…) => Uint32Array` |
| `getComputedWorldAabbs` | 是 | `(count: number) => Float32Array` |
| `borrowWorldAabbCullBuffers` | 是 | `(count: number, cameraCount: number) => HotPathWorldAabbCullBuffers` |
| `runCullWorldAabbs` | 是 | `(count: number, cameraCount: number) => { readonly bits: Uint32Array; readonly visibleCount: number…` |
| `borrowSortBuffers` | 是 | `(count: number) => HotPathSortBuffers` |
| `runSortTransparent` | 是 | `(count: number, eyeX: number, eyeY: number, eyeZ: number) => Uint32Array` |
| `dispose` | 是 | `() => void` |

### WasmHotPathAccel

- **类型**: `class`
- **签名**: `class WasmHotPathAccel { mem(), syncViews(), ensureCapacity(), borrowCullBuffers(), borrowWorldAabbCullBuffers(), runCullWorldAabbs(), runTransformAndCull(), getComputedWorldAabbs() }`
