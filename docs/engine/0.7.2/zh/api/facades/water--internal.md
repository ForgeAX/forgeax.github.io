# @forgeax/engine/water/internal

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 11 个导出

```ts
import { ... } from '@forgeax/engine/water/internal';
```

## 导出符号

### createWaterMeshLayoutReceipt

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, coverage?: Uint8Array) => WaterMeshLayoutReceipt`

### createWaterRenderSource

- **类型**: `function`
- **签名**: `(water: WaterSystem) => WaterRenderSource`

### isWaterMeshLayoutReceiptValid

- **类型**: `function`
- **签名**: `(receipt: WaterMeshLayoutReceipt, bytes: Uint8Array, coverage?: Uint8Array) => boolean`

### requireWaterValue

- **类型**: `function`
- **签名**: `<T>(value: T | null | undefined) => T`
- **说明**: Runtime counterpart for values guaranteed by validated Water data invariants.

### WATER_MESH_INSTANCE_LAYOUT

- **类型**: `const`
- **签名**: `Readonly<{ schemaVersion: 8; strideBytes: 96; offsets: Readonly<{ originX: 0; originZ: 4; extentX: 8; extentZ: 12; waterYM: 16; yMinM: 20; yMaxM: 24; ownerRenderIndex: 28; transitionWaveIndexPlusOne:…`

### WATER_MESH_INSTANCE_SCHEMA_VERSION

- **类型**: `const`
- **签名**: `8`

### WATER_MESH_INSTANCE_STRIDE_BYTES

- **类型**: `const`
- **签名**: `96`

### waterBodyReferences

- **类型**: `function`
- **签名**: `(asset: WaterBodyAsset, consumer?: "registry" | "scene") => { guid: string; kind: string; field: string; }[]`

### waterDependencyMeshView

- **类型**: `function`
- **签名**: `(value: unknown, kinds?: WaterMeshArrayKinds) => WaterDependencyMeshView | undefined`
- **说明**: Zero-copy view over native MeshAsset TypedArrays, memoized per MeshAsset object via WeakMap.

### WaterDependencyMeshView

- **类型**: `interface`
- **签名**: `interface WaterDependencyMeshView { position; color?; indices; submeshes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `ReadonlyMeshAttributeWindow` |
| `color` | 否 | `ReadonlyMeshAttributeWindow` |
| `indices` | 是 | `ArrayLike<number>` |
| `submeshes` | 是 | `readonly Readonly<{ topology: string; indexOffset: number; indexCount: number; }>[]` |

### WaterMeshLayoutReceipt

- **类型**: `type`
- **签名**: `type WaterMeshLayoutReceipt = typeof WATER_MESH_INSTANCE_LAYOUT & Readonly<{ byteLength: number; coverageByteLength: number }>`
