# @forgeax/engine/water/internal

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 21 个导出

```ts
import { ... } from '@forgeax/engine/water/internal';
```

## 导出符号

### acceptWaterMeshViewForRenderer

- **类型**: `function`
- **签名**: `(system: WaterSystem, candidate: WaterZoneMeshPublication) => boolean`
- **说明**: Complete the exact scene-owned candidate retained by a submitted frame.

### buildWaterGpuMeshZone

- **类型**: `function`
- **签名**: `(worldIdentity: string, zone: WaterZoneSnapshot, snapshots: readonly WaterBodySnapshot[], view: Readonly<{ identity: string; position: Readonly<ArrayLike<number>>; window?: WaterZoneViewWindow; farTi…`

### buildWaterZoneMeshViewForRenderer

- **类型**: `function`
- **签名**: `(system: WaterSystem, zoneGuid: string, zoneGeneration: number, zone: WaterZoneAsset, view: WaterMeshViewInput) => Result<WaterZoneMeshPublication, WaterError>`
- **说明**: Engine-only zero-copy candidate build path.

### createWaterMeshLayoutReceipt

- **类型**: `function`
- **签名**: `(instanceBytes: Uint8Array, coverageBytes: Uint8Array) => WaterMeshLayoutReceipt`

### createWaterRenderSource

- **类型**: `function`
- **签名**: `(water: WaterSystem) => WaterRenderSource`
- **说明**: What a renderer asks this water system.

### isWaterBakedSourceAvailable

- **类型**: `function`
- **签名**: `(descriptors: Uint8Array, bodyIndex: number) => boolean`

### isWaterMeshContinuityPayloadValid

- **类型**: `function`
- **签名**: `(instanceBytes: Uint8Array, coverageBytes: Uint8Array) => boolean`
- **说明**: Validates one draw-local v8 numeric support window before it enters an upload.

### isWaterMeshLayoutReceiptValid

- **类型**: `function`
- **签名**: `(receipt: WaterMeshLayoutReceipt, instanceBytes: Uint8Array, coverageBytes?: Uint8Array) => boolean`

### requireWaterValue

- **类型**: `function`
- **签名**: `<T>(value: T | null | undefined) => T`
- **说明**: Runtime counterpart for values guaranteed by validated Water data invariants.

### WATER_MESH_INSTANCE_LAYOUT

- **类型**: `const`
- **签名**: `Readonly<{ schemaVersion: 8; strideBytes: 96; offsets: Readonly<{ originX: 0; originZ: 4; extentX: 8; extentZ: 12; waterYM: 16; yMinM: 20; yMaxM: 24; ownerRenderIndex: 28; transitionWaveIndexPlusOne:…`

### WATER_MESH_INSTANCE_LAYOUT_HASH

- **类型**: `const`
- **签名**: `string`

### WATER_MESH_INSTANCE_SCHEMA_VERSION

- **类型**: `const`
- **签名**: `8`

### WATER_MESH_INSTANCE_STRIDE_BYTES

- **类型**: `const`
- **签名**: `96`

### waterBodyReferences

- **类型**: `function`
- **签名**: `(asset: WaterBodyAsset, consumer: "registry" | "scene") => { guid: string; kind: string; field: string; }[]`

### waterDependencyMeshView

- **类型**: `function`
- **签名**: `(value: unknown, kinds: WaterDependencySnapshot["payloadArrayKinds"]) => WaterDependencyMeshView | undefined`
- **说明**: Reads the immutable dependency backing directly, using Geometry's canonical layout.

### WaterDependencyMeshView

- **类型**: `interface`
- **签名**: `interface WaterDependencyMeshView { position; color?; indices; submeshes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `ReadonlyMeshAttributeWindow` |
| `color` | 否 | `ReadonlyMeshAttributeWindow` |
| `indices` | 是 | `readonly number[]` |
| `submeshes` | 是 | `readonly Readonly<{ topology: string; indexOffset: number; indexCount: number; }>[]` |

### WaterGpuMeshZone

- **类型**: `type`
- **签名**: `type WaterGpuMeshZone = Readonly<{ key: string; worldIdentity: string; viewIdentity: string; zone: WaterZoneSnapshot; width: number; height: number; mipOffsets: readonly number[]; mipWidths: readonly…`

### waterMeshCandidateViewsForRenderer

- **类型**: `function`
- **签名**: `(system: WaterSystem, viewId: string) => readonly WaterZoneMeshPublication[]`
- **说明**: Engine-only zero-copy candidate enumeration for WaterInfo closure acceptance.

### waterMeshFlatFarBoundaryMask

- **类型**: `function`
- **签名**: `(instances: readonly WaterMeshTileInstance[], ownerGuid: string, ownerGeneration: number, waterYM: number, nearBounds: Readonly<{ minM: Vec2; maxM: Vec2; }>) => number`

### WaterMeshLayoutReceipt

- **类型**: `type`
- **签名**: `type WaterMeshLayoutReceipt = Readonly<{ schemaVersion: typeof WATER_MESH_INSTANCE_SCHEMA_VERSION; strideBytes: typeof WATER_MESH_INSTANCE_STRIDE_BYTES; offsets: Readonly<Record<string, number>>; byt…`

### waterZoneMeshViewForRenderer

- **类型**: `function`
- **签名**: `(system: WaterSystem, zoneGuid: string, viewId: string) => WaterZoneMeshPublication | undefined`
- **说明**: Engine-only zero-copy retained publication path.
