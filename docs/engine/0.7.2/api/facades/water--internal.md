# @forgeax/engine/water/internal

> ForgeAX Engine 0.7.2 · Tier: `game` · 11 exports

```ts
import { ... } from '@forgeax/engine/water/internal';
```

## Exports

### createWaterMeshLayoutReceipt

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, coverage?: Uint8Array) => WaterMeshLayoutReceipt`

### createWaterRenderSource

- **Kind**: `function`
- **Signature**: `(water: WaterSystem) => WaterRenderSource`

### isWaterMeshLayoutReceiptValid

- **Kind**: `function`
- **Signature**: `(receipt: WaterMeshLayoutReceipt, bytes: Uint8Array, coverage?: Uint8Array) => boolean`

### requireWaterValue

- **Kind**: `function`
- **Signature**: `<T>(value: T | null | undefined) => T`
- **Summary**: Runtime counterpart for values guaranteed by validated Water data invariants.

### WATER_MESH_INSTANCE_LAYOUT

- **Kind**: `const`
- **Signature**: `Readonly<{ schemaVersion: 8; strideBytes: 96; offsets: Readonly<{ originX: 0; originZ: 4; extentX: 8; extentZ: 12; waterYM: 16; yMinM: 20; yMaxM: 24; ownerRenderIndex: 28; transitionWaveIndexPlusOne:…`

### WATER_MESH_INSTANCE_SCHEMA_VERSION

- **Kind**: `const`
- **Signature**: `8`

### WATER_MESH_INSTANCE_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `96`

### waterBodyReferences

- **Kind**: `function`
- **Signature**: `(asset: WaterBodyAsset, consumer?: "registry" | "scene") => { guid: string; kind: string; field: string; }[]`

### waterDependencyMeshView

- **Kind**: `function`
- **Signature**: `(value: unknown, kinds?: WaterMeshArrayKinds) => WaterDependencyMeshView | undefined`
- **Summary**: Zero-copy view over native MeshAsset TypedArrays, memoized per MeshAsset object via WeakMap.

### WaterDependencyMeshView

- **Kind**: `interface`
- **Signature**: `interface WaterDependencyMeshView { position; color?; indices; submeshes }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `ReadonlyMeshAttributeWindow` |
| `color` | no | `ReadonlyMeshAttributeWindow` |
| `indices` | yes | `ArrayLike<number>` |
| `submeshes` | yes | `readonly Readonly<{ topology: string; indexOffset: number; indexCount: number; }>[]` |

### WaterMeshLayoutReceipt

- **Kind**: `type`
- **Signature**: `type WaterMeshLayoutReceipt = typeof WATER_MESH_INSTANCE_LAYOUT & Readonly<{ byteLength: number; coverageByteLength: number }>`
